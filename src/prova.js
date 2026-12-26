/* =========================================================
   MODO PROVA — tela (textos e questões em src/prova-data.js)
   10 questões: 1 texto com 4 perguntas de interpretação + 6 de gramática. Sem correção no meio; o gabarito
   comentado vem no fim. Vence com 8 (80%). Questões inéditas saem primeiro.
   S.prova = {q:{id:1|0 na última vez}, first:{nível:[respondidas, certas na 1ª vez]}}: só a 1ª vez mede de verdade,
   porque depois dá para acertar de memória. Tema errado aqui volta na Missão Sargento.
   ========================================================= */
const PV_NEED = 8, PV_GRAM_N = 6, PV_GOAL = 80;
const PV_Q = {};                                             // id -> {q, opts, why, text?, theme?}
PV_TEXTS.forEach(t=>t.q.forEach(([q,o,why],i)=>PV_Q[`${t.id}:${i}`]={q, opts:o.split("|"), why, text:t}));
GAME_LEVELS.forEach(({id})=>PV_GRAM.filter(g=>g[0]===id).forEach(([,theme,q,o,why],i)=>PV_Q[`g-${id}:${i}`]={q, opts:o.split("|"), why, theme}));
const pvSeen = id => id in (S.prova.q||{});
const pvFirst = lv => (S.prova.first||{})[lv] || [0,0];
const pvRate = lv => { const [n,ok]=pvFirst(lv); return n?Math.round(ok/n*100):0; };
function pvPick(lv){
  const texts=shuffle(PV_TEXTS.filter(t=>t.lv===lv)), left=t=>t.q.filter((_,i)=>!pvSeen(`${t.id}:${i}`)).length;
  const fresh=texts.filter(left), t=fresh[0] || texts.find(x=>x.id!==S.prova.lastText) || texts[0];
  const pool=shuffle(Object.keys(PV_Q).filter(id=>id.startsWith(`g-${lv}:`))).sort((a,b)=>pvSeen(a)-pvSeen(b));
  const out=[], th=new Set();
  pool.forEach(id=>{ if(out.length<PV_GRAM_N && !th.has(PV_Q[id].theme)){ th.add(PV_Q[id].theme); out.push(id); } });     // um tema por questão
  return t.q.map((_,i)=>`${t.id}:${i}`).concat(shuffle(out));
}
function startProva(lv){
  const picks=pvPick(lv);
  G={game:"prova", lv, picks, ord:picks.map(()=>shuffle([0,1,2,3])), ans:picks.map(()=>null), k:0, ok:0, n:0, on:false};
  provaIntro();
}
const pvMeter = lv => { const [n,ok]=pvFirst(lv); return `<div class="rank"><span class="re">🎯</span><div><small>Acertos em questões inéditas</small><b>${n?`${ok} de ${n} (${pvRate(lv)}%)`:"Ainda sem dados"}</b>
    <div class="pbar" style="margin-top:6px"><i style="width:${pvRate(lv)}%"></i></div><small>Meta: ${PV_GOAL}%. Questão repetida não entra nesta conta.</small></div></div>`; };
