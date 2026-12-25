"""Missão Sargento: vencer, perder, dominar tema, subir de patente, abrir o Médio, continuar a partida e sumir no alemão.
Uso: python tests/test_missao.py"""
import json, os, subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8821", "--directory", ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
save = {"profile": {"mascot": "miko", "skin": None, "accessories": []}, "phases": {"b1p1": {"stars": 3, "best": 3, "plays": 1}}, "xp": 300, "streak": 1, "best": 1,
        "last": time.strftime("%Y-%m-%d"), "days": {}, "history": [], "review": {}, "achieved": {}, "stats": {"answered": 0, "correct": 0, "cleared": 0}, "challenges": {}, "items": [],
        "games": {"grid": {"easy": 1}, "sentence": {}, "sudoku": {}}}      # progresso antigo, de antes da Missão
errors = []
ANS = "(()=>{const [id,i]=G.picks[G.k], q=MS_BY[id].q[i]; return q[0]==='c'?q[2].split('|')[0]:q[0]==='e'?q[2]:(q[2]?'0':'1')})()"
def calm(p): p.wait_for_timeout(250); p.evaluate("document.querySelectorAll('.streak-ov').forEach(x=>x.remove())")
def answer(p, ok=True):
    p.wait_for_selector("#check"); a = p.evaluate(ANS)
    bs = p.query_selector_all("#body [data-o]"); [b for b in bs if (b.get_attribute("data-o") == a) == ok][0].click()
    p.click("#check"); p.wait_for_selector(".foot.ok" if ok else ".foot.no")
def play(p, lv=0, wrong=0):
    calm(p)
    p.click("#back") if p.query_selector("#back") else p.click('[data-tab="games"]')
    p.wait_for_selector(".gcard"); calm(p); p.wait_for_timeout(250); p.click(f'[data-g="missao"][data-lv="{lv}"]'); p.wait_for_selector("#go"); assert p.evaluate("scrollY") == 0; p.click("#go")
    for k in range(8): answer(p, k >= wrong); p.click("#check")
    p.wait_for_selector("#again")
try:
  with sync_playwright() as pw:
    b = pw.chromium.launch(**({"executable_path": os.environ["CHROME"]} if os.environ.get("CHROME") else {}))
    ctx = b.new_context(viewport={"width": 360, "height": 780})
    ctx.add_init_script("try{ if(!localStorage.getItem('blurty-v2')) localStorage.setItem('blurty-v2', %s); }catch(e){}" % json.dumps(json.dumps(save)))
    p = ctx.new_page(); p.on("pageerror", lambda e: errors.append(str(e))); p.goto("http://localhost:8821/index.html"); p.wait_for_selector(".block")
    # todas as questões: resposta certa existe uma vez só na tela, tradução e frase corrigida presentes, nada passa da largura
    p.click('[data-tab="games"]'); p.wait_for_selector(".gcard"); calm(p); p.screenshot(path="/tmp/ms_jogos.png", full_page=True)
    n = 0
    for lv in ("easy", "medium", "hard"):
        for id_, i in p.evaluate(f"MISSAO.filter(m=>m.lv==='{lv}').flatMap(m=>m.q.map((_,i)=>[m.id,i]))"):
            p.evaluate(f"G={{game:'missao',lv:'{lv}',picks:[['{id_}',{i}]],k:0,ok:0,n:0,res:[],news:[]}}; missaoQ()")
            a = p.evaluate(ANS); assert p.evaluate("a=>[...document.querySelectorAll('#body [data-o]')].filter(b=>b.dataset.o===a).length", a) == 1, (id_, i)
            assert p.inner_text(".sit").strip().split("\n")[-1], (id_, i)
            f = p.evaluate(f"msFixed(MS_BY['{id_}'].q[{i}])"); assert "___" not in f and "undefined" not in f and f[0].isupper(), f
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"), (id_, i); n += 1
    print("questões conferidas na tela:", n)
    p.evaluate("quitGame()"); assert p.evaluate("Object.keys(S.missao).length") == 0
    # perder não conta vitória
    play(p, 0, wrong=3); print("3 erros:", p.inner_text(".end h2")); assert p.evaluate("S.games.missao.easy||0") == 0
    assert p.locator(".review-m div").count() == 3; p.screenshot(path="/tmp/ms_fim_revisao.png", full_page=True)
    # sortear mais o que erra
    p.evaluate("S.missao={}; MISSAO.filter(m=>m.lv==='easy'&&m.id!=='plural').forEach(m=>S.missao[m.id]={q:{0:1,1:1,2:1,3:1},last:[]})")
    hit = p.evaluate("[...Array(300)].filter(()=>msPick('easy').some(x=>x[0]==='plural')).length/300"); print("tema fraco aparece em", round(hit*100), "% das missões"); assert hit > .9
    assert p.evaluate("[...Array(200)].every(()=>['easy','medium','hard'].every(l=>{const x=msPick(l).map(String);return x.length===8&&new Set(x).size===8}))")
    p.evaluate("S.missao={}")
    # dominar temas com questões diferentes, promoção e Médio aberto
    for k in range(3): play(p, 0)
    assert p.evaluate("levelOpen('missao',1)"); print("Médio abriu com 3 vitórias")
    ranks = []
    for k in range(6):
        play(p, 0); t = p.inner_text(".end"); ranks += [x for x in t.split("\n") if "Promoção" in x]
    print("promoções:", ranks, "| temas dominados:", p.evaluate("msCount()")); assert ranks and p.evaluate("msCount()") >= 8
    p.screenshot(path="/tmp/ms_fim.png", full_page=True)
    play(p, 1); print("Médio:", p.inner_text(".end h2"))
    # errar derruba o domínio
    assert p.evaluate("(()=>{const m=MISSAO.find(m=>msMastered(m.id)&&msRight(m.id)===4)||MISSAO.find(m=>msMastered(m.id)); let i=0; while(msMastered(m.id)&&i<m.q.length) msSave(m.id,i++,false); return !msMastered(m.id)})()")
    # fechar no meio e continuar
    p.click("#back"); p.wait_for_selector(".gcard"); calm(p); p.wait_for_timeout(250); p.click('[data-g="missao"][data-lv="0"]'); p.click("#go")
    p.screenshot(path="/tmp/ms_q.png"); answer(p); p.screenshot(path="/tmp/ms_ok.png"); p.click("#check"); answer(p, False); p.wait_for_timeout(600); p.screenshot(path="/tmp/ms_no.png")
    p.reload(); p.wait_for_selector(".block"); calm(p); p.click('[data-tab="games"]'); p.wait_for_selector(".resume"); print("retomar:", p.inner_text(".resume .g"))
    p.click("[data-resume]"); p.wait_for_selector("#check"); assert p.inner_text(".qcount") == "3/8" and p.evaluate("[G.ok,G.n].join()") == "1,2"
    p.click("#quit"); p.wait_for_selector(".gcard"); assert not p.query_selector(".resume")
    # conquista antiga não ficou mais difícil; alemão não mostra o jogo
    assert p.evaluate("(()=>{const o=S.games; S.games={grid:{easy:3,medium:3},sentence:{easy:3,medium:3},sudoku:{easy:3,medium:3},missao:{}}; const r=ACH.find(a=>a.id==='gamepro').ok(); S.games=o; return r})()")
    p.evaluate("CUR=COURSES.de; render()"); assert not p.query_selector('[data-g="missao"]') and p.query_selector('[data-g="grid"]')
    print("erros:", errors); assert not errors
finally: srv.kill()
