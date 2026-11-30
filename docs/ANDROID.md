# Blurty no Android (Capacitor)

O app Android usa o **mesmo jogo da versão web**. O Capacitor empacota os arquivos web dentro de um app Android nativo.
A versão web (GitHub Pages, `index.html` da raiz) continua funcionando como antes.

## Como está organizado
| Arquivo / pasta | Para que serve |
|---|---|
| `src/` + `src/build.py` | Código do jogo. O `build.py` gera o `index.html` da raiz (versão web). |
| `scripts/build-index.mjs` | Faz o mesmo que o `build.py`, em Node (usado pelo `npm run build`, funciona no Windows sem Python). |
| `scripts/build-web.mjs` | Copia para `www/` os arquivos que o app usa (index, manifest, sw, ícones), as fontes locais e o botão Voltar. |
| `scripts/native-back.js` | Botão Voltar do Android (só no app). |
| `www/` | Saída web para o Capacitor. É gerada pelo build e não vai para o Git. |
| `capacitor.config.json` | Nome **Blurty**, identificador **com.blurty.app** e pasta web `www`. |
| `android/` | Projeto Android nativo (abre no Android Studio). |
| `package.json` | Dependências do Capacitor e comandos (`npm run ...`). |

## O que precisa no computador
- Git
- Node.js 20 ou mais novo (testado com 22)
- Android Studio (com Android SDK 36) e Java 21, que já vem com o Android Studio
- Python 3 só para rodar os testes automáticos (`tests/`); o build do app não precisa dele

`node_modules/`, `www/`, `android/app/src/main/assets/public` e `android/capacitor-cordova-android-plugins` não vão para o Git: são criados pelo `npm install` e pelo `npm run cap:sync`. Por isso, **rode esses dois comandos antes de abrir o projeto no Android Studio**, senão o Gradle Sync falha.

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

O que a primeira compilação baixa (o Android Studio faz isso sozinho):
| O quê | Versão | De onde |
|---|---|---|
| Gradle | 8.14.3 | services.gradle.org |
| Android Gradle Plugin | 8.13.0 | maven.google.com |
| Android SDK Platform | 36 (compileSdk/targetSdk) | Android Studio → SDK Manager |
| Android SDK Build-Tools e Platform-Tools | a mais recente | Android Studio → SDK Manager |
| Bibliotecas AndroidX e Capacitor Android | as do `android/variables.gradle` | maven.google.com e Maven Central |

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
./gradlew assembleDebug        # no Windows (PowerShell): .\gradlew.bat assembleDebug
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
- [ ] O app aparece com o nome **Blurty** e o ícone do Dino; a tela de abertura mostra o Dino no fundo verde-claro.
- [ ] Escolher mascote e idioma.
- [ ] Jogar uma fase do Bloco 1.
- [ ] Abrir as abas Aprender, Jogos, Progresso, Conquistas e Perfil.
- [ ] Abrir os 3 minijogos (Letter Grid, Treino com o mascote e English Sudoku).
- [ ] Perfil mostra "Você está usando o app".
- [ ] Fechar o app e abrir de novo: o progresso continua lá.
- [ ] Ativar o modo avião, fechar e abrir o app e jogar: tudo funciona, com a mesma fonte do site.
- [ ] O som/voz do mascote (🔊) funciona.
- [ ] Botão Voltar do Android: dentro de uma fase ou minijogo, sai dele (igual ao ✕); numa aba, volta para Aprender; em Aprender, minimiza o app (não fecha nem perde progresso).
- [ ] Nenhuma tela cortada, texto sobreposto ou travamento.

O APK de desenvolvimento é só para teste. Para a Play Store será preciso um **AAB assinado** (próxima etapa).

**Sempre que mudar algo em `src/`, rode `npm run cap:sync`** antes de abrir ou rodar o app.

## Diferenças entre o app e o site
O app detecta que está dentro do Capacitor (`IS_NATIVE` em `src/app.html`) e então:
- não registra o service worker (o app já tem os arquivos dentro dele);
- no Perfil, mostra "Você está usando o app" em vez do passo a passo de instalação;
- **pronúncia (botão 🔊 e falas dos minijogos)** usa a voz do celular pelo plugin `@capacitor-community/text-to-speech`, porque a WebView do Android não tem a voz do navegador (`speechSynthesis`). No site continua a voz do navegador. Se o celular não tiver a voz de um idioma (ex.: alemão), instale em Configurações → Sistema → Idiomas → Saída de conversão de texto em voz (o nome muda um pouco conforme a marca).

Só no app, o `scripts/build-web.mjs` também:
- **coloca as fontes dentro do app** (Baloo 2 e Nunito, dos pacotes `@fontsource`, só os caracteres latinos, ~260 KB): o app não depende de internet para ter a mesma aparência do site;
- **liga o botão Voltar do Android** (`scripts/native-back.js`, com o plugin `@capacitor/app`): fecha a comemoração da sequência → sai da fase ou do minijogo (como o ✕) → volta da tela secundária → volta para a aba Aprender → minimiza o app.

No site, nada mudou (ele continua usando o Google Fonts e não carrega o `native-back.js`).

## Testes
- `python tests/test_android_capacitor.py` (rode `npm run build` antes): abre a pasta `www/` simulando o app Android. Confere que o jogo abre, que a fase começa, que o progresso fica salvo, que nenhum service worker é registrado e que o Perfil mostra "usando o app". Confere também que o site continua registrando o service worker.
- `python tests/test_android_app_completo.py` (rode `npm run build` antes): abre o app sem internet (nenhum pedido para fora do app) e passa por todas as abas, uma fase, os 3 minijogos, o botão Voltar, as fontes locais, o Perfil e a reabertura com progresso salvo. É uma simulação: não substitui o teste no celular.
- `python tests/test_android_audio.py` (rode `npm run build` antes): simula o app sem `speechSynthesis` e confere que o botão de pronúncia fala o texto certo no idioma certo (inglês e alemão) pelo plugin; confere também que o site continua usando a voz do navegador.
- Os testes da versão web (`tests/test_*.py`) continuam valendo.
