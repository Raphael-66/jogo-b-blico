/* Ageu e Zacarias 1–6 por blocos. */
window.CAPS = window.CAPS || [];
(function(){
const RET = {era:'retorno', eraName:'O retorno e a espera'};
const AGEU = {id:'ageu', nm:'Ageu', k:'old', r:'laA'};
const ZAC = {id:'zacarias', nm:'Zacarias', r:'laC'};
const ZORO = {id:'zorobabel', nm:'Zorobabel', r:'laD'};
const JOSUE = {id:'josue_sc', nm:'Josué, sumo sacerdote', k:'old', r:'laE'};
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judia',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:230},{id:'povo',nm:'Judeu',r:'laA',x:290}];

/* ===================== Ag 1 ===================== */
CAPS.push({...RET, id:'ag-01', title:'Ageu 1: considerai os vossos caminhos', ref:'Ag 1',
 scenes:[
  {place:'Casas forradas, templo em ruínas', ref:'Ag 1:1-6', bg:'templo', cue:'luto', flags:{gente:[{...AGEU, x:150},{...ZORO, x:250}]},
   hot:[{n:'ageu',x:300,y:240,label:'520 a.C.'}], beats:[
    {nar:'Este povo diz: Não veio ainda o tempo, o tempo em que a Casa do Senhor deve ser edificada. É para vós tempo de habitardes nas vossas casas estucadas, e esta casa há de ficar deserta?', ref:'Ag 1:2,4'},
    {game:'lacuna', w:'deserta', ops:['cheia','pronta']},
    {who:'Ageu', t:'Considerai os vossos caminhos. Semeais muito e recolheis pouco; comeis, porém não vos fartais; e o que recebe salário recebe salário num saquitel furado.', ref:'Ag 1:5-6'},
    {game:'texto', q:'Qual era a desculpa do povo?', ops:['Ainda não era o tempo de construir a casa do Senhor','Não havia pedras','O rei proibiu'], ref:'Ag 1:2', tip:'Mas para as casas deles havia tempo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Subi ao monte e trazei madeira', ref:'Ag 1:7-11', bg:'campo', cue:'luto', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'seca',x:300,y:240,label:'Por causa da minha casa'}], beats:[
    {nar:'Subi ao monte, e trazei madeira, e edificai a casa; e dela me agradarei e eu serei glorificado, diz o Senhor. Por quê? Por causa da minha casa, que está deserta, e cada um de vós corre à sua própria casa.', ref:'Ag 1:8-9'},
    {game:'lacuna', w:'madeira', ops:['ouro','pão']},
    {game:'texto', q:'Por que as colheitas eram pobres?', ops:['Porque cada um cuidava da sua casa e deixava a casa de Deus em ruínas','Por causa dos inimigos','Por acaso'], ref:'Ag 1:9', tip:'Prioridades trocadas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Eu sou convosco', ref:'Ag 1:12-15', bg:'templo', cue:'alianca', flags:{gloria:true, gente:[{...ZORO, x:130},{...JOSUE, x:200},{...AGEU, x:270}]},
   hot:[{n:'obedeceram',x:300,y:240,label:'Vinte e três dias depois'}], beats:[
    {nar:'Então, Zorobabel, e Josué, o sumo sacerdote, e todo o resto do povo ouviram a voz do Senhor, seu Deus. Então, Ageu, o embaixador do Senhor, falou ao povo: Eu sou convosco, diz o Senhor.', ref:'Ag 1:12-13'},
    {game:'lacuna', w:'convosco', ops:['longe','cansado']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Não veio ainda o tempo','Habitais em casas estucadas','Considerai os vossos caminhos','Subi ao monte e trazei madeira','O povo ouviu a voz do Senhor','Eu sou convosco, diz o Senhor'], ref:'Ag 1', done:'Os que voltaram do exílio tinham parado a obra do templo e cuidavam só das próprias casas. Ageu mandou pensarem nos seus caminhos: trabalhavam muito e nada rendia. O povo ouviu, e Deus respondeu: eu estou com vocês. Em três semanas, a obra recomeçou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Considerai os vossos caminhos', ref:'Ag 1:5'}
  ]}
 ],
 notes:{
  ageu:{tipo:'hist', t:'520 a.C.', p:['Em 538 a.C., Ciro permitiu a volta dos judeus, e os alicerces do templo foram lançados (Ed 1; 3:8-13). Mas a oposição dos vizinhos parou a obra por cerca de 16 anos (Ed 4:4-5,24).','No segundo ano de Dario (520 a.C.), Deus levantou Ageu e Zacarias para animar o povo (Ed 5:1-2). Ageu data as suas mensagens com precisão: a primeira é do primeiro dia do sexto mês (Ag 1:1). Dirige-se a Zorobabel, governador da linhagem de Davi, e a Josué, o sumo sacerdote.'], src:'Ed 1:1-4; 3:8-13; 4:1-5,24; 5:1-2; Ag 1:1.'},
  seca:{tipo:'teo', t:'Por causa da minha casa', p:['O povo morava em casas forradas de madeira, enquanto a casa de Deus continuava em ruínas (Ag 1:4). Semeavam muito, colhiam pouco; o salário parecia ir para um saco furado (Ag 1:6).','Deus explica: vocês esperavam muito, e veio pouco, porque a minha casa está em ruínas e cada um corre para a sua (Ag 1:9). Ele mesmo tinha chamado a seca (Ag 1:10-11). Jesus ensinou: buscai primeiro o reino de Deus (Mt 6:33).'], src:'Dt 28:38-40; Ag 1:4-11; Mt 6:33.'},
  obedeceram:{tipo:'teo', t:'Vinte e três dias depois', p:['Desta vez o povo ouviu: Zorobabel, Josué e todo o restante obedeceram e temeram ao Senhor (Ag 1:12). É uma das poucas vezes em que um profeta é atendido de imediato.','A resposta de Deus é curta e preciosa: eu estou com vocês (Ag 1:13). Ele despertou o espírito dos líderes e do povo, e no dia 24 do mesmo mês eles começaram a trabalhar (Ag 1:14-15).'], src:'Êx 3:12; Ag 1:12-15; Mt 28:20; Fp 2:13.'}
 },
 endTitle:'Considerai os vossos caminhos', endText:'No segundo ano do rei Dario, a palavra do Senhor veio por meio do profeta Ageu a Zorobabel, governador de Judá, e a Josué, o sumo sacerdote. O povo dizia: ainda não chegou o tempo de reconstruir a casa do Senhor. Mas o Senhor perguntou: é tempo de vocês morarem em casas bem acabadas, enquanto esta casa continua em ruínas? Pensem bem no que estão fazendo. Vocês plantam muito e colhem pouco; comem, mas não se fartam; recebem salário e o colocam num saco furado. Subam aos montes, tragam madeira e construam a casa, e eu me alegrarei nela. Por que vocês colhem tão pouco? Por causa da minha casa, que está em ruínas, enquanto cada um se ocupa com a própria casa. Então Zorobabel, Josué e todo o povo obedeceram à voz do Senhor. E Ageu disse: eu estou com vocês, diz o Senhor. O Senhor despertou o ânimo de todos, e eles começaram a trabalhar na casa do Senhor.',
 events:[['Não veio ainda o tempo','Ag 1:2'],['Casas estucadas','Ag 1:4'],['Considerai os vossos caminhos','Ag 1:5'],['Saquitel furado','Ag 1:6'],['O povo obedeceu','Ag 1:12'],['Eu sou convosco','Ag 1:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Buscai primeiro o Reino de Deus, e a sua justiça, e todas estas coisas vos serão acrescentadas.','Mt 6:33'],['Eis que eu estou convosco todos os dias.','Mt 28:20'],['Vós também, como pedras vivas, sois edificados casa espiritual.','1Pe 2:5']]},
 promessa:{t:'Eu sou convosco, diz o Senhor', ref:'Ag 1:13'},
 versiculo:{v:'Considerai os vossos caminhos', ref:'Ag 1:5'},
 conversa:['Qual era a desculpa do povo? (Ag 1:2)','O que acontecia com o salário deles? (Ag 1:6)','O que Deus disse quando eles obedeceram? (Ag 1:13)'],
 read:'Leiam Ageu 1:3-9 e Mateus 6:31-33. Perguntem: o que eu tenho colocado antes de Deus?',
 estudo:{
  leitura:'Esdras 4:24 – 5:2; Ageu 1; Mateus 6:25-34; 1 Pedro 2:4-5',
  interpretar:[
   {q:'Qual era o problema de prioridades do povo?',
    ops:['Cuidavam das próprias casas e deixavam a casa de Deus em ruínas','Trabalhavam tanto no templo que deixavam as próprias famílias passar fome','Queriam construir um palácio para Zorobabel antes de fazer os muros'],
    com:'É para vós tempo de habitardes nas vossas casas estucadas, e esta casa há de ficar deserta? (Ag 1:4).', refs:'Ag 1:2-4'},
   {q:'Por que o trabalho do povo não rendia?',
    com:'Porque Deus retinha a bênção enquanto a sua casa estava abandonada (Ag 1:9-11).', refs:'Ag 1:6-11'},
   {q:'O que aconteceu quando o povo obedeceu?',
    ops:['Deus prometeu a sua presença e despertou o ânimo de todos','Deus mandou logo muito ouro e terminou a obra num só dia','Deus disse que era tarde e que o templo não seria mais aceito'],
    com:'Eu sou convosco, diz o Senhor. E o Senhor suscitou o espírito de Zorobabel (Ag 1:13-14).', refs:'Ag 1:12-15'}
  ],
  comparar:{t:'primeiro o reino', passagens:[
    {ref:'Ag 1:9', t:'Por causa da minha casa, que está deserta, e cada um de vós corre à sua própria casa.'},
    {ref:'Mt 6:33', t:'Buscai primeiro o Reino de Deus.'},
    {ref:'1Pe 2:5', t:'Sois edificados casa espiritual.'}],
   q:'O que essas passagens mostram?',
   com:'Quando Deus vem primeiro, o restante encontra o seu lugar.'},
  cristo:'O povo devia reconstruir a casa de Deus. Jesus disse que ele mesmo era o templo: destruí este templo, e em três dias o levantarei (Jo 2:19-21). Hoje, os que creem nele são pedras vivas da casa de Deus (1Pe 2:5). E a promessa "eu sou convosco" ele repetiu aos discípulos (Mt 28:20).',
  aplicar:['Considere os seus caminhos: o que tem tomado o lugar de Deus?','Sirva na "casa de Deus", a igreja, de forma concreta esta semana.']
 }});

/* ===================== Ag 2 ===================== */
CAPS.push({...RET, id:'ag-02', title:'Ageu 2: a glória desta última casa', ref:'Ag 2',
 scenes:[
  {place:'Como nada aos vossos olhos', ref:'Ag 2:1-5', bg:'templo', cue:'alianca', flags:{gente:[{...AGEU, x:150, k:'old'},{id:'anciao',nm:'Ancião',k:'old',r:'laD',x:250, ex:'chora'}]},
   hot:[{n:'velhos',x:300,y:240,label:'Os que viram a primeira casa'}], beats:[
    {nar:'Quem há entre vós que, tendo ficado, viu esta casa na sua primeira glória? E como a vedes agora? Não é esta como nada em vossos olhos?', ref:'Ag 2:3'},
    {who:'Ageu', t:'Ora, pois, esforça-te, Zorobabel, diz o Senhor, e esforça-te, Josué, e esforçai-vos, todo o povo da terra, e trabalhai; porque eu sou convosco, diz o Senhor dos Exércitos.', ref:'Ag 2:4'},
    {game:'lacuna', w:'esforçai-vos', ops:['descansai','fugi']},
    {game:'texto', q:'Por que alguns achavam o novo templo "como nada"?', ops:['Porque lembravam a glória do templo de Salomão','Porque era grande demais','Porque não tinha portas'], ref:'Ag 2:3', tip:'Os mais velhos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Desejado das nações', ref:'Ag 2:6-9', bg:'ceu', cue:'alianca', flags:{gloria:true},
   hot:[{n:'gloria5',x:300,y:240,label:'Maior que a primeira'}], beats:[
    {nar:'E farei tremer todas as nações, e virá o Desejado de todas as nações, e encherei esta casa de glória, diz o Senhor dos Exércitos. A glória desta última casa será maior do que a da primeira, e neste lugar darei a paz.', ref:'Ag 2:7,9'},
    {game:'lacuna', w:'Desejado', ops:['Esquecido','Inimigo']},
    {game:'texto', q:'Como seria a glória do novo templo?', ops:['Maior do que a do primeiro','Menor','Igual'], ref:'Ag 2:9', tip:'Não pelo ouro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como anel de selar', ref:'Ag 2:10-23', bg:'palacio', cue:'alianca', flags:{gloria:true, gente:[{...ZORO, x:200}]},
   hot:[{n:'anel',x:300,y:240,label:'Desde este dia vos abençoarei'}], beats:[
    {nar:'Desde este dia vos abençoarei.', ref:'Ag 2:19'},
    {who:'Ageu', t:'Naquele dia, diz o Senhor dos Exércitos, tomar-te-ei, ó Zorobabel, servo meu, e te farei como um anel de selar; porque te escolhi, diz o Senhor dos Exércitos.', ref:'Ag 2:23'},
    {game:'lacuna', w:'anel', ops:['muro','arco']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Não é esta como nada em vossos olhos?','Esforçai-vos e trabalhai','Eu sou convosco','Virá o Desejado de todas as nações','A glória desta última casa será maior','Te farei como um anel de selar'], ref:'Ag 2', done:'Os mais velhos choravam porque o novo templo parecia pequeno. Deus disse: esforcem-se, eu estou com vocês. A glória desta casa seria maior que a do templo de Salomão, porque o Desejado das nações viria a ela. E Zorobabel, da linhagem de Davi, seria como o anel de selar de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'A glória desta última casa será maior do que a da primeira', ref:'Ag 2:9'}
  ]}
 ],
 notes:{
  velhos:{tipo:'hist', t:'Os que viram a primeira casa', p:['Quando os alicerces foram lançados em 536 a.C., muitos anciãos que tinham visto o templo de Salomão choraram alto, enquanto os jovens gritavam de alegria (Ed 3:12-13). Agora, com a obra em andamento, Ageu pergunta: não parece nada para vocês? (Ag 2:3).','A mensagem foi dada no dia 21 do sétimo mês, último dia da Festa dos Tabernáculos (Ag 2:1), a mesma festa em que Salomão tinha dedicado o primeiro templo (1Rs 8:2). A resposta de Deus: esforcem-se e trabalhem, o meu Espírito habita no meio de vocês; não temam (Ag 2:4-5).'], src:'1Rs 8:2; Ed 3:10-13; Ag 2:1-5; Zc 4:10.'},
  gloria5:{tipo:'teo', t:'Maior que a primeira', p:['Deus faria tremer céus, terra e nações, e viria "o Desejado de todas as nações" (Ag 2:6-7). A prata e o ouro são de Deus (Ag 2:8), mas a glória maior não seria de metal.','Esse templo, ampliado por Herodes, foi o lugar onde Jesus foi apresentado, ensinou e o purificou (Lc 2:22-32; Jo 2:13-17). A glória maior foi a presença do próprio Filho de Deus nele. Hebreus cita Ag 2:6 sobre o abalo final, quando só o reino inabalável permanecerá (Hb 12:26-28).'], src:'Ag 2:6-9; Ml 3:1; Lc 2:25-32; Jo 1:14; Hb 12:26-28.'},
  anel:{tipo:'teo', t:'Desde este dia vos abençoarei', p:['Ageu mostra que a impureza contamina, mas a santidade não se transmite pelo contato (Ag 2:11-14): só a obediência traria bênção. E promete: desde este dia, eu os abençoarei (Ag 2:19).','Deus tinha dito que o rei Joaquim seria arrancado como um anel de selar (Jr 22:24). Agora, ao neto dele, Zorobabel, Deus diz: farei de você o meu anel de selar, porque o escolhi (Ag 2:23). A linhagem de Davi não tinha acabado. Zorobabel aparece nas genealogias de Jesus (Mt 1:12; Lc 3:27).'], src:'Jr 22:24-30; Ag 2:10-23; Mt 1:12-16; Lc 3:27.'}
 },
 endTitle:'A glória maior', endText:'No sétimo mês, o Senhor falou por Ageu: quem de vocês viu este templo na sua glória antiga? E como ele parece agora? Não parece nada aos seus olhos? Mas agora, Zorobabel, seja forte; seja forte, Josué, sumo sacerdote; sejam fortes, todos do povo, e trabalhem, porque eu estou com vocês, diz o Senhor dos Exércitos. O meu Espírito está no meio de vocês; não tenham medo. Daqui a pouco, farei tremer os céus e a terra, o mar e a terra seca; farei tremer todas as nações, e virá o Desejado de todas as nações, e encherei este templo de glória. A glória deste novo templo será maior do que a do primeiro, e neste lugar darei a paz. Desde este dia, eu os abençoarei. Naquele dia, Zorobabel, meu servo, farei de você o meu anel de selar, porque eu o escolhi, diz o Senhor dos Exércitos.',
 events:[['Como nada aos vossos olhos?','Ag 2:3'],['Esforçai-vos e trabalhai','Ag 2:4'],['O meu Espírito habita no meio de vós','Ag 2:5'],['Virá o Desejado das nações','Ag 2:7'],['A glória desta última casa','Ag 2:9'],['Zorobabel, anel de selar','Ag 2:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque já os meus olhos viram a tua salvação... luz para alumiar as nações.','Lc 2:30-32'],['Ainda uma vez comoverei não só a terra, senão também o céu.','Hb 12:26'],['E o Verbo se fez carne e habitou entre nós, e vimos a sua glória.','Jo 1:14']]},
 promessa:{t:'A glória da nova casa será maior', ref:'Ag 2:9'},
 versiculo:{v:'A glória desta última casa será maior do que a da primeira', ref:'Ag 2:9'},
 conversa:['Por que alguns achavam o templo "como nada"? (Ag 2:3)','Quem viria ao templo? (Ag 2:7)','O que Zorobabel seria para Deus? (Ag 2:23)'],
 read:'Leiam Ageu 2:3-9 e Lucas 2:25-32. Perguntem: como Jesus encheu aquele templo de glória?',
 estudo:{
  leitura:'Esdras 3:10-13; Jeremias 22:24-30; Ageu 2; Lucas 2:22-32; João 2:18-22; Hebreus 12:25-29',
  interpretar:[
   {q:'Como Deus anima o povo desanimado em Ag 2:4-5?',
    ops:['Mandando ser forte e trabalhar, porque ele está com eles e o seu Espírito habita entre eles','Mandando descansar um ano, porque a obra era pesada demais e o povo precisava juntar forças','Mandando voltar à Babilônia para buscar mais ouro, porque o templo devia ser como o antigo'],
    com:'Esforçai-vos... e trabalhai; porque eu sou convosco (Ag 2:4).', refs:'Ag 2:4-5'},
   {q:'Por que a glória do segundo templo seria maior?',
    com:'Porque o Desejado das nações viria a ele: Jesus esteve naquele templo (Ag 2:7-9; Lc 2:27-32).', refs:'Ag 2:6-9'},
   {q:'O que o anel de selar significa para Zorobabel?',
    ops:['Que Deus o escolheu e manteve viva a linhagem de Davi','Que ele se casaria com a filha do rei da Pérsia em Jerusalém','Que ele deixaria de ser governador para se tornar sacerdote'],
    com:'Te farei como um anel de selar; porque te escolhi (Ag 2:23).', refs:'Ag 2:23; Jr 22:24'}
  ],
  comparar:{t:'a glória na casa', passagens:[
    {ref:'1Rs 8:11', t:'A glória do Senhor encheu a Casa do Senhor.'},
    {ref:'Ag 2:9', t:'A glória desta última casa será maior do que a da primeira.'},
    {ref:'Jo 1:14', t:'O Verbo se fez carne e habitou entre nós, e vimos a sua glória.'}],
   q:'O que essas passagens mostram?',
   com:'A glória maior de Deus veio em pessoa, em Jesus.'},
  cristo:'O segundo templo parecia pequeno, mas Deus disse que a sua glória seria maior. Ela foi: o Filho de Deus entrou nele. Simeão tomou o menino Jesus nos braços ali e disse: os meus olhos viram a tua salvação (Lc 2:30). Jesus, descendente de Zorobabel (Mt 1:12-16), é o verdadeiro templo e o Rei escolhido.',
  aplicar:['Não despreze o que Deus está fazendo só porque parece pequeno.','Seja forte e trabalhe na obra de Deus, lembrando: ele está com você.']
 }});

/* ===================== Zc 1–2 ===================== */
CAPS.push({...RET, id:'zc-01', title:'Zacarias 1–2: tornai-vos para mim', ref:'Zc 1–2',
 scenes:[
  {place:'Não sejais como vossos pais', ref:'Zc 1:1-6', bg:'templo', cue:'alianca', flags:{gente:[{...ZAC, x:200}]},
   hot:[{n:'zacarias',x:300,y:240,label:'Um jovem profeta sacerdote'}], beats:[
    {who:'Zacarias', t:'Tornai-vos para mim, diz o Senhor dos Exércitos, e eu me tornarei para vós, diz o Senhor dos Exércitos.', ref:'Zc 1:3'},
    {game:'lacuna', w:'Tornai-vos', ops:['Afastai-vos','Escondei-vos']},
    {nar:'Não sejais como vossos pais, aos quais clamavam os primeiros profetas: Convertei-vos, agora, dos vossos maus caminhos. Mas não ouviram.', ref:'Zc 1:4'},
    {game:'texto', q:'Qual é o primeiro chamado de Zacarias?', ops:['Voltem para mim, e eu voltarei para vocês','Construam muros','Vão para a Babilônia'], ref:'Zc 1:3', tip:'Um convite de duas vias.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O homem entre as murtas', ref:'Zc 1:7-17', bg:'campina', cue:'alianca', flags:{noite:true, gente:[{id:'anjo',nm:'Anjo do Senhor',r:'laA',x:200}]},
   hot:[{n:'murtas',x:300,y:240,label:'Oito visões numa noite'}], beats:[
    {nar:'Vi de noite, e eis um homem montado num cavalo vermelho; e ele estava parado entre as murtas. Então, o anjo do Senhor disse: Ó Senhor dos Exércitos, até quando não terás compaixão de Jerusalém?', ref:'Zc 1:8,12'},
    {game:'lacuna', w:'murtas', ops:['pedras','ruínas']},
    {nar:'Portanto, assim diz o Senhor: Voltei-me para Jerusalém com misericórdia; a minha casa nela será edificada.', ref:'Zc 1:16'},
    {game:'texto', q:'O que o anjo do Senhor perguntou?', ops:['Até quando não terás compaixão de Jerusalém?','Onde está o rei?','Quando virá a guerra?'], ref:'Zc 1:12', tip:'Ele intercede.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Muro de fogo', ref:'Zc 2', bg:'portas', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'fogo2',x:300,y:240,label:'A menina dos olhos'}], beats:[
    {who:'Zacarias', t:'E eu, diz o Senhor, serei para ela um muro de fogo em redor e eu mesmo serei, no meio dela, a sua glória.', ref:'Zc 2:5'},
    {game:'lacuna', w:'fogo', ops:['pedra','madeira']},
    {nar:'Porque aquele que tocar em vós toca na menina do seu olho. Canta e alegra-te, ó filha de Sião, porque eis que venho e habitarei no meio de ti, diz o Senhor.', ref:'Zc 2:8,10'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Tornai-vos para mim','Não sejais como vossos pais','Um homem entre as murtas','Até quando não terás compaixão?','Serei um muro de fogo em redor','Venho e habitarei no meio de ti'], ref:'Zc 1–2', done:'Zacarias começou chamando o povo a voltar para Deus, ao contrário dos pais. Numa noite de visões, viu o anjo do Senhor intercedendo por Jerusalém, e Deus respondeu com compaixão: seria um muro de fogo ao redor da cidade e habitaria no meio dela.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Tornai-vos para mim... e eu me tornarei para vós', ref:'Zc 1:3'}
  ]}
 ],
 notes:{
  zacarias:{tipo:'hist', t:'Um jovem profeta sacerdote', p:['Zacarias, filho de Berequias e neto de Ido, era de família sacerdotal que voltou do exílio (Zc 1:1; Ne 12:4,16). Começou a profetizar no oitavo mês do segundo ano de Dario (520 a.C.), dois meses depois de Ageu (Zc 1:1; Ag 1:1).','O livro é o mais citado dos profetas menores nos relatos da paixão de Jesus. Começa com um chamado ao arrependimento: os pais não ouviram os profetas e foram alcançados pelas palavras de Deus (Zc 1:4-6).'], src:'Ed 5:1; 6:14; Ne 12:4,16; Zc 1:1-6.'},
  murtas:{tipo:'hist', t:'Oito visões numa noite', p:['Na noite do dia 24 do 11º mês (fevereiro de 519 a.C.), Zacarias teve oito visões (Zc 1:7 – 6:8). Na primeira, um homem num cavalo vermelho entre murtas, num vale; patrulhas relatam que a terra está tranquila, enquanto Jerusalém continua em ruínas (Zc 1:8-11).','O anjo do Senhor intercede: até quando? (Zc 1:12). E Deus responde com palavras boas e consoladoras: tenho grande zelo por Jerusalém; a minha casa será reconstruída; as cidades transbordarão de prosperidade (Zc 1:13-17).'], src:'Zc 1:7-17; Sl 74:10; Ap 6:10.'},
  fogo2:{tipo:'teo', t:'A menina dos olhos', p:['Um homem com cordel de medir quer medir Jerusalém, mas o anjo diz: ela será habitada sem muros, por causa da multidão de gente e animais (Zc 2:1-4). Deus será um muro de fogo ao redor e a glória no meio dela (Zc 2:5), lembrando a coluna de fogo do Êxodo.','Quem toca no povo de Deus toca na menina dos olhos dele (Zc 2:8). E a promessa: venho e habitarei no meio de ti, e muitas nações se unirão ao Senhor naquele dia e serão o meu povo (Zc 2:10-11).'], src:'Êx 13:21-22; Dt 32:10; Zc 2; Jo 1:14; Ap 21:3,22-23.'}
 },
 endTitle:'Tornai-vos para mim', endText:'A palavra do Senhor veio ao profeta Zacarias: diga ao povo: voltem para mim, e eu voltarei para vocês, diz o Senhor dos Exércitos. Não sejam como os seus pais, a quem os profetas antigos diziam: deixem os seus maus caminhos; mas eles não ouviram. Numa noite, Zacarias teve uma visão: um homem num cavalo vermelho, parado entre as murtas num vale. O anjo do Senhor perguntou: Senhor dos Exércitos, até quando deixarás de ter compaixão de Jerusalém? E o Senhor respondeu com palavras boas e consoladoras: voltei a Jerusalém com misericórdia; ali a minha casa será reconstruída. Jerusalém será uma cidade sem muros, por causa da multidão de pessoas. Eu mesmo serei um muro de fogo ao redor dela, e serei a sua glória lá dentro. Quem toca em vocês toca na menina dos meus olhos. Cante e alegre-se, filha de Sião, porque eu venho morar no meio de você, diz o Senhor.',
 events:[['Tornai-vos para mim','Zc 1:3'],['Não sejais como vossos pais','Zc 1:4'],['O homem entre as murtas','Zc 1:8'],['Até quando?','Zc 1:12'],['Muro de fogo','Zc 2:5'],['Habitarei no meio de ti','Zc 2:10']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Chegai-vos a Deus, e ele se chegará a vós.','Tg 4:8'],['E o Verbo se fez carne e habitou entre nós.','Jo 1:14'],['Eis aqui o tabernáculo de Deus com os homens, pois com eles habitará.','Ap 21:3']]},
 promessa:{t:'Deus habitará no meio do seu povo', ref:'Zc 2:10'},
 versiculo:{v:'Tornai-vos para mim... e eu me tornarei para vós', ref:'Zc 1:3'},
 conversa:['Qual foi o primeiro chamado de Zacarias? (Zc 1:3)','O que o anjo perguntou ao Senhor? (Zc 1:12)','O que Deus seria para Jerusalém? (Zc 2:5)'],
 read:'Leiam Zacarias 1:3 e 2:5,10 e Tiago 4:8. Perguntem: em que área eu preciso voltar para Deus?',
 estudo:{
  leitura:'Deuteronômio 32:10; Zacarias 1–2; Tiago 4:7-10; João 1:14; Apocalipse 21:1-4',
  interpretar:[
   {q:'O que o chamado de Zc 1:3 mostra sobre Deus?',
    ops:['Que ele está pronto a voltar para quem volta para ele','Que ele nunca mais volta para quem o deixou uma vez na vida','Que ele volta primeiro, mesmo que ninguém queira mudar'],
    com:'Tornai-vos para mim... e eu me tornarei para vós (Zc 1:3).', refs:'Zc 1:2-6'},
   {q:'Quem intercede por Jerusalém na primeira visão?',
    com:'O anjo do Senhor, perguntando até quando Deus deixaria a cidade sem compaixão (Zc 1:12).', refs:'Zc 1:11-13'},
   {q:'Por que Jerusalém não precisaria de muros?',
    ops:['Porque o próprio Senhor seria um muro de fogo ao redor dela','Porque a cidade ficaria vazia e não haveria mais nada para proteger','Porque os reis da Pérsia deixariam ali um exército para guardá-la'],
    com:'Serei para ela um muro de fogo em redor (Zc 2:5).', refs:'Zc 2:4-5'}
  ],
  comparar:{t:'Deus no meio do seu povo', passagens:[
    {ref:'Zc 2:10', t:'Eis que venho e habitarei no meio de ti.'},
    {ref:'Jo 1:14', t:'O Verbo se fez carne e habitou entre nós.'},
    {ref:'Ap 21:3', t:'Eis aqui o tabernáculo de Deus com os homens.'}],
   q:'O que essas passagens mostram?',
   com:'A promessa de Deus morar com o povo se cumpre em Jesus e se completará na nova criação.'},
  cristo:'O anjo do Senhor intercedeu por Jerusalém. Jesus vive para interceder por nós (Hb 7:25). Deus prometeu: venho e habitarei no meio de ti. Em Jesus, o Verbo se fez carne e habitou entre nós (Jo 1:14), e muitas nações se uniram ao Senhor (Zc 2:11) por meio do evangelho.',
  aplicar:['Volte para Deus em algo que você tem adiado.','Agradeça porque você é a "menina dos olhos" de Deus em Cristo.']
 }});

/* ===================== Zc 3 ===================== */
CAPS.push({...RET, id:'zc-02', title:'Zacarias 3: Josué, o sumo sacerdote, e o Renovo', ref:'Zc 3',
 scenes:[
  {place:'Satanás acusa', ref:'Zc 3:1-2', bg:'templo', cue:'luto', flags:{gente:[{...JOSUE, x:200}]},
   hot:[{n:'acusador',x:300,y:240,label:'Um tição tirado do fogo'}], beats:[
    {nar:'E me mostrou o sumo sacerdote Josué, o qual estava diante do anjo do Senhor, e Satanás estava à sua mão direita, para se lhe opor.', ref:'Zc 3:1'},
    {game:'lacuna', w:'Satanás', ops:['Moisés','Elias']},
    {nar:'Mas o Senhor disse a Satanás: O Senhor te repreende, ó Satanás; sim, o Senhor, que escolheu Jerusalém, te repreende; não é este um tição tirado do fogo?', ref:'Zc 3:2'},
    {game:'texto', q:'Quem acusava Josué?', ops:['Satanás','O povo','O rei da Pérsia'], ref:'Zc 3:1', tip:'O acusador.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Vestes trocadas', ref:'Zc 3:3-5', bg:'templo', cue:'alianca', flags:{gloria:true, gente:[{...JOSUE, x:200}]},
   hot:[{n:'vestes',x:300,y:240,label:'Tirai-lhe as vestes sujas'}], beats:[
    {nar:'Josué, vestido de vestes sujas, estava diante do anjo. Então, falou e disse aos que estavam diante dele: Tirai-lhe estas vestes sujas. E a ele lhe disse: Eis que tenho feito com que passe de ti a tua iniquidade e te vestirei de vestes novas.', ref:'Zc 3:3-4'},
    {game:'lacuna', w:'sujas', ops:['reais','novas']},
    {game:'texto', q:'O que Deus fez com as roupas de Josué?', ops:['Tirou as sujas e o vestiu com roupas novas','Lavou as velhas','Queimou Josué'], ref:'Zc 3:4', tip:'Uma imagem do perdão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O meu servo, o Renovo', ref:'Zc 3:6-10', bg:'campina', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'renovo',x:300,y:240,label:'Num só dia'}], beats:[
    {who:'Zacarias', t:'Eis que eu farei vir o meu servo, o Renovo. E tirarei a iniquidade desta terra num só dia.', ref:'Zc 3:8-9'},
    {game:'lacuna', w:'Renovo', ops:['Exército','Tesouro']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Josué diante do anjo do Senhor','Satanás à sua direita para acusar','O Senhor te repreende, ó Satanás','Tirai-lhe as vestes sujas','Te vestirei de vestes novas','Farei vir o meu servo, o Renovo'], ref:'Zc 3', done:'Zacarias viu o sumo sacerdote Josué com roupas sujas, e Satanás acusando. Deus repreendeu o acusador, mandou tirar as roupas sujas e vestir Josué de roupas limpas. E prometeu o seu servo, o Renovo, que tiraria o pecado da terra num só dia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Tirarei a iniquidade desta terra num só dia', ref:'Zc 3:9'}
  ]}
 ],
 notes:{
  acusador:{tipo:'teo', t:'Um tição tirado do fogo', p:['A quarta visão mostra uma cena de tribunal: Josué, o sumo sacerdote, representando o povo, diante do anjo do Senhor; Satanás ("o acusador") à sua direita para acusá-lo (Zc 3:1), como em Jó 1–2.','O Senhor repreende Satanás: não é este um tição tirado do fogo? (Zc 3:2). Josué e o povo tinham escapado do fogo do exílio por graça; Deus não ia deixá-los ser condenados agora.'], src:'Jó 1:6-12; Zc 3:1-2; Am 4:11; Jd 9; Ap 12:10.'},
  vestes:{tipo:'teo', t:'Tirai-lhe as vestes sujas', p:['O sumo sacerdote devia vestir roupas santas e limpas (Êx 28). Josué estava com roupas imundas: o pecado dele e do povo (Zc 3:3).','Deus não manda Josué se limpar sozinho. Ele mesmo manda tirar as roupas sujas, declara "tirei de você o seu pecado" e o veste com roupas de festa e um turbante limpo (Zc 3:4-5). É uma das imagens mais claras da justificação: Deus tira a culpa e veste com justiça (Is 61:10).'], src:'Êx 28:2-4,36-38; Is 61:10; Zc 3:3-5; Lc 15:22; 2Co 5:21.'},
  renovo:{tipo:'teo', t:'Num só dia', p:['Josué e os seus colegas eram um sinal de algo maior: Deus traria o seu servo, o Renovo (Zc 3:8). "Renovo" é um título do Messias, o broto que nasceria do tronco de Davi (Is 11:1; Jr 23:5).','Diante de Josué havia uma pedra com sete olhos, e Deus prometeu: tirarei o pecado desta terra num só dia (Zc 3:9). Esse dia foi a sexta-feira da cruz, quando Jesus ofereceu um único sacrifício para sempre (Hb 10:10-14).'], src:'Is 4:2; 11:1; Jr 23:5; 33:15; Zc 3:8-10; 6:12; Hb 10:10-14.'}
 },
 endTitle:'Vestes novas', endText:'O Senhor mostrou a Zacarias o sumo sacerdote Josué de pé diante do anjo do Senhor, e Satanás à direita dele para acusá-lo. O Senhor disse a Satanás: o Senhor o repreenda, Satanás! O Senhor, que escolheu Jerusalém, o repreenda! Este homem não é como um tição tirado do fogo? Josué estava vestido com roupas sujas, de pé diante do anjo. O anjo disse aos que estavam ali: tirem as roupas sujas dele. E disse a Josué: veja, eu tirei de você o seu pecado e o vestirei com roupas de festa. Puseram um turbante limpo na cabeça dele e o vestiram. Então o anjo disse: ouça, Josué, sumo sacerdote: você e os seus companheiros são um sinal. Vou trazer o meu servo, o Renovo. E tirarei o pecado desta terra num único dia.',
 events:[['Josué diante do anjo','Zc 3:1'],['Satanás acusa','Zc 3:1'],['O Senhor te repreende','Zc 3:2'],['Tirai-lhe as vestes sujas','Zc 3:4'],['Vestes novas e mitra limpa','Zc 3:5'],['O meu servo, o Renovo','Zc 3:8']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Quem intentará acusação contra os escolhidos de Deus? É Deus quem os justifica.','Rm 8:33'],['Já é derribado o acusador de nossos irmãos.','Ap 12:10'],['Com uma só oblação aperfeiçoou para sempre os que são santificados.','Hb 10:14']]},
 promessa:{t:'Deus tira o pecado num só dia', ref:'Zc 3:9'},
 versiculo:{v:'Tirarei a iniquidade desta terra num só dia', ref:'Zc 3:9'},
 conversa:['Quem acusava Josué? (Zc 3:1)','O que Deus fez com as roupas sujas? (Zc 3:4)','Quem Deus prometeu trazer? (Zc 3:8)'],
 read:'Leiam Zacarias 3:1-5 e Romanos 8:31-34. Perguntem: quando o acusador me acusa, em que eu me apoio?',
 estudo:{
  leitura:'Êxodo 28:36-38; Isaías 61:10; Zacarias 3; Romanos 8:31-34; Hebreus 10:10-14; Apocalipse 12:10-11',
  interpretar:[
   {q:'O que Josué representava na visão?',
    ops:['O povo culpado diante de Deus, por meio do seu sumo sacerdote','Os anjos que serviam no céu, por meio do seu chefe Miguel','O povo sem pecado, que não precisava de perdão algum'],
    com:'Josué, vestido de vestes sujas, estava diante do anjo (Zc 3:3).', refs:'Zc 3:1-3'},
   {q:'Quem limpa Josué?',
    com:'O próprio Deus: manda tirar as roupas sujas, tira o pecado e o veste de novo (Zc 3:4-5).', refs:'Zc 3:4-5'},
   {q:'Quem é o Renovo prometido?',
    ops:['O Messias, o broto da linhagem de Davi','Zorobabel, o governador nomeado pelos persas','Um anjo enviado para limpar o templo'],
    com:'Eis que eu farei vir o meu servo, o Renovo (Zc 3:8).', refs:'Zc 3:8; Is 11:1; Jr 23:5'}
  ],
  comparar:{t:'o acusador vencido', passagens:[
    {ref:'Zc 3:2', t:'O Senhor te repreende, ó Satanás.'},
    {ref:'Rm 8:33', t:'Quem intentará acusação contra os escolhidos de Deus?'},
    {ref:'Ap 12:10', t:'Já é derribado o acusador de nossos irmãos.'}],
   q:'O que essas passagens mostram?',
   com:'Deus cala o acusador e justifica o seu povo por meio de Cristo.'},
  cristo:'Josué, o sumo sacerdote, estava sujo e acusado. Jesus (o mesmo nome, Yeshua) é o Sumo Sacerdote perfeito, que não tinha pecado e se fez pecado por nós, para que fôssemos feitos justiça de Deus nele (2Co 5:21). Ele é o Renovo que tirou o pecado num só dia, na cruz, e nos veste com roupas limpas.',
  aplicar:['Quando se sentir acusado, leia Romanos 8:33-34 em voz alta.','Agradeça a Deus pelas "vestes novas" que você recebeu em Cristo.']
 }});

/* ===================== Zc 4 ===================== */
CAPS.push({...RET, id:'zc-03', title:'Zacarias 4: não por força, nem por violência, mas pelo meu Espírito', ref:'Zc 4',
 scenes:[
  {place:'O candelabro e as oliveiras', ref:'Zc 4:1-5', bg:'templo', cue:'alianca', flags:{gloria:true},
   hot:[{n:'candelabro',x:300,y:240,label:'Azeite que não acaba'}], beats:[
    {nar:'Olho, e eis um castiçal todo de ouro, e um vaso de azeite no cimo, com as suas sete lâmpadas; e, por cima dele, duas oliveiras, uma à direita do vaso de azeite, e outra à sua esquerda.', ref:'Zc 4:2-3'},
    {game:'lacuna', w:'oliveiras', ops:['palmeiras','videiras']},
    {game:'texto', q:'O que Zacarias viu?', ops:['Um candelabro de ouro e duas oliveiras','Um carro de fogo','Um trono'], ref:'Zc 4:2-3', tip:'Luz e azeite.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pelo meu Espírito', ref:'Zc 4:6-7', bg:'campo', cue:'alianca', flags:{gloria:true, gente:[{...ZORO, x:200}]},
   hot:[{n:'espirito2',x:300,y:240,label:'O monte vira planície'}], beats:[
    {who:'Zacarias', t:'Esta é a palavra do Senhor a Zorobabel, dizendo: Não por força, nem por violência, mas pelo meu Espírito, diz o Senhor dos Exércitos.', ref:'Zc 4:6'},
    {game:'lacuna', w:'Espírito', ops:['exército','ouro']},
    {nar:'Quem és tu, ó monte grande? Diante de Zorobabel, serás uma campina.', ref:'Zc 4:7'},
    {game:'texto', q:'Pelo que a obra seria concluída?', ops:['Pelo Espírito do Senhor','Pela força do exército','Pelo dinheiro do rei'], ref:'Zc 4:6', tip:'Não por força.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O dia das coisas pequenas', ref:'Zc 4:8-14', bg:'templo', cue:'alianca', flags:{gente:[{...ZORO, x:150},{...JOSUE, x:250}]},
   hot:[{n:'pequenas',x:300,y:240,label:'Os dois ungidos'}], beats:[
    {nar:'As mãos de Zorobabel têm fundado esta casa; também as suas mãos a acabarão. Porque quem despreza o dia das coisas pequenas?', ref:'Zc 4:9-10'},
    {game:'lacuna', w:'pequenas', ops:['grandes','antigas']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Um castiçal todo de ouro','Duas oliveiras ao lado','Não por força, nem por violência','Mas pelo meu Espírito','O monte grande será campina','Quem despreza o dia das coisas pequenas?'], ref:'Zc 4', done:'Zacarias viu um candelabro abastecido sem parar por duas oliveiras. A lição para Zorobabel: a obra não seria terminada por força humana, mas pelo Espírito de Deus. A montanha de obstáculos viraria planície, e ninguém deveria desprezar os começos pequenos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não por força, nem por violência, mas pelo meu Espírito', ref:'Zc 4:6'}
  ]}
 ],
 notes:{
  candelabro:{tipo:'hist', t:'Azeite que não acaba', p:['No tabernáculo, o candelabro de ouro precisava ser abastecido de azeite todos os dias pelos sacerdotes (Êx 27:20-21). Na visão, o candelabro tem um reservatório e sete lâmpadas, e duas oliveiras vivas fornecem azeite direto (Zc 4:2-3,12).','A luz não depende do esforço humano diário: vem de uma fonte viva e contínua. O azeite é um símbolo comum do Espírito de Deus (1Sm 16:13).'], src:'Êx 25:31-40; 27:20-21; 1Sm 16:13; Zc 4:1-5,11-14.'},
  espirito2:{tipo:'teo', t:'O monte vira planície', p:['A palavra a Zorobabel é o coração da visão: não por força, nem por violência (poder militar ou humano), mas pelo meu Espírito (Zc 4:6). O pequeno grupo que voltou do exílio não tinha exército nem riqueza.','A grande montanha de obstáculos (oposição, desânimo, falta de recursos) viraria planície diante de Zorobabel, e ele colocaria a pedra final entre gritos de "graça, graça a ela!" (Zc 4:7).'], src:'Ed 4:4-5; Zc 4:6-7; Mc 11:23; At 1:8; 1Co 2:4-5.'},
  pequenas:{tipo:'teo', t:'Os dois ungidos', p:['Zorobabel começou a casa e a terminaria (Zc 4:9). O templo foi concluído em 516 a.C. (Ed 6:15). "Quem despreza o dia das coisas pequenas?" (Zc 4:10): Deus se alegra com começos humildes.','As duas oliveiras são os "dois ungidos" que estão junto ao Senhor de toda a terra (Zc 4:14), provavelmente Josué (o sacerdote) e Zorobabel (o líder davídico). Apocalipse retoma a imagem para as duas testemunhas (Ap 11:3-4).'], src:'Ed 6:14-16; Zc 4:8-14; Mt 13:31-32; Ap 11:3-4.'}
 },
 endTitle:'Pelo meu Espírito', endText:'O anjo acordou Zacarias e perguntou: o que você está vendo? Ele respondeu: vejo um candelabro todo de ouro, com um reservatório em cima e sete lâmpadas, e duas oliveiras ao lado, uma à direita e outra à esquerda. O que significam? O anjo disse: esta é a palavra do Senhor a Zorobabel: não por força nem por poder, mas pelo meu Espírito, diz o Senhor dos Exércitos. Quem é você, grande montanha? Diante de Zorobabel, você virará uma planície. Ele colocará a pedra principal, entre gritos de graça, graça! As mãos de Zorobabel lançaram os alicerces deste templo, e as suas mãos o terminarão. Quem desprezou o dia dos pequenos começos? As duas oliveiras são os dois ungidos que estão ao lado do Senhor de toda a terra.',
 events:[['O castiçal de ouro','Zc 4:2'],['Duas oliveiras','Zc 4:3'],['Não por força','Zc 4:6'],['O monte vira campina','Zc 4:7'],['O dia das coisas pequenas','Zc 4:10'],['Os dois ungidos','Zc 4:14']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Recebereis a virtude do Espírito Santo, que há de vir sobre vós.','At 1:8'],['A minha palavra e a minha pregação não consistiram em palavras persuasivas de sabedoria humana, mas em demonstração de Espírito e de poder.','1Co 2:4'],['O Reino dos céus é semelhante ao grão de mostarda.','Mt 13:31']]},
 promessa:{t:'O Espírito de Deus termina a obra', ref:'Zc 4:6'},
 versiculo:{v:'Não por força, nem por violência, mas pelo meu Espírito', ref:'Zc 4:6'},
 conversa:['O que abastecia o candelabro? (Zc 4:3)','Por meio de quê a obra seria feita? (Zc 4:6)','O que não devemos desprezar? (Zc 4:10)'],
 read:'Leiam Zacarias 4:6-10 e Atos 1:8. Perguntem: eu dependo do Espírito ou da minha força?',
 estudo:{
  leitura:'Êxodo 27:20-21; Esdras 6:14-16; Zacarias 4; Mateus 13:31-33; Atos 1:8; 1 Coríntios 2:1-5',
  interpretar:[
   {q:'O que as oliveiras que abastecem o candelabro ensinam?',
    ops:['Que a luz de Deus depende de uma fonte viva, o seu Espírito, e não do esforço humano','Que os sacerdotes deviam plantar oliveiras para que nunca faltasse azeite no templo','Que a luz de Deus se apaga toda vez que o povo se esquece de cuidar das lâmpadas'],
    com:'Não por força, nem por violência, mas pelo meu Espírito (Zc 4:6).', refs:'Zc 4:2-6'},
   {q:'O que era a "grande montanha" diante de Zorobabel?',
    com:'Os obstáculos que pareciam impossíveis: oposição, desânimo e falta de recursos para terminar o templo (Zc 4:7).', refs:'Zc 4:7; Ed 4:4-5'},
   {q:'Por que não desprezar o dia das coisas pequenas?',
    ops:['Porque Deus se alegra com os começos humildes e os completa','Porque as coisas pequenas custam menos e dão menos trabalho ao povo','Porque Deus nunca faz coisas grandes, só obras simples e pequenas'],
    com:'Porque quem despreza o dia das coisas pequenas? (Zc 4:10).', refs:'Zc 4:9-10'}
  ],
  comparar:{t:'não por força', passagens:[
    {ref:'Zc 4:6', t:'Não por força, nem por violência, mas pelo meu Espírito.'},
    {ref:'At 1:8', t:'Recebereis a virtude do Espírito Santo.'},
    {ref:'2Co 12:9', t:'O meu poder se aperfeiçoa na fraqueza.'}],
   q:'O que essas passagens mostram?',
   com:'A obra de Deus avança pelo poder do Espírito, mesmo com gente fraca.'},
  cristo:'Zorobabel terminou o templo pelo Espírito, não pela força. Jesus foi ungido pelo Espírito (Lc 4:18) e prometeu enviá-lo aos discípulos. Com doze homens simples e sem poder, o Espírito levou o evangelho ao mundo (At 1:8). Jesus também falou do reino como semente pequena que cresce (Mt 13:31-32).',
  aplicar:['Entregue ao Espírito uma "montanha" que você enfrenta.','Valorize um começo pequeno que Deus colocou na sua vida.']
 }});

/* ===================== Zc 5–6 ===================== */
CAPS.push({...RET, id:'zc-04', title:'Zacarias 5–6: o rolo voante e a coroa', ref:'Zc 5–6',
 scenes:[
  {place:'O rolo voante', ref:'Zc 5:1-4', bg:'ceu', cue:'luto', flags:{},
   hot:[{n:'rolo',x:300,y:240,label:'A maldição sobre o ladrão'}], beats:[
    {nar:'E tornei, e levantei os meus olhos, e olhei, e eis um rolo voante. Esta é a maldição que sairá pela face de toda a terra; porque qualquer que furtar será desarraigado, e qualquer que jurar falsamente será desarraigado.', ref:'Zc 5:1,3'},
    {game:'lacuna', w:'rolo', ops:['carro','pássaro']},
    {game:'texto', q:'Contra quem era a maldição do rolo?', ops:['Contra quem rouba e jura falsamente','Contra os pobres','Contra os sacerdotes'], ref:'Zc 5:3', tip:'Os dois lados da lei.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A mulher no efa', ref:'Zc 5:5-11', bg:'caravana', cue:'luto', flags:{},
   hot:[{n:'efa',x:300,y:240,label:'A impiedade levada embora'}], beats:[
    {nar:'Esta é a impiedade. E lançou-a dentro do efa. E levantei os meus olhos, e eis que saíram duas mulheres, e levantaram o efa entre a terra e o céu, para lhe edificarem uma casa na terra de Sinar.', ref:'Zc 5:8-9,11'},
    {game:'lacuna', w:'Sinar', ops:['Sião','Egito']},
    {game:'texto', q:'Para onde a impiedade foi levada?', ops:['Para a terra de Sinar (Babilônia)','Para Jerusalém','Para o mar'], ref:'Zc 5:11', tip:'De volta à sua origem.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A coroa sobre Josué', ref:'Zc 6:9-15', bg:'templo', cue:'alianca', flags:{gloria:true, gente:[{...JOSUE, x:200}]},
   hot:[{n:'coroa',x:300,y:240,label:'Rei e sacerdote'}], beats:[
    {who:'Zacarias', t:'Eis aqui o homem cujo nome é Renovo; ele brotará do seu lugar e edificará o templo do Senhor. Ele mesmo edificará o templo do Senhor, e levará a glória, e assentar-se-á, e dominará no seu trono, e será sacerdote no seu trono.', ref:'Zc 6:12-13'},
    {game:'lacuna', w:'trono', ops:['campo','monte']},
    {nar:'E conselho de paz haverá entre ambos.', ref:'Zc 6:13'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Um rolo voante','Maldição sobre o ladrão e o perjuro','A impiedade lançada no efa','Levada para a terra de Sinar','Quatro carros saem entre dois montes','O Renovo, rei e sacerdote no trono'], ref:'Zc 5–6', done:'As últimas visões mostram Deus purificando a terra: o rolo da maldição contra o ladrão e o mentiroso, e a impiedade levada embora num cesto para a Babilônia. Depois, Zacarias coroa o sumo sacerdote Josué como sinal do Renovo, que seria ao mesmo tempo rei e sacerdote.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eis aqui o homem cujo nome é Renovo', ref:'Zc 6:12'}
  ]}
 ],
 notes:{
  rolo:{tipo:'teo', t:'A maldição sobre o ladrão', p:['A sexta visão: um rolo enorme voando, com 20 côvados por 10 (cerca de 9 m por 4,5 m), o mesmo tamanho do pórtico do templo de Salomão (Zc 5:2; 1Rs 6:3). É a lei de Deus saindo para julgar.','Ele traz maldição contra o ladrão (pecado contra o próximo) e contra quem jura falsamente pelo nome de Deus (pecado contra Deus), as duas tábuas da lei (Zc 5:3-4). A comunidade restaurada precisava ser santa.'], src:'Êx 20:7,15; Dt 27:26; Zc 5:1-4; Gl 3:10,13.'},
  efa:{tipo:'hist', t:'A impiedade levada embora', p:['Na sétima visão, uma mulher (a impiedade) é colocada num efa (um cesto de medir grãos) e tampada com chumbo (Zc 5:6-8). Duas mulheres com asas de cegonha levam o cesto para Sinar, a terra de Babel e Babilônia, onde lhe construiriam um templo (Zc 5:9-11).','Deus não só perdoa o pecado (Zc 3), mas o remove da terra do seu povo e o devolve ao lugar de origem. A oitava visão mostra quatro carros saindo para toda a terra, dando descanso ao Espírito de Deus no norte (Zc 6:1-8).'], src:'Gn 11:2-9; Zc 5:5 – 6:8; Ap 18:2.'},
  coroa:{tipo:'teo', t:'Rei e sacerdote', p:['Depois das visões, Deus manda fazer coroas de prata e ouro e colocá-las na cabeça de Josué, o sumo sacerdote (Zc 6:11). Em Israel, rei e sacerdote eram funções separadas: reis vinham de Judá, sacerdotes de Levi.','O ato era um sinal: o Renovo construiria o templo do Senhor, se sentaria no trono como rei e seria sacerdote no seu trono, com perfeita paz entre as duas funções (Zc 6:12-13). Jesus é Rei e Sumo Sacerdote para sempre, segundo a ordem de Melquisedeque (Sl 110:1-4; Hb 7:1-3).'], src:'Gn 14:18; Sl 110:1-4; Zc 6:9-15; Hb 7:1-3; 8:1.'}
 },
 endTitle:'O Renovo coroado', endText:'Zacarias viu um rolo voando, de nove metros por quatro e meio. O anjo disse: esta é a maldição que sai sobre toda a terra; todo ladrão e todo aquele que jura falsamente será expulso. Depois viu um cesto de medir, e dentro dele uma mulher. O anjo disse: esta é a impiedade. Ele a empurrou para dentro do cesto e fechou a tampa de chumbo. Duas mulheres com asas levantaram o cesto entre a terra e o céu e o levaram para a terra de Sinar, para lhe construírem uma casa ali. Depois viu quatro carros saindo entre dois montes de bronze para percorrer a terra. Então o Senhor disse: pegue prata e ouro, faça uma coroa e coloque-a na cabeça do sumo sacerdote Josué. Diga a ele: aqui está o homem cujo nome é Renovo; ele brotará do seu lugar e construirá o templo do Senhor. Ele se vestirá de majestade, se sentará e governará no seu trono; será sacerdote no seu trono, e haverá harmonia entre as duas funções.',
 events:[['O rolo voante','Zc 5:1'],['A maldição sobre o ladrão','Zc 5:3'],['A impiedade no efa','Zc 5:8'],['Levada para Sinar','Zc 5:11'],['Os quatro carros','Zc 6:1'],['O Renovo, rei e sacerdote','Zc 6:12-13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Cristo nos resgatou da maldição da lei, fazendo-se maldição por nós.','Gl 3:13'],['Temos um sumo sacerdote tal, que está assentado nos céus à destra do trono da Majestade.','Hb 8:1'],['Sobre esta pedra edificarei a minha igreja.','Mt 16:18']]},
 promessa:{t:'O Renovo será rei e sacerdote', ref:'Zc 6:13'},
 versiculo:{v:'Eis aqui o homem cujo nome é Renovo', ref:'Zc 6:12'},
 conversa:['Contra quem era a maldição do rolo? (Zc 5:3)','Para onde a impiedade foi levada? (Zc 5:11)','Quem foi coroado, e de quem era sinal? (Zc 6:11-12)'],
 read:'Leiam Zacarias 6:12-13 e Hebreus 7:24-8:1. Perguntem: o que significa para mim que Jesus é Rei e Sacerdote ao mesmo tempo?',
 estudo:{
  leitura:'Salmo 110; Zacarias 5–6; Gálatas 3:10-14; Hebreus 7:1-3,23-28; 8:1-2',
  interpretar:[
   {q:'O que o rolo voante representa?',
    ops:['A lei de Deus trazendo maldição sobre quem a quebra','Uma carta do rei da Pérsia com novas ordens para os judeus','A lista das famílias que voltaram do exílio para Judá'],
    com:'Esta é a maldição que sairá pela face de toda a terra (Zc 5:3).', refs:'Zc 5:1-4'},
   {q:'O que significa a impiedade ser levada para Sinar?',
    com:'Que Deus removeria o pecado da terra do seu povo e o mandaria de volta à Babilônia, lugar do orgulho humano (Zc 5:5-11; Gn 11).', refs:'Zc 5:5-11'},
   {q:'Por que coroar um sumo sacerdote era tão marcante?',
    ops:['Porque em Israel rei e sacerdote eram separados, e o Renovo uniria as duas funções','Porque o sumo sacerdote era muito jovem, e a coroa tinha sido feita para Zorobabel','Porque os persas proibiam qualquer coroa em Judá, e o povo corria risco de guerra'],
    com:'Assentar-se-á, e dominará no seu trono, e será sacerdote no seu trono (Zc 6:13).', refs:'Zc 6:11-13; Sl 110:4'}
  ],
  comparar:{t:'Rei e Sacerdote', passagens:[
    {ref:'Sl 110:4', t:'Tu és um sacerdote eterno, segundo a ordem de Melquisedeque.'},
    {ref:'Zc 6:13', t:'Dominará no seu trono, e será sacerdote no seu trono.'},
    {ref:'Hb 8:1', t:'Temos um sumo sacerdote... assentado à destra do trono.'}],
   q:'O que essas passagens mostram?',
   com:'O Messias reúne em si o governo e a intercessão, e isso é Jesus.'},
  cristo:'A maldição do rolo atingiria todos os que quebram a lei. Cristo nos resgatou da maldição da lei, fazendo-se maldição por nós (Gl 3:13). E Zacarias coroou um sacerdote como sinal do Renovo. Jesus é esse Renovo: Rei que governa e Sacerdote que intercede, assentado no trono à direita de Deus (Hb 8:1), construindo o templo vivo que é a sua igreja.',
  aplicar:['Agradeça porque Jesus levou a maldição da lei por você.','Ore a Jesus como Rei (obedecendo) e como Sacerdote (confiando no perdão).']
 }});

})();
