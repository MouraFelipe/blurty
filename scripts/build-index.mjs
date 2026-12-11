/* Gera o index.html da raiz a partir de src/ — faz exatamente o mesmo que src/build.py, mas em Node,
   para o "npm run build" funcionar também no Windows (onde o comando python3 muitas vezes não existe).
   A lista de partes é lida do próprio src/build.py, então os dois nunca ficam diferentes. */
import { readFileSync, writeFileSync } from "node:fs";
const py = readFileSync("src/build.py", "utf8");
const parts = [...py.matchAll(/'(\/\*[A-Z0-9_]+\*\/)':'([\w.-]+\.js)'/g)].map(m => [m[1], m[2]]);
if (!parts.length) { console.error("Não consegui ler a lista de partes do src/build.py"); process.exit(1); }
let s = readFileSync("src/app.html", "utf8");
for (const [k, f] of parts) {
  if (!s.includes(k)) { console.error(`Marcador ${k} não encontrado em src/app.html`); process.exit(1); }
  const code = readFileSync(`src/${f}`, "utf8");
  s = s.replace(k, () => code);   // função: evita que $& ou $1 dentro do código sejam interpretados
}
writeFileSync("index.html", s);
console.log(`index.html gerado (${parts.length} partes)`);
