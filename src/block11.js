/* =========================================================
   BLOCO 11 — DID YOU HEAR? (Independente · B2)
   Voz passiva, discurso indireto, dedução e orações relativas. Mesmo formato do Bloco 1.
   ========================================================= */
const BLOCK11 = {
  id: "b11", title: "Did You Hear?", pt: "Notícias, recados e suposições", level: "Independente · B2", emoji: "📰",
  goal: "Comentar notícias, contar o que alguém disse e fazer suposições com o grau certo de certeza.",
  doneMsg: "Agora você consegue comentar notícias, repassar o que alguém disse e fazer suposições sem afirmar o que não sabe em inglês.",
  phases: [
    {
      id: "b11p1", title: "In the News", pt: "Nas notícias", emoji: "🗞️",
      goal: "Entender e comentar o que aconteceu, sem precisar dizer quem fez",
      reading: [
        {say: ["@", "Breaking news: a cookie has been stolen. Nobody suspects me!"], pt: "Urgente: um biscoito foi roubado. Ninguém suspeita de mim!"},
        {ex: "The bridge was built in 1950.", pt: "A ponte foi construída em 1950."},
        {ex: "Two people were rescued last night.", pt: "Duas pessoas foram resgatadas ontem à noite."},
        {ex: "The road is being repaired.", pt: "A estrada está sendo consertada."},
        {ex: "The show has been canceled.", pt: "O show foi cancelado."},
        {ex: "The results will be announced tomorrow.", pt: "Os resultados serão anunciados amanhã."},
        {tip: "💡 Quando o importante é <b>o que</b> aconteceu, e não quem fez, o inglês usa <b>to be + 3ª forma</b>. O tempo fica no <b>to be</b>: <b>is, was, has been, will be</b>."},
        {tip: "💡 Manchetes cortam o <i>to be</i>: <b>Man rescued from river</b> = um homem foi resgatado do rio."}
      ],
      questions: [
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "The painting ___ from the museum last night.",
         options: ["was stolen", "stole", "has stolen"], answer: 0,
         explain: "O quadro não roubou nada, ele <b>foi roubado</b>: <b>was stolen</b>."},
        {type: "choice", kind: "Interprete", situation: "Manchete: “School closed after storm”.",
         prompt: "O que aconteceu?", options: ["A escola foi fechada depois da tempestade", "A escola causou a tempestade", "A escola fechou a porta antes da chuva"], answer: 0,
         explain: "A manchete corta o <i>was</i>: <b>School (was) closed after storm</b>."},
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "Please use the stairs. The elevator ___ right now.",
         options: ["is being fixed", "is fixing", "has fixed"], answer: 0,
         explain: "Está sendo consertado agora: <b>is being</b> + 3ª forma."},
        {type: "build", kind: "Monte a frase", situation: "Você avisa um amigo sobre o jogo.",
         prompt: "Monte: “O jogo foi adiado por causa da chuva.”", words: ["The", "game", "has", "been", "postponed", "because", "of", "the", "rain.", "postpone", "have"],
         answer: "The game has been postponed because of the rain.",
         explain: "Notícia recente: <b>has been postponed</b>. Antes de substantivo: <b>because of</b>."}
      ]
    },
    {
      id: "b11p2", title: "He Said, She Said", pt: "Ele disse, ela disse", emoji: "🗨️",
      goal: "Contar o que outra pessoa falou",
      reading: [
        {say: ["@", "Leo told me he was going to call you. Did he?"], pt: "O Leo me disse que ia te ligar. Ele ligou?"},
        {dialog: [["Maya", "I'm tired. I'll call you tomorrow."], ["Você", "Maya said she was tired. She said she would call me the next day."]]},
        {ex: "She said she was busy.", pt: "Ela disse que estava ocupada."},
        {ex: "He told me he had lost his keys.", pt: "Ele me disse que tinha perdido as chaves."},
        {ex: "They asked me where I worked.", pt: "Eles me perguntaram onde eu trabalhava."},
        {ex: "She asked if I could help.", pt: "Ela perguntou se eu podia ajudar."},
        {tip: "💡 Ao repassar, o verbo dá um passo para trás: <b>am → was</b>, <b>will → would</b>, <b>can → could</b>, <b>lost → had lost</b>."},
        {tip: "💡 <b>Say</b> não leva pessoa direto: <b>She said that…</b> <b>Tell</b> precisa dela: <b>She told me that…</b> Nunca <i>she said me</i>."}
      ],
      questions: [
        {type: "choice", kind: "Encontre o erro", prompt: "Qual frase está correta?",
         options: ["He told me he was sick.", "He said me he was sick.", "He told he was sick."], answer: 0,
         explain: "<b>Tell</b> + pessoa: <b>told me</b>. <b>Say</b> sem pessoa: <i>he said he was sick</i>."},
        {type: "choice", kind: "Situação", situation: "O Leo disse: “I can't come.” Você conta para a Maya no dia seguinte.",
         prompt: "O que você diz?", options: ["Leo said he couldn't come.", "Leo said he can't to come.", "Leo told he couldn't come."], answer: 0,
         explain: "Um passo para trás: <b>can't → couldn't</b>."},
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "She asked me where ___.",
         options: ["I lived", "did I live", "do I live"], answer: 0,
         explain: "Pergunta repassada volta à ordem normal, sem <i>do/did</i>: <b>where I lived</b>."},
        {type: "build", kind: "Monte a frase", situation: "Seu chefe disse ontem: “I will send the file.”",
         prompt: "Monte: “Ele disse que mandaria o arquivo.”", words: ["He", "said", "he", "would", "send", "the", "file.", "told", "will"],
         answer: "He said he would send the file.",
         explain: "<b>Will → would</b>. Sem pessoa depois, use <b>said</b>."}
      ]
    },
    {
      id: "b11p3", title: "It Must Be…", pt: "Deve ser…", emoji: "🔍",
      goal: "Fazer suposições sem afirmar demais",
      reading: [
        {say: ["@", "The lights are off. They must be asleep. Shhh!"], pt: "As luzes estão apagadas. Devem estar dormindo. Shhh!"},
        {ex: "He must be at work.", pt: "Ele deve estar no trabalho."},
        {ex: "That can't be right.", pt: "Isso não pode estar certo."},
        {ex: "She might have forgotten.", pt: "Talvez ela tenha esquecido."},
        {ex: "They must have left early.", pt: "Eles devem ter saído cedo."},
        {ex: "Apparently, they broke up.", pt: "Pelo que parece, eles terminaram."},
        {tip: "💡 Quase certeza de que sim: <b>must</b>. Quase certeza de que não: <b>can't</b> (e não <i>mustn't</i>). Dúvida: <b>might</b>."},
        {tip: "💡 Sobre o passado, some <b>have</b> + 3ª forma: <b>must have left, can't have seen, might have forgotten</b>."}
      ],
      questions: [
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "He just ate two pizzas. He ___ be hungry!",
         options: ["can't", "must", "mustn't"], answer: 0,
         explain: "Dedução negativa: <b>can't</b>. <i>Mustn't</i> é proibição."},
        {type: "choice", kind: "Interprete", dialog: [["Maya", "Leo isn't answering. He might have left his phone at home."]],
         prompt: "O que a Maya acha?", options: ["Que talvez ele tenha esquecido o celular em casa", "Que ele com certeza está em casa", "Que ele perdeu o celular na rua"], answer: 0,
         explain: "<b>Might have left</b> = pode ter deixado. É só uma possibilidade."},
        {type: "choice", kind: "Situação", situation: "O chão está todo molhado de manhã. Você não viu a chuva, mas tem quase certeza.",
         prompt: "O que você diz?", options: ["It must have rained last night.", "It must rain last night.", "It should rained last night."], answer: 0,
         explain: "Quase certeza sobre o passado: <b>must have</b> + 3ª forma."},
        {type: "build", kind: "Construa a resposta", dialog: [["Leo", "I think I saw Maya at the mall."]],
         prompt: "Ela está viajando. Responda: “Não pode ter sido ela.”", words: ["It", "can't", "have", "been", "her.", "mustn't", "she", "be"],
         answer: "It can't have been her.",
         explain: "Impossível no passado: <b>can't have been</b>."}
      ]
    },
    {
      id: "b11p4", title: "Is It True?", pt: "Será que é verdade?", emoji: "🕵️",
      goal: "Questionar uma informação e explicar de onde ela veio",
      reading: [
        {say: ["@", "I read it online, so it must be true. Wait… must it?"], pt: "Li na internet, então deve ser verdade. Espera… deve?"},
        {ex: "Where did you hear that?", pt: "Onde você ouviu isso?"},
        {ex: "It turned out to be fake.", pt: "No fim, era falso."},
        {ex: "The site that posted it isn't reliable.", pt: "O site que postou isso não é confiável."},
        {ex: "According to the report, prices went up.", pt: "Segundo o relatório, os preços subiram."},
        {ex: "I'd take that with caution.", pt: "Eu teria cautela com isso."},
        {tip: "💡 <b>Turn out</b> = no fim das contas, revelar-se. <b>According to</b> + fonte: nunca <i>according to me</i>; para você, use <b>in my opinion</b>."},
        {tip: "💡 <b>Actually</b> = na verdade, e não “atualmente”. Atualmente é <b>currently</b> ou <b>nowadays</b>."}
      ],
      questions: [
        {type: "choice", kind: "Tradução", prompt: "O que quer dizer “Actually, that's not true.”?",
         options: ["Na verdade, isso não é verdade.", "Atualmente, isso não é verdade.", "Ativamente, isso não é verdade."], answer: 0,
         explain: "<b>Actually</b> é falso amigo: quer dizer “na verdade”."},
        {type: "choice", kind: "Complete a frase", prompt: "Complete a frase", sentence: "Everyone shared the photo, but it ___ to be fake.",
         options: ["turned out", "turned off", "turned up at"], answer: 0,
         explain: "<b>Turned out to be</b> = no fim, revelou-se."},
        {type: "match", kind: "Associe", prompt: "Cuidado com os falsos amigos! Ligue ao significado",
         pairs: [["actually", "na verdade"], ["currently", "atualmente"], ["pretend", "fingir"], ["eventually", "no fim das contas"]],
         explain: "<b>Pretend</b> não é “pretender” (<i>intend</i>). <b>Eventually</b> não é “eventualmente” (<i>occasionally</i>)."},
        {type: "build", kind: "Monte a frase", situation: "Você cita a fonte de uma informação.",
         prompt: "Monte: “Segundo o jornal, a fábrica vai fechar.”", words: ["According", "to", "the", "newspaper,", "the", "factory", "will", "close.", "Second", "of"],
         answer: "According to the newspaper, the factory will close.",
         explain: "“Segundo” (conforme) = <b>according to</b>. <i>Second</i> é o número."}
      ]
    },
    {
      id: "b11p5", title: "Let's Talk!", pt: "Vamos conversar!", emoji: "💬",
      goal: "Conversar sobre uma notícia, com cuidado antes de acreditar",
      reading: [
        {say: ["@", "Maya has big news. But is it true?"], pt: "A Maya tem uma notícia bombástica. Mas será que é verdade?"},
        {dialog: [["Maya", "Did you hear? The old cinema is going to be demolished!"], ["Você", "Really? Where did you hear that?"], ["Maya", "Leo told me he had seen it online."], ["Você", "He might have misunderstood. I read that it was being restored."], ["Maya", "Oh! So it was just a rumor?"], ["Você", "It must have been. According to the city's website, it will be reopened in March."]]},
        {tip: "💡 Veja como duvidar sem ofender: <b>Where did you hear that?</b>, <b>He might have misunderstood</b> e só então a fonte: <b>According to…</b>"}
      ],
      questions: [
        {type: "choice", kind: "Interprete o diálogo", dialog: [["Maya", "The old cinema is going to be demolished!"], ["Você", "I read that it was being restored."]],
         prompt: "Qual é a diferença entre as duas versões?", options: ["Uma diz que vão derrubar, a outra que estão restaurando", "As duas dizem que o cinema fechou para sempre", "Uma fala do cinema e a outra do restaurante"], answer: 0,
         explain: "<b>Demolished</b> = demolido. <b>Being restored</b> = sendo restaurado."},
        {type: "choice", kind: "Interprete o diálogo", dialog: [["Você", "According to the city's website, it will be reopened in March."]],
         prompt: "O que dá para concluir?", options: ["O cinema está fechado agora", "O cinema nunca fechou", "O cinema abriu em março passado"], answer: 0,
         explain: "Se <b>will be reopened</b> (será reaberto), hoje ainda está fechado."},
        {type: "choice", kind: "Continue a conversa", dialog: [["Maya", "Leo told me the mayor had resigned!"]],
         prompt: "Você quer checar sem ofender. O que diz?", options: ["Really? Where did he hear that?", "Leo always lies.", "Really? Where he heard that?"], answer: 0,
         explain: "Pergunta com <b>did</b>: <b>Where did he hear that?</b> Curiosidade, sem acusar."},
        {type: "build", kind: "Construa a resposta", dialog: [["Maya", "But Leo sounded so sure!"]],
         prompt: "Responda: “Ele deve ter lido um site falso.”", words: ["He", "must", "have", "read", "a", "fake", "website.", "reads", "had"],
         answer: "He must have read a fake website.",
         explain: "<b>Must have</b> + 3ª forma. <b>Read</b> no particípio se escreve igual, mas soa “réd”."}
      ]
    }
  ]
};
