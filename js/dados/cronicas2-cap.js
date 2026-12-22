/* 2 Crônicas capítulo por capítulo, lote 1: de Salomão a Josafá (2Cr 1 – 20). */
window.CAPS = window.CAPS || [];
(function(){
const SAL = {id:'salomao', nm:'Salomão', r:'laB'}, POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judeu',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',r:'laA',x:230},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:290}];
const LEV = [{id:'levita',nm:'Levita',r:'laA',x:120},{id:'levita',nm:'Levita',r:'laA',x:280}];
const SALOMAO = {era:'salomao', eraName:'Salomão: sabedoria e templo'}, REIS = {era:'reis', eraName:'O reino dividido: Israel e Judá'};

/* ===================== 2Cr 1 ===================== */
CAPS.push({...SALOMAO, id:'c2-01', title:'2 Crônicas 1: Salomão pede sabedoria, segundo Crônicas', ref:'2Cr 1',
 scenes:[
  {place:'Diante da tenda de Moisés', ref:'2Cr 1:1-6', bg:'gibeom', cue:'alianca', flags:{fumaca:true, gente:[{...SAL, x:200}]},
   hot:[{n:'tenda',x:300,y:240,label:'O altar de bronze de Bezalel'}], beats:[
    {nar:'Salomão foi com toda a congregação ao alto de Gibeom, porque ali estava a tenda da congregação que Moisés fizera no deserto, e o altar de bronze que Bezalel fizera. E ofereceu sobre ele mil holocaustos.', ref:'2Cr 1:3-6'},
    {game:'lacuna', w:'Gibeom', ops:['Siló','Betel']},
    {game:'texto', q:'Por que Salomão foi a Gibeom, segundo Crônicas?', ops:['Ali estavam a tenda de Moisés e o altar de bronze','Ali havia um ídolo famoso','Ali morava a sua mãe'], ref:'2Cr 1:3-5', tip:'Crônicas explica o que 1 Reis só menciona.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Dá-me sabedoria e conhecimento', ref:'2Cr 1:7-12', bg:'ceu', cue:'sonho', flags:{gente:[{...SAL, x:200}]},
   hot:[{n:'pedido2',x:300,y:240,label:'Sair e entrar diante do povo'}], beats:[
    {who:'O Senhor', t:'Pede o que quiseres que eu te dê.', ref:'2Cr 1:7'},
    {who:'Salomão', t:'Dá-me, pois, agora, sabedoria e conhecimento, para que possa sair e entrar perante este povo; porque quem poderia julgar a este teu tão grande povo?', ref:'2Cr 1:10'},
    {game:'lacuna', w:'conhecimento', ops:['ouro','força']},
    {game:'texto', q:'Para que Salomão queria sabedoria?', ops:['Para guiar e julgar o povo de Deus','Para ficar famoso','Para vencer guerras'], ref:'2Cr 1:10', tip:'"Sair e entrar" era liderar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Prata como pedras', ref:'2Cr 1:13-17', bg:'palacio', cue:'campo', flags:{tesouro:true, gente:[{...SAL, x:200}]},
   hot:[{n:'riqueza2',x:300,y:240,label:'Cavalos do Egito'}], beats:[
    {nar:'Deus deu a Salomão sabedoria e conhecimento, e também riquezas, fazenda e glória como nenhum rei antes. E fez o rei que houvesse prata e ouro em Jerusalém como pedras.', ref:'2Cr 1:12,15'},
    {game:'lacuna', w:'pedras', ops:['flores','estrelas']},
    {nar:'E tiravam cavalos do Egito para Salomão.', ref:'2Cr 1:16'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Salomão se fortifica no reino','Vai à tenda de Moisés em Gibeom','Mil holocaustos','Pede o que quiseres','Sabedoria e conhecimento','Prata como pedras em Jerusalém'], ref:'2Cr 1', done:'Salomão começou buscando a Deus diante da tenda de Moisés, e Deus lhe deu sabedoria e muito mais.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Dá-me, pois, agora, sabedoria e conhecimento, para que possa sair e entrar perante este povo', ref:'2Cr 1:10'}
  ]}
 ],
 notes:{
  tenda:{tipo:'hist', t:'O altar de bronze de Bezalel', p:['Crônicas liga Salomão ao culto de Moisés: a tenda feita no deserto e o altar de Bezalel estavam em Gibeom, enquanto a arca estava em Jerusalém, na tenda armada por Davi (2Cr 1:3-5; Êx 31:1-11).','Para os leitores depois do exílio, isso mostrava que o templo de Salomão continuava o culto legítimo dado por Deus a Moisés.'], src:'Êx 31:1-11; 38:1-2; 1Cr 16:39-40; 2Cr 1:1-6.'},
  pedido2:{tipo:'teo', t:'Sair e entrar diante do povo', p:['Crônicas resume o diálogo de 1 Reis 3 e destaca o pedido: sabedoria e conhecimento para "sair e entrar", expressão de liderança (Nm 27:17; 2Cr 1:10).','Deus deu o que ele pediu e o que não pediu: riquezas, bens e honra (2Cr 1:11-12). O texto, porém, termina lembrando os cavalos do Egito, um aviso da lei para os reis (Dt 17:16).'], src:'Nm 27:16-17; Dt 17:16-17; 1Rs 3:4-15; 2Cr 1:7-12; Tg 1:5.'},
  riqueza2:{tipo:'hist', t:'Cavalos do Egito', p:['Salomão comprava cavalos e carros do Egito e de Coa (Cilícia) e os revendia aos reis dos heteus e da Síria (2Cr 1:16-17).','A prosperidade era bênção, mas a lei avisava: o rei não multiplicaria cavalos nem faria o povo voltar ao Egito por eles (Dt 17:16). Crônicas mostra a glória e deixa o sinal de alerta.'], src:'Dt 17:16-17; 1Rs 10:26-29; 2Cr 1:13-17; 9:25-28.'}
 },
 endTitle:'Sabedoria para guiar o povo', endText:'Salomão foi com todo o povo a Gibeom, onde estavam a tenda que Moisés fizera no deserto e o altar de bronze de Bezalel, e ofereceu ali mil holocaustos. Naquela noite, Deus lhe disse: pede o que quiseres. Salomão pediu sabedoria e conhecimento para guiar o grande povo de Deus. Deus deu sabedoria e também riquezas e glória, como nenhum rei teve. Em Jerusalém, a prata e o ouro ficaram comuns como pedras, e Salomão começou a trazer cavalos do Egito.',
 events:[['A tenda de Moisés em Gibeom','2Cr 1:3'],['Mil holocaustos','2Cr 1:6'],['Pede o que quiseres','2Cr 1:7'],['Sabedoria e conhecimento','2Cr 1:10'],['Riquezas e glória','2Cr 1:12'],['Prata como pedras','2Cr 1:15']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Se algum de vós tem falta de sabedoria, peça-a a Deus.','Tg 1:5'],['Em quem estão escondidos todos os tesouros da sabedoria e da ciência.','Cl 2:3'],['Buscai primeiro o Reino de Deus.','Mt 6:33']]},
 promessa:{t:'Deus dá sabedoria a quem pede para servir', ref:'2Cr 1:10-12'},
 versiculo:{v:'Dá-me, pois, agora, sabedoria e conhecimento, para que possa sair e entrar perante este povo', ref:'2Cr 1:10'},
 conversa:['O que havia em Gibeom? (2Cr 1:3-5)','O que Salomão pediu? (2Cr 1:10)','O que ficou comum como pedras em Jerusalém? (2Cr 1:15)'],
 read:'Leiam 2 Crônicas 1:7-12 e Tiago 1:5. Perguntem: para que eu preciso de sabedoria hoje?',
 estudo:{
  leitura:'Êxodo 31:1-11; Deuteronômio 17:14-20; 1 Reis 3:4-15; 2 Crônicas 1; Tiago 1:5; Colossenses 2:3',
  interpretar:[
   {q:'Que detalhe novo Crônicas traz sobre Gibeom?',
    ops:['Ali estavam a tenda de Moisés e o altar de Bezalel','Ali estavam a arca da aliança e o trono de Davi','Ali Salomão nasceu e foi ungido pelo profeta'],
    com:'Ali estava a tenda da congregação de Deus, que Moisés... tinha feito no deserto (2Cr 1:3).', refs:'2Cr 1:3-6'},
   {q:'O que "sair e entrar perante este povo" quer dizer?',
    com:'Liderar o povo no dia a dia, como Moisés pediu um líder que saísse e entrasse diante de Israel (Nm 27:17; 2Cr 1:10).', refs:'Nm 27:17; 2Cr 1:10'},
   {q:'Que sinal de alerta aparece no fim do capítulo?',
    ops:['Os cavalos do Egito, contra a lei do rei','A fome em Judá, por falta de chuva','O sonho em que Deus o repreendeu'],
    com:'Tiravam cavalos do Egito para Salomão (2Cr 1:16; Dt 17:16).', refs:'Dt 17:16; 2Cr 1:16-17'}
  ],
  comparar:{t:'pedir sabedoria', passagens:[
    {ref:'2Cr 1:10', t:'Dá-me, pois, agora, sabedoria e conhecimento.'},
    {ref:'Pv 2:6', t:'Porque o Senhor dá a sabedoria.'},
    {ref:'Tg 1:5', t:'Peça-a a Deus, que a todos dá liberalmente.'}],
   q:'O que essas passagens mostram?',
   com:'Sabedoria é presente de Deus para quem pede com humildade.'},
  cristo:'Salomão pediu sabedoria para guiar o povo e recebeu muito, mas não guardou o coração até o fim. Jesus é a própria sabedoria de Deus (1Co 1:24): nele estão escondidos todos os tesouros da sabedoria (Cl 2:3). Ele é o Pastor que "sai e entra" diante das ovelhas e as conduz (Jo 10:3-4,9).',
  aplicar:['Peça a Deus sabedoria para uma responsabilidade concreta que você tem.','Fique atento aos "cavalos do Egito": coisas boas que começam a ocupar o lugar de Deus.']
 }});

/* ===================== 2Cr 2–5 ===================== */
CAPS.push({...SALOMAO, id:'c2-02', title:'2 Crônicas 2–5: o templo e a glória que enche a casa', ref:'2Cr 2–5',
 scenes:[
  {place:'Grande é o nosso Deus', ref:'2Cr 2', bg:'mar', cue:'campo', flags:{gente:[{...SAL, x:160},{id:'hirao',nm:'Hirão',r:'laA',x:240}]},
   hot:[{n:'carta',x:300,y:240,label:'A carta a Hirão'}], beats:[
    {who:'Salomão', t:'A casa que edificarei há de ser grande; porque o nosso Deus é maior do que todos os deuses. Mas quem seria capaz de lhe edificar uma casa, visto que os céus e até os céus dos céus o não podem conter?', ref:'2Cr 2:5-6'},
    {game:'lacuna', w:'maior', ops:['menor','igual']},
    {nar:'Hirão respondeu: porquanto o Senhor ama o seu povo, te constituiu sobre ele rei. E mandou Hirão-Abi, artífice hábil, e madeira do Líbano em jangadas até Jope.', ref:'2Cr 2:11-16'},
    {game:'texto', q:'Por que a casa devia ser grande?', ops:['Porque o Deus de Israel é maior do que todos os deuses','Para mostrar a riqueza de Salomão','Porque o povo era grande'], ref:'2Cr 2:5', tip:'A grandeza da casa apontava para a grandeza de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'No monte Moriá', ref:'2Cr 3–4', bg:'templo', cue:'alianca', flags:{construcao:true, gente:[{...SAL, x:200}]},
   hot:[{n:'moria',x:300,y:240,label:'Onde o Senhor aparecera'}], beats:[
    {nar:'E começou Salomão a edificar a Casa do Senhor em Jerusalém, no monte Moriá, onde o Senhor se tinha mostrado a Davi, seu pai, no lugar que Davi tinha preparado na eira de Ornã.', ref:'2Cr 3:1'},
    {game:'lacuna', w:'Moriá', ops:['Sinai','Carmelo']},
    {game:'texto', q:'O que já tinha acontecido no monte Moriá?', ops:['Abraão oferecera Isaque e Deus respondera a Davi com fogo','Moisés recebera a lei','Elias desafiara Baal'], ref:'Gn 22:2; 1Cr 21:26; 2Cr 3:1', tip:'Crônicas liga o templo a dois sacrifícios.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Porque é bom', ref:'2Cr 5', bg:'templo', cue:'alianca', flags:{gloria:true, gente:LEV.concat([{id:'cantor',nm:'Cantor',r:'laC',x:200}])},
   hot:[{n:'nuvem2',x:300,y:240,label:'Como se fossem um só'}], beats:[
    {nar:'Os levitas cantores, vestidos de linho fino, com címbalos, alaúdes e harpas, e cento e vinte sacerdotes que tocavam trombetas, eram como um só, para fazerem ouvir uma só voz, louvando ao Senhor:', ref:'2Cr 5:12-13'},
    {who:'Os levitas', t:'Porque é bom, porque a sua benignidade dura para sempre.', ref:'2Cr 5:13'},
    {game:'lacuna', w:'bom', ops:['forte','longe']},
    {nar:'Então, a casa se encheu de uma nuvem, a saber, a Casa do Senhor; e os sacerdotes não podiam estar em pé, para ministrar, por causa da nuvem, porque a glória do Senhor encheu a Casa de Deus.', ref:'2Cr 5:13-14'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Salomão escreve a Hirão','Hirão manda madeira e artífice','A obra começa no monte Moriá','A arca é levada ao templo','Os cantores louvam como um só','A nuvem enche a casa'], ref:'2Cr 2–5', done:'Em Crônicas, a glória desce enquanto o povo louva: o louvor unido e a presença de Deus andam juntos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Porque é bom, porque a sua benignidade dura para sempre', ref:'2Cr 5:13'}
  ]}
 ],
 notes:{
  carta:{tipo:'teo', t:'A carta a Hirão', p:['Salomão escreveu a Hirão explicando o propósito do templo: queimar incenso, pôr os pães e oferecer holocaustos ao Senhor (2Cr 2:4). E reconheceu: os céus dos céus não podem conter a Deus (2Cr 2:6).','Hirão, um rei estrangeiro, bendisse o Senhor que fez os céus e a terra (2Cr 2:12). Hirão-Abi, o artífice, era filho de uma mulher de Dã, mistura de Israel e Tiro (2Cr 2:14).'], src:'1Rs 5; 2Cr 2; At 7:48-50.'},
  moria:{tipo:'teo', t:'Onde o Senhor aparecera', p:['Só Crônicas chama o lugar do templo de monte Moriá (2Cr 3:1), o mesmo nome do lugar onde Abraão ofereceu Isaque (Gn 22:2). Também era a eira onde Deus respondeu a Davi com fogo e parou o juízo (1Cr 21:26 – 22:1).','O templo foi construído sobre a lembrança de dois sacrifícios: Deus proveu um cordeiro no lugar de Isaque e aceitou o altar que fez parar a peste.'], src:'Gn 22:2,14; 1Cr 21:18 – 22:1; 2Cr 3:1; Jo 1:29.'},
  nuvem2:{tipo:'teo', t:'Como se fossem um só', p:['Crônicas acrescenta um detalhe a 1 Reis 8: a glória encheu a casa quando cantores e trompetistas soaram como um só, louvando a bondade de Deus (2Cr 5:11-14).','O refrão "a sua benignidade dura para sempre" é o mesmo que Davi entregou a Asafe (1Cr 16:34). A unidade no louvor precedeu a manifestação da glória.'], src:'1Rs 8:10-11; 1Cr 16:34; 2Cr 5; At 2:1-4.'}
 },
 endTitle:'A glória enche a casa', endText:'Salomão escreveu a Hirão, rei de Tiro: a casa que vou edificar será grande, porque o nosso Deus é maior que todos os deuses, mas nem o céu dos céus o pode conter. Hirão mandou madeira e um artífice hábil. Salomão começou a obra no monte Moriá, onde Abraão oferecera Isaque e onde Deus respondera a Davi com fogo. Quando a arca entrou, os cantores e trompetistas louvaram como uma só voz: porque é bom, porque a sua benignidade dura para sempre. E a nuvem da glória do Senhor encheu a casa.',
 events:[['A carta a Hirão','2Cr 2:3'],['Nosso Deus é maior','2Cr 2:5'],['No monte Moriá','2Cr 3:1'],['A arca entra','2Cr 5:7'],['Uma só voz','2Cr 5:13'],['A nuvem enche a casa','2Cr 5:14']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O Altíssimo não habita em templos feitos por mãos de homens.','At 7:48'],['E todos estes perseveravam unanimemente em oração.','At 1:14'],['E o Verbo se fez carne e habitou entre nós, e vimos a sua glória.','Jo 1:14']]},
 promessa:{t:'Deus enche com a sua glória o lugar do louvor', ref:'2Cr 5:13-14'},
 versiculo:{v:'Porque é bom, porque a sua benignidade dura para sempre', ref:'2Cr 5:13'},
 conversa:['Por que a casa de Deus devia ser grande? (2Cr 2:5)','Em que monte o templo foi construído? (2Cr 3:1)','O que aconteceu quando os cantores louvaram? (2Cr 5:13-14)'],
 read:'Leiam 2 Crônicas 5:11-14 e Atos 2:1-4. Perguntem: como o louvor unido do povo de Deus se liga à presença dele?',
 estudo:{
  leitura:'Gênesis 22:1-14; 1 Reis 5–8; 2 Crônicas 2–5; Salmo 136; João 1:14; Atos 2:1-4; 7:47-50',
  interpretar:[
   {q:'O que Salomão reconheceu ao escrever a Hirão?',
    ops:['Que nem os céus dos céus podem conter a Deus','Que o templo prenderia Deus dentro de Jerusalém','Que o deus de Tiro também ajudaria na obra'],
    com:'Os céus e até os céus dos céus o não podem conter (2Cr 2:6).', refs:'2Cr 2:5-6'},
   {q:'Por que o monte Moriá é tão significativo?',
    com:'Foi onde Abraão ofereceu Isaque e onde Deus respondeu a Davi com fogo; o templo ficava sobre a memória do sacrifício e da provisão (2Cr 3:1).', refs:'Gn 22:2,14; 1Cr 21:26; 2Cr 3:1'},
   {q:'O que aconteceu enquanto os levitas louvavam?',
    ops:['A nuvem da glória encheu a casa','A arca caiu e foi levantada de novo','O povo saiu correndo com medo do fogo'],
    com:'Então, a casa se encheu de uma nuvem... porque a glória do Senhor encheu a Casa de Deus (2Cr 5:13-14).', refs:'2Cr 5:11-14'}
  ],
  comparar:{t:'a glória que desce', passagens:[
    {ref:'2Cr 5:14', t:'A glória do Senhor encheu a Casa de Deus.'},
    {ref:'Jo 1:14', t:'E vimos a sua glória, como a glória do unigênito do Pai.'},
    {ref:'At 2:2-4', t:'Veio do céu um som... e todos foram cheios do Espírito Santo.'}],
   q:'O que essas passagens mostram?',
   com:'A glória que encheu o templo veio habitar em Jesus e depois encheu a igreja com o Espírito.'},
  cristo:'O templo foi construído no monte Moriá, onde Deus proveu um cordeiro no lugar de Isaque. Jesus é o Cordeiro de Deus (Jo 1:29) e o verdadeiro templo onde a glória habita (Jo 1:14; 2:21). E, como no templo de Salomão, quando os discípulos estavam reunidos, de um só coração, o Espírito desceu e encheu a casa (At 2:1-4).',
  aplicar:['Louve a Deus hoje com o refrão: porque é bom, a sua benignidade dura para sempre.','Busque a unidade com os irmãos da sua igreja antes de pedir mais da presença de Deus.']
 }});

/* ===================== 2Cr 6–7 ===================== */
CAPS.push({...SALOMAO, id:'c2-03', title:'2 Crônicas 6–7: se o meu povo se humilhar', ref:'2Cr 6–7',
 scenes:[
  {place:'Sobre uma tribuna de bronze', ref:'2Cr 6', bg:'templo', cue:'alianca', flags:{gente:[{...SAL, x:200}]},
   hot:[{n:'tribuna',x:300,y:240,label:'De joelhos diante do povo'}], beats:[
    {nar:'Salomão estava sobre uma tribuna de bronze no meio do pátio; pôs-se de joelhos diante de toda a congregação de Israel, estendeu as mãos para os céus e orou.', ref:'2Cr 6:13'},
    {who:'Salomão', t:'Ouve, pois, a súplica do teu servo e do teu povo de Israel, que fizerem neste lugar; e ouve tu do lugar da tua habitação, desde os céus; ouve, pois, e perdoa.', ref:'2Cr 6:21'},
    {game:'lacuna', w:'perdoa', ops:['esquece','julga']},
    {game:'texto', q:'Como Salomão orou?', ops:['De joelhos, com as mãos estendidas, diante de todos','De pé, em silêncio','Escondido no palácio'], ref:'2Cr 6:13', tip:'O rei se ajoelhou diante do Rei.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Desceu fogo do céu', ref:'2Cr 7:1-10', bg:'templo', cue:'alianca', flags:{fogo:true, gloria:true, gente:POVO},
   hot:[{n:'fogo2',x:300,y:240,label:'Prostraram-se'}], beats:[
    {nar:'Acabando Salomão de orar, desceu o fogo do céu e consumiu o holocausto e os sacrifícios; e a glória do Senhor encheu a casa.', ref:'2Cr 7:1'},
    {game:'lacuna', w:'fogo', ops:['chuva','vento']},
    {who:'O povo', t:'Porque é bom, porque a sua benignidade dura para sempre.', ref:'2Cr 7:3'},
    {game:'texto', q:'O que o povo fez ao ver o fogo e a glória?', ops:['Encurvou-se com o rosto em terra e louvou','Fugiu','Ficou em silêncio'], ref:'2Cr 7:3', tip:'O mesmo refrão de sempre.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Se o meu povo se humilhar', ref:'2Cr 7:11-22', bg:'ceu', cue:'sonho', flags:{gente:[{...SAL, x:200}]},
   hot:[{n:'humilhar',x:300,y:240,label:'Quatro passos e três promessas'}], beats:[
    {nar:'De noite, o Senhor apareceu a Salomão e lhe disse:', ref:'2Cr 7:12'},
    {who:'O Senhor', t:'E se o meu povo, que se chama pelo meu nome, se humilhar, e orar, e buscar a minha face, e se converter dos seus maus caminhos, então, eu ouvirei dos céus, e perdoarei os seus pecados, e sararei a sua terra.', ref:'2Cr 7:14'},
    {game:'lacuna', w:'humilhar', ops:['esconder','vingar']},
    {game:'classificar', prompt:'É o que o povo faz ou o que Deus promete?', cats:['O povo','Deus'], ref:'2Cr 7:14', done:'Quatro passos de volta, três promessas de Deus.', items:[
      {t:'Humilhar-se', c:'O povo', ref:'2Cr 7:14'},
      {t:'Orar e buscar a face de Deus', c:'O povo', ref:'2Cr 7:14'},
      {t:'Converter-se dos maus caminhos', c:'O povo', ref:'2Cr 7:14'},
      {t:'Ouvir dos céus', c:'Deus', ref:'2Cr 7:14'},
      {t:'Perdoar os pecados', c:'Deus', ref:'2Cr 7:14'},
      {t:'Sarar a terra', c:'Deus', ref:'2Cr 7:14'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Se o meu povo... se humilhar, e orar, e buscar a minha face... eu ouvirei dos céus', ref:'2Cr 7:14'}
  ]}
 ],
 notes:{
  tribuna:{tipo:'hist', t:'De joelhos diante do povo', p:['Só Crônicas fala da tribuna de bronze de cinco côvados, no meio do pátio, onde Salomão se ajoelhou (2Cr 6:13). O rei mais poderoso se ajoelhou diante de todos.','A oração pede que Deus ouça no pecado, na guerra, na seca, na fome, na doença e no exílio, e também o estrangeiro (2Cr 6:22-39). Termina com um pedido próprio de Crônicas: levanta-te, Senhor, para o teu repouso, tu e a arca da tua força (2Cr 6:41; Sl 132:8).'], src:'1Rs 8:22-53; 2Cr 6; Sl 132:8-10.'},
  fogo2:{tipo:'teo', t:'Prostraram-se', p:['Crônicas acrescenta que, quando Salomão terminou de orar, desceu fogo do céu, como no tabernáculo (Lv 9:24) e na eira de Davi (1Cr 21:26). Deus mostrou que aceitava a casa e a oração (2Cr 7:1).','O povo se prostrou e repetiu o refrão: porque é bom, porque a sua benignidade dura para sempre (2Cr 7:3). A festa durou duas semanas (2Cr 7:8-10).'], src:'Lv 9:24; 1Cr 21:26; 2Cr 7:1-10.'},
  humilhar:{tipo:'teo', t:'Quatro passos e três promessas', p:['2 Crônicas 7:14 é a resposta direta de Deus à oração de Salomão e resume a mensagem do livro: humilhar-se, orar, buscar a face e converter-se. Os reis que fizeram isso foram ouvidos (2Cr 12:6-7; 33:12-13).','A promessa foi feita ao povo da aliança e à sua terra. Para a igreja, o princípio permanece: Deus resiste aos soberbos e dá graça aos humildes; chegai-vos a Deus, e ele se chegará a vós (Tg 4:6-10).'], src:'2Cr 7:12-22; 12:6-7; 33:12-13; Tg 4:6-10; 1Jo 1:9.'}
 },
 endTitle:'Se o meu povo se humilhar', endText:'Salomão subiu numa tribuna de bronze, ajoelhou-se diante de todo o povo, estendeu as mãos para o céu e orou: ouve do céu as orações feitas neste lugar, e perdoa. Quando terminou, desceu fogo do céu sobre o altar, e a glória do Senhor encheu a casa. O povo se prostrou e louvou: porque é bom, a sua benignidade dura para sempre. Naquela noite, Deus apareceu a Salomão e prometeu: se o meu povo se humilhar, orar, buscar a minha face e se converter, eu ouvirei, perdoarei e sararei a sua terra.',
 events:[['A tribuna de bronze','2Cr 6:13'],['Ouve e perdoa','2Cr 6:21'],['Fogo do céu','2Cr 7:1'],['O povo se prostra','2Cr 7:3'],['Deus aparece de noite','2Cr 7:12'],['Se o meu povo se humilhar','2Cr 7:14']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Humilhai-vos perante o Senhor, e ele vos exaltará.','Tg 4:10'],['Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar.','1Jo 1:9'],['Chegai-vos a Deus, e ele se chegará a vós.','Tg 4:8']]},
 promessa:{t:'Deus ouve, perdoa e sara quem se humilha', ref:'2Cr 7:14'},
 versiculo:{v:'Se o meu povo... se humilhar, e orar, e buscar a minha face... eu ouvirei dos céus', ref:'2Cr 7:14'},
 conversa:['Onde Salomão se ajoelhou para orar? (2Cr 6:13)','O que desceu do céu? (2Cr 7:1)','Quais são os quatro passos de 2 Crônicas 7:14?'],
 read:'Leiam 2 Crônicas 7:12-14 e Tiago 4:6-10. Perguntem: qual desses quatro passos eu mais preciso dar hoje?',
 estudo:{
  leitura:'Levítico 9:23-24; 1 Reis 8–9; 2 Crônicas 6–7; Salmo 132; Tiago 4:6-10; 1 João 1:8-9',
  interpretar:[
   {q:'O que mostra a humildade de Salomão na oração?',
    ops:['Ajoelhou-se diante do povo, de mãos estendidas ao céu','Mandou outro homem orar no seu lugar, por não se achar digno','Entrou sozinho no Santo dos Santos, sem que o povo o visse'],
    com:'Pôs-se de joelhos... e estendeu as mãos para os céus (2Cr 6:13).', refs:'2Cr 6:12-14'},
   {q:'O que o fogo do céu significou?',
    com:'Que Deus aceitou a casa, o sacrifício e a oração, como no tabernáculo e na eira de Davi (2Cr 7:1; Lv 9:24; 1Cr 21:26).', refs:'2Cr 7:1-3'},
   {q:'O que Deus pede ao seu povo em 2 Crônicas 7:14?',
    ops:['Humilhar-se, orar, buscar a sua face e se converter','Construir novos altares, jejuar três dias e dar mais ofertas','Vencer os inimigos, plantar a terra e esperar a chuva'],
    com:'Se o meu povo... se humilhar, e orar, e buscar a minha face, e se converter dos seus maus caminhos (2Cr 7:14).', refs:'2Cr 7:14'}
  ],
  comparar:{t:'humilhar-se diante de Deus', passagens:[
    {ref:'2Cr 7:14', t:'Se o meu povo... se humilhar, e orar.'},
    {ref:'2Cr 33:12', t:'Humilhou-se muito perante o Deus de seus pais (Manassés).'},
    {ref:'Tg 4:10', t:'Humilhai-vos perante o Senhor, e ele vos exaltará.'}],
   q:'O que essas passagens mostram?',
   com:'Em Crônicas e no Novo Testamento, o caminho de volta para Deus começa com humildade.'},
  cristo:'Salomão pediu: ouve e perdoa. Deus prometeu ouvir, perdoar e sarar quem se humilha. Jesus é o caminho dessa promessa: ele mesmo se humilhou até a morte de cruz (Fp 2:8), e por meio dele Deus perdoa e cura (1Pe 2:24). Hoje não precisamos orar voltados para um templo: oramos em nome de Jesus, o verdadeiro templo (Jo 2:21; 16:23).',
  aplicar:['Ore 2 Crônicas 7:14 pela sua família, igreja e país.','Escolha um dos quatro passos (humilhar-se, orar, buscar, converter-se) e pratique-o esta semana.']
 }});

/* ===================== 2Cr 8–9 ===================== */
CAPS.push({...SALOMAO, id:'c2-04', title:'2 Crônicas 8–9: as obras e a riqueza de Salomão', ref:'2Cr 8–9',
 scenes:[
  {place:'Cada coisa no seu dia', ref:'2Cr 8', bg:'templo', cue:'campo', flags:{sacrificio:true, gente:[{...SAL, x:180},{id:'levita',nm:'Levita',r:'laA',x:250}]},
   hot:[{n:'ordem',x:300,y:240,label:'Conforme o mandado de Moisés e de Davi'}], beats:[
    {nar:'Salomão edificou cidades e fortalezas. E oferecia holocaustos ao Senhor cada dia, conforme o mandado de Moisés, nos sábados, nas luas novas e nas três festas do ano; e pôs os sacerdotes e os levitas nos seus turnos, conforme a ordem de Davi.', ref:'2Cr 8:12-14'},
    {game:'lacuna', w:'turnos', ops:['palácios','exércitos']},
    {game:'texto', q:'Que cuidado de Salomão Crônicas destaca?', ops:['Manter o culto em ordem, como Moisés e Davi mandaram','Construir muitos palácios','Juntar cavalos'], ref:'2Cr 8:12-14', tip:'O culto do dia a dia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Bem-aventurados os teus servos', ref:'2Cr 9:1-12', bg:'caravana', cue:'campo', flags:{gente:[{id:'saba',nm:'Rainha de Sabá',k:'woman',r:'laC',x:200}]},
   hot:[{n:'saba2',x:300,y:240,label:'Para o confirmar para sempre'}], beats:[
    {nar:'A rainha de Sabá veio provar Salomão com enigmas. Viu a sua sabedoria, a casa, a mesa e a subida à Casa do Senhor, e ficou fora de si.', ref:'2Cr 9:1-4'},
    {who:'A rainha de Sabá', t:'Bendito seja o Senhor, teu Deus, que se agradou de ti, para te pôr como rei sobre o seu trono, pelo Senhor, teu Deus.', ref:'2Cr 9:8'},
    {game:'lacuna', w:'trono', ops:['templo','campo']},
    {game:'texto', q:'De quem é o trono, segundo a rainha em Crônicas?', ops:['Do Senhor: Salomão reinava no trono de Deus','Só de Salomão','Do Egito'], ref:'2Cr 9:8', tip:'Compare com 1 Reis 10:9.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Excedeu a todos os reis', ref:'2Cr 9:13-31', bg:'palacio', cue:'sonho', flags:{tesouro:true, gente:[{...SAL, x:200}]},
   hot:[{n:'fim',x:300,y:240,label:'Crônicas não conta a queda'}], beats:[
    {nar:'O rei Salomão excedeu a todos os reis da terra, tanto em riquezas como em sabedoria. E todos os reis da terra procuravam ver o rosto de Salomão, para ouvirem a sabedoria que Deus lhe dera no seu coração.', ref:'2Cr 9:22-23'},
    {game:'lacuna', w:'sabedoria', ops:['espada','idade']},
    {nar:'E reinou Salomão em Jerusalém quarenta anos sobre todo o Israel. E dormiu com seus pais.', ref:'2Cr 9:30-31'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Salomão edifica cidades','O culto em ordem, cada dia','A rainha de Sabá chega','Bendito seja o Senhor, teu Deus','Todos os reis buscam a sua sabedoria','Salomão dorme com seus pais'], ref:'2Cr 8–9', done:'Crônicas mostra Salomão como o rei que construiu o templo, um retrato do reino de paz que o Messias trará.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Que se agradou de ti, para te pôr como rei sobre o seu trono', ref:'2Cr 9:8'}
  ]}
 ],
 notes:{
  ordem:{tipo:'hist', t:'Conforme o mandado de Moisés e de Davi', p:['Crônicas resume as obras de Salomão e dá destaque ao culto diário, às festas e aos turnos dos sacerdotes e levitas, "porque assim o tinha ordenado Davi, homem de Deus" (2Cr 8:12-15).','Salomão também tirou a filha de Faraó da cidade de Davi, porque os lugares onde a arca entrara eram santos (2Cr 8:11).'], src:'1Rs 9:10-28; 1Cr 23–26; 2Cr 8.'},
  saba2:{tipo:'teo', t:'Para o confirmar para sempre', p:['Em 1 Reis, a rainha diz que Deus pôs Salomão "no trono de Israel" (1Rs 10:9); em Crônicas, "sobre o seu trono", o trono de Deus (2Cr 9:8). O rei de Israel reinava em nome do Senhor.','Ela acrescenta: porque o teu Deus ama Israel, para o confirmar para sempre (2Cr 9:8). Jesus lembrou que ela veio de longe ouvir Salomão, e que aqui está quem é mais do que Salomão (Mt 12:42).'], src:'1Rs 10:1-13; 1Cr 29:23; 2Cr 9:1-12; Mt 12:42.'},
  fim:{tipo:'teo', t:'Crônicas não conta a queda', p:['Crônicas não narra as mulheres estrangeiras nem os altares que Salomão levantou na velhice (compare 1Rs 11). Não é para esconder: os leitores conheciam Reis. O autor quer destacar Salomão como construtor do templo e rei de paz.','Esse retrato ideal fazia o povo depois do exílio olhar para frente, para o Filho de Davi prometido que reinaria em paz e justiça para sempre (1Cr 17:11-14; Is 9:6-7).'], src:'1Rs 11; 1Cr 17:11-14; 22:9; 2Cr 9:13-31; Is 9:6-7.'}
 },
 endTitle:'No trono do Senhor', endText:'Salomão construiu cidades e manteve o culto em ordem: holocaustos cada dia, nos sábados e nas festas, com os sacerdotes e levitas nos seus turnos, como Davi mandara. A rainha de Sabá veio provar a sua sabedoria e disse: bendito seja o Senhor, teu Deus, que te pôs como rei sobre o trono dele. Salomão superou todos os reis em riqueza e sabedoria, e todos queriam ouvir a sabedoria que Deus lhe dera. Reinou quarenta anos sobre todo o Israel e dormiu com seus pais.',
 events:[['Cidades e fortalezas','2Cr 8:4'],['O culto em ordem','2Cr 8:14'],['A rainha de Sabá','2Cr 9:1'],['Sobre o trono de Deus','2Cr 9:8'],['Todos buscam a sua sabedoria','2Cr 9:23'],['Quarenta anos','2Cr 9:30']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eis que está aqui quem é mais do que Salomão.','Mt 12:42'],['E todas as nações virão e adorarão diante de ti.','Ap 15:4'],['Mas faça-se tudo decentemente e com ordem.','1Co 14:40']]},
 promessa:{t:'Deus ama o seu povo para o confirmar para sempre', ref:'2Cr 9:8'},
 versiculo:{v:'Que se agradou de ti, para te pôr como rei sobre o seu trono', ref:'2Cr 9:8'},
 conversa:['O que Salomão fazia cada dia no templo? (2Cr 8:13)','Como a rainha de Sabá chamou o trono de Salomão? (2Cr 9:8)','Quanto tempo Salomão reinou? (2Cr 9:30)'],
 read:'Leiam 2 Crônicas 9:1-8 e Mateus 12:42. Perguntem: o que eu busco quando busco Jesus?',
 estudo:{
  leitura:'1 Reis 9–11; 1 Crônicas 29:23; 2 Crônicas 8–9; Salmo 72; Isaías 60:3-6; Mateus 12:42',
  interpretar:[
   {q:'O que Crônicas destaca nas obras de Salomão?',
    ops:['O culto diário em ordem, como Moisés e Davi mandaram','O tamanho do palácio, maior que o templo que ele construiu','As viagens do rei às terras distantes de Ofir e Sabá'],
    com:'Conforme o mandado de Moisés... e conforme a ordem de Davi (2Cr 8:13-14).', refs:'2Cr 8:12-16'},
   {q:'Que diferença há entre a fala da rainha em Reis e em Crônicas?',
    com:'Em Crônicas, Salomão está "sobre o seu trono", o trono do Senhor: o reino de Davi é o reino de Deus (2Cr 9:8; 1Cr 29:23).', refs:'1Rs 10:9; 2Cr 9:8'},
   {q:'Por que Crônicas não conta a queda de Salomão?',
    ops:['Para destacar Salomão como construtor do templo e sinal do reino de paz','Porque Salomão nunca chegou a cair, e o livro dos Reis se enganou sobre isso','Porque o autor não conhecia a história das mulheres estrangeiras do rei'],
    com:'Os leitores conheciam Reis; Crônicas apresenta o ideal que aponta para o Messias.', refs:'1Rs 11; 2Cr 9'}
  ],
  comparar:{t:'as nações vêm ao rei', passagens:[
    {ref:'2Cr 9:23', t:'Todos os reis da terra procuravam ver o rosto de Salomão.'},
    {ref:'Sl 72:11', t:'Todos os reis se prostrarão perante ele; todas as nações o servirão.'},
    {ref:'Mt 2:11', t:'Prostrando-se, o adoraram; e... ofertaram-lhe dádivas.'}],
   q:'O que essas passagens mostram?',
   com:'O que as nações fizeram com Salomão é um prenúncio do que farão com Cristo.'},
  cristo:'A rainha de Sabá viu Salomão sentado no trono do Senhor e louvou a Deus. Jesus é mais do que Salomão (Mt 12:42): ele se assentou no trono de Deus à direita do Pai (Hb 1:3,8), e todas as nações virão adorá-lo (Ap 15:4). Os magos fizeram o caminho da rainha e trouxeram presentes ao Menino (Mt 2:11).',
  aplicar:['Mantenha o seu "culto diário": separe um tempo fixo com Deus cada dia.','Leve a Jesus uma pergunta difícil, como a rainha levou a Salomão.']
 }});

/* ===================== 2Cr 10–12 ===================== */
CAPS.push({...REIS, id:'c2-05', title:'2 Crônicas 10–12: Roboão, segundo Crônicas', ref:'2Cr 10–12',
 scenes:[
  {place:'Às tuas tendas, ó Israel', ref:'2Cr 10', bg:'siquem', cue:'luto', flags:{gente:[{id:'roboao',nm:'Roboão',r:'laB',x:170},{id:'jeroboao',nm:'Jeroboão',r:'laD',x:240}]},
   hot:[{n:'divisao2',x:300,y:240,label:'Esta mudança vinha de Deus'}], beats:[
    {nar:'Roboão foi a Siquém, e o povo pediu que aliviasse o jugo. Ele desprezou o conselho dos anciãos e respondeu com dureza, e Israel disse: que parte temos nós em Davi? Cada um às suas tendas, ó Israel!', ref:'2Cr 10:1-16'},
    {game:'lacuna', w:'tendas', ops:['armas','casas']},
    {game:'texto', q:'Segundo Crônicas, de onde vinha a mudança?', ops:['De Deus, para cumprir a palavra de Aías','Só do erro de Roboão','Do Egito'], ref:'2Cr 10:15', tip:'Deus governa a história.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os levitas deixaram as suas terras', ref:'2Cr 11', bg:'estrada', cue:'alianca', flags:{gente:LEV.concat([{id:'levita',nm:'Levita',k:'woman',r:'laE',x:200}])},
   hot:[{n:'levitas2',x:300,y:240,label:'Os que buscavam ao Senhor'}], beats:[
    {nar:'Os sacerdotes e os levitas de todo o Israel deixaram os seus arrabaldes e as suas possessões e vieram a Judá e a Jerusalém, porque Jeroboão os rejeitara e fizera os bezerros.', ref:'2Cr 11:13-15'},
    {nar:'E, após eles, de todas as tribos de Israel, os que deram o seu coração a buscarem o Senhor, Deus de Israel, vieram a Jerusalém para sacrificar ao Senhor, Deus de seus pais.', ref:'2Cr 11:16'},
    {game:'lacuna', w:'coração', ops:['ouro','terreno']},
    {game:'texto', q:'O que os fiéis do norte fizeram quando Jeroboão fez os bezerros?', ops:['Deixaram as suas terras e vieram adorar em Jerusalém','Aceitaram os bezerros','Fugiram para o Egito'], ref:'2Cr 11:13-16', tip:'Custou caro, mas buscaram a Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor é justo', ref:'2Cr 12', bg:'templo', cue:'luto', flags:{gente:[{id:'roboao',nm:'Roboão',r:'laB',x:160,ex:'chora'},{id:'semaias',nm:'Semaías',k:'old',r:'laA',x:240}]},
   hot:[{n:'sisaque2',x:300,y:240,label:'Servir a Deus ou servir aos reis'}], beats:[
    {nar:'Quando Roboão se fortaleceu, deixou a lei do Senhor, e todo o Israel com ele. Sisaque, rei do Egito, subiu contra Jerusalém. O profeta Semaías disse: vós me deixastes a mim, e eu também vos deixei na mão de Sisaque.', ref:'2Cr 12:1-5'},
    {nar:'Então, se humilharam os príncipes de Israel e o rei e disseram: o Senhor é justo. E o Senhor disse: humilharam-se; não os destruirei; mas serão seus servos, para que conheçam a diferença entre a minha servidão e a servidão dos reinos da terra.', ref:'2Cr 12:6-8'},
    {game:'lacuna', w:'justo', ops:['longe','cruel']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Roboão responde com dureza','Às tuas tendas, ó Israel','Os levitas vêm a Jerusalém','Roboão deixa a lei do Senhor','Sisaque sobe contra Jerusalém','O rei se humilha: o Senhor é justo'], ref:'2Cr 10–12', done:'Quando o rei se humilhou, Deus não o destruiu, mas deixou uma lição: servir a Deus é muito melhor que servir aos reinos da terra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Humilharam-se os príncipes de Israel e o rei e disseram: O Senhor é justo', ref:'2Cr 12:6'}
  ]}
 ],
 notes:{
  divisao2:{tipo:'teo', t:'Esta mudança vinha de Deus', p:['Crônicas repete quase igual a história de 1 Reis 12, mas não conta o reinado de Jeroboão: o foco fica em Judá e na casa de Davi (2Cr 10).','O texto diz que a mudança vinha de Deus, para confirmar a palavra de Aías (2Cr 10:15). Deus usou até a dureza de Roboão para cumprir o que tinha dito.'], src:'1Rs 11:29-39; 12:1-24; 2Cr 10; Pv 21:1.'},
  levitas2:{tipo:'teo', t:'Os que buscavam ao Senhor', p:['Só Crônicas conta esta migração: sacerdotes e levitas do norte deixaram casas e terras para adorar em Jerusalém, e com eles vieram fiéis de todas as tribos (2Cr 11:13-16).','"Buscar ao Senhor" custou caro, mas fortaleceu Judá três anos, enquanto andaram no caminho de Davi e de Salomão (2Cr 11:17). O verdadeiro Israel não era definido só pela tribo, mas pelo coração que busca a Deus.'], src:'2Cr 11:13-17; 15:9; 30:11; Rm 2:28-29.'},
  sisaque2:{tipo:'teo', t:'Servir a Deus ou servir aos reis', p:['Sisaque (Sheshonq I) invadiu Judá por volta de 925 a.C.; a sua lista de cidades no templo de Carnaque confirma a campanha (2Cr 12:2-4).','Crônicas acrescenta o profeta Semaías e a humilhação do rei: o Senhor é justo. Deus poupou Judá, mas os fez servos do Egito por um tempo, para aprenderem a diferença entre servir a Deus e servir aos reinos da terra (2Cr 12:6-8).'], src:'1Rs 14:25-28; 2Cr 12; Mt 11:29-30.'}
 },
 endTitle:'A diferença entre os dois serviços', endText:'Roboão respondeu com dureza ao povo, e as dez tribos do norte disseram: cada um às suas tendas, ó Israel. Crônicas conta que os sacerdotes, os levitas e todos os que buscavam a Deus em Israel deixaram as suas terras e foram para Jerusalém, porque Jeroboão tinha feito bezerros. Mas, quando Roboão se fortaleceu, deixou a lei do Senhor, e Sisaque, rei do Egito, subiu contra Jerusalém. O rei e os príncipes se humilharam e disseram: o Senhor é justo. Deus não os destruiu, mas os ensinou que servir a ele é melhor que servir aos reis da terra.',
 events:[['Às tuas tendas, ó Israel','2Cr 10:16'],['A mudança vinha de Deus','2Cr 10:15'],['Os levitas vêm a Jerusalém','2Cr 11:14'],['Roboão deixa a lei','2Cr 12:1'],['Sisaque sobe','2Cr 12:2'],['O Senhor é justo','2Cr 12:6']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O meu jugo é suave, e o meu fardo é leve.','Mt 11:30'],['Qualquer que tiver deixado casas... por amor de mim receberá cem vezes tanto.','Mt 19:29'],['Deus resiste aos soberbos, dá, porém, graça aos humildes.','1Pe 5:5']]},
 promessa:{t:'Deus não destrói quem se humilha', ref:'2Cr 12:7'},
 versiculo:{v:'Humilharam-se os príncipes de Israel e o rei e disseram: O Senhor é justo', ref:'2Cr 12:6'},
 conversa:['O que o povo gritou em Siquém? (2Cr 10:16)','Por que os levitas foram para Jerusalém? (2Cr 11:14)','O que o rei disse quando se humilhou? (2Cr 12:6)'],
 read:'Leiam 2 Crônicas 11:13-17 e Mateus 19:29. Perguntem: o que buscar a Deus já me custou ou pode me custar?',
 estudo:{
  leitura:'1 Reis 12; 14:21-31; 2 Crônicas 10–12; Mateus 11:28-30; 19:27-29; 1 Pedro 5:5-6',
  interpretar:[
   {q:'Que história só Crônicas conta nestes capítulos?',
    ops:['A migração dos levitas e fiéis do norte para Jerusalém','A viagem de Roboão à terra de Sabá em busca de ouro novo','A morte de Jeroboão na batalha contra os filhos de Judá'],
    com:'Os que deram o seu coração a buscarem o Senhor... vieram a Jerusalém (2Cr 11:16).', refs:'2Cr 11:13-17'},
   {q:'Por que Sisaque pôde atacar Jerusalém?',
    com:'Porque Roboão e o povo deixaram a lei do Senhor quando se fortaleceram (2Cr 12:1-2,5).', refs:'2Cr 12:1-5'},
   {q:'Que lição Deus quis ensinar com a servidão ao Egito?',
    ops:['A diferença entre servir a Deus e servir aos reinos da terra','Que o Egito era um senhor melhor do que os reis da casa de Davi','A importância de ter um exército mais forte do que o dos vizinhos'],
    com:'Para que conheçam a diferença entre a minha servidão e a servidão dos reinos da terra (2Cr 12:8).', refs:'2Cr 12:6-8'}
  ],
  comparar:{t:'os dois serviços', passagens:[
    {ref:'2Cr 12:8', t:'A diferença entre a minha servidão e a servidão dos reinos da terra.'},
    {ref:'Mt 6:24', t:'Ninguém pode servir a dois senhores.'},
    {ref:'Mt 11:30', t:'O meu jugo é suave, e o meu fardo é leve.'}],
   q:'O que essas passagens mostram?',
   com:'Servir aos senhores deste mundo é pesado; servir a Deus em Cristo é descanso.'},
  cristo:'Judá aprendeu, pela dor, que servir aos reinos da terra é pesado e servir a Deus é bom. Jesus diz: tomai o meu jugo, porque é suave (Mt 11:29-30). E os levitas que deixaram tudo para buscar a Deus lembram a promessa de Jesus: quem deixar casas ou terras por amor dele receberá muito mais (Mt 19:29).',
  aplicar:['Pense: a quem você tem servido mais, a Deus ou às exigências do mundo?','Quando errar, diga como Roboão: o Senhor é justo, e volte para ele.']
 }});

/* ===================== 2Cr 13–16 ===================== */
CAPS.push({...REIS, id:'c2-06', title:'2 Crônicas 13–16: Abias e Asa', ref:'2Cr 13–16',
 scenes:[
  {place:'Deus está conosco, à nossa frente', ref:'2Cr 13', bg:'tabor', cue:'alianca', flags:{gente:[{id:'abias',nm:'Abias',r:'laB',x:200}]},
   hot:[{n:'abias2',x:300,y:240,label:'Um concerto de sal'}], beats:[
    {nar:'Abias, rei de Judá, pôs-se em pé sobre o monte Zemaraim e falou a Jeroboão e a todo o Israel, que vinham com o dobro de soldados.', ref:'2Cr 13:3-4'},
    {who:'Abias', t:'Eis que Deus está conosco, à nossa frente, e os seus sacerdotes, tocando com as trombetas. Ó filhos de Israel, não pelejeis contra o Senhor, Deus de vossos pais, porque não prosperareis.', ref:'2Cr 13:12'},
    {game:'lacuna', w:'conosco', ops:['contra','longe']},
    {game:'texto', q:'Por que Judá venceu, segundo Crônicas?', ops:['Porque confiaram no Senhor, Deus de seus pais','Porque tinham mais soldados','Porque Jeroboão fugiu antes'], ref:'2Cr 13:18', tip:'Eram a metade em número.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Nada para ti é ajudar', ref:'2Cr 14–15', bg:'deserto', cue:'alianca', flags:{gente:[{id:'asa',nm:'Asa',r:'laC',x:160},{id:'azarias',nm:'Azarias',k:'old',r:'laA',x:240}]},
   hot:[{n:'asa2',x:300,y:240,label:'Um milhão de etíopes'}], beats:[
    {who:'Asa', t:'Senhor, nada para ti é ajudar, quer o poderoso quer o de nenhuma força; ajuda-nos, pois, Senhor, nosso Deus, porque em ti confiamos e no teu nome viemos contra esta multidão.', ref:'2Cr 14:11'},
    {game:'lacuna', w:'confiamos', ops:['lutamos','fugimos']},
    {who:'Azarias', t:'O Senhor está convosco, enquanto vós estais com ele; e, se o buscardes, o achareis; porém, se o deixardes, vos deixará.', ref:'2Cr 15:2'},
    {game:'texto', q:'Qual foi a mensagem do profeta Azarias?', ops:['Deus está com quem está com ele e se deixa achar por quem o busca','Deus está com todos, façam o que fizerem','Asa devia desistir'], ref:'2Cr 15:2', tip:'Buscar e achar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os olhos do Senhor', ref:'2Cr 16', bg:'palacio', cue:'luto', flags:{trono:false, gente:[{id:'asa',nm:'Asa',k:'old',r:'laC',x:160},{id:'hanani',nm:'Hanani',k:'old',r:'laD',x:240}]},
   hot:[{n:'hanani',x:300,y:240,label:'Confiou nos médicos'}], beats:[
    {nar:'Anos depois, Asa pagou ao rei da Síria com os tesouros do templo para lutar contra Israel. O vidente Hanani lhe disse:', ref:'2Cr 16:1-7'},
    {who:'Hanani', t:'Quanto ao Senhor, seus olhos passam por toda a terra, para mostrar-se forte para com aqueles cujo coração é perfeito para com ele.', ref:'2Cr 16:9'},
    {game:'lacuna', w:'olhos', ops:['mãos','anjos']},
    {nar:'Asa se indignou e prendeu o vidente. Na velhice, adoeceu dos pés, e nem na sua enfermidade buscou ao Senhor, mas, antes, aos médicos.', ref:'2Cr 16:10-12'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Abias: Deus está conosco','Judá vence o dobro de soldados','Asa ora contra os etíopes','Azarias: se o buscardes, o achareis','Asa compra a Síria com o tesouro','Hanani: os olhos do Senhor'], ref:'2Cr 13–16', done:'Asa começou confiando e terminou confiando nos homens. Os olhos de Deus procuram corações inteiros até o fim.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor está convosco, enquanto vós estais com ele; e, se o buscardes, o achareis', ref:'2Cr 15:2'}
  ]}
 ],
 notes:{
  abias2:{tipo:'hist', t:'Um concerto de sal', p:['1 Reis diz pouco de Abias (1Rs 15:1-8); Crônicas registra o seu discurso: o reino foi dado a Davi por um "concerto de sal", isto é, permanente (2Cr 13:5), e Judá mantinha os sacerdotes e o culto verdadeiros (2Cr 13:10-11).','Cercados por uma emboscada, eles clamaram ao Senhor, os sacerdotes tocaram as trombetas, e Deus feriu Jeroboão (2Cr 13:14-15). Prevaleceram porque se estribaram no Senhor (2Cr 13:18).'], src:'Nm 18:19; 1Rs 15:1-8; 2Cr 13.'},
  asa2:{tipo:'teo', t:'Um milhão de etíopes', p:['Zerá, o etíope (cuxita), veio com um exército enorme (2Cr 14:9). A oração de Asa é um modelo: para Deus não faz diferença ajudar o forte ou o fraco; em ti confiamos (2Cr 14:11).','Depois da vitória, o profeta Azarias disse: o Senhor está convosco enquanto estais com ele (2Cr 15:2). Asa fez uma grande reforma, e o povo buscou ao Senhor de todo o coração e o achou (2Cr 15:12-15).'], src:'2Cr 14–15; Jr 29:13; Tg 4:8.'},
  hanani:{tipo:'teo', t:'Confiou nos médicos', p:['No fim, Asa confiou no rei da Síria em vez de Deus e usou o tesouro do templo para comprá-lo (2Cr 16:1-6). Hanani lembrou a vitória contra os etíopes: por que não confiar agora? (2Cr 16:7-8).','"Os olhos do Senhor passam por toda a terra" (2Cr 16:9): Deus procura corações inteiros para mostrar a sua força. O problema não foram os médicos, mas não buscar ao Senhor (2Cr 16:12).'], src:'1Rs 15:9-24; 2Cr 16; Sl 33:18; Jr 17:5-8.'}
 },
 endTitle:'Os olhos do Senhor', endText:'Abias, rei de Judá, enfrentou um exército com o dobro de soldados e disse: Deus está conosco, à nossa frente; não luteis contra o Senhor. Judá clamou a Deus e venceu. O rei Asa, diante de um exército enorme de etíopes, orou: para ti não faz diferença ajudar o forte ou o fraco; em ti confiamos. E venceu. O profeta Azarias disse: Deus está convosco enquanto estais com ele; se o buscardes, o achareis. Mas, anos depois, Asa confiou no rei da Síria. Hanani avisou: os olhos do Senhor procuram corações inteiros. Na doença, Asa não buscou a Deus.',
 events:[['Abias no monte Zemaraim','2Cr 13:4'],['Deus está conosco','2Cr 13:12'],['Asa ora contra os etíopes','2Cr 14:11'],['Se o buscardes, o achareis','2Cr 15:2'],['O tesouro dado à Síria','2Cr 16:2'],['Os olhos do Senhor','2Cr 16:9']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Se Deus é por nós, quem será contra nós?','Rm 8:31'],['Chegai-vos a Deus, e ele se chegará a vós.','Tg 4:8'],['Aquele que perseverar até ao fim será salvo.','Mt 24:13']]},
 promessa:{t:'Deus se deixa achar por quem o busca', ref:'2Cr 15:2'},
 versiculo:{v:'O Senhor está convosco, enquanto vós estais com ele; e, se o buscardes, o achareis', ref:'2Cr 15:2'},
 conversa:['O que Abias disse sobre Deus? (2Cr 13:12)','Como Asa orou contra os etíopes? (2Cr 14:11)','O que os olhos do Senhor procuram? (2Cr 16:9)'],
 read:'Leiam 2 Crônicas 14:11 e 16:9. Perguntem: em quem eu confio quando o problema é grande?',
 estudo:{
  leitura:'1 Reis 15:1-24; 2 Crônicas 13–16; Salmo 20:7; Jeremias 17:5-8; 29:13; Tiago 4:8; Hebreus 3:14',
  interpretar:[
   {q:'Em que Abias confiou?',
    ops:['No Senhor e no culto verdadeiro mantido em Judá','No tamanho do seu exército, que era o dobro do inimigo','Na aliança que tinha feito com o rei da Síria'],
    com:'Prevaleceram os filhos de Judá, porque confiaram no Senhor (2Cr 13:18).', refs:'2Cr 13:10-18'},
   {q:'O que a oração de Asa ensina?',
    com:'Que a vitória não depende da nossa força, porque para Deus tanto faz ajudar o forte ou o fraco (2Cr 14:11).', refs:'2Cr 14:9-15'},
   {q:'Qual foi o erro de Asa no fim da vida?',
    ops:['Confiar nos homens em vez de buscar ao Senhor','Deixar de pagar os médicos que cuidavam dele','Buscar ao Senhor sem consultar os seus generais'],
    com:'Confiaste no rei da Síria... nem na sua enfermidade buscou ao Senhor (2Cr 16:7,12).', refs:'2Cr 16:7-12'}
  ],
  comparar:{t:'buscar e achar', passagens:[
    {ref:'2Cr 15:2', t:'Se o buscardes, o achareis.'},
    {ref:'Jr 29:13', t:'E buscar-me-eis e me achareis quando me buscardes de todo o vosso coração.'},
    {ref:'Mt 7:7', t:'Buscai e encontrareis.'}],
   q:'O que essas passagens mostram?',
   com:'Deus promete ser achado por quem o busca de todo o coração.'},
  cristo:'Asa começou confiando em Deus e terminou confiando nos homens. Jesus confiou no Pai até a cruz: Pai, nas tuas mãos entrego o meu espírito (Lc 23:46). Ele é o único coração perfeito que os olhos de Deus encontraram, e, unidos a ele, somos sustentados até o fim (Fp 1:6). Nele, Deus está conosco, à nossa frente (Mt 28:20).',
  aplicar:['Ore a oração de Asa (2Cr 14:11) por um problema que parece grande demais.','Peça a Deus para terminar bem: confiar nele também na velhice e na doença.']
 }});

/* ===================== 2Cr 17–20 ===================== */
CAPS.push({...REIS, id:'c2-07', title:'2 Crônicas 17–20: Josafá, os nossos olhos estão em ti', ref:'2Cr 17–20',
 scenes:[
  {place:'O livro da lei pelas cidades', ref:'2Cr 17; 19', bg:'portas', cue:'alianca', flags:{aberto:true, gente:LEV.concat([{id:'josafa',nm:'Josafá',r:'laC',x:200}])},
   hot:[{n:'ensino',x:300,y:240,label:'Juízes que temem a Deus'}], beats:[
    {nar:'Josafá buscou ao Deus de seu pai e mandou príncipes, levitas e sacerdotes ensinarem em Judá, tendo consigo o livro da Lei do Senhor; e rodearam todas as cidades de Judá, ensinando o povo.', ref:'2Cr 17:3-9'},
    {game:'lacuna', w:'livro', ops:['ouro','exército']},
    {nar:'Depois, pôs juízes nas cidades e lhes disse: vede o que fazeis, porque não julgais da parte do homem, senão da parte do Senhor. Com o Senhor, nosso Deus, não há iniquidade, nem acepção de pessoas, nem aceitação de suborno.', ref:'2Cr 19:5-7'},
    {game:'texto', q:'O que Josafá mandou fazer pelas cidades de Judá?', ops:['Ensinar o povo com o livro da Lei','Recolher impostos','Construir altares'], ref:'2Cr 17:9', tip:'Uma reforma pela Palavra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não sabemos o que fazer', ref:'2Cr 20:1-17', bg:'templo', cue:'alianca', flags:{gente:[{id:'josafa',nm:'Josafá',r:'laC',x:170},{id:'jaaziel',nm:'Jaaziel',r:'laA',x:240}]},
   hot:[{n:'olhos',x:300,y:240,label:'Moabe, Amom e Seir'}], beats:[
    {nar:'Moabitas, amonitas e os do monte Seir vieram contra Josafá. Ele temeu, buscou ao Senhor e apregoou jejum em todo o Judá. No templo, orou:', ref:'2Cr 20:1-5'},
    {who:'Josafá', t:'Ah! nosso Deus, porventura, não executarás tu o teu juízo sobre eles? Porque em nós não há força perante esta grande multidão; e não sabemos nós o que faremos; porém os nossos olhos estão postos em ti.', ref:'2Cr 20:12'},
    {game:'lacuna', w:'olhos', ops:['mãos','pés']},
    {who:'Jaaziel', t:'Não temais, nem vos assusteis por causa desta grande multidão, pois a peleja não é vossa, senão de Deus.', ref:'2Cr 20:15'},
    {game:'texto', q:'De quem era a batalha, segundo o profeta?', ops:['De Deus','De Josafá','Dos levitas'], ref:'2Cr 20:15', tip:'O povo só precisava ficar firme e ver.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Cantores à frente do exército', ref:'2Cr 20:18-30', bg:'deserto', cue:'alianca', flags:{gente:LEV.concat([{id:'cantor',nm:'Cantor',r:'laC',x:200}])},
   hot:[{n:'beraca',x:300,y:240,label:'O vale de Beraca'}], beats:[
    {nar:'Josafá disse: crede no Senhor, vosso Deus, e estareis seguros. E pôs cantores que, vestidos de ornamentos sagrados, iam adiante dos armados, dizendo: louvai ao Senhor, porque a sua benignidade dura para sempre.', ref:'2Cr 20:20-21'},
    {game:'lacuna', w:'cantores', ops:['carros','muros']},
    {nar:'E, quando começaram a cantar e a dar louvores, o Senhor pôs emboscadas contra os inimigos, e eles se destruíram uns aos outros. Ao quarto dia, ajuntaram-se no vale de Beraca, que quer dizer bênção, e ali louvaram ao Senhor.', ref:'2Cr 20:22-26'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Josafá manda ensinar a Lei','Põe juízes nas cidades','Três povos vêm contra Judá','Os nossos olhos estão postos em ti','A peleja não é vossa','Os cantores vão à frente'], ref:'2Cr 17–20', done:'Sem saber o que fazer, Josafá olhou para Deus; o povo cantou, e Deus lutou por eles.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não sabemos nós o que faremos; porém os nossos olhos estão postos em ti', ref:'2Cr 20:12'}
  ]}
 ],
 notes:{
  ensino:{tipo:'teo', t:'Juízes que temem a Deus', p:['Josafá começou com uma reforma pela Palavra: mestres levaram o livro da Lei a todas as cidades (2Cr 17:7-9). Deus deu paz a Judá, e o temor do Senhor caiu sobre as nações vizinhas (2Cr 17:10).','Depois da aliança infeliz com Acabe, o vidente Jeú o repreendeu (2Cr 19:2), e Josafá voltou a ensinar o povo e nomeou juízes justos: julgai no temor do Senhor (2Cr 19:4-9).'], src:'Dt 16:18-20; 2Cr 17; 18–19; Ne 8:7-8.'},
  olhos:{tipo:'teo', t:'Moabe, Amom e Seir', p:['A oração de Josafá lembra quem Deus é, o que ele fez e o que prometeu na dedicação do templo (2Cr 20:6-9; 6:28-30). Termina com uma confissão honesta: não sabemos o que fazer, mas os nossos olhos estão em ti (2Cr 20:12).','Todo Judá estava em pé diante do Senhor, até as crianças e as mulheres (2Cr 20:13). O Espírito veio sobre Jaaziel, um levita, que disse: a peleja não é vossa, mas de Deus (2Cr 20:14-17; Êx 14:13).'], src:'Êx 14:13-14; 2Cr 6:28-30; 20:1-17; Sl 123:1-2.'},
  beraca:{tipo:'hist', t:'O vale de Beraca', p:['Josafá pôs o louvor à frente do exército: fé em ação (2Cr 20:20-21). Quando começaram a cantar, Deus confundiu os inimigos (2Cr 20:22-23).','Recolheram despojos por três dias e, no quarto, deram ao lugar o nome de vale de Beraca, "bênção" (2Cr 20:25-26). Voltaram a Jerusalém com alegria, com alaúdes, harpas e trombetas (2Cr 20:27-28).'], src:'2Cr 20:18-30; 2Rs 3; Sl 149:6.'}
 },
 endTitle:'Os nossos olhos estão em ti', endText:'Josafá buscou a Deus e mandou levitas e sacerdotes ensinarem o livro da Lei em todas as cidades de Judá; pôs juízes justos, lembrando que julgavam da parte do Senhor. Quando moabitas, amonitas e edomitas vieram contra ele, Josafá teve medo, chamou o povo para jejuar e orou: não sabemos o que fazer, mas os nossos olhos estão postos em ti. O levita Jaaziel profetizou: não temais, a batalha não é vossa, mas de Deus. Josafá pôs cantores à frente do exército louvando, e Deus derrotou os inimigos. O povo bendisse a Deus no vale de Beraca.',
 events:[['O livro da Lei pelas cidades','2Cr 17:9'],['Juízes no temor do Senhor','2Cr 19:7'],['Três povos contra Judá','2Cr 20:1'],['Os nossos olhos estão em ti','2Cr 20:12'],['A peleja é de Deus','2Cr 20:15'],['O vale de Beraca','2Cr 20:26']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Olhando para Jesus, autor e consumador da fé.','Hb 12:2'],['Graças a Deus, que nos dá a vitória por nosso Senhor Jesus Cristo.','1Co 15:57'],['Por volta da meia-noite, Paulo e Silas oravam e cantavam hinos a Deus.','At 16:25']]},
 promessa:{t:'A peleja não é vossa, senão de Deus', ref:'2Cr 20:15'},
 versiculo:{v:'Não sabemos nós o que faremos; porém os nossos olhos estão postos em ti', ref:'2Cr 20:12'},
 conversa:['O que os levitas levavam pelas cidades? (2Cr 17:9)','O que Josafá disse quando não sabia o que fazer? (2Cr 20:12)','Quem foi à frente do exército? (2Cr 20:21)'],
 read:'Leiam 2 Crônicas 20:12-22 e Hebreus 12:1-2. Perguntem: em que situação eu não sei o que fazer e preciso pôr os olhos em Deus?',
 estudo:{
  leitura:'Êxodo 14:13-14; 2 Crônicas 17–20; Salmo 123; Atos 16:22-26; 1 Coríntios 15:57; Hebreus 12:1-2',
  interpretar:[
   {q:'Como Josafá começou a reforma de Judá?',
    ops:['Ensinando o livro da Lei em todas as cidades','Dobrando os impostos de todas as cidades do reino','Expulsando os levitas que moravam em Jerusalém'],
    com:'Tendo consigo o livro da Lei do Senhor; e rodearam todas as cidades de Judá (2Cr 17:9).', refs:'2Cr 17:7-10'},
   {q:'O que a oração de Josafá ensina?',
    com:'Lembrar quem Deus é e o que prometeu, confessar a fraqueza e pôr os olhos nele (2Cr 20:6-12).', refs:'2Cr 20:5-13'},
   {q:'Por que os cantores foram à frente do exército?',
    ops:['Para mostrar que confiavam que a batalha era de Deus','Para distrair o inimigo enquanto os soldados davam a volta','Porque os soldados tinham medo e se recusaram a lutar'],
    com:'Crede no Senhor... e pôs cantores... que iam adiante dos armados (2Cr 20:20-21).', refs:'2Cr 20:18-22'}
  ],
  comparar:{t:'a batalha é do Senhor', passagens:[
    {ref:'Êx 14:14', t:'O Senhor pelejará por vós, e vos calareis.'},
    {ref:'1Sm 17:47', t:'Do Senhor é a guerra.'},
    {ref:'2Cr 20:15', t:'A peleja não é vossa, senão de Deus.'}],
   q:'O que essas passagens mostram?',
   com:'No mar Vermelho, no vale de Elá e no deserto de Tecoa, a mesma verdade: Deus luta pelo seu povo.'},
  cristo:'Josafá não sabia o que fazer e pôs os olhos em Deus; a batalha era do Senhor. A maior batalha, contra o pecado e a morte, Jesus lutou sozinho na cruz e venceu (Cl 2:15). Por isso corremos olhando para Jesus, autor e consumador da fé (Hb 12:2), e cantamos antes de ver a vitória completa: graças a Deus, que nos dá a vitória por Cristo (1Co 15:57).',
  aplicar:['Ore com as palavras de Josafá sobre algo em que você não sabe o que fazer.','Cante um louvor a Deus hoje antes de ver a resposta, como os cantores de Judá.']
 }});

})();
