/* =========================================================
   MINIJOGOS (aba 🎮 Jogos)
   1) Letter Grid: grade de letras; use as letras em qualquer ordem para formar palavras em inglês que existem.
      Se o jogador travar (2 erros seguidos, 25 s sem achar palavra ou toque na dica), as letras que não continuam nenhuma palavra ficam apagadas.
   2) Treino com o mascote: o mascote fala uma palavra e você monta uma frase real com ela.
   3) English Sudoku (src/sudoku.js) e 4) Missão Sargento, gramática de concurso militar (src/missao.js); 5) Modo Prova, simulado com texto (src/prova.js).
   Cada um tem Fácil, Médio e Difícil. Começa no Fácil; 3 vitórias abrem o próximo nível.
   Progresso em S.games = {grid:{easy, medium, hard}, sentence:{...}} (vitórias por nível).
   ========================================================= */
const GAME_LEVELS = [{id:"easy", name:"Fácil", e:"🌱"}, {id:"medium", name:"Médio", e:"🔥"}, {id:"hard", name:"Difícil", e:"💎"}];
const WINS_TO_UNLOCK = 3;
const GAME_XP = {easy:15, medium:25, hard:40};
const GAMES = {
  grid: {e:"🔤", t:"Letter Grid", pt:"Grade de letras", d:"Use as letras em qualquer ordem e forme palavras em inglês. Se travar, o mascote te ajuda."},
  sentence: {e:"🗨️", t:"Treino com o mascote", pt:"Monte a frase", d:"Seu mascote fala uma palavra e você monta uma frase de verdade com ela."},
  sudoku: {e:"🧩", t:"English Sudoku", pt:"Sudoku de letras", d:"Sudoku 9×9 com letras no lugar dos números. Cada quadro 3×3 esconde palavras de 3 letras em inglês."},
  missao: {e:"🎖️", t:"Missão Sargento", pt:"Gramática de concurso militar", d:"Leve seu mascote até a bandeira! Complete frases, cace erros e suba de patente. Os temas em que você erra voltam mais vezes."},
  prova: {e:"📝", t:"Modo Prova", pt:"Simulado de concurso militar", d:"Um texto para interpretar e questões mais difíceis, sem ajuda no meio. O gabarito comentado vem no fim."}
};
const GAME_START = id => ({grid:startGrid, sentence:startSentence, sudoku:startSudoku, missao:startMissao, prova:startProva})[id];
/* Letter Grid: tamanho da grade, palavras para vencer, tamanho mínimo e letras escondidas (cada palavra certa revela uma) */
const GRID_CFG = {easy:{n:3, target:5, min:3, hide:1}, medium:{n:4, target:10, min:3, hide:3}, hard:{n:5, target:12, min:4, hide:5}};
/* Treino: quantas frases por rodada, acertos para vencer, tamanho das frases, peças falsas e se mostra a tradução antes */
const SENT_CFG = {easy:{rounds:5, need:4, min:2, max:5, fake:2, pt:true}, medium:{rounds:5, need:4, min:4, max:7, fake:4, pt:true}, hard:{rounds:5, need:4, min:5, max:12, fake:6, pt:false}};

const gWins = (g, lv) => ((S.games[g]||{})[lv]) || 0;
const levelOpen = (g, i) => i===0 || gWins(g, GAME_LEVELS[i-1].id) >= WINS_TO_UNLOCK;
let G = null;   // partida atual

