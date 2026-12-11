# Correções pendentes — Blurty

Lista para não esquecer. Alinhado em 01/12/2026. Item 1 corrigido em 11/12/2026 (PRs #17 e #18); itens 2 e 3 pendentes.

## 1. Voz que lê palavras/frases não funciona (inclusive o botão de caixinha de som 🔊) — ✅ corrigido, falta validar no celular
- **App Android (APK): corrigido no PR #17.** A WebView do Android não tem `speechSynthesis`; o app usa a voz do aparelho pelo plugin `@capacitor-community/text-to-speech`. Requer gerar e instalar um APK novo.
- **Site (navegador / app instalado pelo site): corrigido no PR #18**, em `speak()`/`webSpeak()` (`src/app.html`):
  - escolhe uma voz instalada do idioma (`getVoices()`, atualiza em `voiceschanged`);
  - fala pedida antes do primeiro toque fica guardada e sai no primeiro toque (que também libera as leituras automáticas com `setTimeout`);
  - só chama `cancel()` se houver fala e espera 80 ms antes do `speak()`;
  - avisa na tela quando falha (erro da fala, aparelho sem voz do idioma, navegador sem leitura em voz alta).
- Testes: `tests/test_android_audio.py` (app) e `tests/test_voz_site.py` (site), ambos simulando a voz.
- **Falta:** conferir num celular de verdade (APK novo e site). Se faltar a voz de um idioma, instalar em Configurações → Idiomas → Saída de texto em voz.

## 2. Progresso da partida se perde ao sair do app sem fechar
- Cenário: estou no meio de uma partida, saio do app (troco de app / volto pra tela inicial), ao voltar a partida sumiu.
- Provável causa: a partida em andamento fica só na memória; o sistema do celular encerra o app em segundo plano e o estado se perde. Só o progresso geral é salvo (`persist()`).
- Ideia: salvar a partida em andamento ao sair (`visibilitychange`/`pagehide`) e oferecer "continuar partida" ao voltar.

## 3. Tela pisca nas ações (ex.: ao selecionar uma letra)
- Cenário: em um minijogo, cada toque/ação faz a tela piscar.
- Provável causa: a tela inteira é redesenhada a cada ação (`innerHTML`), em vez de atualizar só a peça tocada.
- Ideia: atualizar só o elemento que mudou e evitar animação de entrada repetida.

## Como o app instalado recebe atualizações
- O `sw.js` busca na rede primeiro: com internet, ao abrir o app ele já pega a versão nova publicada no GitHub Pages (pode levar alguns minutos após o merge).
- Sem internet, usa a cópia salva.
- Se a versão nova não aparecer: fechar o app por completo e abrir de novo.
