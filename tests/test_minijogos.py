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
PATH_JS = """w=>{ const used=new Set(), out=[];
  for(const ch of w){ const i=G.letters.findIndex((l,k)=>l===ch && !used.has(k) && !G.hidden.has(k)); if(i<0) return null; used.add(i); out.push(i); } return out; }"""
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
    assert p.evaluate("G.words.length") >= target
    while not p.query_selector("#again"):
        # só palavras possíveis com as letras visíveis (as escondidas aparecem quando uma palavra passa ao lado)
        w = p.evaluate("solveGrid(G.letters,G.cfg.n,G.cfg.min,G.hidden).filter(x=>!G.found.includes(x))[0]")
        assert w, "sem palavras visíveis"
        for i in p.evaluate(PATH_JS, w): p.click(f'.gl[data-i="{i}"]')
        p.click("#send")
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
    print("letras escondidas no fácil:", p.eval_on_selector_all(".gl.hid", "es=>es.length"))
    p.click(".gl.hid"); p.wait_for_selector(".toast"); print("toque no ?:", p.inner_text(".toast"))
    w = p.evaluate("solveGrid(G.letters,G.cfg.n,G.cfg.min,G.hidden)[0]")
    for i in p.evaluate(PATH_JS, w): p.click(f'.gl[data-i="{i}"]')
    p.click("#send"); assert p.evaluate("G.found.length") == 1
    for i in p.evaluate(PATH_JS, w): p.click(f'.gl[data-i="{i}"]')
    p.click("#send"); print("repetida:", p.inner_text(".gsay .bubble").split("\n")[0]); p.click("#hint"); print("dica:", p.inner_text(".gsay .bubble").split("\n")[1])
    # letras em qualquer ordem: a ajuda (letras apagadas) só liga quando o jogador trava
    p.evaluate("G.assist=false; G.miss=0; G.meanW=null; gridScreen()"); assert not p.query_selector(".gl.far")
    for _ in range(2):
        vis = p.evaluate("[...G.letters.keys()].filter(k=>!G.hidden.has(k)).slice(0,3)")
        for i in vis: p.click(f'.gl[data-i="{i}"]')
        p.click("#send")
    print("após 2 envios:", p.inner_text(".gsay .bubble").split("\n")[0][:90], "| letras apagadas:", p.eval_on_selector_all(".gl.far", "es=>es.length"), "| ajuda:", p.evaluate("G.assist"))
    p.click("#giveup"); p.wait_for_selector("#again"); assert p.evaluate("S.games.grid.easy||0") == 0; print("desistiu: não conta vitória")
    for k in range(3):
        play_grid(p, 0); print(f"grid fácil vitória {k+1}:", " / ".join(x for x in p.inner_text(".end").split("\n") if "desbloqueado" in x or "Falta" in x))
    p.screenshot(path="/tmp/mj_grid_fim.png", full_page=True)
    # significado: ? ao lado de cada palavra
    p.click("#back"); p.wait_for_selector(".gcard"); p.wait_for_timeout(300); p.click('[data-g="grid"][data-lv="0"]'); p.wait_for_selector(".grid")
    w = p.evaluate("solveGrid(G.letters,G.cfg.n,G.cfg.min,G.hidden)[0]")
    for i in p.evaluate(PATH_JS, w): p.click(f'.gl[data-i="{i}"]')
    p.click("#send"); p.click(f'[data-mean="{w}"]'); p.wait_for_selector(".mcloud"); print("significado:", p.inner_text(".mcloud").replace("\n", " | "))
    p.screenshot(path="/tmp/mj_mean.png")
    p.evaluate("G.meanW=null"); p.click("#giveup"); p.wait_for_selector("#again"); p.click(".end-list [data-mean]"); p.wait_for_selector("#mean .mcloud"); print("no fim:", p.inner_text("#mean").replace("\n", " | "))
    print("revelou letras escondidas:", p.evaluate("S.games.grid.easy"), "vitórias no fácil")
    assert p.evaluate("levelOpen('grid',1)") and not p.evaluate("levelOpen('grid',2)")
    play_grid(p, 1); print("grid médio (4x4) vencido; grid difícil:", p.evaluate("(()=>{const g=makeGrid('hard'); return g.letters.length+' letras, '+g.words.length+' palavras de 4+'})()"))
    # Treino com o mascote
    play_sentence(p, 0, wrong=2); print("treino fácil com 2 erros:", p.inner_text(".end h2"), "| vitórias:", p.evaluate("S.games.sentence.easy||0"))
    for k in range(3): play_sentence(p, 0)
    assert p.evaluate("levelOpen('sentence',1)")
    play_sentence(p, 1); print("treino médio:", p.inner_text(".end h2"))
    open_level(p, "sentence", 1); p.click("#go"); p.wait_for_selector("#check")
    assert p.eval_on_selector_all(".bank .w", "es=>es.length") == p.evaluate("G.cur.words.length") + 4
    print("médio: peças", p.eval_on_selector_all(".bank .w", "es=>es.length"), "para", p.evaluate("G.cur.words.length"), "palavras · palavra:", p.evaluate("G.cur.key"))
    p.screenshot(path="/tmp/mj_frase.png", full_page=True); p.click("#quit")
    p.evaluate("S.games.sentence.medium=3; persist()"); play_sentence(p, 2); print("treino difícil (sem tradução antes):", p.inner_text(".end h2"))
    # English Sudoku: palavras de 3 letras em cada quadro 3x3
    def play_sudoku(lv, check_word=False):
        open_level(p, "sudoku", lv); p.wait_for_selector(".sdk")
        sol = p.evaluate("G.P.sol"); puz = p.evaluate("G.P.puz")
        target = p.evaluate("(()=>{ const k=G.P.words.findIndex((x,k)=>!G.got.has(k)); return k<0?[]:G.P.words[k].cells; })()")
        order = target + list(range(81)); seen = set()
        for i in order:
            if puz[i] or i in seen: continue
            seen.add(i); p.click(f'[data-c="{i}"]'); p.click(f'[data-k="{sol[i]}"]')
            if check_word and target and all(puz[k] or k in seen for k in target):
                check_word = False; p.wait_for_selector(".gfound .wq"); w = p.inner_text(".gfound .wq .w").replace("🔊", "").strip()
                print("palavra formada:", w, "|", p.inner_text(".gsay .bubble").split("\n")[0], "|", p.inner_text(".sdk-count"))
                p.click(f'.gfound [data-mean="{w}"]'); p.wait_for_selector(".mcloud"); print("significado:", p.inner_text(".mcloud").replace("\n", " | "))
                p.screenshot(path="/tmp/mj_sudoku.png", full_page=True)
        p.wait_for_selector("#again")
    open_level(p, "sudoku", 0); p.wait_for_selector(".sdk")
    print("sudoku fácil:", p.evaluate("G.P.clues"), "letras dadas · letras", p.evaluate("G.P.letters.join('')"), "· palavras escondidas:", p.evaluate("G.P.words.map(x=>x.w).join(', ')"),
          "· solução única:", p.evaluate("sdkSolve(G.P.puz,2).count===1"))
    i = p.evaluate("G.P.puz.findIndex(v=>!v)"); wrong = p.evaluate(f"[1,2,3,4,5,6,7,8,9].find(v=>SDK_PEERS[{i}].some(q=>G.g[q]===v))")
    p.click(f'[data-c="{i}"]'); p.click(f'[data-k="{wrong}"]'); print("letra repetida:", p.inner_text(".gsay .bubble").split("\n")[1], "| células em vermelho:", p.eval_on_selector_all(".sc.bad", "es=>es.length"))
    p.click("#hint"); print("dica:", p.inner_text(".gsay .bubble").split("\n")[1])
    p.click("#giveup"); p.wait_for_selector("#again")
    play_sudoku(0, check_word=True); print("fim:", " / ".join(x for x in p.inner_text(".xpl").split("\n") if "palavra" in x))
    for k in range(2): play_sudoku(0)
    assert p.evaluate("levelOpen('sudoku',1)"); print("sudoku médio aberto")
    play_sudoku(1); p.evaluate("S.games.sudoku.medium=3; persist()"); play_sudoku(2); print("sudoku difícil:", p.inner_text(".end h2"))
    # alemão: o treino usa as frases do alemão
    p.evaluate("S.course='de'; if(!S.langs.includes('de')) S.langs.push('de'); persist()"); p.reload(); p.wait_for_selector(".block")
    open_level(p, "sentence", 0); p.click("#go"); p.wait_for_selector("#check"); print("alemão:", p.evaluate("G.cur.en"), "| palavra:", p.evaluate("G.cur.key"))
    print("conquistas:", [k for k in p.evaluate("Object.keys(S.achieved)") if k in ("games", "gamepro")])
    b.close()
  print("erros:", errors); assert not errors
finally:
    srv.terminate()