/* --------- tela da aba Jogos --------- */
function gamesScreen(){
  const l = mascotLine(M(), "welcome");
  const card = (id) => { const g=GAMES[id];
    const lvls = GAME_LEVELS.map((lv,i)=>{ const op=levelOpen(id,i), w=gWins(id,lv.id);
      const sub = op ? `${w} vitória${w===1?"":"s"}` : `🔒 ${Math.min(gWins(id,GAME_LEVELS[i-1].id),WINS_TO_UNLOCK)}/${WINS_TO_UNLOCK} no ${GAME_LEVELS[i-1].name}`;
      return `<button class="glv ${op?"":"locked"}" data-g="${id}" data-lv="${i}"><span class="e">${op?lv.e:"🔒"}</span><b>${lv.name}</b><small>${sub}</small></button>`; }).join("");
    return `<div class="gcard"><div class="gh"><span class="ge">${g.e}</span><div><h3>${esc(g.t)}</h3><small>${esc(g.pt)}</small></div></div>
      <p>${esc(g.d)}</p><div class="glvs">${lvls}</div></div>`; };
  app.innerHTML = `<div class="screen">${appbar()}
    <div class="hello">${mbox("welcome")}<div class="bubble left">${esc(l[0])}<small>${esc(l[1])}</small></div></div>
    ${resumeHTML("G")}
    <div class="ghead"><h2>🎮 Minijogos</h2><span>Comece no Fácil. Vença ${WINS_TO_UNLOCK} partidas para abrir o próximo nível.</span></div>
    ${card("grid")}${card("sentence")}${card("sudoku")}${CUR.id==="en"?card("missao")+card("prova"):""}
  </div>${nav()}`;
  bindNav(); bindResume();
  app.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{ const id=b.dataset.g, i=+b.dataset.lv;
    if(!levelOpen(id,i)){ b.classList.add("shake"); sfx.no(); setTimeout(()=>b.classList.remove("shake"),400);
      toast(`Vença ${WINS_TO_UNLOCK} partidas no ${GAME_LEVELS[i-1].name} para abrir o ${GAME_LEVELS[i].name}`); return; }
    sfx.tap(); GAME_START(id)(GAME_LEVELS[i].id); });
}
function quitGame(){ if(G) clearTimeout(G.idle); endMatch("G"); G=null; tab="games"; render(); window.scrollTo(0,0); }
function sayEn(text){ speak(text, "en-US"); }

/* fim de partida (os dois jogos): XP, vitórias, sequência e desbloqueio */
function gameEnd(win, title, statsHTML, extraHTML, bonus){
  endMatch("G");
  const g=G.game, lv=G.lv, i=GAME_LEVELS.findIndex(x=>x.id===lv), before=gWins(g,lv);
  const lines=[];
  if (win){ S.games[g]=S.games[g]||{}; S.games[g][lv]=before+1; lines.push([`Vitória no ${GAME_LEVELS[i].name}`, GAME_XP[lv]]); }
  else lines.push(["Partida jogada", TRY_BONUS]);
  (bonus||[]).forEach(x=>lines.push(x));
  if (touchDay()) lines.push([`Sequência de ${S.streak} dia${S.streak>1?"s":""}`, 5*Math.min(S.streak,7)]);
  const total=lines.reduce((s,x)=>s+x[1],0); addXP(total);
  S.history.push({d:dayStr(), t:`${GAMES[g].t} · ${GAME_LEVELS[i].name}`, c:G.ok||0, n:G.n||0, xp:total, lang:CUR.id}); S.history=S.history.slice(-40);
  const unlockedNow = win && i<2 && before+1===WINS_TO_UNLOCK;
  const news=checkAch(); persist();
  const mood=win?"celebrate":"encourage", l=mascotLine(M(), win?"excited":"encourage");
  const left = win && i<2 && !unlockedNow && before+1<WINS_TO_UNLOCK ? WINS_TO_UNLOCK-before-1 : 0;
  app.innerHTML=`<div class="screen"><div class="end">${mbox(mood)}
      <h2>${esc(title)}</h2><div class="sub">${GAMES[g].e} ${esc(GAMES[g].t)} · ${GAME_LEVELS[i].name}</div>
      <div class="bubble">${esc(l[0])}<small>${esc(l[1])}</small></div>
      ${statsHTML}
      <div class="xpl">${lines.map(x=>`<div><span>${esc(x[0])}</span><b>+${x[1]} XP</b></div>`).join("")}</div>
      ${unlockedNow?`<div class="newach"><b>${GAME_LEVELS[i+1].e} Nível ${GAME_LEVELS[i+1].name} desbloqueado!</b>Você venceu ${WINS_TO_UNLOCK} partidas no ${GAME_LEVELS[i].name}.</div>`:""}
      ${left?`<div class="newach"><b>🔓 Falta${left>1?"m":""} ${left} vitória${left>1?"s":""}</b>para abrir o nível ${GAME_LEVELS[i+1].name}.</div>`:""}
      ${news.map(a=>`<div class="newach"><b>${a.e} Conquista: ${esc(a.t)}</b>${esc(a.d)}</div>`).join("")}
      ${extraHTML||""}
    </div><div class="foot"><button class="btn" id="again" style="margin-bottom:10px">Jogar de novo</button><button class="btn ghost" id="back">Voltar aos jogos</button></div></div>`;
  if (win){ sfx.win(); confetti(unlockedNow?110:60); } else sfx.tap();
  const {game, lv:lvl}=G;
  document.getElementById("again").onclick=()=>{ sfx.tap(); GAME_START(game)(lvl); };
  document.getElementById("back").onclick=quitGame;
  app.querySelectorAll("[data-say]").forEach(b=>b.onclick=()=>sayEn(b.dataset.say));
  window.scrollTo(0,0);
}

