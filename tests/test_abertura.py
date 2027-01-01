"""Abertura animada da fase: toca sozinha só na primeira vez, dá para pular e rever, não entrega resposta de exercício
e não aparece em fase sem `intro`. Uso: python tests/test_abertura.py"""
import json, os, subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8831", "--directory", ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
save = {"profile": {"mascot": "dino", "skin": None, "accessories": []}}
errors = []
try:
  with sync_playwright() as pw:
    b = pw.chromium.launch(**({"executable_path": os.environ["CHROME"]} if os.environ.get("CHROME") else {}))
    ctx = b.new_context(viewport={"width": 360, "height": 640})
    ctx.add_init_script("try{ if(!localStorage.getItem('blurty-v2')) localStorage.setItem('blurty-v2', %s); }catch(e){}" % json.dumps(json.dumps(save)))
    p = ctx.new_page(); p.on("pageerror", lambda e: errors.append(str(e))); p.goto("http://localhost:8831/index.html"); p.wait_for_selector("#next")

    ruins = p.evaluate("""()=>ALL_PHASES.filter(p=>p.intro).flatMap(p=>p.intro.beats.filter(x=>!abPt(p,x.ex)).map(x=>p.id+': '+x.ex))""")
    assert ruins == [], f"frase da abertura sem tradução no Aprenda: {ruins}"
    p.evaluate("()=>{ window.SAID=[]; speak=t=>SAID.push(t); }")
    p.click("#next"); p.wait_for_selector(".ab-ov")
    p.wait_for_selector(".ab-ov.last", timeout=25000); print("falas:", p.evaluate("SAID"))
    assert "I'm good, thanks. And you?" not in p.evaluate("SAID"), "a abertura não pode responder o exercício 2"
    p.click(".ab-foot .btn"); p.wait_for_selector(".ab-ov", state="detached"); assert p.query_selector("#go"), "depois da abertura vem o Aprenda"
    p.click("#intro"); p.wait_for_selector(".ab-ov"); p.click(".ab-skip"); p.wait_for_selector(".ab-ov", state="detached"); print("rever e pular ok")
    # música: cada cena tem som e não estoura; o botão desliga e a escolha fica salva
    picos = p.evaluate("""async()=>{ const o={}; for(const k in AB_TUNES){ const c=new OfflineAudioContext(1,44100*4,44100); abMusic(c,c.destination,k,0);
      const d=(await c.startRendering()).getChannelData(0); let m=0; for(const v of d) m=Math.max(m,Math.abs(v)); o[k]=+m.toFixed(2); } return o; }"""); print("picos da música:", picos)
    assert all(.1 < v*.42 + .05 and v*.42 < 1 for v in picos.values()), "música muda ou estourando"
    p.click("#intro"); p.wait_for_function("AB && AB.bus"); p.click(".ab-mus"); assert p.evaluate("S.abMute && !AB.bus"), "botão desliga a música"
    p.evaluate("abGo(1)"); assert not p.evaluate("AB.bus"), "continua desligada na cena seguinte"
    p.click(".ab-mus"); assert p.evaluate("!S.abMute && !!AB.bus"); p.click(".ab-skip"); p.wait_for_selector(".ab-ov", state="detached")
    p.reload(); p.wait_for_selector(".block"); p.evaluate("startPhase('b1p1')"); assert not p.query_selector(".ab-ov"), "só toca sozinha na primeira vez"
    p.click("#go"); p.wait_for_selector("#check", state="attached")
    p.evaluate("startPhase('b1p2')"); assert not p.query_selector(".ab-ov") and not p.query_selector("#intro"), "fase sem intro continua igual"
    print("erros:", errors); assert not errors
    b.close()
finally: srv.terminate()
