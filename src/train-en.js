/* =========================================================
   TREINO COM O MASCOTE — frases extras (inglês do dia a dia)
   Somam com as frases dos blocos abertos, para o treino variar mais.
   Formato: "frase em inglês|tradução". Sem reticências.
   ========================================================= */
const TRAIN_EN = `
I love coffee.|Eu amo café.
She is my sister.|Ela é minha irmã.
It's raining again.|Está chovendo de novo.
I'm really hungry.|Estou com muita fome.
Open the window, please.|Abra a janela, por favor.
This pizza is amazing!|Esta pizza está incrível!
We are late.|Estamos atrasados.
My phone is dead.|Meu celular descarregou.
I need a break.|Preciso de uma pausa.
He works from home.|Ele trabalha de casa.
The movie was boring.|O filme foi chato.
Call me tomorrow.|Me liga amanhã.
I feel tired today.|Estou cansado hoje.
Turn off the lights.|Apague as luzes.
Dinner is ready!|O jantar está pronto!
My dog loves walks.|Meu cachorro ama passear.
I can't find my keys.|Não acho minhas chaves.
Let's grab some lunch.|Vamos pegar um almoço.
The bus is coming.|O ônibus está chegando.
I like your shirt.|Gostei da sua camisa.
Wait for me!|Me espera!
It's too cold outside.|Está frio demais lá fora.
I'm almost there.|Estou quase chegando.
Happy birthday, Leo!|Feliz aniversário, Leo!
The kitchen is clean.|A cozinha está limpa.
We need more milk.|Precisamos de mais leite.
Drink some water.|Beba um pouco de água.
That sounds great!|Parece ótimo!
I forgot my wallet.|Esqueci minha carteira.
The store is closed.|A loja está fechada.
My brother plays guitar.|Meu irmão toca violão.
Take your umbrella.|Leve seu guarda-chuva.
I miss you.|Sinto sua falta.
Breakfast smells good.|O café da manhã está cheiroso.
Be careful!|Tome cuidado!
The traffic is terrible.|O trânsito está horrível.
Good luck tomorrow!|Boa sorte amanhã!
I'm learning English.|Estou aprendendo inglês.
This chair is broken.|Esta cadeira está quebrada.
Sleep well!|Durma bem!
I usually wake up early.|Eu normalmente acordo cedo.
Can you help me, please?|Você pode me ajudar, por favor?
What time does the class start?|Que horas começa a aula?
I'm going to the supermarket.|Vou ao supermercado.
My favorite color is blue.|Minha cor favorita é azul.
Do you want some tea?|Você quer um pouco de chá?
We watched a movie last night.|Assistimos a um filme ontem à noite.
I don't like spicy food.|Não gosto de comida apimentada.
The weather is nice today.|O tempo está bom hoje.
Where is the nearest pharmacy?|Onde fica a farmácia mais próxima?
She speaks three languages.|Ela fala três idiomas.
Let's meet at the park.|Vamos nos encontrar no parque.
I have a meeting at ten.|Tenho uma reunião às dez.
How much is this jacket?|Quanto custa esta jaqueta?
My neighbor is very friendly.|Meu vizinho é muito simpático.
I lost my umbrella yesterday.|Perdi meu guarda-chuva ontem.
Can I pay by card?|Posso pagar no cartão?
The train leaves at noon.|O trem sai ao meio-dia.
I'm reading a great book.|Estou lendo um livro ótimo.
We are planning a trip.|Estamos planejando uma viagem.
Please send me the photos.|Por favor, me mande as fotos.
He always forgets my name.|Ele sempre esquece meu nome.
Could I see the menu?|Eu poderia ver o cardápio?
I need to charge my phone.|Preciso carregar meu celular.
Our flight was delayed.|Nosso voo atrasou.
My mom makes delicious cakes.|Minha mãe faz bolos deliciosos.
I go running every morning.|Eu corro toda manhã.
This song makes me happy.|Esta música me deixa feliz.
Is this seat free?|Este lugar está livre?
I'll be back in five minutes.|Volto em cinco minutos.
They live near the beach.|Eles moram perto da praia.
Don't forget your jacket.|Não esqueça sua jaqueta.
I'm looking for the bathroom.|Estou procurando o banheiro.
The coffee here is really good.|O café aqui é muito bom.
My laptop is too slow.|Meu notebook está lento demais.
We had pizza for dinner.|Comemos pizza no jantar.
Can you speak more slowly?|Você pode falar mais devagar?
I'm sorry, I'm a little late.|Desculpa, estou um pouco atrasado.
What do you usually do on weekends?|O que você costuma fazer nos fins de semana?
I've never been to another country.|Eu nunca fui para outro país.
Could you tell me how to get to the station?|Você poderia me dizer como chegar à estação?
I'm thinking about changing my job next year.|Estou pensando em mudar de emprego no ano que vem.
If it rains tomorrow, we'll stay at home.|Se chover amanhã, vamos ficar em casa.
My sister is better at math than me.|Minha irmã é melhor em matemática do que eu.
I was cooking when you called me.|Eu estava cozinhando quando você me ligou.
We should leave early to avoid the traffic.|Devemos sair cedo para evitar o trânsito.
She has been working here for two years.|Ela trabalha aqui há dois anos.
I'd like a table for two, please.|Eu gostaria de uma mesa para dois, por favor.
Do you mind if I open the window?|Você se importa se eu abrir a janela?
The best part of the trip was the food.|A melhor parte da viagem foi a comida.
I didn't sleep well because of the noise.|Não dormi bem por causa do barulho.
He's the funniest person I know.|Ele é a pessoa mais engraçada que eu conheço.
Let me know when you get home.|Me avisa quando chegar em casa.
I'm saving money to buy a new bike.|Estou economizando para comprar uma bicicleta nova.
It took us three hours to get there.|Levamos três horas para chegar lá.
I'm not sure, but I think so.|Não tenho certeza, mas acho que sim.
You don't have to bring anything.|Você não precisa trazer nada.
We're going to the beach this weekend.|Vamos à praia neste fim de semana.
I can't wait to see you again.|Mal posso esperar para te ver de novo.
How long have you lived in this city?|Há quanto tempo você mora nesta cidade?
My English is getting better every day.|Meu inglês está melhorando a cada dia.
Remember to buy bread on your way home.|Lembre de comprar pão no caminho de casa.
I used to play soccer when I was a kid.|Eu jogava futebol quando era criança.
The hotel was cheap, but the room was nice.|O hotel era barato, mas o quarto era bom.
Would you like to join us for dinner?|Você gostaria de jantar com a gente?
I've already finished my homework.|Já terminei minha lição de casa.
Can you recommend a good restaurant around here?|Você pode recomendar um bom restaurante por aqui?
I always get nervous before a job interview.|Sempre fico nervoso antes de uma entrevista de emprego.
`.trim().split("\n").map(l=>{ const [en, pt]=l.split("|"); return {ex:en.trim(), pt:pt.trim()}; });

