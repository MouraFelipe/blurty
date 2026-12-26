/* =========================================================
   PARTIDA EM ANDAMENTO
   1) paint(): redesenha a tela mexendo só no que mudou. Antes, cada toque refazia a tela inteira e ela
      piscava, porque a animação de entrada rodava de novo.
   2) A partida é guardada a cada passo. Se o celular encerrar o app em segundo plano, o mapa e a aba Jogos
      oferecem "Continuar de onde parou". Sair no ✕ ou terminar apaga a partida guardada.
   Fica em uma chave à parte, sem mexer no progresso: {G: minijogo, L: fase, revisão, desafio ou teste}.
   ========================================================= */

/* --------- redesenhar sem piscar --------- */
const bare = el => el.outerHTML.replace(/\bm\d+_/g,"");      // o desenho do mascote ganha ids novos a cada vez
function sync(old, now){
  const a=[...old.childNodes], b=[...now.childNodes];
  b.forEach((n,i)=>{ const o=a[i];
    if(!o) return old.appendChild(n);
    if(o.nodeType!==n.nodeType || o.nodeName!==n.nodeName) return o.replaceWith(n);
    if(n.nodeType!==1){ if(o.nodeValue!==n.nodeValue) o.nodeValue=n.nodeValue; return; }
    if(n.nodeName==="svg" || n.classList.contains("mbox")){ if(bare(o)!==bare(n)) o.replaceWith(n); return; }   // mascote igual continua a animação
    [...o.attributes].forEach(t=>{ if(!n.hasAttribute(t.name)) o.removeAttribute(t.name); });
    [...n.attributes].forEach(t=>{ if(o.getAttribute(t.name)!==t.value) o.setAttribute(t.name, t.value); });
    sync(o, n); });
  a.slice(b.length).forEach(x=>x.remove());
}
/* owner diz de quem é a tela (a partida, por exemplo): o mesmo dono só atualiza, dono novo entra com a animação */
function paint(html, owner){
  const on=app.firstElementChild;
  if(!on || on._owner!==owner){ app.innerHTML=html; app.firstElementChild._owner=owner; return; }
  const t=document.createElement("template"); t.innerHTML=html; sync(app, t.content);
}

/* --------- guardar e continuar --------- */
const MATCH_KEY = KEY+"-partida";
let LIVE = null;                                             // "G" ou "L" enquanto há partida na tela
const readMatches = ()=>{ try{ return JSON.parse(localStorage.getItem(MATCH_KEY)) || {}; }catch(e){ return {}; } };
function writeMatches(d){ try{ Object.keys(d).length ? localStorage.setItem(MATCH_KEY, JSON.stringify(d)) : localStorage.removeItem(MATCH_KEY); }catch(e){} }
function keepMatch(kind){ LIVE=kind; const d=readMatches(); d[kind]=kind==="G"?packGame():packLesson(); writeMatches(d); }
function dropMatch(kind){ const d=readMatches(); delete d[kind]; writeMatches(d); }
function endMatch(kind){ if(LIVE!==kind) return; LIVE=null; dropMatch(kind); }

const GAME_STATE = {grid:["letters","words","found","path","hints","ok","n","miss","assist","msg","mood","meanW"],
  sentence:["picks","k","ok","n","res"], sudoku:["P","g","sel","hints","ok","n","msg","mood","meanW"], missao:["picks","k","ok","n","res","news"], prova:["picks","ord","ans","k","ok","n","on"]};
function packGame(){ const o={game:G.game, lv:G.lv, course:CUR.id}; GAME_STATE[G.game].forEach(k=>o[k]=G[k]);
  if(G.hidden) o.hidden=[...G.hidden]; if(G.got) o.got=[...G.got]; return o; }
