# Blurty no Android (Capacitor)

O app Android usa o **mesmo jogo da versão web**. O Capacitor empacota os arquivos web dentro de um app Android nativo.
A versão web (GitHub Pages, `index.html` da raiz) continua funcionando como antes.

## Como está organizado
| Arquivo / pasta | Para que serve |
|---|---|
| `src/` + `src/build.py` | Código do jogo. O `build.py` gera o `index.html` da raiz (versão web). |
| `scripts/build-web.mjs` | Copia para `www/` os arquivos que o app usa (index, manifest, sw, ícones). |
| `www/` | Saída web para o Capacitor. É gerada pelo build e não vai para o Git. |
| `capacitor.config.json` | Nome **Blurty**, identificador **com.blurty.app** e pasta web `www`. |
| `android/` | Projeto Android nativo (abre no Android Studio). |
| `package.json` | Dependências do Capacitor e comandos (`npm run ...`). |

## O que precisa no computador
- Node.js 20 ou mais novo (testado com 22)
- Python 3 (para o `src/build.py`)
- Android Studio (com Android SDK 36) e Java 21, que já vem com o Android Studio

## Comandos
```bash
npm install            # instala o Capacitor (só na primeira vez)
npm run build          # gera index.html (web) e a pasta www/ (app)
npm run cap:sync       # build + copia o jogo para o projeto Android
npm run cap:open       # abre o projeto no Android Studio
npm run android:run    # build + sync + roda num celular ou emulador conectado
```
No Android Studio, use **Run ▶** para instalar no celular ou emulador.

## Gerar o APK de teste (desenvolvimento)
Pré-requisitos: Android Studio instalado (ele traz o Java 21 e baixa o Android SDK 36 na primeira abertura) e internet na primeira compilação (o Gradle baixa as dependências do Google).

**Pelo Android Studio (mais fácil)**
1. No terminal, na pasta do projeto: `git checkout feature/android-capacitor`, `npm install` e `npm run cap:sync`.
2. `npm run cap:open` (ou abra a pasta `android/` no Android Studio).
3. Espere o **Gradle Sync** terminar (barra de progresso embaixo). Se pedir para instalar SDK ou ferramentas, aceite.
4. Menu **Build → Build App Bundle(s) / APK(s) → Build APK(s)**.
5. Quando aparecer o aviso "APK(s) generated", clique em **locate**. O arquivo é:
   `android/app/build/outputs/apk/debug/app-debug.apk`

**Pelo terminal** (com o Android SDK instalado e `ANDROID_HOME` apontando para ele)
```bash
npm run cap:sync
cd android
./gradlew assembleDebug        # no Windows: gradlew.bat assembleDebug
```
O APK sai no mesmo caminho: `android/app/build/outputs/apk/debug/app-debug.apk`.

## Testar no celular Android
**Com cabo USB (recomendado)**
1. No celular: **Configurações → Sobre o telefone**, toque 7 vezes em **Número da versão** para liberar o modo desenvolvedor.
2. Em **Opções do desenvolvedor**, ative **Depuração USB**.
3. Conecte o cabo, aceite o aviso no celular e, no Android Studio, escolha o aparelho e clique em **Run ▶** (ou rode `npm run android:run`).

**Sem cabo**
1. Envie o `app-debug.apk` para o celular (Google Drive, e-mail ou WhatsApp para você mesmo).
2. Abra o arquivo no celular e permita **instalar apps desconhecidos** quando ele pedir.

**Roteiro do primeiro teste**
- [ ] O app abre com o nome e o ícone do Blurty.
- [ ] Escolher mascote e idioma.
- [ ] Jogar uma fase do Bloco 1.
- [ ] Abrir as abas Aprender, Jogos, Progresso, Conquistas e Perfil.
- [ ] Abrir os 3 minijogos (Letter Grid, Treino com o mascote e English Sudoku).
- [ ] Perfil mostra "Você está usando o app".
- [ ] Fechar o app e abrir de novo: o progresso continua lá.
- [ ] Ativar o modo avião e jogar: tudo funciona (só a fonte muda para a do sistema, porque a fonte vem da internet).
- [ ] O som/voz do mascote (🔊) funciona.
- [ ] O botão Voltar do Android não fecha o app no meio de uma fase sem querer.

O APK de desenvolvimento é só para teste. Para a Play Store será preciso um **AAB assinado** (próxima etapa).

**Sempre que mudar algo em `src/`, rode `npm run cap:sync`** antes de abrir ou rodar o app.

## Diferenças entre o app e o site
O app detecta que está dentro do Capacitor (`IS_NATIVE` em `src/app.html`) e então:
- não registra o service worker (o app já tem os arquivos dentro dele);
- no Perfil, mostra "Você está usando o app" em vez do passo a passo de instalação.

No site, nada mudou.

## Testes
- `python tests/test_android_capacitor.py` (rode `npm run build` antes): abre a pasta `www/` simulando o app Android. Confere que o jogo abre, que a fase começa, que o progresso fica salvo, que nenhum service worker é registrado e que o Perfil mostra "usando o app". Confere também que o site continua registrando o service worker.
- `python tests/test_android_app_completo.py` (rode `npm run build` antes): abre o app sem internet e passa por todas as abas, uma fase, os 3 minijogos, o Perfil e a reabertura com progresso salvo.
- Os testes da versão web (`tests/test_*.py`) continuam valendo.