function provaIntro(){
  const lv=GAME_LEVELS.find(x=>x.id===G.lv);
  app.innerHTML=`<div class="screen"><div class="top"><button class="x" id="quit" aria-label="Sair">✕</button><div class="bar"><i style="width:0%"></i></div><div class="qcount">0/${G.picks.length}</div></div>
    <div class="end" style="padding-top:8px">${mbox("thinking")}<h2>Modo Prova</h2><div class="sub">${lv.name} · 1 texto e ${G.picks.length} questões · acerte ${PV_NEED} para passar</div>
      <div class="bubble">Take your time. Read everything twice!<small>Sem pressa. Leia tudo duas vezes!</small></div>
      ${pvMeter(G.lv)}
      <div class="tip" style="text-align:left;margin-top:14px">💡 Como na prova, não há tradução nem correção no meio. Dá para voltar e trocar a resposta. O gabarito comentado aparece no fim.</div>
    </div><div class="foot"><button class="btn" id="go">Começar a prova</button></div></div>`;
  document.getElementById("quit").onclick=quitGame; keepMatch("G");
  document.getElementById("go").onclick=()=>{ sfx.tap(); G.on=true; provaQ(); };
  window.scrollTo(0,0);
}
function provaQ(){
  const id=G.picks[G.k], x=PV_Q[id], N=G.picks.length, last=G.k===N-1;
  app.innerHTML=`<div class="screen"><div class="top"><button class="x" id="quit" aria-label="Sair">✕</button><div class="bar"><i style="width:${G.k/N*100}%"></i></div><div class="qcount">${G.k+1}/${N}</div></div>
    <div class="q pv">${x.text?`<details class="ptext" open><summary>📄 ${esc(x.text.t)}</summary>${x.text.x.map(p=>`<p>${esc(p)}</p>`).join("")}</details>`:""}
      <div class="type">Questão ${G.k+1} · ${x.text?"Interpretação":"Gramática"}</div><h3>${esc(x.q)}</h3>
      <div class="opts">${G.ord[G.k].map((o,i)=>`<button class="opt ${G.ans[G.k]===o?"sel":""}" data-o="${o}"><b>${"abcd"[i]})</b> ${esc(x.opts[o])}</button>`).join("")}</div></div>
    <div class="foot"><div class="grow-row">${G.k?`<button class="btn ghost" id="prev">Anterior</button>`:""}<button class="btn" id="next" ${G.ans[G.k]===null?"disabled":""}>${last?"Entregar":"Próxima"}</button></div></div></div>`;
  document.getElementById("quit").onclick=quitGame; keepMatch("G");
  const opts=[...app.querySelectorAll(".opt")], next=document.getElementById("next");
  opts.forEach(b=>b.onclick=()=>{ G.ans[G.k]=+b.dataset.o; opts.forEach(o=>o.classList.toggle("sel",o===b)); next.disabled=false; sfx.tap(); keepMatch("G"); });
  if(G.k) document.getElementById("prev").onclick=()=>{ sfx.tap(); G.k--; provaQ(); };
  next.onclick=()=>{ sfx.tap(); if(last) return finishProva(); G.k++; provaQ(); };
  window.scrollTo(0,0);
}
function finishProva(){
  const lv=G.lv, res=G.picks.map((id,k)=>G.ans[k]===0), back=[]; let newN=0, newOk=0;
  S.prova.q=S.prova.q||{}; S.prova.first=S.prova.first||{};
  G.picks.forEach((id,k)=>{ const ok=res[k], x=PV_Q[id];
    if(!pvSeen(id)){ newN++; if(ok) newOk++; }
    S.prova.q[id]=ok?1:0; if(x.text) S.prova.lastText=x.text.id;
    if(x.theme && !ok){ msFlag(x.theme); back.push(MS_BY[x.theme].t); } });
  const f=pvFirst(lv); S.prova.first[lv]=[f[0]+newN, f[1]+newOk];
  G.n=res.length; G.ok=res.filter(Boolean).length;
  const cnt=t=>{ const r=G.picks.map((id,k)=>[!!PV_Q[id].text===t,res[k]]).filter(x=>x[0]); return `${r.filter(x=>x[1]).length}/${r.length}`; };
  const stats=`<div class="cards3" style="margin-top:14px"><div class="card"><b>✅ ${G.ok}/${G.n}</b><span>Nota</span></div><div class="card"><b>📄 ${cnt(true)}</b><span>Texto</span></div><div class="card"><b>✏️ ${cnt(false)}</b><span>Gramática</span></div></div>
    ${pvMeter(lv)}${back.length?`<div class="newach"><b>🎖️ Voltam na Missão Sargento</b>${esc([...new Set(back)].join(", "))}</div>`:""}`;
  const row=(id,k)=>{ const x=PV_Q[id], ok=res[k]; return `<div><b>${ok?"✅":"❌"} ${k+1}. ${esc(x.q)}</b>${ok?"":`<small>Sua resposta: ${esc(x.opts[G.ans[k]])}</small>`}<small style="color:var(--ok)">Certa: ${esc(x.opts[0])}</small><small>💡 ${esc(x.why)}</small></div>`; };
  const txt=PV_Q[G.picks[0]].text;
  const extra=`<div class="review-m"><small>Gabarito comentado</small>${txt?`<details class="ptext"><summary>📄 Reler: ${esc(txt.t)}</summary>${txt.x.map(p=>`<p>${esc(p)}</p>`).join("")}</details>`:""}${G.picks.map(row).join("")}</div>`;
  gameEnd(G.ok>=PV_NEED, G.ok>=PV_NEED?"Aprovado!":"Prova entregue!", stats, extra);
}
