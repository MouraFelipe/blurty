/* =========================================================
   BLOCO 4 — TRAVEL TALK (Intermediário)
   Mesmo formato do Bloco 1 (ver src/block1.js).
   ========================================================= */
const BLOCK4 = {
  id: "b4", title: "Travel Talk", pt: "Aeroporto, hotel e imprevistos", level: "Intermediário", emoji: "✈️",
  goal: "Se virar no aeroporto, no hotel e quando algo dá errado na viagem.",
  doneMsg: "Agora você consegue fazer check-in, passar pela imigração, se hospedar no hotel e resolver imprevistos de viagem em inglês.",
  phases: [
    {
      id: "b4p1", title: "At the Airport", pt: "No aeroporto", emoji: "🛫",
      goal: "Fazer o check-in e despachar a bagagem",
      reading: [
        {say: ["@", "Pack your bags! Our first stop is the airport."], pt: "Arrume as malas! A primeira parada é o aeroporto."},
        {dialog: [["Agent", "Can I see your passport, please?"], ["Leo", "Sure, here you go."], ["Agent", "Are you checking any bags?"], ["Leo", "Just one. Can I get a window seat?"]]},
        {ex: "I'd like to check in, please.", pt: "Eu queria fazer o check-in, por favor."},
        {ex: "I have one bag to check.", pt: "Tenho uma mala para despachar."},
        {ex: "This is my carry-on.", pt: "Esta é a minha bagagem de mão."},
        {ex: "Can I get a window seat?", pt: "Pode me dar um assento na janela?"},
        {ex: "Which gate is it?", pt: "Qual é o portão?"},
        {tip: "💡 <b>Check a bag</b> = despachar a mala. <b>Carry-on</b> = bagagem de mão. Assento no corredor é <b>aisle seat</b> (o “s” não se pronuncia: “ail”)."},
        {tip: "🇬🇧 No Reino Unido, bagagem é mais <b>luggage</b> e bagagem de mão, <b>hand luggage</b>. Nos EUA: <i>baggage</i> / <i>carry-on</i>."}
      ],
      questions: [
        {type: "choice", kind: "Tradução", prompt: "Como se diz “Tenho uma mala para despachar.”?",
         options: ["I have one bag to check.", "I have one bag to dispatch.", "I have one luggage to send."], answer: 0,
         explain: "<b>Check a bag</b> = despachar. <i>Dispatch</i> não se usa no aeroporto e <i>luggage</i> não tem plural (“one luggage” está errado)."},
        {type: "choice", kind: "Responda na conversa", dialog: [["Agent", "Window or aisle?"]],
         prompt: "Você quer ficar no corredor. O que responde?",
         options: ["Aisle, please.", "Corridor, please.", "Hall seat, please."], answer: 0,
         explain: "No avião, corredor é <b>aisle</b>. <i>Corridor</i> e <i>hall</i> são corredores de prédio."},
        {type: "build", kind: "Monte a frase", situation: "Você não sabe para onde ir depois do check-in.",
         prompt: "Monte: “Qual é o portão?”", words: ["Which", "gate", "is", "it?", "door", "port"],
         answer: "Which gate is it?",
         explain: "No aeroporto, portão de embarque é <b>gate</b>. <i>Door</i> é porta e <i>port</i> é porto."}
      ]
    },
    {
      id: "b4p2", title: "Passport Control", pt: "Imigração", emoji: "🛂",
      goal: "Responder às perguntas da imigração",
      reading: [
        {say: ["@", "Now the scary part: immigration. Relax, the questions are always the same!"], pt: "Agora a parte que assusta: a imigração. Relaxa, as perguntas são sempre as mesmas!"},
        {dialog: [["Officer", "What's the purpose of your visit?"], ["Maya", "I'm here on vacation."], ["Officer", "How long are you staying?"], ["Maya", "Two weeks."], ["Officer", "Where are you staying?"], ["Maya", "At a hotel downtown."]]},
        {ex: "I'm here on vacation.", pt: "Estou aqui de férias."},
        {ex: "I'm here on business.", pt: "Estou aqui a trabalho."},
        {ex: "I'm staying for ten days.", pt: "Vou ficar dez dias."},
        {ex: "I'm staying at a hotel.", pt: "Vou ficar num hotel."},
        {tip: "💡 Responda curto e direto. <b>Purpose of your visit</b> = motivo da viagem. Repare: <i>on</i> vacation, <i>on</i> business."},
        {tip: "🇬🇧 No Reino Unido, férias é <b>holiday</b>: <i>I'm here on holiday.</i>"}
      ],
      questions: [
        {type: "choice", kind: "Responda na conversa", dialog: [["Officer", "What's the purpose of your visit?"]],
         prompt: "Você vai a trabalho. O que responde?",
         options: ["I'm here on business.", "I'm here for work trip.", "I'm here in business."], answer: 0,
         explain: "<b>On business</b> = a trabalho. Igual a <b>on vacation</b> (de férias)."},
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "I'm staying ___ two weeks.",
         options: ["for", "during", "since"], answer: 0,
         explain: "Para dizer quanto tempo, use <b>for</b>: <i>for two weeks</i>. <i>Since</i> é “desde”."},
        {type: "match", kind: "Associe", prompt: "Ligue cada pergunta à resposta",
         pairs: [["How long are you staying?", "Ten days."], ["Where are you staying?", "At a hotel."], ["Purpose of your visit?", "Vacation."], ["First time here?", "Yes, it is."]],
         explain: "Essas são as perguntas clássicas da imigração. Respostas curtas são as melhores."}
      ]
    },
    {
      id: "b4p3", title: "Hotel Check-in", pt: "No hotel", emoji: "🏨",
      goal: "Fazer o check-in e pedir coisas no hotel",
      reading: [
        {say: ["@", "We made it to the hotel! Time to check in."], pt: "Chegamos ao hotel! Hora do check-in."},
        {dialog: [["Receptionist", "Welcome! Do you have a reservation?"], ["Leo", "Yes, I have a reservation under Leo Silva."], ["Receptionist", "Great. Here's your key card. You're in room 512."], ["Leo", "Thanks! What time is breakfast?"]]},
        {ex: "I have a reservation under Silva.", pt: "Tenho uma reserva no nome de Silva."},
        {ex: "What's the Wi-Fi password?", pt: "Qual é a senha do Wi-Fi?"},
        {ex: "What time is breakfast?", pt: "A que horas é o café da manhã?"},
        {ex: "What time is check-out?", pt: "Até que horas é o check-out?"},
        {ex: "Could I get an extra towel?", pt: "Pode me dar uma toalha a mais?"},
        {tip: "💡 Reserva <b>no nome de</b> alguém é <b>under</b> + nome. E quarto 512 se fala <i>five twelve</i>, não <i>five hundred twelve</i>."}
      ],
      questions: [
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "I have a reservation ___ Moura.",
         options: ["under", "in name", "on the name"], answer: 0,
         explain: "<b>A reservation under…</b> = uma reserva no nome de…"},
        {type: "build", kind: "Monte a frase", situation: "Você quer saber a senha da internet.",
         prompt: "Monte: “Qual é a senha do Wi-Fi?”", words: ["What's", "the", "Wi-Fi", "password?", "pass", "key"],
         answer: "What's the Wi-Fi password?",
         explain: "<b>Password</b> = senha. Pergunta que todo hóspede faz!"},
        {type: "choice", kind: "Interprete", dialog: [["Receptionist", "You're in room five twelve. Breakfast is from seven to ten."]],
         prompt: "O que a recepcionista disse?",
         options: ["Quarto 512; café da manhã das 7h às 10h", "Quarto 5012; café da manhã às 7h10", "Quarto 512; check-out das 7h às 10h"], answer: 0,
         explain: "<b>Five twelve</b> = 512 (número de quarto se fala em partes). <b>From seven to ten</b> = das 7 às 10."}
      ]
    },
    {
      id: "b4p4", title: "Travel Problems", pt: "Imprevistos", emoji: "🧳",
      goal: "Explicar um problema e pedir ajuda na viagem",
      reading: [
        {say: ["@", "Uh-oh… things don't always go as planned. Let's learn to fix them!"], pt: "Ih… nem sempre as coisas saem como o planejado. Vamos aprender a resolver!"},
        {ex: "My flight was canceled.", pt: "Meu voo foi cancelado."},
        {ex: "My flight is delayed.", pt: "Meu voo está atrasado."},
        {ex: "I missed my connection.", pt: "Perdi a minha conexão."},
        {ex: "My bag didn't arrive.", pt: "Minha mala não chegou."},
        {ex: "The air conditioning isn't working.", pt: "O ar-condicionado não está funcionando."},
        {ex: "Could you help me, please?", pt: "Você poderia me ajudar, por favor?"},
        {tip: "💡 Voo atrasado é <b>delayed</b>. Cuidado: <i>late</i> serve para pessoas (<i>I'm late</i>). E <b>miss</b> = perder (voo, ônibus, conexão)."},
        {tip: "💡 Para algo que quebrou: <b>… isn't working</b> ou <b>… doesn't work</b>. Funciona para quase tudo!"}
      ],
      questions: [
        {type: "choice", kind: "Tradução", prompt: "Como se diz “Meu voo está atrasado.”?",
         options: ["My flight is delayed.", "My flight is lated.", "My flight is behind time."], answer: 0,
         explain: "Voo, trem e ônibus atrasados são <b>delayed</b>."},
        {type: "choice", kind: "Situação", situation: "Seu primeiro voo atrasou e você chegou depois que o segundo já tinha saído.",
         prompt: "O que você diz no balcão?",
         options: ["I missed my connection.", "I lost my connection.", "I forgot my connection."], answer: 0,
         explain: "Perder voo ou conexão é <b>miss</b>. <i>Lose</i> é perder um objeto (<i>I lost my phone</i>)."},
        {type: "build", kind: "Monte a frase", situation: "Você está no quarto e está muito calor.",
         prompt: "Monte: “O ar-condicionado não está funcionando.”", words: ["The", "air", "conditioning", "isn't", "working.", "functioning", "no"],
         answer: "The air conditioning isn't working.",
         explain: "<b>… isn't working</b> = não está funcionando. Também se diz <b>AC</b>: <i>The AC isn't working.</i>"}
      ]
    },
    {
      id: "b4p5", title: "Let's Talk!", pt: "Vamos conversar!", emoji: "💬",
      goal: "Resolver um problema de bagagem do começo ao fim",
      reading: [
        {say: ["@", "You just landed in Toronto… but your bag is missing. Let's sort it out!"], pt: "Você acabou de pousar em Toronto… mas a sua mala sumiu. Vamos resolver!"},
        {dialog: [["Você", "Excuse me, my bag didn't arrive."], ["Agent", "I'm sorry to hear that. Can I see your baggage tag?"], ["Você", "Sure, here it is."], ["Agent", "It's still in Chicago. It'll be here tomorrow morning."], ["Você", "Can you send it to my hotel?"], ["Agent", "Of course. Just fill out this form."], ["Você", "Great, thanks for your help!"]]},
        {tip: "💡 <b>Baggage tag</b> = etiqueta da mala. <b>Fill out a form</b> = preencher um formulário. <b>I'm sorry to hear that</b> = sinto muito (por uma notícia ruim)."}
      ],
      questions: [
        {type: "choice", kind: "Interprete o diálogo", dialog: [["Agent", "It's still in Chicago. It'll be here tomorrow morning."]],
         prompt: "Onde está a mala e quando chega?", options: ["Em Chicago; chega amanhã de manhã", "Em Toronto; chega hoje à noite", "Perdida; não vai chegar"], answer: 0,
         explain: "<b>Still</b> = ainda. <b>Tomorrow morning</b> = amanhã de manhã."},
        {type: "choice", kind: "Continue a conversa", dialog: [["Agent", "Just fill out this form."]],
         prompt: "O que significa “fill out this form”?", options: ["Preencha este formulário", "Assine este papel", "Leve esta forma"], answer: 0,
         explain: "<b>Fill out</b> = preencher. <b>Form</b> = formulário."},
        {type: "build", kind: "Construa a resposta", dialog: [["Agent", "It'll be here tomorrow morning."]],
         prompt: "Peça: “Você pode mandar para o meu hotel?”", words: ["Can", "you", "send", "it", "to", "my", "hotel?", "for", "me"],
         answer: "Can you send it to my hotel?",
         explain: "<b>Can you…?</b> para pedir. <b>Send it to</b> = mandar para."}
      ]
    }
  ]
};