/* ================== 1) LETTER GRID ================== */
const WSET = new Set(WORDS_EN);
const WPRE = new Set(); WORDS_EN.forEach(w=>{ for(let k=1;k<w.length;k++) WPRE.add(w.slice(0,k)); });
const LETTER_BAG = "eeeeeeeeeeeaaaaaaaaiiiiiiiooooooonnnnnnrrrrrrttttttssssssllllldddduuuucccmmmppphhggbbyyffwwkvxjz";
const VOWELS = "aeiou";
/* palavras que dá para montar com as letras (cada letra da grade usada uma vez, em qualquer ordem) */
const countL = arr => { const m={}; for(const ch of arr) m[ch]=(m[ch]||0)+1; return m; };
function solveGrid(letters, n, min, blocked){
  const have=countL(letters.filter((_,i)=>!(blocked&&blocked.has(i))));
  return WORDS_EN.filter(w=>{ if(w.length<min) return false; const need=countL(w); for(const ch in need) if((have[ch]||0)<need[ch]) return false; return true; });
}
/* ajuda quando o jogador trava: quais letras ainda continuam alguma palavra a partir do que já foi escolhido */
function gridUseful(){
  const prefix=G.path.map(i=>G.letters[i]).join(""), left=solveGrid(G.letters, G.cfg.n, G.cfg.min, G.hidden).filter(w=>!G.found.includes(w) && w.startsWith(prefix) && w.length>prefix.length);
  return new Set(left.map(w=>w[prefix.length]));
}
const GRID_IDLE = 25000;
/* significado da palavra: botão ? ao lado de cada palavra achada abre um balão com o mascote */
const wordChip = w => `<span class="wq"><button class="w" data-say-en="${w}">🔊 ${w}</button><button class="q" data-mean="${w}" aria-label="Significado de ${w}">?</button></span>`;
function meanHTML(w){ const x=WORD_MEAN[w]||{}; return `<div class="mcloud">${mbox("welcome")}<div class="bubble left"><b>${esc(w)}</b> = ${esc(x.m||"sem tradução aqui")}${x.b?`<small>forma de “${esc(x.b)}”</small>`:`<small>toque em 🔊 para ouvir</small>`}</div></div>`; }
function bindMeans(rerender){ app.querySelectorAll("[data-say-en]").forEach(b=>b.onclick=()=>sayEn(b.dataset.sayEn));
  app.querySelectorAll("[data-mean]").forEach(b=>b.onclick=()=>{ const w=b.dataset.mean; sfx.tap(); sayEn(w);
  if(rerender){ G.meanW = G.meanW===w ? null : w; return rerender(); }
  const box=document.getElementById("mean"); if(box) box.innerHTML = box.dataset.w===w ? "" : meanHTML(w); if(box) box.dataset.w = box.dataset.w===w ? "" : w; }); }   // 25 s sem achar palavra = ajuda liga
