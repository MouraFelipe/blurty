/* =========================================================
   ABERTURA ANIMADA DA FASE
   Cena curta com o mascote da pessoa, antes do cartão "Aprenda". Toca sozinha só na primeira vez;
   depois fica no botão "Ver a abertura". Só aparece nas fases que têm o campo `intro` (src/block*.js):
     intro: {scene:"cafe", beats:[{who:"@" ou "Maya", ex:"frase", sky:"day"|"dusk", mood, hook}]}
   `ex` precisa existir no `reading` da fase: a tradução vem de lá, para o texto não ficar em dois lugares.
   `hook` troca a tradução por um gancho. Não mostre na abertura a resposta de um exercício.
   ========================================================= */
const AB_MS = 3800;                 // tempo de cada cena
let AB = null;                      // abertura que está na tela

/* personagem da cafeteria, no mesmo traço dos mascotes */
const AB_MAYA = `<g stroke="#4A2C20" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">
  <ellipse cx="60" cy="226" rx="42" ry="5" fill="#2A2420" stroke="none" opacity=".14"/>
  <path d="M47 182V218M73 182V218" stroke-width="17"/><path d="M47 182V218M73 182V218" stroke="#3F5B7A" stroke-width="11.5"/>
  <path d="M36 224q0-10 12-10h6v10zM66 224v-10h6q12 0 12 10z" fill="#FFF8EC"/>
  <circle cx="60" cy="14" r="15" fill="#3B2620"/><path d="M19 58C14 20 40 14 60 14S106 20 101 58C104 82 92 92 84 90H36C28 92 16 82 19 58Z" fill="#3B2620"/>
  <path d="M34 120Q24 138 27 158" stroke-width="17"/><path d="M34 120Q24 138 27 158" stroke="#F4EBDD" stroke-width="11.5"/><circle cx="27" cy="161" r="8" fill="#B97A55"/>
  <path d="M36 112Q60 100 84 112L88 188Q60 196 32 188Z" fill="#F4EBDD"/>
  <path d="M44 126H76L82 184Q60 190 38 184Z" fill="var(--accent)"/><path d="M46 126L50 106M74 126L70 106" fill="none"/><path d="M50 152H70V164Q60 169 50 164Z" fill="none" stroke="#fff" stroke-width="2.2" opacity=".8"/>
  <g class="ab-arm"><path d="M86 120Q104 116 106 96" fill="none" stroke-width="17"/><path d="M86 120Q104 116 106 96" fill="none" stroke="#F4EBDD" stroke-width="11.5"/><circle cx="106" cy="90" r="9" fill="#B97A55"/></g>
  <path d="M52 92h16v14q-8 7-16 0z" fill="#A66A48"/><path d="M28 58C28 34 42 28 60 28S92 34 92 58C92 84 78 98 60 98S28 84 28 58Z" fill="#C68A63"/>
  <path d="M27 54C30 30 48 24 66 26C86 27 92 40 93 54C80 50 70 44 64 36C56 46 42 52 27 54Z" fill="#3B2620"/>
  <g fill="#fff" stroke="#2A2420" stroke-width="2.4"><circle cx="46" cy="64" r="8.5"/><circle cx="74" cy="64" r="8.5"/></g>
  <g stroke="none"><g fill="#5A3A22"><circle cx="45" cy="65" r="5"/><circle cx="73" cy="65" r="5"/></g><g fill="#1E1714"><circle cx="45" cy="65" r="2.7"/><circle cx="73" cy="65" r="2.7"/></g><g fill="#fff"><circle cx="43.400" cy="62.800" r="1.700"/><circle cx="71.400" cy="62.800" r="1.700"/></g><g fill="#F28B8B" opacity=".45"><ellipse cx="38" cy="78" rx="6" ry="3.500"/><ellipse cx="82" cy="78" rx="6" ry="3.500"/></g></g>
  <path d="M39 51q7-4 13-1M68 50q7-3 13 1" fill="none"/><path class="ab-mouth" d="M51 79Q60 82 69 79Q67 90 60 90T51 79Z" fill="#2A2420" stroke-width="2.200"/></g>`;

