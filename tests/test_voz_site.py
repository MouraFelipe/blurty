"""Site: voz do navegador (speechSynthesis). Simula o speechSynthesis com um falso e confere os 4 problemas de
docs/CORRECOES-PENDENTES.md item 1:
  1. escolhe uma voz instalada do idioma (getVoices), também quando as vozes chegam depois (voiceschanged);
  2. fala pedida antes de qualquer toque (leitura automática) não se perde: sai no primeiro toque;
  3. não chama speak() colado no cancel() quando já há fala em andamento;
  4. avisa quando falha (erro da fala, aparelho sem voz do idioma, navegador sem leitura em voz alta).
Uso: npm run build && python tests/test_voz_site.py"""
import os, subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8812", "--directory", ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
# speechSynthesis falso: guarda o que foi falado (texto, idioma, voz) e a ordem/tempo de cancel e speak
FAKE = """(() => {
  const V = (name, lang, local) => ({name, lang, localService: !!local, default: false, voiceURI: name});
  const ALL = {
    full: [V('Português', 'pt-BR', 1), V('English UK', 'en-GB', 1), V('English US', 'en-US', 1), V('Deutsch', 'de-DE', 1)],
    noDe: [V('Português', 'pt-BR', 1), V('English US', 'en-US', 1)],
  };
  const cfg = JSON.parse(sessionStorage.getItem('fakeCfg') || '{}');
  window.__log = []; window.__said = [];
  let voices = cfg.late ? [] : ALL[cfg.voices || 'full'];
  const listeners = [];
  // como no Chrome: antes do primeiro gesto do usuário a fala é recusada (erro not-allowed)
  let active = false;
  Object.defineProperty(navigator, 'userActivation', {configurable: true, get: () => cfg.noUA ? undefined : ({hasBeenActive: active, isActive: active})});
  ['pointerdown', 'keydown', 'touchstart'].forEach(t => window.addEventListener(t, e => { if (e.isTrusted) active = true; }, true));
  const ss = {
    speaking: !!cfg.busy, pending: false, paused: false,
    getVoices: () => voices,
    addEventListener: (t, f) => { if (t === 'voiceschanged') listeners.push(f); },
    cancel: () => { __log.push(['cancel', performance.now()]); ss.speaking = false; },
    resume: () => {}, pause: () => {},
    speak: u => {
      if (!active) { __log.push(['blocked', performance.now()]); setTimeout(() => u.onerror && u.onerror({error: 'not-allowed'}), 0); return; }
      __log.push(['speak', performance.now()]);
      __said.push({text: u.text, lang: u.lang, voice: u.voice ? u.voice.name : null, volume: u.volume});
      if (cfg.fail && u.text.trim()) setTimeout(() => u.onerror && u.onerror({error: 'synthesis-failed'}), 10);
    },
  };
  window.__loadVoices = () => { voices = ALL[cfg.voices || 'full']; listeners.forEach(f => f()); if (ss.onvoiceschanged) ss.onvoiceschanged(); };
  window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; this.lang = ''; this.voice = null; this.volume = 1; this.rate = 1; } };
  Object.defineProperty(window, 'speechSynthesis', {value: cfg.none ? undefined : ss, configurable: true});
  if (cfg.none) window.SpeechSynthesisUtterance = undefined;
})();"""
CLICK = """t => { const b = document.createElement('button'); b.dataset.say = t; document.body.appendChild(b); b.click(); b.remove(); }"""
errors = []

def open_page(b, **cfg):
  import json
  ctx = b.new_context(viewport={"width": 390, "height": 844})
  ctx.add_init_script(f"sessionStorage.setItem('fakeCfg', {json.dumps(json.dumps(cfg))});")
  ctx.add_init_script(FAKE)
  p = ctx.new_page(); p.on("pageerror", lambda e: errors.append(str(e)))
  p.goto("http://localhost:8812/index.html"); p.wait_for_selector(".mcard, .lang, .block")
  return ctx, p

def touch(p):  # toque de verdade (gesto do usuário) sem clicar em nada da tela
  p.keyboard.press("Shift"); p.wait_for_timeout(50)

def spoken(p):  # só as falas com texto (sem a fala muda que acorda a voz)
  return [s for s in p.evaluate("window.__said") if s["text"].strip()]

def warn(p):
  return p.evaluate("[...document.querySelectorAll('.vwarn')].map(e => e.textContent).join(' | ')")

