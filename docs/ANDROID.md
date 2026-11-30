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
No Android Studio, use **Run ▶** para instalar no celular ou emulador. Para gerar o APK de teste, use **Build → Build App Bundle(s) / APK(s) → Build APK(s)**.

**Sempre que mudar algo em `src/`, rode `npm run cap:sync`** antes de abrir ou rodar o app.

## Diferenças entre o app e o site
O app detecta que está dentro do Capacitor (`IS_NATIVE` em `src/app.html`) e então:
- não registra o service worker (o app já tem os arquivos dentro dele);
- no Perfil, mostra "Você está usando o app" em vez do passo a passo de instalação.

No site, nada mudou.

## Testes
- `python tests/test_android_capacitor.py` (rode `npm run build` antes): abre a pasta `www/` simulando o app Android. Confere que o jogo abre, que a fase começa, que o progresso fica salvo, que nenhum service worker é registrado e que o Perfil mostra "usando o app". Confere também que o site continua registrando o service worker.
- Os testes da versão web (`tests/test_*.py`) continuam valendo.
