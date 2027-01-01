"""App Android (Capacitor): abre a pasta www/ como o app faz e simula o ambiente nativo (window.Capacitor).
Confere que o jogo abre, salva o progresso, não registra service worker e mostra "Você está usando o app".
Também confere que o site (sem Capacitor) continua igual. Uso: npm run build && python tests/test_android_capacitor.py"""
import os, subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
WWW = os.path.join(ROOT, "www")
assert os.path.exists(os.path.join(WWW, "index.html")), "rode npm run build antes"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8809", "--directory", WWW], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
NATIVE = "window.Capacitor = {isNativePlatform: () => true, getPlatform: () => 'android'};"
errors = []
try:
  with sync_playwright() as pw:
    b = pw.chromium.launch(**({"executable_path": os.environ["CHROME"]} if os.environ.get("CHROME") else {}))
    # 1) como app Android
    ctx = b.new_context(viewport={"width": 390, "height": 844}); ctx.add_init_script(NATIVE)
    p = ctx.new_page(); p.on("pageerror", lambda e: errors.append(str(e)))
    p.goto("http://localhost:8809/index.html"); p.wait_for_selector(".mcard, .lang, .block")
    print("app: IS_NATIVE =", p.evaluate("IS_NATIVE"), "| ON_SITE =", p.evaluate("ON_SITE"), "| IS_APP =", p.evaluate("IS_APP"))
    assert p.evaluate("IS_NATIVE && !ON_SITE && IS_APP")
    p.evaluate("S.profile.mascot='dino'; persist(); render()"); p.wait_for_selector(".block")
    p.click('[data-ph="b1p1"]'); p.wait_for_selector("#go"); p.click(".ab-skip"); p.wait_for_selector(".ab-ov", state="detached"); p.click("#go"); p.wait_for_selector("#check")
    print("app: primeira fase abre normalmente")
    p.reload(); p.wait_for_selector(".block"); assert p.evaluate("S.profile.mascot") == "dino"; print("app: progresso salvo depois de reabrir")
    p.click('[data-tab="me"]'); p.wait_for_selector("#appbox"); box = p.inner_text("#appbox"); assert "usando o app" in box; print("app: perfil mostra:", box.split("\n")[0])
    time.sleep(1); assert p.evaluate("navigator.serviceWorker.getRegistrations().then(r=>r.length)") == 0; print("app: nenhum service worker registrado")
    p.screenshot(path="/tmp/android_app.png"); ctx.close()
    # 2) como site (sem Capacitor): nada muda
    ctx = b.new_context(viewport={"width": 390, "height": 844}); p = ctx.new_page(); p.on("pageerror", lambda e: errors.append(str(e)))
    p.goto("http://localhost:8809/index.html"); p.wait_for_selector(".mcard, .lang, .block")
    assert not p.evaluate("IS_NATIVE") and p.evaluate("ON_SITE"); time.sleep(1.5)
    print("site: IS_NATIVE = False | service worker registrado:", p.evaluate("navigator.serviceWorker.getRegistrations().then(r=>r.length)") > 0)
    b.close()
  print("erros:", errors); assert not errors
finally:
    srv.terminate()
