/* =========================================================
   MISSÃO SARGENTO — tela (questões em src/missao-data.js)
   8 questões por missão; 6 certas levam o mascote até a bandeira.
   Tema dominado = 4 questões diferentes do tema certas na última vez em que apareceram. Se errar, cai.
   A patente vem dos temas dominados, não do XP. Temas fracos são sorteados mais vezes.
   Revisão: tema dominado volta depois de 3, 7, 21 e 60 dias (due e gap). Tema errado no Modo Prova volta logo (flag).
   Progresso em S.missao = {tema:{q:{índice:1 certa | 0 errada}, last:[índices recentes], due:"aaaa-mm-dd", gap:dias, flag:1}}.
   ========================================================= */
const MS_LEN = 8, MS_NEED = 6, MS_MASTER = 4, MS_THEME_XP = 10;
const MS_BY = Object.fromEntries(MISSAO.map(m=>[m.id, m]));
const RANKS = [[0,"Recruta","🥾"], [3,"Soldado","🪖"], [8,"Cabo","🎗️"], [15,"Sargento","🎖️"], [22,"Subtenente","⭐"], [MISSAO.length,"Tenente","🏅"]];
const msRight = id => Object.values((S.missao[id]||{}).q||{}).filter(Boolean).length;
const msMastered = id => msRight(id)>=MS_MASTER;
const msCount = () => MISSAO.filter(m=>msMastered(m.id)).length;
const rankAt = n => RANKS.filter(r=>n>=r[0]).pop();
const MS_GAPS = [3,7,21,60], MS_REV_MAX = 3;
const inDays = n => dayStr(new Date(Date.now()+n*864e5));
const msDue = id => { const st=S.missao[id]||{}; return msMastered(id) && !!st.due && st.due<=dayStr(); };
const msDueList = () => MISSAO.filter(m=>msDue(m.id));
function msFlag(id){ const st=S.missao[id]=S.missao[id]||{q:{}, last:[]}; st.flag=1; }
const msStrip = w => w.replace(/[.,!?;:]/g,"");
/* frase certa de cada questão, para mostrar e ler em voz alta */
function msFixed(q){
  if(q[0]==="c") return q[1].replace("___", q[2].split("|")[0]);
  if(q[0]==="v") return q[2] || q[1];
  const out=q[1].split(" ").map(w=>msStrip(w)===q[2] ? (q[3]==="—" ? "" : w.replace(q[2],q[3])) : w).filter(Boolean).join(" ");
  return out[0].toUpperCase()+out.slice(1);
}
/* sorteio: primeiro até 3 temas para rever (vencidos ou errados na prova); temas fracos pesam mais; nos níveis de cima entram 2 questões de revisão dos níveis anteriores */
function msPick(lv){
  const li=GAME_LEVELS.findIndex(x=>x.id===lv), lvOf=m=>GAME_LEVELS.findIndex(x=>x.id===m.lv);
  const draw=(list,n)=>{ const out=[]; let bag=[];
    while(out.length<n){
      if(!bag.length) bag=list.map(m=>({m, k:Math.random()/(1+Math.max(0,MS_MASTER-msRight(m.id)))})).sort((a,b)=>a.k-b.k).map(x=>x.m);
      out.push(bag.shift()); }
    return out; };
  const rev=shuffle(MISSAO.filter(m=>msDue(m.id) || ((S.missao[m.id]||{}).flag && lvOf(m)<=li))).slice(0,MS_REV_MAX);
  const rest=m=>!rev.includes(m), old=MISSAO.filter(m=>lvOf(m)<li && rest(m)), nOld=old.length?Math.max(0,2-rev.length):0;
  const themes=rev.concat(draw(MISSAO.filter(m=>m.lv===lv && rest(m)), MS_LEN-rev.length-nOld), nOld?draw(old,nOld):[]);
  const used=new Set();
  return shuffle(themes).map(m=>{ const st=S.missao[m.id]||{}, last=st.last||[];
    /* primeiro as nunca vistas, depois as erradas, depois as certas mais antigas */
    const score=i=>(st.q&&i in st.q ? (st.q[i]?2:1) : 0) + (last.includes(i)?(last.indexOf(i)+1)/10+.5:0) + Math.random()*.2;
    const i=m.q.map((_,i)=>i).filter(i=>!used.has(m.id+i)).sort((a,b)=>score(a)-score(b))[0]; used.add(m.id+i); return [m.id,i]; });
}
function msSave(id, i, ok){
  const st=S.missao[id]=S.missao[id]||{q:{}, last:[]}, was=msMastered(id), due=msDue(id);
  if(ok) delete st.flag;
  st.q[i]=ok?1:0; st.last=st.last.filter(x=>x!==i).concat(i).slice(-3);
  if(!msMastered(id)){ delete st.due; delete st.gap; }
  else if(!st.due || (due && !ok)){ st.gap=MS_GAPS[0]; st.due=inDays(st.gap); }
  else if(due){ st.gap=MS_GAPS[Math.min(MS_GAPS.indexOf(st.gap)+1, MS_GAPS.length-1)]; st.due=inDays(st.gap); }       // lembrou depois de dias: espera mais
  persist();
  return !was && msMastered(id);
}
function startMissao(lv){ G={game:"missao", lv, picks:msPick(lv), k:0, ok:0, n:0, res:[], news:[]}; missaoIntro(); }

