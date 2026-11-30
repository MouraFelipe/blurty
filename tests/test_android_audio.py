"""App Android: botão de pronúncia. A WebView do Android não tem speechSynthesis, então no app a voz vem do
plugin TextToSpeech do Capacitor. Simula o app com um plugin falso e confere que o botão fala o texto certo,
no idioma certo (inglês e alemão), e que o site continua usando a voz do navegador.
Uso: npm run build && python tests/test_android_audio.py"""
import os, subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
WWW = os.path.join(ROOT, "www")
assert os.path.exists(os.path.join(WWW, "index.html")), "rode npm run build antes"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8811", "--directory", WWW], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
# app Android: sem speechSynthesis (como na WebView) e com o plugin TextToSpeech registrado
NATIVE = """window.__said = [];
delete window.speechSynthesis; window.speechSynthesis = undefined;
window.Capacitor = {isNativePlatform: () => true, getPlatform: () => 'android',
  Plugins: {TextToSpeech: {speak: o => { window.__said.push(o); return Promise.resolve(); }}}};"""
WEB = """window.__web = [];
const _s = window.speechSynthesis.speak.bind(window.speechSynthesis);
window.speechSynthesis.speak = u => { window.__web.push({text: u.text, lang: u.lang}); };"""
CLICK = """t => { const b = document.createElement('button'); b.dataset.say = t; document.body.appendChild(b); b.click(); b.remove(); }"""
errors = []
try:
  with sync_playwright() as pw:
    b = pw.chromium.launch(**({"executable_path": os.environ["CHROME"]} if os.environ.get("CHROME") else {}))
    ctx = b.new_context(viewport={"width": 390, "height": 844}); ctx.add_init_script(NATIVE)
    p = ctx.new_page(); p.on("pageerror", lambda e: errors.append(str(e)))
    p.goto("http://localhost:8811/index.html"); p.wait_for_selector(".mcard, .lang, .block")
    p.evaluate(CLICK, "Good morning")
    p.evaluate("sayEn('apple')")
    p.evaluate("setCourse('de')"); p.evaluate(CLICK, "Guten Tag")
    said = p.evaluate("window.__said"); print("app falou:", said)
    assert [s["text"] for s in said] == ["Good morning", "apple", "Guten Tag"]
    assert [s["lang"] for s in said] == ["en-US", "en-US", "de-DE"]
    ctx.close()
    ctx = b.new_context(viewport={"width": 390, "height": 844}); ctx.add_init_script(WEB)
    p = ctx.new_page(); p.on("pageerror", lambda e: errors.append(str(e)))
    p.goto("http://localhost:8811/index.html"); p.wait_for_selector(".mcard, .lang, .block")
    p.evaluate(CLICK, "Good morning")
    web = p.evaluate("window.__web"); print("site falou:", web)
    assert web == [{"text": "Good morning", "lang": "en-US"}]
    b.close()
finally:
  srv.terminate()
print("erros:", errors); assert not errors
