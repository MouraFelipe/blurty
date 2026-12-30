"""Proteção do progresso: dados ilegíveis, partes erradas, sem cópia, e o painel de teste da homologação.
Uso: python tests/test_recuperacao.py"""
import json, os, subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8816", "--directory", ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
BASE = "http://localhost:8816/"
K, C, D = "blurty-v2", "blurty-v2-copia", "blurty-v2-danificado"
good = {"profile": {"mascot": "foxy", "skin": None, "accessories": []}, "phases": {f"b1p{i}": {"stars": 3, "best": 100, "plays": 1} for i in range(1, 4)}, "xp": 500, "streak": 2, "best": 2,
        "last": "2026-12-25", "days": {"2026-12-25": 40}, "history": [{"d": "2026-12-25", "t": "Greetings", "c": 3, "n": 3, "xp": 65}], "review": {"b1p1:0": {"n": 1}}, "achieved": {"b1": "2026-12-25"},
        "stats": {"answered": 9, "correct": 9, "cleared": 3}, "challenges": {}, "items": ["beret"], "xpBy": {"en": 500}, "course": "en", "langs": ["en"]}
raw = json.dumps(good); errors = []
with sync_playwright() as pw:
    b = pw.chromium.launch(**({"executable_path": os.environ["CHROME"]} if os.environ.get("CHROME") else {}))
    def page(store, w=390):
        c = b.new_context(viewport={"width": w, "height": 844}, timezone_id="America/Sao_Paulo"); p = c.new_page(); p.on("pageerror", lambda e: errors.append(str(e)))
        p.goto(BASE + "manifest.webmanifest"); p.evaluate("s=>Object.entries(s).forEach(([k,v])=>localStorage.setItem(k,v))", store); p.goto(BASE + "index.html"); p.wait_for_timeout(150); return p
    get = lambda p, k: p.evaluate("k=>localStorage.getItem(k)", k)
    def tour(p):
        """abre todas as abas: nenhuma pode dar erro nem ficar vazia"""
        for t in ("map", "games", "prog", "ach", "me"):
            p.evaluate("t=>{tab=t;render()}", t); assert len(p.inner_text("#app").strip()) > 60, t
    try:
        p = page({K: raw}); assert p.evaluate("S.xp") == 500 and get(p, C) == raw and not p.query_selector("#recov"); p.evaluate("S.xp=510;persist()"); assert get(p, K) == get(p, C); p.context.close(); print("normal: abre igual, com cópia e sem aviso")
        p = page({}); assert not p.query_selector("#recov") and p.query_selector(".mgrid"); p.context.close(); print("primeiro acesso: sem aviso")
        for nome, ruim in {"cortado": raw[:200], "lixo": "xxxx", "vazio": "", "null": "null", "lista": "[]", "numero": "7"}.items():
            p = page({K: ruim, C: raw}); assert p.evaluate("S.xp") == 500 and p.evaluate("RECOVERED") == "copia", nome
            assert json.loads(get(p, K))["xp"] == 500 and get(p, D) == ruim; assert "recuperado" in p.inner_text("#recov"); p.click("#recovok"); assert not p.query_selector("#recov"); tour(p)
            p.reload(); p.wait_for_timeout(100); assert not p.query_selector("#recov") and p.evaluate("S.xp") == 500; p.context.close()
        print("ilegível com cópia: volta tudo, avisa uma vez")
        p = page({K: raw[:200]}); assert p.evaluate("RECOVERED") == "perdido" and get(p, D) == raw[:200] and "Não conseguimos" in p.inner_text("#recov")
        p.click("#recovok"); p.click('[data-m="miko"]'); p.click("#ok"); p.wait_for_timeout(200); assert get(p, D) == raw[:200]; p.context.close(); print("sem cópia: avisa e guarda o texto danificado mesmo depois de recomeçar")
        n = 0
        for campo in good:
            for v in (None, "abc", 5, [], {}, [None], {"x": None}, {"x": 5}):
                for copia in (True, False):
                    p = page({K: json.dumps({**good, campo: v}), **({C: raw} if copia else {})}); tour(p)
                    if campo not in ("xp", "xpBy"): assert p.evaluate("S.xp") == 500, (campo, v)
                    if copia and v == "abc" and campo not in ("last", "course"): assert p.evaluate("k=>JSON.stringify(S[k])", campo) is not None and p.evaluate("S.xp") == 500, campo
                    assert not errors, (campo, v, copia, errors); p.context.close(); n += 1
        print(f"campo errado: {n} combinações sem tela em branco")
        p = page({K: json.dumps({**good, "phases": None}), C: raw}); assert p.evaluate("Object.keys(S.phases).length") == 3; p.context.close()
        p = page({K: raw}); assert not p.evaluate("typeof testBreak!=='undefined'") ; p.evaluate("tab='me';render()"); assert not p.query_selector("#testcard"); p.context.close(); print("jogo real: sem painel de teste")
        # painel da homologação
        c = b.new_context(viewport={"width": 360, "height": 740}); p = c.new_page(); p.on("pageerror", lambda e: errors.append(str(e)))
        p.goto(BASE + "homologacao/index.html"); p.click('[data-m="foxy"]'); p.click("#ok"); p.wait_for_timeout(200)
        if p.query_selector('[data-lang="en"]'): p.click('[data-lang="en"]')
        p.evaluate("tab='me';render()"); p.click("#t0"); assert p.evaluate("S.xp") == 1234
        for t in ("t1", "t2"):
            p.click("#" + t); assert "Nada se perdeu" in p.inner_text("#testlast"); assert "recuperado" in p.inner_text("#recov")
            if os.environ.get("SHOTS"): p.screenshot(path=f"{os.environ['SHOTS']}/rec_{t}.png")
            p.click("#recovok")
        p.click("#t3"); assert p.query_selector("#t5") and p.evaluate("S.xp") == 0
        if os.environ.get("SHOTS"): p.screenshot(path=f"{os.environ['SHOTS']}/rec_t3.png")
        p.click('[data-m="miko"]'); assert p.query_selector("#t5"); p.click("#t5"); assert p.evaluate("S.xp") == 1234 and not p.query_selector("#t5") and p.query_selector("#testcard") and not p.query_selector("#recov")
        p.click("#chg"); p.click("#cancel"); assert len(p.query_selector_all("#testcard")) == 1
        assert not p.evaluate("document.documentElement.scrollWidth>innerWidth"); print("painel de teste: os 5 botões funcionam")
        print("erros:", errors); assert not errors
    finally:
        b.close(); srv.terminate()