function resumeGame(d){
  LIVE="G"; G={...d};
  if(d.game==="grid"){ G.cfg=GRID_CFG[d.lv]; G.hidden=new Set(d.hidden); gridScreen(); }
  else if(d.game==="sudoku"){ G.got=new Set(d.got); sudokuScreen(); }
  else if(d.game==="missao"){ G.k=G.n; G.n?missaoQ():missaoIntro(); }                                  // questão já respondida não volta
  else if(d.game==="prova") G.on?provaQ():provaIntro();
  else { G.cfg=SENT_CFG[d.lv]; G.pool=sentencePool(); G.k=G.n; G.n?sentenceQ():sentenceIntro(); }   // frase já respondida não volta
}
/* exercício já respondido não volta: o acerto e o XP dele já contaram */
function packLesson(){
  const left=L.cur && !L.told ? [L.cur, ...L.queue] : L.queue;
  return {mode:L.mode, id:L.mode==="phase"?L.p.id:L.mode==="mastery"?L.b.id:L.mode==="challenge"?L.c.id:null, course:CUR.id, started:!!L.cur,
    left:left.map(q=>[q.qid, q.kind]), total:L.total, need:L.need, revenge:L.revenge, n:L.n, ok:L.ok, mistakes:L.mistakes, xp:L.xp, cleared:L.cleared, row:L.row};
}
function resumeLesson(d){
  LIVE="L"; const x=PHASES[d.id];
  L={...d, queue:d.left.map(([id,kind])=>({...QUESTIONS[id], kind}))};
  if(d.mode==="phase"){ L.p=x.p; L.b=x.b; } else if(d.mode==="mastery") L.b=MAIN.find(b=>b.id===d.id); else if(d.mode==="challenge") L.c=CH_BY_ID[d.id];
  !d.started && d.mode==="phase" ? learnCard() : !d.started && d.mode==="challenge" ? chalCard() : nextQ();
}
/* o que aparece no cartão; null se não há partida, se é de outro idioma ou se o conteúdo mudou desde então */
function matchCard(kind){
  const d=readMatches()[kind]; if(!d || d.course!==CUR.id) return null;
  try{
    if(kind==="G"){ const g=GAMES[d.game], lv=GAME_LEVELS.find(x=>x.id===d.lv);
      const s=d.game==="grid" ? `${d.found.length} de ${GRID_CFG[d.lv].target} palavras`
        : d.game==="sudoku" ? `${d.g.filter(Boolean).length-d.P.clues} de ${81-d.P.clues} letras` : d.game==="missao" ? `questão ${Math.min(d.n+1,d.picks.length)} de ${d.picks.length}`
        : d.game==="prova" ? `questão ${d.k+1} de ${d.picks.length}` : `frase ${Math.min(d.n+1,d.picks.length)} de ${d.picks.length}`;
      return {d, t:`${g.e} ${g.t} · ${lv.name}`, s}; }
    if(!d.left.every(([id])=>QUESTIONS[id])) return null;
    const t=d.mode==="phase" ? `${PHASES[d.id].p.emoji} ${PHASES[d.id].p.title}` : d.mode==="mastery" ? `🎓 Teste de domínio · ${MAIN.find(b=>b.id===d.id).title}`
      : d.mode==="challenge" ? `🎁 Desafio surpresa · ${CH_BY_ID[d.id].b.title}` : "🔁 Revisão";
    return {d, t, s:d.started ? `exercício ${Math.min(d.n+1,d.total)} de ${d.total}` : "cartão Aprenda"};
  }catch(e){ return null; }
}
function resumeHTML(...kinds){ return kinds.map(k=>{ const c=matchCard(k); return !c ? "" :
  `<div class="resume"><button class="rgo" data-resume="${k}"><span class="ic">▶️</span><span><small>Continuar de onde parou</small><b>${esc(c.t)}</b><span class="g">${esc(c.s)}</span></span></button><button class="rx" data-drop="${k}" aria-label="Descartar a partida guardada">✕</button></div>`; }).join(""); }
function bindResume(){
  app.querySelectorAll("[data-resume]").forEach(b=>b.onclick=()=>{ const k=b.dataset.resume, c=matchCard(k); sfx.tap();
    try{ k==="G"?resumeGame(c.d):resumeLesson(c.d); window.scrollTo(0,0); }catch(e){ console.warn("[partida]", e); dropMatch(k); LIVE=null; G=null; render(); toast("Não deu para continuar essa partida"); } });
  app.querySelectorAll("[data-drop]").forEach(b=>b.onclick=()=>{ sfx.tap(); dropMatch(b.dataset.drop); render(); });
}
/* a próxima atividade do mapa é a mesma que está guardada: um cartão só */
function sameAsNext(nx){ const c=matchCard("L"), d=c && c.d;
  return !!d && d.mode===nx.type && (nx.type==="review" || d.id===(nx.p||nx.b||nx.c||{}).id); }
