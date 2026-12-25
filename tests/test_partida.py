"""Partida em andamento: a tela não pisca a cada toque, e a partida continua de onde parou quando o celular
encerra o app em segundo plano (aqui, simulado recarregando a página). Uso: python tests/test_partida.py"""
import json, os, subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8811", "--directory", ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
hoje = time.strftime("%Y-%m-%d")
feitas = {f"b{b}p{i}": {"stars": 3, "best": 100, "plays": 1} for b in (1, 2) for i in range(1, 6)}
save = {"profile": {"mascot": "miko", "skin": None, "accessories": []}, "phases": feitas, "xp": 300, "streak": 1, "best": 1, "last": hoje, "days": {},
        "history": [], "review": {"b1p1:0": {"n": 1, "d": hoje}, "b1p2:1": {"n": 1, "d": hoje}}, "achieved": {}, "stats": {"answered": 1, "correct": 1, "cleared": 0},
        "challenges": {}, "items": ["crown"], "mastery": {}, "games": {"grid": {}, "sentence": {}, "sudoku": {}}}
errors = []
PATH_JS = """w=>{ const used=new Set(), out=[];
  for(const ch of w){ const i=G.letters.findIndex((l,k)=>l===ch && !used.has(k) && !G.hidden.has(k)); if(i<0) return null; used.add(i); out.push(i); } return out; }"""
# toca em um botão e observa a tela nos quadros seguintes: menor opacidade, se a tela e o mascote são os mesmos e se a entrada rodou de novo
TOQUE = """async sel=>{ const tela=()=>document.querySelector('#app > .screen, .screen'), masc=()=>document.querySelector('.gsay .msvg');
  await new Promise(r=>setTimeout(r,450)); const t0=tela(), m0=masc(); document.querySelector(sel).click(); let menor=1, entrada=0;
  for(let i=0;i<14;i++){ await new Promise(requestAnimationFrame); menor=Math.min(menor, +getComputedStyle(tela()).opacity);
    entrada+=tela().getAnimations().filter(a=>a.animationName==='in').length; }
  return {menor, entrada, mesmaTela:tela()===t0, mesmoMascote:masc()===m0}; }"""

def sem_piscar(p, sel, nome, mascote=True):
    r = p.evaluate(TOQUE, sel); print(f"  {nome}: {r}")
    assert r["menor"] == 1 and not r["entrada"] and r["mesmaTela"] and (r["mesmoMascote"] or not mascote), nome
def aba(p, t):
    p.evaluate("document.querySelectorAll('.streak-ov').forEach(x=>x.remove())"); p.click(f'[data-tab="{t}"]')
def abre(p, g, lv=0):
    aba(p, "games"); p.wait_for_selector(".gcard"); p.click(f'[data-g="{g}"][data-lv="{lv}"]')
def cai(p):
    """o celular encerra o app: nada é avisado para a página, ela só abre de novo"""
    p.goto("about:blank"); p.goto("http://localhost:8811/index.html"); p.wait_for_selector(".block")
def cartoes(p): return [t.replace("\n", " | ") for t in p.eval_on_selector_all(".resume", "es=>es.map(e=>e.innerText)")]
def responde(p, certo=True):
    """responde o exercício da fase que está na tela"""
    p.wait_for_selector("#check", state="attached"); q = p.evaluate("({type:L.cur.type, answer:L.cur.answer, words:L.cur.words, pairs:L.cur.pairs, options:L.cur.options})")
    if q["type"] == "choice": p.click(f'.opt[data-i="{q["answer"] if certo else (q["answer"] + 1) % len(q["options"])}"]')
    elif q["type"] == "build":
        alvo = p.evaluate("a=>{ const f=norm(a).split(' '); return f; }", q["answer"])
        for w in (alvo if certo else alvo[::-1]): p.evaluate("w=>[...document.querySelectorAll('.bank .w:not(.used)')].find(b=>norm(b.textContent)===w).click()", w)
    else:
        for i in range(len(q["pairs"])): p.click(f'.opt[data-side="L"][data-i="{i}"]'); p.click(f'.opt[data-side="R"][data-i="{i}"]')
        return
    p.click("#check")
def segue(p):
    p.click("#check")
    if p.query_selector(".screen.pep"): p.click("#go")

