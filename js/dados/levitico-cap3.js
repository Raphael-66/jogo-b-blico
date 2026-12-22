/* Levítico capítulo por capítulo, lote 3: Lv 12 – 15; 17. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, ARAO = {id:'arao', nm:'Arão', r:'laE'};
const SAC = {id:'sacerdote', nm:'Sacerdote', r:'laB'};
const LEP = {id:'leproso', nm:'Leproso', k:'old', r:'laD'};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Lv 12 ===================== */
CAPS.push({...ERA, id:'lv-11', title:'Levítico 12: o parto e a purificação', ref:'Lv 12',
 scenes:[
  {place:'No dia oitavo', ref:'Lv 12:1-3', bg:'tendas', cue:'alianca', flags:{gente:[{id:'mae',nm:'Mãe',k:'woman',r:'laE',x:150},{id:'pai',nm:'Pai',r:'laC',x:220}]},
   hot:[{n:'oitavo',x:300,y:250,label:'A circuncisão'}], beats:[
    {who:'O Senhor', t:'Se uma mulher conceber e tiver um varão, será imunda sete dias.', ref:'Lv 12:2'},
    {nar:'E, no dia oitavo, se circuncidará ao menino a carne do seu prepúcio.', ref:'Lv 12:3'},
    {game:'lacuna', w:'oitavo', ops:['primeiro','quadragésimo']},
    {game:'texto', q:'Em que dia o menino era circuncidado?', ops:['No oitavo dia','No primeiro dia','No dia do seu aniversário'], ref:'Lv 12:3; Gn 17:12', tip:'Como Deus mandara a Abraão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os dias da purificação', ref:'Lv 12:4-5', bg:'tendas', cue:'sonho', flags:{gente:[{id:'mae',nm:'Mãe',k:'woman',r:'laE',x:200}]},
   hot:[{n:'impura',x:300,y:240,label:'Imunda não quer dizer culpada'}], beats:[
    {nar:'Depois, ela ficaria trinta e três dias no sangue da sua purificação; nenhuma coisa santa tocaria, nem entraria no santuário, até que se cumprissem os dias da sua purificação.', ref:'Lv 12:4'},
    {game:'lacuna', w:'purificação', ops:['festa','viagem']},
    {nar:'Se tivesse uma menina, os prazos seriam dobrados.', ref:'Lv 12:5'},
    {game:'texto', q:'Durante a purificação, o que a mãe não podia fazer?', ops:['Tocar coisa santa nem entrar no santuário','Cuidar do bebê','Comer em casa'], ref:'Lv 12:4', tip:'Era sobre o culto, não sobre a família.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Duas rolas ou dois pombinhos', ref:'Lv 12:6-8', bg:'tabernaculo', cue:'abraao', flags:{fogo:true, gente:[{id:'mae',nm:'Mãe',k:'woman',r:'laE',x:150},{...SAC, x:250}]},
   hot:[{n:'pobres',x:200,y:250,label:'A oferta de Maria'}], beats:[
    {who:'O Senhor', t:'Cumpridos os dias da sua purificação, trará um cordeiro de um ano para holocausto e um pombinho ou uma rola para expiação.', ref:'Lv 12:6'},
    {nar:'Mas, se a sua mão não alcançar assaz para um cordeiro, então, tomará duas rolas ou dois pombinhos; e o sacerdote por ela fará expiação, e será limpa.', ref:'Lv 12:8'},
    {game:'lacuna', w:'rolas', ops:['ovelhas','moedas']},
    {game:'ordem', prompt:'Ponha os passos em ordem.', items:['O filho nasce','Sete dias de impureza','A circuncisão no oitavo dia','Trinta e três dias de purificação','A oferta à porta da tenda','O sacerdote faz expiação'], ref:'Lv 12', done:'Do nascimento à volta ao culto: a nova vida era recebida diante de Deus.'},
    {game:'classificar', prompt:'Para que servia cada oferta?', cats:['Holocausto','Expiação'], ref:'Lv 12:6-8', done:'Uma oferta de entrega e outra de purificação: a mãe voltava ao culto e consagrava a nova vida.', items:[
      {t:'O cordeiro de um ano', c:'Holocausto', ref:'Lv 12:6'},
      {t:'Um pombinho ou uma rola', c:'Expiação', ref:'Lv 12:6'},
      {t:'Para a pobre: uma rola de holocausto', c:'Holocausto', ref:'Lv 12:8'},
      {t:'Para a pobre: outra rola de expiação', c:'Expiação', ref:'Lv 12:8'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E o sacerdote por ela fará expiação, e será limpa', ref:'Lv 12:8'}
  ]}
 ],
 notes:{
  oitavo:{tipo:'teo', t:'A circuncisão', p:['No oitavo dia, o menino recebia o sinal da aliança com Abraão (Gn 17:12; Lv 12:3). Cada filho de Israel entrava, desde bebê, no povo de Deus.','Jesus também foi circuncidado ao oitavo dia e recebeu o nome que o anjo dera (Lc 2:21). Paulo diz que nele recebemos a circuncisão feita sem mãos, a do coração (Cl 2:11; Rm 2:29).'], src:'Gn 17:9-14; Lv 12:3; Lc 1:59; 2:21; Rm 2:28-29; Cl 2:11.'},
  impura:{tipo:'teo', t:'Imunda não quer dizer culpada', p:['"Imunda", em Levítico, não quer dizer pecadora nem culpada: quer dizer impedida, por um tempo, de entrar no culto. Ter filhos era bênção (Gn 1:28; Sl 127:3). O que tornava a mãe ritualmente impura era a perda de sangue, ligada à vida (Lv 17:11).','Matthew Henry vê aqui também uma lembrança de que o homem transmite aos filhos a sua natureza caída (Sl 51:5). Todo nascimento lembrava que a nova vida também precisa de redenção.'], src:'Gn 1:28; Lv 12:4-5; 15:19; Sl 51:5; 127:3; Matthew Henry, Comentário sobre Levítico 12.'},
  pobres:{tipo:'hist', t:'A oferta de Maria', p:['A oferta era um cordeiro e uma ave; quem não podia comprar o cordeiro trazia duas aves (Lv 12:6-8).','Quarenta dias depois do nascimento de Jesus, Maria e José foram ao templo e ofereceram um par de rolas ou dois pombinhos (Lc 2:22-24): a oferta dos pobres. O Filho de Deus nasceu numa família pobre. E o Cordeiro que faltou para a oferta era o próprio menino nos braços de Maria (Jo 1:29).'], src:'Lv 12:6-8; Lc 2:22-24; Jo 1:29; 2Co 8:9.'}
 },
 endTitle:'E será limpa', endText:'Quando uma mulher tinha um filho, ficava impura por sete dias, e o menino era circuncidado no oitavo dia. Depois, ela tinha trinta e três dias de purificação, sem tocar coisa santa nem entrar no santuário. No fim, trazia um cordeiro para holocausto e uma ave para expiação; se fosse pobre, duas rolas ou dois pombinhos. O sacerdote fazia expiação, e ela ficava limpa.',
 events:[['Sete dias de impureza','Lv 12:2'],['A circuncisão no oitavo dia','Lv 12:3'],['Trinta e três dias de purificação','Lv 12:4'],['Um cordeiro e uma ave','Lv 12:6'],['Duas rolas para a pobre','Lv 12:8'],['E será limpa','Lv 12:8']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E, cumprindo-se os dias da purificação, segundo a lei de Moisés, o levaram a Jerusalém, para o apresentarem ao Senhor.','Lc 2:22'],['Para darem a oferta segundo o disposto na lei do Senhor: um par de rolas ou dois pombinhos.','Lc 2:24'],['Sendo rico, por amor de vós se fez pobre.','2Co 8:9']]},
 promessa:{t:'Deus recebe a nova vida e purifica a mãe', ref:'Lv 12:8; Lc 2:22-24'},
 versiculo:{v:'E o sacerdote por ela fará expiação, e será limpa', ref:'Lv 12:8'},
 conversa:['Em que dia o menino era circuncidado? (Lv 12:3)','O que a mãe trazia no fim da purificação? (Lv 12:6)','Que oferta Maria e José levaram? (Lc 2:24)'],
 read:'Leiam Levítico 12 e Lucas 2:21-24. Perguntem: o que a oferta de Maria mostra sobre Jesus?',
 estudo:{
  leitura:'Gênesis 17:9-14; Levítico 12; Salmo 127:3; Lucas 2:21-24; 2 Coríntios 8:9',
  interpretar:[
   {q:'Ser "imunda" depois do parto queria dizer que a mãe tinha pecado?',
    ops:['Não; queria dizer que, por um tempo, não podia entrar no culto','Sim; todo parto era tratado pela lei como um pecado grave','Não; queria dizer que ela estava doente e ia contagiar outros'],
    com:'Filhos são herança do Senhor (Sl 127:3). A impureza era ritual, ligada ao sangue, e terminava com a purificação (Lv 12:4,8). Não era vergonha, mas um tempo separado.', refs:'Lv 12:2-4; Sl 127:3'},
   {q:'Por que havia uma oferta para os pobres?',
    com:'Para que nenhuma mãe ficasse impedida de voltar ao culto por falta de dinheiro (Lv 12:8). Deus cuida dos pobres na sua lei.', refs:'Lv 5:7; 12:8; Lc 2:24'},
   {q:'O que a oferta de Maria no templo revela?',
    ops:['Que Jesus nasceu numa família pobre','Que Maria tinha pressa de voltar a Nazaré','Que Maria era filha de um sacerdote'],
    com:'Ela ofereceu duas aves, a oferta de quem não podia comprar um cordeiro (Lc 2:24). O Filho de Deus se fez pobre por nós (2Co 8:9).', refs:'Lv 12:8; Lc 2:22-24; 2Co 8:9'}
  ],
  comparar:{t:'a oferta dos pobres', passagens:[
    {ref:'Lv 12:8', t:'Se a sua mão não alcançar assaz para um cordeiro, então, tomará duas rolas.'},
    {ref:'Lc 2:24', t:'Um par de rolas ou dois pombinhos.'},
    {ref:'Jo 1:29', t:'Eis o Cordeiro de Deus, que tira o pecado do mundo.'}],
   q:'O que essas passagens mostram?',
   com:'Maria não pôde comprar um cordeiro, mas carregava nos braços o Cordeiro de Deus.'},
  cristo:'Jesus foi circuncidado ao oitavo dia e apresentado no templo, e Maria ofereceu a oferta dos pobres (Lc 2:21-24). O Filho de Deus entrou na vida humana desde o nascimento, debaixo da lei, para resgatar os que estavam debaixo da lei (Gl 4:4-5). E o cordeiro que a família não pôde comprar era ele mesmo, o Cordeiro de Deus.',
  aplicar:['Agradeça a Deus pela vida de uma criança perto de você, e ore por ela.','Jesus se fez pobre por você. Como isso muda a forma como você olha para os pobres?']
 }});

/* ===================== Lv 13 ===================== */
CAPS.push({...ERA, id:'lv-12', title:'Levítico 13: a lepra, o sacerdote examina', ref:'Lv 13',
 scenes:[
  {place:'Será levado ao sacerdote', ref:'Lv 13:1-8', bg:'tabernaculo', cue:'sonho', flags:{gente:[{...LEP, x:150},{...ARAO, x:250}]},
   hot:[{n:'examinar',x:200,y:240,label:'O sacerdote olha a chaga'}], beats:[
    {who:'O Senhor', t:'O homem, quando na pele da sua carne houver inchação, ou pústula, ou empola branca, como chaga de lepra, então, será levado a Arão, o sacerdote.', ref:'Lv 13:2'},
    {game:'lacuna', w:'sacerdote', ops:['médico','rei']},
    {nar:'O sacerdote examinaria a chaga; se a dúvida continuasse, encerraria o homem sete dias, e o examinaria de novo.', ref:'Lv 13:3-5'},
    {game:'texto', q:'Quem examinava a pessoa com suspeita de lepra?', ops:['O sacerdote','Um vizinho','O próprio doente'], ref:'Lv 13:2-3', tip:'Era uma questão de pureza diante de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Imundo, imundo', ref:'Lv 13:45-46', bg:'arraial', cue:'luto', flags:{gente:[{...LEP, x:300}]},
   hot:[{n:'fora',x:200,y:240,label:'Habitará só'}], beats:[
    {nar:'Também as vestes do leproso, em quem está a chaga, serão rasgadas, e a sua cabeça será descoberta, e cobrirá o beiço superior, e clamará: Imundo, imundo.', ref:'Lv 13:45'},
    {game:'lacuna', w:'Imundo', ops:['Socorro','Ajudai']},
    {nar:'Todos os dias em que a chaga estiver nele, será imundo; imundo está, habitará só; a sua habitação será fora do arraial.', ref:'Lv 13:46'},
    {game:'texto', q:'Onde o leproso morava?', ops:['Fora do arraial, sozinho','No meio do arraial','Dentro do tabernáculo'], ref:'Lv 13:46', tip:'Separado do povo e do culto.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A lepra nas vestes', ref:'Lv 13:47-59', bg:'tendas', cue:'sonho', flags:{gente:[{...SAC, x:200}]},
   hot:[{n:'vestes',x:300,y:260,label:'Mancha que se espalha'}], beats:[
    {nar:'Também a veste de lã ou de linho, ou o couro, em que houver chaga de lepra, esverdinhada ou avermelhada, será mostrada ao sacerdote; se a chaga se estendesse, a veste seria queimada.', ref:'Lv 13:47-52'},
    {game:'lacuna', w:'queimada', ops:['vendida','lavada']},
    {game:'classificar', prompt:'O que o sacerdote declarava?', cats:['Limpo','Imundo'], ref:'Lv 13', done:'O sacerdote não curava: examinava e declarava. A cura vinha de Deus.', items:[
      {t:'A mancha não se estendeu depois de sete dias', c:'Limpo', ref:'Lv 13:6'},
      {t:'A chaga mais funda que a pele, com pelo branco', c:'Imundo', ref:'Lv 13:3'},
      {t:'A lepra cobriu todo o corpo, e tudo se tornou branco', c:'Limpo', ref:'Lv 13:13'},
      {t:'Carne viva na chaga', c:'Imundo', ref:'Lv 13:14-15'}]},
    {game:'ordem', prompt:'Ponha o processo em ordem.', items:['Aparece uma mancha na pele','A pessoa é levada ao sacerdote','O sacerdote examina','Encerrada sete dias','Examinada de novo','Declarada limpa ou imunda'], ref:'Lv 13:1-8', done:'Cuidado, paciência e uma palavra final do sacerdote.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Imundo está, habitará só; a sua habitação será fora do arraial', ref:'Lv 13:46'}
  ]}
 ],
 notes:{
  examinar:{tipo:'hist', t:'O sacerdote olha a chaga', p:['A palavra traduzida por lepra (tsaraat) cobria várias doenças de pele visíveis, e até manchas de mofo em roupas e paredes (Lv 13:47; 14:34). Não era só a hanseníase que conhecemos hoje.','O sacerdote não era médico: não receitava remédio. Ele examinava com cuidado, esperava sete dias quando havia dúvida e declarava a pessoa limpa ou imunda (Lv 13:3-8). Curiosamente, quem ficava todo branco era declarado limpo (Lv 13:13): a doença já tinha "saído".'], src:'Lv 13:1-17,47-59; 14:33-53; Dt 24:8.'},
  fora:{tipo:'teo', t:'Habitará só', p:['O leproso rasgava as roupas, descobria a cabeça, cobria a boca e gritava "imundo, imundo" (Lv 13:45). Vivia fora do arraial, longe do povo e do santuário (Lv 13:46). Era como estar morto em vida (Nm 12:12).','Matthew Henry usa a lepra como imagem do pecado: a lepra da alma, que não só suja a consciência, mas mancha tudo o que o pecador tem e faz. Isaías diz: desde a planta do pé até à cabeça não há nele coisa sã (Is 1:6).'], src:'Lv 13:45-46; Nm 5:2-3; 12:10-15; Is 1:5-6; Matthew Henry, Comentário sobre Levítico 13.'},
  vestes:{tipo:'teo', t:'Mancha que se espalha', p:['A lepra também podia aparecer em roupas e couros. Se a mancha se espalhasse, a peça era queimada (Lv 13:51-52); se não, era lavada e examinada de novo (Lv 13:53-58).','Judas usa a imagem: aborrecendo até a roupa manchada da carne (Jd 23). O pecado se espalha se não for tratado; por isso deve ser levado a Deus logo.'], src:'Lv 13:47-59; Hb 12:15; Jd 22-23.'}
 },
 endTitle:'Levado ao sacerdote', endText:'Quem tivesse uma mancha na pele era levado ao sacerdote. Ele examinava, esperava sete dias quando havia dúvida e declarava a pessoa limpa ou imunda. O leproso rasgava as roupas, cobria a boca e gritava: imundo, imundo. Morava sozinho, fora do arraial. Até roupas com manchas que se espalhavam eram examinadas e, se preciso, queimadas.',
 events:[['Levado ao sacerdote','Lv 13:2'],['Encerrado sete dias','Lv 13:4'],['Todo branco: limpo','Lv 13:13'],['Imundo, imundo','Lv 13:45'],['Fora do arraial','Lv 13:46'],['A lepra nas vestes','Lv 13:47']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E aconteceu que... eis que um homem cheio de lepra... rogou-lhe, dizendo: Senhor, se quiseres, bem podes limpar-me.','Lc 5:12'],['E ele, estendendo a mão, tocou-lhe, dizendo: Quero; sê limpo.','Lc 5:13'],['Dez leprosos... pararam de longe e levantaram a voz, dizendo: Jesus, Mestre, tem misericórdia de nós.','Lc 17:12-13']]},
 promessa:{t:'Há um sacerdote que vê a chaga e pode limpar', ref:'Lv 13:2; Lc 5:12-13'},
 versiculo:{v:'Imundo está, habitará só; a sua habitação será fora do arraial', ref:'Lv 13:46'},
 conversa:['Quem examinava a mancha na pele? (Lv 13:2)','O que o leproso devia gritar? (Lv 13:45)','Onde o leproso morava? (Lv 13:46)'],
 read:'Leiam Levítico 13:45-46 e Lucas 5:12-16. Perguntem: o que Jesus fez que ninguém fazia?',
 estudo:{
  leitura:'Levítico 13; Números 12:9-15; Isaías 1:4-6; Lucas 5:12-16; Lucas 17:11-19',
  interpretar:[
   {q:'Por que era o sacerdote, e não um médico, quem examinava?',
    ops:['Porque a questão era a pureza para o culto e a vida no povo de Deus','Porque os médicos de Israel tinham medo de pegar a doença do enfermo','Porque os sacerdotes tinham aprendido no Egito a curar a lepra'],
    com:'A lepra tornava a pessoa imunda para o culto e para a convivência (Lv 13:46). O sacerdote declarava, diante de Deus, quem podia voltar. A cura vinha de Deus (2Rs 5:7).', refs:'Lv 13:2-8,46; 2Rs 5:7'},
   {q:'Por que a lepra é uma boa imagem do pecado?',
    com:'Começa pequena, se espalha, desfigura, separa da comunidade e de Deus, e ninguém cura a si mesmo. Henry diz que ela mancha tudo o que o pecador tem e faz.', refs:'Lv 13:45-46; Is 1:5-6; Rm 3:23'},
   {q:'O que Jesus fez de surpreendente com o leproso em Lucas 5?',
    ops:['Tocou nele e o limpou','Mandou que ficasse longe','Fugiu dele'],
    com:'Pela lei, quem tocasse o leproso ficava imundo. Jesus estendeu a mão, tocou-o e disse: quero; sê limpo (Lc 5:13). Em vez de ficar imundo, ele tornou o imundo limpo.', refs:'Lv 13:45-46; Lc 5:12-14'}
  ],
  comparar:{t:'o leproso', passagens:[
    {ref:'Lv 13:45', t:'Clamará: Imundo, imundo.'},
    {ref:'Lc 17:13', t:'Jesus, Mestre, tem misericórdia de nós.'},
    {ref:'Lc 5:13', t:'Quero; sê limpo.'}],
   q:'O que essas passagens mostram?',
   com:'Na lei, o leproso gritava a sua impureza. Diante de Jesus, os leprosos gritavam pedindo misericórdia, e ele respondia: quero; sê limpo.'},
  cristo:'O sacerdote podia examinar a lepra e declarar quem estava limpo, mas não podia curar. Jesus, o grande Sumo Sacerdote, tocou o leproso e disse: quero; sê limpo (Lc 5:13). Ele foi levado para fora do arraial (Hb 13:12), como os imundos, para que nós, imundos pelo pecado, pudéssemos entrar na presença de Deus.',
  aplicar:['Que "mancha" na sua vida você precisa mostrar ao Sumo Sacerdote, em vez de esconder?','Quem vive "fora do arraial" perto de você, isolado ou rejeitado? Como você pode se aproximar?']
 }});

/* ===================== Lv 14 ===================== */
CAPS.push({...ERA, id:'lv-13', title:'Levítico 14: a purificação do leproso, as duas aves', ref:'Lv 14',
 scenes:[
  {place:'O sacerdote sai fora do arraial', ref:'Lv 14:1-3', bg:'arraial', cue:'alianca', flags:{gente:[{...SAC, x:150},{...LEP, x:280}]},
   hot:[{n:'sai-fora',x:220,y:240,label:'O sacerdote vai ao leproso'}], beats:[
    {who:'O Senhor', t:'Esta será a lei do leproso no dia da sua purificação: será levado ao sacerdote, e o sacerdote sairá fora do arraial.', ref:'Lv 14:2-3'},
    {game:'lacuna', w:'fora', ops:['dentro','acima']},
    {game:'texto', q:'Para onde o sacerdote ia para ver o leproso curado?', ops:['Fora do arraial','Para dentro do santo lugar','Para o monte Sinai'], ref:'Lv 14:3', tip:'O leproso não podia entrar; o sacerdote saía.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'As duas aves', ref:'Lv 14:4-7', bg:'jordao', cue:'sonho', flags:{gente:[{...SAC, x:160},{...LEP, x:260}]},
   hot:[{n:'aves',x:300,y:240,label:'Uma morta, outra solta'}], beats:[
    {nar:'O sacerdote mandaria tomar duas aves vivas e limpas, pau de cedro, carmesim e hissopo; e uma das aves se degolaria num vaso de barro sobre águas vivas.', ref:'Lv 14:4-5'},
    {nar:'A ave viva seria molhada no sangue da ave degolada. E espargirá sete vezes sobre aquele que se há de purificar da lepra; então, o declarará por limpo e soltará a ave viva sobre a face do campo.', ref:'Lv 14:6-7'},
    {game:'lacuna', w:'soltará', ops:['comerá','venderá']},
    {game:'texto', q:'O que acontecia com a ave viva?', ops:['Era molhada no sangue e solta no campo','Era sacrificada também','Ficava presa no tabernáculo'], ref:'Lv 14:7', tip:'Uma morre; a outra voa livre.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'De volta ao arraial', ref:'Lv 14:8-32', bg:'tabernaculo', cue:'abraao', flags:{fogo:true, gente:[{...LEP, x:150, nm:'O que foi purificado'},{...SAC, x:250}]},
   hot:[{n:'orelha',x:200,y:240,label:'Sangue e azeite'}], beats:[
    {nar:'Aquele que se purificar lavará as suas vestes, e rapará todo o seu pelo, e se lavará com água; e assim será limpo; e, depois, entrará no arraial.', ref:'Lv 14:8'},
    {game:'lacuna', w:'arraial', ops:['deserto','Egito']},
    {nar:'No oitavo dia, o sacerdote poria do sangue da oferta pela culpa e do azeite sobre a ponta da orelha direita, o polegar da mão direita e o polegar do pé direito daquele que se purificava.', ref:'Lv 14:10,14,17'},
    {game:'ordem', prompt:'Ponha a purificação em ordem.', items:['O sacerdote sai fora do arraial','Uma ave é degolada sobre águas vivas','O sangue é espargido sete vezes','A ave viva é solta','O homem lava as vestes e o corpo','Volta ao arraial','No oitavo dia, sangue e azeite na orelha, mão e pé'], ref:'Lv 14:2-17', done:'O que estava fora foi trazido de volta, purificado e consagrado como um sacerdote.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Então, o declarará por limpo e soltará a ave viva sobre a face do campo', ref:'Lv 14:7'}
  ]}
 ],
 notes:{
  'sai-fora':{tipo:'teo', t:'O sacerdote vai ao leproso', p:['O leproso curado não podia entrar no arraial; por isso o sacerdote saía até ele (Lv 14:3). A purificação começava com alguém indo ao encontro de quem estava fora.','A lei não curava: supunha que Deus já tinha curado, e o rito declarava e restaurava (Lv 14:3). Jesus, depois de curar leprosos, mandou que se mostrassem ao sacerdote e oferecessem o que Moisés ordenou, para lhes servir de testemunho (Lc 5:14; 17:14).'], src:'Lv 14:1-3; Mt 8:4; Lc 5:14; 17:14; Hb 13:12-13.'},
  aves:{tipo:'teo', t:'Uma morta, outra solta', p:['Duas aves: uma degolada num vaso de barro sobre águas correntes; a outra, molhada no sangue da primeira, era solta no campo (Lv 14:4-7). Junto, cedro, carmesim e hissopo, os mesmos elementos da purificação com a novilha vermelha (Nm 19:6).','Matthew Henry diz que as duas aves, uma morta e outra molhada no sangue da morta e depois solta, podem significar Cristo derramando o seu sangue pelos pecadores, e ressuscitando e subindo ao céu. A morte e a vida juntas trazem a purificação: ele foi entregue por causa das nossas transgressões e ressuscitou para a nossa justificação (Rm 4:25).'], src:'Lv 14:4-7; Nm 19:6; Sl 51:7; Rm 4:25; Hb 9:13-14; Matthew Henry, Comentário sobre Levítico 14.'},
  orelha:{tipo:'teo', t:'Sangue e azeite', p:['Depois de sete dias, no oitavo, vinham as ofertas pela culpa, pelo pecado e o holocausto. O sacerdote punha sangue e depois azeite na orelha, no polegar da mão e no polegar do pé direito de quem se purificava (Lv 14:10-20), exatamente como na consagração dos sacerdotes (Lv 8:23-24).','O ex-leproso não era só tolerado: era consagrado. Quem estava fora do arraial passava a ter ouvido, mão e pé dedicados a Deus. Quem fosse pobre trazia aves no lugar dos cordeiros (Lv 14:21-22). Os versículos 33 a 53 aplicam regras parecidas à lepra nas casas.'], src:'Lv 8:23-24; 14:8-32,33-53; Rm 12:1.'}
 },
 endTitle:'Declarado limpo', endText:'Quando o leproso era curado, o sacerdote saía fora do arraial para examiná-lo. Uma ave era degolada sobre águas correntes; a outra, molhada no sangue, era solta no campo, e o homem era aspergido sete vezes e declarado limpo. Ele lavava as roupas e o corpo e voltava ao arraial. No oitavo dia, o sacerdote punha sangue e azeite na sua orelha, mão e pé direitos, como na consagração dos sacerdotes.',
 events:[['O sacerdote sai do arraial','Lv 14:3'],['Duas aves vivas e limpas','Lv 14:4'],['Uma degolada sobre águas vivas','Lv 14:5'],['A ave viva solta','Lv 14:7'],['De volta ao arraial','Lv 14:8'],['Sangue e azeite na orelha, mão e pé','Lv 14:14,17']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Vai, mostra-te ao sacerdote e oferece pela tua purificação o que Moisés determinou, para que lhes sirva de testemunho.','Lc 5:14'],['O qual por nossos pecados foi entregue e ressuscitou para nossa justificação.','Rm 4:25'],['Quanto mais o sangue de Cristo... purificará a vossa consciência.','Hb 9:14']]},
 promessa:{t:'O que estava fora é purificado e trazido de volta', ref:'Lv 14:7-8; Hb 9:14'},
 versiculo:{v:'Então, o declarará por limpo e soltará a ave viva sobre a face do campo', ref:'Lv 14:7'},
 conversa:['Para onde o sacerdote ia ver o leproso? (Lv 14:3)','O que acontecia com as duas aves? (Lv 14:5-7)','Onde eram postos o sangue e o azeite? (Lv 14:14,17)'],
 read:'Leiam Levítico 14:1-9 e Romanos 4:24-25. Perguntem: como as duas aves apontam para a morte e a ressurreição de Jesus?',
 estudo:{
  leitura:'Levítico 14; 2 Reis 5:1-14; Lucas 5:12-14; Romanos 4:24-25; Hebreus 9:13-14',
  interpretar:[
   {q:'Por que o sacerdote tinha de sair do arraial?',
    ops:['Porque o leproso não podia entrar até ser purificado','Porque o sacerdote morava sempre do lado de fora','Porque ali ficava a água usada para a cura'],
    com:'O sacerdote sairá fora do arraial (Lv 14:3). A iniciativa vinha de quem estava dentro. Jesus também veio até nós, fora, onde estávamos (Lc 19:10; Hb 13:12).', refs:'Lv 14:3; Lc 19:10; Hb 13:12'},
   {q:'O que as duas aves juntas representam?',
    com:'Uma morre, e o seu sangue serve para purificar; a outra, marcada por esse sangue, voa livre. Henry vê aí Cristo morrendo pelos pecadores e ressuscitando e subindo ao céu (Rm 4:25).', refs:'Lv 14:4-7; Rm 4:25'},
   {q:'Por que o ex-leproso recebia sangue e azeite como um sacerdote?',
    ops:['Porque não era só limpo, mas consagrado a Deus','Porque depois de curado ele virava levita','Porque o azeite acabava de curar a pele'],
    com:'O mesmo rito da consagração dos sacerdotes (Lv 8:23-24; 14:14). Deus não só tira a impureza; ele consagra quem foi purificado para servi-lo.', refs:'Lv 8:23-24; 14:14-18; 1Pe 2:9'}
  ],
  comparar:{t:'a purificação', passagens:[
    {ref:'Lv 14:7', t:'Espargirá sete vezes sobre aquele que se há de purificar da lepra; então, o declarará por limpo.'},
    {ref:'Sl 51:7', t:'Purifica-me com hissopo, e ficarei puro.'},
    {ref:'Hb 9:14', t:'Quanto mais o sangue de Cristo... purificará a vossa consciência das obras mortas.'}],
   q:'O que essas passagens mostram?',
   com:'O hissopo e o sangue purificavam o leproso por fora. Davi pediu a mesma purificação para o coração, e Cristo a dá pelo seu sangue.'},
  cristo:'O sacerdote saía do arraial até o leproso; uma ave morria, e a outra, molhada no sangue, voava livre. Jesus veio até nós, morreu e ressuscitou: foi entregue por nossos pecados e ressuscitou para nossa justificação (Rm 4:25). Pelo seu sangue somos declarados limpos, trazidos de volta e consagrados a Deus (Hb 9:14; 1Pe 2:9).',
  aplicar:['Você já foi "declarado limpo" por Cristo? Agradeça pela morte e pela ressurreição dele.','Quem está "fora do arraial" e precisa que alguém saia ao seu encontro? Vá até essa pessoa.']
 }});

/* ===================== Lv 15 ===================== */
CAPS.push({...ERA, id:'lv-14', title:'Levítico 15: as impurezas do corpo', ref:'Lv 15',
 scenes:[
  {place:'Lavará as suas vestes', ref:'Lv 15:1-18', bg:'tendas', cue:'sonho', flags:{gente:[{...MOI, x:130},{...ARAO, x:200},{id:'hebreus',nm:'Hebreu',x:270}]},
   hot:[{n:'corpo',x:300,y:240,label:'O corpo e o culto'}], beats:[
    {who:'O Senhor', t:'Falai aos filhos de Israel e dizei-lhes: Qualquer homem que tiver fluxo da sua carne será imundo por causa do seu fluxo.', ref:'Lv 15:2'},
    {nar:'Quem tocasse nele, ou na sua cama, ou no que ele usasse, lavaria as suas vestes, e se banharia com água, e seria imundo até à tarde.', ref:'Lv 15:5-7'},
    {game:'lacuna', w:'tarde', ops:['festa','guerra']},
    {game:'texto', q:'O que a pessoa fazia quando ficava impura por contato?', ops:['Lavava as vestes, banhava-se e esperava até a tarde','Saía do arraial para sempre','Oferecia um novilho'], ref:'Lv 15:5', tip:'Era uma impureza passageira.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A mulher e o seu fluxo', ref:'Lv 15:19-30', bg:'tendas', cue:'luto', flags:{gente:[{id:'mulher',nm:'Mulher',k:'woman',r:'laE',x:200}]},
   hot:[{n:'mulher',x:300,y:240,label:'Doze anos de fluxo'}], beats:[
    {nar:'A mulher, no tempo do seu sangue, ficaria separada sete dias. E, se o fluxo durasse muitos dias fora do tempo, todos os dias do fluxo da sua imundícia seria imunda.', ref:'Lv 15:19,25'},
    {game:'lacuna', w:'separada', ops:['coroada','casada']},
    {nar:'Quando ficasse limpa do seu fluxo, contaria sete dias; no oitavo, traria duas rolas ou dois pombinhos, e o sacerdote faria expiação por ela perante o Senhor.', ref:'Lv 15:28-30'},
    {game:'texto', q:'O que a mulher trazia ao fim da purificação?', ops:['Duas rolas ou dois pombinhos','Um novilho','Nada'], ref:'Lv 15:29', tip:'A oferta mais simples.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O meu tabernáculo no meio deles', ref:'Lv 15:31-33', bg:'tabernaculo', cue:'alianca', flags:{gloria:true, gente:[{...MOI, x:150},{...ARAO, x:230}]},
   hot:[{n:'meio-deles',x:200,y:220,label:'Para que não morram'}], beats:[
    {who:'O Senhor', t:'Assim, separareis os filhos de Israel das suas imundícias, para que não morram nas suas imundícias, contaminando o meu tabernáculo, que está no meio deles.', ref:'Lv 15:31'},
    {game:'lacuna', w:'tabernáculo', ops:['palácio','celeiro']},
    {game:'classificar', prompt:'O que acontecia em cada caso?', cats:['Imundo até à tarde','Sete dias e oferta'], ref:'Lv 15', done:'Impurezas pequenas passavam com água e tempo; as longas pediam oferta e expiação. Tudo para proteger a presença de Deus no meio do povo.', items:[
      {t:'Tocar a cama de quem tinha fluxo', c:'Imundo até à tarde', ref:'Lv 15:5'},
      {t:'Sentar onde ele se sentou', c:'Imundo até à tarde', ref:'Lv 15:6'},
      {t:'O homem curado do fluxo', c:'Sete dias e oferta', ref:'Lv 15:13-15'},
      {t:'A mulher curada do fluxo longo', c:'Sete dias e oferta', ref:'Lv 15:28-30'}]},
    {game:'ordem', prompt:'Ponha a purificação em ordem.', items:['O fluxo termina','Contam-se sete dias','Lava-se com águas vivas','No oitavo dia, duas aves à porta da tenda','O sacerdote faz expiação'], ref:'Lv 15:13-15,28-30', done:'Tempo, água e sacrifício: a volta ao culto tinha um caminho claro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Contaminando o meu tabernáculo, que está no meio deles', ref:'Lv 15:31'}
  ]}
 ],
 notes:{
  corpo:{tipo:'hist', t:'O corpo e o culto', p:['Levítico 15 trata de fluxos do corpo, do homem e da mulher. Eles tornavam a pessoa ritualmente impura, e essa impureza passava a quem tocasse nela ou nas suas coisas (Lv 15:2-12). Na maioria dos casos, bastava lavar as vestes, banhar-se e esperar até a tarde.','Não se trata de pecado, mas de pureza para o culto. Matthew Henry diz que não precisamos ser curiosos ao explicar essas leis, e que elas lembram que Deus vê todas as coisas, mesmo as que escapam aos olhos dos homens.'], src:'Lv 15:1-18; Dt 23:10-11; Sl 139:1-4; Matthew Henry, Comentário sobre Levítico 15.'},
  mulher:{tipo:'teo', t:'Doze anos de fluxo', p:['A mulher com fluxo de sangue fora do tempo ficava imunda todos os dias desse fluxo, e tudo o que ela tocava também (Lv 15:25-27). Quando ficava boa, contava sete dias e trazia duas aves (Lv 15:28-30).','Nos evangelhos, uma mulher com fluxo de sangue havia doze anos tocou a orla das vestes de Jesus. Pela lei, ela o tornaria imundo; mas foi ela que ficou curada. Jesus a chamou de "filha" e disse: vai-te em paz (Mc 5:25-34).'], src:'Lv 15:19-30; Mt 9:20-22; Mc 5:25-34; Lc 8:43-48.'},
  'meio-deles':{tipo:'teo', t:'Para que não morram', p:['O motivo de todo o capítulo está no versículo 31: separar Israel das suas impurezas, para que não morressem contaminando o tabernáculo que estava no meio deles (Lv 15:31).','O problema não era o corpo, criado bom por Deus. Era a presença do Deus santo morando no meio de um povo de corpos frágeis e mortais. Paulo diz aos cristãos: o vosso corpo é o templo do Espírito Santo; glorificai, pois, a Deus no vosso corpo (1Co 6:19-20).'], src:'Lv 15:31; Nm 5:1-3; 1Co 6:19-20; 2Co 7:1.'}
 },
 endTitle:'O tabernáculo no meio deles', endText:'Levítico 15 trata das impurezas do corpo do homem e da mulher. Quem tocava em alguém impuro lavava as vestes, banhava-se e ficava impuro até a tarde. Quando um fluxo longo terminava, contavam-se sete dias e, no oitavo, a pessoa trazia duas aves, e o sacerdote fazia expiação. Tudo para que o povo não morresse contaminando o tabernáculo que estava no meio deles.',
 events:[['O homem com fluxo','Lv 15:2'],['Lavar as vestes e banhar-se','Lv 15:5'],['Imundo até à tarde','Lv 15:5'],['A mulher separada sete dias','Lv 15:19'],['Duas aves no oitavo dia','Lv 15:29'],['O tabernáculo no meio deles','Lv 15:31']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Filha, a tua fé te salvou; vai-te em paz e sê curada deste teu mal.','Mc 5:34'],['O vosso corpo é o templo do Espírito Santo.','1Co 6:19'],['Purifiquemo-nos de toda imundícia da carne e do espírito.','2Co 7:1']]},
 promessa:{t:'Deus mora no meio do seu povo e o purifica', ref:'Lv 15:31; 1Co 6:19'},
 versiculo:{v:'Contaminando o meu tabernáculo, que está no meio deles', ref:'Lv 15:31'},
 conversa:['O que fazia quem tocava em alguém impuro? (Lv 15:5)','O que a mulher trazia ao fim da purificação? (Lv 15:29)','Qual é o motivo de todas essas leis? (Lv 15:31)'],
 read:'Leiam Levítico 15:25-31 e Marcos 5:25-34. Perguntem: o que aconteceu quando a mulher tocou em Jesus?',
 estudo:{
  leitura:'Levítico 15; Marcos 5:25-34; 1 Coríntios 6:18-20; 2 Coríntios 7:1',
  interpretar:[
   {q:'A impureza de Levítico 15 era pecado?',
    ops:['Não; era impureza ritual ligada ao corpo, que passava com água, tempo ou oferta','Sim; era um pecado oculto, e só a morte de um animal podia tirar a culpa dele','Não; era uma doença contagiosa que os sacerdotes tratavam com remédios e azeite'],
    com:'Valia para homens e mulheres, e na maioria dos casos passava até a tarde (Lv 15:5-18). Não era culpa moral, mas um impedimento temporário para o culto.', refs:'Lv 15:2-18,31'},
   {q:'Por que Deus se importava com isso?',
    com:'Porque ele morava no meio do povo: para que não morram nas suas imundícias, contaminando o meu tabernáculo (Lv 15:31). A presença de Deus é santa e precisava ser respeitada até nos detalhes da vida.', refs:'Lv 15:31; Nm 5:3'},
   {q:'O que a cura da mulher em Marcos 5 mostra?',
    ops:['Que Jesus não ficou impuro; ele purificou a mulher','Que a mulher devia ter ficado em casa até sarar','Que Jesus precisou se lavar depois de ser tocado'],
    com:'Pela lei, ela o tornaria impuro (Lv 15:27). Mas o poder saiu de Jesus, e ela foi curada (Mc 5:29-30). Ele a chamou de filha e a mandou em paz.', refs:'Lv 15:25-27; Mc 5:25-34'}
  ],
  comparar:{t:'o toque', passagens:[
    {ref:'Lv 15:27', t:'Qualquer que as tocar será imundo.'},
    {ref:'Mc 5:29', t:'E logo se lhe secou a fonte do seu sangue.'},
    {ref:'Mc 5:34', t:'Filha, a tua fé te salvou; vai-te em paz.'}],
   q:'O que essas passagens mostram?',
   com:'Na lei, a impureza passava pelo toque. Em Jesus, o toque da fé recebeu pureza e cura.'},
  cristo:'Pela lei, quem tocasse a mulher com fluxo ficava impuro. Quando ela tocou Jesus, aconteceu o contrário: ela foi curada, e ele a chamou de filha (Mc 5:34). Jesus é o tabernáculo de Deus no meio de nós (Jo 1:14), e em vez de ser contaminado, ele purifica. Por ele, o nosso corpo se torna templo do Espírito (1Co 6:19).',
  aplicar:['O seu corpo é templo do Espírito Santo. Como você pode glorificar a Deus com ele?','Há alguma vergonha escondida que você precisa levar a Jesus, como aquela mulher?']
 }});

/* ===================== Lv 17 ===================== */
CAPS.push({...ERA, id:'lv-15', title:'Levítico 17: o sangue é a vida', ref:'Lv 17',
 scenes:[
  {place:'À porta da tenda', ref:'Lv 17:1-9', bg:'tabernaculo', cue:'sonho', flags:{fogo:true, gente:[{id:'hebreus',nm:'Israelita',r:'laC',x:150},{...SAC, x:250}]},
   hot:[{n:'porta',x:200,y:240,label:'Não mais aos demônios'}], beats:[
    {who:'O Senhor', t:'Qualquer homem da casa de Israel que degolar boi, ou cordeiro, ou cabra, no arraial, e não o trouxer à porta da tenda da congregação para oferecer oferta ao Senhor, a esse homem será imputado o sangue.', ref:'Lv 17:3-4'},
    {nar:'E nunca mais oferecerão os seus sacrifícios aos demônios, após os quais eles se prostituem.', ref:'Lv 17:7'},
    {game:'lacuna', w:'demônios', ops:['vizinhos','reis']},
    {game:'texto', q:'Onde os sacrifícios deviam ser oferecidos?', ops:['À porta da tenda da congregação','No campo, em qualquer lugar','No Egito'], ref:'Lv 17:4-5', tip:'Um só lugar, um só Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A vida está no sangue', ref:'Lv 17:10-12', bg:'tabernaculo', cue:'alianca', flags:{fogo:true, gente:[{...MOI, x:150},{...ARAO, x:230}]},
   hot:[{n:'vida-sangue',x:200,y:230,label:'É o sangue que fará expiação'}], beats:[
    {who:'O Senhor', t:'Porque a alma da carne está no sangue, pelo que vo-lo tenho dado sobre o altar, para fazer expiação pela vossa alma, porquanto é o sangue que fará expiação pela alma.', ref:'Lv 17:11'},
    {game:'lacuna', w:'sangue', ops:['fogo','pão']},
    {game:'texto', q:'Por que Deus deu o sangue sobre o altar?', ops:['Para fazer expiação pela alma','Para alimentar os sacerdotes','Para pintar o altar'], ref:'Lv 17:11', tip:'Uma vida no lugar de outra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Cobri-lo com pó', ref:'Lv 17:13-16', bg:'deserto', cue:'abraao', flags:{poco:false, agar:false, gente:[{id:'cacador',nm:'Caçador',r:'laD',x:200}]},
   hot:[{n:'cobrir',x:300,y:280,label:'Respeito pela vida'}], beats:[
    {nar:'Qualquer que caçar animal ou ave que se come derramará o seu sangue e o cobrirá com pó. Porquanto a alma de toda carne é o seu sangue.', ref:'Lv 17:13-14'},
    {game:'lacuna', w:'pó', ops:['ouro','linho']},
    {game:'classificar', prompt:'O que mandava Levítico 17?', cats:['Fazer','Não fazer'], ref:'Lv 17', done:'Um só altar, nenhum culto aos demônios, e todo sangue tratado com respeito, porque a vida pertence a Deus.', items:[
      {t:'Trazer o sacrifício à porta da tenda', c:'Fazer', ref:'Lv 17:4-5'},
      {t:'Cobrir com pó o sangue da caça', c:'Fazer', ref:'Lv 17:13'},
      {t:'Sacrificar aos demônios no campo', c:'Não fazer', ref:'Lv 17:7'},
      {t:'Comer sangue', c:'Não fazer', ref:'Lv 17:12'}]},
    {game:'ordem', prompt:'Ponha os temas do capítulo em ordem.', items:['Sacrifícios só à porta da tenda','Nunca mais aos demônios','Ninguém comerá sangue','A vida está no sangue','O sangue da caça coberto com pó'], ref:'Lv 17', done:'Um capítulo curto que explica todos os sacrifícios: é o sangue que faz expiação.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Porquanto é o sangue que fará expiação pela alma', ref:'Lv 17:11'}
  ]}
 ],
 notes:{
  porta:{tipo:'teo', t:'Não mais aos demônios', p:['Todo animal oferecido em sacrifício devia ser trazido à porta da tenda (Lv 17:3-5). Fora dali, sacrificar no campo era se abrir ao culto dos ídolos e dos "sátiros", espíritos do deserto que os povos adoravam (Lv 17:7).','Paulo diz que o que os gentios sacrificam, aos demônios o sacrificam (1Co 10:20). Um só altar, aprovado por Deus, protegia o povo da idolatria. Hoje, o único caminho é Cristo (Jo 14:6).'], src:'Lv 17:1-9; Dt 12:13-14; 32:17; 1Co 10:19-21.'},
  'vida-sangue':{tipo:'teo', t:'É o sangue que fará expiação', p:['Levítico 17:11 é a chave de todos os sacrifícios: a vida está no sangue, e Deus o deu sobre o altar para fazer expiação. O sangue derramado é uma vida entregue no lugar de outra.','Por isso Israel não podia comer sangue (Lv 17:10-12). Matthew Henry escreve que hoje o sangue de Cristo faz expiação de verdade e eficazmente. Hebreus resume: sem derramamento de sangue não há remissão (Hb 9:22).'], src:'Gn 9:4; Lv 17:10-12; Mt 26:28; Hb 9:12-14,22; 1Jo 1:7; Matthew Henry, Comentário sobre Levítico 17.'},
  cobrir:{tipo:'hist', t:'Respeito pela vida', p:['Até o sangue de um animal caçado devia ser derramado e coberto com pó (Lv 17:13). A vida pertence a Deus, mesmo a do animal comum.','A proibição do sangue vem de antes de Moisés, dada a Noé (Gn 9:4), e o concílio de Jerusalém pediu aos gentios cristãos que se abstivessem do sangue, para não escandalizar os judeus (At 15:20,29).'], src:'Gn 9:3-6; Lv 17:13-16; Dt 12:16,23-25; At 15:20,29.'}
 },
 endTitle:'O sangue é a vida', endText:'Deus mandou que todo sacrifício fosse trazido à porta da tenda, para que o povo nunca mais sacrificasse aos demônios. Proibiu comer sangue, e explicou por quê: a vida está no sangue, e ele o deu sobre o altar para fazer expiação pela alma. Até o sangue da caça devia ser derramado e coberto com pó.',
 events:[['Só à porta da tenda','Lv 17:4'],['Nunca mais aos demônios','Lv 17:7'],['Ninguém comerá sangue','Lv 17:10'],['A vida está no sangue','Lv 17:11'],['É o sangue que fará expiação','Lv 17:11'],['Cobrir o sangue com pó','Lv 17:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Sem derramamento de sangue não há remissão.','Hb 9:22'],['Isto é o meu sangue, o sangue do Novo Testamento, que é derramado por muitos, para remissão dos pecados.','Mt 26:28'],['O sangue de Jesus Cristo, seu Filho, nos purifica de todo pecado.','1Jo 1:7']]},
 promessa:{t:'É o sangue que faz expiação pela alma', ref:'Lv 17:11; 1Jo 1:7'},
 versiculo:{v:'Porquanto é o sangue que fará expiação pela alma', ref:'Lv 17:11'},
 conversa:['Onde os sacrifícios deviam ser oferecidos? (Lv 17:4)','Por que Israel não podia comer sangue? (Lv 17:11)','O que fazer com o sangue de um animal caçado? (Lv 17:13)'],
 read:'Leiam Levítico 17:10-12 e Hebreus 9:11-14,22. Perguntem: por que o sangue de Cristo vale mais que o dos animais?',
 estudo:{
  leitura:'Gênesis 9:3-6; Levítico 17; Mateus 26:26-28; Hebreus 9:11-22; 1 João 1:7',
  interpretar:[
   {q:'Qual é a explicação de Levítico 17:11 para os sacrifícios?',
    ops:['A vida está no sangue, e o sangue dado no altar faz expiação','O sangue alimenta a Deus, e por isso deve ser posto no altar','A carne é a parte santa, e o sangue deve ser jogado fora'],
    com:'A alma da carne está no sangue... é o sangue que fará expiação pela alma (Lv 17:11). Cada sacrifício era uma vida entregue no lugar de outra.', refs:'Lv 17:11; Hb 9:22'},
   {q:'Por que todos os sacrifícios tinham de ir à porta da tenda?',
    com:'Para que o povo não sacrificasse aos ídolos e demônios no campo (Lv 17:7). Um só altar, um só Deus. O culto não é do jeito de cada um.', refs:'Lv 17:3-9; Dt 12:13-14; 1Co 10:20'},
   {q:'Por que o sangue de Cristo faz o que o sangue dos animais não fazia?',
    ops:['Porque é o sangue do Filho de Deus, oferecido uma vez para sempre','Porque foi derramado em Jerusalém, e não no deserto do Sinai','Porque é oferecido de novo toda vez que alguém comete pecado'],
    com:'É impossível que o sangue dos touros e dos bodes tire pecados (Hb 10:4). Cristo, pelo seu próprio sangue, entrou uma vez no santuário, havendo efetuado uma eterna redenção (Hb 9:12).', refs:'Hb 9:12-14; 10:4; 1Jo 1:7'}
  ],
  comparar:{t:'o sangue', passagens:[
    {ref:'Lv 17:11', t:'É o sangue que fará expiação pela alma.'},
    {ref:'Mt 26:28', t:'Isto é o meu sangue... derramado por muitos, para remissão dos pecados.'},
    {ref:'Ap 1:5', t:'Àquele que nos ama, e em seu sangue nos lavou dos nossos pecados.'}],
   q:'O que essas passagens mostram?',
   com:'Levítico explica o princípio; Jesus o cumpre na Ceia e na cruz; e o Apocalipse louva o Cordeiro que nos lavou no seu sangue.'},
  cristo:'Levítico 17 explica todos os sacrifícios: a vida está no sangue, e é o sangue que faz expiação. Cristo derramou o seu sangue, a sua vida, por nós. Henry diz que o sangue dele faz expiação de verdade e eficazmente. Na Ceia, ele disse: isto é o meu sangue, derramado por muitos para remissão dos pecados (Mt 26:28), e esse sangue nos purifica de todo pecado (1Jo 1:7).',
  aplicar:['Agradeça hoje a Jesus pelo sangue que ele derramou por você.','Há algum "altar no campo", algo que você busca fora de Deus para ter paz? Deixe-o e volte ao único caminho.']
 }});

})();
