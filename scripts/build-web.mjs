/* Gera a pasta www/ que o Capacitor empacota no app Android.
   A versão web continua sendo o index.html da raiz (GitHub Pages); aqui só copiamos os arquivos que o app usa.
   Só no app (www/), sem mexer no site:
   - fontes Baloo 2 e Nunito dentro do app (pacotes @fontsource), para a aparência ser a mesma sem internet;
   - scripts/native-back.js: botão Voltar do Android volta uma tela em vez de fechar o app.
   Uso: npm run build (roda antes o src/build.py, que gera o index.html) */
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
const OUT = "www";
const FILES = ["index.html", "manifest.webmanifest", "sw.js", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png"];
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);
for (const f of FILES) {
  if (!existsSync(f)) { console.error(`Arquivo não encontrado: ${f}`); process.exit(1); }
  cpSync(f, `${OUT}/${f}`);
}

/* ---- fontes locais: mesmas famílias e pesos que o site carrega do Google Fonts ---- */
const FONTS = { "baloo-2": [600, 700, 800], "nunito": [600, 700, 800, 900] };
const SUBSETS = ["latin", "latin-ext"];   // português, inglês e alemão
mkdirSync(`${OUT}/fonts`);
let css = "/* Fontes do Blurty dentro do app (geradas por scripts/build-web.mjs a partir de @fontsource) */\n";
let nFiles = 0;
for (const [pkg, weights] of Object.entries(FONTS)) {
  for (const w of weights) {
    const src = readFileSync(`node_modules/@fontsource/${pkg}/${w}.css`, "utf8");
    for (const block of src.split(/\n(?=\/\* )/)) {
      const m = block.match(/^\/\* (.+?)-(\d+)-normal \*\//);
      if (!m || !SUBSETS.includes(m[1].slice(pkg.length + 1))) continue;
      const file = `${m[1]}-${w}-normal.woff2`;
      cpSync(`node_modules/@fontsource/${pkg}/files/${file}`, `${OUT}/fonts/${file}`); nFiles++;
      css += block.replace(/src: [^;]+;/, `src: url(./${file}) format('woff2');`).trim() + "\n\n";
    }
  }
}
writeFileSync(`${OUT}/fonts/fonts.css`, css);

/* ---- index.html do app: troca o Google Fonts pelas fontes locais e liga o botão Voltar ---- */
let html = readFileSync(`${OUT}/index.html`, "utf8");
const google = /<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">\s*<link rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin>\s*<link href="https:\/\/fonts\.googleapis\.com\/css2[^"]*" rel="stylesheet">/;
if (!google.test(html)) { console.error("Não achei o link do Google Fonts no index.html"); process.exit(1); }
html = html.replace(google, `<link href="fonts/fonts.css" rel="stylesheet">`);
cpSync("scripts/native-back.js", `${OUT}/native-back.js`);
html = html.replace("</body>", `<script src="native-back.js"></script>\n</body>`);
writeFileSync(`${OUT}/index.html`, html);
console.log(`www/ pronta com ${FILES.length} arquivos, ${nFiles} fontes locais e botão Voltar do Android`);
