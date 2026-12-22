/* Esdras capítulo por capítulo: a volta, o templo reconstruído e a reforma pela Palavra (Ed 1 – 10). */
window.CAPS = window.CAPS || [];
(function(){
const RET = {era:'retorno', eraName:'O retorno e a espera'};
const ZOR = {id:'zorobabel', nm:'Zorobabel', r:'laB'}, JOSUE = {id:'josue', nm:'Jesua', k:'old', r:'laA'}, ESD = {id:'esdras', nm:'Esdras', k:'old', r:'laA'};
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judeu',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',r:'laA',x:230},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:290}];
const LEV = [{id:'levita',nm:'Levita',r:'laA',x:120},{id:'levita',nm:'Levita',r:'laA',x:280}];

/* ===================== Ed 1–2 ===================== */
CAPS.push({...RET, id:'ed-01', title:'Esdras 1–2: Ciro e os que voltam', ref:'Ed 1–2',
 scenes:[
  {place:'Despertou o Senhor o espírito de Ciro', ref:'Ed 1:1-4', bg:'palacio', cue:'alianca', flags:{gente:[{id:'ciro',nm:'Ciro',r:'laC',x:200,s:1.08}]},
   hot:[{n:'cilindro',x:300,y:240,label:'O cilindro de Ciro'}], beats:[
    {nar:'No primeiro ano de Ciro, rei da Pérsia, para que se cumprisse a palavra do Senhor pela boca de Jeremias, despertou o Senhor o espírito de Ciro, rei da Pérsia.', ref:'Ed 1:1'},
    {game:'lacuna', w:'Jeremias', ops:['Elias','Moisés']},
    {who:'Ciro', t:'Quem há entre vós, de todo o seu povo, seja seu Deus com ele, e suba a Jerusalém, que está em Judá, e edifique a Casa do Senhor, Deus de Israel.', ref:'Ed 1:3'},
    {game:'texto', q:'Por que Ciro deixou os judeus voltarem?', ops:['O Senhor despertou o seu espírito, cumprindo a palavra de Jeremias','Porque os judeus pagaram','Porque perdeu uma guerra'], ref:'Ed 1:1', tip:'Deus governa o coração dos reis.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Todos cujo espírito Deus despertou', ref:'Ed 1:5-11', bg:'caravana', cue:'alianca', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'utensilios',x:300,y:240,label:'Os utensílios devolvidos'}], beats:[
    {nar:'Então, se levantaram os chefes dos pais, os sacerdotes e os levitas, com todos aqueles cujo espírito Deus despertou, para subirem a edificar a Casa do Senhor, que está em Jerusalém.', ref:'Ed 1:5'},
    {game:'lacuna', w:'despertou', ops:['obrigou','vendeu']},
    {nar:'Ciro tirou os utensílios da Casa do Senhor que Nabucodonosor levara de Jerusalém e os entregou a Sesbazar, príncipe de Judá: cinco mil e quatrocentos ao todo.', ref:'Ed 1:7-11'},
    {game:'texto', q:'Quem voltou para Jerusalém?', ops:['Aqueles cujo espírito Deus despertou','Todos os judeus, sem exceção','Só os sacerdotes'], ref:'Ed 1:5', tip:'Muitos preferiram ficar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Cada um para a sua cidade', ref:'Ed 2', bg:'estrada', cue:'campo', flags:{gente:[{...ZOR, x:150},{...JOSUE, x:210},{id:'povo',nm:'Judeu',k:'woman',r:'laE',x:270}]},
   hot:[{n:'lista',x:300,y:240,label:'Uma lista com nomes'}], beats:[
    {nar:'Estes são os filhos da província que subiram do cativeiro e voltaram para Jerusalém e Judá, cada um para a sua cidade; os quais vieram com Zorobabel e Jesua.', ref:'Ed 2:1-2'},
    {game:'lacuna', w:'Zorobabel', ops:['Daniel','Neemias']},
    {nar:'Toda esta congregação junta foi de quarenta e duas mil trezentas e sessenta pessoas. E alguns dos chefes dos pais deram voluntariamente para a Casa de Deus, para a restabelecerem no seu lugar.', ref:'Ed 2:64,68'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Jeremias anuncia setenta anos','Deus desperta o espírito de Ciro','O decreto: suba a Jerusalém','Deus desperta o espírito do povo','Os utensílios são devolvidos','42.360 pessoas voltam'], ref:'Ed 1–2', done:'Deus despertou o rei e despertou o povo: a volta foi obra dele do começo ao fim.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Despertou o Senhor o espírito de Ciro, rei da Pérsia', ref:'Ed 1:1'}
  ]}
 ],
 notes:{
  cilindro:{tipo:'hist', t:'O cilindro de Ciro', p:['Ciro conquistou Babilônia em 539 a.C. O chamado cilindro de Ciro, hoje no Museu Britânico, registra a política dele de devolver povos e imagens aos seus santuários. O decreto de Esdras se encaixa nessa política.','Esdras começa com as mesmas palavras com que 2 Crônicas termina (2Cr 36:22-23; Ed 1:1-3): a história continua. Isaías tinha chamado Ciro pelo nome (Is 44:28; 45:1).'], src:'2Cr 36:22-23; Ed 1:1-4; Is 44:28 – 45:4; Jr 25:11-12; 29:10.'},
  utensilios:{tipo:'teo', t:'Os utensílios devolvidos', p:['Os vasos do templo tinham sido levados por Nabucodonosor e profanados no banquete de Belsazar (Dn 5:2-4). Agora voltavam para casa (Ed 1:7-11).','Nem todos voltaram: muitos estavam bem instalados na Babilônia. Os que ficaram ajudaram com prata, ouro e bens (Ed 1:4,6). Voltar era uma resposta a Deus, não uma obrigação.'], src:'2Rs 25:13-15; Dn 5:1-4; Ed 1:4-11; Jr 27:21-22.'},
  lista:{tipo:'teo', t:'Uma lista com nomes', p:['A lista de Esdras 2 (repetida em Neemias 7) registra famílias e cidades. Cada nome era a prova de pertencer ao povo de Deus e à sua terra.','Alguns sacerdotes não acharam o seu registro e esperaram até que se levantasse um sacerdote com Urim e Tumim (Ed 2:61-63). Zorobabel, neto do rei Joaquim, estava à frente: a linhagem de Davi seguia viva (1Cr 3:17-19; Mt 1:12).'], src:'Ed 2; Ne 7; 1Cr 3:17-19; Mt 1:12-13; Lc 10:20.'}
 },
 endTitle:'Deus despertou', endText:'Setenta anos depois do exílio, como Jeremias tinha dito, Deus despertou o espírito de Ciro, rei da Pérsia. Ciro anunciou: quem é do povo de Deus pode subir a Jerusalém e reconstruir a casa do Senhor. Deus também despertou o coração de muitos judeus, e eles se prepararam para voltar. Ciro devolveu os utensílios do templo que Nabucodonosor tinha levado. Mais de 42 mil pessoas voltaram com Zorobabel e o sacerdote Jesua, cada um para a sua cidade, e ofertaram com alegria para a casa de Deus.',
 events:[['O espírito de Ciro despertado','Ed 1:1'],['Suba a Jerusalém','Ed 1:3'],['O espírito do povo despertado','Ed 1:5'],['Os utensílios devolvidos','Ed 1:7'],['Com Zorobabel e Jesua','Ed 2:2'],['42.360 pessoas','Ed 2:64']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E Salatiel gerou a Zorobabel.','Mt 1:12'],['Alegrai-vos, antes, por estar o vosso nome escrito nos céus.','Lc 10:20'],['Porque Deus é o que opera em vós tanto o querer como o efetuar.','Fp 2:13']]},
 promessa:{t:'Deus cumpre a sua palavra no tempo certo', ref:'Ed 1:1'},
 versiculo:{v:'Despertou o Senhor o espírito de Ciro, rei da Pérsia', ref:'Ed 1:1'},
 conversa:['Que profeta tinha anunciado a volta? (Ed 1:1)','Quem voltou para Jerusalém? (Ed 1:5)','Quantas pessoas voltaram? (Ed 2:64)'],
 read:'Leiam Esdras 1:1-5 e Filipenses 2:13. Perguntem: o que Deus está "despertando" no meu coração?',
 estudo:{
  leitura:'2 Crônicas 36:22-23; Esdras 1–2; Isaías 44:24 – 45:7; Jeremias 29:10-14; Mateus 1:12-16; Filipenses 2:12-13',
  interpretar:[
   {q:'Como Deus usou um rei pagão?',
    ops:['Despertou o seu espírito para cumprir a palavra de Jeremias','Obrigou-o a se tornar judeu e a morar na cidade de Jerusalém','Mandou um profeta curá-lo de uma grave doença de pele'],
    com:'Para que se cumprisse a palavra do Senhor pela boca de Jeremias, despertou o Senhor o espírito de Ciro (Ed 1:1).', refs:'Ed 1:1; Is 45:1-4; Pv 21:1'},
   {q:'O que Deus fez além de mover Ciro?',
    com:'Despertou o espírito do povo para subir e edificar; a volta foi obra de Deus nos dois lados (Ed 1:5).', refs:'Ed 1:5'},
   {q:'Por que Zorobabel à frente era importante?',
    ops:['Era da linhagem de Davi, a linha do Messias','Era o sumo sacerdote, da linha de Arão','Era o mais rico dos que voltavam'],
    com:'Zorobabel era neto de Joaquim e aparece na genealogia de Jesus (1Cr 3:17-19; Mt 1:12).', refs:'Ed 2:2; 1Cr 3:17-19; Mt 1:12'}
  ],
  comparar:{t:'a palavra cumprida', passagens:[
    {ref:'Jr 29:10', t:'Passados setenta anos... vos visitarei e cumprirei a minha boa palavra.'},
    {ref:'Ed 1:1', t:'Para que se cumprisse a palavra do Senhor pela boca de Jeremias.'},
    {ref:'Gl 4:4', t:'Vindo, porém, a plenitude dos tempos, Deus enviou seu Filho.'}],
   q:'O que essas passagens mostram?',
   com:'Deus marca o tempo e cumpre a sua palavra: na volta do exílio e na vinda de Jesus.'},
  cristo:'A volta do exílio foi obra de Deus do começo ao fim, cumprindo o que prometera. À frente vinha Zorobabel, da linhagem de Davi, cujo nome Mateus registra na genealogia de Jesus (Mt 1:12). Jesus é o Filho de Davi que nos traz de volta do exílio do pecado e nos conduz para a casa do Pai (Jo 14:2-3).',
  aplicar:['Agradeça a Deus por uma promessa que ele já cumpriu na sua vida.','Pergunte: Deus está me chamando a "subir" para algum serviço? Responda como os que voltaram.']
 }});

/* ===================== Ed 3 ===================== */
CAPS.push({...RET, id:'ed-02', title:'Esdras 3: o alicerce do templo, choro e júbilo', ref:'Ed 3',
 scenes:[
  {place:'Primeiro, o altar', ref:'Ed 3:1-6', bg:'templo', cue:'alianca', flags:{altar:true, fogo:true, mar:false, gente:[{...JOSUE, x:160},{...ZOR, x:240}]},
   hot:[{n:'altar3',x:300,y:240,label:'Com medo dos povos'}], beats:[
    {nar:'No sétimo mês, o povo se ajuntou como um só homem em Jerusalém. Jesua e Zorobabel edificaram o altar do Deus de Israel, para oferecerem holocaustos, como está escrito na Lei de Moisés.', ref:'Ed 3:1-2'},
    {game:'lacuna', w:'altar', ops:['muro','palácio']},
    {nar:'E firmaram o altar sobre as suas bases, porque o terror estava sobre eles por causa dos povos das terras; e ofereceram holocaustos ao Senhor, de manhã e de tarde.', ref:'Ed 3:3'},
    {game:'texto', q:'O que os que voltaram construíram primeiro?', ops:['O altar, para oferecer sacrifícios a Deus','As suas casas','O muro da cidade'], ref:'Ed 3:2-3', tip:'Antes de tudo, a adoração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Porque é bom', ref:'Ed 3:7-11', bg:'templo', cue:'alianca', flags:{construcao:true, mar:false, gente:LEV.concat([{id:'cantor',nm:'Cantor',r:'laC',x:200}])},
   hot:[{n:'alicerce',x:300,y:240,label:'Cedros de novo pelo mar'}], beats:[
    {nar:'No segundo ano, lançaram os alicerces do templo do Senhor. Os sacerdotes, com trombetas, e os levitas, filhos de Asafe, com címbalos, louvaram ao Senhor, conforme a instituição de Davi.', ref:'Ed 3:8-10'},
    {who:'Os levitas', t:'Porque é bom; porque a sua benignidade dura para sempre sobre Israel.', ref:'Ed 3:11'},
    {game:'lacuna', w:'benignidade', ops:['espada','riqueza']},
    {game:'texto', q:'Que cântico o povo cantou no alicerce?', ops:['O mesmo refrão de Davi e de Salomão: a sua benignidade dura para sempre','Um cântico de guerra','Nenhum'], ref:'Ed 3:11; 1Cr 16:34; 2Cr 5:13', tip:'O mesmo louvor de sempre.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Choro e júbilo', ref:'Ed 3:12-13', bg:'templo', cue:'alianca', flags:{construcao:true, mar:false, gente:[{id:'velho',nm:'Ancião',k:'old',r:'laD',x:150,ex:'chora'},{id:'jovem',nm:'Jovem',r:'laC',x:230,ex:'ri'}]},
   hot:[{n:'vozes',x:300,y:240,label:'Os que viram a primeira casa'}], beats:[
    {nar:'Porém muitos dos sacerdotes, levitas e chefes, já velhos, que viram a primeira casa, choravam em altas vozes; mas muitos levantaram as vozes com júbilo e com alegria.', ref:'Ed 3:12'},
    {game:'lacuna', w:'júbilo', ops:['medo','silêncio']},
    {nar:'De maneira que o povo não podia discernir as vozes de alegria das vozes do choro do povo; e as vozes se ouviam de muito longe.', ref:'Ed 3:13'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['O povo se ajunta como um só homem','O altar é edificado','Holocaustos de manhã e de tarde','Cedros vêm do Líbano','O alicerce é lançado','Choro e júbilo juntos'], ref:'Ed 3', done:'Os velhos choravam pelo que tinham perdido; os jovens se alegravam pelo que Deus estava fazendo. As duas vozes subiram juntas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Porque é bom; porque a sua benignidade dura para sempre sobre Israel', ref:'Ed 3:11'}
  ]}
 ],
 notes:{
  altar3:{tipo:'teo', t:'Com medo dos povos', p:['Antes de ter templo, muro ou casas firmes, o povo levantou o altar no lugar antigo e voltou aos sacrifícios diários (Ed 3:2-6). Com medo dos vizinhos, buscaram primeiro a Deus.','Celebraram também a Festa dos Tabernáculos, lembrando o deserto, quando Deus os sustentou morando em tendas (Ed 3:4; Lv 23:42-43).'], src:'Lv 23:33-43; Ed 3:1-6; Mt 6:33.'},
  alicerce:{tipo:'hist', t:'Cedros de novo pelo mar', p:['Como no tempo de Salomão, deram dinheiro aos pedreiros e mantimentos aos sidônios e tírios para trazerem cedros do Líbano pelo mar até Jope (Ed 3:7; 2Cr 2:16).','Os levitas a partir de 20 anos supervisionavam a obra, e os filhos de Asafe louvaram com o refrão de Davi (Ed 3:8-11; 1Cr 16:34).'], src:'1Cr 16:34; 2Cr 2:16; 5:13; Ed 3:7-11.'},
  vozes:{tipo:'teo', t:'Os que viram a primeira casa', p:['Os mais velhos tinham visto o templo de Salomão, destruído 50 anos antes. O novo alicerce parecia pequeno, e eles choraram (Ed 3:12). O profeta Ageu depois perguntou: não é como nada aos vossos olhos? (Ag 2:3).','Mas Deus prometeu: a glória desta última casa será maior do que a da primeira (Ag 2:9). Foi nesse segundo templo, reformado, que Jesus entrou.'], src:'Ed 3:12-13; Ag 2:1-9; Zc 4:10; Lc 2:27-32.'}
 },
 endTitle:'Choro e júbilo', endText:'No sétimo mês, o povo se reuniu em Jerusalém como um só homem. Antes de tudo, Jesua e Zorobabel construíram o altar e voltaram a oferecer sacrifícios de manhã e de tarde, mesmo com medo dos povos vizinhos. No ano seguinte, lançaram o alicerce do templo. Os sacerdotes tocaram trombetas e os levitas cantaram: porque é bom, porque a sua benignidade dura para sempre. Os velhos, que tinham visto o primeiro templo, choraram alto; os outros gritaram de alegria. Ninguém conseguia separar o choro da alegria.',
 events:[['Como um só homem','Ed 3:1'],['O altar edificado','Ed 3:2'],['Holocaustos de manhã e de tarde','Ed 3:3'],['O alicerce lançado','Ed 3:10'],['Porque é bom','Ed 3:11'],['Choro e júbilo','Ed 3:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Buscai primeiro o Reino de Deus.','Mt 6:33'],['Destruí este templo, e em três dias o levantarei.','Jo 2:19'],['Alegrai-vos com os que se alegram e chorai com os que choram.','Rm 12:15']]},
 promessa:{t:'A glória desta última casa será maior', ref:'Ag 2:9'},
 versiculo:{v:'Porque é bom; porque a sua benignidade dura para sempre sobre Israel', ref:'Ed 3:11'},
 conversa:['O que eles construíram primeiro? (Ed 3:2)','O que os levitas cantaram? (Ed 3:11)','Por que os velhos choravam? (Ed 3:12)'],
 read:'Leiam Esdras 3:10-13 e Ageu 2:3-9. Perguntem: como Deus transforma o "pequeno começo" em algo glorioso?',
 estudo:{
  leitura:'Levítico 23:33-43; Esdras 3; Ageu 2:1-9; Zacarias 4:6-10; Mateus 6:33; João 2:18-22',
  interpretar:[
   {q:'Por que levantar o altar antes do templo?',
    ops:['A adoração e o perdão vinham antes de qualquer obra','O povo não tinha dinheiro para construir mais do que isso','O altar protegia a cidade dos ataques dos povos vizinhos'],
    com:'Firmaram o altar sobre as suas bases... e ofereceram holocaustos ao Senhor (Ed 3:3).', refs:'Ed 3:2-6'},
   {q:'Por que uns choravam e outros se alegravam?',
    com:'Os velhos lembravam o templo de Salomão e viam a pequenez do novo; os outros celebravam o recomeço que Deus dava (Ed 3:12-13).', refs:'Ed 3:12-13; Ag 2:3'},
   {q:'Que promessa Ageu deu sobre esse templo?',
    ops:['A glória da última casa seria maior que a da primeira','O novo templo seria igual ao de Salomão em cada detalhe','O templo nunca mais seria destruído por exército nenhum'],
    com:'A glória desta última casa será maior do que a da primeira, diz o Senhor dos Exércitos (Ag 2:9).', refs:'Ag 2:6-9'}
  ],
  comparar:{t:'o dia dos pequenos começos', passagens:[
    {ref:'Ed 3:12', t:'Já velhos, que viram a primeira casa... choravam em altas vozes.'},
    {ref:'Zc 4:10', t:'Quem despreza o dia das coisas pequenas?'},
    {ref:'Ag 2:9', t:'A glória desta última casa será maior do que a da primeira.'}],
   q:'O que essas passagens mostram?',
   com:'Deus não despreza os começos pequenos; ele os enche de glória no seu tempo.'},
  cristo:'O segundo templo parecia pobre perto do de Salomão, mas Deus prometeu uma glória maior. Essa glória entrou nele quando o menino Jesus foi apresentado ali (Lc 2:27-32) e quando Jesus ensinou nos seus pátios. Ele mesmo é o templo verdadeiro: destruído na cruz e levantado em três dias (Jo 2:19-21).',
  aplicar:['Coloque o "altar" primeiro: comece o dia com Deus antes das outras tarefas.','Agradeça por um começo pequeno na sua vida que Deus pode fazer crescer.']
 }});

/* ===================== Ed 4–6 ===================== */
CAPS.push({...RET, id:'ed-03', title:'Esdras 4–6: oposição e templo terminado', ref:'Ed 4–6',
 scenes:[
  {place:'A obra parou', ref:'Ed 4', bg:'templo', cue:'luto', flags:{construcao:true, mar:false, gente:[{...ZOR, x:160},{id:'adversario',nm:'Adversário',r:'laD',x:240}]},
   hot:[{n:'oposicao',x:300,y:240,label:'Cartas ao rei'}], beats:[
    {nar:'Os adversários de Judá vieram a Zorobabel e disseram: deixai-nos edificar convosco, porque, como vós, buscaremos a vosso Deus.', ref:'Ed 4:1-2'},
    {who:'Zorobabel', t:'Não convém que vós e nós edifiquemos casa a nosso Deus; mas nós, sós, a edificaremos ao Senhor, Deus de Israel.', ref:'Ed 4:3'},
    {game:'lacuna', w:'edificaremos', ops:['venderemos','deixaremos']},
    {nar:'Então, o povo da terra debilitava as mãos do povo de Judá, e o inquietavam no edificar. E cessou a obra da Casa de Deus, até ao segundo ano do reinado de Dario.', ref:'Ed 4:4,24'},
    {game:'texto', q:'O que aconteceu com a obra do templo?', ops:['Parou por anos por causa da oposição','Terminou em um mês','Foi feita pelos adversários'], ref:'Ed 4:4-5,24', tip:'Uns dezesseis anos de pausa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os olhos de Deus sobre os anciãos', ref:'Ed 5', bg:'templo', cue:'alianca', flags:{construcao:true, mar:false, gente:[{id:'ageu',nm:'Ageu',k:'old',r:'laD',x:140},{id:'zacarias',nm:'Zacarias',r:'laA',x:200},{...ZOR, x:260}]},
   hot:[{n:'profetas',x:300,y:240,label:'Ageu e Zacarias'}], beats:[
    {nar:'Os profetas Ageu e Zacarias profetizaram aos judeus em nome do Deus de Israel. Então, se levantaram Zorobabel e Jesua e começaram a edificar a Casa de Deus; e com eles os profetas de Deus, que os ajudavam.', ref:'Ed 5:1-2'},
    {game:'lacuna', w:'profetas', ops:['soldados','persas']},
    {nar:'Tatenai, o governador, perguntou quem lhes dera ordem. Porém os olhos de Deus estavam sobre os anciãos dos judeus, e não os impediram.', ref:'Ed 5:3-5'},
    {who:'Os anciãos', t:'Nós somos servos do Deus dos céus e da terra e reedificamos a casa que foi edificada há muitos anos.', ref:'Ed 5:11'},
    {game:'texto', q:'O que fez a obra recomeçar?', ops:['A palavra de Deus pelos profetas Ageu e Zacarias','Uma ordem do rei','Mais dinheiro'], ref:'Ed 5:1-2', tip:'A Palavra pôs o povo de pé.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor os tinha alegrado', ref:'Ed 6', bg:'templo', cue:'alianca', flags:{gloria:true, sacrificio:true, gente:POVO},
   hot:[{n:'decreto',x:300,y:240,label:'O rolo em Ecbatana'}], beats:[
    {nar:'O rei Dario mandou procurar, e acharam em Ecbatana um rolo com o decreto de Ciro. Dario ordenou que ninguém impedisse a obra e que o tesouro do rei pagasse as despesas.', ref:'Ed 6:1-8'},
    {nar:'E acabou-se esta casa no dia terceiro do mês de Adar, no sexto ano do reinado de Dario. E celebraram a dedicação com alegria e a Páscoa, porque o Senhor os tinha alegrado.', ref:'Ed 6:15-16,22'},
    {game:'lacuna', w:'alegrado', ops:['esquecido','castigado']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Deixai-nos edificar convosco','Nós, sós, a edificaremos','A obra para','Ageu e Zacarias profetizam','Dario acha o decreto de Ciro','A casa é acabada e dedicada'], ref:'Ed 4–6', done:'A oposição parou a obra, mas a Palavra de Deus a pôs de pé de novo; até o rei da Pérsia acabou pagando a conta.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Porém os olhos de Deus estavam sobre os anciãos dos judeus', ref:'Ed 5:5'}
  ]}
 ],
 notes:{
  oposicao:{tipo:'hist', t:'Cartas ao rei', p:['Os "adversários" eram povos trazidos pela Assíria para Samaria, que misturavam o culto ao Senhor com os seus deuses (Ed 4:2; 2Rs 17:24-33). Zorobabel recusou a parceria para guardar a pureza da adoração (Ed 4:3).','Eles desanimaram o povo, subornaram conselheiros e escreveram cartas aos reis (Ed 4:4-6). Os versículos 4:6-23 são um parêntese que mostra a mesma oposição anos depois, já no tempo de Artaxerxes e dos muros.'], src:'2Rs 17:24-41; Ed 4; Ne 4:1-3.'},
  profetas:{tipo:'teo', t:'Ageu e Zacarias', p:['Em 520 a.C., Ageu acusou o povo de cuidar das próprias casas forradas enquanto a casa de Deus estava em ruínas (Ag 1:4). Zacarias animou Zorobabel: não por força, nem por violência, mas pelo meu Espírito (Zc 4:6).','O povo voltou à obra. O governador Tatenai investigou, mas "os olhos de Deus estavam sobre os anciãos" (Ed 5:5): a obra continuou enquanto a carta ia e vinha.'], src:'Ed 5; Ag 1:1-15; Zc 4:6-10.'},
  decreto:{tipo:'hist', t:'O rolo em Ecbatana', p:['Ecbatana era a residência de verão dos reis persas. Lá estava o decreto de Ciro, com as medidas do templo e a ordem de pagar com o tesouro real (Ed 6:1-5).','Dario ainda mandou fornecer animais, trigo, sal, vinho e azeite, e pediu que orassem pela vida do rei e de seus filhos (Ed 6:9-10). O templo foi terminado em 516 a.C., cerca de setenta anos depois da destruição.'], src:'Ed 6:1-22; Jr 29:7; 1Tm 2:1-2.'}
 },
 endTitle:'A Palavra põe a obra de pé', endText:'Os vizinhos de Judá pediram para ajudar a construir o templo, mas misturavam o Senhor com outros deuses, e Zorobabel recusou. Então eles desanimaram o povo e mandaram cartas aos reis, e a obra parou por anos. Os profetas Ageu e Zacarias falaram em nome de Deus, e Zorobabel e Jesua recomeçaram. O governador investigou, mas os olhos de Deus estavam sobre os anciãos. O rei Dario achou o decreto de Ciro e mandou pagar a obra com o tesouro real. O templo foi terminado e dedicado com alegria, porque o Senhor os tinha alegrado.',
 events:[['Deixai-nos edificar convosco','Ed 4:2'],['A obra para','Ed 4:24'],['Ageu e Zacarias profetizam','Ed 5:1'],['Os olhos de Deus sobre os anciãos','Ed 5:5'],['O decreto achado em Ecbatana','Ed 6:2'],['A casa acabada','Ed 6:15']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Edificarei a minha igreja, e as portas do inferno não prevalecerão contra ela.','Mt 16:18'],['Não vos prendais a um jugo desigual com os infiéis.','2Co 6:14'],['Sede firmes e constantes, sempre abundantes na obra do Senhor.','1Co 15:58']]},
 promessa:{t:'Os olhos de Deus estão sobre os que fazem a sua obra', ref:'Ed 5:5'},
 versiculo:{v:'Porém os olhos de Deus estavam sobre os anciãos dos judeus', ref:'Ed 5:5'},
 conversa:['Por que Zorobabel recusou a ajuda? (Ed 4:3)','Que profetas fizeram a obra recomeçar? (Ed 5:1)','Como o povo celebrou o templo acabado? (Ed 6:16)'],
 read:'Leiam Esdras 5:1-5 e Ageu 1:2-8. Perguntem: há alguma obra de Deus que eu deixei parada?',
 estudo:{
  leitura:'2 Reis 17:24-41; Esdras 4–6; Ageu 1–2; Zacarias 4:6-10; 1 Coríntios 15:58; 1 Timóteo 2:1-2',
  interpretar:[
   {q:'Por que Zorobabel recusou a ajuda dos vizinhos?',
    ops:['Eles misturavam o culto ao Senhor com outros deuses','Eles queriam receber um salário alto demais pela sua ajuda','Eles eram mais numerosos e tomariam o lugar dos levitas'],
    com:'Nós, sós, a edificaremos ao Senhor (Ed 4:3); eles temiam ao Senhor e serviam aos seus deuses (2Rs 17:33).', refs:'Ed 4:1-3; 2Rs 17:33'},
   {q:'O que fez a obra parada voltar?',
    com:'A palavra de Deus pelos profetas Ageu e Zacarias, que também ajudavam os construtores (Ed 5:1-2).', refs:'Ed 5:1-2; Ag 1:12-14'},
   {q:'Como Deus usou Dario?',
    ops:['Fez o rei achar o decreto de Ciro e pagar a obra','Fez o rei se mudar para Jerusalém e servir no templo','Fez o rei esquecer a carta e deixar a obra parada'],
    com:'Das rendas do rei... se pague prontamente a despesa a estes homens (Ed 6:8).', refs:'Ed 6:1-12'}
  ],
  comparar:{t:'a obra de Deus continua', passagens:[
    {ref:'Ed 5:5', t:'Os olhos de Deus estavam sobre os anciãos dos judeus.'},
    {ref:'Zc 4:6', t:'Não por força, nem por violência, mas pelo meu Espírito, diz o Senhor.'},
    {ref:'Mt 16:18', t:'As portas do inferno não prevalecerão contra ela.'}],
   q:'O que essas passagens mostram?',
   com:'A oposição pode atrasar, mas não impede a obra que Deus está fazendo.'},
  cristo:'O segundo templo foi terminado apesar da oposição, porque os olhos de Deus estavam sobre os construtores. Jesus é o construtor da casa de Deus: edificarei a minha igreja, e as portas do inferno não prevalecerão (Mt 16:18). Ele mesmo é a pedra angular rejeitada pelos edificadores e escolhida por Deus (Sl 118:22; 1Pe 2:4-7).',
  aplicar:['Retome hoje algo bom que você deixou parado por desânimo.','Ore pelas autoridades do seu país, como Dario pediu que orassem por ele (Ed 6:10).']
 }});

/* ===================== Ed 7–8 ===================== */
CAPS.push({...RET, id:'ed-04', title:'Esdras 7–8: Esdras preparou o seu coração', ref:'Ed 7–8',
 scenes:[
  {place:'Escriba hábil na Lei', ref:'Ed 7:1-10', bg:'santuario', cue:'alianca', flags:{candelabro:true, gente:[{...ESD, x:200}]},
   hot:[{n:'escriba',x:300,y:240,label:'Buscar, cumprir e ensinar'}], beats:[
    {nar:'Este Esdras subiu de Babilônia; e era escriba hábil na Lei de Moisés. E o rei lhe deu tudo quanto lhe pedira, segundo a mão do Senhor, seu Deus, que estava sobre ele.', ref:'Ed 7:6'},
    {nar:'Porque Esdras tinha preparado o seu coração para buscar a Lei do Senhor, e para a cumprir, e para ensinar em Israel os seus estatutos e os seus direitos.', ref:'Ed 7:10'},
    {game:'lacuna', w:'coração', ops:['exército','tesouro']},
    {game:'texto', q:'Em que ordem Esdras se preparou?', ops:['Buscar a Lei, cumpri-la e ensiná-la','Ensinar, depois aprender','Só ensinar'], ref:'Ed 7:10', tip:'Primeiro na própria vida.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Junto ao rio Aava', ref:'Ed 8:15-23', bg:'jordao', cue:'sonho', flags:{gente:[{...ESD, x:160},...POVO.slice(1,3)]},
   hot:[{n:'aava',x:300,y:240,label:'Vergonha de pedir soldados'}], beats:[
    {nar:'Ali, junto ao rio Aava, apregoei um jejum, para nos humilharmos diante do nosso Deus, para lhe pedirmos caminho direito para nós, para nossos filhos e para todos os nossos bens.', ref:'Ed 8:21'},
    {who:'Esdras', t:'Porque me envergonhei de pedir ao rei exército e cavaleiros, porquanto tínhamos falado ao rei: a mão do nosso Deus é sobre todos os que o buscam, para o bem deles.', ref:'Ed 8:22'},
    {game:'lacuna', w:'buscam', ops:['temem','pagam']},
    {nar:'Assim, nós jejuamos e pedimos isso ao nosso Deus, e ele nos ouviu.', ref:'Ed 8:23'},
    {game:'texto', q:'Por que Esdras não pediu soldados ao rei?', ops:['Tinha dito ao rei que a mão de Deus protege os que o buscam','Porque o rei negou','Porque não havia perigo'], ref:'Ed 8:22', tip:'Ele quis viver o que tinha dito.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A boa mão do nosso Deus', ref:'Ed 8:24-36', bg:'caravana', cue:'alianca', flags:{gente:[{...ESD, x:140},{id:'sacerdote',nm:'Sacerdote',r:'laA',x:200},{id:'levita',nm:'Levita',r:'laC',x:260}]},
   hot:[{n:'ouro',x:300,y:240,label:'Pesado e entregue'}], beats:[
    {nar:'Esdras pesou a prata, o ouro e os utensílios e os entregou aos sacerdotes, dizendo: vós sois santos ao Senhor, e santos são estes utensílios.', ref:'Ed 8:24-28'},
    {nar:'E a mão do nosso Deus estava sobre nós e livrou-nos da mão dos inimigos e dos que nos armavam ciladas no caminho. E viemos a Jerusalém.', ref:'Ed 8:31-32'},
    {game:'lacuna', w:'mão', ops:['espada','carta']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Esdras prepara o coração','O rei dá tudo o que ele pede','Ajuntam-se junto ao rio Aava','Jejum em vez de soldados','O ouro pesado e entregue','A mão de Deus os livra no caminho'], ref:'Ed 7–8', done:'Esdras preparou o coração para a Palavra e confiou na mão de Deus; a caravana chegou inteira a Jerusalém.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Esdras tinha preparado o seu coração para buscar a Lei do Senhor, e para a cumprir', ref:'Ed 7:10'}
  ]}
 ],
 notes:{
  escriba:{tipo:'teo', t:'Buscar, cumprir e ensinar', p:['Quase sessenta anos depois do templo terminado, Esdras, sacerdote descendente de Arão, subiu com um segundo grupo no sétimo ano de Artaxerxes, por volta de 458 a.C. (Ed 7:1-8).','Esdras 7:10 resume o seu ministério: buscar a Lei, cumpri-la e ensiná-la, nessa ordem. Quatro vezes o capítulo diz que "a mão do Senhor" estava sobre ele (Ed 7:6,9,28; 8:18).'], src:'Ed 7:1-28; Ne 8:1-8; Tg 1:22; 2Tm 2:15.'},
  aava:{tipo:'teo', t:'Vergonha de pedir soldados', p:['Esdras levava ouro e prata valiosos por cerca de 1.400 km, numa viagem de quatro meses (Ed 7:9). Seria normal pedir escolta. Mas ele tinha dito ao rei que Deus protege os que o buscam (Ed 8:22).','Em vez de soldados, jejum e oração. Neemias, anos depois, aceitou escolta do rei (Ne 2:9): os dois confiaram em Deus de formas diferentes. O ponto é a coerência entre o que se diz e o que se faz.'], src:'Ed 8:15-23; Ne 2:7-9; Sl 33:16-20.'},
  ouro:{tipo:'hist', t:'Pesado e entregue', p:['Esdras pesou tudo na partida e de novo na chegada, diante de testemunhas (Ed 8:24-34). A honestidade com o dinheiro de Deus era parte da santidade.','Ao chegar, os que voltaram ofereceram holocaustos por todo o Israel: doze novilhos, um por tribo (Ed 8:35). Mesmo poucos, eles se viam como representantes do povo inteiro.'], src:'Ed 8:24-36; 2Co 8:20-21.'}
 },
 endTitle:'A boa mão de Deus', endText:'Esdras era sacerdote e escriba que conhecia bem a Lei de Moisés. Ele tinha preparado o seu coração para buscar a Lei, praticá-la e ensiná-la. O rei Artaxerxes lhe deu tudo o que pediu, porque a mão de Deus estava sobre ele. Esdras reuniu um grupo junto ao rio Aava e proclamou um jejum. Ele teve vergonha de pedir soldados ao rei, porque tinha dito que a mão de Deus protege os que o buscam. Eles oraram, e Deus os ouviu. Esdras pesou o ouro e a prata, e a mão de Deus os livrou dos inimigos até Jerusalém.',
 events:[['Esdras sobe de Babilônia','Ed 7:6'],['Preparou o seu coração','Ed 7:10'],['A carta do rei','Ed 7:12'],['Jejum junto ao rio Aava','Ed 8:21'],['Ele nos ouviu','Ed 8:23'],['A mão de Deus no caminho','Ed 8:31']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Sede cumpridores da palavra e não somente ouvintes.','Tg 1:22'],['Procura apresentar-te a Deus aprovado, como obreiro que maneja bem a palavra da verdade.','2Tm 2:15'],['Pedi, e dar-se-vos-á.','Mt 7:7']]},
 promessa:{t:'A mão de Deus é sobre os que o buscam, para o bem deles', ref:'Ed 8:22'},
 versiculo:{v:'Esdras tinha preparado o seu coração para buscar a Lei do Senhor, e para a cumprir', ref:'Ed 7:10'},
 conversa:['Para que Esdras preparou o coração? (Ed 7:10)','Por que ele não pediu soldados? (Ed 8:22)','O que estava sobre eles no caminho? (Ed 8:31)'],
 read:'Leiam Esdras 7:10 e Tiago 1:22-25. Perguntem: eu busco, pratico e ensino a Palavra?',
 estudo:{
  leitura:'Esdras 7–8; Neemias 2:7-9; 8:1-8; Salmo 119:9-16; Tiago 1:22-25; 2 Timóteo 2:15; 3:16-17',
  interpretar:[
   {q:'O que significa "preparou o seu coração"?',
    ops:['Decidiu de dentro para fora buscar, viver e ensinar a Palavra','Tratou-se de uma doença antiga para poder viajar até Jerusalém','Decorou todos os livros da lei para ensinar sem precisar ler'],
    com:'Para buscar a Lei do Senhor, e para a cumprir, e para ensinar em Israel (Ed 7:10).', refs:'Ed 7:10'},
   {q:'Por que Esdras jejuou em vez de pedir escolta?',
    com:'Porque tinha testemunhado ao rei que a mão de Deus protege os que o buscam; quis viver de acordo (Ed 8:21-23).', refs:'Ed 8:21-23'},
   {q:'Por que Esdras pesou tudo na partida e na chegada?',
    ops:['Para ser honesto e transparente com o que era de Deus','Para saber se os animais aguentariam o peso naquela longa viagem','Para mostrar ao rei da Pérsia quanto ouro Israel ainda tinha'],
    com:'Tudo foi contado e pesado, e todo o peso foi escrito na mesma ocasião (Ed 8:34).', refs:'Ed 8:24-34; 2Co 8:21'}
  ],
  comparar:{t:'a boa mão de Deus', passagens:[
    {ref:'Ed 7:9', t:'Segundo a boa mão do seu Deus sobre ele.'},
    {ref:'Ne 2:8', t:'O rei mo deu, segundo a boa mão do meu Deus sobre mim.'},
    {ref:'Jo 10:28', t:'Ninguém as arrebatará das minhas mãos.'}],
   q:'O que essas passagens mostram?',
   com:'Esdras e Neemias viram a boa mão de Deus; Jesus promete que nas suas mãos as ovelhas estão seguras.'},
  cristo:'Esdras buscou, praticou e ensinou a Lei, mas ele mesmo precisava de perdão, como se vê no capítulo seguinte. Jesus é o mestre que cumpriu toda a Lei (Mt 5:17) e ensinou com autoridade (Mt 7:29). Nele, a mão de Deus está sobre os que o buscam: ninguém arrebata as suas ovelhas das suas mãos (Jo 10:28).',
  aplicar:['Escolha um versículo para buscar, praticar e ensinar a alguém esta semana.','Antes de uma decisão difícil, separe um tempo de oração (e, se puder, de jejum).']
 }});

/* ===================== Ed 9–10 ===================== */
CAPS.push({...RET, id:'ed-05', title:'Esdras 9–10: a confissão de Esdras', ref:'Ed 9–10',
 scenes:[
  {place:'Confuso e envergonhado', ref:'Ed 9:1-6', bg:'luto', cue:'luto', flags:{gente:[{...ESD, x:200, ex:'chora'}]},
   hot:[{n:'misturas',x:300,y:240,label:'Por que isso importava'}], beats:[
    {nar:'Os príncipes disseram a Esdras que o povo, os sacerdotes e os levitas tinham se misturado com os povos das terras e as suas abominações. Ouvindo isso, Esdras rasgou as vestes e se assentou atônito até o sacrifício da tarde.', ref:'Ed 9:1-4'},
    {who:'Esdras', t:'Meu Deus! Estou confuso e envergonhado, para levantar a ti a minha face, meu Deus; porque as nossas iniquidades se multiplicaram sobre a nossa cabeça.', ref:'Ed 9:6'},
    {game:'lacuna', w:'envergonhado', ops:['orgulhoso','tranquilo']},
    {game:'texto', q:'Como Esdras falou do pecado do povo?', ops:['Disse "nossas iniquidades", incluindo-se com o povo','Acusou só os outros','Fingiu que não era nada'], ref:'Ed 9:6', tip:'Ele não tinha cometido aquele pecado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Menos do que merecíamos', ref:'Ed 9:7-15', bg:'templo', cue:'luto', flags:{gente:[{...ESD, x:200}]},
   hot:[{n:'restante',x:300,y:240,label:'Uma estaca no lugar santo'}], beats:[
    {who:'Esdras', t:'Agora, como por um pequeno momento, se nos fez graça da parte do Senhor, nosso Deus, para nos deixar alguns que escapassem e para nos dar uma estaca no seu santo lugar.', ref:'Ed 9:8'},
    {game:'lacuna', w:'graça', ops:['guerra','fome']},
    {nar:'Esdras confessou que Deus os castigara menos do que mereciam as suas iniquidades, e terminou dizendo: ninguém há que possa estar na tua presença por causa disto.', ref:'Ed 9:13-15'},
    {game:'texto', q:'O que Esdras reconheceu sobre o castigo do exílio?', ops:['Foi menor do que o pecado merecia','Foi injusto','Foi maior do que deviam'], ref:'Ed 9:13', tip:'Misericórdia no meio do juízo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ainda há esperança', ref:'Ed 10', bg:'portas', cue:'alianca', flags:{gente:[{id:'secanias',nm:'Secanias',r:'laC',x:150},{...ESD, x:220},{id:'povo',nm:'Judeu',k:'woman',r:'laE',x:280,ex:'chora'}]},
   hot:[{n:'esperanca',x:300,y:240,label:'Tremendo na chuva'}], beats:[
    {nar:'Enquanto Esdras orava chorando, prostrado diante da Casa de Deus, ajuntou-se a ele uma grande congregação, e o povo chorava com grande choro.', ref:'Ed 10:1'},
    {who:'Secanias', t:'Nós temos transgredido contra o nosso Deus; porém, no tocante a isto, ainda há esperança para Israel.', ref:'Ed 10:2'},
    {game:'lacuna', w:'esperança', ops:['tempo','ouro']},
    {nar:'Todo o povo se assentou na praça da Casa de Deus, tremendo por causa deste negócio e por causa das grandes chuvas, e respondeu em alta voz: assim como disseste, assim convém que façamos.', ref:'Ed 10:9,12'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Os príncipes contam o pecado','Esdras rasga as vestes','Estou confuso e envergonhado','O povo se ajunta chorando','Secanias: ainda há esperança','O povo responde: assim faremos'], ref:'Ed 9–10', done:'A confissão sincera de um homem levou um povo inteiro ao arrependimento; e no meio da culpa alguém disse: ainda há esperança.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Nós temos transgredido contra o nosso Deus; porém... ainda há esperança para Israel', ref:'Ed 10:2'}
  ]}
 ],
 notes:{
  misturas:{tipo:'teo', t:'Por que isso importava', p:['A lei proibia casamento com os povos de Canaã porque eles desviariam os filhos de Israel para outros deuses (Dt 7:3-4). Foi o que aconteceu com Salomão (1Rs 11:1-4; Ne 13:26).','O problema não era a origem, mas a fé: Raabe e Rute, estrangeiras que confiaram no Senhor, entraram na linhagem de Davi e de Jesus (Mt 1:5). Esdras via o risco de o pequeno povo que voltou perder de novo a sua fé, a causa do exílio.'], src:'Dt 7:1-6; 1Rs 11:1-8; Rt 1:16; Ed 9:1-2,10-12; Ne 13:23-27; 2Co 6:14.'},
  restante:{tipo:'teo', t:'Uma estaca no lugar santo', p:['Esdras chama a volta de "um pequeno momento de graça": Deus deixou um resto, uma estaca firme no seu lugar santo, e deu um pouco de vida no cativeiro (Ed 9:8-9).','A oração não pede nada; só confessa. Ele reconhece que Deus é justo e que o castigo foi menor do que mereciam (Ed 9:13,15). Como Daniel e Neemias, Esdras ora dizendo "nós" (Dn 9:5; Ne 1:6).'], src:'Ed 9:5-15; Dn 9:4-19; Ne 1:5-11; Sl 103:10.'},
  esperanca:{tipo:'hist', t:'Tremendo na chuva', p:['No nono mês, época das chuvas de inverno, todo o povo se reuniu na praça do templo e tremeu com a chuva e com o peso do pecado (Ed 10:9). Secanias disse: ainda há esperança (Ed 10:2).','A solução foi dolorosa e examinada caso a caso durante três meses (Ed 10:13-17). O livro termina com a lista dos que tinham pecado, inclusive sacerdotes: ninguém estava acima da Palavra (Ed 10:18-44).'], src:'Ed 10; Jl 2:12-13; 2Co 7:10.'}
 },
 endTitle:'Ainda há esperança', endText:'Os líderes contaram a Esdras que muitos, até sacerdotes, tinham se casado com mulheres dos povos que adoravam ídolos, como Deus tinha proibido para proteger a fé de Israel. Esdras rasgou as roupas e se sentou em silêncio até a tarde. Depois, de joelhos, orou: meu Deus, estou envergonhado; as nossas iniquidades são maiores que a nossa cabeça. Ele reconheceu que o castigo do exílio tinha sido menor do que mereciam. Muitos se juntaram a ele chorando, e Secanias disse: nós pecamos, mas ainda há esperança. Tremendo na chuva, o povo prometeu obedecer.',
 events:[['O pecado revelado','Ed 9:1'],['Esdras rasga as vestes','Ed 9:3'],['Confuso e envergonhado','Ed 9:6'],['Um pequeno momento de graça','Ed 9:8'],['Ainda há esperança','Ed 10:2'],['Tremendo na chuva','Ed 10:9']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar.','1Jo 1:9'],['A tristeza segundo Deus opera arrependimento para a salvação.','2Co 7:10'],['Não vos prendais a um jugo desigual com os infiéis.','2Co 6:14']]},
 promessa:{t:'Para quem se arrepende, ainda há esperança', ref:'Ed 10:2'},
 versiculo:{v:'Nós temos transgredido contra o nosso Deus; porém... ainda há esperança para Israel', ref:'Ed 10:2'},
 conversa:['O que Esdras fez quando soube do pecado? (Ed 9:3)','Por que Esdras disse "nossas iniquidades"? (Ed 9:6)','O que Secanias disse? (Ed 10:2)'],
 read:'Leiam Esdras 9:5-9 e 1 João 1:8-9. Perguntem: como eu reajo quando vejo pecado em mim e no meu povo?',
 estudo:{
  leitura:'Deuteronômio 7:1-6; Esdras 9–10; Neemias 1:4-11; Daniel 9:3-19; 2 Coríntios 6:14 – 7:1; 7:10; 1 João 1:8-9',
  interpretar:[
   {q:'Por que os casamentos mistos eram um problema?',
    ops:['Porque desviavam o povo para outros deuses, como a lei avisava','Porque os pais das noivas pediam terras e dinheiro em troca do casamento','Porque as famílias ficavam grandes demais para morar em Jerusalém'],
    com:'Porque fariam desviar teus filhos de mim, para que servissem a outros deuses (Dt 7:4). Rute e Raabe, que creram, foram acolhidas.', refs:'Dt 7:3-4; Ed 9:1-2; Rt 1:16'},
   {q:'O que a oração de Esdras ensina sobre confessar?',
    com:'Ele se inclui no pecado do povo, reconhece a justiça de Deus e a sua graça, e não dá desculpas (Ed 9:6-15).', refs:'Ed 9:6-15'},
   {q:'O que Secanias trouxe naquela hora?',
    ops:['Esperança junto com a confissão','Dinheiro para pagar a viagem','Uma carta do rei da Pérsia'],
    com:'Nós temos transgredido... porém, no tocante a isto, ainda há esperança para Israel (Ed 10:2).', refs:'Ed 10:2-4'}
  ],
  comparar:{t:'orar dizendo "nós"', passagens:[
    {ref:'Ed 9:6', t:'As nossas iniquidades se multiplicaram sobre a nossa cabeça.'},
    {ref:'Dn 9:5', t:'Pecamos, e cometemos iniquidades.'},
    {ref:'Ne 1:6', t:'Os pecados dos filhos de Israel, que pecamos contra ti.'}],
   q:'O que essas passagens mostram?',
   com:'Esdras, Daniel e Neemias se colocaram junto com o povo diante de Deus, como intercessores.'},
  cristo:'Esdras levou o pecado do povo como se fosse seu e orou envergonhado diante de Deus. Jesus fez muito mais: não tinha pecado, mas levou os nossos pecados sobre si (2Co 5:21; 1Pe 2:24). Por isso, para quem confessa, sempre há esperança: ele é fiel e justo para nos perdoar (1Jo 1:9).',
  aplicar:['Ore hoje pelo seu país ou igreja dizendo "nós", como Esdras.','Há algo que está desviando o seu coração de Deus? Confesse e dê um passo concreto.']
 }});

})();
