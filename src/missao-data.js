/* =========================================================
   MISSÃO SARGENTO — questões (frases próprias, sobre a gramática cobrada em concurso militar)
   Um tema por assunto; lv = nível do minijogo em que ele aparece.
   Tipos de questão em q:
     ["c", frase com ___, "certa|errada|errada", tradução, explicação]   completar
     ["e", frase com um erro, palavra errada, correção, tradução, explicação]   caça ao erro (tocar na palavra)
     ["v", frase, frase certa ou "" se já está certa, tradução, explicação]   certo ou errado
   A tradução mostra a ideia da frase e tira a ambiguidade: toda questão tem uma única resposta.
   ========================================================= */
const MISSAO = [
  /* ---------- Fácil ---------- */
  {id:"noun", lv:"easy", t:"Substantivos", q:[
    ["c","Her ___ was clear to everyone.","happiness|happy|happily","A felicidade dela era clara para todos.","Depois de “her” vem o substantivo. O final -ness forma substantivos."],
    ["c","We need better ___ at work.","communication|communicate|communicative","Precisamos de uma comunicação melhor no trabalho.","O final -ation forma substantivos."],
    ["e","The commit of the team was amazing.","commit","commitment","O comprometimento da equipe foi incrível.","“Commit” é verbo. Com -ment vira substantivo: commitment."],
    ["c","Which word is a noun? ___","brotherhood|careful|quickly","Qual palavra é um substantivo?","-hood forma substantivos: brotherhood = irmandade."],
    ["v","My nationality is Brazilian.","","Minha nacionalidade é brasileira.","-ity forma substantivos: nationality."]]},
  {id:"count", lv:"easy", t:"Contáveis e incontáveis", q:[
    ["v","I need two informations.","I need some information.","Preciso de umas informações.","“Information” é incontável: não aceita número nem plural."],
    ["c","She gave me some good ___.","advice|advices|an advice","Ela me deu bons conselhos.","“Advice” é incontável, então não tem plural com S."],
    ["c","The news ___ great!","is|are|were","A notícia é ótima!","“News” termina em S, mas pede verbo no singular."],
    ["e","There are plenty of time.","are","is","Há bastante tempo.","“Time” aqui é incontável: there is."],
    ["v","He has three cars.","","Ele tem três carros.","“Car” é contável: aceita número e plural."]]},
  {id:"plural", lv:"easy", t:"Plural", q:[
    ["c","The ___ are sleeping.","babies|babys|babyes","Os bebês estão dormindo.","Consoante + Y: troque o Y por IES."],
    ["c","Be careful with those ___.","knives|knifes|knife","Cuidado com aquelas facas.","Final FE vira VES: knife, knives."],
    ["e","Two childs are playing outside.","childs","children","Duas crianças estão brincando lá fora.","Plural irregular: child, children."],
    ["c","Brush your ___!","teeth|tooths|teeths","Escove os dentes!","Plural irregular: tooth, teeth."],
    ["e","I love your blues shoes.","blues","blue","Adoro seus sapatos azuis.","Adjetivo não tem plural em inglês."],
    ["c","I took a hundred ___ on the trip.","photos|photoes|photo","Tirei cem fotos na viagem.","“Photo” é exceção: só acrescenta S."],
    ["v","The police is here.","The police are here.","A polícia está aqui.","“Police” pede verbo no plural."]]},
  {id:"genit", lv:"easy", t:"Caso genitivo ('s)", q:[
    ["c","This is my ___ phone.","sister's|sisters|sister","Este é o celular da minha irmã.","Dono no singular: acrescente 's."],
    ["c","The ___ room is a mess.","girls'|girls's|girl","O quarto das meninas está uma bagunça.","Plural terminado em S leva só o apóstrofo."],
    ["c","Where are the ___ toys?","children's|childrens'|children","Onde estão os brinquedos das crianças?","Plural sem S no fim leva 's."],
    ["v","Bob and Jane's house is big.","","A casa do Bob e da Jane é grande.","A casa é dos dois: só o último nome leva 's."],
    ["c","Did you read ___ newspaper?","today's|todays|today","Você leu o jornal de hoje?","Expressões de tempo também aceitam 's."]]},
  {id:"pers", lv:"easy", t:"Pronomes pessoais", q:[
    ["c","I called ___ last night.","him|he|his","Liguei para ele ontem à noite.","Depois do verbo, use o pronome objeto: him."],
    ["c","___ live near the beach.","They|Them|Their","Eles moram perto da praia.","Antes do verbo, use o pronome sujeito: they."],
    ["e","Us love pizza.","Us","We","Nós amamos pizza.","Quem faz a ação é sujeito: we."],
    ["c","Can you help ___?","us|we|our","Você pode nos ajudar?","Depois do verbo, use o objeto: us."],
    ["e","She works with they.","they","them","Ela trabalha com eles.","Depois de preposição, use o objeto: them."]]},
  {id:"poss", lv:"easy", t:"Possessivos e reflexivos", q:[
    ["c","This is my bag. Where is ___?","yours|your|you","Esta é a minha bolsa. Cadê a sua?","Sozinho, sem substantivo depois: yours."],
    ["c","Mary lost ___ keys.","her|hers|she","A Mary perdeu as chaves dela.","Antes de substantivo: her. “Dela” não é “your”."],
    ["c","He cut ___.","himself|hisself|him","Ele se cortou.","A ação volta para ele mesmo: himself."],
    ["e","That red car is my.","my","mine","Aquele carro vermelho é meu.","Sem substantivo depois, use mine."],
    ["c","She lives by ___.","herself|her|hers","Ela mora sozinha.","By + reflexivo = sozinho."],
    ["v","We made this cake ourselves.","","Nós mesmos fizemos este bolo.","Aqui o reflexivo dá ênfase: nós mesmos."]]},
  {id:"wh", lv:"easy", t:"Palavras de pergunta", q:[
    ["c","___ car is that?","Whose|Who|Whom","De quem é aquele carro?","Whose pergunta de quem é."],
    ["c","___ do you go to the gym?","How often|How far|How tall","Com que frequência você vai à academia?","How often pergunta a frequência."],
    ["v","Who did call you?","Who called you?","Quem ligou para você?","A pergunta busca o sujeito, então não usa “did”."],
    ["c","___ are you crying?","Why|Where|Which","Por que você está chorando?","Why pergunta o motivo."],
    ["c","___ is the station from here?","How far|How long|How old","A que distância fica a estação daqui?","How far pergunta a distância."]]},
  {id:"art", lv:"easy", t:"Artigos (a, an, the)", q:[
    ["c","She is ___ university student.","a|an","Ela é estudante universitária.","Vale o som: “university” começa com som de “iu”."],
    ["c","I waited for ___ hour.","an|a","Esperei uma hora.","O H de “hour” é mudo, então vale o som de vogal."],
    ["c","He plays ___ guitar very well.","the|a|an","Ele toca violão muito bem.","Instrumento musical depois de “play”: the."],
    ["e","The Ana lives in Chile.","The","—","A Ana mora no Chile.","Nome de pessoa não leva “the”. A palavra sobra."],
    ["v","This is the my brother.","This is my brother.","Este é o meu irmão.","Não se usa “the” antes de possessivo."],
    ["v","They live in the United States.","","Eles moram nos Estados Unidos.","É uma das exceções: países como the United States levam “the”."]]},
  {id:"pres", lv:"easy", t:"Simple Present", q:[
    ["c","She ___ to work by bus.","goes|go|going","Ela vai para o trabalho de ônibus.","He, she e it pedem S ou ES no verbo."],
    ["e","He doesn't likes coffee.","likes","like","Ele não gosta de café.","O “doesn't” já leva o S. O verbo fica normal."],
    ["c","___ they live here?","Do|Does|Are","Eles moram aqui?","Com they, o auxiliar é do."],
    ["c","There ___ two exits.","are|is|be","Há duas saídas.","Plural: there are."],
    ["e","My friends is tired.","is","are","Meus amigos estão cansados.","Friends = they: are."],
    ["v","The bus leaves at ten tomorrow.","","O ônibus sai às dez amanhã.","Horário marcado usa o Simple Present."]]},
  {id:"presc", lv:"easy", t:"Present Continuous", q:[
    ["c","Look! It ___.","is raining|rains|raining","Olha! Está chovendo.","Acontecendo agora: to be + verbo com -ING."],
    ["c","They are ___ in the park.","running|runing|run","Eles estão correndo no parque.","Run dobra o N: running."],
    ["e","She is makeing dinner.","makeing","making","Ela está fazendo o jantar.","Verbo com E no fim perde o E: making."],
    ["v","I'm meeting Ana tonight.","","Vou me encontrar com a Ana hoje à noite.","Também serve para plano já combinado."],
    ["c","He left without ___ goodbye.","saying|say|said","Ele saiu sem dizer tchau.","Depois de preposição, use -ING."]]},
  {id:"imper", lv:"easy", t:"Imperativo", q:[
    ["c","___ late!","Don't be|Not be|Doesn't be","Não se atrase!","Imperativo negativo: don't + verbo."],
    ["c","___ go to the beach!","Let's|Let|Lets","Vamos à praia!","Let's = vamos."],
    ["v","To open the door, please.","Open the door, please.","Abra a porta, por favor.","O imperativo é o verbo puro, sem “to”."],
    ["c","___ him go.","Let|Lets|Let's","Deixe ele ir.","Para outra pessoa: let + pronome objeto + verbo."],
    ["v","Do sit down, please.","","Sente-se, por favor.","O “do” na frente dá ênfase ao pedido."]]},

  /* ---------- Médio ---------- */
  {id:"quant", lv:"medium", t:"Quantificadores", q:[
    ["c","How ___ people came?","many|much|little","Quantas pessoas vieram?","“People” é contável: many."],
    ["c","There isn't ___ water left.","much|many|few","Não sobrou muita água.","“Water” é incontável: much."],
    ["c","He has ___ friends, so he feels lonely.","few|a few|little","Ele quase não tem amigos, então se sente sozinho.","Few, sem o A, tem ideia negativa."],
    ["c","We still have ___ time. Let's have a coffee.","a little|little|few","Ainda temos um pouco de tempo. Vamos tomar um café.","A little tem ideia positiva: dá tempo."],
    ["e","She drinks many milk.","many","much","Ela bebe muito leite.","“Milk” é incontável: much (ou a lot of)."]]},
  {id:"indef", lv:"medium", t:"Pronomes indefinidos", q:[
    ["c","I don't have ___ money.","any|some|no","Não tenho dinheiro nenhum.","Frase negativa: any."],
    ["v","There isn't nothing in the box.","There is nothing in the box.","Não há nada na caixa.","Duas negativas na mesma frase não pode."],
    ["c","Would you like ___ tea?","some|many|none","Quer um pouco de chá?","Em oferta, use some."],
    ["c","___ of us knew the answer.","None|No|Nobody","Nenhum de nós sabia a resposta.","Antes de “of”, use none."],
    ["e","Everybody are here.","are","is","Todo mundo está aqui.","Everybody pede verbo no singular."],
    ["c","You can sit ___.","anywhere|nowhere|somebody","Você pode sentar em qualquer lugar.","Any em frase afirmativa = qualquer."]]},
  {id:"adj", lv:"medium", t:"Adjetivos", q:[
    ["c","I'm so ___! This class never ends.","bored|boring|bore","Estou tão entediado! Esta aula não acaba.","O que a pessoa sente leva -ED."],
    ["c","What an ___ story!","interesting|interested|interest","Que história interessante!","A característica da coisa leva -ING."],
    ["c","She bought a ___ table.","square wooden|wooden square|wood squared","Ela comprou uma mesa quadrada de madeira.","O material fica perto do substantivo."],
    ["c","This soup smells ___.","good|well|goodly","Esta sopa cheira bem.","Smell, taste, look e feel pedem adjetivo."],
    ["v","He drives a car red.","He drives a red car.","Ele dirige um carro vermelho.","O adjetivo vem antes do substantivo."]]},
  {id:"comp", lv:"medium", t:"Comparativo e superlativo", q:[
    ["c","My house is ___ than yours.","bigger|more big|biggest","Minha casa é maior que a sua.","Adjetivo curto: + ER. Big dobra o G."],
    ["c","This is the ___ day of my life!","best|better|goodest","Este é o melhor dia da minha vida!","Good, better, the best."],
    ["c","This test is ___ than the last one.","more difficult|difficulter|most difficult","Esta prova é mais difícil que a última.","Adjetivo longo: more ... than."],
    ["c","She is as tall ___ her mother.","as|than|like","Ela é tão alta quanto a mãe.","Igualdade: as ... as."],
    ["e","Today is worst than yesterday.","worst","worse","Hoje está pior que ontem.","Comparativo de bad: worse. Worst é o superlativo."]]},
  {id:"adv", lv:"medium", t:"Advérbios", q:[
    ["c","She sings ___.","well|good|goodly","Ela canta bem.","O advérbio de good é well."],
    ["e","He works hardly every day to pass.","hardly","hard","Ele trabalha duro todo dia para passar.","Hard não muda. Hardly = quase não."],
    ["c","I ___ late for class.","am never|never am|am ever","Nunca me atraso para a aula.","A frequência vem depois do verbo to be."],
    ["v","She drinks always coffee.","She always drinks coffee.","Ela sempre toma café.","Com outros verbos, a frequência vem antes."],
    ["c","He opened the door ___.","slowly|slow|slowness","Ele abriu a porta devagar.","Modo como fez a ação: adjetivo + LY."],
    ["c","Which word is an adjective? ___","friendly|quickly|easily","Qual palavra é um adjetivo?","Friendly termina em -LY, mas é adjetivo: amigável."]]},
  {id:"past", lv:"medium", t:"Simple Past", q:[
    ["c","She ___ to the movies yesterday.","went|goed|goes","Ela foi ao cinema ontem.","Go é irregular: went."],
    ["e","I didn't went to school.","went","go","Eu não fui à escola.","O did já marca o passado. O verbo volta ao normal."],
    ["c","They ___ tired after the game.","were|was|did","Eles estavam cansados depois do jogo.","They pede were."],
    ["c","___ you see the match?","Did|Do|Were","Você viu o jogo? (ontem)","Pergunta no passado: did."],
    ["v","There was many problems.","There were many problems.","Havia muitos problemas.","Plural no passado: there were."]]},
  {id:"pastc", lv:"medium", t:"Past Continuous", q:[
    ["c","I ___ when you called.","was cooking|cook|am cooking","Eu estava cozinhando quando você ligou.","Ação em andamento no passado: was + -ING."],
    ["c","She was reading ___ I was working.","while|during|until","Ela lia enquanto eu trabalhava.","Duas ações ao mesmo tempo: while."],
    ["e","They was sleeping at midnight.","was","were","Eles estavam dormindo à meia-noite.","They pede were."],
    ["c","We were having dinner when the lights ___.","went out|were going out|go out","Estávamos jantando quando a luz acabou.","A ação curta que interrompe fica no Simple Past."],
    ["c","What ___ you doing at nine last night?","were|was|did","O que você estava fazendo às nove, ontem à noite?","You pede were."]]},
  {id:"fut", lv:"medium", t:"Futuro", q:[
    ["c","Look at those clouds! It ___.","is going to rain|will raining|rains","Olha aquelas nuvens! Vai chover.","Há um sinal visível: going to."],
    ["c","The phone is ringing. — ___ it!","I'll get|I'm getting to|I get","O telefone está tocando. — Eu atendo!","Decisão tomada na hora: will."],
    ["e","She will to travel in May.","to","—","Ela vai viajar em maio.","Depois de will, o verbo vem sem “to”. A palavra sobra."],
    ["c","I promise I ___ tell anyone.","won't|don't|am not","Prometo que não vou contar para ninguém.","Promessa: will. Negativa: won't."],
    ["c","___ we dance?","Shall|Will|Are","Vamos dançar?","Convite ou sugestão com we: shall."],
    ["v","He is going to study tonight.","","Ele vai estudar hoje à noite.","Plano: to be + going to + verbo."]]},
  {id:"tag", lv:"medium", t:"Tag questions", q:[
    ["c","You like pizza, ___?","don't you|do you|aren't you","Você gosta de pizza, né?","Frase afirmativa pede tag negativa."],
    ["c","She can't swim, ___?","can she|can't she|does she","Ela não sabe nadar, né?","Frase negativa pede tag afirmativa."],
    ["c","I'm late, ___?","aren't I|am I|don't I","Estou atrasado, né?","Caso especial: I am ..., aren't I?"],
    ["c","Let's go, ___?","shall we|will we|don't we","Vamos, que tal?","Com let's, a tag é shall we."],
    ["c","They never call, ___?","do they|don't they|are they","Eles nunca ligam, né?","Never já é negativo, então a tag é afirmativa."],
    ["c","Close the door, ___?","will you|do you|are you","Feche a porta, tá?","Com imperativo, a tag é will you."]]},
  {id:"modal", lv:"medium", t:"Verbos modais", q:[
    ["e","She cans play the piano.","cans","can","Ela sabe tocar piano.","Modal não leva S."],
    ["c","You ___ smoke here. It's forbidden.","mustn't|don't have to|needn't","Você não pode fumar aqui. É proibido.","Proibição: mustn't."],
    ["c","It's Sunday. You ___ wake up early.","don't have to|mustn't|can't","É domingo. Você não precisa acordar cedo.","Não é necessário: don't have to."],
    ["c","You look sick. You ___ see a doctor.","should|might|would","Você parece doente. Devia ir ao médico.","Conselho: should."],
    ["c","The lights are on. They ___ be home.","must|mustn't|can't","As luzes estão acesas. Eles devem estar em casa.","Quase certeza: must."],
    ["e","He must to study more.","to","—","Ele tem que estudar mais.","Depois de modal, o verbo vem sem “to”. A palavra sobra."]]},
  {id:"prep", lv:"medium", t:"Preposições", q:[
    ["c","The class starts ___ 8 o'clock.","at|on|in","A aula começa às 8 horas.","Hora exata: at."],
    ["c","My birthday is ___ May.","in|on|at","Meu aniversário é em maio.","Mês: in."],
    ["c","See you ___ Monday!","on|in|at","Até segunda!","Dia da semana: on."],
    ["v","I saw her on last Friday.","I saw her last Friday.","Eu a vi na sexta passada.","Com last, next, this e every não vai preposição."],
    ["c","There is a map ___ the wall.","on|in|at","Tem um mapa na parede.","Superfície: on."],
    ["c","The dog ran ___ the street.","across|between|during","O cachorro atravessou a rua correndo.","Atravessar de um lado ao outro: across."],
    ["c","We stayed home ___ the rain.","because of|because|although","Ficamos em casa por causa da chuva.","Antes de substantivo: because of."]]},

  /* ---------- Difícil ---------- */
  {id:"rel", lv:"hard", t:"Pronomes relativos", q:[
    ["c","The man ___ called you is my uncle.","who|which|whose","O homem que ligou para você é meu tio.","Pessoa: who."],
    ["c","I know a girl ___ father is a pilot.","whose|who|whom","Conheço uma garota cujo pai é piloto.","Posse: whose."],
    ["c","The chair in ___ I sat was broken.","which|that|who","A cadeira em que me sentei estava quebrada.","Depois de preposição, para coisa: which."],
    ["e","Mr. Lee, that is my boss, speaks French.","that","who","O Sr. Lee, que é meu chefe, fala francês.","Entre vírgulas não se usa that."],
    ["v","The book I read was great.","","O livro que eu li era ótimo.","O pronome é objeto, então pode sumir."],
    ["v","The book is on the table is mine.","The book that is on the table is mine.","O livro que está na mesa é meu.","O pronome é sujeito, então não pode sumir."]]},
  {id:"perf", lv:"hard", t:"Present Perfect", q:[
    ["c","I have lived here ___ 2020.","since|for|ago","Moro aqui desde 2020.","Ponto de partida: since."],
    ["c","She has worked here ___ three years.","for|since|from","Ela trabalha aqui há três anos.","Duração: for."],
    ["e","I have saw this movie before.","saw","seen","Eu já vi este filme antes.","Have + 3ª forma: see, saw, seen."],
    ["c","Have you ___ eaten sushi?","ever|never|yet","Você já comeu sushi alguma vez?","Alguma vez: ever."],
    ["c","I haven't finished ___.","yet|already|ever","Ainda não terminei.","Ainda não: yet, no fim da frase."],
    ["v","I have seen him yesterday.","I saw him yesterday.","Eu o vi ontem.","Com tempo terminado (yesterday), use o Simple Past."],
    ["c","He has ___ to London. He's back now.","been|gone|went","Ele já esteve em Londres. Agora está de volta.","Foi e voltou: been."]]},
  {id:"pperf", lv:"hard", t:"Past Perfect e Future Perfect", q:[
    ["c","The bus ___ when I arrived.","had left|has left|leaves","O ônibus já tinha saído quando cheguei.","O que aconteceu antes: had + 3ª forma."],
    ["c","She was nervous because she ___ before.","had never flown|has never flew|never flies","Ela estava nervosa porque nunca tinha voado antes.","Passado do passado: had + flown."],
    ["c","By Friday, I ___ the report.","will have finished|had finished|have finish","Até sexta, eu terei terminado o relatório.","Pronto até certo ponto do futuro: will have + 3ª forma."],
    ["e","They had went home before the storm.","went","gone","Eles tinham ido para casa antes da tempestade.","Depois de had vem a 3ª forma: gone."],
    ["v","When we got there, the film had already started.","","Quando chegamos, o filme já tinha começado.","O filme começou antes: had started."]]},
  {id:"ger", lv:"hard", t:"Gerúndio e infinitivo", q:[
    ["c","I enjoy ___ to music.","listening|to listen|listen","Gosto de ouvir música.","Enjoy pede -ING."],
    ["c","She decided ___ early.","to leave|leaving|leave","Ela decidiu sair cedo.","Decide pede to + verbo."],
    ["c","I'm tired! Let's stop ___.","to rest|resting|rest","Estou cansado! Vamos parar para descansar.","Stop to = parar para fazer algo."],
    ["c","Please stop ___! I'm trying to study.","talking|to talk|talk","Por favor, pare de falar! Estou tentando estudar.","Stop + -ING = parar de fazer."],
    ["e","How about go out tonight?","go","going","Que tal sair hoje à noite?","Depois de preposição (about), use -ING."],
    ["c","___ is good for your health.","Swimming|Swim|Swam","Nadar faz bem para a saúde.","Verbo como sujeito: -ING."]]},
  {id:"pmod", lv:"hard", t:"Modais no passado", q:[
    ["c","He failed the test. He ___ more.","should have studied|must study|should studied","Ele foi mal na prova. Devia ter estudado mais.","O certo que não foi feito: should have + 3ª forma."],
    ["c","She isn't answering. She ___ asleep.","must have fallen|should fall|would have fall","Ela não atende. Deve ter pegado no sono.","Quase certeza sobre o passado: must have + 3ª forma."],
    ["c","Why did you walk? You ___ me!","could have called|can call|could called","Por que você foi a pé? Podia ter me ligado!","Era possível e não aconteceu: could have + 3ª forma."],
    ["e","I would have went with you.","went","gone","Eu teria ido com você.","Depois de have vem a 3ª forma: gone."],
    ["v","We could have gone to Peru last year.","","Podíamos ter ido ao Peru no ano passado.","Possibilidade no passado: could have gone."]]},
  {id:"if", lv:"hard", t:"Frases com IF", q:[
    ["c","If it rains, I ___ home.","will stay|would stay|stayed","Se chover, vou ficar em casa.","Chance real: presente + will."],
    ["c","If I ___ rich, I would travel the world.","were|am|will be","Se eu fosse rico, viajaria pelo mundo.","Situação imaginária: were + would."],
    ["c","If you had studied, you ___.","would have passed|will pass|passed","Se você tivesse estudado, teria passado.","Passado que não muda: had + would have."],
    ["c","If you heat ice, it ___.","melts|melted|would melt","Se você aquece gelo, ele derrete.","Sempre acontece: presente nos dois lados."],
    ["c","You won't pass ___ you study.","unless|if|as long as","Você não vai passar, a menos que estude.","Unless = a menos que."],
    ["e","If I will see her, I'll tell her.","will","—","Se eu a vir, conto para ela.","No lado do if não vai will. A palavra sobra."]]},
  {id:"pass", lv:"hard", t:"Voz passiva", q:[
    ["c","The car ___ by Tom yesterday.","was fixed|fixed|is fixing","O carro foi consertado pelo Tom ontem.","Passiva no passado: was + 3ª forma."],
    ["c","Good cakes ___ here.","are made|is made|make","Bons bolos são feitos aqui.","Plural no presente: are + 3ª forma."],
    ["c","The room is ___ now.","being cleaned|been cleaned|cleaning","O quarto está sendo limpo agora.","Passiva em andamento: is being + 3ª forma."],
    ["c","The law must ___.","be respected|respected|been respected","A lei deve ser respeitada.","Com modal: must be + 3ª forma."],
    ["e","The letter was wrote by Ana.","wrote","written","A carta foi escrita pela Ana.","A passiva pede a 3ª forma: written."],
    ["v","The safe has been opened.","","O cofre foi aberto.","Passiva no Present Perfect: has been + 3ª forma."]]}
];
