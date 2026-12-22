/* 2 Samuel capítulo por capítulo, lote 1: 2Sm 1 – 9. */
window.CAPS = window.CAPS || [];
(function(){
const DAVI = {id:'davi', nm:'Davi', r:'laE'}, ABNER = {id:'abner', nm:'Abner', r:'laB'}, JOABE = {id:'joabe', nm:'Joabe', r:'laD'};
const NATA = {id:'nata', nm:'Natã', k:'old', r:'laA'}, MICAL = {id:'mical', nm:'Mical', k:'woman', r:'laE'}, MEFI = {id:'mefibosete', nm:'Mefibosete', r:'laC'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:120},{id:'povo',nm:'Israelita',r:'laA',x:200},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:270}];
const ERA = {era:'reino', eraName:'O reino: Samuel, Saul e Davi'};

/* ===================== 2Sm 1 ===================== */
CAPS.push({...ERA, id:'s2-01', title:'2 Samuel 1: o lamento de Davi, o cântico do arco', ref:'2Sm 1',
 scenes:[
  {place:'A notícia em Ziclague', ref:'2Sm 1:1-10', bg:'tendas', cue:'luto', flags:{gente:[{...DAVI, x:150},{id:'amalequita',nm:'O amalequita',r:'laD',x:250}]},
   hot:[{n:'amalequita',x:300,y:240,label:'A coroa e o bracelete'}], beats:[
    {nar:'Ao terceiro dia, veio um homem do arraial de Saul, com as vestes rotas e terra sobre a cabeça. Era um amalequita, e trazia a coroa e o bracelete de Saul.', ref:'2Sm 1:2,10'},
    {who:'O amalequita', t:'Pelo que me cheguei a ele e o matei, porque bem sabia eu que não viveria depois de ter caído; e tomei a coroa que estava na sua cabeça e a trouxe aqui ao meu senhor.', ref:'2Sm 1:10'},
    {game:'lacuna', w:'coroa', ops:['espada','lança']},
    {game:'texto', q:'O que o amalequita esperava ganhar?', ops:['Uma recompensa do novo rei','Perdão por um crime','Terra em Judá'], ref:'2Sm 1:10; 4:10', tip:'Compare com 1Sm 31:4.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O ungido do Senhor', ref:'2Sm 1:11-16', bg:'tendas', cue:'luto', flags:{gente:[{...DAVI, x:200},...POVO.slice(0,2).map((h,i) => ({...h, x:270 + i*50}))]},
   hot:[{n:'ungido',x:300,y:240,label:'Não temeste?'}], beats:[
    {nar:'Então, Davi pegou nas suas vestes e as rasgou, como também todos os homens que estavam com ele. E prantearam, e choraram, e jejuaram até à tarde por Saul, e por Jônatas, seu filho, e pelo povo do Senhor.', ref:'2Sm 1:11-12'},
    {who:'Davi', t:'Como não temeste estender a tua mão para matares o ungido do Senhor?', ref:'2Sm 1:14'},
    {game:'lacuna', w:'ungido', ops:['servo','filho']},
    {game:'texto', q:'Como Davi recebeu a notícia da morte do seu perseguidor?', ops:['Rasgou as vestes, chorou e jejuou','Fez uma festa','Ficou indiferente'], ref:'2Sm 1:11-12', tip:'Nenhuma alegria pela queda do inimigo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como caíram os valentes', ref:'2Sm 1:17-27', bg:'luto', cue:'luto', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'arco',x:300,y:240,label:'O cântico do arco'}], beats:[
    {who:'Davi', t:'Ah! ornamento de Israel! Nos teus altos fui ferido; como caíram os valentes! Saul e Jônatas, tão amados e queridos na sua vida, também na sua morte se não separaram.', ref:'2Sm 1:19,23'},
    {who:'Davi', t:'Angustiado estou por ti, meu irmão Jônatas; quão amabilíssimo me eras! Mais maravilhoso me era o teu amor do que o amor das mulheres.', ref:'2Sm 1:26'},
    {game:'lacuna', w:'Jônatas', ops:['Abner','Samuel']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['O amalequita chega com a coroa','Diz que matou Saul','Davi rasga as vestes','Choro e jejum até à tarde','Davi julga o amalequita','O cântico do arco'], ref:'2Sm 1', done:'Davi não comemorou a morte do inimigo: honrou o rei e chorou o amigo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Como caíram os valentes!', ref:'2Sm 1:19'}
  ]}
 ],
 notes:{
  amalequita:{tipo:'hist', t:'A coroa e o bracelete', p:['A história do amalequita não bate com 1 Samuel 31, onde Saul se lançou sobre a própria espada (1Sm 31:4). Ele provavelmente achou o corpo, pegou a coroa e inventou ter dado o golpe final, esperando recompensa do novo rei (2Sm 4:10).','É irônico: Saul perdeu o reino por poupar Amaleque (1Sm 15), e foi um amalequita que levou a sua coroa a Davi.'], src:'1Sm 15; 31:3-6; 2Sm 1:1-10; 4:9-10.'},
  ungido:{tipo:'teo', t:'Não temeste?', p:['Davi tinha poupado Saul duas vezes por ser o ungido do Senhor (1Sm 24:6; 26:9). Agora julgou o homem que dizia tê-lo matado (2Sm 1:14-16). O que Davi recusou fazer, aquele estrangeiro dizia ter feito por interesse.','Davi não festejou a queda do inimigo. Chorou por Saul, por Jônatas e pelo povo do Senhor (2Sm 1:12). Não te alegres quando cair o teu inimigo (Pv 24:17).'], src:'1Sm 24:6; 26:9-11; 2Sm 1:11-16; Pv 24:17.'},
  arco:{tipo:'teo', t:'O cântico do arco', p:['O lamento foi escrito no "livro do Reto" e ensinado aos filhos de Judá (2Sm 1:18). Henry nota que Jônatas foi um filho obediente, e Saul um pai afetuoso, por isso eram queridos um ao outro.','O refrão "como caíram os valentes" aparece três vezes (2Sm 1:19,25,27). Henry diz que Davi tinha razão em chamar maravilhoso o amor de Jônatas por ele: o herdeiro do trono amou o rival como à própria alma (1Sm 18:1).'], src:'Js 10:13; 1Sm 18:1-4; 2Sm 1:17-27; Matthew Henry, Comentário sobre 2 Samuel 1.'}
 },
 endTitle:'Como caíram os valentes', endText:'Em Ziclague, um amalequita trouxe a Davi a coroa e o bracelete de Saul, dizendo que o matara. Davi não se alegrou: rasgou as vestes, chorou e jejuou por Saul, por Jônatas e pelo povo. Perguntou: como não temeste matar o ungido do Senhor? E julgou o homem. Depois compôs o cântico do arco: como caíram os valentes! Saul e Jônatas, amados na vida e unidos na morte; e o amor de Jônatas foi maravilhoso.',
 events:[['O amalequita chega','2Sm 1:2'],['A coroa de Saul','2Sm 1:10'],['Davi rasga as vestes','2Sm 1:11'],['Não temeste?','2Sm 1:14'],['Como caíram os valentes','2Sm 1:19'],['Meu irmão Jônatas','2Sm 1:26']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Alegrai-vos com os que se alegram e chorai com os que choram.','Rm 12:15'],['Amai a vossos inimigos.','Mt 5:44'],['Jesus chorou.','Jo 11:35']]},
 promessa:{t:'Deus honra quem honra o que ele ungiu', ref:'2Sm 1:14'},
 versiculo:{v:'Como caíram os valentes!', ref:'2Sm 1:19'},
 conversa:['O que o amalequita trouxe? (2Sm 1:10)','Como Davi reagiu à morte de Saul? (2Sm 1:11-12)','O que Davi disse de Jônatas? (2Sm 1:26)'],
 read:'Leiam 2 Samuel 1:17-27 e Mateus 5:44. Perguntem: como eu reajo quando alguém que me fez mal cai?',
 estudo:{
  leitura:'1 Samuel 31; 2 Samuel 1; Provérbios 24:17-18; Mateus 5:43-48; Romanos 12:14-21',
  interpretar:[
   {q:'Por que Davi chorou por Saul, que o perseguiu?',
    ops:['Porque Saul era o ungido do Senhor e a queda dele era a ferida de Israel','Porque tinha medo de ser acusado da morte dele pelos homens de Benjamim e de Gibeá','Porque Saul tinha deixado para ele, em testamento, a coroa e todos os seus bens'],
    com:'Prantearam... por Saul... e pelo povo do Senhor (2Sm 1:12). Davi não guardou rancor.', refs:'2Sm 1:11-12,19-24'},
   {q:'Por que Davi julgou o amalequita?',
    com:'Pela boca dele mesmo: disse ter matado o ungido do Senhor (2Sm 1:14-16). Davi mostrou que não subia ao trono por golpe.', refs:'2Sm 1:14-16; 4:9-12'},
   {q:'O que o cântico do arco mostra?',
    ops:['Honra ao rei e amor profundo ao amigo','Alívio pela morte do rei e do seu filho','Raiva dos que fugiram da batalha'],
    com:'Saul e Jônatas, tão amados... meu irmão Jônatas (2Sm 1:23,26).', refs:'2Sm 1:19-27'}
  ],
  comparar:{t:'chorar pelo inimigo', passagens:[
    {ref:'2Sm 1:12', t:'E prantearam, e choraram, e jejuaram até à tarde por Saul.'},
    {ref:'Pv 24:17', t:'Quando cair o teu inimigo, não te alegres.'},
    {ref:'Lc 19:41', t:'E, quando ia chegando, vendo a cidade, chorou sobre ela.'}],
   q:'O que essas passagens mostram?',
   com:'Davi chorou por Saul; Jesus chorou por Jerusalém que o rejeitaria. O coração de Deus não se alegra com a queda de ninguém.'},
  cristo:'Davi chorou pelo rei que o perseguia e honrou-o na morte. Jesus, o Filho de Davi, chorou sobre a cidade que o mataria e orou pelos que o crucificavam (Lc 19:41; 23:34). Ele nos ensina a amar os inimigos (Mt 5:44).',
  aplicar:['Ore hoje por alguém que já lhe fez mal.','Agradeça a Deus por um "Jônatas" na sua vida.']
 }});

/* ===================== 2Sm 2–4 ===================== */
CAPS.push({...ERA, id:'s2-02', title:'2 Samuel 2–4: Davi rei em Hebrom; Abner e Isbosete', ref:'2Sm 2–4',
 scenes:[
  {place:'Subirei a Hebrom?', ref:'2Sm 2:1-11', bg:'hebrom', cue:'alianca', flags:{gente:[{...DAVI, x:180},...POVO.slice(0,2).map((h,i) => ({...h, x:250 + i*50}))]},
   hot:[{n:'hebrom',x:300,y:240,label:'Rei sobre Judá'}], beats:[
    {nar:'Davi consultou ao Senhor: subirei a alguma das cidades de Judá? E disse o Senhor: sobe. A Hebrom. E vieram os homens de Judá e ungiram ali a Davi rei sobre a casa de Judá.', ref:'2Sm 2:1,4'},
    {game:'lacuna', w:'Hebrom', ops:['Gate','Siló']},
    {nar:'Porém Abner, chefe do exército de Saul, tomou a Isbosete, filho de Saul, e o fez rei sobre Gileade e sobre todo o Israel.', ref:'2Sm 2:8-9'},
    {game:'texto', q:'O que Davi fez antes de subir a Hebrom?', ops:['Consultou ao Senhor','Reuniu um grande exército','Pediu licença aos filisteus'], ref:'2Sm 2:1', tip:'Diferente de Ziclague.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Uma longa guerra', ref:'2Sm 2:12 – 3:1', bg:'gibeom', cue:'luto', flags:{gente:[{...ABNER, x:150},{...JOABE, x:250}]},
   hot:[{n:'guerra',x:300,y:240,label:'Consumirá a espada para sempre?'}], beats:[
    {who:'Abner', t:'Consumirá a espada para sempre? Não sabes tu que, por fim, haverá amargura?', ref:'2Sm 2:26'},
    {nar:'E houve uma longa guerra entre a casa de Saul e a casa de Davi; porém Davi ia-se fortificando, mas os da casa de Saul se iam enfraquecendo.', ref:'2Sm 3:1'},
    {game:'lacuna', w:'fortificando', ops:['escondendo','cansando']},
    {game:'texto', q:'Como terminou a disputa entre as duas casas?', ops:['Davi se fortalecia e a casa de Saul enfraquecia','Saul voltou','Abner virou rei'], ref:'2Sm 3:1', tip:'Davi esperou; Deus cumpriu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Caiu um príncipe', ref:'2Sm 3:6 – 4:12', bg:'portas', cue:'luto', flags:{gente:[{...DAVI, x:200},...POVO.slice(0,2).map((h,i) => ({...h, x:270 + i*50}))]},
   hot:[{n:'abner',x:300,y:240,label:'Fraco, ainda que ungido'}], beats:[
    {nar:'Abner fez aliança com Davi para trazer-lhe todo o Israel. Mas Joabe, para vingar o irmão Asael, matou Abner à porta de Hebrom. Davi chorou junto à sepultura de Abner e disse:', ref:'2Sm 3:12-33'},
    {who:'Davi', t:'Não sabeis que, hoje, caiu em Israel um príncipe e um grande? E eu sou hoje fraco, ainda que ungido rei.', ref:'2Sm 3:38-39'},
    {game:'lacuna', w:'príncipe', ops:['traidor','filisteu']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Davi consulta ao Senhor','Ungido rei de Judá em Hebrom','Abner faz Isbosete rei','Longa guerra entre as casas','Joabe mata Abner','Davi chora junto à sepultura'], ref:'2Sm 2–4', done:'Davi não tomou o reino à força; esperou, e a casa de Saul foi enfraquecendo, mesmo com a violência dos homens à sua volta.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Davi ia-se fortificando, mas os da casa de Saul se iam enfraquecendo', ref:'2Sm 3:1'}
  ]}
 ],
 notes:{
  hebrom:{tipo:'hist', t:'Rei sobre Judá', p:['Depois da morte de Saul, Davi perguntou ao Senhor antes de agir (2Sm 2:1). Foi a Hebrom, a cidade de Abraão e de Calebe, e ali Judá o ungiu rei (2Sm 2:4). Reinou em Hebrom sete anos e seis meses (2Sm 2:11).','Davi agradeceu aos homens de Jabes-Gileade por terem sepultado Saul (2Sm 2:5-7). Abner, primo de Saul e chefe do exército, pôs Isbosete no trono das outras tribos em Maanaim, além do Jordão (2Sm 2:8-9).'], src:'Gn 23; Js 14:13-14; 2Sm 2:1-11.'},
  guerra:{tipo:'hist', t:'Consumirá a espada para sempre?', p:['Em Gibeão, um duelo de doze contra doze virou batalha (2Sm 2:12-17). Asael, irmão de Joabe, perseguiu Abner e foi morto por ele (2Sm 2:18-23).','Abner gritou do alto do monte: consumirá a espada para sempre? (2Sm 2:26). A guerra civil durou, mas a balança pendia para Davi: ele se fortalecia, e a casa de Saul enfraquecia (2Sm 3:1).'], src:'2Sm 2:12 – 3:1.'},
  abner:{tipo:'teo', t:'Fraco, ainda que ungido', p:['Abner rompeu com Isbosete e foi a Davi com a proposta de unir Israel (2Sm 3:6-21). Joabe o matou à traição, vingando o irmão (2Sm 3:27). Henry diz que Davi sentiu profundamente o assassinato de Abner e mostrou de muitas formas a sua repulsa.','Davi confessou: sou hoje fraco, ainda que ungido rei; esses filhos de Zeruia são duros demais para mim (2Sm 3:39). Henry observa que Joabe agiu com maldade. Quando mataram Isbosete, Davi também julgou os assassinos (2Sm 4:9-12).'], src:'2Sm 3:6 – 4:12; Matthew Henry, Comentário sobre 2 Samuel 3.'}
 },
 endTitle:'Davi se fortalecia', endText:'Depois da morte de Saul, Davi consultou ao Senhor e subiu a Hebrom, onde Judá o ungiu rei. Abner pôs Isbosete, filho de Saul, no trono das outras tribos, e houve uma longa guerra. Mas Davi se fortalecia, e a casa de Saul enfraquecia. Abner quis unir Israel sob Davi, mas Joabe o matou por vingança. Davi chorou: caiu hoje um príncipe em Israel, e eu sou fraco, ainda que ungido.',
 events:[['Subirei a Hebrom?','2Sm 2:1'],['Rei sobre Judá','2Sm 2:4'],['Isbosete rei sobre Israel','2Sm 2:9'],['A longa guerra','2Sm 3:1'],['Joabe mata Abner','2Sm 3:27'],['Caiu um príncipe','2Sm 3:38']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Todo o reino dividido contra si mesmo é devastado.','Mt 12:25'],['Porque o meu poder se aperfeiçoa na fraqueza.','2Co 12:9'],['Não vos vingueis a vós mesmos.','Rm 12:19']]},
 promessa:{t:'Deus fortalece o seu ungido no tempo dele', ref:'2Sm 3:1'},
 versiculo:{v:'Davi ia-se fortificando, mas os da casa de Saul se iam enfraquecendo', ref:'2Sm 3:1'},
 conversa:['Onde Davi foi ungido rei de Judá? (2Sm 2:4)','Quem Abner fez rei? (2Sm 2:8-9)','O que Davi disse sobre Abner? (2Sm 3:38)'],
 read:'Leiam 2 Samuel 2:1-4 e 3:1. Perguntem: estou consultando o Senhor antes de cada passo?',
 estudo:{
  leitura:'2 Samuel 2–4; Salmo 37:7-11; Mateus 12:25; Romanos 12:17-21',
  interpretar:[
   {q:'Por que Davi não tomou o reino inteiro de uma vez?',
    ops:['Esperou o tempo de Deus, sem usar força contra a casa de Saul','Teve medo de Abner e preferiu ficar escondido na terra dos filisteus','Não queria ser rei de tantas tribos e pediu a Isbosete que governasse'],
    com:'Consultou ao Senhor (2Sm 2:1) e foi se fortalecendo (2Sm 3:1). O reino veio pelas mãos de Deus.', refs:'2Sm 2:1; 3:1; 5:1-3'},
   {q:'Por que a morte de Abner entristeceu Davi?',
    com:'Porque foi um assassinato por vingança que podia parecer ordem de Davi e porque Abner trazia a paz (2Sm 3:28-39).', refs:'2Sm 3:27-39'},
   {q:'O que Davi quis dizer com "sou hoje fraco, ainda que ungido"?',
    ops:['Que não conseguia conter a violência dos seus próprios homens','Que estava doente e não poderia ir ao enterro de Abner em Hebrom','Que a sua unção em Belém não tinha valor sem a aprovação das tribos'],
    com:'Estes filhos de Zeruia são mais duros do que eu (2Sm 3:39).', refs:'2Sm 3:39; 19:22'}
  ],
  comparar:{t:'esperar o reino', passagens:[
    {ref:'2Sm 3:1', t:'Davi ia-se fortificando.'},
    {ref:'Sl 37:7', t:'Descansa no Senhor e espera nele.'},
    {ref:'Jo 18:36', t:'O meu Reino não é deste mundo; se o meu Reino fosse deste mundo, pelejariam os meus servos.'}],
   q:'O que essas passagens mostram?',
   com:'O reino de Deus não vem pela espada dos homens, mas pelo tempo e pelo poder de Deus.'},
  cristo:'Davi recebeu o reino aos poucos, sem tomar à força, e chorou pela violência dos seus homens. Jesus, o Filho de Davi, não deixou que os servos pelejassem por ele (Jo 18:36) e recebeu o reino pela cruz e pela ressurreição. E o seu poder se aperfeiçoa na nossa fraqueza (2Co 12:9).',
  aplicar:['Antes de uma decisão desta semana, pergunte a Deus como Davi: subirei?','Há alguma "longa guerra" que você precisa entregar ao tempo de Deus?']
 }});

/* ===================== 2Sm 5 ===================== */
CAPS.push({...ERA, id:'s2-03', title:'2 Samuel 5: Davi rei de todo Israel; Jerusalém', ref:'2Sm 5',
 scenes:[
  {place:'Somos teus ossos', ref:'2Sm 5:1-5', bg:'hebrom', cue:'alianca', flags:{gente:[{...DAVI, x:150},{id:'anciao',nm:'Ancião',k:'old',r:'laD',x:230},{id:'anciao',nm:'Ancião',k:'old',r:'laB',x:290}]},
   hot:[{n:'pastor',x:300,y:240,label:'Tu apascentarás'}], beats:[
    {nar:'Todas as tribos de Israel vieram a Davi, a Hebrom, e disseram: eis-nos aqui, teus ossos e tua carne somos. E o Senhor te disse: tu apascentarás o meu povo de Israel e tu serás chefe sobre Israel.', ref:'2Sm 5:1-2'},
    {game:'lacuna', w:'apascentarás', ops:['julgarás','vencerás']},
    {nar:'E ungiram a Davi rei sobre Israel. Da idade de trinta anos era Davi quando começou a reinar; quarenta anos reinou.', ref:'2Sm 5:3-4'},
    {game:'texto', q:'Que imagem Deus usou para o reinado de Davi?', ops:['Pastor do povo','Leão das tribos','Muro de Israel'], ref:'2Sm 5:2', tip:'Do pasto ao trono.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A fortaleza de Sião', ref:'2Sm 5:6-12', bg:'jerico', cue:'abraao', flags:{gente:[{...DAVI, x:150},{...JOABE, x:230}]},
   hot:[{n:'siao',x:300,y:240,label:'A Cidade de Davi'}], beats:[
    {nar:'O rei e os seus homens foram a Jerusalém contra os jebuseus, que diziam: não entrarás aqui. Porém Davi tomou a fortaleza de Sião; esta é a Cidade de Davi.', ref:'2Sm 5:6-7'},
    {game:'lacuna', w:'Sião', ops:['Siló','Gaza']},
    {nar:'E Davi se ia cada vez mais aumentando e crescendo, porque o Senhor, Deus dos Exércitos, era com ele. E entendeu Davi que o Senhor o confirmara rei sobre Israel e que exaltara o seu reino por amor do seu povo.', ref:'2Sm 5:10,12'},
    {game:'texto', q:'Por amor de quem Deus exaltou o reino de Davi?', ops:['Do seu povo','De Davi apenas','Dos jebuseus'], ref:'2Sm 5:12', tip:'O rei existe para o povo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O ruído nas amoreiras', ref:'2Sm 5:17-25', bg:'campina', cue:'sonho', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'amoreiras',x:300,y:240,label:'O Senhor saiu diante de ti'}], beats:[
    {nar:'Os filisteus subiram contra Davi, e Davi consultou ao Senhor. Da segunda vez, o Senhor disse: não subirás; mas rodeia por detrás deles. E será que, ouvindo tu o ruído de passos pelas copas das amoreiras, então, te apressarás, porque o Senhor saiu diante de ti.', ref:'2Sm 5:19,23-24'},
    {game:'lacuna', w:'amoreiras', ops:['muralhas','tendas']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['As tribos vêm a Hebrom','Davi ungido rei sobre Israel','Davi toma a fortaleza de Sião','Hirão constrói a casa de Davi','Davi consulta ao Senhor','O ruído nas amoreiras'], ref:'2Sm 5', done:'Davi foi rei de todo Israel e fez de Jerusalém a sua cidade, mas continuou consultando o Senhor a cada batalha.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Davi se ia cada vez mais aumentando, porque o Senhor, Deus dos Exércitos, era com ele', ref:'2Sm 5:10'}
  ]}
 ],
 notes:{
  pastor:{tipo:'teo', t:'Tu apascentarás', p:['As tribos lembraram três razões: somos tua família, já nos guiavas nas guerras de Saul, e Deus disse que serias pastor do seu povo (2Sm 5:1-2). Fizeram aliança perante o Senhor e o ungiram pela terceira vez (2Sm 5:3; 1Sm 16:13; 2Sm 2:4).','Davi tinha trinta anos e reinou quarenta: sete e meio em Hebrom e trinta e três em Jerusalém (2Sm 5:4-5). O pastor de Belém virou pastor de Israel (Sl 78:70-72).'], src:'1Sm 16:13; 2Sm 2:4; 5:1-5; Sl 78:70-72; Ez 34:23.'},
  siao:{tipo:'hist', t:'A Cidade de Davi', p:['Jerusalém era a fortaleza jebuseia que nenhuma tribo conseguira tomar (Js 15:63; Jz 1:21). Ficava entre Judá e Benjamim, neutra entre o sul e o norte: boa capital para unir o reino. Henry diz que o orgulho e a insolência dos jebuseus animaram Davi, e o Senhor dos Exércitos estava com ele.','Os homens de Davi entraram pelo canal de água (2Sm 5:8). Arqueólogos encontraram em Jerusalém um sistema de túneis e grandes estruturas de pedra na antiga Cidade de Davi, cuja ligação exata com este texto ainda é discutida. Hirão de Tiro enviou cedro e artífices para a casa do rei (2Sm 5:11).'], src:'Js 15:63; Jz 1:21; 2Sm 5:6-12; 1Cr 11:4-9; Matthew Henry, Comentário sobre 2 Samuel 5.'},
  amoreiras:{tipo:'teo', t:'O Senhor saiu diante de ti', p:['Os filisteus atacaram duas vezes no vale de Refaim. Davi consultou ao Senhor nas duas, e recebeu ordens diferentes (2Sm 5:19,23). Henry resume: Davi esperou até que Deus se movesse; agiu então, e não antes.','O sinal foi um ruído de passos nas copas das amoreiras: o exército do Senhor indo à frente (2Sm 5:24). Davi fez como o Senhor mandou e venceu (2Sm 5:25).'], src:'2Sm 5:17-25; 1Cr 14:8-17; Matthew Henry, Comentário sobre 2 Samuel 5.'}
 },
 endTitle:'Rei de todo Israel', endText:'Todas as tribos foram a Hebrom e disseram a Davi: somos teus ossos e tua carne; o Senhor disse que serias o pastor do seu povo. Ungiram-no rei sobre Israel, aos trinta anos. Davi tomou dos jebuseus a fortaleza de Sião, a Cidade de Davi, e cresceu, porque o Senhor estava com ele. Quando os filisteus atacaram, Davi consultou ao Senhor e esperou o sinal: o ruído de passos nas copas das amoreiras.',
 events:[['As tribos em Hebrom','2Sm 5:1'],['Tu apascentarás o meu povo','2Sm 5:2'],['Rei sobre Israel','2Sm 5:3'],['A fortaleza de Sião','2Sm 5:7'],['O Senhor era com ele','2Sm 5:10'],['O ruído nas amoreiras','2Sm 5:24']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu sou o bom Pastor.','Jo 10:11'],['Mas chegastes ao monte Sião, e à cidade do Deus vivo, à Jerusalém celestial.','Hb 12:22'],['E o Senhor Deus lhe dará o trono de Davi, seu pai.','Lc 1:32']]},
 promessa:{t:'O Senhor vai à frente de quem o consulta', ref:'2Sm 5:24'},
 versiculo:{v:'Davi se ia cada vez mais aumentando, porque o Senhor, Deus dos Exércitos, era com ele', ref:'2Sm 5:10'},
 conversa:['Que idade tinha Davi ao começar a reinar? (2Sm 5:4)','Que cidade Davi tomou? (2Sm 5:7)','Qual foi o sinal nas amoreiras? (2Sm 5:24)'],
 read:'Leiam 2 Samuel 5:1-12 e Hebreus 12:22-24. Perguntem: eu espero o Senhor ir à frente, como Davi nas amoreiras?',
 estudo:{
  leitura:'Josué 15:63; 2 Samuel 5; 1 Crônicas 11:1-9; 14:8-17; Salmo 78:70-72; Hebreus 12:22-24',
  interpretar:[
   {q:'Por que Jerusalém foi uma boa escolha de capital?',
    ops:['Ficava entre o norte e o sul e não pertencia a nenhuma tribo','Ficava junto ao mar e tinha o maior porto de toda aquela costa','Era a cidade onde Davi tinha nascido e onde morava a sua família'],
    com:'Uma fortaleza neutra, entre Judá e Benjamim, nunca tomada antes (Js 15:63; 2Sm 5:6-7).', refs:'Js 15:63; 2Sm 5:6-9'},
   {q:'Para que Deus exaltou o reino de Davi?',
    com:'Por amor do seu povo (2Sm 5:12). O rei de Deus serve ao povo de Deus.', refs:'2Sm 5:2,12'},
   {q:'O que Davi fez antes de cada batalha?',
    ops:['Consultou ao Senhor e esperou a resposta','Consultou os anciãos e contou os seus soldados','Mandou espias e esperou o inimigo dormir'],
    com:'Davi consultou ao Senhor (2Sm 5:19,23) e fez como o Senhor lhe ordenara (2Sm 5:25).', refs:'2Sm 5:19-25'}
  ],
  comparar:{t:'Sião', passagens:[
    {ref:'2Sm 5:7', t:'Davi tomou a fortaleza de Sião; esta é a Cidade de Davi.'},
    {ref:'Sl 2:6', t:'Eu, porém, ungi o meu Rei sobre o meu santo monte Sião.'},
    {ref:'Hb 12:22', t:'Chegastes ao monte Sião, e à cidade do Deus vivo.'}],
   q:'O que essas passagens mostram?',
   com:'Sião, a cidade que Davi tomou, virou o lugar do Rei ungido e figura da cidade celestial.'},
  cristo:'Davi foi ungido pastor e rei de todo Israel e fez de Sião a sua cidade. Jesus é o Bom Pastor (Jo 10:11), recebeu o trono de Davi seu pai (Lc 1:32) e, pela fé, já chegamos ao monte Sião celestial (Hb 12:22). Ele vai à frente do seu povo como o ruído nas amoreiras.',
  aplicar:['Que "batalha" desta semana você precisa levar ao Senhor antes de agir?','Agradeça porque o Rei de Deus é também o seu Pastor.']
 }});

/* ===================== 2Sm 6 ===================== */
CAPS.push({...ERA, id:'s2-04', title:'2 Samuel 6: a arca sobe a Jerusalém; Uzá e a dança de Davi', ref:'2Sm 6',
 scenes:[
  {place:'O carro novo', ref:'2Sm 6:1-11', bg:'estrada', cue:'luto', flags:{gente:[{...DAVI, x:150},{id:'uza',nm:'Uzá',r:'laB',x:240}]},
   hot:[{n:'uza',x:300,y:240,label:'Por esta imprudência'}], beats:[
    {nar:'Puseram a arca de Deus sobre um carro novo. Chegando à eira de Nacom, estendeu Uzá a mão à arca de Deus e pegou nela, porque os bois a deixavam pender. Então, a ira do Senhor se acendeu contra Uzá, e Deus o feriu ali por esta imprudência.', ref:'2Sm 6:3,6-7'},
    {game:'lacuna', w:'carro', ops:['barco','camelo']},
    {who:'Davi', t:'Como virá a mim a arca do Senhor?', ref:'2Sm 6:9'},
    {game:'texto', q:'Como a lei mandava carregar a arca?', ops:['Nos ombros dos levitas, com varas','Num carro de bois','Num camelo'], ref:'Nm 4:15; 7:9; 1Cr 15:13-15', tip:'Era o jeito dos filisteus que estava errado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Com todas as forças', ref:'2Sm 6:12-15', bg:'portas', cue:'alianca', flags:{aberto:true, gente:[{...DAVI, x:200},...POVO.slice(0,2).map((h,i) => ({...h, x:270 + i*50}))]},
   hot:[{n:'danca',x:300,y:240,label:'Seis passos'}], beats:[
    {nar:'O Senhor abençoou a casa de Obede-Edom por causa da arca. Então, Davi foi e trouxe a arca com alegria. Sucedia que, quando os que levavam a arca tinham dado seis passos, sacrificava bois e carneiros.', ref:'2Sm 6:11-13'},
    {nar:'E Davi saltava com todas as suas forças diante do Senhor; e estava Davi cingido de um éfode de linho.', ref:'2Sm 6:14'},
    {game:'lacuna', w:'forças', ops:['armas','riquezas']},
    {game:'texto', q:'O que mudou da primeira para a segunda tentativa?', ops:['Levaram a arca como Deus mandou e com sacrifícios','Usaram um carro maior','Foram sem Davi'], ref:'2Sm 6:13; 1Cr 15:13-15', tip:'Agora "os que levavam a arca".'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Perante o Senhor', ref:'2Sm 6:16-23', bg:'santuario', cue:'sonho', flags:{arca:true, gente:[{...DAVI, x:150},{...MICAL, x:250}]},
   hot:[{n:'mical',x:300,y:240,label:'Ainda mais me envilecerei'}], beats:[
    {nar:'Mical, filha de Saul, estava olhando pela janela e viu o rei Davi, que ia bailando e saltando diante do Senhor, e o desprezou no seu coração.', ref:'2Sm 6:16'},
    {who:'Davi', t:'Perante o Senhor, que me escolheu antes do que a teu pai, me tenho alegrado. E ainda mais do que isto me envilecerei e me humilharei aos meus olhos.', ref:'2Sm 6:21-22'},
    {game:'lacuna', w:'humilharei', ops:['vingarei','esconderei']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['A arca num carro novo','Uzá toca na arca e morre','A arca fica na casa de Obede-Edom','Davi traz a arca com sacrifícios','Davi dança com todas as forças','Mical o despreza'], ref:'2Sm 6', done:'Davi aprendeu a temer e a se alegrar: o Deus santo não se carrega do nosso jeito, mas a sua presença é alegria.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Davi saltava com todas as suas forças diante do Senhor', ref:'2Sm 6:14'}
  ]}
 ],
 notes:{
  uza:{tipo:'teo', t:'Por esta imprudência', p:['A arca estava havia anos em Quiriate-Jearim (1Sm 7:1-2). Davi quis trazê-la, mas num carro novo, como os filisteus fizeram (1Sm 6:7), e não nos ombros dos levitas, como a lei mandava (Nm 4:15; 7:9).','Henry registra: Uzá foi morto por tocar na arca. Parece duro, mas o pecado era de todos: trataram a presença do Deus santo como carga comum. Davi ficou com medo e irritado, e a arca foi para a casa de Obede-Edom (2Sm 6:8-11).'], src:'Nm 4:15; 7:9; 1Sm 6:7; 2Sm 6:1-11; 1Cr 13; 15:13; Matthew Henry, Comentário sobre 2 Samuel 6.'},
  danca:{tipo:'teo', t:'Seis passos', p:['Três meses depois, Davi soube que Deus abençoara Obede-Edom e voltou, agora do jeito certo: os levitas carregavam a arca, e a cada seis passos se oferecia sacrifício (2Sm 6:12-13; 1Cr 15:2,15).','Davi dançou com todas as forças, vestido como um servo do santuário, com éfode de linho (2Sm 6:14). Henry diz que Davi acompanhou com grandes expressões de alegria. O medo santo e a alegria santa andaram juntos.'], src:'2Sm 6:12-15; 1Cr 15:1-28; Sl 24:7-10; 132:6-8; Matthew Henry, Comentário sobre 2 Samuel 6.'},
  mical:{tipo:'teo', t:'Ainda mais me envilecerei', p:['Mical olhou de longe e desprezou Davi (2Sm 6:16,20). Para ela, um rei não devia se "rebaixar" diante do povo.','Davi respondeu que dançava perante o Senhor, que o escolhera, e que se humilharia ainda mais (2Sm 6:21-22). O texto termina dizendo que Mical não teve filhos (2Sm 6:23): a casa de Saul não teria herdeiro pela filha.'], src:'2Sm 6:16-23; Mt 18:4.'}
 },
 endTitle:'Com todas as forças', endText:'Davi quis levar a arca para Jerusalém, mas a pôs num carro novo, como os filisteus. Quando os bois tropeçaram, Uzá tocou na arca e Deus o feriu. Davi teve medo, e a arca ficou na casa de Obede-Edom, que foi abençoado. Três meses depois, Davi a trouxe do jeito certo, nos ombros dos levitas e com sacrifícios, e dançou com todas as forças diante do Senhor. Mical o desprezou, mas Davi disse: diante do Senhor ainda mais me humilharei.',
 events:[['A arca num carro novo','2Sm 6:3'],['Uzá toca na arca','2Sm 6:6'],['Como virá a mim a arca?','2Sm 6:9'],['A casa de Obede-Edom abençoada','2Sm 6:11'],['Davi dança com todas as forças','2Sm 6:14'],['Mical o despreza','2Sm 6:16']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Sirvamos a Deus agradavelmente, com reverência e piedade; porque o nosso Deus é um fogo consumidor.','Hb 12:28-29'],['Qualquer, pois, que se tornar humilde como este menino, esse é o maior no Reino dos céus.','Mt 18:4'],['Regozijai-vos sempre no Senhor.','Fp 4:4']]},
 promessa:{t:'A presença de Deus abençoa quem a recebe como ele manda', ref:'2Sm 6:11-12'},
 versiculo:{v:'Davi saltava com todas as suas forças diante do Senhor', ref:'2Sm 6:14'},
 conversa:['Em que a arca foi levada primeiro? (2Sm 6:3)','Quem foi abençoado por guardar a arca? (2Sm 6:11)','Por que Mical desprezou Davi? (2Sm 6:16)'],
 read:'Leiam 2 Samuel 6:6-15 e Hebreus 12:28-29. Perguntem: eu me aproximo de Deus com reverência e com alegria?',
 estudo:{
  leitura:'Números 4:15; 7:9; 1 Samuel 6:7; 2 Samuel 6; 1 Crônicas 15:1-28; Salmo 24; Hebreus 12:28-29',
  interpretar:[
   {q:'Qual foi o erro na primeira tentativa?',
    ops:['Levar a arca num carro, do jeito dos filisteus, contra a lei','Levar a arca de noite, sem avisar os anciãos nem o povo de Jerusalém','Levar a arca pelos levitas, aos ombros, como faziam os povos vizinhos'],
    com:'Porquanto não o buscamos segundo a ordenança (1Cr 15:13). A lei mandava os levitas carregarem (Nm 4:15).', refs:'Nm 4:15; 2Sm 6:3; 1Cr 15:13-15'},
   {q:'Por que Davi dançou com tanta alegria?',
    com:'Porque a presença do Deus que o escolhera vinha morar no meio do povo, agora recebida do jeito certo (2Sm 6:14-15,21).', refs:'2Sm 6:12-21'},
   {q:'O que Mical não entendeu?',
    ops:['Que diante de Deus a humildade é honra','Que Davi dançava só para agradar às servas','Que um rei nunca pode vestir roupa de linho'],
    com:'Ainda mais do que isto me envilecerei (2Sm 6:22). Quem se humilha será exaltado (Mt 23:12).', refs:'2Sm 6:20-22; Mt 23:12'}
  ],
  comparar:{t:'temor e alegria', passagens:[
    {ref:'2Sm 6:9', t:'E temeu Davi ao Senhor, naquele dia.'},
    {ref:'Sl 2:11', t:'Servi ao Senhor com temor e alegrai-vos com tremor.'},
    {ref:'Hb 12:28', t:'Sirvamos a Deus agradavelmente, com reverência e piedade.'}],
   q:'O que essas passagens mostram?',
   com:'O culto verdadeiro une o temor santo e a alegria sincera.'},
  cristo:'A arca, a presença de Deus, só podia ser carregada do jeito que Deus mandou, e tocá-la de modo irreverente era morte. Em Jesus, Deus veio habitar entre nós e se deixou tocar (Jo 1:14; 1Jo 1:1). Por ele temos acesso à presença do Deus santo, com reverência e com a alegria de Davi (Hb 10:19-22).',
  aplicar:['Examine a sua forma de adorar: há reverência? há alegria?','Não tenha vergonha de se alegrar diante de Deus, mesmo que alguém ache "exagero".']
 }});

/* ===================== 2Sm 7 ===================== */
CAPS.push({...ERA, id:'s2-05', title:'2 Samuel 7: a aliança com Davi, uma casa para sempre', ref:'2Sm 7',
 scenes:[
  {place:'Uma casa de cedro', ref:'2Sm 7:1-7', bg:'santuario', cue:'sonho', flags:{arca:true, gente:[{...DAVI, x:150},{...NATA, x:240}]},
   hot:[{n:'casa',x:300,y:240,label:'Dentro de cortinas'}], beats:[
    {who:'Davi', t:'Eis que eu moro em casa de cedro, e a arca de Deus mora dentro de cortinas.', ref:'2Sm 7:2'},
    {game:'lacuna', w:'cedro', ops:['pedra','ouro']},
    {nar:'Natã disse: faze tudo quanto está no teu coração. Porém, naquela mesma noite, veio a palavra do Senhor a Natã: edificar-me-ias tu casa para minha habitação?', ref:'2Sm 7:3-5'},
    {game:'texto', q:'O que Davi queria fazer?', ops:['Construir uma casa para a arca de Deus','Construir um palácio maior','Mudar a capital'], ref:'2Sm 7:2', tip:'Um desejo bom.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor te fará casa', ref:'2Sm 7:8-17', bg:'santuario', cue:'alianca', flags:{arca:true, gloria:true, gente:[{...NATA, x:200}]},
   hot:[{n:'alianca',x:300,y:240,label:'O teu trono para sempre'}], beats:[
    {who:'O Senhor', t:'Eu te tomei da malhada, de detrás das ovelhas, para que fosses chefe sobre o meu povo. Também o Senhor te faz saber que te fará casa.', ref:'2Sm 7:8,11'},
    {who:'O Senhor', t:'Farei levantar depois de ti a tua semente, e confirmarei o trono do seu reino para sempre. Eu lhe serei por pai, e ele me será por filho. A tua casa e o teu reino serão firmados para sempre.', ref:'2Sm 7:12-16'},
    {game:'lacuna', w:'sempre', ops:['hoje','pouco']},
    {game:'texto', q:'Quem ia construir a casa de quem?', ops:['Deus faria uma "casa" (dinastia) para Davi','Davi faria uma casa para Deus','Natã faria a casa'], ref:'2Sm 7:11', tip:'A promessa virou ao contrário.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Quem sou eu?', ref:'2Sm 7:18-29', bg:'santuario', cue:'alianca', flags:{arca:true, gente:[{...DAVI, x:200}]},
   hot:[{n:'oracao',x:300,y:240,label:'Até aqui'}], beats:[
    {who:'Davi', t:'Quem sou eu, Senhor Jeová, e qual é a minha casa, para que me tenhas trazido até aqui? Por isso, grandioso és, ó Senhor Deus, porque não há semelhante a ti.', ref:'2Sm 7:18,22'},
    {game:'lacuna', w:'aqui', ops:['Hebrom','Belém']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Davi mora em casa de cedro','Quer construir casa para a arca','Natã diz: faze','Deus fala a Natã à noite','O Senhor te fará casa','Davi: quem sou eu?'], ref:'2Sm 7', done:'Davi queria dar algo a Deus; Deus deu a Davi uma promessa eterna. A graça vem primeiro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Teu trono será firme para sempre', ref:'2Sm 7:16'}
  ]}
 ],
 notes:{
  casa:{tipo:'hist', t:'Dentro de cortinas', p:['Davi tinha paz e um palácio de cedro (2Sm 7:1-2). Achou injusto que a arca morasse numa tenda e quis construir um templo. O profeta Natã aprovou de primeira (2Sm 7:3).','Mas Deus corrigiu o próprio profeta naquela noite: nunca pedi casa de cedro (2Sm 7:5-7). O templo seria feito por um filho de Davi, Salomão; Crônicas explica que Davi derramara muito sangue (1Cr 22:8).'], src:'2Sm 7:1-7; 1Rs 5:3; 1Cr 22:7-10.'},
  alianca:{tipo:'teo', t:'O teu trono para sempre', p:['É a aliança com Davi, uma das grandes promessas da Bíblia: Deus faria de Davi uma "casa", uma dinastia; levantaria um descendente; seria Pai dele; e o trono seria firme para sempre (2Sm 7:11-16). Henry resume: Deus fará como disse.','A promessa tem um cumprimento imediato em Salomão, que construiu o templo, e um cumprimento final no Filho de Davi que reina para sempre. O anjo citou estas palavras a Maria (Lc 1:32-33), e Hebreus aplica "eu lhe serei por pai" a Jesus (Hb 1:5).'], src:'2Sm 7:8-17; Sl 89:3-4,28-37; Is 9:6-7; Lc 1:32-33; Hb 1:5; Matthew Henry, Comentário sobre 2 Samuel 7.'},
  oracao:{tipo:'teo', t:'Até aqui', p:['Davi entrou e se assentou perante o Senhor: quem sou eu, para que me tenhas trazido até aqui? (2Sm 7:18). Henry diz que ele tinha pensamentos humildes sobre os próprios méritos.','A oração toda gira em torno da palavra de Deus: faze como falaste (2Sm 7:25). Davi não pediu mais do que Deus prometeu; pediu que Deus fizesse o que prometeu, para a glória do seu nome (2Sm 7:26).'], src:'2Sm 7:18-29; 1Sm 7:12; Matthew Henry, Comentário sobre 2 Samuel 7.'}
 },
 endTitle:'Uma casa para sempre', endText:'Davi morava num palácio de cedro e quis construir uma casa para a arca de Deus. Natã aprovou, mas naquela noite Deus falou: eu te tirei de detrás das ovelhas; não és tu que me farás casa, eu é que te farei casa. Levantarei a tua descendência, serei Pai dele, e o teu trono será firme para sempre. Davi se assentou diante do Senhor e orou: quem sou eu, para que me trouxesses até aqui? Faze, Senhor, como disseste.',
 events:[['Casa de cedro','2Sm 7:2'],['Natã: faze','2Sm 7:3'],['De detrás das ovelhas','2Sm 7:8'],['O Senhor te fará casa','2Sm 7:11'],['Teu trono para sempre','2Sm 7:16'],['Quem sou eu?','2Sm 7:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E o Senhor Deus lhe dará o trono de Davi, seu pai, e reinará eternamente na casa de Jacó.','Lc 1:32-33'],['Eu lhe serei por Pai, e ele me será por Filho.','Hb 1:5'],['Livro da geração de Jesus Cristo, Filho de Davi.','Mt 1:1']]},
 promessa:{t:'O trono de Davi será firme para sempre', ref:'2Sm 7:16'},
 versiculo:{v:'Teu trono será firme para sempre', ref:'2Sm 7:16'},
 conversa:['O que Davi queria construir? (2Sm 7:2)','O que Deus prometeu fazer para Davi? (2Sm 7:11)','O que Davi perguntou em oração? (2Sm 7:18)'],
 read:'Leiam 2 Samuel 7:8-18 e Lucas 1:30-33. Perguntem: como esta promessa se cumpre em Jesus?',
 estudo:{
  leitura:'2 Samuel 7; 1 Crônicas 17; Salmo 89:19-37; Isaías 9:6-7; Lucas 1:30-33; Atos 2:29-36; Hebreus 1:5',
  interpretar:[
   {q:'Por que Deus não deixou Davi construir o templo?',
    ops:['Deus queria primeiro dar a Davi uma promessa, e o templo seria do filho','Davi era pobre demais para pagar a obra, e o ouro só chegaria no reinado seguinte','Deus não queria nenhum templo, nem no tempo de Davi nem no do seu filho'],
    com:'Não me edificarás casa... o Senhor te fará casa (2Sm 7:5,11). Crônicas acrescenta o motivo do sangue derramado (1Cr 22:8).', refs:'2Sm 7:5-13; 1Cr 22:8'},
   {q:'Quais são as partes da aliança com Davi?',
    com:'Um nome grande, um lugar para Israel, uma casa (dinastia), um descendente que construiria o templo, Deus como Pai dele e um trono para sempre (2Sm 7:9-16).', refs:'2Sm 7:9-16'},
   {q:'Quem cumpre por completo "o trono para sempre"?',
    ops:['Jesus, o Filho de Davi','Salomão, o construtor do templo','Josias, o rei que achou a lei'],
    com:'Reinará eternamente... e o seu Reino não terá fim (Lc 1:33).', refs:'Lc 1:32-33; At 2:30-36'}
  ],
  comparar:{t:'a casa de Davi', passagens:[
    {ref:'2Sm 7:16', t:'Teu trono será firme para sempre.'},
    {ref:'Is 9:7', t:'Do incremento deste principado e da paz não haverá fim, sobre o trono de Davi.'},
    {ref:'Lc 1:33', t:'E o seu Reino não terá fim.'}],
   q:'O que essas passagens mostram?',
   com:'A promessa a Davi atravessa os profetas e se cumpre no Reino sem fim de Jesus.'},
  cristo:'Davi queria fazer uma casa para Deus, e Deus prometeu fazer de Davi uma casa eterna. Mil anos depois, o anjo disse a Maria que o seu Filho receberia o trono de Davi e reinaria para sempre (Lc 1:32-33). Jesus é o Filho de Davi e o Filho de Deus, e o templo que ele edifica é o seu povo (Ef 2:19-22).',
  aplicar:['Ore como Davi: quem sou eu, para que me trouxesses até aqui?','Escreva uma promessa de Deus e ore pedindo: faze como disseste.']
 }});

/* ===================== 2Sm 8–9 ===================== */
CAPS.push({...ERA, id:'s2-06', title:'2 Samuel 8–9: as vitórias de Davi e a bondade com Mefibosete', ref:'2Sm 8–9',
 scenes:[
  {place:'Por onde quer que ia', ref:'2Sm 8', bg:'campina', cue:'abraao', flags:{gente:[{...DAVI, x:170},{...JOABE, x:250}]},
   hot:[{n:'vitorias',x:300,y:240,label:'Juízo e justiça'}], beats:[
    {nar:'Davi feriu os filisteus, os moabitas, Hadadezer de Zobá e os sírios, e pôs guarnições em Edom. E o Senhor guardava a Davi por onde quer que ia.', ref:'2Sm 8:1-14'},
    {game:'lacuna', w:'guardava', ops:['esquecia','provava']},
    {nar:'Reinou, pois, Davi sobre todo o Israel; e fazia Davi juízo e justiça a todo o seu povo.', ref:'2Sm 8:15'},
    {game:'texto', q:'Como Davi governava o povo?', ops:['Com juízo e justiça','Com medo e impostos','Sem leis'], ref:'2Sm 8:15', tip:'O rei segundo o coração de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A bondade de Deus', ref:'2Sm 9:1-8', bg:'tendas', cue:'sonho', flags:{gente:[{...DAVI, x:150},{...MEFI, x:240}]},
   hot:[{n:'mefibosete',x:300,y:240,label:'Um cão morto'}], beats:[
    {who:'Davi', t:'Há ainda alguém que ficasse da casa de Saul, para que lhe faça bem por amor de Jônatas?', ref:'2Sm 9:1'},
    {nar:'Ziba disse: ainda há um filho de Jônatas, aleijado de ambos os pés. Mefibosete veio, prostrou-se, e Davi lhe disse: não temas, porque decerto usarei contigo de beneficência por amor de Jônatas, teu pai.', ref:'2Sm 9:3,6-7'},
    {game:'lacuna', w:'Jônatas', ops:['Saul','Abner']},
    {who:'Mefibosete', t:'Quem é teu servo, para teres olhado para um cão morto tal como eu?', ref:'2Sm 9:8'},
    {game:'texto', q:'Por que Davi procurou Mefibosete?', ops:['Para cumprir a aliança com Jônatas e mostrar a bondade de Deus','Para castigá-lo','Para tomar as suas terras'], ref:'2Sm 9:1,3; 1Sm 20:14-15', tip:'Uma promessa antiga.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'À mesa do rei', ref:'2Sm 9:9-13', bg:'tendas', cue:'alianca', flags:{gente:[{...DAVI, x:150},{...MEFI, x:230}]},
   hot:[{n:'mesa',x:300,y:240,label:'Como um dos filhos do rei'}], beats:[
    {nar:'Davi devolveu a Mefibosete todas as terras de Saul e disse: tu de contínuo comerás pão à minha mesa. Assim, habitava Mefibosete em Jerusalém, porquanto sempre comia à mesa do rei, e era coxo de ambos os pés.', ref:'2Sm 9:7,13'},
    {game:'lacuna', w:'mesa', ops:['porta','torre']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Davi vence os inimigos ao redor','Davi faz juízo e justiça','Há alguém da casa de Saul?','Ziba fala de Mefibosete','Não temas','À mesa do rei para sempre'], ref:'2Sm 8–9', done:'O rei vitorioso usou o poder para mostrar bondade a quem não podia retribuir.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não temas, porque decerto usarei contigo de beneficência', ref:'2Sm 9:7'}
  ]}
 ],
 notes:{
  vitorias:{tipo:'hist', t:'Juízo e justiça', p:['O capítulo 8 resume as guerras de Davi em todas as direções: filisteus a oeste, Moabe a leste, Zobá e Damasco ao norte, Edom ao sul (2Sm 8:1-14). As fronteiras chegaram perto do que fora prometido a Abraão (Gn 15:18).','Duas vezes o texto diz: o Senhor guardava a Davi por onde quer que ia (2Sm 8:6,14). E Davi governava com juízo e justiça (2Sm 8:15), dedicando ao Senhor o ouro e a prata tomados (2Sm 8:11).'], src:'Gn 15:18; 2Sm 8; 1Cr 18; Sl 60 (título).'},
  mefibosete:{tipo:'teo', t:'Um cão morto', p:['Mefibosete tinha cinco anos quando Saul e Jônatas morreram; a ama fugiu, ele caiu e ficou aleijado (2Sm 4:4). Vivia escondido em Lo-Debar, "lugar sem pasto" (2Sm 9:4). Henry diz que Jônatas era amigo jurado de Davi, por isso ele mostra bondade ao filho dele.','Na época, um rei novo costumava eliminar os herdeiros da dinastia anterior. Mefibosete chegou com medo e se chamou de "cão morto" (2Sm 9:8). Davi chamou isso de "a bondade de Deus" (2Sm 9:3): a mesma graça que ele recebera.'], src:'1Sm 20:14-17,42; 2Sm 4:4; 9:1-8; Matthew Henry, Comentário sobre 2 Samuel 9.'},
  mesa:{tipo:'teo', t:'Como um dos filhos do rei', p:['Davi devolveu as terras de Saul e mandou Ziba cultivá-las; Mefibosete comeria sempre à mesa do rei, "como um dos filhos do rei" (2Sm 9:9-11).','O texto termina lembrando que ele era coxo de ambos os pés (2Sm 9:13). Ele não deixou de ser fraco; foi a mesa que o cobriu. É um retrato do evangelho: o pecador aleijado, sentado à mesa do Rei por amor de outro.'], src:'2Sm 9:9-13; 19:24-30; Lc 14:13,21; Ef 2:4-7.'}
 },
 endTitle:'À mesa do rei', endText:'O Senhor guardou Davi por onde quer que ia: ele venceu os inimigos ao redor e governou com juízo e justiça. Então perguntou: há alguém da casa de Saul a quem eu possa fazer bem por amor de Jônatas? Havia Mefibosete, filho de Jônatas, aleijado dos dois pés, escondido em Lo-Debar. Ele chegou com medo, mas Davi disse: não temas. Devolveu-lhe as terras e o pôs para comer sempre à mesa do rei, como um dos seus filhos.',
 events:[['Vitórias ao redor','2Sm 8:1'],['O Senhor guardava a Davi','2Sm 8:14'],['Juízo e justiça','2Sm 8:15'],['Há alguém da casa de Saul?','2Sm 9:1'],['Um cão morto','2Sm 9:8'],['À mesa do rei','2Sm 9:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Estando nós ainda mortos em nossas ofensas, nos vivificou juntamente com Cristo.','Ef 2:5'],['Chama os pobres, aleijados, mancos e cegos.','Lc 14:13'],['Bem-aventurados os que são chamados à ceia das bodas do Cordeiro.','Ap 19:9']]},
 promessa:{t:'O Rei chama os fracos para a sua mesa por amor de outro', ref:'2Sm 9:7'},
 versiculo:{v:'Não temas, porque decerto usarei contigo de beneficência', ref:'2Sm 9:7'},
 conversa:['Como Davi governava? (2Sm 8:15)','Quem era Mefibosete? (2Sm 9:3)','Onde Mefibosete passou a comer? (2Sm 9:13)'],
 read:'Leiam 2 Samuel 9 e Efésios 2:4-7. Perguntem: em que eu me pareço com Mefibosete?',
 estudo:{
  leitura:'1 Samuel 20:14-17; 2 Samuel 4:4; 8–9; 19:24-30; Lucas 14:12-24; Efésios 2:1-10',
  interpretar:[
   {q:'Por que Davi procurou alguém da casa de Saul?',
    ops:['Para cumprir a aliança com Jônatas e mostrar a bondade de Deus','Para saber se ainda havia alguém capaz de lhe tomar o trono de Israel','Para devolver a coroa à família de Saul, como tinha jurado ao povo'],
    com:'Para que lhe faça bem por amor de Jônatas (2Sm 9:1); a bondade de Deus (2Sm 9:3).', refs:'1Sm 20:14-17; 2Sm 9:1-3'},
   {q:'O que Mefibosete tinha para oferecer?',
    com:'Nada: era aleijado, escondido e se via como "cão morto" (2Sm 9:8). Recebeu tudo por causa de outro, Jônatas.', refs:'2Sm 9:3-8,13'},
   {q:'Como esta história ilustra o evangelho?',
    ops:['O pecador fraco é recebido à mesa do Rei por amor de outro','O pecador trabalha na casa do Rei até pagar toda a sua dívida','O pecador forte conquista a mesa do Rei pelos seus bons serviços'],
    com:'Nos vivificou... e nos fez assentar nos lugares celestiais, em Cristo Jesus (Ef 2:5-6).', refs:'2Sm 9:7-13; Ef 2:4-7'}
  ],
  comparar:{t:'à mesa do Rei', passagens:[
    {ref:'2Sm 9:11', t:'Mefibosete comerá à minha mesa como um dos filhos do rei.'},
    {ref:'Lc 14:21', t:'Traze aqui os pobres, e os aleijados, e os mancos, e os cegos.'},
    {ref:'Ap 19:9', t:'Bem-aventurados os que são chamados à ceia das bodas do Cordeiro.'}],
   q:'O que essas passagens mostram?',
   com:'Davi, a parábola de Jesus e o Apocalipse: o Rei enche a sua mesa com os que não mereciam estar ali.'},
  cristo:'Davi procurou o filho aleijado do amigo e o pôs à sua mesa para sempre, não pelos méritos dele, mas por amor de Jônatas. Deus faz o mesmo conosco: estávamos mortos e escondidos, e por amor de Cristo nos chama "não temas" e nos assenta como filhos à mesa do Rei (Ef 2:4-7; Ap 19:9).',
  aplicar:['Agradeça a Deus por ter "olhado para um cão morto" como você.','Há alguém "em Lo-Debar" a quem você pode mostrar a bondade de Deus esta semana?']
 }});

})();
