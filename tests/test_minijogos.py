"""Minijogos: Letter Grid e Treino com o mascote. Médio e Difícil começam travados e abrem com 3 vitórias
no nível anterior. Uso: python tests/test_minijogos.py"""
import json, os, subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8806", "--directory", ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
done = {f"b{b}p{i}": {"stars": 3, "best": 3, "plays": 1} for b in (1, 2) for i in range(1, 6)}
save = {"profile": {"mascot": "miko", "skin": None, "accessories": []}, "phases": done, "xp": 300, "streak": 1, "best": 1, "last": time.strftime("%Y-%m-%d"), "days": {},
        "history": [], "review": {}, "achieved": {}, "stats": {"answered": 0, "correct": 0, "cleared": 0}, "challenges": {}, "items": []}
errors = []
PATH_JS = """w=>{ const n=G.cfg.n, L=G.letters;
  const go=(i,k,used)=>{ if(L[i]!==w[k]) return null; if(k===w.length-1) return [i];
    for(const j of nbrs(n,i)) if(!used.includes(j)){ const r=go(j,k+1,used.concat([i])); if(r) return [i].concat(r); } return null; };
  for(let i=0;i<L.length;i++){ const r=go(i,0,[]); if(r) return r; } return null; }"""
def calm(p):
    p.wait_for_timeout(250); p.evaluate("document.querySelectorAll('.streak-ov').forEach(x=>x.remove())")
def open_level(p, g, lv):
    calm(p)
    if p.query_selector("#back"): p.click("#back")
    else: p.click('[data-tab="games"]')
    p.wait_for_selector(".gcard"); calm(p); p.wait_for_timeout(300); p.click(f'[data-g="{g}"][data-lv="{lv}"]')
def play_grid(p, lv, win=True):
    open_level(p, "grid", lv); p.wait_for_selector(".grid")
    target = p.evaluate("G.cfg.target")
    if not win:
        p.click("#giveup"); p.wait_for_selector("#again"); return
    words = p.evaluate("G.words.slice()")
    assert len(words) >= target, (lv, len(words), target)
    for w in words[:target]:
        for i in p.evaluate(PATH_JS, w): p.click(f'.gl[data-i="{i}"]')
        p.click("#send")
    p.wait_for_selector("#again")
def play_sentence(p, lv, wrong=0):
    open_level(p, "sentence", lv); p.wait_for_selector("#go"); p.click("#go")
    for k in range(p.evaluate("G.picks.length")):
        p.wait_for_selector("#check")
        words = p.evaluate("G.cur.words.slice()")
        if k < wrong: words = list(reversed(words)) if len(words) > 1 else words
        for w in words: p.click(f'.bank .w:not(.used):text-is("{w}")')
        p.click("#check"); p.wait_for_selector(".foot.ok, .foot.no"); p.click("#check")
    p.wait_for_selector("#again")
try:
  with sync_playwright() as pw:
    b = pw.chromium.launch(**({"executable_path": os.environ["CHROME"]} if os.environ.get("CHROME") else {}))
    ctx = b.new_context(viewport={"width": 390, "height": 844})
    ctx.add_init_script("try{ if(!localStorage.getItem('blurty-v2')) localStorage.setItem('blurty-v2', %s); }catch(e){}" % json.dumps(json.dumps(save)))
    p = ctx.new_page(); p.on("pageerror", lambda e: errors.append(str(e))); p.goto("http://localhost:8806/index.html"); p.wait_for_selector(".block")
    p.click('[data-tab="games"]'); p.wait_for_selector(".gcard"); calm(p)
    assert p.query_selector('[data-g="grid"][data-lv="1"].locked') and p.query_selector('[data-g="sentence"][data-lv="2"].locked')
    p.screenshot(path="/tmp/mj_menu.png", full_page=True)
    p.click('[data-g="grid"][data-lv="1"]'); p.wait_for_selector(".toast"); print("toque no Médio travado:", p.inner_text(".toast"))
    # Letter Grid: palavra inválida, repetida e 3 vitórias no Fácil
    open_level(p, "grid", 0); p.wait_for_selector(".grid"); p.screenshot(path="/tmp/mj_grid.png", full_page=True)
    print("grade fácil:", p.evaluate("G.letters.join('')"), "| palavras possíveis:", p.evaluate("G.words.length"))
    p.click('.gl[data-i="0"]'); p.click('.gl[data-i="1"]'); p.click("#send"); print("2 letras:", p.inner_text(".gsay .bubble").split("\n")[0])
    w = p.evaluate("G.words[0]")
    for i in p.evaluate(PATH_JS, w): p.click(f'.gl[data-i="{i}"]')
    p.click("#send"); assert p.evaluate("G.found.length") == 1
    for i in p.evaluate(PATH_JS, w): p.click(f'.gl[data-i="{i}"]')
    p.click("#send"); print("repetida:", p.inner_text(".gsay .bubble").split("\n")[0]); p.click("#hint"); print("dica:", p.inner_text(".gsay .bubble").split("\n")[1])
    p.click("#giveup"); p.wait_for_selector("#again"); assert p.evaluate("S.games.grid.easy||0") == 0; print("desistiu: não conta vitória")
    for k in range(3):
        play_grid(p, 0); print(f"grid fácil vitória {k+1}:", " / ".join(x for x in p.inner_text(".end").split("\n") if "desbloqueado" in x or "Falta" in x))
    p.screenshot(path="/tmp/mj_grid_fim.png", full_page=True)
    assert p.evaluate("levelOpen('grid',1)") and not p.evaluate("levelOpen('grid',2)")
    play_grid(p, 1); print("grid médio (4x4) vencido; grid difícil:", p.evaluate("(()=>{const g=makeGrid('hard'); return g.letters.length+' letras, '+g.words.length+' palavras de 4+'})()"))
    # Treino com o mascote
    play_sentence(p, 0, wrong=2); print("treino fácil com 2 erros:", p.inner_text(".end h2"), "| vitórias:", p.evaluate("S.games.sentence.easy||0"))
    for k in range(3): play_sentence(p, 0)
    assert p.evaluate("levelOpen('sentence',1)")
    play_sentence(p, 1); print("treino médio:", p.inner_text(".end h2"))
    open_level(p, "sentence", 1); p.click("#go"); p.wait_for_selector("#check")
    print("médio: peças", p.eval_on_selector_all(".bank .w", "es=>es.length"), "para", p.evaluate("G.cur.words.length"), "palavras · palavra:", p.evaluate("G.cur.key"))
    p.screenshot(path="/tmp/mj_frase.png", full_page=True); p.click("#quit")
    p.evaluate("S.games.sentence.medium=3; persist()"); play_sentence(p, 2); print("treino difícil (sem tradução antes):", p.inner_text(".end h2"))
    # alemão: o treino usa as frases do alemão
    p.evaluate("S.course='de'; if(!S.langs.includes('de')) S.langs.push('de'); persist()"); p.reload(); p.wait_for_selector(".block")
    open_level(p, "sentence", 0); p.click("#go"); p.wait_for_selector("#check"); print("alemão:", p.evaluate("G.cur.en"), "| palavra:", p.evaluate("G.cur.key"))
    print("conquistas:", [k for k in p.evaluate("Object.keys(S.achieved)") if k in ("games", "gamepro")])
    b.close()
  print("erros:", errors); assert not errors
finally:
    srv.terminate()