const AB_SCENES = {
  cafe: {people:{Maya:{x:258, y:466, tip:[318,462], art:AB_MAYA}}, art:`
    <path d="M0 680V470h46v-34h52v60h40v-44h58v228z" fill="#8FB3BF" opacity=".55"/>
    <rect y="676" width="400" height="124" fill="#C9B99B"/><path d="M0 690H400" stroke="#A8977A" stroke-width="4"/><path d="M-60 800L20 692M90 800L120 692M240 800L225 692M390 800L330 692" stroke="#B5A485" stroke-width="3"/>
    <g stroke="#5B3A26" stroke-width="3.500" stroke-linejoin="round"><rect x="196" y="376" width="230" height="314" fill="#E9C9A0"/><rect x="186" y="362" width="250" height="20" rx="5" fill="#8A5A3C"/>
      <rect class="ab-win" x="212" y="462" width="104" height="120"/><path d="M212 522h104" fill="none"/><path d="M206 582h116v12H206z" fill="#8A5A3C"/><path d="M336 690V462h80v228" fill="#7B4B33"/><rect class="ab-win" x="348" y="476" width="60" height="96"/>
      <path d="M192 412H432L446 452q-16 16-32 0q-16 16-32 0q-16 16-32 0q-16 16-32 0q-16 16-32 0q-16 16-32 0q-16 16-32 0q-16 16-32 0z" fill="#FFF8EC"/>
      <g fill="var(--accent)"><path d="M222 412h30l-2 40q-16 16-32 0zM282 412h30l2 40q-16 16-32 0zM342 412h30l6 40q-14 16-32 0z"/></g></g>
    <text x="244" y="504" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="22" fill="#5B3A26">Café</text>`}
};

const abPt = (p, ex) => (p.reading.find(x=>x.ex===ex)||{}).pt || "";
const abHas = p => !!(p.intro && AB_SCENES[p.intro.scene]);

/* cenas: o objetivo, as falas da fase e o convite para praticar */
function abBeats(p){
  const n=p.questions.length, b=p.intro.beats;
  return [{who:"@", sky:b[0].sky, mood:"happy", kick:"Nesta fase você vai", text:p.goal},
    ...b.map(x=>({...x, say:x.ex, text:x.ex, sub:x.hook||abPt(p, x.ex)})),
    {who:"@", sky:b[b.length-1].sky, mood:"encourage", text:"Bora praticar?", sub:`Veja as frases e faça ${n} exercícios.`, last:true}];
}

