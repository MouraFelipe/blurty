/* Gera a pasta www/ que o Capacitor empacota no app Android.
   A versão web continua sendo o index.html da raiz (GitHub Pages); aqui só copiamos os arquivos que o app usa.
   Uso: npm run build (roda antes o src/build.py, que gera o index.html) */
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
const OUT = "www";
const FILES = ["index.html", "manifest.webmanifest", "sw.js", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png"];
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);
for (const f of FILES) {
  if (!existsSync(f)) { console.error(`Arquivo não encontrado: ${f}`); process.exit(1); }
  cpSync(f, `${OUT}/${f}`);
}
console.log(`www/ pronta com ${FILES.length} arquivos`);
