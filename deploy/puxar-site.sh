#!/bin/bash
# Publicação do site: o SERVIDOR busca o site pronto no GitHub (a cada 2 minutos, pelo timer
# menosclique-puxar.timer) em vez de o GitHub entrar no servidor por SSH.
#
# Por quê: em 08/11, 12/12 e 13/12/2026 o GitHub não conseguiu conectar na porta 22 do servidor
# por horas (o servidor estava de pé e recebia outras conexões normalmente), o artigo do dia
# ficava fora do ar e chegava e-mail de erro. A saída do servidor para o GitHub (HTTPS) não
# tem esse problema e, se falhar, a próxima volta (2 min depois) tenta de novo sozinha.
#
# O GitHub Action monta o site e deixa o pacote na release pública "site-publicado":
#   version.txt  -> commit publicado
#   site.tar.gz  -> dist/ + deploy/indexnow.py + public/indexnow-key.txt
#
# Instalação (uma vez, como root):
#   install -m 755 deploy/puxar-site.sh /usr/local/bin/menosclique-puxar-site
#   cp deploy/menosclique-puxar.service deploy/menosclique-puxar.timer /etc/systemd/system/
#   systemctl daemon-reload && systemctl enable --now menosclique-puxar.timer
# Histórico: journalctl -u menosclique-puxar
set -euo pipefail

# As variáveis abaixo só são trocadas em teste local.
REL="${REL:-https://github.com/richardriviere-dev/menosclique-site/releases/download/site-publicado}"
SITE="${SITE:-/var/www/menosclique-site}"
ESTADO="${ESTADO:-/var/lib/menosclique-site}"
MANIFESTO=$ESTADO/indexnow-manifest.json

exec 9>"${TRAVA:-/run/menosclique-puxar.lock}"
flock -n 9 || exit 0   # já tem uma publicação em andamento

NOVA=$(curl -fsSL --max-time 30 "$REL/version.txt" | tr -d '[:space:]')
[[ "$NOVA" =~ ^[0-9a-f]{40}$ ]] || { echo "versão inválida na release: '$NOVA'"; exit 1; }
ATUAL=$(cat "$SITE/version.txt" 2>/dev/null | tr -d "[:space:]" || true)
[ "$NOVA" = "$ATUAL" ] && exit 0

TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
curl -fsSL --max-time 300 -o "$TMP/site.tar.gz" "$REL/site.tar.gz"
tar -xzf "$TMP/site.tar.gz" -C "$TMP"

# O pacote pode ser de outra versão se a release estiver sendo trocada neste instante:
# nesse caso espera a próxima volta.
PACOTE=$(tr -d '[:space:]' < "$TMP/dist/version.txt" 2>/dev/null || true)
if [ "$PACOTE" != "$NOVA" ]; then echo "pacote ($PACOTE) diferente da versão ($NOVA); tento na próxima volta"; exit 0; fi
# Proteção: nunca publicar um pacote quebrado/vazio por cima do site.
[ -f "$TMP/dist/index.html" ] && [ "$(find "$TMP/dist" -name index.html | wc -l)" -ge 50 ] \
  || { echo "pacote incompleto; nada publicado"; exit 1; }

# version.txt por último: se algo falhar no meio, a próxima volta publica de novo.
rsync -a --delete --exclude version.txt "$TMP/dist/" "$SITE/"
cp "$TMP/dist/version.txt" "$SITE/version.txt"
[ "${DONO:-1}" = 1 ] && chown -R 1001:1001 "$SITE"
echo "publicado: $ATUAL -> $NOVA"

# IndexNow (Bing/Yandex): só páginas novas, alteradas ou removidas. Nunca derruba a publicação.
[ "${INDEXNOW:-1}" = 1 ] || exit 0
mkdir -p "$ESTADO"
[ -f "$MANIFESTO" ] && cp "$MANIFESTO" "$TMP/prev.json" || echo '{}' > "$TMP/prev.json"
if (cd "$TMP" && python3 deploy/indexnow.py prev.json new.json); then
  [ -f "$TMP/new.json" ] && cp "$TMP/new.json" "$MANIFESTO"
else
  echo "IndexNow falhou (o site já está no ar); a próxima publicação avisa de novo"
fi
