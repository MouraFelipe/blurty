"""App Android (Capacitor) — teste completo da pasta www/ sem internet.
Simula o ambiente nativo (window.Capacitor) e bloqueia tudo que não for o próprio app (como um celular offline).
Confere: abertura, escolha de mascote, todas as abas, uma fase, os 3 minijogos, Perfil e reabertura com progresso salvo.
Uso: npm run build && python tests/test_android_app_completo.py"""
import os, subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
WWW = os.path.join(ROOT, "www")
assert os.path.exists(os.path.join(WWW, "index.html")), "rode npm run build antes"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8810", "--directory", WWW], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
NATIVE = """window.__back=[]; window.__min=0;
window.Capacitor = {isNativePlatform: () => true, getPlatform: () => 'android',
  Plugins: {App: {addListener: (ev, fn) => { if (ev === 'backButton') window.__back.push(fn); }, minimizeApp: () => { window.__min++; }}}};"""
BACK = "window.__back.forEach(f=>f())"
errors, blocked = [], []
def calm(p):
    p.wait_for_timeout(300); p.evaluate("document.querySelectorAll('.streak-ov').forEach(x=>x.remove())")
try:
  with sync_playwright() as pw:
    b = pw.chromium.launch(**({"executable_path": os.environ["CHROME"]} if os.environ.get("CHROME") else {}))
    ctx = b.new_context(viewport={"width": 390, "height": 844}); ctx.add_init_script(NATIVE)
    # offline: só o próprio app responde
    ctx.route("**/*", lambda r: r.continue_() if r.request.url.startswith("http://localhost:8810/") else (blocked.append(r.request.url), r.abort()))
    p = ctx.new_page(); p.on("pageerror", lambda e: errors.append(str(e)))
    p.goto("http://localhost:8810/index.html"); p.wait_for_selector(".mcard, .lang, .block")
    print("abriu offline | IS_NATIVE =", p.evaluate("IS_NATIVE"))
    # primeiro acesso: escolhe o mascote pelo jogo
    p.evaluate("S.profile.mascot='foxy'; persist(); render()"); p.wait_for_selector(".block"); calm(p)
    # navegação por todas as abas
    for t in ["games", "prog", "ach", "me", "map"]:
        p.click(f'[data-tab="{t}"]'); p.wait_for_timeout(250); calm(p)
        assert p.query_selector(f'[data-tab="{t}"].on'), t
    print("navegação: Aprender, Jogos, Progresso, Conquistas e Perfil abrem")
    # uma fase do Bloco 1
    p.click('[data-ph="b1p1"]'); p.wait_for_selector("#go"); p.evaluate(BACK); p.wait_for_selector(".ab-ov", state="detached"); assert p.query_selector("#go"), "Voltar fecha só a abertura"
    p.click("#go"); p.wait_for_selector("#check")
    p.click(".opt"); p.click("#check"); p.wait_for_selector(".foot.ok, .foot.no"); print("fase: pergunta respondida")
    p.goto("http://localhost:8810/index.html"); p.wait_for_selector(".block"); calm(p)
    # minijogos (Fácil)
    p.click('[data-tab="games"]'); p.wait_for_selector(".gcard"); calm(p)
    p.click('[data-g="grid"][data-lv="0"]'); p.wait_for_selector(".grid .gl"); print("Letter Grid abre:", p.evaluate("G.letters.length"), "letras"); p.click("#quit"); p.wait_for_timeout(300)
    if p.query_selector(".gcard") is None: p.click('[data-tab="games"]')
    p.wait_for_selector(".gcard"); calm(p)
    p.click('[data-g="sentence"][data-lv="0"]'); p.wait_for_selector("#go"); p.click("#go"); p.wait_for_selector("#check")
    for w in p.evaluate("G.cur.words.slice()"): p.click(f'.bank .w:not(.used):text-is("{w}")')
    p.click("#check"); p.wait_for_selector(".foot.ok"); print("Treino: frase montada certa:", p.evaluate("G.cur.en"))
    p.click("#quit"); p.wait_for_timeout(300)
    if p.query_selector(".gcard") is None: p.click('[data-tab="games"]')
    p.wait_for_selector(".gcard"); calm(p)
    p.click('[data-g="sudoku"][data-lv="0"]'); p.wait_for_selector(".sdk"); print("Sudoku abre:", p.evaluate("G.P.clues"), "letras dadas")
    p.click("#hint"); assert p.evaluate("G.hints") == 1; p.click("#quit"); p.wait_for_timeout(300)
    # botão Voltar do Android
    p.goto("http://localhost:8810/index.html"); p.wait_for_selector(".block"); calm(p)
    p.click('[data-ph="b1p1"]'); p.wait_for_selector("#go"); p.click("#go"); p.wait_for_selector("#check")
    p.evaluate(BACK); p.wait_for_selector(".block"); assert p.evaluate("tab") == "map"; print("Voltar dentro da fase: volta ao mapa")
    p.click('[data-tab="games"]'); p.wait_for_selector(".gcard"); calm(p); p.click('[data-g="sudoku"][data-lv="0"]'); p.wait_for_selector(".sdk")
    p.evaluate(BACK); p.wait_for_selector(".gcard"); print("Voltar no Sudoku: volta aos jogos")
    p.evaluate(BACK); p.wait_for_selector(".block"); assert p.evaluate("tab") == "map"; print("Voltar na aba Jogos: vai para Aprender")
    p.evaluate(BACK); assert p.evaluate("window.__min") == 1; print("Voltar na aba Aprender: minimiza o app (não fecha)")
    # fontes do jogo carregadas de dentro do app
    fonts = p.evaluate("document.fonts.ready.then(()=>[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+' '+f.weight))")
    assert any("Baloo 2" in f for f in fonts) and any("Nunito" in f for f in fonts), fonts
    print("fontes carregadas sem internet:", sorted(set(fonts)))
    # Perfil
    p.goto("http://localhost:8810/index.html"); p.wait_for_selector(".block"); calm(p)
    p.click('[data-tab="me"]'); p.wait_for_selector("#appbox"); assert "usando o app" in p.inner_text("#appbox"); print("Perfil: mostra 'usando o app'")
    p.screenshot(path="/tmp/android_perfil.png", full_page=True)
    # reabrir: progresso salvo
    p.reload(); p.wait_for_selector(".block"); assert p.evaluate("S.profile.mascot") == "foxy"; print("reabriu: progresso salvo")
    assert p.evaluate("navigator.serviceWorker.getRegistrations().then(r=>r.length)") == 0
    b.close()
  print("pedidos para a internet:", sorted({u.split('/')[2] for u in blocked}) or "nenhum"); assert not blocked
  print("erros:", errors); assert not errors
finally:
    srv.terminate()
