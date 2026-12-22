/* Salmos por blocos, lote 2: Sl 22 – 41 (com o 51). */
window.CAPS = window.CAPS || [];
(function(){
const REINO = {era:'reino', eraName:'O reino: Samuel, Saul e Davi'};
const DAVI = {id:'davi', nm:'Davi', r:'laE'}, DAVIV = {id:'davi', nm:'Davi', k:'old', r:'laE'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:110},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:170},{id:'povo',nm:'Israelita',r:'laA',x:230},{id:'povo',nm:'Israelita',k:'old',r:'laD',x:290}];

/* ===================== Sl 22 ===================== */
CAPS.push({...REINO, id:'sl-08', title:'Salmo 22: Deus meu, por que me desamparaste?', ref:'Sl 22',
 scenes:[
  {place:'Por que me desamparaste?', ref:'Sl 22:1-11', bg:'luto', cue:'luto', flags:{gente:[{...DAVI, x:200, ex:'chora'}]},
   hot:[{n:'clamor',x:300,y:240,label:'O grito que Jesus repetiu'}], beats:[
    {who:'Davi', t:'Deus meu, Deus meu, por que me desamparaste? Por que te alongas das palavras do meu bramido?', ref:'Sl 22:1'},
    {game:'lacuna', w:'desamparaste', ops:['chamaste','levantaste']},
    {nar:'Todos os que me veem zombam de mim, estendem os lábios e meneiam a cabeça, dizendo: confiou no Senhor, que o livre.', ref:'Sl 22:7-8'},
    {game:'texto', q:'Quem gritou as palavras do Salmo 22:1 na cruz?', ops:['Jesus','Pedro','Pilatos'], ref:'Sl 22:1; Mt 27:46', tip:'Na hora nona.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Traspassaram-me as mãos e os pés', ref:'Sl 22:12-21', bg:'redemoinho', cue:'luto', flags:{gente:[{...DAVI, x:200, ex:'chora'}]},
   hot:[{n:'cruz',x:300,y:240,label:'Mil anos antes da cruz'}], beats:[
    {who:'Davi', t:'Traspassaram-me as mãos e os pés. Repartem entre si as minhas vestes e lançam sortes sobre a minha túnica.', ref:'Sl 22:16,18'},
    {game:'lacuna', w:'sortes', ops:['pedras','flores']},
    {game:'texto', q:'Que detalhe deste salmo os soldados cumpriram na cruz?', ops:['Repartiram as vestes e lançaram sortes sobre a túnica','Quebraram as pernas','Deram vinagre a Davi'], ref:'Sl 22:18; Jo 19:23-24', tip:'João diz: para que se cumprisse a Escritura.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Declararei o teu nome aos meus irmãos', ref:'Sl 22:22-31', bg:'templo', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'virada',x:300,y:240,label:'Do grito ao louvor'}], beats:[
    {who:'Davi', t:'Então, declararei o teu nome aos meus irmãos; louvar-te-ei no meio da congregação.', ref:'Sl 22:22'},
    {game:'lacuna', w:'irmãos', ops:['inimigos','servos']},
    {nar:'Todos os limites da terra se lembrarão e se converterão ao Senhor. Uma semente o servirá; virão e anunciarão a sua justiça a um povo que nascer, que ele o fez.', ref:'Sl 22:27,30-31'},
    {game:'ordem', prompt:'Ponha os versos na ordem do salmo.', items:['Deus meu, por que me desamparaste?','Todos zombam de mim','Confiou no Senhor, que o livre','Traspassaram-me as mãos e os pés','Lançam sortes sobre a túnica','Declararei o teu nome aos meus irmãos'], ref:'Sl 22', done:'O salmo começa com o grito da cruz e termina com as nações se convertendo: "ele o fez". Jesus orou este salmo inteiro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Deus meu, Deus meu, por que me desamparaste?', ref:'Sl 22:1'}
  ]}
 ],
 notes:{
  clamor:{tipo:'teo', t:'O grito que Jesus repetiu', p:['Davi descreve um sofrimento extremo: abandono de Deus, zombaria, cercado como por touros e cães (Sl 22:1-16). Ao mesmo tempo, lembra que os pais confiaram e foram livrados (Sl 22:4-5).','Na cruz, Jesus gritou o primeiro verso: Eli, Eli, lamá sabactâni? (Mt 27:46). Os que passavam zombavam com as palavras do verso 8: confiou em Deus, livre-o agora (Mt 27:43).'], src:'Sl 22:1-11; Mt 27:39-46; Mc 15:34.'},
  cruz:{tipo:'teo', t:'Mil anos antes da cruz', p:['Davi escreveu cerca de mil anos antes de Jesus e séculos antes de a crucificação ser inventada pelos persas e romanos. Mesmo assim, o salmo fala de mãos e pés traspassados, ossos à mostra, sede extrema e roupas sorteadas (Sl 22:14-18).','João conta que os soldados dividiram as vestes e sortearam a túnica sem costura, "para que se cumprisse a Escritura" (Jo 19:23-24).'], src:'Sl 22:12-21; Jo 19:23-28; 20:25.'},
  virada:{tipo:'teo', t:'Do grito ao louvor', p:['No verso 21, o salmo vira: tu me ouviste. Daí em diante, só louvor: declararei o teu nome aos meus irmãos (Sl 22:22). Hebreus coloca essas palavras na boca de Jesus ressuscitado (Hb 2:11-12).','O fim vai até os confins da terra e às gerações futuras, e termina com "ele o fez" (Sl 22:27-31), parecido com o "está consumado" de Jesus (Jo 19:30).'], src:'Sl 22:21-31; Jo 19:30; 20:17; Hb 2:11-12.'}
 },
 endTitle:'Do abandono à vitória', endText:'O Salmo 22 começa com um grito: Deus meu, Deus meu, por que me desamparaste? Davi descreve um sofrimento terrível: todos zombam dele, dizendo "confiou no Senhor, que o livre"; furaram as suas mãos e pés; repartiram as suas roupas e tiraram sorte sobre a túnica. Mil anos depois, tudo isso aconteceu com Jesus na cruz, e ele mesmo gritou o primeiro verso. Mas o salmo não termina no grito: Deus ouviu, e vem o louvor. Anunciarei o teu nome aos meus irmãos; os confins da terra se voltarão para o Senhor, e as gerações dirão: ele o fez.',
 events:[['Por que me desamparaste?','Sl 22:1'],['Todos zombam de mim','Sl 22:7'],['Confiou no Senhor','Sl 22:8'],['Traspassaram-me as mãos','Sl 22:16'],['Sortes sobre a túnica','Sl 22:18'],['Declararei o teu nome','Sl 22:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eli, Eli, lamá sabactâni? Isto é: Deus meu, Deus meu, por que me desamparaste?','Mt 27:46'],['Repartiram entre si as minhas vestes e sobre a minha túnica lançaram sortes.','Jo 19:24'],['Anunciarei o teu nome a meus irmãos.','Hb 2:12']]},
 promessa:{t:'O Senhor ouve o aflito e não esconde dele o rosto', ref:'Sl 22:24'},
 versiculo:{v:'Deus meu, Deus meu, por que me desamparaste?', ref:'Sl 22:1'},
 conversa:['Quem gritou o primeiro verso do Salmo 22 na cruz? (Mt 27:46)','O que fizeram com as vestes? (Sl 22:18)','Como o salmo termina? (Sl 22:31)'],
 read:'Leiam o Salmo 22 e Mateus 27:35-46. Perguntem: por que Jesus foi desamparado em meu lugar?',
 estudo:{
  leitura:'Salmo 22; Isaías 53; Mateus 27:33-50; João 19:23-30; Hebreus 2:10-12',
  interpretar:[
   {q:'Por que Jesus gritou o Salmo 22:1 na cruz?',
    ops:['Sentiu o abandono do Pai ao carregar o nosso pecado e apontou para todo o salmo','Queria mostrar que tinha se arrependido de ter vindo ao mundo e pedia ajuda aos discípulos','Tinha esquecido a promessa do Pai e achava que tudo estava perdido para sempre'],
    com:'Deus meu, Deus meu, por que me desamparaste? (Mt 27:46; 2Co 5:21).', refs:'Sl 22:1; Mt 27:46; 2Co 5:21'},
   {q:'Que detalhes do salmo se cumpriram na cruz?',
    com:'Zombaria (22:7-8), mãos e pés traspassados (22:16), sede (22:15) e vestes sorteadas (22:18) (Mt 27:39-43; Jo 19:23-28).', refs:'Sl 22:7-18; Jo 19:23-28'},
   {q:'Como o salmo termina?',
    ops:['Com louvor e as nações voltando-se para o Senhor','Com um lamento e o justo sozinho no meio dos inimigos','Com vingança e as nações sendo todas destruídas'],
    com:'Todos os limites da terra se lembrarão e se converterão ao Senhor (Sl 22:27).', refs:'Sl 22:22-31'}
  ],
  comparar:{t:'a túnica sorteada', passagens:[
    {ref:'Sl 22:18', t:'Repartem entre si as minhas vestes e lançam sortes sobre a minha túnica.'},
    {ref:'Jo 19:24', t:'Para que se cumprisse a Escritura que diz: Repartiram entre si as minhas vestes.'},
    {ref:'Lc 24:44', t:'Convinha que se cumprisse tudo o que de mim estava escrito... nos Salmos.'}],
   q:'O que essas passagens mostram?',
   com:'O próprio Jesus disse que os Salmos falavam dele, e a cruz mostrou isso em detalhes.'},
  cristo:'O Salmo 22 é o salmo da cruz. Jesus gritou o seu primeiro verso e cumpriu os seus detalhes: as zombarias, as mãos e os pés traspassados, a túnica sorteada. Ele foi desamparado para que nós nunca sejamos (Hb 13:5). E, ressuscitado, chamou os discípulos de irmãos (Jo 20:17), cumprindo o fim do salmo: declararei o teu nome aos meus irmãos.',
  aplicar:['Leia o Salmo 22 devagar e agradeça a Jesus por cada sofrimento que ele suportou.','Quando se sentir abandonado, ore com honestidade, como no salmo, e lembre que Deus ouviu.']
 }});

/* ===================== Sl 23–24 ===================== */
CAPS.push({...REINO, id:'sl-09', title:'Salmos 23–24: o Senhor é o meu pastor; levantai, ó portas', ref:'Sl 23–24',
 scenes:[
  {place:'Verdes pastos', ref:'Sl 23:1-3', bg:'campina', cue:'alianca', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'pastor',x:300,y:240,label:'Um pastor que cantava'}], beats:[
    {who:'Davi', t:'O Senhor é o meu pastor; nada me faltará. Deitar-me faz em verdes pastos, guia-me mansamente a águas tranquilas.', ref:'Sl 23:1-2'},
    {game:'lacuna', w:'pastor', ops:['rei','juiz']},
    {nar:'Refrigera a minha alma; guia-me pelas veredas da justiça, por amor do seu nome.', ref:'Sl 23:3'},
    {game:'texto', q:'O que o pastor faz pela ovelha no Salmo 23?', ops:['Dá pasto, água, descanso e guia','Vende a ovelha','Deixa a ovelha sozinha'], ref:'Sl 23:1-3', tip:'Nada me faltará.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O vale da sombra da morte', ref:'Sl 23:4-6', bg:'caverna', cue:'sonho', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'vale',x:300,y:240,label:'A vara e o cajado'}], beats:[
    {who:'Davi', t:'Ainda que eu andasse pelo vale da sombra da morte, não temeria mal algum, porque tu estás comigo; a tua vara e o teu cajado me consolam.', ref:'Sl 23:4'},
    {game:'lacuna', w:'comigo', ops:['longe','calado']},
    {who:'Davi', t:'Certamente que a bondade e a misericórdia me seguirão todos os dias da minha vida, e habitarei na Casa do Senhor por longos dias.', ref:'Sl 23:6'},
    {game:'texto', q:'Por que Davi não temia no vale escuro?', ops:['Porque o pastor estava com ele','Porque não havia perigo','Porque tinha espada'], ref:'Sl 23:4', tip:'"Tu estás comigo."'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Rei da Glória', ref:'Sl 24', bg:'portas', cue:'alianca', flags:{aberto:true, gloria:true, gente:POVO},
   hot:[{n:'portas',x:300,y:240,label:'Quem subirá ao monte?'}], beats:[
    {nar:'Do Senhor é a terra e a sua plenitude, o mundo e aqueles que nele habitam.', ref:'Sl 24:1'},
    {nar:'Levantai, ó portas, as vossas cabeças; levantai-vos, ó entradas eternas, e entrará o Rei da Glória. Quem é este Rei da Glória? O Senhor forte e poderoso.', ref:'Sl 24:7-8'},
    {game:'lacuna', w:'Glória', ops:['Guerra','Paz']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['O Senhor é o meu pastor','Verdes pastos e águas tranquilas','O vale da sombra da morte','Bondade e misericórdia me seguirão','Do Senhor é a terra','Levantai, ó portas'], ref:'Sl 23–24', done:'O pastor que guia a ovelha pelo vale é o mesmo Rei da Glória que entra pelas portas eternas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor é o meu pastor; nada me faltará', ref:'Sl 23:1'}
  ]}
 ],
 notes:{
  pastor:{tipo:'hist', t:'Um pastor que cantava', p:['Davi cuidou de ovelhas desde menino e lutou com leão e urso para protegê-las (1Sm 16:11; 17:34-35). No Salmo 23, ele se vê como ovelha e Deus como o seu pastor.','O pastor faz deitar em pastos verdes e leva a águas tranquilas, porque ovelhas têm medo de correnteza (Sl 23:2). Guia pelas veredas certas "por amor do seu nome": a honra do pastor está em cuidar bem das ovelhas (Sl 23:3).'], src:'1Sm 16:11; 17:34-37; Sl 23:1-3; Ez 34:11-16.'},
  vale:{tipo:'teo', t:'A vara e o cajado', p:['No vale escuro, a voz do salmo muda: de "ele" para "tu". Não temerei, porque tu estás comigo (Sl 23:4). A vara defendia das feras; o cajado puxava a ovelha de volta.','O salmo termina numa mesa preparada diante dos inimigos, cabeça ungida, cálice transbordando, e bondade e misericórdia "seguindo" (como quem persegue) a vida inteira (Sl 23:5-6).'], src:'Sl 23:4-6; Is 43:2; Jo 10:11,27-28.'},
  portas:{tipo:'teo', t:'Quem subirá ao monte?', p:['O Salmo 24 era provavelmente cantado quando a arca subiu a Jerusalém (2Sm 6; 1Cr 15). Quem pode subir ao monte do Senhor? O limpo de mãos e puro de coração (Sl 24:3-4).','Então as portas da cidade são chamadas a se abrir para o Rei da Glória, o Senhor dos Exércitos (Sl 24:7-10). A igreja antiga cantava este salmo na Ascensão de Jesus.'], src:'2Sm 6:12-17; 1Cr 15:25-28; Sl 24; At 1:9-11; Hb 9:24.'}
 },
 endTitle:'O pastor e o Rei', endText:'Davi, que foi pastor de ovelhas, cantou: o Senhor é o meu pastor, nada me faltará. Ele me faz descansar em pastos verdes e me leva a águas tranquilas; restaura a minha alma e me guia pelo caminho certo. Mesmo que eu ande pelo vale da sombra da morte, não terei medo, porque tu estás comigo. A bondade e a misericórdia me seguirão todos os dias, e eu morarei na casa do Senhor. O Salmo 24 diz: do Senhor é a terra e tudo o que nela há. Abram-se as portas, para que entre o Rei da Glória! Quem é ele? O Senhor forte e poderoso.',
 events:[['O Senhor é o meu pastor','Sl 23:1'],['Verdes pastos','Sl 23:2'],['O vale da sombra da morte','Sl 23:4'],['Bondade e misericórdia','Sl 23:6'],['Do Senhor é a terra','Sl 24:1'],['Levantai, ó portas','Sl 24:7']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu sou o bom Pastor; o bom Pastor dá a sua vida pelas ovelhas.','Jo 10:11'],['As minhas ovelhas ouvem a minha voz.','Jo 10:27'],['O grande Pastor das ovelhas.','Hb 13:20']]},
 promessa:{t:'O pastor está com as ovelhas no vale escuro', ref:'Sl 23:4'},
 versiculo:{v:'O Senhor é o meu pastor; nada me faltará', ref:'Sl 23:1'},
 conversa:['O que o pastor faz no Salmo 23:2?','Por que Davi não temia no vale? (Sl 23:4)','Quem é o Rei da Glória? (Sl 24:8)'],
 read:'Leiam o Salmo 23 e João 10:11-15. Perguntem: Jesus é o meu pastor?',
 estudo:{
  leitura:'1 Samuel 17:34-37; Salmos 23–24; Ezequiel 34:11-16; João 10:1-30; Hebreus 13:20-21; 1 Pedro 2:25',
  interpretar:[
   {q:'Por que Davi escolheu a imagem do pastor?',
    ops:['Porque foi pastor e sabia como uma ovelha depende do pastor','Porque era a imagem preferida dos reis do Egito e de toda a região','Porque queria que o povo voltasse a criar ovelhas em Israel'],
    com:'O Senhor é o meu pastor; nada me faltará (Sl 23:1; 1Sm 17:34-35).', refs:'Sl 23:1; 1Sm 17:34-35'},
   {q:'O que muda no verso 4?',
    com:'Davi passa a falar diretamente com Deus: "tu estás comigo". No vale escuro, a presença é o que mais importa (Sl 23:4).', refs:'Sl 23:4'},
   {q:'Quem pode subir ao monte do Senhor, segundo o Salmo 24?',
    ops:['O limpo de mãos e puro de coração','O forte de braços e rico de bens','O filho de sacerdote e de levita'],
    com:'Aquele que é limpo de mãos e puro de coração (Sl 24:3-4).', refs:'Sl 24:3-6'}
  ],
  comparar:{t:'o Pastor', passagens:[
    {ref:'Sl 23:1', t:'O Senhor é o meu pastor; nada me faltará.'},
    {ref:'Ez 34:23', t:'Suscitarei sobre elas um só Pastor, e ele as apascentará: o meu servo Davi.'},
    {ref:'Jo 10:11', t:'Eu sou o bom Pastor; o bom Pastor dá a sua vida pelas ovelhas.'}],
   q:'O que essas passagens mostram?',
   com:'O Senhor pastor de Davi prometeu um Pastor da linhagem de Davi: Jesus, que dá a vida pelas ovelhas.'},
  cristo:'Davi disse: o Senhor é o meu pastor. Jesus disse: eu sou o bom Pastor, e o bom Pastor dá a vida pelas ovelhas (Jo 10:11). Ele andou pelo vale da sombra da morte por nós e saiu vitorioso, e agora caminha conosco por ele. E o Rei da Glória que entra pelas portas eternas é o mesmo Jesus que subiu ao céu (At 1:9; Hb 9:24).',
  aplicar:['Decore o Salmo 23 com a sua família.','Num momento de medo, repita: tu estás comigo.']
 }});

/* ===================== Sl 25–28 ===================== */
CAPS.push({...REINO, id:'sl-10', title:'Salmos 25–28: a ti, Senhor, levanto a minha alma', ref:'Sl 25–28',
 scenes:[
  {place:'Ensina-me as tuas veredas', ref:'Sl 25–26', bg:'estrada', cue:'sonho', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'veredas',x:300,y:240,label:'Um salmo em ordem alfabética'}], beats:[
    {who:'Davi', t:'A ti, Senhor, levanto a minha alma. Faze-me saber os teus caminhos, Senhor; ensina-me as tuas veredas.', ref:'Sl 25:1,4'},
    {game:'lacuna', w:'veredas', ops:['riquezas','batalhas']},
    {who:'Davi', t:'Não te lembres dos pecados da minha mocidade, nem das minhas transgressões; mas, segundo a tua misericórdia, lembra-te de mim.', ref:'Sl 25:7'},
    {game:'texto', q:'O que Davi pediu no Salmo 25:4?', ops:['Que Deus lhe ensinasse os seus caminhos','Riquezas','Vitória na guerra'], ref:'Sl 25:4', tip:'Um aluno diante do mestre.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A minha luz e a minha salvação', ref:'Sl 27', bg:'templo', cue:'alianca', flags:{gloria:true, gente:[{...DAVI, x:200}]},
   hot:[{n:'umacoisa',x:300,y:240,label:'Uma coisa pedi ao Senhor'}], beats:[
    {who:'Davi', t:'O Senhor é a minha luz e a minha salvação; a quem temerei? O Senhor é a força da minha vida; de quem me recearei?', ref:'Sl 27:1'},
    {game:'lacuna', w:'luz', ops:['espada','sombra']},
    {who:'Davi', t:'Uma coisa pedi ao Senhor e a buscarei: que possa morar na Casa do Senhor todos os dias da minha vida, para contemplar a formosura do Senhor.', ref:'Sl 27:4'},
    {game:'texto', q:'Qual era a "uma coisa" que Davi pedia?', ops:['Morar na casa do Senhor e contemplar a sua beleza','Ter um palácio maior','Vencer Saul'], ref:'Sl 27:4', tip:'O seu maior desejo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Espera no Senhor', ref:'Sl 27:13 – 28:9', bg:'campo', cue:'alianca', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'espera',x:300,y:240,label:'A minha força e o meu escudo'}], beats:[
    {who:'Davi', t:'Espera no Senhor, anima-te, e ele fortalecerá o teu coração; espera, pois, no Senhor.', ref:'Sl 27:14'},
    {game:'lacuna', w:'Espera', ops:['Corre','Foge']},
    {who:'Davi', t:'O Senhor é a minha força e o meu escudo; nele confiou o meu coração, e fui socorrido.', ref:'Sl 28:7'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['A ti, Senhor, levanto a minha alma','Ensina-me as tuas veredas','O Senhor é a minha luz','Uma coisa pedi ao Senhor','Espera no Senhor, anima-te','O Senhor é a minha força e o meu escudo'], ref:'Sl 25–28', done:'Davi levantou a alma, pediu para aprender, desejou a presença de Deus acima de tudo e aprendeu a esperar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor é a minha luz e a minha salvação; a quem temerei?', ref:'Sl 27:1'}
  ]}
 ],
 notes:{
  veredas:{tipo:'teo', t:'Um salmo em ordem alfabética', p:['O Salmo 25 é um acróstico: cada verso começa com uma letra do alfabeto hebraico, talvez para ser decorado. É uma oração de quem quer aprender o caminho de Deus (Sl 25:4-5).','Davi pede perdão pelos pecados da juventude e confia que Deus ensina os humildes e os pecadores que se voltam para ele (Sl 25:7-9). O Salmo 26 pede que Deus examine o coração (Sl 26:2).'], src:'Sl 25; 26; 119:33-35; Mt 11:29.'},
  umacoisa:{tipo:'teo', t:'Uma coisa pedi ao Senhor', p:['Com Deus como luz e salvação, Davi não teme nem um exército (Sl 27:1-3). O seu único grande desejo é estar na casa do Senhor, contemplar a sua formosura e buscá-lo (Sl 27:4,8).','"Buscai o meu rosto", diz Deus; "o teu rosto, Senhor, buscarei", responde Davi (Sl 27:8). Jesus disse a Marta algo parecido: uma só coisa é necessária, e Maria escolheu a boa parte (Lc 10:42).'], src:'Sl 27:1-10; 84:10; Lc 10:38-42; Fp 3:13-14.'},
  espera:{tipo:'teo', t:'A minha força e o meu escudo', p:['O Salmo 27 termina com um conselho que Davi dá a si mesmo: espera no Senhor, anima-te (Sl 27:14). Esperar não é ficar parado, mas confiar enquanto Deus age.','O Salmo 28 começa clamando e termina louvando: o Senhor é a minha força e o meu escudo... fui socorrido (Sl 28:6-7). Ele pede também pelo povo: apascenta-os e exalta-os para sempre (Sl 28:9).'], src:'Sl 27:13-14; 28; Is 40:31.'}
 },
 endTitle:'Uma coisa', endText:'Davi orou: a ti, Senhor, levanto a minha alma; mostra-me os teus caminhos e ensina-me as tuas veredas; não te lembres dos pecados da minha juventude, mas lembra-te de mim segundo a tua misericórdia. E cantou: o Senhor é a minha luz e a minha salvação; de quem terei medo? Uma coisa pedi ao Senhor e vou buscar: morar na casa do Senhor todos os dias da minha vida, para contemplar a sua beleza. E aconselhou a si mesmo: espera no Senhor, tem coragem, e ele fortalecerá o teu coração. O Senhor é a minha força e o meu escudo.',
 events:[['A ti levanto a minha alma','Sl 25:1'],['Ensina-me as tuas veredas','Sl 25:4'],['A minha luz e a minha salvação','Sl 27:1'],['Uma coisa pedi','Sl 27:4'],['Espera no Senhor','Sl 27:14'],['A minha força e o meu escudo','Sl 28:7']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu sou a luz do mundo; quem me segue não andará em trevas.','Jo 8:12'],['Uma só coisa é necessária; e Maria escolheu a boa parte.','Lc 10:42'],['Aprendei de mim, que sou manso e humilde de coração.','Mt 11:29']]},
 promessa:{t:'Quem espera no Senhor é fortalecido', ref:'Sl 27:14'},
 versiculo:{v:'O Senhor é a minha luz e a minha salvação; a quem temerei?', ref:'Sl 27:1'},
 conversa:['O que Davi pediu no Salmo 25:4?','Qual era a "uma coisa" de Davi? (Sl 27:4)','Que conselho Davi dá em Sl 27:14?'],
 read:'Leiam o Salmo 27 e Lucas 10:38-42. Perguntem: qual é a "uma coisa" mais importante para mim?',
 estudo:{
  leitura:'Salmos 25–28; 84:10; Isaías 40:28-31; Lucas 10:38-42; João 8:12; Filipenses 3:7-14',
  interpretar:[
   {q:'Que tipo de oração é o Salmo 25?',
    ops:['Um pedido para aprender os caminhos de Deus e ser perdoado','Um agradecimento pela vitória de Davi sobre os filisteus','Um cântico de festa para a coroação de um novo rei'],
    com:'Faze-me saber os teus caminhos... não te lembres dos pecados da minha mocidade (Sl 25:4,7).', refs:'Sl 25:4-11'},
   {q:'Por que Davi não temia, mesmo cercado de inimigos?',
    com:'Porque o Senhor era a sua luz, salvação e força (Sl 27:1-3).', refs:'Sl 27:1-3'},
   {q:'O que significa "esperar no Senhor"?',
    ops:['Confiar com coragem enquanto Deus age','Ficar parado e não fazer mais nada','Marcar um prazo para Deus responder'],
    com:'Espera no Senhor, anima-te, e ele fortalecerá o teu coração (Sl 27:14).', refs:'Sl 27:13-14; Is 40:31'}
  ],
  comparar:{t:'a luz', passagens:[
    {ref:'Sl 27:1', t:'O Senhor é a minha luz e a minha salvação.'},
    {ref:'Is 60:19', t:'O Senhor será a tua luz perpétua.'},
    {ref:'Jo 8:12', t:'Eu sou a luz do mundo.'}],
   q:'O que essas passagens mostram?',
   com:'A luz que Davi encontrou em Deus brilha plenamente em Jesus.'},
  cristo:'Davi desejava uma coisa: morar na casa do Senhor e contemplar a sua beleza. Em Jesus, a beleza de Deus apareceu entre nós (Jo 1:14), e ele mesmo é o caminho para a casa do Pai (Jo 14:2-6). Ele é a luz do mundo e o mestre manso que ensina os humildes (Jo 8:12; Mt 11:29).',
  aplicar:['Escreva qual é a sua "uma coisa" e ore sobre ela.','Peça a Deus esta semana: ensina-me as tuas veredas.']
 }});

/* ===================== Sl 29–31 ===================== */
CAPS.push({...REINO, id:'sl-11', title:'Salmos 29–31: o choro dura uma noite; a alegria vem pela manhã', ref:'Sl 29–31',
 scenes:[
  {place:'A voz do Senhor', ref:'Sl 29', bg:'redemoinho', cue:'alianca', flags:{},
   hot:[{n:'voz',x:300,y:240,label:'Sete vezes a voz'}], beats:[
    {nar:'Dai ao Senhor a glória devida ao seu nome; adorai o Senhor na beleza da santidade. A voz do Senhor ouve-se sobre as águas; o Deus da glória troveja.', ref:'Sl 29:2-3'},
    {game:'lacuna', w:'voz', ops:['mão','casa']},
    {nar:'O Senhor dará força ao seu povo; o Senhor abençoará o seu povo com paz.', ref:'Sl 29:11'},
    {game:'texto', q:'Como termina o salmo da tempestade?', ops:['Com força e paz para o povo','Com destruição','Com medo'], ref:'Sl 29:11', tip:'O Senhor da tempestade dá paz.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A alegria vem pela manhã', ref:'Sl 30', bg:'campina', cue:'alianca', flags:{gente:[{...DAVI, x:200, ex:'ri'}]},
   hot:[{n:'manha2',x:300,y:240,label:'Do pranto à dança'}], beats:[
    {who:'Davi', t:'Porque a sua ira dura só um momento; no seu favor está a vida. O choro pode durar uma noite, mas a alegria vem pela manhã.', ref:'Sl 30:5'},
    {game:'lacuna', w:'manhã', ops:['guerra','noite']},
    {who:'Davi', t:'Tornaste o meu pranto em folguedo; desataste o meu pano de saco e me cingiste de alegria.', ref:'Sl 30:11'},
    {game:'texto', q:'Quanto dura o choro, segundo o Salmo 30:5?', ops:['Uma noite; a alegria vem pela manhã','Para sempre','Um ano'], ref:'Sl 30:5', tip:'Depois da noite vem o dia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Nas tuas mãos', ref:'Sl 31', bg:'caverna', cue:'sonho', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'maos2',x:300,y:240,label:'As últimas palavras de Jesus'}], beats:[
    {who:'Davi', t:'Nas tuas mãos encomendo o meu espírito; tu me remiste, Senhor, Deus da verdade.', ref:'Sl 31:5'},
    {game:'lacuna', w:'espírito', ops:['ouro','reino']},
    {who:'Davi', t:'Mas eu confiei em ti, Senhor; e disse: tu és o meu Deus. Os meus tempos estão nas tuas mãos.', ref:'Sl 31:14-15'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Dai ao Senhor a glória','A voz do Senhor sobre as águas','O choro pode durar uma noite','Tornaste o meu pranto em folguedo','Nas tuas mãos encomendo o meu espírito','Os meus tempos estão nas tuas mãos'], ref:'Sl 29–31', done:'O Deus da tempestade dá paz; a noite de choro termina em alegria; e nas suas mãos estão o espírito e os tempos dos seus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O choro pode durar uma noite, mas a alegria vem pela manhã', ref:'Sl 30:5'}
  ]}
 ],
 notes:{
  voz:{tipo:'hist', t:'Sete vezes a voz', p:['O Salmo 29 descreve uma tempestade que vem do Mediterrâneo, quebra os cedros do Líbano e chega ao deserto de Cades (Sl 29:3-8). Sete vezes aparece "a voz do Senhor".','Os cananeus diziam que Baal era o deus do trovão. Davi responde: é o Senhor quem troveja e reina sobre o dilúvio (Sl 29:10). E o mesmo Deus poderoso dá paz ao seu povo (Sl 29:11).'], src:'Sl 29; 1Rs 18:24-39; Mc 4:39-41.'},
  manha2:{tipo:'teo', t:'Do pranto à dança', p:['O Salmo 30 tem o título "na dedicação da casa". Davi conta que, na prosperidade, pensou que nunca seria abalado; quando Deus escondeu o rosto, ficou perturbado (Sl 30:6-7). Ele clamou e foi curado (Sl 30:2,8-10).','"O choro pode durar uma noite, mas a alegria vem pela manhã" (Sl 30:5). A tristeza é real, mas não tem a última palavra.'], src:'Sl 30; Jo 16:20-22; 2Co 4:17.'},
  maos2:{tipo:'teo', t:'As últimas palavras de Jesus', p:['"Nas tuas mãos encomendo o meu espírito" (Sl 31:5) foi a última frase de Jesus na cruz, segundo Lucas: Pai, nas tuas mãos entrego o meu espírito (Lc 23:46). Estêvão orou algo parecido ao morrer (At 7:59).','Davi também diz: os meus tempos estão nas tuas mãos (Sl 31:15). A vida e a morte, o começo e o fim, tudo está nas mãos de Deus.'], src:'Sl 31:5,14-15; Lc 23:46; At 7:59; 1Pe 4:19.'}
 },
 endTitle:'A alegria vem pela manhã', endText:'O Salmo 29 descreve uma tempestade: a voz do Senhor troveja sobre as águas e quebra os cedros do Líbano. Mas o mesmo Senhor dá força e paz ao seu povo. No Salmo 30, Davi agradece porque Deus o tirou de perto da morte: a ira de Deus dura um momento, mas o seu favor dura a vida inteira; o choro pode durar uma noite, mas a alegria vem pela manhã. Deus trocou o seu luto por dança. No Salmo 31, Davi diz: nas tuas mãos entrego o meu espírito; os meus tempos estão nas tuas mãos. Jesus disse essas mesmas palavras na cruz.',
 events:[['Dai ao Senhor a glória','Sl 29:2'],['A voz do Senhor','Sl 29:3'],['Força e paz','Sl 29:11'],['A alegria vem pela manhã','Sl 30:5'],['Pranto em folguedo','Sl 30:11'],['Nas tuas mãos','Sl 31:5']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Pai, nas tuas mãos entrego o meu espírito.','Lc 23:46'],['A vossa tristeza se converterá em alegria.','Jo 16:20'],['Quem é este que até o vento e o mar lhe obedecem?','Mc 4:41']]},
 promessa:{t:'O choro dura uma noite; a alegria vem pela manhã', ref:'Sl 30:5'},
 versiculo:{v:'O choro pode durar uma noite, mas a alegria vem pela manhã', ref:'Sl 30:5'},
 conversa:['O que a voz do Senhor faz no Salmo 29?','Quanto dura o choro? (Sl 30:5)','Quem disse "nas tuas mãos entrego o meu espírito" na cruz? (Lc 23:46)'],
 read:'Leiam o Salmo 30 e Lucas 23:46. Perguntem: que noite de choro Deus já transformou em manhã para mim?',
 estudo:{
  leitura:'Salmos 29–31; Marcos 4:35-41; Lucas 23:44-46; João 16:20-22; Atos 7:59; 2 Coríntios 4:16-18',
  interpretar:[
   {q:'O que o Salmo 29 ensina sobre o poder de Deus?',
    ops:['Que ele governa até a tempestade e dá paz ao seu povo','Que ele mora nas nuvens e só desce quando há tempestade','Que ele criou os raios, mas não consegue mais contê-los'],
    com:'O Senhor se assentou sobre o dilúvio... O Senhor abençoará o seu povo com paz (Sl 29:10-11).', refs:'Sl 29:3-11'},
   {q:'O que o Salmo 30:5 promete?',
    com:'Que a tristeza tem limite e a alegria de Deus vem depois; o favor dele dura a vida inteira (Sl 30:5).', refs:'Sl 30:5,11-12'},
   {q:'Por que Jesus orou o Salmo 31:5 na cruz?',
    ops:['Para entregar a sua vida com confiança nas mãos do Pai','Para mostrar que tinha perdido a esperança de ver o Pai','Para pedir ao Pai que mandasse os anjos tirá-lo dali'],
    com:'Pai, nas tuas mãos entrego o meu espírito (Lc 23:46; Sl 31:5).', refs:'Sl 31:5; Lc 23:46'}
  ],
  comparar:{t:'nas tuas mãos', passagens:[
    {ref:'Sl 31:5', t:'Nas tuas mãos encomendo o meu espírito.'},
    {ref:'Lc 23:46', t:'Pai, nas tuas mãos entrego o meu espírito.'},
    {ref:'At 7:59', t:'Senhor Jesus, recebe o meu espírito.'}],
   q:'O que essas passagens mostram?',
   com:'Davi, Jesus e Estêvão: a mesma confiança diante da morte.'},
  cristo:'Jesus orou o Salmo 31 na cruz: Pai, nas tuas mãos entrego o meu espírito (Lc 23:46). Foi a noite mais escura da história, mas no terceiro dia, pela manhã, veio a alegria da ressurreição (Mc 16:2-6). Por isso, para quem está nele, o choro dura uma noite, e a alegria vem pela manhã.',
  aplicar:['Ore o Salmo 31:15: os meus tempos estão nas tuas mãos.','Conte a alguém como Deus transformou uma tristeza sua em alegria.']
 }});

/* ===================== Sl 32; 51 ===================== */
CAPS.push({...REINO, id:'sl-12', title:'Salmos 32 e 51: bem-aventurado o perdoado; cria em mim um coração puro', ref:'Sl 32; 51',
 scenes:[
  {place:'Enquanto eu me calei', ref:'Sl 32:1-5', bg:'luto', cue:'luto', flags:{gente:[{...DAVI, x:200, ex:'chora'}]},
   hot:[{n:'calei',x:300,y:240,label:'Os ossos envelheceram'}], beats:[
    {who:'Davi', t:'Bem-aventurado aquele cuja transgressão é perdoada, e cujo pecado é coberto.', ref:'Sl 32:1'},
    {who:'Davi', t:'Enquanto eu me calei, envelheceram os meus ossos pelo meu bramido em todo o dia. Confessei-te o meu pecado e a minha maldade não encobri; e tu perdoaste a maldade do meu pecado.', ref:'Sl 32:3,5'},
    {game:'lacuna', w:'perdoaste', ops:['esqueceste','castigaste']},
    {game:'texto', q:'O que aconteceu com Davi enquanto escondia o pecado?', ops:['Os ossos envelheceram e ele gemia o dia todo','Ficou feliz','Nada mudou'], ref:'Sl 32:3-4', tip:'Esconder pesa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Tem misericórdia de mim', ref:'Sl 51:1-9', bg:'santuario', cue:'luto', flags:{gente:[{...DAVI, x:200, ex:'chora'}]},
   hot:[{n:'nata2',x:300,y:240,label:'Depois que Natã veio'}], beats:[
    {who:'Davi', t:'Tem misericórdia de mim, ó Deus, segundo a tua benignidade; apaga as minhas transgressões, segundo a multidão das tuas misericórdias.', ref:'Sl 51:1'},
    {who:'Davi', t:'Purifica-me com hissopo, e ficarei puro; lava-me, e ficarei mais alvo do que a neve.', ref:'Sl 51:7'},
    {game:'lacuna', w:'neve', ops:['pedra','lã']},
    {game:'texto', q:'Quando Davi escreveu o Salmo 51?', ops:['Depois que o profeta Natã o confrontou sobre Bate-Seba','Quando matou Golias','Quando foi ungido'], ref:'Sl 51:título; 2Sm 12:1-13', tip:'O título conta.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um coração quebrantado', ref:'Sl 51:10-19', bg:'templo', cue:'alianca', flags:{altar:true, gente:[{...DAVI, x:200}]},
   hot:[{n:'coracao',x:300,y:240,label:'O sacrifício que Deus quer'}], beats:[
    {who:'Davi', t:'Cria em mim, ó Deus, um coração puro e renova em mim um espírito reto. Não me lances fora da tua presença.', ref:'Sl 51:10-11'},
    {game:'lacuna', w:'puro', ops:['forte','rico']},
    {who:'Davi', t:'Os sacrifícios para Deus são o espírito quebrantado; a um coração quebrantado e contrito não desprezarás, ó Deus.', ref:'Sl 51:17'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Enquanto eu me calei','Confessei-te o meu pecado','Tem misericórdia de mim','Lava-me, e ficarei mais alvo que a neve','Cria em mim um coração puro','O sacrifício para Deus é o espírito quebrantado'], ref:'Sl 32; 51', done:'Esconder o pecado secava os ossos; confessar trouxe perdão. Davi não pediu só limpeza, mas um coração novo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Cria em mim, ó Deus, um coração puro e renova em mim um espírito reto', ref:'Sl 51:10'}
  ]}
 ],
 notes:{
  calei:{tipo:'teo', t:'Os ossos envelheceram', p:['O Salmo 32 conta a experiência de Davi depois do pecado: enquanto escondia, o peso da mão de Deus estava sobre ele dia e noite, e o seu vigor secou como no verão (Sl 32:3-4).','Quando confessou, Deus perdoou (Sl 32:5). Paulo cita o salmo para mostrar que somos justificados pela fé, não pelas obras: bem-aventurado aquele a quem o Senhor não imputa o pecado (Rm 4:6-8).'], src:'Sl 32; Pv 28:13; Rm 4:6-8; 1Jo 1:9.'},
  nata2:{tipo:'hist', t:'Depois que Natã veio', p:['O título do Salmo 51 diz: "quando o profeta Natã veio a ele, depois de ele ter possuído a Bate-Seba". Natã contou a parábola da ovelhinha, e Davi confessou: pequei contra o Senhor (2Sm 12:1-13).','O hissopo era usado para aspergir sangue e água na purificação (Êx 12:22; Lv 14:4-7). Davi pede que Deus mesmo o purifique (Sl 51:7).'], src:'Êx 12:22; Lv 14:4-7; 2Sm 11–12; Sl 51:1-9.'},
  coracao:{tipo:'teo', t:'O sacrifício que Deus quer', p:['Davi pede mais que perdão: um coração puro criado por Deus (o mesmo verbo de Gênesis 1:1) e um espírito firme (Sl 51:10). Ele tem medo de perder a presença do Espírito, como aconteceu com Saul (Sl 51:11; 1Sm 16:14).','Deus não quer só animais no altar, mas um coração quebrantado (Sl 51:16-17). Depois, o perdoado ensina os pecadores o caminho de volta (Sl 51:13).'], src:'Gn 1:1; 1Sm 16:14; Sl 51:10-19; Ez 36:26; Lc 18:13-14.'}
 },
 endTitle:'Um coração novo', endText:'No Salmo 32, Davi diz: feliz é aquele cuja culpa foi perdoada e cujo pecado foi coberto. Enquanto escondi o meu pecado, os meus ossos se desgastaram e eu gemia o dia inteiro. Então confessei o meu pecado, e tu me perdoaste. O Salmo 51 foi escrito depois que o profeta Natã confrontou Davi sobre Bate-Seba: tem misericórdia de mim, ó Deus, segundo a tua bondade; lava-me, e ficarei mais branco que a neve. Cria em mim um coração puro e renova em mim um espírito firme. O sacrifício que agrada a Deus é um coração quebrantado.',
 events:[['Bem-aventurado o perdoado','Sl 32:1'],['Enquanto eu me calei','Sl 32:3'],['Confessei o meu pecado','Sl 32:5'],['Tem misericórdia de mim','Sl 51:1'],['Mais alvo que a neve','Sl 51:7'],['Cria em mim um coração puro','Sl 51:10']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Bem-aventurados aqueles cujas maldades são perdoadas.','Rm 4:7'],['Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar.','1Jo 1:9'],['Ó Deus, tem misericórdia de mim, pecador!','Lc 18:13']]},
 promessa:{t:'Deus não despreza o coração quebrantado', ref:'Sl 51:17'},
 versiculo:{v:'Cria em mim, ó Deus, um coração puro e renova em mim um espírito reto', ref:'Sl 51:10'},
 conversa:['O que acontecia com Davi enquanto escondia o pecado? (Sl 32:3)','Quando Davi escreveu o Salmo 51? (título)','O que Davi pediu em Sl 51:10?'],
 read:'Leiam o Salmo 51:1-12 e 1 João 1:9. Perguntem: há algum pecado que estou escondendo?',
 estudo:{
  leitura:'2 Samuel 11–12; Salmos 32; 51; Ezequiel 36:25-27; Lucas 18:9-14; Romanos 4:5-8; 1 João 1:8-9',
  interpretar:[
   {q:'O que esconder o pecado fazia com Davi?',
    ops:['Pesava sobre ele e secava as suas forças','Deixava Davi em paz, sem pensar mais no assunto','Dava-lhe mais coragem para lutar na guerra'],
    com:'Enquanto eu me calei, envelheceram os meus ossos... o meu humor se tornou em sequidão de estio (Sl 32:3-4).', refs:'Sl 32:3-4'},
   {q:'Em que Davi se apoiou para pedir perdão?',
    com:'Na benignidade e na multidão das misericórdias de Deus, não nos próprios méritos (Sl 51:1).', refs:'Sl 51:1-4'},
   {q:'O que Davi pediu além do perdão?',
    ops:['Um coração puro e um espírito reto, criados por Deus','Um reino maior e um filho forte, para governar depois dele','Um lugar longe de Jerusalém, onde ninguém o conhecesse'],
    com:'Cria em mim, ó Deus, um coração puro e renova em mim um espírito reto (Sl 51:10).', refs:'Sl 51:10-12; Ez 36:26'}
  ],
  comparar:{t:'o coração novo', passagens:[
    {ref:'Sl 51:10', t:'Cria em mim, ó Deus, um coração puro.'},
    {ref:'Ez 36:26', t:'Dar-vos-ei um coração novo e porei dentro de vós um espírito novo.'},
    {ref:'2Co 5:17', t:'Se alguém está em Cristo, nova criatura é.'}],
   q:'O que essas passagens mostram?',
   com:'O coração novo que Davi pediu, Deus prometeu por Ezequiel e dá em Cristo.'},
  cristo:'Davi pediu: lava-me, e ficarei mais branco que a neve. Só o sangue de Jesus lava assim: o sangue de Jesus Cristo, seu Filho, nos purifica de todo pecado (1Jo 1:7). E Deus, por ele, dá o coração novo que Davi pediu: se alguém está em Cristo, nova criatura é (2Co 5:17). O publicano que orou "tem misericórdia de mim" voltou justificado (Lc 18:13-14).',
  aplicar:['Ore o Salmo 51:10 hoje com sinceridade.','Se há algo escondido, confesse a Deus e, se precisar, peça perdão a quem você feriu.']
 }});

/* ===================== Sl 33–37 ===================== */
CAPS.push({...REINO, id:'sl-13', title:'Salmos 33–37: deleita-te também no Senhor', ref:'Sl 33–37',
 scenes:[
  {place:'Provai e vede', ref:'Sl 33–34', bg:'campina', cue:'alianca', flags:{gente:[{...DAVI, x:170},...POVO.slice(2)]},
   hot:[{n:'provai',x:300,y:240,label:'Quando se fingiu de doido'}], beats:[
    {nar:'Bem-aventurada é a nação cujo Deus é o Senhor. Pela palavra do Senhor foram feitos os céus.', ref:'Sl 33:12,6'},
    {who:'Davi', t:'Provai e vede que o Senhor é bom; bem-aventurado o homem que nele confia.', ref:'Sl 34:8'},
    {game:'lacuna', w:'bom', ops:['longe','duro']},
    {nar:'Perto está o Senhor dos que têm o coração quebrantado e salva os contritos de espírito.', ref:'Sl 34:18'},
    {game:'texto', q:'O que Davi convida a fazer no Salmo 34:8?', ops:['Provar e ver que o Senhor é bom','Fugir dos inimigos','Construir um altar'], ref:'Sl 34:8', tip:'Experimentar a bondade de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A fonte da vida', ref:'Sl 35–36', bg:'jordao', cue:'sonho', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'fonte',x:300,y:240,label:'Na tua luz veremos a luz'}], beats:[
    {who:'Davi', t:'A tua benignidade, Senhor, chega até aos céus, e a tua fidelidade chega até às mais excelsas nuvens.', ref:'Sl 36:5'},
    {who:'Davi', t:'Porque em ti está o manancial da vida; na tua luz veremos a luz.', ref:'Sl 36:9'},
    {game:'lacuna', w:'luz', ops:['casa','força']},
    {game:'texto', q:'Onde está a fonte da vida, segundo o Salmo 36:9?', ops:['Em Deus','No rio Jordão','No palácio'], ref:'Sl 36:9', tip:'Na tua luz veremos a luz.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Entrega o teu caminho', ref:'Sl 37', bg:'campo', cue:'alianca', flags:{gente:[{...DAVIV, x:200}]},
   hot:[{n:'velho',x:300,y:240,label:'Fui moço e agora sou velho'}], beats:[
    {who:'Davi', t:'Deleita-te também no Senhor, e ele te concederá o que deseja o teu coração. Entrega o teu caminho ao Senhor; confia nele, e ele tudo fará.', ref:'Sl 37:4-5'},
    {game:'lacuna', w:'caminho', ops:['ouro','medo']},
    {who:'Davi', t:'Fui moço e agora sou velho; mas nunca vi desamparado o justo, nem a sua semente a mendigar o pão.', ref:'Sl 37:25'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Bem-aventurada a nação cujo Deus é o Senhor','Provai e vede que o Senhor é bom','Perto está dos quebrantados','Em ti está o manancial da vida','Deleita-te no Senhor','Entrega o teu caminho ao Senhor'], ref:'Sl 33–37', done:'Provar a bondade de Deus, beber da sua fonte e entregar o caminho a ele: um velho Davi ensinando o que aprendeu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Entrega o teu caminho ao Senhor; confia nele, e ele tudo fará', ref:'Sl 37:5'}
  ]}
 ],
 notes:{
  provai:{tipo:'hist', t:'Quando se fingiu de doido', p:['O título do Salmo 34 o liga ao dia em que Davi, fugindo de Saul, se fingiu de louco diante do rei de Gate (1Sm 21:10-15). Saiu vivo, e cantou: busquei o Senhor, e ele me respondeu (Sl 34:4).','O salmo diz que o anjo do Senhor acampa ao redor dos que o temem (Sl 34:7) e que nenhum dos ossos do justo será quebrado (Sl 34:20), verso que João viu cumprido na cruz (Jo 19:36).'], src:'1Sm 21:10-15; Sl 33; 34; Jo 19:36; 1Pe 2:3; 3:10-12.'},
  fonte:{tipo:'teo', t:'Na tua luz veremos a luz', p:['O Salmo 36 contrasta o ímpio, que não tem temor de Deus (Sl 36:1), com a imensa bondade de Deus, que chega aos céus (Sl 36:5).','Em Deus está a fonte da vida, e na sua luz vemos a luz (Sl 36:9). Jesus ofereceu água viva (Jo 4:14) e disse: eu sou a luz do mundo (Jo 8:12).'], src:'Sl 35; 36; Jr 2:13; Jo 4:14; 8:12.'},
  velho:{tipo:'teo', t:'Fui moço e agora sou velho', p:['O Salmo 37 é um acróstico de conselhos de um Davi idoso: não te indignes por causa dos maus, confia, deleita-te, entrega, descansa e espera (Sl 37:1-7).','"Os mansos herdarão a terra" (Sl 37:11) foi repetido por Jesus nas bem-aventuranças (Mt 5:5). Davi testemunha: nunca vi o justo desamparado (Sl 37:25).'], src:'Sl 37; Mt 5:5; Fp 4:6-7; 1Pe 5:7.'}
 },
 endTitle:'Provai e vede', endText:'Estes salmos convidam a confiar em Deus. Feliz é a nação cujo Deus é o Senhor. Davi, depois de escapar do rei de Gate, cantou: provem e vejam como o Senhor é bom; feliz quem nele se refugia; o Senhor está perto dos que têm o coração quebrantado. No Salmo 36: a tua bondade chega até o céu; em ti está a fonte da vida, e na tua luz vemos a luz. E, já velho, Davi aconselhou: não se irrite por causa dos maus; tenha prazer no Senhor, e ele dará o que o seu coração deseja; entregue o seu caminho ao Senhor, confie nele, e ele agirá. Fui jovem e agora sou velho, e nunca vi o justo abandonado.',
 events:[['A nação cujo Deus é o Senhor','Sl 33:12'],['Provai e vede','Sl 34:8'],['Perto dos quebrantados','Sl 34:18'],['O manancial da vida','Sl 36:9'],['Deleita-te no Senhor','Sl 37:4'],['Entrega o teu caminho','Sl 37:5']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Se é que já provastes que o Senhor é benigno.','1Pe 2:3'],['Bem-aventurados os mansos, porque eles herdarão a terra.','Mt 5:5'],['Lançando sobre ele toda a vossa ansiedade, porque ele tem cuidado de vós.','1Pe 5:7']]},
 promessa:{t:'Quem entrega o caminho ao Senhor vê a mão dele agir', ref:'Sl 37:5'},
 versiculo:{v:'Entrega o teu caminho ao Senhor; confia nele, e ele tudo fará', ref:'Sl 37:5'},
 conversa:['O que Davi convida a provar? (Sl 34:8)','Onde está a fonte da vida? (Sl 36:9)','O que Davi nunca viu? (Sl 37:25)'],
 read:'Leiam o Salmo 37:1-7 e 1 Pedro 5:7. Perguntem: que caminho preciso entregar ao Senhor hoje?',
 estudo:{
  leitura:'1 Samuel 21:10-15; Salmos 33–37; Mateus 5:5; João 4:10-14; 19:36; 1 Pedro 2:3; 5:6-7',
  interpretar:[
   {q:'Em que situação Davi escreveu o Salmo 34?',
    ops:['Depois de escapar do rei de Gate, fingindo-se de louco','Depois de vencer Golias, voltando para casa com a cabeça dele','Depois de ser coroado em Hebrom, no meio de uma grande festa'],
    com:'Salmo de Davi, quando mudou o seu semblante perante Abimeleque (Sl 34:título; 1Sm 21:13).', refs:'Sl 34:título; 1Sm 21:10-15'},
   {q:'O que significa "na tua luz veremos a luz"?',
    com:'Que só com Deus enxergamos a verdade e a vida; longe dele estamos no escuro (Sl 36:9; Jo 8:12).', refs:'Sl 36:9'},
   {q:'Quais conselhos Davi dá no Salmo 37?',
    ops:['Confiar, deleitar-se, entregar o caminho e esperar no Senhor','Lutar, juntar riquezas, vigiar os maus e pagar o mal com o mal','Fugir, esconder-se, calar a dor e não esperar nada de ninguém'],
    com:'Confia no Senhor... deleita-te... entrega o teu caminho... descansa no Senhor (Sl 37:3-7).', refs:'Sl 37:1-7'}
  ],
  comparar:{t:'os mansos herdarão', passagens:[
    {ref:'Sl 37:11', t:'Mas os mansos herdarão a terra.'},
    {ref:'Mt 5:5', t:'Bem-aventurados os mansos, porque eles herdarão a terra.'},
    {ref:'Mt 11:29', t:'Aprendei de mim, que sou manso e humilde de coração.'}],
   q:'O que essas passagens mostram?',
   com:'Jesus repetiu o Salmo 37 e é ele mesmo o exemplo do manso.'},
  cristo:'Davi disse: provai e vede que o Senhor é bom; e: nenhum dos ossos do justo será quebrado. Na cruz, os soldados não quebraram as pernas de Jesus, e João viu nisso a Escritura cumprida (Jo 19:36). Em Jesus provamos a bondade de Deus (1Pe 2:3); ele é a fonte da vida e a luz do mundo.',
  aplicar:['Entregue a Deus em oração uma decisão que você está carregando sozinho.','Faça uma lista das bondades de Deus que você já "provou".']
 }});

/* ===================== Sl 38–41 ===================== */
CAPS.push({...REINO, id:'sl-14', title:'Salmos 38–41: salmos do sofrimento e da espera', ref:'Sl 38–41',
 scenes:[
  {place:'Quanto sou frágil', ref:'Sl 38–39', bg:'luto', cue:'luto', flags:{gente:[{...DAVIV, x:200, ex:'chora'}]},
   hot:[{n:'fragil',x:300,y:240,label:'Um palmo de vida'}], beats:[
    {who:'Davi', t:'Senhor, diante de ti está todo o meu desejo, e o meu gemido não te é oculto.', ref:'Sl 38:9'},
    {who:'Davi', t:'Faze-me conhecer, Senhor, o meu fim, e a medida dos meus dias qual é, para que eu sinta quanto sou frágil.', ref:'Sl 39:4'},
    {game:'lacuna', w:'frágil', ops:['forte','rico']},
    {game:'texto', q:'O que Davi pediu para entender no Salmo 39:4?', ops:['Quão curta e frágil é a vida','Quantos inimigos tinha','Quanto ouro tinha'], ref:'Sl 39:4-5', tip:'A vida é como um palmo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Tirou-me de um lago horrível', ref:'Sl 40:1-5', bg:'caverna', cue:'alianca', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'lodo',x:300,y:240,label:'Um cântico novo'}], beats:[
    {who:'Davi', t:'Esperei com paciência no Senhor, e ele se inclinou para mim e ouviu o meu clamor. Tirou-me de um lago horrível, de um charco de lodo; pôs os meus pés sobre uma rocha.', ref:'Sl 40:1-2'},
    {game:'lacuna', w:'rocha', ops:['areia','lama']},
    {nar:'E pôs um novo cântico na minha boca, um hino ao nosso Deus; muitos o verão, e temerão, e confiarão no Senhor.', ref:'Sl 40:3'},
    {game:'texto', q:'O que Deus fez depois de tirar Davi do lodo?', ops:['Pôs os pés dele sobre a rocha e um cântico novo na sua boca','Mandou-o embora','Deixou-o na lama'], ref:'Sl 40:2-3', tip:'Livramento que vira canção.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Eis aqui venho', ref:'Sl 40:6 – 41:13', bg:'templo', cue:'alianca', flags:{altar:true, gente:[{...DAVI, x:200}]},
   hot:[{n:'venho',x:300,y:240,label:'No rolo do livro está escrito'}], beats:[
    {who:'Davi', t:'Sacrifício e oferta não quiseste; os meus ouvidos abriste. Então, disse: eis aqui venho; no rolo do livro está escrito de mim. Deleito-me em fazer a tua vontade, ó Deus meu.', ref:'Sl 40:6-8'},
    {game:'lacuna', w:'vontade', ops:['guerra','casa']},
    {nar:'Até o meu próprio amigo íntimo, em quem eu tanto confiava, que comia do meu pão, levantou contra mim o seu calcanhar.', ref:'Sl 41:9'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Diante de ti está todo o meu desejo','Faze-me conhecer quanto sou frágil','Esperei com paciência no Senhor','Tirou-me de um lago horrível','Pôs um novo cântico na minha boca','Eis aqui venho para fazer a tua vontade'], ref:'Sl 38–40', done:'Do lodo para a rocha, do gemido para o cântico novo. E uma voz que diz: eis aqui venho fazer a tua vontade.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Esperei com paciência no Senhor, e ele se inclinou para mim e ouviu o meu clamor', ref:'Sl 40:1'}
  ]}
 ],
 notes:{
  fragil:{tipo:'teo', t:'Um palmo de vida', p:['O Salmo 38 é uma oração de doença e culpa: Davi sente o peso do pecado, os amigos se afastam e ele espera em Deus (Sl 38:4,11,15). O Salmo 39 pede: mostra-me quanto sou frágil; a minha vida é como um palmo diante de ti (Sl 39:4-5).','Lembrar a brevidade da vida não é para desanimar, mas para pôr a esperança no lugar certo: a minha esperança está em ti (Sl 39:7).'], src:'Sl 38; 39; 90:12; Tg 4:14.'},
  lodo:{tipo:'teo', t:'Um cântico novo', p:['O Salmo 40 começa com testemunho: esperei com paciência, e Deus se inclinou, ouviu, tirou do lodo, firmou na rocha e deu um cântico novo (Sl 40:1-3).','O livramento não é só para Davi: muitos verão e confiarão no Senhor (Sl 40:3). Quem foi salvo canta, e o canto leva outros a Deus.'], src:'Sl 40:1-5; 18:16-19; Ap 5:9.'},
  venho:{tipo:'teo', t:'No rolo do livro está escrito', p:['Davi entende que Deus não quer só sacrifícios, mas obediência de coração (Sl 40:6-8; 1Sm 15:22). Hebreus 10:5-10 coloca estas palavras na boca de Jesus ao vir ao mundo: eis aqui venho para fazer, ó Deus, a tua vontade.','O Salmo 41:9 fala do amigo íntimo que comia do pão e se levantou contra Davi. Jesus citou este verso sobre Judas na última ceia (Jo 13:18).'], src:'1Sm 15:22; Sl 40:6-10; 41:9; Jo 13:18; Hb 10:5-10.'}
 },
 endTitle:'Um cântico novo', endText:'Nestes salmos, Davi sofre: está doente, sente o peso do pecado e os amigos se afastam. Ele diz: Senhor, tu conheces todo o meu desejo, o meu gemido não te é escondido; mostra-me quanto a minha vida é frágil e curta. Mas também testemunha: esperei com paciência no Senhor, e ele se inclinou para mim e ouviu o meu clamor. Tirou-me de um poço de lama, pôs os meus pés sobre uma rocha e me deu um cântico novo. E disse: tu não queres só sacrifícios; eis aqui venho, para fazer a tua vontade. Hebreus diz que Jesus falou essas palavras ao vir ao mundo.',
 events:[['O meu gemido não te é oculto','Sl 38:9'],['Quanto sou frágil','Sl 39:4'],['Esperei com paciência','Sl 40:1'],['Pés sobre a rocha','Sl 40:2'],['Um cântico novo','Sl 40:3'],['Eis aqui venho','Sl 40:7']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eis aqui venho, para fazer, ó Deus, a tua vontade.','Hb 10:7'],['O que come o pão comigo levantou contra mim o seu calcanhar.','Jo 13:18'],['Que é a vossa vida? É um vapor que aparece por um pouco.','Tg 4:14']]},
 promessa:{t:'O Senhor se inclina e ouve quem espera nele', ref:'Sl 40:1'},
 versiculo:{v:'Esperei com paciência no Senhor, e ele se inclinou para mim e ouviu o meu clamor', ref:'Sl 40:1'},
 conversa:['O que Davi pediu para entender? (Sl 39:4)','De onde Deus tirou Davi? (Sl 40:2)','Quem disse "eis aqui venho" ao vir ao mundo? (Hb 10:5-7)'],
 read:'Leiam o Salmo 40:1-3 e Hebreus 10:5-10. Perguntem: de que "lodo" Deus já me tirou?',
 estudo:{
  leitura:'Salmos 38–41; 1 Samuel 15:22; João 13:18-30; Hebreus 10:1-10; Tiago 4:13-15',
  interpretar:[
   {q:'Por que Davi pediu para conhecer a sua fragilidade?',
    ops:['Para pôr a sua esperança em Deus, não na vida curta','Para saber o dia da sua morte e repartir os bens com os filhos','Para convencer Deus a lhe dar mais trinta anos de vida'],
    com:'Para que eu sinta quanto sou frágil... a minha esperança está em ti (Sl 39:4,7).', refs:'Sl 39:4-7'},
   {q:'O que acontece depois de esperar com paciência no Salmo 40?',
    com:'Deus se inclina, ouve, tira do lodo, firma na rocha e dá um cântico novo que leva outros a confiar (Sl 40:1-3).', refs:'Sl 40:1-3'},
   {q:'Como Hebreus usa o Salmo 40:6-8?',
    ops:['Como palavras de Jesus, que veio fazer a vontade de Deus e oferecer o seu corpo','Como palavras de Moisés, que mandou o povo oferecer mais sacrifícios pelo pecado','Como palavras dos anjos, que anunciaram aos pastores o nascimento de Jesus'],
    com:'Eis aqui venho, para fazer, ó Deus, a tua vontade... pela oblação do corpo de Jesus Cristo (Hb 10:7,10).', refs:'Sl 40:6-8; Hb 10:5-10'}
  ],
  comparar:{t:'eis aqui venho', passagens:[
    {ref:'Sl 40:7-8', t:'Eis aqui venho... deleito-me em fazer a tua vontade.'},
    {ref:'Jo 4:34', t:'A minha comida é fazer a vontade daquele que me enviou.'},
    {ref:'Hb 10:10', t:'Somos santificados pela oblação do corpo de Jesus Cristo, feita uma vez.'}],
   q:'O que essas passagens mostram?',
   com:'A obediência que o salmo descreve foi vivida inteira por Jesus, até a cruz.'},
  cristo:'Davi disse: eis aqui venho; deleito-me em fazer a tua vontade. Hebreus mostra que Jesus disse isso ao vir ao mundo, e cumpriu a vontade de Deus oferecendo o seu corpo uma vez por todas (Hb 10:5-10). Ele também foi traído pelo amigo que comia do seu pão (Jo 13:18). Por ele, somos tirados do lodo e postos sobre a rocha.',
  aplicar:['Conte a alguém um "cântico novo": algo que Deus fez por você.','Ore o Salmo 40:8: deleito-me em fazer a tua vontade.']
 }});

})();
