/* =========================================================
   ENGLISH SUDOKU — tela (usa src/sudoku-core.js)
   Toque numa célula vazia e depois numa letra. A linha com ⭐ forma uma palavra em inglês:
   ao completá-la, aparece a tradução, a pronúncia e um exemplo.
   ========================================================= */
const SDK_HINTS = 3;
function startSudoku(lv){
  const P=sdkMake(lv);
  G={game:"sudoku", lv, P, g:P.puz.slice(), sel:P.puz.findIndex(v=>!v), hints:0, ok:0, n:0, learned:false, msg:null};
  sudokuScreen();
}
const sdkLetter = v => v ? G.P.letters[v-1] : "";
function wordCard(W, open){
  return `<div class="wcard ${open?"pop":""}"><small>⭐ Palavra completa!</small>
    <div class="ww"><b>${esc(W.w)}</b><button class="spk" data-say-en="${esc(W.w.toLowerCase())}" aria-label="Ouvir">🔊</button></div>
    <div class="wpt">${esc(W.pt)} · <span>pronúncia: ${esc(W.say)}</span></div>
    <div class="wex"><button class="spk" data-say-en="${esc(W.ex)}" aria-label="Ouvir">🔊</button><div><span class="en">${esc(W.ex)}</span><span class="pt">${esc(W.exPt)}</span></div></div></div>`;
}
function sudokuScreen(){
  const {P, g, sel}=G, bad=sdkConflicts(g), sv=g[sel]||0;
  const sr=sel>=0?sel/9|0:-1, sc=sel>=0?sel%9:-1, sb=sel>=0?(sr-sr%3)*9+(sc-sc%3):-1;
  const filled=g.filter(Boolean).length, given=P.clues;
  const msg=G.msg || ["The ⭐ row hides an English word. Can you find it?", "A linha ⭐ esconde uma palavra em inglês. Consegue descobrir?"];
  const cells=g.map((v,i)=>{ const r=i/9|0, c=i%9, fixed=!!P.puz[i], b=(r-r%3)*9+(c-c%3);
    const peer=sel>=0 && i!==sel && (r===sr || c===sc || b===sb), same=sv && v===sv && i!==sel;
    const cls=["sc", fixed?"fx":"", i===sel?"sel":"", peer?"peer":"", same?"same":"", bad.has(i)?"bad":"", r===P.row?"star":"",
      c%3===2&&c<8?"br":"", r%3===2&&r<8?"bb":""].filter(Boolean).join(" ");
    return `<button class="${cls}" data-c="${i}" aria-label="Linha ${r+1}, coluna ${c+1}${v?`: ${sdkLetter(v)}`:""}">${sdkLetter(v)}</button>`; }).join("");
  const keys=P.letters.map((L,k)=>({L,v:k+1})).sort((a,b)=>a.L.localeCompare(b.L));
  const used=v=>g.filter(x=>x===v).length;
  app.innerHTML=`<div class="screen"><div class="top"><button class="x" id="quit" aria-label="Sair">✕</button><div class="bar"><i style="width:${(filled-given)/(81-given)*100}%"></i></div><div class="qcount">${filled-given}/${81-given}</div></div>
    <div class="gplay">
      <div class="gsay">${mbox(G.mood||"thinking")}<div class="bubble left">${esc(msg[0])}<small>${esc(msg[1])}</small></div></div>
      <div class="sdk-wrap"><div class="sdk-stars">${[...Array(9)].map((_,r)=>`<span>${r===P.row?"⭐":""}</span>`).join("")}</div><div class="sdk">${cells}</div></div>
      <div class="keys">${keys.map(k=>`<button class="key ${used(k.v)>=9?"full":""}" data-k="${k.v}">${k.L}</button>`).join("")}<button class="key del" data-k="0" aria-label="Apagar">⌫</button></div>
      <div class="grow-row small"><button class="btn ghost" id="hint">💡 Dica (${SDK_HINTS-G.hints})</button><button class="btn ghost" id="giveup">Terminar</button></div>
      ${G.learned?wordCard(P.word, G.learned==="new"):""}
    </div></div>`;
  if (G.learned==="new") G.learned=true;
  document.getElementById("quit").onclick=quitGame;
  app.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{ G.sel=+b.dataset.c; sfx.tap(); sudokuScreen(); });
  app.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>sudokuPut(+b.dataset.k));
  app.querySelectorAll("[data-say-en]").forEach(b=>b.onclick=e=>{ e.stopPropagation(); sayEn(b.dataset.sayEn); });
  document.getElementById("hint").onclick=sudokuHint;
  document.getElementById("giveup").onclick=()=>finishSudoku(false);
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
  if(G.hints>=SDK_HINTS){ toast("Você já usou as 3 dicas"); sfx.no(); return; }
  let i=G.sel; if(i<0 || G.P.puz[i] || G.g[i]===G.P.sol[i]) i=G.g.findIndex((v,k)=>v!==G.P.sol[k]);
  if(i<0) return;
  G.hints++; G.g[i]=G.P.sol[i]; G.sel=i; sfx.ok(); G.mood="happy";
  G.msg=[`Here's a letter: “${sdkLetter(G.P.sol[i])}”.`, `Aqui vai uma letra: “${sdkLetter(G.P.sol[i])}”.`];
  sudokuCheck();
}
function sudokuCheck(){
  const {P, g}=G, row=[...Array(9)].map((_,c)=>P.row*9+c);
  if(!G.learned && row.every(i=>g[i]===P.sol[i])){ G.learned="new"; G.ok++; sfx.win(); sayEn(P.word.w.toLowerCase()); G.mood="excited";
    G.msg=[`You found the word: ${P.word.w}!`, `Você achou a palavra: ${P.word.w}!`]; }
  if(g.every((v,i)=>v===P.sol[i])) return finishSudoku(true);
  /* próxima célula vazia na mesma linha, para agilizar */
  if(g[G.sel]){ const nx=[...Array(81).keys()].map(k=>(G.sel+1+k)%81).find(k=>!g[k]); if(nx!==undefined) G.sel=nx; }
  sudokuScreen();
}
function finishSudoku(win){
  const {P}=G, given=P.clues, mine=G.g.filter((v,i)=>v && !P.puz[i] && v===P.sol[i]).length;
  G.ok=mine; G.n=81-given;
  const stats=`<div class="cards3" style="margin-top:14px"><div class="card"><b>🔤 ${mine}</b><span>Letras certas</span></div><div class="card"><b>🧩 ${81-given}</b><span>Para preencher</span></div><div class="card"><b>💡 ${G.hints}</b><span>Dicas</span></div></div>`;
  gameEnd(win, win?"Sudoku resolvido!":"Partida encerrada", stats, `<div style="margin-top:14px">${wordCard(P.word, false)}</div>`);
  app.querySelectorAll("[data-say-en]").forEach(b=>b.onclick=e=>{ e.stopPropagation(); sayEn(b.dataset.sayEn); });
}
