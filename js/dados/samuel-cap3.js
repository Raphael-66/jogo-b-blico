/* 1 Samuel capítulo por capítulo, lote 3: 1Sm 17 – 31. */
window.CAPS = window.CAPS || [];
(function(){
const SAUL = {id:'saul', nm:'Saul', s:1.12, r:'laB'}, JON = {id:'jonatas', nm:'Jônatas', r:'laC'}, DAVI = {id:'davi', nm:'Davi', s:.85, b:false, r:'laE'}, DAVIH = {id:'davi', nm:'Davi', r:'laE'};
const GOL = {id:'golias', nm:'Golias', s:1.55, r:'laD'}, ABIG = {id:'abigail', nm:'Abigail', k:'woman', r:'laC'}, ABISAI = {id:'abisai', nm:'Abisai', r:'laA'};
const HOMENS = [{id:'valente',nm:'Valente de Davi',r:'laA',x:230},{id:'valente',nm:'Valente de Davi',r:'laC',x:290}];
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:120},{id:'povo',nm:'Israelita',r:'laA',x:200},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:270}];
const ERA = {era:'reino', eraName:'O reino: Samuel, Saul e Davi'};

/* ===================== 1Sm 17 ===================== */
CAPS.push({...ERA, id:'sm-13', title:'1 Samuel 17: Davi e Golias, do Senhor é a guerra', ref:'1Sm 17',
 scenes:[
  {place:'O vale de Elá', ref:'1Sm 17:1-11', bg:'campina', cue:'luto', flags:{gente:[{...GOL, x:250}]},
   hot:[{n:'golias',x:300,y:240,label:'Seis côvados e um palmo'}], beats:[
    {nar:'Saiu do arraial dos filisteus um homem guerreiro, cujo nome era Golias, de Gate, que tinha de altura seis côvados e um palmo, com capacete de bronze e couraça de escamas.', ref:'1Sm 17:4-5'},
    {who:'Golias', t:'Hoje, desafio as companhias de Israel; dai-me um homem, para que ambos pelejemos.', ref:'1Sm 17:10'},
    {game:'lacuna', w:'desafio', ops:['abençoo','convido']},
    {nar:'Ouvindo, então, Saul e todo o Israel estas palavras do filisteu, desalentaram-se e temeram muito.', ref:'1Sm 17:11'},
    {game:'texto', q:'Quanto tempo Golias desafiou Israel?', ops:['Quarenta dias, de manhã e de tarde','Um dia','Um ano'], ref:'1Sm 17:16', tip:'E ninguém respondia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Do leão e do urso', ref:'1Sm 17:12-40', bg:'campina', cue:'sonho', flags:{gente:[{...SAUL, x:150},{...DAVI, x:230}]},
   hot:[{n:'fe',x:300,y:240,label:'Cinco seixos lisos'}], beats:[
    {who:'Davi', t:'Quem é, pois, esse incircunciso filisteu, para afrontar os exércitos do Deus vivo?', ref:'1Sm 17:26'},
    {who:'Saul', t:'Contra este filisteu não poderás ir para pelejar com ele, porque tu ainda és moço, e ele, homem de guerra desde a sua mocidade.', ref:'1Sm 17:33'},
    {who:'Davi', t:'O Senhor me livrou da mão do leão e da do urso; ele me livrará da mão deste filisteu.', ref:'1Sm 17:37'},
    {game:'lacuna', w:'urso', ops:['lobo','touro']},
    {game:'texto', q:'O que Davi levou para a luta?', ops:['O cajado, a funda e cinco seixos lisos','A armadura de Saul','Uma lança e um escudo'], ref:'1Sm 17:38-40', tip:'Ele não estava acostumado à armadura.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Em nome do Senhor', ref:'1Sm 17:41-58', bg:'campina', cue:'alianca', flags:{gente:[{...DAVI, x:150},{...GOL, x:260}]},
   hot:[{n:'nome',x:300,y:240,label:'Sem espada na mão'}], beats:[
    {who:'Davi', t:'Tu vens a mim com espada, e com lança, e com escudo; porém eu vou a ti em nome do Senhor dos Exércitos, o Deus dos exércitos de Israel, a quem tens afrontado. Do Senhor é a guerra.', ref:'1Sm 17:45,47'},
    {game:'lacuna', w:'nome', ops:['força','lugar']},
    {nar:'Davi meteu a mão no alforje, tomou dali uma pedra, e com a funda lha atirou, e feriu o filisteu na testa, e caiu sobre o seu rosto em terra. Não havia, porém, espada na mão de Davi.', ref:'1Sm 17:49-50'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Golias desafia Israel quarenta dias','Davi leva comida aos irmãos','Quem é esse incircunciso?','Do leão e do urso','Eu vou a ti em nome do Senhor','A pedra na testa'], ref:'1Sm 17', done:'Israel via o tamanho do gigante; Davi via o tamanho do seu Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eu vou a ti em nome do Senhor dos Exércitos', ref:'1Sm 17:45'}
  ]}
 ],
 notes:{
  golias:{tipo:'hist', t:'Seis côvados e um palmo', p:['Os exércitos estavam frente a frente no vale de Elá, entre Socó e Azeca, na Sefelá (1Sm 17:1-3). Seis côvados e um palmo dá cerca de 2,9 metros; manuscritos antigos trazem quatro côvados, cerca de 2 metros, ainda um gigante. Era descendente dos anaquins que ficaram em Gate (Js 11:22).','O duelo de campeões era costume da época: um combate entre dois decidia a guerra (1Sm 17:8-9). Golias desafiou Israel quarenta dias, e ninguém respondeu, nem Saul, o homem mais alto do povo (1Sm 9:2; 17:11,16).'], src:'Js 11:22; 1Sm 17:1-16.'},
  fe:{tipo:'teo', t:'Cinco seixos lisos', p:['Davi viu o que ninguém viu: Golias afrontava o Deus vivo (1Sm 17:26). Henry diz que Davi respondeu ao medo de Saul com fé. A fé dele vinha da memória: o Deus que o livrou do leão e do urso no pasto o livraria agora (1Sm 17:34-37).','Ele recusou a armadura de Saul e foi com o que conhecia: cajado, funda e cinco pedras (1Sm 17:38-40). Uma funda de pastor lançava pedras com força e precisão mortais (Jz 20:16).'], src:'Jz 20:16; 1Sm 17:26-40; Matthew Henry, Comentário sobre 1 Samuel 17.'},
  nome:{tipo:'teo', t:'Sem espada na mão', p:['Golias vinha com espada, lança e escudo; Davi, em nome do Senhor dos Exércitos, para que toda a terra soubesse que há Deus em Israel (1Sm 17:45-46). Henry diz que nada supera a humildade, a fé e a piedade que aparecem nas palavras de Davi.','O texto destaca: não havia espada na mão de Davi (1Sm 17:50). Ele usou a espada do próprio gigante para terminar. A história não ensina primeiro que somos Davi diante dos nossos gigantes, mas que Deus levantou um campeão que lutou no lugar do povo amedrontado.'], src:'1Sm 17:41-54; Sl 20:7; 144:1; Matthew Henry, Comentário sobre 1 Samuel 17.'}
 },
 endTitle:'Do Senhor é a guerra', endText:'No vale de Elá, Golias de Gate, um gigante armado de bronze, desafiou Israel por quarenta dias, e todos tremiam, até Saul. Davi, ainda moço, levando comida aos irmãos, perguntou: quem é esse para afrontar os exércitos do Deus vivo? Lembrou que o Senhor o livrara do leão e do urso. Recusou a armadura, pegou cinco pedras e disse: eu vou a ti em nome do Senhor; do Senhor é a guerra. Uma pedra na testa derrubou o gigante.',
 events:[['Golias desafia Israel','1Sm 17:10'],['Quarenta dias','1Sm 17:16'],['Quem é esse incircunciso?','1Sm 17:26'],['Do leão e do urso','1Sm 17:37'],['Em nome do Senhor','1Sm 17:45'],['A pedra na testa','1Sm 17:49']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E, despojando os principados e potestades, os expôs publicamente e deles triunfou em si mesmo.','Cl 2:15'],['Graças a Deus, que nos dá a vitória por nosso Senhor Jesus Cristo.','1Co 15:57'],['Para que, pela morte, aniquilasse o que tinha o império da morte, isto é, o diabo.','Hb 2:14']]},
 promessa:{t:'Do Senhor é a guerra', ref:'1Sm 17:47'},
 versiculo:{v:'Eu vou a ti em nome do Senhor dos Exércitos', ref:'1Sm 17:45'},
 conversa:['De onde era Golias? (1Sm 17:4)','O que Davi lembrou diante de Saul? (1Sm 17:37)','Em nome de quem Davi foi? (1Sm 17:45)'],
 read:'Leiam 1 Samuel 17:32-50 e Colossenses 2:15. Perguntem: que livramento passado de Deus me dá coragem hoje?',
 estudo:{
  leitura:'1 Samuel 17; Salmo 20:7; 144:1-2; 1 Coríntios 15:54-57; Colossenses 2:13-15; Hebreus 2:14-15',
  interpretar:[
   {q:'O que Davi viu que os outros não viram?',
    ops:['Que Golias afrontava o Deus vivo, e Deus é maior','Que Golias estava doente e quase não enxergava','Que o prêmio prometido pelo rei valia o risco'],
    com:'Para afrontar os exércitos do Deus vivo (1Sm 17:26,36). O problema era espiritual antes de ser militar.', refs:'1Sm 17:26,36,45-47'},
   {q:'De onde vinha a confiança de Davi?',
    com:'Da fidelidade de Deus no passado: do leão e do urso (1Sm 17:34-37). Deus prepara no pasto quem vai usar no vale.', refs:'1Sm 17:34-37'},
   {q:'Por que Davi lutou "no lugar" de Israel?',
    ops:['Era o duelo de campeões: a vitória de um valia para todo o povo','Era o soldado mais velho: a lei mandava que ele lutasse em primeiro lugar','Era um castigo de Saul: quem perdesse as ovelhas teria de lutar sozinho'],
    com:'Se ele me ferir, seremos vossos servos (1Sm 17:9). Davi venceu, e Israel inteiro venceu com ele (1Sm 17:51-52).', refs:'1Sm 17:8-9,51-52'}
  ],
  comparar:{t:'em nome do Senhor', passagens:[
    {ref:'1Sm 17:45', t:'Eu vou a ti em nome do Senhor dos Exércitos.'},
    {ref:'Sl 20:7', t:'Uns confiam em carros, e outros, em cavalos, mas nós faremos menção do nome do Senhor, nosso Deus.'},
    {ref:'Pv 18:10', t:'Torre forte é o nome do Senhor; para ela correrá o justo e estará em alto refúgio.'}],
   q:'O que essas passagens mostram?',
   com:'A força do povo de Deus está no nome do Senhor, não nas armas.'},
  cristo:'Israel tremia, e um só campeão desceu ao vale e venceu no lugar de todos. Jesus é o Filho de Davi que enfrentou sozinho o nosso maior inimigo, o pecado, a morte e o diabo, e venceu na cruz (Cl 2:15; Hb 2:14). A vitória dele vale para todos os que estão nele (1Co 15:57).',
  aplicar:['Lembre um "leão" ou "urso" do qual Deus já o livrou e agradeça.','Que gigante você tem enfrentado com a "armadura de Saul" em vez de confiar no Senhor?']
 }});

/* ===================== 1Sm 18–20 ===================== */
CAPS.push({...ERA, id:'sm-14', title:'1 Samuel 18–20: Davi e Jônatas, uma aliança de amizade', ref:'1Sm 18–20',
 scenes:[
  {place:'Como à sua própria alma', ref:'1Sm 18:1-16', bg:'tendas', cue:'alianca', flags:{gente:[{...JON, x:160},{...DAVI, x:230}]},
   hot:[{n:'amizade',x:300,y:240,label:'A capa e a espada'}], beats:[
    {nar:'A alma de Jônatas se ligou com a alma de Davi; e Jônatas o amou como à sua própria alma. E Jônatas se despojou da capa que trazia sobre si e a deu a Davi, como também os seus vestidos, até a sua espada, e o seu arco, e o seu cinto.', ref:'1Sm 18:1,4'},
    {game:'lacuna', w:'alma', ops:['casa','tribo']},
    {nar:'As mulheres cantavam: Saul feriu os seus milhares, porém Davi, os seus dez milhares. Então, Saul se indignou muito, e desde aquele dia Saul tinha Davi em suspeita.', ref:'1Sm 18:7-9'},
    {game:'texto', q:'O que Jônatas deu a Davi?', ops:['A capa, a espada, o arco e o cinto','Um reino','Uma casa'], ref:'1Sm 18:4', tip:'O herdeiro entregou os sinais do herdeiro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pela janela', ref:'1Sm 18:17 – 19:24', bg:'tendas', cue:'luto', flags:{gente:[{...DAVIH, x:170},{id:'mical',nm:'Mical',k:'woman',r:'laE',x:240}]},
   hot:[{n:'lanca',x:300,y:240,label:'A lança de Saul'}], beats:[
    {nar:'Saul atirou a lança contra Davi enquanto ele tocava, mas Davi se desviou. Saul deu-lhe Mical, sua filha, por mulher, esperando que os filisteus o matassem. Mas o Senhor era com Davi.', ref:'1Sm 18:11-12,20-28'},
    {nar:'Mas Saul mandou guardar a casa para matá-lo pela manhã. Então, Mical desceu Davi por uma janela; e ele se foi, e fugiu, e escapou.', ref:'1Sm 19:11-12'},
    {game:'lacuna', w:'janela', ops:['porta','torre']},
    {game:'texto', q:'Por que Saul temia Davi?', ops:['Porque o Senhor era com Davi e se retirara de Saul','Porque Davi era mais alto','Porque Davi era filisteu'], ref:'1Sm 18:12', tip:'O medo vinha de saber de onde vinha a força.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'As flechas no campo', ref:'1Sm 20', bg:'campina', cue:'luto', flags:{gente:[{...JON, x:160},{...DAVIH, x:250}]},
   hot:[{n:'flechas',x:300,y:240,label:'A flecha mais para lá'}], beats:[
    {who:'Davi', t:'Tão certo como vive o Senhor, e vive a tua alma, que apenas há um passo entre mim e a morte.', ref:'1Sm 20:3'},
    {nar:'Jônatas atirou as flechas, como haviam combinado, e gritou ao moço: não está a flecha mais para lá de ti? Era o sinal: Davi devia fugir.', ref:'1Sm 20:36-37'},
    {game:'lacuna', w:'flecha', ops:['pedra','lança']},
    {who:'Jônatas', t:'Vai-te em paz, porque nós temos jurado ambos em nome do Senhor, dizendo: o Senhor seja entre mim e ti, e entre a minha semente e a tua semente, perpetuamente.', ref:'1Sm 20:42'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Jônatas ama Davi como à própria alma','As mulheres cantam os dez milhares','Saul atira a lança','Mical desce Davi pela janela','As flechas no campo','Vai-te em paz'], ref:'1Sm 18–20', done:'O filho do rei preferiu a vontade de Deus ao próprio trono, e amou o rival como a si mesmo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor seja entre mim e ti, e entre a minha semente e a tua semente', ref:'1Sm 20:42'}
  ]}
 ],
 notes:{
  amizade:{tipo:'teo', t:'A capa e a espada', p:['Jônatas era o herdeiro do trono e guerreiro de fé (1Sm 14:6). Em vez de ver Davi como rival, ligou-se a ele e fez aliança (1Sm 18:1-3). Henry diz que a amizade de Davi e Jônatas foi efeito da graça divina.','Ao dar a capa, a espada, o arco e o cinto, Jônatas entregou simbolicamente o seu lugar de herdeiro (1Sm 18:4). Mais tarde diria: tu reinarás, e eu serei contigo o segundo (1Sm 23:17).'], src:'1Sm 14:6; 18:1-4; 23:16-18; Pv 17:17; 18:24; Matthew Henry, Comentário sobre 1 Samuel 18.'},
  lanca:{tipo:'teo', t:'A lança de Saul', p:['O cântico das mulheres acendeu a inveja de Saul (1Sm 18:7-9). Henry descreve os invejosos como irritadiços, invejosos, desconfiados e mal-humorados, como Saul. Ele atirou a lança duas vezes, mandou Davi a batalhas perigosas e prometeu as filhas como isca (1Sm 18:10-27).','Quanto mais Saul tentava, mais Davi prosperava, "porque o Senhor era com ele" (1Sm 18:12,14,28). Mical, a própria filha de Saul, ajudou Davi a escapar com um terafim na cama (1Sm 19:11-17). O Salmo 59 é atribuído a esta noite.'], src:'1Sm 18:6 – 19:24; Sl 59 (título); Pv 14:30; Tg 3:16; Matthew Henry, Comentário sobre 1 Samuel 18.'},
  flechas:{tipo:'hist', t:'A flecha mais para lá', p:['Na festa da lua nova, Saul percebeu a ausência de Davi, explodiu contra Jônatas e até atirou a lança contra o filho (1Sm 20:24-33). Jônatas entendeu que o pai queria matar Davi.','O sinal combinado eram as flechas: "mais para lá" queria dizer "foge" (1Sm 20:20-22,37). Os dois se beijaram e choraram, e renovaram a aliança, que incluía os descendentes (1Sm 20:41-42). Davi cumpriria isso com Mefibosete (2Sm 9:1-7).'], src:'1Sm 20; 2Sm 9:1-7.'}
 },
 endTitle:'Uma aliança de amizade', endText:'Depois de Golias, a alma de Jônatas, filho de Saul, se ligou à de Davi. Jônatas lhe deu a capa, a espada, o arco e o cinto. Mas as mulheres cantavam que Davi matara dez milhares, e Saul se encheu de inveja: atirou a lança, armou ciladas, e só não matou Davi porque Mical o desceu pela janela. Jônatas descobriu que o pai queria matar Davi e avisou-o com as flechas no campo. Os dois choraram e juraram amizade para sempre.',
 events:[['A alma de Jônatas se liga a Davi','1Sm 18:1'],['Os dez milhares','1Sm 18:7'],['A lança de Saul','1Sm 18:11'],['Mical e a janela','1Sm 19:12'],['Um passo entre mim e a morte','1Sm 20:3'],['As flechas no campo','1Sm 20:37']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ninguém tem maior amor do que este: de dar alguém a sua vida pelos seus amigos.','Jo 15:13'],['Porque onde há inveja e espírito faccioso aí há perturbação e toda obra perversa.','Tg 3:16'],['Convém que ele cresça e que eu diminua.','Jo 3:30']]},
 promessa:{t:'O Senhor estava com Davi em cada cilada', ref:'1Sm 18:12,14'},
 versiculo:{v:'O Senhor seja entre mim e ti, e entre a minha semente e a tua semente', ref:'1Sm 20:42'},
 conversa:['O que Jônatas deu a Davi? (1Sm 18:4)','O que as mulheres cantavam? (1Sm 18:7)','Qual era o sinal das flechas? (1Sm 20:37)'],
 read:'Leiam 1 Samuel 18:1-4 e 20:41-42 e João 15:13. Perguntem: sou um amigo como Jônatas?',
 estudo:{
  leitura:'1 Samuel 18–20; Provérbios 17:17; 18:24; João 3:27-30; 15:12-15; Tiago 3:14-18',
  interpretar:[
   {q:'Por que a amizade de Jônatas é tão admirável?',
    ops:['Ele amou e protegeu quem tomaria o seu trono','Ele deu a Davi metade das terras do seu pai','Ele fugiu com Davi e deixou o pai sozinho'],
    com:'Jônatas o amou como à sua própria alma (1Sm 18:1) e disse: tu reinarás, e eu serei o segundo (1Sm 23:17).', refs:'1Sm 18:1-4; 20:13-17; 23:17'},
   {q:'O que a inveja fez com Saul?',
    com:'Transformou gratidão em suspeita e o levou a tentar matar Davi, e até o próprio filho (1Sm 18:8-11; 20:33).', refs:'1Sm 18:8-11; 20:30-33; Tg 3:16'},
   {q:'O que a aliança incluía?',
    ops:['Os descendentes dos dois, para sempre','Só o tempo em que Saul fosse o rei','As tribos do sul, até a próxima guerra'],
    com:'Entre a minha semente e a tua semente, perpetuamente (1Sm 20:42). Davi cumpriu com Mefibosete (2Sm 9).', refs:'1Sm 20:14-17,42; 2Sm 9:1-7'}
  ],
  comparar:{t:'amizade e entrega', passagens:[
    {ref:'1Sm 18:4', t:'Jônatas se despojou da capa que trazia sobre si e a deu a Davi.'},
    {ref:'Jo 3:30', t:'Convém que ele cresça e que eu diminua.'},
    {ref:'Jo 15:13', t:'Ninguém tem maior amor do que este: de dar alguém a sua vida pelos seus amigos.'}],
   q:'O que essas passagens mostram?',
   com:'Jônatas, João Batista e, acima de todos, Jesus: o amor verdadeiro se despoja pelo outro.'},
  cristo:'Jônatas se despojou da capa e das armas e entregou ao amigo o lugar de herdeiro. Jesus fez muito mais: despojou-se de si mesmo (Fp 2:7), deu a vida pelos amigos (Jo 15:13) e nos chama de amigos, numa aliança que inclui nós e os nossos filhos para sempre (Jo 15:15; At 2:39).',
  aplicar:['Agradeça a Deus por um amigo fiel e diga isso a ele.','Há alguém de quem você tem inveja? Ore por ele pelo nome hoje.']
 }});

/* ===================== 1Sm 21–22 ===================== */
CAPS.push({...ERA, id:'sm-15', title:'1 Samuel 21–22: Davi fugitivo, Nobe, Gate e Adulão', ref:'1Sm 21–22',
 scenes:[
  {place:'Os pães da proposição', ref:'1Sm 21:1-9', bg:'tabernaculo', cue:'sonho', flags:{paes:true, gente:[{...DAVIH, x:160},{id:'aimeleque',nm:'Aimeleque',k:'old',r:'laD',x:250}]},
   hot:[{n:'nobe',x:300,y:240,label:'Pão sagrado e a espada de Golias'}], beats:[
    {nar:'Davi veio a Nobe, ao sacerdote Aimeleque. Não havia ali outro pão senão os pães da proposição, que se tiraram de diante do Senhor, e o sacerdote lhe deu o pão sagrado. E deu-lhe também a espada de Golias, o filisteu.', ref:'1Sm 21:1,6,9'},
    {game:'lacuna', w:'proposição', ops:['cevada','festa']},
    {nar:'Estava ali naquele dia um dos servos de Saul, Doegue, o edomeu, o maioral dos pastores de Saul.', ref:'1Sm 21:7'},
    {game:'texto', q:'O que Aimeleque deu a Davi?', ops:['Os pães da proposição e a espada de Golias','Um exército','Um cavalo'], ref:'1Sm 21:6,9', tip:'Jesus citou este episódio.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A caverna de Adulão', ref:'1Sm 21:10 – 22:5', bg:'caverna', cue:'abraao', flags:{gente:[{...DAVIH, x:150},...HOMENS]},
   hot:[{n:'adulao',x:300,y:240,label:'Os da amargura'}], beats:[
    {nar:'Em Gate, diante de Aquis, Davi temeu e se fingiu louco. Depois foi-se dali e escapou para a caverna de Adulão.', ref:'1Sm 21:10 – 22:1'},
    {nar:'E ajuntou-se a ele todo homem que se achava em aperto, e todo homem endividado, e todo homem de espírito desgostoso, e ele se fez chefe deles; e eram com ele uns quatrocentos homens.', ref:'1Sm 22:2'},
    {game:'lacuna', w:'endividado', ops:['rico','soldado']},
    {game:'texto', q:'Quem se juntou a Davi na caverna?', ops:['Os em aperto, endividados e desgostosos','Os príncipes de Israel','Os sacerdotes de Nobe'], ref:'1Sm 22:2', tip:'Um exército de feridos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Fica comigo', ref:'1Sm 22:6-23', bg:'luto', cue:'luto', flags:{gente:[{...DAVIH, x:160},{id:'abiatar',nm:'Abiatar',r:'laC',x:240}]},
   hot:[{n:'doegue',x:300,y:240,label:'Oitenta e cinco sacerdotes'}], beats:[
    {nar:'Doegue contou a Saul o que vira em Nobe. Saul mandou matar os sacerdotes, e os servos não quiseram; mas Doegue, o edomeu, matou naquele dia oitenta e cinco homens que vestiam éfode de linho. Escapou somente Abiatar.', ref:'1Sm 22:9-20'},
    {who:'Davi', t:'Fica comigo, não temas, porque quem procura a minha morte também procura a tua; pois comigo estarás em guarda.', ref:'1Sm 22:23'},
    {game:'lacuna', w:'temas', ops:['fujas','fales']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Davi chega a Nobe','Os pães da proposição','A espada de Golias','Davi se finge louco em Gate','A caverna de Adulão','Doegue mata os sacerdotes'], ref:'1Sm 21–22', done:'O ungido de Deus virou fugitivo, mas começou a reunir à sua volta os feridos e os perseguidos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Fica comigo, não temas... pois comigo estarás em guarda', ref:'1Sm 22:23'}
  ]}
 ],
 notes:{
  nobe:{tipo:'hist', t:'Pão sagrado e a espada de Golias', p:['Depois da destruição de Siló, o tabernáculo e os sacerdotes estavam em Nobe, perto de Jerusalém (1Sm 21:1; 22:19). Os pães da proposição, doze pães trocados todo sábado, eram só para os sacerdotes (Lv 24:5-9).','Davi mentiu sobre uma missão do rei (1Sm 21:2), e isso custaria caro a Nobe (1Sm 22:22). Jesus citou o pão dado a Davi para mostrar que a misericórdia está acima do rito (Mt 12:3-4). A espada de Golias estava guardada ali como troféu (1Sm 21:9).'], src:'Lv 24:5-9; 1Sm 21:1-9; 22:22; Mt 12:1-8; Mc 2:25-27.'},
  adulao:{tipo:'teo', t:'Os da amargura', p:['Em Gate, a cidade de Golias, Davi teve medo e se fingiu louco (1Sm 21:10-15); os Salmos 34 e 56 nascem desse momento. Depois foi para a caverna de Adulão, na Sefelá (1Sm 22:1).','Ali chegaram os em aperto, os endividados e os de espírito amargurado, uns quatrocentos (1Sm 22:2). Henry vê aqui uma figura: o Filho de Davi está pronto a receber as almas aflitas que se deixam governar por ele. Desse grupo sairiam os valentes de Davi.'], src:'1Sm 21:10 – 22:2; Sl 34; 56; 57; 142 (títulos); Mt 11:28; Matthew Henry, Comentário sobre 1 Samuel 22.'},
  doegue:{tipo:'teo', t:'Oitenta e cinco sacerdotes', p:['Saul acusou os próprios servos de conspirar (1Sm 22:7-8). Doegue, o edomeu, contou o que vira, e quando os servos se recusaram a matar sacerdotes, ele matou oitenta e cinco. Henry registra que Doegue, depois de matar os sacerdotes, foi à cidade de Nobe e passou todos a fio de espada.','Assim se cumpriu a palavra sobre a casa de Eli (1Sm 2:31-33). Davi assumiu a culpa por ter ido a Nobe e acolheu Abiatar, o único sobrevivente (1Sm 22:22-23). O Salmo 52 fala contra a língua de Doegue.'], src:'1Sm 2:31-33; 22:6-23; Sl 52 (título); Matthew Henry, Comentário sobre 1 Samuel 22.'}
 },
 endTitle:'Fica comigo', endText:'Fugindo de Saul, Davi foi a Nobe, onde o sacerdote Aimeleque lhe deu os pães sagrados e a espada de Golias; Doegue, servo de Saul, viu tudo. Em Gate, Davi se fingiu louco para escapar. Escondeu-se na caverna de Adulão, e ali se juntaram a ele os aflitos, os endividados e os amargurados, uns quatrocentos homens. Doegue denunciou Nobe, e Saul mandou matar os sacerdotes. Só Abiatar escapou, e Davi lhe disse: fica comigo, não temas.',
 events:[['Davi em Nobe','1Sm 21:1'],['Os pães da proposição','1Sm 21:6'],['A espada de Golias','1Sm 21:9'],['Fingindo-se louco em Gate','1Sm 21:13'],['A caverna de Adulão','1Sm 22:1'],['Fica comigo, não temas','1Sm 22:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não lestes o que fez Davi, quando teve fome?','Mt 12:3'],['Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.','Mt 11:28'],['Misericórdia quero e não sacrifício.','Mt 12:7']]},
 promessa:{t:'O ungido de Deus recebe e guarda os aflitos', ref:'1Sm 22:2,23'},
 versiculo:{v:'Fica comigo, não temas... pois comigo estarás em guarda', ref:'1Sm 22:23'},
 conversa:['O que Davi recebeu em Nobe? (1Sm 21:6,9)','Quem se juntou a Davi em Adulão? (1Sm 22:2)','O que Davi disse a Abiatar? (1Sm 22:23)'],
 read:'Leiam 1 Samuel 22:1-2 e Mateus 11:28-30. Perguntem: estou disposto a "ir para a caverna" com o Filho de Davi?',
 estudo:{
  leitura:'Levítico 24:5-9; 1 Samuel 21–22; Salmos 34; 52; 142; Mateus 11:28-30; 12:1-8',
  interpretar:[
   {q:'Por que Jesus citou os pães de Nobe?',
    ops:['Para mostrar que a misericórdia está acima do rito','Para mostrar que o sábado já não tinha valor','Para mostrar que Davi era maior que a lei'],
    com:'Não lestes o que fez Davi? (Mt 12:3). Misericórdia quero e não sacrifício (Mt 12:7).', refs:'1Sm 21:6; Mt 12:1-8'},
   {q:'O que a caverna de Adulão revela sobre o futuro rei?',
    com:'Que ele recebeu e liderou os aflitos e desprezados, e Deus fez deles os seus valentes (1Sm 22:2; 2Sm 23:8-39).', refs:'1Sm 22:2; 2Sm 23:8-39'},
   {q:'Davi agiu sempre certo neste trecho?',
    ops:['Não: mentiu em Nobe e reconheceu a culpa pela morte dos sacerdotes','Sim: tudo o que fez foi aprovado por Deus, e os sacerdotes morreram por outra causa','Não: matou os sacerdotes de Nobe e escondeu isso do povo durante muitos anos'],
    com:'Eu dei ocasião contra todas as almas da casa de teu pai (1Sm 22:22).', refs:'1Sm 21:2; 22:22'}
  ],
  comparar:{t:'os aflitos acolhidos', passagens:[
    {ref:'1Sm 22:2', t:'Todo homem que se achava em aperto... e ele se fez chefe deles.'},
    {ref:'Sl 34:18', t:'Perto está o Senhor dos que têm o coração quebrantado.'},
    {ref:'Mt 11:28', t:'Vinde a mim, todos os que estais cansados e oprimidos.'}],
   q:'O que essas passagens mostram?',
   com:'Davi na caverna, o salmo que nasceu ali e o convite de Jesus: o Rei de Deus acolhe os feridos.'},
  cristo:'Davi, rejeitado pelo rei, acolheu na caverna os aflitos, os endividados e os amargurados, e fez deles o seu povo. Jesus, o Filho de Davi rejeitado, chama os cansados e oprimidos (Mt 11:28) e diz como Davi a Abiatar: fica comigo, não temas; comigo estarás em guarda (Jo 10:28).',
  aplicar:['Que "dívida" ou amargura você precisa levar ao Filho de Davi?','Acolha alguém que está "na caverna" esta semana.']
 }});

/* ===================== 1Sm 23–24 ===================== */
CAPS.push({...ERA, id:'sm-16', title:'1 Samuel 23–24: Davi poupa Saul na caverna de En-Gedi', ref:'1Sm 23–24',
 scenes:[
  {place:'Confortou a sua mão em Deus', ref:'1Sm 23:1-18', bg:'deserto', cue:'alianca', flags:{gente:[{...JON, x:160},{...DAVIH, x:240}]},
   hot:[{n:'conforto',x:300,y:240,label:'Tu reinarás'}], beats:[
    {nar:'Davi livrou Queila dos filisteus, mas Saul o buscava todos os dias, e Deus não o entregou na sua mão. Então, Jônatas foi a Davi ao bosque e confortou a sua mão em Deus.', ref:'1Sm 23:5,14,16'},
    {who:'Jônatas', t:'Não temas, que te não achará a mão de Saul, meu pai; porém tu reinarás sobre Israel, e eu serei contigo o segundo.', ref:'1Sm 23:17'},
    {game:'lacuna', w:'reinarás', ops:['fugirás','morrerás']},
    {game:'texto', q:'Como Jônatas ajudou Davi no deserto?', ops:['Fortaleceu a confiança dele em Deus','Levou um exército','Trouxe ouro'], ref:'1Sm 23:16', tip:'Confortou a sua mão em Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A caverna de En-Gedi', ref:'1Sm 24:1-7', bg:'caverna', cue:'sonho', flags:{gente:[{...DAVIH, x:150},...HOMENS]},
   hot:[{n:'orla',x:300,y:240,label:'A orla do manto'}], beats:[
    {nar:'Saul entrou numa caverna junto aos currais de ovelhas, e Davi e os seus homens estavam nos lados da caverna. Os homens disseram: eis aqui o dia do qual o Senhor te diz: eis que te dou o teu inimigo. Davi levantou-se e mansamente cortou a orla do manto de Saul.', ref:'1Sm 24:3-4'},
    {game:'lacuna', w:'orla', ops:['espada','lança']},
    {who:'Davi', t:'O Senhor me guarde de que eu faça tal coisa ao meu senhor, ao ungido do Senhor, estendendo eu a minha mão contra ele, pois é o ungido do Senhor.', ref:'1Sm 24:6'},
    {game:'texto', q:'Como Davi se sentiu depois de cortar o manto?', ops:['O coração lhe doeu','Ficou orgulhoso','Ficou com medo'], ref:'1Sm 24:5', tip:'Até isso pesou na consciência dele.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Mais justo és do que eu', ref:'1Sm 24:8-22', bg:'deserto', cue:'luto', flags:{gente:[{...DAVIH, x:150},{...SAUL, x:250}]},
   hot:[{n:'juiz',x:300,y:240,label:'Julgue o Senhor'}], beats:[
    {who:'Davi', t:'Julgue o Senhor entre mim e ti, e vingue-me o Senhor de ti; porém a minha mão não será contra ti.', ref:'1Sm 24:12'},
    {who:'Saul', t:'Mais justo és do que eu; pois tu me recompensaste com bem, e eu te recompensei com mal.', ref:'1Sm 24:17'},
    {game:'lacuna', w:'justo', ops:['forte','velho']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Davi livra Queila','Saul persegue Davi no deserto','Jônatas conforta Davi','Saul entra na caverna','Davi corta a orla do manto','Saul chora: mais justo és do que eu'], ref:'1Sm 23–24', done:'Davi tinha a promessa do reino, mas não a ordem de matar o rei. Deixou a justiça com Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Julgue o Senhor entre mim e ti... porém a minha mão não será contra ti', ref:'1Sm 24:12'}
  ]}
 ],
 notes:{
  conforto:{tipo:'teo', t:'Tu reinarás', p:['Mesmo perseguido, Davi consultou o Senhor e livrou Queila dos filisteus (1Sm 23:1-5). Os de Queila e os zifeus estavam prontos a entregá-lo (1Sm 23:12,19). Saul o buscava todos os dias, mas Deus não o entregou (1Sm 23:14).','No deserto de Zife, Jônatas foi até Davi e "confortou a sua mão em Deus" (1Sm 23:16). Não ofereceu soluções, mas a promessa de Deus: tu reinarás (1Sm 23:17). Foi o último encontro dos dois.'], src:'1Sm 23; Sl 54 (título); Hb 3:13; 10:24-25.'},
  orla:{tipo:'hist', t:'A orla do manto', p:['En-Gedi é um oásis junto ao mar Morto, cercado de penhascos e cavernas onde viviam cabras monteses (1Sm 24:1-2). Saul entrou numa caverna para se aliviar, sem saber que Davi estava ali no fundo (1Sm 24:3).','Henry nota que Deus entregou Saul na mão de Davi. Os homens viram ali a promessa cumprida, mas Davi só cortou a orla do manto, e até isso lhe pesou (1Sm 24:4-5). Henry acrescenta: ele tinha a promessa do reino, mas nenhuma ordem para matar o rei.'], src:'1Sm 24:1-7; Sl 57; 142 (títulos); Matthew Henry, Comentário sobre 1 Samuel 24.'},
  juiz:{tipo:'teo', t:'Julgue o Senhor', p:['Davi saiu, inclinou-se diante de Saul e mostrou a orla: eu poderia te matar e não o fiz (1Sm 24:8-11). Deixou a vingança com Deus: julgue o Senhor entre mim e ti (1Sm 24:12,15).','Saul chorou: mais justo és do que eu; sei que reinarás (1Sm 24:16-20). Pediu que Davi não exterminasse a sua descendência, e Davi jurou (1Sm 24:21-22). O arrependimento de Saul, porém, durou pouco (1Sm 26).'], src:'1Sm 24:8-22; Rm 12:17-21; 1Pe 2:23.'}
 },
 endTitle:'A minha mão não será contra ti', endText:'Perseguido por Saul no deserto, Davi recebeu a visita de Jônatas, que o fortaleceu em Deus: tu reinarás. Em En-Gedi, Saul entrou sozinho numa caverna onde Davi e os seus homens estavam escondidos. Os homens disseram: é o teu dia. Davi só cortou a orla do manto de Saul, e até isso lhe doeu: não tocarei no ungido do Senhor. Ao sair, mostrou a orla a Saul e disse: julgue o Senhor entre nós. Saul chorou: mais justo és do que eu.',
 events:[['Davi livra Queila','1Sm 23:5'],['Jônatas conforta Davi','1Sm 23:16'],['Tu reinarás','1Sm 23:17'],['Saul na caverna','1Sm 24:3'],['A orla do manto','1Sm 24:4'],['Mais justo és do que eu','1Sm 24:17']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não vos vingueis a vós mesmos, amados, mas dai lugar à ira.','Rm 12:19'],['Quando o injuriavam, não injuriava e, quando padecia, não ameaçava, mas entregava-se àquele que julga justamente.','1Pe 2:23'],['Exortai-vos uns aos outros todos os dias.','Hb 3:13']]},
 promessa:{t:'O Senhor é o juiz justo de quem espera nele', ref:'1Sm 24:12,15'},
 versiculo:{v:'Julgue o Senhor entre mim e ti... porém a minha mão não será contra ti', ref:'1Sm 24:12'},
 conversa:['O que Jônatas disse a Davi? (1Sm 23:17)','O que Davi cortou na caverna? (1Sm 24:4)','O que Saul reconheceu? (1Sm 24:17)'],
 read:'Leiam 1 Samuel 24:1-12 e Romanos 12:17-21. Perguntem: estou tentando "fazer justiça" com as minhas mãos?',
 estudo:{
  leitura:'1 Samuel 23–24; Salmos 54; 57; 142; Romanos 12:17-21; 1 Pedro 2:21-23',
  interpretar:[
   {q:'Por que Davi não matou Saul?',
    ops:['Porque Saul era o ungido do Senhor e a justiça era de Deus','Porque os seus homens tinham medo dos soldados que esperavam fora da caverna','Porque Saul acordou a tempo e pediu a Davi que tivesse pena dele'],
    com:'O Senhor me guarde... pois é o ungido do Senhor (1Sm 24:6). Julgue o Senhor (1Sm 24:12).', refs:'1Sm 24:6,12,15'},
   {q:'O que significa "confortou a sua mão em Deus"?',
    com:'Jônatas não confortou Davi com planos humanos, mas lembrando-lhe a promessa de Deus (1Sm 23:16-17).', refs:'1Sm 23:16-17; 30:6'},
   {q:'O arrependimento de Saul foi verdadeiro?',
    ops:['Foi uma emoção sincera, mas passageira','Sim, e ele nunca mais perseguiu Davi','Não, foi só um plano para prendê-lo ali'],
    com:'Ele chorou e reconheceu (1Sm 24:16-20), mas logo voltou a persegui-lo (1Sm 26:2).', refs:'1Sm 24:16-22; 26:2'}
  ],
  comparar:{t:'não se vingar', passagens:[
    {ref:'1Sm 24:12', t:'Julgue o Senhor entre mim e ti... porém a minha mão não será contra ti.'},
    {ref:'Rm 12:19', t:'Não vos vingueis a vós mesmos... minha é a vingança; eu recompensarei, diz o Senhor.'},
    {ref:'1Pe 2:23', t:'Entregava-se àquele que julga justamente.'}],
   q:'O que essas passagens mostram?',
   com:'Davi, Paulo e o próprio Cristo: quem confia em Deus entrega a ele a justiça.'},
  cristo:'Davi teve o inimigo nas mãos e não se vingou, entregando-se ao juiz justo. Jesus, quando padecia, não ameaçava, mas entregava-se àquele que julga justamente (1Pe 2:23); e ainda orou pelos que o crucificavam (Lc 23:34). Ele é o Rei que vence o mal com o bem.',
  aplicar:['Há alguém de quem você quer "se vingar"? Entregue essa causa a Deus em oração.','Seja um Jônatas: fortaleça a fé de alguém hoje com uma promessa de Deus.']
 }});

/* ===================== 1Sm 25 ===================== */
CAPS.push({...ERA, id:'sm-17', title:'1 Samuel 25: Abigail, a mulher que estorvou o sangue', ref:'1Sm 25',
 scenes:[
  {place:'Quem é Davi?', ref:'1Sm 25:1-13', bg:'tendas', cue:'luto', flags:{ovelhas:true, gente:[{id:'nabal',nm:'Nabal',r:'laD',x:170},{id:'mensageiro',nm:'Moço de Davi',r:'laA',x:250}]},
   hot:[{n:'nabal',x:300,y:240,label:'Duro e maligno'}], beats:[
    {nar:'Morreu Samuel, e todo o Israel o pranteou. Havia em Maom um homem muito rico, Nabal, com três mil ovelhas; era duro e maligno nas obras. Sua mulher, Abigail, era mulher de bom entendimento e formosa.', ref:'1Sm 25:1-3'},
    {who:'Nabal', t:'Quem é Davi, e quem é o filho de Jessé? Tomaria eu o meu pão, e a minha água, e a carne das minhas reses e o daria a homens que eu não sei de onde vêm?', ref:'1Sm 25:10-11'},
    {game:'lacuna', w:'pão', ops:['ouro','reino']},
    {who:'Davi', t:'Cada um cinja a sua espada.', ref:'1Sm 25:13'},
    {game:'texto', q:'Por que Davi se irou?', ops:['Protegeu os pastores de Nabal e recebeu desprezo','Nabal roubou a sua mulher','Nabal era filisteu'], ref:'1Sm 25:7,15-16,21', tip:'Bem pago com mal.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Abigail no caminho', ref:'1Sm 25:14-35', bg:'estrada', cue:'sonho', flags:{gente:[{...ABIG, x:160},{...DAVIH, x:250}]},
   hot:[{n:'abigail',x:300,y:240,label:'Atada no feixe dos que vivem'}], beats:[
    {nar:'Abigail se apressou, tomou duzentos pães, vinho, ovelhas, passas e figos, carregou jumentos e saiu ao encontro de Davi, sem dizer nada a Nabal. Ao ver Davi, prostrou-se em terra.', ref:'1Sm 25:18-23'},
    {who:'Abigail', t:'A alma de meu senhor será atada no feixe dos que vivem com o Senhor, teu Deus; e não te será por tropeço, nem por pesar no coração, o sangue que sem causa houvesses derramado.', ref:'1Sm 25:29,31'},
    {game:'lacuna', w:'feixe', ops:['livro','muro']},
    {who:'Davi', t:'Bendito o Senhor, Deus de Israel, que hoje te enviou ao meu encontro. E bendito o teu conselho, e bendita tu, que hoje me estorvaste de vir com sangue.', ref:'1Sm 25:32-33'},
    {game:'texto', q:'Do que Abigail livrou Davi?', ops:['De derramar sangue sem causa por vingança','Dos filisteus','De Saul'], ref:'1Sm 25:31,33', tip:'O pecado que Davi ia cometer.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor feriu Nabal', ref:'1Sm 25:36-44', bg:'tendas', cue:'alianca', flags:{gente:[{...ABIG, x:160},{...DAVIH, x:240}]},
   hot:[{n:'vinganca',x:300,y:240,label:'O Senhor tomou a causa'}], beats:[
    {nar:'Nabal fazia um banquete como banquete de rei e estava muito embriagado. Pela manhã, Abigail lhe contou tudo, e o seu coração se amorteceu como pedra. Uns dez dias depois, o Senhor feriu a Nabal, e morreu.', ref:'1Sm 25:36-38'},
    {game:'lacuna', w:'pedra', ops:['fogo','mel']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Morre Samuel','Davi pede pão a Nabal','Nabal: quem é Davi?','Davi: cada um cinja a sua espada','Abigail sai ao caminho','O Senhor fere Nabal'], ref:'1Sm 25', done:'Davi poupou Saul, mas quase matou Nabal por orgulho ferido. Deus usou uma mulher sábia para guardá-lo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Bendita tu, que hoje me estorvaste de vir com sangue', ref:'1Sm 25:33'}
  ]}
 ],
 notes:{
  nabal:{tipo:'hist', t:'Duro e maligno', p:['Samuel morreu e foi sepultado em Ramá (1Sm 25:1). Nabal, cujo nome quer dizer "louco", era descendente de Calebe e muito rico, mas grosseiro (1Sm 25:2-3,25).','Os homens de Davi tinham protegido os pastores dele no deserto (1Sm 25:7,15-16). Na tosquia, tempo de fartura e festa, Davi pediu provisões, e Nabal o insultou (1Sm 25:8-11). Davi, que poupara Saul, saiu com quatrocentos homens para matar a casa de Nabal (1Sm 25:13,22).'], src:'1Sm 25:1-13,25; Pv 17:12; 26:4-5.'},
  abigail:{tipo:'teo', t:'Atada no feixe dos que vivem', p:['Abigail agiu rápido e com humildade. Henry nota que ela não podia desculpar a conduta do marido. Assumiu a culpa, levou presentes e, sobretudo, lembrou Davi das promessas de Deus: o Senhor te fará casa firme (1Sm 25:24-28).','A imagem é bonita: a vida de Davi estaria "atada no feixe dos que vivem com o Senhor", guardada como coisa preciosa, enquanto a dos inimigos seria lançada como pedra de funda (1Sm 25:29). Davi reconheceu que Deus a enviara (1Sm 25:32-35).'], src:'1Sm 25:14-35; Pv 15:1; 25:15; Tg 1:19-20; Matthew Henry, Comentário sobre 1 Samuel 25.'},
  vinganca:{tipo:'teo', t:'O Senhor tomou a causa', p:['Nabal fazia banquete de rei enquanto o futuro rei passava fome; Henry registra que ele estava muito bêbado (1Sm 25:36). Ao saber do perigo que correra, o coração dele "se amorteceu como pedra", e dez dias depois o Senhor o feriu (1Sm 25:37-38).','Davi viu o que ganhou ao esperar: o Senhor pleiteou a minha causa e me guardou de fazer o mal (1Sm 25:39). Depois tomou Abigail por mulher (1Sm 25:39-42).'], src:'1Sm 25:36-44; Rm 12:19.'}
 },
 endTitle:'Bendita tu', endText:'Morreu Samuel. No deserto, Davi pediu provisões a Nabal, um homem rico e grosseiro cujos pastores os homens de Davi tinham protegido. Nabal o insultou, e Davi saiu com quatrocentos homens para matá-lo. Abigail, a mulher sábia de Nabal, foi ao encontro de Davi com pães, vinho e figos, e lembrou-o das promessas de Deus. Davi agradeceu: bendita tu, que me impediste de derramar sangue. Dez dias depois, o Senhor feriu Nabal.',
 events:[['Morre Samuel','1Sm 25:1'],['Nabal: quem é Davi?','1Sm 25:10'],['Cada um cinja a sua espada','1Sm 25:13'],['Abigail no caminho','1Sm 25:23'],['Atada no feixe dos que vivem','1Sm 25:29'],['O Senhor fere Nabal','1Sm 25:38']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque a ira do homem não opera a justiça de Deus.','Tg 1:20'],['Bem-aventurados os pacificadores, porque eles serão chamados filhos de Deus.','Mt 5:9'],['A vossa vida está escondida com Cristo em Deus.','Cl 3:3']]},
 promessa:{t:'A vida de quem é do Senhor está guardada com ele', ref:'1Sm 25:29'},
 versiculo:{v:'Bendita tu, que hoje me estorvaste de vir com sangue', ref:'1Sm 25:33'},
 conversa:['Como era Nabal? (1Sm 25:3)','O que Abigail levou a Davi? (1Sm 25:18)','De que Abigail livrou Davi? (1Sm 25:33)'],
 read:'Leiam 1 Samuel 25:23-35 e Tiago 1:19-20. Perguntem: quem Deus tem usado para me "estorvar" de pecar?',
 estudo:{
  leitura:'1 Samuel 25; Provérbios 15:1; 25:15; Mateus 5:9; Tiago 1:19-20; Colossenses 3:3',
  interpretar:[
   {q:'Por que este capítulo vem logo depois de Davi poupar Saul?',
    ops:['Para mostrar que até Davi podia cair na vingança','Para explicar como Davi ficou rico com os rebanhos de Nabal','Para mostrar que Davi já era rei em todo o Israel'],
    com:'Poupou o rei (1Sm 24), mas quase matou um homem grosseiro por orgulho ferido (1Sm 25:13,22).', refs:'1Sm 24:6; 25:13,21-22'},
   {q:'O que tornou Abigail sábia?',
    com:'Agiu depressa, com humildade, assumiu a culpa, levou presentes e apontou para as promessas e o futuro de Davi diante de Deus (1Sm 25:18-31).', refs:'1Sm 25:18-31; Pv 15:1'},
   {q:'O que Davi aprendeu?',
    ops:['Que o Senhor pleiteia a causa de quem espera nele','Que a vingança é justa quando a ofensa é muito grande','Que é melhor não pedir ajuda a homens ricos'],
    com:'Bendito o Senhor, que pleiteou a causa da minha afronta e deteve o seu servo do mal (1Sm 25:39).', refs:'1Sm 25:32-39'}
  ],
  comparar:{t:'pacificadores', passagens:[
    {ref:'1Sm 25:33', t:'Bendita tu, que hoje me estorvaste de vir com sangue.'},
    {ref:'Pv 15:1', t:'A resposta branda desvia o furor.'},
    {ref:'Mt 5:9', t:'Bem-aventurados os pacificadores.'}],
   q:'O que essas passagens mostram?',
   com:'Deus abençoa quem se coloca entre a ira e o sangue.'},
  cristo:'Abigail se pôs no caminho entre a ira de Davi e a casa culpada, assumiu a culpa e trouxe paz. Jesus fez isso de modo perfeito: colocou-se entre a ira justa de Deus e nós, tomou a culpa e fez a paz pelo sangue da sua cruz (Cl 1:20). E a nossa vida está "atada" e escondida com Cristo em Deus (Cl 3:3).',
  aplicar:['Há uma ira em você que precisa de uma "Abigail"? Ouça um conselho sábio hoje.','Seja pacificador numa briga perto de você.']
 }});

/* ===================== 1Sm 26–27 ===================== */
CAPS.push({...ERA, id:'sm-18', title:'1 Samuel 26–27: Davi poupa Saul de novo; entre os filisteus', ref:'1Sm 26–27',
 scenes:[
  {place:'De noite, no arraial', ref:'1Sm 26:1-12', bg:'deserto', cue:'sonho', flags:{noite:true, gente:[{...DAVIH, x:150},{...ABISAI, x:220}]},
   hot:[{n:'lanca',x:300,y:240,label:'A lança e a botija'}], beats:[
    {who:'Abisai', t:'Deus te entregou hoje nas mãos o teu inimigo; deixa-me, pois, agora encravá-lo com a lança.', ref:'1Sm 26:8'},
    {who:'Davi', t:'Não o mates; porque quem estendeu a sua mão contra o ungido do Senhor e ficou inocente?', ref:'1Sm 26:9'},
    {game:'lacuna', w:'ungido', ops:['servo','filho']},
    {nar:'Tomou Davi a lança e a botija da água da cabeceira de Saul, e foram-se; e não houve quem o visse, porque todos estavam dormindo, porquanto um profundo sono do Senhor havia caído sobre eles.', ref:'1Sm 26:12'},
    {game:'texto', q:'O que Davi levou da cabeceira de Saul?', ops:['A lança e a botija de água','A coroa','A espada de Golias'], ref:'1Sm 26:12', tip:'Provas de que poderia ter matado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Do outro lado do monte', ref:'1Sm 26:13-25', bg:'deserto', cue:'alianca', flags:{gente:[{...DAVIH, x:150},{...SAUL, x:260}]},
   hot:[{n:'lealdade',x:300,y:240,label:'Cada um a sua justiça'}], beats:[
    {who:'Davi', t:'O Senhor pague a cada um a sua justiça e a sua lealdade; pois o Senhor te tinha dado hoje na minha mão, porém não quis estender a mão contra o ungido do Senhor.', ref:'1Sm 26:23'},
    {game:'lacuna', w:'lealdade', ops:['riqueza','força']},
    {who:'Saul', t:'Bendito sejas tu, meu filho Davi; pois grandes coisas farás e também prevalecerás.', ref:'1Sm 26:25'},
    {game:'texto', q:'Esta foi a primeira vez que Davi poupou Saul?', ops:['Não, foi a segunda (a primeira foi na caverna)','Sim, a primeira','Foi a terceira'], ref:'1Sm 24; 26', tip:'En-Gedi e agora Zife.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ziclague', ref:'1Sm 27', bg:'campina', cue:'luto', flags:{gente:[{...DAVIH, x:160},{id:'aquis',nm:'Aquis',r:'laD',x:250}]},
   hot:[{n:'ziclague',x:300,y:240,label:'Algum dia perecerei'}], beats:[
    {who:'Davi', t:'Ora, ainda algum dia perecerei pela mão de Saul; não há coisa melhor para mim do que escapar apressadamente para a terra dos filisteus.', ref:'1Sm 27:1'},
    {game:'lacuna', w:'filisteus', ops:['egípcios','amonitas']},
    {nar:'Aquis lhe deu Ziclague. Davi atacava os povos do sul, mas dizia a Aquis que atacara Judá. Habitou na terra dos filisteus um ano e quatro meses.', ref:'1Sm 27:6-12'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Os zifeus denunciam Davi','Davi e Abisai entram no arraial','A lança e a botija','Davi fala do alto do monte','Saul: grandes coisas farás','Davi foge para os filisteus'], ref:'1Sm 26–27', done:'Depois de duas vitórias da fé, Davi desanimou e foi viver entre os inimigos, onde teve de mentir.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor pague a cada um a sua justiça e a sua lealdade', ref:'1Sm 26:23'}
  ]}
 ],
 notes:{
  lanca:{tipo:'teo', t:'A lança e a botija', p:['Os zifeus denunciaram Davi de novo, e Saul veio com três mil homens (1Sm 26:1-2). À noite, Davi e Abisai entraram no arraial: Henry observa que estavam todos como desarmados e acorrentados, e nada lhes foi feito; só dormiam. O texto diz que foi um sono profundo vindo do Senhor (1Sm 26:12).','Abisai quis matar Saul com um só golpe (1Sm 26:8). Davi recusou: o Senhor o ferirá, ou o seu dia chegará (1Sm 26:10). Henry diz que Davi continuou decidido a esperar até que Deus julgasse conveniente vingá-lo de Saul.'], src:'1Sm 26:1-12; Sl 37:7; Matthew Henry, Comentário sobre 1 Samuel 26.'},
  lealdade:{tipo:'teo', t:'Cada um a sua justiça', p:['Do alto do monte, Davi repreendeu Abner por não guardar o rei e mostrou a lança e a botija (1Sm 26:13-16). Depois perguntou a Saul: que fiz eu? (1Sm 26:18).','Saul reconheceu de novo: pequei, procedi loucamente (1Sm 26:21), e abençoou Davi (1Sm 26:25). Foi o último encontro entre eles. Davi entregou a sua vida ao Senhor, não a Saul: assim como a tua vida foi preciosa aos meus olhos, seja a minha vida preciosa aos olhos do Senhor (1Sm 26:24).'], src:'1Sm 26:13-25.'},
  ziclague:{tipo:'hist', t:'Algum dia perecerei', p:['Davi "disse no seu coração" o que Deus não dissera: algum dia perecerei (1Sm 27:1). Foi para Gate, a cidade de Golias, com seiscentos homens e as famílias, e Aquis lhe deu Ziclague, no Neguebe (1Sm 27:2-6).','Lá, Davi atacava gesuritas, gizritas e amalequitas, e mentia a Aquis dizendo que atacava Judá (1Sm 27:8-12). Foi um tempo de medo e engano, que quase o levou a lutar contra Israel (1Sm 29). Mesmo assim, homens valentes de Benjamim se juntaram a ele em Ziclague (1Cr 12:1-2).'], src:'1Sm 27; 29; 1Cr 12:1-2; Sl 42:5.'}
 },
 endTitle:'Lealdade e desânimo', endText:'Os zifeus denunciaram Davi de novo, e Saul veio caçá-lo. À noite, Davi e Abisai entraram no arraial, onde todos dormiam um sono que vinha do Senhor. Abisai quis matar Saul, mas Davi disse: não toques no ungido do Senhor. Levou só a lança e a botija de água. Do alto do monte, mostrou-as, e Saul o abençoou. Mas Davi desanimou: algum dia Saul me matará. Foi viver entre os filisteus, em Ziclague, por um ano e quatro meses.',
 events:[['Os zifeus denunciam Davi','1Sm 26:1'],['De noite no arraial','1Sm 26:7'],['Não o mates','1Sm 26:9'],['A lança e a botija','1Sm 26:12'],['Grandes coisas farás','1Sm 26:25'],['Davi foge para Gate','1Sm 27:1']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não te deixes vencer do mal, mas vence o mal com o bem.','Rm 12:21'],['Por que estás abatida, ó minha alma?','Sl 42:5'],['Fiel é Deus, que não vos deixará tentar acima do que podeis.','1Co 10:13']]},
 promessa:{t:'O Senhor recompensa a justiça e a lealdade', ref:'1Sm 26:23-24'},
 versiculo:{v:'O Senhor pague a cada um a sua justiça e a sua lealdade', ref:'1Sm 26:23'},
 conversa:['O que Abisai queria fazer? (1Sm 26:8)','O que Davi levou de Saul? (1Sm 26:12)','Para onde Davi fugiu? (1Sm 27:1-2)'],
 read:'Leiam 1 Samuel 26:7-12,23-24 e 27:1. Perguntem: depois de grandes vitórias, onde o desânimo tem me levado?',
 estudo:{
  leitura:'1 Samuel 26–27; Salmo 37:1-9; 42; Romanos 12:17-21; 1 Coríntios 10:12-13',
  interpretar:[
   {q:'Por que Davi poupou Saul pela segunda vez?',
    ops:['Porque confiava que o Senhor julgaria Saul no tempo dele','Porque Abisai o convenceu a esperar por uma hora melhor','Porque a lança de Saul estava presa e ele não pôde tirá-la'],
    com:'O Senhor o ferirá, ou o seu dia chegará (1Sm 26:10).', refs:'1Sm 26:9-11,23'},
   {q:'O que estava errado em 1Sm 27:1?',
    com:'Davi raciocinou com o medo, "no seu coração", sem consultar o Senhor, e foi parar no meio dos inimigos, vivendo de engano (1Sm 27:1,8-12).', refs:'1Sm 23:2,4; 27:1,8-12'},
   {q:'Como Deus tratou Davi em Ziclague?',
    ops:['Continuou guardando-o e preparando-o, apesar da fraqueza','Deixou-o sozinho, e Davi nunca mais voltou a orar ao Senhor','Mandou que ele ficasse morando para sempre com os filisteus'],
    com:'Homens valentes se juntaram a ele (1Cr 12:1-2), e Deus o livraria de lutar contra Israel (1Sm 29).', refs:'1Sm 29; 1Cr 12:1-2'}
  ],
  comparar:{t:'esperar o tempo de Deus', passagens:[
    {ref:'1Sm 26:10', t:'O Senhor o ferirá, ou o seu dia chegará em que morra.'},
    {ref:'Sl 37:7', t:'Descansa no Senhor e espera nele.'},
    {ref:'Rm 12:21', t:'Vence o mal com o bem.'}],
   q:'O que essas passagens mostram?',
   com:'Quem confia em Deus não força a mão; espera e vence o mal com o bem.'},
  cristo:'Davi poupou duas vezes quem o perseguia e esperou o tempo de Deus para reinar. Jesus recusou tomar o reino pela força (Mt 26:52-53) e esperou o tempo do Pai, passando pela cruz antes da coroa. E quando nós, como Davi, desanimamos e fugimos, ele continua fiel (2Tm 2:13).',
  aplicar:['Em que situação você precisa esperar em vez de "forçar a mão"?','Se você está em "Ziclague" (num lugar de fuga), volte a consultar o Senhor hoje.']
 }});

/* ===================== 1Sm 28 ===================== */
CAPS.push({...ERA, id:'sm-19', title:'1 Samuel 28: Saul e a necromante de En-Dor', ref:'1Sm 28',
 scenes:[
  {place:'O Senhor não respondeu', ref:'1Sm 28:3-7', bg:'mispe', cue:'luto', flags:{noite:true, gente:[{...SAUL, x:200}]},
   hot:[{n:'silencio',x:300,y:240,label:'Nem por sonhos, nem por Urim'}], beats:[
    {nar:'Já Samuel era morto, e Saul tinha desterrado da terra os adivinhos. Vendo Saul o arraial dos filisteus, temeu, e estremeceu muito o seu coração.', ref:'1Sm 28:3,5'},
    {nar:'E perguntou Saul ao Senhor, porém o Senhor lhe não respondeu, nem por sonhos, nem por Urim, nem por profetas.', ref:'1Sm 28:6'},
    {game:'lacuna', w:'profetas', ops:['reis','juízes']},
    {who:'Saul', t:'Buscai-me uma mulher que tenha o espírito de feiticeira, para que vá a ela e consulte por ela.', ref:'1Sm 28:7'},
    {game:'texto', q:'O que Saul fez quando Deus silenciou?', ops:['Buscou uma médium, o que a lei proibia','Arrependeu-se e jejuou','Chamou Davi'], ref:'1Sm 28:7; Dt 18:10-12', tip:'Ele mesmo tinha expulsado os adivinhos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'En-Dor, de noite', ref:'1Sm 28:8-14', bg:'luto', cue:'luto', flags:{gente:[{...SAUL, x:150},{id:'necromante',nm:'A necromante',k:'old',r:'laE',x:240}]},
   hot:[{n:'endor',x:300,y:240,label:'A mulher gritou'}], beats:[
    {nar:'Saul se disfarçou e foi de noite a En-Dor e disse: faze-me subir a Samuel. Vendo, pois, a mulher a Samuel, gritou com alta voz.', kid:'Saul se disfarçou e foi de noite a En-Dor, pedir à mulher que chamasse Samuel. A mulher se assustou e gritou.', ref:'1Sm 28:8-12'},
    {game:'lacuna', w:'gritou', ops:['riu','cantou']},
    {game:'texto', q:'Por que a mulher gritou?', ops:['Aconteceu algo que ela não esperava','Viu Saul armado','Viu um filisteu'], ref:'1Sm 28:12', tip:'O susto dela é a pista.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Amanhã estarás comigo', ref:'1Sm 28:15-25', bg:'luto', cue:'luto', flags:{gente:[{...SAUL, x:200}]},
   hot:[{n:'juizo',x:300,y:240,label:'Deus se desviou de mim'}], beats:[
    {who:'Saul', t:'Mui angustiado estou, porque os filisteus guerreiam contra mim, e Deus se tem desviado de mim e não me responde mais.', ref:'1Sm 28:15'},
    {who:'Samuel', t:'Por que, pois, a mim me perguntas, visto que o Senhor te tem desamparado? Porquanto não deste ouvidos à voz do Senhor, nem executaste o fervor da sua ira contra Amaleque, por isso, o Senhor te fez hoje isto.', ref:'1Sm 28:16,18'},
    {game:'lacuna', w:'Amaleque', ops:['Moabe','Edom']},
    {nar:'E, imediatamente, caiu Saul estendido por terra, e grandemente temeu por causa daquelas palavras de Samuel.', ref:'1Sm 28:20'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Samuel já morrera','Saul vê os filisteus e treme','O Senhor não responde','Saul busca a mulher de En-Dor','A mulher grita','Saul cai por terra'], ref:'1Sm 28', done:'Quem rejeita a palavra de Deus acaba ouvindo, por fim, só o juízo que desprezou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Deus se tem desviado de mim e não me responde mais', ref:'1Sm 28:15'}
  ]}
 ],
 notes:{
  silencio:{tipo:'teo', t:'Nem por sonhos, nem por Urim', p:['Os filisteus acamparam em Suném, no vale de Jezreel, e Israel no Gilboa (1Sm 28:4). Saul tremia (1Sm 28:5). Ele tinha matado os sacerdotes de Nobe e perseguido o profeta: agora Deus não respondia (1Sm 28:6).','A lei proibia consultar médiuns e os mortos (Lv 19:31; Dt 18:10-12), e o próprio Saul os havia expulsado (1Sm 28:3). Henry nota que ele pediu que a mulher fizesse subir alguém dos mortos, o que era expressamente proibido.'], src:'Lv 19:31; 20:6,27; Dt 18:10-12; 1Sm 28:3-7; Is 8:19-20; Matthew Henry, Comentário sobre 1 Samuel 28.'},
  endor:{tipo:'teo', t:'A mulher gritou', p:['O texto chama a figura de Samuel e lhe dá uma mensagem verdadeira, que se cumpriu (1Sm 28:12-19). Henry diz que a surpresa e o terror da mulher mostram que foi uma aparição incomum e inesperada.','Muitos estudiosos fiéis entendem que Deus, de forma excepcional, permitiu que Samuel aparecesse para anunciar o juízo; outros entendem que foi um engano espiritual. Em qualquer leitura, a Bíblia não aprova a consulta: Saul morreu também por ter consultado uma necromante (1Cr 10:13-14).'], src:'1Sm 28:8-19; 1Cr 10:13-14; Lc 16:27-31; Matthew Henry, Comentário sobre 1 Samuel 28.'},
  juizo:{tipo:'teo', t:'Deus se desviou de mim', p:['A mensagem repetiu o que Samuel dissera em vida: o reino rasgado e dado a Davi, por causa da desobediência em Amaleque (1Sm 15:28; 28:17-18). E acrescentou: amanhã tu e os teus filhos estareis comigo (1Sm 28:19).','Saul caiu por terra sem forças; não comera nada aquele dia e noite (1Sm 28:20). A mulher e os servos o obrigaram a comer, e ele saiu pela noite para a última batalha (1Sm 28:21-25).'], src:'1Sm 15:26-28; 28:15-25; Hb 3:15.'}
 },
 endTitle:'Deus não respondia', endText:'Samuel já tinha morrido. Diante do enorme arraial filisteu, Saul tremeu e perguntou ao Senhor, mas Deus não respondeu. Então fez o que a lei proibia e o que ele mesmo tinha proibido: disfarçado, foi de noite a uma necromante em En-Dor. A mulher gritou de espanto. A palavra que Saul ouviu foi a mesma que desprezara: o reino foi dado a Davi, porque não obedeceste em Amaleque; amanhã tu e teus filhos estareis comigo. Saul caiu por terra.',
 events:[['Samuel já morrera','1Sm 28:3'],['Saul treme','1Sm 28:5'],['O Senhor não responde','1Sm 28:6'],['A mulher de En-Dor','1Sm 28:7'],['A mulher grita','1Sm 28:12'],['Saul cai por terra','1Sm 28:20']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Se hoje ouvirdes a sua voz, não endureçais o vosso coração.','Hb 3:15'],['Têm Moisés e os Profetas; ouçam-nos.','Lc 16:29'],['Nem a morte, nem a vida... nos poderá separar do amor de Deus, que está em Cristo Jesus.','Rm 8:38-39']]},
 promessa:{t:'Deus fala hoje pela sua Palavra a quem quer ouvir', ref:'Hb 3:15; Lc 16:29'},
 versiculo:{v:'Deus se tem desviado de mim e não me responde mais', ref:'1Sm 28:15'},
 conversa:['Por que Saul tremia? (1Sm 28:5)','O que Saul procurou quando Deus silenciou? (1Sm 28:7)','O que Saul ouviu? (1Sm 28:17-19)'],
 read:'Leiam 1 Samuel 28:5-7,15-18 e Hebreus 3:15. Perguntem: estou ouvindo a voz de Deus enquanto ele fala?',
 estudo:{
  leitura:'Levítico 19:31; Deuteronômio 18:9-14; 1 Samuel 28; 1 Crônicas 10:13-14; Isaías 8:19-20; Lucas 16:27-31',
  interpretar:[
   {q:'Por que Deus não respondia a Saul?',
    ops:['Saul rejeitara a palavra de Deus muitas vezes e não se arrependia','Deus só falava por meio de Samuel, e Samuel já tinha morrido havia tempo','Saul não sabia as palavras certas para consultar o Urim e os profetas'],
    com:'Porquanto não deste ouvidos à voz do Senhor (1Sm 28:18; 15:23).', refs:'1Sm 15:23; 28:6,15-18; Pv 1:24-28'},
   {q:'O que a Bíblia diz sobre consultar os mortos?',
    com:'Que é abominação ao Senhor e proibido ao seu povo (Dt 18:10-12). Quem quer ouvir a Deus deve buscar a lei e o testemunho (Is 8:19-20).', refs:'Dt 18:10-12; Is 8:19-20; 1Cr 10:13-14'},
   {q:'O que a mensagem final mostra?',
    ops:['Que a palavra de Deus se cumpre, mesmo a de juízo','Que os mortos sabem mais do que os profetas vivos','Que Saul ainda podia escapar se fugisse à noite'],
    com:'O Senhor fez como pela minha boca te disse (1Sm 28:17).', refs:'1Sm 15:28; 28:17-19; 31:6'}
  ],
  comparar:{t:'quando Deus se cala', passagens:[
    {ref:'1Sm 28:6', t:'O Senhor lhe não respondeu, nem por sonhos, nem por Urim, nem por profetas.'},
    {ref:'Am 8:11', t:'Enviarei fome sobre a terra... de ouvir as palavras do Senhor.'},
    {ref:'Hb 1:1-2', t:'Havendo Deus, antigamente, falado muitas vezes... a nós falou-nos, nestes últimos dias, pelo Filho.'}],
   q:'O que essas passagens mostram?',
   com:'O silêncio de Deus é juízo para quem rejeita a palavra; mas em Cristo Deus falou de forma definitiva.'},
  cristo:'Saul buscou uma voz dos mortos porque rejeitou a voz de Deus enquanto ela falava. Deus nos deu algo infinitamente melhor: falou pelo Filho (Hb 1:2), e o próprio Cristo voltou dos mortos, não por magia, mas pela ressurreição. Quem está nele não precisa temer a morte nem buscar os mortos: nada nos separa do amor de Deus (Rm 8:38-39).',
  aplicar:['Há algum "En-Dor" (horóscopo, superstição, simpatia) que você precisa abandonar?','Separe tempo hoje para ouvir a voz de Deus na Bíblia.']
 }});

/* ===================== 1Sm 29–30 ===================== */
CAPS.push({...ERA, id:'sm-20', title:'1 Samuel 29–30: Ziclague, Davi se esforçou no Senhor', ref:'1Sm 29–30',
 scenes:[
  {place:'Ziclague queimada', ref:'1Sm 29:1 – 30:6', bg:'gibeom', cue:'luto', flags:{fumaca:true, gente:[{...DAVIH, x:150},...HOMENS]},
   hot:[{n:'ziclague',x:300,y:240,label:'Até não haver mais forças'}], beats:[
    {nar:'Os príncipes filisteus não quiseram Davi na batalha, e ele voltou. Ao terceiro dia, chegaram a Ziclague: os amalequitas tinham queimado a cidade e levado cativas as mulheres e os filhos. Davi e o povo choraram até não haver neles mais forças para chorar.', ref:'1Sm 29:4 – 30:4'},
    {game:'lacuna', w:'chorar', ops:['lutar','correr']},
    {nar:'Davi muito se angustiou, porque o povo falava de apedrejá-lo; porém Davi se esforçou no Senhor, seu Deus.', ref:'1Sm 30:6'},
    {game:'texto', q:'O que Davi fez quando até os seus homens se voltaram contra ele?', ops:['Esforçou-se no Senhor, seu Deus','Fugiu sozinho','Culpou Aquis'], ref:'1Sm 30:6', tip:'Sem Jônatas e sem Samuel: só Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Persegue-os', ref:'1Sm 30:7-20', bg:'deserto', cue:'abraao', flags:{gente:[{...DAVIH, x:150},{id:'abiatar',nm:'Abiatar',r:'laC',x:230}]},
   hot:[{n:'egipcio',x:300,y:240,label:'O egípcio abandonado'}], beats:[
    {nar:'Davi pediu o éfode a Abiatar e consultou ao Senhor: perseguirei eu esta tropa? E o Senhor lhe disse:', ref:'1Sm 30:7-8'},
    {who:'O Senhor', t:'Persegue-os, porque, de certo, os alcançarás e tudo libertarás.', ref:'1Sm 30:8'},
    {game:'lacuna', w:'libertarás', ops:['perderás','julgarás']},
    {nar:'Acharam no campo um egípcio, servo de um amalequita, abandonado doente havia três dias; deram-lhe pão e água, e ele os guiou. E Davi recobrou tudo; não lhes faltou coisa alguma, pequena nem grande.', ref:'1Sm 30:11-19'},
    {game:'texto', q:'Quem guiou Davi até os amalequitas?', ops:['Um egípcio abandonado que eles alimentaram','Um anjo','Um filisteu'], ref:'1Sm 30:11-15', tip:'A misericórdia abriu o caminho.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Igualmente repartirão', ref:'1Sm 30:21-31', bg:'deserto', cue:'alianca', flags:{gente:[{...DAVIH, x:160},...HOMENS]},
   hot:[{n:'despojo',x:300,y:240,label:'Os que ficam com a bagagem'}], beats:[
    {nar:'Alguns homens maus não queriam dividir o despojo com os duzentos que, cansados, tinham ficado no ribeiro de Besor. Davi disse:', ref:'1Sm 30:21-23'},
    {who:'Davi', t:'Qual é a parte dos que descem à peleja, tal será também a parte dos que ficam com a bagagem; igualmente repartirão.', ref:'1Sm 30:24'},
    {game:'lacuna', w:'bagagem', ops:['tenda','espada']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Os filisteus dispensam Davi','Ziclague queimada','O povo quer apedrejar Davi','Davi se esforça no Senhor','Persegue-os e tudo libertarás','Igualmente repartirão'], ref:'1Sm 29–30', done:'No fundo do poço, Davi voltou a consultar o Senhor; e na vitória, foi generoso com os fracos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Davi se esforçou no Senhor, seu Deus', ref:'1Sm 30:6'}
  ]}
 ],
 notes:{
  ziclague:{tipo:'teo', t:'Até não haver mais forças', p:['Davi marchou com Aquis contra Israel, mas os príncipes filisteus desconfiaram e o mandaram embora (1Sm 29:3-11). Deus o livrou, por meio dos inimigos, de lutar contra o próprio povo.','Ao voltar, Ziclague estava queimada e as famílias levadas (1Sm 30:1-3). O povo quis apedrejá-lo. Henry destaca a frase: Davi se esforçou no Senhor, seu Deus (1Sm 30:6). Não havia mais Jônatas nem Samuel: só Deus.'], src:'1Sm 29; 30:1-6; Sl 42:11; Hc 3:17-19; Matthew Henry, Comentário sobre 1 Samuel 30.'},
  egipcio:{tipo:'hist', t:'O egípcio abandonado', p:['Em Ziclague, Davi agia por conta própria; agora voltou a consultar o Senhor pelo éfode, com Abiatar (1Sm 30:7-8). A resposta foi clara: tudo libertarás.','Um escravo egípcio, deixado para morrer pelo seu senhor amalequita, recebeu pão, figos e água, e guiou Davi ao acampamento (1Sm 30:11-16). Davi recuperou todas as pessoas e os bens, e ainda tomou o despojo deles (1Sm 30:18-20).'], src:'1Sm 30:7-20; Pv 25:21.'},
  despojo:{tipo:'teo', t:'Os que ficam com a bagagem', p:['Duzentos homens, exaustos, ficaram no ribeiro de Besor (1Sm 30:9-10,21). Homens maus não queriam dividir com eles. Henry diz que, ao repartir o despojo, Davi foi justo e bondoso.','Davi declarou: a parte dos que vão à batalha é a mesma dos que ficam com a bagagem, porque a vitória foi do Senhor (1Sm 30:23-25). Virou lei em Israel. Ainda enviou presentes aos anciãos de Judá (1Sm 30:26-31).'], src:'Nm 31:27; 1Sm 30:21-31; 1Co 12:21-26; Matthew Henry, Comentário sobre 1 Samuel 30.'}
 },
 endTitle:'Esforçou-se no Senhor', endText:'Os filisteus não quiseram Davi na batalha contra Israel, e ele voltou a Ziclague. A cidade estava queimada, e as famílias levadas pelos amalequitas. Todos choraram até perder as forças, e os homens quiseram apedrejar Davi. Mas Davi se esforçou no Senhor, seu Deus. Consultou ao Senhor, que disse: persegue-os, tudo libertarás. Guiado por um egípcio abandonado que eles socorreram, Davi recuperou tudo. E mandou dividir o despojo igualmente, também com os que ficaram cansados.',
 events:[['Os filisteus dispensam Davi','1Sm 29:7'],['Ziclague queimada','1Sm 30:1'],['Davi se esforça no Senhor','1Sm 30:6'],['Persegue-os','1Sm 30:8'],['O egípcio abandonado','1Sm 30:11'],['Igualmente repartirão','1Sm 30:24']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Fortalecei-vos no Senhor e na força do seu poder.','Ef 6:10'],['Antes, os membros do corpo que parecem ser os mais fracos são necessários.','1Co 12:22'],['Em todas estas coisas somos mais do que vencedores, por aquele que nos amou.','Rm 8:37']]},
 promessa:{t:'Quem se esforça no Senhor recebe direção e força', ref:'1Sm 30:6-8'},
 versiculo:{v:'Davi se esforçou no Senhor, seu Deus', ref:'1Sm 30:6'},
 conversa:['O que aconteceu com Ziclague? (1Sm 30:1)','O que Davi fez quando quiseram apedrejá-lo? (1Sm 30:6)','Como Davi dividiu o despojo? (1Sm 30:24)'],
 read:'Leiam 1 Samuel 30:1-8 e Efésios 6:10. Perguntem: quando tudo desaba, onde eu busco força?',
 estudo:{
  leitura:'1 Samuel 29–30; Salmo 42; Habacuque 3:17-19; 1 Coríntios 12:21-26; Efésios 6:10',
  interpretar:[
   {q:'O que mudou em Davi em 1Sm 30?',
    ops:['Voltou a buscar o Senhor e a consultá-lo','Decidiu ficar para sempre com os filisteus','Entregou o comando dos homens a Abiatar'],
    com:'Davi se esforçou no Senhor (1Sm 30:6) e consultou ao Senhor (1Sm 30:8). Diferente de 1Sm 27:1.', refs:'1Sm 27:1; 30:6-8'},
   {q:'Por que o egípcio é importante?',
    com:'A bondade com um estranho abandonado abriu o caminho para a vitória. Deus usa os pequenos (1Sm 30:11-16).', refs:'1Sm 30:11-16; Pv 25:21'},
   {q:'Por que dividir igual com quem ficou?',
    ops:['Porque a vitória foi do Senhor, não da força deles','Porque os que ficaram ameaçaram ir embora com tudo','Porque o despojo era pouco e ninguém o queria'],
    com:'Não fareis assim do que nos deu o Senhor (1Sm 30:23).', refs:'1Sm 30:23-25'}
  ],
  comparar:{t:'força no Senhor', passagens:[
    {ref:'1Sm 30:6', t:'Porém Davi se esforçou no Senhor, seu Deus.'},
    {ref:'Hc 3:18', t:'Todavia, eu me alegrarei no Senhor.'},
    {ref:'Ef 6:10', t:'Fortalecei-vos no Senhor e na força do seu poder.'}],
   q:'O que essas passagens mostram?',
   com:'Quando tudo falta, o crente busca força no próprio Senhor.'},
  cristo:'Davi recuperou tudo o que o inimigo roubou e dividiu a vitória com os cansados que não lutaram. Jesus, o Filho de Davi, venceu sozinho e reparte a vitória com todos os seus, até os mais fracos (Ef 4:8; Rm 8:37). Nele, os que "ficaram com a bagagem" recebem a mesma herança.',
  aplicar:['Escreva uma situação em que você precisa "se esforçar no Senhor" hoje.','Inclua alguém "que ficou para trás" numa alegria ou vitória sua.']
 }});

/* ===================== 1Sm 31 ===================== */
CAPS.push({...ERA, id:'sm-21', title:'1 Samuel 31: a morte de Saul no Gilboa', ref:'1Sm 31',
 scenes:[
  {place:'O monte Gilboa', ref:'1Sm 31:1-6', bg:'tabor', cue:'luto', flags:{gente:[{...SAUL, x:200}]},
   hot:[{n:'gilboa',x:300,y:240,label:'Naquele mesmo dia'}], beats:[
    {nar:'Os filisteus pelejaram contra Israel, e os homens de Israel fugiram e caíram mortos no monte Gilboa. Os filisteus feriram a Jônatas, a Abinadabe e a Malquisua, filhos de Saul.', ref:'1Sm 31:1-2'},
    {nar:'E a peleja se agravou contra Saul, e os flecheiros o alcançaram, e muito temeu. Assim, faleceu Saul, e seus três filhos, e o seu pajem de armas, e também todos os seus homens naquele mesmo dia juntamente.', kid:'A batalha ficou muito dura contra Saul; ele foi ferido pelos flecheiros. Assim, morreram Saul e os seus três filhos naquele mesmo dia.', ref:'1Sm 31:3-6'},
    {game:'lacuna', w:'filhos', ops:['reis','servos']},
    {game:'texto', q:'Quem morreu com Saul?', ops:['Três filhos, entre eles Jônatas','Davi','Samuel'], ref:'1Sm 31:2,6', tip:'O amigo de Davi caiu com o pai.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O muro de Bete-Seã', ref:'1Sm 31:7-10', bg:'jerico', cue:'luto', flags:{gente:[{id:'filisteu',nm:'Filisteu',r:'laD',x:200}]},
   hot:[{n:'betesea',x:300,y:240,label:'Na casa de Astarote'}], beats:[
    {nar:'No dia seguinte, os filisteus acharam Saul e os seus filhos caídos no Gilboa. Puseram as suas armas na casa de Astarote e penduraram o seu corpo no muro de Bete-Seã.', kid:'No dia seguinte, os filisteus acharam Saul e os seus filhos e levaram as suas armas para a casa de Astarote, o templo dos seus deuses, para zombar de Israel.', ref:'1Sm 31:8-10'},
    {game:'lacuna', w:'Astarote', ops:['Dagom','Baal']},
    {game:'texto', q:'O que os filisteus fizeram com as armas de Saul?', ops:['Levaram ao templo de Astarote como troféu','Devolveram a Israel','Enterraram'], ref:'1Sm 31:10', tip:'Como fizeram com a arca.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os homens de Jabes', ref:'1Sm 31:11-13', bg:'mispe', cue:'alianca', flags:{noite:true, gente:POVO},
   hot:[{n:'jabes',x:300,y:240,label:'Andaram toda a noite'}], beats:[
    {nar:'Ouvindo os moradores de Jabes-Gileade o que os filisteus fizeram a Saul, todos os homens valentes se levantaram, e caminharam toda a noite, e tiraram os corpos de Saul e de seus filhos, e os sepultaram debaixo dum arvoredo em Jabes, e jejuaram sete dias.', ref:'1Sm 31:11-13'},
    {game:'lacuna', w:'noite', ops:['semana','manhã']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Os filisteus atacam no Gilboa','Jônatas e os irmãos caem','Saul é ferido pelos flecheiros','Saul e os filhos morrem no mesmo dia','As armas no templo de Astarote','Jabes-Gileade sepulta Saul'], ref:'1Sm 31', done:'Saul começou salvando Jabes (1Sm 11) e terminou sepultado pela gratidão de Jabes. O reino passaria a Davi.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Assim, faleceu Saul, e seus três filhos... naquele mesmo dia juntamente', ref:'1Sm 31:6'}
  ]}
 ],
 notes:{
  gilboa:{tipo:'hist', t:'Naquele mesmo dia', p:['O monte Gilboa fica junto ao vale de Jezreel, onde os carros filisteus tinham vantagem (1Sm 29:1; 31:1). Israel fugiu, e caíram Jônatas e os irmãos (1Sm 31:2).','Ferido pelos flecheiros e cercado, Saul tirou a própria vida para não ser capturado (1Sm 31:3-5). Crônicas resume a causa: morreu pela transgressão que cometeu contra o Senhor e por ter consultado uma necromante (1Cr 10:13-14). Se você estiver passando por um momento de desespero, procure ajuda: ninguém precisa enfrentar a escuridão sozinho.'], src:'1Sm 28:19; 31:1-6; 1Cr 10:1-14.'},
  betesea:{tipo:'hist', t:'Na casa de Astarote', p:['Os filisteus cortaram a cabeça de Saul, levaram a notícia aos templos dos seus deuses e puseram as armas na casa de Astarote (1Sm 31:9-10; 1Cr 10:10). Era a vitória dos ídolos sobre o rei que rejeitara a Deus.','Bete-Seã (Tel Beit She\'an) era uma fortaleza no vale do Jordão; as escavações mostram templos e uma presença filisteia e egípcia nessa época.'], src:'1Sm 31:7-10; 1Cr 10:8-10.'},
  jabes:{tipo:'teo', t:'Andaram toda a noite', p:['Jabes-Gileade não esqueceu que Saul a salvara de Naás no começo do reinado (1Sm 11). Os valentes caminharam a noite toda, tiraram os corpos do muro e os sepultaram com honra, jejuando sete dias (1Sm 31:11-13).','Davi abençoaria Jabes por essa bondade (2Sm 2:4-7). O livro termina com a casa de Saul caída, mas a promessa de Deus de pé: o reino estava pronto para o homem segundo o seu coração.'], src:'1Sm 11:1-11; 31:11-13; 2Sm 2:4-7.'}
 },
 endTitle:'O fim de Saul', endText:'Os filisteus atacaram Israel no monte Gilboa. Israel fugiu, e caíram Jônatas e os seus irmãos. Saul foi ferido pelos flecheiros e morreu, com os três filhos, naquele mesmo dia, como fora anunciado. No dia seguinte, os filisteus levaram as suas armas ao templo de Astarote e expuseram o corpo no muro de Bete-Seã. Mas os homens de Jabes-Gileade, que Saul salvara no começo do reino, andaram a noite inteira, resgataram os corpos e os sepultaram com honra.',
 events:[['A batalha no Gilboa','1Sm 31:1'],['Caem Jônatas e os irmãos','1Sm 31:2'],['Os flecheiros alcançam Saul','1Sm 31:3'],['Naquele mesmo dia','1Sm 31:6'],['As armas na casa de Astarote','1Sm 31:10'],['Jabes sepulta Saul','1Sm 31:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E, quando o pediram, Deus lhes deu Saul... E, tirado este, levantou-lhes como rei a Davi.','At 13:21-22'],['Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.','Mt 11:28'],['Aquele, pois, que cuida estar em pé, olhe não caia.','1Co 10:12']]},
 promessa:{t:'Deus cumpre a sua palavra e prepara o Rei segundo o seu coração', ref:'1Sm 28:17; At 13:22'},
 versiculo:{v:'Assim, faleceu Saul, e seus três filhos... naquele mesmo dia juntamente', ref:'1Sm 31:6'},
 conversa:['Onde foi a última batalha de Saul? (1Sm 31:1)','Quem morreu com ele? (1Sm 31:2)','Quem sepultou Saul? (1Sm 31:11-13)'],
 read:'Leiam 1 Samuel 31 e Atos 13:21-23. Perguntem: o que aprendemos com a vida inteira de Saul?',
 estudo:{
  leitura:'1 Samuel 11; 15; 28; 31; 1 Crônicas 10:13-14; Atos 13:21-23; 1 Coríntios 10:12',
  interpretar:[
   {q:'Por que Saul caiu, segundo a Bíblia?',
    ops:['Pela transgressão contra o Senhor e por consultar uma necromante','Pela falta de soldados e por não ter ouvido o conselho dos filisteus','Por uma traição de Davi, que lutou naquele dia ao lado dos filisteus'],
    com:'Morreu pela transgressão que cometeu contra o Senhor... e porque buscou a adivinhadora (1Cr 10:13).', refs:'1Sm 15:23; 28:7; 1Cr 10:13-14'},
   {q:'Como o começo e o fim de Saul se ligam?',
    com:'Ele começou humilde e salvando Jabes (1Sm 9:21; 11), e terminou desobediente, mas sepultado pela gratidão de Jabes (1Sm 31:11-13).', refs:'1Sm 9:21; 11; 15:17; 31:11-13'},
   {q:'O que a morte de Jônatas ensina?',
    ops:['Que os fiéis às vezes sofrem pelas escolhas de outros, mas Deus os honra','Que quem é fiel a Deus nunca sofre por causa do erro de outras pessoas','Que Jônatas foi castigado por ter sido amigo de Davi contra a vontade de Deus'],
    com:'Jônatas morreu ao lado do pai; Davi o lamentaria e cuidaria do seu filho (2Sm 1:25-26; 9).', refs:'1Sm 31:2; 2Sm 1:25-26; 9:1-7'}
  ],
  comparar:{t:'o rei pedido e o rei escolhido', passagens:[
    {ref:'1Sm 8:5', t:'Constitui-nos, pois, agora um rei sobre nós... como o têm todas as nações.'},
    {ref:'1Sm 13:14', t:'O Senhor tem buscado para si um homem segundo o seu coração.'},
    {ref:'At 13:23', t:'Da descendência deste, conforme a promessa, levantou Deus a Israel o Salvador, que é Jesus.'}],
   q:'O que essas passagens mostram?',
   com:'O rei que o povo pediu caiu; o Rei que Deus escolheu levou ao Salvador.'},
  cristo:'1 Samuel termina com o rei que o povo pediu morto no Gilboa. Mas Deus não terminou: da casa de Davi, o homem segundo o seu coração, levantou o Salvador, Jesus (At 13:22-23). O primeiro rei caiu pela desobediência; o Rei verdadeiro foi obediente até a morte e venceu a morte para sempre (Fp 2:8-9).',
  aplicar:['O que a vida de Saul alerta sobre o seu próprio coração?','Se você estiver num momento de desespero, fale hoje com alguém de confiança e com Deus.']
 }});

})();

/* ===================== Revisão: 1 Samuel ===================== */
(function(){
const SAMV = {id:'samuel', nm:'Samuel', k:'old', r:'laA'}, SAUL = {id:'saul', nm:'Saul', s:1.12, r:'laB'}, DAVI = {id:'davi', nm:'Davi', s:.85, b:false, r:'laE'};
const ANA = {id:'ana', nm:'Ana', k:'woman', r:'laE'};
CAPS.push({era:'reino', eraName:'O reino: Samuel, Saul e Davi', id:'sm-revisao', title:'Revisão: 1 Samuel, de Ana a Saul', ref:'1Sm 1 – 31',
 scenes:[
  {place:'O profeta e o rei pedido', ref:'1Sm 1 – 15', bg:'santuario', cue:'alianca', flags:{candelabro:true, gente:[{...ANA, x:130},{...SAMV, x:210},{...SAUL, x:290}]},
   hot:[{n:'rei-pedido',x:300,y:240,label:'Como as nações'}], beats:[
    {nar:'Deus ouviu a oração de Ana e deu Samuel, o profeta que falou a Israel quando a palavra do Senhor era rara. O povo, porém, pediu um rei como o das nações, e Deus lhes deu Saul.', ref:'1Sm 1:20; 3:19-21; 8:5; 10:1'},
    {game:'rota', map:'canaa', at:'silo', stops:['belem','moabe'], prompt:'Lembre o caminho do livro: de Siló, onde Ana orou, a Belém, onde Davi foi ungido, e a Moabe, onde Davi abrigou os pais na fuga de Saul.', ref:'1Sm 1 – 31',
     legs:['Depois do rei pedido, Deus escolheu o filho de Jessé.'], refs:['1Sm 16:1','1Sm 22:3-4'], tips:['A cidade de Jessé.','A terra de Rute, bisavó de Davi.'],
     done:'Siló, Belém e Moabe: de uma mulher orando ao ungido perseguido.'},
    {nar:'Saul começou humilde, mas não esperou Samuel em Gilgal e poupou o melhor de Amaleque. Samuel disse: o obedecer é melhor do que o sacrificar.', ref:'1Sm 13:13; 15:22'},
    {game:'classificar', prompt:'Isto mostra o caminho de Saul ou o de Davi?', cats:['Saul','Davi'], ref:'1Sm 9 – 31', done:'Saul olhava para o povo e para si; Davi, mesmo falhando, voltava ao Senhor.', items:[
      {t:'Forcei-me e ofereci holocausto', c:'Saul', ref:'1Sm 13:12'},
      {t:'Pouparam o melhor das ovelhas', c:'Saul', ref:'1Sm 15:9'},
      {t:'Buscou uma mulher em En-Dor', c:'Saul', ref:'1Sm 28:7'},
      {t:'Eu vou a ti em nome do Senhor', c:'Davi', ref:'1Sm 17:45'},
      {t:'Não tocarei no ungido do Senhor', c:'Davi', ref:'1Sm 24:6'},
      {t:'Esforçou-se no Senhor, seu Deus', c:'Davi', ref:'1Sm 30:6'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O rei segundo o coração de Deus', ref:'1Sm 16 – 31', bg:'cevada', cue:'abraao', flags:{belem:true, gente:[{...SAMV, x:160},{...DAVI, x:240}]},
   hot:[{n:'coracao-rei',x:300,y:240,label:'O Senhor olha o coração'}], beats:[
    {nar:'Deus mandou Samuel a Belém e ungiu o menor dos filhos de Jessé, porque o Senhor olha para o coração. Davi venceu Golias, foi perseguido por Saul e o poupou duas vezes; Saul caiu no Gilboa.', ref:'1Sm 16:7,13; 17:50; 24:6; 31:6'},
    {game:'quem', ops:['Ana','Samuel','Saul','Davi','Jônatas'], ref:'1Sm', done:'Uma mãe que orou, um profeta que ouviu, um rei que desobedeceu, um pastor ungido e um amigo fiel.', items:[
      {t:'Não há santo como é o Senhor.', who:'Ana', ref:'1Sm 2:2'},
      {t:'Fala, porque o teu servo ouve.', who:'Samuel', ref:'1Sm 3:10'},
      {t:'Executei a palavra do Senhor.', who:'Saul', ref:'1Sm 15:13'},
      {t:'O Senhor me livrou da mão do leão e da do urso.', who:'Davi', ref:'1Sm 17:37'},
      {t:'Tu reinarás sobre Israel, e eu serei contigo o segundo.', who:'Jônatas', ref:'1Sm 23:17'}]},
    {nar:'Quando tudo desabou em Ziclague e o povo falava de apedrejá-lo, Davi se esforçou no Senhor, seu Deus. E os homens de Jabes, que Saul salvara no começo, deram-lhe sepultura no fim.', ref:'1Sm 30:6; 31:11-13'},
    {game:'ordem', prompt:'Ponha a história em ordem.', items:['Ana ora em Siló','A arca é tomada','Ebenézer','Saul é ungido','Davi vence Golias','Saul morre no Gilboa'], ref:'1Sm 1 – 31', done:'De Siló ao Gilboa: Deus cumpriu cada palavra e preparou o seu rei.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O homem vê o que está diante dos olhos, porém o Senhor olha para o coração', ref:'1Sm 16:7'}
  ]}
 ],
 notes:{
  'rei-pedido':{tipo:'teo', t:'Como as nações', p:['1 Samuel começa com uma mulher estéril que ora e termina com um rei morto num monte. No meio, Deus fala por Samuel quando a palavra era rara, e o povo pede um rei para ser como as nações (1Sm 3:1; 8:5,20).','Saul teve tudo para dar certo: foi ungido, recebeu outro coração e o Espírito (1Sm 10:6-9). Caiu porque não ouviu a palavra do Senhor (1Sm 15:23). O livro ensina que o problema de Israel não era a falta de um rei, mas a falta de obediência.'], src:'1Sm 1:1 – 15:35; Os 13:11.'},
  'coracao-rei':{tipo:'teo', t:'O Senhor olha o coração', p:['Deus escolheu Davi, o menor, que estava com as ovelhas (1Sm 16:11-13). Ele venceu em nome do Senhor, poupou o seu perseguidor e, quando tudo desabou em Ziclague, esforçou-se no Senhor (1Sm 17:45; 24:6; 30:6).','Davi não era perfeito: mentiu em Nobe e foi viver entre os filisteus (1Sm 21:2; 27:1). Mas voltava a buscar a Deus. O livro termina deixando o trono vazio e o leitor esperando o rei segundo o coração de Deus, que aponta para o Filho de Davi.'], src:'1Sm 16 – 31; At 13:22-23.'}
 },
 endTitle:'De Ana a Saul', endText:'Deus ouviu Ana e deu Samuel, o profeta que falou quando a palavra era rara. O povo pediu um rei como as nações e recebeu Saul, que começou bem, mas não obedeceu. Deus então escolheu Davi, o menor, porque olha o coração. Davi venceu Golias em nome do Senhor, poupou Saul e se fortaleceu em Deus nas piores horas. Saul caiu no Gilboa, e o trono ficou pronto para o rei escolhido por Deus.',
 events:[['Ana ora em Siló','1Sm 1:10'],['Fala, que o teu servo ouve','1Sm 3:10'],['Dá-nos um rei','1Sm 8:5'],['Obedecer é melhor','1Sm 15:22'],['Davi ungido em Belém','1Sm 16:13'],['Saul cai no Gilboa','1Sm 31:6']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Achei a Davi, filho de Jessé, varão conforme o meu coração.','At 13:22'],['Da descendência deste... levantou Deus a Israel o Salvador, que é Jesus.','At 13:23'],['Depôs dos tronos os poderosos e elevou os humildes.','Lc 1:52']]},
 promessa:{t:'Deus levanta o rei segundo o seu coração', ref:'1Sm 13:14; At 13:22-23'},
 versiculo:{v:'O homem vê o que está diante dos olhos, porém o Senhor olha para o coração', ref:'1Sm 16:7'},
 conversa:['Como começa e como termina 1 Samuel? (1Sm 1:10; 31:6)','Por que Saul perdeu o reino? (1Sm 15:23)','Por que Deus escolheu Davi? (1Sm 16:7)'],
 read:'Leiam 1 Samuel 2:1-10, 15:22-23 e 16:7. Perguntem: o que este livro ensina sobre o coração que Deus procura?',
 estudo:{
  leitura:'1 Samuel 2:1-10; 8:4-9; 15:22-23; 16:1-13; 17:45-47; 30:6; Lucas 1:46-55; Atos 13:21-23',
  interpretar:[
   {q:'Qual é a grande diferença entre Saul e Davi?',
    ops:['Saul não se submetia à palavra de Deus; Davi, mesmo falhando, voltava ao Senhor','Saul era fraco e sem coragem na guerra; Davi nunca perdeu uma batalha nem cometeu pecado','Saul foi escolhido pelo povo sem que Deus soubesse; Davi foi escolhido por Samuel sozinho'],
    com:'Rejeitaste a palavra do Senhor (1Sm 15:23); Davi se esforçou no Senhor (1Sm 30:6).', refs:'1Sm 15:23; 24:6; 30:6'},
   {q:'Como o cântico de Ana resume o livro?',
    com:'O Senhor abaixa e exalta (1Sm 2:7-8): Eli e Saul caíram; Samuel e Davi, que eram pequenos, foram levantados. E Ana já falava do "ungido" do Senhor (1Sm 2:10).', refs:'1Sm 2:1-10'},
   {q:'Para onde 1 Samuel aponta?',
    ops:['Para o Rei ungido da casa de Davi, Jesus','Para a volta da casa de Saul ao trono de Israel','Para a vitória final dos filisteus em Gilboa'],
    com:'Da descendência deste... levantou Deus a Israel o Salvador, que é Jesus (At 13:23).', refs:'1Sm 2:10; 16:13; At 13:22-23'}
  ],
  comparar:{t:'o Senhor abaixa e exalta', passagens:[
    {ref:'1Sm 2:7', t:'O Senhor empobrece e enriquece; abaixa e também exalta.'},
    {ref:'1Sm 16:7', t:'O Senhor olha para o coração.'},
    {ref:'Lc 1:52', t:'Depôs dos tronos os poderosos e elevou os humildes.'}],
   q:'O que essas passagens mostram?',
   com:'O livro inteiro é o cântico de Ana acontecendo: Deus derruba os soberbos e levanta os humildes.'},
  cristo:'1 Samuel começa com Ana cantando o "ungido" do Senhor e termina com o trono pronto para Davi. O Ungido verdadeiro é Jesus, o Filho de Davi: o profeta que fala a palavra de Deus, como Samuel; o Rei segundo o coração do Pai, como Davi nunca foi por completo; e o campeão que venceu o gigante por nós (Lc 1:32-33; Cl 2:15).',
  aplicar:['Que personagem de 1 Samuel mais falou com você: Ana, Samuel, Saul, Davi, Jônatas ou Abigail? Por quê?','Que área do seu coração Deus está olhando hoje?']
 }});
})();
