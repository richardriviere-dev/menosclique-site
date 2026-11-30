// Links internos sempre com a barra final (/precos -> /precos/).
// O servidor só serve a versão com barra; sem ela, cada clique (de visitante ou do Google) passava
// por um redirecionamento e o Search Console listava ~96 "páginas com redirecionamento".
// Os links vêm de DUAS fontes: os modelos do site e o texto dos artigos escrito pelo robô do blog
// (MaisClique), que volta a escrever sem barra a cada artigo. Por isso a correção fica aqui, no fim
// do build, sobre o HTML pronto: um único dono para todas as páginas, presentes e futuras.
// Também troca menosclique.com.br (sem www) pelo endereço oficial com www.
// Não mexe em: app.menosclique.com.br, arquivos (com extensão), âncoras e links externos.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const HREF = /href="(?:https?:\/\/(?:www\.)?menosclique\.com\.br)?(\/[^"#?\s]*)([?#][^"]*)?"/g;

export function fixHref(html) {
  return html.replace(HREF, (all, path, rest = "") => {
    const isAbsolute = /^href="https?:/.test(all);
    const last = path.split("/").pop();
    const fixed = path === "/" || path.endsWith("/") || last.includes(".") ? path : path + "/";
    const prefix = isAbsolute ? "https://www.menosclique.com.br" : "";
    return `href="${prefix}${fixed}${rest}"`;
  });
}

async function* htmlFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith(".html")) yield p;
  }
}

export default function trailingSlashLinks() {
  return {
    name: "trailing-slash-links",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        let files = 0;
        for await (const f of htmlFiles(fileURLToPath(dir))) {
          const s = await readFile(f, "utf8");
          const t = fixHref(s);
          if (t !== s) { await writeFile(f, t); files++; }
        }
        logger.info(`links internos com barra final: ${files} página(s) ajustada(s)`);
      },
    },
  };
}
