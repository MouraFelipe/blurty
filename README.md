# Blurty

**Blurty it out!** Aprenda inglês e alemão de conversa jogando, sem medo de errar: fases curtas, cada uma com um objetivo, e um mascote que acompanha você.

*To blurt* é soltar as palavras sem pensar demais. No Blurty você se joga, fala sem medo e erra sem medo: errar faz parte de aprender.

👉 **Jogar:** https://mourafelipe.github.io/blurty/

<img src="qrcode.png" width="240" alt="QR code do Blurty">

## App no celular
No site, o Blurty pode ser instalado na tela inicial e abre como app, até sem internet (`manifest.webmanifest`, `sw.js` e ícones `icon-*.png`). No Perfil, o card "Blurty no celular" mostra o botão ou o passo a passo para instalar.

## App Android (Capacitor)
O projeto também está preparado para virar app Android com Capacitor (`com.blurty.app`). O passo a passo para rodar e gerar o APK está em [docs/ANDROID.md](docs/ANDROID.md). Resumo: `npm install`, `npm run cap:sync` e `npm run cap:open`.

## Mascotes
<img src="docs/mascotes.png" alt="Os 6 mascotes do Blurty e suas expressões">

## Como funciona
- **Idiomas:** 🇺🇸 Inglês e 🇩🇪 Alemão (🇯🇵 Japonês e 🇮🇹 Italiano em breve). No primeiro acesso você escolhe o idioma; depois troca pela bandeira no topo ou no Perfil. Dá para estudar mais de um: o progresso de cada idioma fica salvo, o XP de todos soma no total e fica separado por idioma (`S.xpBy`, pronto para o ranking). Quem já jogava continua no inglês, com tudo como estava.
- **Mascote:** no primeiro acesso você escolhe um companheiro (Dino, Lumi, Foxy, Miko, Bloop ou Roki), cada um com desenho e personalidade próprios. Ele define as cores do app e reage às suas respostas. A cada 5 exercícios há uma pausa que alterna entre incentivo do mascote e uma **dica para evoluir no inglês** (ler em voz alta, ouvir e repetir, pensar em inglês, legenda em inglês etc., lista `TIPS` em `src/app.html`). Dá para trocar no Perfil sem perder nada.
- **Blocos e fases:** cada bloco tem 5 fases; cada fase tem um objetivo, um cartão "Aprenda" e 3 exercícios (4 a partir do Bloco 8).
- **Exercícios:** tradução, completar frase, responder numa conversa, montar frase, situação, encontrar o erro, interpretar diálogo, associar e construir resposta.
- **Desafios surpresa:** ao lado do caminho do mapa, como um extra, aparece um 🎁 depois das fases 2 e 4 de cada bloco (nos Blocos 8 a 12, só depois da fase 4). Ele é opcional e só mostra o conteúdo ao abrir: uma expressão secreta, 3 exercícios novos sobre ela e 1 revanche de algo que você já errou (se houver). Errando no máximo 1, você ganha um prêmio para o mascote (óculos escuros, coroa, boné, flor, chapéu de chef ou o visual dourado, que deixa o mascote todo dourado) e +50 XP. Os itens ficam no Perfil, em "Personalize o seu mascote". Não vencer também vale: a expressão secreta já foi aprendida e a tentativa dá XP.
- **Teste de domínio e nível:** quando todas as fases de um bloco são concluídas, aparece no fim do bloco o 🎓 Teste de domínio: 10 exercícios do bloco inteiro (2 de cada fase), misturados e sem o cartão "Aprenda". Com 80% de acertos o bloco fica dominado (🏅) e o jogador sobe de nível. O nível só sobe com bloco dominado, não com XP. O teste não trava o próximo bloco.
- **Um bloco novo por dia (🌙):** o próximo bloco só abre no dia seguinte ao que o anterior foi concluído (ex.: terminou o Bloco 1 hoje, o Bloco 2 abre amanhã). Assim o jogador volta todo dia em vez de fazer tudo de uma vez. No mesmo dia ainda dá para fazer o teste de domínio, os desafios e a revisão. Quem já tinha blocos concluídos não perde nada (o dia de conclusão fica em `S.blockAt`).
- **Minijogos (🎮 aba Jogos):** cinco jogos com Fácil, Médio e Difícil. Começa no Fácil e cada nível abre com 3 vitórias no anterior. Vencer dá XP (15/25/40) e conta para a sequência de dias.
  - **Letter Grid:** grade de letras (3x3, 4x4 e 5x5). O jogador usa as letras em qualquer ordem (cada uma uma vez por palavra) para formar palavras em inglês que existem (lista em `src/words-en.js`). Meta: 5, 10 e 12 palavras (no Difícil, com 4+ letras). Algumas letras começam escondidas (?): 1, 3 e 5 por nível. Cada palavra certa revela uma. Se o jogador travar (2 erros seguidos, 25 s sem achar palavra ou toque na dica), as letras que não continuam nenhuma palavra ficam apagadas. Tem dica e, no fim, mostra outras palavras que dava para formar, com áudio.
  - **Treino com o mascote:** o mascote fala uma palavra e o jogador monta uma frase real com ela (frases dos blocos já abertos, no idioma atual). 5 frases por rodada, 4 acertos para vencer. Há peças falsas para confundir (2, 4 e 6 por nível); no Difícil a tradução só aparece depois. Depois de cada frase, o mascote pede para repetir em voz alta.
  - **English Sudoku:** sudoku 9×9 tradicional (nove quadros 3×3) com 9 letras no lugar dos números. As letras são escolhidas para que cada quadro esconda palavras de 3 letras em inglês, lidas no sentido normal (linha →, coluna ↓ e diagonais de cima para baixo). Ao completar uma, ela acende, entra na lista com o botão ? (significado) e dá +3 XP. Vence quem completa o sudoku. Toda partida tem solução única (o gerador tira letras uma a uma e confere com um resolvedor). Letras dadas: 40, 32 e 27 por nível; letras repetidas ficam em vermelho; há 3 dicas. Núcleo em `src/sudoku-core.js` e tela em `src/sudoku.js`.
  - **Missão Sargento (só no inglês):** gramática cobrada em concurso militar, em 29 temas e 163 questões (`src/missao-data.js`; tela em `src/missao.js`). São 8 questões por missão (completar, caça ao erro, certo ou errado) e 6 acertos levam o mascote até a bandeira. Um tema fica dominado com 4 questões diferentes certas, e cai se o jogador voltar a errar. A patente (Recruta a Tenente) vem dos temas dominados, não do XP. Temas fracos são sorteados mais vezes. Tema dominado volta para revisão depois de 3, 7, 21 e 60 dias. Progresso em `S.missao`.
  - **Modo Prova (só no inglês):** 10 questões, com 1 texto (4 perguntas de interpretação) e 6 de gramática mais difíceis. Sem tradução nem correção no meio; o gabarito comentado vem no fim e 8 acertos aprovam. São 9 textos e 89 questões próprias (`src/prova-data.js`; tela em `src/prova.js`). A conta de "questões inéditas" só usa a primeira resposta de cada questão. Tema errado volta na Missão Sargento. Progresso em `S.prova`.