try:
  with sync_playwright() as pw:
    b = pw.chromium.launch(**({"executable_path": os.environ["CHROME"]} if os.environ.get("CHROME") else {}))

    # 1 + 2: leitura automática antes de qualquer toque não se perde; sai no primeiro toque, com a voz certa
    ctx, p = open_page(b)
    p.evaluate("speak('Good morning')"); p.wait_for_timeout(100)
    assert spoken(p) == [], f"falou sem toque (o navegador bloquearia): {spoken(p)}"
    touch(p); p.wait_for_timeout(150)
    s = spoken(p); print("fala guardada, saiu no 1º toque:", s)
    assert [x["text"] for x in s] == ["Good morning"] and s[0]["voice"] == "English US", s
    # depois do toque, leituras automáticas (setTimeout) falam, com voz do idioma
    p.evaluate("setTimeout(() => sayEn('apple'), 50)"); p.wait_for_timeout(250)
    p.evaluate("setCourse('de')"); p.evaluate(CLICK, "Guten Tag"); p.wait_for_timeout(250)
    s = spoken(p); print("voz por idioma:", [(x["text"], x["lang"], x["voice"]) for x in s])
    assert [(x["text"], x["voice"]) for x in s[1:]] == [("apple", "English US"), ("Guten Tag", "Deutsch")], s
    assert warn(p) == "", warn(p)
    ctx.close()

    # 2b: navegador sem navigator.userActivation (Safari antigo): recusa com not-allowed -> fala no 1º toque, sem aviso de erro
    ctx, p = open_page(b, noUA=True)
    p.evaluate("speak('Nice to meet you')"); p.wait_for_timeout(100)
    assert spoken(p) == [], spoken(p)
    touch(p); p.wait_for_timeout(150)
    s = spoken(p); print("sem userActivation, saiu no 1º toque:", s)
    assert [x["text"] for x in s] == ["Nice to meet you"], s
    assert warn(p) == "", warn(p)
    ctx.close()

    # 1b: vozes chegam depois (voiceschanged), como no Chrome do Android
    ctx, p = open_page(b, late=True)
    touch(p); p.evaluate("window.__loadVoices()"); p.evaluate(CLICK, "Hello"); p.wait_for_timeout(150)
    s = spoken(p); print("vozes atrasadas:", s)
    assert s[-1]["voice"] == "English US", s
    ctx.close()

    # 3: já falando -> cancel() e só depois speak(), não colado
    ctx, p = open_page(b, busy=True)
    touch(p); p.evaluate("window.__log.length = 0; window.speechSynthesis.speaking = true")
    p.evaluate(CLICK, "Excuse me"); p.wait_for_timeout(250)
    log = p.evaluate("window.__log"); print("cancel/speak:", [(k, round(t)) for k, t in log])
    kinds = [k for k, _ in log]
    assert kinds == ["cancel", "speak"], kinds
    assert log[1][1] - log[0][1] >= 50, f"speak colado no cancel: {log[1][1] - log[0][1]:.0f} ms"
    ctx.close()

    # 4a: erro na fala -> aviso na tela
    ctx, p = open_page(b, fail=True)
    touch(p); p.evaluate(CLICK, "Thank you"); p.wait_for_timeout(200)
    print("aviso de erro:", warn(p)); assert "Não foi possível tocar a voz" in warn(p)
    ctx.close()

    # 4b: aparelho sem voz em alemão -> aviso
    ctx, p = open_page(b, voices="noDe")
    touch(p); p.evaluate("setCourse('de')"); p.evaluate(CLICK, "Guten Tag"); p.wait_for_timeout(200)
    print("sem voz do idioma:", warn(p)); assert "não tem voz em alemão" in warn(p)
    assert spoken(p)[-1]["text"] == "Guten Tag"   # ainda tenta falar com o idioma pedido
    ctx.close()

    # 4c: navegador sem speechSynthesis -> aviso, sem erro de JavaScript
    ctx, p = open_page(b, none=True)
    touch(p); p.evaluate(CLICK, "Hi"); p.wait_for_timeout(150)
    print("sem leitura em voz alta:", warn(p)); assert "não tem leitura em voz alta" in warn(p)
    ctx.close()
    b.close()
finally:
  srv.terminate()
print("erros:", errors); assert not errors