/* falas do mascote no treino (variam a cada frase) */
const TRAIN_TALK = {
  intro: [["Training time! I say a word, you build a real sentence with it.", "Hora do treino! Eu falo uma palavra e você monta uma frase de verdade com ela."],
          ["Ready? I've got some new words for you today.", "Pronto? Trouxe umas palavras novas pra você hoje."],
          ["Let's play with words! Build the sentence, then say it out loud.", "Bora brincar com palavras! Monte a frase e depois fale em voz alta."],
          ["Quick training! No pressure, just have fun.", "Treino rapidinho! Sem pressão, só diversão."],
          ["I've been practicing new words. Want to try them?", "Andei treinando palavras novas. Quer testar?"]],
  ask:   [["Your word is:", "Monte uma frase com"], ["Try this one:", "Agora tente com"], ["Here's a word:", "Use a palavra"],
          ["Can you use this word?", "Consegue usar"], ["New word coming!", "Palavra nova:"], ["Let's see this one:", "Vamos ver esta:"],
          ["I love this word:", "Use esta palavra que eu adoro:"], ["Ready for this?", "Frase com"], ["Listen to this one:", "Escute e monte com"]],
  last:  [["Last one! You've got this.", "Última! Você consegue."], ["Final sentence. Make it count!", "Última frase. Capricha!"]]
};
