/* =========================================================
   BLOCO 8 — LIFE STORIES (Intermediário · B1)
   Present perfect x passado simples, for/since, used to e past continuous. Mesmo formato do Bloco 1.
   ========================================================= */
const BLOCK8 = {
  id: "b8", title: "Life Stories", pt: "Experiências e lembranças", level: "Intermediário · B1", emoji: "📸",
  goal: "Falar do que você já viveu, há quanto tempo faz as coisas e de como era a sua vida antes.",
  doneMsg: "Agora você consegue contar experiências, dizer há quanto tempo faz algo e lembrar de como as coisas eram em inglês.",
  phases: [
    {
      id: "b8p1", title: "Have You Ever…?", pt: "Você já…?", emoji: "🌍",
      goal: "Perguntar e contar experiências de vida",
      reading: [
        {say: ["@", "Have you ever done something crazy? Tell me!"], pt: "Você já fez alguma loucura? Me conta!"},
        {dialog: [["Maya", "Have you ever been to the Amazon?"], ["Leo", "Yes, I have. I went there in 2022."], ["Maya", "Lucky you! I've never been there."]]},
        {ex: "Have you ever tried sushi?", pt: "Você já experimentou sushi?"},
        {ex: "I've never seen snow.", pt: "Eu nunca vi neve."},
        {ex: "I've been to Chile twice.", pt: "Já fui ao Chile duas vezes."},
        {ex: "I went there last year.", pt: "Fui lá no ano passado."},
        {tip: "💡 Experiência sem dizer quando: <b>I've been to Chile.</b> Quando a data aparece, muda para o passado simples: <b>I went to Chile in 2022.</b>"},
        {tip: "💡 <b>Ever</b> = alguma vez, em perguntas. <b>Never</b> = nunca. Os dois ficam antes do verbo principal."}
      ],
      questions: [
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "Have you ever ___ a horse?",
         options: ["ridden", "rode", "ride"], answer: 0,
         explain: "Depois de <b>have</b> vem a 3ª forma: ride, rode, <b>ridden</b>."},
        {type: "choice", kind: "Encontre o erro", prompt: "Qual frase está correta?",
         options: ["I went to Peru in 2023.", "I've been to Peru in 2023.", "I have went to Peru in 2023."], answer: 0,
         explain: "Com data fechada (in 2023), use o passado simples: <b>I went</b>."},
        {type: "build", kind: "Monte a frase", situation: "Perguntam se você já andou de avião.",
         prompt: "Monte: “Eu nunca andei de avião.”", words: ["I've", "never", "been", "on", "a", "plane.", "ever", "went"],
         answer: "I've never been on a plane.",
         explain: "<b>I've never been…</b> = nunca estive. “Andar de avião” aqui é <b>be on a plane</b>."},
        {type: "choice", kind: "Continue a conversa", dialog: [["Leo", "Have you ever eaten Thai food?"]],
         prompt: "Você comeu ontem. O que responde?",
         options: ["Yes, I have. I ate it yesterday!", "Yes, I have eaten it yesterday!", "Yes, I did ever."], answer: 0,
         explain: "Primeiro a experiência (<b>I have</b>). Com <i>yesterday</i>, vira passado simples: <b>I ate</b>."}
      ]
    },
    {
      id: "b8p2", title: "How Long?", pt: "Há quanto tempo?", emoji: "⏳",
      goal: "Dizer há quanto tempo você faz algo",
      reading: [
        {say: ["@", "How long have we been friends? Feels like forever!"], pt: "Há quanto tempo somos amigos? Parece uma eternidade!"},
        {ex: "How long have you lived here?", pt: "Há quanto tempo você mora aqui?"},
        {ex: "I've lived here for five years.", pt: "Moro aqui há cinco anos."},
        {ex: "I've worked there since 2020.", pt: "Trabalho lá desde 2020."},
        {ex: "I've been studying English for a while.", pt: "Estou estudando inglês há um tempo."},
        {ex: "We've known each other since school.", pt: "A gente se conhece desde a escola."},
        {tip: "💡 Em português é “moro aqui <b>há</b> 5 anos”, no presente. Em inglês é <b>I've lived here for 5 years</b>. <i>I live here for 5 years</i> é erro comum."},
        {tip: "💡 <b>For</b> = duração (for two weeks). <b>Since</b> = ponto de partida (since Monday)."}
      ],
      questions: [
        {type: "choice", kind: "Tradução", prompt: "Como se diz “Trabalho aqui há três anos.”?",
         options: ["I've worked here for three years.", "I work here for three years.", "I've worked here since three years."], answer: 0,
         explain: "Começou antes e continua: <b>I've worked</b>. Duração: <b>for</b>."},
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "She's been waiting ___ nine o'clock.",
         options: ["since", "for", "from"], answer: 0,
         explain: "Nove horas é o ponto de partida: <b>since</b>."},
        {type: "match", kind: "Associe", prompt: "Ligue cada expressão ao significado",
         pairs: [["for two hours", "há duas horas"], ["since last night", "desde ontem à noite"], ["for ages", "há séculos"], ["since I was ten", "desde os dez anos"]],
         explain: "<b>For</b> + duração. <b>Since</b> + quando começou."},
        {type: "build", kind: "Construa a resposta", dialog: [["Maya", "Your English is good! How long have you been studying?"]],
         prompt: "Responda: “Estou estudando há seis meses.”", words: ["I've", "been", "studying", "for", "six", "months.", "since", "study"],
         answer: "I've been studying for six months.",
         explain: "<b>I've been + -ing</b> destaca que a ação continua."}
      ]
    },
    {
      id: "b8p3", title: "When I Was a Kid", pt: "Quando eu era criança", emoji: "🧒",
      goal: "Contar hábitos do passado que mudaram",
      reading: [
        {say: ["@", "I used to be afraid of the dark. Not anymore! Well… almost."], pt: "Eu tinha medo do escuro. Não mais! Bom… quase."},
        {ex: "I used to play in the street.", pt: "Eu costumava brincar na rua."},
        {ex: "I didn't use to like vegetables.", pt: "Eu não gostava de legumes."},
        {ex: "Did you use to have long hair?", pt: "Você tinha cabelo comprido?"},
        {ex: "I don't do that anymore.", pt: "Não faço mais isso."},
        {ex: "Things have changed a lot.", pt: "As coisas mudaram muito."},
        {tip: "💡 <b>Used to</b> = fazia antes e não faz mais. É o nosso “eu jogava, eu morava”. Com <i>did</i>, o D some: <b>didn't use to</b>."},
        {tip: "💡 Não confunda: <b>I used to wake up early</b> (acordava antes, hoje não). <b>I'm used to waking up early</b> (estou acostumado)."}
      ],
      questions: [
        {type: "choice", kind: "Interprete", dialog: [["Leo", "I used to smoke."]],
         prompt: "O que o Leo quis dizer?",
         options: ["Que fumava, mas parou", "Que está acostumado a fumar", "Que fuma de vez em quando"], answer: 0,
         explain: "<b>Used to</b> mostra um hábito que ficou no passado."},
        {type: "choice", kind: "Encontre o erro", prompt: "Qual frase está correta?",
         options: ["I didn't use to like coffee.", "I didn't used to liked coffee.", "I don't used to like coffee."], answer: 0,
         explain: "O <b>did</b> já marca o passado: <b>didn't use to</b> + verbo normal."},
        {type: "build", kind: "Monte a frase", situation: "Você está mostrando a casa da sua infância.",
         prompt: "Monte: “Eu morava aqui.”", words: ["I", "used", "to", "live", "here.", "lived", "am"],
         answer: "I used to live here.",
         explain: "<b>I used to live here</b> = morava aqui, e hoje não moro mais."},
        {type: "choice", kind: "Situação", situation: "Hoje você acorda às 5h e já não acha difícil.",
         prompt: "O que você diz?",
         options: ["I'm used to waking up early.", "I used to wake up early.", "I use to wake up early."], answer: 0,
         explain: "Estar acostumado: <b>I'm used to</b> + verbo com -ing."}
      ]
    },
    {
      id: "b8p4", title: "What Were You Doing?", pt: "O que você estava fazendo?", emoji: "🎬",
      goal: "Montar a cena de uma história",
      reading: [
        {say: ["@", "I was sleeping when the phone rang. True story!"], pt: "Eu estava dormindo quando o telefone tocou. História real!"},
        {ex: "What were you doing at eight?", pt: "O que você estava fazendo às oito?"},
        {ex: "I was cooking when you called.", pt: "Eu estava cozinhando quando você ligou."},
        {ex: "While I was driving, it started to snow.", pt: "Enquanto eu dirigia, começou a nevar."},
        {ex: "By the time I got there, they had left.", pt: "Quando cheguei lá, eles já tinham saído."},
        {ex: "I couldn't believe my eyes.", pt: "Eu não acreditei no que vi."},
        {tip: "💡 A cena de fundo vai com <b>was/were + -ing</b>. O que acontece de repente vai no passado simples: <b>I was cooking when you called.</b>"},
        {tip: "💡 <b>Had</b> + 3ª forma mostra o que veio antes: primeiro eles saíram (<b>had left</b>), depois eu cheguei."}
      ],
      questions: [
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "I ___ TV when the lights went out.",
         options: ["was watching", "watched", "am watching"], answer: 0,
         explain: "Era a cena em andamento: <b>was watching</b>. A luz acabar foi a interrupção."},
        {type: "choice", kind: "Interprete", dialog: [["Maya", "When I got to the station, the train had already left."]],
         prompt: "O que aconteceu com a Maya?",
         options: ["Ela perdeu o trem", "Ela saiu antes do trem", "Ela viu o trem chegar"], answer: 0,
         explain: "O trem saiu primeiro (<b>had left</b>). Quando ela chegou, já era tarde."},
        {type: "build", kind: "Monte a frase", situation: "Você explica por que não atendeu o telefone.",
         prompt: "Monte: “Eu estava tomando banho quando você ligou.”", words: ["I", "was", "taking", "a", "shower", "when", "you", "called.", "took", "were"],
         answer: "I was taking a shower when you called.",
         explain: "<b>Take a shower</b> = tomar banho. Em andamento: <b>was taking</b>."},
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "___ I was walking home, I found this ring.",
         options: ["While", "During", "By"], answer: 0,
         explain: "<b>While</b> + frase com verbo. <b>During</b> + substantivo: <i>during the walk</i>."}
      ]
    },
    {
      id: "b8p5", title: "Let's Talk!", pt: "Vamos conversar!", emoji: "💬",
      goal: "Reencontrar alguém e contar o que mudou na sua vida",
      reading: [
        {say: ["@", "You meet Maya after five years. So much to tell!"], pt: "Você reencontra a Maya depois de cinco anos. Tanta coisa para contar!"},
        {dialog: [["Maya", "Is that you? I haven't seen you for ages!"], ["Você", "Maya! How have you been?"], ["Maya", "Great! I've been living in Porto since 2022. And you?"], ["Você", "I used to work at a shop, but now I'm studying design."], ["Maya", "No way! What happened?"], ["Você", "I was looking for a new job when a friend showed me a course. I've loved it ever since."]]},
        {tip: "💡 A conversa junta tudo: <b>haven't seen you for ages</b> (não te vejo há séculos), <b>since 2022</b>, <b>used to work</b> e <b>was looking… when</b>."}
      ],
      questions: [
        {type: "choice", kind: "Interprete o diálogo", dialog: [["Maya", "I've been living in Porto since 2022."]],
         prompt: "O que dá para concluir?", options: ["Ela ainda mora no Porto", "Ela morou no Porto em 2022 e saiu", "Ela vai se mudar para o Porto"], answer: 0,
         explain: "<b>I've been living… since</b> = começou em 2022 e continua."},
        {type: "choice", kind: "Continue a conversa", dialog: [["Maya", "I haven't seen you for ages! How have you been?"]],
         prompt: "O que você responde?", options: ["I've been great, thanks! And you?", "I'm have 25 years.", "I was been good."], answer: 0,
         explain: "<b>How have you been?</b> pergunta como você tem passado: <b>I've been great.</b>"},
        {type: "choice", kind: "Interprete o diálogo", dialog: [["Você", "I used to work at a shop, but now I'm studying design."], ["Maya", "No way! What happened?"]],
         prompt: "Aqui, “No way!” mostra", options: ["surpresa", "uma proibição", "que ela não quer ouvir"], answer: 0,
         explain: "<b>No way!</b> pode ser “de jeito nenhum” ou, como aqui, “não acredito!”."},
        {type: "build", kind: "Construa a resposta", dialog: [["Maya", "When did you start liking design?"]],
         prompt: "Responda: “Eu desenhava muito quando era criança.”", words: ["I", "used", "to", "draw", "a", "lot", "when", "I", "was", "a", "kid.", "drew", "have"],
         answer: "I used to draw a lot when I was a kid.",
         explain: "Hábito do passado: <b>used to draw</b>. <b>When I was a kid</b> = quando eu era criança."}
      ]
    }
  ]
};
