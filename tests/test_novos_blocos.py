"""Blocos 4 a 7 e liberação por data: o Bloco 4 já está liberado; os Blocos 5, 6 e 7 liberam em
30/11, 01/12 e 02/12 (RELEASE em src/app.html). Joga o Bloco 4 inteiro com os 2 desafios e depois
avança o relógio dia a dia. Uso: python tests/test_novos_blocos.py"""
import json, os, subprocess, sys, time
from datetime import datetime
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8805", "--directory", ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
done = {f"b{b}p{i}": {"stars": 3, "best": 3, "plays": 1} for b in (1, 2, 3) for i in range(1, 6)}
save = {"profile": {"mascot": "foxy", "skin": None, "accessories": []}, "phases": done, "xp": 900, "streak": 1, "best": 1, "last": "2026-11-28", "days": {},
        "history": [], "review": {}, "achieved": {}, "stats": {"answered": 0, "correct": 0, "cleared": 0}, "challenges": {}, "items": [],
        "blockAt": {"b1": "2026-11-20", "b2": "2026-11-24", "b3": "2026-11-28"}}
errors = []
def answer(p):
    q = p.evaluate("L.cur")
    if q["type"] == "choice": p.click(f'#body .opt[data-i="{q["answer"]}"]'); p.click("#check")
    elif q["type"] == "build":
        for w in q["answer"].split(" "): p.click(f'.bank .w:not([disabled]):text-is("{w}")')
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
def pcount(p, bi): return p.eval_on_selector_all(".block .pcount", "es=>es.map(e=>e.innerText)")[bi]
try:
  with sync_playwright() as pw:
    b = pw.chromium.launch(**({"executable_path": os.environ["CHROME"]} if os.environ.get("CHROME") else {}))
    ctx = b.new_context(viewport={"width": 390, "height": 844}, timezone_id="America/Sao_Paulo")
    ctx.add_init_script("try{ if(!localStorage.getItem('blurty-v2')) localStorage.setItem('blurty-v2', %s); }catch(e){}" % json.dumps(json.dumps(save)))
    p = ctx.new_page(); p.on("pageerror", lambda e: errors.append(str(e)))
    p.clock.set_fixed_time(datetime.fromisoformat("2026-11-29T20:00:00-03:00"))
    p.goto("http://localhost:8805/index.html"); p.wait_for_selector(".block")
    assert "TRAVEL TALK" in p.inner_text("#next").upper()
    print("29/11:", [pcount(p, i) for i in range(3, 7)])
    assert "libera amanhã" in pcount(p, 4) and "01/12" in pcount(p, 5) and "02/12" in pcount(p, 6)
    p.click('[data-ph="b5p1"]'); p.wait_for_selector(".toast"); print("toque no bloco 5:", p.inner_text(".toast"))
    for i in range(1, 6):
        p.click(f'[data-ph="b4p{i}"]'); assert play(p), f"fase {i}"; p.wait_for_selector("#map, #nx")
        if i == 5: print("fim do bloco 4:", [x for x in p.inner_text(".end").split("\n") if "bloco" in x.lower()][-2:])
        if i in (2, 4):
            c = "b4c1" if i == 2 else "b4c2"; p.click("#map"); p.wait_for_selector(f'[data-ch="{c}"]:not(.locked)'); p.click(f'[data-ch="{c}"]')
            p.click("#go"); p.wait_for_selector('#go:has-text("Começar")'); p.click("#go")
            for _ in range(p.evaluate("L.total")): answer(p)
            p.wait_for_selector(".prize"); print(f"desafio {c}:", p.inner_text(".prize").replace("\n", " ")); p.click("#use"); p.wait_for_selector(".block")
        else:
            p.click("#map"); p.wait_for_selector(".block")
    assert {"pilotCap", "aviators"} <= set(p.evaluate("S.items")) and p.evaluate("!!S.achieved.b4")
    assert p.query_selector('[data-ph="b5p1"].locked')
    p.screenshot(path="/tmp/blurty_29.png", full_page=True)
    # 30/11: bloco 5 libera (e o bloco 4 foi concluído ontem)
    day(p, "2026-11-30"); assert p.query_selector('[data-ph="b5p1"]:not(.locked)'); print("30/11:", p.inner_text("#next").split("\n")[1:3], "|", pcount(p, 5))
    for i in range(1, 6): p.evaluate(f"S.phases.b5p{i}={{stars:3,best:3,plays:1}}")
    p.evaluate("S.blockAt.b5='2026-11-30'; persist()")
    day(p, "2026-12-01"); assert p.query_selector('[data-ph="b6p1"]:not(.locked)') and "libera amanhã" in pcount(p, 6); print("01/12: bloco 6 aberto |", pcount(p, 6))
    for i in range(1, 6): p.evaluate(f"S.phases.b6p{i}={{stars:3,best:3,plays:1}}")
    p.evaluate("S.blockAt.b6='2026-12-01'; CHAL.forEach(c=>S.challenges[c.id]={won:true}); S.review={}; MAIN.forEach(x=>S.mastery[x.id]={passed:true}); persist()")
    p.reload(); p.wait_for_selector(".block"); calm(p); assert "libera amanhã" in p.inner_text(".next.wait"); p.screenshot(path="/tmp/blurty_01.png"); print("01/12 com bloco 6 feito:", p.inner_text(".next.wait").replace("\n", " | "))
    day(p, "2026-12-02"); assert p.query_selector('[data-ph="b7p1"]:not(.locked)'); print("02/12: bloco 7 aberto:", p.inner_text("#next").split("\n")[2])
    b.close()
  print("erros:", errors); assert not errors
finally:
    srv.terminate()