- **Progresso protegido (🛟):** a cada gravação o jogo guarda também uma cópia (`blurty-v2-copia`). Se o progresso estiver ilegível ao abrir, a cópia volta sozinha; se só uma parte estiver errada, só ela é trocada. Sem cópia boa, o jogo avisa e guarda o texto danificado (`blurty-v2-danificado`). Código em `loadSave()`, `src/app.html`. Na homologação, o Perfil tem um card para testar isso (`scripts/homologacao-teste.js`).
- **Blocos novos com data (🔒):** um bloco pode ter data de liberação (`RELEASE`, em `src/app.html`). Antes dela, ele aparece no mapa travado com "libera amanhã" ou "libera em dd/mm". Vale junto com a regra de um bloco por dia. Para liberar antes, é só trocar ou apagar a data.
- **Sequência de dias (🔥):** conta os dias seguidos em que você conclui ao menos uma atividade (fase, revisão ou desafio). No primeiro dia novo, aparece uma comemoração: o mascote faz uma ação própria, com efeito de fogo, uma fala dele e dados reais do seu progresso (recorde, o que você fez hoje, expressões estudadas e quanto falta para a próxima meta).
- **Continuar de onde parou:** a partida fica guardada a cada passo. Se o celular fechar o app no meio de um minijogo ou de uma fase, aparece um cartão no mapa para continuar. Sair no ✕ encerra a partida.
- **Progresso:** XP, sequência de dias, taxa de acertos, histórico, conquistas e revisão do que você errou. Fica salvo no navegador.

