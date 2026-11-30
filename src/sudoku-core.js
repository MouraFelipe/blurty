/* =========================================================
   ENGLISH SUDOKU — núcleo (gerador, validação e solução única)
   Tabuleiro 9×9 com nove quadros 3×3. Os números 1–9 viram as 9 letras de uma
   palavra em inglês sem letras repetidas; uma linha do tabuleiro (destacada) forma essa palavra.
   Células: índice 0–80 (linha*9+coluna). Valor 0 = vazio; 1–9 = posição da letra na palavra.
   ========================================================= */
const SDK_WORDS = [
  {w:"BLUEPRINT", pt:"planta / projeto", say:"BLÚ-print", ex:"The architect showed us the blueprint for the new house.", exPt:"O arquiteto mostrou a planta da casa nova."},
  {w:"WORKPLACE", pt:"local de trabalho", say:"UÂRK-pleis", ex:"Our workplace has a quiet room for calls.", exPt:"Nosso local de trabalho tem uma sala silenciosa para ligações."},
  {w:"FORMULATE", pt:"formular, elaborar", say:"FÓR-miu-leit", ex:"Take a minute to formulate your answer.", exPt:"Tire um minuto para formular sua resposta."},
  {w:"NIGHTMARE", pt:"pesadelo", say:"NÁIT-mér", ex:"Traffic in the city was a nightmare today.", exPt:"O trânsito na cidade estava um pesadelo hoje."},
  {w:"CLIPBOARD", pt:"prancheta / área de transferência", say:"KLÍP-bórd", ex:"Copy the link to your clipboard.", exPt:"Copie o link para a área de transferência."},
  {w:"AUTHORIZE", pt:"autorizar", say:"Ó-tho-raiz", ex:"Only the manager can authorize this payment.", exPt:"Só o gerente pode autorizar este pagamento."},
  {w:"DUPLICATE", pt:"duplicar / cópia", say:"DÚ-pli-keit", ex:"Please don't duplicate the file.", exPt:"Por favor, não duplique o arquivo."},
  {w:"EDUCATION", pt:"educação, ensino", say:"é-dju-KÊI-shan", ex:"Education changes lives.", exPt:"A educação muda vidas."},
  {w:"DANGEROUS", pt:"perigoso", say:"DÊIN-djê-râs", ex:"It's dangerous to drive in this rain.", exPt:"É perigoso dirigir nesta chuva."},
  {w:"MOUSTACHE", pt:"bigode", say:"MÂS-tésh", ex:"My grandfather has a big white moustache.", exPt:"Meu avô tem um bigodão branco."},
  {w:"COUNTRIES", pt:"países", say:"KÂN-triz", ex:"How many countries have you visited?", exPt:"Quantos países você já visitou?"},
  {w:"COMPUTERS", pt:"computadores", say:"kom-PIÚ-târz", ex:"The computers in the lab are new.", exPt:"Os computadores do laboratório são novos."},
  {w:"TRIANGLES", pt:"triângulos", say:"TRÁI-én-gâlz", ex:"Cut the sandwich into triangles.", exPt:"Corte o sanduíche em triângulos."},
  {w:"SOMETHING", pt:"alguma coisa", say:"SÂM-thing", ex:"I need something to drink.", exPt:"Preciso de alguma coisa para beber."},
  {w:"DOCUMENTS", pt:"documentos", say:"DÓ-kiu-ments", ex:"Bring your documents to the meeting.", exPt:"Traga seus documentos para a reunião."},
  {w:"BIRTHDAYS", pt:"aniversários", say:"BÂRTH-deiz", ex:"I never forget my friends' birthdays.", exPt:"Eu nunca esqueço os aniversários dos meus amigos."},
  {w:"SUBMARINE", pt:"submarino", say:"SÂB-ma-rin", ex:"The submarine went deep into the ocean.", exPt:"O submarino desceu fundo no oceano."},
  {w:"KEYBOARDS", pt:"teclados", say:"KÍ-bórdz", ex:"These keyboards are very quiet.", exPt:"Estes teclados são bem silenciosos."},
  {w:"TRAVELING", pt:"viajando / viagem", say:"TRÉ-vâ-ling", ex:"We're traveling to Chile next month.", exPt:"Vamos viajar para o Chile no mês que vem."},
  {w:"COPYRIGHT", pt:"direitos autorais", say:"KÓ-pi-rait", ex:"The photo is protected by copyright.", exPt:"A foto é protegida por direitos autorais."},
  {w:"COMPANIES", pt:"empresas", say:"KÂM-pâ-niz", ex:"Many companies let people work from home.", exPt:"Muitas empresas deixam as pessoas trabalharem de casa."},
  {w:"BACKFIRED", pt:"saiu pela culatra", say:"BÉK-fai-ârd", ex:"His plan backfired.", exPt:"O plano dele saiu pela culatra."},
  {w:"CUPBOARDS", pt:"armários", say:"KÂ-bârdz", ex:"The plates are in the kitchen cupboards.", exPt:"Os pratos estão nos armários da cozinha."},
  {w:"WRISTBAND", pt:"pulseira", say:"RÍST-bénd", ex:"Show your wristband at the entrance.", exPt:"Mostre sua pulseira na entrada."},
].filter(x=>x.w.length===9 && new Set(x.w).size===9);

