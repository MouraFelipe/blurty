/* Palavras válidas no minijogo de letras (inglês, 3 a 7 letras) e o significado em português.
   Lista: SCOWL / wordlist-english (níveis 10 e 20, palavras comuns), sem palavrões.
   Significados: Open Multilingual Wordnet (português), com revisão manual das palavras curtas e mais comuns.
   Formato de cada linha: palavra|palavra base (se for forma flexionada)|significado */
const WORDS_DATA = `abandon||abandonar; desocupar; evacuar
abide||aguentar; aturar; suportar
ability||abilidade; capacidade; habilidade
able||capaz; são
abolish||abolir; revogar; suprimir
abort||aborto; abortar; interromper
aborted|abort|aborto; abortar; interromper
aborts|abort|aborto; abortar; interromper
about||aproximadamente; cerca; cerca de
above||a mais; acima
abroad||além-mar; ao; de fora
absence||ausência; carência; falta
absent||ausente; ausentar; abstraído
absorb||assimilar; absorver
absorbs|absorb|assimilar; absorver
absurd||absurda; absurdo; risível
abuse||abusar; destratar; maltratar
abused|abuse|abusar; destratar; maltratar
abuses|abuse|abusar; destratar; maltratar
abusing|abuse|abusar; destratar; maltratar
abusive||injurioso; abusivo; fraudulento
abysmal||abismal; abissal
accent||acento; ênfase; tonicidade
accents|accent|acento; ênfase; tonicidade
accept||aceitar; admitir; obter
accepts|accept|aceitar; admitir; obter
access||acesso; admitância; abordagens
accord||compatibilizar; conceder; entregar
accords|accord|compatibilizar; conceder; entregar
account||crónica; crônica; história
accuse||acusar; arguir; criminar
accused|accuse|acusar; arguir; criminar
accuses|accuse|acusar; arguir; criminar
ace||ás; craque
achieve||adquirir; atingir; chegar a
acid||ácido; ácidos; acerbo
acorn||bolota
acquire||adquirir; atingir; comprar
acronym||acrografia; acrograma; acronimo
across||transversalmente
act||agir; ato
acted|act|agir; ato
acting|act|agir; ato
action||ação; atividade; ato
actions|action|ação; atividade; ato
active||agencioso; ativo
actor||actor; actriz; artista
actors|actor|actor; actriz; artista
acts|act|agir; ato
actual||efectivo; efetivo; real
acute||pontiagudo; forte; intenso
adapt||adaptar; adequar; ajustar
adapted|adapt|adaptar; adequar; ajustar
adapter||adaptador; benjamim
adapts|adapt|adaptar; adequar; ajustar
add||somar; adicionar
added|add|somar; adicionar
addict||adicto; viciado; viciada
addicts|addict|adicto; viciado; viciada
adding|add|somar; adicionar
address||dirigir; endereço
adds|add|somar; adicionar
adhere||aderir; colar
adhered|adhere|aderir; colar
adheres|adhere|aderir; colar
adjust||acertar; ajustar; alinhar
adjusts|adjust|acertar; ajustar; alinhar
admire||admirar; estimar; contemplar
admit||confessar; reconhecer; admitir
admits|admit|confessar; reconhecer; admitir
adopt||adoptar; adotar; assumir
adopted|adopt|adoptar; adotar; assumir
adopts|adopt|adoptar; adotar; assumir
adult||adulto; de maior; terceira idade
adults|adult|adulto; de maior; terceira idade
advance||avanço; progressão; progresso
advent||advento; chegada; vinda
adverse||adverso
advert||anúncio; propaganda; publicidade
adverts|advert|anúncio; propaganda; publicidade
advice||assessoramento; conselho; recomendação
advise||aconselhar; avisar; opiniar
advised|advise|aconselhar; avisar; opiniar
adviser||assessor; conselheiro; consultor
advises|advise|aconselhar; avisar; opiniar
aerial||antena; aéreo; etéreo
affair||interesse; intimidade; acontecimento
affairs||assuntos; negócios
affect||afetar; comprometer; aparentar
affects|affect|afetar; comprometer; aparentar
afford||dispor; poder; prover
afraid||receoso
after||após; atrás; depois
again||de novo; novamente; outra vez
against||contra
age||idade
aged|age|idade
agency||agência; agência governamental; escritório
agenda||cronograma; horário; plano
agent||agente; corretor; intermediário
agents|agent|agente; corretor; intermediário
ages|age|idade
aging|age|idade
ago||atrás (tempo)
agony||agonia; passamento; sofrimento
agree||acordar; concordar; consentir
agreed|agree|acordar; concordar; consentir
agrees|agree|acordar; concordar; consentir
ahead||adiante; ante; defronte
aid||ajuda; ajudar
aided|aid|ajuda; ajudar
aiding|aid|ajuda; ajudar
aids|aid|ajuda; ajudar
aim||objetivo; mirar
aimed|aim|objetivo; mirar
aiming|aim|objetivo; mirar
aims|aim|objetivo; mirar
air||ar
airport||aeródromo; aeroporto; aeroportos
akin||semelhante; cossangüineo
alarm||consternação; estupefação; medo
alarmed|alarm|consternação; estupefação; medo
alarms|alarm|consternação; estupefação; medo
alas|ala|desgraçadamente; infelizmente; lamentavelmente
albeit||embora
album||álbum
albums|album|álbum
alcohol||álcoois; álcool; bebida alcoólica
alert||alarmar; alertar
algebra||álgebra
alias||alias; apelido; nome falso
aliases|alias|alias; apelido; nome falso
alien||alheio; estrangeira; estrangeiro
aliens|alien|alheio; estrangeira; estrangeiro
align||alinhar
aligned|align|alinhar
aligns|align|alinhar
alike||parecido; semelhante; similar
alive||vivo
all||todo(s); tudo
allege||afirmar; alegar; declarar
alleged|allege|afirmar; alegar; declarar
alleges|allege|afirmar; alegar; declarar
allies|ally|aliado; aliada
allow||deixar; permitir; conceder
allowed|allow|deixar; permitir; conceder
allows|allow|deixar; permitir; conceder
ally||aliado; aliada
almost||perto de; por pouco; quase
alone||apenas; exclusivamente; exclusive
along||ao longo de; junto
aloud||emvozalta; ruidosamente
alpha||alfa; α
already||já
also||ainda; assim mesmo; idem
alter||alterar; modificar; mudar
altered|alter|alterar; modificar; mudar
alters|alter|alterar; modificar; mudar
always||sempre; invariavelmente; constantemente
amateur||aficionado; amador; amadora
amaze||admirar; assombrar; espantar
amazed|amaze|admirar; assombrar; espantar
amazes|amaze|admirar; assombrar; espantar
amazing|amaze|admirar; assombrar; espantar
amber||amarelo; âmbar; âmbar-cinzento
ambient||circundante
amend||emendar; retificar; aperfeiçoar
amended|amend|emendar; retificar; aperfeiçoar
amends|amend|emendar; retificar; aperfeiçoar
among||entre (vários)
amount||custo; número; quantidade
amounts|amount|custo; número; quantidade
amp||amplificador
ample||abundante; bastante; copioso
amuse||divertir; entreter; recrear
amused|amuse|divertir; entreter; recrear
amuses|amuse|divertir; entreter; recrear
amusing|amuse|divertir; entreter; recrear
anagram||anagrama
analog||análogo; analógico
analogy||analogia; relação analógica; símile
analyst||analista; psicanalista
analyze||analizar; examinar; analisar
anarchy||anarquia
anatomy||anatomia; carne; corpo
ancient||antiga; vetusto
and||e
angel||anjo; santo
angels|angel|anjo; santo
anger||cólera; ira; raiva
angle||ângulo; enfoque; angla
angles|angle|ângulo; enfoque; angla
angry||bravo; irado; irritado
anguish||agonia; angústia; tormento
animal||animal; besta; bicho
animals|animal|animal; besta; bicho
annoy||importunar; incomodar; irritar
annoyed|annoy|importunar; incomodar; irritar
annoys|annoy|importunar; incomodar; irritar
annual||anual; anuário
anomaly||anomalia
anorak||anoraque; parca
anoraks|anorak|anoraque; parca
another||outro
answer||responder; resposta; resultado
answers|answer|responder; resposta; resultado
antique||antiquado; defasado; démodé
anxious||ansiosa; ansioso; inquieto
any||algum; qualquer
anybody||alguém; qualquer um
anyhow||além de
anyone||alguém; qualquer um
anyway||além de
apart||à parte; isolado
apathy||apatia; langor; indiferença
apology||desculpa; excusa; apologia
appall||horrorizar; ofender; alarmar
appalls|appall|horrorizar; ofender; alarmar
appeal||apelo; petição; súplica
appeals|appeal|apelo; petição; súplica
appear||aparecer; surgir; sair
appears|appear|aparecer; surgir; sair
append||anexar
appends|append|anexar
apple||maçã; macieira; quadra
applied|apply|empregar; usar; utilizar
applies|apply|empregar; usar; utilizar
apply||empregar; usar; utilizar
appoint||nomear
approve||aprovar; deferir; sancionar
apt||apto; propenso
arc||arco
arcade||arcada; fliperama
arcane||arcano; misterioso; obscuro
arch||arquear; arco
archaic||antediluviano; arcaica; arcaico
archive||arquivo; ficheiro; arquivar
are||são; estão; somos
area||área; região
areas|area|ambiente; região; território
arena||domínio; esfera; arena
argue||argumentar; debater; discutir
argued|argue|argumentar; debater; discutir
argues|argue|argumentar; debater; discutir
arguing|argue|argumentar; debater; discutir
arise||originar-se; provir; surgir
arisen|arise|originar-se; provir; surgir
arises|arise|originar-se; provir; surgir
arising|arise|originar-se; provir; surgir
arm||braço
armed|arm|braço
arming|arm|braço
arms|arm|braço
army||exército; forças armadas; multidão
arose|arise|originar-se; provir; surgir
around||em volta; por volta de
arrange||arranjar; dispor; providenciar
array||array; ordem; arrumar
arrays|array|array; ordem; arrumar
arrest||apreender; prender; arresto
arrests|arrest|apreender; prender; arresto
arrival||chegar la-metaforicamente; chegada; vinda
arrive||chegar; vir; alcançar
arrived|arrive|chegar; vir; alcançar
arrives|arrive|chegar; vir; alcançar
arrow||flecha; seta
arrows|arrow|flecha; seta
art||arte
article||artigo; artigos; cláusula
artist||artista
artists|artist|artista
arts||artes liberais; ciências humanas
ascend||levantar-se; subir
ascends|ascend|levantar-se; subir
ash||cinza
ashamed||envergonhado
ashcan||ferro-velho; lixeira
ashes|ash|cinza
aside||à parte
ask||perguntar; pedir
asked|ask|perguntar; pedir
asking|ask|perguntar; pedir
asks|ask|perguntar; pedir
asleep||adormecido; dormente; formigando
aspect||faceta; aspecto; panorama
aspects|aspect|faceta; aspecto; panorama
assault||agredir; assaltar; atacar
assert||manter; sustentar; jurar
asserts|assert|manter; sustentar; jurar
assess||avaliar; estimar
asset||bem; propriedade; recurso
assets||activos; recursos; vozactiva
assign||atribuir; lotear; imputar
assigns|assign|atribuir; lotear; imputar
assist||ajudar; assistir; auxiliar
assists|assist|ajudar; assistir; auxiliar
assort||classificar
assorts|assort|classificar
assume||assumir; pressupor; presumir
assumed|assume|assumir; pressupor; presumir
assumes|assume|assumir; pressupor; presumir
assure||assegurar-se; certificar-se; garantir
assured|assure|assegurar-se; certificar-se; garantir
assures|assure|assegurar-se; certificar-se; garantir
ate||comeu (passado de eat)
atheism||ateísmo
atheist||atéia; ateísta; ateu
atlas||atlas; atlante
atom||átomo; partícula
atomic||atómico; atômico; nuclear
atoms|atom|átomo; partícula
attach||anexar; juntar; unir
attack||atacar; ataque; agredir
attacks|attack|atacar; ataque; agredir
attain||adquirir; atingir; chegar a
attempt||procurar; tentar; esforço
attend||ir a; ir ver; participar em
attends|attend|ir a; ir ver; participar em
attract||puxar; atrair
audible||audível
audio||som; audio
aunt||tia; tio
author||autor; autora; autoras
authors|author|autor; autora; autoras
autumn||outono
average||média; médio
avoid||evitar; obviar
avoided|avoid|evitar; obviar
avoids|avoid|evitar; obviar
await||aguardar; esperar
awaited|await|aguardar; esperar
awaits|await|aguardar; esperar
awake||acordado; desperto; acordar
award||galardão; prémio; prêmio
awarded|award|galardão; prémio; prêmio
awards|award|galardão; prémio; prêmio
aware||ciente; informado; consciente
away||embora
awful||abominável; apavorante; atroz
awfully||terrivelmente; horrivelmente; abissalmente
awkward||bisonho; desastrado; inábil
axes|axe|machado
axiom||adágio; aforismo; axioma
axioms|axiom|adágio; aforismo; axioma
axis||eixo
babies|baby|bebé; bebê; criança
baby||bebé; bebê; criança
back||de volta; coluna vertebral; costas
backed|back|de volta; coluna vertebral; costas
backing|back|de volta; coluna vertebral; costas
backlog||acúmulo; acumulação; existências
backs|back|de volta; coluna vertebral; costas
bad||ruim; mau
badge||crachá; distintivo; tarja
badly||gravemente; fracamente; pobremente
baffle||atordoar; contrariar; frustrar
baffled|baffle|atordoar; contrariar; frustrar
baffles|baffle|atordoar; contrariar; frustrar
bag||bolsa; sacola
baggage||bagagem; embrulho; mala
bags|bag|bolsa; sacola
bake||assar; cozer; fornear
baked|bake|assar; cozer; fornear
bakes|bake|assar; cozer; fornear
baking|bake|assar; cozer; fornear
balance||equilíbrio; compensar; equilibrar
ball||bola; esfera; orbe
ballet||balé
ballot||boletim; cédula; cédula eleitoral
balls|ball|bola; esfera; orbe
ban||proibir; proibição
banal||banal; batido; comun
banana||banana; bananeira
bananas|banana|banana; bananeira
band||círculo; grupo; ordem
bands|band|círculo; grupo; ordem
bang||bater; baterpalmas; explosão
bank||costa; margem; banco
banks|bank|costa; margem; banco
banned|ban|proibir; proibição
banner||bandeira; estandarte
banning|ban|proibir; proibição
bans|ban|proibir; proibição
bar||bar; barra
bare||descoberto; despido; nu
barely||dificilmente; logoque; quase não
bargain||pacto; pechinchar; regatear
bark||casca; súber; latido
barked|bark|casca; súber; latido
barking|bark|casca; súber; latido
barks|bark|casca; súber; latido
baroque||barroco
barred|bar|bar; barra
barrel||tubo; barril; tambor
barrier||barreira; obstáculo; bária
barring|bar|bar; barra
bars|bar|bar; barra
base||basar; fundamentar; base militar
based|base|basar; fundamentar; base militar
bases|base|basar; fundamentar; base militar
bash||festa
bashed|bash|festa
bashes|bash|festa
bashing|bash|festa
basic||basilar; canônico
basics||rudimentos; abc; abecê
basing|base|basar; fundamentar; base militar
basis||base
basket||cesta; cesto; aro
bass||baixo
basses|bass|baixo
bat||morcego; taco
batch||batch; coleção; ficheiro bat
bath||banheira; banho
baths|bath|banheira; banho
battery||acumuladores; bateria; baterias
battle||batalha; combate; luta
baud||baud; baud rate; velocidade baud
bay||baía
beach||costa; praia; praias
beam||trave; viga; sorrir
bean||fava; feijão
beans|bean|fava; feijão
bear||parir; ter; aguentar
beard||barba
bearded|beard|barba
beards|beard|barba
bearing|bear|parir; ter; aguentar
bears|bear|parir; ter; aguentar
beast||animal; besta; bicho
beasts|beast|animal; besta; bicho
beat||bater; vencer
beaten|beat|bater; derrotar; superar
beating|beat|bater; derrotar; superar
beats|beat|bater; derrotar; superar
beauty||beleza; mulher bela
became|become|estar; ficar; tornar
because||porque
become||estar; ficar; tornar
becomes|become|estar; ficar; tornar
bed||cama
bedroom||câmara; dormitório; habitação
beds|bed|cama
beef||bife; carne; carne bovina
been|be|estar; ser; existir
beers|beer|cerveja
before||antes; dantes; adiante
beg||implorar; pedir
began|begin|começar; iniciar
begin||começar; iniciar
begins|begin|começar; iniciar
begun|begin|começar; iniciar
behalf||interesse; lucro
behave||agir; atuar; comportar-se
behaved|behave|agir; atuar; comportar-se
behaves|behave|agir; atuar; comportar-se
behind||anca; ânus; bumbum
being|be|existência; ser; criatura
beings|being|existência; ser; criatura
belief||convicção; crença; fé
beliefs|belief|convicção; crença; fé
believe||acreditar; confiar; crer
bell||sino; campainha
bells|bell|sino; campainha
belong||fazer parte; pertencer; pertenecer
belongs|belong|fazer parte; pertencer; pertenecer
beloved||caro; prezado; querida
below||abaixode; debaixode; porbaixode
belt||correia; cinto
bench||banco; socalco
bend||dobrar; torcer; arquar
bending|bend|dobrar; torcer; arquar
bends|bend|dobrar; torcer; arquar
beneath||abaixode; debaixode; porbaixode
benefit||bem; benefício; adquirir
bent|bend|dobrar; torcer; arquar
beside||ao lado de
besides||além de; fora; ainda
best||melhor
bet||aposta; apostar
beta||beta; β; beterraba
bets|bet|aposta; apostar
better||melhor
betting|bet|aposta; apostar
between||entre (dois)
beware||precaver; precaver-se
beyond||para além
bias||preconceito; viés; diagonal
biased|bias|preconceito; viés; diagonal
biases|bias|preconceito; viés; diagonal
biasing|bias|preconceito; viés; diagonal
bible||bíblia
bicycle||bici; bicicleta; bicicletas
bid||lance; oferta
bidding|bid|lance; oferta
bids|bid|lance; oferta
big||grande
bigger||maior
biggest|big|grande
bigot||fanático
bigoted||preconceituoso
bigotry||fanatismo; preconceito
bill||conta; contas; factura
billion||bilhão; bilião; trilhão
bills|bill|conta; contas; factura
bin||lixeira
binary||estrela dupla; estrelas binárias; sistema binário
bind||aderir; amarrar; atar
binding|bind|aderir; amarrar; atar
binds|bind|aderir; amarrar; atar
biology||biologia; biota
bird||ave; pássaro; brasa
birds|bird|ave; pássaro; brasa
birth||nascimento; paternidade
biscuit||bolacha; biscoito; cookie
bishop||bispo
bit||pedaço; um pouco
bite||morder; mordedura; mordida
bites|bite|morder; mordedura; mordida
biting|bite|morder; mordedura; mordida
bitmap||bitmap (imagem de pixels)
bits|bit|pedaço; um pouco
bitten|bite|morder; mordedura; mordida
bitter||acrimonioso; amargo; acerbo
bizarre||bizarro; bizzaro; estranho
black||atro
blacks|black|atro
blade||folha; espada; gládio
blades|blade|folha; espada; gládio
blame||acusar; censurar; culpar
blamed|blame|acusar; censurar; culpar
blames|blame|acusar; censurar; culpar
blaming|blame|acusar; censurar; culpar
blank||em branco; refletivo; lacuna
blanket||coberta; cobertor; colcha
blanks|blank|em branco; refletivo; lacuna
blast||estrelar; baterpalmas; explosão
blasted|blast|estrelar; baterpalmas; explosão
blasts|blast|estrelar; baterpalmas; explosão
blatant||clamoroso
bless||abençoar; bendizer; benzer
blessed|bless|abençoar; bendizer; benzer
blesses|bless|abençoar; bendizer; benzer
blew|blow|porrada; choque; assoprar
blind||cego; invisual; cega
blindly||às cegas; cegamente
blink||pestanejar; piscar; piscamento
bliss||êxtase; nas nuvens; sétimo céu
blob||manchar
block||bloco; tijolos; barricar
blocked|block|bloco; tijolos; barricar
blocks|block|bloco; tijolos; barricar
blood||sangue; descendência; família
blow||porrada; choque; assoprar
blowing|blow|porrada; choque; assoprar
blown|blow|porrada; choque; assoprar
blows|blow|porrada; choque; assoprar
blue||azul; azulado
blues|blue|azul; azulado
blurb||texto curto de divulgação
board||comité; comitê; conselho
boards|board|comité; comitê; conselho
boat||barco; batel; bote
boats|boat|barco; batel; bote
bob||balançar
bobs|bob|balançar
bodies|body|cadáver; corpo; corpo humano
body||corpo
bog||pântano
bogged||atolado
bogging||atolando
boggle||surpreender
boggles|boggle|surpreender
bogs|bog|pântano
bogus||farsante
boil||ebulir; ferver; abcesso
boiled|boil|ebulir; ferver; abcesso
boiling|boil|ebulir; ferver; abcesso
boils|boil|ebulir; ferver; abcesso
bold||audacioso; audaz; bravo
bolt||raio; relâmpago; trovão
bombed|bomb|bomba; bombardear; bombear
bombing|bomb|bombardeio
bond||ligação; ligação química; obrigação
bone||osso; pérola; marrar
bones|bone|osso; pérola; marrar
bonus||bonificação; bônus; peteleco
book||livro; livros
booked|book|livro; livros
booking|book|livro; livros
booklet||brochura; folheto; livreto
books|book|livro; livros
boom||ribombo; estrelar
boost||aumentar; aumento
boot||bota; calçado; emoção
boots|boot|bota; calçado; emoção
border||borda; delimitação; fronteira
bore||aborrecer; cansar; causar aborrecimento
bored|bore|aborrecer; cansar; causar aborrecimento
boredom||aborrecimento; apatia; enfado
bores|bore|aborrecer; cansar; causar aborrecimento
boring|bore|aborrecer; cansar; causar aborrecimento
born|bear|parir; ter; aguentar
borne|bear|parir; ter; aguentar
borrow||adoptar; levar emprestado; pedir emprestado
borrows|borrow|adoptar; levar emprestado; pedir emprestado
boss||chefe
both||ambos
bother||importunar; incomodar; irritar
bothers|bother|importunar; incomodar; irritar
bottle||biberão; botelha; frasco
bottles|bottle|biberão; botelha; frasco
bottom||fundo; traseiro; anca
bought|buy|comprar
bounce||saltar; fazer saltar
bound||saltar
bounds|bound|saltar
bout||jogo; compulsão alimentar
bow||arco; reverência
bowl||tigela
box||caixa
boxes|box|caixa
boy||menino
boys|boy|menino
bracket||parêntesis; colchete; parêntese
brain||cérebro; encéfalo; agudez
brains|brain|cérebro; encéfalo; agudez
brake||freio; travão
brakes|brake|freio; travão
branch||broto; ramo; galho
brand||nome comercial; classe; faça
branded|brand|nome comercial; classe; faça
brands|brand|nome comercial; classe; faça
brass||bronze; latão; metais
brave||afoito; arrojado; brava
breach||inadimplência; não cumprimento; parada
bread||pão; dinheiro; grana
break||interromper; suspender; dividir
breaks|break|interromper; suspender; dividir
breath||respiração; alento; folêgo
breathe||espirar; respirar
bred|breed|estirpe; raça; desovar
breed||estirpe; raça; desovar
breeds|breed|estirpe; raça; desovar
breeze||aragem; brisa; maresia
brick||tejolo; tijolo
bricks|brick|tejolo; tijolo
bridge||ponte; ligar
bridges|bridge|ponte; ligar
brief||breve; curta; curto
briefly||brevemente; resumidamente
brigade||brigada
bright||brilhante; claro; luminoso
bring||levar; tirar; transmitir
brings|bring|levar; tirar; transmitir
broad||ampla; amplo; largo
broadly||em geral
broke|break|interromper; suspender; dividir
broken|break|interromper; suspender; dividir
brother||irmão; frade; amigo
brought|bring|levar; tirar; transmitir
brown||acastanhado; castanho; marrom
browse||navegar; dar uma olhada
browsed||navegou
browses||navega
brush||arvoredo (talhadia); escovar; raspar
brutal||bárbaro; brutal; cruel
bubble||bolha; borbulha; bolhadear
buck||dólar
bucket||balde; caçamba; cubeta
bucks|buck|dólar
budget||orçamento; verba; fazer orçamento
buffer|buff|amante
buffers||buffers; amortecedores
bug||inseto; erro de sistema
buggers|bugger|praticarsodomia; sodomizar
bugs|bug|inseto; erro de sistema
build||construir; edificar; desenvolver
builds|build|construir; edificar; desenvolver
built|build|construir; edificar; desenvolver
bulb||bolbo; cebola; lâmpada
bulbs|bulb|bolbo; cebola; lâmpada
bulk||ascendência; maioria; maioridade
bull||toiro; touro; besteira
bullet||bala; balaço
bullets|bullet|bala; balaço
bump||chocar; colidir; achar
bunch||aglomerado estelar; punhado; gangue
bundle||pacote; fardo; feixe
burden||carga; fardo; preocupação
buried|bury|enterrar; esconder; sepultar
buries|bury|enterrar; esconder; sepultar
burn||arder; carburar; queimar
burned|burn|arder; carburar; queimar
burning|burn|arder; carburar; queimar
burns|burn|arder; carburar; queimar
burnt|burn|arder; carburar; queimar
burst||arrebentar; estourar; explodir
bursts|burst|arrebentar; estourar; explodir
bury||enterrar; esconder; sepultar
burying|bury|enterrar; esconder; sepultar
bus||ônibus
buses|bus|ônibus
bush||arbusto; arbustos; arvoreta
buss||beijo; ósculo; beijar
bust||arruinar; destruir; fracasso
busy||ocupado
but||mas
butter||manteiga; amanteigar; pôr manteiga
button||botão
buttons|button|botão
buy||comprar
buyer||comprador; freguês
buyers|buyer|comprador; freguês
buying|buy|comprar
buys|buy|comprar
bye||tchau
bypass||contornar
byte||baite; byte
bytes|byte|baite; byte
cabbage||couve; repolho; vegetal
cabinet||armário; estante
cable||cabograma; telegrama; cabos
cabled|cable|cabograma; telegrama; cabos
cables|cable|cabograma; telegrama; cabos
cabling|cable|cabograma; telegrama; cabos
cage||gaiola; jaula
cake||bolo; cobrir
cakes|cake|bolo; cobrir
call||chamar; denominar; nomear
called|call|chamar; denominar; nomear
caller||visita; visitante
calling|call|chamar; denominar; nomear
calls|call|chamar; denominar; nomear
calm||calma; calmo; sereno
cam||câmera
came|come|ir; vir; chegar
camera||câmara; câmara fotográfica; câmara fotográfica(PT)
cameras|camera|câmara; câmara fotográfica; câmara fotográfica(PT)
camp||acampamento; acampamentos; acampar
camps|camp|acampamento; acampamentos; acampar
campus||campus; câmpus
can||poder (conseguir); lata
cancel||cancelar; compensar; anular
cancels|cancel|cancelar; compensar; anular
cancer||câncer; cancro
cannot||não pode
cans|can|poder (conseguir); lata
cant||calão; gíria; jargão
cap||boné; tampa
capable||capaz; adequado
capital||capital; fundos; letra maiúscula
caps|cap|boné; tampa
captain||capitão; patrão
capture||deleitar; deliciar; encantar
car||carro
carbon||carbono; papel-carbono; papel químico
card||carta; cartão; cartas geográficas
cards|card|carta; cartão; cartas geográficas
care||assintência; cuidado; cuidar
cared|care|assintência; cuidado; cuidar
career||ocupação; profissão; vocação
careers|career|ocupação; profissão; vocação
careful||atento; cautelosa; cuidadosa
cares|care|assintência; cuidado; cuidar
caring|care|assintência; cuidado; cuidar
carpet||alcatifa; carpete; tapete
carried|carry|carregar; levar; transportar
carrier||portador; porta-aviões; transportador
carries|carry|carregar; levar; transportar
carrot||cenoura
carrots|carrot|cenoura
carry||carregar; levar; transportar
cars|car|carro
cartoon||caricatura; cartoon; desenho animado
case||caso; exemplo; ocasião
cased|case|caso; exemplo; ocasião
cases|case|caso; exemplo; ocasião
cash||cache; dinheiro; em espécie
casing|case|caso; exemplo; ocasião
cast||elenco; eleger; escolher
casting|cast|elenco; eleger; escolher
castle||castelo; palácio; torre
casts|cast|elenco; eleger; escolher
casual||acidental; casual
cat||gato
catalog||catálogo; catalogação; catalogar
catch||agarrar; segurar
catches|catch|agarrar; segurar
cater||fornecer; prover; servir
catered|cater|fornecer; prover; servir
caters|cater|fornecer; prover; servir
cats|cat|gato
cattle||bovinos; gado; gado bovino
caught|catch|agarrar; segurar
causal||causal
cause||causar; fazer; provocar
caused|cause|causar; fazer; provocar
causes|cause|causar; fazer; provocar
causing|cause|causar; fazer; provocar
caution||admoestar; advertir; avisar
cave||caverna; furna; gruta
caveat||ressalva
cease||acabar; cessar; deixar
ceased|cease|acabar; cessar; deixar
ceases|cease|acabar; cessar; deixar
ceasing|cease|acabar; cessar; deixar
ceiling||tecto; teto
cell||célula; células; pilhas
cells|cell|célula; células; pilhas
censor||proibir
censors|censor|proibir
cent||centavo; cêntimo
center||jazida; centrar; centro
centers|center|jazida; centrar; centro
central||básico; central; fundamental
century||centúria; século; 100
certain||certo; inevitável; seguro
chain||cadeia; corrente
chains|chain|cadeia; corrente
chair||assento; cadeira; presidente
chairs|chair|assento; cadeira; presidente
chalk||cré; cal; metanfetamina
chamber||estância; câmara; quarto
chance||chance; oportunidade; azar
chances|chance|chance; oportunidade; azar
change||alterar; modificar; mudar
changed|change|alterar; modificar; mudar
changes|change|alterar; modificar; mudar
channel||canal; canaleta; transmitir
chaos||balbúrdia; caos; confusão
chaotic||caótico
chap||garoto; homem; macho
chapel||capela; ermida; igreja
chaps|chap|garoto; homem; macho
chapter||capítulo
char||carbonizar
charge||acusação; acusar; incriminar
charged|charge|acusação; acusar; incriminar
charges|charge|acusação; acusar; incriminar
charity||caridade; doação
charm||charme; deleitar; deliciar
charmed|charm|charme; deleitar; deliciar
charms|charm|charme; deleitar; deliciar
chars||carboniza
chart||carta náutica; gráfico; mapa
charter||fretamento; alugar; fretar
charts|chart|carta náutica; gráfico; mapa
chase||caçar; perseguir; caçada
chased|chase|caçar; perseguir; caçada
chases|chase|caçar; perseguir; caçada
chasing|chase|caçar; perseguir; caçada
chat||bater papo; papear; bate-papo
chats|chat|bater papo; papear; bate-papo
chatted|chat|bater papo; papear; bate-papo
cheap||barata; barato; espalhafatoso
cheaper|cheap|barata; barato; espalhafatoso
cheaply||barato
cheat||arrancar; calotear; defraudar
cheated|cheat|arrancar; calotear; defraudar
cheats|cheat|arrancar; calotear; defraudar
check||checar; conferir; cheque
checked|check|checar; conferir; cheque
checker||verificador
checks|check|checar; conferir; cheque
cheek||bochecha; anca; banda
cheer||aprovação; alentar; dar coragem
cheers|cheer|aprovação; alentar; dar coragem
cheese||queijo
chemist||boticário; químico; farmacêutico
chess||xadrez
chest||peito; seio; arca
chew||mascar; mastigar; mastigação
chewed|chew|mascar; mastigar; mastigação
chewing|chew|mascar; mastigar; mastigação
chews|chew|mascar; mastigar; mastigação
chicken||frango; galinha; galo
chief||principal; proficiente; cabeça
child||criança; frite; jovem
chip||apara; quebrar
chips|chip|apara; quebrar
choice||escolha; selecção; seleção
choices|choice|escolha; selecção; seleção
choir||coro
choose||escolher; selecionar; optar
chooses|choose|escolher; selecionar; optar
chop||cortar; decepar; picar
chopped|chop|cortar; decepar; picar
chops|chop|cortar; decepar; picar
choral||coral
chord||corda; acorde; compatibilizar
chorus||coro; estribilho; refrão
chose|choose|escolher; selecionar; optar
chosen|choose|escolher; selecionar; optar
chuck||atirar; lançar
chucked|chuck|atirar; lançar
chucks|chuck|atirar; lançar
chunk||bola; grupo; torrão
chunks|chunk|bola; grupo; torrão
church||cristianismo; igreja; igrejas
cider||cidra; sidra
cinema||cine; cinema; indústria cinematográfica
circa||cerca de
circle||círculo; grupo; ordem
circles|circle|círculo; grupo; ordem
circuit||circuito; circuito elétrico; caminhada
cite||aludir; citar; mencionar
cited|cite|aludir; citar; mencionar
cites|cite|aludir; citar; mencionar
cities|city|centro urbano; cidade; metrópole
citing|cite|aludir; citar; mencionar
citizen||cidadã; cidadão; cidadãos
city||centro urbano; cidade; metrópole
civil||civil; civilizado; cortês
claim||reclamar; reivindicar
claimed|claim|reclamar; reivindicar
claims|claim|reclamar; reivindicar
clarify||explicar; clarificar
clarity||lucidez; transparência; clareza
clash||chocar-se
clashes|clash|chocar-se
class||categoria; classe; família
classed|class|categoria; classe; família
classes|class|categoria; classe; família
classic||clássico
clause||cláusula; oração; artigo
clauses|clause|cláusula; oração; artigo
clean||limpo; assear; limpar
cleaned|clean|limpo; assear; limpar
cleaner|clean|limpo; assear; limpar
cleanly||impecavelmente; perfeitamente; sem falhas
cleans|clean|limpo; assear; limpar
clear||desobstruir; limpar
cleared|clear|desobstruir; limpar
clearer|clear|desobstruir; limpar
clearly||claro; rotundamente
clears|clear|desobstruir; limpar
clever||esperto; astuto; engenhoso
click||clicar; estalar; clique
client||cliente; comprador; consumidor
clients|client|cliente; comprador; consumidor
cliff||alcantilado; falésia; penhascos
climate||clima; humor
climb||montar; subir; trepar
climbed|climb|montar; subir; trepar
climbs|climb|montar; subir; trepar
clinic||clínica; hospital
clip||cartucho; cortar; dividir
clipped|clip|cartucho; cortar; dividir
clips|clip|cartucho; cortar; dividir
clique||camarilha
clock||relógio; cronometrar
clocks|clock|relógio; cronometrar
clog||entupir; tamanco
clone||clone; clonar
clones|clone|clone; clonar
close||próximo; cerrar; fechar
closed|close|próximo; cerrar; fechar
closely||de perto; perto; próximo
closer|close|próximo; cerrar; fechar
closes|close|próximo; cerrar; fechar
closest|close|próximo; cerrar; fechar
closet||armário; estante; guarda-roupas
closing|close|próximo; cerrar; fechar
closure||fechamento
cloth||estofo; fazenda; pano
clothe||vestir; investir
clothed|clothe|vestir; investir
clothes|clothe|vestir; investir
cloud||nuvem; nuvens
clouds|cloud|nuvem; nuvens
club||clube; guilda; ordem
clubs|club|clube; guilda; ordem
clue||dica; indício; pista
clues|clue|dica; indício; pista
clumsy||atrapalhado; desajeitado; desgracioso
cluster||aglomerado estelar; punhado; aglomerar
coach||técnico; treinador; praticar
coal||carvão; carvão mineral; hulha
coarse||agreste; grosseira; grosseiro
coast||beira; beira-mar; costa
coat||casaco; sobretudo; cobrir
coats|coat|casaco; sobretudo; cobrir
cobbler||sapateira; sapateiro
code||código; códigos; código secreto
coded|code|código; códigos; código secreto
codes|code|código; códigos; código secreto
coding|code|código; códigos; código secreto
coffee||café; chocolate
coin||moeda
coined|coin|divisa; moeda; peça
coining|coin|divisa; moeda; peça
coins|coin|divisa; moeda; peça
coke||coque
cold||frio; constipação; gripa
collar||colarinho; gola; apreender
collate||reunir e ordenar
collect||acumular; acumular-se; amontoar
college||escola; faculdade; instituto
colon||cólon
colony||colônia
color||cor; tez; colorido(a)
colored|color|cor; tez; colorido(a)
colors|color|cor; tez; colorido(a)
column||coluna
columns|column|coluna
combat||batalha; combate; contenda
combine||combinar; reunir; unir
come||ir; vir; chegar
comedy||comédia
comes|come|ir; vir; chegar
comfort||conforto; consolação; consolo
comic||cômica; cômico; divertido
comics||quadrinhos
coming|come|ir; vir; chegar
comma||vírgula
command||ordem; dar ordem
commas|comma|vírgula
comment||comentário; cometário; comment
commit||cometer; executar; comprometer
commits|commit|cometer; executar; comprometer
common||comum; mútuo; recíproco
commons||espaços verdes; parque
compact||cerrado; compacto; concordata
company||companhia; empresas; companherismo
compare||comparar; equiparar; comparação
compel||compelir; constranger; forçar
compels|compel|compelir; constranger; forçar
compete||competir
compile||acumular; acumular-se; amontoar
complex||complexo; intrincado; composto
comply||cumprir; obedecer
compose||compor; escrever; compilar
compute||calcular; computar
con||contra; golpe
conceal||acobertar; encobrir; esconder
concede||confessar; conceder; alhear
concept||conceito; concepção; idéia
concern||concernir; referir; preocupar
concert||concerto; concerto musical; show
concise||conciso; lacónico; lacônico
concur||acordar; concordar
condemn||condenar
condom||camisa-de-vênus; camisinha; preservativo
condone||escusar
conduct||conduzir; comportamento; conduta
confess||confessar
confine||conter; limitar; restringir
confirm||confirmar; constatar; corroborar
conform||amoldar-se; conformar-se; conforme-se
confuse||confundir; misturar
congest||entupir
connect||juntar; ligar; reunir
consent||consentimento; aceitar; acordar
consist||existir; consistir
console||acalmar; aliviar; confortar
consult||consultar; fazer referência
consume||comer; consumir; devorar
contact||contato; ligação; contactar
contain||abranger; conter; aguentar
contend||debater; discutir; candidatar
content||contentar; satisfazer
contest||certame; competição; concurso
context||contexto; circunstância
contour||contorno
control||governar; reger; controlar
convert||converter; modificar; mudar
convey||transmitir; enviar
convict||condenar; condenado; detento
cook||cozinhar; preparar; cozinheira
cooked|cook|cozinhar; preparar; cozinheira
cookie||biscoito; bolacha; cookie
cookies|cookie|biscoito; bolacha; cookie
cooking|cook|cozinhar; preparar; cozinheira
cooks|cook|cozinhar; preparar; cozinheira
cool||fresco; frio; esfriar
cooled|cool|fresco; frio; esfriar
cooling|cool|fresco; frio; esfriar
cools|cool|fresco; frio; esfriar
cope||pluvial
coped|cope|pluvial
copes|cope|pluvial
copied|copy|cópia; reprodução; transcrever
copies|copy|cópia; reprodução; transcrever
coping|cope|pluvial
copper||cobre; policial; tira
copy||cópia; reprodução; transcrever
copying|copy|cópia; reprodução; transcrever
core||centro; coração; núcleo
corn||milho; cereal
corner||quina; canto; recanto
corners|corner|quina; canto; recanto
corpses|corpse|cadáver; corpo; defunto
correct||corrigir; retificar; compensar
corrupt||corrupto; corromper; perverter
cosmic||cósmica; cósmico
cost||custo; custos; gastos
costed|cost|custo; custos; gastos
costing|cost|custo; custos; gastos
costly||caro
costs|cost|custo; custos; gastos
cotton||algodão
cough||tossir; tosse
could||poderia; podia
council||conselho; conselho (administrativo); concílio
counsel||advogada; advogado; aconselhar
count||contar; enumerar; importar
counted|count|contar; enumerar; importar
counter||balcão; ficha
country||nação; pais; país
counts|count|contar; enumerar; importar
county||condado
couple||casal; dupla; acoplar
coupled|couple|casal; dupla; acoplar
couples|couple|casal; dupla; acoplar
courage||ânimo; coragem; denodo
courier||mensageiro
course||aula; curso; caminho
courses|course|aula; curso; caminho
court||tribunal; azarar; galantear
courts|court|tribunal; azarar; galantear
cousin||prima; primo
cover||cobrir; tampar
covered|cover|cobrir; tampar
covers|cover|cobrir; tampar
cow||vaca
cows|cow|vaca
cozy||acolhedor; confortável; íntimo
crack||partir-se; quebrar-se; fenda
cracked|crack|partir-se; quebrar-se; fenda
cracks|crack|partir-se; quebrar-se; fenda
craft||arte; ofício; profissão
cramp||cãibra; câimbra; espasmo
cramped|cramp|cãibra; câimbra; espasmo
cramps|cramp|cãibra; câimbra; espasmo
crash||cair; acidente; bater
crashed|crash|cair; acidente; bater
crashes|crash|cair; acidente; bater
crass||crasso; grosseiro
crawl||arrojar-se; engatinhar; rastejar
crawled|crawl|arrojar-se; engatinhar; rastejar
crawls|crawl|arrojar-se; engatinhar; rastejar
crazy||louco
cream||creme; nata
create||causar; construir; criar
created|create|causar; construir; criar
creates|create|causar; construir; criar
creator||creador; criador
credit||acreditar; reconhecimento; crédito
credits|credit|acreditar; reconhecimento; crédito
creed||credo; evangelho
creep||arrojar-se; engatinhar; rastejar
crew||equipagem; equipe; tripulação
cricket||criquete; grillo; grilo
cried|cry|chorar; grito
cries|cry|chorar; grito
crime||crime; crimes
crimes|crime|crime; crimes
crisis||crise
crisp||amassar; dobrar; enrugar
crisps|crisp|amassar; dobrar; enrugar
critic||crítico
critics|critic|crítico
crop||colheita; colheitas; rendimento (agricultura)
crops|crop|colheita; colheitas; rendimento (agricultura)
cross||atravessar; cruzar-se; intersectar
crossed|cross|atravessar; cruzar-se; intersectar
crosses|cross|atravessar; cruzar-se; intersectar
crowd||montão; multidão; turba
crowded|crowd|montão; multidão; turba
crowds|crowd|montão; multidão; turba
crown||culminar; coroa
crucial||crítico; crucial; importante
crude||bronco; ordinário; crude
cruel||bárbaro; brutal; cruel
cruelty||crueldade
cruise||atravessar; cruzar; cruzeiro
cruised|cruise|atravessar; cruzar; cruzeiro
cruises|cruise|atravessar; cruzar; cruzeiro
crunch||crepitar; compactação; esmagamento
crush||oprimir; esmagar; bater
crushed|crush|oprimir; esmagar; bater
crushes|crush|oprimir; esmagar; bater
cry||chorar; grito
crying|cry|chorar; grito
cryptic||misteriosa; misterioso; cabalístico
crystal||cristal
cube||cubo; cubar
cubic||cúbico; tridimensional
cuckoo||asno; estúpido; idiota
cuddly||fofinho
cue||deixa; sinal
culprit||culpado; responsável; réu
cult||moda; voga
culture||civilização; cultura; cultura (socialização)
cums|cum|esperma; gozo
cunning||astúcia; bonita; linda
cup||xícara; copa
cups|cup|xícara; copa
cure||curar; sanar; sarar
cured|cure|curar; sanar; sarar
cures|cure|curar; sanar; sarar
curing|cure|curar; sanar; sarar
curious||bizarro; curioso; estranho
curly||cacheado; encaracolado
current||actual; atual; corrente
curry||caril; curry
curse||desbocar-se; xingar; insultar
cursor||cursor
curtain||cortina; reposteiro; acortinar
curve||arco; curva; dirigir-se
curves|curve|arco; curva; dirigir-se
custard||creme (doce)
custom||costume; emprego; hábito
customs||aduana; alfândega
cut||cortar; corte
cute||bonita; linda; precioso
cuts|cut|cortar; corte
cutting|cut|cortar; corte
cycle||ciclo; hertz
cycled|cycle|ciclo; hertz
cycles|cycle|ciclo; hertz
cycling|cycle|ciclo; hertz
cyclist||ciclista
cynic||cínico; cinismo
cynical||cínico
daft||bobo; tolo
daily||diariamente; diáriamente; diário
damage||avariar; danificar; deteriorar
damaged|damage|avariar; danificar; deteriorar
damages|damage|avariar; danificar; deteriorar
damned|damn|amaldiçoado; condenado; maldito
damning|damn|amaldiçoar; amaldiçoado; condenado
damns|damn|amaldiçoar; amaldiçoado; condenado
damp||húmida; húmido; molhado
dance||dançar; baile; dança
danced|dance|dançar; baile; dança
dances|dance|dançar; baile; dança
dancing|dance|dançar; baile; dança
danger||perigo; risco; ameaça
dangers|danger|perigo; risco; ameaça
dare||atrever; atrever-se; ousar
dared|dare|atrever; atrever-se; ousar
dares|dare|atrever; atrever-se; ousar
daring|dare|atrever; atrever-se; ousar
dark||escuro; escuridão; trevas
darling||caro; prezado; querida
dash||elegância; estilo; carreira
dashed|dash|elegância; estilo; carreira
dashes|dash|elegância; estilo; carreira
dashing|dash|elegância; estilo; carreira
data||dados; informação
date||data; dia
dated|date|data; dia
dates|date|data; dia
dating|date|data; dia
datum||dado; datum; informação
dawn||aurora; folga; madrugada
day||dia
days||dias
daytime||dia; jornada
deadly||mortal; fatal; letal
deaf||surdo; ensurdecer
deal||falar; tratar; pensar
dealer||comerciante; mercador; negociante
dealers|dealer|comerciante; mercador; negociante
dealing|deal|falar; tratar; pensar
deals|deal|falar; tratar; pensar
dealt|deal|falar; tratar; pensar
dear||caro; prezado; querida
deaths|death|morte; fim; queda
debate||debate; discussão; disputa
debated|debate|debate; discussão; disputa
debates|debate|debate; discussão; disputa
debt||dívida; dívidas
debug||depurar (código)
debugs||depura
decade||década; decênio; dez
decades|decade|década; decênio; dez
decay||decair; dividir; putrefazer
decent||bom; adequado; conveniente
decide||decidir; resolver; concluir
decided|decide|decidir; resolver; concluir
decides|decide|decidir; resolver; concluir
decimal||decimal
deck||convés; baralho
declare||declarar; anunciar; julgar
decline||decair; piorar; declinar
decode||decifrar; descodificar
decoded|decode|decifrar; descodificar
decodes|decode|decifrar; descodificar
deduce||concluir; deduzir; depreender
deduced|deduce|concluir; deduzir; depreender
deduces|deduce|concluir; deduzir; depreender
deed||ato; ato heróico; contrato
deeds||feitos; ações
deem||considerar; julgar
deemed|deem|considerar; julgar
deeming|deem|considerar; julgar
deems|deem|considerar; julgar
deep||profunda; fundo; profundo
deeper|deep|profunda; fundo; profundo
deepest|deep|profunda; fundo; profundo
deeply||profundamente
default||descuido; falta; negligência
defeat||derrotar; superado; superar
defeats|defeat|derrotar; superado; superar
defect||defeito; carência; deficiência
defects|defect|defeito; carência; deficiência
defend||defender; brigar; lutar
defends|defend|defender; brigar; lutar
defense||defesa; proteção; escudo
define||especificar; definir; determinar
defined|define|especificar; definir; determinar
defines|define|especificar; definir; determinar
defy||afrontar; arrostar; relutar
degrade||rebaixar; baratear; barganhar
degree||grau; ápice; fase
degrees|degree|grau; ápice; fase
deity||deidade; deus; deusa
delay||atrasar; adiar; adiamento
delayed|delay|atrasar; adiar; adiamento
delays|delay|atrasar; adiar; adiamento
delete||apagar; deletar; eliminar
deleted|delete|apagar; deletar; eliminar
deletes|delete|apagar; deletar; eliminar
delight||alegria; deleite; prazer
deliver||pronunciar; entregar; remeter
delta||delta; deltas
demand||demandar; exigir; demanda
demands|demand|demandar; exigir; demanda
demise||fim; morte; queda
denied|deny|denegar; negar; proibir
denies|deny|denegar; negar; proibir
denote||intencionar; denotar; significar
denotes|denote|intencionar; denotar; significar
dense||denso; estúpido; fátuo
density||concentração; densidade
dentist||dentista; odontólogo
deny||denegar; negar; proibir
denying|deny|denegar; negar; proibir
depend||depender
depends|depend|depender
deposit||depositar; ingressar; internar
depress||dejectar; dejetar; deprimir
deprive||privar
depth||fundura; profundeza; profundidade
depths|depth|fundura; profundeza; profundidade
deputy||deputado
derange||desarranjar
derive||concluir; deduzir; depreender
derived|derive|concluir; deduzir; depreender
derives|derive|concluir; deduzir; depreender
descend||baixar; descender; descer
desert||abandonar; deserto; tapera
deserts|desert|abandonar; deserto; tapera
deserve||merecer; valer
design||planejar; desenho; projeto
designs|design|planejar; desenho; projeto
desire||anseio; apetite; desejo
desired|desire|anseio; apetite; desejo
desires|desire|anseio; apetite; desejo
desk||escrivaninha; mesa; secretária
desktop||área de trabalho; computador de mesa
despair||desespero; perderaesperança; desesperar
despise||desdenhar; desprezar; menosprezar
despite||desdém; desprezo; escárnio
destine||destinar
destroy||destruir; arruinar; destroçar
detach||destacar; desvincular; separar
detail||detalhe; componente; elemento
details|detail|detalhe; componente; elemento
detect||achar; descobrir; detectar
detects|detect|achar; descobrir; detectar
deter||impedir; dissuadir
detract||diminuir o valor
develop||criar; desenvolver; fazer
device||aparato; aparelho; dispositivo
devices||aparelhos; dispositivos
devil||diabo; cão; capeta
devious||desleal
devise||formular; inventar; organizar
devised|devise|formular; inventar; organizar
devises|devise|formular; inventar; organizar
devoid||destituído
devote||comprometer; dedicar; prestar
devoted|devote|comprometer; dedicar; prestar
devotes|devote|comprometer; dedicar; prestar
diagram||diagrama; esquema; figura
dial||discar
dialect||dialecto; dialeto; idioma
dialed|dial|discar
dialing|dial|discar
dialog||conversa; conversação; diálogo
dials|dial|discar
diary||diário
dice||dado
dictate||comandar; ditar; ordenar
did||fez (passado de do)
diesel||diesel; gasóleo; motores diesel
diet||dieta
differ||ser diferente
differs|differ|ser diferente
dig||cavar
digest||digerir; compilação
digging|dig|cavar
digit||algarismo; dígito; número
digital||digital
digits|digit|algarismo; dígito; número
dignity||auto-estima; brio; dignidade
digs|dig|cavar
dilemma||dilema
dim||fraco (luz); escurecer
dine||jantar
dined|dine|jantar
diner||lanchonete; cliente de restaurante
dines|dine|jantar
dining|dine|jantar
dinner||almoço; ceia; jantar
dip||mergulhar; molho
dire||adoentado; calamitoso; horrível
direct||directo; apontar; direcionar
directs|direct|directo; apontar; direcionar
dirt||solo; terra; gordura
dirty||suja; sujado; sujo
disable||desabilitar; incapacitar
disc||disco; disco magnético
discard||aventar; descartar; jogar fora
disco||música disco; discoteca
discs|disc|disco; disco magnético
discuss|discus|discursar; falar; discutir
disease||doença; doenças
disgust||abominação; asco; aversão
dish||louça; prato; beleza
dishes|dish|louça; prato; beleza
disk||disco; disco magnético; estorrar
dislike||aversão
dismal||enjoado; entristecedor; ermo
dismiss||descartar; absolver; dispersar
display||apresentar; exibir; expor
dispose||aventar; descartar; jogar fora
dispute||controvérsia; discordância; discussão
disrupt||interromper; parar; impedir
distant||distante; longínquo; afastado
distort||distorcer; deformar
disturb||perturbar; agitar; disturbar
ditch||cava; fossa; vala
ditto||dito
dive||mergulhar; afogar-se
dived|dive|mergulhar; afogar-se
diverse||diferente; distinto; diverso
divert||apresentar aberração; divertir; entreter
diverts|divert|apresentar aberração; divertir; entreter
dives|dive|mergulhar; afogar-se
divide||articular-se; dividir; dividir-se
divided|divide|articular-se; dividir; dividir-se
divides|divide|articular-se; dividir; dividir-se
divine||divino
diving|dive|mergulhar; afogar-se
divorce||divórcio; separar; divorciar
doctor||doutor; médico
doctors|doctor|doutor; médico
dodge||desviar; esquivar
doe||corça (fêmea do cervo)
does|do|executar; fazer; cumprir
dog||cachorro
dogma||dogma
dogs|dog|cachorro
doing|do|executar; fazer; cumprir
dole||esmola
dollar||dólar
dollars|dollar|dólar
domain||domínio; esfera
don||vestir
donate||brindar; dar; doar
donated|donate|brindar; dar; doar
donates|donate|brindar; dar; doar
done|do|executar; fazer; cumprir
dons|don|vestir
doom||amaldiçoar; condenar; sentenciar
doomed|doom|amaldiçoar; condenar; sentenciar
dooming|doom|amaldiçoar; condenar; sentenciar
dooms|doom|amaldiçoar; condenar; sentenciar
door||porta; portão; acesso
doors|door|porta; portão; acesso
dose||dose; dosagem; dosagens
doses|dose|dose; dosagem; dosagens
dot||ponto
dots|dot|ponto
dotted|dot|ponto
dotting|dot|ponto
double||duplicar; multiplicar; dúplice
doubled|double|duplicar; multiplicar; dúplice
doubles|double|duplicar; multiplicar; dúplice
doubt||dúvida; incerteza; duvidar
doubts|doubt|dúvida; incerteza; duvidar
down||abaixo; juso; para baixo
dozen||dúzia
dozens||montão
draft||cheque
drafted|draft|cheque
drafts|draft|cheque
drag||arrastar; puxar; tirar
dragged|drag|arrastar; puxar; tirar
dragon||dragão
drags|drag|arrastar; puxar; tirar
drain||águas residuais; drenagem; dreno
drained|drain|águas residuais; drenagem; dreno
drains|drain|águas residuais; drenagem; dreno
drama||drama; teatro
drank|drink|beber; tomar; bebida
drastic||drástico; enérgico; violento
draw||puxar; tirar; delinear
drawing|draw|puxar; tirar; delinear
drawn|draw|puxar; tirar; delinear
draws|draw|puxar; tirar; delinear
dread||recear; temer; consternação
dreaded|dread|recear; temer; consternação
dreads|dread|recear; temer; consternação
dream||sonho; desejar; devanear
dreamed|dream|sonho; desejar; devanear
dreams|dream|sonho; desejar; devanear
dreary||enjoado; entristecedor; ermo
dress||vestido; arrumar-se; vestir-se
dressed|dress|vestido; arrumar-se; vestir-se
dresses|dress|vestido; arrumar-se; vestir-se
drew|draw|puxar; tirar; delinear
dried|dry|seco; secar
dries|dry|seco; secar
drift||nadar; vagar; arrancada
drill||cavar; furar; perfurar
drink||beber; tomar; bebida
drinks|drink|beber; tomar; bebida
drip||gotejar; pingar; drible
dripped|drip|gotejar; pingar; drible
drips|drip|gotejar; pingar; drible
drive||conduzir; dirigir; guiar
drivel||besteira; bobagem; baba
driven|drive|conduzir; dirigir; guiar
driver||conductor; condutor; excitador
drivers|driver|conductor; condutor; excitador
drives|drive|conduzir; dirigir; guiar
driving|drive|conduzir; dirigir; guiar
drop||deixar cair; largar; soltar
dropped|drop|deixar cair; largar; soltar
drops|drop|deixar cair; largar; soltar
drove|drive|conduzir; dirigir; guiar
drown||afogar; afogar-se
drowned|drown|afogar; afogar-se
drowns|drown|afogar; afogar-se
drum||membranofone; tambor; tímpano
drums|drum|membranofone; tambor; tímpano
drunken||bêbado
dry||seco; secar
drying|dry|seco; secar
dual||binário; dúplice; duplo
dubious||duvidoso; concernente
duck||anás; pata; pato
ducks|duck|anás; pata; pato
due||devido; com vencimento
dug||cavou (passado de dig)
dull||maçante; aborrecido; cansativo
duly||devidamente
dumb||estúpido; fátuo; idiota
dummy||estúpido; idiota; imbecil
dump||monturo
dumped|dump|monturo
dumping|dump|monturo
dumps|dump|monturo
during||durante
dust||pó; poeira; poeiras
dustbin||ferro-velho; lixeira
dusty||empoeirada; empoeirado
duties|duty|dever; responsabilidade; obrigação
duty||dever; responsabilidade; obrigação
dynamic||dinâmico
each||cada um; cada uma; todo
eager||ávido; macaréu
eagerly||ansiosamente
eagle||águia
ear||orelha; ouvido
earlier||antes; dantes; mais cedo
early||cedo; precoce; temporão
earn||adquirir; obter; ganhar
earned|earn|adquirir; obter; ganhar
earning|earn|adquirir; obter; ganhar
earns|earn|adquirir; obter; ganhar
ears|ear|orelha; ouvido
earth||globo terrestre; mundo; solo
ease||aliviar; facilitar; facilidade
easier|easy|fácil; fàcilmente
easiest|easy|fácil; fàcilmente
easily||fàcilmente
east||leste
eastern||oriental
easy||fácil; fàcilmente
eat||comer
eaten|eat|comer
eater||comedor
eating|eat|comer
eats|eat|comer
echo||eco; reverberação; ecoar
echoed|echo|eco; reverberação; ecoar
echoes|echo|eco; reverberação; ecoar
echoing|echo|eco; reverberação; ecoar
ecology||ecologia
economy||economia; sistemas económicos; poupança
edge||borda; fronteira; limite
edges|edge|borda; fronteira; limite
edit||redigir
edited|edit|redigir
editing|edit|redigir
edition||edição; variante; versão
editor||redator
editors|editor|redator
edits|edit|redigir
educate||educar; ensinar; instruir
effect||conseqüência; efeito; efeitos
effects|effect|conseqüência; efeito; efeitos
effort||esforço; tentativa; empenho
efforts|effort|esforço; tentativa; empenho
egg||ovo
eggs|egg|ovo
ego||ego
egos|ego|ego
eight||oito
eighth||oitavo; oitava
either||também não
elderly||idosa; velho
elect||designar; eleger; escolher
elected|elect|designar; eleger; escolher
elects|elect|designar; eleger; escolher
elegant||airoso; elegante; esbelto
element||componente; fator; parte
eleven||onze
elite||elite; escol
elitist||elitista
else||mais; senão
embed||colocar; embutir; encaixar
embeds|embed|colocar; embutir; encaixar
emerge||destacar-se; publicar-se; aparecer
emerged|emerge|destacar-se; publicar-se; aparecer
emerges|emerge|destacar-se; publicar-se; aparecer
eminent||alto; elevado; eminente
emit||vomitar; emita-se; emitir
emotion||abalo; comoção; emoção
empire||império; conglomerado
employ||empregar; usar; utilizar
employs|employ|empregar; usar; utilizar
emptied|empty|vazio; esvaziar; evaziar
empties|empty|vazio; esvaziar; evaziar
empty||vazio; esvaziar; evaziar
emulate||copiar; emular; imitar
enable||habilitar
enabled|enable|habilitar
enables|enable|habilitar
enclose||embalar; embrulhar; empacotar
encode||codificar
encoded|encode|codificar
encodes|encode|codificar
end||fim; terminar
ended|end|fim; terminar
ending|end|fim; terminar
endings|ending|sufixo; conclusão; termino
endless||incessante; infindável; infinita
ends|end|fim; terminar
enemies|enemy|inimigo; opositor
enemy||inimigo; opositor
energy||energia; vigor
enforce||forçar; impor; obrigar
engage||continuar; prosseguir; ocupar
engaged|engage|continuar; prosseguir; ocupar
engages|engage|continuar; prosseguir; ocupar
engine||máquina; motor; motores
engines|engine|máquina; motor; motores
enhance||aprimorar; melhorar
enjoy||agradar-se; saborear; desfrutar
enjoyed|enjoy|agradar-se; saborear; desfrutar
enjoys|enjoy|agradar-se; saborear; desfrutar
enlarge||aumentar; estender; elaborar
enough||suficiente; suficiência
ensure||assegurar-se; certificar-se; garantir
ensured|ensure|assegurar-se; certificar-se; garantir
ensures|ensure|assegurar-se; certificar-se; garantir
entail||enredar; entranhar
entails|entail|enredar; entranhar
enter||entrar; inscrever; recrutar
entered|enter|entrar; inscrever; recrutar
enters|enter|entrar; inscrever; recrutar
entire||inteira; inteiro; total
entitle||autorizar; intitular; enobrecer
entity||ente; entidade; ser
entries|entry|registro; apresentação; introdução
entry||registro; apresentação; introdução
envy||invejar; ciumes; inveja
epic||epopéia; épico; heróico
episode||episódio
equal||análogo; idêntico; igual
equally||daquela maneira; desta maneira; enquanto
equals|equal|análogo; idêntico; igual
equate||equiparar; igualar
equip||aparelhar; aprestar; dar
equips|equip|aparelhar; aprestar; dar
era||era; época
erase||matar; apagar; deletar
erased|erase|matar; apagar; deletar
eraser||borracha; goma; safa
erases|erase|matar; apagar; deletar
erasing|erase|matar; apagar; deletar
ergo||portanto
err||errar
error||engano; equívoco; erro
errors|error|engano; equívoco; erro
escape||escapar; fugir; escapada
escaped|escape|escapar; fugir; escapada
escapes|escape|escapar; fugir; escapada
essay||ensaio; tentativa; procurar
essays|essay|ensaio; tentativa; procurar
essence||centro; cerne; essência
estate||bem; fazenda; herança
eternal||eterna; eternas; eterno
ethic||ética; éticas
ethical||ético
ethics||ética; morais; moral
ethnic||cultural; etnia; étnica
even||ainda; par
evened|even|ainda; par
evening|even|ainda; par
evenly||igualmente; uniformemente
evens|even|ainda; par
event||acontecimento; evento; fato
events|event|acontecimento; evento; fato
ever||sempre
every||cada; todo
evident||evidente; manifesto; óbvio
evil||má; maléfica; maléfico
evils|evil|má; maléfica; maléfico
evolve||desenvolver; elaborar; evoluir
evolved|evolve|desenvolver; elaborar; evoluir
evolves|evolve|desenvolver; elaborar; evoluir
exact||certo; correcto; exato
exactly||certeiramente; exactamente; exatamente
exam||exame; teste
examine||analizar; examinar; inspecionar
example||exemplo; exemplar; modelo
exams|exam|exame; teste
exceed||transcender; avançar; exceder
exceeds|exceed|transcender; avançar; exceder
except||deixar passar; omitir; preterir
excepts|except|deixar passar; omitir; preterir
excess||abundância; excedente; excesso
excite||estimular; causar; mexer
excited|excite|estimular; causar; mexer
excites|excite|estimular; causar; mexer
exclude||deixar passar; omitir; preterir
excuse||álibi; desculpa; escusa
excuses|excuse|álibi; desculpa; escusa
execute||executar; justiçar; atingir
exempt||isento; excusar; eximir
exhaust||consumir; gastar; esgotar
exhibit||apresentar; exibir; expor
exist||existir; ser; haver
existed|exist|existir; ser; haver
exists|exist|existir; ser; haver
exit||escapatória; porta; saída
exited|exit|escapatória; porta; saída
exiting|exit|escapatória; porta; saída
exits|exit|escapatória; porta; saída
exotic||estrangeiro; estranho; exótico
expand||aumentar; prolongar; expandir
expands|expand|aumentar; prolongar; expandir
expect||antecipar; requerer; aguardar
expects|expect|antecipar; requerer; aguardar
expense||custo; despesa
expert||experto; competente; experiente
experts|expert|experto; competente; experiente
expire||falecer; morrer; axalar
expired|expire|falecer; morrer; axalar
expires|expire|falecer; morrer; axalar
expiry||decurso; desinência; expiração
explain||esclarecer; explicar; explanar
explode||detonar
exploit||aproveitar; explorar; façanha
explore||buscar; explorar; investigar
export||exportar; comando exportar; exportação
expose||divulgar; revelar; apresentar
exposed|expose|divulgar; revelar; apresentar
exposes|expose|divulgar; revelar; apresentar
express||expressar; mostrar; proferir
extant||existente; remanescente
extend||ampliar; estender; ir
extends|extend|ampliar; estender; ir
extent||alcance; extensão
extents|extent|alcance; extensão
extra||excessivo; extra; redundante
extract||sacar; tirar
extras|extra|excessivo; extra; redundante
extreme||maior; extremo; extremos
eye||olho
eyes|eye|olho
fabric||estofo; fazenda; pano
face||cara; face; rosto
faced|face|cara; face; rosto
faces|face|cara; face; rosto
facing|face|cara; face; rosto
fact||facto; verdade; realidade
factor||fator; componente; parte
factors|factor|fator; componente; parte
factory||casademoinho; fábrica; manufatura
facts|fact|facto; verdade; realidade
factual||factual; baseado em fatos
faculty||faculdade; talento
fail||falhar; fracassar
failed|fail|falhar; fracassar
failing|fail|falhar; fracassar
fails|fail|falhar; fracassar
failure||erro; falha; fracasso
faint||ténue; débil; fraco
fainter|faint|ténue; débil; fraco
fair||justo; feira
fairer|fair|razoável
fairest|fair|razoável
fairly||com justiça; razoavelmente
fairy||fada; paneleiro
faith||fé; religião; confiança
fake||farsante; contrafazer; falsificar
fall||cair; outono (EUA)
fallacy||falacia; falácia
fallen|fall|cair; baixar; descender
falling|fall|cair; baixar; descender
falls|fall|cair; baixar; descender
false||errado; falso
fame||celebridade; fama; glória
family||agregado familiar; casa; classe
famine||carência; escassez; falta
famous||célebre; comemorado; de renome
fan||fã; ventilador
fancy||visualizar; fantasia; ilusão
fans|fan|fã; ventilador
fantasy||fantasia; ilusão; sonhar
far||longe
farce||comédia; farsa
fare||tarifa; passageiro
farm||fazenda; granja; quinta
farmer||agricultor; fazendeiro
farmers|farmer|agricultor; fazendeiro
farther||mais afastado; mais distante; mais longe
fascist||fascista; facista
fashion||estilo; maneira; moda
fast||rápida; rápido; veloz
faster|fast|rápida; rápido; veloz
fastest|fast|rápida; rápido; veloz
fat||gordo; gordura
fatal||fatal; nefasto; fatídico
fate||destino; fado; perdição
father||pai; painho; papá
fathers|father|pai; painho; papá
fatuous||inane; néscio
faucet||bica; torneira
fault||engano; equívoco; erro
faults|fault|engano; equívoco; erro
faulty||defeituoso; equivocado; errado
favor||preferir; favor; gentileza
favored|favor|preferir; favor; gentileza
favors|favor|preferir; favor; gentileza
fear||consternação; medo; susto
feared|fear|consternação; medo; susto
fearing|fear|consternação; medo; susto
fears|fear|consternação; medo; susto
feat||façanha; feito; proeza
feature||carácter distintivo; característica; qualidade
fed||alimentou (passado de feed)
federal||federal
fee||taxa; tarifa
feeble||capenga; debilitado; fraco
feed||alimentar; alimento; pôr
feeding|feed|alimentar; alimento; pôr
feeds|feed|alimentar; alimento; pôr
feel||experimentar; achar
feeling|feel|experimentar; achar
feels|feel|experimentar; achar
fees|fee|taxa; tarifa
feet|foot|pé
fell||abater; derrubar; pele
fellow||garoto; homem; macho
fellows|fellow|garoto; homem; macho
felt||feltro
female||fêmea; mulher
females|female|fêmea; mulher
fence||barreira; cerca; estacada
fender||guarda-lama
fenders|fender|guarda-lama
fetch||pegar; transmitir; busque
fever||febre; fèbre
few||poucos
fewer||menos (quantidade)
fewest||o menor número
fiber||fibra; fibras; thread
fibers|fiber|fibra; fibras; thread
fiction||ficção; ficcionismo; literatura
fiddle||embuste; fiddle; violino
fiddled|fiddle|embuste; fiddle; violino
fiddles|fiddle|embuste; fiddle; violino
field||campo; campos; terreno
fields|field|campo; campos; terreno
fierce||bravo; feroz; fulo
fifteen||15
fifth||quinta; quinto
fifty||50; cinqüênta
fight||brigar; debater-se; lutar
fighter||combatente; guerreiro; lutador
fights|fight|brigar; debater-se; lutar
figure||figueira; anatomia; carne
figured|figure|figueira; anatomia; carne
figures|figure|figueira; anatomia; carne
file||andar enfileirado; fichário; ficheiro
filed|file|andar enfileirado; fichário; ficheiro
files|file|andar enfileirado; fichário; ficheiro
filing|file|andar enfileirado; fichário; ficheiro
fill||completar; encher; ocupar
filled|fill|completar; encher; ocupar
filling|fill|completar; encher; ocupar
fills|fill|completar; encher; ocupar
film||cinema; filme; filmes
filmed|film|cinema; filme; filmes
filming|film|cinema; filme; filmes
films|film|cinema; filme; filmes
filter||coar; filtrar; filtração
filters|filter|coar; filtrar; filtração
filthy||imunda; sujo; obsceno
final||final; último
finally||emfim; enfim; finalmente
finals|final|final; último
finance||financiar; finança
find||achar; encontrar; descobrir
finding|find|achar; encontrar; descobrir
finds|find|achar; encontrar; descobrir
fine||bem
fined|fine|bem
finer||mais fino; melhor
fines|fine|bem
finest|fine|bem
finger||dedo; manusear
fingers|finger|dedo; manusear
fining|fine|bem
finish||acabar; encerrar; finalizar
finite||finito; limitado
fire||fogo; incêndio; disparar
fired|fire|fogo; incêndio; disparar
fires|fire|fogo; incêndio; disparar
firing|fire|fogo; incêndio; disparar
firm||empresas
firmly||com firmeza; firmemente; sem hesitação
firms|firm|empresas
first||primeiro; ao princípio
firstly||ao princípio; primeiro
fiscal||financeiro; fiscal; tributário
fish||cardume; peixe; peixes
fished|fish|cardume; peixe; peixes
fishes|fish|cardume; peixe; peixes
fishing|fish|cardume; peixe; peixes
fit||caber; em forma
fits|fit|caber; em forma
fitted|fit|caber; em forma
fitting|fit|caber; em forma
five||cinco
fiver||nota de cinco
fix||consertar
fixed|fix|consertar
fixes|fix|consertar
fixing|fix|consertar
fizzy||com gás
flag||bandeira; estandarte; pavilhão
flagged|flag|bandeira; estandarte; pavilhão
flags|flag|bandeira; estandarte; pavilhão
flame||chama; flama; fogo
flames|flame|chama; flama; fogo
flash||lampejo
flashed|flash|lampejo
flashes|flash|lampejo
flat||plano; apartamento (Reino Unido)
flavor||gosto; sabor; adicionar algo
flaw||defeito; erro; falha
flawed|flaw|defeito; erro; falha
flawing|flaw|defeito; erro; falha
flaws|flaw|defeito; erro; falha
fleet||rápido; frota
flesh||carne; anatomia; corpo
flew|fly|voar; mosca
flies|fly|voar; mosca
flight||aviação; voo; escapada
flip||virar; jogar (moeda)
flipped||virou
flips||vira
float||nadar; vagar
floated|float|nadar; vagar
floats|float|nadar; vagar
flood||alagar; encharcar; inundar
flooded|flood|alagar; encharcar; inundar
floods|flood|alagar; encharcar; inundar
floor||assoalho; chão; pavimento
floors|floor|assoalho; chão; pavimento
floppy||disco flexível; disquete; flexível
flour||farinha
flow||fluxo; correr; fluir
flowed|flow|fluxo; correr; fluir
flower||flor; floração; florada
flowers|flower|flor; floração; florada
flowing|flow|fluxo; correr; fluir
flown|fly|voar; mosca
flows|flow|fluxo; correr; fluir
fluent||fluente; fluido; eloquente
fluffy||fofa; fofo
fluid||fluido; líqüido; instável
flush||avermelhar; corar; enrubescer
flushed|flush|avermelhar; corar; enrubescer
flushes|flush|avermelhar; corar; enrubescer
flute||flauta; flauta transversa
fly||voar; mosca
flying|fly|voar; mosca
foam||espuma; espumar; espumejar
focus||centrar; focar; foco
fog||neblina
fold||dobrar; dobra; congregação
folded|fold|dobrar; dobra; congregação
folder||brochura; folheto; livreto
folders|folder|brochura; folheto; livreto
folding|fold|dobrar; dobra; congregação
folds|fold|dobrar; dobra; congregação
folk||gente; nação; pessoal
folks||gente; nação; pessoal
follow||seguir
follows|follow|seguir
fond||afectuoso; afeiçoado; cálido
font||família tipográfica; batistério
fonts|font|família tipográfica; batistério
food||alimento; comida; nutriente
foods|food|alimento; comida; nutriente
fool||bobo; estúpido; idiota
fooled|fool|bobo; estúpido; idiota
fooling|fool|bobo; estúpido; idiota
foolish||tolo; estúpido
fools|fool|bobo; estúpido; idiota
foot||pé
for||para; por
forbade|forbid|proibir; proscrever; estorvar
forbid||proibir; proscrever; estorvar
forbids|forbid|proibir; proscrever; estorvar
force||compelir; forçar; obrigar
forced|force|compelir; forçar; obrigar
forces|force|compelir; forçar; obrigar
forcing|force|compelir; forçar; obrigar
foreign||alienígena; estrangeiro; extrangeiro
forest||bosque; floresta; floresta natural
forests|forest|bosque; floresta; floresta natural
forever||eternamente; constantemente; continuamente
forgave|forgive|desculpar; perdoar; escusar
forget||esqueça-se; esquecer
forgets|forget|esqueça-se; esquecer
forgive||desculpar; perdoar; escusar
forgot|forget|esqueça-se; esquecer
fork||garfo; bifurcação; forcado
form||forma flexionada; categoria; classe
formal||ceremonioso; formal; baile
format||formatação; formato; formatar
formats|format|formatação; formato; formatar
formed|form|forma flexionada; categoria; classe
former||antigo; anterior; prévio
forming|form|forma flexionada; categoria; classe
forms|form|forma flexionada; categoria; classe
formula||fórmula; prescrição; receita
forth||embora; doravante; para diante
fortune||azar; ensejo; sorte
forty||40
forum||foro; fórum; newsgroup
forward||doravante; para diante; enviar
fossil||fósseis; fóssil
fought|fight|brigar; debater-se; lutar
foul||contaminar; poluir; sujar
found||estabelecer; fundar; darbase
founded|found|estabelecer; fundar; darbase
founds|found|estabelecer; fundar; darbase
four||4; quarteto; quatro
fourth||quarta; quarto; quinto
fragile||delicado; frágil; quebradiço
frame||quadro; emoldurar; anatomia
frames|frame|quadro; emoldurar; anatomia
frank||correto; francos; bilau
frankly||abertamente; francamente; honestamente
frantic||frenético; delirante
fraud||impostor; impostora; fraude
freak||esdrúxulo; monstro; adicto
freaks|freak|esdrúxulo; monstro; adicto
free||gratís; livre; isentar
freed|free|gratís; livre; isentar
freedom||liberdade; liberdades civis; isenção
freeing|free|gratís; livre; isentar
freely||gratuitamente; livremente
frees|free|gratís; livre; isentar
freeway||auto-estrada; autoestrada; autoestradas
freeze||congelar; gelar
freezes|freeze|congelar; gelar
french||francês; língua francesa; franceses
fresh||fresco; recente; novo
fried|fry|fritar
friend||amiga; amigo; amizade
friends|friend|amiga; amigo; amizade
fries|fry|fritar
fringe||borda; limite; margem
frog||râ; rã; rãs
frogs|frog|râ; rã; rãs
from||de; desde
front||dianteira; frente; fronte
frown||cenho
frowned|frown|cenho
frowns|frown|cenho
froze|freeze|congelar; gelar
frozen|freeze|congelar; gelar
fruit||fruta; fruto; produção
fruits|fruit|fruta; fruto; produção
fry||fritar
frying|fry|fritar
fudge||fudge; deturpar; falsear
fuel||carburantes; combustíveis; combustível
fulfill||atingir; cumprir; efetuar
full||cheio; lotado; pleno
fuller|full|cheio; lotado; pleno
fullest|full|cheio; lotado; pleno
fully||cheiamente; completamente; em cheio
fume||emanações; exalação mefítica; gás deletério
fumes|fume|emanações; exalação mefítica; gás deletério
fun||diversão; divertido
fund||capital; fundo; estoque
funded|fund|capital; fundo; estoque
funding|fund|capital; fundo; estoque
funds|fund|capital; fundo; estoque
funeral||enterro; funeral
funnier|funny|cômica; cômico; divertido
funny||cômica; cômico; divertido
fur||pelo; pelagem
furry||peludo
further||mais afastado; incentivar; promover
fuse||combinar; fundir; misturar
fusion||fusão; unificação; coalizão
fuss||criar caso; rebuliço
fussy||birrento; mal humorado; rabugento
futile||fútil; inútil; nulidade
future||futuro; vindouro; sucessivo
fuzzy||felpudo; confuso
gain||adquirir; atingir; auferir
gained|gain|adquirir; atingir; auferir
gaining|gain|adquirir; atingir; auferir
gains|gain|adquirir; atingir; auferir
galaxy||galáxia; nebulosa
game||jogo; hobby; passatempo
games|game|jogo; hobby; passatempo
gang||gangue; quadrilha; partida
gap||lacuna; intervalo
gaps|gap|lacuna; intervalo
garage||garagem
garbage||lixo; negar-sea; resíduos
garble||distorcer
garbled|garble|distorcer
garbles|garble|distorcer
garden||horto; jardim
gardens|garden|horto; jardim
gas||gás; gasolina (EUA)
gasp||bufar; ofego
gate||porta; portão
gates|gate|porta; portão
gateway||gateway; portão
gather||coletar; coligir; juntar
gathers|gather|coletar; coligir; juntar
gave|give|causar; dar; provocar
gear||engrenar; engrenagem
geared|gear|engrenar; engrenagem
gearing|gear|engrenar; engrenagem
gears|gear|engrenar; engrenagem
gender||gênero; género gramatical; gênero gramatical
gene||gene; genes; guen
general||geral; general; generalidades
generic||produto genérico
genes|gene|gene; genes; guen
genetic||genético; gênico
genius||gênia; gênio; brilho
genre||espécie; género; jaez
gentle||suave; acalmar; aliviar
gently||delicadamente
genuine||autêntico; genuíno; legítimo
geology||geologia
gesture||gesto; sinal; gesticular
get||conseguir; pegar
gets|get|conseguir; pegar
getting|get|conseguir; pegar
ghastly||horrível; macabro
ghost||espectro; fantasma; sombra
giant||descomunal; elefântico; elefantino
gift||brinde; dádiva; doação
gifts|gift|brinde; dádiva; doação
gig||show; bico (trabalho)
gin||gim
girl||garota; moça; mulher
girls|girl|garota; moça; mulher
give||causar; dar; provocar
given|give|causar; dar; provocar
gives|give|causar; dar; provocar
giving|give|causar; dar; provocar
glad||alegre; contente; feliz
gladly||com prazer
glance||olhar; ver; deflexão
glass||vidro; copo; luneta
glasses|glass|vidro; copo; luneta
glean||colher; respigar; segar
gleaned|glean|colher; respigar; segar
gleans|glean|colher; respigar; segar
global||global; mundial; universal
glory||glória; aura; auréola
glossy||faiscante; reluzente
glove||luva
gloves|glove|luva
glow||brilhar
glowed|glow|brilhar
glowing|glow|brilhar
glows|glow|brilhar
glue||colar; cola; colas
gnome||anão; gnomo
goal||alvo; intenção; meta
goals|goal|alvo; intenção; meta
goat||bode; cabra; cabrito
god||deus
gods|god|deus
goes|go|andar; caminhar; ir
going|go|partida; expiração; morte
gold||dourado; amarelo; âmbar
golden||áureo; dourado; áurea
golf||golfe
gone|go|enguiçado; falecido; morto
good||boa; bom; lucro
goodbye||adeus; até logo; atélogo
goodies|goody|guloseima
goods|good|boa; bom; lucro
goody||guloseima
gospel||evangelho; credo
gossip||fofoca; bisbilhotice; bisbolhetice
got||conseguiu; pegou (passado de get)
gotten|get|conseguir; pegar
govern||regularizar; dirigir; gerir
governs|govern|regularizar; dirigir; gerir
gown||vestido; camisola
grab||agarrar; segurar; arrebatar
grabbed|grab|agarrar; segurar; arrebatar
grabs|grab|agarrar; segurar; arrebatar
grace||graça
grade||aula; classe; curso
grades|grade|aula; classe; curso
gradual||gradual
grain||grão; partícula; cereais
grammar||gramática
grand||heróico; senhorial; mil
grands|grand|heróico; senhorial; mil
grant||conceder; dar; outorgar
granted|grant|conceder; dar; outorgar
grants|grant|conceder; dar; outorgar
graph||gráfico; grafo
graphic||gráfico
graphs|graph|gráfico; grafo
grasp||agarrar; segurar; compreender
grass||erva; grama; relva
grave||sepultura; tumba; túmulo
gravity||gravidade; gravitação; seriedade
gray||acinzentado; cinza; cinzenta
greasy||gordo; gordurento; gorduroso
great||amplo; extenso; o máximo
greater||maior
greatly||bastante; muito
greed||avareza; cobiça; ganância
greedy||avaro; ávido; ganancioso
green||esverdeado; verde; espaços verdes
grew|grow|acontecer; mudar; tornar-se
grid||grade
grief||amargura; coração partido; desgosto
grim||implacável; horrível; macabro
grind||ranger; trabalhar
grinds|grind|ranger; trabalhar
grip||agarrar; segurar; capturar
grips|grip|agarrar; segurar; capturar
groan||carpir; gemer; gemir
gross||bruto
grosses|gross|bruto
grossly||grosseiramente; indelicadamente
ground||chão; relevo; relevo (geografia)
grounds|ground|chão; relevo; relevo (geografia)
group||agrupação; conjunto; grupo
grouped|group|agrupação; conjunto; grupo
groups|group|agrupação; conjunto; grupo
grow||acontecer; mudar; tornar-se
growing|grow|acontecer; mudar; tornar-se
grown|grow|acontecer; mudar; tornar-se
grows|grow|acontecer; mudar; tornar-se
growth||crescimento; ontogénese; ontogenia
guard||guarda; custodiar; defender
guarded|guard|guarda; custodiar; defender
guards|guard|guarda; custodiar; defender
guess||achar; pensar; supor
guessed|guess|achar; pensar; supor
guesses|guess|achar; pensar; supor
guest||convidado; hóspede; visitante
guests|guest|convidado; hóspede; visitante
guide||canalizar; dirigir; governar
guided|guide|canalizar; dirigir; governar
guides|guide|canalizar; dirigir; governar
guiding|guide|canalizar; dirigir; governar
guilt||culpa; delinquência
guilty||culpado
guinea||guinéu; galinha d'angola
guitar||guitarra; violão
gulf||golfo; abismo
gum||chiclete; gengiva
gut||intestino; instinto
guts|gut|intestino; instinto
gutter||sargeta
guy||cara; sujeito
guys|guy|cara; sujeito
habit||costume; costumes; hábito
habits|habit|costume; costumes; hábito
hack||cortar; dividir
hacked|hack|cortar; dividir
hacker||hacker
hackers|hacker|hacker
hacking|hack|cortar; dividir
hacks|hack|cortar; dividir
had||tinha; teve (passado de have)
hail||aclamar; aplaudir; aprovar
hair||cabelo; pelo; pêlo
haircut||corte
hairs|hair|cabelo; pelo; pêlo
hairy||peluda; peludo; arriscado
half||meio; metade
hall||corredor; saguão; sala
halls|hall|corredor; saguão; sala
halt||demorar-se; deter-se; fazerparar
halted|halt|demorar-se; deter-se; fazerparar
halting|halt|demorar-se; deter-se; fazerparar
halts|halt|demorar-se; deter-se; fazerparar
halve||dividir ao meio
halves||metades
ham||presunto
hammer||fincar; martelar; martelo
hand||braço; mão; perna
handed|hand|braço; mão; perna
handful||punhado
handing|hand|braço; mão; perna
handle||conduzir; dirigir; governar
handled|handle|conduzir; dirigir; governar
handler||treinador; técnico
handles|handle|conduzir; dirigir; governar
hands|hand|braço; mão; perna
handy||cômodo; prático; útil
hang||pendurar
hanged|hang|pendurar
hanging|hang|pendurar
hangs|hang|pendurar
happen||acontecer; ocorrer; suceder
happens|happen|acontecer; ocorrer; suceder
happier|happy|contente; feliz
happily||alegremente; contentemente; felizmente
happy||contente; feliz
hard||árduo; difícil
harden||endurecer; enrijar; temperar
hardens|harden|endurecer; enrijar; temperar
harder|hard|árduo; difícil
hardest|hard|árduo; difícil
hardly||dificilmente; logoque; quase não
hardy||rijo
harm||dano; ferimentos; inchaço
harmful||daninho; danoso; nocivo
harmony||harmonia; acordo; concórdia
harsh||áspera
has||tem
hash||picadinho; haxixe
hassle||batalha; briga; combate
hasten||acelerar; apressar; correr
hasty||apressado; precipitado
hat||chapéu
hated|hate|repugnado
hates|hate|abominar; detestar; odiar
hating|hate|abominar; detestar; odiar
hatred||aversão; ódio
hats|hat|chapéu
have||apresenta; dispõe; experimentar
having|have|apresenta; dispõe; experimentar
havoc||caos; destruição
hay||feno
hazard||ameaça; perigo; risco
hazards|hazard|ameaça; perigo; risco
hazy||nevoeirento
head||cabeça; pescoço; ir
headed|head|cabeça; pescoço; ir
header||encabeçamento; lintel
headers|header|encabeçamento; lintel
heading|head|cabeça; pescoço; ir
heads|head|cabeça; pescoço; ir
health||saúde
healthy||salubre; são; saudável
heap||acúmulo; cúmulo; grupo
hear||escutar; ouvir; ouvir dizer
heard|hear|escutar; ouvir; ouvir dizer
hearing|hear|escutar; ouvir; ouvir dizer
hears|hear|escutar; ouvir; ouvir dizer
heart||coração; coragem; nervo
hearts||copas
heat||calor; aquecer; esquentar
heated|heat|calor; aquecer; esquentar
heating|heat|calor; aquecer; esquentar
heats|heat|calor; aquecer; esquentar
heaven||alturas; céu; olimpo
heavens||céu; esfera celeste; firmamento
heavier|heavy|pesado; forte
heavily||pesadamente
heavy||pesado; forte
heel||salto; tacão; talão
heels|heel|salto; tacão; talão
height||altitude; altura; ápice
heights||alturas
held|hold|conservar; reter; segurar
hello||olá
helmet||capacete; casco; elmo
help||ajudar; assistir; auxiliar
helped|help|ajudar; assistir; auxiliar
helpful||prestável; serviçal
helping|help|ajudar; assistir; auxiliar
helps|help|ajudar; assistir; auxiliar
hence||assim; assim sendo; consequentemente
her||ela; dela
herd||gado; grei; manada
here||aqui
hereby||aqui anexo
heresy||heresia; heterodoxia
hero||herói; heroína; guerreiro
heroes|hero|herói; heroína; guerreiro
heroic||épico; heróico
herring||arenque
herself||ela mesma
hey||ei; oi
hid||escondeu (passado de hide)
hidden|hide|acobertar; encobrir; esconder
hide||acobertar; encobrir; esconder
hided|hide|acobertar; encobrir; esconder
hideous||terrível
hides|hide|acobertar; encobrir; esconder
hiding|hide|acobertar; encobrir; esconder
high||alto
higher||mais alto
highest|high|alto
highly||altamente; muitíssimo
highway||autoestradas; estrada; estradaderodagem
hill||barranco; chegarterra; colina
hills|hill|barranco; chegarterra; colina
him||ele; o (objeto)
himself||ele mesmo
hint||aludir; dar dica; reportar-se
hinted|hint|aludir; dar dica; reportar-se
hinting|hint|aludir; dar dica; reportar-se
hints|hint|aludir; dar dica; reportar-se
hip||quadril
hire||assalariar; contratar; empregar
hired|hire|assalariar; contratar; empregar
hires|hire|assalariar; contratar; empregar
hiring|hire|assalariar; contratar; empregar
his||dele
history||história; histórico; crónica
hit||bater; sucesso
hits|hit|bater; sucesso
hitting|hit|bater; sucesso
hobby||hobby; passatempo
hog||porco; monopolizar
hold||conservar; reter; segurar
holder||manchete; detentor
holders|holder|manchete; detentor
holding|hold|conservar; reter; segurar
holds|hold|conservar; reter; segurar
hole||buraco
holes|hole|buraco
holiday||feria; féria; férias
hollow||buraco; oco; vazio
holy||sagrada; sagrado; santa
home||casa; lar; aposento
homes|home|casa; lar; aposento
honest||honesta; honesto; sincera
honesty||honestidade
honey||mel; amante; amor
honor||honrar; galardão; prémio
honored|honor|honrar; galardão; prémio
honors|honor|honrar; galardão; prémio
hook||enganchar; pendurar
hooked|hook|enganchar; pendurar
hooking|hook|enganchar; pendurar
hooks|hook|enganchar; pendurar
hope||desejar; esperança; esperar
hoped|hope|desejar; esperança; esperar
hopeful||pretendente
hopes|hope|desejar; esperança; esperar
hoping|hope|desejar; esperança; esperar
horde||horda; aglomeração; agrupamento
hordes|horde|horda; aglomeração; agrupamento
horizon||horizonte; âmbito
horn||chifre
horrid||horrível; terrível
horrify||alarmar; amedrontar; atordoar
horror||medo; terror; abominação
horse||cavalo; cavalos; égua
horses|horse|cavalo; cavalos; égua
host||anfitrião; hospedeiro; mediador
hostile||malvado
hosts|host|anfitrião; hospedeiro; mediador
hot||quente
hotel||hotel
hour||hora; momento; minuto
hours||horas
house||casa; edifícios residenciais; firma
housed|house|casa; edifícios residenciais; firma
houses|house|casa; edifícios residenciais; firma
housing|house|casa; edifícios residenciais; firma
how||como
however||adespeitode; ainda assim; apesar de
huge||amplo; enorme; extenso
hugely||enormemente; extremamente; muitíssimo
huh||hein?
hum||cantarolar; zumbido
human||humano; homem; humana
humane||humanitário; humano
humans||espécie humana; geração; homem
humble||humilde; ignoto; modesto
humbly||humildemente
humor||humor; humorismo
hundred||c; 100; cem
hung|hang|pendurar
hungry||com fome; esfomeada; esfomeado
hunt||caçar
hunted|hunt|caçar
hunting|hunt|caçar
hunts|hunt|caçar
hurry||acelerar; apressar; apressar-se
hurt||doer; aleijar; ferir
hurting|hurt|doer; aleijar; ferir
hurts|hurt|doer; aleijar; ferir
husband||cônjuge; esposo; homem
hut||cabana
hyphen||hífen; traço-de-união; colocar hífen
ice||gelo
icon||ícone; desenho; figura
icons|icon|ícone; desenho; figura
idea||conceito; ideia; idéia
ideal||ideal; apoteose
ideally||idealmente
ideals|ideal|ideal; apoteose
ideas|idea|conceito; ideia; idéia
idiom||dialecto; dialeto; idioma
idiot||bobo; boboca; burro
idiotic||absurdo; risível; idiota
idiots|idiot|bobo; boboca; burro
idle||desempregado; infundado; não embasado
ignore||desconsiderar; ignorar; descartar
ignored|ignore|desconsiderar; ignorar; descartar
ignores|ignore|desconsiderar; ignorar; descartar
ill||doente
illegal||ilegal
illness||doença; enfermidade; enjoo
image||rosto; desenho; figura
images|image|rosto; desenho; figura
imagine||conjeturar; imaginar; pensar
immense||amplo; enorme; extenso
immoral||imoral; mau
immune||imune
impact||impacto; efeito; usurpação
impair||deteriorar; tornar pior; estragar
impairs|impair|deteriorar; tornar pior; estragar
impend||estar iminente
impends||está iminente
implied|imply|incriminar
implies|imply|incriminar
imply||incriminar
import||importação; intenção; significação
imports|import|importação; intenção; significação
impose||impor; obrigar; ditar
imposed|impose|impor; obrigar; ditar
imposes|impose|impor; obrigar; ditar
impress||afetar; comover; causar impressão
improve||aperfeiçoar; melhorar
impulse||capricho; caprichoso; desejo
inane||inane; néscio
inch||alfândega; polegada; movimentar-se
inches|inch|alfândega; polegada; movimentar-se
incline||costa; declive; declives
include||abarcar; conter; incluir
income||ingresso; provento; renda
incur||incorrer; obter; receber
incurs|incur|incorrer; obter; receber
indeed||de fato; realmente
indent||indentação; cortar; dividir
index||índice; indexar; expoente
indexed|index|índice; indexar; expoente
indexes|index|índice; indexar; expoente
induce||induzir; concluir
induced|induce|induzir; concluir
induces|induce|induzir; concluir
indulge||afagar; amimar; mimar
inertia||inércia
infant||bebé; bebê; criança
infect||contagiar; encomendar; infectar
infects|infect|contagiar; encomendar; infectar
infer||concluir; deduzir; depreender
inflict||ditar
info||informação
inform||informar; conformar; noticiar
informs|inform|informar; conformar; noticiar
inhabit||habitar; morar; povoar
inherit||herança; herdar
inhibit||suprimir
initial||inicial
inject||injectar; injetar
injure||ferir; lesar; machucar
injured|injure|ferir; lesar; machucar
injures|injure|ferir; lesar; machucar
injury||dano; ferimentos; inchaço
ink||tinta (de caneta)
inner||interior; interno; privilegiado
input||comentário; cometário; comment
inputs|input|comentário; cometário; comment
inquire||perguntar; interrogar; perguntar-se
inquiry||inquérito; investigação; pesquisa
insane||insano; demente; louco
insect||hemípteros; insecto; inseto
insects|insect|hemípteros; insecto; inseto
insert||inserir; introduzir; confinar
inserts|insert|inserir; introduzir; confinar
inside||adentro; dentro; em
insight||penetração; sexto sentido
insist||insistir
insists|insist|insistir
insofar||na medida em que
inspect||inspeccionar; inspecionar; vistoriar
inspire||incutir; infundir; impelir
install||instalar
instant||instante; momento; segundo
instead||alternativamente
insult||injuriar; insultar; ofender
insults|insult|injuriar; insultar; ofender
intact||completo; inteiro; salvo
intake||ingestão; inalação; inspiração
integer||inteiro
intend||pretender; destinar; indicar
intends|intend|pretender; destinar; indicar
intense||intensivo; intenso; forte
intent||absorto; absorvido; finalidade
inter||enterrar; sepultar; soterrar
interim||interino; precário; intervalo
into||para dentro de
invade||invadir; ocupar; infestar
invaded|invade|invadir; ocupar; infestar
invades|invade|invadir; ocupar; infestar
invalid||inválido; nulo
invent||formular; inventar
invents|invent|formular; inventar
inverse||inverso; inversão térmica
invert||inverter; investir
inverts|invert|inverter; investir
invest||investir; dotar
invite||convidar; invitar
invited|invite|convidar; invitar
invites|invite|convidar; invitar
invoke||invocar
invoked|invoke|invocar
invokes|invoke|invocar
involve||comprometer
ion||íon
irate||furioso
iron||ferro; férreo
ironic||irônico
irony||ironia; sarcasmo; sátira
island||ilha; separador central
islands|island|ilha; separador central
isolate||ilhar; isolar; separar
issue||publicar; abastecer; fornecer
issued|issue|publicar; abastecer; fornecer
issues|issue|publicar; abastecer; fornecer
issuing|issue|publicar; abastecer; fornecer
item||item; componente; elemento
items|item|item; componente; elemento
its||seu; sua (de coisa ou animal)
itself||si mesmo (coisa)
jack||porcaria nenhuma; marinheiro; navegante
jacket||jaqueta
jackets|jacket|jaqueta
jail||cadeia; prisão
jam||geleia; engarrafamento
jammed|jam|geleia; engarrafamento
jamming|jam|geleia; engarrafamento
jams|jam|geleia; engarrafamento
jargon||calão; gíria; jargão
jazz||jazz
jealous||ciumento; invejosa; invejoso
jeans||calça jeans
jellies|jelly|gelatina
jelly||gelatina
jerk||idiota; puxão
jest||bazófia; brincadeira; caçoada
jet||jato
job||emprego; trabalho
jobs|job|emprego; trabalho
join||associar-se; juntar-se; acoplar
joined|join|associar-se; juntar-se; acoplar
joining|join|associar-se; juntar-se; acoplar
joins|join|associar-se; juntar-se; acoplar
joint||solidário; articulação
jointly||conjuntamente; em conjunto; juntamente
joints|joint|solidário; articulação
joke||bazófia; brincadeira; caçoada
joked|joke|bazófia; brincadeira; caçoada
jokes|joke|bazófia; brincadeira; caçoada
joking|joke|bazófia; brincadeira; caçoada
jolly||alegre; contente; feliz
journal||diário; jornal; revista
journey||jornada; viagem; andar
joy||alegria
judge||julgar; juiz; juíz
judged|judge|julgar; juiz; juíz
judges|judge|julgar; juiz; juíz
judging|judge|julgar; juiz; juíz
juice||seiva; suco; sumo
jump||saltar; subir
jumped|jump|saltar; subir
jumping|jump|saltar; subir
jumps|jump|saltar; subir
jungle||floresta; selva; mata
junior||júnior; penúltimo
junk||destroços; entulho; escombros
jury||júri
just||apenas; meramente; simplesmente
justice||justeza; justiça; juiz
justify||eximir; exonerar
keen||penetrante; queixar-se; esmero
keep||conservar; reter; continuar
keeper||guardião; tutor
keeping|keep|conservar; reter; continuar
keeps|keep|conservar; reter; continuar
ken||conhecimento
kept|keep|conservar; reter; continuar
kernel||centro; cerne; essência
kettle||bule; caldeiras; chaleira
key||chave
keyed|key|chave
keying|key|chave
keys|key|chave
keyword||palavra-chave
kick||chutar; dar pontapé; chute
kicked|kick|chutar; dar pontapé; chute
kicking|kick|chutar; dar pontapé; chute
kicks|kick|chutar; dar pontapé; chute
kid||criança; brincar
kidded|kid|criança; brincar
kidding|kid|criança; brincar
kidnap||abduzir; raptar; sequestrar
kidnaps|kidnap|abduzir; raptar; sequestrar
kidney||rim
kids|kid|criança; brincar
kind||categoria; classe; espécies
kindly||benevolente; benévolo; bondoso
kinds|kind|categoria; classe; espécies
king||rei; magnata
kingdom||domínio; reino
kings|king|rei; magnata
kiss||beijar; beijo; ósculo
kit||kit; conjunto
kitchen||cozinha
kits||kits
knee||joelho
knees|knee|joelho
knew|know|conhecer; entender; saber
knife||faca; coitelo; aferroar
knight||cavaleiro; cavalo
knock||bater; chocar; colidir
knocked|knock|bater; chocar; colidir
knocks|knock|bater; chocar; colidir
know||conhecer; entender; saber
knowing|know|conhecer; entender; saber
known|know|conhecer; entender; saber
knows|know|conhecer; entender; saber
lab||laboratório
label||classificar; rotular; dístico
labeled|label|classificar; rotular; dístico
labels|label|classificar; rotular; dístico
labor||daràluz; proletariado; mão-de-obra
labs|lab|laboratório
lack||ausência; carência; deficiência
lacked|lack|ausência; carência; deficiência
lacking|lack|ausência; carência; deficiência
lacks|lack|ausência; carência; deficiência
lad||rapaz
ladder||escada; escadademão
ladies|lady|dama; dona; mulher
lady||dama; dona; mulher
lag||atraso
lager||lager
laid|lay|deitar; colocar
lain|lie|mentir; deitar-se
lake||lago
lamp||cadeeiro; candeia; lâmpada
land||solo; solos; terra
landed|land|solo; solos; terra
landing|land|solo; solos; terra
lands|land|solo; solos; terra
lane||alameda; caminho; beco
large||grande; bombástico
largely||maioritariamente
larger||maior
largest|large|grande; bombástico
lark||cotovia; brincadeira
laser||laser
lasers|laser|laser
last||final; último; durar
lasted|last|final; último; durar
lasting|last|final; último; durar
lasts|last|final; último; durar
late||tardio; tarde; novo
lately||recentemente; ultimamente
later||após; atrás; depois
latest||mais recente; último
latter||última
laugh||gargalhar; rir; risada
laughed|laugh|gargalhar; rir; risada
laughs|laugh|gargalhar; rir; risada
launch||estabelecer; lançar; arrojar
law||lei
lawn||clareira; grama; gramado
laws||pentateuco
lawyer||advogada; advogado; jurista
lawyers|lawyer|advogada; advogado; jurista
lay||deitar; colocar
layer||calceteiro; camada; estrato
layers|layer|calceteiro; camada; estrato
laying|lay|deitar; colocar
layout||plano; layout
lays|lay|deitar; colocar
lazy||mandrião; preguiçoso; vadio
leach||lixiviação; sacar
lead||carregar; levar
leaded|lead|carregar; levar
leader||chefe; líder
leaders||líderes
leading|lead|carregar; levar
leads|lead|carregar; levar
leaf||folha; folhagem; folhas
leaflet||folder; brochura; folheto
league||légua; liga; ordem
leak||rachadura; vazamento
lean||apoiar-se; esbelto; magro
leaned|lean|apoiar-se; esbelto; magro
leaning|lean|apoiar-se; esbelto; magro
leans|lean|apoiar-se; esbelto; magro
leap||saltar; pulo; salto
learn||aprender; atingir; estudar
learned|learn|aprender; atingir; estudar
learns|learn|aprender; atingir; estudar
least||o mínimo; menos
leather||couro; pele
leave||ir; partir; retirar-se
leaved|leave|ir; partir; retirar-se
leaves|leave|ir; partir; retirar-se
leaving|leave|ir; partir; retirar-se
lecture||preleção; falar; palestrar
led||liderou (passado de lead)
left|leave|ir; partir; retirar-se
leg||perna
legal||legal
legally||legalmente; pela lei
legend||apólogo; lenda; legenda
legible||legível
legs||pernas
leisure||lazer; ócio; tempos livres
lemon||limão; amarelo limão; limeira
lend||contribuir; emprestar; prestar
lending|lend|contribuir; emprestar; prestar
lends|lend|contribuir; emprestar; prestar
length||duração; comprimento; extensão
lengths|length|duração; comprimento; extensão
lengthy||comprido; longo; prolixo
lenient||indulgente
lens||lente; cristalino
lenses|lense|lente
lent|lend|contribuir; emprestar; prestar
lesbian||lésbica; puatdabucets; lésbico
less||menos
lesser||menor
lesson||aula; lição; exemplo
lessons|lesson|aula; lição; exemplo
lest|l|l; litro; 50
let||deixar; permitir
lethal||fatal; letal; mortal
lets|let|deixar; permitir
letter||carta; missiva; caracter
letters|letter|carta; missiva; caracter
letting|let|deixar; permitir
level||grau; classe; nível
levels|level|grau; classe; nível
liable||capaz de; passível; possível de
liaison||intimidade
libel||libelo
liberal||liberal
liberty||autonomia; liberalismo; liberdade
library||biblioteca; bibliotecas
license||licença; licenciamentos
lid||tampa
lie||mentir; deitar-se
lied|lie|mentir; deitar-se
lies|lie|mentir; deitar-se
life||vida; existência; animação
lift||alçar; elevar; erguer
lifted|lift|alçar; elevar; erguer
lifting|lift|alçar; elevar; erguer
lifts|lift|alçar; elevar; erguer
light||luz; leve
lighted|light|luz; leve
lighter|light|luz; leve
lightly||delicadamente
lights|light|luz; leve
like||desejar; esperar; querer
liked|like|desejar; esperar; querer
likely||provável; provavelmente; potencial
likes|like|desejar; esperar; querer
liking|like|desejar; esperar; querer
limb||membro; perna
limbs|limb|membro; perna
limit||fronteira; limitação; limite
limited|limit|fronteira; limitação; limite
limits|limit|fronteira; limitação; limite
line||fila; linha
linear||unidimensional; analógico
lined|line|fila; linha
lines|line|fila; linha
lining|line|fila; linha
link||associar; conectar; nexo
linkage||ligação
linked|link|associar; conectar; nexo
linking|link|associar; conectar; nexo
links|link|associar; conectar; nexo
lion||leão
lip||lábio
lips|lip|lábio
liquid||líquido; líqüido; estado líquido
liquor||álcool; bebida alcoólica; espíritos
lisp||cicie; sigmatismo; cecear
list||lista; listagem; lista numerada
listed|list|lista; listagem; lista numerada
listen||escutar; ouvir; obedecer
listens|listen|escutar; ouvir; obedecer
listing|list|lista; listagem; lista numerada
lists|list|lista; listagem; lista numerada
lit||aceso; acendeu
liter||l; litro
literal||autêntico; genuíno; literal
litter||lixos; ninhada; bagunçar
little||pequena; pequeno; pouco
live||habitar; morar; povoar
lived|live|habitar; morar; povoar
lively||vívido; elástico
liver||fígado
lives|live|habitar; morar; povoar
living|live|habitar; morar; povoar
load||carregar; carga; load average
loaded|load|carregar; carga; load average
loader||estivador
loading|load|carregar; carga; load average
loads|load|carregar; carga; load average
loan||crédito; empréstimo; emprestar
loans|loan|crédito; empréstimo; emprestar
lobby||antecâmara; antessala; átrio
local||local
locally||localmente
locals|local|local
locate||achar; descobrir; localizar
located|locate|achar; descobrir; localizar
locates|locate|achar; descobrir; localizar
lock||trancar; fechadura; fehadura
locked|lock|trancar; fechadura; fehadura
locking|lock|trancar; fechadura; fehadura
locks|lock|trancar; fechadura; fehadura
lodge||alojar; morar
log||tronco; registro
logged|log|tronco; registro
logging|log|tronco; registro
logic||lógica
logical||lógico; coerente; consequente
logo||ligatura; logo; logotipo
logs|log|tronco; registro
lonely||só; solitário; sozinho
long||de duração; longo; muito tempo
longer|long|de duração; longo; muito tempo
longest|long|de duração; longo; muito tempo
look||mirar; observar; olhar
looked|look|mirar; observar; olhar
looking|look|mirar; observar; olhar
looks|look|mirar; observar; olhar
loop||casa; ilhó
loops|loop|casa; ilhó
loose||solto; isentar; liberar
loosely||frouxamente; relaxadamente; em geral
lord||castelão; senhor; nobre
lords|lord|castelão; senhor; nobre
lorries|lorry|camião; caminhão; camiões
lorry||camião; caminhão; camiões
lose||perder
loses|lose|perder
losing|lose|perder
loss||perda; derrota; prejuízo
losses||perdas
lost|lose|perder
lot||lote; muito (a lot)
lots|lot|lote; muito (a lot)
loud||alta; alto; berrante
louder|loud|alta; alto; berrante
loudest|loud|alta; alto; berrante
loudly||emvozalta; ruidosamente
lousy||fedida; fedido; fedorenta
love||amar; fazer amor; afeição
loved|love|amar; fazer amor; afeição
lovely||formoso; maravilhoso; precioso
lover||amado; amante; namorada
lovers|lover|amado; amante; namorada
loves|love|amar; fazer amor; afeição
loving|love|amar; fazer amor; afeição
low||baixo
lower|low|baixo
lowered|lower|diminuir; reduzir; mais baixo
lowers|lower|diminuir; reduzir; mais baixo
lowest||o mais baixo
loyal||fiel; leal; patriótico
luck||circunstâncias; destino; sina
luckily||afortunadamente; felizmente; por sorte
lucky||sortuda; sortudo; afortunado
luggage||bagagem; embrulho; mala
lump||bola; grupo; torrão
lumps|lump|bola; grupo; torrão
lunatic||louco; maníaco
lunch||almoço; lanche; merenda
lung||pulmão
lungs|lung|pulmão
lurk||espreitar; ficar; permanecer
lurked|lurk|espreitar; ficar; permanecer
lurking|lurk|espreitar; ficar; permanecer
lurks|lurk|espreitar; ficar; permanecer
lust||luxúria; paixão; desejar
luxury||luxo; sumptuosidade; opulência
lying|lie|mentir; deitar-se
lyric||letra; teor; texto
lyrics|lyric|letra; teor; texto
machine||máquina; maquinaria
mad||bravo; louco
made|make|deixar; fazer; causar
madness||vesânia; raiva; ravia
magic||ilusionismo; magia; mágica
magical||mágico
mail||enviar; expedir; postar
mailbox||caixadecorreiro; caixa postal
mailed|mail|enviar; expedir; postar
mailing|mail|enviar; expedir; postar
mails|mail|enviar; expedir; postar
main||principal; proficiente
mainly||em especial; especialmente; maiormente
mains|main|principal; proficiente
maize||milho; amarelo limão; limão
major||maior; comandante
make||deixar; fazer; causar
maker||casa; fabricante
makers|maker|casa; fabricante
makes|make|deixar; fazer; causar
making|make|deixar; fazer; causar
male||macho; varão; homem
males|male|macho; varão; homem
man||homem
manage||atingir; conduzir; dirigir
managed|manage|atingir; conduzir; dirigir
manager||administrador; diretor; gerente
manages|manage|atingir; conduzir; dirigir
mandate||mandato; mandatos
mangle||calandra; lacerar; desfigurar
mangled|mangle|calandra; lacerar; desfigurar
mangles|mangle|calandra; lacerar; desfigurar
mania||mania
mankind||espécie humana; geração; homem
manned|man|homem
manner||estilo; maneira; classe
manning|man|homem
mans|man|homem
manual||manual
manuals|manual|manual
many||muitos
map||mapa
mapped|map|mapa
mapping|map|mapa
maps|map|mapa
march||andar; caminhar; março
margin||borda; fronteira; limite
margins|margin|borda; fronteira; limite
marital||casado; conjugal
mark||etiquetar; rotular; assinalar
marked|mark|etiquetar; rotular; assinalar
marker||marca; marcadores; selo
markers|marker|marca; marcadores; selo
market||mercado; empório; feira
markets|market|mercado; empório; feira
marking|mark|etiquetar; rotular; assinalar
marks|mark|etiquetar; rotular; assinalar
married|marry|casar; casarem-se; casar-se
marries|marry|casar; casarem-se; casar-se
marry||casar; casarem-se; casar-se
mask||máscara; esconder
mass||peso; cúmulo; montão
masses|mass|peso; cúmulo; montão
massive||massivo; maciço
master||mestre; castelão; senhor
masters|master|mestre; castelão; senhor
match||combinar; acoplar; casar
matched|match|combinar; acoplar; casar
matches|match|combinar; acoplar; casar
mate||acasalar; copular; colega
matrix||matriz; matriz mitocondrial
matter||interesse; assunto; matéria
matters|matter|interesse; assunto; matéria
mature||amadurecer; maduro; maturo
maximum||maximo; máximo; limite
may||poder (talvez); maio
maybe||acaso; por ventura; porventura
mayor||autarca; prefeito
maze||labirinto
meal||alimento; jantar; refeição
meals|meal|alimento; jantar; refeição
mean||indicar; querer dizer; significar
meaning|mean|indicar; querer dizer; significar
means|mean|indicar; querer dizer; significar
meant|mean|indicar; querer dizer; significar
measure||medir; mensurar; quantificar
meat||carne
media|medium|mídia; médio
medical||médico
medium||mídia; médio
mediums|medium|mídia; médio
meet||encontrar; conhecer
meeting|meet|acertar; encontrar; afluir
meets|meet|acertar; encontrar; afluir
melody||melodia; toada
melt||derreter; fundir; amolecer
member||membro
members|member|membro
memory||memória
men||homens
mend||consertar; emendar; reparar
mended|mend|consertar; emendar; reparar
mending|mend|consertar; emendar; reparar
mends|mend|consertar; emendar; reparar
mental||mental
mention||aludir; citar; mencionar
menu||cardápio; menu
menus|menu|cardápio; menu
mercury||mercúrio
mercy||clemência; misericórdia; perdão
mere||mero
merely||apenas; meramente; simplesmente
merge||fundir-se; intercalar; unificar
merged|merge|fundir-se; intercalar; unificar
merges|merge|fundir-se; intercalar; unificar
merging|merge|fundir-se; intercalar; unificar
merit||merecer; valer; merecimento
merits|merit|merecer; valer; merecimento
merry||alegre; contente; feliz
mess||bagunça
message||mensagem
messed|mess|bagunça
messes|mess|bagunça
messing|mess|bagunça
messy||bagunçado; caótico; desordenado
met||conheceu; encontrou (passado de meet)
metal||metais; metal; metálico
meter||m; metro; contador
meters|meter|m; metro; contador
method||metodo; método; métodos
methods|method|metodo; método; métodos
metric||métrica; métrico
metro||metro; metrô; metropolitano
metros|metro|metro; metrô; metropolitano
mice|mouse|camundongo; mouse; ratazana
midday||meio dia; meio-dia
middle||jazida; intermediário
might||força; potência
mighty||poderoso
migrate||emigrar; migrar
mild||suave
mildly||delicadamente
mile||milha; milha náutica; nó
mileage||quilometragem
miles|mile|milha; milha náutica; nó
milk||leite; ordenhar
mill||casademoinho; fábrica; manufatura
million||milhão; milhentos; zilhão
mimic||imitar
mind||cabeça; mente; psique
minded|mind|cabeça; mente; psique
minding|mind|cabeça; mente; psique
minds|mind|cabeça; mente; psique
mine||mina; minas; escavar
mined|mine|mina; minas; escavar
mines|mine|mina; minas; escavar
minimal||mínimo; minimum
minimum||mínimo; minimum
mining|mine|mina; minas; escavar
minor||criança; frite; jovem
mint||cúmulo; montão; multidão
minus||subtração; subtracção; negativo
minute||minuto; instante; momento
minutes||ata; minutos
miracle||maravilha; milagre
mirror||espelho; espelhar; refletir
mirrors|mirror|espelho; espelhar; refletir
misery||tristeza
mislead||enganar
misled|mislead|enganar
misread||ler errado
miss||sentir falta; sentir saudade; deixar passar
missed|miss|sentir falta; sentir saudade; deixar passar
misses|miss|sentir falta; sentir saudade; deixar passar
missile||míssil; projétil
missing|miss|sentir falta; sentir saudade; deixar passar
mission||missão
mist||bruma; neblina; névoa
mistake||engano; equívoco; erro
mistook|mistake|engano; equívoco; erro
mists|mist|bruma; neblina; névoa
misuse||tratar erradamente; usar erradamente; usar inapropriadamente
mix||misturar
mixed|mix|misturar
mixes|mix|misturar
mixing|mix|misturar
mixture||mistura; solução; encepamento
moan||carpir; gemer; gemir
moaned|moan|carpir; gemer; gemir
moaning|moan|carpir; gemer; gemir
moans|moan|carpir; gemer; gemir
mob||multidão
mobile||nômade; rio Mobile
mock||zombar; simulado; simular
mod||modificação
mode||estilo; maneira; modalidade
model||teoria; tipo; modelo
modeled|model|teoria; tipo; modelo
models|model|teoria; tipo; modelo
modern||contemporâneo; moderno; inovador
modes|mode|estilo; maneira; modalidade
modest||modesto; módico; recatado
modify||amenizar; modificar; qualificar
module||faculdade; talento; módulo
modules|module|faculdade; talento; módulo
mold||plasmar; molde
mole||mol; espiã; espião
mom||mãe; mamãe
moment||instante; momento; segundo
moments|moment|instante; momento; segundo
monarch||borboleta-monarca; monarca; suserano
money||dinheiro; divisa; moeda
monitor||controlar; policiar; monitor
monkey||mono; símio
monkeys|monkey|mono; símio
monster||monstro; gigante; esdrúxulo
month||lua; mês
monthly||mensal; mensalmente
months|month|lua; mês
mood||humor; clima; modalidade
moon||lua; mês
moons|moon|lua; mês
moral||moral; lição
morally||moralmente
morals||ética; morais; moral
more||mais
morning||madrugada; manhã; bom dia
moron||bobo; boboca; burro
morons|moron|bobo; boboca; burro
mortal||mortal; alguém; indivíduo
mortals|mortal|mortal; alguém; indivíduo
most||a maioria; o mais
mostly||maioritariamente; em geral; generalmente
mother||mãe; progenitora
mothers|mother|mãe; progenitora
motion||gesto; movimento; mudança
motions|motion|gesto; movimento; mudança
motive||intenção; motivação; motivo
motives|motive|intenção; motivação; motivo
motor||motor; motores; centrífugo
motors|motor|motor; motores; centrífugo
motto||cambial; lema; mote
mount||crescer; subir
mounted|mount|crescer; subir
mounts|mount|crescer; subir
mouse||camundongo; mouse; ratazana
mouth||boca; conversar; dizer
move||andar; caminhar; ir
moved|move|andar; caminhar; ir
moves|move|andar; caminhar; ir
movie||cinema; filme; filmes
movies|movie|cinema; filme; filmes
moving|move|andar; caminhar; ir
much||muito
muck||barro; gosma; lama
mucked|muck|barro; gosma; lama
mucking|muck|barro; gosma; lama
mucks|muck|barro; gosma; lama
mud||lama
muddle||bagunça; baralhar; confundir
muddled|muddle|bagunça; baralhar; confundir
muddles|muddle|bagunça; baralhar; confundir
mug||caneca
mugs|mug|caneca
mum||mãe (Reino Unido)
mumble||balbuciar; murmurar; resmungar
mummy||mãe; mãezinha; mamã
mundane||cotidiano; quotidiano; mundano
muscle||músculo
muscles|muscle|músculo
museum||museu; museus
museums|museum|museu; museus
music||música; eufonia
musical||musical
must||mosto
mutter||balbuciar; murmurar; resmungar
mutters|mutter|balbuciar; murmurar; resmungar
mutual||comum; mútuo; recíproco
myself||eu mesmo
mystery||misterio; mistério
mystic||misteriosa; misterioso; místico
myth||lenda; mito; myto
myths|myth|lenda; mito; myto
nail||pregar; unha; prego
nailed|nail|pregar; unha; prego
nailing|nail|pregar; unha; prego
nails|nail|pregar; unha; prego
naive||cândido; ingênuo
name||antenome; nome; nome próprio
named|name|antenome; nome; nome próprio
namely||a saber; isto é
names|name|antenome; nome; nome próprio
naming|name|antenome; nome; nome próprio
narrow||estreita; estreito; estreitar
nastier|nasty|antipático; horrível; obsceno
nasty||antipático; horrível; obsceno
nation||nação; pais; país
nations|nation|nação; pais; país
native||autóctone; aborígena; aborígene
natives|native|autóctone; aborígena; aborígene
natural||natural
nature||natureza; índole
naughty||verde; levado; travesso
nay||não
near||perto; próximo; vizinho
nearby||juntoa; juntode; pertode
nearer|near|perto; próximo; vizinho
nearest|near|perto; próximo; vizinho
nearly||perto de; por pouco; quase
neat||arrumado; legal (gíria)
neatly||caprichosamente; claramente; com capricho
neck||pescoço
need||necessitar; precisar; requerer
needed|need|necessitar; precisar; requerer
needing|need|necessitar; precisar; requerer
needle||agulha; enfadar; importunar
needles|needle|agulha; enfadar; importunar
needs|need|necessitar; precisar; requerer
negate||desmentir; contradizer; desdizer
neglect||deixar passar; escapar; omitir
neither||nenhum; nenhuma; nenhuma pessoa
nerve||nervo; coragem; audácia
nerves|nerve|nervo; coragem; audácia
nervous||ansioso; inquieto; nervoso
nest||fazerseuninho; ninho; aninhar
nested|nest|fazerseuninho; ninho; aninhar
nesting|nest|fazerseuninho; ninho; aninhar
nests|nest|fazerseuninho; ninho; aninhar
net||rede
nets|net|rede
network||rede; malha; trama
neural||nervoso
neutral||impessoal; neutral; neutro
never||jamais; nunca
new||novo
newer|new|novo
newest|new|novo
newly||novamente; recentemente
news||informação; notícias; artigo
next||adjacente; apenso; contíguo
nice||boa!; bom
nicely||agradavelmente; amavelmente; belamente
nicer|nice|boa!; bom
nicest|nice|boa!; bom
nick||amassado; cadeia; presídio
nicked|nick|amassado; cadeia; presídio
nicking|nick|amassado; cadeia; presídio
nicks|nick|amassado; cadeia; presídio
night||noitada; noite; tarde
nights|night|noitada; noite; tarde
nil||zero; nada
nine||9
noble||impo; nobre
nobody||nenhumapessoa
node||nó
nodes|nod|acenar; assentir; afirmarcomacabeça
noise||ruído; algazarra; barulho
noises|noise|ruído; algazarra; barulho
noisy||barulhento; ruidoso
nominal||nominal; simbólico
none||nenhum
noon||meio dia; meio-dia
nor||nem
norm||norma; normas; norma social
normal||normal; pauta
north||norte; nórdico; nortista
nose||nariz; olfato; focinho
noses|nose|nariz; olfato; focinho
not||não
notable||notável; célebre; comemorado
notably||especialmente; memorávelmente; notavelmente
note||comentar; mencionar; notar
noted|note|comentar; mencionar; notar
notes|note|comentar; mencionar; notar
nothing||coisa alguma; nada; nenhuma coisa
notice||achar; descobrir; detectar
noticed|notice|achar; descobrir; detectar
notices|notice|achar; descobrir; detectar
notify||advertir; anunciar; avisar
noting|note|comentar; mencionar; notar
notion||crença; ideia; idéia
notions|notion|crença; ideia; idéia
noun||nome; substantivo
nouns|noun|nome; substantivo
novel||romance; fresco; nova
novels|novel|romance; fresco; nova
novelty||coisa nova; frescor; frescura
novice||novato; principiante
novices|novice|novato; principiante
now||agora
nowhere||nem aqui
nuclear||atómico; atômico; nuclear
null||inválido; nulo; coisa alguma
numb||entorpecida; entorpecido
number||número; numeral cardinal; adicionar
numbers|number|número; numeral cardinal; adicionar
numbest|numb|entorpecida; entorpecido
numeral||numeral; número; numérico
numeric||numérico
nun||freira
nuns|nun|freira
nurse||aia; ama-seca; enfermeira
nurses|nurse|aia; ama-seca; enfermeira
nut||noz; porca (de parafuso)
nuts|nut|noz; porca (de parafuso)
oar||remo
obey||obedecer
obeyed|obey|obedecer
obeying|obey|obedecer
obeys|obey|obedecer
object||objeto; objeto físico; objectar
objects|object|objeto; objeto físico; objectar
oblige||compelir; constranger; forçar
obliged|oblige|compelir; constranger; forçar
obliges|oblige|compelir; constranger; forçar
obscene||obsceno; abominoso; aborrecivel
obscure||vago; encobrir; esconder
observe||achar; descobrir; detectar
obsess||obsedar; obsediar
obtain||adquirir; arranjar; atingir
obtains|obtain|adquirir; arranjar; atingir
obvious||evidente; obvio; óbvio
occupy||habitar; morar; residir
occur||acontecer; ocorrer; suceder
occurs|occur|acontecer; ocorrer; suceder
ocean||mar; oceano; oceanos
odd||estranho; ímpar
oddly||curiosamente; estranhamente
odds||chance; chances
off||desligado; fora
offend||irritar; ofender; pecar
offends|offend|irritar; ofender; pecar
offense||injúria; ofensa; crime
offer||oferecer; apresentar
offered|offer|oferecer; apresentar
offers|offer|oferecer; apresentar
offhand||extemporânea; extemporâneo
office||escritório; escritórios; agência
officer||agente; guarda; polícia
offices|office|escritório; escritórios; agência
offset||compensar; começo; início
offsets|offset|compensar; começo; início
often||amiúde; com freqüência; frequentemente
oil||óleo
old||velho
older||idosa; ancião; mais velho
oldest|old|velho
omit||deixar passar; omitir; preterir
omits|omit|deixar passar; omitir; preterir
omitted|omit|deixar passar; omitir; preterir
once||uma; uma vez; antigamente
one||um; uma
ones|one|um; uma
oneself||si mesmo
ongoing||actual; em curso
onion||cebola
only||apenas; meramente; simplesmente
onto||para cima de
onus||carga; fardo; preocupação
open||abrir; aberto
opened|open|abrir; aberto
opening|open|abrir; aberto
openly||abertamente; semrodeios
opens|open|abrir; aberto
opera||ópera
operas|opera|ópera
operate||operar; funcionar; controlar
opinion||ideia; idéia; opinião
oppose||opor-se; brigar; lutar
opposed|oppose|opor-se; brigar; lutar
opposes|oppose|opor-se; brigar; lutar
oppress||oprimir; acossar
opt||optar
opted|opt|optar
optic||óculo; olho; ocular
optical||óptico; ótico; da visão
optimal||óptimo; ótimo
optimum||óptimo; ótimo
opting|opt|optar
option||alternativa; eleição; escolha
options|option|alternativa; eleição; escolha
opts|opt|optar
opus||obra
opuses||obras
oral||bucal; oral
orange||alaranjado; cor-de-laranja; laranja
orbit||órbita; orbitar; domínio
orbital||orbital
order||impetrar; mandar; ordem
ordered|order|impetrar; mandar; ordem
orders|order|impetrar; mandar; ordem
organ||órgão; órgão eletrónico; órgãos (anatomia)
organic||orgânico
organs||órgãos
orient||levante; nascente; oriente
orients|orient|levante; nascente; oriente
origin||fonte; manancial; nascente
origins|origin|fonte; manancial; nascente
other||diferente; estranho
others||outros
ought||deveria
our||nosso
ours||nosso(s)
out||fora
outcome||placar; resultado; conseqüência
outcry||brado; chamada; grito
outer||adventício; exterior; externo
outline||borda; contorno; resumo
outlook||mentalidade; expectativa; expetativa
output||produção; rendimento
outputs|output|produção; rendimento
outrage||horrorizar; ofender; indignação
outset||começo; início; princípio
outside||fora
over||de novo
overall||macacão
overdue||atrasado; vencido
overlap||cavalgar; coincidir; cruzar-se
overly||demais; excessivamente; medos
owe||dever (dinheiro)
owed|owe|dever (dinheiro)
owes|owe|dever (dinheiro)
owing|owe|dever (dinheiro)
own||próprio; possuir
owned|own|próprio; possuir
owner||dono; proprietário; amo
owners|owner|dono; proprietário; amo
owning|own|próprio; possuir
owns|own|próprio; possuir
oxygen||oxigénio; oxigênio
ozone||ozónio; ozônio; ozono
pace||ritmo
pack||encaixotar
package||pacote; programa; software
packed|pack|encaixotar
packet||pacote
packets|packet|pacote
packing|pack|encaixotar
packs|pack|encaixotar
pad||almofada; bloco
padded|pad|almofada; bloco
padding|pad|almofada; bloco
pads|pad|almofada; bloco
page||escudeiro; lauda; página
paged|page|escudeiro; lauda; página
pages|page|escudeiro; lauda; página
paging|page|escudeiro; lauda; página
paid|pay|pagar
pain||cefaleia; dor; angústia
painful||árduo; doído; dolorido
pains|pain|cefaleia; dor; angústia
paint||pintar; pincelar; cor
painted|paint|pintar; pincelar; cor
paints|paint|pintar; pincelar; cor
pair||par; parelha; díade
pairs|pair|par; parelha; díade
palace||castelo; palácio
pale||pálido; claro
pan||panela
panel||painel; júri
panels|panel|painel; júri
panic||medo; pânico; terror
pant||bufar; arfar
pants|pant|bufar; arfar
paper||carta; papel; folha
papers|paper|carta; papel; folha
par||média; par (golfe)
parade||formaremparada; parada; alardear
paradox||paradoxo
pardon||desculpar; escusar; perdoar
parent||genitor; mãe; pai
parents|parent|genitor; mãe; pai
parity||paridade
park||parque; estacionar
parked|park|paisagens protegidas; parque natural; parque público
parking|park|paisagens protegidas; parque natural; parque público
parks|park|paisagens protegidas; parque natural; parque público
parody||paródia; parodiar
parrot||papagaio; papaguear; repetir
parse||analisar; analizar sintaticamente; decompor
parsed|parse|analisar; analizar sintaticamente; decompor
parses|parse|analisar; analizar sintaticamente; decompor
parsing|parse|analisar; analizar sintaticamente; decompor
part||categoria; componente; parte
partial||parcial; derivada parcial; sobretom
parties|party|partido; partido político; partidos políticos
partly||em parte; parcialmente
partner||colega; cónjuge; cônjuge
parts|part|categoria; componente; parte
party||partido; partido político; partidos políticos
pass||passar
passage||passagem; transição; estrada
passed|pass|atravessar; passar; ir
passes|pass|atravessar; passar; ir
passing|pass|atravessar; passar; ir
passion||ardor; paixão
passive||pacífico; passivo
past||passado
paste||colar; strass
pat||dar tapinha
patch||mancha; campos; patch
patched|patch|mancha; campos; patch
patches|patch|mancha; campos; patch
patent||patente; patentes; carta-patente
path||caminho; estrada; trilha
paths|path|caminho; estrada; trilha
patient||paciente
pattern||costume; hábito; ornamento
pause||vacilar; fazerumapausa; interrupção
paused|pause|vacilar; fazerumapausa; interrupção
pauses|pause|vacilar; fazerumapausa; interrupção
pausing|pause|vacilar; fazerumapausa; interrupção
pay||pagar
payed|pay|pagar
paying|pay|pagar
payment||pagamento; recompensa
pays|pay|pagar
peace||paz; repouso; serenidade
peak||máximo; auge; flor
peaks|peak|máximo; auge; flor
peanut||aráquida; amendoim; ginguba
peanuts||amendoins
peasant||camponês; paisano; indivíduo impertinente
pedal||ponto pedal; pedal; pedalar
pedant||pedante
pedants|pedant|pedante
peer||igual; par; pário
peers|peer|igual; par; pário
pen||caneta
penalty||castigo; penalidade; penalização
pence|penny|péni; pêni; centavo
pencil||lápis
pended||ficou pendente
pending||pendente
pends||fica pendente
penguin||pinguim; pingüim
pennies|penny|péni; pêni; centavo
penny||péni; pêni; centavo
pens|pen|caneta
people||gente; pessoas; população
peoples|people|gente; pessoas; população
per||por (cada)
percent||percentagem; percento; porcentagem
perfect||aprimorado; perfeita; perfeito
perform||executar; fazer; apresentar
perhaps||acaso; por ventura; porventura
period||etapa; período; tempo
periods|period|etapa; período; tempo
permit||deixar; permitir; licença
permits|permit|deixar; permitir; licença
persist||perseverar; persistir; albergar
person||alguém; indivíduo; pessoa
persons|person|alguém; indivíduo; pessoa
pet||animal de estimação
petrol||benzina; gasolina
petty||insignificante; pequeno; trivial
phase||fase; período
phased|phase|fase; período
phases|phase|fase; período
phasing|phase|fase; período
phoenix||fénix; fênix
phone||telefone; chamar; ligar
phoned|phone|telefone; chamar; ligar
phones|phone|telefone; chamar; ligar
phoning|phone|telefone; chamar; ligar
photo||desenho; figura; foto
photos|photo|desenho; figura; foto
phrase||frase; sintagma; dizer
phrased|phrase|frase; sintagma; dizer
phrases|phrase|frase; sintagma; dizer
physic||laxante
physics||ciências físicas; física
piano||piano
pick||escolher; apanhar; catar
picked|pick|escolher; apanhar; catar
picking|pick|escolher; apanhar; catar
picks|pick|escolher; apanhar; catar
picture||desenho; figura; fotografia
pie||torta
piece||peça; pedaço; parte
pieces|piece|peça; pedaço; parte
pig||porco
pigeon||pomba; pombo
pigs|pig|porco
pile||acúmulo; cúmulo; grupo
piles|pile|acúmulo; cúmulo; grupo
pill||comprimido; pílula
pills|pill|comprimido; pílula
pilot||piloto; avionar; pilotar
pin||alfinete; PIN
pinch||apertar; beliscar; espremer
pinched|pinch|apertar; beliscar; espremer
pinches|pinch|apertar; beliscar; espremer
pink||cor-de-rosa; rosa
pins|pin|alfinete; PIN
pint||pinta (medida, ~0,5 L)
pints||pintas (medida)
pipe||cachimbo; canal; condutas
pipes|pipe|cachimbo; canal; condutas
pit||poço; caroço
pitch||arremessar; altura; tom
pitfall||obstáculo; armadilha
pity||coisa lamentável; compaixão; piedade
pizza||pizza
pizzas|pizza|pizza
place||botar; carregar; colocar
placed|place|botar; carregar; colocar
places|place|botar; carregar; colocar
placing|place|botar; carregar; colocar
plague||aborrecer; importunar; incomodar
plagued|plague|aborrecer; importunar; incomodar
plagues|plague|aborrecer; importunar; incomodar
plain||evidente; manifesto; óbvio
plainly||abertamente; claramente; evidentemente
plan||concepção; ideia; intenção
plane||aeronaves; aeroplano; avião
planes|plane|aeronaves; aeroplano; avião
planet||planeta; satélite
planets|planet|planeta; satélite
planned|plan|concepção; ideia; intenção
plans|plan|concepção; ideia; intenção
plant||fábrica; usina; flora
planted|plant|fábrica; usina; flora
plants|plant|fábrica; usina; flora
plaster||emplastro
plastic||plástico
plate||placa; prato
plates|plate|placa; prato
play||jogar; drama; teatro
played|play|jogar; drama; teatro
player||jogador; participante; instrumentalista
players|player|jogador; participante; instrumentalista
playing|play|jogar; drama; teatro
plays|play|jogar; drama; teatro
plea||súplica
please||agradar; aprazer; comprazer
pleased|please|agradar; aprazer; comprazer
pleases|please|agradar; aprazer; comprazer
plenty||abundância; fartura; cúmulo
plot||complô; conspiração; campos
plots|plot|complô; conspiração; campos
plotted|plot|complô; conspiração; campos
plotter||conspirado; lutter; plotter
ploy||artimanha
plug||rolha; arrolhar; tampar
plugged|plug|rolha; arrolhar; tampar
plugs|plug|rolha; arrolhar; tampar
plural||plural
plus||bem; propriedade; recurso
pocket||algibeira; bolso; saca
pockets|pocket|algibeira; bolso; saca
poem||poema; poesia
poems|poem|poema; poesia
poet||poeta; poetisa
poetic||poético
poetry||poesia; verso
poets|poet|poeta; poetisa
point||ponto; apontar; indicar
pointed|point|ponto; apontar; indicar
pointer||ponteiro; cursor
points|point|ponto; apontar; indicar
poison||peçonha; tóxico; toxinas
poisons|poison|peçonha; tóxico; toxinas
poke||cutucar
polar||polar
pole||polaca; polaco
police||pessoal; polícia; polícias
policy||política; política pública; apólice
polish||lustrar; polir; refinar
polite||gentil; cultivado; refinado
poll||enquête; pesquisa
polls|poll|enquête; pesquisa
pompous||pomposo
pool||charcos; piscina; lago
poor||azarado; coitado; lastimoso
poorer|poor|azarado; coitado; lastimoso
poorest|poor|azarado; coitado; lastimoso
poorly||fracamente; pobremente; com mal-estar
pop||estourar; pop
pope||papa; pontífice
popped|pop|estourar; pop
popping|pop|estourar; pop
pops|pop|estourar; pop
popular||popular; democrático
pork||carnedeporco; porco
port||porto; capialço; bombordo
ported|port|porto; capialço; bombordo
porter||porteiro
porters|porter|porteiro
porting|port|porto; capialço; bombordo
portion||categoria; componente; parte
portray||retratar; representar; personificar
ports|port|porto; capialço; bombordo
pose||propor; posar; afectação
posed|pose|propor; posar; afectação
poses|pose|propor; posar; afectação
posing|pose|propor; posar; afectação
possess||possuir; ter; fruir
post||lugar; cargo; posição
postage||porte; porte postal; selo
postal||postal
posted|post|lugar; cargo; posição
poster||anúncio; cartaz; edital
posters|poster|anúncio; cartaz; edital
posting|post|lugar; cargo; posição
posts|post|lugar; cargo; posição
pot||panela; vaso
potato||batata; batatinha; marmêndoa
pound||libra; bater; libra esterlina
pounds|pound|libra; bater; libra esterlina
pour||derramar; entornar; verter
poured|pour|derramar; entornar; verter
pouring|pour|derramar; entornar; verter
pours|pour|derramar; entornar; verter
poverty||empobrecimento; miséria; pobreza
powder||pó; pólvora; esmiuçar
power||poder; potência; capacidade
powered|power|poder; potência; capacidade
powers|power|poder; potência; capacidade
praise||elogiar; louvar; elogio
pray||orar; rezar; pedir esmolas
prayed|pray|orar; rezar; pedir esmolas
prayer||carola; oração; petição
prayers|prayer|carola; oração; petição
praying|pray|orar; rezar; pedir esmolas
prays|pray|orar; rezar; pedir esmolas
preach||fazer sermão; advocar; predicar
precede||preceder; anteceder
precise||bem acabado; precisa; preciso
predict||adivinhar; predizer; pressentir
preface||prefácio; introduzir; preceder
prefer||optar; preferir
prefers|prefer|optar; preferir
prefix||prefixo
premise||pressuposto; introduzir; preceder
premium||ágio
prepare||aprontar; preparar; cozinhar
present||presente; demonstrar; manifestar
press||prensar; pressionar; impelir
pressed|press|prensar; pressionar; impelir
presses|press|prensar; pressionar; impelir
presume||assumir; pressupor; presumir
pretend||aparentar; fingir; simular
pretty||com justiça; razoavelmente; bonito
prevail||predominar; prevalecer; primar
prevent||estorvar; evitar; impedir
preview||ante-estreia
price||custo; custos; preço
priced|price|custo; custos; preço
prices|price|custo; custos; preço
pricing|price|custo; custos; preço
pride||auto-estima; orgulho; soberba
priest||clérigo; padre; pastor
priests|priest|clérigo; padre; pastor
primary||primário; principal; proficiente
prime||primeira; primeiro; principal
primes|prime|primeira; primeiro; principal
prince||príncipe
print||editar; publicar; impressão
printed|print|editar; publicar; impressão
printer||gráfico; impressora; impressor
prints|print|editar; publicar; impressão
prior||anterior; prévio
prison||cadeia; presídio; prisão
privacy||intimidade; privacidade; clandestinidade
private||privado
prize||galardão; prémio; prêmio
prizes|prize|galardão; prémio; prêmio
pro||profissional; a favor
problem||dificuldade; problema; treta
proceed||continuar; prosseguir; adiantar-se
process||processo; processos; processar
produce||fazer; parir; construir
product||artigo; fazenda; mercadoria
profile||perfil; visibilidade
profit||ganancia; rendimento; adquirir
profits|profit|ganancia; rendimento; adquirir
program||concepção; ideia; intenção
project||projeto; projectar-se
prolong||extender; prolongar
promise||prometer; promessa; esperança
promote||promover; anunciar
prompt||estimular; montivar; motivar
prompts|prompt|estimular; montivar; motivar
prone||propenso; tendente
pronoun||pronome
proof||confirmação; prova; evidência
proofs|proof|confirmação; prova; evidência
proper||próprio; capaz
prophet||profeta; vidente
propose||propor; sugerir; designar
prose||prosa
protect||defender; proteger
protein||proteína; proteínas
protest||protestar; queixar-se; protesto
proud||orgulhoso
prove||demostrar; provar; resultar
proved|prove|demostrar; provar; resultar
proven|prove|demostrar; provar; resultar
proves|prove|demostrar; provar; resultar
provide||abastecer; dar; fornecer
proving|prove|demostrar; provar; resultar
provoke||concitar; estimular; incitar
pseudo||impostor; impostora
pub||bar (Reino Unido)
public||público; gente; mundo
publish||editar; publicar; escrever
pudding||pudim; sobremesa
pull||puxar; tirar; puxão
pulled|pull|puxar; tirar; puxão
pulling|pull|puxar; tirar; puxão
pulls|pull|puxar; tirar; puxão
pulp||carne; polpa; pulp
pulse||pulsação; pulso; palpitar
pulses|pulse|pulsação; pulso; palpitar
pump||bomba; bomba d'água; bombagem
pumped|pump|bomba; bomba d'água; bombagem
pumping|pump|bomba; bomba d'água; bombagem
pumps|pump|bomba; bomba d'água; bombagem
pun||trocadilho
punch||esmurrar; darbofetadas; murro
punched|punch|esmurrar; darbofetadas; murro
punches|punch|esmurrar; darbofetadas; murro
punish||castigar; penalizar; punir
puns|pun|trocadilho
punt||chute (futebol americano); apostar
punts||chuta; aposta
pupil||acadêmico; aluno; estudante
pupils|pupil|acadêmico; aluno; estudante
pure||castiço; puro
purely||estritamente; puramente; rigorosamente
purge||expurgo
purity||pureza
purple||lilás; púrpura; purpúreo
purpose||finalidade; intenção; intento
pursue||continuar; prosseguir; perseguir
pursued|pursue|continuar; prosseguir; perseguir
pursues|pursue|continuar; prosseguir; perseguir
pursuit||caçada; perseguição; busca
push||empurrar; forçar; anunciar
pushed|push|empurrar; forçar; anunciar
pushes|push|empurrar; forçar; anunciar
pushing|push|empurrar; forçar; anunciar
put||colocar
puts|put|colocar
putt||tacada curta (golfe)
putted||deu tacada curta
putting|put|colocar
putts||tacadas curtas
puzzle||atordoar; adivinha; charada
puzzled|puzzle|atordoar; adivinha; charada
puzzles|puzzle|atordoar; adivinha; charada
python||pitão
qualify||qualificar; restringir
quality||atributos; qualidade; calibre
quantum||quantum
quarter||quarto; 25 centavos
queen||rainha; sota
queens|queen|rainha; sota
queries|query|interrogar; perguntar; questionar
query||interrogar; perguntar; questionar
quest||busca; procura; procurar
queue||fila; enfileirar
queued|queue|fila; enfileirar
queues|queue|fila; enfileirar
queuing|queue|fila; enfileirar
quibble||falarchicanas; aperrear; atazanar
quick||ligeiro; rápido; veloz
quicker|quick|ligeiro; rápido; veloz
quickly||brevemente; rapidamente; rápidamente
quiet||quiet; quieto; silencioso
quieter|quiet|quiet; quieto; silencioso
quietly||quietamente; tranqüilamente
quit||acabar; cessar; deixar
quite||bastante; bem
quits|quit|acabar; cessar; deixar
quiz||prova; quiz; teste
quota||atribuição; cota; quota
quotas|quota|atribuição; cota; quota
quote||citar; aspa; aspas
quoted|quote|citar; aspa; aspas
quotes|quote|citar; aspa; aspas
quoting|quote|citar; aspa; aspas
rabbit||coelho; lebre
rabbits|rabbit|coelho; lebre
rabid||raivoso; fanático; furiosa
race||apressar; correr; ir
raced|race|apressar; correr; ir
races|race|apressar; correr; ir
racial||racial
racing|race|apressar; correr; ir
racism||racismo
rack||prateleira; suporte
racket||ruído; algazarra; barulho
racks||prateleiras
radar||radar
radical||revolucionário; radical
radio||rádio
radios|radio|rádio
radius||raio; rádio
rag||trapo; pano
rage||cólera; furia; fúria
raid||ataque; invasão
raids||ataques
rail||carril; trilho
rails|rail|carril; trilho
railway||caminho-de-ferro; ferrovia; estrada-de-ferro
rain||chuva; chover
rainbow||arco-íris
rained|rain|chuva; chover; água pluvial
raining|rain|chuva; chover; água pluvial
rains|rain|chuva; chover; água pluvial
raise||aumentar; elevar; alçar
raised|raise|aumentar; elevar; alçar
raises|raise|aumentar; elevar; alçar
raising|raise|aumentar; elevar; alçar
ram||carneiro; bater com força
rampant||desenfreado
ran||correu (passado de run)
random||aleatório; randômico
rang|ring|soar; tocar; ressoar
range||alcance; áreas; escopo
ranged|range|alcance; áreas; escopo
ranges|range|alcance; áreas; escopo
ranging|range|alcance; áreas; escopo
rank||posição; classe; categoria
ranks|rank|classe; hierarquia
rant||arenga; gritar; rugir
ranted|rant|arenga; gritar; rugir
ranting|rant|arenga; gritar; rugir
rants|rant|arenga; gritar; rugir
rapid||rápido; veloz; corredeira
rapidly||brevemente; rapidamente; rápidamente
rare||pouco frequente; pouco freqüente
rarely||raramente
rarer|rare|pouco frequente; pouco freqüente
rarest|rare|pouco frequente; pouco freqüente
rash||temerário
rat||rato
rate||ritmo; velocidade; tarifa
rated|rate|ritmo; velocidade; tarifa
rates|rate|ritmo; velocidade; tarifa
rather||bastante; bem; de preferência
rating|rate|ritmo; velocidade; tarifa
ratio||proporção; razão
ratios|ratio|proporção; razão
rats|rat|rato
rattle||agitar; algazarra; balbúrdia
rattled|rattle|agitar; algazarra; balbúrdia
rattles|rattle|agitar; algazarra; balbúrdia
rave||rave; gritar; rugir
raved|rave|rave; gritar; rugir
raves|rave|rave; gritar; rugir
raving|rave|rave; gritar; rugir
raw||cru
ray||raio
razor||gilete; navalha
reach||chegar; contactar; contatar
reached|reach|chegar; contactar; contatar
reaches|reach|chegar; contactar; contatar
react||reagir; responder
reacted|react|reagir; responder
reactor||reator; reactor; reactores
reacts|react|reagir; responder
read||ler; proclamar; scanear
reader||leitor; assinante; subscritor
readers|reader|leitor; assinante; subscritor
readily||prontamente; sem dificuldades
reading|read|ler; proclamar; scanear
reads|read|ler; proclamar; scanear
ready||disposto; preparado; prestes
real||existente; muito; genuíno
reality||mundo; realidade; realismo
realize||compreender; entender; concretizar
really||genuìna; sinceramente; na verdade
realm||domínio; reino
realms|realm|domínio; reino
rear||parte traseira; traseiro
reason||causa; motivo; razão
reasons|reason|causa; motivo; razão
rebuild||reconstruir
rebuilt|rebuild|reconstruir
recall||lembrar; lembrar-se; recordar
recalls|recall|lembrar; lembrar-se; recordar
receipt||recebimento; nota fiscal; recepção
receive||receber; obter; captar
recent||novo; recente
recipe||fórmula; prescrição; receita
recipes|recipe|fórmula; prescrição; receita
reckon||achar; pensar; supor
reckons|reckon|achar; pensar; supor
reclaim||reaver
record||registar; registro; disco
records|record|registar; registro; disco
recover||reconquistar; recuperar; convalescer
recruit||inscrever; recrutar; registrar
rectify||refinar; rectificar; retificar
recycle||reciclar; reusar; reutilizar
red||vermelho
reduce||diminuir; reduzir
reduced|reduce|diminuir; reduzir
reduces|reduce|diminuir; reduzir
refer||aludir; citar; mencionar
refers|refer|aludir; citar; mencionar
refine||lustrar; polir; refinar
refined|refine|lustrar; polir; refinar
refines|refine|lustrar; polir; refinar
reflect||refletir; reverberar; contemplar
reflex||reflexo; automático
reform||reforma
reforms|reform|reforma
refrain||coro; estribilho; refrão
refresh||avivar; refrescar
refund||reembolso; reintegrar; retribuir
refusal||recusa
refuse||recusar; rejeitar; declinar
refused|refuse|recusar; rejeitar; declinar
refuses|refuse|recusar; rejeitar; declinar
refute||refutar; desmentir
regain||reconquistar; recuperar; achar
regard||achar; considerar; mirar
regards|regard|achar; considerar; mirar
regime||governo; regime
region||região; regiões; bairro
regions|region|região; regiões; bairro
regret||arrepender-se; lamentar; sentir
regrets|regret|arrepender-se; lamentar; sentir
regular||regular; verdadeiro
reign||reinar; reino; reinado
reject||rejeitar; declinar; recusar
rejects|reject|rejeitar; declinar; recusar
relate||associar; conectar; concernir
related|relate|associar; conectar; concernir
relates|relate|associar; conectar; concernir
relax||descontrair; pegar leve; relaxar
relaxed|relax|descontrair; pegar leve; relaxar
relaxes|relax|descontrair; pegar leve; relaxar
relay||transmitir
release||soltar; isentar; liberar
relied|rely|crer
relief||alívio; dobro
relies|rely|crer
relieve||aliviar; amenizar; atenuar
rely||crer
relying|rely|crer
remain||continuar; ficar; manter
remains|remain|continuar; ficar; manter
remark||comentar; mencionar; notar
remarks|remark|comentar; mencionar; notar
remedy||rectificar; retificar; reparação (legal)
remind||recordar
reminds|remind|recordar
remote||distante; longínquo; remoto
removal||eliminação; remoção
remove||remover; tirar; livrar
removed|remove|remover; tirar; livrar
removes|remove|remover; tirar; livrar
rename||rebaptizar; rebatizar; renomear
renamed|rename|rebaptizar; rebatizar; renomear
renames|rename|rebaptizar; rebatizar; renomear
rend||rasgar
render||abastecer; dar; fornecer
renders|render|abastecer; dar; fornecer
rending|rend|rasgar
rends|rend|rasgar
renew||renovar
renewed|renew|renovar
renews|renew|renovar
rent||aluguel; aluguer; renda
repair||consertar; emendar; reparar
repairs|repair|consertar; emendar; reparar
repeat||reiterar; replicar; reocorrer
repeats|repeat|reiterar; replicar; reocorrer
repent||arrepender-se; lamentar; sentir
replace||substituir; sobrepor; suplantar
replied|reply|responder; resposta; resultado
replies|reply|responder; resposta; resultado
reply||responder; resposta; resultado
report||descrever; relatar; reportar
reports|report|descrever; relatar; reportar
request||exigir; pedir; rogar
require||requerer; dar ordem; necessitar
reread||reler
rereads|reread|reler
rescue||resgatar; salvar; salvação
resent||resentir
reserve||guardar; reservar; modéstia
reset||reiniciar
resets|reset|reiniciar
reside||domiciliar; habitar; morar
resides|reside|domiciliar; habitar; morar
resign||demitir; demitir-se; exonerar-se
resigns|resign|demitir; demitir-se; exonerar-se
resist||resistir; protestar
resolve||concluir; decidir; propor-se
resort||recorrer; resort; lugar predileto
resorts|resort|recorrer; resort; lugar predileto
respect||prezar; venerar; estima
respond||reagir; responder
rest||excedente; resíduo; resto
restart||recomeçar; continuar; prosseguir
rested|rest|excedente; resíduo; resto
resting|rest|excedente; resíduo; resto
restore||restabelecer; regenerar; restituir
rests|rest|excedente; resíduo; resto
result||conseqüência; efeito; efeitos
results|result|conseqüência; efeito; efeitos
resume||continuar; prosseguir; recomeçar
resumed|resume|continuar; prosseguir; recomeçar
resumes|resume|continuar; prosseguir; recomeçar
retail||retalho; varejo
retain||reter; durar; prolongar-se
retains|retain|reter; durar; prolongar-se
retire||retirar-se; andar; recuar
retired|retire|retirar-se; andar; recuar
retires|retire|retirar-se; andar; recuar
retract||abjurar; renunciar
return||devolver; regressar; retornar
returns|return|devolver; regressar; retornar
reuse||reciclar; reusar; reutilizar
reveal||desvendar; revelar; divulgar
reveals|reveal|desvendar; revelar; divulgar
revenge||revanche; vingança; desforrar
revenue||faturamento; rendimento; retorno
reverse||inverter; reverter; virar
revert||reverter
review||nova avaliação; reavaliação; vistoriar
reviews|review|nova avaliação; reavaliação; vistoriar
revise||rever; revisão
revised|revise|rever; revisão
revises|revise|rever; revisão
revolt||insurreição; rebelião; revolta
revolts|revolt|insurreição; rebelião; revolta
reward||recompensa
rewards|reward|recompensa
rewrite||escrever novamente; reescrever
rewrote|rewrite|escrever novamente; reescrever
rhyme||rima; rimar
rhythm||ritmo; tempo; ciclo
ribbon||condecoração; medalha; fita
rice||arroz
rich||rica; rico; magnífico
richer|rich|rica; rico; magnífico
richest|rich|rica; rico; magnífico
rid||livrar-se (get rid of)
ridden|ride|andar; cavalgar; ir
ridding|rid|livrar-se (get rid of)
ride||andar; cavalgar; ir
rides|ride|andar; cavalgar; ir
riding|ride|andar; cavalgar; ir
rids|rid|livrar-se (get rid of)
right||direito; direita; certo
rightly||correctamente
rights|right|direito; direita; certo
rigid||rígida; rígido; teso
ring||soar; tocar; ressoar
ringed|ring|soar; tocar; ressoar
ringing|ring|soar; tocar; ressoar
rings|ring|soar; tocar; ressoar
riot||deboche; dissipação; farra
rip||rasgar
ripped|rip|rasgar
ripping|rip|rasgar
rips|rip|rasgar
rise||ascender; subir; aumentar
risen|rise|ascender; subir; aumentar
rises|rise|ascender; subir; aumentar
rising|rise|ascender; subir; aumentar
risk||arriscar; ameaça; perigo
risked|risk|arriscar; ameaça; perigo
risking|risk|arriscar; ameaça; perigo
risks|risk|arriscar; ameaça; perigo
risky||perigosa; perigoso
ritual||rito; ritual
rituals|ritual|rito; ritual
rival||competir; adversário; competidor
rivals|rival|competir; adversário; competidor
river||rio
rivers|river|rio
road||autoestradas; caminho; estrada
roads||estradas
robot||andróide; autômato; robô
robots|robot|andróide; autômato; robô
robust||robusto
rock||pedra; pedras; penhasco
rocket||foguete; rojão; mostarda-persa
rocks|rock|pedra; pedras; penhasco
rod||vara; haste
rode|ride|andar; cavalgar; ir
role||função; papel; personagem
roles|role|função; papel; personagem
roll||girar; rolar; virar
rolled|roll|girar; rolar; virar
rolling|roll|girar; rolar; virar
rolls|roll|girar; rolar; virar
roman||cidadania romana; romano
romance||romance; romantismo; língua românica
roof||telhado; teto
room||aposento; câmara; quarto
rooms|room|aposento; câmara; quarto
root||raiz; raíz; raizes
roots|root|raiz; raíz; raizes
rope||corda; toa; laçar
rose|rise|ascender; subir; aumentar
rot||apodrecer
rotate||girar; rodar; rotacionar
rotated|rotate|girar; rodar; rotacionar
rotates|rotate|girar; rodar; rotacionar
rotten||fedida; fedido; fedorenta
rough||áspero
roughly||aproximadamente; cerca; cerca de
round||arredondado; circular; redondo
rounded|round|arredondado; circular; redondo
rounds|round|arredondado; circular; redondo
rout||multidão
route||caminho; estrada; itinerário
routed|route|caminho; estrada; itinerário
routes|route|caminho; estrada; itinerário
routine||ramerrão; rotina; número
routing|route|caminho; estrada; itinerário
routs|rout|multidão
row||fileira; remar
rows|row|fileira; remar
royal||real
rub||esfregar
rubber||borracha; cauchu; poliisopreno
rubbish||detritos residuais; lixo; resíduos
rude||descortês; grosseiro; malcomportado
ruin||arruinar; destroçar; destruir
ruined|ruin|arruinar; destroçar; destruir
ruining|ruin|arruinar; destroçar; destruir
ruins|ruin|arruinar; destroçar; destruir
rule||lei; norma; regra
ruled|rule|lei; norma; regra
ruler||governador; governante; régua
rulers|ruler|governador; governante; régua
rules|rule|lei; norma; regra
ruling|rule|lei; norma; regra
rumor||boato; diz-que-diz-que; fama
rumored|rumor|boato; diz-que-diz-que; fama
rumors|rumor|boato; diz-que-diz-que; fama
run||correr
rung|ring|soar; tocar; ressoar
running|run|correr
runs|run|correr
rural||rural; campestre
rush||apressar; correr; ir
rushed|rush|apressar; correr; ir
rushes|rush|apressar; correr; ir
rushing|rush|apressar; correr; ir
rusty||destreinado; enferrujado; ferrugento
sack||bolsa; carteira; saquear
sacked|sack|bolsa; carteira; saquear
sacking|sack|bolsa; carteira; saquear
sacks|sack|bolsa; carteira; saquear
sacred||sagrado; santo
sad||triste
sadden||entristecer
saddens|sadden|entristecer
sadly||descontentemente; tristemente; deploravelmente
safe||salvo; cofre
safely||com segurança; seguramente
safer|safe|salvo; cofre
safest|safe|salvo; cofre
safety||segurança; refúgio; refúgios
saga||epopeia; saga
said|say|dizer
sail||vela; cruzeiro; cruzeiros
sailed|sail|vela; cruzeiro; cruzeiros
sailing|sail|vela; cruzeiro; cruzeiros
sails|sail|vela; cruzeiro; cruzeiros
saint||santa; santo; anjo
sake||lucro; saqué; saquê
salary||ordenado; remuneração; retribuição
sale||venda; liquidação; promoção
sales||vendas; liquidação
salt||sais; sal; salgar
same||mesmo; o mesmo
sample||amostra; mostra; experimentar
sampled|sample|amostra; mostra; experimentar
samples|sample|amostra; mostra; experimentar
sand||areia; areias; arear
sane||são (mentalmente); sensato
sang|sing|cantar; apitar; sibilar
sanity||sanidade
sank|sink|afundar; submergir; pia
sarcasm||ironia; sarcasmo; sátira
sat||sentou (passado de sit)
satire||ironia; sarcasmo; sátira
satisfy||cumprir; realizar; satisfazer
sauce||molho; tempero
save||ajudar; salvar; socorrer
saved|save|ajudar; salvar; socorrer
saves|save|ajudar; salvar; socorrer
saving|save|ajudar; salvar; socorrer
savings||economias; poupança
saw||viu (passado de see); serra
say||dizer
saying|say|dizer
says|say|dizer
scale||escale
scaled|scale|escale
scales|scale|escale
scaling|scale|escale
scan||exploração
scandal||escândalo
scanned|scan|exploração
scanner||escâner; scâner; varredor
scans|scan|exploração
scarce||dificilmente; logoque; quase não
scare||amedrontar; assustar; aterrorizar
scared|scare|amedrontar; assustar; aterrorizar
scares|scare|amedrontar; assustar; aterrorizar
scarf||cachecol; echarpe
scaring|scare|amedrontar; assustar; aterrorizar
scarlet||escarlate; vermelho; avermelhado
scatter||dispersar; dissipar; espalhar
scene||cena; localidade; panorama
scenery||cenário; paisagem
scenes|scene|cena; localidade; panorama
scheme||estratégia; planos; táctica
schemes|scheme|estratégia; planos; táctica
scholar||acadêmico; erudito; especialista
school||colégio; escola; escolas
schools|school|colégio; escola; escolas
science||ciência; habilidade; talento
scope||alcance; áreas; escopo
score||classe; nota; partitura
scored|score|classe; nota; partitura
scores|score|classe; nota; partitura
scoring|score|classe; nota; partitura
scotch||contrariar; frustrar
scrap||apara; detritos residuais; lixo
scraps|scrap|apara; detritos residuais; lixo
scratch||arranhar; coçar; rascar
scream||berrar; gritar; mugir
screams|scream|berrar; gritar; mugir
screen||biombo; ecrã; tela
screens|screen|biombo; ecrã; tela
screw||parafuso; tarraxa
screwed|screw|parafuso; tarraxa
screws|screw|parafuso; tarraxa
script||guião; roteiro; script
scripts|script|guião; roteiro; script
scroll||pergaminho; rolo
scrolls|scroll|pergaminho; rolo
sea||mar
seal||interditar
sealed|seal|interditar
sealing|seal|interditar
seals|seal|interditar
search||buscar; procurar; revistar
season||estação; estações (clima); tempo
seat||assento; lugar
seats|seat|assento; cadeira; lugar
second||segundo; instante; minuto
seconds|second|segundo; instante; minuto
secret||secreto; segredo; clandestino
secrets|secret|secreto; segredo; clandestino
sect||seita; facção
section||capítulo; parte; seção
sector||setor; sector
sects|sect|seita; facção
secular||laico; leigo; secular
secure||adquirir; atingir; obter
see||ver
seed||fruta; semente
seeing|see|ver
seek||perseguir; procurar; buscar
seeking|seek|perseguir; procurar; buscar
seeks|seek|perseguir; procurar; buscar
seem||parecer
seemed|seem|parecer
seeming|seem|parecer
seems|seem|parecer
seen|see|ver
sees|see|ver
segment||parte; segmento; dividir
seldom||raramente
select||escolher; selecionar; fino
selects|select|escolher; selecionar; fino
self||o mesmo
selfish||egoísta
sell||vender
selling|sell|vender
sells|sell|vender
seminar||seminário
send||enviar; lançar; despachar
sender||remetente; transmissor
sending|send|enviar; lançar; despachar
sends|send|enviar; lançar; despachar
senior||anciã; ancião; pessoa idosa
sense||senso; acepção; sentido
senses|sense|senso; acepção; sentido
sent|send|enviar; lançar; despachar
sequel||conseqüência; continuação; resultado
serial||sequencial; seqüencial; sucessivo
series||sequência; série
serious||sério; grave; perigosa
sermon||prédica; pregação; sermão
servant||empregado doméstico; servidor
serve||servir; exercer; funcionar
served|serve|servir; exercer; funcionar
server||garçom; garçon; garçonete
servers|server|garçom; garçon; garçonete
serves|serve|servir; exercer; funcionar
service||serviço
serving|serve|servir; exercer; funcionar
session||sessão; hora; semestre
set||conjunto; definir
sets|set|conjunto; definir
setting|set|conjunto; definir
settle||apoiar; concluir; decidir
settled|settle|apoiar; concluir; decidir
settles|settle|apoiar; concluir; decidir
seven||sete
seventh||sétima; sétimo; umsétimo
several||respectivo; respetivo
severe||horrível; severo; terrível
sexes|sex|sexo; transa; sex
sexist||descriminação/preconceito sexual; machista
shade||sombra; matiz; tintura
shades|shade|sombra; matiz; tintura
shadow||sombra; escuridão; aparição
shake||agitar; sacudir; tremer
shaken|shake|agitar; sacudir; tremer
shakes|shake|agitar; sacudir; tremer
shaking|shake|agitar; sacudir; tremer
shaky||trêmulo; precário
shall||deverá; vamos?
shallow||desinteressante; raso; baixio
shame||cruzes; vergonha; desgraça
shape||contorno; se moldar; forma
shaped|shape|contorno; se moldar; forma
shapes|shape|contorno; se moldar; forma
shaping|shape|contorno; se moldar; forma
share||atribuição; compartilhar; dividir
shared|share|atribuição; compartilhar; dividir
shares|share|atribuição; compartilhar; dividir
sharing|share|atribuição; compartilhar; dividir
sharp||penetrante; astuto
sharply||agresivamente; brilhantemente
she||ela
shed||verter; celeiro
sheds|shed|verter; celeiro
sheep||carneiro; ovelha; ovinos
sheer||pura; puro; dirigir-se
sheet||folha; folhas; papel
sheets|sheet|folha; folhas; papel
shelf||estante; prateleira
shell||casca; carapaça; concha
shells|shell|casca; carapaça; concha
shelter||asilo; refúgio; abrigo
shelve||adiar; pospor; procrastinar
shelves|shelve|adiar; pospor; procrastinar
shift||deslocar; deslocamento; mudança
shifted|shift|deslocar; deslocamento; mudança
shifts|shift|deslocar; deslocamento; mudança
shine||luzir; brilhar; resplandecer
shined|shine|luzir; brilhar; resplandecer
shines|shine|luzir; brilhar; resplandecer
shining|shine|luzir; brilhar; resplandecer
shiny||faiscante; reluzente; brilhoso
ship||barco; embarcação; navio
shipped|ship|barco; embarcação; navio
ships|ship|barco; embarcação; navio
shirt||camisa
shock||estarrecer; pasmar; surpreender
shocked|shock|estarrecer; pasmar; surpreender
shocks|shock|estarrecer; pasmar; surpreender
shoe||calçado; sapato; ferradura
shoes|shoe|calçado; sapato; ferradura
shone|shine|luzir; brilhar; resplandecer
shook|shake|agitar; sacudir; tremer
shoots|shoot|atirar; disparar; filmar
shop||loja; lojas; oficina
shopped|shop|loja; lojas; oficina
shops|shop|loja; lojas; oficina
short||curto; baixo
shorten||encolher; encurtar; abreviar
shorter|short|curto; baixo
shortly||brevemente; cedo; já
shorts|short|curto; baixo
shots|shot|pontaria; tiro; tacada
should||deveria
shout||berrar; gritar; mugir
shouted|shout|berrar; gritar; mugir
shouts|shout|berrar; gritar; mugir
shove||empurrar
show||demonstrar; manifestar; mostrar
showed|show|demonstrar; manifestar; mostrar
shower||ducha; duche; chuveiro
showers|shower|ducha; duche; chuveiro
showing|show|demonstrar; manifestar; mostrar
shown|show|demonstrar; manifestar; mostrar
shows|show|demonstrar; manifestar; mostrar
shut||cerrar; fechar; fechado
shuts|shut|cerrar; fechar; fechado
shy||tímido
sick||doente; enfermo; nauseante
sicken||dar asco; repugnar; adoecer
sickens|sicken|dar asco; repugnar; adoecer
side||face; lado
sided|side|face; lado
sides|side|face; lado
siding|side|face; lado
sigh||suspirar; suspiro; gemer
sight||visão; avistar; dar atenção
sighted|sight|visão; avistar; dar atenção
sights|sight|visão; avistar; dar atenção
sigma||sigma
sign||signo; assinar; subscrever
signal||sinal; sinalizar; denotar
signals|signal|sinal; sinalizar; denotar
signed|sign|signo; assinar; subscrever
signing|sign|signo; assinar; subscrever
signs|sign|signo; assinar; subscrever
silence||calada; silêncio; sossego
silent||indutivo; tácito
silicon||silício; silicone
sillier|silly|informal; tonto; ridículo
silly||informal; tonto; ridículo
silver||argênteo; argentino; prata
similar||similar; parecido; semelhante
simple||simples; singelo
simpler|simple|simples; singelo
simply||apenas; meramente; simplesmente
sin||pecado
since||desde; já que
sincere||sincero
sine||seno
sinful||ímpio; pecaminoso; malvado
sing||cantar; apitar; sibilar
singer||cantador; cantor; cantora
singers|singer|cantador; cantor; cantora
singing|sing|cantar; apitar; sibilar
single||individual; 1; um
singles|single|individual; 1; um
sings|sing|cantar; apitar; sibilar
sink||afundar; submergir; pia
sinking|sink|afundar; submergir; pia
sinks|sink|afundar; submergir; pia
sins|sin|pecado
sir||senhor
sister||irmã; irmão; soror
sit||sentar
site||local; lugar; situação
sites|site|local; lugar; situação
sits|sit|sentar
sitting|sit|sentar
situate||achar; situar; pôr
six||seis
sixteen||dezesseis
sixth||sexta; sexto
sixties||anos 60; sessenta e poucos
sixty||60
size||dimensão; magnitude; medida
sized|size|dimensão; magnitude; medida
sizes|size|dimensão; magnitude; medida
sizing|size|dimensão; magnitude; medida
sketch||croqui; desenho; esboço
skill||habilidade; meta; talento
skilled||habilidoso
skills|skill|habilidade; meta; talento
skin||pele
skip||pular; saltar; saltitar
skipped|skip|pular; saltar; saltitar
skips|skip|pular; saltar; saltitar
skirt||saia; vestido; esquivar
skull||caveira; crâneo; crânio
sky||céu
slag||escória; jorra
slang||calão; gíria; jargão
slash||cortar; açoitar; chicotear
sleep||cochilar; dormir; pernoitar
sleeps|sleep|cochilar; dormir; pernoitar
slept|sleep|cochilar; dormir; pernoitar
slice||parte; quinhão; rodela
sliced|slice|parte; quinhão; rodela
slices|slice|parte; quinhão; rodela
slicing|slice|parte; quinhão; rodela
slid|slide|derrapar; deslizar; escorregar
slide||derrapar; deslizar; escorregar
slides|slide|derrapar; deslizar; escorregar
sliding|slide|derrapar; deslizar; escorregar
slight||desconsideração
slim||delgado; esbelto; esguio
slip||derrapar; deslizar; escorregar
slipped|slip|derrapar; deslizar; escorregar
slips|slip|derrapar; deslizar; escorregar
slogan||cambial; lema; mote
slope||costa; declive; declives
sloppy||folgado
slot||ranhura
slots|slot|ranhura
slow||devagar; lento; desacelerar
slowed|slow|devagar; lento; desacelerar
slower|slow|devagar; lento; desacelerar
slowest|slow|devagar; lento; desacelerar
slowing|slow|devagar; lento; desacelerar
slowly||devagar; lentamente; vagarosamente
slows|slow|devagar; lento; desacelerar
small||pequena; pequeno; modesta
smaller||menor
smart||chique; elegante; atrevido
smash||estrelar
smashed|smash|estrelar
smashes|smash|estrelar
smell||cheirar; recender; cheiro
smells|smell|cheirar; recender; cheiro
smelly||fedorento; fétido; malcheiroso
smile||sorrir; riso; sorriso
smiled|smile|sorrir; riso; sorriso
smiles|smile|sorrir; riso; sorriso
smiling|smile|sorrir; riso; sorriso
smith||ferreiro
smoke||emanações; exalação mefítica; gás deletério
smoked|smoke|emanações; exalação mefítica; gás deletério
smoker||fumante
smokers|smoker|fumante
smokes|smoke|emanações; exalação mefítica; gás deletério
smoking|smoke|emanações; exalação mefítica; gás deletério
smooth||liso; macio; alisar
smug||convencido; presunçoso; vaidoso
snack||lanche; merenda
snag||obter rapidamente; buraco; fenda
snail||caracol; caramujo; escargot
sneak||entrar escondido
sneaked||entrou escondido
sneaks||entra escondido
sneaky||malandro; furtivo; sub-reptício
sniff||cheirar; fungar
snow||nevada; neve; nevar
soap||sabão; sabões; sabonete
sober||sóbrio; grave; solene
social||social
society||sociedade; clube; guilda
sock||meia; peúga; biruta
socket||estojo; soquete
sockets|socket|estojo; soquete
socks|sock|meia; peúga; biruta
soft||macio; brando; mole
soil||gordura; sujeira; solo
solar||solar
sold|sell|vender
soldier||militar; soldado
sole||sola; exclusivo; solha
solely||apenas; exclusivamente; exclusive
soles|sole|sola; exclusivo; solha
solid||matéria sólida; sólida; sólido
solo||solo
solve||resolver; solucionar
solved|solve|resolver; solucionar
solves|solve|resolver; solucionar
solving|solve|resolver; solucionar
some||aproximadamente; cerca; cerca de
somehow||de algum jeito
someone||alguém; indivíduo; pessoa
son||filho
song||canção; cantiga; canto
songs|song|canção; cantiga; canto
sons|son|filho
soon||brevemente; cedo; já
sooner||mais cedo; de preferência; preferencialmente
soonest||o mais cedo
sordid||imundo; sórdido
sore||magoado; ofendido; sensível
sorry||deplorável; lamentável; enjoado
sort||categoria; classe; espécies
sorted|sort|categoria; classe; espécies
sorting|sort|categoria; classe; espécies
sorts|sort|categoria; classe; espécies
sought|seek|perseguir; procurar; buscar
soul||alma; psiquê; alguém
souls|soul|alma; psiquê; alguém
sound||parecer; som; voz
sounded|sound|parecer; som; voz
sounds|sound|parecer; som; voz
soup||sopa
source||fonte; manancial; nascente
sources|source|fonte; manancial; nascente
south||sulista
space||espaço; espaço extra-atmosférico; lugar
spaced|space|espaço; espaço extra-atmosférico; lugar
spaces|space|espaço; espaço extra-atmosférico; lugar
spacing|space|espaço; espaço extra-atmosférico; lugar
span||abranger; díade; dupla
spare||sobressalente; poupar
spares||peças de reposição
spatial||espacial
speak||conversar; dizer; falar
speaker||alto-falante; falante; locutor
speaks|speak|conversar; dizer; falar
special||avulso; especial; particular
species||espécie; espécies; classe
specify||estipule; especificar; particularizar
sped|speed|velocidade; rapidez; apressar
speech||discurso; idioma
speed||velocidade; rapidez; apressar
speeds|speed|velocidade; rapidez; apressar
spell||hipnose; turno; vez
spelled|spell|hipnose; turno; vez
spells|spell|hipnose; turno; vez
spend||fazer passar; gastar; consumir
spends|spend|fazer passar; gastar; consumir
spent|spend|fazer passar; gastar; consumir
sphere||domínio; esfera; bola
spies|spy|espião; espionar
spigot||torneira; bica
spike||espiga
spill||derramar; entornar; verter
spin||girar; giro
spiral||espiral; hélice
spirit||alma; espírito; ânimo
spirits|spirit|alma; espírito; ânimo
spit||cuspir; cuspe; cuspo
spite||maldade; malícia; magoar
spits|spit|cuspir; cuspe; cuspo
spitted|spit|cuspir; cuspe; cuspo
split||articular-se; dividir; dividir-se
splits|split|articular-se; dividir; dividir-se
spoil||borrar; fazer besteira; foder tudo
spoiled|spoil|borrar; fazer besteira; foder tudo
spoils|spoil|borrar; fazer besteira; foder tudo
spoke|speak|conversar; dizer; falar
spoken|speak|conversar; dizer; falar
sponsor||fiar; patrocinar; apadrinhar
spoof||paródia; parodiar
spool||bobina; carretel; carrinho
sport||esporte; constar; gabar-se
sports|sport|esporte; constar; gabar-se
spot||área; região; ver
spots|spot|área; região; ver
spotted|spot|área; região; ver
spout||borbotar; esguichar; jorrar
sprang|spring|primavera; saltar; mola
spray||borrifar
spread||disseminar; distribuir; espalhar
spreads|spread|disseminar; distribuir; espalhar
spring||primavera; saltar; mola
springs|spring|primavera; saltar; mola
sprung|spring|primavera; saltar; mola
spur||ferrão; estimular; instigar
spy||espião; espionar
squad||companhia; equipa; equipe
square||quadrado
squared|square|quadrado
squares|square|quadrado
squash||esmagar; abóbora; squash
squeeze||esmagar; espremer
stable||estável; estábulo; estábulos
stack||montão; pilha; cúmulo
stacks|stack|montão; pilha; cúmulo
staff||estado-maior; pessoal; faculdade
stage||fase; período; ápice
stages|stage|fase; período; ápice
stagger||cambalear
stair||degrau
stairs||escada; escadas
stake||arriscar; aventurar; aventurar-se
stale||velho; amanhecido
stall||curro; cabine; quiosque
stamp||classe
stamped|stamp|classe
stamps|stamp|classe
stance||posição; posição ereta; postura
stand||estar; permanecer
stands|stand|estar; permanecer
star||estrela; experiente; perito
stare||contemplar; encarar; olhar fixo
stared|stare|contemplar; encarar; olhar fixo
stares|stare|contemplar; encarar; olhar fixo
staring|stare|contemplar; encarar; olhar fixo
stark||austero
starred|star|estrela; experiente; perito
stars|star|estrela; experiente; perito
start||começar; iniciar
started|start|começar; iniciar
starter||iniciante; novato
startle||amendrontar; saltar
starts|start|começar; iniciar
starve||de; esfomear; estar
starved|starve|de; esfomear; estar
starves|starve|de; esfomear; estar
state||estado; província; contar
stated|state|estado; província; contar
states|state|estado; província; contar
static||estático; quedo; eletrostático
stating|state|estado; província; contar
station||estação; estações (transportes); situar
status||classe; condição; estado
stay||continuar; ficar; manter
stayed|stay|continuar; ficar; manter
staying|stay|continuar; ficar; manter
stays|stay|continuar; ficar; manter
steady||imutável; amor
steal||furtar; roubar
steals|steal|furtar; roubar
steam||vapor
steel||aço; espada; gládio
steep||íngreme; íngrime; focar
steer||canalizar; dirigir; governar
steered|steer|canalizar; dirigir; governar
steers|steer|canalizar; dirigir; governar
stem||radical; raiz; caule
stems|stem|radical; raiz; caule
step||andar; caminhar; passo
stepped|step|andar; caminhar; passo
steps|step|andar; caminhar; passo
stereo||estereofonia
sterile||estéril; improdutivo; infértil
stick||bastão; vara
sticks|stick|bastão; vara
sticky||viscoso; pegajoso; desconcertante
stiff||rígido; duro
still||ainda; adespeitode; ainda assim
stir||agitar; bater; mexer
stirred|stir|agitar; bater; mexer
stirs|stir|agitar; bater; mexer
stock||ação
stocks|stock|ação
stole|steal|furtar; roubar
stolen|steal|furtar; roubar
stomach||estômago; abdome; abdómen
stone||pedra; pedras; penhasco
stones|stone|pedra; pedras; penhasco
stood|stand|estar; permanecer
stop||deixar; parar; acabar
stopped|stop|deixar; parar; acabar
stops|stop|deixar; parar; acabar
storage||armazenagem; armazenamento; depósito
store||loja; lojas; acumular
stored|store|loja; lojas; acumular
stores|store|loja; lojas; acumular
stories|story|história; narrativa; conto
storing|store|loja; lojas; acumular
storm||borrasca; intempérie; tempestade
storms|storm|borrasca; intempérie; tempestade
story||história; narrativa; conto
strain||stress; melodia; toada
strains|strain|stress; melodia; toada
strange||estranho; extraordinário; insólito
straw||colmo; palha
stray||correr terras; errar; perambular
stream||córrego; curso
streams|stream|córrego; curso
street||rua; estrada
streets|street|rua; estrada
stress||acento; acentuação; ênfase
stretch||espreguiçar-se; esticar-se; alongar
strict||estrito; rigoroso
strike||acertar; bater; golpear
strikes|strike|acertar; bater; golpear
string||corda; enfileirar
strings|string|corda; enfileirar
strip||tira; privar; banda
strips|strip|tira; privar; banda
strive||empenhar-se em; esforçar-se; perseguir
stroke||afagar; tacada; apoplexia
strong||forte; potente
struck|strike|acertar; bater; golpear
stuck|stick|bastão; vara
student||acadêmico; aluno; estudante
studied|study|analizar; examinar; estudo
studies|study|analizar; examinar; estudo
studio||estúdio
study||analizar; examinar; estudo
stuff||materiais; coisas; empurrar
stuffed|stuff|materiais; coisas; empurrar
stuffs|stuff|materiais; coisas; empurrar
stumble||tropeçar; tropicar
stun||entontecer
stunned|stun|entontecer
stuns|stun|entontecer
stunt||façanha; proeza
stupid||estúpido; idiota; imbecil
style||estilo; maneira; discurso
styles|style|estilo; maneira; discurso
subject||assunto; matéria; mensagem
submit||atestar; declarar; dizer
submits|submit|atestar; declarar; dizer
subset||subconjunto
subtle||subtil; arguto; quase impalpável
subtly||sutilmente
subway||metro; metrô; metropolitano
subways|subway|metro; metrô; metropolitano
succeed||atingir; conseguir
success||vitória; êxito; sucesso
such||assim; tal; tanto
sudden||abrupto; repentina; repentino
sue||processar (na justiça)
sued|sue|processar (na justiça)
sues|sue|processar (na justiça)
suffer||contrair; sofrer; ter
suffers|suffer|contrair; sofrer; ter
suffice||bastar; ser suficiente
suffix||sufixo; sufixos
sugar||açúcar; carboidrato; dinheiro
suggest||propor; sugerir; aludir
suing|sue|processar (na justiça)
suit||fato; terno; traje
suite||suíte; comitiva; séquito
suited|suit|fato; terno; traje
suiting|suit|fato; terno; traje
suits|suit|fato; terno; traje
sum||soma
summary||resumo; sumário; compêndio
summed|sum|soma
summer||estio; verão; veranear
summing|sum|soma
sums|sum|soma
sun||sol
sundry||misto; sortido
sung|sing|cantar; apitar; sibilar
sunk|sink|afundar; submergir; pia
sunny||ensolarado
sunrise||aurora; folga; madrugada
super||demasiado; excessivo; extremamente
superb||luzente; magnífico
supply||abastecer; dar; fornecer
support||ajudar; apoiar; amparo
suppose||supor; achar; pensar
supreme||suprema; supremo; soberano
sure||certo; certamente; com certeza
surely||certamente; com certeza; com efeito
surface||superfície
surgery||cirurgia; operação; operação cirúrgica
surname||apelido; cognome; sobrenome
surplus||abundância; excedente; excesso
survey||examinar; resumo; sumário
surveys|survey|examinar; resumo; sumário
survive||perseverar; resistir; sobreviver
suspect||suspeitar; desconfiar; desconfiado
suspend||suspender; congelar
sustain||contrair; sofrer; ter
swallow||deglutir; engolir; ingurgitar
swam|swim|boiar; nadar; nadada
swamp||pântano; paúis; paul
swamped|swamp|pântano; paúis; paul
swamps|swamp|pântano; paúis; paul
swap||permutar; trocar; permuta
swapped|swap|permutar; trocar; permuta
swaps|swap|permutar; trocar; permuta
swear||desbocar-se; xingar; jurar
swears|swear|desbocar-se; xingar; jurar
sweat||perspiração; sudorese; suor
sweats|sweat|perspiração; sudorese; suor
sweep||varrer; vasculhar; vassourar
sweeps|sweep|varrer; vasculhar; vassourar
sweet||doce; angelical; angélico
swept|sweep|varrer; vasculhar; vassourar
swim||boiar; nadar; nadada
swims|swim|boiar; nadar; nadada
swing||agitar; bater; mexer
switch||alterar para; chave; interruptor
sword||espada; gládio
swore|swear|desbocar-se; xingar; jurar
sworn|swear|desbocar-se; xingar; jurar
swum|swim|boiar; nadar; nadada
symbol||aceno; emblema; símbolo
symbols|symbol|aceno; emblema; símbolo
symptom||sintoma
synonym||sinónimo; sinônimo
syntax||sintaxe
system||sistema; organização
systems|system|sistema; organização
tab||aba; conta
table||tabela; mesa
tables|table|tabela; mesa
tabs|tab|aba; conta
tack||tachinha
tacked||pregou com tachinha
tacking||pregando
tackle||encarar; cordame
tackled|tackle|encarar; cordame
tackles|tackle|encarar; cordame
tacks||tachinhas
tactic||manobra; táctica; tática
tactics||táticas; manobra; táctica
tag||etiqueta
tail||cauda; traseiro
tailor||alfaiata; alfaiate; castuveira
tailors|tailor|alfaiata; alfaiate; castuveira
tails|tail|cauda; traseiro
take||executar; fazer; carregar
taken|take|executar; fazer; carregar
taker||tomador; quem aceita
takers||interessados
takes|take|executar; fazer; carregar
taking|take|executar; fazer; carregar
tale||história; narrativa; conto
talent||dom; presente; talento
talents|talent|dom; presente; talento
tales|tale|história; narrativa; conto
talk||falar; conversar; dizer
talked|talk|falar; conversar; dizer
talking|talk|falar; conversar; dizer
talks|talk|falar; conversar; dizer
tall||alto
tame||manso; domar
tangent||tangente
tank||tanque; cisterna
tanks|tank|tanque; cisterna
tap||torneira; tocar de leve
tape||coirela; fita; listrão
tapes|tape|coirela; fita; listrão
target||alvo; presa
targets|target|alvo; presa
task||projeto; incumbência; serviço
tasks|task|projeto; incumbência; serviço
taste||gosto; sabor; predileção
tasted|taste|gosto; sabor; predileção
tastes|taste|gosto; sabor; predileção
tasting|taste|gosto; sabor; predileção
taught|teach|ensinar; instruir
tax||imposto
taxes|tax|imposto
taxi||táxi
tea||chá
teach||ensinar; instruir
teacher||docente; instrutor; magistério
teaches|teach|ensinar; instruir
team||companhia; equipa; equipe
teams|team|companhia; equipa; equipe
teapot||bule
tear||cindir; dividir; rasgar
teared|tear|cindir; dividir; rasgar
tearing|tear|cindir; dividir; rasgar
tears|tear|cindir; dividir; rasgar
tedious||aborrecido; cansativo; chato
teenage||adolescente
teeth||dentadura; dentama; dentição
tell||contar; dizer; falar
telling|tell|contar; dizer; falar
tells|tell|contar; dizer; falar
temper||irritação; humor
temple||templo; têmpora; sinagoga
tempt||atrativo; desencaminhar; engodar
tempted|tempt|atrativo; desencaminhar; engodar
tempts|tempt|atrativo; desencaminhar; engodar
ten||dez
tend||cuidar
tended|tend|cuidar
tender||meigo; tenro; magoado
tending|tend|cuidar
tends|tend|cuidar
tennis||ténis; tênis
tens|ten|dez
tense||tenso; tempo verbal
tension||fadiga; stress; tensão
tenth||décima; décimo
term||palavra; termo; vocábulo
termed|term|palavra; termo; vocábulo
terming|term|palavra; termo; vocábulo
terms|term|palavra; termo; vocábulo
terrify||aterrorizar; horripilar
terse||curto; lacônico
test||teste; testar
tested|test|ensaiar; tentar; ensaio
testing|test|ensaiar; tentar; ensaio
tests|test|ensaiar; tentar; ensaio
text||texto; apostila; compêndio
texts|text|texto; apostila; compêndio
textual||textual
than||do que
thank||agradecer; apreciar
thanked|thank|agradecer; apreciar
thanks|thank|agradecer; apreciar
that||aquele; que
the||o; a; os; as
theater||casa; teatro; dramaturgia
thee||te; ti (antigo)
theft||furto; roubo
their||deles
theirs||deles
them||eles; os (objeto)
theme||assunto; matéria; mensagem
themes|theme|assunto; matéria; mensagem
then||depois; em seguida; mais tarde
theorem||proposição; teorema
theory||teoria; hipótese; possibilidade
therapy||terapia
there||acolá; ali; eis
thereby||assim; deste modo
therein||nisso
thereof||disso
these||estes
theses|thesis|tese; dissertação; teses
thesis||tese; dissertação; teses
they||eles
thick||espesso; grosso; denso
thief||gatuno; ladra; ladrão
thieve||roubar
thieves|thieve|roubar
thin||fino; esbelto; magro
thing||coisa
things||coisas
think||achar; pensar; supor
thinks|think|achar; pensar; supor
third||terciário; terço; terceiro
thirst||sede; fome; desejar
thirty||30
this||este; isto
those||aqueles
thou||mil; osenhor; vós
though||ainda que; conquanto; embora
thought|think|achar; pensar; supor
thous|thou|mil; osenhor; vós
thread||fio; lã; ir
threat||ameaça; groźba; terror
threats|threat|ameaça; groźba; terror
three||3; três; trio
threw|throw|atirar; lançar
throat||faringe; garganta; gargalo
throats|throat|faringe; garganta; gargalo
through||através de
throw||atirar; lançar
thrown|throw|atirar; lançar
throws|throw|atirar; lançar
thrust||empurrar; propulsionar; arremessar
thrusts|thrust|empurrar; propulsionar; arremessar
thumb||dedo; dedo polegar; polegar
thus||assim; assim sendo; consequentemente
tick||clicar; estalar; carrapato
ticket||bilhete; passagem; apanhada
tickets|ticket|bilhete; passagem; apanhada
tidied|tidy|arrumar; organizar
tidies|tidy|arrumar; organizar
tidy||arrumar; organizar
tidying|tidy|arrumar; organizar
tie||gravata; empatar; amarrar
tied|tie|gravata; empatar; amarrar
ties|tie|gravata; empatar; amarrar
tiger||tigre; leopardo; onça
tight||tenso; apertado; justo
tightly||estreitamente; firmemente
tile||ladrilho; telha; azulejar
tiles|tile|ladrilho; telha; azulejar
till||erário; finanças públicas; cofre
time||vez; hora; tempo
timed|time|vez; hora; tempo
timer||cronômetro
times|time|vez; hora; tempo
timing|time|vez; hora; tempo
tin||lata; estanho
tins|tin|lata; estanho
tiny||diminuto; minúsculo; nanico
tip||gorjeta; dica; ponta
tips|tip|gorjeta; dica; ponta
tire||pneu (EUA); cansar
tired|tire|pneu; fatigar; cansar-se
tires|tire|pneu; fatigar; cansar-se
tiring|tire|pneu; fatigar; cansar-se
title||cabeçalho; título; intitular
titles|title|cabeçalho; título; intitular
toad||râ; rã; rãs
toast||torrada; toste; tostar
tobacco||fumo; tabaco
today||actualmente; atualmente; hoje
toe||dedo do pé
toes|toe|dedo do pé
toggle||interruptor
toilet||banheiro; pia; vaso sanitário
toilets|toilet|banheiro; pia; vaso sanitário
token||selo; símbolo; ficha
tokens|token|selo; símbolo; ficha
told|tell|contar; dizer; falar
toll||pedágio; portagem; custo
tomato||tomate; tomateiro
tome||livro; volume
ton||tonelada
tone||tom; som; timbre
tones|tone|tom; som; timbre
tongue||língua; idioma; linguagem
tonight||esta noite; esta tarde; esta
tons||montão
too||também; demais
took|take|executar; fazer; carregar
tool||ferramenta; implemento; instrumento
tools|tool|ferramenta; implemento; instrumento
tooth||dente
top||topo; parte de cima
topic||assunto; matéria; mensagem
topical||atual; tópico
topics|topic|assunto; matéria; mensagem
tops|top|topo; parte de cima
tore|tear|cindir; dividir; rasgar
torn|tear|cindir; dividir; rasgar
torture||atormentar; torturar; agonia
toss||arremessar; atirar; lançar
total||inteira; inteiro; total
totally||ao todo; cabalmente; completamente
touch||bater; tocar; toque
touched|touch|bater; tocar; toque
touches|touch|bater; tocar; toque
tough||cabeçudo; resistente
tour||caminhada; turnê; turno
tourist||turista
toward||em direção a
towards||em direção a
tower||roque; torre; atirar-se
towers|tower|roque; torre; atirar-se
town||aldeia; arraial; burgo
towns|town|aldeia; arraial; burgo
toy||brinquedo
toys|toy|brinquedo
trace||sinal; sombra; traço
traced|trace|sinal; sombra; traço
traces|trace|sinal; sombra; traço
tracing|trace|sinal; sombra; traço
track||caminho; curso; via
tracked|track|caminho; curso; via
tracks|track|caminho; curso; via
trade||comércio; arte; ofício
traded|trade|comércio; arte; ofício
trades|trade|comércio; arte; ofício
trading|trade|comércio; arte; ofício
traffic||circulação; tráfego; trânsito
tragedy||calamidade; cataclismo; catástrofe
tragic||trágico
trail||trilha; caminho; caçar
trailed|trail|trilha; caminho; caçar
trails|trail|trilha; caminho; caçar
train||caminhos-de-ferro; comboio; locomotivas
trained|train|caminhos-de-ferro; comboio; locomotivas
trains|train|caminhos-de-ferro; comboio; locomotivas
transit||teodolito; atravessar
trap||arapuca; armadilha; rede
trapped|trap|arapuca; armadilha; rede
traps|trap|arapuca; armadilha; rede
trash||detritos residuais; lixo; resíduos
travel||andar; caminhar; ir
travels|travel|andar; caminhar; ir
tray||bandeja
tread||andar; caminhar; passo
treat||tratar; falar
treated|treat|tratar; falar
treats|treat|tratar; falar
treaty||acordo; convênio; pacto
tree||árvore; árvores; árvove
trees|tree|árvore; árvores; árvove
trek||caminhada longa
trend||curso; tendência; estilo
trends|trend|curso; tendência; estilo
trendy||do balacobaco
trial||teste; ensaio; experiência
trials|trial|teste; ensaio; experiência
tribe||gente; tribo; clã
tribes|tribe|gente; tribo; clã
trick||gozação; sacanagem; travessura
tricks|trick|gozação; sacanagem; travessura
tricky||astuto; escorregadio; complicada
tried|try|tentar
tries|try|tentar
trifle||trifle; minúncia; bagatela
trigger||gatilho; activar; desencadear
trilogy||trilogia
trinity||3; três; trio
trip||excursão; tropeçar
triple||triplo; triplicar; triplicar-se
trips|trip|excursão; tropeçar
triumph||vitória; triunfo; triunfar
trivia||bagatela; minúcia; ninharia
trivial||insignificante; pequeno; trivial
trolley||bonde; eléctrico; elétrico
troop||companhia; tropa
troops|troop|companhia; tropa
trouble||dificuldade; obstáculo; problema
trouser||calça
truck||camião; caminhão; camiões
trucks|truck|camião; caminhão; camiões
true||verdadeiro; reconhecidamente
truly||genuìna; sinceramente; verdadeiramente
trumpet||berimbau; corneta; trombeta
trunk||tronco; baú; mala
trunks||short
trust||crer; achar; acreditar
trusted|trust|crer; achar; acreditar
trusts|trust|crer; achar; acreditar
trusty||confiável
truth||fato; verdade; verdades
truths|truth|fato; verdade; verdades
try||tentar
trying|try|tentar
tube||cachimbo; canais; canal
tubes|tube|cachimbo; canais; canal
tune||melodia; afinar
tuned|tune|melodia; toada; acomodar
tunes|tune|melodia; toada; acomodar
tuning|tune|melodia; toada; acomodar
tunnel||túneis; túnel; cavar
tunnels|tunnel|túneis; túnel; cavar
turn||revoltar-se; tornar; acontecer
turned|turn|revoltar-se; tornar; acontecer
turning|turn|revoltar-se; tornar; acontecer
turns|turn|revoltar-se; tornar; acontecer
tutor||preceptor; tutor; tutoria
twelve||dúzia
twenty||20; vinte
twice||duas; duas vezes
twin||gémeo; gêmeo; gêmeos
twins|twin|gémeo; gêmeo; gêmeos
twist||contorcer-se; debater-se; enroscar-se
twisted|twist|contorcer-se; debater-se; enroscar-se
twists|twist|contorcer-se; debater-se; enroscar-se
two||dois
tying|tie|gravata; empatar; amarrar
type||classe; espécie; género
typed|type|classe; espécie; género
types|type|classe; espécie; género
typeset||diagramar (texto)
typical||típico; distintivo
typing|type|classe; espécie; género
ugh||argh (nojo, irritação)
ugly||feia; feio; desprezível
unable||incapaz
unaware||sem saber
uncle||tio
unclear||confuso
under||embaixo de
undergo||experimentar; receber; sofrer
undid|undo|desfazer; desmanchar; destruir
undo||desfazer; desmanchar; destruir
undoes|undo|desfazer; desmanchar; destruir
undoing|undo|desfazer; desmanchar; destruir
undone|undo|desfazer; desmanchar; destruir
unduly||excessivamente; inapropriadamente
uneasy||desassossegado; inquieto; ansioso
unfair||injusto
unhappy||infeliz; triste; doloroso
unified|unify|fundir-se; intercalar; unificar
unifies|unify|fundir-se; intercalar; unificar
uniform||farda; fardamento; uniforme
unify||fundir-se; intercalar; unificar
union||ordem; sindicato; sindicatos
unions|union|ordem; sindicato; sindicatos
unique||inigualável; único; sem igual
unit||unidade; componente
unite||reunir; unificar; fundir-se
united|unite|reunir; unificar; fundir-se
unites|unite|reunir; unificar; fundir-se
uniting|unite|reunir; unificar; fundir-se
units|unit|unidade; componente
unity||integridade; 1; um
unknown||desconhecida; desconhecido; anónimo
unless||a menos que
unlike||desigual; diferente
unload||descarregar
unlock||abrir; destrancar
unlocks|unlock|abrir; destrancar
unlucky||azarado
unread||não lido
unsafe||inseguro; perigosa; perigoso
unseen||despercebido
unset||não definido
unsound||com imperfeições; imcompleto; instável
unsure||inseguro; tímido; incerto
untidy||eriçado; hirto
until||até
unto||para (antigo)
untrue||artificial; falso
unused||não usado
unusual||extraordinário; incomun; insólito
unwise||insensato
update||actualizar; tornar atual; actualização
updated|update|actualizar; tornar atual; actualização
updates|update|actualizar; tornar atual; actualização
upgrade||aclive; declive; encosta
upon||sobre
upper||acima; superior; anfetamina
upright||honrado; vertical
ups||altos (ups and downs)
upset||confundir; perturbar; transtorno
upsets|upset|confundir; perturbar; transtorno
upside||lado bom; parte de cima
upward||acima; para cima
upwards||acima; para cima
urban||urbano
urge||impelir; recomendar; comichão
urged|urge|impelir; recomendar; comichão
urgency||urgência
urgent||urgente
urges|urge|impelir; recomendar; comichão
urging|urge|impelir; recomendar; comichão
usable||usável; utilizável; funcional
usage||uso; utilização; costume
use||usar; uso
used|use|usar; uso
useful||útil
useless||impróprio; inapto; inútil
user||consumidor; usuário; utente
users|user|consumidor; usuário; utente
uses|use|usar; uso
using|use|usar; uso
usual||comum; costumeiro; genérico
usually||comumente; geralmente; habitualmente
utility||utilidade
utter||expressar; proferir; vebalizar
utterly||absolutamente; inteiramente
vacancy||vacância; vácuo; vaga
vacuum||vacuidade; vacância; vácuo
vague||vago
vaguely||vagamente
vain||convencido; egoísta; vão
valid||válido
valley||baixada; vale; vales (geografia)
value||preço; preços; qualidade
valued|value|preço; preços; qualidade
values|value|preço; preços; qualidade
valuing|value|preço; preços; qualidade
valve||válvula; valva
valves|valve|válvula; valva
van||van
vanish||desaparecer; sumir; esvair
vans|van|van
variant||discrepância; variante; variável aleatória
varied|vary|alterar; modificar; mudar
varies|vary|alterar; modificar; mudar
variety||encepamento; mistura; diversidade
various||sortido; variado; respectivo
vary||alterar; modificar; mudar
varying|vary|alterar; modificar; mudar
vast||amplo; enorme; extenso
vastly||enormemente; imensamente
vat||tonel; tanque
vector||vector; vectores; vetor
vectors|vector|vector; vectores; vetor
vehicle||veículo; veículos; viatura
vein||veia
vend||chatinar; mercadejar; traficar
vended|vend|chatinar; mercadejar; traficar
vending|vend|chatinar; mercadejar; traficar
vendor||comerciante; fornecedor; vendedor
vends|vend|chatinar; mercadejar; traficar
venture||adivinhar; aventurar; supor
venue||jurisdição
venues|venue|jurisdição
verb||verbo
verbal||verbal
verbose||prolixo
verbs|verb|verbo
verdict||veredicto; veredito
verify||verificar; provar; jurar
verse||poesia; verso; versar
verses|verse|poesia; verso; versar
version||versão; variante; interpretação
versus||contra
very||muito; idêntico; mesmo
vessel||vaso; barco; embarcação
vet||veterinário
via||por meio de; via
viable||executável; exequível; exeqüível
vicar||pároco
vice||perversão; vice; imoralidade
vicious||bárbaro; brutal; cruel
victim||vítima
victims|victim|vítima
victory||vitória
video||video; vídeo; vídeos
view||perspectiva; achar; considerar
viewed|view|perspectiva; achar; considerar
viewer||espectador; espetador; observador
viewing|view|perspectiva; achar; considerar
views|view|perspectiva; achar; considerar
vile||desprezível; vil; nauseante
village||aldeia; aldeias; cidade
vintage||vindima
vinyl||vinil
violate||pecar; transgredir; violar
violent||violento; feroz; veemente
violin||embuste; fiddle; violino
virgin||virgem
virtual||virtual
virtue||virtude; merecimento; mérito
virtues|virtue|virtude; merecimento; mérito
virus||vírus; computer virus; virus
viruses|virus|vírus; computer virus; virus
visible||visível; disponível
vision||visão; imaginação
visit||visitar; visita
visited|visit|visitar; visita
visitor||visita; visitante
visits|visit|visitar; visita
visual||da visão; ocular; visual
vital||crítico; essencial; indispensável
vocal||vocal
voice||voz; voz humana; articulação
voices|voice|voz; voz humana; articulação
void||inválido; nulo; vacância
voltage||força eletromotriz; voltagem
volume||volume; extensão; quantidade
volumes|volume|volume; extensão; quantidade
vomit||regurgitar; vomitar; vômito
vote||votar; eleição; votação
voted|vote|votar; eleição; votação
voter||eleitor; votante
voters|voter|eleitor; votante
votes|vote|votar; eleição; votação
voting|vote|votar; eleição; votação
vouch||afiançar
vowel||vogal
wade||atravessar; vadear
waded|wade|atravessar; vadear
wades|wade|atravessar; vadear
wading|wade|atravessar; vadear
waffle||folhado; duvidar; gaguejar
wage||ordenado; remuneração; retribuição
wages|wage|ordenado; remuneração; retribuição
wait||aguardar; esperar; reter
waited|wait|aguardar; esperar; reter
waiting|wait|aguardar; esperar; reter
waits|wait|aguardar; esperar; reter
wake||resultado; acordar; despertar
waked|wake|resultado; acordar; despertar
wakes|wake|resultado; acordar; despertar
waking|wake|resultado; acordar; despertar
walk||andar; caminhar; ir
walked|walk|andar; caminhar; ir
walking|walk|andar; caminhar; ir
walks|walk|andar; caminhar; ir
wall||baluarte; muralha; muro
wallet||carteira
walls|wall|baluarte; muralha; muro
wander||correr terras; errar; perambular
wanders|wander|correr terras; errar; perambular
want||ansiar; cobiçar; desejar
wanted|want|ansiar; cobiçar; desejar
wanting|want|ansiar; cobiçar; desejar
wants|want|ansiar; cobiçar; desejar
ward||aluno; estudante; pupilo
warm||caloroso; cálido; aquecer
warmed|warm|caloroso; cálido; aquecer
warming|warm|caloroso; cálido; aquecer
warms|warm|caloroso; cálido; aquecer
warn||advertir; alertar; avisar
warned|warn|advertir; alertar; avisar
warning|warn|advertir; alertar; avisar
warns|warn|advertir; alertar; avisar
warp||distorcer; bombear
warped|warp|distorcer; bombear
warping|warp|distorcer; bombear
warps|warp|distorcer; bombear
warrant||mandado; aprovação; autorização
wartime||tempo de guerra
wary||cauteloso; cauteloso(a); cuidadoso(a)
was||era; estava
wash||enxaguar; lavar-se; limpar
washed|wash|enxaguar; lavar-se; limpar
washes|wash|enxaguar; lavar-se; limpar
washing|wash|enxaguar; lavar-se; limpar
waste||desperdiçar; perder; resíduos
wasted|waste|desperdiçar; perder; resíduos
wastes|waste|desperdiçar; perder; resíduos
wasting|waste|desperdiçar; perder; resíduos
watch||assistir; ver; espionar
watched|watch|assistir; ver; espionar
watches|watch|assistir; ver; espionar
water||água; oceano; irrigar
waters|water|água; oceano; irrigar
wave||onda; vaga
waved|wave|onda; vaga
waves|wave|onda; vaga
waving|wave|onda; vaga
way||caminho; jeito
ways||caminhos; jeitos
weak||débil; aquoso; imperfeito
wealth||abundancia; poder; riqueza
wealthy||afluente; rico
weapon||arma; armas; recurso
weapons|weapon|arma; armas; recurso
wear||vestir; desgastar; esmerilar
wearing|wear|vestir; desgastar; esmerilar
wears|wear|vestir; desgastar; esmerilar
weary||cansado; cansar-se; exaurir-se
weasel||doninha
weasels|weasel|doninha
weather||clima; condições meteorológicas; fenómenos meteorológicos
wed||casar-se
wedded|wed|casar-se
wedding|wed|casar-se
weds|wed|casar-se
wee||pequenininho
week||semana
weekday||dia de semana
weekend||fim de semana
weekly||hebdomadário; semanário; semanal
weeks|week|semana
weigh||pesar; importar
weight||peso; magnitude
weird||barroco; bizarro; esquisito
welcome||bem-vindo
welfare||assistência social; segurança social; bem
well||bem; poço
went|go|andar; caminhar; ir
were|be|estar; ser; existir
west||ocidente; oeste; poente
western||ocidental
wet||molhado
wets|wet|molhado
wetting|wet|molhado
whale||baleias; cetáceo; gigante
whales|whale|baleias; cetáceo; gigante
what||o que
wheel||roda; volante
wheels|wheel|roda; volante
when||quando
whence||de onde; donde
where||onde
whereas||enquanto que
whereby||pelo qual
whether||se (ou não)
which||qual; que
while||instante; momento; quando
whilst||enquanto
whim||capricho; caprichoso; desejo
whiskey||uísque; whisky
whistle||apitar; assoviar; assobiar
white||alvo; branco; cândido
whites|white|alvo; branco; cândido
who||quem
whoever||quem quer que
whole||totalidade; ao todo; cabalmente
wholly||ao todo; cabalmente; completamente
whom||quem (objeto)
whoop||gritar de alegria
whoops||opa!
whose||de quem; cujo
why||por quê
wicked||iniquo; malvada; malvado
wide||ampla; amplo; largo
widely||amplamente; extensamente; largamente
wider|wide|ampla; amplo; largo
widest|wide|ampla; amplo; largo
width||anchura; largura
wife||esposa; marido; mulher
wild||selvagem; silvestre
wildly||loucamente
will||vontade; testamento
willed|will|vontade; testamento
willing|will|vontade; testamento
wills|will|vontade; testamento
win||vencer
wind||vento; ir; vagar
winded|wind|vento; ir; vagar
winding|wind|vento; ir; vagar
window||fenestra; janela; intervalo
windows||janelas
winds|wind|vento; ir; vagar
wines|wine|vinho; beber vinho
wing||ala; asa; voar
wings|wing|ala; asa; voar
winner||ganhador; vencedor
winners|winner|ganhador; vencedor
winning|win|vencer
wins|win|vencer
winter||inverno; invernar
wipe||enxugar; esfregar; limpar
wiped|wipe|enxugar; esfregar; limpar
wipes|wipe|enxugar; esfregar; limpar
wiping|wipe|enxugar; esfregar; limpar
wire||arame; fio; telegrafar
wired|wire|arame; fio; telegrafar
wires|wire|arame; fio; telegrafar
wiring|wire|arame; fio; telegrafar
wisdom||sabedoria; sagacidade; sapiência
wise||sábio; forma; jeito
wiser|wise|sábio; forma; jeito
wisest|wise|sábio; forma; jeito
wish||desejar; querer; esperar
wished|wish|desejar; querer; esperar
wishes|wish|desejar; querer; esperar
wishing|wish|desejar; querer; esperar
wit||humor; perspicácia
witch||feiticeira; feiticeiro; mágico
with||com
within||adentro; dentro; em
without||sem
witness||estar presente; ser testemunha; testemunha
witty||espirituoso; sutil
wives||esposas
wizard||experiente; perito; bruxo
woke|wake|acordou (passado de wake)
woken|wake|resultado; acordar; despertar
wolf||loba; lobo
woman||mulher
wombat||vombate (animal)
women|woman|mulher
won||venceu (passado de win)
wonder||interrogar; perguntar-se; ponderar
wonders|wonder|interrogar; perguntar-se; ponderar
wont||costume; costumes; hábito
wood||madeira; bosque; floresta
wooden||de madeira
woods||bosque; floresta; floresta natural
word||palavra; termo; verbo
worded|word|palavra; termo; verbo
wording|word|palavra; termo; verbo
words|word|palavra; termo; verbo
wore|wear|vestir; desgastar; esmerilar
work||tarefa; trabalho; obra
worked|work|tarefa; trabalho; obra
worker||trabalhador; colarinho azul; operário
workers|worker|trabalhador; colarinho azul; operário
working|work|tarefa; trabalho; obra
works|work|tarefa; trabalho; obra
world||cosmo; criação; mundo
worlds|world|cosmo; criação; mundo
worm||verme
worms|worm|verme
worn|wear|vestir; desgastar; esmerilar
worried|worry|inquietar; preocupar; preocupação
worries|worry|inquietar; preocupar; preocupação
worry||inquietar; preocupar; preocupação
worse||pior
worship||adoração; venerar; idolatrar
worst||pior
worth||digno; merecedor; equivalente
worthy||decoroso; digno; adequado
would||iria; -ria
wound||ferida; ferimento; ferimentos
wow||uau
wrap||cobrir; embrulhar; bolear
wrapped|wrap|cobrir; embrulhar; bolear
wrapper||cinta; embrulhador; capa
wraps|wrap|cobrir; embrulhar; bolear
wrath||cólera; ira
wreck||destruir; destroço; ruína
wrecked|wreck|destruir; destroço; ruína
wrecker||guincho
wrecks|wreck|destruir; destroço; ruína
wren||carriça
wrist||carpo; pulso; punho
write||escrever; redigir; publicar
writer||autor; autora; autoras
writers|writer|autor; autora; autoras
writes|write|escrever; redigir; publicar
writing|write|escrever; redigir; publicar
written|write|escrever; redigir; publicar
wrong||errado; incorreto; incorrecto
wrongly||erradamente; erroneamente; incorretamente
wrongs|wrong|errado; incorreto; incorrecto
wrote|write|escrever; redigir; publicar
yard||jarda; cercado; jardim
yards|yard|jarda; cercado; jardim
yawn||bocejar; bocejo; escancarar-se
year||ano; classe; curso
yearly||anuário; anual; anualmente
years||ano; idade; velhice
yellow||amarelado; amarelento; amarelo
yes||sim
yet||ainda; já
yeti||ieti; abominável homem das neves
yield||prover; rendimento; fazer
yields|yield|prover; rendimento; fazer
you||você
young||jovem; cria; filhote
younger||mais jovem; mais novo
your||seu; sua (de você)
yours||seu; sua (de você)
youth||jovem; juventude; infância
zero||coisa alguma; nada; nenhuma coisa
zeros|zero|coisa alguma; nada; nenhuma coisa
zone||zona; área
zones|zone|zona; área
zoom||zoom; ampliar`.split("\n").map(l=>l.split("|"));
const WORDS_EN = WORDS_DATA.map(x=>x[0]);
const WORD_MEAN = {}; WORDS_DATA.forEach(([w,b,m])=>WORD_MEAN[w]={b, m});
