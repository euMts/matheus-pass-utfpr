// Gera en/index.html a partir de index.html e das traduções de main.js.
// Uso: node scripts/build-en.js
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

const source = read("main.js").match(/var translations = (\{[\s\S]*?\n  \});/);
if (!source) throw new Error("Traduções não encontradas em main.js");
const t = new Function("return " + source[1])()["en-US"];

const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
let html = read("index.html");

function replace(from, to) {
  if (!html.includes(from)) throw new Error("Trecho não encontrado em index.html: " + from);
  html = html.replaceAll(from, () => to);
}

function setMeta(attribute, name, value) {
  const pattern = new RegExp(`(<meta ${attribute}="${name}" content=")[^"]*`);
  if (!pattern.test(html)) throw new Error("Meta tag não encontrada: " + name);
  html = html.replace(pattern, (_, start) => start + escape(value));
}

html = html.replace(
  /<(\w+)([^>]*\sdata-i18n="([^"]+)"[^>]*)>([\s\S]*?)<\/\1\s*>/g,
  (_, tag, attributes, key, content) => {
    if (!t[key]) throw new Error("Tradução em inglês ausente: " + key);
    let text = escape(t[key]);
    if (key === "role") {
      const age = content.match(/<span id="current-age">\d+<\/span>/)[0];
      text = text.replace("{age}", age);
    }
    return `<${tag}${attributes}>${text}</${tag}>`;
  }
);

const url = "https://www.matheuspass.dev/";
replace('<html lang="pt-BR">', '<html lang="en">');
replace("<!DOCTYPE html>", "<!DOCTYPE html>\n<!-- Arquivo gerado por scripts/build-en.js. Não edite diretamente. -->");
html = html.replace(/<title>[^<]*<\/title>/, () => `<title>${escape(t.pageTitle)}</title>`);
setMeta("name", "description", t.metaDescription);
setMeta("property", "og:title", t.pageTitle);
setMeta("property", "og:description", t.metaDescription);
setMeta("property", "og:url", url + "en/");
setMeta("property", "og:locale", "en_US");
setMeta("property", "og:locale:alternate", "pt_BR");
setMeta("name", "twitter:url", url + "en/");
setMeta("name", "twitter:title", t.pageTitle);
setMeta("name", "twitter:description", t.metaDescription);
replace(`<link rel="canonical" href="${url}" />`, `<link rel="canonical" href="${url}en/" />`);
replace('"jobTitle": "Engenheiro de Software"', '"jobTitle": "Software Engineer"');
replace('aria-label="Selecionar idioma"', 'aria-label="Select language"');
replace('alt="Matheus sorrindo"', 'alt="Matheus smiling"');
replace('src="img/', 'src="../img/');
replace('href="img/', 'href="../img/');
replace('href="styles.css"', 'href="../styles.css"');
replace('src="main.js"', 'src="../main.js"');

fs.mkdirSync(path.join(root, "en"), { recursive: true });
fs.writeFileSync(path.join(root, "en/index.html"), html);
console.log("en/index.html gerado");