function makeGrid(lv){
  const {n, target, min}=GRID_CFG[lv]; let best=null;
  for(let t=0;t<400;t++){
    const letters=[...Array(n*n)].map(()=>LETTER_BAG[Math.random()*LETTER_BAG.length|0]);
    const v=letters.filter(x=>VOWELS.includes(x)).length; if(v<Math.ceil(n*n*.3) || v>Math.ceil(n*n*.55)) continue;
    const words=solveGrid(letters, n, min);
    /* esconde algumas letras, mas deixa sempre ao menos 2 palavras possíveis com as letras visíveis */
    const hidden=new Set(shuffle([...Array(n*n).keys()]).slice(0,GRID_CFG[lv].hide));
    const open=solveGrid(letters, n, min, hidden).length;
    if(open<2) continue;
    if(!best || words.length>best.words.length) best={letters, words, hidden:[...hidden]};
    if(words.length>=target*2) break;
  }
  return best;
}
function startGrid(lv){
  const cfg=GRID_CFG[lv], {letters, words, hidden}=makeGrid(lv);
  G={game:"grid", lv, cfg, letters, words, hidden:new Set(hidden), found:[], path:[], hints:0, ok:0, n:0, msg:null, miss:0, assist:false};
  gridScreen();
}
function gridScreen(){
  const {cfg, letters, found, path}=G, n=cfg.n, cur=path.map(i=>letters[i]).join("");
  const useful=G.assist?gridUseful():null;
  const msg=G.msg || ["Use the letters in any order to make words!", "Use as letras em qualquer ordem para formar palavras!"];
  paint(`<div class="screen"><div class="top"><button class="x" id="quit" aria-label="Sair">✕</button><div class="bar"><i style="width:${Math.min(1,found.length/cfg.target)*100}%"></i></div><div class="qcount">${found.length}/${cfg.target}</div></div>
    <div class="gplay">
      <div class="gsay">${mbox(G.mood||"thinking", M(), `data-beat="${G.n}.${G.hints}.${G.assist?1:0}"`)}<div class="bubble left">${esc(msg[0])}<small>${esc(msg[1])}</small></div></div>
      <div class="gword ${cur?"":"empty"}">${cur?esc(cur.toUpperCase()):`Forme palavras com ${cfg.min}+ letras`}</div>
      <div class="grid" style="grid-template-columns:repeat(${n},1fr);max-width:${n*74}px">${letters.map((ch,i)=>G.hidden.has(i)?`<button class="gl hid" data-i="${i}" aria-label="Letra escondida">?</button>`:`<button class="gl ${path.includes(i)?"on":""} ${useful&&!path.includes(i)&&!useful.has(ch)?"far":""} ${G.just&&G.just.includes(i)?"reveal":""}" data-i="${i}">${ch.toUpperCase()}</button>`).join("")}</div>
      <div class="grow-row"><button class="btn ghost" id="clear">Apagar</button><button class="btn" id="send" ${cur.length?"":"disabled"}>Enviar</button></div>
      <div class="gfound">${found.length?found.map(wordChip).join(""):`<span class="empty">As palavras que você achar aparecem aqui.</span>`}</div>
      <div id="mean">${G.meanW?meanHTML(G.meanW):""}</div>
      <div class="grow-row small"><button class="btn ghost" id="hint">💡 Dica${G.assist?" · ajuda ligada":""}</button><button class="btn ghost" id="giveup">Terminar</button></div>
    </div></div>`, G);
  document.getElementById("quit").onclick=quitGame;
  G.just=null; keepMatch("G");
  clearTimeout(G.idle); const me=G;
  if(!G.assist) G.idle=setTimeout(()=>{ if(G!==me || G.assist || !document.querySelector(".grid")) return; G.assist=true; G.mood="encourage";
    G.msg=["Stuck? I dimmed the letters that don't lead to a word.", "Travou? Apaguei as letras que não levam a nenhuma palavra."]; gridScreen(); }, GRID_IDLE);
  app.querySelectorAll(".gl").forEach(b=>b.onclick=()=>{ const i=+b.dataset.i, p=G.path;
    if(G.hidden.has(i)){ b.classList.add("shake"); sfx.no(); setTimeout(()=>b.classList.remove("shake"),350); toast("Acerte uma palavra para revelar uma letra escondida"); return; }
    if(p[p.length-1]===i){ p.pop(); sfx.tap(); return gridScreen(); }                 // toque de novo na última: desfaz
    if(p.includes(i)) return;
    p.push(i); sfx.tap(); gridScreen(); });
  document.getElementById("clear").onclick=()=>{ G.path=[]; sfx.tap(); gridScreen(); };
  document.getElementById("send").onclick=sendGridWord;
  document.getElementById("hint").onclick=gridHint;
  document.getElementById("giveup").onclick=()=>finishGrid(false);
  app.querySelectorAll("[data-say]").forEach(b=>b.onclick=()=>sayEn(b.dataset.say));
  bindMeans(gridScreen);
}
function sendGridWord(){
  const path=G.path, w=path.map(i=>G.letters[i]).join(""); G.path=[]; G.n++;
  const miss=()=>{ G.miss++; if(G.miss>=2 && !G.assist){ G.assist=true; G.msg=[G.msg[0]+" I'll help: letters that don't lead to a word are dimmed.", G.msg[1]+" Vou te ajudar: apaguei as letras que não levam a nenhuma palavra."]; } };
  if (w.length<G.cfg.min){ G.msg=[`Use at least ${G.cfg.min} letters!`, `Use pelo menos ${G.cfg.min} letras!`]; G.mood="oops"; sfx.no(); miss(); }
  else if (G.found.includes(w)){ G.msg=["You already found that one!", "Essa você já achou!"]; G.mood="surprised"; sfx.no(); }
  else if (WSET.has(w)){ G.found.push(w); G.ok++; G.mood="happy"; sfx.ok(); sayEn(w); G.miss=0; G.assist=false;
    const l=mascotLine(M(),"happy"); G.msg=[`${w.toUpperCase()}! ${l[0]}`, `${l[1]} Toque no ? para ver o significado.`];
    /* cada palavra certa revela uma letra escondida */
    const rv=[...G.hidden].slice(0,1);
    if(rv.length){ rv.forEach(h=>G.hidden.delete(h)); G.just=rv; G.mood="surprised";
      G.msg=[`${w.toUpperCase()}! And look: a new letter appeared!`, `${w.toUpperCase()}! E olha: apareceu uma letra nova!`]; } }
  else { G.msg=[`Hmm, “${w}” isn't a word I know. Try again!`, `Hmm, “${w}” não é uma palavra que eu conheço. Tenta de novo!`]; G.mood="oops"; sfx.no(); miss(); }
  if (G.found.length>=G.cfg.target) return finishGrid(true);
  gridScreen();
}
function gridHint(){
  const vis=solveGrid(G.letters, G.cfg.n, G.cfg.min, G.hidden), left=vis.filter(w=>!G.found.includes(w)).sort((a,b)=>a.length-b.length);
  if(!left.length){ toast("Você já achou todas!"); return; }
  const w=left[G.hints % left.length]; G.hints++; G.assist=true;
  G.msg=[`Try a ${w.length}-letter word that starts with “${w.slice(0,2).toUpperCase()}”.`, `Procure uma palavra de ${w.length} letras que começa com “${w.slice(0,2).toUpperCase()}”.`];
  G.mood="thinking"; sfx.tap(); gridScreen();
}
function finishGrid(win){
  const miss=G.words.filter(w=>!G.found.includes(w)).sort((a,b)=>b.length-a.length).slice(0,8);
  const stats=`<div class="cards3" style="margin-top:14px"><div class="card"><b>🔤 ${G.found.length}</b><span>Palavras</span></div><div class="card"><b>🎯 ${G.cfg.target}</b><span>Meta</span></div><div class="card"><b>💡 ${G.hints}</b><span>Dicas</span></div></div>`;
  const extra=`${G.found.length?`<div class="gfound end-list"><small>Suas palavras (toque no ? para ver o significado):</small>${G.found.map(wordChip).join("")}</div>`:""}
    ${miss.length?`<div class="gfound end-list"><small>Outras palavras que dava para formar:</small>${miss.map(wordChip).join("")}</div>`:""}<div id="mean"></div>`;
  gameEnd(win, win?"Grade completa!":"Partida encerrada", stats, extra);
  bindMeans(null);
}

