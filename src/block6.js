/* =========================================================
   BLOCO 6 — AT WORK (Intermediário)
   Mesmo formato do Bloco 1 (ver src/block1.js).
   ========================================================= */
const BLOCK6 = {
  id: "b6", title: "At Work", pt: "Trabalho, reuniões e ligações", level: "Intermediário", emoji: "💼",
  goal: "Falar do seu trabalho, participar de reuniões, ligar e escrever mensagens profissionais.",
  doneMsg: "Agora você consegue falar do seu trabalho, se virar numa reunião e numa ligação e escrever mensagens profissionais em inglês.",
  phases: [
    {
      id: "b6p1", title: "My Job", pt: "Meu trabalho", emoji: "🧑‍💻",
      goal: "Dizer o que você faz e onde trabalha",
      reading: [
        {say: ["@", "So… what do you do? Let's talk about work!"], pt: "E aí… o que você faz? Vamos falar de trabalho!"},
        {dialog: [["Maya", "So, what do you do?"], ["Leo", "I'm a software tester. I work for a tech company."], ["Maya", "Cool! Do you work from home?"], ["Leo", "Yes, I work remotely most days."]]},
        {ex: "What do you do?", pt: "O que você faz? (qual a sua profissão)"},
        {ex: "I'm a nurse.", pt: "Sou enfermeiro(a)."},
        {ex: "I work for a big company.", pt: "Trabalho numa empresa grande."},
        {ex: "I work from home.", pt: "Trabalho de casa."},
        {ex: "I'm in charge of the tests.", pt: "Sou responsável pelos testes."},
        {tip: "💡 <b>What do you do?</b> é a pergunta natural sobre profissão. Na resposta, não esqueça o <b>a/an</b>: <i>I'm <b>a</b> nurse</i>, <i>I'm <b>an</b> engineer</i>."},
        {tip: "💡 <b>Work for</b> + empresa (<i>I work for Google</i>). <b>Work in</b> + área (<i>I work in sales</i>)."}
      ],
      questions: [
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "I'm ___ engineer.",
         options: ["an", "a", "—"], answer: 0,
         explain: "Profissão sempre com artigo. Antes de som de vogal, <b>an</b>: <i>an engineer</i>, <i>an architect</i>."},
        {type: "choice", kind: "Responda na conversa", dialog: [["Maya", "What do you do?"]],
         prompt: "Qual resposta faz sentido?",
         options: ["I'm a teacher. I work at a school.", "I do my homework.", "I'm doing fine, thanks."], answer: 0,
         explain: "<b>What do you do?</b> pergunta a profissão, não o que você está fazendo agora."},
        {type: "build", kind: "Monte a frase", situation: "Alguém pergunta se você vai ao escritório.",
         prompt: "Monte: “Eu trabalho de casa.”", words: ["I", "work", "from", "home.", "of", "in", "house"],
         answer: "I work from home.",
         explain: "<b>Work from home</b> = trabalhar de casa (home office). <i>Home office</i> em inglês é o cômodo, o escritório da casa."}
      ]
    },
    {
      id: "b6p2", title: "In a Meeting", pt: "Na reunião", emoji: "📊",
      goal: "Dar opinião, pedir para repetir e combinar próximos passos",
      reading: [
        {say: ["@", "Meeting time! Here's how to join the conversation without panic."], pt: "Hora da reunião! Veja como entrar na conversa sem pânico."},
        {ex: "Sorry, could you repeat that?", pt: "Desculpe, poderia repetir?"},
        {ex: "Can I add something?", pt: "Posso acrescentar uma coisa?"},
        {ex: "I'll get back to you on that.", pt: "Vou ver isso e te dou um retorno."},
        {ex: "Let's move on to the next topic.", pt: "Vamos passar para o próximo assunto."},
        {ex: "What are the next steps?", pt: "Quais são os próximos passos?"},
        {tip: "💡 Não entendeu? Sem vergonha: <b>Sorry, could you repeat that?</b> ou <b>Could you say that again?</b> Nativos fazem isso o tempo todo."},
        {tip: "💡 <b>I'll get back to you</b> = vou te dar um retorno depois. Salva vidas quando você não sabe a resposta na hora!"}
      ],
      questions: [
        {type: "choice", kind: "Situação", situation: "Seu colega falou rápido demais e você não entendeu.",
         prompt: "O que você diz?",
         options: ["Sorry, could you repeat that?", "What? Speak again.", "Sorry, could you return that?"], answer: 0,
         explain: "<b>Could you repeat that?</b> é educado e natural. <i>Return</i> = devolver."},
        {type: "choice", kind: "Interprete", dialog: [["Manager", "I don't have the numbers now. I'll get back to you on that."]],
         prompt: "O que o gerente quis dizer?",
         options: ["Que vai ver isso e responder depois", "Que vai voltar para a sala", "Que não quer falar disso"], answer: 0,
         explain: "<b>I'll get back to you</b> = vou te dar um retorno depois."},
        {type: "match", kind: "Associe", prompt: "Ligue cada expressão ao significado",
         pairs: [["next steps", "próximos passos"], ["deadline", "prazo"], ["move on", "seguir em frente"], ["meeting", "reunião"]],
         explain: "Vocabulário que aparece em toda reunião. <b>Deadline</b> é o prazo final."}
      ]
    },
    {
      id: "b6p3", title: "On the Phone", pt: "No telefone", emoji: "📞",
      goal: "Atender, ligar e deixar recado",
      reading: [
        {say: ["@", "Phone calls are harder: no gestures! Let's practice."], pt: "Ligações são mais difíceis: sem gestos! Vamos praticar."},
        {dialog: [["Você", "Hi, this is Felipe from Sunny Foods. Can I speak to Ms. Brown?"], ["Receptionist", "I'm afraid she's not available. Can I take a message?"], ["Você", "Yes, please ask her to call me back."]]},
        {ex: "Hi, this is Ana from Bluebank.", pt: "Oi, aqui é a Ana, da Bluebank."},
        {ex: "Can I speak to Mr. Lee?", pt: "Posso falar com o Sr. Lee?"},
        {ex: "Hold on a second.", pt: "Só um segundo. / Aguarde um instante."},
        {ex: "Can I take a message?", pt: "Quer deixar recado?"},
        {ex: "Could you ask him to call me back?", pt: "Pode pedir para ele me ligar de volta?"},
        {tip: "💡 Ao telefone, você se apresenta com <b>This is…</b>, não com <i>I am…</i> E <b>call back</b> = ligar de volta."},
        {tip: "💡 <b>I'm afraid…</b> aqui não é medo: é um jeito educado de dar notícia ruim (“infelizmente…”)."}
      ],
      questions: [
        {type: "choice", kind: "Tradução", prompt: "Ao telefone, como se diz “Aqui é a Maya.”?",
         options: ["Hi, this is Maya.", "Hi, I'm being Maya.", "Hi, here is Maya."], answer: 0,
         explain: "No telefone, use <b>This is…</b> para dizer quem está falando."},
        {type: "choice", kind: "Interprete", dialog: [["Receptionist", "I'm afraid he's in a meeting. Can I take a message?"]],
         prompt: "O que a recepcionista disse?",
         options: ["Que infelizmente ele está em reunião e perguntou se você quer deixar recado", "Que ela está com medo da reunião", "Que ele vai te ligar agora"], answer: 0,
         explain: "<b>I'm afraid…</b> = infelizmente… <b>Take a message</b> = anotar um recado."},
        {type: "build", kind: "Monte a frase", situation: "A pessoa não pode atender agora.",
         prompt: "Monte: “Pode pedir para ela me ligar de volta?”", words: ["Could", "you", "ask", "her", "to", "call", "me", "back?", "return", "she"],
         answer: "Could you ask her to call me back?",
         explain: "<b>Ask someone to…</b> = pedir para alguém… <b>Call me back</b> = me ligar de volta."}
      ]
    },
    {
      id: "b6p4", title: "Work Messages", pt: "Mensagens de trabalho", emoji: "✉️",
      goal: "Escrever e-mails e mensagens profissionais",
      reading: [
        {say: ["@", "Let's write like a pro: emails and chat messages at work."], pt: "Vamos escrever como profissional: e-mails e mensagens no trabalho."},
        {ex: "Hi team, quick update:", pt: "Oi, pessoal, uma atualização rápida:"},
        {ex: "Please find the file attached.", pt: "Segue o arquivo em anexo."},
        {ex: "Just following up on this.", pt: "Só retomando este assunto. (para cobrar uma resposta)"},
        {ex: "Let me know if you have any questions.", pt: "Qualquer dúvida, me avise."},
        {ex: "Best regards,", pt: "Atenciosamente,"},
        {tip: "💡 Para cobrar alguém sem ser chato: <b>Just following up on this.</b> E para fechar: <b>Let me know if you have any questions.</b>"},
        {tip: "💡 <b>ASAP</b> = <i>as soon as possible</i> (o quanto antes). <b>FYI</b> = <i>for your information</i> (para sua informação)."}
      ],
      questions: [
        {type: "choice", kind: "Situação", situation: "Você mandou um e-mail há 3 dias e ninguém respondeu.",
         prompt: "Como você cobra de forma educada?",
         options: ["Hi Tom, just following up on this.", "Tom, answer me now.", "Hi Tom, why you not answer?"], answer: 0,
         explain: "<b>Just following up on this</b> é o jeito profissional e gentil de cobrar uma resposta."},
        {type: "match", kind: "Associe", prompt: "Ligue cada sigla ao significado",
         pairs: [["ASAP", "o quanto antes"], ["FYI", "para sua informação"], ["attached", "em anexo"], ["regards", "atenciosamente"]],
         explain: "Siglas e palavras que aparecem em quase todo e-mail de trabalho."},
        {type: "build", kind: "Monte a frase", situation: "Você está terminando um e-mail com um relatório.",
         prompt: "Monte: “Qualquer dúvida, me avise.”", words: ["Let", "me", "know", "if", "you", "have", "any", "questions.", "doubts", "some"],
         answer: "Let me know if you have any questions.",
         explain: "<b>Let me know</b> = me avise. Em inglês, “dúvida” num e-mail é <b>question</b>; <i>doubt</i> soa como desconfiança."}
      ]
    },
    {
      id: "b6p5", title: "Let's Talk!", pt: "Vamos conversar!", emoji: "💬",
      goal: "Participar de uma call de trabalho do começo ao fim",
      reading: [
        {say: ["@", "You're on a video call with your team in London. Ready?"], pt: "Você está numa chamada de vídeo com sua equipe em Londres. Preparado?"},
        {dialog: [["Emma", "Hi everyone! Can you all hear me?"], ["Você", "Yes, loud and clear!"], ["Emma", "Great. How's the new feature going?"], ["Você", "Almost done. I found two bugs, but I'm fixing them."], ["Emma", "Nice! When can we test it?"], ["Você", "By Friday. I'll send you an update tomorrow."], ["Emma", "Perfect. Thanks, everyone!"]]},
        {tip: "💡 <b>Loud and clear</b> = alto e claro (estou ouvindo bem). <b>By Friday</b> = até sexta. <b>You're on mute!</b> = você está no mudo! (frase nº 1 das calls 😄)"}
      ],
      questions: [
        {type: "choice", kind: "Responda na conversa", dialog: [["Emma", "Can you all hear me?"]],
         prompt: "Você está ouvindo bem. O que responde?", options: ["Yes, loud and clear!", "Yes, I'm listening you.", "Yes, I hear clear and loud me."], answer: 0,
         explain: "<b>Loud and clear!</b> é a resposta clássica. (E <i>listen</i> pede <i>to</i>: <i>I'm listening to you</i>.)"},
        {type: "choice", kind: "Interprete o diálogo", dialog: [["Você", "By Friday. I'll send you an update tomorrow."]],
         prompt: "O que foi combinado?", options: ["Pronto até sexta; atualização amanhã", "Pronto amanhã; atualização na sexta", "Reunião na sexta às 10h"], answer: 0,
         explain: "<b>By Friday</b> = até sexta. <b>Update</b> = atualização, notícia de como está indo."},
        {type: "choice", kind: "Situação", situation: "Seu colega está falando, mas ninguém ouve: o microfone dele está desligado.",
         prompt: "O que você diz?", options: ["Tom, you're on mute!", "Tom, you're silent mode!", "Tom, your voice is off!"], answer: 0,
         explain: "<b>You're on mute!</b> = você está no mudo!"}
      ]
    }
  ]
};
