# IndexNow: avisa Bing/Yandex (e parceiros) SÓ das páginas novas, alteradas ou removidas neste deploy.
# Google não usa IndexNow (lá vale o sitemap no Search Console). Nunca bloqueia o deploy.
#
# Como sabe o que mudou: para cada URL do sitemap, calcula uma impressão digital do CONTEÚDO
# PRINCIPAL da página (<main>, sem rodapé/menu e sem blocos marcados com data-indexnow-ignore,
# como o "Continue lendo" dos artigos, que muda em muitas páginas a cada artigo novo) e compara
# com a do deploy anterior (manifesto guardado no servidor, fora da pasta pública).
# Reenviar todas as URLs a cada deploy (o que fazíamos até 30/11/2026) é desaconselhado pelo Bing.
#
# Uso: python3 deploy/indexnow.py <manifesto-anterior.json> <manifesto-novo.json>
# O manifesto novo só é gravado se o aviso deu certo (ou se não havia nada a avisar);
# assim, se o IndexNow falhar, o próximo deploy avisa de novo as mesmas páginas.
import hashlib, json, os, re, sys, urllib.request
from html.parser import HTMLParser

HOST = "www.menosclique.com.br"
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}

class MainContent(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.in_main = 0      # profundidade dentro de <main>
        self.skip = 0         # profundidade dentro de bloco ignorado
        self.parts = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if self.in_main == 0:
            if tag == "main": self.in_main = 1
            return
        if tag not in VOID: self.in_main += 1
        if self.skip:
            if tag not in VOID: self.skip += 1
            return
        if "data-indexnow-ignore" in a:
            if tag not in VOID: self.skip = 1
            return
        # Só o que muda o conteúdo: links e imagens (não classes/ids gerados pelo build).
        ref = " ".join(f"{k}={a[k]}" for k in ("href", "src", "alt") if a.get(k))
        self.parts.append(f"<{tag} {ref}>")
    def handle_endtag(self, tag):
        if self.in_main == 0 or tag in VOID: return
        self.in_main -= 1
        if self.skip: self.skip -= 1
    def handle_data(self, data):
        if self.in_main and not self.skip:
            t = " ".join(data.split())
            if t: self.parts.append(t)

def fingerprint(path):
    p = MainContent()
    p.feed(open(path, encoding="utf-8").read())
    return hashlib.sha256("\n".join(p.parts).encode()).hexdigest()

def dist_file(url):
    path = re.sub(r"^https?://[^/]+", "", url).strip("/")
    return os.path.join("dist", path, "index.html") if path else "dist/index.html"

def main():
    prev_path, new_path = sys.argv[1], sys.argv[2]
    try: prev = json.load(open(prev_path, encoding="utf-8"))
    except Exception: prev = {}

    urls = []
    for sm in sorted(f for f in os.listdir("dist") if re.match(r"sitemap-\d+\.xml$", f)):
        urls += re.findall(r"<loc>(.*?)</loc>", open(os.path.join("dist", sm), encoding="utf-8").read())
    cur = {}
    for u in urls:
        f = dist_file(u)
        if os.path.exists(f): cur[u] = fingerprint(f)

    changed = [u for u, h in cur.items() if prev.get(u) != h]
    removed = [u for u in prev if u not in cur]   # IndexNow também aceita URL removida (agora 404)
    to_send = changed + removed
    print(f"IndexNow: {len(cur)} páginas; {len(changed)} novas/alteradas, {len(removed)} removidas.")
    for u in to_send[:50]: print("  ", u)

    if to_send:
        key = open("public/indexnow-key.txt", encoding="utf-8").read().strip()
        body = json.dumps({"host": HOST, "key": key, "keyLocation": f"https://{HOST}/{key}.txt",
                           "urlList": to_send[:10000]}).encode()
        req = urllib.request.Request("https://api.indexnow.org/indexnow", data=body,
                                     headers={"Content-Type": "application/json; charset=utf-8"})
        try:
            print("IndexNow:", urllib.request.urlopen(req, timeout=30).status)
        except Exception as e:
            print("IndexNow falhou (não bloqueia o deploy; o próximo deploy avisa de novo):", e)
            return
    json.dump(cur, open(new_path, "w", encoding="utf-8"), indent=0, sort_keys=True)

if __name__ == "__main__":
    main()