/* ================== 2) TREINO COM O MASCOTE ================== */
const STOP = new Set("the a an and or but to of in on at for is are was were be been i you he she it we they me my your his her its our their this that these those do does did can could would will shall should have has had not no yes so if as with from by up out about what where when how who why which there here just very too please thanks thank let's let im it's that's don't i'm i'll i'd you're der die das und ich du er sie es wir ihr ist bin sind ein eine nicht ja nein mit von zu in im am".split(" "));
const clean = w => w.toLowerCase().replace(/[^a-zà-ÿßäöü'’-]/gi,"").replace(/’/g,"'");
function sentencePool(){
  const out=[], seen=new Set();
  const add=(x, from)=>{
    if(!x.ex || /…|\.\.\./.test(x.ex) || seen.has(x.ex)) return; seen.add(x.ex);
    const words=x.ex.split(" "), keys=[...new Set(words.filter((w,k)=>!(k>0 && /^[A-ZÄÖÜ]/.test(w) && CUR.id!=="de")).map(clean).filter(w=>w.length>=3 && !STOP.has(w)))];
    if(!keys.length) return;
    /* a palavra do mascote varia: sorteia entre as palavras importantes da frase */
    out.push({en:x.ex, pt:x.pt.replace(/\s*\(.*?\)/g,"").replace(/\s+([.,!?])/g,"$1").trim(), words, keys, key:keys[Math.random()*keys.length|0], from});
  };
  CUR.blocks.filter(b=>blockOpen(b)).forEach(b=>b.phases.forEach(p=>p.reading.forEach(x=>add(x, b.title))));
  if(CUR.id==="en" && typeof TRAIN_EN!=="undefined") TRAIN_EN.forEach(x=>add(x, "Treino"));
  return out;
}
/* falas do treino sem repetir em sequência */
const _tbags={};
function pickLine(kind){ const list=TRAIN_TALK[kind];
  if(!_tbags[kind] || !_tbags[kind].length) _tbags[kind]=shuffle(list.map((_,i)=>i));
  return list[_tbags[kind].pop()]; }
function startSentence(lv){
  const cfg=SENT_CFG[lv], pool=sentencePool();
  let fit=pool.filter(s=>s.words.length>=cfg.min && s.words.length<=cfg.max);
  if (fit.length<cfg.rounds) fit=pool.slice().sort((a,b)=>(lv==="easy"?a.words.length-b.words.length:b.words.length-a.words.length)).slice(0,Math.max(cfg.rounds,fit.length));
  /* evita repetir as frases das últimas rodadas */
  const recent=new Set(S.trainSeen||[]), fresh=shuffle(fit.filter(s=>!recent.has(s.en))), old=shuffle(fit.filter(s=>recent.has(s.en)));
  const picks=fresh.concat(old).slice(0,cfg.rounds);
  S.trainSeen=(S.trainSeen||[]).filter(e=>!picks.some(s=>s.en===e)).concat(picks.map(s=>s.en)).slice(-80); persist();
  G={game:"sentence", lv, cfg, pool, picks, k:0, ok:0, n:0, res:[]};
  sentenceIntro();
}
function sentenceIntro(){
  const l=CUR.id==="en" && typeof TRAIN_TALK!=="undefined" ? pickLine("intro") : [`Training time! I say a word, you build a real sentence with it.`, `Hora do treino! Eu falo uma palavra e você monta uma frase de verdade com ela.`];
  app.innerHTML=`<div class="screen"><div class="top"><button class="x" id="quit" aria-label="Sair">✕</button><div class="bar"><i style="width:0%"></i></div><div class="qcount">0/${G.picks.length}</div></div>
    <div class="end" style="padding-top:8px">${mbox("excited")}<h2>Treino com ${esc(MASCOTS[M()].name)}</h2><div class="sub">${GAME_LEVELS.find(x=>x.id===G.lv).name} · ${G.picks.length} frases · acerte ${G.cfg.need} para vencer</div>
      <div class="bubble">${esc(l[0])}<small>${esc(l[1])}</small></div>
      <div class="tip" style="text-align:left;margin-top:14px">💡 ${G.cfg.fake?`Cuidado: no meio das peças tem ${G.cfg.fake} palavra${G.cfg.fake>1?"s":""} que não faz${G.cfg.fake>1?"em":""} parte da frase. `:""}${G.cfg.pt?"A tradução aparece para te ajudar.":"No Difícil, a tradução só aparece depois que você responde."} Depois de cada frase, repita em voz alta!</div>
    </div><div class="foot"><button class="btn" id="go">Começar</button></div></div>`;
  document.getElementById("quit").onclick=quitGame; keepMatch("G");
  document.getElementById("go").onclick=()=>{ sfx.tap(); sentenceQ(); };
}
function sentenceQ(){
  if (G.k>=G.picks.length) return finishSentence();
  const s=G.cur=G.picks[G.k], cfg=G.cfg;
  const ask=CUR.id!=="en" || typeof TRAIN_TALK==="undefined" ? ["Your word is:", "Monte uma frase com"]
    : (G.k===G.picks.length-1 ? (l=>[l[0]+" Your word is:", l[1]+" Monte com"])(pickLine("last")) : pickLine("ask"));
  const mine=new Set(s.words.map(clean));
  const fakes=shuffle([...new Set(G.pool.flatMap(o=>o.words).filter(w=>!mine.has(clean(w)) && clean(w).length>1))]).slice(0,cfg.fake);
  const pieces=shuffle(s.words.concat(fakes));
  app.innerHTML=`<div class="screen"><div class="top"><button class="x" id="quit" aria-label="Sair">✕</button><div class="bar"><i style="width:${G.k/G.picks.length*100}%"></i></div><div class="qcount">${G.k+1}/${G.picks.length}</div></div>
    <div class="q"><div class="gsay">${mbox(["welcome","thinking","excited","encourage"][G.k%4])}<div class="bubble left">${esc(ask[0])} <b class="kw">${esc(s.key)}</b> <button class="spk" data-say="${esc(s.key)}" style="width:26px;height:26px;font-size:12px;vertical-align:middle" aria-label="Ouvir">🔊</button><small>${esc(ask[1])} “${esc(s.key)}”</small></div></div>
      ${cfg.pt?`<div class="sit"><span>🇧🇷</span><span>${esc(s.pt)}</span></div>`:""}
      <h3>Monte a frase</h3>
      <div id="body"><div class="slot" id="slot"></div><div class="bank">${pieces.map(w=>`<button class="w">${esc(w)}</button>`).join("")}</div></div></div>
    <div class="foot" id="foot"><div class="fb" id="fb"></div><button class="btn" id="check" disabled>Verificar</button></div></div>`;
  document.getElementById("quit").onclick=quitGame;
  app.querySelectorAll("[data-say]").forEach(b=>b.onclick=()=>speak(b.dataset.say));
  keepMatch("G"); setTimeout(()=>speak(s.key), 250);
  const btn=document.getElementById("check"), slot=document.getElementById("slot"), picked=[];
  app.querySelectorAll(".bank .w").forEach(b=>b.onclick=()=>{
    if(b.classList.contains("used")||btn.dataset.locked) return; b.classList.add("used"); sfx.tap();
    const c=document.createElement("button"); c.className="w"; c.textContent=b.textContent; slot.appendChild(c); picked.push({c,b});
    c.onclick=()=>{ if(btn.dataset.locked) return; c.remove(); b.classList.remove("used"); picked.splice(picked.findIndex(p=>p.c===c),1); btn.disabled=!picked.length; };
    btn.disabled=false; });
  btn.onclick=()=>{ btn.dataset.locked=1; const ok=norm(picked.map(p=>p.b.textContent).join(" "))===norm(s.en);
    G.n++; if(ok) G.ok++; G.res.push({s, ok}); keepMatch("G");
    const foot=document.getElementById("foot"), fb=document.getElementById("fb"), l=mascotLine(M(), ok?"happy":"oops");
    foot.className="foot "+(ok?"ok":"no"); ok?sfx.ok():sfx.no();
    fb.innerHTML=`${mbox(ok?"happy":"encourage")}<div><span class="h">${esc(l[0])}</span><span class="pt">${esc(l[1])}</span>
      <p>${ok?"":"Frase certa: "}<b>${esc(s.en)}</b> <button class="spk" data-say="${esc(s.en)}" style="width:26px;height:26px;font-size:12px;vertical-align:middle" aria-label="Ouvir">🔊</button><br><span style="color:var(--muted)">${esc(s.pt)}</span></p>
      <p style="font-size:13px">🗣️ Agora repita em voz alta, igual ao ${esc(MASCOTS[M()].name)}!</p></div>`;
    fb.querySelector("[data-say]").onclick=()=>speak(s.en);
    setTimeout(()=>speak(s.en), 350);
    btn.textContent="Continuar"; btn.onclick=()=>{ sfx.tap(); G.k++; sentenceQ(); }; };
  window.scrollTo(0,0);
}
function finishSentence(){
  const win=G.ok>=G.cfg.need;
  const stats=`<div class="cards3" style="margin-top:14px"><div class="card"><b>✅ ${G.ok}</b><span>Acertos</span></div><div class="card"><b>🎯 ${G.cfg.need}</b><span>Para vencer</span></div><div class="card"><b>🗨️ ${G.picks.length}</b><span>Frases</span></div></div>`;
  const wrong=G.res.filter(r=>!r.ok);
  const extra=wrong.length?`<div class="gfound end-list"><small>Treine de novo estas frases:</small>${wrong.map(r=>`<button class="w" data-say="${esc(r.s.en)}">🔊 ${esc(r.s.en)}</button>`).join("")}</div>`:"";
  gameEnd(win, win?"Treino vencido!":"Treino feito!", stats, extra);
  app.querySelectorAll("[data-say]").forEach(b=>b.onclick=()=>speak(b.dataset.say));
}
