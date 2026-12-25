/* =========================================================
   MODO PROVA — textos e questões (tudo próprio, em estilo de concurso)
   PV_TEXTS: {id, lv, t:título, x:[parágrafos], q:[[pergunta, "certa|errada|errada|errada", explicação]]}
   PV_GRAM: [nível, tema da Missão (id em missao-data.js), enunciado, "certa|errada|errada|errada", explicação]
   A primeira alternativa é a certa; a tela embaralha. A posição na lista faz parte do id salvo:
   questão nova entra sempre no FIM da lista do nível ou do texto.
   ========================================================= */
const PV_TEXTS = [
  /* ---------- Fácil ---------- */
  {id:"e1", lv:"easy", t:"A New Neighbor", x:[
    "Laura lives in a small apartment with her cat, Milo. Last week, a new neighbor moved in next door. His name is Daniel and he is a music teacher.",
    "Daniel plays the piano every evening. At first, Laura was worried because she wakes up at five to work at a bakery. But his music is soft, and he always stops before nine. Now Milo sits near the wall and listens to every song."], q:[
    ["Why was Laura worried at first?","She has to wake up very early.|She doesn't like cats.|She is afraid of Daniel.|She wants to learn the piano.","Ela acorda às cinco: “she wakes up at five to work at a bakery”."],
    ["What does Daniel do for a living?","He teaches music.|He works at a bakery.|He sells pianos.|He takes care of cats.","“He is a music teacher.”"],
    ["In “he always stops before nine”, the word “he” refers to","Daniel|Milo|Laura|the baker","Quem toca e para antes das nove é o Daniel."],
    ["According to the text, Milo","enjoys the music.|runs away from the music.|lives with Daniel.|sleeps all evening.","Ele se senta perto da parede e escuta todas as músicas."]]},
  {id:"e2", lv:"easy", t:"The Lost Phone", x:[
    "Yesterday, Pedro found a phone on the bus. There was no name on it, and the battery was almost dead. He gave it to the driver, but the driver said, “Keep it. Nobody ever comes back.”",
    "Pedro didn't agree. He took the phone home and charged it. Ten minutes later, it rang. An old woman was crying: the phone had the only photos of her husband. Pedro met her that night, and she gave him a homemade cake."], q:[
    ["What did Pedro do after he took the phone home?","He charged it.|He sold it.|He called the driver.|He deleted the photos.","“He took the phone home and charged it.”"],
    ["The phone was important to the woman because of","the photos of her husband.|its price.|the driver's number.|a cake recipe.","O celular tinha as únicas fotos do marido dela."],
    ["The driver thought that","the owner would not look for the phone.|Pedro was the owner.|the phone was new.|the woman was his friend.","Ele disse: “Nobody ever comes back.” (Ninguém nunca volta.)"],
    ["The word “rang” is the past of","ring|run|rain|range","Ring, rang, rung: tocar (telefone). Run vira ran."]]},
  {id:"e3", lv:"easy", t:"Saturday Market", x:[
    "Every Saturday, there is a street market near my house. It opens at seven and closes at one. My grandmother goes there early because the fruit is fresher in the morning. I go with her, but I usually prefer to arrive at noon.",
    "Why? At the end of the market, everything is cheaper. Last Saturday, I bought ten oranges for the price of five. My grandmother laughed and said, “Yes, but look at them!” Half of the oranges were bad."], q:[
    ["The grandmother goes early because","the fruit is better.|the prices are lower.|the market closes at seven.|she works there.","“The fruit is fresher in the morning.”"],
    ["At the end of the market, the prices are","lower.|higher.|the same.|a secret.","“Everything is cheaper.” Cheaper = mais barato."],
    ["How many oranges were good?","About five.|Ten.|None.|Fifteen.","Eram dez, e metade (half) estava ruim."],
    ["What is the main idea of the text?","A lower price is not always a better deal.|Markets should open at noon.|Oranges are bad for you.|Grandmothers don't like markets.","Ele pagou menos, mas metade das laranjas estava ruim."]]},
  /* ---------- Médio ---------- */
  {id:"m1", lv:"medium", t:"The Night Shift", x:[
    "Marcos has been a security guard at a museum for twelve years. He works from ten at night to six in the morning, when the building is empty. Most people think his job must be boring. Marcos disagrees.",
    "“During the day, visitors take a quick photo of each painting and leave,” he says. “I can look at the same painting for an hour.” Although he never studied art, he knows every detail of the collection.",
    "Last month, he noticed that a small painting was darker than usual. He told the director, who didn't believe him at first. However, a specialist found water behind the wall. If Marcos hadn't spoken, the painting would have been lost."], q:[
    ["According to the text, Marcos","learned about the paintings by observing them.|has a degree in art.|works in the afternoon.|finds his job boring.","Ele nunca estudou arte, mas olha os quadros por horas e conhece cada detalhe."],
    ["The word “However” in the last paragraph can be replaced by","But|Because|So|Or","However e but indicam contraste: mas, porém."],
    ["What happened to the painting?","It was saved.|It was lost.|It was stolen.|It was sold.","“Would have been lost” mostra o que não aconteceu: ele avisou, e o quadro foi salvo."],
    ["In “who didn't believe him”, “who” refers to","the director|the specialist|a visitor|Marcos","O pronome relativo retoma o que vem logo antes: the director."]]},
  {id:"m2", lv:"medium", t:"Running Late", x:[
    "Ana used to hate running. At school, she was always the last one to finish, and the other students laughed. So when her doctor told her to exercise, she chose swimming. The problem was that the pool was too expensive.",
    "She started running at night so that nobody could see her. In the first week, she could hardly run for two minutes. She didn't give up, though. Six months later, she ran ten kilometers without stopping.",
    "Today Ana runs with a group of beginners every Sunday. She stays at the back on purpose. “Somebody has to be the last one,” she says. “It might as well be someone who is smiling.”"], q:[
    ["Why did Ana run at night at first?","She didn't want to be seen.|It was cheaper.|Her doctor told her to.|The pool was closed.","“So that nobody could see her”: para que ninguém pudesse vê-la."],
    ["“She could hardly run for two minutes” means that","it was very difficult for her.|she ran very fast.|she trained hard every day.|she refused to run.","Hardly = quase não, mal. É diferente de hard."],
    ["The expression “give up” means","stop trying|get up|win|get lost","Give up = desistir."],
    ["Why does Ana stay at the back of the group today?","To make beginners feel better.|Because she is slow.|Because she is tired.|To take photos.","Ela fica atrás “on purpose” (de propósito), para o último não se sentir mal."]]},
  {id:"m3", lv:"medium", t:"The Village Library", x:[
    "When the only library in the village closed, Mr. Costa, a retired truck driver, had an idea. He sold his car, bought an old bus and filled it with books that people had given him.",
    "Now the bus stops in front of a different school every day. Children can borrow as many books as they want, but there is one rule: they must tell Mr. Costa something about the story when they return a book.",
    "“I don't check whether they are right,” he admits. “I left school when I was nine, so I haven't read most of these books myself. They are the ones who are teaching me.”"], q:[
    ["Where did the books come from?","They were donated.|Mr. Costa wrote them.|He stole them from the library.|He bought them with the bus.","“Books that people had given him”: livros que as pessoas tinham dado."],
    ["What must the children do when they return a book?","Say something about the story.|Pay a small amount.|Write a text.|Read it to the class.","“They must tell Mr. Costa something about the story.”"],
    ["The word “retired” means that Mr. Costa","no longer works as a driver.|is very tired.|was fired.|is looking for a job.","Retired = aposentado. Não confunda com tired (cansado)."],
    ["We can infer from the last paragraph that Mr. Costa","learns from the children.|was a teacher.|has read all the books.|punishes wrong answers.","Ele diz que são as crianças que estão ensinando a ele."]]},
  /* ---------- Difícil ---------- */
  {id:"h1", lv:"hard", t:"The Last Signal", x:[
    "For almost forty years, the lighthouse on Pine Island had been operated by the same family. When an automatic system was installed, Helena, the last keeper, was told that she was no longer needed. She was allowed to stay in the house, provided that she did not touch the equipment.",
    "One winter night, a storm knocked out the power on the whole island. The automatic light, which was supposed to run on batteries, failed within minutes. Helena did not hesitate. She lit an old oil lamp, carried it up the 180 steps and moved it by hand until sunrise.",
    "The next morning, the captain of a fishing boat called the coast guard to complain that the light had been slower than usual. Only then did anyone realize what she had done. The company sent her a letter. It did not thank her; it reminded her of the rule."], q:[
    ["Helena was allowed to stay in the house on the condition that she","left the equipment alone.|worked at night.|paid the company.|repaired the batteries.","“Provided that she did not touch the equipment”: desde que não mexesse no equipamento."],
    ["The captain complained because","the light moved more slowly.|there was no light at all.|his boat was damaged.|Helena called him.","“The light had been slower than usual”: ela estava girando a lâmpada à mão."],
    ["The tone of the last two sentences is","ironic|grateful|enthusiastic|frightened","Ela evitou um desastre e, em vez de um obrigado, recebeu uma bronca."],
    ["“Was supposed to run on batteries” means that the light","should have worked on batteries.|always worked on batteries.|never had batteries.|destroyed the batteries.","Be supposed to = era para. Era para funcionar, mas falhou."]]},
  {id:"h2", lv:"hard", t:"A Useful Mistake", x:[
    "Few students enjoy being wrong in front of others. Yet Professor Lima begins every course by asking a question that nobody in the room can answer. After a long silence, somebody finally risks a guess, which is almost always wrong. “Excellent,” she says. “Now we have something to work with.”",
    "She claims that students who guess before hearing the explanation tend to pay more attention to it. Those who remain silent, on the other hand, often believe that they already knew the answer. In her view, the real enemy of learning is not error but the illusion of knowledge.",
    "Not everyone is convinced. Some of her colleagues argue that shy students may feel exposed. Professor Lima has since changed her method slightly: the guesses are now written on paper, unsigned, and read aloud by her."], q:[
    ["According to Professor Lima, the main obstacle to learning is","thinking you know something when you don't.|making mistakes in public.|being shy.|asking difficult questions.","“The illusion of knowledge”: a ilusão de saber."],
    ["Why did she change her method?","To protect shy students.|Because the guesses were wrong.|To save time.|Because students cheated.","Os colegas disseram que alunos tímidos podiam se sentir expostos."],
    ["“Unsigned” papers are papers","without names|without mistakes|that are blank|that are signed twice","Un- dá ideia contrária: não assinados, sem nome."],
    ["“On the other hand” is used to","show a contrast|give an example|add a similar idea|present a result","On the other hand = por outro lado."]]},
  {id:"h3", lv:"hard", t:"The Bridge Nobody Wanted", x:[
    "When the city announced that a footbridge would be built over the river, most residents were against it. The money, they said, should have been spent on the hospital instead. Protests were held, and the mayor nearly lost the next election.",
    "The bridge was opened anyway. For months, it was hardly used. Then the main road was closed for repairs, and thousands of people had no choice but to walk. Shops appeared on both sides of the river. Neighbors who had never spoken began to greet each other by name.",
    "Two years later, a report suggested that the bridge should be taken down, since its maintenance was too expensive. The same residents who had once fought against it blocked the entrance for three days. Had the city listened to them the first time, there would have been nothing to defend."], q:[
    ["At first, the residents believed that the money should","have gone to the hospital.|have paid for a bigger bridge.|have been given to the mayor.|have been used for the road.","“Should have been spent on the hospital instead.”"],
    ["Why did people start using the bridge?","The main road was closed.|The shops were cheaper.|The mayor asked them to.|The hospital moved.","Com a rua principal em obras, tiveram que ir a pé."],
    ["“Had the city listened to them” is equivalent to","If the city had listened to them|When the city listened to them|Because the city listened to them|Although the city listened to them","Sem o “if”, o “had” vai para a frente. É o tipo 3: a cidade não ouviu."],
    ["What changed between the beginning and the end of the text?","The residents' opinion of the bridge.|The place of the bridge.|The name of the city.|The price of the hospital.","Antes eram contra a ponte. No fim, lutaram para mantê-la."]]}
];
const PV_GRAM = [
  /* ---------- Fácil ---------- */
  ["easy","count","Choose the correct sentence.","The information you gave me was useful.|The informations you gave me were useful.|The information you gave me were useful.|An information you gave me was useful.","Information é incontável: sem plural, sem “an” e com verbo no singular."],
  ["easy","plural","The ___ put the ___ on the shelves.","women / knives|womans / knifes|women / knifes|womens / knives","Woman, women; knife, knives."],
  ["easy","plural","All the plural forms are correct in","feet, mice, boxes|foots, mice, boxes|feet, mouses, boxes|feet, mice, boxs","Foot, feet; mouse, mice; box, boxes."],
  ["easy","genit","“The car of my parents” is the same as","my parents' car|my parent's car|my parents's car|my car's parents","Plural com S leva só o apóstrofo. “My parent's” seria de um só."],
  ["easy","pers","Replace the names: “Paul gave Ana and me the tickets.”","He gave us the tickets.|He gave we the tickets.|Him gave us the tickets.|He gave them the tickets.","Paul = he (sujeito). Ana and me = us (objeto)."],
  ["easy","poss","I finished ___ homework, but Julia didn't finish ___.","my / hers|mine / her|my / her|mine / hers","Antes de substantivo: my. Sozinho: hers."],
  ["easy","poss","The children made the cake by ___.","themselves|theirselves|them|himself","They pede themselves. By themselves = sozinhos."],
  ["easy","wh","“___ did you talk to at the party?” “To Mark.”","Who|Whose|Which|What","A resposta é uma pessoa: who."],
  ["easy","wh","Choose the correct question for: “Ana broke the window.”","Who broke the window?|Who did break the window?|Who did Ana broke?|Who broken the window?","Pergunta sobre o sujeito não usa “did”."],
  ["easy","art","He is ___ honest man and works at ___ university.","an / a|a / an|an / an|a / a","O H de honest é mudo: an. University começa com som de “iu”: a."],
  ["easy","art","Choose the correct sentence.","She plays the piano and tennis.|She plays piano and the tennis.|The she plays piano.|She plays a tennis and the piano.","Instrumento leva “the”; esporte não leva artigo."],
  ["easy","pres","My brother ___ in a bank, but he ___ his job.","works / doesn't like|work / doesn't like|works / doesn't likes|works / don't like","He pede S no afirmativo. Depois de doesn't, o verbo fica normal."],
  ["easy","pres","In “The train leaves at six tomorrow”, the Simple Present indicates","a scheduled future|a past action|something happening now|an order","Horário marcado: futuro programado."],
  ["easy","presc","Which sentence is about a future plan?","We're traveling to Bahia next month.|We're having lunch right now.|Look, it's snowing!|She is sleeping, be quiet.","Present Continuous com “next month” é plano combinado."],
  ["easy","presc","In “Smoking is not allowed here”, the word “smoking” is","a noun|a verb in the continuous form|an adjective|an adverb","É o sujeito da frase, então funciona como substantivo."],
  ["easy","imper","Choose the correct negative of “Let's wait.”","Let's not wait.|Let's don't wait to.|Not let's wait.|Let not us waiting.","A negativa de let's é let's not."],
  ["easy","noun","The missing word is a noun: “His ___ surprised us.”","kindness|kind|kindly|kinder","O final -ness forma substantivos: gentileza."],
  /* ---------- Médio ---------- */
  ["medium","quant","There were ___ people at the show, so it was canceled.","few|a few|little|a little","People é contável, e a ideia é negativa (cancelado): few."],
  ["medium","quant","We have ___ sugar, but ___ eggs.","a little / a lot of|a few / much|many / little|few / many","Sugar é incontável: a little. Eggs é contável: a lot of."],
  ["medium","indef","“There is nothing in the fridge” is the same as","There isn't anything in the fridge.|There isn't nothing in the fridge.|There is anything in the fridge.|There aren't nothing in the fridge.","Nothing = not anything. Só uma negativa por frase."],
  ["medium","indef","Everybody ___ tired, but nobody ___ to stop.","was / wanted|were / wanted|was / didn't want|were / didn't wanted","Everybody pede singular. Nobody já é negativo."],
  ["medium","adj","The class was so ___ that everybody was ___.","boring / bored|bored / boring|boring / boring|bored / bored","A aula causa o tédio (-ing). As pessoas sentem (-ed)."],
  ["medium","adj","Choose the correct order.","a beautiful old Italian car|an Italian old beautiful car|an old Italian beautiful car|a beautiful Italian old car","Opinião, idade, origem e, por fim, o substantivo."],
  ["medium","comp","The more you practice, ___ you get.","the better|better|the best|the more good","The more..., the better: quanto mais, melhor."],
  ["medium","comp","No student in the class is as tall as Leo. So Leo is","the tallest student in the class.|taller student in the class.|the taller of all students.|the most tall student in the class.","Ninguém é tão alto quanto ele: superlativo de adjetivo curto."],
  ["medium","adv","He speaks English ___, but he writes it ___.","fluently / badly|fluent / bad|fluently / bad|fluent / badly","Os dois dizem como ele faz a ação: advérbios."],
  ["medium","adv","Choose the correct sentence.","They are usually at home on Sundays.|They usually are being at home on Sundays.|Usually they at home are on Sundays.|They are at usually home on Sundays.","A frequência vem depois do verbo to be."],
  ["medium","past","“___ to the meeting?” “No, he was sick.”","Did he come|Did he came|Was he come|Does he came","Did + verbo na forma normal."],
  ["medium","pastc","While I ___ dinner, somebody ___ at the door.","was making / knocked|made / was knocking|was making / was knocked|make / knocked","A ação longa fica no Past Continuous; a que interrompe, no Simple Past."],
  ["medium","fut","“It's cold in here.” “You're right. I ___ the window.”","will close|am closing to|going to close|closed","Decisão tomada na hora: will."],
  ["medium","tag","Nobody called me yesterday, ___?","did they|didn't they|did nobody|didn't he","Nobody é negativo: tag afirmativa, com they."],
  ["medium","tag","She has a new car, ___? And she has already sold the old one, ___?","doesn't she / hasn't she|hasn't she / doesn't she|has she / has she|isn't she / hasn't she","Has como “tem” usa doesn't. Has como auxiliar usa hasn't."],
  ["medium","modal","“You mustn't park here” means that","parking here is prohibited.|you don't need to park here.|you can park here if you want.|you should park here.","Mustn't indica proibição."],
  ["medium","modal","The past of “I must go” is","I had to go.|I musted go.|I must went.|I must to go.","Must não tem passado: usa-se had to."],
  ["medium","prep","He was born ___ 2001, ___ a Sunday, ___ noon.","in / on / at|on / in / at|in / at / on|at / on / in","Ano: in. Dia: on. Hora: at."],
  ["medium","prep","She is interested ___ music and good ___ singing.","in / at|on / in|at / in|for / on","São combinações fixas: interested in, good at."],
  /* ---------- Difícil ---------- */
  ["hard","rel","The woman ___ son won the prize is the teacher ___ I told you about.","whose / that|who / whose|whose / which|whom / who's","Posse: whose. Pessoa como objeto: that."],
  ["hard","rel","In which sentence can the relative pronoun be omitted?","The film that we saw was long.|The man who called was angry.|The dog that bit me ran away.|The girl who lives here is French.","Depois de “that” vem outro sujeito (we), então o pronome é objeto."],
  ["hard","perf","She ___ in this company since she ___ school.","has worked / left|worked / has left|has worked / has left|works / left","Since pede Present Perfect, e o ponto de partida fica no Simple Past."],
  ["hard","perf","“Tom has gone to Chile” means that Tom","is not here now.|came back from Chile.|will go to Chile.|has never been to Chile.","Gone = foi e ainda não voltou."],
  ["hard","pperf","I didn't watch the film because I ___ it before.","had seen|have seen|saw it|would see","Ver o filme aconteceu antes de outra ação no passado: had seen."],
  ["hard","pperf","By the time you arrive, we ___ dinner.","will have finished|will finished|have finished|had finished","Já concluído até certo ponto do futuro: will have + 3ª forma."],
  ["hard","ger","He stopped ___ because it was bad for him.","smoking|to smoke|smoke|smoked","Stop + -ing = parar de. Stop to smoke = parar para fumar."],
  ["hard","ger","I'm looking forward to ___ you.","seeing|see|saw|seen","Aqui o “to” é preposição, então pede -ing."],
  ["hard","ger","Remember ___ the door when you leave.","to lock|locking|lock to|locked","Lembrar de fazer algo que ainda vai acontecer: remember to."],
  ["hard","pmod","The ground is wet. It ___ last night.","must have rained|should have rained|must rain|can't have rained","Quase certeza sobre o passado: must have + 3ª forma."],
  ["hard","pmod","“You should have told me” means that you","didn't tell me.|told me.|will tell me.|must tell me now.","Era o certo, mas não foi feito."],
  ["hard","if","If I ___ about the test, I ___ harder last night.","had known / would have studied|knew / would study|have known / will have studied|had known / would study","Passado que não muda: had + 3ª forma, would have + 3ª forma."],
  ["hard","if","“You can go out as long as you finish your homework” means that","you can go out if you finish your homework.|you can go out before your homework.|you can't go out.|your homework is long.","As long as = desde que, com a condição de."],
  ["hard","if","If he had taken the map, he ___ lost now.","wouldn't be|wouldn't have been|won't be|isn't","Mista: condição no passado, resultado agora (now)."],
  ["hard","pass","The passive voice of “They are repairing the road” is","The road is being repaired.|The road is repaired.|The road is repairing.|The road has been repaired.","Present Continuous na passiva: is being + 3ª forma."],
  ["hard","pass","The active voice of “The song was written by Ana” is","Ana wrote the song.|Ana writes the song.|Ana has written the song.|Ana was writing the song.","Was written é Simple Past: wrote."],
  ["hard","pass","This bill must ___ by Friday.","be paid|paid|to be paid|been paid","Modal + be + 3ª forma."]
];
