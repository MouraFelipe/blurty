/* =========================================================
   BLOCO 9 — PLANS AND CHANCES (Intermediário · B1)
   Formas de futuro, remarcar, 1ª condicional e probabilidade. Mesmo formato do Bloco 1.
   ========================================================= */
const BLOCK9 = {
  id: "b9", title: "Plans and Chances", pt: "Planos, imprevistos e probabilidades", level: "Intermediário · B1", emoji: "🗓️",
  goal: "Combinar e remarcar planos, falar de condições e dizer o que é provável.",
  doneMsg: "Agora você consegue combinar planos, remarcar com educação, falar de condições e dizer o quanto algo é provável em inglês.",
  phases: [
    {
      id: "b9p1", title: "Making Plans", pt: "Fazendo planos", emoji: "🎉",
      goal: "Convidar alguém e combinar os detalhes",
      reading: [
        {say: ["@", "Are you free on Saturday? I have an idea!"], pt: "Você está livre no sábado? Tive uma ideia!"},
        {dialog: [["Leo", "Are you doing anything on Saturday?"], ["Maya", "Not really. Why?"], ["Leo", "We're having a barbecue. Do you want to come?"], ["Maya", "Sounds great! I'll bring dessert."]]},
        {ex: "Are you doing anything tonight?", pt: "Você vai fazer alguma coisa hoje à noite?"},
        {ex: "I'm meeting some friends at seven.", pt: "Vou encontrar uns amigos às sete."},
        {ex: "I'm going to look for a new job.", pt: "Vou procurar um emprego novo."},
        {ex: "I'll pick you up.", pt: "Eu passo para te buscar."},
        {tip: "💡 Três futuros: já combinado = <b>I'm meeting</b>. Intenção = <b>I'm going to</b>. Decidido na hora, enquanto fala = <b>I'll</b>."}
      ],
      questions: [
        {type: "choice", kind: "Situação", situation: "A campainha toca. Você se oferece para atender.",
         prompt: "O que você diz?", options: ["I'll get it!", "I'm getting it tomorrow!", "I get it!"], answer: 0,
         explain: "Decisão na hora: <b>I'll</b>. <i>I get it</i> quer dizer “entendi”."},
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "I can't tonight. ___ dinner with my boss. It's all booked.",
         options: ["I'm having", "I'll have", "I've had"], answer: 0,
         explain: "Compromisso já marcado: <b>I'm having dinner</b>."},
        {type: "choice", kind: "Interprete", dialog: [["Leo", "Are you doing anything on Friday?"]],
         prompt: "O que o Leo provavelmente quer?", options: ["Fazer um convite", "Saber sua profissão", "Reclamar de sexta-feira"], answer: 0,
         explain: "<b>Are you doing anything…?</b> costuma vir antes de um convite."},
        {type: "build", kind: "Construa a resposta", dialog: [["Leo", "We're having a barbecue. Do you want to come?"]],
         prompt: "Responda: “Parece ótimo! Vou levar as bebidas.”", words: ["Sounds", "great!", "I'll", "bring", "the", "drinks.", "take", "I'm"],
         answer: "Sounds great! I'll bring the drinks.",
         explain: "<b>Bring</b> = trazer/levar para onde a outra pessoa vai estar. Oferta na hora: <b>I'll</b>."}
      ]
    },
    {
      id: "b9p2", title: "Change of Plans", pt: "Mudança de planos", emoji: "🔄",
      goal: "Cancelar ou remarcar sem ser grosseiro",
      reading: [
        {say: ["@", "Something came up! Let's learn how to reschedule."], pt: "Surgiu um imprevisto! Vamos aprender a remarcar."},
        {ex: "Something came up.", pt: "Surgiu um imprevisto."},
        {ex: "I'm afraid I can't make it.", pt: "Infelizmente não vou conseguir ir."},
        {ex: "Can we push it back an hour?", pt: "Podemos atrasar uma hora?"},
        {ex: "How about Thursday instead?", pt: "Que tal quinta, em vez disso?"},
        {ex: "Let's reschedule.", pt: "Vamos remarcar."},
        {tip: "💡 <b>Make it</b> = conseguir ir ou chegar. <b>I'm afraid</b> aqui não é medo: é “infelizmente”, para dar uma notícia ruim com educação."},
        {tip: "💡 <b>Push back</b> = adiar. <b>Call off</b> = cancelar. <b>Put off</b> = deixar para depois."}
      ],
      questions: [
        {type: "choice", kind: "Interprete", dialog: [["Maya", "I'm afraid I can't make it tonight."]],
         prompt: "O que a Maya quis dizer?", options: ["Que não vai conseguir ir", "Que está com medo de sair", "Que não sabe fazer aquilo"], answer: 0,
         explain: "<b>I'm afraid</b> = infelizmente. <b>Can't make it</b> = não consigo ir."},
        {type: "match", kind: "Associe", prompt: "Ligue cada expressão ao significado",
         pairs: [["call off", "cancelar"], ["push back", "adiar"], ["make it", "conseguir ir"], ["come up", "surgir"]],
         explain: "São <i>phrasal verbs</i> e expressões que aparecem o tempo todo ao combinar coisas."},
        {type: "choice", kind: "Situação", situation: "Você precisa remarcar a reunião de terça com um cliente.",
         prompt: "Qual é a mensagem mais educada?",
         options: ["I'm afraid something came up. How about Thursday instead?", "I can't Tuesday. Thursday.", "You need to change to Thursday."], answer: 0,
         explain: "Explica, pede desculpa sem drama e já oferece outra opção."},
        {type: "build", kind: "Monte a frase", situation: "Você está atrasado e quer mudar o horário.",
         prompt: "Monte: “Podemos adiar meia hora?”", words: ["Can", "we", "push", "it", "back", "half", "an", "hour?", "off", "middle"],
         answer: "Can we push it back half an hour?",
         explain: "<b>Push it back</b> + tempo. <b>Half an hour</b> = meia hora."}
      ]
    },
    {
      id: "b9p3", title: "If It Rains…", pt: "Se chover…", emoji: "🌧️",
      goal: "Falar do que vai acontecer dependendo da situação",
      reading: [
        {say: ["@", "If you finish this block, I'll dance for you!"], pt: "Se você terminar este bloco, eu danço para você!"},
        {ex: "If it rains, we'll stay home.", pt: "Se chover, vamos ficar em casa."},
        {ex: "I'll text you when I get there.", pt: "Te mando mensagem quando eu chegar lá."},
        {ex: "Unless you hurry, you'll miss the bus.", pt: "Se você não correr, vai perder o ônibus."},
        {ex: "What will you do if they say no?", pt: "O que você vai fazer se disserem não?"},
        {ex: "As soon as I know, I'll tell you.", pt: "Assim que eu souber, te conto."},
        {tip: "💡 Depois de <b>if, when, unless</b> e <b>as soon as</b>, use o presente, e não <i>will</i>: <b>when I get there</b>, nunca <i>when I will get there</i>."},
        {tip: "💡 <b>Unless</b> = a menos que. Já traz o “não” dentro dele."}
      ],
      questions: [
        {type: "choice", kind: "Encontre o erro", prompt: "Qual frase está correta?",
         options: ["If it rains, we'll cancel the picnic.", "If it will rain, we'll cancel the picnic.", "If it rains, we cancelled the picnic."], answer: 0,
         explain: "No lado do <b>if</b>, presente. No outro lado, <b>will</b>."},
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "I'll call you as soon as I ___ home.",
         options: ["get", "will get", "got"], answer: 0,
         explain: "Depois de <b>as soon as</b>, presente: <b>I get</b>."},
        {type: "choice", kind: "Interprete", dialog: [["Leo", "I won't go unless you come with me."]],
         prompt: "O que o Leo quis dizer?", options: ["Que só vai se você for junto", "Que não vai de jeito nenhum", "Que vai mesmo sem você"], answer: 0,
         explain: "<b>Unless you come</b> = a menos que você venha."},
        {type: "build", kind: "Monte a frase", situation: "Seu amigo está preocupado com a prova de amanhã.",
         prompt: "Monte: “Se você estudar hoje, vai se sair bem.”", words: ["If", "you", "study", "today,", "you'll", "do", "well.", "will", "make"],
         answer: "If you study today, you'll do well.",
         explain: "<b>Do well</b> = se sair bem. É <i>do</i>, não <i>make</i>."}
      ]
    },
    {
      id: "b9p4", title: "It Might Happen", pt: "Pode acontecer", emoji: "🎲",
      goal: "Dizer o quanto algo é provável",
      reading: [
        {say: ["@", "I might win the lottery. It's not very likely, but still!"], pt: "Pode ser que eu ganhe na loteria. Não é muito provável, mas vai que!"},
        {ex: "I might be late.", pt: "Pode ser que eu me atrase."},
        {ex: "She'll probably say yes.", pt: "Ela provavelmente vai dizer sim."},
        {ex: "It's likely to rain.", pt: "É provável que chova."},
        {ex: "There's a good chance we'll win.", pt: "Temos boa chance de ganhar."},
        {ex: "I doubt it.", pt: "Duvido. / Acho difícil."},
        {tip: "💡 Do mais certo ao menos certo: <b>definitely → probably → might → I doubt it</b>."},
        {tip: "💡 <b>Probably</b> vem depois de <b>will</b> (<b>will probably</b>) e antes de <b>won't</b> (<b>probably won't</b>)."}
      ],
      questions: [
        {type: "match", kind: "Associe", prompt: "Ligue cada frase ao grau de certeza",
         pairs: [["He'll definitely come.", "com certeza vem"], ["He'll probably come.", "deve vir"], ["He might come.", "talvez venha"], ["I doubt he'll come.", "acho que não vem"]],
         explain: "Do mais certo ao menos certo: <b>definitely, probably, might, I doubt</b>."},
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "I'm not sure yet, but I ___ change jobs next year.",
         options: ["might", "will definitely", "might to"], answer: 0,
         explain: "“Not sure yet” pede dúvida: <b>might</b>, sem <i>to</i>."},
        {type: "choice", kind: "Tradução", prompt: "Como se diz “Ele provavelmente não vai vir.”?",
         options: ["He probably won't come.", "He won't come probable.", "He doesn't probably come."], answer: 0,
         explain: "Na negativa, <b>probably</b> vem antes de <b>won't</b>."},
        {type: "build", kind: "Construa a resposta", dialog: [["Maya", "Do you think we'll get tickets?"]],
         prompt: "Responda: “Temos uma boa chance.”", words: ["There's", "a", "good", "chance.", "It's", "luck", "of"],
         answer: "There's a good chance.",
         explain: "<b>There's a good chance</b> = a chance é boa."}
      ]
    },
    {
      id: "b9p5", title: "Let's Talk!", pt: "Vamos conversar!", emoji: "💬",
      goal: "Organizar uma viagem de fim de semana com imprevisto e plano B",
      reading: [
        {say: ["@", "A weekend at the beach! What could go wrong?"], pt: "Um fim de semana na praia! O que poderia dar errado?"},
        {dialog: [["Leo", "So, are we still on for Saturday?"], ["Você", "Yes, but it might rain in the morning."], ["Leo", "If it rains, we'll go to the museum first."], ["Você", "Good idea. What time are we leaving?"], ["Leo", "Eight. Oh, wait, something came up at work. Can we push it back to ten?"], ["Você", "No problem. I'll let Maya know. She'll probably be happy to sleep in!"]]},
        {tip: "💡 <b>Are we still on?</b> = continua de pé? <b>Let someone know</b> = avisar alguém. <b>Sleep in</b> = dormir até mais tarde."}
      ],
      questions: [
        {type: "choice", kind: "Interprete o diálogo", dialog: [["Leo", "So, are we still on for Saturday?"]],
         prompt: "O que o Leo quer saber?", options: ["Se o combinado de sábado continua de pé", "Se vocês estão online no sábado", "Se a luz estava ligada no sábado"], answer: 0,
         explain: "<b>Are we still on?</b> confirma se o plano continua valendo."},
        {type: "choice", kind: "Interprete o diálogo", dialog: [["Leo", "If it rains, we'll go to the museum first."], ["Leo", "Something came up at work. Can we push it back to ten?"]],
         prompt: "Qual é o plano agora?", options: ["Sair às dez e, se chover, ir primeiro ao museu", "Cancelar tudo por causa da chuva", "Ir ao museu às oito"], answer: 0,
         explain: "<b>Push it back to ten</b> = passar para as dez. O museu é o plano B."},
        {type: "choice", kind: "Continue a conversa", dialog: [["Leo", "Can we push it back to ten?"]],
         prompt: "Você concorda e vai avisar a Maya. O que diz?", options: ["No problem. I'll let Maya know.", "No problem. I'm knowing Maya.", "I doubt it. Maya is know."], answer: 0,
         explain: "Decisão na hora: <b>I'll let Maya know</b> = vou avisar a Maya."},
        {type: "build", kind: "Construa a resposta", dialog: [["Leo", "What if the hotel is full?"]],
         prompt: "Responda: “Se estiver cheio, a gente procura outro.”", words: ["If", "it's", "full,", "we'll", "find", "another", "one.", "will", "be"],
         answer: "If it's full, we'll find another one.",
         explain: "Presente no lado do <b>if</b> (<b>it's</b>) e <b>will</b> no outro (<b>we'll find</b>)."}
      ]
    }
  ]
};
