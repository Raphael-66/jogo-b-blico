/* Jeremias por blocos, lote 3: Jr 21 – 29. */
window.CAPS = window.CAPS || [];
(function(){
const JUDA = {era:'juda', eraName:'Judá sozinho: de Ezequias à queda de Jerusalém'};
const JER = {id:'jeremias', nm:'Jeremias', r:'laA'};
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judia',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',r:'laA',x:230},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:290}];
const EXIL = [{id:'exilado',nm:'Exilado',r:'laC',x:110},{id:'exilado',nm:'Exilada',k:'woman',r:'laE',x:170},{id:'exilado',nm:'Exilado',r:'laA',x:230},{id:'exilado',nm:'Exilado',k:'old',r:'laD',x:290}];

/* ===================== Jr 21–22 ===================== */
CAPS.push({...JUDA, id:'jr-13', title:'Jeremias 21–22: contra os reis de Judá', ref:'Jr 21–22',
 scenes:[
  {place:'O caminho da vida e o da morte', ref:'Jr 21', bg:'palacio', cue:'luto', flags:{gente:[{id:'zedequias',nm:'Zedequias',r:'laB',x:170},{...JER, x:240}]},
   hot:[{n:'doiscaminhos',x:300,y:240,label:'Zedequias consulta o profeta'}], beats:[
    {nar:'Zedequias mandou perguntar a Jeremias: Pergunta agora por nós ao Senhor, porque Nabucodonosor, rei de Babilônia, guerreia contra nós.', ref:'Jr 21:1-2'},
    {who:'Jeremias', t:'Assim diz o Senhor: Eis que ponho diante de vós o caminho da vida e o caminho da morte.', ref:'Jr 21:8'},
    {game:'lacuna', w:'vida', ops:['guerra','riqueza']},
    {game:'texto', q:'Que escolha Deus pôs diante do povo cercado?', ops:['O caminho da vida e o caminho da morte','Ouro ou prata','Egito ou Assíria'], ref:'Jr 21:8', tip:'Como Moisés em Deuteronômio.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Fazei juízo e justiça', ref:'Jr 22:1-9', bg:'portas', cue:'alianca', flags:{gente:[{...JER, x:200},...POVO.slice(0,2)]},
   hot:[{n:'justica3',x:300,y:240,label:'O dever do rei'}], beats:[
    {who:'Jeremias', t:'Assim diz o Senhor: Exercei o juízo e a justiça e livrai o espoliado da mão do opressor; e não oprimais o estrangeiro, nem o órfão, nem a viúva.', ref:'Jr 22:3'},
    {game:'lacuna', w:'justiça', ops:['guerra','festa']},
    {game:'texto', q:'Qual era o dever do rei, segundo Jr 22:3?', ops:['Fazer juízo e justiça e defender os fracos','Construir palácios','Ajuntar ouro'], ref:'Jr 22:3', tip:'Órfão, viúva e estrangeiro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Isto não é conhecer-me?', ref:'Jr 22:13-30', bg:'palacio', cue:'luto', flags:{gente:[{id:'jeoaquim',nm:'Jeoaquim',r:'laD',x:200}]},
   hot:[{n:'cedro',x:300,y:240,label:'Josias e Jeoaquim'}], beats:[
    {nar:'Ai daquele que edifica a sua casa com injustiça e se serve do serviço do seu próximo sem paga. Teu pai julgou a causa do aflito e do necessitado; então, lhe sucedeu bem. Porventura, não é isso conhecer-me? diz o Senhor.', ref:'Jr 22:13,15-16'},
    {game:'lacuna', w:'conhecer-me', ops:['esquecer-me','temer-te']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Zedequias manda consultar Jeremias','O caminho da vida e o da morte','Exercei o juízo e a justiça','Não oprimais o órfão e a viúva','Ai de quem edifica com injustiça','Julgar o aflito: isto é conhecer-me'], ref:'Jr 21–22', done:'Jeremias falou aos últimos reis de Judá: o rei existe para fazer justiça aos fracos. Conhecer a Deus é defender o pobre, e quem constrói palácios com injustiça cai.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Julgou a causa do aflito e do necessitado. Porventura, não é isso conhecer-me?', ref:'Jr 22:16'}
  ]}
 ],
 notes:{
  doiscaminhos:{tipo:'hist', t:'Zedequias consulta o profeta', p:['O capítulo 21 salta para o fim: o rei Zedequias, com Jerusalém cercada por Nabucodonosor (588 a.C.), manda perguntar se Deus faria um milagre como no tempo de Ezequias (Jr 21:1-2).','A resposta é dura: o próprio Deus lutaria contra a cidade. Mas há uma escolha: o caminho da vida (render-se aos caldeus) ou o da morte (ficar e resistir) (Jr 21:8-9). Ecoa Moisés: pus diante de ti a vida e a morte (Dt 30:19).'], src:'Dt 30:15-20; 2Rs 25:1-7; Jr 21; 37:3-10.'},
  justica3:{tipo:'teo', t:'O dever do rei', p:['Jeremias desce ao palácio para lembrar ao rei a sua função: praticar o direito e a justiça, livrar o oprimido e não maltratar o estrangeiro, o órfão e a viúva (Jr 22:1-3).','Se obedecessem, reis continuariam no trono de Davi; se não, o palácio viraria ruína (Jr 22:4-5). O Salmo 72 descreve o rei ideal que defende os pobres.'], src:'Dt 17:14-20; Sl 72:1-4,12-14; Jr 22:1-9.'},
  cedro:{tipo:'hist', t:'Josias e Jeoaquim', p:['Jeoaquim construiu um palácio luxuoso de cedro pintado de vermelho, sem pagar os trabalhadores (Jr 22:13-14). Jeremias o compara com o seu pai, Josias, que comia e bebia, mas fazia justiça ao pobre (Jr 22:15-16).','"Não é isto conhecer-me?" (Jr 22:16): conhecer a Deus inclui defender o necessitado. O capítulo fala também de Salum (Jeoacaz), levado ao Egito, e de Jeconias (Joaquim), levado à Babilônia (Jr 22:10-12,24-30).'], src:'2Rs 23:25-37; 24:6-15; Jr 22:10-30; Tg 2:15-17.'}
 },
 endTitle:'Isto é conhecer-me', endText:'Quando Nabucodonosor cercou Jerusalém, o rei Zedequias mandou perguntar a Jeremias se Deus faria um milagre. Jeremias respondeu: o próprio Senhor lutará contra a cidade; ponho diante de vocês o caminho da vida e o caminho da morte. Deus também mandou Jeremias ao palácio dizer ao rei: pratiquem o direito e a justiça, livrem o oprimido, não maltratem o estrangeiro, o órfão e a viúva. E contra o rei Jeoaquim: ai daquele que constrói o seu palácio com injustiça e não paga quem trabalha para ele! Você pensa que é rei porque tem uma casa de cedro? O seu pai Josias comia e bebia, mas fazia justiça ao pobre e ao necessitado, e tudo ia bem. Não é isso conhecer-me?, diz o Senhor.',
 events:[['Zedequias consulta Jeremias','Jr 21:2'],['O caminho da vida e da morte','Jr 21:8'],['Exercei o juízo e a justiça','Jr 22:3'],['A casa de cedro','Jr 22:14'],['Isto é conhecer-me','Jr 22:16'],['Jeconias levado','Jr 22:24']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Estreita é a porta, e apertado, o caminho que leva à vida.','Mt 7:14'],['Aquele que diz: Eu conheço-o e não guarda os seus mandamentos é mentiroso.','1Jo 2:4'],['O trabalhador é digno do seu salário.','Lc 10:7']]},
 promessa:{t:'Conhecer a Deus é praticar a justiça ao necessitado', ref:'Jr 22:16'},
 versiculo:{v:'Julgou a causa do aflito e do necessitado. Porventura, não é isso conhecer-me?', ref:'Jr 22:16'},
 conversa:['Que escolha Deus pôs diante do povo? (Jr 21:8)','Qual era o dever do rei? (Jr 22:3)','O que é conhecer a Deus, segundo Jr 22:16?'],
 read:'Leiam Jeremias 22:13-16 e Tiago 2:14-17. Perguntem: o meu conhecimento de Deus aparece na forma como trato os pobres?',
 estudo:{
  leitura:'Deuteronômio 30:15-20; 2 Reis 23:25-37; Jeremias 21–22; Salmo 72:1-14; Tiago 2:14-17; 1 João 2:3-6',
  interpretar:[
   {q:'Qual foi a resposta de Deus a Zedequias?',
    ops:['Que Deus lutaria contra a cidade, mas havia um caminho de vida','Que Deus defenderia a cidade como fizera nos dias de Ezequias','Que Deus não tinha nada a dizer enquanto ele fosse o rei'],
    com:'Eis que ponho diante de vós o caminho da vida e o caminho da morte (Jr 21:8).', refs:'Jr 21:3-10'},
   {q:'Qual é a diferença entre Josias e Jeoaquim?',
    com:'Josias fazia justiça ao pobre; Jeoaquim construiu um palácio com injustiça, sem pagar os trabalhadores (Jr 22:13-17).', refs:'Jr 22:13-17'},
   {q:'O que Jr 22:16 ensina sobre conhecer a Deus?',
    ops:['Que inclui defender o aflito e o necessitado','Que basta saber de cor a lei e os profetas','Que só os reis podem conhecê-lo de verdade'],
    com:'Julgou a causa do aflito e do necessitado... Porventura, não é isso conhecer-me? (Jr 22:16).', refs:'Jr 22:15-16'}
  ],
  comparar:{t:'o rei justo', passagens:[
    {ref:'Sl 72:12', t:'Ele livrará ao necessitado quando clamar.'},
    {ref:'Jr 22:16', t:'Julgou a causa do aflito e do necessitado.'},
    {ref:'Lc 4:18', t:'Para evangelizar os pobres.'}],
   q:'O que essas passagens mostram?',
   com:'O rei que Deus quer defende os pobres, e Jesus é esse Rei.'},
  cristo:'Jeremias condenou os reis que oprimiam e lembrou que o verdadeiro rei faz justiça ao pobre. Jesus é o Rei de Davi que fez isso: anunciou boas-novas aos pobres (Lc 4:18) e não teve palácio de cedro, nem onde reclinar a cabeça (Mt 8:20). Ele é o caminho da vida (Jo 14:6).',
  aplicar:['Faça justiça a alguém esta semana: pague o que deve, defenda quem é injustiçado.','Pergunte-se: a minha fé aparece no cuidado com os necessitados?']
 }});

/* ===================== Jr 23 ===================== */
CAPS.push({...JUDA, id:'jr-14', title:'Jeremias 23: o Renovo justo: o Senhor, Justiça Nossa', ref:'Jr 23',
 scenes:[
  {place:'Ai dos pastores', ref:'Jr 23:1-4', bg:'campina', cue:'luto', flags:{gente:[{id:'pastor',nm:'Pastor infiel',r:'laD',x:200}]},
   hot:[{n:'pastores',x:300,y:240,label:'As ovelhas dispersas'}], beats:[
    {nar:'Ai dos pastores que destroem e dispersam as ovelhas do meu pasto! diz o Senhor. E eu mesmo recolherei o resto das minhas ovelhas e levantarei sobre elas pastores que as apascentem.', ref:'Jr 23:1,3-4'},
    {game:'lacuna', w:'ovelhas', ops:['cabras','vacas']},
    {game:'texto', q:'O que Deus faria pelas ovelhas dispersas?', ops:['Recolheria o resto e daria bons pastores','Abandonaria todas','Venderia'], ref:'Jr 23:3-4', tip:'Eu mesmo recolherei.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um Renovo justo', ref:'Jr 23:5-8', bg:'ceu', cue:'sonho', flags:{gloria:true},
   hot:[{n:'renovo2',x:300,y:240,label:'Yahweh Tsidqenu'}], beats:[
    {who:'Jeremias', t:'Eis que vêm dias, diz o Senhor, em que levantarei a Davi um Renovo justo; e, sendo rei, reinará, e prosperará, e praticará o juízo e a justiça na terra.', ref:'Jr 23:5'},
    {game:'lacuna', w:'Renovo', ops:['Exército','Palácio']},
    {nar:'E este será o seu nome, com que o nomearão: O Senhor, Justiça Nossa.', ref:'Jr 23:6'},
    {game:'texto', q:'Qual seria o nome do Renovo justo?', ops:['O Senhor, Justiça Nossa','Rei de Babilônia','Filho de Zedequias'], ref:'Jr 23:6', tip:'Um nome divino.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A minha palavra é como fogo', ref:'Jr 23:9-40', bg:'templo', cue:'luto', flags:{gente:[{id:'profeta',nm:'Falso profeta',r:'laD',x:170},{...JER, x:240}]},
   hot:[{n:'martelo',x:300,y:240,label:'Palha e trigo'}], beats:[
    {nar:'Não mandei os profetas; todavia, eles foram correndo; não lhes falei a eles; todavia, eles profetizaram. Que tem a palha com o trigo? diz o Senhor.', ref:'Jr 23:21,28'},
    {who:'Jeremias', t:'Porventura, a minha palavra não é como fogo, diz o Senhor, e como um martelo que esmiúça a penha?', ref:'Jr 23:29'},
    {game:'lacuna', w:'martelo', ops:['véu','travesseiro']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Ai dos pastores que dispersam as ovelhas','Eu mesmo recolherei o resto','Levantarei a Davi um Renovo justo','O Senhor, Justiça Nossa','Não mandei os profetas, mas eles correram','A minha palavra é como fogo e martelo'], ref:'Jr 23', done:'Contra os maus pastores e os falsos profetas, Deus promete juntar as ovelhas e levantar um Rei justo da casa de Davi, chamado "O Senhor, Justiça Nossa". A sua palavra é fogo e martelo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Este será o seu nome, com que o nomearão: O Senhor, Justiça Nossa', ref:'Jr 23:6'}
  ]}
 ],
 notes:{
  pastores:{tipo:'teo', t:'As ovelhas dispersas', p:['Os "pastores" eram os reis e líderes de Judá, que espalharam o povo em vez de cuidar dele (Jr 23:1-2). Ezequiel 34 faz a mesma denúncia.','Deus promete: eu mesmo recolherei o resto das minhas ovelhas de todas as terras e lhes darei pastores que cuidem delas, e nenhuma se perderá (Jr 23:3-4).'], src:'Ez 34:1-16; Jr 23:1-4; Jo 10:11-16.'},
  renovo2:{tipo:'teo', t:'Yahweh Tsidqenu', p:['Depois de reis injustos, Deus promete um Renovo (broto) justo da família de Davi, que reinaria com sabedoria, juízo e justiça (Jr 23:5; Is 11:1).','O seu nome seria "O Senhor, Justiça Nossa" (Yahweh Tsidqenu) (Jr 23:6). É um jogo com o nome do último rei, Zedequias ("o Senhor é justiça"), que não viveu à altura do nome. O Renovo seria tudo o que Zedequias não foi.'], src:'Is 11:1-5; Jr 23:5-8; 33:14-16; Zc 3:8; 1Co 1:30; 2Co 5:21.'},
  martelo:{tipo:'teo', t:'Palha e trigo', p:['Os falsos profetas corriam sem ser enviados, contavam sonhos próprios e diziam: tereis paz (Jr 23:16-21,25). Eram palha comparada ao trigo (Jr 23:28).','A palavra verdadeira de Deus é como fogo que queima e martelo que quebra a rocha (Jr 23:29). Ela não confirma o pecado; muda o coração.'], src:'Dt 18:20-22; Jr 23:9-40; Hb 4:12; 2Pe 1:19-21.'}
 },
 endTitle:'O Senhor, Justiça Nossa', endText:'Ai dos pastores que destroem e espalham as ovelhas do meu rebanho, diz o Senhor. Eu mesmo vou recolher o restante das minhas ovelhas de todas as terras e lhes darei pastores que cuidem delas. Virão dias em que levantarei a Davi um Renovo justo; ele reinará com sabedoria e fará juízo e justiça na terra. Nos seus dias Judá será salvo, e este será o seu nome: O Senhor, Justiça Nossa. Os falsos profetas correm sem que eu os tenha mandado; contam os próprios sonhos e dizem que haverá paz. Que tem a palha a ver com o trigo? A minha palavra não é como fogo, diz o Senhor, e como um martelo que despedaça a rocha?',
 events:[['Ai dos pastores','Jr 23:1'],['Recolherei o resto','Jr 23:3'],['Um Renovo justo','Jr 23:5'],['O Senhor, Justiça Nossa','Jr 23:6'],['Não os mandei','Jr 23:21'],['Fogo e martelo','Jr 23:29']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu sou o bom Pastor.','Jo 10:11'],['O qual para nós foi feito por Deus sabedoria, e justiça.','1Co 1:30'],['Aquele que não conheceu pecado, o fez pecado por nós, para que nele fôssemos feitos justiça de Deus.','2Co 5:21']]},
 promessa:{t:'O Renovo justo se chamará O Senhor, Justiça Nossa', ref:'Jr 23:6'},
 versiculo:{v:'Este será o seu nome, com que o nomearão: O Senhor, Justiça Nossa', ref:'Jr 23:6'},
 conversa:['O que os maus pastores fizeram? (Jr 23:1)','Qual é o nome do Renovo justo? (Jr 23:6)','Com o que se parece a palavra de Deus? (Jr 23:29)'],
 read:'Leiam Jeremias 23:5-6 e 2 Coríntios 5:21. Perguntem: como Jesus é a minha justiça?',
 estudo:{
  leitura:'Isaías 11:1-5; Jeremias 23; Ezequiel 34:1-16; João 10:11-16; 1 Coríntios 1:30; 2 Coríntios 5:21',
  interpretar:[
   {q:'Quem eram os "pastores" de Jr 23:1?',
    ops:['Os reis e líderes de Judá','Pastores de ovelhas comuns','Os babilônios'],
    com:'Ai dos pastores que destroem e dispersam as ovelhas do meu pasto! (Jr 23:1).', refs:'Jr 23:1-2; 22:22'},
   {q:'O que significa o nome "O Senhor, Justiça Nossa"?',
    com:'Que o Rei prometido seria a própria justiça de Deus dada ao seu povo; um nome divino que contrasta com o injusto Zedequias (Jr 23:6).', refs:'Jr 23:5-6; 33:16'},
   {q:'Como os falsos profetas se distinguiam do verdadeiro?',
    ops:['Corriam sem ser enviados e falavam os próprios sonhos','Falavam só de juízo e nunca falavam de paz para o povo','Eram mais jovens e usavam roupas diferentes das dele'],
    com:'Não mandei os profetas; todavia, eles foram correndo (Jr 23:21).', refs:'Jr 23:16-32'}
  ],
  comparar:{t:'o Renovo', passagens:[
    {ref:'Is 11:1', t:'Brotará um rebento do tronco de Jessé.'},
    {ref:'Jr 23:5', t:'Levantarei a Davi um Renovo justo.'},
    {ref:'Zc 6:12', t:'Eis aqui o homem cujo nome é Renovo.'}],
   q:'O que essas passagens mostram?',
   com:'Vários profetas anunciam o mesmo Renovo de Davi, cumprido em Jesus.'},
  cristo:'Jeremias anunciou um Renovo de Davi chamado "O Senhor, Justiça Nossa". Jesus é esse Rei. Paulo diz que ele foi feito por Deus a nossa justiça (1Co 1:30): o que não conheceu pecado foi feito pecado por nós, para que nele fôssemos feitos justiça de Deus (2Co 5:21). Ele também é o bom Pastor que recolhe as ovelhas dispersas (Jo 10:11-16).',
  aplicar:['Agradeça a Jesus por ser a sua justiça diante de Deus.','Ore pelos pastores e líderes da sua igreja.']
 }});

/* ===================== Jr 24–25 ===================== */
CAPS.push({...JUDA, id:'jr-15', title:'Jeremias 24–25: os figos e os setenta anos', ref:'Jr 24–25',
 scenes:[
  {place:'Dois cestos de figos', ref:'Jr 24', bg:'templo', cue:'sonho', flags:{gente:[{...JER, x:200}]},
   hot:[{n:'figos',x:300,y:240,label:'Os bons e os maus'}], beats:[
    {nar:'O Senhor me mostrou dois cestos de figos, postos diante do templo. Um cesto tinha figos muito bons; e o outro, figos muito ruins, que não se podiam comer.', ref:'Jr 24:1-2'},
    {game:'lacuna', w:'figos', ops:['uvas','pães']},
    {nar:'E lhes darei coração para que me conheçam, porque eu sou o Senhor; e ser-me-ão por povo, e eu lhes serei por Deus; porque se converterão a mim de todo o seu coração.', ref:'Jr 24:7'},
    {game:'texto', q:'Quem eram os figos bons?', ops:['Os exilados que Deus guardaria e traria de volta','Os que ficaram em Jerusalém com Zedequias','Os egípcios'], ref:'Jr 24:5-6', tip:'Os levados para a Babilônia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Vinte e três anos', ref:'Jr 25:1-14', bg:'portas', cue:'luto', flags:{gente:[{...JER, x:200},...POVO.slice(1,3)]},
   hot:[{n:'setenta',x:300,y:240,label:'Setenta anos'}], beats:[
    {who:'Jeremias', t:'Desde o ano treze de Josias até este dia, que é o ano vinte e três, veio a mim a palavra do Senhor, e vo-la anunciei, madrugando e falando; mas vós não escutastes.', ref:'Jr 25:3'},
    {game:'lacuna', w:'madrugando', ops:['dormindo','fugindo']},
    {nar:'E toda esta terra virá a ser um deserto e um espanto; e estas nações servirão ao rei de Babilônia setenta anos.', ref:'Jr 25:11'},
    {game:'texto', q:'Por quanto tempo as nações serviriam à Babilônia?', ops:['Setenta anos','Sete anos','Cem anos'], ref:'Jr 25:11', tip:'Daniel leria esta profecia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O cálice do vinho do furor', ref:'Jr 25:15-38', bg:'palacio', cue:'luto', flags:{gente:[{...JER, x:200}]},
   hot:[{n:'calice',x:300,y:240,label:'Todas as nações bebem'}], beats:[
    {nar:'Toma da minha mão este copo do vinho do furor e darás a beber dele a todas as nações às quais eu te enviarei. E tomei o copo da mão do Senhor e dei a beber a todas as nações.', ref:'Jr 25:15,17'},
    {game:'lacuna', w:'copo', ops:['escudo','livro']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Dois cestos de figos diante do templo','Os figos bons: os exilados','Dar-lhes-ei coração para me conhecerem','Vinte e três anos madrugando e falando','Setenta anos servirão à Babilônia','O copo do vinho do furor para as nações'], ref:'Jr 24–25', done:'Deus mostrou que guardaria os exilados como figos bons e lhes daria um coração novo. O exílio teria data: setenta anos. E o cálice do juízo passaria por todas as nações.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Dar-lhes-ei coração para que me conheçam, porque eu sou o Senhor', ref:'Jr 24:7'}
  ]}
 ],
 notes:{
  figos:{tipo:'hist', t:'Os bons e os maus', p:['Depois que Nabucodonosor levou o rei Jeconias e os nobres para a Babilônia (597 a.C.), os que ficaram em Jerusalém se achavam os escolhidos (Jr 24:1; Ez 11:15). Deus mostrou dois cestos de figos: os bons eram os exilados; os ruins, Zedequias e os que ficaram (Jr 24:5-8).','A promessa aos exilados é surpreendente: Deus os guardaria, os traria de volta e lhes daria coração para o conhecer (Jr 24:6-7). A disciplina era também cuidado.'], src:'2Rs 24:10-17; Jr 24; Ez 11:14-20; Hb 12:10-11.'},
  setenta:{tipo:'hist', t:'Setenta anos', p:['Em 605 a.C., quarto ano de Jeoaquim, Jeremias completava 23 anos de pregação diária, "madrugando e falando", sem ser ouvido (Jr 25:1-3).','Ele anuncia que Judá e as nações serviriam à Babilônia setenta anos, e depois a Babilônia seria julgada (Jr 25:11-12). Daniel leu esta profecia em Jeremias e começou a orar pela volta (Dn 9:2). O decreto de Ciro cumpriu "a palavra do Senhor pela boca de Jeremias" (2Cr 36:21-22; Ed 1:1).'], src:'2Cr 36:20-23; Ed 1:1; Jr 25:1-14; 29:10; Dn 9:1-3.'},
  calice:{tipo:'teo', t:'Todas as nações bebem', p:['O cálice do vinho da ira de Deus passa de Jerusalém para todas as nações: Egito, Filístia, Edom, Moabe, Tiro, Elão, Média e, por último, a Babilônia (Jr 25:15-26).','O juízo de Deus alcança toda a terra (Jr 25:31). No Getsêmani, Jesus orou: Pai, se possível, passa de mim este cálice (Mt 26:39). Ele bebeu o cálice da ira no lugar do seu povo.'], src:'Sl 75:8; Is 51:17; Jr 25:15-38; Mt 26:39; Ap 14:10.'}
 },
 endTitle:'Setenta anos', endText:'Depois que Nabucodonosor levou o rei Jeconias e muitos de Judá para a Babilônia, Deus mostrou a Jeremias dois cestos de figos diante do templo: um com figos muito bons e outro com figos podres. Os figos bons são os exilados: vou cuidar deles, trazê-los de volta e dar-lhes um coração para me conhecerem; eles serão o meu povo, e eu serei o seu Deus. Os podres são Zedequias e os que ficaram. Jeremias lembrou ao povo: há 23 anos eu falo com vocês todos os dias, e vocês não ouviram. Por isso esta terra será devastada, e as nações servirão ao rei da Babilônia por setenta anos. Depois Deus deu a Jeremias o cálice do vinho da sua ira, para que todas as nações bebessem dele.',
 events:[['Dois cestos de figos','Jr 24:1'],['Os figos bons','Jr 24:5'],['Coração para me conhecerem','Jr 24:7'],['Vinte e três anos','Jr 25:3'],['Setenta anos','Jr 25:11'],['O cálice do furor','Jr 25:15']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Meu Pai, se é possível, passa de mim este cálice.','Mt 26:39'],['Toda correção, ao presente, não parece ser de gozo, senão de tristeza, mas depois produz um fruto pacífico de justiça.','Hb 12:11'],['Esta é a vida eterna: que te conheçam a ti só por único Deus verdadeiro.','Jo 17:3']]},
 promessa:{t:'Deus dá coração para que o conheçam', ref:'Jr 24:7'},
 versiculo:{v:'Dar-lhes-ei coração para que me conheçam, porque eu sou o Senhor', ref:'Jr 24:7'},
 conversa:['Quem eram os figos bons? (Jr 24:5)','O que Deus prometeu dar aos exilados? (Jr 24:7)','Quanto tempo duraria o exílio? (Jr 25:11)'],
 read:'Leiam Jeremias 25:11-12 e Daniel 9:1-3. Perguntem: como Deus cumpre a sua palavra no tempo certo?',
 estudo:{
  leitura:'2 Reis 24:10-17; Jeremias 24–25; 2 Crônicas 36:20-23; Daniel 9:1-3; Mateus 26:36-39; Hebreus 12:7-11',
  interpretar:[
   {q:'Por que os exilados eram os figos bons?',
    ops:['Porque Deus os guardaria e lhes daria um coração novo na disciplina','Porque eram mais obedientes e nunca tinham pecado contra Deus como os outros','Porque foram levados por engano e voltariam no ano seguinte com honra'],
    com:'Assim conhecerei os que foram levados... para o seu bem (Jr 24:5).', refs:'Jr 24:4-7'},
   {q:'Como a profecia dos setenta anos se cumpriu?',
    com:'Daniel a leu e orou, e Ciro decretou a volta, cumprindo a palavra dada por Jeremias (Dn 9:2; Ed 1:1).', refs:'Jr 25:11-12; Dn 9:2; Ed 1:1'},
   {q:'O que é o cálice do vinho do furor?',
    ops:['O juízo de Deus sobre as nações','O vinho usado nas festas da Babilônia','A aliança de Deus com os outros povos'],
    com:'Toma da minha mão este copo do vinho do furor (Jr 25:15).', refs:'Jr 25:15-29'}
  ],
  comparar:{t:'o cálice', passagens:[
    {ref:'Jr 25:15', t:'Este copo do vinho do furor.'},
    {ref:'Mt 26:39', t:'Se é possível, passa de mim este cálice.'},
    {ref:'Jo 18:11', t:'Não beberei eu o cálice que o Pai me deu?'}],
   q:'O que essas passagens mostram?',
   com:'Jesus bebeu o cálice do juízo para que o seu povo não precisasse bebê-lo.'},
  cristo:'Deus prometeu aos exilados um coração para o conhecer, e anunciou o cálice da sua ira para as nações. Jesus, no Getsêmani, aceitou beber esse cálice (Mt 26:39; Jo 18:11). Por ele, recebemos o que Jr 24:7 prometeu: conhecer a Deus, que é a vida eterna (Jo 17:3).',
  aplicar:['Agradeça a Deus por uma disciplina que trouxe bem à sua vida.','Leia João 17:3 e peça para conhecer mais a Deus.']
 }});

/* ===================== Jr 26 ===================== */
CAPS.push({...JUDA, id:'jr-16', title:'Jeremias 26: Jeremias julgado de morte', ref:'Jr 26',
 scenes:[
  {place:'No átrio da Casa do Senhor', ref:'Jr 26:1-6', bg:'templo', cue:'luto', flags:{gente:[{...JER, x:150},...POVO.slice(1,4)]},
   hot:[{n:'atrio',x:300,y:240,label:'Talvez ouçam'}], beats:[
    {nar:'No princípio do reinado de Jeoaquim, veio esta palavra: Põe-te no átrio da Casa do Senhor e dize todas as palavras que te mando; não esqueças nem uma palavra. Bem pode ser que ouçam e se convertam.', ref:'Jr 26:1-3'},
    {game:'lacuna', w:'átrio', ops:['deserto','barco']},
    {game:'texto', q:'Por que Deus mandou Jeremias falar tudo, sem tirar uma palavra?', ops:['Para que talvez ouvissem e se convertessem','Para que o matassem','Para cansar o povo'], ref:'Jr 26:2-3', tip:'Deus ainda esperava.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Certamente morrerás', ref:'Jr 26:7-15', bg:'portas', cue:'luto', flags:{gente:[{id:'sacerdote',nm:'Sacerdote',k:'old',r:'laB',x:150},{...JER, x:210},{id:'principe',nm:'Príncipe',r:'laC',x:270}]},
   hot:[{n:'julgamento',x:300,y:240,label:'Eis que estou nas vossas mãos'}], beats:[
    {nar:'Os sacerdotes, e os profetas, e todo o povo pegaram nele, dizendo: Certamente morrerás.', ref:'Jr 26:8'},
    {who:'Jeremias', t:'Eis que estou nas vossas mãos; fazei de mim conforme o que for bom e reto aos vossos olhos. Mas sabei que, se me matardes, sangue inocente poreis sobre vós.', ref:'Jr 26:14-15'},
    {game:'lacuna', w:'inocente', ops:['culpado','estrangeiro']},
    {game:'texto', q:'Como Jeremias se defendeu?', ops:['Entregou-se nas mãos deles e avisou que era inocente','Fugiu','Negou a profecia'], ref:'Jr 26:14-15', tip:'Sem recuar da mensagem.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Miqueias e Urias', ref:'Jr 26:16-24', bg:'palacio', cue:'alianca', flags:{gente:[{id:'aicam',nm:'Aicão',r:'laA',x:170},{...JER, x:240}]},
   hot:[{n:'precedente',x:300,y:240,label:'Dois profetas lembrados'}], beats:[
    {nar:'Levantaram-se alguns dos anciãos da terra e disseram: Miqueias, o morastita, profetizou nos dias de Ezequias. Mataram-no, porventura, Ezequias? Antes não temeu ao Senhor?', ref:'Jr 26:17-19'},
    {game:'lacuna', w:'Miqueias', ops:['Elias','Natã']},
    {nar:'Porém a mão de Aicão, filho de Safã, foi com Jeremias, para que o não entregassem nas mãos do povo, para o matarem.', ref:'Jr 26:24'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Põe-te no átrio da Casa do Senhor','Não esqueças nem uma palavra','Certamente morrerás','Estou nas vossas mãos; sou inocente','Lembraram Miqueias nos dias de Ezequias','A mão de Aicão foi com Jeremias'], ref:'Jr 26', done:'Jeremias repetiu o sermão do templo e foi julgado de morte. Ele não recuou. Os anciãos lembraram Miqueias, e Aicão o protegeu. Deus guardou o seu profeta.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Bem pode ser que ouçam e se convertam cada um do seu mau caminho', ref:'Jr 26:3'}
  ]}
 ],
 notes:{
  atrio:{tipo:'hist', t:'Talvez ouçam', p:['Jeremias 26 conta a reação ao sermão do templo de Jeremias 7, no início do reinado de Jeoaquim (609 a.C.) (Jr 26:1-6).','Deus mandou: não tire nenhuma palavra; talvez eles ouçam e se arrependam, e eu desista do mal (Jr 26:2-3). O profeta não podia suavizar a mensagem para agradar.'], src:'Dt 4:2; Jr 7:1-15; 26:1-6; At 20:27.'},
  julgamento:{tipo:'hist', t:'Eis que estou nas vossas mãos', p:['Sacerdotes, profetas e povo agarraram Jeremias e disseram: você vai morrer! Os príncipes vieram do palácio e montaram um julgamento na porta do templo (Jr 26:7-11).','Jeremias não recuou: Deus me mandou; mudem os seus caminhos. Estou nas mãos de vocês, mas, se me matarem, derramarão sangue inocente (Jr 26:12-15). Jesus, diante do sinédrio, também foi acusado de falar contra o templo (Mt 26:61; Mc 14:58).'], src:'Jr 26:7-15; Mt 26:59-66; At 6:13-14.'},
  precedente:{tipo:'hist', t:'Dois profetas lembrados', p:['Alguns anciãos lembraram Miqueias, que no tempo de Ezequias anunciou que Sião seria lavrada como campo (Mq 3:12). Ezequias não o matou, mas buscou a Deus, e Deus desistiu do mal (Jr 26:17-19).','Outro profeta, Urias, fugiu para o Egito, foi trazido de volta e morto por Jeoaquim (Jr 26:20-23). Jeremias escapou porque Aicão, filho de Safã (o escriba de Josias), o protegeu (Jr 26:24; 2Rs 22:12).'], src:'2Rs 22:12-14; Mq 3:12; Jr 26:16-24; 39:14.'}
 },
 endTitle:'Julgado de morte', endText:'No começo do reinado de Jeoaquim, Deus mandou Jeremias ficar no pátio do templo e repetir tudo o que ele ordenasse, sem tirar uma palavra: talvez eles ouçam e se arrependam. Jeremias disse que, se não ouvissem, o templo ficaria como Siló. Os sacerdotes, os profetas e todo o povo o agarraram, gritando: você vai morrer! Os príncipes vieram e começaram o julgamento. Jeremias disse: o Senhor me mandou; mudem os seus caminhos. Eu estou nas mãos de vocês; mas saibam que, se me matarem, derramarão sangue inocente. Alguns anciãos lembraram que Miqueias profetizou algo parecido no tempo de Ezequias, e o rei não o matou, mas buscou a Deus. E Aicão, filho de Safã, protegeu Jeremias para que não fosse morto.',
 events:[['No átrio da Casa do Senhor','Jr 26:2'],['Não esqueças uma palavra','Jr 26:2'],['Certamente morrerás','Jr 26:8'],['Estou nas vossas mãos','Jr 26:14'],['Lembraram Miqueias','Jr 26:18'],['A mão de Aicão','Jr 26:24']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Nunca deixei de vos anunciar todo o conselho de Deus.','At 20:27'],['Este disse: Eu posso derribar o templo de Deus e reedificá-lo em três dias.','Mt 26:61'],['Mais importa obedecer a Deus do que aos homens.','At 5:29']]},
 promessa:{t:'Deus guarda o seu servo fiel', ref:'Jr 26:24'},
 versiculo:{v:'Bem pode ser que ouçam e se convertam cada um do seu mau caminho', ref:'Jr 26:3'},
 conversa:['Por que Deus mandou não tirar nenhuma palavra? (Jr 26:2-3)','Como Jeremias respondeu à ameaça de morte? (Jr 26:14-15)','Quem protegeu Jeremias? (Jr 26:24)'],
 read:'Leiam Jeremias 26:8-16 e Atos 5:27-32. Perguntem: eu tenho coragem de falar a verdade de Deus mesmo sob pressão?',
 estudo:{
  leitura:'Jeremias 7:1-15; 26; Miqueias 3:9-12; Mateus 26:59-66; Atos 5:27-32; 20:26-27',
  interpretar:[
   {q:'Por que Jeremias não podia tirar nenhuma palavra da mensagem?',
    ops:['Porque a mensagem era de Deus e o povo precisava ouvi-la toda','Porque a lei proibia que os profetas falassem de improviso diante do templo','Porque os sacerdotes tinham uma cópia e iam conferir cada palavra dela'],
    com:'Dize todas as palavras que te mando; não esqueças nem uma palavra (Jr 26:2).', refs:'Jr 26:2-3'},
   {q:'Qual foi a atitude de Jeremias no julgamento?',
    com:'Manteve a mensagem, chamou ao arrependimento e se entregou nas mãos deles, avisando que era inocente (Jr 26:12-15).', refs:'Jr 26:12-15'},
   {q:'Que exemplo os anciãos lembraram?',
    ops:['Miqueias, que profetizou no tempo de Ezequias e não foi morto','Elias, que foi morto por Acabe por ter profetizado contra a casa dele','Isaías, que se calou no tempo de Acaz para não ser preso pelo rei'],
    com:'Miqueias, o morastita, profetizou nos dias de Ezequias... Mataram-no, porventura, Ezequias? (Jr 26:18-19).', refs:'Jr 26:17-19; Mq 3:12'}
  ],
  comparar:{t:'acusados por causa do templo', passagens:[
    {ref:'Jr 26:11', t:'Este homem é réu de morte, porque profetizou contra esta cidade.'},
    {ref:'Mt 26:61', t:'Eu posso derribar o templo de Deus.'},
    {ref:'At 6:13', t:'Este homem não cessa de proferir palavras blasfemas contra este santo lugar.'}],
   q:'O que essas passagens mostram?',
   com:'Jeremias, Jesus e Estêvão foram acusados da mesma forma por anunciar a verdade de Deus.'},
  cristo:'Jeremias foi julgado de morte por profetizar contra o templo e disse: se me matarem, derramarão sangue inocente. Jesus foi acusado de falar contra o templo (Mt 26:61) e foi condenado sendo inocente; Pilatos lavou as mãos dizendo: estou inocente do sangue deste justo (Mt 27:24). Jeremias escapou; Jesus entregou a vida, e o seu sangue inocente nos salva.',
  aplicar:['Ore por coragem para falar a verdade com amor.','Seja um "Aicão" para alguém que está sendo perseguido por fazer o certo.']
 }});

/* ===================== Jr 27–28 ===================== */
CAPS.push({...JUDA, id:'jr-17', title:'Jeremias 27–28: o jugo de madeira e o falso profeta Hananias', ref:'Jr 27–28',
 scenes:[
  {place:'Ataduras e jugos', ref:'Jr 27', bg:'palacio', cue:'luto', flags:{gente:[{...JER, x:150},{id:'embaixador',nm:'Embaixador',r:'laD',x:230}]},
   hot:[{n:'jugo',x:300,y:240,label:'Servir ao rei de Babilônia'}], beats:[
    {nar:'Faze-te ataduras e jugos e põe-nos ao teu pescoço. Metei o vosso pescoço no jugo do rei de Babilônia, e servi-o a ele e ao seu povo, e vivereis.', ref:'Jr 27:2,12'},
    {game:'lacuna', w:'jugo', ops:['anel','manto']},
    {game:'texto', q:'O que o jugo no pescoço de Jeremias significava?', ops:['Que deviam se submeter à Babilônia para viver','Que Jeremias era escravo','Que haveria festa'], ref:'Jr 27:12', tip:'Servir e viver.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Hananias quebra o jugo', ref:'Jr 28:1-11', bg:'templo', cue:'luto', flags:{gente:[{id:'hananias',nm:'Hananias',r:'laD',x:170},{...JER, x:240}]},
   hot:[{n:'hananias',x:300,y:240,label:'Dois anos, dizia ele'}], beats:[
    {nar:'Hananias, filho de Azur, o profeta, disse: Assim diz o Senhor: Quebrei o jugo do rei de Babilônia. Depois de passados dois anos completos, eu tornarei a trazer a este lugar todos os utensílios da Casa do Senhor.', ref:'Jr 28:1-3'},
    {game:'lacuna', w:'Hananias', ops:['Baruque','Aicão']},
    {nar:'Então, Hananias tomou o jugo do pescoço do profeta Jeremias e o quebrou. E Jeremias se foi o seu caminho.', ref:'Jr 28:10-11'},
    {game:'texto', q:'O que Hananias prometia?', ops:['Que em dois anos o jugo da Babilônia seria quebrado','Setenta anos de exílio','Que Jeremias seria rei'], ref:'Jr 28:3', tip:'Uma mensagem agradável e falsa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Jugo de ferro', ref:'Jr 28:12-17', bg:'portas', cue:'luto', flags:{gente:[{...JER, x:200}]},
   hot:[{n:'ferro2',x:300,y:240,label:'Morreu naquele mesmo ano'}], beats:[
    {who:'Jeremias', t:'Ouve agora, Hananias: Não te enviou o Senhor, mas tu fizeste que este povo confiasse em mentiras. Jugos de madeira quebraste, mas, em vez deles, farás jugos de ferro.', ref:'Jr 28:13,15'},
    {game:'lacuna', w:'ferro', ops:['palha','ouro']},
    {nar:'E morreu Hananias, o profeta, no mesmo ano, no sétimo mês.', ref:'Jr 28:17'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Faze-te ataduras e jugos','Servi ao rei de Babilônia e vivereis','Hananias anuncia: dois anos','Hananias quebra o jugo de madeira','Farás jugos de ferro','Hananias morreu no mesmo ano'], ref:'Jr 27–28', done:'Jeremias usou um jugo como sinal: submeter-se à Babilônia era o caminho de Deus. Hananias prometeu libertação em dois anos e quebrou o jugo, mas a sua mentira trouxe um jugo de ferro, e ele morreu naquele ano.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não te enviou o Senhor, mas tu fizeste que este povo confiasse em mentiras', ref:'Jr 28:15'}
  ]}
 ],
 notes:{
  jugo:{tipo:'hist', t:'Servir ao rei de Babilônia', p:['No início do reinado de Zedequias, embaixadores de Edom, Moabe, Amom, Tiro e Sidom vieram a Jerusalém planejar uma revolta contra a Babilônia (Jr 27:3). Jeremias apareceu com um jugo de madeira no pescoço (Jr 27:2).','A mensagem: Deus deu as terras a Nabucodonosor, "meu servo"; quem se submeter viverá; quem resistir cairá pela espada, fome e peste (Jr 27:6-13). Não ouçam os profetas que prometem outra coisa (Jr 27:14-16).'], src:'Jr 27; Dn 2:37-38; Rm 13:1.'},
  hananias:{tipo:'hist', t:'Dois anos, dizia ele', p:['Hananias, um profeta de Gibeom, falou no templo com a mesma fórmula de Jeremias: assim diz o Senhor (Jr 28:1-2). Ele prometeu que em dois anos voltariam os utensílios do templo e o rei Jeconias (Jr 28:3-4).','Jeremias respondeu: amém, tomara! Mas o profeta que anuncia paz só é provado quando a palavra se cumpre (Jr 28:6-9; Dt 18:22). Hananias quebrou o jugo de Jeremias diante de todos (Jr 28:10).'], src:'Dt 18:21-22; Jr 28:1-11; Mt 7:15-20.'},
  ferro2:{tipo:'teo', t:'Morreu naquele mesmo ano', p:['Depois, Deus mandou Jeremias voltar: você quebrou jugos de madeira, mas fará jugos de ferro (Jr 28:13). A mentira não livra; agrava a escravidão.','Jeremias anunciou que Hananias morreria naquele ano, por ter pregado rebeldia contra o Senhor, e ele morreu dois meses depois (Jr 28:16-17). A palavra de Deus se cumpriu, e a dele não.'], src:'Dt 18:20; Jr 28:12-17; 2Pe 2:1-3.'}
 },
 endTitle:'O jugo de ferro', endText:'Quando embaixadores das nações vizinhas vieram a Jerusalém planejar uma revolta contra a Babilônia, Deus mandou Jeremias fazer um jugo de madeira e colocá-lo no pescoço. A mensagem era: Deus entregou estas terras a Nabucodonosor; ponham o pescoço sob o jugo do rei da Babilônia e sirvam a ele, e vocês viverão; não ouçam os profetas que dizem outra coisa. Então o profeta Hananias falou no templo: assim diz o Senhor: quebrei o jugo da Babilônia; em dois anos tudo voltará. E arrancou o jugo do pescoço de Jeremias e o quebrou. Depois Deus mandou Jeremias dizer: Hananias, o Senhor não o enviou; você fez o povo confiar numa mentira; quebrou jugos de madeira, mas no lugar deles virão jugos de ferro. E Hananias morreu naquele mesmo ano.',
 events:[['Ataduras e jugos','Jr 27:2'],['Servi e vivereis','Jr 27:12'],['Hananias: dois anos','Jr 28:3'],['O jugo quebrado','Jr 28:10'],['Jugos de ferro','Jr 28:13'],['Hananias morreu','Jr 28:17']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Acautelai-vos dos falsos profetas.','Mt 7:15'],['Tomai sobre vós o meu jugo... porque o meu jugo é suave.','Mt 11:29-30'],['Haverá entre vós falsos doutores.','2Pe 2:1']]},
 promessa:{t:'A palavra verdadeira de Deus se cumpre', ref:'Jr 28:9'},
 versiculo:{v:'Não te enviou o Senhor, mas tu fizeste que este povo confiasse em mentiras', ref:'Jr 28:15'},
 conversa:['O que Jeremias pôs no pescoço? (Jr 27:2)','O que Hananias prometia? (Jr 28:3)','O que aconteceu com Hananias? (Jr 28:17)'],
 read:'Leiam Jeremias 28:5-9,15-17 e Mateus 7:15-20. Perguntem: como reconhecer um falso mestre?',
 estudo:{
  leitura:'Deuteronômio 18:18-22; Jeremias 27–28; Mateus 7:15-20; 11:28-30; 2 Pedro 2:1-3',
  interpretar:[
   {q:'Por que Jeremias mandou submeter-se à Babilônia?',
    ops:['Porque era o caminho de Deus naquele momento para que vivessem','Porque tinha recebido dinheiro dos babilônios para falar assim ao povo','Porque os deuses da Babilônia eram mais fortes naquele tempo'],
    com:'Metei o vosso pescoço no jugo do rei de Babilônia... e vivereis (Jr 27:12).', refs:'Jr 27:6-13'},
   {q:'Como saber se Hananias era verdadeiro?',
    com:'Pelo cumprimento: o profeta que anuncia paz é provado quando a sua palavra acontece (Jr 28:9; Dt 18:22).', refs:'Jr 28:6-9'},
   {q:'O que significa trocar jugos de madeira por jugos de ferro?',
    ops:['Que a rebelião baseada na mentira tornaria a escravidão mais pesada','Que o ferro era mais barato e durava mais que a madeira nos trabalhos do campo','Que Deus daria ao povo ferramentas melhores para plantar a terra de novo'],
    com:'Jugos de madeira quebraste, mas, em vez deles, farás jugos de ferro (Jr 28:13).', refs:'Jr 28:12-14'}
  ],
  comparar:{t:'os jugos', passagens:[
    {ref:'Jr 28:13', t:'Farás jugos de ferro.'},
    {ref:'Mt 11:29-30', t:'Tomai sobre vós o meu jugo... o meu jugo é suave, e o meu fardo é leve.'},
    {ref:'Gl 5:1', t:'Não torneis a meter-vos debaixo do jugo da servidão.'}],
   q:'O que essas passagens mostram?',
   com:'A mentira prende com jugo de ferro; o jugo de Cristo é suave e liberta.'},
  cristo:'Hananias prometia liberdade rápida e trouxe um jugo de ferro. Jesus oferece um jugo diferente: o meu jugo é suave e o meu fardo é leve (Mt 11:30). Ele avisou contra os falsos profetas, que se conhecem pelos frutos (Mt 7:15-20). A palavra de Jesus, ao contrário da de Hananias, sempre se cumpre (Mt 24:35).',
  aplicar:['Compare o que você ouve sobre Deus com o que a Bíblia diz.','Troque um "jugo pesado" da sua vida pelo jugo suave de Jesus.']
 }});

/* ===================== Jr 29 ===================== */
CAPS.push({...JUDA, id:'jr-18', title:'Jeremias 29: a carta aos exilados: pensamentos de paz', ref:'Jr 29',
 scenes:[
  {place:'Edificai casas', ref:'Jr 29:1-7', bg:'campo', cue:'campo', flags:{gente:EXIL},
   hot:[{n:'carta2',x:300,y:240,label:'Procurai a paz da cidade'}], beats:[
    {nar:'Estas são as palavras da carta que Jeremias, o profeta, enviou de Jerusalém aos anciãos do cativeiro. Edificai casas e habitai-as; e plantai jardins e comei o seu fruto.', ref:'Jr 29:1,5'},
    {who:'Jeremias', t:'E procurai a paz da cidade para onde vos fiz transportar em cativeiro e orai por ela ao Senhor; porque na sua paz vós tereis paz.', ref:'Jr 29:7'},
    {game:'lacuna', w:'cidade', ops:['montanha','fronteira']},
    {game:'texto', q:'O que os exilados deviam fazer na Babilônia?', ops:['Construir, plantar, casar e orar pela cidade','Fugir logo','Odiar a cidade'], ref:'Jr 29:5-7', tip:'O exílio seria longo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pensamentos de paz', ref:'Jr 29:10-14', bg:'ceu', cue:'alianca', flags:{gloria:true, gente:EXIL.slice(0,3)},
   hot:[{n:'pensamentos',x:300,y:240,label:'Depois dos setenta anos'}], beats:[
    {nar:'Certamente que, passados setenta anos em Babilônia, vos visitarei e cumprirei sobre vós a minha boa palavra, tornando a trazer-vos a este lugar.', ref:'Jr 29:10'},
    {who:'Jeremias', t:'Porque eu bem sei os pensamentos que penso de vós, diz o Senhor; pensamentos de paz e não de mal, para vos dar o fim que esperais.', ref:'Jr 29:11'},
    {game:'lacuna', w:'paz', ops:['guerra','medo']},
    {game:'texto', q:'Como são os pensamentos de Deus para os exilados?', ops:['Pensamentos de paz e não de mal','Pensamentos de castigo eterno','Ele não pensa neles'], ref:'Jr 29:11', tip:'Um futuro e uma esperança.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Buscar-me-eis e me achareis', ref:'Jr 29:12-32', bg:'tendas', cue:'alianca', flags:{gente:EXIL},
   hot:[{n:'buscar',x:300,y:240,label:'Os falsos profetas do exílio'}], beats:[
    {nar:'Então, me invocareis, e ireis, e orareis a mim, e eu vos ouvirei. E buscar-me-eis e me achareis quando me buscardes de todo o vosso coração.', ref:'Jr 29:12-13'},
    {game:'lacuna', w:'coração', ops:['bolso','exército']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['A carta de Jeremias aos exilados','Edificai casas e plantai jardins','Procurai a paz da cidade','Passados setenta anos, vos visitarei','Pensamentos de paz e não de mal','Buscar-me-eis de todo o coração'], ref:'Jr 29', done:'Jeremias escreveu aos exilados: vivam e abençoem a Babilônia, porque o exílio seria longo. Mas Deus tinha pensamentos de paz: depois de setenta anos, os traria de volta, e quem o buscasse de todo coração o acharia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Buscar-me-eis e me achareis quando me buscardes de todo o vosso coração', ref:'Jr 29:13'}
  ]}
 ],
 notes:{
  carta2:{tipo:'hist', t:'Procurai a paz da cidade', p:['Depois do exílio de 597 a.C., Jeremias mandou uma carta de Jerusalém para os exilados na Babilônia, levada por mensageiros do rei Zedequias (Jr 29:1-3).','O conselho foi surpreendente: construam casas, plantem, casem-se, tenham filhos e busquem a paz da cidade inimiga, orando por ela (Jr 29:4-7). O exílio seria longo, e eles deviam abençoar onde estavam. Pedro chama os cristãos de "peregrinos" e manda viver bem entre os de fora (1Pe 2:11-12).'], src:'Jr 29:1-9; 1Tm 2:1-2; 1Pe 1:1; 2:11-12.'},
  pensamentos:{tipo:'teo', t:'Depois dos setenta anos', p:['Os falsos profetas diziam que o exílio seria curto. Jeremias confirma: setenta anos; depois Deus visitaria o povo e o traria de volta (Jr 29:8-10; 25:11).','"Pensamentos de paz e não de mal, para vos dar um futuro e uma esperança" (Jr 29:11) foi dito a um povo no meio da disciplina, sem saída rápida. A esperança não é fuga do sofrimento, mas a certeza do plano de Deus dentro dele.'], src:'Jr 25:11-12; 29:10-14; Dn 9:2; Rm 8:28.'},
  buscar:{tipo:'teo', t:'Os falsos profetas do exílio', p:['Deus promete: vocês me buscarão e me acharão, quando me buscarem de todo o coração (Jr 29:13). Daniel, no exílio, fez exatamente isso ao ler Jeremias (Dn 9:2-3).','O capítulo termina com falsos profetas na Babilônia, Acabe, Zedequias e Semaías, que enganavam o povo e escreveram contra Jeremias (Jr 29:21-32).'], src:'Dt 4:29; Jr 29:12-32; Dn 9:2-3; Mt 7:7-8; Hb 11:6.'}
 },
 endTitle:'Pensamentos de paz', endText:'Jeremias enviou uma carta de Jerusalém aos que tinham sido levados para a Babilônia: construam casas e morem nelas; plantem pomares e comam dos seus frutos; casem-se e tenham filhos; procurem a paz da cidade para onde eu os levei e orem por ela, porque na paz dela vocês terão paz. Não se deixem enganar pelos profetas que dizem que voltarão logo. Assim diz o Senhor: quando se completarem setenta anos na Babilônia, eu os visitarei e cumprirei a minha promessa de trazê-los de volta. Porque eu sei os planos que tenho para vocês, planos de paz e não de mal, para dar a vocês um futuro e uma esperança. Vocês me invocarão, e eu os ouvirei; vocês me buscarão e me acharão quando me buscarem de todo o coração.',
 events:[['A carta aos exilados','Jr 29:1'],['Edificai casas','Jr 29:5'],['Procurai a paz da cidade','Jr 29:7'],['Passados setenta anos','Jr 29:10'],['Pensamentos de paz','Jr 29:11'],['De todo o coração','Jr 29:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Admoesto-vos, como a peregrinos e forasteiros.','1Pe 2:11'],['Que se façam orações... pelos reis e por todos os que estão em eminência.','1Tm 2:1-2'],['Buscai e encontrareis.','Mt 7:7']]},
 promessa:{t:'Quem busca a Deus de todo o coração o acha', ref:'Jr 29:13'},
 versiculo:{v:'Buscar-me-eis e me achareis quando me buscardes de todo o vosso coração', ref:'Jr 29:13'},
 conversa:['O que os exilados deviam fazer na Babilônia? (Jr 29:5-7)','Como são os pensamentos de Deus? (Jr 29:11)','Quando acharemos a Deus? (Jr 29:13)'],
 read:'Leiam Jeremias 29:4-14 e 1 Pedro 2:11-12. Perguntem: como posso buscar a paz da cidade onde Deus me colocou?',
 estudo:{
  leitura:'Deuteronômio 4:27-31; Jeremias 29; Daniel 9:1-3; Mateus 7:7-11; 1 Timóteo 2:1-4; 1 Pedro 2:11-12',
  interpretar:[
   {q:'Por que os exilados deviam construir e plantar na Babilônia?',
    ops:['Porque o exílio seria longo, setenta anos','Porque nunca mais voltariam para a sua terra','Porque o rei prometeu terras a quem ficasse'],
    com:'Edificai casas e habitai-as... passados setenta anos... vos visitarei (Jr 29:5,10).', refs:'Jr 29:4-10'},
   {q:'Em que contexto foi dito Jr 29:11?',
    com:'A um povo no exílio, no meio da disciplina, garantindo que o plano de Deus era de paz e esperança, ainda que demorasse (Jr 29:10-11).', refs:'Jr 29:10-11'},
   {q:'Qual é a condição para achar a Deus em Jr 29:13?',
    ops:['Buscá-lo de todo o coração','Ter muito dinheiro','Voltar a Jerusalém primeiro'],
    com:'Buscar-me-eis e me achareis quando me buscardes de todo o vosso coração (Jr 29:13).', refs:'Jr 29:12-14'}
  ],
  comparar:{t:'buscar de todo o coração', passagens:[
    {ref:'Dt 4:29', t:'Buscarás ao Senhor, teu Deus, e o acharás, quando o buscares de todo o teu coração.'},
    {ref:'Jr 29:13', t:'Me achareis quando me buscardes de todo o vosso coração.'},
    {ref:'Mt 7:7', t:'Buscai e encontrareis.'}],
   q:'O que essas passagens mostram?',
   com:'Moisés, Jeremias e Jesus fazem a mesma promessa a quem busca a Deus de verdade.'},
  cristo:'Jeremias escreveu aos exilados que Deus tinha pensamentos de paz e os traria de volta. Jesus trouxe a paz maior: deixo-vos a paz, a minha paz vos dou (Jo 14:27). Como os exilados, os cristãos são peregrinos neste mundo, chamados a abençoar a cidade onde vivem (1Pe 2:11-12). E quem busca a Deus em Jesus o encontra (Mt 7:7).',
  aplicar:['Ore esta semana pela paz da sua cidade e pelas suas autoridades.','Leia Jr 29:11-13 num momento difícil e busque a Deus de todo o coração.']
 }});

})();