function rankHTML(){
  const n=msCount(), r=rankAt(n), nx=RANKS[RANKS.indexOf(r)+1];
  return `<div class="rank"><span class="re">${r[2]}</span><div><small>Sua patente</small><b>${r[1]}</b>
    <div class="pbar" style="margin-top:6px"><i style="width:${nx?(n-r[0])/(nx[0]-r[0])*100:100}%"></i></div>
    <small>${nx?`${n} de ${nx[0]} temas dominados para virar ${nx[1]}`:"Você dominou todos os temas!"}</small></div></div>`;
}
function missaoIntro(){
  const lv=GAME_LEVELS.find(x=>x.id===G.lv);
  app.innerHTML=`<div class="screen"><div class="top"><button class="x" id="quit" aria-label="Sair">✕</button><div class="bar"><i style="width:0%"></i></div><div class="qcount">0/${G.picks.length}</div></div>
    <div class="end" style="padding-top:8px">${mbox("excited")}<h2>Missão Sargento</h2><div class="sub">${lv.name} · ${MS_LEN} questões · acerte ${MS_NEED} para chegar à bandeira</div>
      <div class="bubble">Ready for the mission? Let's march!<small>Pronto para a missão? Vamos marchar!</small></div>
      ${rankHTML()}${msDueList().length?`<div class="newach"><b>🔁 Revisão: ${msDueList().length} tema${msDueList().length>1?"s":""}</b>Já faz alguns dias. Vamos ver se você ainda lembra?</div>`:""}
      <div class="themes">${MISSAO.filter(m=>m.lv===G.lv).map(m=>`<span class="${msMastered(m.id)?"on":""}">${msMastered(m.id)?"✓ ":""}${esc(m.t)} ${Math.min(msRight(m.id),MS_MASTER)}/${MS_MASTER}</span>`).join("")}</div>
      <div class="tip" style="text-align:left;margin-top:14px">💡 Um tema fica dominado quando você acerta ${MS_MASTER} questões diferentes dele. Depois de alguns dias, ele volta para revisão.</div>
    </div><div class="foot"><button class="btn" id="go">Começar a missão</button></div></div>`;
  document.getElementById("quit").onclick=quitGame; keepMatch("G");
  document.getElementById("go").onclick=()=>{ sfx.tap(); missaoQ(); };
  window.scrollTo(0,0);
}
/* trilha: uma casa por questão; o mascote anda até a bandeira */
const trailHTML = (mood) => { const N=G.picks.length;
  return `<div class="trail">${G.picks.map((_,i)=>`<i class="${i<G.res.length?(G.res[i]?"ok":"no"):""}"></i>`).join("")}<span class="flag">🚩</span>${mbox(mood||"welcome", M(), `style="left:calc((100% - 26px) * ${(Math.min(G.res.length,N-.5)+.5)/N})"`)}</div>`; };
