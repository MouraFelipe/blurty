# Correções pendentes — Blurty

Lista para não esquecer. Alinhado em 01/12/2026. Item 1 corrigido em 11/12/2026 (PRs #17 e #18); itens 2 e 3 corrigidos em 25/12/2026. Falta validar tudo no celular.

## 1. Voz que lê palavras/frases não funciona (inclusive o botão de caixinha de som 🔊) — ✅ corrigido, falta validar no celular
- **App Android (APK): corrigido no PR #17.** A WebView do Android não tem `speechSynthesis`; o app usa a voz do aparelho pelo plugin `@capacitor-community/text-to-speech`. Requer gerar e instalar um APK novo.
- **Site (navegador / app instalado pelo site): corrigido no PR #18**, em `speak()`/`webSpeak()` (`src/app.html`):
  - escolhe uma voz instalada do idioma (`getVoices()`, atualiza em `voiceschanged`);
  - fala pedida antes do primeiro toque fica guardada e sai no primeiro toque (que também libera as leituras automáticas com `setTimeout`);
  - só chama `cancel()` se houver fala e espera 80 ms antes do `speak()`;
  - avisa na tela quando falha (erro da fala, aparelho sem voz do idioma, navegador sem leitura em voz alta).
- Testes: `tests/test_android_audio.py` (app) e `tests/test_voz_site.py` (site), ambos simulando a voz.
- **Falta:** conferir num celular de verdade (APK novo e site). Se faltar a voz de um idioma, instalar em Configurações → Idiomas → Saída de texto em voz.

## 2. Progresso da partida se perde ao sair do app sem fechar — ✅ corrigido, falta validar no celular
- Causa: a partida em andamento ficava só na memória. O celular encerra o app em segundo plano, e ela sumia.
- Agora ela é guardada a cada passo (`src/partida.js`), sem depender de o celular avisar que vai encerrar. Vale para os três minijogos e para fases, revisão, desafio surpresa e teste de domínio.
- Na volta, o mapa mostra **Continuar de onde parou**, e a aba Jogos também, quando é um minijogo. Uma fase e um minijogo podem ficar guardados ao mesmo tempo.
- Exercício já respondido não volta, para não contar acerto e XP duas vezes.
- Sair no ✕ ou terminar apaga a partida guardada, como antes. O ✕ do cartão também.
- Fica na chave `blurty-v2-partida`, separada do progresso.

## 3. Tela pisca nas ações (ex.: ao selecionar uma letra) — ✅ corrigido, falta validar no celular
- Causa: a tela inteira era refeita a cada toque, e a animação de entrada rodava de novo, começando do transparente.
- Agora `paint()` (`src/partida.js`) mexe só no que mudou. O mascote também não recomeça a animação a cada letra: ele reage quando você envia uma palavra ou pede dica.
- Vale para o Letter Grid, o English Sudoku, a escolha de mascote e os itens do Perfil.

Testes dos itens 2 e 3: `python tests/test_partida.py`.

## Como o app instalado recebe atualizações
- O `sw.js` busca na rede primeiro: com internet, ao abrir o app ele já pega a versão nova publicada no GitHub Pages (pode levar alguns minutos após o merge).
- Sem internet, usa a cópia salva.
- Se a versão nova não aparecer: fechar o app por completo e abrir de novo.
