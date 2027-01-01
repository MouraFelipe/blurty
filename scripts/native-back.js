/* Botão Voltar do Android (só no app; o site não carrega este arquivo).
   Ordem: fecha a comemoração da sequência → sai da fase/minijogo (mesmo que tocar no ✕) →
   volta da tela secundária para a tela principal → volta para a aba Aprender → minimiza o app (não fecha, o progresso fica). */
(function(){
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  var App = C.Plugins && C.Plugins.App;
  if (!App) return;
  App.addListener("backButton", function(){
    var ov = document.querySelector(".streak-ov");
    if (ov){ var b = ov.querySelector(".btn"); if (b) b.click(); else ov.remove(); return; }
    var ab = document.querySelector(".ab-ov:not(.out) .ab-skip");   // abertura animada: voltar = pular
    if (ab){ ab.click(); return; }
    var q = document.getElementById("quit") || document.getElementById("back");
    if (q){ q.click(); return; }
    if (!document.querySelector(".nav")){ render(); window.scrollTo(0,0); return; }
    if (tab !== "map"){ tab = "map"; render(); window.scrollTo(0,0); return; }
    App.minimizeApp();
  });
})();
