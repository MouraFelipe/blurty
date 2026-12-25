"""O topo e o mapa cabem na tela de celulares estreitos, mesmo com muitos pontos e muitos dias seguidos.
Uso: python tests/test_topo.py"""
import json, os, subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8812", "--directory", ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
hoje = time.strftime("%Y-%m-%d")
MEDE = """()=>{ const chips=[...document.querySelectorAll('.appbar .chip')].map(e=>e.getBoundingClientRect()), logo=document.querySelector('.appbar .logo');
  return {passa:document.documentElement.scrollWidth-innerWidth, borda:innerWidth-Math.max(...chips.map(r=>r.right)), corta:logo.scrollWidth-logo.clientWidth, bandeira:chips[0].height}; }"""
try:
  with sync_playwright() as pw:
    b = pw.chromium.launch(**({"executable_path": os.environ["CHROME"]} if os.environ.get("CHROME") else {}))
    for largura in (320, 344, 360, 375, 390, 412):
      for xp, dias, geral in ((0, 0, 0), (1250, 12, 45), (125000, 365, 100)):
        save = {"profile": {"mascot": "miko", "skin": None, "accessories": []}, "phases": {}, "xp": xp, "streak": dias, "best": dias, "last": hoje, "days": {},
                "history": [], "review": {}, "achieved": {}, "stats": {"answered": 1, "correct": 1, "cleared": 0}, "challenges": {}, "items": ["crown"], "mastery": {}}
        ctx = b.new_context(viewport={"width": largura, "height": 780})
        ctx.add_init_script("try{ if(!localStorage.getItem('blurty-v2')) localStorage.setItem('blurty-v2', %s); }catch(e){}" % json.dumps(json.dumps(save)))
        p = ctx.new_page(); p.goto("http://localhost:8812/index.html"); p.wait_for_selector(".block")
        p.evaluate("n=>{ window.overallPct=()=>n; document.querySelectorAll('.streak-ov').forEach(x=>x.remove()); render(); }", geral); p.wait_for_timeout(100)
        m = p.evaluate(MEDE); caso = f"{largura}px, {xp} pontos, {dias} dias, {geral}%: {m}"
        assert m["passa"] <= 0 and m["borda"] >= 0 and m["corta"] <= 1, caso
        assert m["bandeira"] >= 28, f"botão do idioma pequeno demais para o dedo: {caso}"
        ctx.close()
    b.close()
  print("OK: topo e mapa cabem de 320 a 412 px")
finally:
  srv.terminate()
