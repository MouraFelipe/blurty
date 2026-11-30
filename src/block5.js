/* =========================================================
   BLOCO 5 — FEELING UNWELL (Intermediário)
   Mesmo formato do Bloco 1 (ver src/block1.js).
   ========================================================= */
const BLOCK5 = {
  id: "b5", title: "Feeling Unwell", pt: "Saúde, farmácia e emergências", level: "Intermediário", emoji: "🩺",
  goal: "Dizer o que está sentindo, comprar remédio e pedir ajuda numa emergência.",
  doneMsg: "Agora você consegue explicar o que está sentindo, se virar na farmácia e no médico e pedir ajuda numa emergência em inglês.",
  phases: [
    {
      id: "b5p1", title: "How Do You Feel?", pt: "Como você está se sentindo?", emoji: "🤒",
      goal: "Dizer que não está bem e o que está sentindo",
      reading: [
        {say: ["@", "Nobody likes being sick, but it's important to know how to say it!"], pt: "Ninguém gosta de ficar doente, mas é importante saber dizer!"},
        {dialog: [["Maya", "You look tired. Are you okay?"], ["Leo", "Not really. I don't feel well."], ["Maya", "What's wrong?"], ["Leo", "I have a headache and a sore throat."]]},
        {ex: "I don't feel well.", pt: "Não estou me sentindo bem."},
        {ex: "I have a headache.", pt: "Estou com dor de cabeça."},
        {ex: "I have a sore throat.", pt: "Estou com dor de garganta."},
        {ex: "I have a fever.", pt: "Estou com febre."},
        {ex: "I have a cold.", pt: "Estou resfriado(a)."},
        {tip: "💡 Em inglês você <b>tem</b> a dor: <b>I have a headache</b>, <i>a stomachache</i>, <i>a toothache</i>. Nada de <i>I'm with</i>!"},
        {tip: "💡 <b>What's wrong?</b> = o que você tem? / o que houve? É a pergunta natural quando alguém parece mal."}
      ],
      questions: [
        {type: "choice", kind: "Tradução", prompt: "Como se diz “Estou com dor de cabeça.”?",
         options: ["I have a headache.", "I'm with headache.", "I have pain of head."], answer: 0,
         explain: "Em inglês, você <b>tem</b> a dor: <b>I have a headache</b>. <i>I'm with…</i> é tradução literal."},
        {type: "match", kind: "Associe", prompt: "Ligue cada palavra ao significado",
         pairs: [["fever", "febre"], ["cold", "resfriado"], ["sore throat", "dor de garganta"], ["stomachache", "dor de barriga"]],
         explain: "Os incômodos mais comuns. Repare que <i>cold</i> também é “frio”: <i>I have a cold</i> = estou resfriado."},
        {type: "choice", kind: "Responda na conversa", dialog: [["Maya", "You look pale. What's wrong?"]],
         prompt: "Qual resposta faz sentido?",
         options: ["I don't feel well. I think I have a fever.", "Nothing wrong, I'm wrong.", "I'm feeling good, thanks God."], answer: 0,
         explain: "<b>I don't feel well</b> = não estou bem. <b>I think I have a fever</b> = acho que estou com febre."}
      ]
    },
    {
      id: "b5p2", title: "At the Pharmacy", pt: "Na farmácia", emoji: "💊",
      goal: "Pedir um remédio e entender como tomar",
      reading: [
        {say: ["@", "Let's go to the pharmacy and get something for that headache."], pt: "Vamos à farmácia comprar algo para essa dor de cabeça."},
        {dialog: [["Pharmacist", "Hi, how can I help?"], ["Leo", "Do you have something for a headache?"], ["Pharmacist", "Sure. Take one pill every eight hours."], ["Leo", "Do I need a prescription?"], ["Pharmacist", "No, you don't."]]},
        {ex: "Do you have something for a cold?", pt: "Você tem algo para resfriado?"},
        {ex: "Do I need a prescription?", pt: "Preciso de receita?"},
        {ex: "Take one pill every eight hours.", pt: "Tome um comprimido a cada oito horas."},
        {ex: "Take it after meals.", pt: "Tome depois das refeições."},
        {tip: "💡 Para pedir remédio sem saber o nome: <b>Do you have something for…?</b> <b>Prescription</b> = receita médica."},
        {tip: "🇬🇧 Nos EUA, farmácia é <b>pharmacy</b> ou <b>drugstore</b>; no Reino Unido, também <b>chemist's</b>. Cuidado: <i>drug</i> também quer dizer droga ilícita, mas <i>drugstore</i> é só farmácia!"}
      ],
      questions: [
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "Do you have something ___ a sore throat?",
         options: ["for", "to", "against of"], answer: 0,
         explain: "<b>Something for…</b> = algo para (um sintoma)."},
        {type: "choice", kind: "Interprete", dialog: [["Pharmacist", "Take two pills every six hours, after meals."]],
         prompt: "Como você deve tomar o remédio?",
         options: ["2 comprimidos a cada 6 horas, depois de comer", "6 comprimidos a cada 2 horas, antes de comer", "2 comprimidos por dia, em jejum"], answer: 0,
         explain: "<b>Every six hours</b> = a cada seis horas. <b>After meals</b> = depois das refeições."},
        {type: "build", kind: "Monte a frase", situation: "Você não sabe se pode comprar o remédio sem receita.",
         prompt: "Monte: “Preciso de receita?”", words: ["Do", "I", "need", "a", "prescription?", "recipe", "receipt"],
         answer: "Do I need a prescription?",
         explain: "Receita médica é <b>prescription</b>. Falsos amigos: <i>recipe</i> é receita de comida e <i>receipt</i> é recibo!"}
      ]
    },
    {
      id: "b5p3", title: "At the Doctor's", pt: "No médico", emoji: "👩‍⚕️",
      goal: "Marcar consulta e explicar há quanto tempo está mal",
      reading: [
        {say: ["@", "If it doesn't get better, it's time to see a doctor."], pt: "Se não melhorar, é hora de ir ao médico."},
        {ex: "I'd like to make an appointment.", pt: "Eu queria marcar uma consulta."},
        {ex: "I've had a cough for three days.", pt: "Estou com tosse há três dias."},
        {ex: "It hurts here.", pt: "Dói aqui."},
        {ex: "I'm allergic to penicillin.", pt: "Sou alérgico(a) à penicilina."},
        {ex: "Is it serious?", pt: "É grave?"},
        {tip: "💡 <b>Appointment</b> = consulta/horário marcado. Para “há três dias”, o inglês usa <b>I've had… for three days</b>, não <i>I have… since three days</i>."},
        {tip: "💡 <b>It hurts</b> = dói. <b>My back hurts</b> = minhas costas doem. Aponte e diga <b>It hurts here</b>."}
      ],
      questions: [
        {type: "choice", kind: "Tradução", prompt: "Como se diz “Estou com tosse há três dias.”?",
         options: ["I've had a cough for three days.", "I have a cough since three days.", "I'm with cough three days ago."], answer: 0,
         explain: "Algo que começou no passado e continua: <b>I've had… for…</b> (há…)."},
        {type: "choice", kind: "Responda na conversa", dialog: [["Receptionist", "Good morning, Dr. Smith's office."]],
         prompt: "Você quer marcar uma consulta. O que diz?",
         options: ["Hi, I'd like to make an appointment.", "Hi, I'd like to mark a consult.", "Hi, I want to book a doctor."], answer: 0,
         explain: "<b>Make an appointment</b> = marcar consulta. <i>Mark a consult</i> é tradução literal e não se usa."},
        {type: "choice", kind: "Situação", situation: "O médico vai receitar um remédio, mas você tem alergia a ibuprofeno.",
         prompt: "O que você avisa?",
         options: ["I'm allergic to ibuprofen.", "I have allergy of ibuprofen.", "Ibuprofen is allergic to me."], answer: 0,
         explain: "<b>I'm allergic to…</b> = sou alérgico a… Sempre com <b>to</b>."}
      ]
    },
    {
      id: "b5p4", title: "Emergency!", pt: "Emergência!", emoji: "🚑",
      goal: "Pedir ajuda numa emergência",
      reading: [
        {say: ["@", "I hope you never need this… but it's good to know!"], pt: "Espero que você nunca precise… mas é bom saber!"},
        {ex: "Help!", pt: "Socorro!"},
        {ex: "Call an ambulance!", pt: "Chame uma ambulância!"},
        {ex: "Is anyone a doctor?", pt: "Alguém aqui é médico?"},
        {ex: "Someone fainted.", pt: "Alguém desmaiou."},
        {ex: "Where's the nearest hospital?", pt: "Onde fica o hospital mais próximo?"},
        {tip: "💡 Nos EUA e no Canadá, o número de emergência é <b>911</b>; no Reino Unido, <b>999</b>; na Europa, <b>112</b>. Diga logo o problema e o local: <i>Someone fainted at…</i>"},
        {tip: "🇬🇧 Pronto-socorro: <b>the ER</b> (<i>emergency room</i>) nos EUA e <b>A&amp;E</b> (<i>accident and emergency</i>) no Reino Unido."}
      ],
      questions: [
        {type: "match", kind: "Associe", prompt: "Ligue cada frase ao significado",
         pairs: [["Help!", "Socorro!"], ["Call an ambulance!", "Chame uma ambulância!"], ["Someone fainted.", "Alguém desmaiou."], ["I'm lost.", "Estou perdido."]],
         explain: "Frases curtas para usar sem pensar. Em emergência, quanto mais direto, melhor."},
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "Where's the ___ hospital?",
         options: ["nearest", "most near", "closer"], answer: 0,
         explain: "<b>The nearest</b> = o mais próximo. (<i>near → nearer → the nearest</i>)"},
        {type: "build", kind: "Monte a frase", situation: "Uma pessoa passou mal no restaurante e você quer saber se tem médico ali.",
         prompt: "Monte: “Alguém aqui é médico?”", words: ["Is", "anyone", "a", "doctor?", "here", "some", "Are"],
         answer: "Is anyone a doctor?",
         explain: "<b>Anyone</b> = alguém (em perguntas). E repare: <b>is</b>, porque <i>anyone</i> vale como singular."}
      ]
    },
    {
      id: "b5p5", title: "Let's Talk!", pt: "Vamos conversar!", emoji: "💬",
      goal: "Explicar o que está sentindo numa consulta do começo ao fim",
      reading: [
        {say: ["@", "You're on a trip in Miami and you wake up sick. Let's go to a clinic."], pt: "Você está viajando em Miami e acorda doente. Vamos a uma clínica."},
        {dialog: [["Doctor", "Hi, what seems to be the problem?"], ["Você", "I have a fever and my throat hurts."], ["Doctor", "How long have you felt like this?"], ["Você", "Since yesterday."], ["Doctor", "Are you allergic to anything?"], ["Você", "No, I'm not."], ["Doctor", "It's just a throat infection. Get some rest and drink lots of water."], ["Você", "Thank you, doctor!"]]},
        {tip: "💡 <b>What seems to be the problem?</b> = qual parece ser o problema? (o jeito educado do médico perguntar). <b>Get some rest</b> = descanse."}
      ],
      questions: [
        {type: "choice", kind: "Interprete o diálogo", dialog: [["Doctor", "It's just a throat infection. Get some rest and drink lots of water."]],
         prompt: "O que o médico recomendou?", options: ["Descansar e beber bastante água", "Ir ao hospital agora", "Tomar um remédio a cada hora"], answer: 0,
         explain: "<b>Get some rest</b> = descanse. <b>Drink lots of water</b> = beba bastante água. <b>Just</b> = só, apenas (nada grave)."},
        {type: "choice", kind: "Responda na conversa", dialog: [["Doctor", "How long have you felt like this?"]],
         prompt: "Você começou a ficar mal ontem. O que responde?", options: ["Since yesterday.", "For yesterday.", "Yesterday ago."], answer: 0,
         explain: "Ponto de início = <b>since</b> (<i>since yesterday</i>, desde ontem). Duração = <b>for</b> (<i>for two days</i>)."},
        {type: "build", kind: "Construa a resposta", dialog: [["Doctor", "What seems to be the problem?"]],
         prompt: "Responda: “Estou com febre e minha garganta dói.”", words: ["I", "have", "a", "fever", "and", "my", "throat", "hurts.", "with", "pain"],
         answer: "I have a fever and my throat hurts.",
         explain: "<b>I have a fever</b> + <b>my throat hurts</b>. Juntando os dois com <b>and</b>, você descreve tudo numa frase."}
      ]
    }
  ]
};
