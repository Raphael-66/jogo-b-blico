/* Êxodo capítulo por capítulo, lote 7: Êx 25:23 – 29. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, ARAO = {id:'arao', nm:'Arão', r:'laE'};
const FILHOS = [{id:'nadabe',nm:'Filho de Arão',r:'laB',x:260},{id:'abiu',nm:'Filho de Arão',r:'laB',x:310}];
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Êx 25:23-40 ===================== */
CAPS.push({...ERA, id:'ex-31', title:'Êxodo 25: a mesa e o castiçal', ref:'Êx 25:23-40',
 scenes:[
  {place:'O pão da proposição', ref:'Êx 25:23-30', bg:'santuario', cue:'alianca', flags:{mesa:true, mesaX:200, gente:[{...MOI, x:90}]},
   hot:[{n:'paes',x:300,y:290,label:'Pão perante a minha face'}], beats:[
    {nar:'Também farás uma mesa de madeira de cetim; o seu comprimento será de dois côvados, e a sua largura de um côvado, e a sua altura de um côvado e meio. E a cobrirás de ouro puro.', ref:'Êx 25:23-24'},
    {who:'O Senhor', t:'E sobre a mesa porás o pão da proposição perante a minha face perpetuamente.', ref:'Êx 25:30'},
    {game:'lacuna', w:'perpetuamente', ops:['raramente','amanhã']},
    {game:'texto', q:'O que ficava sempre sobre a mesa?', ops:['O pão da proposição','O maná','As tábuas da lei'], ref:'Êx 25:30', tip:'Doze pães, um por tribo (Lv 24:5-9).'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O castiçal de ouro', ref:'Êx 25:31-39', bg:'santuario', cue:'sonho', flags:{candelabro:true, candX:200, gente:[{...ARAO, x:90}]},
   hot:[{n:'castical',x:310,y:250,label:'Sete lâmpadas'}], beats:[
    {nar:'Também farás um castiçal de ouro puro; de obra batida se fará. Seis canas sairão dos seus lados, três de um lado e três do outro, com copos à maneira de amêndoas, com uma maçã e uma flor.', ref:'Êx 25:31-33'},
    {who:'O Senhor', t:'Também lhe farás sete lâmpadas, as quais se acenderão para alumiar defronte dele.', ref:'Êx 25:37'},
    {game:'lacuna', w:'sete', ops:['doze','três']},
    {game:'texto', q:'Como o castiçal foi feito?', ops:['De ouro puro, de obra batida','De madeira pintada','De bronze fundido'], ref:'Êx 25:31', tip:'Uma peça só, martelada.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Conforme o modelo', ref:'Êx 25:40; 27:20-21', bg:'santuario', cue:'abraao', flags:{mesa:true, mesaX:110, candelabro:true, candX:290, gente:[{...MOI, x:200}]},
   hot:[{n:'modelo',x:200,y:220,label:'O modelo mostrado no monte'}], beats:[
    {who:'O Senhor', t:'Atenta, pois, que o faças conforme o seu modelo, que te foi mostrado no monte.', ref:'Êx 25:40'},
    {game:'lacuna', w:'modelo', ops:['gosto','desenho']},
    {nar:'Os filhos de Israel trariam azeite puro de oliveira, batido, para fazer arder as lâmpadas continuamente; e Arão e seus filhos as poriam em ordem, desde a tarde até à manhã, perante o Senhor.', ref:'Êx 27:20-21'},
    {game:'classificar', prompt:'O que pertence a cada peça?', cats:['A mesa','O castiçal'], ref:'Êx 25:23-39', done:'A mesa trazia pão sempre diante de Deus; o castiçal trazia luz sempre no santuário.', items:[
      {t:'O pão da proposição', c:'A mesa', ref:'Êx 25:30'},
      {t:'Pratos e taças de ouro', c:'A mesa', ref:'Êx 25:29'},
      {t:'Copos como flores de amêndoa', c:'O castiçal', ref:'Êx 25:33'},
      {t:'Sete lâmpadas', c:'O castiçal', ref:'Êx 25:37'},
      {t:'Azeite puro de oliveira', c:'O castiçal', ref:'Êx 27:20'}]},
    {game:'ordem', prompt:'Ponha as instruções em ordem.', items:['A mesa de madeira coberta de ouro','O pão da proposição perpetuamente','O castiçal de ouro batido','As sete lâmpadas','Conforme o modelo mostrado no monte'], ref:'Êx 25:23-40', done:'Pão e luz, feitos exatamente como Deus mostrou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Atenta, pois, que o faças conforme o seu modelo, que te foi mostrado no monte', ref:'Êx 25:40'}
  ]}
 ],
 notes:{
  paes:{tipo:'teo', t:'Pão perante a minha face', p:['Sobre a mesa ficavam doze pães, um para cada tribo, trocados a cada sábado (Lv 24:5-9). O nome hebraico é "pão da face": pão diante da presença de Deus. O povo inteiro estava representado diante dele, e Deus aparecia como aquele que alimenta o seu povo.','Matthew Henry vê ali o alimento para a alma, que os crentes sempre encontram quando têm fome, e o prazer que Deus tem neles, apresentados diante dele em Cristo. Jesus lembrou que Davi comeu desses pães (Mc 2:25-26) e disse: eu sou o pão da vida (Jo 6:35).'], src:'Êx 25:23-30; Lv 24:5-9; 1Sm 21:1-6; Mc 2:25-26; Jo 6:35; Matthew Henry, Comentário sobre Êxodo 25.'},
  castical:{tipo:'teo', t:'Sete lâmpadas', p:['O castiçal era de ouro puro, de uma peça só, batida a martelo, com seis braços e copos como flores de amêndoa (Êx 25:31-36). Era a única luz do santuário, que não tinha janelas. Os sacerdotes o mantinham aceso da tarde até a manhã (Êx 27:21).','Henry diz que o castiçal representa a luz da palavra de Deus e do Espírito, em Cristo, dada ao seu povo neste mundo escuro. No Apocalipse, Cristo anda no meio de sete castiçais de ouro, que são as igrejas (Ap 1:12-20). E disse: eu sou a luz do mundo (Jo 8:12).'], src:'Êx 25:31-40; 27:20-21; Lv 24:1-4; Zc 4:1-6; Jo 8:12; Ap 1:12-20; Matthew Henry, Comentário sobre Êxodo 25.'},
  modelo:{tipo:'teo', t:'O modelo mostrado no monte', p:['Deus não deixou o desenho do santuário à imaginação de Moisés: atenta que o faças conforme o seu modelo (Êx 25:40). Henry comenta que nada foi deixado à fantasia de Moisés, dos artesãos ou do povo: a vontade de Deus devia ser seguida em cada detalhe, como Cristo ordena: guardai todas as coisas que eu vos tenho mandado (Mt 28:20).','Hebreus cita este versículo e explica: o tabernáculo era exemplar e sombra das coisas celestiais (Hb 8:5). Cristo entrou no verdadeiro santuário, o próprio céu (Hb 9:24).'], src:'Êx 25:9,40; Hb 8:1-5; 9:23-24; Mt 28:20; Matthew Henry, Comentário sobre Êxodo 25.'}
 },
 endTitle:'Pão e luz diante do Senhor', endText:'Deus mandou fazer uma mesa de madeira coberta de ouro, com o pão da proposição sempre diante dele. Mandou fazer um castiçal de ouro puro, de uma peça só, com sete lâmpadas que ardiam com azeite puro de oliveira, da tarde até a manhã. E advertiu Moisés: faça tudo conforme o modelo mostrado no monte.',
 events:[['A mesa coberta de ouro','Êx 25:23-24'],['O pão perante a minha face','Êx 25:30'],['O castiçal de ouro batido','Êx 25:31'],['Sete lâmpadas','Êx 25:37'],['Conforme o modelo','Êx 25:40'],['Azeite puro para a luz','Êx 27:20']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu sou o pão da vida.','Jo 6:35'],['Eu sou a luz do mundo; quem me segue não andará em trevas.','Jo 8:12'],['Os quais servem de exemplar e sombra das coisas celestiais.','Hb 8:5']]},
 promessa:{t:'Deus alimenta e ilumina o seu povo continuamente', ref:'Êx 25:30,37; Jo 6:35; 8:12'},
 versiculo:{v:'Atenta, pois, que o faças conforme o seu modelo, que te foi mostrado no monte', ref:'Êx 25:40'},
 conversa:['O que ficava sobre a mesa do santuário? (Êx 25:30)','Quantas lâmpadas tinha o castiçal? (Êx 25:37)','Por que tudo devia ser feito conforme o modelo? (Êx 25:40)'],
 read:'Leiam Êxodo 25:23-40 e João 8:12. Perguntem: como Jesus é o pão e a luz?',
 estudo:{
  leitura:'Êxodo 25:23-40; 27:20-21; Levítico 24:1-9; João 6:35; 8:12; Hebreus 8:1-5',
  interpretar:[
   {q:'O que o pão sempre sobre a mesa mostrava?',
    ops:['Que o povo estava sempre diante de Deus, e Deus o sustentava','Que Deus precisava ser alimentado, como os deuses das nações','Que os sacerdotes comiam melhor do que o resto do povo'],
    com:'Doze pães, um por tribo, perante a minha face perpetuamente (Êx 25:30; Lv 24:5-8). Deus não precisa de comida: o pão era sinal de que o povo vivia na presença dele e dependia dele. Jesus é o pão da vida (Jo 6:35).', refs:'Êx 25:30; Lv 24:5-9; Jo 6:35'},
   {q:'Por que o castiçal precisava arder da tarde até a manhã?',
    com:'Porque o santuário não tinha janelas: sem o castiçal, seria escuridão total. A luz devia ser contínua, com azeite puro. Cristo é a luz do mundo (Jo 8:12), e a igreja é chamada a ser luz pelo Espírito (Mt 5:14; Zc 4:6).', refs:'Êx 27:20-21; Lv 24:2-4; Mt 5:14-16; Jo 8:12'},
   {q:'Por que Deus insistiu em "conforme o modelo"?',
    ops:['Porque o tabernáculo era cópia das coisas celestiais e o culto deve seguir a vontade de Deus','Porque o modelo tinha vindo dos templos do Egito, que o povo já conhecia e sabia copiar','Porque Moisés não confiava em Bezalel e queria controlar cada detalhe do trabalho dele'],
    com:'O tabernáculo era sombra das coisas celestiais (Hb 8:5). Deus é quem diz como quer ser adorado. Ele não deixou nada à fantasia humana.', refs:'Êx 25:9,40; Hb 8:5; Jo 4:23-24'}
  ],
  comparar:{t:'pão e luz', passagens:[
    {ref:'Êx 25:30', t:'Sobre a mesa porás o pão da proposição perante a minha face perpetuamente.'},
    {ref:'Jo 6:35', t:'Eu sou o pão da vida.'},
    {ref:'Jo 8:12', t:'Eu sou a luz do mundo.'}],
   q:'O que essas passagens mostram?',
   com:'A mesa e o castiçal estavam lado a lado no santuário. Jesus disse ser o pão e a luz: nele temos o alimento e a luz que o santuário anunciava.'},
  cristo:'No santo lugar, a mesa trazia o pão sempre diante de Deus, e o castiçal dava a única luz. Jesus disse: eu sou o pão da vida (Jo 6:35) e eu sou a luz do mundo (Jo 8:12). Ele é a realidade do modelo mostrado no monte (Hb 8:5), e anda no meio das igrejas como entre castiçais de ouro (Ap 1:13).',
  aplicar:['De que maneira você tem se alimentado de Cristo, o pão da vida, esta semana?','Onde Deus colocou você para ser luz, "da tarde até a manhã"?']
 }});

/* ===================== Êx 26 ===================== */
CAPS.push({...ERA, id:'ex-32', title:'Êxodo 26: as cortinas, as tábuas e o véu', ref:'Êx 26',
 scenes:[
  {place:'Para que seja um tabernáculo', ref:'Êx 26:1-14', bg:'tabernaculo', cue:'alianca', flags:{gente:[{...MOI, x:120},...HEB.map((h,i) => ({...h, x:190 + i*55}))]},
   hot:[{n:'cortinas',x:300,y:240,label:'Quatro coberturas'}], beats:[
    {who:'O Senhor', t:'O tabernáculo farás de dez cortinas de linho fino torcido, e azul celeste, e púrpura, e carmesim; com querubins as farás de obra esmerada.', ref:'Êx 26:1'},
    {nar:'As cortinas seriam unidas com colchetes de ouro, para que seja um tabernáculo. Por cima, cortinas de pelos de cabras, uma coberta de peles de carneiros tintas de vermelho e outra coberta de peles de texugos.', ref:'Êx 26:6-14'},
    {game:'lacuna', w:'colchetes', ops:['pregos','cordas']},
    {game:'texto', q:'De que era feita a cortina de dentro?', ops:['De linho fino, azul, púrpura e carmesim, com querubins','De pelos de cabras','De peles de texugos'], ref:'Êx 26:1', tip:'A mais bonita ficava por dentro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Tábuas em pé sobre prata', ref:'Êx 26:15-30', bg:'tabernaculo', cue:'sonho', flags:{prata:true, gente:[{...MOI, x:150},{id:'artesao',nm:'Artesão',r:'laD',x:230}]},
   hot:[{n:'tabuas-bases',x:300,y:290,label:'Bases de prata'}], beats:[
    {nar:'Farás tábuas para o tabernáculo de madeira de cetim, que estejam em pé, cobertas de ouro. E cada tábua teria duas bases de prata debaixo dela.', ref:'Êx 26:15,19,29'},
    {game:'lacuna', w:'prata', ops:['pedra','barro']},
    {nar:'Então, levantarás o tabernáculo conforme ao seu modelo, que te foi mostrado no monte.', ref:'Êx 26:30'},
    {game:'texto', q:'Sobre o que as tábuas ficavam firmadas?', ops:['Sobre bases de prata','Direto na areia','Sobre pedras do Sinai'], ref:'Êx 26:19', tip:'A prata do resgate (Êx 30:11-16; 38:27).'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O véu', ref:'Êx 26:31-37', bg:'santuario', cue:'luto', flags:{veu:true, gente:[{...ARAO, x:90}]},
   hot:[{n:'veu',x:210,y:250,label:'Separação entre o santo e o santíssimo'}], beats:[
    {who:'O Senhor', t:'Depois, farás um véu de azul celeste, e púrpura, e carmesim, e de linho fino torcido; com querubins de obra prima se fará.', ref:'Êx 26:31'},
    {nar:'Pendurarás o véu debaixo dos colchetes e meterás a arca do Testemunho ali dentro do véu; e este véu vos fará separação entre o santuário e o lugar santíssimo.', ref:'Êx 26:33'},
    {game:'lacuna', w:'separação', ops:['festa','janela']},
    {nar:'A mesa ficaria fora do véu, ao norte, e o castiçal defronte da mesa, ao sul. E para a porta da tenda se faria uma cortina das mesmas cores.', ref:'Êx 26:35-36'},
    {game:'classificar', prompt:'Em que parte do tabernáculo ficava cada coisa?', cats:['Lugar santíssimo','Lugar santo'], ref:'Êx 26:33-35', done:'Atrás do véu, só a arca. Do lado de fora, a mesa e o castiçal. O véu dizia: ninguém entra aqui de qualquer jeito.', items:[
      {t:'A arca do Testemunho', c:'Lugar santíssimo', ref:'Êx 26:33'},
      {t:'O propiciatório', c:'Lugar santíssimo', ref:'Êx 26:34'},
      {t:'A mesa', c:'Lugar santo', ref:'Êx 26:35'},
      {t:'O castiçal', c:'Lugar santo', ref:'Êx 26:35'}]},
    {game:'ordem', prompt:'Ponha as camadas do tabernáculo em ordem, de dentro para fora.', items:['Cortinas de linho com querubins','Cortinas de pelos de cabras','Peles de carneiros tintas de vermelho','Peles de texugos'], ref:'Êx 26:1-14', done:'Por fora, simples e rústico; por dentro, glória e beleza.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Este véu vos fará separação entre o santuário e o lugar santíssimo', ref:'Êx 26:33'}
  ]}
 ],
 notes:{
  cortinas:{tipo:'hist', t:'Quatro coberturas', p:['O tabernáculo tinha quatro camadas: por dentro, cortinas de linho fino em azul, púrpura e carmesim, bordadas com querubins; por cima, cortinas de pelos de cabras; depois, peles de carneiros tintas de vermelho; e por fora, peles de texugos ou de um animal marinho (Êx 26:1-14).','De fora, parecia uma tenda comum do deserto; só quem entrava via a beleza. Isaías diz do Messias: não tinha parecer nem formosura... para que o desejássemos (Is 53:2). Mas os que o conheceram viram a sua glória (Jo 1:14).'], src:'Êx 26:1-14; 36:8-19; Is 53:2; Jo 1:14.'},
  'tabuas-bases':{tipo:'hist', t:'Bases de prata', p:['As paredes eram tábuas de acácia cobertas de ouro, em pé, cada uma firmada em duas bases de prata (Êx 26:15-19). Travessas de madeira as mantinham unidas (Êx 26:26-29). Tudo podia ser desmontado e levado pelo deserto.','A prata das bases veio do dinheiro do resgate: meio siclo pago por cada homem contado no censo (Êx 30:11-16; 38:25-27). A casa de Deus estava literalmente firmada sobre o preço do resgate do povo.'], src:'Êx 26:15-30; 30:11-16; 38:25-28; 1Pe 1:18-19.'},
  veu:{tipo:'teo', t:'Separação entre o santo e o santíssimo', p:['O véu, bordado com querubins, separava o lugar santo do lugar santíssimo, onde estava a arca (Êx 26:31-33). Os querubins lembram os que guardaram o caminho do Éden (Gn 3:24). Só o sumo sacerdote passava pelo véu, uma vez por ano, com sangue (Lv 16:2; Hb 9:7).','Quando Jesus morreu, o véu do templo se rasgou de alto a baixo (Mt 27:51). Hebreus diz que temos ousadia para entrar no santuário pelo sangue de Jesus, pelo novo e vivo caminho que ele nos consagrou, pelo véu, isto é, pela sua carne (Hb 10:19-20).'], src:'Gn 3:24; Êx 26:31-35; Lv 16:2; Mt 27:51; Hb 9:7-8; 10:19-22.'}
 },
 endTitle:'O véu de separação', endText:'Deus mandou fazer o tabernáculo de cortinas de linho em azul, púrpura e carmesim, bordadas com querubins, e cobri-lo com pelos de cabras e peles. As paredes eram tábuas cobertas de ouro sobre bases de prata. Um véu separava o lugar santo do lugar santíssimo, onde ficava a arca. A mesa e o castiçal ficavam do lado de fora do véu.',
 events:[['Dez cortinas com querubins','Êx 26:1'],['Colchetes de ouro: um só tabernáculo','Êx 26:6'],['Peles por cima','Êx 26:14'],['Tábuas sobre bases de prata','Êx 26:19'],['O véu','Êx 26:31'],['O santo e o santíssimo','Êx 26:33']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E eis que o véu do templo se rasgou em dois, de alto a baixo.','Mt 27:51'],['Tendo, pois, irmãos, ousadia para entrar no Santuário, pelo sangue de Jesus, pelo novo e vivo caminho que ele nos consagrou, pelo véu, isto é, pela sua carne.','Hb 10:19-20'],['O Verbo se fez carne e habitou entre nós.','Jo 1:14']]},
 promessa:{t:'Em Cristo o caminho até Deus está aberto', ref:'Êx 26:33; Hb 10:19-22'},
 versiculo:{v:'Este véu vos fará separação entre o santuário e o lugar santíssimo', ref:'Êx 26:33'},
 conversa:['Que cores tinham as cortinas de dentro? (Êx 26:1)','Sobre o que ficavam as tábuas? (Êx 26:19)','O que o véu separava? (Êx 26:33)'],
 read:'Leiam Êxodo 26:31-35 e Mateus 27:50-51. Perguntem: o que significa o véu rasgado?',
 estudo:{
  leitura:'Êxodo 26; Levítico 16:1-2; Mateus 27:50-51; Hebreus 9:1-12; Hebreus 10:19-22',
  interpretar:[
   {q:'Por que o tabernáculo era simples por fora e belo por dentro?',
    ops:['Porque a glória estava dentro, para quem se aproximava','Porque o ouro acabou antes de cobrirem o lado de fora','Porque Deus queria esconder dos levitas a sua beleza'],
    com:'Por fora, peles; por dentro, linho, ouro e querubins (Êx 26:1-14). A beleza de Deus é conhecida por quem entra na sua presença. Assim foi com Jesus: sem formosura aos olhos do mundo (Is 53:2), mas cheio de glória para os que creram (Jo 1:14).', refs:'Êx 26:1-14; Is 53:2; Jo 1:14'},
   {q:'O que o véu ensinava ao povo?',
    com:'Que Deus é santo e o pecador não pode entrar na sua presença de qualquer jeito. Só o sumo sacerdote passava, uma vez por ano, e com sangue (Hb 9:7-8). O Espírito mostrava assim que o caminho ainda não estava aberto.', refs:'Êx 26:33; Lv 16:2; Hb 9:7-8'},
   {q:'O que aconteceu com o véu do templo quando Jesus morreu?',
    ops:['Rasgou-se de alto a baixo','Foi queimado pelos soldados','Ficou intacto'],
    com:'O véu se rasgou em dois, de alto a baixo (Mt 27:51): de cima, por Deus. Pela carne de Cristo, oferecida na cruz, o caminho até Deus foi aberto (Hb 10:19-20).', refs:'Mt 27:51; Hb 10:19-22'}
  ],
  comparar:{t:'o véu', passagens:[
    {ref:'Êx 26:33', t:'Este véu vos fará separação entre o santuário e o lugar santíssimo.'},
    {ref:'Mt 27:51', t:'O véu do templo se rasgou em dois, de alto a baixo.'},
    {ref:'Hb 10:20', t:'Pelo novo e vivo caminho que ele nos consagrou, pelo véu, isto é, pela sua carne.'}],
   q:'O que essas passagens mostram?',
   com:'O véu fechava o caminho até a presença de Deus. Na morte de Cristo, Deus mesmo o rasgou. Agora podemos nos aproximar com confiança.'},
  cristo:'O véu separava o povo do lugar santíssimo, e só o sumo sacerdote entrava, uma vez por ano, com sangue. Quando Jesus entregou o espírito, o véu do templo se rasgou de alto a baixo (Mt 27:51). A sua carne é o véu rasgado: por ele temos ousadia para entrar na presença de Deus (Hb 10:19-20).',
  aplicar:['O caminho até Deus está aberto em Cristo. Você tem se aproximado dele em oração com confiança?','Por fora simples, por dentro glória: como cultivar a beleza interior que Deus vê?']
 }});

/* ===================== Êx 27 ===================== */
CAPS.push({...ERA, id:'ex-33', title:'Êxodo 27: o altar do holocausto e o átrio', ref:'Êx 27',
 scenes:[
  {place:'O altar de cobre', ref:'Êx 27:1-8', bg:'tabernaculo', cue:'luto', flags:{fogo:true, gente:[{...ARAO, x:130},...FILHOS]},
   hot:[{n:'altar',x:200,y:250,label:'As pontas do altar'}], beats:[
    {nar:'Farás também o altar de madeira de cetim; cinco côvados de comprimento e cinco côvados de largura; será quadrado o altar, e três côvados de altura.', ref:'Êx 27:1'},
    {nar:'E farás as suas pontas nos seus quatro cantos; as suas pontas serão do mesmo; e o cobrirás de cobre.', ref:'Êx 27:2'},
    {game:'lacuna', w:'cobre', ops:['ouro','prata']},
    {game:'texto', q:'De que o altar do holocausto era coberto?', ops:['De cobre','De ouro puro','De linho fino'], ref:'Êx 27:2', tip:'Ele ficava fora, no átrio, junto ao fogo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O pátio do tabernáculo', ref:'Êx 27:9-19', bg:'tabernaculo', cue:'sonho', flags:{gente:[...HEB.map((h,i) => ({...h, x:120 + i*60})),{...MOI, x:290}]},
   hot:[{n:'atrio',x:300,y:260,label:'Uma só porta'}], beats:[
    {nar:'Farás também o pátio do tabernáculo, de cortinas de linho fino torcido, de cem côvados de comprimento de um lado, sobre colunas com bases de cobre.', ref:'Êx 27:9-10'},
    {nar:'E à porta do pátio haverá uma cortina de vinte côvados, de azul celeste, e púrpura, e carmesim, e de linho fino torcido, de obra de bordador.', ref:'Êx 27:16'},
    {game:'lacuna', w:'porta', ops:['torre','janela']},
    {game:'texto', q:'Quantas entradas tinha o pátio?', ops:['Uma só porta, ao oriente','Quatro portas','Nenhuma'], ref:'Êx 27:13-16', tip:'Uma única entrada, como um só caminho.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O azeite para a luz', ref:'Êx 27:20-21', bg:'santuario', cue:'alianca', flags:{candelabro:true, candX:280, oleo:true, oleoX:150, gente:[{...ARAO, x:200}]},
   hot:[{n:'azeite',x:120,y:300,label:'Azeite puro, batido'}], beats:[
    {who:'O Senhor', t:'Tu, pois, ordenarás aos filhos de Israel que te tragam azeite puro de oliveira, batido, para o candeeiro, para fazer arder as lâmpadas continuamente.', ref:'Êx 27:20'},
    {game:'lacuna', w:'azeite', ops:['vinho','leite']},
    {nar:'Arão e seus filhos as porão em ordem, desde a tarde até à manhã, perante o Senhor; estatuto perpétuo será pelas suas gerações.', ref:'Êx 27:21'},
    {game:'ordem', prompt:'Ponha o caminho de quem entrava em ordem, de fora para dentro.', items:['A porta do pátio','O altar do holocausto','A porta da tenda','O lugar santo, com a mesa e o castiçal','O véu e o lugar santíssimo'], ref:'Êx 26–27', done:'Ninguém chegava à presença de Deus sem passar primeiro pelo altar do sacrifício.'},
    {game:'classificar', prompt:'Do que era feita cada coisa?', cats:['Cobre','Linho','Ouro'], ref:'Êx 25–27', done:'Quanto mais perto da arca, mais precioso o metal: cobre no pátio, ouro lá dentro.', items:[
      {t:'O altar do holocausto', c:'Cobre', ref:'Êx 27:2'},
      {t:'As bases das colunas do pátio', c:'Cobre', ref:'Êx 27:10'},
      {t:'As cortinas do pátio', c:'Linho', ref:'Êx 27:9'},
      {t:'O castiçal', c:'Ouro', ref:'Êx 25:31'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Para fazer arder as lâmpadas continuamente', ref:'Êx 27:20'}
  ]}
 ],
 notes:{
  altar:{tipo:'teo', t:'As pontas do altar', p:['O altar do holocausto ficava no pátio, logo depois da porta. Era quadrado, com cerca de 2,30 m de lado e 1,40 m de altura, de madeira coberta de cobre, com uma ponta (chifre) em cada canto (Êx 27:1-2). Ali se ofereciam os sacrifícios todos os dias.','Matthew Henry diz que este altar era figura de Cristo morrendo para fazer expiação pelos nossos pecados: a madeira seria consumida pelo fogo se não fosse protegida pelo cobre, como a natureza humana de Cristo não suportaria a ira de Deus sem o poder divino. E escreve que às pontas deste altar os pobres pecadores correm em busca de refúgio (1Rs 1:50), seguros pelo sacrifício ali oferecido.'], src:'Êx 27:1-8; 29:12; 1Rs 1:50; Hb 13:10; Matthew Henry, Comentário sobre Êxodo 27.'},
  atrio:{tipo:'hist', t:'Uma só porta', p:['O pátio era um retângulo de cerca de 46 m por 23 m, cercado por cortinas de linho branco de mais de 2 m de altura, presas em colunas (Êx 27:9-18). Só havia uma porta, ao oriente, com uma cortina colorida de cerca de 9 m (Êx 27:13-16).','Uma só entrada para a presença de Deus. Jesus disse: eu sou a porta; se alguém entrar por mim, salvar-se-á (Jo 10:9). Henry acrescenta: graças a Deus, agora, no evangelho, a cerca foi tirada: em todo lugar se pode invocar o nome do Senhor.'], src:'Êx 27:9-19; 38:9-20; Jo 10:9; 14:6; 1Tm 2:8; Matthew Henry, Comentário sobre Êxodo 27.'},
  azeite:{tipo:'teo', t:'Azeite puro, batido', p:['O azeite para o castiçal era o melhor: puro, de azeitonas batidas, não espremidas no lagar (Êx 27:20). O povo inteiro o trazia, e os sacerdotes cuidavam da luz todas as noites (Êx 27:21).','Henry diz que o azeite puro significava os dons e as graças do Espírito, que os crentes recebem de Cristo, sem os quais a nossa luz não pode brilhar diante dos homens. Zacarias viu um castiçal alimentado por oliveiras e ouviu: não por força nem por violência, mas pelo meu Espírito (Zc 4:6).'], src:'Êx 27:20-21; Lv 24:1-4; Zc 4:1-6; Mt 5:16; 25:1-13; Matthew Henry, Comentário sobre Êxodo 27.'}
 },
 endTitle:'O altar e a única porta', endText:'Deus mandou fazer o altar do holocausto, de madeira coberta de cobre, com uma ponta em cada canto, onde se ofereceriam os sacrifícios. Em volta do tabernáculo, um pátio de cortinas de linho branco, com uma só porta colorida ao oriente. E o povo traria azeite puro para que as lâmpadas ardessem continuamente.',
 events:[['O altar quadrado','Êx 27:1'],['As pontas nos quatro cantos','Êx 27:2'],['O pátio de linho','Êx 27:9'],['A porta do pátio','Êx 27:16'],['Azeite puro, batido','Êx 27:20'],['Da tarde até à manhã','Êx 27:21']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu sou a porta; se alguém entrar por mim, salvar-se-á.','Jo 10:9'],['Temos um altar, de que não têm direito de comer os que servem ao tabernáculo.','Hb 13:10'],['Assim resplandeça a vossa luz diante dos homens.','Mt 5:16']]},
 promessa:{t:'Há uma porta aberta para a presença de Deus', ref:'Êx 27:16; Jo 10:9'},
 versiculo:{v:'Para fazer arder as lâmpadas continuamente', ref:'Êx 27:20'},
 conversa:['O que havia nos quatro cantos do altar? (Êx 27:2)','Quantas portas tinha o pátio? (Êx 27:16)','Que azeite o povo devia trazer? (Êx 27:20)'],
 read:'Leiam Êxodo 27 e João 10:7-11. Perguntem: por que há uma só porta?',
 estudo:{
  leitura:'Êxodo 27; Levítico 1:1-9; João 10:7-11; João 14:6; Hebreus 13:10-15',
  interpretar:[
   {q:'Por que o altar do holocausto ficava logo depois da porta?',
    ops:['Porque ninguém chega a Deus sem passar primeiro pelo sacrifício','Porque o fogo precisava de vento para se manter sempre aceso','Porque ali era mais fácil limpar as cinzas no fim do dia'],
    com:'Quem entrava pela porta encontrava primeiro o altar (Êx 40:6). Antes da mesa, do castiçal e do véu, havia o sacrifício. Assim, só pela cruz de Cristo chegamos a Deus.', refs:'Êx 27:1-8; 40:6; Hb 9:22; 13:10'},
   {q:'O que a única porta do pátio ensina?',
    com:'Que há um só caminho para a presença de Deus. Jesus disse: eu sou a porta (Jo 10:9) e eu sou o caminho... ninguém vem ao Pai senão por mim (Jo 14:6). A porta era larga e colorida: aberta a todo israelita que viesse do jeito de Deus.', refs:'Êx 27:13-16; Jo 10:9; 14:6'},
   {q:'Por que o azeite precisava ser "puro" e "batido"?',
    ops:['Porque a luz de Deus merecia o melhor, sem fumaça nem impureza','Porque o azeite comum era vendido só aos povos estrangeiros','Porque o azeite batido durava mais e custava menos ao povo'],
    com:'Azeite puro de oliveira, batido (Êx 27:20): o melhor azeite, para uma luz limpa e contínua. O azeite aponta para o Espírito Santo, que faz a nossa luz brilhar (Zc 4:6; Mt 5:16).', refs:'Êx 27:20-21; Zc 4:6; Mt 5:16'}
  ],
  comparar:{t:'a porta', passagens:[
    {ref:'Êx 27:16', t:'À porta do pátio haverá uma cortina de vinte côvados.'},
    {ref:'Jo 10:9', t:'Eu sou a porta; se alguém entrar por mim, salvar-se-á.'},
    {ref:'Jo 14:6', t:'Eu sou o caminho, e a verdade, e a vida. Ninguém vem ao Pai senão por mim.'}],
   q:'O que essas passagens mostram?',
   com:'O pátio tinha uma só porta. Jesus é a porta e o caminho: o acesso a Deus é único, e está aberto a todos que entram por ele.'},
  cristo:'Quem entrava no pátio encontrava primeiro o altar do holocausto, onde o sacrifício morria no lugar do pecador. Cristo é o nosso sacrifício e o nosso altar (Hb 13:10). Ele é a única porta (Jo 10:9), e o Espírito que ele dá é o azeite que faz a nossa luz brilhar (Mt 5:16).',
  aplicar:['Você já entrou pela "porta" que é Cristo? Agradeça a ele pelo sacrifício que abriu o caminho.','Que "azeite" você precisa pedir ao Espírito para que a sua luz não se apague?']
 }});

/* ===================== Êx 28 ===================== */
CAPS.push({...ERA, id:'ex-34', title:'Êxodo 28: as vestes do sumo sacerdote', ref:'Êx 28',
 scenes:[
  {place:'Para glória e ornamento', ref:'Êx 28:1-5', bg:'tabernaculo', cue:'alianca', flags:{gente:[{...MOI, x:120},{...ARAO, x:190},...FILHOS]},
   hot:[{n:'vestes',x:200,y:240,label:'Vestidos santos'}], beats:[
    {who:'O Senhor', t:'Depois, tu farás chegar a ti teu irmão Arão e seus filhos com ele, do meio dos filhos de Israel, para me administrarem o ofício sacerdotal.', ref:'Êx 28:1'},
    {who:'O Senhor', t:'E farás vestidos santos a Arão, teu irmão, para glória e ornamento.', ref:'Êx 28:2'},
    {game:'lacuna', w:'ornamento', ops:['trabalho','guerra']},
    {game:'texto', q:'Para que eram as vestes de Arão?', ops:['Para glória e ornamento','Para o frio do deserto','Para a guerra'], ref:'Êx 28:2', tip:'Mostravam a dignidade do ofício.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os nomes sobre os ombros e o coração', ref:'Êx 28:6-30', bg:'tabernaculo', cue:'sonho', flags:{gente:[{...ARAO, x:200}]},
   hot:[{n:'peitoral',x:300,y:250,label:'Doze pedras com os nomes'},{n:'urim',x:100,y:310,label:'Urim e Tumim'}], beats:[
    {nar:'No éfode havia duas pedras sardônicas com os nomes dos filhos de Israel gravados, seis em cada pedra; e Arão levaria os seus nomes sobre ambos os ombros, para memória diante do Senhor.', ref:'Êx 28:9-12'},
    {nar:'No peitoral do juízo haveria quatro fileiras de pedras preciosas; e serão aquelas pedras segundo os nomes dos filhos de Israel, doze.', ref:'Êx 28:17,21'},
    {game:'lacuna', w:'doze', ops:['sete','dez']},
    {who:'O Senhor', t:'Assim Arão levará os nomes dos filhos de Israel no peitoral do juízo sobre o seu coração, quando entrar no santuário, para memória diante do Senhor continuamente.', ref:'Êx 28:29'},
    {game:'texto', q:'Onde Arão levava os nomes das tribos?', ops:['Sobre os ombros e sobre o coração','Escritos no cajado','Numa bolsa no cinto'], ref:'Êx 28:12,29', tip:'Força e amor.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'Santidade ao Senhor', ref:'Êx 28:31-43', bg:'tabernaculo', cue:'abraao', flags:{gente:[{...ARAO, x:160},...FILHOS]},
   hot:[{n:'santidade',x:160,y:220,label:'A lâmina de ouro'},{n:'campainhas',x:300,y:300,label:'Romãs e campainhas'}], beats:[
    {nar:'A orla do manto azul teria romãs de azul, púrpura e carmesim, e campainhas de ouro no meio delas; e o seu sonido se ouviria quando Arão entrasse no santuário.', ref:'Êx 28:31-35'},
    {nar:'Também farás uma lâmina de ouro puro e nela gravarás à maneira de gravuras de selos: SANTIDADE AO SENHOR.', ref:'Êx 28:36'},
    {game:'lacuna', w:'SANTIDADE', ops:['GLÓRIA','VITÓRIA']},
    {nar:'E estará sobre a testa de Arão, para que Arão leve a iniquidade das coisas santas, que os filhos de Israel santificarem.', ref:'Êx 28:38'},
    {game:'classificar', prompt:'Onde ficava cada peça?', cats:['Na cabeça','Nos ombros','No peito','Na orla'], ref:'Êx 28', done:'Da cabeça à orla do manto, tudo falava de um sacerdote que leva o povo diante de Deus em santidade.', items:[
      {t:'A lâmina: Santidade ao Senhor', c:'Na cabeça', ref:'Êx 28:36-38'},
      {t:'As duas pedras sardônicas', c:'Nos ombros', ref:'Êx 28:12'},
      {t:'O peitoral com doze pedras', c:'No peito', ref:'Êx 28:29'},
      {t:'Romãs e campainhas de ouro', c:'Na orla', ref:'Êx 28:33-34'}]},
    {game:'ordem', prompt:'Ponha as peças na ordem em que o capítulo as descreve.', items:['O éfode','As pedras dos ombros','O peitoral do juízo','O manto azul','A lâmina de ouro','As túnicas dos filhos de Arão'], ref:'Êx 28', done:'Peça por peça, Deus vestiu o sacerdote que representaria o povo.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2},
    {game:'versiculo', v:'Para memória diante do Senhor continuamente', ref:'Êx 28:29'}
  ]}
 ],
 notes:{
  vestes:{tipo:'teo', t:'Vestidos santos', p:['Deus separou Arão e seus filhos para o sacerdócio (Êx 28:1). O sacerdote ficava entre Deus e o povo: levava o povo a Deus e trazia a bênção de Deus ao povo.','As vestes eram para glória e ornamento (Êx 28:2): mostravam a dignidade do ofício, não da pessoa. Henry diz que elas figuravam a glória e a beleza da santidade perfeita de Jesus Cristo, o grande Sumo Sacerdote, e que as vestes dos sacerdotes figuram a justiça de Cristo.'], src:'Êx 28:1-5,40-43; Hb 5:1-5; 7:26; Ap 1:13; Matthew Henry, Comentário sobre Êxodo 28.'},
  peitoral:{tipo:'teo', t:'Doze pedras com os nomes', p:['Arão levava os nomes das doze tribos duas vezes: sobre os ombros, gravados em pedras de ônix, e sobre o coração, em doze pedras preciosas do peitoral (Êx 28:9-29). Ombros falam de força para carregar; coração fala de amor.','Henry escreve que por menor e mais pobre que fosse a tribo, era uma pedra preciosa no peitoral do sumo sacerdote; assim todos os santos são queridos de Cristo, não importa como os homens os estimem. Os nomes nos ombros e no peito lembram o poder e o amor com que o Senhor Jesus intercede pelos seus.'], src:'Êx 28:9-29; Ct 8:6; Is 49:16; Hb 7:25; Matthew Henry, Comentário sobre Êxodo 28.'},
  urim:{tipo:'hist', t:'Urim e Tumim', p:['Dentro do peitoral ficavam o Urim e o Tumim, "luzes e perfeições" (Êx 28:30). Não se sabe exatamente o que eram; serviam para consultar a vontade de Deus em decisões importantes (Nm 27:21; 1Sm 28:6).','Por isso o peitoral se chamava "do juízo": Arão levava o juízo dos filhos de Israel sobre o seu coração diante do Senhor (Êx 28:30). Henry diz: Cristo é o nosso oráculo, por quem Deus nos fala (Hb 1:1-2).'], src:'Êx 28:30; Lv 8:8; Nm 27:21; Ed 2:63; Hb 1:1-2; Matthew Henry, Comentário sobre Êxodo 28.'},
  santidade:{tipo:'teo', t:'A lâmina de ouro', p:['Na frente da mitra, uma lâmina de ouro dizia: SANTIDADE AO SENHOR (Êx 28:36). Assim Arão levaria a iniquidade das coisas santas: até as ofertas do povo tinham falhas, e o sacerdote as levava para que fossem aceitas (Êx 28:38).','Henry diz que Cristo é o nosso Sumo Sacerdote, por quem os pecados nos são perdoados, e que as nossas pessoas e obras agradam a Deus por causa de Cristo, e não de outro modo. Zacarias vê o dia em que até as campainhas dos cavalos dirão "Santidade ao Senhor" (Zc 14:20).'], src:'Êx 28:36-38; Zc 14:20-21; Hb 7:26; 1Pe 2:5; Matthew Henry, Comentário sobre Êxodo 28.'},
  campainhas:{tipo:'hist', t:'Romãs e campainhas', p:['O manto do éfode era todo azul. Na orla, romãs de fio colorido se alternavam com campainhas de ouro (Êx 28:31-34). Quando Arão entrava e saía do santuário, o povo ouvia o som (Êx 28:35).','O som avisava que o sacerdote estava vivo e servindo diante de Deus. Hebreus diz que Cristo entrou no próprio céu para agora comparecer por nós perante a face de Deus (Hb 9:24).'], src:'Êx 28:31-35; 39:22-26; Hb 9:24.'}
 },
 endTitle:'Santidade ao Senhor', endText:'Deus separou Arão e seus filhos para o sacerdócio e mandou fazer vestes santas para glória e ornamento. Arão levaria os nomes das doze tribos sobre os ombros e, no peitoral do juízo, sobre o coração, com o Urim e o Tumim. O manto azul tinha romãs e campainhas de ouro, e na testa uma lâmina de ouro dizia: Santidade ao Senhor.',
 events:[['Arão e seus filhos separados','Êx 28:1'],['Vestes para glória e ornamento','Êx 28:2'],['Os nomes sobre os ombros','Êx 28:12'],['O peitoral sobre o coração','Êx 28:29'],['Campainhas de ouro','Êx 28:34'],['Santidade ao Senhor','Êx 28:36']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque nos convinha tal sumo sacerdote, santo, inocente, imaculado, separado dos pecadores.','Hb 7:26'],['Vive sempre para interceder por eles.','Hb 7:25'],['Vós também, como pedras vivas, sois edificados casa espiritual e sacerdócio santo.','1Pe 2:5']]},
 promessa:{t:'O Sumo Sacerdote leva o seu povo sobre o coração', ref:'Êx 28:29; Hb 7:25'},
 versiculo:{v:'Para memória diante do Senhor continuamente', ref:'Êx 28:29'},
 conversa:['Para que eram as vestes de Arão? (Êx 28:2)','Onde Arão levava os nomes das tribos? (Êx 28:12,29)','O que estava escrito na lâmina de ouro? (Êx 28:36)'],
 read:'Leiam Êxodo 28:29-38 e Hebreus 7:24-27. Perguntem: como Jesus nos leva sobre o coração?',
 estudo:{
  leitura:'Êxodo 28; Isaías 49:15-16; Hebreus 4:14-16; Hebreus 7:23-28; 1 Pedro 2:5,9',
  interpretar:[
   {q:'Por que Arão levava os nomes nos ombros e no coração?',
    ops:['Para representar o povo diante de Deus com força e com amor','Para lembrar quais tribos já tinham pago o seu tributo','Para mostrar que as tribos eram servas da casa de Arão'],
    com:'Para memória diante do Senhor continuamente (Êx 28:12,29). O sacerdote carregava o povo diante de Deus. Cristo leva cada um dos seus, como pedras preciosas, sobre o coração, e intercede por eles (Hb 7:25).', refs:'Êx 28:12,29; Is 49:16; Hb 7:25'},
   {q:'O que significa Arão "levar a iniquidade das coisas santas"?',
    com:'Até o culto do povo tinha falhas. A lâmina "Santidade ao Senhor" na testa de Arão fazia as ofertas serem aceitas (Êx 28:38). Nós somos aceitos, e o nosso serviço também, por causa da santidade de Cristo, e não da nossa.', refs:'Êx 28:36-38; Ef 1:6; 1Pe 2:5'},
   {q:'Para que servia o som das campainhas?',
    ops:['Para o povo ouvir que o sacerdote servia vivo diante de Deus','Para espantar os maus espíritos que rondavam o santuário','Para avisar a Deus que Arão estava entrando no lugar santo'],
    com:'O seu sonido se ouvirá quando entrar no santuário... para que não morra (Êx 28:35). O povo sabia que o seu representante estava diante de Deus. Cristo vive para sempre e comparece por nós perante a face de Deus (Hb 9:24).', refs:'Êx 28:33-35; Hb 9:24'}
  ],
  comparar:{t:'o sumo sacerdote', passagens:[
    {ref:'Êx 28:29', t:'Arão levará os nomes dos filhos de Israel no peitoral do juízo sobre o seu coração.'},
    {ref:'Hb 4:15', t:'Não temos um sumo sacerdote que não possa compadecer-se das nossas fraquezas.'},
    {ref:'Hb 7:25', t:'Vive sempre para interceder por eles.'}],
   q:'O que essas passagens mostram?',
   com:'Arão levava o povo diante de Deus por um tempo. Cristo é o Sumo Sacerdote perfeito, que nos compreende e intercede por nós para sempre.'},
  cristo:'Arão levava os nomes das tribos sobre os ombros e sobre o coração, e na testa a lâmina "Santidade ao Senhor". Jesus é o Sumo Sacerdote santo, inocente e imaculado (Hb 7:26), que nos leva sobre o coração e vive sempre para interceder por nós (Hb 7:25). Em Cristo, os crentes também são sacerdócio santo (1Pe 2:5).',
  aplicar:['Jesus leva o seu nome sobre o coração diante do Pai. Como isso muda a forma de você orar hoje?','Que pessoas você pode "levar sobre o coração" em oração esta semana?']
 }});

/* ===================== Êx 29 ===================== */
CAPS.push({...ERA, id:'ex-35', title:'Êxodo 29: a consagração dos sacerdotes', ref:'Êx 29',
 scenes:[
  {place:'Lavados, vestidos e ungidos', ref:'Êx 29:1-9', bg:'tabernaculo', cue:'alianca', flags:{gente:[{...MOI, x:120},{...ARAO, x:190},...FILHOS]},
   hot:[{n:'uncao',x:200,y:230,label:'O azeite da unção'}], beats:[
    {who:'O Senhor', t:'Então, farás chegar Arão e seus filhos à porta da tenda da congregação e os lavarás com água.', ref:'Êx 29:4'},
    {nar:'Moisés vestiria Arão com as vestes santas; e tomaria o azeite da unção, e o derramaria sobre a sua cabeça, e o ungiria.', ref:'Êx 29:5-7'},
    {game:'lacuna', w:'unção', ops:['festa','guerra']},
    {game:'ordem', prompt:'Ponha a consagração em ordem.', items:['Lavados com água à porta da tenda','Vestidos com as vestes santas','Ungidos com azeite','Sacrifícios oferecidos','Sangue na orelha, no polegar e no pé'], ref:'Êx 29:4-20', done:'Purificados, vestidos, ungidos e marcados pelo sangue: inteiros para Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A orelha, a mão e o pé', ref:'Êx 29:10-37', bg:'tabernaculo', cue:'luto', flags:{fogo:true, gente:[{...ARAO, x:160},...FILHOS]},
   hot:[{n:'orelha-mao-pe',x:200,y:240,label:'O sangue sobre a orelha, a mão e o pé'}], beats:[
    {nar:'Arão e seus filhos poriam as mãos sobre a cabeça do novilho e dos carneiros, que seriam sacrificados por eles.', ref:'Êx 29:10,15,19'},
    {nar:'Moisés tomaria do sangue do carneiro e o poria sobre a ponta da orelha direita de Arão e de seus filhos, e sobre o dedo polegar da sua mão direita, e sobre o dedo polegar do seu pé direito.', ref:'Êx 29:20'},
    {game:'lacuna', w:'orelha', ops:['testa','boca']},
    {game:'classificar', prompt:'O que o sangue em cada lugar consagrava?', cats:['Ouvir','Fazer','Andar'], ref:'Êx 29:20', done:'O que o sacerdote ouvia, o que fazia e por onde andava: tudo pertencia a Deus.', items:[
      {t:'A ponta da orelha direita', c:'Ouvir', ref:'Êx 29:20'},
      {t:'O polegar da mão direita', c:'Fazer', ref:'Êx 29:20'},
      {t:'O polegar do pé direito', c:'Andar', ref:'Êx 29:20'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Habitarei no meio deles', ref:'Êx 29:38-46', bg:'tabernaculo', cue:'abraao', flags:{fogo:true, gloria:true, gente:[{...ARAO, x:150},...HEB.map((h,i) => ({...h, x:230 + i*55}))]},
   hot:[{n:'continuo',x:300,y:240,label:'Pela manhã e à tarde'},{n:'habitarei',x:120,y:300,label:'E lhes serei por Deus'}], beats:[
    {who:'O Senhor', t:'Isto, pois, é o que oferecerás sobre o altar: dois cordeiros de um ano cada dia, continuamente. Um cordeiro oferecerás pela manhã e o outro cordeiro oferecerás à tarde.', ref:'Êx 29:38-39'},
    {game:'lacuna', w:'manhã', ops:['meia-noite','sábado']},
    {who:'O Senhor', t:'E habitarei no meio dos filhos de Israel e lhes serei por Deus. E saberão que eu sou o Senhor, seu Deus, que os tirou da terra do Egito, para habitar no meio deles.', ref:'Êx 29:45-46'},
    {game:'texto', q:'Por que Deus tirou Israel do Egito, segundo Êxodo 29:46?', ops:['Para habitar no meio deles','Para que ficassem ricos','Para castigar Faraó, e só'], ref:'Êx 29:46', tip:'O alvo do êxodo.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2},
    {game:'versiculo', v:'E habitarei no meio dos filhos de Israel e lhes serei por Deus', ref:'Êx 29:45'}
  ]}
 ],
 notes:{
  uncao:{tipo:'teo', t:'O azeite da unção', p:['A consagração começava à porta da tenda: Arão e seus filhos eram lavados com água, vestidos e ungidos com azeite (Êx 29:4-9). A cerimônia durava sete dias (Êx 29:35), e Levítico 8 conta como Moisés a fez.','"Ungido" em hebraico é Messias, e em grego, Cristo. O Salmo 133 lembra o azeite que desceu pela barba de Arão. Jesus foi ungido não com azeite, mas com o Espírito Santo (At 10:38). E os crentes, diz João, têm a unção do Santo (1Jo 2:20).'], src:'Êx 29:1-9,35; Lv 8; Sl 133:2; At 10:38; 1Jo 2:20,27.'},
  'orelha-mao-pe':{tipo:'teo', t:'O sangue sobre a orelha, a mão e o pé', p:['Depois dos sacrifícios, Moisés punha sangue na ponta da orelha direita, no polegar da mão direita e no polegar do pé direito dos sacerdotes (Êx 29:20). Matthew Henry explica que o sangue foi posto nas extremidades do corpo para mostrar que tudo era tomado para Deus, sem excluir a ponta da orelha e o dedo do pé.','A expressão hebraica para consagrar é "encher a mão" (Êx 29:9): o sacerdote recebia nas mãos as porções do sacrifício para oferecer. Paulo pede: apresenteis os vossos corpos em sacrifício vivo, santo e agradável a Deus (Rm 12:1).'], src:'Êx 29:9-21; Lv 8:22-24; 14:14; Rm 12:1; Matthew Henry, Comentário sobre Êxodo 29.'},
  continuo:{tipo:'teo', t:'Pela manhã e à tarde', p:['Todos os dias, um cordeiro pela manhã e outro à tarde, continuamente (Êx 29:38-42). O dia de Israel começava e terminava com um sacrifício. Henry diz que isso figurava a intercessão contínua que Cristo vive para fazer pela igreja.','E aplica à oração: a hora da oração deve ser mantida tão fielmente quanto a hora da refeição; quem não persevera diante do trono da graça deixa a própria alma com fome. Na hora do sacrifício da tarde, Pedro e João subiam ao templo para orar (At 3:1).'], src:'Êx 29:38-42; Nm 28:3-8; Sl 141:2; Dn 9:21; At 3:1; Hb 7:25; Matthew Henry, Comentário sobre Êxodo 29.'},
  habitarei:{tipo:'teo', t:'E lhes serei por Deus', p:['O capítulo termina com o centro de tudo: habitarei no meio dos filhos de Israel e lhes serei por Deus (Êx 29:45). E Deus diz por que tirou o povo do Egito: para habitar no meio deles (Êx 29:46). O êxodo não era só sair; era chegar a Deus.','Paulo aplica à igreja: vós sois o templo do Deus vivente, como Deus disse: neles habitarei e entre eles andarei (2Co 6:16). E o Apocalipse fecha a história: eis aqui o tabernáculo de Deus com os homens (Ap 21:3).'], src:'Êx 6:7; 19:4; 25:8; 29:42-46; 2Co 6:16; Ap 21:3.'}
 },
 endTitle:'Para habitar no meio deles', endText:'Deus explicou como consagrar Arão e seus filhos: lavá-los com água, vesti-los com as vestes santas, ungi-los com azeite e oferecer sacrifícios por eles. O sangue seria posto na orelha, no polegar da mão e no polegar do pé direito. Todos os dias, um cordeiro pela manhã e outro à tarde. E Deus prometeu: habitarei no meio dos filhos de Israel e lhes serei por Deus.',
 events:[['Lavados à porta da tenda','Êx 29:4'],['Ungidos com azeite','Êx 29:7'],['Sangue na orelha, mão e pé','Êx 29:20'],['Sete dias de consagração','Êx 29:35'],['Um cordeiro de manhã e outro à tarde','Êx 29:38-39'],['Habitarei no meio deles','Êx 29:45']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Como Deus ungiu a Jesus de Nazaré com o Espírito Santo e com virtude.','At 10:38'],['Rogo-vos, pois, irmãos... que apresenteis o vosso corpo em sacrifício vivo, santo e agradável a Deus.','Rm 12:1'],['Vós sois o templo do Deus vivente, como Deus disse: Neles habitarei e entre eles andarei.','2Co 6:16']]},
 promessa:{t:'Habitarei no meio deles e lhes serei por Deus', ref:'Êx 29:45-46; 2Co 6:16'},
 versiculo:{v:'E habitarei no meio dos filhos de Israel e lhes serei por Deus', ref:'Êx 29:45'},
 conversa:['O que se fazia com Arão antes de vesti-lo? (Êx 29:4)','Onde o sangue era posto nos sacerdotes? (Êx 29:20)','Quantos cordeiros eram oferecidos por dia, e quando? (Êx 29:38-39)'],
 read:'Leiam Êxodo 29:38-46 e Romanos 12:1. Perguntem: o que significa ser consagrado por inteiro a Deus?',
 estudo:{
  leitura:'Êxodo 29; Levítico 8; Salmo 141:2; Romanos 12:1-2; Hebreus 10:11-14',
  interpretar:[
   {q:'O que o sangue na orelha, na mão e no pé significava?',
    ops:['Que o sacerdote inteiro, no ouvir, no fazer e no andar, pertencia a Deus','Que o sacerdote tinha sido ferido e curado antes de começar o seu serviço','Que o sacerdote já não podia mais pecar por ouvir, fazer ou andar'],
    com:'Henry diz que o sangue nas extremidades mostrava que tudo era tomado para Deus (Êx 29:20). Ouvir a voz de Deus, fazer a obra de Deus, andar nos caminhos de Deus. Paulo pede o mesmo: apresentai o vosso corpo em sacrifício vivo (Rm 12:1).', refs:'Êx 29:20; Rm 12:1; 6:13'},
   {q:'Por que havia um sacrifício pela manhã e outro à tarde?',
    com:'Para que o povo vivesse cada dia sob a graça do sacrifício e em comunhão com Deus. O Salmo diz: suba a minha oração perante a tua face como incenso, e as minhas mãos levantadas, como o sacrifício da tarde (Sl 141:2). Cristo ofereceu um único sacrifício para sempre (Hb 10:12-14).', refs:'Êx 29:38-42; Sl 141:2; Hb 10:11-14'},
   {q:'Qual era o objetivo final do êxodo, segundo Êxodo 29:46?',
    ops:['Que Deus habitasse no meio do seu povo','Que Israel se tornasse mais forte que o Egito','Que Moisés recebesse a honra de um grande rei'],
    com:'Para habitar no meio deles (Êx 29:46). A libertação tinha um alvo: comunhão. Deus tirou o povo da escravidão para morar com ele.', refs:'Êx 29:45-46; 25:8; Ap 21:3'}
  ],
  comparar:{t:'o sacrifício contínuo', passagens:[
    {ref:'Êx 29:38', t:'Dois cordeiros de um ano cada dia, continuamente.'},
    {ref:'Hb 10:11-12', t:'Todo sacerdote aparece cada dia... mas este, havendo oferecido um único sacrifício pelos pecados, está assentado para sempre à destra de Deus.'},
    {ref:'Rm 12:1', t:'Que apresenteis o vosso corpo em sacrifício vivo, santo e agradável a Deus.'}],
   q:'O que essas passagens mostram?',
   com:'Os sacrifícios diários se repetiam porque não tiravam o pecado de vez. Cristo ofereceu um único sacrifício para sempre. Agora, a nossa vida inteira é a resposta de gratidão.'},
  cristo:'Arão foi lavado, vestido, ungido e marcado pelo sangue para servir a Deus. Jesus é o Sumo Sacerdote ungido com o Espírito (At 10:38), que não precisou de sacrifício por si mesmo, mas ofereceu um único sacrifício por nós, para sempre (Hb 10:12). E por ele Deus cumpre a promessa: habitarei no meio deles e lhes serei por Deus (2Co 6:16).',
  aplicar:['Orelha, mão e pé: o que você ouve, faz e por onde anda pertence a Deus? Em qual dessas áreas você precisa se consagrar de novo?','Como você pode começar e terminar o dia com Deus, como o sacrifício da manhã e da tarde?']
 }});

})();
