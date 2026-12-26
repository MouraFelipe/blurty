/* Gera homologacao/index.html: cópia do jogo com TODAS as fases, blocos, desafios, testes de domínio
   e níveis dos minijogos liberados, para homologar e apresentar.
   Não muda o jogo dos jogadores: o index.html da raiz fica igual.
   O progresso da homologação fica guardado à parte (chave "blurty-homologacao"), então não mistura com o progresso real.
   Uso: npm run build && npm run build:homologacao  (o site de teste abre em .../blurty/homologacao/) */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
const DIR = "homologacao";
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
  // ícones ficam uma pasta acima; o manifest e o service worker são os da própria pasta homologacao/ (instala como app separado)
  ['href="icon-180.png"', 'href="../icon-180.png"'],
  ['href="icon-192.png"', 'href="../icon-192.png"'],
  ["<title>Blurty — Blurty it out!</title>", "<title>Blurty (homologação)</title>"],
  // card de teste da recuperação do progresso, no Perfil
  ["\nrender(); showRecovered();\n</script>", "\n" + readFileSync("scripts/homologacao-teste.js", "utf8") + "\nrender(); showRecovered();\n</script>"],
  // faixa avisando que é a versão de teste
  ["<body>", '<body>\n<div style="position:fixed;top:0;left:50%;transform:translateX(-50%);z-index:99999;background:#e0533d;color:#fff;font:700 11px/1 sans-serif;padding:4px 10px;border-radius:0 0 8px 8px;pointer-events:none;letter-spacing:.05em">HOMOLOGAÇÃO · TUDO LIBERADO</div>'],
];
for (const [from, to] of swaps) {
  const ok = typeof from === "string" ? s.includes(from) : from.test(s);
  if (!ok) { console.error(`Não achei no index.html: ${from}`); process.exit(1); }
  s = s.replace(from, () => to);
}
mkdirSync(DIR, { recursive: true });
writeFileSync(`${DIR}/index.html`, s);

/* manifest próprio: instala como um app separado ("Blurty HML"), sem misturar com o de produção */
const man = JSON.parse(readFileSync("manifest.webmanifest", "utf8"));
man.name = "Blurty — Homologação"; man.short_name = "Blurty HML";
man.icons = man.icons.map(i => ({ ...i, src: `../${i.src}` }));
writeFileSync(`${DIR}/manifest.webmanifest`, JSON.stringify(man, null, 2) + "\n");

/* service worker próprio (cache separado), para abrir sem internet e o celular oferecer "Instalar app" */
let sw = readFileSync("sw.js", "utf8");
const swaps2 = [['const CACHE = "blurty-v1";', 'const CACHE = "blurty-homologacao-v1";'],
  ['"./icon-192.png", "./icon-512.png"', '"../icon-192.png", "../icon-512.png"'],
  // só apaga caches antigos da homologação, nunca o cache do jogo de produção
  ['ks.filter(k => k !== CACHE)', 'ks.filter(k => k.startsWith("blurty-homologacao") && k !== CACHE)']];
for (const [a, b] of swaps2) { if (!sw.includes(a)) { console.error(`Não achei no sw.js: ${a}`); process.exit(1); } sw = sw.replace(a, b); }
writeFileSync(`${DIR}/sw.js`, sw);
console.log("homologacao/ gerada: index.html, manifest e service worker (tudo liberado, progresso separado, instalável)");