function missaoQ(){
  if (G.k>=G.picks.length) return finishMissao();
  const [id,i]=G.picks[G.k], m=MS_BY[id], q=m.q[i], kind=q[0];
  const title={c:"Complete a frase", e:"Toque na palavra errada", v:"A frase está certa ou errada?"}[kind];
  const body = kind==="c" ? `<div class="sent"><span>${esc(q[1]).replace("___","<b>____</b>")}</span></div><div class="opts">${shuffle(q[2].split("|")).map(o=>`<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>`
    : kind==="e" ? `<div class="bank hunt">${q[1].split(" ").map(w=>`<button class="w" data-o="${esc(msStrip(w))}">${esc(w)}</button>`).join("")}</div>`
    : `<div class="sent"><span>${esc(q[1])}</span></div><div class="opts"><button class="opt" data-o="1">👍 Certa</button><button class="opt" data-o="0">👎 Errada</button></div>`;
  const answer = kind==="c" ? q[2].split("|")[0] : kind==="e" ? q[2] : (q[2]?"0":"1");
  app.innerHTML=`<div class="screen"><div class="top"><button class="x" id="quit" aria-label="Sair">✕</button><div class="bar"><i style="width:${G.k/G.picks.length*100}%"></i></div><div class="qcount">${G.k+1}/${G.picks.length}</div></div>
    <div class="q"><div id="trail">${trailHTML()}</div><div class="type">${esc(m.t)}</div><h3>${title}</h3>
      <div class="sit"><span>🇧🇷</span><span>${esc(q[kind==="e"?4:3])}</span></div><div id="body">${body}</div></div>
    <div class="foot" id="foot"><div class="fb" id="fb"></div><button class="btn" id="check" disabled>Verificar</button></div></div>`;
  document.getElementById("quit").onclick=quitGame; keepMatch("G");
  const btn=document.getElementById("check"), opts=[...app.querySelectorAll("#body [data-o]")]; let sel=null;
  opts.forEach(b=>b.onclick=()=>{ if(btn.dataset.locked) return; opts.forEach(x=>x.classList.remove("sel")); b.classList.add("sel"); sel=b; btn.disabled=false; sfx.tap(); });
  btn.onclick=()=>{ btn.dataset.locked=1; const ok=sel.dataset.o===answer, right=msFixed(q), why=q[q.length-1];
    G.n++; if(ok) G.ok++; G.res.push(ok);
    if(msSave(id,i,ok)) G.news.push(id);
    keepMatch("G");
    opts.forEach(b=>{ b.classList.remove("sel"); if(b.dataset.o===answer) b.classList.add("good"); }); if(!ok) sel.classList.add("bad");
    document.getElementById("trail").innerHTML=trailHTML(ok?"happy":"encourage");
    const foot=document.getElementById("foot"), fb=document.getElementById("fb"), l=mascotLine(M(), ok?"happy":"oops");
    foot.className="foot "+(ok?"ok":"no"); ok?sfx.ok():sfx.no();
    fb.innerHTML=`${mbox(ok?"happy":"encourage")}<div><span class="h">${esc(l[0])}</span><span class="pt">${esc(l[1])}</span>
      <p><b>${esc(right)}</b> <button class="spk" data-say="${esc(right)}" style="width:26px;height:26px;font-size:12px;vertical-align:middle" aria-label="Ouvir">🔊</button></p>
      <p style="font-size:14px">💡 ${esc(why)}</p></div>`;
    setTimeout(()=>sayEn(right), 350);
    btn.textContent="Continuar"; btn.onclick=()=>{ sfx.tap(); G.k++; missaoQ(); }; };
  window.scrollTo(0,0);
}
function finishMissao(){
  const win=G.ok>=MS_NEED, news=[...new Set(G.news)].filter(msMastered), n=msCount(), r=rankAt(n), up=r!==rankAt(n-news.length);
  const stats=`<div class="cards3" style="margin-top:14px"><div class="card"><b>✅ ${G.ok}</b><span>Acertos</span></div><div class="card"><b>🚩 ${MS_NEED}</b><span>Para vencer</span></div><div class="card"><b>🎓 ${n}/${MISSAO.length}</b><span>Temas dominados</span></div></div>
    ${up?`<div class="newach"><b>${r[2]} Promoção: ${r[1]}!</b>Você já dominou ${n} temas.</div>`:""}${rankHTML()}`;
  const wrong=G.picks.filter((_,k)=>!G.res[k]);
  const extra=wrong.length?`<div class="review-m"><small>Vale rever antes da próxima missão:</small>${wrong.map(([id,i])=>{ const q=MS_BY[id].q[i]; return `<div><b>${esc(msFixed(q))}</b><small>${esc(MS_BY[id].t)}: ${esc(q[q.length-1])}</small></div>`; }).join("")}</div>`:"";
  gameEnd(win, win?"Missão cumprida!":"Boa marcha!", stats, extra, news.map(id=>[`Tema dominado: ${MS_BY[id].t}`, MS_THEME_XP]));
}
