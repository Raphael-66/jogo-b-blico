/* 1 Reis capítulo por capítulo, lote 2: o reino dividido (1Rs 12 – 22) e a revisão de 1 Reis. */
window.CAPS = window.CAPS || [];
(function(){
const ROBOAO = {id:'roboao', nm:'Roboão', r:'laB'}, JEROB = {id:'jeroboao', nm:'Jeroboão', r:'laD'};
const ELIAS = {id:'elias', nm:'Elias', k:'old', r:'laD'}, ACABE = {id:'acabe', nm:'Acabe', r:'laB', s:1.05}, JEZ = {id:'jezabel', nm:'Jezabel', k:'woman', r:'laB'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:110},{id:'povo',nm:'Israelita',r:'laA',x:290},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:330}];
const ERA = {era:'reis', eraName:'O reino dividido: Israel e Judá'};

/* ===================== 1Rs 12:1-24 ===================== */
CAPS.push({...ERA, id:'rs-09', title:'1 Reis 12: Roboão e a divisão do reino', ref:'1Rs 12:1-24',
 scenes:[
  {place:'Siquém', ref:'1Rs 12:1-5', bg:'siquem', cue:'sonho', flags:{gente:[{...ROBOAO, x:170},{...JEROB, x:240}]},
   hot:[{n:'jugo',x:300,y:240,label:'O pesado jugo'}], beats:[
    {nar:'Roboão foi a Siquém, porque todo o Israel viera ali para o fazerem rei. Jeroboão voltou do Egito, e ele e toda a congregação falaram a Roboão:', ref:'1Rs 12:1-3'},
    {who:'O povo', t:'Teu pai agravou o nosso jugo; agora, pois, alivia tu a dura servidão de teu pai e o seu pesado jugo que nos impôs, e nós te serviremos.', ref:'1Rs 12:4'},
    {game:'lacuna', w:'jugo', ops:['trono','templo']},
    {game:'texto', q:'O que o povo pediu a Roboão?', ops:['Que aliviasse o trabalho pesado que Salomão impusera','Que construísse outro templo','Que fizesse guerra ao Egito'], ref:'1Rs 12:4', tip:'Eles prometeram servi-lo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Dois conselhos', ref:'1Rs 12:6-15', bg:'palacio', cue:'luto', flags:{trono:false, gente:[{id:'velho',nm:'Ancião',k:'old',r:'laA',x:110},{...ROBOAO, x:200},{id:'jovem',nm:'Jovem',r:'laE',x:290,b:false}]},
   hot:[{n:'conselho2',x:300,y:240,label:'Servo deste povo'}], beats:[
    {who:'Os anciãos', t:'Se hoje fores servo deste povo, e o servires, e, respondendo-lhe, lhe falares boas palavras, todos os dias serão teus servos.', ref:'1Rs 12:7'},
    {game:'lacuna', w:'servo', ops:['senhor','juiz']},
    {who:'Roboão', t:'Meu pai agravou o vosso jugo, porém eu ainda aumentarei o vosso jugo; meu pai vos castigou com açoites, porém eu vos castigarei com escorpiões.', ref:'1Rs 12:14'},
    {game:'texto', q:'Que conselho Roboão seguiu?', ops:['O dos jovens que cresceram com ele','O dos anciãos que serviram Salomão','O do profeta'], ref:'1Rs 12:8,13-14', tip:'Ele desprezou o conselho da experiência.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Às tuas tendas, ó Israel!', ref:'1Rs 12:16-24', bg:'estrada', cue:'luto', flags:{gente:POVO},
   hot:[{n:'divisao',x:300,y:240,label:'Eu é que fiz esta obra'}], beats:[
    {who:'O povo', t:'Que parte temos nós em Davi? Não há para nós herança no filho de Jessé. Às tuas tendas, ó Israel!', ref:'1Rs 12:16'},
    {game:'lacuna', w:'tendas', ops:['armas','casas']},
    {nar:'Roboão juntou cento e oitenta mil homens para pelejar, mas veio a palavra de Deus a Semaías: não subireis, nem pelejareis contra vossos irmãos; volte cada um para a sua casa, porque eu é que fiz esta obra.', ref:'1Rs 12:21-24'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Israel vai a Siquém','O povo pede alívio','Os anciãos aconselham servir','Roboão segue os jovens','Às tuas tendas, ó Israel!','Deus proíbe a guerra entre irmãos'], ref:'1Rs 12:1-24', done:'A dureza de Roboão dividiu o reino, mas por trás de tudo se cumpria a palavra de Deus dita por Aías.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Se hoje fores servo deste povo... todos os dias serão teus servos', ref:'1Rs 12:7'}
  ]}
 ],
 notes:{
  jugo:{tipo:'hist', t:'O pesado jugo', p:['Siquém era a cidade da aliança de Josué (Js 24) e o centro das tribos do norte. O reino unido já estava rachado desde Davi (2Sm 19:41-43; 20:1), e as obras de Salomão pesaram sobre o povo com impostos e trabalho forçado (1Rs 4:7; 5:13-14).','Jeroboão, a quem Aías prometera dez tribos (1Rs 11:29-31), voltou do Egito e falou pelo povo (1Rs 12:2-3). O pedido era razoável: alivia, e nós te serviremos.'], src:'Js 24; 2Sm 20:1; 1Rs 4:7; 5:13-14; 11:26-40; 12:1-5.'},
  conselho2:{tipo:'teo', t:'Servo deste povo', p:['Os anciãos deram o conselho que Jesus ensinaria mil anos depois: quem quiser ser o maior, seja o servo (1Rs 12:7; Mc 10:43-44). Henry anota simplesmente que Roboão respondeu ao povo segundo o conselho dos jovens.','A resposta dura (açoites e escorpiões) mostrava um rei que queria ser servido, não servir (1Rs 12:14). Mas o texto diz que esta mudança vinha do Senhor, para cumprir a palavra de Aías (1Rs 12:15): Deus governa até as decisões tolas dos reis (Pv 21:1).'], src:'1Rs 12:6-15; Pv 15:1; 21:1; Mc 10:42-45; Matthew Henry, Comentário sobre 1 Reis 12.'},
  divisao:{tipo:'hist', t:'Eu é que fiz esta obra', p:['O grito "às tuas tendas" repete o de Seba (2Sm 20:1). As dez tribos do norte fizeram Jeroboão rei; Roboão ficou com Judá e Benjamim (1Rs 12:16-21). Começava a história dos dois reinos: Israel, ao norte, e Judá, ao sul.','Roboão quis guerra, mas Deus mandou parar: eu é que fiz esta obra (1Rs 12:24). Em Judá continuaria a linhagem de Davi, da qual viria o Messias (1Rs 11:36).'], src:'2Sm 20:1; 1Rs 11:36; 12:16-24; 2Cr 10–11.'}
 },
 endTitle:'O reino dividido', endText:'Depois da morte de Salomão, Israel foi a Siquém para fazer Roboão rei. O povo pediu: alivia o jugo pesado de teu pai, e nós te serviremos. Os anciãos aconselharam: sê servo deste povo e eles te servirão para sempre. Mas Roboão seguiu os jovens e respondeu com dureza: eu aumentarei o vosso jugo. As dez tribos do norte gritaram: às tuas tendas, ó Israel! e fizeram Jeroboão rei. Roboão quis guerra, mas Deus disse: não luteis contra vossos irmãos; eu é que fiz esta obra.',
 events:[['Israel em Siquém','1Rs 12:1'],['Alivia o nosso jugo','1Rs 12:4'],['O conselho dos anciãos','1Rs 12:7'],['Escorpiões','1Rs 12:14'],['Às tuas tendas, ó Israel!','1Rs 12:16'],['Eu é que fiz esta obra','1Rs 12:24']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Qualquer que, entre vós, quiser ser grande, será vosso serviçal.','Mc 10:43'],['Tomai sobre vós o meu jugo... porque o meu jugo é suave, e o meu fardo é leve.','Mt 11:29-30'],['Todo reino dividido contra si mesmo é devastado.','Mt 12:25']]},
 promessa:{t:'Deus governa a história, mesmo nas decisões tolas dos homens', ref:'1Rs 12:15,24'},
 versiculo:{v:'Se hoje fores servo deste povo... todos os dias serão teus servos', ref:'1Rs 12:7'},
 conversa:['O que o povo pediu a Roboão? (1Rs 12:4)','Que conselho os anciãos deram? (1Rs 12:7)','Por que Deus proibiu a guerra? (1Rs 12:24)'],
 read:'Leiam 1 Reis 12:1-16 e Mateus 11:28-30. Perguntem: como o jugo de Jesus é diferente do jugo de Roboão?',
 estudo:{
  leitura:'1 Reis 11:26-40; 12:1-24; 2 Crônicas 10–11; Provérbios 15:1,22; Mateus 11:28-30; Marcos 10:42-45',
  interpretar:[
   {q:'Por que Roboão perdeu as dez tribos?',
    ops:['Desprezou o conselho dos anciãos e respondeu com dureza','Seguiu o conselho dos anciãos e baixou demais os impostos do povo','Foi vencido na guerra por um exército enviado pelo rei do Egito'],
    com:'Deixou o conselho que os anciãos lhe tinham dado (1Rs 12:8,13).', refs:'1Rs 12:6-14'},
   {q:'Como a divisão era, ao mesmo tempo, culpa de Roboão e obra de Deus?',
    com:'Roboão escolheu mal, e o texto diz que a mudança vinha do Senhor, para cumprir a palavra de Aías (1Rs 12:15). Deus usa até as escolhas erradas para cumprir o que disse, sem tirar a responsabilidade do homem.', refs:'1Rs 11:31; 12:15,24; Pv 21:1'},
   {q:'Por que Deus proibiu a guerra?',
    ops:['Porque eram irmãos e a divisão era obra dele','Porque Judá tinha poucos soldados e certamente perderia','Porque Jeroboão tinha pedido perdão ao rei de Judá'],
    com:'Não pelejareis contra vossos irmãos... porque eu é que fiz esta obra (1Rs 12:24).', refs:'1Rs 12:21-24'}
  ],
  comparar:{t:'o jugo', passagens:[
    {ref:'1Rs 12:14', t:'Meu pai agravou o vosso jugo, porém eu ainda aumentarei o vosso jugo.'},
    {ref:'Mt 11:29-30', t:'Tomai sobre vós o meu jugo... o meu jugo é suave, e o meu fardo é leve.'},
    {ref:'Mc 10:45', t:'O Filho do Homem também não veio para ser servido, mas para servir.'}],
   q:'O que essas passagens mostram?',
   com:'Roboão quis ser servido e pesou o jugo; o Filho de Davi veio servir e oferece um jugo suave.'},
  cristo:'Os anciãos disseram a Roboão: sê servo do povo e eles te servirão. Ele recusou e perdeu o reino. Jesus, o Filho de Davi, fez o contrário: não veio para ser servido, mas para servir e dar a vida (Mc 10:45). Ao povo cansado ele diz: vinde a mim, e eu vos aliviarei; o meu jugo é suave (Mt 11:28-30). E ele reúne de novo o que o pecado dividiu (Ez 37:22-24; Jo 10:16).',
  aplicar:['Antes de uma decisão importante, ouça alguém mais velho e experiente na fé.','Em que relação você pode escolher servir em vez de pesar a mão?']
 }});

/* ===================== 1Rs 12:25 – 14:20 ===================== */
CAPS.push({...ERA, id:'rs-10', title:'1 Reis 12–14: Jeroboão e os bezerros de Betel', ref:'1Rs 12:25 – 14:20',
 scenes:[
  {place:'Vês aqui teus deuses', ref:'1Rs 12:25-33', bg:'bezerros', cue:'luto', flags:{gente:[{...JEROB, x:200}]},
   hot:[{n:'bezerros',x:300,y:240,label:'Betel e Dã'}], beats:[
    {nar:'Jeroboão disse no seu coração: se este povo subir a Jerusalém, o seu coração tornará a Roboão. Então, fez dois bezerros de ouro.', ref:'1Rs 12:26-28'},
    {who:'Jeroboão', t:'Muito trabalho vos será o subir a Jerusalém; vês aqui teus deuses, ó Israel, que te fizeram subir da terra do Egito.', ref:'1Rs 12:28'},
    {game:'lacuna', w:'Jerusalém', ops:['Siquém','Gibeom']},
    {nar:'Pôs um em Betel e o outro em Dã. E este feito se tornou em pecado.', ref:'1Rs 12:29-30'},
    {game:'texto', q:'Por que Jeroboão fez os bezerros?', ops:['Tinha medo de perder o povo para Jerusalém','Deus mandou','O povo pediu'], ref:'1Rs 12:26-27', tip:'Ele confiou no próprio plano, não na promessa de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Altar, altar!', ref:'1Rs 13', bg:'bezerros', cue:'sonho', flags:{rachado:true, bezX:320, gente:[{id:'homemdeus',nm:'Homem de Deus',r:'laA',x:200},{...JEROB, x:250}]},
   hot:[{n:'homem-deus',x:300,y:240,label:'Josias será o seu nome'}], beats:[
    {who:'O homem de Deus', t:'Altar, altar! Assim diz o Senhor: Eis que um filho nascerá à casa de Davi, cujo nome será Josias.', ref:'1Rs 13:2'},
    {game:'lacuna', w:'Josias', ops:['Josué','Jessé']},
    {nar:'Jeroboão estendeu a mão para o prender, e a mão secou; e o altar se fendeu. Depois, o homem de Deus desobedeceu à palavra que recebera, comendo pão em Betel, e um leão o matou no caminho.', kid:'Jeroboão estendeu a mão para prender o homem de Deus, e a mão secou, e o altar se rachou. Mas depois o próprio homem de Deus desobedeceu à ordem que recebera e não voltou vivo para casa.', ref:'1Rs 13:4-5,18-24'},
    {game:'texto', q:'O que aconteceu com o altar de Betel?', ops:['Fendeu-se, e a cinza se derramou','Pegou fogo e virou ouro','Foi levado para Jerusalém'], ref:'1Rs 13:5', tip:'Um sinal de que a palavra era verdadeira.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Por que te disfarças?', ref:'1Rs 14:1-20', bg:'tendas', cue:'luto', flags:{gente:[{id:'aias',nm:'Aías',k:'old',r:'laA',x:160},{id:'mulherjer',nm:'Mulher de Jeroboão',k:'woman',r:'laD',x:240}]},
   hot:[{n:'aias2',x:300,y:240,label:'O profeta cego'}], beats:[
    {nar:'O filho de Jeroboão adoeceu, e ele mandou a mulher, disfarçada, ao profeta Aías, que já não podia ver. Mas o Senhor avisou Aías.', ref:'1Rs 14:1-5'},
    {who:'Aías', t:'Entra, mulher de Jeroboão; por que te disfarças assim?', ref:'1Rs 14:6'},
    {game:'lacuna', w:'disfarças', ops:['demoras','alegras']},
    {nar:'Aías anunciou o juízo sobre a casa de Jeroboão, porque fizera outros deuses. O menino morreu, mas foi pranteado por todo o Israel, porque nele se achou coisa boa para com o Senhor.', kid:'Aías anunciou que Deus julgaria a casa de Jeroboão por causa dos ídolos. O menino doente morreu, e todo Israel chorou por ele, porque nele havia algo bom para com o Senhor.', ref:'1Rs 14:7-13,17-18'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Jeroboão teme perder o povo','Faz dois bezerros de ouro','Altar, altar!','A mão de Jeroboão seca','A mulher disfarçada vai a Aías','Por que te disfarças?'], ref:'1Rs 12:25 – 14:20', done:'Jeroboão trocou a promessa de Deus por um plano próprio, e os bezerros viraram "o pecado de Jeroboão", repetido por quase todos os reis de Israel.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E este feito se tornou em pecado', ref:'1Rs 12:30'}
  ]}
 ],
 notes:{
  bezerros:{tipo:'teo', t:'Betel e Dã', p:['Deus tinha prometido a Jeroboão uma casa firme se ele andasse nos seus caminhos (1Rs 11:38). Mas Jeroboão teve medo. Henry diz que ele desconfiou da providência de Deus e inventou meios, e meios pecaminosos, para a própria segurança.','As palavras dele repetem as de Arão no Sinai: eis aqui teus deuses, ó Israel (Êx 32:4; 1Rs 12:28). Ele pôs bezerros nos dois extremos do país, fez sacerdotes que não eram levitas e inventou uma festa no oitavo mês (1Rs 12:29-33).'], src:'Êx 32:4; 1Rs 11:38; 12:25-33; 2Cr 11:13-16; Matthew Henry, Comentário sobre 1 Reis 12.'},
  'homem-deus':{tipo:'teo', t:'Josias será o seu nome', p:['Um profeta sem nome, de Judá, anunciou, cerca de 300 anos antes, que um rei chamado Josias queimaria ossos naquele altar. Isso se cumpriu ao pé da letra (1Rs 13:2; 2Rs 23:15-16).','A história tem um final duro: o próprio mensageiro desobedeceu à ordem de não comer em Betel, enganado por um velho profeta, e morreu no caminho (1Rs 13:18-24). Henry tira a lição: nada pode desculpar um ato de desobediência deliberada; Deus avisa os que usa a observar as suas ordens.'], src:'1Rs 13; 2Rs 23:15-18; Gl 1:8; Matthew Henry, Comentário sobre 1 Reis 13.'},
  aias2:{tipo:'hist', t:'O profeta cego', p:['O mesmo Aías que rasgou a capa e prometeu o reino a Jeroboão (1Rs 11:29-31) agora anunciava o fim da casa dele. Os olhos de Aías não viam, mas Deus lhe mostrou quem vinha disfarçada (1Rs 14:4-6).','O juízo veio porque Jeroboão fez o mal "pior do que todos" e lançou Deus para trás das costas (1Rs 14:9). Daí em diante, os reis de Israel serão medidos pelo "pecado de Jeroboão, filho de Nebate, que fez pecar a Israel" (1Rs 15:34; 2Rs 17:21-22).'], src:'1Rs 11:29-39; 14:1-20; 15:29-30; 2Rs 17:21-22.'}
 },
 endTitle:'O pecado de Jeroboão', endText:'Jeroboão teve medo de que o povo voltasse para Roboão se fosse adorar em Jerusalém. Então fez dois bezerros de ouro, pôs um em Betel e outro em Dã, e disse: eis os teus deuses, ó Israel. Isso virou pecado. Um homem de Deus de Judá anunciou que um rei chamado Josias destruiria aquele altar; a mão de Jeroboão secou e o altar se rachou. Mais tarde, a mulher de Jeroboão foi disfarçada ao profeta Aías, que, mesmo cego, a reconheceu e anunciou o juízo sobre a casa do rei.',
 events:[['Jeroboão teme perder o povo','1Rs 12:26'],['Dois bezerros de ouro','1Rs 12:28'],['Altar, altar!','1Rs 13:2'],['A mão que secou','1Rs 13:4'],['A mulher disfarçada','1Rs 14:2'],['Por que te disfarças?','1Rs 14:6']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Filhinhos, guardai-vos dos ídolos.','1Jo 5:21'],['Deus é Espírito, e importa que os que o adoram o adorem em espírito e em verdade.','Jo 4:24'],['Não há criatura alguma encoberta diante dele.','Hb 4:13']]},
 promessa:{t:'A palavra de Deus se cumpre, mesmo séculos depois', ref:'1Rs 13:2; 2Rs 23:16'},
 versiculo:{v:'E este feito se tornou em pecado', ref:'1Rs 12:30'},
 conversa:['Por que Jeroboão fez os bezerros? (1Rs 12:26-28)','Que nome o homem de Deus anunciou? (1Rs 13:2)','Como Aías reconheceu a mulher disfarçada? (1Rs 14:5-6)'],
 read:'Leiam 1 Reis 12:26-30 e Êxodo 32:1-4. Perguntem: que "bezerro" eu poderia inventar para não confiar em Deus?',
 estudo:{
  leitura:'Êxodo 32:1-8; 1 Reis 11:37-38; 12:25 – 14:20; 2 Reis 23:15-18; João 4:21-24; 1 João 5:21',
  interpretar:[
   {q:'Qual foi a raiz do pecado de Jeroboão?',
    ops:['Medo e falta de confiança na promessa de Deus','Desejo de imitar o culto que viu em Jerusalém quando era jovem','Falta de dinheiro para manter dois exércitos'],
    com:'Disse Jeroboão no seu coração... (1Rs 12:26). Henry: ele desconfiou da providência de Deus.', refs:'1Rs 11:38; 12:26-28'},
   {q:'O que a história do homem de Deus ensina?',
    com:'A palavra contra o altar se cumpriu, e a desobediência do próprio mensageiro também foi julgada. Quem leva a palavra de Deus precisa obedecê-la (1Rs 13:21-22).', refs:'1Rs 13:1-5,18-24'},
   {q:'Por que o disfarce não funcionou?',
    ops:['Deus avisou Aías antes que ela chegasse','A mulher esqueceu de levar os presentes','Aías reconheceu a voz dela logo na entrada'],
    com:'O Senhor disse a Aías: eis que a mulher de Jeroboão vem... e fingirá ser outra (1Rs 14:5).', refs:'1Rs 14:4-6; Hb 4:13'}
  ],
  comparar:{t:'os bezerros de ouro', passagens:[
    {ref:'Êx 32:4', t:'Estes são teus deuses, ó Israel, que te tiraram da terra do Egito.'},
    {ref:'1Rs 12:28', t:'Vês aqui teus deuses, ó Israel, que te fizeram subir da terra do Egito.'},
    {ref:'Jo 4:23', t:'Os verdadeiros adoradores adorarão o Pai em espírito e em verdade.'}],
   q:'O que essas passagens mostram?',
   com:'O ídolo promete facilitar a adoração, mas troca o Deus verdadeiro por uma imagem feita à mão.'},
  cristo:'Jeroboão inventou um caminho mais fácil para adorar e levou Israel ao pecado. Deus não aceita caminhos inventados. Jesus disse: eu sou o caminho, e ninguém vem ao Pai senão por mim (Jo 14:6). Ele é o lugar verdadeiro de encontro com Deus, e o Pai procura adoradores em espírito e em verdade (Jo 4:23).',
  aplicar:['Em que área você tem confiado num "plano B" em vez de confiar na promessa de Deus?','Não se disfarce diante de Deus: conte a ele hoje o que você tem escondido.']
 }});

/* ===================== 1Rs 14:21 – 16:34 ===================== */
CAPS.push({...ERA, id:'rs-11', title:'1 Reis 14–16: de Roboão a Acabe', ref:'1Rs 14:21 – 16:34',
 scenes:[
  {place:'Escudos de bronze', ref:'1Rs 14:21-31', bg:'templo', cue:'luto', flags:{gente:[{...ROBOAO, x:200}]},
   hot:[{n:'escudos',x:300,y:240,label:'Sisaque, rei do Egito'}], beats:[
    {nar:'Judá fez o que era mau aos olhos do Senhor. No quinto ano de Roboão, Sisaque, rei do Egito, subiu contra Jerusalém e tomou os tesouros da casa do Senhor e os escudos de ouro que Salomão tinha feito. Em seu lugar, Roboão fez escudos de bronze.', ref:'1Rs 14:22-27'},
    {game:'lacuna', w:'bronze', ops:['prata','madeira']},
    {game:'texto', q:'O que os escudos de bronze mostram?', ops:['Que a glória de Salomão se perdeu por causa do pecado','Que bronze era melhor que ouro','Que Roboão venceu o Egito'], ref:'1Rs 14:25-28', tip:'Ouro trocado por bronze.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O coração de Asa', ref:'1Rs 15 – 16:28', bg:'templo', cue:'alianca', flags:{gente:[{id:'asa',nm:'Asa',r:'laC',x:200}]},
   hot:[{n:'asa',x:300,y:240,label:'Reis que passam'}], beats:[
    {nar:'E Asa fez o que era reto aos olhos do Senhor, como Davi, seu pai. Tirou os ídolos da terra e até depôs a sua avó Maacá, porque fizera um ídolo. E o coração de Asa foi perfeito para com o Senhor todos os seus dias.', ref:'1Rs 15:11-14'},
    {game:'lacuna', w:'perfeito', ops:['dividido','cansado']},
    {nar:'Em Israel, uma casa caía depois da outra: Nadabe, Baasa, Elá, Zinri, que reinou sete dias, e Onri, que edificou Samaria.', ref:'1Rs 15:25 – 16:24'},
    {game:'classificar', prompt:'Rei de Judá ou rei de Israel?', cats:['Judá (sul)','Israel (norte)'], ref:'1Rs 14–16', done:'Em Judá, a linhagem de Davi continuava; em Israel, as dinastias caíam uma depois da outra.', items:[
      {t:'Roboão', c:'Judá (sul)', ref:'1Rs 14:21'},
      {t:'Asa', c:'Judá (sul)', ref:'1Rs 15:9'},
      {t:'Baasa', c:'Israel (norte)', ref:'1Rs 15:33'},
      {t:'Zinri, sete dias', c:'Israel (norte)', ref:'1Rs 16:15'},
      {t:'Onri, que edificou Samaria', c:'Israel (norte)', ref:'1Rs 16:24'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Acabe e Jezabel', ref:'1Rs 16:29-34', bg:'mispe', cue:'luto', flags:{altares:true, noite:true, gente:[{...ACABE, x:170},{...JEZ, x:240}]},
   hot:[{n:'acabe',x:300,y:240,label:'O altar de Baal em Samaria'}], beats:[
    {nar:'E fez Acabe, filho de Onri, o que era mal aos olhos do Senhor, mais do que todos os que foram antes dele. Tomou por mulher a Jezabel, filha do rei dos sidônios, e serviu a Baal, e levantou um altar a Baal em Samaria.', ref:'1Rs 16:30-32'},
    {game:'lacuna', w:'Baal', ops:['Dagom','Moloque']},
    {nar:'Nos seus dias, Hiel reedificou Jericó, e perdeu o primogênito e o filho mais novo, conforme a palavra do Senhor dita por Josué.', ref:'1Rs 16:34; Js 6:26'},
    {game:'ordem', prompt:'Ponha os reis em ordem.', items:['Roboão perde os escudos de ouro','Abias reina em Judá','Asa tira os ídolos','Baasa destrói a casa de Jeroboão','Onri edifica Samaria','Acabe serve a Baal'], ref:'1Rs 14:21 – 16:34', done:'Quanto mais os reis de Israel se afastavam, mais escura ficava a terra, até Acabe. Era a hora de Deus mandar Elias.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O coração de Asa foi perfeito para com o Senhor todos os seus dias', ref:'1Rs 15:14'}
  ]}
 ],
 notes:{
  escudos:{tipo:'hist', t:'Sisaque, rei do Egito', p:['Judá também se desviou com Roboão: altos, colunas e prostituição cultual (1Rs 14:22-24). Por volta de 925 a.C., o faraó Sisaque (Sheshonq I) invadiu a terra; uma inscrição dele no templo de Carnaque, no Egito, lista cidades de Israel e de Judá.','Os escudos de ouro de Salomão (1Rs 10:16-17) foram levados e substituídos por escudos de bronze, guardados pelos da guarda (1Rs 14:26-28). Uma imagem triste: aparência mantida, glória perdida.'], src:'1Rs 10:16-17; 14:21-31; 2Cr 12:1-12.'},
  asa:{tipo:'teo', t:'Reis que passam', p:['Abias andou nos pecados do pai, mas Deus manteve uma lâmpada em Jerusalém por amor de Davi (1Rs 15:3-5). Asa reinou 41 anos e reformou o culto, até contra a própria avó (1Rs 15:9-13). Henry observa que Asa honrava a mãe, mas amava mais a Deus.','Em Israel, as dinastias caíam por golpes: Baasa matou Nadabe, Zinri matou Elá, Onri venceu Zinri (1Rs 15:27; 16:9-22). Onri comprou o monte de Samaria e fez ali a capital, que daria nome ao reino do norte (1Rs 16:24).'], src:'1Rs 15:1 – 16:28; 2Cr 14–16; Mt 10:37; Matthew Henry, Comentário sobre 1 Reis 15.'},
  acabe:{tipo:'teo', t:'O altar de Baal em Samaria', p:['Acabe foi além do pecado de Jeroboão: casou com Jezabel, filha de Etbaal, rei de Sidom, e levou o culto oficial a Baal, deus cananeu da chuva e da fertilidade, para a capital (1Rs 16:31-33).','A nota sobre Jericó mostra que a palavra de Deus não cai no chão: Josué pronunciara aquela maldição mais de 500 anos antes (Js 6:26; 1Rs 16:34). O mesmo Deus, no capítulo seguinte, vai mostrar quem manda na chuva.'], src:'Js 6:26; 1Rs 16:29-34; 17:1; 21:25-26.'}
 },
 endTitle:'A terra escurece', endText:'Judá também pecou com Roboão, e Sisaque, rei do Egito, levou os escudos de ouro de Salomão; Roboão fez escudos de bronze no lugar. Em Judá, o rei Asa fez o que era reto: tirou os ídolos, e o seu coração foi inteiro para com o Senhor. Em Israel, os reis caíam um depois do outro: Nadabe, Baasa, Elá, Zinri e Onri, que edificou Samaria. Então veio Acabe, que fez mais mal do que todos: casou com Jezabel e levantou um altar a Baal em Samaria.',
 events:[['Sisaque leva os escudos','1Rs 14:26'],['Escudos de bronze','1Rs 14:27'],['Asa tira os ídolos','1Rs 15:12'],['Zinri, sete dias','1Rs 16:15'],['Onri edifica Samaria','1Rs 16:24'],['Acabe e o altar de Baal','1Rs 16:32']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Tendo aparência de piedade, mas negando a eficácia dela.','2Tm 3:5'],['Quem ama o pai ou a mãe mais do que a mim não é digno de mim.','Mt 10:37'],['Ninguém pode servir a dois senhores.','Mt 6:24']]},
 promessa:{t:'Deus mantém a lâmpada de Davi acesa', ref:'1Rs 15:4'},
 versiculo:{v:'O coração de Asa foi perfeito para com o Senhor todos os seus dias', ref:'1Rs 15:14'},
 conversa:['Por que Roboão fez escudos de bronze? (1Rs 14:26-27)','O que Asa fez com os ídolos? (1Rs 15:12)','Com quem Acabe se casou? (1Rs 16:31)'],
 read:'Leiam 1 Reis 15:9-15. Perguntem: o que significa ter um coração "inteiro" para com Deus?',
 estudo:{
  leitura:'Josué 6:26; 1 Reis 14:21 – 16:34; 2 Crônicas 12; 14–16; Mateus 6:24; 10:37',
  interpretar:[
   {q:'O que os escudos de bronze simbolizam?',
    ops:['Glória perdida, aparência mantida','Vitória sobre o rei do Egito','Coragem dos novos guardas'],
    com:'Os de ouro foram levados por causa do pecado; os de bronze mantinham a cerimônia (1Rs 14:25-28).', refs:'1Rs 14:22-28'},
   {q:'O que diferencia Asa dos outros reis?',
    com:'Fez o que era reto como Davi, tirou os ídolos e não poupou nem a avó; o seu coração foi inteiro para com o Senhor (1Rs 15:11-14).', refs:'1Rs 15:11-14'},
   {q:'Por que Acabe foi pior do que todos?',
    ops:['Levou o culto a Baal para o centro do reino','Destruiu o templo de Jerusalém e levou todo o seu ouro','Vendeu o seu povo como escravo aos reis da Síria'],
    com:'Serviu a Baal... e levantou um altar a Baal em Samaria (1Rs 16:31-33).', refs:'1Rs 16:30-33; 21:25'}
  ],
  comparar:{t:'o coração inteiro', passagens:[
    {ref:'1Rs 11:4', t:'O seu coração não era perfeito para com o Senhor (Salomão).'},
    {ref:'1Rs 15:14', t:'O coração de Asa foi perfeito para com o Senhor todos os seus dias.'},
    {ref:'Mt 22:37', t:'Amarás o Senhor, teu Deus, de todo o teu coração.'}],
   q:'O que essas passagens mostram?',
   com:'Deus procura corações inteiros, não divididos.'},
  cristo:'Entre tantos reis que caíram, Deus manteve uma lâmpada acesa em Jerusalém por amor de Davi (1Rs 15:4). Essa lâmpada não se apagou até chegar a Jesus, a luz do mundo e o Filho de Davi (Jo 8:12; Lc 1:78-79). Ele é o Rei cujo coração foi inteiro para com o Pai todos os dias.',
  aplicar:['Há "escudos de bronze" na sua vida, aparência de fé sem a realidade? Fale com Deus sobre isso.','Peça a Deus coragem, como Asa, para tirar um ídolo, mesmo que custe uma relação.']
 }});

/* ===================== 1Rs 17 ===================== */
CAPS.push({...ERA, id:'rs-12', title:'1 Reis 17: Elias e a viúva de Sarepta', ref:'1Rs 17',
 scenes:[
  {place:'Nem orvalho nem chuva', ref:'1Rs 17:1-7', bg:'jordao', cue:'sonho', flags:{gente:[{...ELIAS, x:200}]},
   hot:[{n:'querite',x:300,y:240,label:'O ribeiro de Querite'}], beats:[
    {who:'Elias', t:'Vive o Senhor, Deus de Israel, perante cuja face estou, que nestes anos nem orvalho nem chuva haverá, senão segundo a minha palavra.', ref:'1Rs 17:1'},
    {game:'lacuna', w:'chuva', ops:['guerra','fome']},
    {nar:'O Senhor mandou Elias esconder-se junto ao ribeiro de Querite. E os corvos lhe traziam pão e carne pela manhã, como também pão e carne à tarde; e bebia do ribeiro.', ref:'1Rs 17:3-6'},
    {game:'texto', q:'Quem alimentou Elias junto ao ribeiro?', ops:['Os corvos, por ordem de Deus','A viúva','Os soldados de Acabe'], ref:'1Rs 17:4-6', tip:'Aves que nem eram consideradas limpas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A farinha e o azeite', ref:'1Rs 17:8-16', bg:'portas', cue:'alianca', flags:{aberto:true, gente:[{...ELIAS, x:160},{id:'viuva',nm:'A viúva',k:'woman',r:'laE',x:240},{id:'filho',nm:'Filho',r:'laB',x:280,s:.7,b:false}]},
   hot:[{n:'sarepta',x:300,y:240,label:'Uma viúva estrangeira'}], beats:[
    {who:'A viúva', t:'Vive o Senhor, teu Deus, que nem um bolo tenho, senão somente um punhado de farinha numa panela e um pouco de azeite numa botija.', ref:'1Rs 17:12'},
    {who:'Elias', t:'Não temas; vai e faze conforme a tua palavra; porém faze disso primeiro para mim um bolo pequeno. A farinha da panela não se acabará, e o azeite da botija não faltará, até ao dia em que o Senhor dê chuva sobre a terra.', ref:'1Rs 17:13-14'},
    {game:'lacuna', w:'azeite', ops:['vinho','mel']},
    {game:'texto', q:'O que a viúva fez primeiro?', ops:['Fez o bolo para Elias, confiando na palavra','Comeu com o filho','Fugiu da cidade'], ref:'1Rs 17:15', tip:'Ela creu antes de ver.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A palavra na tua boca é verdade', ref:'1Rs 17:17-24', bg:'tendas', cue:'alianca', flags:{gente:[{...ELIAS, x:160},{id:'viuva',nm:'A viúva',k:'woman',r:'laE',x:230,ex:'ri'},{id:'filho',nm:'Filho',r:'laB',x:280,s:.7,b:false}]},
   hot:[{n:'reviveu',x:300,y:240,label:'O menino reviveu'}], beats:[
    {nar:'O filho da viúva adoeceu e morreu. Elias o levou ao quarto de cima, clamou ao Senhor e se estendeu sobre o menino três vezes. E o Senhor ouviu a voz de Elias; e a alma do menino tornou a entrar nele, e reviveu.', ref:'1Rs 17:17-22'},
    {game:'lacuna', w:'reviveu', ops:['dormiu','cresceu']},
    {who:'A viúva', t:'Nisto conheço agora que tu és homem de Deus e que a palavra do Senhor na tua boca é verdade.', ref:'1Rs 17:24'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Elias anuncia a seca','Os corvos o alimentam','O ribeiro seca','A viúva faz o bolo primeiro','A farinha e o azeite não acabam','O menino revive'], ref:'1Rs 17', done:'Na terra de Jezabel, Deus sustentou o profeta com corvos e uma viúva estrangeira, e mostrou que ele, não Baal, dá o pão e a vida.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'A farinha da panela não se acabará, e o azeite da botija não faltará', ref:'1Rs 17:14'}
  ]}
 ],
 notes:{
  querite:{tipo:'teo', t:'O ribeiro de Querite', p:['Elias, cujo nome quer dizer "o Senhor é o meu Deus", apareceu de repente diante de Acabe. Baal era adorado como o deus da chuva; a seca anunciada era um desafio direto a ele (1Rs 17:1; Dt 11:16-17).','Deus escondeu o profeta e o sustentou de modo improvável. Henry resume: Elias recebeu ordem de se esconder, e os corvos foram designados para levar-lhe comida, e o fizeram. Tiago lembra que Elias era homem sujeito às mesmas paixões que nós, e orou (Tg 5:17).'], src:'Dt 11:16-17; 1Rs 17:1-7; Tg 5:17-18; Matthew Henry, Comentário sobre 1 Reis 17.'},
  sarepta:{tipo:'hist', t:'Uma viúva estrangeira', p:['Sarepta ficava entre Tiro e Sidom, a terra de Jezabel e de Baal (1Rs 16:31; 17:9). Deus mandou o profeta justamente para lá, a uma viúva pobre e estrangeira.','Jesus citou essa história na sinagoga de Nazaré: havia muitas viúvas em Israel, mas a nenhuma delas foi enviado Elias, senão a esta (Lc 4:25-26). A graça de Deus alcançava os de fora. Henry aplica a ela as palavras: grande é a tua fé.'], src:'1Rs 17:8-16; Lc 4:25-26; Mt 15:28; Matthew Henry, Comentário sobre 1 Reis 17.'},
  reviveu:{tipo:'teo', t:'O menino reviveu', p:['É a primeira ressurreição narrada na Bíblia. Elias orou e se estendeu sobre o menino três vezes, e Deus ouviu (1Rs 17:21-22). Eliseu fará algo parecido em Suném (2Rs 4:32-35).','A mãe concluiu: a palavra do Senhor na tua boca é verdade (1Rs 17:24). A vida devolvida confirmou a palavra. Hebreus lembra as mulheres que receberam pela ressurreição os seus mortos (Hb 11:35).'], src:'1Rs 17:17-24; 2Rs 4:32-37; Lc 7:11-16; Hb 11:35.'}
 },
 endTitle:'O Deus que dá o pão e a vida', endText:'Elias disse ao rei Acabe: não haverá orvalho nem chuva senão pela minha palavra. Deus o escondeu junto ao ribeiro de Querite, e os corvos lhe traziam pão e carne. Quando o ribeiro secou, Deus o mandou a uma viúva em Sarepta, perto de Sidom. Ela só tinha um pouco de farinha e de azeite, mas fez primeiro um bolo para Elias, e a farinha e o azeite não acabaram até a chuva voltar. Quando o filho dela morreu, Elias orou, e o menino reviveu. Ela disse: a palavra do Senhor na tua boca é verdade.',
 events:[['Nem orvalho nem chuva','1Rs 17:1'],['Os corvos trazem pão','1Rs 17:6'],['O ribeiro seca','1Rs 17:7'],['Primeiro um bolo para mim','1Rs 17:13'],['A farinha e o azeite','1Rs 17:16'],['O menino revive','1Rs 17:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Muitas viúvas existiam em Israel nos dias de Elias... e a nenhuma delas foi enviado Elias, senão a Sarepta de Sidom.','Lc 4:25-26'],['Elias era homem sujeito às mesmas paixões que nós e, orando, pediu que não chovesse.','Tg 5:17'],['Eu sou a ressurreição e a vida.','Jo 11:25']]},
 promessa:{t:'Deus sustenta quem confia na sua palavra', ref:'1Rs 17:14-16'},
 versiculo:{v:'A farinha da panela não se acabará, e o azeite da botija não faltará', ref:'1Rs 17:14'},
 conversa:['O que Elias anunciou a Acabe? (1Rs 17:1)','Quem levava comida a Elias junto ao ribeiro? (1Rs 17:6)','O que a viúva disse quando o filho reviveu? (1Rs 17:24)'],
 read:'Leiam 1 Reis 17:8-16 e Lucas 4:25-26. Perguntem: em que preciso confiar em Deus antes de ver a provisão?',
 estudo:{
  leitura:'Deuteronômio 11:13-17; 1 Reis 17; Lucas 4:24-27; 7:11-16; Tiago 5:16-18',
  interpretar:[
   {q:'Por que a seca era uma mensagem contra Baal?',
    ops:['Baal era tido como o deus da chuva','Baal era o deus dos mortos e das guerras','Baal morava no deserto, longe das águas'],
    com:'Nem orvalho nem chuva haverá, senão segundo a minha palavra (1Rs 17:1): quem manda na chuva é o Senhor.', refs:'Dt 11:16-17; 1Rs 17:1'},
   {q:'Por que Deus mandou Elias a uma viúva estrangeira?',
    com:'Para mostrar a sua graça além de Israel, na própria terra de Jezabel; Jesus usou isso para falar da salvação dos gentios (Lc 4:25-26).', refs:'1Rs 17:8-9; Lc 4:25-26'},
   {q:'O que a ressurreição do menino confirmou?',
    ops:['Que a palavra do Senhor na boca de Elias era verdade','Que o menino estava apenas dormindo e ninguém tinha percebido isso','Que a viúva tinha sido perdoada por ter dado pão ao profeta'],
    com:'Nisto conheço agora que tu és homem de Deus (1Rs 17:24).', refs:'1Rs 17:22-24'}
  ],
  comparar:{t:'o Deus da viúva', passagens:[
    {ref:'1Rs 17:14', t:'A farinha da panela não se acabará.'},
    {ref:'Lc 7:15', t:'O que fora defunto assentou-se... e entregou-o à sua mãe.'},
    {ref:'Jo 6:35', t:'Eu sou o pão da vida.'}],
   q:'O que essas passagens mostram?',
   com:'O Deus que deu pão e devolveu o filho à viúva de Sarepta fez o mesmo, em Jesus, à viúva de Naim, e se deu a si mesmo como pão da vida.'},
  cristo:'Elias levou pão e vida a uma viúva estrangeira. Jesus fez o mesmo e mais: em Naim devolveu o filho único a uma viúva (Lc 7:11-15), e diz de si mesmo: eu sou o pão da vida e a ressurreição (Jo 6:35; 11:25). O que Elias pediu, Jesus dá por sua própria palavra, e a sua graça alcança os de longe.',
  aplicar:['Dê a Deus o "primeiro bolo" desta semana: tempo, oferta ou serviço, antes de ver a sobra.','Ore por alguém que está numa "seca" e precisa ver que Deus sustenta.']
 }});

/* ===================== 1Rs 18 ===================== */
CAPS.push({...ERA, id:'rs-13', title:'1 Reis 18: Elias no Carmelo', ref:'1Rs 18',
 scenes:[
  {place:'Até quando coxeareis?', ref:'1Rs 18:1-24', bg:'carmelo', cue:'sonho', flags:{gente:[{...ELIAS, x:200},{...POVO[0], x:150},{...POVO[2], x:248}]},
   hot:[{n:'dois',x:300,y:240,label:'O perturbador de Israel'}], beats:[
    {nar:'No terceiro ano da seca, Elias apareceu a Acabe, que lhe disse: és tu o perturbador de Israel? Elias respondeu: eu não tenho perturbado a Israel, mas tu e a casa de teu pai. Reuniram o povo e os profetas de Baal no monte Carmelo.', ref:'1Rs 18:1,17-20'},
    {who:'Elias', t:'Até quando coxeareis entre dois pensamentos? Se o Senhor é Deus, segui-o; e, se Baal, segui-o. E o povo nada lhe respondeu.', ref:'1Rs 18:21'},
    {game:'lacuna', w:'pensamentos', ops:['montes','reis']},
    {game:'texto', q:'Qual seria o sinal do Deus verdadeiro?', ops:['O Deus que respondesse por fogo','O Deus que trouxesse ouro','O Deus que tivesse mais profetas'], ref:'1Rs 18:24', tip:'Fogo sobre o altar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Nem voz nem resposta', ref:'1Rs 18:25-35', bg:'carmelo', cue:'luto', flags:{agua:true, gente:[{id:'baal',nm:'Profeta de Baal',r:'laB',x:40},{id:'baal',nm:'Profeta de Baal',r:'laB',x:145},{...ELIAS, x:225}]},
   hot:[{n:'baal',x:300,y:240,label:'Doze pedras'}], beats:[
    {nar:'Os profetas de Baal clamaram desde a manhã até o meio-dia, dizendo: Ah! Baal, responde-nos! Porém nem havia voz, nem quem respondesse.', ref:'1Rs 18:26'},
    {game:'lacuna', w:'voz', ops:['fogo','chuva']},
    {nar:'Então, Elias reparou o altar do Senhor com doze pedras, conforme o número das tribos dos filhos de Jacó, fez um rego em redor, e mandou derramar água sobre o holocausto e a lenha, três vezes, até que a água encheu o rego.', ref:'1Rs 18:30-35'},
    {game:'texto', q:'Por que Elias usou doze pedras?', ops:['Lembravam as doze tribos, um só povo de Deus','Eram as que sobraram','Baal pediu'], ref:'1Rs 18:31', tip:'Mesmo com o reino dividido.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor é Deus!', ref:'1Rs 18:36-46', bg:'carmelo', cue:'alianca', flags:{fogo:true, agua:false, nuvem:true, gente:[{...POVO[0], x:150},{...ELIAS, x:200},{...POVO[2], x:244}]},
   hot:[{n:'fogo',x:300,y:240,label:'A nuvem como a mão de um homem'}], beats:[
    {who:'Elias', t:'Ó Senhor, Deus de Abraão, de Isaque e de Israel, manifeste-se hoje que tu és Deus em Israel. Responde-me, Senhor, responde-me, para que este povo conheça que tu, Senhor, és Deus.', ref:'1Rs 18:36-37'},
    {nar:'Então, caiu fogo do Senhor, e consumiu o holocausto, e a lenha, e as pedras, e o pó, e ainda lambeu a água que estava no rego. O que vendo todo o povo, caíram sobre os seus rostos e disseram: O Senhor é Deus! O Senhor é Deus!', ref:'1Rs 18:38-39'},
    {game:'lacuna', w:'fogo', ops:['vento','trovão']},
    {nar:'Elias orou no cume do Carmelo, e o seu moço viu, na sétima vez, uma pequena nuvem, como a mão de um homem, subindo do mar. E houve uma grande chuva.', ref:'1Rs 18:42-45'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Elias encontra Acabe','Até quando coxeareis?','Os profetas de Baal clamam em vão','O altar de doze pedras e a água','Cai fogo do Senhor','A pequena nuvem e a chuva'], ref:'1Rs 18', done:'No Carmelo, Deus respondeu com fogo e depois com chuva: o Senhor é Deus, e Baal não é nada.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor é Deus! O Senhor é Deus!', ref:'1Rs 18:39'}
  ]}
 ],
 notes:{
  dois:{tipo:'teo', t:'O perturbador de Israel', p:['Obadias, mordomo de Acabe, temia muito ao Senhor e escondera cem profetas numa caverna (1Rs 18:3-4). Acabe culpou Elias pela seca, mas o profeta apontou a causa verdadeira: deixastes os mandamentos do Senhor (1Rs 18:17-18).','"Coxear entre dois pensamentos" é como mancar de um lado para o outro. Henry comenta que muitos estavam divididos no juízo e inconstantes na prática; ficar indeciso entre servir a Deus e servir ao pecado é perigoso. O silêncio do povo mostrava esse coração dividido (1Rs 18:21).'], src:'1Rs 18:1-24; Js 24:15; Mt 6:24; Matthew Henry, Comentário sobre 1 Reis 18 (paráfrase).'},
  baal:{tipo:'hist', t:'Doze pedras', p:['O Carmelo é uma cadeia de montes junto ao Mediterrâneo, na fronteira com a Fenícia, terra de Baal. Os 450 profetas clamaram, dançaram e se cortaram, e Elias zombou: talvez o vosso deus esteja dormindo (1Rs 18:26-29).','Elias reparou um altar antigo do Senhor com doze pedras, lembrando que Israel era um só povo, de Jacó, a quem Deus deu o nome de Israel (1Rs 18:30-31; Gn 32:28). Encharcou tudo com água, para que ninguém dissesse que foi truque (1Rs 18:33-35).'], src:'Gn 32:28; Êx 24:4; 1Rs 18:25-35.'},
  fogo:{tipo:'teo', t:'A nuvem como a mão de um homem', p:['A oração de Elias foi curta e centrada na glória de Deus: que o povo conheça que tu és Deus e que tu fizeste tornar o seu coração (1Rs 18:36-37). O fogo consumiu até as pedras e a água (1Rs 18:38).','Depois do fogo, a chuva: Elias orou com o rosto entre os joelhos, sete vezes, até a pequena nuvem subir do mar (1Rs 18:42-45). Tiago usa este momento: a oração do justo pode muito em seus efeitos (Tg 5:16-18).'], src:'Lv 9:24; 1Rs 18:36-46; 2Cr 7:1; Tg 5:16-18.'}
 },
 endTitle:'O Senhor é Deus!', endText:'No terceiro ano da seca, Elias reuniu o povo e os 450 profetas de Baal no monte Carmelo e perguntou: até quando coxeareis entre dois pensamentos? Se o Senhor é Deus, segui-o. O Deus que responder por fogo, esse é Deus. Os profetas de Baal clamaram o dia todo, mas não houve voz nem resposta. Elias reparou o altar com doze pedras, encharcou tudo de água e orou. Caiu fogo do Senhor e consumiu tudo, até a água. O povo gritou: o Senhor é Deus! Depois Elias orou, subiu uma pequena nuvem do mar, e veio uma grande chuva.',
 events:[['És tu o perturbador de Israel?','1Rs 18:17'],['Até quando coxeareis?','1Rs 18:21'],['Ah! Baal, responde-nos!','1Rs 18:26'],['O altar de doze pedras','1Rs 18:31'],['Caiu fogo do Senhor','1Rs 18:38'],['A nuvem como a mão de um homem','1Rs 18:44']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ninguém pode servir a dois senhores.','Mt 6:24'],['A oração feita por um justo pode muito em seus efeitos.','Tg 5:16'],['Para que, ao nome de Jesus, se dobre todo joelho.','Fp 2:10']]},
 promessa:{t:'Deus responde à oração que busca a sua glória', ref:'1Rs 18:37-38; Tg 5:16'},
 versiculo:{v:'O Senhor é Deus! O Senhor é Deus!', ref:'1Rs 18:39'},
 conversa:['O que Elias perguntou ao povo? (1Rs 18:21)','O que aconteceu quando os profetas de Baal clamaram? (1Rs 18:26)','O que o povo gritou quando caiu o fogo? (1Rs 18:39)'],
 read:'Leiam 1 Reis 18:21,36-39. Perguntem: em que área eu ainda "coxeio entre dois pensamentos"?',
 estudo:{
  leitura:'Josué 24:14-15; 1 Reis 18; Salmo 115:3-8; Mateus 6:24; Tiago 5:16-18',
  interpretar:[
   {q:'Qual era o problema do povo de Israel?',
    ops:['Estava dividido entre o Senhor e Baal','Tinha esquecido o nome de todos os seus deuses','Obedecia a Elias, mas não gostava do rei'],
    com:'Até quando coxeareis entre dois pensamentos? E o povo nada lhe respondeu (1Rs 18:21).', refs:'1Rs 18:21'},
   {q:'O que o silêncio de Baal mostrou?',
    com:'Que o ídolo não ouve nem responde: nem havia voz, nem quem respondesse (1Rs 18:26,29; Sl 115:5-8).', refs:'1Rs 18:26-29; Sl 115:4-8'},
   {q:'Qual foi o centro da oração de Elias?',
    ops:['Que o povo conhecesse que o Senhor é Deus e voltasse para ele','Que Deus mandasse fogo para provar que Elias era um profeta melhor que os outros','Que o povo entendesse que Baal e o Senhor eram o mesmo Deus com dois nomes'],
    com:'Para que este povo conheça que tu, Senhor, és Deus e que tu fizeste tornar o seu coração para trás (1Rs 18:37).', refs:'1Rs 18:36-37'}
  ],
  comparar:{t:'o fogo que desce', passagens:[
    {ref:'Lv 9:24', t:'Saiu fogo de diante do Senhor e consumiu o holocausto.'},
    {ref:'1Rs 18:38', t:'Caiu fogo do Senhor, e consumiu o holocausto.'},
    {ref:'At 2:3', t:'Foram vistas por eles línguas repartidas, como que de fogo.'}],
   q:'O que essas passagens mostram?',
   com:'O fogo de Deus mostra que ele aceita o sacrifício e se faz presente com o seu povo.'},
  cristo:'No Carmelo, o fogo de Deus caiu sobre o sacrifício, e não sobre o povo indeciso. Na cruz, o juízo de Deus caiu sobre Jesus, o sacrifício perfeito, para que nós fôssemos poupados (Is 53:5; 1Pe 3:18). Depois, Deus mandou chuva sobre a terra seca; depois da cruz, derramou o Espírito. Diante de Jesus não dá para coxear: ele é o Senhor (Fp 2:10-11).',
  aplicar:['Nomeie um "Baal" que divide o seu coração e escolha hoje seguir o Senhor.','Ore com perseverança por algo, como Elias orou sete vezes pela chuva.']
 }});

/* ===================== 1Rs 19 ===================== */
CAPS.push({...ERA, id:'rs-14', title:'1 Reis 19: Elias no Horebe', ref:'1Rs 19',
 scenes:[
  {place:'Debaixo de um zimbro', ref:'1Rs 19:1-8', bg:'deserto', cue:'luto', flags:{gente:[{...ELIAS, x:200,ex:'chora'}]},
   hot:[{n:'zimbro',x:300,y:240,label:'Já basta, ó Senhor'}], beats:[
    {nar:'Jezabel mandou dizer a Elias que o mataria. Ele fugiu para o deserto, assentou-se debaixo de um zimbro e pediu a morte:', ref:'1Rs 19:1-4'},
    {who:'Elias', t:'Já basta, ó Senhor; toma agora a minha vida, pois não sou melhor do que meus pais.', ref:'1Rs 19:4'},
    {game:'lacuna', w:'basta', ops:['chega','sobra']},
    {who:'O Anjo do Senhor', t:'Levanta-te e come, porque mui comprido te será o caminho.', ref:'1Rs 19:7'},
    {game:'texto', q:'Como Deus cuidou de Elias cansado?', ops:['Deu pão, água e sono antes de falar','Repreendeu-o com dureza','Mandou-o de volta a Jezabel'], ref:'1Rs 19:5-8', tip:'Primeiro o corpo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Uma voz mansa e delicada', ref:'1Rs 19:9-18', bg:'sinai', cue:'sonho', flags:{nuvem:true, gente:[{...ELIAS, x:200}]},
   hot:[{n:'voz',x:300,y:240,label:'Sete mil joelhos'}], beats:[
    {nar:'Elias andou quarenta dias e quarenta noites até Horebe, o monte de Deus, e entrou numa caverna. O Senhor lhe perguntou: que fazes aqui, Elias?', ref:'1Rs 19:8-9'},
    {nar:'Passou um vento grande e forte, mas o Senhor não estava no vento; depois, um terremoto, mas o Senhor não estava no terremoto; depois, um fogo, porém o Senhor também não estava no fogo; e, depois do fogo, uma voz mansa e delicada.', ref:'1Rs 19:11-12'},
    {game:'lacuna', w:'mansa', ops:['forte','distante']},
    {nar:'Deus disse que deixaria em Israel sete mil, todos os joelhos que se não dobraram a Baal.', ref:'1Rs 19:18'},
    {game:'texto', q:'Elias achava que estava sozinho. O que Deus revelou?', ops:['Havia sete mil fiéis que não se dobraram a Baal','Que ele estava mesmo só','Que Jezabel se arrependera'], ref:'1Rs 19:10,18', tip:'Um número que surpreendeu o profeta.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A capa sobre Eliseu', ref:'1Rs 19:19-21', bg:'campina', cue:'alianca', flags:{gente:[{...ELIAS, x:160},{id:'eliseu',nm:'Eliseu',r:'laC',x:240,b:false}]},
   hot:[{n:'eliseu',x:300,y:240,label:'Doze juntas de bois'}], beats:[
    {nar:'Elias achou Eliseu, filho de Safate, que andava lavrando com doze juntas de bois; e Elias passou por ele e lançou a sua capa sobre ele. Eliseu ofereceu os bois, deu a carne ao povo, levantou-se, e seguiu a Elias, e o servia.', ref:'1Rs 19:19-21'},
    {game:'lacuna', w:'capa', ops:['espada','coroa']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Jezabel ameaça Elias','Elias pede a morte no deserto','Levanta-te e come','Quarenta dias até Horebe','A voz mansa e delicada','A capa sobre Eliseu'], ref:'1Rs 19', done:'Deus não descartou o profeta cansado: alimentou, falou baixinho, mostrou os sete mil e lhe deu um sucessor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E, depois do fogo, uma voz mansa e delicada', ref:'1Rs 19:12'}
  ]}
 ],
 notes:{
  zimbro:{tipo:'teo', t:'Já basta, ó Senhor', p:['Logo depois da maior vitória, Elias desabou. Jezabel não se converteu com o fogo do Carmelo, e o profeta, exausto, correu cerca de 150 km até Berseba e mais um dia pelo deserto (1Rs 19:1-4).','Deus não deu sermão: deixou-o dormir e mandou o anjo com pão cozido e água, duas vezes (1Rs 19:5-8). O Senhor se lembra de que somos pó (Sl 103:14). Às vezes o passo mais espiritual é comer e descansar.'], src:'1Rs 19:1-8; Sl 103:13-14; Mt 11:28.'},
  voz:{tipo:'teo', t:'Sete mil joelhos', p:['Horebe é o Sinai, onde Deus falara a Moisés com vento, fogo e terremoto (Êx 19:16-18). Desta vez, Deus não estava nos sinais fortes, mas numa voz mansa e delicada (1Rs 19:11-12). Henry observa que o vento, o terremoto e o fogo não fizeram Elias cobrir o rosto, mas a voz suave sim: almas graciosas são mais tocadas pelas misericórdias do Senhor do que pelos seus terrores.','Elias se achava o único fiel (1Rs 19:10,14). Deus o corrigiu: havia sete mil (1Rs 19:18). Paulo usa isso para falar do remanescente segundo a eleição da graça (Rm 11:2-5).'], src:'Êx 19:16-18; 33:21-22; 1Rs 19:9-18; Rm 11:2-5; Matthew Henry, Comentário sobre 1 Reis 19.'},
  eliseu:{tipo:'hist', t:'Doze juntas de bois', p:['Doze juntas de bois indicam uma família próspera. Lançar a capa era sinal de chamado e de passagem do ministério (1Rs 19:19; 2Rs 2:13-14).','Eliseu queimou os arados, ofereceu os bois e serviu o povo: não haveria volta (1Rs 19:21). Jesus usou a imagem do arado: ninguém que lança mão do arado e olha para trás é apto para o Reino de Deus (Lc 9:61-62).'], src:'1Rs 19:19-21; 2Rs 2:13-15; Lc 9:57-62.'}
 },
 endTitle:'A voz mansa e delicada', endText:'Depois do Carmelo, Jezabel ameaçou matar Elias, e ele fugiu para o deserto. Debaixo de um zimbro, pediu: basta, Senhor, tira a minha vida. Deus o deixou dormir e mandou um anjo com pão e água: levanta-te e come, o caminho é longo. Elias andou quarenta dias até Horebe. Ali passou um vento forte, um terremoto e um fogo, mas o Senhor não estava neles; depois veio uma voz mansa e delicada. Deus lhe disse que ainda havia sete mil fiéis e mandou ungir Eliseu, sobre quem Elias lançou a sua capa.',
 events:[['Jezabel ameaça Elias','1Rs 19:2'],['Debaixo de um zimbro','1Rs 19:4'],['Levanta-te e come','1Rs 19:7'],['Que fazes aqui, Elias?','1Rs 19:9'],['A voz mansa e delicada','1Rs 19:12'],['A capa sobre Eliseu','1Rs 19:19']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Também agora neste tempo ficou um resto, segundo a eleição da graça.','Rm 11:5'],['Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.','Mt 11:28'],['Ninguém que lança mão do arado e olha para trás é apto para o Reino de Deus.','Lc 9:62']]},
 promessa:{t:'Deus cuida do servo cansado e não o deixa sozinho', ref:'1Rs 19:7,18'},
 versiculo:{v:'E, depois do fogo, uma voz mansa e delicada', ref:'1Rs 19:12'},
 conversa:['O que Elias pediu debaixo do zimbro? (1Rs 19:4)','Como Deus falou com Elias no monte? (1Rs 19:12)','Quantos fiéis Deus ainda tinha em Israel? (1Rs 19:18)'],
 read:'Leiam 1 Reis 19:3-12. Perguntem: como Deus cuidou de Elias antes de falar com ele? O que isso diz sobre os meus dias de cansaço?',
 estudo:{
  leitura:'Êxodo 19:16-19; 1 Reis 19; Salmo 103:13-14; Mateus 11:28-30; Lucas 9:57-62; Romanos 11:1-5',
  interpretar:[
   {q:'Por que Elias desanimou depois de uma vitória tão grande?',
    ops:['Estava exausto e achava que estava sozinho','Tinha perdido a prova diante dos profetas de Baal','Não queria mais ser reconhecido como profeta'],
    com:'Já basta... (1Rs 19:4); só eu fiquei (1Rs 19:10).', refs:'1Rs 19:3-4,10'},
   {q:'O que a voz mansa ensina sobre como Deus age?',
    com:'Deus pode se manifestar com fogo, mas muitas vezes fala e trabalha em silêncio. Henry: a voz suave tocou Elias mais do que os terrores.', refs:'1Rs 19:11-13'},
   {q:'Como Deus restaurou Elias?',
    ops:['Com comida, descanso, presença, verdade e uma nova missão','Com uma forte repreensão, um castigo e quarenta dias sem comer','Com um novo exército para lutar contra Jezabel e os seus profetas'],
    com:'Levanta-te e come... que fazes aqui?... Vai... unge (1Rs 19:5-16).', refs:'1Rs 19:5-18'}
  ],
  comparar:{t:'os quarenta dias', passagens:[
    {ref:'Êx 34:28', t:'Esteve ali com o Senhor quarenta dias e quarenta noites (Moisés).'},
    {ref:'1Rs 19:8', t:'Caminhou quarenta dias e quarenta noites até Horebe.'},
    {ref:'Mt 4:2', t:'Tendo jejuado quarenta dias e quarenta noites, depois teve fome (Jesus).'}],
   q:'O que essas passagens mostram?',
   com:'Moisés e Elias estiveram no monte; Jesus, no deserto, venceu onde Israel caiu, e depois Moisés e Elias apareceram com ele no monte da transfiguração (Mt 17:3).'},
  cristo:'Elias, cansado, quis morrer e achou que estava sozinho. Jesus conheceu a solidão de verdade: todos o abandonaram e ele bebeu o cálice sozinho (Mt 26:56). Por isso ele pode chamar os cansados e aliviá-los (Mt 11:28). Elias e Moisés apareceram com Jesus no monte e falavam da sua partida em Jerusalém (Lc 9:30-31): a cruz era o centro de tudo.',
  aplicar:['Se você está esgotado, cuide do corpo hoje (comer, dormir) e conte a Deus o que sente.','Lembre-se dos "sete mil": procure um irmão na fé esta semana.']
 }});

/* ===================== 1Rs 20 ===================== */
CAPS.push({...ERA, id:'rs-15', title:'1 Reis 20: Ben-Hadade cerca Samaria', ref:'1Rs 20',
 scenes:[
  {place:'Samaria cercada', ref:'1Rs 20:1-12', bg:'portas', cue:'luto', flags:{gente:[{...ACABE, x:200}]},
   hot:[{n:'cerco',x:300,y:240,label:'Ben-Hadade, rei da Síria'}], beats:[
    {nar:'Ben-Hadade, rei da Síria, com trinta e dois reis, cercou Samaria e exigiu a prata, o ouro, as mulheres e os filhos de Acabe, e depois tudo o que fosse precioso.', ref:'1Rs 20:1-6'},
    {who:'Acabe', t:'Não se gabe quem se cinge como aquele que se descinge.', ref:'1Rs 20:11'},
    {game:'lacuna', w:'gabe', ops:['canse','esconda']},
    {game:'texto', q:'O que o provérbio de Acabe quis dizer?', ops:['Não se vanglorie antes da batalha terminar','Não use cinto na guerra','Não ataque primeiro'], ref:'1Rs 20:11', tip:'Quem veste a armadura ainda não venceu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Deus dos montes e dos vales', ref:'1Rs 20:13-30', bg:'tabor', cue:'alianca', flags:{carros:true, gente:[{id:'profeta',nm:'Profeta',k:'old',r:'laA',x:160},{...ACABE, x:240}]},
   hot:[{n:'vales',x:300,y:240,label:'Para que saibais'}], beats:[
    {nar:'Um profeta disse a Acabe que Deus entregaria aquela multidão nas suas mãos, e Israel venceu. No ano seguinte, os sírios voltaram, dizendo que o Deus de Israel era Deus dos montes.', ref:'1Rs 20:13-25'},
    {who:'O profeta', t:'Porquanto os sírios disseram: o Senhor é Deus dos montes e não Deus dos vales, toda esta grande multidão entregarei nas tuas mãos, para que saibais que eu sou o Senhor.', ref:'1Rs 20:28'},
    {game:'lacuna', w:'vales', ops:['mares','céus']},
    {game:'texto', q:'Por que Deus deu a vitória a Israel, mesmo com Acabe tão mau?', ops:['Para mostrar que é o Senhor de toda a terra','Porque Acabe se arrependeu','Porque os sírios eram poucos'], ref:'1Rs 20:13,28', tip:'"Para que saibais que eu sou o Senhor."'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'É meu irmão', ref:'1Rs 20:31-43', bg:'estrada', cue:'luto', flags:{gente:[{...ACABE, x:160},{id:'benhadade',nm:'Ben-Hadade',r:'laE',x:240}]},
   hot:[{n:'irmao',x:300,y:240,label:'O homem posto para destruição'}], beats:[
    {nar:'Ben-Hadade veio com saco nos lombos e corda na cabeça pedir a vida. Acabe disse: é meu irmão; fez aliança com ele e o deixou ir. Então, um profeta lhe disse da parte do Senhor:', ref:'1Rs 20:31-34,42'},
    {who:'O profeta', t:'Porquanto soltaste da mão o homem que eu havia posto para destruição, a tua vida será em lugar da sua vida.', ref:'1Rs 20:42'},
    {game:'lacuna', w:'vida', ops:['terra','casa']},
    {nar:'E foi-se o rei de Israel para sua casa, desgostoso e indignado, e veio a Samaria.', ref:'1Rs 20:43'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Ben-Hadade cerca Samaria','Não se gabe quem se cinge','Israel vence a primeira vez','Deus dos montes e dos vales','Acabe poupa Ben-Hadade','O profeta anuncia o juízo'], ref:'1Rs 20', done:'Deus deu vitória a um rei mau para mostrar quem ele é, mas Acabe usou a vitória para fazer aliança com o inimigo de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Para que saibais que eu sou o Senhor', ref:'1Rs 20:28'}
  ]}
 ],
 notes:{
  cerco:{tipo:'hist', t:'Ben-Hadade, rei da Síria', p:['A Síria (Arã), com capital em Damasco, era o grande rival de Israel ao norte. Ben-Hadade ("filho de Hadade", o deus da tempestade) liderava uma coalizão de 32 reis vassalos (1Rs 20:1).','Henry nota que Ben-Hadade mandou a Acabe uma exigência muito insolente. Quando ele aumentou a exigência, até os anciãos de Israel disseram: não lhe dês ouvidos (1Rs 20:7-8). O provérbio de Acabe é bom conselho contra a arrogância (1Rs 20:11).'], src:'1Rs 15:18-20; 20:1-12; Pv 27:1; Matthew Henry, Comentário sobre 1 Reis 20.'},
  vales:{tipo:'teo', t:'Para que saibais', p:['Deus deu duas vitórias a Acabe, sem que ele merecesse, com uma frase repetida: para que saibais que eu sou o Senhor (1Rs 20:13,28). Era graça e também chamado ao arrependimento.','Os sírios pensavam em deuses regionais, um para os montes, outro para as planícies (1Rs 20:23). O Senhor mostrou que é Deus de toda a terra (Sl 24:1). Em Afeque, um muro caiu sobre 27 mil sírios que fugiram (1Rs 20:29-30).'], src:'1Rs 20:13-30; Sl 24:1; 121:1-2; Rm 2:4.'},
  irmao:{tipo:'teo', t:'O homem posto para destruição', p:['Ben-Hadade tinha blasfemado contra o Senhor e oprimido Israel. Acabe, por política, o chamou de irmão e fez aliança, sem perguntar a Deus (1Rs 20:32-34).','Henry observa que o profeta quis repreender Acabe por meio de uma parábola, como Natã com Davi (1Rs 20:35-41; 2Sm 12). Mas, ao contrário de Davi, Acabe não se quebrantou: foi para casa desgostoso e indignado (1Rs 20:43).'], src:'2Sm 12:1-7; 1Rs 20:31-43; 22:1-4; Matthew Henry, Comentário sobre 1 Reis 20.'}
 },
 endTitle:'O Senhor dos montes e dos vales', endText:'Ben-Hadade, rei da Síria, cercou Samaria com trinta e dois reis e exigiu tudo de Acabe. Acabe respondeu: não se gabe quem veste a armadura como quem já a tira. Um profeta disse que Deus daria a vitória, e Israel venceu. No ano seguinte, os sírios disseram que o Senhor era Deus dos montes, não dos vales, e Deus deu de novo a vitória, para que soubessem que ele é o Senhor. Mas Acabe poupou Ben-Hadade, chamou-o de irmão e fez aliança. Um profeta anunciou: a tua vida pagará pela dele.',
 events:[['Samaria cercada','1Rs 20:1'],['Não se gabe quem se cinge','1Rs 20:11'],['A primeira vitória','1Rs 20:21'],['Deus dos montes e dos vales','1Rs 20:28'],['É meu irmão','1Rs 20:32'],['A tua vida por sua vida','1Rs 20:42']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ignorando que a benignidade de Deus te leva ao arrependimento?','Rm 2:4'],['Não vos prendais a um jugo desigual com os infiéis.','2Co 6:14'],['Não vos glorieis do dia de amanhã.','Tg 4:13-16']]},
 promessa:{t:'O Senhor é Deus de toda a terra', ref:'1Rs 20:28'},
 versiculo:{v:'Para que saibais que eu sou o Senhor', ref:'1Rs 20:28'},
 conversa:['O que Acabe respondeu a Ben-Hadade? (1Rs 20:11)','O que os sírios pensavam do Deus de Israel? (1Rs 20:23,28)','Por que o profeta repreendeu Acabe? (1Rs 20:42)'],
 read:'Leiam 1 Reis 20:23-30. Perguntem: em que "vale" da minha vida eu acho que Deus não alcança?',
 estudo:{
  leitura:'1 Reis 20; Salmo 24:1; 121; Provérbios 27:1; Romanos 2:4; Tiago 4:13-16',
  interpretar:[
   {q:'Por que Deus deu vitória a um rei tão mau?',
    ops:['Para mostrar que ele é o Senhor e chamar Acabe ao arrependimento','Para premiar Acabe por ter ouvido todos os profetas do Senhor no seu reino','Para castigar Elias por ter fugido de Jezabel para o monte Horebe'],
    com:'Para que saibais que eu sou o Senhor (1Rs 20:13,28). A benignidade de Deus leva ao arrependimento (Rm 2:4).', refs:'1Rs 20:13,28; Rm 2:4'},
   {q:'O que estava errado na ideia dos sírios?',
    com:'Achavam que o Deus de Israel tinha poder só nos montes; o Senhor é Deus de toda a terra (1Rs 20:23,28; Sl 24:1).', refs:'1Rs 20:23-28'},
   {q:'Qual foi o erro de Acabe no fim?',
    ops:['Fez aliança com o inimigo de Deus sem consultá-lo','Matou o rei da Síria depois de ter prometido poupar a sua vida','Recusou-se a lutar porque tinha poucos soldados naquele dia'],
    com:'É meu irmão... e fez aliança com ele (1Rs 20:32-34).', refs:'1Rs 20:31-43'}
  ],
  comparar:{t:'o Deus de toda a terra', passagens:[
    {ref:'1Rs 20:28', t:'O Senhor é Deus dos montes e não Deus dos vales...'},
    {ref:'Sl 139:8', t:'Se subir ao céu, lá tu estás; se fizer no Seol a minha cama, eis que tu ali estás também.'},
    {ref:'Mt 28:18', t:'É-me dado todo o poder no céu e na terra.'}],
   q:'O que essas passagens mostram?',
   com:'Não há monte nem vale fora do alcance de Deus; Jesus ressuscitado recebeu todo o poder no céu e na terra.'},
  cristo:'Os sírios achavam que o Senhor só reinava nos montes. Jesus, ressuscitado, disse: é-me dado todo o poder no céu e na terra (Mt 28:18). Ele é Senhor nos montes das vitórias e nos vales das derrotas. E, diferente de Acabe, que fez aliança com o inimigo, Jesus derrotou o inimigo na cruz (Cl 2:15).',
  aplicar:['Entregue a Deus um "vale" da sua vida onde você acha que ele não age.','Antes de fazer um acordo importante, pergunte: Deus aprovaria esta aliança?']
 }});

/* ===================== 1Rs 21 ===================== */
CAPS.push({...ERA, id:'rs-16', title:'1 Reis 21: a vinha de Nabote', ref:'1Rs 21',
 scenes:[
  {place:'A herança de meus pais', ref:'1Rs 21:1-7', bg:'escol', cue:'campo', flags:{cacho:true, gente:[{id:'nabote',nm:'Nabote',r:'laC',x:160},{...ACABE, x:240}]},
   hot:[{n:'vinha',x:300,y:240,label:'Desgostoso e indignado'}], beats:[
    {nar:'Nabote, o jizreelita, tinha uma vinha junto ao palácio de Acabe. Acabe quis comprá-la para fazer uma horta.', ref:'1Rs 21:1-2'},
    {who:'Nabote', t:'Guarde-me o Senhor de que eu te dê a herança de meus pais.', ref:'1Rs 21:3'},
    {game:'lacuna', w:'herança', ops:['casa','espada']},
    {nar:'Acabe foi para casa desgostoso e indignado, deitou-se na cama, virou o rosto e não comeu pão. Jezabel disse: governas tu agora no reino de Israel? Eu te darei a vinha de Nabote.', ref:'1Rs 21:4-7'},
    {game:'texto', q:'Por que Nabote não vendeu a vinha?', ops:['A lei de Deus mandava guardar a herança da família','Queria um preço maior','Não gostava de Acabe'], ref:'1Rs 21:3; Lv 25:23', tip:'A terra era do Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Cartas em nome do rei', ref:'1Rs 21:8-16', bg:'portas', cue:'luto', flags:{gente:[{...JEZ, x:200}]},
   hot:[{n:'jezabel',x:300,y:240,label:'Duas falsas testemunhas'}], beats:[
    {nar:'Jezabel escreveu cartas em nome de Acabe, seladas com o seu selo, aos anciãos da cidade: ponde dois homens filhos de Belial, que testemunhem contra Nabote que blasfemou contra Deus e contra o rei. E apedrejaram Nabote, e ele morreu. Então, Acabe desceu para possuir a vinha.', kid:'Jezabel escreveu cartas em nome do rei e mandou que dois homens mentissem, dizendo que Nabote tinha falado contra Deus e contra o rei. Por causa dessa mentira, Nabote foi morto injustamente, e Acabe foi tomar a vinha.', ref:'1Rs 21:8-16'},
    {game:'lacuna', w:'cartas', ops:['moedas','espadas']},
    {game:'texto', q:'Que mandamentos foram quebrados?', ops:['Não cobiçarás, não dirás falso testemunho, não matarás','Só o do sábado','Nenhum, era lei do rei'], ref:'Êx 20:13,16-17; 1Rs 21', tip:'Começou com cobiça.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Já me achaste?', ref:'1Rs 21:17-29', bg:'escol', cue:'sonho', flags:{cacho:true, gente:[{...ELIAS, x:160},{...ACABE, x:240}]},
   hot:[{n:'humilha',x:300,y:240,label:'Acabe se humilha'}], beats:[
    {who:'Elias', t:'Assim diz o Senhor: Porventura, não mataste e tomaste a herança?', ref:'1Rs 21:19'},
    {who:'Acabe', t:'Já me achaste, inimigo meu?', ref:'1Rs 21:20'},
    {game:'lacuna', w:'inimigo', ops:['amigo','senhor']},
    {nar:'Acabe rasgou as vestes, jejuou e andava mansamente. E o Senhor disse a Elias: não viste que Acabe se humilha perante mim? Não trarei este mal nos seus dias.', ref:'1Rs 21:27-29'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Acabe quer a vinha','Nabote recusa vender a herança','Acabe se deita e não come','Jezabel escreve as cartas','Elias: não mataste e tomaste?','Acabe se humilha'], ref:'1Rs 21', done:'A cobiça levou à mentira e ao assassinato. Mas Deus viu, mandou o profeta e ainda adiou o juízo quando o rei se humilhou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não viste que Acabe se humilha perante mim?', ref:'1Rs 21:29'}
  ]}
 ],
 notes:{
  vinha:{tipo:'hist', t:'Desgostoso e indignado', p:['Em Israel, a terra era do Senhor e cada família recebera a sua herança (Lv 25:23; Nm 36:7). Nabote não estava sendo teimoso: vender a herança dos pais era desobedecer a Deus (1Rs 21:3).','Henry observa que o descontentamento é um pecado que se castiga a si mesmo e faz os homens se atormentarem. O rei com um palácio inteiro ficou de cama por causa de uma horta (1Rs 21:4).'], src:'Lv 25:23-28; Nm 36:7; 1Rs 21:1-7; Matthew Henry, Comentário sobre 1 Reis 21.'},
  jezabel:{tipo:'teo', t:'Duas falsas testemunhas', p:['Jezabel usou a própria lei de Israel para matar: um jejum, duas testemunhas (Dt 17:6) e a acusação de blasfêmia (Lv 24:16). Os anciãos obedeceram (1Rs 21:8-14). Até os filhos de Nabote foram mortos, para que ninguém herdasse (2Rs 9:26).','A cena lembra o julgamento de Jesus: falsas testemunhas, acusação de blasfêmia, morte fora da cidade (Mt 26:59-66; Hb 13:12). Estêvão também morreu assim (At 6:11-13; 7:58).'], src:'Dt 17:6; Lv 24:16; 1Rs 21:8-16; 2Rs 9:26; Mt 26:59-66; At 6:11-13.'},
  humilha:{tipo:'teo', t:'Acabe se humilha', p:['Elias apareceu na vinha no dia em que Acabe foi tomá-la (1Rs 21:17-19). Henry: Acabe foi repreendido e o seu pecado posto diante dos seus olhos. O juízo anunciado incluía os cães lambendo o sangue no mesmo lugar (1Rs 21:19,23).','Acabe se humilhou, e Deus adiou o juízo (1Rs 21:27-29). Henry pensa que foi só exterior, pois o coração não mudou, e o capítulo seguinte confirma. Ainda assim, Deus respeitou até uma humilhação imperfeita: tão grande é a sua misericórdia.'], src:'1Rs 21:17-29; 22:38; 2Rs 9:30-37; Matthew Henry, Comentário sobre 1 Reis 21.'}
 },
 endTitle:'A vinha de Nabote', endText:'Nabote tinha uma vinha perto do palácio do rei Acabe, que quis comprá-la. Nabote respondeu: Deus me livre de vender a herança dos meus pais. Acabe se deitou emburrado e não quis comer. Jezabel escreveu cartas em nome do rei, mandou dois homens mentirem contra Nabote, e ele foi morto. Quando Acabe foi tomar a vinha, Elias o encontrou: não mataste e tomaste a herança? Acabe disse: já me achaste, inimigo meu? Mas depois se humilhou, e Deus adiou o castigo.',
 events:[['Acabe quer a vinha','1Rs 21:2'],['A herança de meus pais','1Rs 21:3'],['Acabe se deita e não come','1Rs 21:4'],['As cartas de Jezabel','1Rs 21:8'],['Não mataste e tomaste?','1Rs 21:19'],['Acabe se humilha','1Rs 21:27']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Cobiçais e nada tendes; sois invejosos e cobiçosos e não podeis alcançar.','Tg 4:2'],['Muitos testemunhavam falsamente contra ele.','Mc 14:56'],['Deus resiste aos soberbos, dá, porém, graça aos humildes.','Tg 4:6']]},
 promessa:{t:'Deus vê a injustiça e dá graça ao humilde', ref:'1Rs 21:19,29'},
 versiculo:{v:'Não viste que Acabe se humilha perante mim?', ref:'1Rs 21:29'},
 conversa:['Por que Nabote não quis vender a vinha? (1Rs 21:3)','O que Jezabel fez para conseguir a vinha? (1Rs 21:8-10)','O que Deus fez quando Acabe se humilhou? (1Rs 21:29)'],
 read:'Leiam 1 Reis 21:1-4 e Êxodo 20:17. Perguntem: o que eu cobiço que já me deixou "de cama", sem paz?',
 estudo:{
  leitura:'Êxodo 20:13-17; Levítico 25:23; 1 Reis 21; 2 Reis 9:21-37; Marcos 14:55-64; Tiago 4:1-10',
  interpretar:[
   {q:'Por onde começou o pecado de Acabe?',
    ops:['Pela cobiça da vinha do próximo','Pelo ódio antigo a Nabote','Pelo medo de perder o trono'],
    com:'Não cobiçarás a casa do teu próximo (Êx 20:17). A cobiça abriu caminho para a mentira e o assassinato.', refs:'Êx 20:17; 1Rs 21:1-4'},
   {q:'Como Jezabel usou a lei contra o justo?',
    com:'Com jejum, duas testemunhas e acusação de blasfêmia, tudo de fachada, para matar um inocente (1Rs 21:9-13).', refs:'Dt 17:6; 1Rs 21:8-14'},
   {q:'O que a reação de Deus à humilhação de Acabe ensina?',
    ops:['Que Deus é misericordioso até com um rei muito mau que se humilha','Que Deus só ouve quem nunca fez nada de errado durante toda a vida','Que basta vestir pano de saco para que não haja mais nenhuma consequência'],
    com:'Não viste que Acabe se humilha perante mim? Não trarei este mal nos seus dias (1Rs 21:29).', refs:'1Rs 21:27-29; Tg 4:6'}
  ],
  comparar:{t:'o justo condenado por mentira', passagens:[
    {ref:'1Rs 21:13', t:'Testemunharam contra ele... Nabote blasfemou contra Deus e contra o rei.'},
    {ref:'Mt 26:65', t:'Blasfemou; para que precisamos ainda de testemunhas?'},
    {ref:'At 6:13', t:'Apresentaram falsas testemunhas (contra Estêvão).'}],
   q:'O que essas passagens mostram?',
   com:'O justo Nabote antecipa o Justo, Jesus, condenado por falsas testemunhas como blasfemo.'},
  cristo:'Nabote morreu inocente, acusado falsamente de blasfêmia, porque não quis entregar a herança. Jesus, o Justo, foi condenado do mesmo modo (Mt 26:59-66). Mas, ao morrer, ele não perdeu a herança: conquistou-a para nós, e agora somos herdeiros de Deus e coerdeiros de Cristo (Rm 8:17; 1Pe 1:4).',
  aplicar:['Confesse a Deus uma cobiça específica e agradeça por algo que você já tem.','Recuse participar de uma mentira, mesmo pequena, que prejudique alguém.']
 }});

/* ===================== 1Rs 22 ===================== */
CAPS.push({...ERA, id:'rs-17', title:'1 Reis 22: Micaías e a morte de Acabe', ref:'1Rs 22',
 scenes:[
  {place:'Quatrocentos profetas', ref:'1Rs 22:1-12', bg:'portas', cue:'sonho', flags:{aberto:true, gente:[{...ACABE, x:160},{id:'josafa',nm:'Josafá',r:'laC',x:240}]},
   hot:[{n:'quatrocentos',x:300,y:240,label:'Ramote de Gileade'}], beats:[
    {nar:'Acabe chamou Josafá, rei de Judá, para guerrear contra Ramote de Gileade. Quatrocentos profetas disseram: sobe, porque o Senhor a entregará.', ref:'1Rs 22:3-6'},
    {who:'Josafá', t:'Não há aqui ainda algum profeta do Senhor, ao qual possamos consultar?', ref:'1Rs 22:7'},
    {game:'lacuna', w:'profeta', ops:['soldado','sacerdote']},
    {who:'Acabe', t:'Ainda há um homem por quem podemos consultar ao Senhor; porém eu o aborreço, porque nunca profetiza de mim bem, mas só mal: este é Micaías.', ref:'1Rs 22:8'},
    {game:'texto', q:'Por que Acabe não gostava de Micaías?', ops:['Ele dizia a verdade, mesmo quando era contra o rei','Ele era estrangeiro','Ele cobrava caro'], ref:'1Rs 22:8', tip:'Acabe preferia ouvir o que queria.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ovelhas sem pastor', ref:'1Rs 22:13-28', bg:'portas', cue:'luto', flags:{aberto:true, gente:[{id:'micaias',nm:'Micaías',k:'old',r:'laA',x:200}]},
   hot:[{n:'micaias',x:300,y:240,label:'O que o Senhor me disser'}], beats:[
    {who:'Micaías', t:'Vive o Senhor, que o que o Senhor me disser isso falarei.', ref:'1Rs 22:14'},
    {who:'Micaías', t:'Vi todo o Israel disperso pelos montes, como ovelhas que não têm pastor.', ref:'1Rs 22:17'},
    {game:'lacuna', w:'pastor', ops:['casa','água']},
    {nar:'Zedequias deu uma bofetada em Micaías, e Acabe mandou pô-lo na prisão, a pão e água, até voltar em paz. Micaías respondeu: se tu voltares em paz, o Senhor não tem falado por mim.', ref:'1Rs 22:24-28'},
    {game:'texto', q:'O que a visão de Micaías anunciava?', ops:['A morte do rei, o pastor de Israel','A vitória de Acabe','Chuva sobre a terra'], ref:'1Rs 22:17', tip:'Ovelhas ficam sem pastor quando o pastor cai.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Uma flecha à aventura', ref:'1Rs 22:29-53', bg:'tabor', cue:'luto', flags:{carros:true, gente:[{...ACABE, x:200}]},
   hot:[{n:'flecha',x:300,y:240,label:'Conforme a palavra'}], beats:[
    {nar:'Acabe se disfarçou para a batalha. Mas um homem entesou o arco à aventura e feriu o rei de Israel por entre as fivelas e as couraças. O rei morreu à tarde e foi levado a Samaria; e os cães lamberam o seu sangue, conforme a palavra do Senhor.', kid:'Acabe se disfarçou para a batalha, mas um soldado puxou o arco e atirou uma flecha sem mirar ninguém, e ela acertou o rei entre as peças da armadura. Acabe morreu naquela tarde, como Deus tinha dito por meio dos profetas.', ref:'1Rs 22:30-38'},
    {game:'lacuna', w:'arco', ops:['escudo','carro']},
    {nar:'Josafá, rei de Judá, andou em todos os caminhos de Asa, seu pai; não se desviou deles, fazendo o que era reto aos olhos do Senhor.', ref:'1Rs 22:43'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Acabe chama Josafá para a guerra','Quatrocentos profetas dizem: sobe','Não há algum profeta do Senhor?','Micaías vê ovelhas sem pastor','Acabe se disfarça','A flecha à aventura'], ref:'1Rs 22', done:'Acabe tentou se esconder da palavra de Deus com disfarces, mas a palavra dita por Elias e Micaías se cumpriu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O que o Senhor me disser isso falarei', ref:'1Rs 22:14'}
  ]}
 ],
 notes:{
  quatrocentos:{tipo:'hist', t:'Ramote de Gileade', p:['Ramote de Gileade era uma cidade-fortaleza a leste do Jordão, disputada com a Síria; Ben-Hadade não cumprira o acordo (1Rs 20:34; 22:3). Josafá, rei de Judá, aliou-se a Acabe; o filho dele casaria com a filha de Acabe (2Rs 8:18; 2Cr 18:1).','Os 400 profetas falavam o que o rei queria. Josafá percebeu que algo faltava: não há aqui algum profeta do Senhor? (1Rs 22:7). Acabe odiava Micaías justamente por ele não bajular (1Rs 22:8).'], src:'1Rs 20:34; 22:1-12; 2Cr 18–19; 2Tm 4:3-4.'},
  micaias:{tipo:'teo', t:'O que o Senhor me disser', p:['O mensageiro pediu a Micaías que falasse como os outros. Ele respondeu com a frase de todo profeta fiel: o que o Senhor me disser, isso falarei (1Rs 22:13-14). Henry diz que ele contou a visão para deixar o rei sem desculpa e dar lição aos outros.','Ele viu o Senhor no trono e um espírito de mentira na boca dos falsos profetas: Deus entregava Acabe ao engano que ele mesmo preferia (1Rs 22:19-23; 2Ts 2:10-11). Micaías foi esbofeteado e preso, mas não recuou (1Rs 22:24-28).'], src:'Nm 22:38; 1Rs 22:13-28; Jr 23:16-22; 2Ts 2:10-12; Matthew Henry, Comentário sobre 1 Reis 22.'},
  flecha:{tipo:'teo', t:'Conforme a palavra', p:['Acabe se disfarçou e mandou Josafá ir com as vestes reais (1Rs 22:30). Mas uma flecha atirada a esmo achou a fresta da armadura (1Rs 22:34). Henry: Deus dirigiu a flecha; não escapam com vida aqueles que Deus destinou à morte.','O sangue lavado junto ao tanque de Samaria cumpriu a palavra de Elias (1Rs 21:19; 22:38). O livro termina com dois retratos: Josafá, que andou no caminho reto, e Acazias, filho de Acabe, que serviu a Baal (1Rs 22:41-53).'], src:'1Rs 21:19; 22:29-53; Pv 21:30; Matthew Henry, Comentário sobre 1 Reis 22.'}
 },
 endTitle:'A palavra que se cumpre', endText:'Acabe chamou Josafá, rei de Judá, para guerrear contra a Síria em Ramote de Gileade. Quatrocentos profetas disseram: sobe, vencerás. Josafá perguntou: não há aqui um profeta do Senhor? Havia Micaías, que Acabe odiava porque só dizia a verdade. Micaías disse: o que o Senhor me disser, isso falarei; vi Israel espalhado pelos montes como ovelhas sem pastor. Foi preso. Na batalha, Acabe se disfarçou, mas uma flecha atirada sem mira o acertou, e ele morreu, como Deus tinha dito.',
 events:[['Acabe chama Josafá','1Rs 22:4'],['Quatrocentos profetas','1Rs 22:6'],['Não há um profeta do Senhor?','1Rs 22:7'],['O que o Senhor me disser','1Rs 22:14'],['Ovelhas sem pastor','1Rs 22:17'],['A flecha à aventura','1Rs 22:34']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Virá tempo em que não suportarão a sã doutrina... e desviarão os ouvidos da verdade.','2Tm 4:3-4'],['Vendo a multidão, teve grande compaixão deles, porque andavam... como ovelhas que não têm pastor.','Mt 9:36'],['Eu sou o bom Pastor.','Jo 10:11']]},
 promessa:{t:'Nenhuma palavra de Deus cai por terra', ref:'1Rs 22:38'},
 versiculo:{v:'O que o Senhor me disser isso falarei', ref:'1Rs 22:14'},
 conversa:['O que Josafá perguntou? (1Rs 22:7)','O que Micaías prometeu falar? (1Rs 22:14)','Como Acabe morreu? (1Rs 22:34)'],
 read:'Leiam 1 Reis 22:5-17 e Mateus 9:36. Perguntem: eu procuro quem me diz a verdade ou só quem me agrada?',
 estudo:{
  leitura:'1 Reis 22; 2 Crônicas 18; Jeremias 23:16-22; Mateus 9:35-38; João 10:11-16; 2 Timóteo 4:1-5',
  interpretar:[
   {q:'Por que Acabe preferia os 400 profetas?',
    ops:['Diziam o que ele queria ouvir','Conheciam melhor a lei de Moisés','Eram mais velhos que Micaías'],
    com:'Eu o aborreço, porque nunca profetiza de mim bem, mas só mal (1Rs 22:8).', refs:'1Rs 22:6-8; 2Tm 4:3-4'},
   {q:'O que torna Micaías um profeta verdadeiro?',
    com:'Falou só o que Deus disse, mesmo sozinho contra 400, mesmo apanhando e indo preso (1Rs 22:14,24-28).', refs:'1Rs 22:13-28; Jr 23:21-22'},
   {q:'O que o disfarce de Acabe mostra?',
    ops:['Que ninguém escapa da palavra de Deus com truques','Que ele queria proteger Josafá dos soldados sírios','Que um bom disfarce pode salvar a vida de um rei'],
    com:'Um homem entesou o arco à aventura e feriu o rei (1Rs 22:34); os cães lamberam o sangue, conforme a palavra (1Rs 22:38).', refs:'1Rs 21:19; 22:30-38'}
  ],
  comparar:{t:'ovelhas sem pastor', passagens:[
    {ref:'1Rs 22:17', t:'Vi todo o Israel disperso pelos montes, como ovelhas que não têm pastor.'},
    {ref:'Ez 34:23', t:'Suscitarei sobre elas um só pastor, e ele as apascentará: o meu servo Davi.'},
    {ref:'Mt 9:36', t:'Teve grande compaixão deles, porque andavam... como ovelhas que não têm pastor.'}],
   q:'O que essas passagens mostram?',
   com:'Os reis de Israel falharam como pastores; Deus prometeu um Pastor da linhagem de Davi, e Jesus teve compaixão das ovelhas dispersas.'},
  cristo:'Micaías viu Israel como ovelhas sem pastor: o rei que devia cuidar do povo o levou à ruína. Jesus olhou as multidões do mesmo jeito e teve compaixão (Mt 9:36). Ele é o bom Pastor que não se disfarça nem foge: dá a vida pelas ovelhas (Jo 10:11). E é a Palavra verdadeira de Deus, que fala a verdade mesmo quando não queremos ouvir.',
  aplicar:['Peça a Deus um amigo como Micaías, que diga a verdade, e seja esse amigo para alguém.','Ore por líderes (na igreja e no país) para que sejam bons pastores.']
 }});

/* ===================== Revisão: 1 Reis ===================== */
CAPS.push({...ERA, id:'rs-revisao', title:'Revisão: 1 Reis, de Salomão a Acabe', ref:'1Rs 1 – 22',
 scenes:[
  {place:'O rei sábio e o templo', ref:'1Rs 1 – 11', bg:'templo', cue:'alianca', flags:{gloria:true, gente:[{id:'salomao',nm:'Salomão',r:'laB',x:200}]},
   hot:[{n:'rev-salomao',x:300,y:240,label:'Do templo ao coração dividido'}], beats:[
    {nar:'Salomão pediu um coração entendido, edificou o templo, e a glória do Senhor encheu a casa. Mas, na velhice, o seu coração se desviou, e o reino foi rasgado.', ref:'1Rs 3:9; 8:11; 11:4,31'},
    {game:'rota', map:'canaa', at:'jerusalem', stops:['siquem','betel'], prompt:'Lembre o caminho do reino: de Jerusalém, onde estava o templo, a Siquém, onde as dez tribos se separaram, e a Betel, onde Jeroboão pôs o bezerro de ouro.', ref:'1Rs 8 – 12',
     legs:['O reino se divide.'], refs:['1Rs 12:1,16','1Rs 12:29'], tips:['Onde Roboão foi recusado.','O altar do bezerro.'],
     done:'Jerusalém, Siquém e Betel: o templo de Deus, o reino dividido e o culto inventado.'},
    {nar:'Roboão endureceu o jugo, e as dez tribos seguiram Jeroboão, que fez os bezerros de ouro em Betel e em Dã.', ref:'1Rs 12:14-16,28-29'},
    {game:'classificar', prompt:'Salomão ou o reino dividido?', cats:['Salomão','Reino dividido'], ref:'1Rs', done:'O reino glorioso de Salomão se partiu em dois por causa do pecado, mas Deus guardou a lâmpada de Davi em Jerusalém.', items:[
      {t:'O juízo das duas mães', c:'Salomão', ref:'1Rs 3:27'},
      {t:'A rainha de Sabá', c:'Salomão', ref:'1Rs 10:1'},
      {t:'Os bezerros de Betel e Dã', c:'Reino dividido', ref:'1Rs 12:29'},
      {t:'O fogo no Carmelo', c:'Reino dividido', ref:'1Rs 18:38'},
      {t:'A glória enche a casa', c:'Salomão', ref:'1Rs 8:11'},
      {t:'A vinha de Nabote', c:'Reino dividido', ref:'1Rs 21:3'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O profeta e o rei', ref:'1Rs 12 – 22', bg:'carmelo', cue:'sonho', flags:{fogo:true, gente:[{...ELIAS, x:200}]},
   hot:[{n:'rev-elias',x:300,y:240,label:'O Senhor é Deus'}], beats:[
    {nar:'Contra Acabe e Jezabel, Deus mandou Elias. No Carmelo, o fogo caiu e o povo gritou: o Senhor é Deus! No Horebe, Deus falou com uma voz mansa e delicada.', ref:'1Rs 18:39; 19:12'},
    {game:'quem', ops:['Salomão','Elias','Micaías','Nabote'], ref:'1Rs', done:'Um rei que pediu sabedoria, um profeta de fogo, um profeta fiel e um homem que guardou a herança.', items:[
      {t:'Dá um coração entendido para julgar a teu povo.', who:'Salomão', ref:'1Rs 3:9'},
      {t:'Até quando coxeareis entre dois pensamentos?', who:'Elias', ref:'1Rs 18:21'},
      {t:'O que o Senhor me disser isso falarei.', who:'Micaías', ref:'1Rs 22:14'},
      {t:'Guarde-me o Senhor de que eu te dê a herança de meus pais.', who:'Nabote', ref:'1Rs 21:3'}]},
    {nar:'O livro termina com Acabe ferido por uma flecha, como Deus dissera, e com Josafá andando no caminho reto em Judá.', ref:'1Rs 22:34,43'},
    {game:'ordem', prompt:'Ponha a história em ordem.', items:['Salomão ungido','A glória enche o templo','O coração de Salomão se desvia','O reino se divide','O fogo no Carmelo','A morte de Acabe'], ref:'1Rs 1 – 22', done:'De Salomão a Acabe, o livro mostra que a bênção depende do coração inteiro para com Deus, e que a palavra de Deus nunca falha.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Nem uma só palavra caiu de todas as suas boas palavras', ref:'1Rs 8:56'}
  ]}
 ],
 notes:{
  'rev-salomao':{tipo:'teo', t:'Do templo ao coração dividido', p:['A primeira metade de 1 Reis é o auge de Israel: sabedoria, paz, o templo cheio da glória (1Rs 3–10). A oração de Salomão pedia: ouve e perdoa (1Rs 8:30).','Mas o coração do rei se dividiu, e o reino também (1Rs 11–12). Em Judá, Deus manteve uma lâmpada para Davi; em Israel, o pecado de Jeroboão marcou todos os reis (1Rs 11:36; 15:4; 15:34).'], src:'1Rs 1–12; 15:4; 2Sm 7:12-16.'},
  'rev-elias':{tipo:'teo', t:'O Senhor é Deus', p:['A segunda metade é a luta entre o Senhor e Baal, entre o profeta e o rei. Elias mostrou que o Senhor dá a chuva, o pão e a vida, e que responde com fogo (1Rs 17–18).','Profetas fiéis, como Elias e Micaías, falaram a verdade a reis que não queriam ouvir, e toda palavra se cumpriu (1Rs 21:19; 22:38). O livro aponta para o Rei e Profeta perfeito que ainda viria.'], src:'1Rs 17–22; Lc 4:25-26; 9:30-31; Hb 1:1-2.'}
 },
 endTitle:'De Salomão a Acabe', endText:'1 Reis começa com Salomão no trono de Davi. Ele pediu sabedoria, edificou o templo, e a glória do Senhor encheu a casa. Mas o seu coração se desviou, e depois dele o reino se dividiu: Judá ficou com a casa de Davi, e Israel seguiu Jeroboão e os bezerros de ouro. Quando Acabe e Jezabel levaram o povo a Baal, Deus mandou Elias: no Carmelo, o fogo caiu, e o povo gritou que o Senhor é Deus. O livro termina com a palavra de Deus se cumprindo na morte de Acabe.',
 events:[['Salomão no trono','1Rs 1:39'],['Um coração entendido','1Rs 3:9'],['A glória enche a casa','1Rs 8:11'],['O reino se divide','1Rs 12:16'],['O Senhor é Deus!','1Rs 18:39'],['A voz mansa e delicada','1Rs 19:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eis que está aqui quem é mais do que Salomão.','Mt 12:42'],['Havendo Deus, antigamente, falado... pelos profetas, a nós falou-nos, nestes últimos dias, pelo Filho.','Hb 1:1-2'],['E eis que estavam falando com ele dois varões, que eram Moisés e Elias.','Lc 9:30']]},
 promessa:{t:'Nenhuma palavra de Deus falha', ref:'1Rs 8:56'},
 versiculo:{v:'Nem uma só palavra caiu de todas as suas boas palavras', ref:'1Rs 8:56'},
 conversa:['O que Salomão pediu a Deus? (1Rs 3:9)','Por que o reino se dividiu? (1Rs 11:11; 12:14-16)','O que o povo gritou no Carmelo? (1Rs 18:39)'],
 read:'Leiam 1 Reis 8:56-61 e 18:36-39. Perguntem: o que 1 Reis ensina sobre o coração inteiro para com Deus?',
 estudo:{
  leitura:'1 Reis 3:5-14; 8:22-30,56-61; 11:1-13; 12:1-20; 18:20-39; 19:9-18; Mateus 12:42; Hebreus 1:1-3',
  interpretar:[
   {q:'Qual é a lição principal de 1 Reis?',
    ops:['A bênção depende de um coração inteiro para com Deus','O reino mais forte é o que tem mais ouro e soldados','O povo só precisava de um templo maior e mais belo'],
    com:'Se andares perante mim com inteireza de coração... (1Rs 9:4); o coração de Salomão não era perfeito (1Rs 11:4).', refs:'1Rs 9:4-9; 11:4'},
   {q:'Como Deus mostrou fidelidade no meio da infidelidade?',
    com:'Manteve a lâmpada de Davi em Jerusalém, mandou profetas como Elias e Micaías e cumpriu cada palavra (1Rs 11:36; 15:4; 8:56).', refs:'1Rs 8:56; 11:36; 15:4'},
   {q:'Para quem o livro aponta?',
    ops:['Para o Rei e Profeta maior que Salomão e Elias: Jesus','Para um novo reino de Israel, separado do reino de Judá','Para Eliseu, que faria menos milagres que Elias'],
    com:'Eis que está aqui quem é mais do que Salomão (Mt 12:42); Moisés e Elias falavam com Jesus da sua partida (Lc 9:30-31).', refs:'Mt 12:42; Lc 9:30-31'}
  ],
  comparar:{t:'o Rei maior', passagens:[
    {ref:'1Rs 4:29', t:'Deu Deus a Salomão sabedoria e muitíssimo entendimento.'},
    {ref:'Mt 12:42', t:'Eis que está aqui quem é mais do que Salomão.'},
    {ref:'Cl 2:3', t:'Em quem estão escondidos todos os tesouros da sabedoria e da ciência.'}],
   q:'O que essas passagens mostram?',
   com:'A sabedoria de Salomão era um reflexo; Jesus é a própria sabedoria de Deus.'},
  cristo:'1 Reis mostra o melhor rei de Israel caindo e os reis seguintes indo de mal a pior, enquanto Deus manda profetas e guarda a lâmpada de Davi. O livro deixa uma pergunta: onde está o Rei de coração inteiro e o Profeta que fala só o que Deus diz? A resposta é Jesus, mais do que Salomão e maior que Elias, que reina para sempre (Mt 12:42; Lc 1:32-33).',
  aplicar:['Que estudo de 1 Reis mais falou com você? Conte a alguém.','Ore pedindo um coração inteiro, como o de Asa, e não dividido, como o de Salomão no fim.']
 }});

})();