try:
  with sync_playwright() as pw:
    b = pw.chromium.launch(**({"executable_path": os.environ["CHROME"]} if os.environ.get("CHROME") else {}))
    ctx = b.new_context(viewport={"width": 390, "height": 844})
    ctx.add_init_script("try{ if(!localStorage.getItem('blurty-v2')) localStorage.setItem('blurty-v2', %s); }catch(e){}" % json.dumps(json.dumps(save)))
    p = ctx.new_page(); p.on("pageerror", lambda e: errors.append(str(e))); p.goto("http://localhost:8811/index.html"); p.wait_for_selector(".block")
    assert cartoes(p) == [], "sem partida guardada não há cartão"

    print("tela não pisca:")
    abre(p, "grid"); p.wait_for_selector(".grid"); w = p.evaluate("solveGrid(G.letters,G.cfg.n,G.cfg.min,G.hidden)[0]"); caminho = p.evaluate(PATH_JS, w)
    for i in caminho[:2]: sem_piscar(p, f'.gl[data-i="{i}"]', f"letra {i} da grade")
    sem_piscar(p, "#clear", "Apagar"); assert p.evaluate("G.path.length") == 0
    for i in caminho: p.click(f'.gl[data-i="{i}"]')
    sem_piscar(p, "#send", "Enviar a palavra", mascote=False); assert p.evaluate("G.found.length") == 1
    abre_mascote = p.evaluate("document.querySelector('.gsay .msvg').classList.contains('mood-happy')||document.querySelector('.gsay .msvg').classList.contains('mood-surprised')"); assert abre_mascote, "o mascote reage à palavra certa"
    p.click("#quit"); p.wait_for_selector(".gcard")
    abre(p, "sudoku"); p.wait_for_selector(".sdk"); vazias = p.evaluate("G.P.puz.map((v,i)=>v?-1:i).filter(i=>i>=0)")
    sem_piscar(p, f'[data-c="{vazias[3]}"]', "casa do sudoku")
    sem_piscar(p, f'[data-k="{p.evaluate("G.P.sol[G.sel]")}"]', "letra do sudoku", mascote=False)
    p.click("#quit"); aba(p, "me"); p.wait_for_selector("[data-item]"); sem_piscar(p, "[data-item]", "item do mascote no Perfil", mascote=False)
    assert p.evaluate("S.profile.accessories") == ["crown"]; p.click("#chg"); p.wait_for_selector(".mgrid"); sem_piscar(p, '[data-m="dino"]', "escolher outro mascote", mascote=False); p.click("#cancel")

    print("minijogos continuam de onde pararam:")
    abre(p, "grid"); p.wait_for_selector(".grid"); w = p.evaluate("solveGrid(G.letters,G.cfg.n,G.cfg.min,G.hidden)[0]")
    for i in p.evaluate(PATH_JS, w): p.click(f'.gl[data-i="{i}"]')
    p.click("#send"); solta = p.evaluate("[...G.letters.keys()].find(k=>!G.hidden.has(k))"); p.click(f'.gl[data-i="{solta}"]')
    foto = "JSON.stringify([G.letters, G.found, G.path, [...G.hidden], G.n, G.ok, G.hints])"; antes = p.evaluate(foto); cai(p)
    print("  cartão no mapa:", cartoes(p)); assert len(cartoes(p)) == 1 and "Letter Grid · Fácil" in cartoes(p)[0] and "1 de 5 palavras" in cartoes(p)[0]
    p.screenshot(path="/tmp/partida_mapa.png"); aba(p, "games"); assert len(cartoes(p)) == 1, "também aparece na aba Jogos"; p.screenshot(path="/tmp/partida_jogos.png")
    p.click("[data-resume]"); p.wait_for_selector(".grid"); assert p.evaluate(foto) == antes; print("  grade igual:", w, "achada e 1 letra marcada")
    p.click("#quit"); assert cartoes(p) == [] and p.evaluate("localStorage.getItem(MATCH_KEY)") is None; print("  sair no ✕ apaga a partida")

    abre(p, "sudoku"); p.wait_for_selector(".sdk")
    for _ in range(3): p.click(f'[data-k="{p.evaluate("G.P.sol[G.sel]")}"]')
    p.click("#hint"); foto = "JSON.stringify([G.g, G.sel, G.hints, G.n, [...G.got], G.P])"; antes = p.evaluate(foto); cai(p); print("  cartão:", cartoes(p)); assert "4 de " in cartoes(p)[0]
    p.click("[data-resume]"); p.wait_for_selector(".sdk"); assert p.evaluate(foto) == antes
    p.evaluate("G.g=G.P.sol.slice(); G.g[G.sel]=0; sudokuScreen()"); p.click(f'[data-k="{p.evaluate("G.P.sol[G.sel]")}"]'); p.wait_for_selector("#again"); assert p.evaluate("S.games.sudoku.easy") == 1
    cai(p); assert cartoes(p) == [], "partida terminada não volta"; print("  sudoku igual; terminado, não volta")

    abre(p, "sentence"); p.wait_for_selector("#go"); p.click("#go")
    for k in range(2):
        p.wait_for_selector("#check"); [p.click(f'.bank .w:not(.used):text-is("{x}")') for x in p.evaluate("G.cur.words.slice()")]
        p.click("#check"); p.wait_for_selector(".foot.ok")
        if k == 0: p.click("#check")
    frases = p.evaluate("G.picks.map(x=>x.en)"); cai(p); print("  cartão:", cartoes(p)); assert "frase 3 de 5" in cartoes(p)[0]
    p.click("[data-resume]"); p.wait_for_selector("#check"); assert p.evaluate("[G.k,G.ok,G.n].join()") == "2,2,2" and p.evaluate("G.picks.map(x=>x.en)") == frases; print("  treino na 3ª frase, com 2 acertos")
    p.click("#quit")

    print("fases, revisão, desafio e teste:")
    p.evaluate("S.blockAt={b1:'2000-01-01',b2:'2000-01-01'}; persist()"); aba(p, "map"); nx = p.inner_text("#next b"); p.click("#next"); p.wait_for_selector("#go"); cai(p)
    print("  cartão:", cartoes(p)); assert "cartão Aprenda" in cartoes(p)[0] and not p.query_selector("#next"), "a próxima atividade é a mesma: um cartão só"
    p.click("[data-resume]"); p.click("#go"); xp = p.evaluate("S.xp"); responde(p); respondidos = p.evaluate("S.stats.answered"); cai(p); print("  cartão:", cartoes(p)); assert "exercício 2 de 3" in cartoes(p)[0]
    p.screenshot(path="/tmp/partida_fase.png"); p.click("[data-resume]"); assert p.evaluate("[L.n,L.ok,L.xp].join()") == "1,1,10" and p.evaluate("S.stats.answered") == respondidos
    responde(p, certo=False); segue(p); cai(p); p.click("[data-resume]"); responde(p); cai(p); p.click("[data-resume]"); p.wait_for_selector(".end")
    ph = p.evaluate("S.phases[L.p.id]"); ganho = p.evaluate("S.xp") - xp; print(f"  fase “{nx}”: {ph}, +{ganho} XP depois de cair 4 vezes"); assert ph["plays"] == 1 and ph["best"] == 67 and ganho == 20 + 20
    cai(p); assert cartoes(p) == []

    p.evaluate("startReview()"); responde(p); segue(p); restam = p.evaluate("[L.cur.qid, ...L.queue.map(q=>q.qid)]"); cai(p); print("  cartão:", cartoes(p)); assert "Revisão" in cartoes(p)[0]
    p.click("[data-resume]"); assert p.evaluate("[L.cur.qid, ...L.queue.map(q=>q.qid)]") == restam; p.click("#quit")
    p.evaluate("startChallenge(CHAL.find(c=>c.course==='en').id)"); p.click("#go"); p.click("#go"); tipos = p.evaluate("[L.cur, ...L.queue].map(q=>q.kind)"); cai(p); print("  cartão:", cartoes(p))
    p.click("[data-resume]"); assert p.evaluate("[L.cur, ...L.queue].map(q=>q.kind)") == tipos and p.evaluate("[L.need, L.total].join()") == f"{len(tipos)-1},{len(tipos)}"; print("  desafio igual:", tipos)
    # uma fase e um minijogo guardados ao mesmo tempo: um não apaga o outro
    p.evaluate("LIVE=null; tab='games'; render()"); abre(p, "grid"); p.wait_for_selector(".grid"); cai(p); print("  dois cartões:", cartoes(p)); assert len(cartoes(p)) == 2
    p.click('[data-drop="G"]'); assert len(cartoes(p)) == 1 and "Desafio" in cartoes(p)[0]
    p.evaluate("S.langs=['en','de']; S.course='de'; setCourse('de'); render()"); assert cartoes(p) == [], "partida de inglês não aparece no alemão"
    p.evaluate("S.course='en'; setCourse('en'); render()"); assert len(cartoes(p)) == 1
    p.evaluate("LIVE=null; startMastery('b1')"); p.click("#go"); responde(p); cai(p); print("  cartão:", cartoes(p)); assert "Teste de domínio" in cartoes(p)[0] and "exercício 2 de 10" in cartoes(p)[0]
    # conteúdo que mudou numa atualização: o cartão some em vez de quebrar
    p.evaluate("(()=>{ const d=readMatches(); d.L.left[0][0]='b1p9:0'; writeMatches(d); render(); })()"); assert cartoes(p) == []; p.evaluate("localStorage.setItem(MATCH_KEY,'{estragado'); render()"); assert cartoes(p) == []
    print("  exercício que não existe mais ou dado estragado: sem cartão e sem erro")
    b.close()
finally:
    srv.kill()
print("erros:", errors); assert not errors