function openAbertura(p){
  closeAbertura(true);
  const sc=AB_SCENES[p.intro.scene], beats=abBeats(p), ov=document.createElement("div");
  ov.className="ab-ov"; ov.setAttribute("role","dialog"); ov.setAttribute("aria-modal","true"); ov.setAttribute("aria-label",`Abertura: ${p.pt}`);
  ov.innerHTML=`<div class="ab-box">
    <svg class="ab-scene" viewBox="0 0 400 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id="abDay" x2="0" y2="1"><stop stop-color="#8CCDE8"/><stop offset=".8" stop-color="#FFF0CF"/></linearGradient><linearGradient id="abDusk" x2="0" y2="1"><stop stop-color="#2B2F5E"/><stop offset=".55" stop-color="#8A5480"/><stop offset=".85" stop-color="#F2A56B"/></linearGradient></defs>
      <rect y="-900" width="400" height="1700" fill="#8CCDE8"/><rect width="400" height="800" fill="url(#abDay)"/>
      <g class="ab-sun"><circle cx="92" cy="215" r="62" fill="#FFE08A" opacity=".45"/><circle cx="92" cy="215" r="40" fill="#FFD35C"/></g>
      <g class="ab-night"><rect y="-900" width="400" height="901" fill="#2B2F5E"/><rect width="400" height="800" fill="url(#abDusk)"/><path d="M298 165a30 30 0 1 0 28 42a24 24 0 0 1-28-42z" fill="#FFF3CF"/></g>
      ${sc.art}<rect class="ab-shade" y="362" width="400" height="438" fill="#2B2250"/>
      ${Object.entries(sc.people).map(([k,v])=>`<g class="ab-who" data-who="${esc(k)}"><g transform="translate(${v.x} ${v.y})">${v.art}</g></g>`).join("")}
      <g class="ab-who ab-me" data-who="@"><svg x="6" y="496" width="206" height="206"></svg></g></svg>
    <div class="ab-top"><div class="ab-prog">${beats.map(()=>"<i><b></b></i>").join("")}</div><div class="ab-row"><span>${p.emoji} ${esc(p.pt)}</span><button class="ab-skip">Pular</button></div></div>
    <div class="ab-bub" aria-live="polite"><div class="ab-txt"></div><svg class="ab-tail" viewBox="0 0 40 60"><path d="M4 0L32 0Q24 34 20 56Q14 30 4 0Z"/></svg></div>
    <div class="ab-foot"><button class="btn">Ver as frases</button></div></div>`;
  document.body.appendChild(ov); document.documentElement.classList.add("ab-lock");
  AB={p, sc, beats, ov, i:-1, t:0, seen:false, back:document.activeElement};
  ov.querySelector(".ab-skip").onclick=()=>{ sfx.tap(); closeAbertura(); };
  ov.querySelector(".ab-foot .btn").onclick=()=>{ sfx.tap(); closeAbertura(); };
  ov.querySelector(".ab-scene").onclick=()=>{ if(AB && !AB.beats[AB.i].last) abGo(AB.i+1); };   // tocar na cena adianta
  abSize(); ov.querySelector(".ab-skip").focus({preventScroll:true}); abGo(0);
}
/* balão acompanha o desenho, que cresce junto com a tela */
function abSize(){
  if(!AB) return; const b=AB.ov.querySelector(".ab-box"), w=b.clientWidth, h=b.clientHeight, u=Math.max(w/400, h/800);
  b.style.setProperty("--u", u+"px"); AB.u=u; AB.w=w; abTail();
}
function abTail(){
  if(!AB || AB.i<0) return; const b=AB.beats[AB.i], tip=b.who==="@"?[112,500]:AB.sc.people[b.who].tip;
  const x=Math.min(AB.w-44, Math.max(44, AB.w/2+(tip[0]-200)*AB.u)); AB.ov.querySelector(".ab-tail").style.left=x+"px";
  AB.ov.querySelector(".ab-bub").style.bottom=(800-tip[1]+6)*AB.u+"px";
}
function abGo(i){
  const a=AB, b=a.beats[i]; clearTimeout(a.t); a.i=i;
  a.ov.classList.toggle("dusk", b.sky==="dusk"); a.ov.classList.toggle("last", !!b.last);
  a.ov.querySelectorAll(".ab-prog i").forEach((x,k)=>{ x.className=k<i||b.last?"full":""; if(k===i && !b.last){ void x.offsetWidth; x.className="on"; } });
  a.ov.querySelectorAll(".ab-who").forEach(g=>g.classList.toggle("talk", g.dataset.who===b.who));
  const mood=b.who==="@"?(b.mood||"welcome"):"thinking";
  a.ov.querySelector(".ab-me svg").innerHTML=mascotSVG(M(), mood, {accessories:S.profile.accessories});
  const t=a.ov.querySelector(".ab-txt");
  t.innerHTML=`${b.kick?`<small>${esc(b.kick)}</small>`:""}<b class="${b.say||b.last?"big":""}">${esc(b.text)}</b>${b.sub?`<span>${esc(b.sub)}</span>`:""}`;
  const bub=a.ov.querySelector(".ab-bub"); bub.style.animation="none"; void bub.offsetWidth; bub.style.animation="";
  abTail();
  if(b.say) speak(b.say);
  if(b.last) a.ov.querySelector(".ab-foot .btn").focus({preventScroll:true});
  else a.t=setTimeout(()=>{ if(AB===a) abGo(i+1); }, AB_MS);
}
function closeAbertura(quiet){
  if(!AB) return; const {ov,t,p,back}=AB; clearTimeout(t); AB=null;
  document.documentElement.classList.remove("ab-lock");
  clearTimeout(VOICE.timer); const s=synth(); if(s && (s.speaking||s.pending)) try{ s.cancel(); }catch(e){}
  const tts=nativeTTS(); if(tts && tts.stop) try{ tts.stop().catch(()=>{}); }catch(e){}
  S.intros[p.id]=1; persist();
  if(quiet){ ov.remove(); return; }
  ov.classList.add("out"); setTimeout(()=>ov.remove(), 260);
  if(back && back.isConnected) back.focus({preventScroll:true});
}
addEventListener("resize", abSize);
addEventListener("keydown", e=>{ if(!AB) return; if(e.key==="Escape") closeAbertura();
  if(e.key==="Tab"){ e.preventDefault(); const b=[...AB.ov.querySelectorAll("button")].filter(x=>x.offsetParent && getComputedStyle(x).visibility!=="hidden"); b[(b.indexOf(document.activeElement)+1)%b.length].focus(); } });
/* saiu do app no meio: para; voltou: repete a cena atual */
document.addEventListener("visibilitychange", ()=>{ if(!AB) return; if(document.hidden) clearTimeout(AB.t); else if(!AB.beats[AB.i].last) abGo(AB.i); });
