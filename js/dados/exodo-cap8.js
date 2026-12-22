/* Êxodo capítulo por capítulo, lote 8: Êx 30 – 33:11. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, ARAO = {id:'arao', nm:'Arão', r:'laE'}, JOSUE = {id:'josue', nm:'Josué', r:'laD'};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Êx 30 ===================== */
CAPS.push({...ERA, id:'ex-36', title:'Êxodo 30: o altar do incenso, a pia e o óleo', ref:'Êx 30',
 scenes:[
  {place:'Incenso contínuo', ref:'Êx 30:1-10', bg:'santuario', cue:'alianca', flags:{incenso:true, incX:200, veu:true, gente:[{...ARAO, x:90}]},
   hot:[{n:'incenso',x:300,y:300,label:'O altar de ouro'}], beats:[
    {nar:'Farás também um altar para queimar o incenso; de madeira de cetim o farás, e o cobrirás de ouro puro. E o porás diante do véu que está diante da arca do Testemunho.', ref:'Êx 30:1-6'},
    {nar:'E Arão queimará sobre ele o incenso das especiarias; cada manhã, quando puser em ordem as lâmpadas, o queimará; e, acendendo as lâmpadas à tarde, o queimará; este será incenso contínuo perante o Senhor.', ref:'Êx 30:7-8'},
    {game:'lacuna', w:'contínuo', ops:['raro','estranho']},
    {game:'texto', q:'Quando Arão queimava o incenso?', ops:['Cada manhã e cada tarde, ao cuidar das lâmpadas','Só uma vez por ano','Só nos sábados'], ref:'Êx 30:7-8', tip:'Junto com o sacrifício contínuo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O resgate e a pia', ref:'Êx 30:11-21', bg:'santuario', cue:'sonho', flags:{pia:true, piaX:220, gente:[{...MOI, x:100},{...ARAO, x:310}]},
   hot:[{n:'meio-siclo',x:140,y:240,label:'Meio siclo por alma'},{n:'pia',x:240,y:310,label:'Lavarão as mãos e os pés'}], beats:[
    {who:'O Senhor', t:'Quando fizeres a contagem dos filhos de Israel, cada um dará ao Senhor o resgate da sua alma. O rico não aumentará, e o pobre não diminuirá da metade do siclo.', ref:'Êx 30:12,15'},
    {game:'lacuna', w:'resgate', ops:['tributo','presente']},
    {nar:'Farás também uma pia de cobre com a sua base de cobre, para lavar; e a porás entre a tenda da congregação e o altar; e deitarás água nela. E Arão e seus filhos nela lavarão as suas mãos e os seus pés.', ref:'Êx 30:18-19'},
    {game:'texto', q:'Quanto o rico e o pobre pagavam pelo resgate?', ops:['O mesmo: meio siclo','O rico mais, o pobre menos','Só o rico pagava'], ref:'Êx 30:15', tip:'Toda alma vale o mesmo diante de Deus.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'O azeite da santa unção', ref:'Êx 30:22-38', bg:'santuario', cue:'abraao', flags:{oleo:true, oleoX:200, incenso:true, incX:300, gente:[{...MOI, x:100}]},
   hot:[{n:'uncao-santa',x:200,y:250,label:'Santo será para o Senhor'}], beats:[
    {nar:'Das especiarias mais finas, mirra, canela, cálamo e cássia, com azeite de oliveira, Moisés faria o azeite da santa unção, para ungir a tenda, a arca, os utensílios e os sacerdotes.', ref:'Êx 30:23-30'},
    {nar:'O incenso também seria de especiarias, salgado, limpo e santo; e não fariam outro igual para si: santo será para o Senhor.', ref:'Êx 30:34-37'},
    {game:'lacuna', w:'santo', ops:['barato','comum']},
    {game:'classificar', prompt:'Para que servia cada coisa?', cats:['Purificar','Interceder','Consagrar','Resgatar'], ref:'Êx 30', done:'Pia, incenso, óleo e resgate: tudo preparava um povo pecador para viver perto de um Deus santo.', items:[
      {t:'A pia de cobre', c:'Purificar', ref:'Êx 30:18-21'},
      {t:'O incenso de manhã e à tarde', c:'Interceder', ref:'Êx 30:7-8'},
      {t:'O azeite da santa unção', c:'Consagrar', ref:'Êx 30:30'},
      {t:'O meio siclo de cada homem', c:'Resgatar', ref:'Êx 30:12'}]},
    {game:'ordem', prompt:'Ponha os temas do capítulo em ordem.', items:['O altar do incenso','O resgate de meio siclo','A pia de cobre','O azeite da unção','O incenso santo'], ref:'Êx 30', done:'As últimas peças do santuário: oração, resgate, purificação e consagração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Este será incenso contínuo perante o Senhor', ref:'Êx 30:8'}
  ]}
 ],
 notes:{
  incenso:{tipo:'teo', t:'O altar de ouro', p:['O altar do incenso era pequeno, de cerca de 45 cm de lado e 90 cm de altura, coberto de ouro, e ficava diante do véu (Êx 30:1-6). De manhã e à tarde, junto com o sacrifício contínuo, subia o incenso (Êx 30:7-8). Nada mais se oferecia ali (Êx 30:9).','O Salmo liga incenso e oração: suba a minha oração perante a tua face como incenso (Sl 141:2). Matthew Henry diz que o altar de cobre no pátio era figura de Cristo morrendo na terra, e o altar de ouro no santuário, figura de Cristo intercedendo no céu. Zacarias estava queimando incenso quando o anjo lhe apareceu (Lc 1:9-11).'], src:'Êx 30:1-10; Sl 141:2; Lc 1:8-11; Ap 5:8; 8:3-4; Hb 7:25; Matthew Henry, Comentário sobre Êxodo 30.'},
  'meio-siclo':{tipo:'teo', t:'Meio siclo por alma', p:['Em cada censo, todo homem pagava meio siclo como resgate da sua alma (Êx 30:12-13). O rico não dava mais, nem o pobre menos (Êx 30:15). A prata foi usada para as bases do tabernáculo (Êx 38:25-27).','Henry diz que, nas outras ofertas, cada um dava conforme podia; mas este, que era o resgate da alma, devia ser igual para todos: as almas têm o mesmo valor, correm o mesmo perigo e todas precisam igualmente de resgate. Pedro diz: não fostes resgatados com coisas corruptíveis, como prata ou ouro, mas com o precioso sangue de Cristo (1Pe 1:18-19).'], src:'Êx 30:11-16; 38:25-28; Mt 17:24-27; Rm 3:22-23; 1Pe 1:18-19; Matthew Henry, Comentário sobre Êxodo 30.'},
  pia:{tipo:'hist', t:'Lavarão as mãos e os pés', p:['Entre o altar e a tenda ficava a pia de cobre, cheia de água (Êx 30:18). Os sacerdotes lavavam mãos e pés cada vez que entravam na tenda ou se aproximavam do altar, para que não morressem (Êx 30:19-21). Foi feita com os espelhos de cobre das mulheres que serviam à porta da tenda (Êx 38:8).','Henry diz que a pia nos ensina a buscar a Deus todos os dias, a renovar todos os dias o arrependimento e a olhar para o sangue de Cristo, porque em muitas coisas tropeçamos todos os dias. Jesus lavou os pés dos discípulos e disse: aquele que está lavado não necessita de lavar senão os pés (Jo 13:10).'], src:'Êx 30:17-21; 38:8; 40:30-32; Jo 13:5-10; Tt 3:5; Hb 10:22; Matthew Henry, Comentário sobre Êxodo 30.'},
  'uncao-santa':{tipo:'teo', t:'Santo será para o Senhor', p:['O azeite da unção era feito de mirra, canela, cálamo, cássia e azeite (Êx 30:23-25). Com ele se ungiam a tenda, a arca, todos os utensílios e os sacerdotes (Êx 30:26-30). Ninguém podia fazer igual para uso próprio (Êx 30:32-33). O mesmo valia para o incenso (Êx 30:37-38).','O que é de Deus não se usa para o próprio prazer. Henry adverte que é grande afronta a Deus brincar com as coisas sagradas. O azeite aponta para o Espírito Santo, com quem Jesus foi ungido (Lc 4:18) e de quem os crentes recebem a unção (2Co 1:21-22).'], src:'Êx 30:22-38; Sl 133:2; Lc 4:18; 2Co 1:21-22; 1Jo 2:20; Matthew Henry, Comentário sobre Êxodo 30.'}
 },
 endTitle:'Incenso contínuo', endText:'Deus mandou fazer um altar de ouro para o incenso, diante do véu, onde Arão queimaria incenso de manhã e à tarde. Cada homem contado daria meio siclo como resgate da sua alma, o rico e o pobre igualmente. Uma pia de cobre ficaria entre o altar e a tenda, para os sacerdotes lavarem mãos e pés. E Moisés faria o azeite da santa unção e o incenso santo.',
 events:[['O altar do incenso','Êx 30:1'],['Incenso de manhã e à tarde','Êx 30:7-8'],['Meio siclo de resgate','Êx 30:12-15'],['A pia de cobre','Êx 30:18'],['O azeite da santa unção','Êx 30:25'],['O incenso santo','Êx 30:35']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E outro anjo veio e pôs-se junto ao altar, tendo um incensário de ouro; e foi-lhe dado muito incenso, para o pôr com as orações de todos os santos.','Ap 8:3'],['Não fostes resgatados com coisas corruptíveis, como prata ou ouro... mas com o precioso sangue de Cristo.','1Pe 1:18-19'],['Aquele que está lavado não necessita de lavar senão os pés.','Jo 13:10']]},
 promessa:{t:'As orações do povo sobem diante de Deus', ref:'Êx 30:8; Sl 141:2; Ap 8:3-4'},
 versiculo:{v:'Este será incenso contínuo perante o Senhor', ref:'Êx 30:8'},
 conversa:['Onde ficava o altar do incenso? (Êx 30:6)','Por que o rico e o pobre davam o mesmo resgate? (Êx 30:15)','O que os sacerdotes faziam na pia de cobre? (Êx 30:19)'],
 read:'Leiam Êxodo 30:1-10 e Apocalipse 8:3-4. Perguntem: o que acontece com as nossas orações?',
 estudo:{
  leitura:'Êxodo 30; Salmo 141:1-2; João 13:3-10; Hebreus 7:24-25; 1 Pedro 1:18-19; Apocalipse 8:3-4',
  interpretar:[
   {q:'O que o incenso de manhã e à tarde representava?',
    ops:['As orações que sobem continuamente a Deus','A comida que o povo oferecia a Deus','O perfume que enfeitava o sacerdote'],
    com:'Suba a minha oração perante a tua face como incenso (Sl 141:2). No Apocalipse, o incenso sobe com as orações dos santos (Ap 8:3-4). E Cristo, junto ao Pai, intercede por nós sempre (Hb 7:25).', refs:'Êx 30:7-8; Sl 141:2; Ap 8:3-4; Hb 7:25'},
   {q:'Por que o resgate era o mesmo para ricos e pobres?',
    com:'Porque toda alma tem o mesmo valor e a mesma necessidade diante de Deus. O rico não podia comprar mais salvação, nem o pobre ficava de fora. Todos pecaram, e todos são resgatados do mesmo modo (Rm 3:22-24).', refs:'Êx 30:15; Rm 3:22-24; 1Pe 1:18-19'},
   {q:'Por que os sacerdotes precisavam se lavar toda vez que entravam?',
    ops:['Porque quem serve a um Deus santo precisa estar purificado sempre','Porque a poeira do deserto estragaria os panos bordados do santuário','Porque a água da pia tinha poder para apagar qualquer pecado'],
    com:'Lavar-se-ão com água, para que não morram (Êx 30:20). Mesmo consagrados, precisavam se lavar de novo. Jesus disse a Pedro: quem está lavado precisa lavar só os pés (Jo 13:10): já somos limpos em Cristo, mas confessamos as quedas de cada dia (1Jo 1:9).', refs:'Êx 30:19-21; Jo 13:10; 1Jo 1:9'}
  ],
  comparar:{t:'o incenso', passagens:[
    {ref:'Êx 30:8', t:'Este será incenso contínuo perante o Senhor.'},
    {ref:'Sl 141:2', t:'Suba a minha oração perante a tua face como incenso.'},
    {ref:'Ap 8:4', t:'E o fumo do incenso subiu com as orações dos santos desde a mão do anjo até diante de Deus.'}],
   q:'O que essas passagens mostram?',
   com:'O incenso no santuário era figura da oração. Do tabernáculo ao céu, as orações do povo de Deus sobem como perfume diante dele.'},
  cristo:'O altar de cobre no pátio mostrava Cristo morrendo pelos pecados; o altar de ouro diante do véu mostra Cristo intercedendo no céu. Ele vive sempre para interceder por nós (Hb 7:25), e por ele as nossas orações sobem como incenso. Fomos resgatados, ricos e pobres, pelo mesmo preço: o precioso sangue de Cristo (1Pe 1:19).',
  aplicar:['Como você pode fazer da oração um "incenso contínuo", de manhã e à tarde?','O que você precisa "lavar" hoje diante de Deus, em confissão?']
 }});

/* ===================== Êx 31 ===================== */
CAPS.push({...ERA, id:'ex-37', title:'Êxodo 31: Bezalel e o sábado como sinal', ref:'Êx 31',
 scenes:[
  {place:'Chamei por nome a Bezalel', ref:'Êx 31:1-11', bg:'tabernaculo', cue:'alianca', flags:{prata:true, gente:[{...MOI, x:120},{id:'bezalel',nm:'Bezalel',r:'laD',x:200},{id:'aoliabe',nm:'Aoliabe',r:'laB',x:270}]},
   hot:[{n:'bezalel',x:300,y:240,label:'Cheio do Espírito de Deus'}], beats:[
    {who:'O Senhor', t:'Eis que eu tenho chamado por nome a Bezalel, filho de Uri, filho de Hur, da tribo de Judá, e o enchi do Espírito de Deus, de sabedoria, e de entendimento, e de ciência, em todo artifício.', ref:'Êx 31:2-3'},
    {game:'lacuna', w:'Espírito', ops:['ouro','medo']},
    {who:'O Senhor', t:'E eis que eu tenho posto com ele a Aoliabe, da tribo de Dã; e tenho dado sabedoria ao coração de todo aquele que é sábio de coração, para que façam tudo o que te tenho ordenado.', ref:'Êx 31:6'},
    {game:'texto', q:'De que Deus encheu Bezalel?', ops:['Do Espírito de Deus, de sabedoria e entendimento','De riquezas','De força para a guerra'], ref:'Êx 31:3', tip:'É a primeira pessoa na Bíblia descrita assim.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um sinal entre mim e vós', ref:'Êx 31:12-17', bg:'tendas', cue:'sonho', flags:{gente:[{...MOI, x:130},...HEB.map((h,i) => ({...h, x:210 + i*60}))]},
   hot:[{n:'sinal-sabado',x:300,y:240,label:'Que vos santifica'}], beats:[
    {who:'O Senhor', t:'Certamente guardareis meus sábados, porquanto isso é um sinal entre mim e vós nas vossas gerações; para que saibais que eu sou o Senhor, que vos santifica.', ref:'Êx 31:13'},
    {game:'lacuna', w:'sinal', ops:['peso','preço']},
    {nar:'Entre mim e os filhos de Israel será um sinal para sempre; porque em seis dias fez o Senhor os céus e a terra, e ao sétimo dia descansou, e restaurou-se.', ref:'Êx 31:17'},
    {game:'texto', q:'Por que o sábado é lembrado logo depois das ordens da construção?', ops:['Para que nem a obra do santuário passasse por cima do descanso','Porque Bezalel estava cansado','Porque a obra estava atrasada'], ref:'Êx 31:13; 35:2-3', tip:'Até a obra de Deus tinha descanso.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Escritas pelo dedo de Deus', ref:'Êx 31:18', bg:'sinai', cue:'alianca', flags:{nuvem:true, tabuas:true, gente:[{...MOI, x:200}]},
   hot:[{n:'dedo',x:300,y:250,label:'Tábuas de pedra'}], beats:[
    {nar:'E deu a Moisés, quando acabou de falar com ele no monte Sinai, as duas tábuas do Testemunho, tábuas de pedra, escritas pelo dedo de Deus.', ref:'Êx 31:18'},
    {game:'lacuna', w:'dedo', ops:['anjo','servo']},
    {game:'ordem', prompt:'Ponha o capítulo em ordem.', items:['Bezalel chamado por nome','Aoliabe posto com ele','A lista das obras','O sábado como sinal','As tábuas escritas pelo dedo de Deus'], ref:'Êx 31', done:'Os artesãos, o descanso e as tábuas: tudo pronto para a construção. Mas lá embaixo o povo já se desviava.'},
    {game:'classificar', prompt:'Quem fez o quê?', cats:['Bezalel e Aoliabe','O próprio Deus'], ref:'Êx 31', done:'Deus usou mãos humanas cheias do seu Espírito; e a lei, escreveu com o próprio dedo.', items:[
      {t:'Lavrar ouro, prata e cobre', c:'Bezalel e Aoliabe', ref:'Êx 31:4'},
      {t:'Fazer a arca e as vestes', c:'Bezalel e Aoliabe', ref:'Êx 31:7-10'},
      {t:'Encher de sabedoria o coração', c:'O próprio Deus', ref:'Êx 31:3,6'},
      {t:'Escrever as tábuas', c:'O próprio Deus', ref:'Êx 31:18'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Para que saibais que eu sou o Senhor, que vos santifica', ref:'Êx 31:13'}
  ]}
 ],
 notes:{
  bezalel:{tipo:'teo', t:'Cheio do Espírito de Deus', p:['Bezalel, neto de Hur, da tribo de Judá, é o primeiro homem na Bíblia descrito como cheio do Espírito de Deus (Êx 31:3). E o dom era para trabalho manual: lavrar ouro, cortar pedras, entalhar madeira (Êx 31:4-5). Com ele trabalhou Aoliabe, da pequena tribo de Dã (Êx 31:6).','Matthew Henry escreve que o Senhor dá dons diferentes a pessoas diferentes; cada um cuide do seu trabalho, lembrando que toda sabedoria que alguém tenha foi o Senhor que a pôs no coração. O Espírito também capacita para a arte e o ofício, e não só para a pregação.'], src:'Êx 31:1-11; 35:30 – 36:2; 1Cr 2:18-20; 1Co 12:4-11; Matthew Henry, Comentário sobre Êxodo 31.'},
  'sinal-sabado':{tipo:'teo', t:'Que vos santifica', p:['Logo depois das ordens para construir, Deus repetiu: certamente guardareis meus sábados (Êx 31:13). Nem a obra do santuário podia passar por cima do descanso (Êx 35:2-3). O sábado era o sinal da aliança entre Deus e Israel, como o arco-íris foi para Noé e a circuncisão para Abraão.','O sábado dizia: eu sou o Senhor que vos santifica (Êx 31:13). Não é o trabalho que santifica, é Deus. Henry diz que o sábado aponta para o descanso na glória que resta para o povo de Deus (Hb 4:9).'], src:'Gn 9:12-17; 17:11; Êx 31:12-17; 35:2-3; Ez 20:12; Hb 4:9-10; Matthew Henry, Comentário sobre Êxodo 31.'},
  dedo:{tipo:'teo', t:'Tábuas de pedra', p:['Depois de quarenta dias, Deus deu a Moisés as duas tábuas, escritas pelo dedo de Deus (Êx 31:18). A lei não era invenção de Moisés.','Henry diz que só Deus pode escrever a sua lei no coração: ele dá um coração de carne e, pelo seu Espírito, que é o dedo de Deus, escreve ali a sua vontade. Paulo diz que os crentes são uma carta escrita não com tinta, mas com o Espírito do Deus vivo; não em tábuas de pedra, mas nas tábuas de carne do coração (2Co 3:3).'], src:'Êx 24:12; 31:18; 32:16; Jr 31:33; Ez 36:26-27; 2Co 3:3; Matthew Henry, Comentário sobre Êxodo 31.'}
 },
 endTitle:'Escritas pelo dedo de Deus', endText:'Deus chamou Bezalel por nome e o encheu do Espírito de Deus, de sabedoria e de habilidade, e pôs com ele Aoliabe e outros sábios de coração. Lembrou que os seus sábados são um sinal: eu sou o Senhor que vos santifica. E deu a Moisés as duas tábuas de pedra, escritas pelo dedo de Deus.',
 events:[['Bezalel chamado por nome','Êx 31:2'],['Cheio do Espírito de Deus','Êx 31:3'],['Aoliabe com ele','Êx 31:6'],['O sábado como sinal','Êx 31:13'],['Em seis dias fez o Senhor','Êx 31:17'],['As tábuas de pedra','Êx 31:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ora, há diversidade de dons, mas o Espírito é o mesmo.','1Co 12:4'],['Escrita não com tinta, mas com o Espírito do Deus vivo, não em tábuas de pedra, mas nas tábuas de carne do coração.','2Co 3:3'],['Portanto, resta ainda um repouso para o povo de Deus.','Hb 4:9']]},
 promessa:{t:'Deus enche do seu Espírito os que chama para a sua obra', ref:'Êx 31:3; 1Co 12:4-7'},
 versiculo:{v:'Para que saibais que eu sou o Senhor, que vos santifica', ref:'Êx 31:13'},
 conversa:['De que Deus encheu Bezalel? (Êx 31:3)','Por que o sábado é chamado de "sinal"? (Êx 31:13)','Com que foram escritas as tábuas? (Êx 31:18)'],
 read:'Leiam Êxodo 31 e 2 Coríntios 3:2-3. Perguntem: onde Deus escreve a sua lei hoje?',
 estudo:{
  leitura:'Êxodo 31; Ezequiel 36:26-27; 1 Coríntios 12:4-11; 2 Coríntios 3:2-6; Hebreus 4:9-11',
  interpretar:[
   {q:'O que o chamado de Bezalel ensina sobre os dons?',
    ops:['Que o Espírito de Deus também capacita para trabalhos práticos e artísticos','Que os artesãos valem mais do que os sacerdotes diante de Deus','Que só quem trabalha com ouro pode receber o Espírito de Deus'],
    com:'Enchi-o do Espírito de Deus... para lavrar ouro, prata e cobre (Êx 31:3-4). O trabalho de mãos, feito para Deus, é serviço sagrado. Há diversidade de dons, mas o Espírito é o mesmo (1Co 12:4).', refs:'Êx 31:1-6; 1Co 12:4-7; Cl 3:23'},
   {q:'Por que o sábado é lembrado justo depois das instruções da obra?',
    com:'Para que nem a construção do santuário fosse desculpa para não descansar (Êx 35:2-3). A obra de Deus não é feita às pressas, passando por cima do que ele mandou. E o sábado lembra que é Deus quem santifica, não o nosso esforço (Êx 31:13).', refs:'Êx 31:12-17; 35:1-3; Sl 127:1-2'},
   {q:'O que significa a lei "escrita pelo dedo de Deus"?',
    ops:['Que a lei vem do próprio Deus, não de Moisés','Que a lei foi copiada das leis do rei do Egito','Que a lei só podia ser lida pelos sacerdotes'],
    com:'A lei vem do próprio Deus (Êx 31:18; 32:16). E na nova aliança, Deus escreve a lei no coração pelo seu Espírito (Jr 31:33; 2Co 3:3).', refs:'Êx 31:18; 32:16; Jr 31:33; 2Co 3:3'}
  ],
  comparar:{t:'o dedo de Deus', passagens:[
    {ref:'Êx 31:18', t:'Tábuas de pedra, escritas pelo dedo de Deus.'},
    {ref:'Jr 31:33', t:'Porei a minha lei no seu interior e a escreverei no seu coração.'},
    {ref:'2Co 3:3', t:'Não em tábuas de pedra, mas nas tábuas de carne do coração.'}],
   q:'O que essas passagens mostram?',
   com:'Deus escreveu a lei em pedra no Sinai. Na nova aliança, pelo Espírito, ele a escreve no coração do seu povo.'},
  cristo:'Deus encheu Bezalel do seu Espírito para construir o tabernáculo. Jesus, cheio do Espírito, edifica o verdadeiro templo, a sua igreja (Mt 16:18; Ef 2:21-22). Ele é o Senhor do sábado e dá o descanso que o sábado anunciava (Mt 11:28; Hb 4:9). E pelo Espírito escreve a lei de Deus não em pedra, mas no coração (2Co 3:3).',
  aplicar:['Que dom Deus colocou em suas mãos? Como você pode usá-lo para a obra dele?','Você tem deixado o trabalho, até o trabalho na igreja, tomar o lugar do descanso com Deus?']
 }});

/* ===================== Êx 32:1-29 ===================== */
CAPS.push({...ERA, id:'ex-38', title:'Êxodo 32: o bezerro de ouro', ref:'Êx 32:1-29',
 scenes:[
  {place:'Faze-nos deuses', ref:'Êx 32:1-6', bg:'sinai', cue:'luto', flags:{bezerro:true, gente:[{...ARAO, x:130},...HEB.map((h,i) => ({...h, x:230 + i*55}))]},
   hot:[{n:'bezerro',x:210,y:300,label:'Estes são teus deuses?'}], beats:[
    {nar:'Vendo o povo que Moisés tardava em descer do monte, ajuntou-se o povo a Arão.', ref:'Êx 32:1'},
    {who:'O povo', t:'Levanta-te, faze-nos deuses que vão adiante de nós; porque, quanto a este Moisés, não sabemos o que lhe sucedeu.', ref:'Êx 32:1'},
    {set:{bezerro:true}, nar:'Arão tomou o ouro das suas mãos, e formou-o com um buril, e fez dele um bezerro de fundição. Então disseram: Estes são teus deuses, ó Israel, que te tiraram da terra do Egito.', ref:'Êx 32:4'},
    {game:'lacuna', w:'bezerro', ops:['altar','carro']},
    {nar:'Arão edificou um altar diante dele e disse: Amanhã será festa ao Senhor. E o povo assentou-se a comer e a beber; depois, levantou-se a folgar.', ref:'Êx 32:5-6'},
    {game:'texto', q:'Por que o povo pediu deuses a Arão?', ops:['Porque Moisés tardava em descer do monte','Porque Arão ofereceu','Porque Deus mandou'], ref:'Êx 32:1', tip:'A demora virou impaciência.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Lembra-te de Abraão', ref:'Êx 32:7-14', bg:'sinai', cue:'sonho', flags:{nuvem:true, tabuas:true, gente:[{...MOI, x:200}]},
   hot:[{n:'intercessao',x:300,y:250,label:'Moisés intercede'}], beats:[
    {who:'O Senhor', t:'Vai, desce; porque o teu povo, que fizeste subir do Egito, se tem corrompido. Agora, pois, deixa-me, que o meu furor se acenda contra eles e os consuma; e eu te farei a ti grande povo.', ref:'Êx 32:7,10'},
    {who:'Moisés', t:'Ó Senhor, por que se acende o teu furor contra o teu povo, que tu tiraste da terra do Egito com grande força? Lembra-te de Abraão, de Isaque e de Israel, os teus servos.', ref:'Êx 32:11,13'},
    {game:'lacuna', w:'Abraão', ops:['Faraó','Jetro']},
    {nar:'Então, o Senhor arrependeu-se do mal que dissera que havia de fazer ao seu povo.', ref:'Êx 32:14'},
    {game:'texto', q:'Em que Moisés se apoiou para interceder?', ops:['Na promessa de Deus a Abraão, Isaque e Israel','Na bondade do povo','No ouro que o povo deu'], ref:'Êx 32:13', tip:'Ele lembrou a Deus o que Deus prometeu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'As tábuas quebradas', ref:'Êx 32:15-29', bg:'sinai', cue:'luto', flags:{bezerro:true, quebradas:true, gente:[{...JOSUE, x:120},{...MOI, x:180},{...ARAO, x:280}]},
   hot:[{n:'quebradas',x:200,y:300,label:'As tábuas no chão'},{n:'quem-do-senhor',x:320,y:230,label:'Quem é do Senhor?'}], beats:[
    {nar:'Chegando ao arraial, Moisés viu o bezerro e as danças; e acendeu-se o seu furor, e arremessou as tábuas das suas mãos e quebrou-as ao pé do monte.', ref:'Êx 32:19'},
    {game:'lacuna', w:'tábuas', ops:['pedras','varas']},
    {nar:'E tomou o bezerro que tinham feito, e o queimou no fogo, moendo-o até que se tornou em pó; e o espargiu sobre as águas e deu-o a beber aos filhos de Israel.', ref:'Êx 32:20'},
    {who:'Moisés', t:'Que te tem feito este povo, que sobre ele trouxeste tamanho pecado?', ref:'Êx 32:21'},
    {who:'Arão', t:'Eles me deram o ouro, e eu o lancei no fogo, e saiu este bezerro.', ref:'Êx 32:24'},
    {who:'Moisés', t:'Quem é do Senhor, venha a mim.', ref:'Êx 32:26'},
    {game:'quem', ops:['O povo','O Senhor','Moisés','Arão'], ref:'Êx 32', done:'O povo pediu ídolos, Arão deu desculpas, Deus anunciou juízo, e Moisés intercedeu e chamou o povo de volta.', items:[
      {t:'Faze-nos deuses que vão adiante de nós.', who:'O povo', ref:'Êx 32:1'},
      {t:'O teu povo se tem corrompido.', who:'O Senhor', ref:'Êx 32:7'},
      {t:'Lembra-te de Abraão, de Isaque e de Israel.', who:'Moisés', ref:'Êx 32:13'},
      {t:'Lancei-o no fogo, e saiu este bezerro.', who:'Arão', ref:'Êx 32:24'}]},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['O povo pede deuses','Arão faz o bezerro','Deus manda Moisés descer','Moisés intercede','Moisés quebra as tábuas','O bezerro moído em pó','Quem é do Senhor, venha a mim'], ref:'Êx 32:1-26', done:'Enquanto Deus dava a lei no monte, o povo a quebrava no vale.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2},
    {game:'versiculo', v:'Quem é do Senhor, venha a mim', ref:'Êx 32:26'}
  ]}
 ],
 notes:{
  bezerro:{tipo:'teo', t:'Estes são teus deuses?', p:['Quarenta dias depois de ouvir "não farás imagem" e de prometer "tudo faremos" (Êx 20:4; 24:7), o povo pediu deuses visíveis. Arão fez um bezerro com o ouro trazido do Egito, e ainda anunciou uma "festa ao Senhor" (Êx 32:4-5). Era tentar adorar o Senhor do jeito dos egípcios, com uma imagem.','O Salmo resume com tristeza: converteram a sua glória na figura de um boi que come erva; esqueceram-se de Deus, seu Salvador (Sl 106:19-21). Paulo diz que os homens mudaram a glória do Deus incorruptível em semelhança da imagem de animais (Rm 1:23).'], src:'Êx 20:4; 24:7; 32:1-6; Sl 106:19-23; At 7:39-41; Rm 1:23; 1Co 10:7.'},
  intercessao:{tipo:'teo', t:'Moisés intercede', p:['Deus disse: deixa-me, para que o meu furor os consuma; e eu te farei a ti grande povo (Êx 32:10). Moisés recusou a oferta. Lembrou a Deus que o povo era dele, que ele o tirou do Egito, que os egípcios zombariam, e que Deus jurara a Abraão, Isaque e Israel (Êx 32:11-13).','Matthew Henry observa que Deus chamou o povo de "teu povo" ao falar com Moisés, mas Moisés devolveu: "o teu povo, que tu tiraste". E o Senhor se arrependeu do mal que dissera (Êx 32:14): não que Deus mude de ideia como nós, mas que a intercessão foi o meio que ele usou para mostrar a sua misericórdia.'], src:'Êx 32:7-14; Nm 14:13-20; Sl 106:23; Hb 7:25; Matthew Henry, Comentário sobre Êxodo 32.'},
  quebradas:{tipo:'hist', t:'As tábuas no chão', p:['Henry escreve: que mudança é descer do monte da comunhão com Deus para conviver com um mundo perverso. Ao ver o bezerro e as danças, Moisés quebrou as tábuas ao pé do monte (Êx 32:19): o povo já tinha quebrado a aliança.','Moisés queimou o bezerro, moeu-o em pó, jogou na água e fez o povo beber (Êx 32:20). Henry diz que era para mostrar que um ídolo nada é no mundo, e que o desviado de coração será farto dos seus próprios caminhos. Arão deu a desculpa mais fraca da Bíblia: lancei-o no fogo, e saiu este bezerro (Êx 32:24).'], src:'Êx 32:15-24; Dt 9:15-21; Pv 14:14; 1Co 8:4; Matthew Henry, Comentário sobre Êxodo 32.'},
  'quem-do-senhor':{tipo:'teo', t:'Quem é do Senhor?', p:['Moisés ficou à porta do arraial e chamou: quem é do Senhor, venha a mim (Êx 32:26). Os filhos de Levi se ajuntaram a ele, e executaram o juízo sobre os culpados, mesmo parentes (Êx 32:27-29). Por essa lealdade, Levi foi separado para servir no santuário (Nm 3:12; Dt 33:8-9).','A pergunta continua: Josué faria outra parecida (Js 24:15), e Elias também (1Rs 18:21). Jesus disse: quem não é comigo é contra mim (Mt 12:30).'], src:'Êx 32:25-29; Nm 3:12; Dt 33:8-10; Js 24:15; 1Rs 18:21; Mt 12:30.'}
 },
 endTitle:'Quem é do Senhor?', endText:'Como Moisés tardava no monte, o povo pediu deuses a Arão, e ele fez um bezerro de ouro: estes são teus deuses, ó Israel. Deus mandou Moisés descer e disse que consumiria o povo; Moisés intercedeu, lembrando Abraão, Isaque e Israel. Ao ver o bezerro, Moisés quebrou as tábuas, moeu o ídolo em pó e chamou: quem é do Senhor, venha a mim. Os levitas se ajuntaram a ele.',
 events:[['Faze-nos deuses','Êx 32:1'],['O bezerro de ouro','Êx 32:4'],['Moisés intercede','Êx 32:11-13'],['As tábuas quebradas','Êx 32:19'],['O bezerro em pó','Êx 32:20'],['Quem é do Senhor?','Êx 32:26']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não vos façais, pois, idólatras, como alguns deles, conforme está escrito: O povo assentou-se a comer e a beber e levantou-se para folgar.','1Co 10:7'],['E naqueles dias fizeram o bezerro, e ofereceram sacrifícios ao ídolo, e se alegraram nas obras das suas mãos.','At 7:41'],['Filhinhos, guardai-vos dos ídolos.','1Jo 5:21']]},
 promessa:{t:'Deus ouve o intercessor e lembra a sua promessa', ref:'Êx 32:13-14; Sl 106:23'},
 versiculo:{v:'Quem é do Senhor, venha a mim', ref:'Êx 32:26'},
 conversa:['Por que o povo pediu deuses a Arão? (Êx 32:1)','Em que Moisés se apoiou para interceder? (Êx 32:13)','O que Moisés fez com o bezerro? (Êx 32:20)'],
 read:'Leiam Êxodo 32:1-14 e 1 Coríntios 10:6-14. Perguntem: quais são os "bezerros de ouro" de hoje?',
 estudo:{
  leitura:'Êxodo 32:1-29; Deuteronômio 9:7-21; Salmo 106:19-23; Atos 7:38-41; 1 Coríntios 10:6-14',
  interpretar:[
   {q:'O povo disse "festa ao Senhor" diante do bezerro. Que pecado era esse?',
    ops:['Adorar o Senhor do jeito proibido, com uma imagem','Adorar um deus do Egito, esquecendo o nome do Senhor','Fazer a festa num dia que não estava no calendário'],
    com:'Arão chamou de "festa ao Senhor" (Êx 32:5), mas era um bezerro. Quebrar o segundo mandamento é querer adorar a Deus do nosso jeito, por imagens. Isso também é idolatria.', refs:'Êx 20:4-5; 32:4-5; Jo 4:24'},
   {q:'Por que Moisés recusou a oferta de Deus de fazer dele um grande povo?',
    com:'Porque amava o povo e a glória de Deus mais do que a própria fama. Ele lembrou a Deus a sua promessa e o seu nome entre as nações (Êx 32:11-13). O verdadeiro intercessor busca o bem do povo e a honra de Deus.', refs:'Êx 32:10-13; Nm 14:13-19; Sl 106:23'},
   {q:'O que a desculpa de Arão mostra?',
    ops:['Como o pecador tenta fugir da responsabilidade','Como o fogo pode criar uma imagem sozinho','Como Arão tentou proteger Moisés do povo'],
    com:'Lancei-o no fogo, e saiu este bezerro (Êx 32:24). Arão culpou o povo e o fogo, como Adão culpou Eva (Gn 3:12). Mas ele mesmo o formou com um buril (Êx 32:4).', refs:'Gn 3:12-13; Êx 32:4,21-24; Pv 28:13'}
  ],
  comparar:{t:'a intercessão', passagens:[
    {ref:'Êx 32:11', t:'Ó Senhor, por que se acende o teu furor contra o teu povo?'},
    {ref:'Sl 106:23', t:'Se Moisés, seu escolhido, se não tivesse posto na brecha perante ele, para desviar o seu furor.'},
    {ref:'Hb 7:25', t:'Vive sempre para interceder por eles.'}],
   q:'O que essas passagens mostram?',
   com:'Moisés se pôs na brecha entre Deus e o povo. Cristo é o intercessor perfeito, que se pôs na brecha uma vez por todas e intercede para sempre.'},
  cristo:'Enquanto Deus dava a lei no monte, o povo a quebrava no vale. Moisés se pôs na brecha e intercedeu. Jesus é o Mediador maior: não só orou pelo povo culpado, mas morreu por ele (Rm 5:8). Ele vive sempre para interceder por nós (Hb 7:25), e por ele Deus lembra a sua promessa e não nos consome.',
  aplicar:['Que "bezerro" disputa o lugar de Deus na sua vida: dinheiro, imagem, prazer, aprovação? Entregue-o a Deus hoje.','Por quem você pode "se pôr na brecha" em oração esta semana?']
 }});

/* ===================== Êx 32:30-35 ===================== */
CAPS.push({...ERA, id:'ex-39', title:'Êxodo 32: risca-me do teu livro', ref:'Êx 32:30-35',
 scenes:[
  {place:'Vós pecastes grande pecado', ref:'Êx 32:30', bg:'arraial', cue:'luto', flags:{gente:[{...MOI, x:150},...HEB.map((h,i) => ({...h, x:230 + i*55}))]},
   hot:[{n:'grande-pecado',x:300,y:240,label:'Porventura farei propiciação'}], beats:[
    {who:'Moisés', t:'Vós pecastes grande pecado; agora, porém, subirei ao Senhor; porventura, farei propiciação por vosso pecado.', ref:'Êx 32:30'},
    {game:'lacuna', w:'propiciação', ops:['festa','guerra']},
    {game:'texto', q:'Como Moisés chamou o que o povo fez?', ops:['Grande pecado','Um pequeno erro','Uma festa ao Senhor'], ref:'Êx 32:30', tip:'Ele não diminuiu o pecado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Perdoa, ou risca-me', ref:'Êx 32:31-32', bg:'sinai', cue:'sonho', flags:{nuvem:true, gente:[{...MOI, x:200}]},
   hot:[{n:'risca-me',x:300,y:250,label:'O livro de Deus'}], beats:[
    {who:'Moisés', t:'Ora, este povo pecou pecado grande, fazendo para si deuses de ouro.', ref:'Êx 32:31'},
    {who:'Moisés', t:'Agora, pois, perdoa o seu pecado; se não, risca-me, peço-te, do teu livro, que tens escrito.', ref:'Êx 32:32'},
    {game:'lacuna', w:'livro', ops:['monte','povo']},
    {game:'texto', q:'O que Moisés pediu se Deus não perdoasse o povo?', ops:['Ser riscado do livro de Deus','Voltar para Midiã','Ser feito rei'], ref:'Êx 32:32', tip:'Ele se ofereceu no lugar do povo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O meu Anjo irá adiante de ti', ref:'Êx 32:33-35', bg:'sinai', cue:'alianca', flags:{gente:[{...MOI, x:200}]},
   hot:[{n:'cada-um',x:300,y:250,label:'Aquele que pecar'}], beats:[
    {who:'O Senhor', t:'Aquele que pecar contra mim, a este riscarei eu do meu livro. Vai, pois, agora, conduze este povo para onde te tenho dito; eis que o meu Anjo irá adiante de ti.', ref:'Êx 32:33-34'},
    {game:'lacuna', w:'Anjo', ops:['exército','servo']},
    {nar:'Assim, feriu o Senhor o povo, por ter feito o bezerro que Arão tinha formado.', ref:'Êx 32:35'},
    {game:'ordem', prompt:'Ponha a intercessão em ordem.', items:['Vós pecastes grande pecado','Subirei ao Senhor','Este povo pecou pecado grande','Perdoa, ou risca-me do teu livro','Aquele que pecar, riscarei','O meu Anjo irá adiante de ti'], ref:'Êx 32:30-34', done:'Moisés ofereceu a si mesmo; Deus não aceitou um homem pecador como resgate, mas deixou o caminho aberto.'},
    {game:'quem', ops:['Moisés','O Senhor'], ref:'Êx 32:30-34', done:'Moisés se ofereceu no lugar do povo. O Senhor respondeu que cada um responde pelo seu pecado, mas que o povo seguiria viagem.', items:[
      {t:'Porventura farei propiciação por vosso pecado.', who:'Moisés', ref:'Êx 32:30'},
      {t:'Risca-me, peço-te, do teu livro.', who:'Moisés', ref:'Êx 32:32'},
      {t:'Aquele que pecar contra mim, a este riscarei.', who:'O Senhor', ref:'Êx 32:33'},
      {t:'Eis que o meu Anjo irá adiante de ti.', who:'O Senhor', ref:'Êx 32:34'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Agora, pois, perdoa o seu pecado', ref:'Êx 32:32'}
  ]}
 ],
 notes:{
  'grande-pecado':{tipo:'teo', t:'Porventura farei propiciação', p:['No dia seguinte, Moisés não diminuiu o pecado: vós pecastes grande pecado (Êx 32:30). Henry diz que o trabalho dos ministros é mostrar ao povo a grandeza dos seus pecados, e que o grande mal do pecado aparece no preço do perdão.','Mas Moisés também não desistiu: subirei ao Senhor; porventura farei propiciação (Êx 32:30). "Porventura": ele não tinha certeza. Não levava sangue nem sacrifício, só a si mesmo.'], src:'Êx 32:30; Is 59:2; 1Jo 1:8-9; Matthew Henry, Comentário sobre Êxodo 32.'},
  'risca-me':{tipo:'teo', t:'O livro de Deus', p:['O livro que Deus escreveu é o registro dos que pertencem a ele, o livro da vida (Sl 69:28; Dn 12:1; Ap 20:12). Moisés pediu: perdoa o seu pecado; se não, risca-me (Êx 32:32). Ele estava disposto a perder tudo pelo povo.','Paulo sentiu algo parecido pelos judeus: desejaria eu mesmo ser separado de Cristo, por amor de meus irmãos (Rm 9:3). Mas nem Moisés nem Paulo podiam pagar por outros, porque eram pecadores.'], src:'Êx 32:31-32; Sl 69:28; Dn 12:1; Lc 10:20; Rm 9:1-3; Fp 4:3; Ap 3:5; 20:12-15.'},
  'cada-um':{tipo:'teo', t:'Aquele que pecar', p:['Deus respondeu: aquele que pecar contra mim, a este riscarei eu do meu livro (Êx 32:33). Um homem pecador não podia ser o resgate de outros. Mas Deus mandou seguir viagem e prometeu: o meu Anjo irá adiante de ti (Êx 32:34).','Henry observa que Deus não risca do seu livro senão os que, por desobediência voluntária, perderam a honra de estar escritos nele. E conclui: bom é para nós que o Profeta semelhante a Moisés, mas incomparavelmente mais poderoso e misericordioso, fez expiação pelas nossas almas e agora intercede por nós.'], src:'Êx 32:33-35; Dt 18:15; Ez 18:20; Hb 9:12; Matthew Henry, Comentário sobre Êxodo 32.'}
 },
 endTitle:'Perdoa o seu pecado', endText:'No dia seguinte, Moisés disse ao povo: vós pecastes grande pecado; subirei ao Senhor; porventura farei propiciação. Diante de Deus, confessou o pecado do povo e pediu: perdoa; se não, risca-me do teu livro. Deus respondeu que riscaria quem pecasse contra ele, mas mandou Moisés conduzir o povo, com o seu Anjo adiante. E o povo foi ferido por causa do bezerro.',
 events:[['Vós pecastes grande pecado','Êx 32:30'],['Porventura farei propiciação','Êx 32:30'],['Este povo pecou','Êx 32:31'],['Risca-me do teu livro','Êx 32:32'],['O meu Anjo irá adiante de ti','Êx 32:34'],['O povo ferido','Êx 32:35']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque eu mesmo poderia desejar ser separado de Cristo, por amor de meus irmãos.','Rm 9:3'],['Cristo nos resgatou da maldição da lei, fazendo-se maldição por nós.','Gl 3:13'],['Ele é a propiciação pelos nossos pecados.','1Jo 2:2']]},
 promessa:{t:'Há perdão porque Cristo se ofereceu por nós', ref:'Êx 32:32; 1Jo 2:1-2'},
 versiculo:{v:'Agora, pois, perdoa o seu pecado', ref:'Êx 32:32'},
 conversa:['Como Moisés chamou o pecado do povo? (Êx 32:30)','O que Moisés pediu a Deus? (Êx 32:32)','O que Deus prometeu para a viagem? (Êx 32:34)'],
 read:'Leiam Êxodo 32:30-35 e Gálatas 3:13. Perguntem: o que Moisés quis fazer e o que só Cristo pôde fazer?',
 estudo:{
  leitura:'Êxodo 32:30-35; Romanos 9:1-5; Gálatas 3:13; Hebreus 9:11-14; 1 João 2:1-2',
  interpretar:[
   {q:'Por que Moisés disse "porventura farei propiciação"?',
    ops:['Porque não tinha certeza de que Deus aceitaria a sua intercessão','Porque duvidava de que o povo merecesse mais uma chance dele','Porque ele não sabia ainda qual animal devia oferecer'],
    com:'Moisés não tinha sacrifício que bastasse para tamanho pecado. Subiu sem garantia, só com amor pelo povo. Cristo, ao contrário, entrou no santuário com o seu próprio sangue e obteve uma eterna redenção (Hb 9:12).', refs:'Êx 32:30; Hb 9:11-14'},
   {q:'Por que Deus não aceitou que Moisés fosse riscado no lugar do povo?',
    com:'Porque Moisés também era pecador: não podia pagar pelos outros (Êx 32:33; Ez 18:20). Só alguém sem pecado poderia tomar o lugar dos culpados. Por isso Cristo, o justo, morreu pelos injustos (1Pe 3:18).', refs:'Êx 32:33; Ez 18:20; 2Co 5:21; 1Pe 3:18'},
   {q:'O que Moisés e Paulo têm em comum (Êx 32:32; Rm 9:3)?',
    ops:['Amavam tanto o povo que se ofereceram para perder tudo por ele','Queriam deixar o povo e começar em outro lugar uma nova nação','Pediram a Deus que castigasse logo os culpados no meio do povo'],
    com:'Moisés disse "risca-me", e Paulo desejou ser separado de Cristo por amor dos irmãos (Rm 9:3). Os dois mostram o coração de Cristo, que de fato se fez maldição por nós (Gl 3:13).', refs:'Êx 32:32; Rm 9:3; Gl 3:13'}
  ],
  comparar:{t:'no lugar do povo', passagens:[
    {ref:'Êx 32:32', t:'Perdoa o seu pecado; se não, risca-me, peço-te, do teu livro.'},
    {ref:'Gl 3:13', t:'Cristo nos resgatou da maldição da lei, fazendo-se maldição por nós.'},
    {ref:'1Jo 2:2', t:'Ele é a propiciação pelos nossos pecados.'}],
   q:'O que essas passagens mostram?',
   com:'Moisés quis tomar o lugar do povo, mas não podia. Cristo tomou o nosso lugar de verdade, e por isso há perdão.'},
  cristo:'Moisés se ofereceu para ser riscado do livro de Deus no lugar do povo, mas um pecador não pode pagar por outro. Jesus, sem pecado, fez o que Moisés desejou: foi feito maldição por nós (Gl 3:13) e é a propiciação pelos nossos pecados (1Jo 2:2). Por isso os nomes dos que creem estão escritos no livro da vida do Cordeiro (Ap 21:27).',
  aplicar:['Você costuma chamar o pecado de "grande", como Moisés, ou diminuí-lo? Confesse com sinceridade.','Alegre-se: em Cristo, o seu nome está escrito nos céus (Lc 10:20).']
 }});

/* ===================== Êx 33:1-11 ===================== */
CAPS.push({...ERA, id:'ex-40', title:'Êxodo 33: a tenda fora do arraial', ref:'Êx 33:1-11',
 scenes:[
  {place:'Eu não subirei no meio de ti', ref:'Êx 33:1-6', bg:'arraial', cue:'luto', flags:{gente:[{...MOI, x:130},...HEB.map((h,i) => ({...h, x:210 + i*60}))]},
   hot:[{n:'ma-palavra',x:300,y:240,label:'Nenhum pôs os seus atavios'}], beats:[
    {who:'O Senhor', t:'Vai, sobe daqui, tu e o povo, à terra que jurei a Abraão. Enviarei um anjo adiante de ti. Porque eu não subirei no meio de ti, porquanto és povo obstinado, para que te não consuma eu no caminho.', ref:'Êx 33:1-3'},
    {game:'lacuna', w:'obstinado', ops:['pequeno','cansado']},
    {nar:'E, ouvindo o povo esta má palavra, entristeceu-se, e nenhum pôs sobre si os seus atavios.', ref:'Êx 33:4'},
    {game:'texto', q:'Por que a notícia era uma "má palavra" para o povo?', ops:['Porque Deus disse que não iria no meio deles','Porque perderiam a terra','Porque teriam de voltar ao Egito'], ref:'Êx 33:3-4', tip:'Terra sem a presença de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A tenda da congregação', ref:'Êx 33:7-10', bg:'tendas', cue:'sonho', flags:{gente:[...HEB.map((h,i) => ({...h, x:110 + i*50})),{...MOI, x:250}]},
   hot:[{n:'tenda-fora',x:300,y:240,label:'Fora do arraial'}], beats:[
    {nar:'Moisés tomou a tenda e a estendeu para si fora do arraial, longe do arraial, e chamou-lhe a tenda da congregação; e todo aquele que buscava o Senhor saía à tenda da congregação.', ref:'Êx 33:7'},
    {game:'lacuna', w:'fora', ops:['dentro','acima']},
    {nar:'Entrando Moisés na tenda, a coluna de nuvem descia e se punha à porta da tenda; e todo o povo se levantava e se inclinava, cada um à porta da sua tenda.', ref:'Êx 33:9-10'},
    {game:'texto', q:'Quem ia à tenda fora do arraial?', ops:['Todo aquele que buscava o Senhor','Só os sacerdotes','Só os anciãos'], ref:'Êx 33:7', tip:'Era preciso sair para buscar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Face a face, como a um amigo', ref:'Êx 33:11', bg:'tendas', cue:'alianca', flags:{gente:[{...MOI, x:170},{...JOSUE, x:250}]},
   hot:[{n:'amigo',x:300,y:240,label:'Como qualquer fala com o seu amigo'}], beats:[
    {nar:'E falava o Senhor a Moisés face a face, como qualquer fala com o seu amigo.', ref:'Êx 33:11'},
    {game:'lacuna', w:'amigo', ops:['servo','juiz']},
    {nar:'Depois, tornava Moisés ao arraial; mas o seu servidor, o jovem Josué, filho de Num, nunca se apartava do meio da tenda.', ref:'Êx 33:11'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Deus diz: não subirei no meio de ti','O povo se entristece e tira os enfeites','Moisés arma a tenda fora do arraial','A nuvem desce à porta da tenda','O povo se inclina','Deus fala com Moisés como a um amigo'], ref:'Êx 33:1-11', done:'O povo perdeu os enfeites, mas quem buscava a Deus encontrava-o fora do arraial.'},
    {game:'classificar', prompt:'Quem fazia o quê?', cats:['Moisés','Josué','O povo'], ref:'Êx 33:4-11', done:'O povo adorava de longe; Moisés falava face a face; Josué não saía da tenda.', items:[
      {t:'Armou a tenda fora do arraial', c:'Moisés', ref:'Êx 33:7'},
      {t:'Falava com Deus face a face', c:'Moisés', ref:'Êx 33:11'},
      {t:'Nunca se apartava da tenda', c:'Josué', ref:'Êx 33:11'},
      {t:'Inclinava-se à porta da sua tenda', c:'O povo', ref:'Êx 33:10'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E falava o Senhor a Moisés face a face, como qualquer fala com o seu amigo', ref:'Êx 33:11'}
  ]}
 ],
 notes:{
  'ma-palavra':{tipo:'teo', t:'Nenhum pôs os seus atavios', p:['Deus prometeu cumprir a palavra a Abraão: o povo teria a terra e um anjo à frente. Mas disse: eu não subirei no meio de ti (Êx 33:1-3). O povo entendeu que a terra sem Deus era uma "má palavra" (Êx 33:4).','Tiraram os enfeites, os mesmos que talvez tivessem dado para o bezerro (Êx 32:2-3; 33:4-6). Henry escreve que aqueles a quem Deus perdoa precisam saber o que o seu pecado merecia. A tristeza do povo foi o começo do arrependimento.'], src:'Êx 32:2-3; 33:1-6; 2Co 7:10; Tg 4:8-10; Matthew Henry, Comentário sobre Êxodo 33.'},
  'tenda-fora':{tipo:'hist', t:'Fora do arraial', p:['O tabernáculo ainda não tinha sido construído. Moisés armou uma tenda longe do arraial e a chamou de tenda da congregação, ou do encontro (Êx 33:7). O arraial tinha sido contaminado pelo bezerro; a presença de Deus ficou fora.','Quem buscava o Senhor precisava sair. Quando Moisés entrava, a nuvem descia à porta, e o povo se inclinava de longe (Êx 33:9-10). Hebreus usa a imagem: saiamos, pois, a ele fora do arraial, levando o seu vitupério (Hb 13:13).'], src:'Êx 33:7-10; Nm 12:4-10; Hb 13:12-14.'},
  amigo:{tipo:'teo', t:'Como qualquer fala com o seu amigo', p:['O Senhor falava a Moisés face a face, como alguém fala com o seu amigo (Êx 33:11). Não quer dizer que Moisés via o rosto de Deus (Êx 33:20), mas que a conversa era direta, íntima, sem enigmas (Nm 12:8).','Abraão também foi chamado amigo de Deus (Tg 2:23). Jesus disse aos discípulos: já vos não chamarei servos... mas tenho-vos chamado amigos (Jo 15:15). E o jovem Josué, o futuro líder, aprendia ficando na tenda (Êx 33:11).'], src:'Êx 33:11,20; Nm 12:6-8; Dt 34:10; 2Cr 20:7; Jo 15:14-15; Tg 2:23.'}
 },
 endTitle:'Face a face', endText:'Depois do bezerro, Deus disse que daria a terra, mas não subiria no meio do povo obstinado. O povo se entristeceu e tirou os enfeites. Moisés armou a tenda da congregação fora do arraial, e quem buscava o Senhor saía até lá. A nuvem descia à porta, o povo se inclinava, e o Senhor falava com Moisés face a face, como a um amigo. Josué não saía da tenda.',
 events:[['Não subirei no meio de ti','Êx 33:3'],['A má palavra','Êx 33:4'],['Sem os enfeites','Êx 33:6'],['A tenda fora do arraial','Êx 33:7'],['A nuvem à porta','Êx 33:9'],['Face a face, como amigo','Êx 33:11']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Saiamos, pois, a ele fora do arraial, levando o seu vitupério.','Hb 13:13'],['Tenho-vos chamado amigos, porque tudo quanto ouvi de meu Pai vos tenho feito conhecer.','Jo 15:15'],['Chegai-vos a Deus, e ele se chegará a vós.','Tg 4:8']]},
 promessa:{t:'Quem busca o Senhor o encontra', ref:'Êx 33:7; Jr 29:13; Tg 4:8'},
 versiculo:{v:'E falava o Senhor a Moisés face a face, como qualquer fala com o seu amigo', ref:'Êx 33:11'},
 conversa:['Por que o povo se entristeceu? (Êx 33:3-4)','Onde Moisés armou a tenda da congregação? (Êx 33:7)','Como o Senhor falava com Moisés? (Êx 33:11)'],
 read:'Leiam Êxodo 33:1-11 e João 15:13-15. Perguntem: o que significa ser amigo de Deus?',
 estudo:{
  leitura:'Êxodo 33:1-11; Números 12:6-8; João 15:13-15; Hebreus 13:12-14; Tiago 4:8-10',
  interpretar:[
   {q:'Por que a terra sem a presença de Deus era uma "má palavra"?',
    ops:['Porque o maior bem não era a terra, mas Deus no meio deles','Porque a terra prometida estava ocupada por gigantes e era seca','Porque o povo já não queria sair de perto do monte Sinai'],
    com:'O povo entendeu que sem Deus nem a terra prometida valia a pena (Êx 33:4). Moisés diria logo depois: se a tua presença não for conosco, não nos faças subir daqui (Êx 33:15).', refs:'Êx 33:3-4,15; Sl 73:25-26'},
   {q:'Por que a tenda ficava fora do arraial?',
    com:'Porque o arraial estava contaminado pela idolatria. A presença de Deus se afastou, mas não sumiu: quem quisesse buscá-lo podia sair até ela (Êx 33:7). Hebreus chama os crentes a sair a Cristo fora do arraial (Hb 13:13).', refs:'Êx 33:7; Hb 13:12-13'},
   {q:'O que significa Deus falar com Moisés "como a um amigo"?',
    ops:['Uma comunhão direta e íntima','Que Moisés via a forma de Deus','Que Deus e Moisés eram iguais'],
    com:'Boca a boca, e não por figuras (Nm 12:8). Era intimidade, não igualdade. Em Cristo, Jesus chama os seus de amigos (Jo 15:15).', refs:'Êx 33:11; Nm 12:8; Jo 15:15'}
  ],
  comparar:{t:'amigos de Deus', passagens:[
    {ref:'Êx 33:11', t:'Falava o Senhor a Moisés face a face, como qualquer fala com o seu amigo.'},
    {ref:'Tg 2:23', t:'Abraão creu em Deus... e foi chamado o amigo de Deus.'},
    {ref:'Jo 15:15', t:'Tenho-vos chamado amigos.'}],
   q:'O que essas passagens mostram?',
   com:'Moisés e Abraão foram chamados amigos de Deus. Em Cristo, essa amizade é oferecida a todos os que o seguem.'},
  cristo:'Depois do bezerro, a presença de Deus ficou fora do arraial, e quem o buscava saía até a tenda. Jesus também padeceu fora da porta (Hb 13:12), e nos chama a sair a ele. Moisés falava com Deus como um amigo; Jesus, que viu o Pai, nos chama de amigos e nos dá a conhecer tudo o que ouviu do Pai (Jo 15:15).',
  aplicar:['Você está disposto a "sair do arraial", deixar o conforto, para buscar a Deus?','Como Josué, que não saía da tenda, onde você pode passar mais tempo na presença de Deus?']
 }});

})();
