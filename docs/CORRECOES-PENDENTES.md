# Correções pendentes — Blurty

Lista para não esquecer. Nada foi corrigido ainda (alinhado em 01/12/2026).

## 1. Voz que lê palavras/frases não funciona (inclusive o botão de caixinha de som 🔊)
- Cenário: tocar no botão de som ou ouvir a leitura automática → nenhuma voz.
- Onde fica: `speak()` / `sayEn()` no `index.html` (usa a voz do próprio celular — `speechSynthesis`).
- Prováveis causas:
  - o app não escolhe uma voz instalada (`getVoices()` nunca é usado) e alguns celulares não falam sem isso;
  - leituras automáticas com `setTimeout` podem ser bloqueadas (o celular só deixa falar logo após um toque);
  - `cancel()` seguido de `speak()` na hora trava a fala em alguns Androids;
  - erros são engolidos (`catch(e){}`), então não há aviso quando falha.
- Ideia: escolher a voz do idioma, "acordar" a fala no primeiro toque e mostrar um aviso se o celular não tiver voz do idioma.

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
