/* Gera homologacao/index.html: cópia do jogo com TODAS as fases, blocos, desafios, testes de domínio
   e níveis dos minijogos liberados, para homologar e apresentar.
   Não muda o jogo dos jogadores: o index.html da raiz fica igual.
   O progresso da homologação fica guardado à parte (chave "blurty-homologacao"), então não mistura com o progresso real.
   Uso: npm run build && npm run build:homologacao  (o site de teste abre em .../blurty/homologacao/) */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
let s = readFileSync("index.html", "utf8");
const swaps = [
  // progresso separado do jogo real
  ['const KEY = "blurty-v2";', 'const KEY = "blurty-homologacao";'],
  // sem espera por data de lançamento nem pelo dia seguinte
  [/const RELEASE = \{[^}]*\};/, "const RELEASE = {};"],
  ["function blockOpen(b){ if(releaseWait(b)) return false;", "function blockOpen(b){ return true; if(releaseWait(b)) return false;"],
  ["function unlocked(id){ const {b,i}=PHASES[id];", "function unlocked(id){ return true; const {b,i}=PHASES[id];"],
  // desafios e testes de domínio abertos
  ["const chalOpen = c => done(c.after);", "const chalOpen = c => true;"],
  ["const op=blockDone(b), m=S.mastery[b.id]", "const op=true, m=S.mastery[b.id]"],
  ["if(!blockDone(b)){ x.classList.add(\"shake\")", "if(false){ x.classList.add(\"shake\")"],
  // níveis dos minijogos abertos
  ["const levelOpen = (g, i) => i===0 ||", "const levelOpen = (g, i) => true ||"],
  // arquivos ficam uma pasta acima; sem instalar como app nem service worker (para não confundir com o jogo real)
  ['<link rel="manifest" href="manifest.webmanifest">', ""],
  ['href="icon-180.png"', 'href="../icon-180.png"'],
  ['href="icon-192.png"', 'href="../icon-192.png"'],
  ['navigator.serviceWorker.register("sw.js")', 'Promise.resolve()'],
  ["<title>Blurty — Blurty it out!</title>", "<title>Blurty (homologação)</title>"],
  // faixa avisando que é a versão de teste
  ["<body>", '<body>\n<div style="position:fixed;top:0;left:50%;transform:translateX(-50%);z-index:99999;background:#e0533d;color:#fff;font:700 11px/1 sans-serif;padding:4px 10px;border-radius:0 0 8px 8px;pointer-events:none;letter-spacing:.05em">HOMOLOGAÇÃO · TUDO LIBERADO</div>'],
];
for (const [from, to] of swaps) {
  const ok = typeof from === "string" ? s.includes(from) : from.test(s);
  if (!ok) { console.error(`Não achei no index.html: ${from}`); process.exit(1); }
  s = s.replace(from, () => to);
}
mkdirSync("homologacao", { recursive: true });
writeFileSync("homologacao/index.html", s);
console.log("homologacao/index.html gerado (tudo liberado, progresso separado)");
