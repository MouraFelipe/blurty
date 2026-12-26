"""Modo Prova e revisão espaçada da Missão Sargento. Uso: python tests/test_prova.py"""
import json, os, subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8823", "--directory", ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
save = {"profile": {"mascot": "miko", "skin": None, "accessories": []}, "phases": {"b1p1": {"stars": 3, "best": 3, "plays": 1}}, "xp": 300, "streak": 1, "best": 1,
        "last": time.strftime("%Y-%m-%d"), "days": {}, "history": [], "review": {}, "achieved": {}, "stats": {"answered": 0, "correct": 0, "cleared": 0}, "challenges": {}, "items": [],
        "games": {"grid": {}, "sentence": {}, "sudoku": {}, "missao": {"easy": 2}}, "missao": {"noun": {"q": {"0": 1}, "last": [0]}}}   # progresso de quem já jogou a Missão
errors = []
def calm(p): p.wait_for_timeout(250); p.evaluate("document.querySelectorAll('.streak-ov').forEach(x=>x.remove())")
def begin(p, lv=0):
    calm(p); p.click("#back") if p.query_selector("#back") else p.click('[data-tab="games"]')
    p.wait_for_selector(".gcard"); calm(p); p.wait_for_timeout(250); p.click(f'[data-g="prova"][data-lv="{lv}"]'); p.wait_for_selector("#go"); assert p.evaluate("scrollY") == 0; p.click("#go")
def pick(p, ok=True): p.click('.opt[data-o="0"]' if ok else '.opt[data-o="1"]')
def play(p, lv=0, wrong=()):
    begin(p, lv)
    for k in range(10): pick(p, k not in wrong); p.click("#next")
    p.wait_for_selector("#again")
try:
  with sync_playwright() as pw:
    b = pw.chromium.launch(**({"executable_path": os.environ["CHROME"]} if os.environ.get("CHROME") else {}))
    ctx = b.new_context(viewport={"width": 360, "height": 780})
    ctx.add_init_script("try{ if(!localStorage.getItem('blurty-v2')) localStorage.setItem('blurty-v2', %s); }catch(e){}" % json.dumps(json.dumps(save)))
    p = ctx.new_page(); p.on("pageerror", lambda e: errors.append(str(e))); p.goto("http://localhost:8823/index.html"); p.wait_for_selector(".block")
    # todas as questões cabem na tela e mostram 4 alternativas diferentes
    ids = p.evaluate("Object.keys(PV_Q)")
    for i in ids:
        p.evaluate("i=>{G={game:'prova',lv:'easy',picks:[i],ord:[[2,0,3,1]],ans:[null],k:0,ok:0,n:0,on:true}; provaQ()}", i)
        o = p.eval_on_selector_all(".opt", "e=>e.map(x=>x.innerText.slice(2).trim())"); assert len(set(o)) == 4, i
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"), i
    print("questões na tela:", len(ids)); p.evaluate("quitGame()")
    # montagem: 4 do texto + 6 temas diferentes, inéditas primeiro
    assert p.evaluate("['easy','medium','hard'].every(l=>[...Array(100)].every(()=>{const x=pvPick(l); return x.length===10&&new Set(x).size===10&&x.slice(0,4).every(i=>PV_Q[i].text)&&new Set(x.slice(4).map(i=>PV_Q[i].theme)).size===6}))")
    # sem correção no meio; voltar mantém e troca a resposta
    begin(p); p.wait_for_timeout(400); p.screenshot(path="/tmp/pv_texto.png"); assert p.is_disabled("#next")
    pick(p, False); assert not p.query_selector(".opt.good, .opt.bad"); p.click("#next"); p.click("#prev"); assert p.get_attribute(".opt.sel", "data-o") == "1"
    pick(p); p.click("#next"); pick(p)
    # fechar no meio e continuar com a mesma resposta e a mesma ordem
    before = p.eval_on_selector_all(".opt", "e=>e.map(x=>x.innerText)")
    p.reload(); p.wait_for_selector(".block"); calm(p); p.click('[data-tab="games"]'); p.wait_for_selector(".resume"); print("retomar:", p.inner_text(".resume .g")); p.click("[data-resume]")
    assert p.eval_on_selector_all(".opt", "e=>e.map(x=>x.innerText)") == before and p.get_attribute(".opt.sel", "data-o") == "0"
    p.click("#next")
    for k in range(2, 10): pick(p, k < 7); p.wait_for_timeout(60); (p.screenshot(path="/tmp/pv_gram.png") if k == 5 else None); p.click("#next")
    p.wait_for_selector("#again"); print("7 de 10:", p.inner_text(".end h2"), "| inéditas:", p.evaluate("S.prova.first.easy")); assert p.evaluate("S.games.prova.easy||0") == 0 and p.evaluate("S.prova.first.easy") == [10, 7]
    p.wait_for_timeout(1500); p.screenshot(path="/tmp/pv_fim.png", full_page=True); assert p.locator(".review-m>div").count() == 10
    flags = p.evaluate("MISSAO.filter(m=>(S.missao[m.id]||{}).flag).map(m=>m.id)"); assert len(flags) == 3; print("voltam na Missão:", flags)
    assert p.evaluate("f=>[...Array(60)].every(()=>{const x=msPick('easy').map(y=>y[0]); return f.every(i=>x.includes(i))})", flags)
    p.evaluate("f=>msSave(f,0,true)", flags[0]); assert not p.evaluate("f=>S.missao[f].flag||0", flags[0])
    # questão repetida não melhora a conta de inéditas; 3 aprovações abrem o Médio
    for _ in range(4): play(p)
    n = p.evaluate("S.prova.first.easy"); assert n[0] <= 29, n; print("após mais 4 provas, inéditas:", n); assert p.evaluate("levelOpen('prova',1)")
    # revisão espaçada: 3 dias, depois 7; errar volta para 3
    p.evaluate("S.missao={}; [0,1,2,3].forEach(i=>msSave('count',i,true))"); assert p.evaluate("S.missao.count.due===inDays(3) && !msDue('count')")
    p.evaluate("S.missao.count.due=dayStr()"); assert p.evaluate("[...Array(40)].every(()=>msPick('hard').some(x=>x[0]==='count'))")
    p.click("#back"); p.wait_for_selector(".gcard"); calm(p); p.wait_for_timeout(250); p.click('[data-g="missao"][data-lv="0"]'); assert "Revisão: 1 tema" in p.inner_text(".end"); p.wait_for_timeout(400); p.screenshot(path="/tmp/pv_rev.png", full_page=True)
    p.evaluate("msSave('count',0,true)"); assert p.evaluate("S.missao.count.due===inDays(7) && S.missao.count.gap===7")
    p.evaluate("msSave('count',4,true); S.missao.count.due=dayStr(); msSave('count',1,false)"); assert p.evaluate("msMastered('count') && S.missao.count.gap===3")
    print("erros:", errors); assert not errors
finally: srv.kill()
