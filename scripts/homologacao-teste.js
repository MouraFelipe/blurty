/* Só na homologação e na prévia: card no Perfil para estragar o progresso de propósito e ver a recuperação.
   Usa a mesma loadSave() que roda ao abrir o jogo. */
const TEST_KEY = KEY+"-antes-do-teste";
const testInfo = d => `⚡ ${d.xp} XP · ${Object.keys(d.phases||{}).length} fase(s) · mascote ${d.profile && MASCOTS[d.profile.mascot] ? MASCOTS[d.profile.mascot].name : "nenhum"}`;
let TEST_LAST = "";
function testBreak(kind){
  persist(); const good=JSON.stringify(S), before=testInfo(S); localStorage.setItem(TEST_KEY, good);
  if (kind==="parte") localStorage.setItem(KEY, JSON.stringify({...S, phases:null, review:null}));
  else localStorage.setItem(KEY, good.slice(0, Math.floor(good.length/2)));
  if (kind==="perdido") localStorage.setItem(COPY_KEY, "{estragado");
  loadSave(); TEST_LAST=`Antes: ${before}<br>Agora: ${testInfo(S)}<br><b>${testInfo(S)===before?"✅ Nada se perdeu":"⚠️ O progresso mudou"}</b>`;
  tab="me"; render(); showRecovered(); window.scrollTo(0,0);
}
const realMe = meScreen;
meScreen = function(){
  const old=document.getElementById("testcard"); if(old) old.remove();      // paint() compara a tela com a anterior: o card não pode estar nela
  realMe(); const pad=app.querySelector(".pad"); if(!pad) return;
  const b=(id,t)=>`<button class="btn ghost" id="${id}" style="margin-top:8px">${t}</button>`, d=document.createElement("div");
  d.className="card"; d.id="testcard"; d.style.cssText="margin:12px 0;text-align:left;border-style:dashed";
  d.innerHTML=`<b style="font-size:17px">🧪 Testar a recuperação</b><p style="margin:6px 0;font-size:14px;line-height:1.4">Só existe nesta versão de teste. Você tem agora:<br>${testInfo(S)}</p>
    ${TEST_LAST?`<p id="testlast" style="margin:6px 0;font-size:14px;line-height:1.5;background:var(--tint);padding:10px;border-radius:12px">${TEST_LAST}</p>`:""}
    ${b("t0","1. Criar progresso de exemplo")}${b("t1","2. Estragar o progresso")}${b("t2","3. Estragar só uma parte")}${b("t3","4. Estragar tudo, até a cópia")}${localStorage.getItem(TEST_KEY)?b("t4","5. Voltar como estava antes"):""}`;
  const h=pad.querySelector("h1"); h ? h.after(d) : pad.prepend(d);
  document.getElementById("t0").onclick=()=>{ BLOCK1.phases.concat(BLOCK2.phases).forEach(p=>S.phases[p.id]={stars:3,best:100,plays:1});
    S.xp=1234; S.xpBy={...S.xpBy, en:1234}; S.streak=5; S.best=5; S.last=dayStr(); TEST_LAST=""; persist(); toast("Progresso de exemplo criado"); render(); };
  document.getElementById("t1").onclick=()=>testBreak("copia");
  document.getElementById("t2").onclick=()=>testBreak("parte");
  document.getElementById("t3").onclick=()=>testBreak("perdido");
  const v=document.getElementById("t4"); if(v) v.onclick=()=>{ localStorage.setItem(KEY, localStorage.getItem(TEST_KEY)); loadSave(); showRecovered(); TEST_LAST=""; tab="me"; render(); toast("Progresso de antes do teste de volta"); };
};
/* "Estragar tudo" abre o jogo do zero, sem acesso ao Perfil: este botão flutuante traz tudo de volta */
function testFloat(){
  const old=document.getElementById("t5"); if(old) old.remove();
  if (S.profile.mascot || !localStorage.getItem(TEST_KEY)) return;
  const x=document.createElement("button"); x.id="t5"; x.className="btn"; x.textContent="🧪 Voltar como estava antes do teste";
  x.style.cssText="position:fixed;top:26px;left:50%;transform:translateX(-50%);width:min(340px,calc(100vw - 32px));z-index:9001";
  document.body.appendChild(x);
  x.onclick=()=>{ localStorage.setItem(KEY, localStorage.getItem(TEST_KEY)); loadSave(); showRecovered(); TEST_LAST=""; tab="me"; render(); window.scrollTo(0,0); };
}
const realRender = render;
render = function(){ realRender(); testFloat(); };
