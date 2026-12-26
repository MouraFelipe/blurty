/* =========================================================
   BLOCO 10 — WHAT IF? (Intermediário · B1+, ponte para o B2)
   Conselhos, 2ª condicional, wish e resolver problemas. Mesmo formato do Bloco 1.
   ========================================================= */
const BLOCK10 = {
  id: "b10", title: "What If?", pt: "Conselhos, sonhos e soluções", level: "Intermediário · B1+", emoji: "🤔",
  goal: "Dar conselhos, imaginar situações, dizer o que você gostaria que fosse diferente e resolver problemas.",
  doneMsg: "Agora você consegue aconselhar, imaginar situações, falar de desejos e discutir soluções em inglês.",
  phases: [
    {
      id: "b10p1", title: "If I Were You", pt: "Se eu fosse você", emoji: "🧭",
      goal: "Dar e pedir conselhos",
      reading: [
        {say: ["@", "If I were you, I'd take a deep breath and start!"], pt: "Se eu fosse você, respirava fundo e começava!"},
        {ex: "What would you do?", pt: "O que você faria?"},
        {ex: "If I were you, I'd talk to him.", pt: "Se eu fosse você, falaria com ele."},
        {ex: "You'd better hurry.", pt: "É melhor você se apressar."},
        {ex: "Have you thought about asking for help?", pt: "Já pensou em pedir ajuda?"},
        {ex: "It might be a good idea to wait.", pt: "Talvez seja uma boa ideia esperar."},
        {tip: "💡 <b>If I were you, I'd…</b> é o conselho clássico. <b>I'd</b> aqui é <b>I would</b> (eu faria)."},
        {tip: "💡 <b>You'd better</b> é forte: “é melhor você…, senão…”. Para soar leve, use <b>Have you thought about…?</b>"}
      ],
      questions: [
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "If I ___ you, I'd accept the offer.",
         options: ["were", "am", "would be"], answer: 0,
         explain: "Situação imaginária: <b>If I were you</b>."},
        {type: "choice", kind: "Situação", situation: "Uma colega está cansada demais. Você quer sugerir, com jeito, que ela tire férias.",
         prompt: "Qual é a forma mais delicada?",
         options: ["Have you thought about taking some time off?", "You'd better take a vacation!", "Take a vacation now."], answer: 0,
         explain: "<b>Have you thought about + -ing?</b> sugere sem mandar. <b>Time off</b> = folga."},
        {type: "choice", kind: "Encontre o erro", prompt: "Qual frase está correta?",
         options: ["You'd better call her.", "You'd better to call her.", "You better calling her."], answer: 0,
         explain: "<b>You'd better</b> + verbo sem <i>to</i>."},
        {type: "build", kind: "Construa a resposta", dialog: [["Leo", "My boss never listens to me. What would you do?"]],
         prompt: "Responda: “Se eu fosse você, mandaria um e-mail.”", words: ["If", "I", "were", "you,", "I'd", "send", "an", "email.", "I'll", "am"],
         answer: "If I were you, I'd send an email.",
         explain: "<b>If I were you</b> pede <b>I'd</b> (I would), e não <i>I'll</i>."}
      ]
    },
    {
      id: "b10p2", title: "Dream Life", pt: "Vida dos sonhos", emoji: "🏝️",
      goal: "Imaginar o que você faria numa situação irreal",
      reading: [
        {say: ["@", "If I had wings, I'd fly to your window every morning!"], pt: "Se eu tivesse asas, voaria até a sua janela toda manhã!"},
        {ex: "If I had more time, I'd learn to cook.", pt: "Se eu tivesse mais tempo, aprenderia a cozinhar."},
        {ex: "What would you do with a million dollars?", pt: "O que você faria com um milhão de dólares?"},
        {ex: "I'd rather live near the beach.", pt: "Eu preferiria morar perto da praia."},
        {ex: "I wouldn't change a thing.", pt: "Eu não mudaria nada."},
        {ex: "It would be amazing!", pt: "Seria incrível!"},
        {tip: "💡 Situação imaginária hoje: <b>if</b> + passado, <b>would</b> + verbo. O passado aqui não é passado, é imaginação: <b>If I had</b> = se eu tivesse."},
        {tip: "💡 Compare: <b>If I win, I'll travel</b> (é possível). <b>If I won, I'd travel</b> (só estou sonhando)."}
      ],
      questions: [
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "If I ___ how to drive, I'd buy a car.",
         options: ["knew", "know", "would know"], answer: 0,
         explain: "Imaginação: <b>if</b> + passado (<b>knew</b>). Nada de <i>would</i> no lado do if."},
        {type: "choice", kind: "Interprete", dialog: [["Maya", "If I spoke French, I'd move to Paris."]],
         prompt: "O que é verdade sobre a Maya?", options: ["Ela não fala francês", "Ela fala francês", "Ela mora em Paris"], answer: 0,
         explain: "<b>If I spoke</b> = se eu falasse. Logo, ela não fala."},
        {type: "build", kind: "Monte a frase", situation: "Vocês estão sonhando acordados.",
         prompt: "Monte: “O que você faria se não precisasse trabalhar?”", words: ["What", "would", "you", "do", "if", "you", "didn't", "have", "to", "work?", "don't", "will"],
         answer: "What would you do if you didn't have to work?",
         explain: "<b>Didn't have to</b> = não precisasse. Pergunta com <b>would</b>."},
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "I'd rather ___ home tonight.",
         options: ["stay", "to stay", "staying"], answer: 0,
         explain: "<b>I'd rather</b> (eu preferiria) + verbo sem <i>to</i>."}
      ]
    },
    {
      id: "b10p3", title: "I Wish…", pt: "Quem me dera…", emoji: "🌠",
      goal: "Dizer o que você gostaria que fosse diferente",
      reading: [
        {say: ["@", "I wish I could hug you through the screen!"], pt: "Queria poder te abraçar pela tela!"},
        {ex: "I wish I had a dog.", pt: "Queria ter um cachorro."},
        {ex: "I wish I could stay longer.", pt: "Queria poder ficar mais."},
        {ex: "I wish it weren't so far.", pt: "Queria que não fosse tão longe."},
        {ex: "I wish I had studied more.", pt: "Queria ter estudado mais."},
        {ex: "If only I knew!", pt: "Quem me dera saber!"},
        {tip: "💡 Sobre agora: <b>I wish</b> + passado (<b>I wish I had</b> = queria ter). Sobre o passado: <b>I wish I had</b> + 3ª forma (<b>I wish I had studied</b> = queria ter estudado)."},
        {tip: "💡 <b>I hope</b> é para algo possível: <b>I hope you like it</b> (espero que goste). <b>I wish</b> é para o que não é real."}
      ],
      questions: [
        {type: "choice", kind: "Tradução", prompt: "Como se diz “Queria poder ir com você.”?",
         options: ["I wish I could go with you.", "I wish I can go with you.", "I hope I could go with you."], answer: 0,
         explain: "Não é possível, então <b>wish</b>, com o verbo um passo atrás: <b>can → could</b>."},
        {type: "choice", kind: "Interprete", dialog: [["Leo", "I wish I hadn't said that."]],
         prompt: "Como o Leo se sente?", options: ["Arrependido do que disse", "Orgulhoso do que disse", "Com vontade de dizer algo"], answer: 0,
         explain: "<b>I wish I hadn't said</b> = queria não ter dito. É arrependimento."},
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "Good luck tomorrow! I ___ you pass.",
         options: ["hope", "wish", "want"], answer: 0,
         explain: "É possível que aconteça: <b>I hope you pass</b>."},
        {type: "build", kind: "Monte a frase", situation: "Você mora num apartamento pequeno.",
         prompt: "Monte: “Queria ter mais espaço.”", words: ["I", "wish", "I", "had", "more", "space.", "have", "hope"],
         answer: "I wish I had more space.",
         explain: "Sobre agora: <b>I wish I had</b>, com o verbo no passado."}
      ]
    },
    {
      id: "b10p4", title: "Solving Problems", pt: "Resolvendo problemas", emoji: "🛠️",
      goal: "Explicar um problema e discutir soluções",
      reading: [
        {say: ["@", "We've run out of cookies. This is serious. Let's figure it out!"], pt: "Acabaram os biscoitos. É sério. Vamos dar um jeito!"},
        {ex: "We've run out of time.", pt: "Nosso tempo acabou."},
        {ex: "We need to figure this out.", pt: "Precisamos resolver isso."},
        {ex: "What if we started over?", pt: "E se a gente recomeçasse?"},
        {ex: "That depends on the price.", pt: "Isso depende do preço."},
        {ex: "It's not ideal, but it could work.", pt: "Não é o ideal, mas pode dar certo."},
        {tip: "💡 <b>Figure out</b> = descobrir como. <b>Deal with</b> = lidar com. <b>Run out of</b> = ficar sem. <b>Come up with</b> = ter (uma ideia)."},
        {tip: "💡 Depende <b>de</b> = depends <b>on</b>, nunca <i>depends of</i>."}
      ],
      questions: [
        {type: "match", kind: "Associe", prompt: "Ligue cada phrasal verb ao significado",
         pairs: [["run out of", "ficar sem"], ["deal with", "lidar com"], ["come up with", "ter uma ideia"], ["figure out", "descobrir como"]],
         explain: "Decore com exemplos: <i>run out of milk, deal with a problem, come up with a plan, figure out the answer</i>."},
        {type: "choice", kind: "Encontre o erro", prompt: "Qual frase está correta?",
         options: ["It depends on the weather.", "It depends of the weather.", "It's depend the weather."], answer: 0,
         explain: "<b>Depend on</b>. É um dos erros mais comuns de brasileiros."},
        {type: "choice", kind: "Continue a conversa", dialog: [["Maya", "The printer is broken and the meeting starts in ten minutes!"]],
         prompt: "Qual resposta propõe uma solução?",
         options: ["What if we shared the file on the screen instead?", "I wish we had a new printer.", "Printers are always like that."], answer: 0,
         explain: "<b>What if we…?</b> + passado = e se a gente…? Sugestão leve."},
        {type: "build", kind: "Monte a frase", situation: "Alguém propôs uma saída que não é perfeita, mas resolve.",
         prompt: "Monte: “Não é o ideal, mas pode dar certo.”", words: ["It's", "not", "ideal,", "but", "it", "could", "work.", "can't", "give"],
         answer: "It's not ideal, but it could work.",
         explain: "“Dar certo” = <b>work</b>. Nada de <i>give right</i>."}
      ]
    },
    {
      id: "b10p5", title: "Let's Talk!", pt: "Vamos conversar!", emoji: "💬",
      goal: "Ajudar um amigo a tomar uma decisão difícil",
      reading: [
        {say: ["@", "Leo got a job offer abroad. He needs a good friend now!"], pt: "O Leo recebeu uma proposta de emprego fora do país. Ele precisa de um bom amigo agora!"},
        {dialog: [["Leo", "I got the job in Dublin, but I don't know what to do."], ["Você", "Wow! If I were you, I'd take it."], ["Leo", "I wish it were that simple. My mom isn't well."], ["Você", "I see. What if you asked them to start later?"], ["Leo", "That could work. It depends on the company, though."], ["Você", "Then ask! If they really want you, they'll wait."]]},
        {tip: "💡 <b>Though</b> no fim da frase = “mas”, “só que”: <b>It depends on the company, though.</b> Soa muito natural."}
      ],
      questions: [
        {type: "choice", kind: "Interprete o diálogo", dialog: [["Você", "If I were you, I'd take it."], ["Leo", "I wish it were that simple. My mom isn't well."]],
         prompt: "Por que o Leo está em dúvida?", options: ["Por causa da saúde da mãe", "Porque o salário é baixo", "Porque não gosta de Dublin"], answer: 0,
         explain: "<b>My mom isn't well</b> = minha mãe não está bem."},
        {type: "choice", kind: "Interprete o diálogo", dialog: [["Leo", "It depends on the company, though."]],
         prompt: "Aqui, “though” quer dizer", options: ["só que / mas", "através", "pensamento"], answer: 0,
         explain: "<b>Though</b> (mas) não é <i>through</i> (através) nem <i>thought</i> (pensamento)."},
        {type: "choice", kind: "Continue a conversa", dialog: [["Leo", "I'm scared of making the wrong choice."]],
         prompt: "O que um bom amigo diria?", options: ["Whatever you decide, I'll support you.", "If you were me, you'll be scared.", "I wish you a wrong choice."], answer: 0,
         explain: "<b>Whatever you decide</b> = o que quer que você decida."},
        {type: "build", kind: "Construa a resposta", dialog: [["Leo", "I can't start in January."]],
         prompt: "Sugira: “E se você pedisse para começar depois?”", words: ["What", "if", "you", "asked", "to", "start", "later?", "ask", "after"],
         answer: "What if you asked to start later?",
         explain: "<b>What if</b> + passado: <b>asked</b>. “Mais tarde” = <b>later</b>."}
      ]
    }
  ]
};