const SDK_PEERS = (()=>{ const P=[]; for(let i=0;i<81;i++){ const r=i/9|0, c=i%9, br=r-r%3, bc=c-c%3, s=new Set();
  for(let k=0;k<9;k++){ s.add(r*9+k); s.add(k*9+c); } for(let a=0;a<3;a++) for(let b=0;b<3;b++) s.add((br+a)*9+bc+b);
  s.delete(i); P.push([...s]); } return P; })();

/* conta soluções (para no limite). Retorna {count, sol} */
function sdkSolve(grid, limit=2){
  const g=grid.slice(); let count=0, sol=null;
  const cand=i=>{ let m=0x3FE; for(const p of SDK_PEERS[i]) m&=~(1<<g[p]); return m; };
  const rec=()=>{
    let best=-1, bm=0, bn=10;
    for(let i=0;i<81;i++) if(!g[i]){ const m=cand(i), n=popc(m); if(n<bn){ bn=n; best=i; bm=m; if(n<=1) break; } }
    if(best<0){ count++; if(!sol) sol=g.slice(); return count>=limit; }
    if(!bn) return false;
    for(let v=1;v<=9;v++) if(bm&(1<<v)){ g[best]=v; if(rec()) return true; }
    g[best]=0; return false;
  };
  rec(); return {count, sol};
}
const popc = m => { let n=0; while(m){ m&=m-1; n++; } return n; };

/* tabuleiro completo aleatório */
function sdkFull(rand=Math.random){
  const g=Array(81).fill(0);
  const rec=i=>{ if(i===81) return true; if(g[i]) return rec(i+1);
    const vs=[1,2,3,4,5,6,7,8,9].sort(()=>rand()-.5);
    for(const v of vs){ if(SDK_PEERS[i].every(p=>g[p]!==v)){ g[i]=v; if(rec(i+1)) return true; } }
    g[i]=0; return false; };
  rec(0); return g;
}
/* quantas letras começam preenchidas em cada nível */
const SDK_CLUES = {easy:40, medium:32, hard:27};
/* gera uma partida: tira letras uma a uma, só se a solução continuar única */
function sdkMake(lv, rand=Math.random){
  const target=SDK_CLUES[lv]||40, sol=sdkFull(rand), puz=sol.slice();
  const order=[...Array(81).keys()].sort(()=>rand()-.5); let clues=81;
  for(const i of order){ if(clues<=target) break;
    const v=puz[i]; puz[i]=0;
    if(sdkSolve(puz,2).count!==1) puz[i]=v; else clues--; }
  /* palavra e linha que forma a palavra: a letra na coluna c da linha escolhida vira word[c] */
  const W=SDK_WORDS[rand()*SDK_WORDS.length|0], row=rand()*9|0, map={};
  for(let c=0;c<9;c++) map[sol[row*9+c]]=W.w[c];
  return {sol, puz, row, word:W, letters:[1,2,3,4,5,6,7,8,9].map(v=>map[v]), clues};
}
/* células que quebram a regra (mesma letra na linha, coluna ou quadro) */
function sdkConflicts(g){ const bad=new Set(); for(let i=0;i<81;i++) if(g[i]) for(const p of SDK_PEERS[i]) if(g[p]===g[i]){ bad.add(i); bad.add(p); } return bad; }
