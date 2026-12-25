"""Blocos 8 a 12: joga todas as fases e os 5 desafios, confere os prêmios, a trava de um bloco por dia
e se nada passa da largura da tela em 360 px. Uso: python tests/test_blocos_8_a_12.py"""
import json, os, subprocess, sys, time
from datetime import date, datetime, timedelta
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8812", "--directory", ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
done = {f"b{b}p{i}": {"stars": 3, "best": 3, "plays": 1} for b in range(1, 8) for i in range(1, 6)}
D0 = date(2026, 12, 26)
save = {"profile": {"mascot": "foxy", "skin": None, "accessories": []}, "phases": done, "xp": 2500, "streak": 1, "best": 1, "last": "2026-12-25", "days": {},
        "history": [], "review": {}, "achieved": {}, "stats": {"answered": 0, "correct": 0, "cleared": 0}, "challenges": {}, "items": [],
        "blockAt": {f"b{b}": "2026-12-%02d" % (18 + b) for b in range(1, 8)}}
PRIZE = {8: "cowboyHat", 9: "wizardHat", 10: "heartGlasses", 11: "fedora", 12: "gradCap"}
SHOTS = os.environ.get("SHOTS")
wide = []
errors = []
def answer(p):
    q = p.evaluate("L.cur")
    if p.evaluate("document.documentElement.scrollWidth>innerWidth"): wide.append(q.get("prompt"))
    if q["type"] == "choice": p.click(f'#body .opt[data-i="{q["answer"]}"]'); p.click("#check")
    elif q["type"] == "build":
        for w in q["answer"].split(" "): p.click(f'.bank .w:not([disabled]):not(.used):text-is("{w}")')
        p.click("#check")
    else:
        for i in range(len(q["pairs"])): p.click(f'.pairs .opt[data-side="L"][data-i="{i}"]'); p.click(f'.pairs .opt[data-side="R"][data-i="{i}"]')
    p.wait_for_selector(".foot.ok, .foot.no"); ok = p.query_selector(".foot.ok") is not None
    p.click("#check")
    if p.query_selector(".pep"): p.click("#go")
    return ok
def calm(p):
    """fecha a comemoração da sequência (🔥), se aparecer"""
    p.wait_for_timeout(300); p.evaluate("document.querySelectorAll('.streak-ov').forEach(x=>x.remove())")
def play(p):
    calm(p); p.click("#go"); n = p.evaluate("L.total"); return all(answer(p) for _ in range(n))
def day(p, d):
    p.clock.set_fixed_time(datetime.fromisoformat(d + "T20:00:00-03:00")); p.reload(); p.wait_for_selector(".block")
try:
  with sync_playwright() as pw:
    b = pw.chromium.launch(**({"executable_path": os.environ["CHROME"]} if os.environ.get("CHROME") else {}))
    ctx = b.new_context(viewport={"width": 360, "height": 740}, timezone_id="America/Sao_Paulo")
    ctx.add_init_script("try{ if(!localStorage.getItem('blurty-v2')) localStorage.setItem('blurty-v2', %s); }catch(e){}" % json.dumps(json.dumps(save)))
    p = ctx.new_page(); p.on("pageerror", lambda e: errors.append(str(e)))
    p.clock.set_fixed_time(datetime.fromisoformat(f"{D0}T20:00:00-03:00"))
    p.goto("http://localhost:8812/index.html"); p.wait_for_selector(".block"); calm(p)
    for k, n in enumerate(range(8, 13)):
        if k: day(p, str(D0 + timedelta(days=k))); calm(p)
        assert p.query_selector(f'[data-ph="b{n}p1"]:not(.locked)'), f"bloco {n} devia estar aberto"
        if n < 12: assert p.query_selector(f'[data-ph="b{n+1}p1"].locked'), f"bloco {n+1} devia estar travado"
        for i in range(1, 6):
            p.click(f'[data-ph="b{n}p{i}"]'); calm(p); assert not p.evaluate("document.documentElement.scrollWidth>innerWidth"), f"b{n}p{i} largo"
            if SHOTS and i in (1, 5): p.screenshot(path=f"{SHOTS}/b{n}p{i}.png", full_page=True)
            assert play(p), f"b{n}p{i}"; p.wait_for_selector("#map, #nx"); calm(p); p.click("#map"); p.wait_for_selector(".block")
            if i == 4:
                c = f"b{n}c1"; p.click(f'[data-ch="{c}"]:not(.locked)'); p.click("#go"); p.wait_for_selector('#go:has-text("Começar")'); p.click("#go")
                for _ in range(p.evaluate("L.total")): assert answer(p), c
                p.wait_for_selector(".prize"); prize = p.inner_text(".prize").replace("\n", " ")
                if SHOTS: p.screenshot(path=f"{SHOTS}/premio{n}.png")
                p.click("#use"); p.wait_for_selector(".block")
        assert PRIZE[n] in p.evaluate("S.items") and p.evaluate(f"!!S.achieved.b{n}")
        if n < 12: assert p.query_selector(f'[data-ph="b{n+1}p1"].locked'), f"bloco {n+1} abriu no mesmo dia"
        print(f"bloco {n}: 5 fases e desafio ok |", prize)
    if SHOTS: p.screenshot(path=f"{SHOTS}/mapa.png", full_page=True)
    b.close()
  print("erros:", errors, "| telas largas:", wide); assert not errors and not wide
finally:
    srv.terminate()
