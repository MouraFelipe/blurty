# Correções pendentes — Blurty

Lista para não esquecer. Nada foi corrigido ainda (alinhado em 01/12/2026).

## 1. Áudio precisa de ajuste
- Detalhar o problema (volume, voz, sotaque, atraso, som não toca, som dos efeitos…).
- Onde fica: `speak()` / `sayEn()` (voz) e `tone()` (efeitos sonoros) no `index.html`.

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
