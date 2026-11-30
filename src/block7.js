/* =========================================================
   BLOCO 7 — REAL OPINIONS (Intermediário)
   Mesmo formato do Bloco 1 (ver src/block1.js).
   ========================================================= */
const BLOCK7 = {
  id: "b7", title: "Real Opinions", pt: "Opinar, concordar e discordar", level: "Intermediário", emoji: "🗣️",
  goal: "Dar opinião, concordar e discordar com educação, recomendar e contar uma história.",
  doneMsg: "Agora você consegue dar sua opinião, concordar e discordar com educação, recomendar coisas e contar o que aconteceu em inglês.",
  phases: [
    {
      id: "b7p1", title: "In My Opinion", pt: "Na minha opinião", emoji: "💭",
      goal: "Dar a sua opinião e perguntar a dos outros",
      reading: [
        {say: ["@", "What do you think? Let's learn to share opinions!"], pt: "O que você acha? Vamos aprender a dar opinião!"},
        {dialog: [["Maya", "What do you think about the new café?"], ["Leo", "I think it's great. The coffee is amazing."], ["Maya", "Really? In my opinion, it's too expensive."]]},
        {ex: "What do you think about it?", pt: "O que você acha disso?"},
        {ex: "I think it's a good idea.", pt: "Acho que é uma boa ideia."},
        {ex: "In my opinion, it's too long.", pt: "Na minha opinião, é longo demais."},
        {ex: "I don't think it's a good idea.", pt: "Acho que não é uma boa ideia."},
        {ex: "How was the movie?", pt: "Como foi o filme? / O que achou do filme?"},
        {tip: "💡 Para opinar negativamente, o natural é <b>I don't think it's…</b> (não acho que é…), e não <i>I think it's not…</i>"},
        {tip: "💡 Cuidado: “eu acho” para opinião é <b>I think</b>. <i>I find</i> é mais “acho/considero” e <i>I found</i> é “encontrei”."}
      ],
      questions: [
        {type: "choice", kind: "Tradução", prompt: "Como se diz “Acho que não é uma boa ideia.”?",
         options: ["I don't think it's a good idea.", "I think no is a good idea.", "I not think it's good idea."], answer: 0,
         explain: "O inglês coloca o “não” no <b>think</b>: <b>I don't think it's…</b>"},
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "What do you think ___ the new design?",
         options: ["about", "of the about", "in"], answer: 0,
         explain: "<b>What do you think about…?</b> = o que você acha de…? Também se diz <i>What do you think <b>of</b>…?</i>"},
        {type: "build", kind: "Monte a frase", situation: "Seu amigo sugeriu viajar no feriado e você gostou.",
         prompt: "Monte: “Acho que é uma ótima ideia!”", words: ["I", "think", "it's", "a", "great", "idea!", "find", "an"],
         answer: "I think it's a great idea!",
         explain: "<b>I think…</b> para dar opinião. <b>Great idea</b> = ótima ideia."}
      ]
    },
    {
      id: "b7p2", title: "Agree or Disagree", pt: "Concordar ou discordar", emoji: "🤝",
      goal: "Concordar e discordar com educação",
      reading: [
        {say: ["@", "You don't have to agree with everyone. Just be nice about it!"], pt: "Você não precisa concordar com todo mundo. Só seja gentil!"},
        {ex: "I agree with you.", pt: "Concordo com você."},
        {ex: "Totally!", pt: "Com certeza! / Total!"},
        {ex: "I'm not sure about that.", pt: "Não tenho certeza disso."},
        {ex: "I see your point, but…", pt: "Entendo o seu ponto, mas…"},
        {ex: "I don't agree.", pt: "Não concordo."},
        {tip: "💡 <b>Agree</b> é verbo: <b>I agree</b>, nunca <i>I'm agree</i>. Esse é um dos erros mais comuns de brasileiros!"},
        {tip: "💡 Para discordar sem parecer grosso, comece com <b>I see your point, but…</b> ou <b>I'm not sure about that.</b>"}
      ],
      questions: [
        {type: "choice", kind: "Encontre o erro", prompt: "Qual frase está correta?",
         options: ["I agree with you.", "I'm agree with you.", "I am agree you."], answer: 0,
         explain: "<b>Agree</b> já é verbo. <i>I'm agree</i> está errado: diga <b>I agree</b>."},
        {type: "choice", kind: "Situação", situation: "Seu chefe deu uma ideia e você discorda, mas quer ser educado.",
         prompt: "O que você diz?",
         options: ["I see your point, but I'm not sure it will work.", "That's stupid.", "No. I don't agree. Next."], answer: 0,
         explain: "<b>I see your point, but…</b> mostra respeito antes de discordar."},
        {type: "match", kind: "Associe", prompt: "Ligue cada frase ao significado",
         pairs: [["Totally!", "Com certeza!"], ["I'm not sure.", "Não tenho certeza."], ["Fair enough.", "Justo. / Faz sentido."], ["No way!", "De jeito nenhum!"]],
         explain: "Reações curtas para usar em qualquer conversa. <b>Fair enough</b> = faz sentido, aceito o seu argumento."}
      ]
    },
    {
      id: "b7p3", title: "Recommendations", pt: "Recomendações", emoji: "⭐",
      goal: "Recomendar e pedir recomendação",
      reading: [
        {say: ["@", "Know a good series? A great restaurant? Let's recommend things!"], pt: "Conhece uma série boa? Um restaurante ótimo? Vamos recomendar coisas!"},
        {ex: "Can you recommend a good series?", pt: "Pode me indicar uma série boa?"},
        {ex: "You should watch it!", pt: "Você deveria assistir!"},
        {ex: "It's worth it.", pt: "Vale a pena."},
        {ex: "It's not worth the money.", pt: "Não vale o dinheiro."},
        {ex: "I highly recommend it.", pt: "Recomendo muito."},
        {tip: "💡 Para sugerir: <b>You should…</b> (você deveria…). <b>Worth it</b> = vale a pena. <b>Highly</b> aqui é “muito”, não “altamente”."}
      ],
      questions: [
        {type: "choice", kind: "Tradução", prompt: "Como se diz “Vale a pena!”?",
         options: ["It's worth it!", "It's worthy pain!", "It values the pain!"], answer: 0,
         explain: "<b>It's worth it</b> = vale a pena. Nada de “pena” em inglês 😄"},
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "You ___ try the pizza there. It's amazing!",
         options: ["should", "would", "shall to"], answer: 0,
         explain: "<b>You should…</b> = você deveria… É o jeito mais comum de recomendar."},
        {type: "build", kind: "Monte a frase", situation: "Um colega pergunta se o curso que você fez é bom.",
         prompt: "Monte: “Recomendo muito.”", words: ["I", "highly", "recommend", "it.", "very", "much", "high"],
         answer: "I highly recommend it.",
         explain: "<b>I highly recommend it</b> = recomendo muito. <i>I recommend it very much</i> também se entende, mas soa menos natural."}
      ]
    },
    {
      id: "b7p4", title: "Telling a Story", pt: "Contando uma história", emoji: "📖",
      goal: "Contar o que aconteceu, em ordem",
      reading: [
        {say: ["@", "Guess what happened to me yesterday… Let's tell stories!"], pt: "Adivinha o que aconteceu comigo ontem… Vamos contar histórias!"},
        {ex: "Guess what?", pt: "Adivinha só?"},
        {ex: "First, I missed the bus.", pt: "Primeiro, perdi o ônibus."},
        {ex: "Then, it started to rain.", pt: "Depois, começou a chover."},
        {ex: "Suddenly, I saw my old teacher.", pt: "De repente, vi meu antigo professor."},
        {ex: "In the end, everything was fine.", pt: "No fim, deu tudo certo."},
        {tip: "💡 Para organizar a história: <b>First → Then → Suddenly → In the end</b>. Com essas palavras, qualquer um acompanha."},
        {tip: "💡 Cuidado: <b>In the end</b> = no fim (das contas). <i>At the end</i> = no final de algo: <i>at the end of the movie</i>."}
      ],
      questions: [
        {type: "match", kind: "Associe", prompt: "Ligue cada palavra ao significado",
         pairs: [["first", "primeiro"], ["then", "depois"], ["suddenly", "de repente"], ["in the end", "no fim"]],
         explain: "Os conectores que deixam qualquer história fácil de seguir."},
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "Yesterday I ___ my keys at work.",
         options: ["forgot", "forget", "forgotten"], answer: 0,
         explain: "História no passado: <b>forget → forgot</b>. <i>Forgotten</i> só com <i>have</i>."},
        {type: "choice", kind: "Interprete", dialog: [["Leo", "First, I missed the train. Then, my phone died. In the end, I took a taxi."]],
         prompt: "O que aconteceu com o Leo?",
         options: ["Perdeu o trem, ficou sem bateria e no fim pegou um táxi", "Pegou o trem, quebrou o celular e foi a pé", "Perdeu o celular no trem e chamou a polícia"], answer: 0,
         explain: "<b>My phone died</b> = meu celular descarregou (não “morreu” 😄). <b>Took a taxi</b> = pegou um táxi."}
      ]
    },
    {
      id: "b7p5", title: "Let's Talk!", pt: "Vamos conversar!", emoji: "💬",
      goal: "Conversar sobre um filme dando e defendendo a sua opinião",
      reading: [
        {say: ["@", "You and Maya just watched a movie. Did you like it?"], pt: "Você e a Maya acabaram de ver um filme. Gostou?"},
        {dialog: [["Maya", "So, what did you think of the movie?"], ["Você", "I loved it! The ending was amazing."], ["Maya", "Really? I'm not sure. I think it was too long."], ["Você", "I see your point, but it was worth it."], ["Maya", "Fair enough. You should watch the first one too!"], ["Você", "Totally! Let's watch it next weekend."]]},
        {tip: "💡 Repare como a conversa junta tudo do bloco: opinião (<b>I loved it</b>), discordar com educação (<b>I see your point, but…</b>), recomendar (<b>You should…</b>) e concordar (<b>Totally!</b>)."}
      ],
      questions: [
        {type: "choice", kind: "Interprete o diálogo", dialog: [["Maya", "Really? I'm not sure. I think it was too long."]],
         prompt: "O que a Maya achou do filme?", options: ["Que foi longo demais", "Que foi curto demais", "Que foi o melhor do ano"], answer: 0,
         explain: "<b>Too long</b> = longo demais. <b>I'm not sure</b> mostra que ela não concorda totalmente."},
        {type: "choice", kind: "Continue a conversa", dialog: [["Maya", "I think it was too long."]],
         prompt: "Você discorda com educação. O que diz?", options: ["I see your point, but it was worth it.", "You're wrong, it's perfect.", "I'm agree, but no."], answer: 0,
         explain: "<b>I see your point, but…</b> + <b>it was worth it</b> (valeu a pena). Educado e firme."},
        {type: "build", kind: "Construa a resposta", dialog: [["Maya", "You should watch the first one too!"]],
         prompt: "Concorde: “Com certeza! Vamos assistir no próximo fim de semana.”", words: ["Totally!", "Let's", "watch", "it", "next", "weekend.", "in", "the"],
         answer: "Totally! Let's watch it next weekend.",
         explain: "<b>Totally!</b> = com certeza! E <b>next weekend</b> vai sem preposição: nada de <i>in the next weekend</i>."}
      ]
    }
  ]
};
