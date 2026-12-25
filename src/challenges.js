/* =========================================================
   DESAFIOS SURPRESA
   Aparecem no mapa, num espaço livre do caminho, depois da fase "after".
   São opcionais: não travam as próximas fases.
   Conteúdo: uma expressão secreta (só aparece ao abrir) + exercícios sorteados
   3 exercícios novos sobre a expressão secreta + 1 revanche de algo que o jogador já errou (se houver).
   Vencer (errar no máximo 1) dá o prêmio: um item para o mascote.
   ========================================================= */
const PRIZES = {
  sunglasses: {name: "Óculos escuros", e: "🕶️", slot: "face"},
  crown:      {name: "Coroa",          e: "👑", slot: "head"},
  cap:        {name: "Boné",           e: "🧢", slot: "head"},
  flower:     {name: "Flor",           e: "🌼", slot: "head"},
  chefHat:    {name: "Chapéu de chef", e: "👨‍🍳", slot: "head"},
  golden:     {name: "Visual dourado", e: "✨", slot: "skin"},  // muda as cores do mascote para dourado
  tyrolean:   {name: "Chapéu tirolês", e: "🪶", slot: "head"},  // alemão
  beanie:     {name: "Gorro de lã",    e: "🧶", slot: "head"},  // alemão
  pilotCap:   {name: "Quepe de piloto", e: "👨‍✈️", slot: "head"},
  aviators:   {name: "Óculos de aviador", e: "🥽", slot: "face"},
  headband:   {name: "Faixa esportiva", e: "🎽", slot: "head"},
  starClip:   {name: "Presilha de estrela", e: "⭐", slot: "head"},
  headphones: {name: "Fones de ouvido", e: "🎧", slot: "head"},
  roundGlasses:{name: "Óculos redondos", e: "👓", slot: "face"},
  beret:      {name: "Boina",          e: "🎨", slot: "head"},
  silver:     {name: "Visual prateado", e: "🪩", slot: "skin"},  // muda as cores do mascote para prateado
  cowboyHat:  {name: "Chapéu de cowboy", e: "🤠", slot: "head"},
  wizardHat:  {name: "Chapéu de mago", e: "🧙", slot: "head"},
  heartGlasses:{name: "Óculos de coração", e: "💖", slot: "face"},
  fedora:     {name: "Chapéu de detetive", e: "🕵️", slot: "head"},
  gradCap:    {name: "Capelo de formatura", e: "🎓", slot: "head"}
};

