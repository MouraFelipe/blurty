/* =========================================================
   BLOCO 12 — MAKE YOUR CASE (Independente · B2)
   Argumentar, 3ª condicional, negociar e apresentar ideias. Mesmo formato do Bloco 1.
   ========================================================= */
const BLOCK12 = {
  id: "b12", title: "Make Your Case", pt: "Argumentar, negociar e apresentar", level: "Independente · B2", emoji: "🎤",
  goal: "Defender uma ideia com argumentos, analisar o que poderia ter sido diferente, negociar e apresentar.",
  doneMsg: "Agora você consegue argumentar pesando os dois lados, analisar decisões, negociar e apresentar uma ideia em inglês.",
  phases: [
    {
      id: "b12p1", title: "Both Sides", pt: "Os dois lados", emoji: "⚖️",
      goal: "Pesar prós e contras numa mesma fala",
      reading: [
        {say: ["@", "Although I love naps, I also love talking to you!"], pt: "Embora eu ame cochilos, também amo conversar com você!"},
        {ex: "Although it's expensive, it's worth it.", pt: "Embora seja caro, vale a pena."},
        {ex: "Despite the rain, we had fun.", pt: "Apesar da chuva, nos divertimos."},
        {ex: "On the one hand, it's fast. On the other hand, it's risky.", pt: "Por um lado, é rápido. Por outro, é arriscado."},
        {ex: "The main advantage is the price.", pt: "A principal vantagem é o preço."},
        {ex: "That's true to some extent.", pt: "Isso é verdade até certo ponto."},
        {tip: "💡 <b>Although</b> + frase com verbo: <b>although it rained</b>. <b>Despite</b> + substantivo ou -ing: <b>despite the rain</b>. Nunca <i>despite of</i>."},
        {tip: "💡 <b>However</b> abre uma frase nova e leva vírgula: <b>It's cheap. However, it's slow.</b>"}
      ],
      questions: [
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "___ he was tired, he kept working.",
         options: ["Although", "Despite", "However"], answer: 0,
         explain: "Depois vem uma frase com verbo (<b>he was tired</b>): <b>although</b>."},
        {type: "choice", kind: "Encontre o erro", prompt: "Qual frase está correta?",
         options: ["Despite the traffic, I arrived on time.", "Despite of the traffic, I arrived on time.", "Despite there was traffic, I arrived on time."], answer: 0,
         explain: "<b>Despite</b> + substantivo, sem <i>of</i>. Com <i>of</i> é <b>in spite of</b>."},
        {type: "choice", kind: "Interprete", dialog: [["Leo", "Working from home saves time. That said, I miss my colleagues."]],
         prompt: "Qual é a posição do Leo?", options: ["Vê uma vantagem e uma desvantagem", "É totalmente contra", "É totalmente a favor"], answer: 0,
         explain: "<b>That said</b> = dito isso, por outro lado. Introduz o outro lado."},
        {type: "build", kind: "Monte a frase", situation: "Você comenta um celular que acabou de comprar.",
         prompt: "Monte: “Embora seja pequeno, é muito rápido.”", words: ["Although", "it's", "small,", "it's", "very", "fast.", "Despite", "but"],
         answer: "Although it's small, it's very fast.",
         explain: "Com <b>although</b>, não se usa <i>but</i> na outra parte."}
      ]
    },
    {
      id: "b12p2", title: "Looking Back", pt: "Olhando para trás", emoji: "⏪",
      goal: "Dizer o que poderia ter sido diferente",
      reading: [
        {say: ["@", "I should have saved you a cookie. I'm so sorry!"], pt: "Eu devia ter guardado um biscoito para você. Desculpa!"},
        {ex: "I should have called you.", pt: "Eu devia ter te ligado."},
        {ex: "You could have told me!", pt: "Você podia ter me contado!"},
        {ex: "If I had known, I would have helped.", pt: "Se eu soubesse, teria ajudado."},
        {ex: "We wouldn't have met if I hadn't moved here.", pt: "A gente não teria se conhecido se eu não tivesse me mudado."},
        {ex: "Looking back, it was the right decision.", pt: "Olhando para trás, foi a decisão certa."},
        {tip: "💡 Passado que não muda: <b>if</b> + <b>had</b> + 3ª forma, <b>would have</b> + 3ª forma. <b>If I had known, I would have helped.</b>"},
        {tip: "💡 Na fala, <b>should have</b> vira <b>should've</b>, que soa “shuda”. Nunca escreva <i>should of</i>."}
      ],
      questions: [
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "If we had left earlier, we ___ the flight.",
         options: ["wouldn't have missed", "wouldn't miss", "won't miss"], answer: 0,
         explain: "Passado que não aconteceu: <b>would(n't) have</b> + 3ª forma."},
        {type: "choice", kind: "Interprete", dialog: [["Maya", "If I had taken that job, I would be living in Canada now."]],
         prompt: "O que é verdade?", options: ["Ela não aceitou o emprego e não mora no Canadá", "Ela aceitou o emprego e mora no Canadá", "Ela vai aceitar o emprego"], answer: 0,
         explain: "Mistura passado (<b>had taken</b>) com agora (<b>would be living</b>). Nada disso aconteceu."},
        {type: "choice", kind: "Situação", situation: "Seu amigo esperou uma hora na chuva e não te avisou.",
         prompt: "O que você diz?", options: ["You should have called me!", "You should call me yesterday!", "You must called me!"], answer: 0,
         explain: "Era o certo e não foi feito: <b>should have</b> + 3ª forma."},
        {type: "build", kind: "Monte a frase", situation: "Você só descobriu hoje que era aniversário dela ontem.",
         prompt: "Monte: “Se eu soubesse, teria comprado um presente.”", words: ["If", "I", "had", "known,", "I", "would", "have", "bought", "a", "gift.", "knew,", "buy"],
         answer: "If I had known, I would have bought a gift.",
         explain: "“Se eu soubesse” sobre ontem é <b>If I had known</b>."}
      ]
    },
    {
      id: "b12p3", title: "Let's Make a Deal", pt: "Vamos negociar", emoji: "🤝",
      goal: "Negociar e chegar a um acordo",
      reading: [
        {say: ["@", "Two cookies now or three later? Let's negotiate!"], pt: "Dois biscoitos agora ou três depois? Vamos negociar!"},
        {ex: "Would you be willing to lower the price?", pt: "Você estaria disposto a baixar o preço?"},
        {ex: "I could do that, as long as you pay today.", pt: "Eu poderia, desde que você pague hoje."},
        {ex: "That's a bit more than I expected.", pt: "É um pouco mais do que eu esperava."},
        {ex: "Let's meet halfway.", pt: "Vamos chegar a um meio-termo."},
        {ex: "Would you mind putting that in writing?", pt: "Você se importaria de colocar isso por escrito?"},
        {tip: "💡 <b>Would you be willing to…?</b> e <b>Would you mind + -ing?</b> suavizam o pedido. Quanto mais longo, mais educado."},
        {tip: "💡 Em <b>Would you mind…?</b>, quem aceita responde <b>Not at all!</b> (nem um pouco), e não <i>Yes</i>."}
      ],
      questions: [
        {type: "choice", kind: "Continue a conversa", dialog: [["Maya", "Would you mind opening the window?"]],
         prompt: "Você vai abrir. O que responde?", options: ["Not at all!", "Yes, I would mind!", "Yes, please!"], answer: 0,
         explain: "<b>Would you mind?</b> = você se importaria? Quem não se importa diz <b>Not at all!</b>"},
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "You can borrow my car ___ you drive carefully.",
         options: ["as long as", "unless", "even though"], answer: 0,
         explain: "É uma condição: <b>as long as</b> = desde que."},
        {type: "choice", kind: "Situação", situation: "O vendedor pede 300 e você só quer pagar 200.",
         prompt: "Qual frase propõe um meio-termo?", options: ["Let's meet halfway. How about 250?", "200 or nothing.", "That's a bit more than I expected."], answer: 0,
         explain: "<b>Meet halfway</b> = ceder um pouco dos dois lados."},
        {type: "build", kind: "Monte a frase", situation: "Você quer mais prazo de um cliente.",
         prompt: "Monte: “Você estaria disposto a esperar até sexta?”", words: ["Would", "you", "be", "willing", "to", "wait", "until", "Friday?", "waiting", "for"],
         answer: "Would you be willing to wait until Friday?",
         explain: "<b>Be willing to</b> + verbo normal = estar disposto a."}
      ]
    },
    {
      id: "b12p4", title: "Take the Floor", pt: "Com a palavra", emoji: "📊",
      goal: "Apresentar uma ideia com começo, meio e fim",
      reading: [
        {say: ["@", "Everyone is looking at you. Breathe. You've got this!"], pt: "Está todo mundo olhando para você. Respira. Você consegue!"},
        {ex: "Today I'd like to talk about our new project.", pt: "Hoje eu gostaria de falar do nosso novo projeto."},
        {ex: "Let me walk you through the numbers.", pt: "Deixe-me explicar os números passo a passo."},
        {ex: "What I mean is that we need more time.", pt: "O que quero dizer é que precisamos de mais tempo."},
        {ex: "In other words, we can save money.", pt: "Em outras palavras, podemos economizar."},
        {ex: "To sum up, it's a safe choice.", pt: "Resumindo, é uma escolha segura."},
        {tip: "💡 Um roteiro que sempre funciona: <b>I'd like to talk about…</b> → <b>Let me walk you through…</b> → <b>For instance…</b> → <b>To sum up…</b>"},
        {tip: "💡 Deu branco? Ganhe tempo com <b>That's a good question. Let me think.</b> Melhor que “éééé”."}
      ],
      questions: [
        {type: "match", kind: "Associe", prompt: "Ligue cada expressão à função dela",
         pairs: [["To begin with…", "começar"], ["For instance…", "dar exemplo"], ["In other words…", "explicar de novo"], ["To sum up…", "encerrar"]],
         explain: "São placas de trânsito: mostram a quem ouve para onde a sua fala está indo."},
        {type: "choice", kind: "Interprete", dialog: [["Leo", "Let me walk you through the contract."]],
         prompt: "O que o Leo vai fazer?", options: ["Explicar o contrato passo a passo", "Levar você para caminhar", "Rasgar o contrato"], answer: 0,
         explain: "<b>Walk someone through</b> = explicar passo a passo."},
        {type: "choice", kind: "Situação", situation: "Fazem uma pergunta e você precisa de uns segundos para pensar.",
         prompt: "O que você diz?", options: ["That's a good question. Let me think.", "I don't know. Next question.", "Let me to think a question."], answer: 0,
         explain: "Ganha tempo e valoriza quem perguntou. <b>Let me</b> + verbo sem <i>to</i>."},
        {type: "build", kind: "Monte a frase", situation: "Você percebe que ninguém entendeu e vai reformular.",
         prompt: "Monte: “O que quero dizer é que precisamos de ajuda.”", words: ["What", "I", "mean", "is", "that", "we", "need", "help.", "want", "say"],
         answer: "What I mean is that we need help.",
         explain: "<b>What I mean is that…</b> = o que quero dizer é que…"}
      ]
    },
    {
      id: "b12p5", title: "Let's Talk!", pt: "Vamos conversar!", emoji: "💬",
      goal: "Defender uma ideia, ouvir críticas e chegar a um acordo",
      reading: [
        {say: ["@", "The final conversation. Look how far you've come!"], pt: "A conversa final. Olha o quanto você já evoluiu!"},
        {dialog: [["Você", "I'd like to suggest a four-day week. People would be less tired, and studies show they'd still get their work done."], ["Leo", "I see your point. That said, who would answer customers on Fridays?"], ["Você", "Good question. What if half the team took Mondays off instead?"], ["Leo", "That could work. If we had tried that last year, we wouldn't have lost Ana."], ["Você", "Exactly. Would you be willing to test it for a month?"], ["Leo", "I would, as long as we measure the results."]]},
        {tip: "💡 Repare na estrutura: proposta → crítica → ajuste → acordo com condição (<b>as long as</b>). Você não precisa vencer a conversa, precisa fazer ela andar."}
      ],
      questions: [
        {type: "choice", kind: "Interprete o diálogo", dialog: [["Leo", "That said, who would answer customers on Fridays?"]],
         prompt: "Qual é a preocupação do Leo?", options: ["Que os clientes fiquem sem atendimento", "Que a equipe fique cansada", "Que o salário diminua"], answer: 0,
         explain: "Se todos folgam na sexta, quem atende? <b>That said</b> introduz a ressalva."},
        {type: "choice", kind: "Interprete o diálogo", dialog: [["Leo", "If we had tried that last year, we wouldn't have lost Ana."]],
         prompt: "O que aconteceu com a Ana?", options: ["Ela saiu da empresa", "Ela continua na equipe", "Ela se perdeu no caminho"], answer: 0,
         explain: "Não tentaram, então <b>perderam</b> a Ana: ela foi embora."},
        {type: "choice", kind: "Continue a conversa", dialog: [["Leo", "I'm not convinced. It sounds expensive."]],
         prompt: "Qual resposta defende a ideia e mantém o diálogo aberto?",
         options: ["I understand your concern. However, it could save us money in the long run.", "You're wrong. It's cheap.", "Despite it's expensive, I want it."], answer: 0,
         explain: "Reconhece (<b>I understand your concern</b>) e argumenta (<b>However…</b>). <b>In the long run</b> = a longo prazo."},
        {type: "build", kind: "Construa a resposta", dialog: [["Leo", "So, do we have a deal?"]],
         prompt: "Responda: “Sim, desde que todos concordem.”", words: ["Yes,", "as", "long", "as", "everyone", "agrees.", "agree.", "unless"],
         answer: "Yes, as long as everyone agrees.",
         explain: "<b>Everyone</b> pede verbo no singular: <b>agrees</b>."}
      ]
    }
  ]
};