## Conteúdo atual
- Bloco 1 — First Conversations (iniciante): 5 fases, 15 exercícios.
- Bloco 2 — Daily Life (básico): 5 fases, 15 exercícios. Abre no dia seguinte à conclusão do Bloco 1.
- Bloco 3 — Out and About (básico): café, restaurante, compras e pedir o caminho. 5 fases, 16 exercícios. Abre no dia seguinte à conclusão do Bloco 2. Desafios: "It's on me!" (prêmio: chapéu de chef) e "What a steal!" (prêmio: visual dourado).
- Bloco 4 — Travel Talk (intermediário): aeroporto, imigração, hotel, imprevistos e uma conversa sobre mala extraviada. Desafios: "I'm jet-lagged!" (prêmio: quepe de piloto) e "Hit the road!" (prêmio: óculos de aviador).
- Bloco 5 — Feeling Unwell (intermediário): sintomas, farmácia, médico e emergências. **Libera em 30/11/2026.** Desafios: "Under the weather" (faixa esportiva) e "Take it easy!" (presilha de estrela).
- Bloco 6 — At Work (intermediário): profissão, reuniões, telefone e mensagens de trabalho. **Libera em 01/12/2026.** Desafios: "Let's touch base!" (fones de ouvido) e "Piece of cake!" (óculos redondos).
- Bloco 7 — Real Opinions (intermediário): opinar, concordar e discordar, recomendar e contar histórias. **Libera em 02/12/2026.** Desafios: "You can say that again!" (boina) e "Long story short" (visual prateado).
- Bloco 8 — Life Stories (intermediário · B1): experiências, há quanto tempo, hábitos do passado e montar a cena de uma história. Desafio: "Time flies!" (chapéu de cowboy).
- Bloco 9 — Plans and Chances (intermediário · B1): convidar, remarcar, condições reais e probabilidade. Desafio: "Play it by ear" (chapéu de mago).
- Bloco 10 — What If? (intermediário · B1+): conselhos, situações imaginárias, desejos e solução de problemas. Desafio: "Sleep on it" (óculos de coração).
- Bloco 11 — Did You Hear? (independente · B2): notícias na voz passiva, repassar o que alguém disse, suposições e checar informação. Desafio: "With a grain of salt" (chapéu de detetive).
- Bloco 12 — Make Your Case (independente · B2): pesar os dois lados, o que poderia ter sido diferente, negociar e apresentar. Desafio: "Agree to disagree" (capelo de formatura).
- Os Blocos 8 a 12 têm 5 fases e 20 exercícios cada, sem data em `RELEASE`: vale só a regra de um bloco por dia.
- 🇩🇪 Alemão · Bloco 1 — Erste Gespräche (iniciante): cumprimentos, apresentações, perguntas, expressões do dia a dia e uma conversa. 5 fases, 15 exercícios. Desafios: "Na, alles klar?" (prêmio: chapéu tirolês) e "Macht nichts!" (prêmio: gorro de lã). No alemão o mascote fala em alemão e a voz é em alemão.

## Editar
- Conteúdo: `src/block1.js` a `src/block12.js` (novos blocos seguem o mesmo formato e entram em `MAIN`, em `src/app.html`, e em `src/build.py`)
- Alemão: `src/de-block1.js` (bloco) e `src/de-course.js` (dicas, falas do mascote e desafios). Idiomas ficam em `COURSES`, em `src/app.html`
- Desafios surpresa e prêmios: `src/challenges.js`
- Mascotes, cores e mensagens: `src/mascots.js`
- Desenho dos mascotes, expressões e acessórios: `src/mascot-art.js`
- App: `src/app.html`
- Partida guardada e tela sem piscar: `src/partida.js`
- Gerar o `index.html`: `python3 src/build.py`
- Teste do Bloco 3 (fases, desafios e prêmios): `python tests/test_bloco3.py` (precisa do Playwright)
- Teste de domínio (reprovar, aprovar e subir de nível): `python tests/test_dominio.py`
- Desbloqueio por dia (Bloco 2 travado até amanhã e aberto no dia seguinte): `python tests/test_desbloqueio_diario.py`
- Minijogos (níveis travados, vitórias e desbloqueio): `python tests/test_minijogos.py`
- Missão Sargento (questões, domínio, patente e retomada): `python tests/test_missao.py`
- Modo Prova e revisão por dias: `python tests/test_prova.py`
- Blocos 4 a 7 e liberação por data (joga o Bloco 4 e avança o relógio até 02/12): `python tests/test_novos_blocos.py`
- Partida guardada e tela sem piscar: `python tests/test_partida.py`
- Blocos 8 a 12 (joga todas as fases, desafios, prêmios, trava diária e largura de 360 px): `python tests/test_blocos_8_a_12.py`
- Proteção do progresso (dados estragados, cópia de segurança e painel de teste da homologação): `python tests/test_recuperacao.py`
- Teste do alemão (troca de idioma, Bloco 1, desafios, XP por idioma e primeiro acesso): `python tests/test_alemao.py`