const CHALLENGES = [
  {
    id: "b1c1", block: "b1", after: "b1p2", prize: "sunglasses",
    title: "What's up?", pt: "E aí?",
    reading: [
        {say: ["@", "Psst… here's a secret expression. Natives use it all the time!"], pt: "Psiu… aqui vai uma expressão secreta. Os nativos usam toda hora!"},
        {ex: "What's up?", pt: "E aí? / Beleza? (bem informal)"},
        {ex: "Not much. You?", pt: "Nada de mais. E você?"},
        {tip: "💡 <b>What's up?</b> não pede um relatório nem <i>I'm fine</i>. O natural é responder <b>Not much!</b> ou <b>Nothing much, you?</b>"}
    ],
    questions: [
      {type: "choice", kind: "Expressão secreta", prompt: "O que significa “What's up?” numa conversa entre amigos?",
       options: ["E aí? / Beleza?", "O que tem lá em cima?", "Pode subir?"], answer: 0,
       explain: "<b>What's up?</b> é um cumprimento informal, tipo <i>E aí?</i> Nada a ver com “em cima”."},
      {type: "build", kind: "Expressão secreta", dialog: [["Leo", "What's up?"]], prompt: "Responda: “Nada de mais. E você?”",
       words: ["Not", "much.", "You?", "many", "Your", "up"], answer: "Not much. You?",
       explain: "<b>Not much</b> (nada de mais) e devolva com <b>You?</b>"},
      {type: "choice", kind: "Expressão secreta", dialog: [["Leo", "Hey! What's up?"]], prompt: "Qual é a resposta mais natural?",
      options: ["Not much. You?", "I'm 25.", "Good night!"], answer: 0,
      explain: "<b>Not much</b> = nada de mais. É a resposta padrão para <i>What's up?</i>"}
    ]
  },
  {
    id: "b1c2", block: "b1", after: "b1p4", prize: "crown",
    title: "My bad!", pt: "Foi mal!",
    reading: [
        {say: ["@", "Another secret: how friends apologize and say it's okay."], pt: "Outro segredo: como amigos pedem desculpa e dizem que está tudo bem."},
        {ex: "My bad!", pt: "Foi mal! (informal)"},
        {ex: "No worries!", pt: "Tranquilo! / Sem problema!"},
        {tip: "💡 Entre amigos, <b>My bad</b> e <b>No worries</b> são super comuns. Em situações formais, prefira <i>Sorry</i> e <i>No problem</i>."}
    ],
    questions: [
      {type: "choice", kind: "Expressão secreta", dialog: [["Maya", "Sorry, I'm late!"]], prompt: "Qual resposta mostra que está tudo bem?",
       options: ["No worries!", "My bad!", "Not much."], answer: 0,
       explain: "<b>No worries!</b> = tranquilo, sem problema. <i>My bad</i> é de quem errou."},
      {type: "choice", kind: "Expressão secreta", situation: "Você esbarra no seu chefe numa reunião importante.",
       prompt: "O que é mais adequado dizer?", options: ["I'm so sorry!", "My bad, dude!", "No worries!"], answer: 0,
       explain: "Em situação formal, prefira <b>I'm so sorry</b>. <i>My bad</i> é para amigos."},
      {type: "choice", kind: "Expressão secreta", situation: "Você esbarra no seu amigo e derruba o café dele.",
      prompt: "O que você diz?", options: ["My bad! Sorry!", "No worries!", "You're welcome!"], answer: 0,
      explain: "Quem errou diz <b>My bad!</b> E o amigo provavelmente responde <i>No worries!</i>"}
    ]
  },
  {
    id: "b2c1", block: "b2", after: "b2p2", prize: "cap",
    title: "I'm swamped!", pt: "Estou atolado!",
    reading: [
        {say: ["@", "Busy day? Here's how to say it like a native."], pt: "Dia corrido? Veja como dizer igual a um nativo."},
        {ex: "I'm swamped!", pt: "Estou atolado de coisas para fazer!"},
        {ex: "It's been a long day.", pt: "Foi um dia longo/cansativo."},
        {tip: "💡 <b>Swamped</b> vem de <i>swamp</i> (pântano): é estar “afundado” em tarefas."}
    ],
    questions: [
      {type: "choice", kind: "Expressão secreta", prompt: "Como se diz “Foi um dia longo.”?",
       options: ["It's been a long day.", "It was a big day long.", "Today is long day."], answer: 0,
       explain: "<b>It's been a long day</b> é o jeito natural de dizer que o dia foi cansativo."},
      {type: "choice", kind: "Expressão secreta", situation: "Você está atolado de trabalho.", dialog: [["Leo", "Want to grab lunch?"]],
       prompt: "O que você responde?", options: ["Sorry, I'm swamped today!", "Yes, I'm swamp.", "I'm a swamp."], answer: 0,
       explain: "<b>I'm swamped</b> = estou atolado. <i>I'm a swamp</i> seria “eu sou um pântano” 😄"},
      {type: "choice", kind: "Expressão secreta", dialog: [["Maya", "Sorry, I can't talk now. I'm swamped!"]], prompt: "O que a Maya quis dizer?",
      options: ["Que está cheia de coisas para fazer", "Que está molhada", "Que está de folga hoje"], answer: 0,
      explain: "<b>I'm swamped</b> = estou atolado(a) de trabalho, sem tempo nenhum."}
    ]
  },
  {
    id: "b2c2", block: "b2", after: "b2p4", prize: "flower",
    title: "Let's hang out!", pt: "Bora sair!",
    reading: [
        {say: ["@", "Weekend plans! Two expressions everybody uses."], pt: "Planos de fim de semana! Duas expressões que todo mundo usa."},
        {ex: "Let's hang out on Saturday!", pt: "Bora sair/fazer algo no sábado!"},
        {ex: "I binge-watch series on weekends.", pt: "Eu maratono séries nos fins de semana."},
        {tip: "💡 <b>Hang out</b> é passar tempo junto, sem um plano fixo. <b>Binge-watch</b> é maratonar série."}
    ],
    questions: [
      {type: "choice", kind: "Expressão secreta", dialog: [["Leo", "I binge-watched the whole series this weekend."]],
       prompt: "O que o Leo fez?", options: ["Maratonou a série inteira no fim de semana", "Trabalhou o fim de semana inteiro", "Assistiu um episódio só"], answer: 0,
       explain: "<b>Binge-watch</b> = maratonar. <i>The whole series</i> = a série inteira."},
      {type: "choice", kind: "Expressão secreta", prompt: "Complete a frase", sentence: "Do you want to hang ___ tonight?",
       options: ["out", "on", "up"], answer: 0,
       explain: "<b>Hang out</b> = sair, passar um tempo juntos. (<i>hang on</i> = espera; <i>hang up</i> = desligar o telefone)"},
      {type: "build", kind: "Expressão secreta", situation: "Você quer chamar a Maya para fazer algo no fim de semana.",
      prompt: "Monte: “Bora sair no sábado!”", words: ["Let's", "hang", "out", "on", "Saturday!", "in", "with"],
      answer: "Let's hang out on Saturday!",
      explain: "<b>Let's hang out</b> = bora sair / passar um tempo juntos. Dia da semana usa <b>on</b>."}
    ]
  },
  {
    id: "b3c1", block: "b3", after: "b3p2", prize: "chefHat",
    title: "It's on me!", pt: "Essa é por minha conta!",
    reading: [
        {say: ["@", "Psst… two secret expressions for when the check arrives."], pt: "Psiu… duas expressões secretas para quando a conta chega."},
        {ex: "It's on me!", pt: "Essa é por minha conta! / Eu pago!"},
        {ex: "Let's split the check.", pt: "Vamos rachar a conta."},
        {tip: "💡 <b>It's on me</b> = eu pago. Se for a outra pessoa: <b>It's on you!</b> E <b>split</b> = dividir, rachar."}
    ],
    questions: [
      {type: "choice", kind: "Expressão secreta", dialog: [["Leo", "Put your wallet away. It's on me!"]], prompt: "O que o Leo quis dizer?",
       options: ["Que ele vai pagar", "Que a carteira está com ele", "Que a conta caiu em cima dele"], answer: 0,
       explain: "<b>It's on me!</b> = eu pago / é por minha conta."},
      {type: "build", kind: "Expressão secreta", situation: "Você quer dividir a conta com a Maya.", prompt: "Monte: “Vamos rachar a conta.”",
       words: ["Let's", "split", "the", "check.", "divide", "broke"], answer: "Let's split the check.",
       explain: "<b>Split the check</b> (ou <i>split the bill</i>) = rachar a conta."},
      {type: "choice", kind: "Expressão secreta", situation: "Seu amigo pagou o almoço ontem. Hoje você quer pagar.",
      prompt: "O que você diz?", options: ["Today it's on me!", "Today it's on you!", "Today I'm on it!"], answer: 0,
      explain: "Quem paga diz <b>It's on me</b>. <i>I'm on it</i> = estou cuidando disso, outra coisa."}
    ]
  },
  {
    id: "b3c2", block: "b3", after: "b3p4", prize: "golden",
    title: "What a steal!", pt: "Que pechincha!",
    reading: [
        {say: ["@", "Shopping secret: how to say something is super cheap… or way too expensive."], pt: "Segredo das compras: como dizer que algo está baratíssimo… ou caro demais."},
        {ex: "What a steal!", pt: "Que pechincha! (preço ótimo)"},
        {ex: "That's a rip-off!", pt: "Isso é um roubo! (caro demais)"},
        {tip: "💡 Como verbo, <b>steal</b> é roubar, mas <b>a steal</b> é uma pechincha. Já <b>a rip-off</b> é quando o preço é um absurdo."}
    ],
    questions: [
      {type: "choice", kind: "Expressão secreta", dialog: [["Maya", "These shoes were only ten dollars!"]], prompt: "Qual é a reação natural?",
       options: ["What a steal!", "What a rip-off!", "Steal them!"], answer: 0,
       explain: "Preço ótimo = <b>What a steal!</b> <i>Rip-off</i> é o contrário."},
      {type: "choice", kind: "Expressão secreta", situation: "Uma garrafinha de água custa 9 dólares no aeroporto.", prompt: "O que você diz?",
       options: ["That's a rip-off!", "That's a steal!", "That's on me!"], answer: 0,
       explain: "Caro demais = <b>That's a rip-off!</b>"},
      {type: "choice", kind: "Expressão secreta", dialog: [["Leo", "I got this jacket for 20 bucks. It was a steal!"]], prompt: "O que o Leo disse da jaqueta?",
      options: ["Que comprou muito barato", "Que roubou a jaqueta", "Que pagou caro demais"], answer: 0,
      explain: "<b>It was a steal</b> = foi uma pechincha. <b>Bucks</b> = dólares, informal."}
    ]
  },
  {
    id: "b4c1", block: "b4", after: "b4p2", prize: "pilotCap",
    title: "I'm jet-lagged!", pt: "Estou com jet lag!",
    reading: [
        {say: ["@", "Psst… a secret for long trips: what to say when your body is in another time zone!"], pt: "Psiu… um segredo para viagens longas: o que dizer quando o seu corpo está em outro fuso!"},
        {ex: "I'm so jet-lagged!", pt: "Estou morto de jet lag! (cansado pelo fuso horário)"},
        {ex: "I took a red-eye.", pt: "Peguei um voo noturno (de madrugada)."},
        {tip: "💡 <b>Jet-lagged</b> = cansado e trocado por causa do fuso. <b>Red-eye</b> é o voo que vara a madrugada: você chega de olho vermelho 😴"}
    ],
    questions: [
      {type: "choice", kind: "Expressão secreta", dialog: [["Maya", "I just flew in from Tokyo. I'm so jet-lagged!"]], prompt: "Como a Maya está?",
       options: ["Cansada e trocada por causa do fuso", "Atrasada para o voo", "Com medo de avião"], answer: 0,
       explain: "<b>Jet-lagged</b> = sentindo o fuso horário: sono na hora errada e cansaço."},
      {type: "choice", kind: "Expressão secreta", prompt: "O que é um “red-eye”?",
       options: ["Um voo que vara a madrugada", "Um voo com atraso", "Um assento na janela"], answer: 0,
       explain: "<b>A red-eye (flight)</b> = voo noturno. Você chega cansado, de olho vermelho."},
      {type: "build", kind: "Expressão secreta", situation: "Você chegou de uma viagem longa e não consegue dormir.",
       prompt: "Monte: “Estou com muito jet lag!”", words: ["I'm", "so", "jet-lagged!", "very", "tired", "with"],
       answer: "I'm so jet-lagged!",
       explain: "<b>I'm so jet-lagged!</b> Todo viajante entende na hora."}
    ]
  },
  {
    id: "b4c2", block: "b4", after: "b4p4", prize: "aviators",
    title: "Hit the road!", pt: "Pé na estrada!",
    reading: [
        {say: ["@", "Two travel expressions natives love. Ready to go?"], pt: "Duas expressões de viagem que os nativos adoram. Pronto para ir?"},
        {ex: "Let's hit the road!", pt: "Vamos pegar a estrada! / Bora!"},
        {ex: "I travel light.", pt: "Eu viajo com pouca bagagem."},
        {tip: "💡 <b>Hit the road</b> não é bater na estrada: é partir, ir embora. <b>Travel light</b> = viajar só com o essencial."}
    ],
    questions: [
      {type: "choice", kind: "Expressão secreta", dialog: [["Leo", "It's getting late. Let's hit the road!"]], prompt: "O que o Leo quer?",
       options: ["Ir embora / partir", "Bater o carro", "Ficar mais um pouco"], answer: 0,
       explain: "<b>Hit the road</b> = pegar a estrada, ir embora."},
      {type: "choice", kind: "Expressão secreta", situation: "Você só leva uma mochila pequena nas viagens.", prompt: "Como você diz isso?",
       options: ["I travel light.", "I travel thin.", "I travel easy bag."], answer: 0,
       explain: "<b>Travel light</b> = viajar com pouca bagagem."},
      {type: "choice", kind: "Expressão secreta", dialog: [["Maya", "Only one backpack for two weeks? Wow, you really travel light!"]], prompt: "O que a Maya disse?",
       options: ["Que você viaja com pouca bagagem", "Que a sua mala é leve de carregar só hoje", "Que você viaja de dia"], answer: 0,
       explain: "<b>You travel light</b> = você viaja com pouca coisa."}
    ]
  },
  {
    id: "b5c1", block: "b5", after: "b5p2", prize: "headband",
    title: "Under the weather", pt: "Meio indisposto",
    reading: [
        {say: ["@", "Here's a secret: a nicer way to say you're a little sick."], pt: "Um segredo: um jeito mais leve de dizer que está meio doente."},
        {ex: "I'm feeling a bit under the weather.", pt: "Estou meio indisposto(a) / meio mal."},
        {ex: "Get well soon!", pt: "Melhoras!"},
        {tip: "💡 <b>Under the weather</b> não tem a ver com o clima: é estar meio mal, sem nada grave. E para desejar melhoras: <b>Get well soon!</b>"}
    ],
    questions: [
      {type: "choice", kind: "Expressão secreta", dialog: [["Leo", "I can't come today. I'm a bit under the weather."]], prompt: "Por que o Leo não vem?",
       options: ["Está meio doente", "Está chovendo muito", "Está sem tempo"], answer: 0,
       explain: "<b>Under the weather</b> = indisposto, meio doente."},
      {type: "choice", kind: "Expressão secreta", situation: "Sua colega está gripada e não veio trabalhar.", prompt: "Que mensagem você manda?",
       options: ["Get well soon!", "Get good fast!", "Be well quick!"], answer: 0,
       explain: "<b>Get well soon!</b> = melhoras!"},
      {type: "build", kind: "Expressão secreta", situation: "Você acordou meio mal.", prompt: "Monte: “Estou meio indisposto.”",
       words: ["I'm", "a", "bit", "under", "the", "weather.", "below", "climate"], answer: "I'm a bit under the weather.",
       explain: "<b>A bit</b> = um pouco. <b>Under the weather</b> = indisposto."}
    ]
  },
  {
    id: "b5c2", block: "b5", after: "b5p4", prize: "starClip",
    title: "Take it easy!", pt: "Vai com calma!",
    reading: [
        {say: ["@", "One more secret: how to tell someone to relax and rest."], pt: "Mais um segredo: como dizer para alguém relaxar e descansar."},
        {ex: "Take it easy!", pt: "Vai com calma! / Descansa!"},
        {ex: "I need to rest up.", pt: "Preciso descansar e recuperar as energias."},
        {tip: "💡 <b>Take it easy</b> serve para “relaxa” e também como despedida: <i>Take it easy!</i> = se cuida!"}
    ],
    questions: [
      {type: "choice", kind: "Expressão secreta", dialog: [["Doctor", "You need to take it easy this week."]], prompt: "O que o médico recomendou?",
       options: ["Pegar leve e descansar", "Tomar o remédio fácil", "Fazer muito exercício"], answer: 0,
       explain: "<b>Take it easy</b> = pegar leve, ir com calma."},
      {type: "choice", kind: "Expressão secreta", situation: "Você está se despedindo de um amigo no fim do dia.", prompt: "Qual despedida é natural?",
       options: ["Take it easy!", "Take it hard!", "Take easy you!"], answer: 0,
       explain: "<b>Take it easy!</b> também é um “tchau, se cuida!”."},
      {type: "choice", kind: "Expressão secreta", prompt: "Complete a frase", sentence: "After the trip, I need to rest ___.",
       options: ["up", "down", "on"], answer: 0,
       explain: "<b>Rest up</b> = descansar bem, recuperar as energias."}
    ]
  },
  {
    id: "b6c1", block: "b6", after: "b6p2", prize: "headphones",
    title: "Let's touch base!", pt: "Vamos alinhar!",
    reading: [
        {say: ["@", "Psst… office secret! Two phrases you'll hear in every company."], pt: "Psiu… segredo de escritório! Duas frases que você vai ouvir em toda empresa."},
        {ex: "Let's touch base tomorrow.", pt: "Vamos alinhar / conversar rapidinho amanhã."},
        {ex: "We're on the same page.", pt: "Estamos alinhados / pensando igual."},
        {tip: "💡 <b>Touch base</b> = fazer um contato rápido para alinhar. <b>On the same page</b> = na mesma página, de acordo."}
    ],
    questions: [
      {type: "choice", kind: "Expressão secreta", dialog: [["Emma", "Let's touch base on Monday about the project."]], prompt: "O que a Emma propôs?",
       options: ["Conversar rapidinho na segunda para alinhar", "Encerrar o projeto na segunda", "Tocar na base do projeto"], answer: 0,
       explain: "<b>Touch base</b> = fazer um contato rápido para alinhar as coisas."},
      {type: "choice", kind: "Expressão secreta", situation: "No fim da reunião você quer confirmar que todos concordam.", prompt: "O que você pergunta?",
       options: ["Are we all on the same page?", "Are we all in the same book?", "Are we all on one paper?"], answer: 0,
       explain: "<b>On the same page</b> = alinhados, de acordo."},
      {type: "build", kind: "Expressão secreta", situation: "Você quer marcar um papo rápido com seu colega amanhã.", prompt: "Monte: “Vamos alinhar amanhã.”",
       words: ["Let's", "touch", "base", "tomorrow.", "align", "in"], answer: "Let's touch base tomorrow.",
       explain: "<b>Let's touch base…</b> é super comum em e-mails e reuniões."}
    ]
  },
  {
    id: "b6c2", block: "b6", after: "b6p4", prize: "roundGlasses",
    title: "Piece of cake!", pt: "Moleza!",
    reading: [
        {say: ["@", "Two more secrets: one for easy tasks, one for big efforts."], pt: "Mais dois segredos: um para tarefas fáceis e outro para grandes esforços."},
        {ex: "It's a piece of cake!", pt: "É moleza! / É fácil!"},
        {ex: "I'll give it my best shot.", pt: "Vou dar o meu melhor."},
        {tip: "💡 <b>A piece of cake</b> = um pedaço de bolo… ou seja, moleza! <b>Give it my best shot</b> = tentar com tudo."}
    ],
    questions: [
      {type: "choice", kind: "Expressão secreta", dialog: [["Leo", "Don't worry about the report. It's a piece of cake!"]], prompt: "O que o Leo disse do relatório?",
       options: ["Que é fácil", "Que é sobre bolos", "Que é muito difícil"], answer: 0,
       explain: "<b>A piece of cake</b> = moleza."},
      {type: "choice", kind: "Expressão secreta", situation: "Seu chefe te deu uma tarefa difícil e você quer mostrar empenho.", prompt: "O que você diz?",
       options: ["I'll give it my best shot!", "I'll give it my best shoot!", "I'll shot my best!"], answer: 0,
       explain: "<b>Give it my best shot</b> = dar o meu melhor. (<i>shot</i>, não <i>shoot</i>)"},
      {type: "choice", kind: "Expressão secreta", prompt: "Qual é o contrário de “a piece of cake”?",
       options: ["It's really hard.", "It's really sweet.", "It's a big cake."], answer: 0,
       explain: "Se <b>a piece of cake</b> é moleza, o contrário é <b>really hard</b> (bem difícil)."}
    ]
  },
  {
    id: "b7c1", block: "b7", after: "b7p2", prize: "beret",
    title: "You can say that again!", pt: "Falou tudo!",
    reading: [
        {say: ["@", "Secret! How natives say they REALLY agree."], pt: "Segredo! Como os nativos dizem que concordam MUITO."},
        {ex: "You can say that again!", pt: "Falou tudo! / Nem me fale!"},
        {ex: "Tell me about it!", pt: "Nem me fale! / Pois é!"},
        {tip: "💡 <b>You can say that again!</b> não pede para repetir: quer dizer “concordo totalmente”. <b>Tell me about it!</b> também não pede detalhes: é “nem me fale”."}
    ],
    questions: [
      {type: "choice", kind: "Expressão secreta", dialog: [["Maya", "Mondays are the worst!"], ["Leo", "You can say that again!"]], prompt: "O que o Leo quis dizer?",
       options: ["Que concorda totalmente", "Que não ouviu e quer que ela repita", "Que gosta de segunda"], answer: 0,
       explain: "<b>You can say that again!</b> = falou tudo, concordo totalmente."},
      {type: "choice", kind: "Expressão secreta", dialog: [["Leo", "This traffic is terrible!"]], prompt: "Você concorda e também está irritado. O que diz?",
       options: ["Tell me about it!", "Tell me more, please.", "Say me about it!"], answer: 0,
       explain: "<b>Tell me about it!</b> = nem me fale! Mostra que você sente o mesmo."},
      {type: "choice", kind: "Expressão secreta", situation: "Alguém diz “Tell me about it!” logo depois de você reclamar do calor.", prompt: "O que a pessoa quis dizer?",
       options: ["Que também está sofrendo com o calor", "Que quer que você explique o calor", "Que não entendeu"], answer: 0,
       explain: "<b>Tell me about it!</b> aqui é concordar: “nem me fale!”"}
    ]
  },
  {
    id: "b7c2", block: "b7", after: "b7p4", prize: "silver",
    title: "Long story short", pt: "Resumindo…",
    reading: [
        {say: ["@", "Last secret of the block: how to finish a story fast… and change the subject!"], pt: "Último segredo do bloco: como terminar uma história rápido… e mudar de assunto!"},
        {ex: "Long story short, we missed the flight.", pt: "Resumindo, perdemos o voo."},
        {ex: "By the way, did you see Leo?", pt: "Aliás / A propósito, você viu o Leo?"},
        {tip: "💡 <b>Long story short</b> = resumindo a história. <b>By the way</b> (ou <b>BTW</b>) = aliás, falando nisso."}
    ],
    questions: [
      {type: "choice", kind: "Expressão secreta", dialog: [["Maya", "…and then the car broke down. Long story short, we got home at 3 a.m."]], prompt: "O que “long story short” mostra?",
       options: ["Que ela está resumindo o final da história", "Que a história foi curta", "Que ela vai contar tudo de novo"], answer: 0,
       explain: "<b>Long story short</b> = resumindo. Pula os detalhes e vai direto ao fim."},
      {type: "build", kind: "Expressão secreta", situation: "Você quer mudar de assunto e perguntar do show.", prompt: "Monte: “Aliás, você foi ao show?”",
       words: ["By", "the", "way,", "did", "you", "go", "to", "the", "concert?", "show", "went"], answer: "By the way, did you go to the concert?",
       explain: "<b>By the way</b> = aliás. <b>Concert</b> = show de música."},
      {type: "choice", kind: "Expressão secreta", prompt: "Numa mensagem, o que significa “BTW”?",
       options: ["By the way (aliás)", "Bring the water (traga a água)", "Back to work (de volta ao trabalho)"], answer: 0,
       explain: "<b>BTW</b> = <i>by the way</i> = aliás, falando nisso."}
    ]
  },
  {
    id: "b8c1", block: "b8", after: "b8p4", prize: "cowboyHat",
    title: "Time flies!", pt: "O tempo voa!",
    reading: [
        {say: ["@", "Secret! What to say when you meet someone after many years."], pt: "Segredo! O que dizer ao reencontrar alguém depois de muitos anos."},
        {ex: "Time flies!", pt: "O tempo voa!"},
        {ex: "Back in the day, there were no cell phones.", pt: "Antigamente, não havia celulares."},
        {tip: "💡 <b>Back in the day</b> = antigamente, na minha época. Tem um tom de saudade."}
    ],
    questions: [
      {type: "choice", kind: "Expressão secreta", dialog: [["Maya", "Is your son twelve already? Time flies!"]], prompt: "O que a Maya quis dizer?",
       options: ["Que o tempo passou rápido", "Que o menino gosta de voar", "Que ela está atrasada"], answer: 0,
       explain: "<b>Time flies!</b> = o tempo voa!"},
      {type: "choice", kind: "Expressão secreta", prompt: "Complete a frase", sentence: "___, we used to write letters.",
       options: ["Back in the day", "Back to the day", "Back the day"], answer: 0,
       explain: "<b>Back in the day</b> = antigamente. Combina com <b>used to</b>."},
      {type: "build", kind: "Expressão secreta", situation: "Você fala da infância do seu avô.", prompt: "Monte: “Antigamente, tudo era mais barato.”",
       words: ["Back", "in", "the", "day,", "everything", "was", "cheaper.", "at", "more"], answer: "Back in the day, everything was cheaper.",
       explain: "<b>Cheap → cheaper</b>, sem <i>more</i>."}
    ]
  },
  {
    id: "b9c1", block: "b9", after: "b9p4", prize: "wizardHat",
    title: "Play it by ear", pt: "Decidir na hora",
    reading: [
        {say: ["@", "No plan? No problem! Here's how natives say it."], pt: "Sem plano? Sem problema! Olha como os nativos dizem."},
        {ex: "Let's play it by ear.", pt: "Vamos decidir na hora."},
        {ex: "Can I take a rain check?", pt: "Pode ficar para a próxima?"},
        {tip: "💡 <b>Play it by ear</b> vem da música: tocar de ouvido, sem partitura. <b>Take a rain check</b> recusa agora, mas deixa o convite em aberto."}
    ],
    questions: [
      {type: "choice", kind: "Expressão secreta", dialog: [["Leo", "Where are we going after dinner?"], ["Maya", "Let's play it by ear."]], prompt: "O que a Maya quis dizer?",
       options: ["Que decidem na hora", "Que vão ouvir música", "Que não ouviu a pergunta"], answer: 0,
       explain: "<b>Play it by ear</b> = ver na hora, sem plano fechado."},
      {type: "choice", kind: "Expressão secreta", situation: "Te convidaram para um café. Hoje não dá, mas você quer ir outro dia.", prompt: "O que você diz?",
       options: ["Can I take a rain check?", "I don't like rain.", "Can I check the rain?"], answer: 0,
       explain: "<b>Take a rain check</b> = deixar para a próxima. Nada a ver com chuva."},
      {type: "build", kind: "Expressão secreta", situation: "Ninguém sabe se vai chover amanhã.", prompt: "Monte: “Não sei. Vamos decidir na hora.”",
       words: ["I", "don't", "know.", "Let's", "play", "it", "by", "ear.", "hear", "for"], answer: "I don't know. Let's play it by ear.",
       explain: "<b>Ear</b> = ouvido. <i>Hear</i> é o verbo ouvir."}
    ]
  },
  {
    id: "b10c1", block: "b10", after: "b10p4", prize: "heartGlasses",
    title: "Sleep on it", pt: "Pensar com calma",
    reading: [
        {say: ["@", "Big decision? Don't answer now. Here's the secret!"], pt: "Decisão grande? Não responda agora. Aqui vai o segredo!"},
        {ex: "Let me sleep on it.", pt: "Deixa eu pensar com calma até amanhã."},
        {ex: "It's not rocket science!", pt: "Não é nenhum bicho de sete cabeças!"},
        {tip: "💡 <b>Sleep on it</b> = deixar para decidir depois de uma noite de sono. <b>Rocket science</b> = ciência de foguetes: algo muito difícil."}
    ],
    questions: [
      {type: "choice", kind: "Expressão secreta", dialog: [["Leo", "Do you want to buy the car?"], ["Maya", "Let me sleep on it."]], prompt: "O que a Maya vai fazer?",
       options: ["Pensar e responder depois", "Dormir no carro", "Recusar na hora"], answer: 0,
       explain: "<b>Sleep on it</b> = pensar com calma, decidir amanhã."},
      {type: "choice", kind: "Expressão secreta", situation: "Seu amigo acha difícil trocar uma lâmpada. Você quer animar.", prompt: "O que você diz?",
       options: ["Come on, it's not rocket science!", "Come on, it's rocket science!", "Come on, sleep on it!"], answer: 0,
       explain: "<b>It's not rocket science</b> = não é tão difícil assim."},
      {type: "build", kind: "Expressão secreta", situation: "Te ofereceram um emprego e pediram a resposta agora.", prompt: "Monte: “Posso pensar com calma até amanhã?”",
       words: ["Can", "I", "sleep", "on", "it?", "in", "dream"], answer: "Can I sleep on it?",
       explain: "É <b>on</b> it, e não <i>in</i>."}
    ]
  },
  {
    id: "b11c1", block: "b11", after: "b11p4", prize: "fedora",
    title: "With a grain of salt", pt: "Com um pé atrás",
    reading: [
        {say: ["@", "Not everything you hear is true. Natives have a salty secret!"], pt: "Nem tudo o que você ouve é verdade. Os nativos têm um segredo salgado!"},
        {ex: "Take it with a grain of salt.", pt: "Leve isso com um pé atrás."},
        {ex: "I heard it through the grapevine.", pt: "Fiquei sabendo por aí."},
        {tip: "💡 <b>With a grain of salt</b> = desconfiando um pouco. <b>Through the grapevine</b> = pelo boca a boca, sem fonte oficial."}
    ],
    questions: [
      {type: "choice", kind: "Expressão secreta", dialog: [["Maya", "Leo says he met a famous actor."], ["Você", "I'd take that with a grain of salt."]], prompt: "O que você quis dizer?",
       options: ["Que é melhor não acreditar totalmente", "Que o Leo cozinha bem", "Que o ator é simpático"], answer: 0,
       explain: "<b>With a grain of salt</b> = com um pé atrás."},
      {type: "choice", kind: "Expressão secreta", dialog: [["Leo", "How do you know they're getting married?"], ["Maya", "I heard it through the grapevine."]], prompt: "Como a Maya ficou sabendo?",
       options: ["Pelo boca a boca", "Pelos próprios noivos", "Numa plantação de uvas"], answer: 0,
       explain: "<b>Through the grapevine</b> = ouvi por aí."},
      {type: "build", kind: "Expressão secreta", situation: "Um amigo leu um boato num site duvidoso.", prompt: "Monte: “Leve isso com um pé atrás.”",
       words: ["Take", "it", "with", "a", "grain", "of", "salt.", "sugar.", "foot"], answer: "Take it with a grain of salt.",
       explain: "Em português é um pé atrás. Em inglês, um grão de <b>sal</b>."}
    ]
  },
  {
    id: "b12c1", block: "b12", after: "b12p4", prize: "gradCap",
    title: "Agree to disagree", pt: "Cada um com a sua opinião",
    reading: [
        {say: ["@", "The last secret! How to end a debate and stay friends."], pt: "O último segredo! Como encerrar um debate e continuar amigos."},
        {ex: "Let's agree to disagree.", pt: "Cada um fica com a sua opinião."},
        {ex: "At the end of the day, we want the same thing.", pt: "No fim das contas, queremos a mesma coisa."},
        {tip: "💡 <b>At the end of the day</b> quase nunca é “no fim do dia”: é “no fim das contas”, o que realmente importa."}
    ],
    questions: [
      {type: "choice", kind: "Expressão secreta", dialog: [["Leo", "Pineapple on pizza is great!"], ["Maya", "Never! Let's agree to disagree."]], prompt: "O que a Maya propôs?",
       options: ["Encerrar a discussão, cada um com a sua opinião", "Concordar com o Leo", "Brigar até alguém vencer"], answer: 0,
       explain: "<b>Agree to disagree</b> = aceitar que não vamos concordar."},
      {type: "choice", kind: "Expressão secreta", dialog: [["Maya", "At the end of the day, it's your decision."]], prompt: "O que a Maya quis dizer?",
       options: ["Que, no fim das contas, quem decide é você", "Que você decide à noite", "Que já é tarde para decidir"], answer: 0,
       explain: "<b>At the end of the day</b> = no fim das contas."},
      {type: "build", kind: "Expressão secreta", situation: "O debate não vai chegar a lugar nenhum.", prompt: "Monte: “Vamos aceitar que discordamos.”",
       words: ["Let's", "agree", "to", "disagree.", "with", "disagreeing."], answer: "Let's agree to disagree.",
       explain: "Depois de <b>agree to</b>, verbo normal: <b>disagree</b>."}
    ]
  }
];
