/* =========================================================
   ENGLISH SUDOKU — tela (usa src/sudoku-core.js)
   Toque numa célula vazia e depois numa letra. Regras do sudoku: sem letra repetida na linha,
   na coluna ou no quadro 3×3. Cada quadro esconde palavras de 3 letras (→, ↓ ou diagonal):
   quando você completa uma, ela acende, entra na lista e ganha o botão ? com o significado.
   Vence quem completa o sudoku; cada palavra achada dá XP extra.
   ========================================================= */
/* dicas por nível (o Fácil ajuda mais) */
const SDK_HINTS_BY = {easy:6, medium:4, hard:3}, SDK_WORD_XP = 3;
const sdkHints = () => SDK_HINTS_BY[G.lv]||3;
function startSudoku(lv){
  const P=sdkMake(lv);
  G={game:"sudoku", lv, P, g:P.puz.slice(), sel:P.puz.findIndex(v=>!v), hints:0, ok:0, n:0, msg:null, got:new Set(), meanW:null};
  sdkFindWords(true);
  sudokuScreen();
}
const sdkLetter = v => v ? G.P.letters[v-1] : "";
/* palavras completas (as que já vieram prontas no tabuleiro contam desde o início) */
function sdkFindWords(silent){
  const fresh=[];
  G.P.words.forEach((x,k)=>{ if(!G.got.has(k) && x.cells.every(i=>G.g[i]===G.P.sol[i])){ G.got.add(k); fresh.push(x.w); } });
  if(fresh.length && !silent){ const w=fresh[0]; sfx.ok(); sayEn(w); G.mood="excited";
    G.msg=[`${w.toUpperCase()}! You found a word!`, `Você formou “${w}”! Toque no ? para ver o significado.`]; }
  return fresh;
}
function sudokuScreen(){
  const {P, g, sel}=G, bad=sdkConflicts(g), sv=g[sel]||0;
  const sr=sel>=0?sel/9|0:-1, sc=sel>=0?sel%9:-1, sb=sel>=0?(sr-sr%3)*9+(sc-sc%3):-1;
  const filled=g.filter(Boolean).length, given=P.clues;
  const lit=new Set(); [...G.got].forEach(k=>P.words[k].cells.forEach(i=>lit.add(i)));
  const total=P.words.length, gotW=[...new Set([...G.got].map(k=>P.words[k].w))];
  const msg=G.msg || [`Each 3×3 box hides English words (→ ↓ ↘ ↙). Can you find them?`, `Cada quadro 3×3 esconde palavras de 3 letras em inglês. Complete o sudoku e descubra!`];
  const cells=g.map((v,i)=>{ const r=i/9|0, c=i%9, fixed=!!P.puz[i], b=(r-r%3)*9+(c-c%3);
    const peer=sel>=0 && i!==sel && (r===sr || c===sc || b===sb), same=sv && v===sv && i!==sel;
    const cls=["sc", fixed?"fx":"", i===sel?"sel":"", peer?"peer":"", same?"same":"", bad.has(i)?"bad":"", lit.has(i)?"lit":"",
      c%3===2&&c<8?"br":"", r%3===2&&r<8?"bb":""].filter(Boolean).join(" ");
    return `<button class="${cls}" data-c="${i}" aria-label="Linha ${r+1}, coluna ${c+1}${v?`: ${sdkLetter(v)}`:""}">${sdkLetter(v)}</button>`; }).join("");
  const keys=P.letters.map((L,k)=>({L,v:k+1})).sort((a,b)=>a.L.localeCompare(b.L));
  const used=v=>g.filter(x=>x===v).length;
  paint(`<div class="screen"><div class="top"><button class="x" id="quit" aria-label="Sair">✕</button><div class="bar"><i style="width:${(filled-given)/(81-given)*100}%"></i></div><div class="qcount">${filled-given}/${81-given}</div></div>
    <div class="gplay">
      <div class="gsay">${mbox(G.mood||"thinking", M(), G.mood?`data-beat="${G.n}.${G.hints}"`:"")}<div class="bubble left">${esc(msg[0])}<small>${esc(msg[1])}</small></div></div>
      <div class="sdk-count">🔤 Palavras: <b>${G.got.size} de ${total}</b></div>
      <div class="sdk">${cells}</div>
      <div class="keys">${keys.map(k=>`<button class="key ${used(k.v)>=9?"full":""}" data-k="${k.v}">${k.L}</button>`).join("")}<button class="key del" data-k="0" aria-label="Apagar">⌫</button></div>
      <div class="gfound">${gotW.length?gotW.map(wordChip).join(""):`<span class="empty">As palavras que você formar aparecem aqui.</span>`}</div>
      <div id="mean">${G.meanW?meanHTML(G.meanW):""}</div>
      <div class="grow-row small"><button class="btn ghost" id="hint">💡 Dica (${sdkHints()-G.hints})</button><button class="btn ghost" id="giveup">Terminar</button></div>
    </div></div>`, G);
  document.getElementById("quit").onclick=quitGame; keepMatch("G");
  app.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{ G.sel=+b.dataset.c; sfx.tap(); sudokuScreen(); });
  app.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>sudokuPut(+b.dataset.k));
  document.getElementById("hint").onclick=sudokuHint;
  document.getElementById("giveup").onclick=()=>finishSudoku(false);
  bindMeans(sudokuScreen);
}
function sudokuPut(v){
  const i=G.sel; if(i<0) return;
  if(G.P.puz[i]){ toast("Esta letra já veio no tabuleiro"); sfx.no(); return; }
  G.g[i]=v; G.msg=null; G.mood=null;
  if(v){ G.n++; const bad=sdkConflicts(G.g);
    if(bad.has(i)){ sfx.no(); G.mood="oops"; G.msg=[`Oops! “${sdkLetter(v)}” is already in this row, column or box.`, `Opa! “${sdkLetter(v)}” já está nesta linha, coluna ou quadro.`]; }
    else sfx.tap(); }
  sudokuCheck();
}
function sudokuHint(){
  if(G.hints>=sdkHints()){ toast(`Você já usou as ${sdkHints()} dicas`); sfx.no(); return; }
  let i=G.sel; if(i<0 || G.P.puz[i] || G.g[i]===G.P.sol[i]) i=G.g.findIndex((v,k)=>v!==G.P.sol[k]);
  if(i<0) return;
  G.hints++; G.g[i]=G.P.sol[i]; G.sel=i; sfx.ok(); G.mood="happy";
  G.msg=[`Here's a letter: “${sdkLetter(G.P.sol[i])}”.`, `Aqui vai uma letra: “${sdkLetter(G.P.sol[i])}”.`];
  sudokuCheck();
}
function sudokuCheck(){
  sdkFindWords(false);
  if(G.g.every((v,i)=>v===G.P.sol[i])) return finishSudoku(true);
  if(G.g[G.sel]){ const nx=[...Array(81).keys()].map(k=>(G.sel+1+k)%81).find(k=>!G.g[k]); if(nx!==undefined) G.sel=nx; }
  sudokuScreen();
}
function finishSudoku(win){
  const {P}=G, given=P.clues, mine=G.g.filter((v,i)=>v && !P.puz[i] && v===P.sol[i]).length;
  G.ok=mine; G.n=81-given;
  const gotW=[...new Set([...G.got].map(k=>P.words[k].w))], all=[...new Set(P.words.map(x=>x.w))], miss=all.filter(w=>!gotW.includes(w));
  const stats=`<div class="cards3" style="margin-top:14px"><div class="card"><b>🔤 ${G.got.size}/${P.words.length}</b><span>Palavras</span></div><div class="card"><b>🧩 ${mine}</b><span>Letras certas</span></div><div class="card"><b>💡 ${G.hints}</b><span>Dicas</span></div></div>`;
  const extra=`${gotW.length?`<div class="gfound end-list"><small>Palavras que você formou (toque no ? para ver o significado):</small>${gotW.map(wordChip).join("")}</div>`:""}
    ${miss.length?`<div class="gfound end-list"><small>Palavras que faltaram:</small>${miss.map(wordChip).join("")}</div>`:""}<div id="mean"></div>`;
  gameEnd(win, win?"Sudoku resolvido!":"Partida encerrada", stats, extra, G.got.size?[[`${G.got.size} palavra${G.got.size>1?"s":""} formada${G.got.size>1?"s":""}`, G.got.size*SDK_WORD_XP]]:[]);
  bindMeans(null);
}
