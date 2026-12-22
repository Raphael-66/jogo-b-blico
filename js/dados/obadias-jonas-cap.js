/* Obadias e Jonas por blocos: Ob 1; Jn 1 – 4. */
window.CAPS = window.CAPS || [];
(function(){
const EXI = {era:'exilio', eraName:'O exílio na Babilônia'};
const REIS = {era:'reis', eraName:'O reino dividido: Israel e Judá'};
const OBA = {id:'obadias', nm:'Obadias', r:'laA'};
const JONAS = {id:'jonas', nm:'Jonas', r:'laC'};
const MARUJOS = [{id:'marujo',nm:'Marinheiro',r:'laD',x:120},{id:'marujo',nm:'Marinheiro',r:'laA',x:280},{id:'capitao',nm:'Capitão',k:'old',r:'laD',x:200}];
const NINIVE = [{id:'ninivita',nm:'Ninivita',r:'laD',x:110},{id:'ninivita',nm:'Ninivita',k:'woman',r:'laE',x:170},{id:'rei',nm:'Rei de Nínive',k:'old',r:'laA',x:230},{id:'ninivita',nm:'Ninivita',r:'laC',x:290}];

/* ===================== Ob 1 ===================== */
CAPS.push({...EXI, id:'ob-01', title:'Obadias: o orgulho de Edom', ref:'Ob 1',
 scenes:[
  {place:'Nas fendas das rochas', ref:'Ob 1:1-9', bg:'caverna', cue:'luto', flags:{gente:[{id:'edomita',nm:'Edomita',r:'laD',x:200}]},
   hot:[{n:'sela',x:300,y:240,label:'A cidade na rocha'}], beats:[
    {nar:'A visão de Obadias. Assim diz o Senhor Jeová a respeito de Edom: A soberba do teu coração te enganou, como o que habita nas fendas das rochas, na sua alta morada, que diz no seu coração: Quem me derribará em terra?', ref:'Ob 1:1,3'},
    {game:'lacuna', w:'soberba', ops:['humildade','fome']},
    {who:'Obadias', t:'Se te elevares como águia e puseres o teu ninho entre as estrelas, dali te derribarei, diz o Senhor.', ref:'Ob 1:4'},
    {game:'texto', q:'O que enganou Edom?', ops:['A soberba do seu coração','Um falso profeta','Um rei estrangeiro'], ref:'Ob 1:3', tip:'Confiava nas rochas altas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'No dia da calamidade do teu irmão', ref:'Ob 1:10-14', bg:'luto', cue:'luto', flags:{noite:true, gente:[{id:'edomita',nm:'Edomita',r:'laD',x:170},{id:'judeu',nm:'Judeu fugitivo',r:'laC',x:230}]},
   hot:[{n:'irmao2',x:300,y:240,label:'Esaú contra Jacó'}], beats:[
    {nar:'Por causa da violência feita a teu irmão Jacó, cobrir-te-á a confusão, e serás exterminado para sempre. No dia em que estavas em frente dele, no dia em que os estranhos levavam cativo o seu exército, tu mesmo eras um deles.', ref:'Ob 1:10-11'},
    {game:'lacuna', w:'irmão', ops:['rei','servo']},
    {game:'texto', q:'O que Edom fez quando Jerusalém caiu?', ops:['Ficou do lado dos inimigos contra o irmão Jacó','Ajudou os judeus','Ficou neutro e chorou'], ref:'Ob 1:11', tip:'Esaú e Jacó eram irmãos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O reino será do Senhor', ref:'Ob 1:15-21', bg:'templo', cue:'alianca', flags:{gloria:true, gente:[{...OBA, x:200}]},
   hot:[{n:'reino',x:300,y:240,label:'Salvadores no monte Sião'}], beats:[
    {nar:'Porque o dia do Senhor está perto, sobre todas as nações; como tu fizeste, assim se fará contigo. Mas, no monte Sião, haverá livramento, e ele será santo.', ref:'Ob 1:15,17'},
    {game:'lacuna', w:'Sião', ops:['Seir','Temã']},
    {nar:'E subirão salvadores ao monte Sião, para julgarem a montanha de Esaú; e o reino será do Senhor.', ref:'Ob 1:21'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['A visão de Obadias','A soberba do teu coração te enganou','Dali te derribarei','Violência contra teu irmão Jacó','No monte Sião haverá livramento','O reino será do Senhor'], ref:'Ob 1', done:'Edom morava nas rochas e se achava intocável. Quando Jerusalém caiu, ficou ao lado dos inimigos contra o irmão. Deus derrubaria o orgulho de Edom, salvaria o seu povo em Sião, e o reino seria do Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E o reino será do Senhor', ref:'Ob 1:21'}
  ]}
 ],
 notes:{
  sela:{tipo:'hist', t:'A cidade na rocha', p:['Edom ficava ao sul do mar Morto, numa região de montanhas de arenito vermelho. Suas cidades, como Sela (rocha), eram protegidas por penhascos e passagens estreitas (Ob 1:3; 2Rs 14:7).','Edom era famoso pela sabedoria de Temã e pela segurança das suas alturas (Ob 1:8-9). Achava que ninguém o derrubaria. Deus diz: mesmo que você faça o ninho entre as estrelas, eu o derrubarei (Ob 1:4). O livro é o menor do Antigo Testamento, com 21 versos.'], src:'Gn 36:1-8; 2Rs 14:7; Jr 49:7-22; Ob 1:1-9.'},
  irmao2:{tipo:'hist', t:'Esaú contra Jacó', p:['Edom descendia de Esaú, irmão gêmeo de Jacó (Gn 25:23-30). A rivalidade dos irmãos atravessou séculos (Nm 20:14-21).','Quando Babilônia destruiu Jerusalém em 586 a.C., Edom se alegrou, saqueou a cidade, bloqueou as estradas e entregou os fugitivos (Ob 1:11-14; Sl 137:7). Obadias lista oito "não devias" (Ob 1:12-14): não olhar com prazer, não se alegrar, não saquear, não entregar o irmão.'], src:'Gn 25:21-34; 27:41; Sl 137:7; Lm 4:21-22; Ob 1:10-14.'},
  reino:{tipo:'teo', t:'Salvadores no monte Sião', p:['O princípio do juízo: como você fez, assim será feito a você (Ob 1:15; Gl 6:7). O dia do Senhor vem sobre todas as nações.','Mas no monte Sião haverá livramento e santidade (Ob 1:17). Salvadores subirão a Sião, e "o reino será do Senhor" (Ob 1:21). O orgulho humano cai, e Deus reina. Edom desapareceu da história; o reino de Deus permanece.'], src:'Ob 1:15-21; Jl 2:32; Ap 11:15.'}
 },
 endTitle:'O orgulho de Edom', endText:'Obadias teve uma visão sobre Edom. Assim diz o Senhor: o orgulho do seu coração enganou você, que mora nas fendas das rochas, no alto, e diz a si mesmo: quem vai me derrubar? Ainda que você suba como a águia e faça o seu ninho entre as estrelas, de lá eu o derrubarei. Por causa da violência contra o seu irmão Jacó, você será coberto de vergonha. No dia em que estrangeiros levaram as riquezas de Jerusalém, você agiu como um deles. Você não devia ter se alegrado com a desgraça do seu irmão, nem saqueado, nem entregado os que fugiam. O dia do Senhor está perto; como você fez, assim será feito a você. Mas no monte Sião haverá livramento, e ele será santo. Salvadores subirão ao monte Sião, e o reino será do Senhor.',
 events:[['A visão de Obadias','Ob 1:1'],['A soberba te enganou','Ob 1:3'],['Dali te derribarei','Ob 1:4'],['Violência contra teu irmão','Ob 1:10'],['Como fizeste, assim se fará contigo','Ob 1:15'],['O reino será do Senhor','Ob 1:21']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Deus resiste aos soberbos, mas dá graça aos humildes.','Tg 4:6'],['Os reinos do mundo vieram a ser de nosso Senhor e do seu Cristo.','Ap 11:15'],['Todo aquele que se exalta será humilhado.','Lc 14:11']]},
 promessa:{t:'O reino será do Senhor', ref:'Ob 1:21'},
 versiculo:{v:'E o reino será do Senhor', ref:'Ob 1:21'},
 conversa:['O que enganou Edom? (Ob 1:3)','De quem Edom descendia, e contra quem pecou? (Ob 1:10)','De quem será o reino? (Ob 1:21)'],
 read:'Leiam Obadias 1:3-4,10-15. Perguntem: eu me alegro quando alguém que me feriu sofre?',
 estudo:{
  leitura:'Gênesis 25:21-34; Salmo 137:7; Obadias 1; Provérbios 16:18; 24:17-18; Tiago 4:6',
  interpretar:[
   {q:'Por que Edom se sentia seguro?',
    ops:['Porque morava nas rochas altas e confiava na sua sabedoria','Porque tinha o maior exército da região e o apoio do rei do Egito','Porque era irmão de Israel e achava que Deus nunca o castigaria'],
    com:'Como o que habita nas fendas das rochas... que diz no seu coração: Quem me derribará em terra? (Ob 1:3).', refs:'Ob 1:3-9'},
   {q:'Qual foi o pecado de Edom contra Judá?',
    com:'Ficar ao lado dos inimigos, alegrar-se, saquear e entregar os fugitivos quando Jerusalém caiu (Ob 1:10-14).', refs:'Ob 1:10-14'},
   {q:'Como termina Obadias?',
    ops:['Com livramento em Sião e o reino sendo do Senhor','Com a vitória de Edom e o povo fugindo de Sião','Com a volta de Esaú para a casa de Jacó'],
    com:'E o reino será do Senhor (Ob 1:21).', refs:'Ob 1:17-21'}
  ],
  comparar:{t:'o orgulho que cai', passagens:[
    {ref:'Pv 16:18', t:'A soberba precede a ruína.'},
    {ref:'Ob 1:4', t:'Ainda que... puseres o teu ninho entre as estrelas, dali te derribarei.'},
    {ref:'Tg 4:6', t:'Deus resiste aos soberbos, mas dá graça aos humildes.'}],
   q:'O que essas passagens mostram?',
   com:'Deus sempre derruba o orgulho e levanta o humilde.'},
  cristo:'Edom se exaltou e caiu; Obadias terminou dizendo que o reino será do Senhor. Jesus, o Rei, fez o caminho oposto ao de Edom: humilhou-se até a cruz, e por isso Deus o exaltou (Fp 2:8-9). Em vez de se alegrar com a queda dos inimigos, ele orou por eles (Lc 23:34). O seu reino é o que permanece para sempre (Ap 11:15).',
  aplicar:['Peça a Deus que tire de você qualquer orgulho que se sente "intocável".','Recuse-se a se alegrar com a desgraça de alguém que feriu você.']
 }});

/* ===================== Jn 1 ===================== */
CAPS.push({...REIS, id:'jn-01', title:'Jonas 1: Jonas foge de diante do Senhor', ref:'Jn 1',
 scenes:[
  {place:'Para Társis', ref:'Jn 1:1-3', bg:'mar', cue:'luto', flags:{gente:[{...JONAS, x:200}]},
   hot:[{n:'tarsis',x:300,y:240,label:'Nínive e Társis'}], beats:[
    {nar:'E veio a palavra do Senhor a Jonas, filho de Amitai, dizendo: Levanta-te, vai à grande cidade de Nínive e clama contra ela. Porém Jonas se levantou para fugir de diante da face do Senhor para Társis.', ref:'Jn 1:1-3'},
    {game:'lacuna', w:'Nínive', ops:['Babilônia','Damasco']},
    {game:'texto', q:'Para onde Deus mandou Jonas?', ops:['Para Nínive','Para Társis','Para Jerusalém'], ref:'Jn 1:2', tip:'Capital da Assíria.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A tempestade', ref:'Jn 1:4-10', bg:'mar', cue:'luto', flags:{noite:true, gente:[...MARUJOS,{...JONAS, x:250}]},
   hot:[{n:'sortes',x:300,y:240,label:'A sorte caiu sobre Jonas'}], beats:[
    {nar:'Mas o Senhor mandou ao mar um grande vento, e fez-se no mar uma grande tempestade. Jonas, porém, desceu aos lugares do porão, e se deitou, e dormia um profundo sono.', ref:'Jn 1:4-5'},
    {game:'lacuna', w:'tempestade', ops:['calmaria','festa']},
    {who:'Jonas', t:'Eu sou hebreu e temo ao Senhor, o Deus do céu, que fez o mar e a terra seca.', ref:'Jn 1:9'},
    {game:'texto', q:'O que Jonas fazia durante a tempestade?', ops:['Dormia no porão','Remava','Orava com os marinheiros'], ref:'Jn 1:5', tip:'Indiferente.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Lançado ao mar', ref:'Jn 1:11-17', bg:'mar', cue:'alianca', flags:{noite:true, gente:MARUJOS},
   hot:[{n:'peixe',x:300,y:240,label:'Um grande peixe'}], beats:[
    {who:'Jonas', t:'Levantai-me e lançai-me ao mar, e o mar se aquietará, porque eu sei que por minha causa vos sobreveio esta grande tempestade.', ref:'Jn 1:12'},
    {nar:'E levantaram a Jonas e o lançaram ao mar; e cessou o mar da sua fúria. Preparou, pois, o Senhor um grande peixe, para que tragasse a Jonas; e esteve Jonas três dias e três noites nas entranhas do peixe.', ref:'Jn 1:15,17'},
    {game:'lacuna', w:'peixe', ops:['barco','monte']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Vai à grande cidade de Nínive','Jonas foge para Társis','O Senhor manda um grande vento','Jonas dorme no porão','Lançai-me ao mar','Um grande peixe traga Jonas'], ref:'Jn 1', done:'Deus mandou Jonas a Nínive, mas ele fugiu de navio para o lado oposto. Deus mandou uma tempestade; Jonas pediu para ser jogado ao mar. O mar se acalmou, os marinheiros temeram ao Senhor, e Deus preparou um grande peixe para salvar Jonas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Preparou, pois, o Senhor um grande peixe, para que tragasse a Jonas', ref:'Jn 1:17'}
  ]}
 ],
 notes:{
  tarsis:{tipo:'hist', t:'Nínive e Társis', p:['Jonas, filho de Amitai, profetizou nos dias de Jeroboão II (2Rs 14:25). Nínive era a capital da Assíria, o império cruel que ameaçava Israel e o levaria cativo em 722 a.C.','Nínive ficava a leste, no rio Tigre; Társis, provavelmente no sul da Espanha, ficava no extremo oposto do mundo conhecido. Jonas desceu a Jope e pagou a passagem para fugir "de diante da face do Senhor" (Jn 1:3). Mais tarde ele explica: sabia que Deus é misericordioso e não queria que Nínive fosse poupada (Jn 4:2).'], src:'2Rs 14:25; Na 3:1-4; Jn 1:1-3; 4:2.'},
  sortes:{tipo:'hist', t:'A sorte caiu sobre Jonas', p:['Enquanto os marinheiros pagãos clamavam cada um ao seu deus e jogavam a carga fora, o profeta dormia (Jn 1:5). O capitão teve de acordá-lo: levanta-te, clama ao teu Deus! (Jn 1:6).','Lançaram sortes, e a sorte caiu sobre Jonas (Jn 1:7; Pv 16:33). Ele confessou: temo o Senhor, Deus do céu, que fez o mar (Jn 1:9). A ironia: ele dizia temer o Deus do mar enquanto fugia dele pelo mar.'], src:'Pv 16:33; Jn 1:4-10; Sl 139:7-10.'},
  peixe:{tipo:'teo', t:'Um grande peixe', p:['Os marinheiros tentaram remar de volta, oraram para não serem culpados e só então lançaram Jonas ao mar (Jn 1:13-15). O mar se acalmou, e eles temeram ao Senhor e lhe ofereceram sacrifícios (Jn 1:16): os pagãos se converteram, e o profeta estava em fuga.','"Preparou o Senhor um grande peixe" (Jn 1:17): o peixe não é castigo, é resgate. Jesus usou os três dias e três noites de Jonas no peixe como sinal da sua morte e ressurreição (Mt 12:40).'], src:'Jn 1:11-17; Mt 12:38-41; Mc 4:37-41.'}
 },
 endTitle:'A fuga de Jonas', endText:'A palavra do Senhor veio a Jonas: levante-se, vá à grande cidade de Nínive e anuncie contra ela, porque a sua maldade chegou até mim. Mas Jonas fugiu da presença do Senhor: desceu a Jope, achou um navio para Társis, pagou a passagem e embarcou. Então o Senhor mandou um vento forte ao mar, e veio uma tempestade tão grande que o navio ameaçava se partir. Os marinheiros, com medo, clamavam cada um ao seu deus, enquanto Jonas dormia no porão. Lançaram sortes, e a sorte caiu sobre Jonas. Ele disse: sou hebreu e temo o Senhor, o Deus do céu, que fez o mar e a terra; joguem-me ao mar, e ele se acalmará. Eles o jogaram, e o mar se acalmou. Os homens temeram muito ao Senhor. E o Senhor preparou um grande peixe para engolir Jonas, e Jonas ficou três dias e três noites dentro do peixe.',
 events:[['Vai a Nínive','Jn 1:2'],['Jonas foge para Társis','Jn 1:3'],['A grande tempestade','Jn 1:4'],['A sorte cai sobre Jonas','Jn 1:7'],['Lançado ao mar','Jn 1:15'],['O grande peixe','Jn 1:17']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Como Jonas esteve três dias e três noites no ventre da baleia, assim estará o Filho do Homem três dias e três noites no seio da terra.','Mt 12:40'],['Quem é este que até o vento e o mar lhe obedecem?','Mc 4:41'],['Para onde me irei do teu Espírito?','Sl 139:7']]},
 promessa:{t:'Deus persegue com amor quem foge dele', ref:'Jn 1:17'},
 versiculo:{v:'Preparou, pois, o Senhor um grande peixe, para que tragasse a Jonas', ref:'Jn 1:17'},
 conversa:['Para onde Deus mandou Jonas, e para onde ele foi? (Jn 1:2-3)','O que Jonas fazia durante a tempestade? (Jn 1:5)','O que o Senhor preparou? (Jn 1:17)'],
 read:'Leiam Jonas 1 e Salmo 139:7-10. Perguntem: há alguma ordem de Deus da qual eu estou fugindo?',
 estudo:{
  leitura:'2 Reis 14:23-27; Salmo 139:7-12; Jonas 1; Mateus 12:38-41; Marcos 4:35-41',
  interpretar:[
   {q:'Por que Jonas fugiu?',
    ops:['Porque não queria que Deus tivesse misericórdia de Nínive','Porque tinha medo do mar e da longa viagem por terra','Porque os marinheiros lhe ofereceram trabalho no navio'],
    com:'Ele mesmo explica depois: sabia que Deus é piedoso e misericordioso (Jn 4:2).', refs:'Jn 1:3; 4:2'},
   {q:'Que contraste há entre Jonas e os marinheiros?',
    com:'Os pagãos oravam, tentavam salvar Jonas e acabaram temendo ao Senhor; o profeta dormia e fugia de Deus (Jn 1:5-16).', refs:'Jn 1:5-16'},
   {q:'O grande peixe foi castigo ou salvação?',
    ops:['Salvação preparada por Deus','Castigo: Deus o deixou para morrer','Nem um nem outro: foi por acaso'],
    com:'Preparou, pois, o Senhor um grande peixe, para que tragasse a Jonas (Jn 1:17).', refs:'Jn 1:17'}
  ],
  comparar:{t:'Jonas e Jesus no mar', passagens:[
    {ref:'Jn 1:5', t:'Jonas... se deitou, e dormia um profundo sono.'},
    {ref:'Mc 4:38-39', t:'Ele estava na popa dormindo... e, levantando-se, repreendeu o vento.'},
    {ref:'Mt 12:41', t:'E eis que está aqui quem é mais do que Jonas.'}],
   q:'O que essas passagens mostram?',
   com:'Jonas dormia fugindo de Deus; Jesus dormia confiando no Pai e acalmou o mar com uma palavra.'},
  cristo:'Jonas foi lançado ao mar para que os marinheiros fossem salvos, e ficou três dias no peixe. Jesus disse que esse era o sinal dele: ficaria três dias no coração da terra e ressuscitaria (Mt 12:40). Mas Jesus é maior que Jonas (Mt 12:41): não fugiu do chamado, entregou-se de boa vontade à tempestade do juízo para nos salvar.',
  aplicar:['Identifique uma área em que você está "indo para Társis" e volte.','Agradeça porque Deus não desiste de quem foge.']
 }});

/* ===================== Jn 2 ===================== */
CAPS.push({...REIS, id:'jn-02', title:'Jonas 2: do ventre do peixe', ref:'Jn 2',
 scenes:[
  {place:'Das entranhas do peixe', ref:'Jn 2:1-4', bg:'mar', cue:'luto', flags:{noite:true, gente:[{...JONAS, x:200}]},
   hot:[{n:'oracao3',x:300,y:240,label:'Uma oração feita de Salmos'}], beats:[
    {nar:'E orou Jonas ao Senhor, seu Deus, das entranhas do peixe. E disse: Na minha angústia, clamei ao Senhor, e ele me respondeu; do ventre do inferno gritei, e tu ouviste a minha voz.', ref:'Jn 2:1-2'},
    {game:'lacuna', w:'angústia', ops:['alegria','festa']},
    {game:'texto', q:'De onde Jonas orou?', ops:['Das entranhas do peixe','Do templo','Do navio'], ref:'Jn 2:1', tip:'O lugar mais improvável.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'As algas na cabeça', ref:'Jn 2:5-7', bg:'mar', cue:'luto', flags:{noite:true},
   hot:[{n:'fundo',x:300,y:240,label:'Até o fundo dos montes'}], beats:[
    {who:'Jonas', t:'As águas me cercaram até à alma, o abismo me rodeou, e as algas se enrolaram na minha cabeça. Quando, dentro de mim, desfalecia a minha alma, eu me lembrei do Senhor.', ref:'Jn 2:5,7'},
    {game:'lacuna', w:'lembrei', ops:['esqueci','dormi']},
    {game:'texto', q:'Quando Jonas se lembrou do Senhor?', ops:['Quando a alma desfalecia','Quando estava no navio','Quando chegou em casa'], ref:'Jn 2:7', tip:'No fundo do poço.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Do Senhor vem a salvação', ref:'Jn 2:8-10', bg:'mar', cue:'alianca', flags:{gloria:true, gente:[{...JONAS, x:200}]},
   hot:[{n:'salvacao',x:300,y:240,label:'Vomitou Jonas na terra'}], beats:[
    {who:'Jonas', t:'Mas eu te oferecerei sacrifício com a voz do agradecimento; o que votei pagarei. Do Senhor vem a salvação.', ref:'Jn 2:9'},
    {game:'lacuna', w:'salvação', ops:['tempestade','riqueza']},
    {nar:'Falou, pois, o Senhor ao peixe, e ele vomitou a Jonas na terra seca.', ref:'Jn 2:10'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Jonas ora das entranhas do peixe','Na minha angústia clamei ao Senhor','As águas me cercaram até à alma','Eu me lembrei do Senhor','Do Senhor vem a salvação','O peixe vomitou Jonas na terra'], ref:'Jn 2', done:'No ventre do peixe, Jonas orou com palavras dos Salmos. Lembrou-se do Senhor quando já desfalecia e terminou proclamando: do Senhor vem a salvação. Então Deus falou ao peixe, que deixou Jonas na praia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Do Senhor vem a salvação', ref:'Jn 2:9'}
  ]}
 ],
 notes:{
  oracao3:{tipo:'teo', t:'Uma oração feita de Salmos', p:['A oração de Jonas está cheia de frases dos Salmos (Sl 18:6; 42:7; 31:22; 3:8). Ele tinha a Palavra guardada no coração, e ela subiu à boca no pior momento.','Jonas fala no passado: clamei e ele me respondeu (Jn 2:2). Dentro do peixe, ele já agradece pela salvação, porque entendeu que o peixe era o meio de Deus para livrá-lo da morte no mar.'], src:'Sl 3:8; 18:4-6; 31:22; 42:7; 120:1; Jn 2:1-4.'},
  fundo:{tipo:'teo', t:'Até o fundo dos montes', p:['Jonas descreve a descida: desceu a Jope, desceu ao porão, desceu ao mar, desceu até as raízes dos montes (Jn 1:3,5; 2:6). Fugir de Deus é sempre descer.','Mas "tu fizeste subir da sepultura a minha vida" (Jn 2:6). Quando tudo desfalecia, ele se lembrou do Senhor, e a sua oração chegou ao santo templo (Jn 2:7).'], src:'Jn 1:3-5; 2:5-7; Sl 40:1-3; 69:1-2.'},
  salvacao:{tipo:'teo', t:'Vomitou Jonas na terra', p:['"Os que seguem ídolos vãos abandonam a sua misericórdia" (Jn 2:8). Jonas reconhece que só no Senhor há graça. E promete cumprir o que votou (Jn 2:9).','"Do Senhor vem a salvação" (Jn 2:9) é o centro do livro: a salvação não vem do esforço humano, nem de Israel, mas de Deus. Ele falou ao peixe, e Jonas voltou à terra seca (Jn 2:10). A mesma graça que salvou Jonas alcançaria Nínive.'], src:'Sl 3:8; Jn 2:8-10; Ap 7:10; Ef 2:8-9.'}
 },
 endTitle:'Do Senhor vem a salvação', endText:'De dentro do peixe, Jonas orou ao Senhor, o seu Deus. Ele disse: na minha aflição, clamei ao Senhor, e ele me respondeu; do fundo da morte gritei por socorro, e tu ouviste a minha voz. Tu me jogaste nas profundezas, no coração dos mares; as correntezas me cercaram, e todas as tuas ondas passaram por cima de mim. As águas me envolveram, o abismo me cercou, e as algas se enrolaram na minha cabeça. Desci até os fundamentos dos montes. Mas tu, Senhor, meu Deus, tiraste a minha vida da sepultura. Quando a minha vida se apagava, eu me lembrei do Senhor, e a minha oração subiu até o teu santo templo. Eu te oferecerei sacrifícios com cânticos de gratidão; o que prometi, cumprirei. A salvação vem do Senhor. E o Senhor deu ordem ao peixe, e ele vomitou Jonas em terra firme.',
 events:[['Jonas ora no peixe','Jn 2:1'],['Na angústia clamei','Jn 2:2'],['As águas me cercaram','Jn 2:5'],['Eu me lembrei do Senhor','Jn 2:7'],['Do Senhor vem a salvação','Jn 2:9'],['Vomitado na terra seca','Jn 2:10']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Pela graça sois salvos, por meio da fé; e isso não vem de vós; é dom de Deus.','Ef 2:8'],['Salvação ao nosso Deus, que está assentado no trono, e ao Cordeiro.','Ap 7:10'],['Não deixarás a minha alma no inferno.','At 2:27']]},
 promessa:{t:'Deus ouve o clamor até do fundo do abismo', ref:'Jn 2:2'},
 versiculo:{v:'Do Senhor vem a salvação', ref:'Jn 2:9'},
 conversa:['De onde Jonas orou? (Jn 2:1)','Quando ele se lembrou do Senhor? (Jn 2:7)','De onde vem a salvação? (Jn 2:9)'],
 read:'Leiam Jonas 2 e Salmo 40:1-3. Perguntem: quando estou no "fundo do mar", eu me lembro de clamar ao Senhor?',
 estudo:{
  leitura:'Salmos 3:8; 18:4-6; 40:1-3; 42:7; Jonas 2; Efésios 2:4-9',
  interpretar:[
   {q:'Por que Jonas fala da salvação no passado, ainda dentro do peixe?',
    ops:['Porque entendeu que o peixe era o livramento de Deus da morte no mar','Porque escreveu a oração muitos anos depois e esqueceu onde estava na ocasião','Porque achava que já estava morto e que ninguém mais ouviria a sua voz'],
    com:'Clamei ao Senhor, e ele me respondeu (Jn 2:2).', refs:'Jn 2:2-6'},
   {q:'O que a oração de Jonas mostra sobre o conhecimento dele das Escrituras?',
    com:'Ela é cheia de frases dos Salmos: a Palavra guardada no coração veio à tona na crise (Jn 2:2-9).', refs:'Jn 2; Sl 18; 42'},
   {q:'Qual é a frase central da oração?',
    ops:['Do Senhor vem a salvação','Nunca mais voltarei ao mar','Leva-me de volta para Jope'],
    com:'Do Senhor vem a salvação (Jn 2:9).', refs:'Jn 2:9'}
  ],
  comparar:{t:'do Senhor vem a salvação', passagens:[
    {ref:'Sl 3:8', t:'A salvação vem do Senhor.'},
    {ref:'Jn 2:9', t:'Do Senhor vem a salvação.'},
    {ref:'Ap 7:10', t:'Salvação ao nosso Deus... e ao Cordeiro.'}],
   q:'O que essas passagens mostram?',
   com:'Do começo ao fim da Bíblia, a salvação é obra de Deus.'},
  cristo:'Jonas desceu ao abismo e foi trazido de volta à terra no terceiro dia. Jesus usou isso como o sinal da sua ressurreição (Mt 12:40). Mas Jesus desceu à morte não por fugir de Deus, e sim por obedecer até o fim, e Deus não deixou a sua alma na sepultura (At 2:27). Por ele, a salvação vem do Senhor para todos os que creem.',
  aplicar:['Memorize Jonas 2:9 e repita na próxima aflição.','Cumpra algo que você prometeu a Deus.']
 }});

/* ===================== Jn 3 ===================== */
CAPS.push({...REIS, id:'jn-03', title:'Jonas 3: Nínive se arrepende', ref:'Jn 3',
 scenes:[
  {place:'Pela segunda vez', ref:'Jn 3:1-4', bg:'portas', cue:'alianca', flags:{gente:[{...JONAS, x:200}]},
   hot:[{n:'ninive2',x:300,y:240,label:'Três dias de caminho'}], beats:[
    {nar:'E veio a palavra do Senhor segunda vez a Jonas, dizendo: Levanta-te, e vai à grande cidade de Nínive. E levantou-se Jonas e foi a Nínive, segundo a palavra do Senhor.', ref:'Jn 3:1-3'},
    {game:'lacuna', w:'segunda', ops:['última','décima']},
    {who:'Jonas', t:'Ainda quarenta dias, e Nínive será subvertida.', ref:'Jn 3:4'},
    {game:'texto', q:'Qual foi a mensagem de Jonas a Nínive?', ops:['Ainda quarenta dias, e Nínive será subvertida','Deus ama vocês','Fujam para Társis'], ref:'Jn 3:4', tip:'Curta e direta.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pano de saco', ref:'Jn 3:5-9', bg:'palacio', cue:'luto', flags:{gente:NINIVE},
   hot:[{n:'saco',x:300,y:240,label:'Do maior ao menor'}], beats:[
    {nar:'E os homens de Nínive creram em Deus, e proclamaram um jejum, e vestiram-se de panos de saco, desde o maior até ao menor. O rei levantou-se do seu trono, cobriu-se de pano de saco e assentou-se sobre a cinza.', ref:'Jn 3:5-6'},
    {game:'lacuna', w:'creram', ops:['riram','fugiram']},
    {game:'texto', q:'Como o rei de Nínive reagiu?', ops:['Desceu do trono e se cobriu de pano de saco','Mandou prender Jonas','Ignorou'], ref:'Jn 3:6', tip:'Humildade de cima até embaixo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Deus se arrependeu do mal', ref:'Jn 3:10', bg:'portas', cue:'alianca', flags:{gloria:true, gente:NINIVE},
   hot:[{n:'arrependeu',x:300,y:240,label:'Jesus citou os ninivitas'}], beats:[
    {nar:'E Deus viu as obras deles, como se converteram do seu mau caminho; e Deus se arrependeu do mal que tinha dito lhes faria e não o fez.', ref:'Jn 3:10'},
    {game:'lacuna', w:'caminho', ops:['palácio','rio']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['A palavra veio segunda vez a Jonas','Jonas foi a Nínive','Ainda quarenta dias','Os ninivitas creram em Deus','O rei se cobriu de pano de saco','Deus se arrependeu do mal'], ref:'Jn 3', done:'Deus deu a Jonas uma segunda chance, e ele foi. A mensagem foi curta, mas Nínive inteira creu, do rei ao menor, e se arrependeu. Deus viu que deixaram o mau caminho e não trouxe a destruição.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E os homens de Nínive creram em Deus', ref:'Jn 3:5'}
  ]}
 ],
 notes:{
  ninive2:{tipo:'hist', t:'Três dias de caminho', p:['Nínive era "uma grande cidade de três dias de caminho" (Jn 3:3), talvez incluindo a região ao redor ou o tempo para percorrê-la pregando. Era uma das maiores cidades do mundo antigo, com muralhas enormes.','A mensagem de Jonas tinha só cinco palavras em hebraico: ainda quarenta dias, e Nínive será destruída (Jn 3:4). Quarenta é o número de prova na Bíblia (dilúvio, Moisés no monte, Israel no deserto). Deus deu a Jonas e a Nínive uma segunda chance.'], src:'Gn 10:11-12; Jn 3:1-4; Na 2–3.'},
  saco:{tipo:'hist', t:'Do maior ao menor', p:['Os ninivitas creram em Deus e jejuaram, do maior ao menor (Jn 3:5). O rei desceu do trono, trocou o manto real por pano de saco e sentou-se na cinza (Jn 3:6).','O decreto incluía até os animais e mandava cada um deixar a violência das suas mãos (Jn 3:7-8). "Quem sabe se se voltará Deus?" (Jn 3:9). Não presumiram o perdão, mas se lançaram na misericórdia de Deus.'], src:'Jn 3:5-9; Jl 2:14; Mt 11:21.'},
  arrependeu:{tipo:'teo', t:'Jesus citou os ninivitas', p:['Deus viu as obras deles e não trouxe o mal anunciado (Jn 3:10). A ameaça de juízo era um chamado ao arrependimento, como Deus explica em Jeremias 18:7-8.','Jesus disse que os ninivitas se levantarão no juízo contra a geração dele, porque se arrependeram com a pregação de Jonas, e ali estava alguém maior que Jonas (Mt 12:41). Um império pagão e cruel ouviu a palavra melhor do que o povo escolhido.'], src:'Jr 18:7-10; Jn 3:10; Mt 12:41; Lc 11:30-32.'}
 },
 endTitle:'Nínive se arrepende', endText:'A palavra do Senhor veio a Jonas pela segunda vez: levante-se, vá à grande cidade de Nínive e anuncie a mensagem que eu lhe der. Desta vez, Jonas obedeceu e foi a Nínive. Era uma cidade enorme: levava três dias para atravessá-la. Jonas entrou na cidade e anunciou: daqui a quarenta dias, Nínive será destruída. Os ninivitas creram em Deus. Proclamaram um jejum, e todos, do maior ao menor, vestiram pano de saco. Quando a notícia chegou ao rei, ele se levantou do trono, tirou o manto real, cobriu-se de pano de saco e sentou-se na cinza. E mandou anunciar: que todos clamem a Deus com força e deixem o mau caminho e a violência. Quem sabe Deus se volta e nos poupa. Deus viu o que eles fizeram, como deixaram o mau caminho, e teve compaixão: não trouxe sobre eles a destruição que tinha anunciado.',
 events:[['A palavra pela segunda vez','Jn 3:1'],['Jonas vai a Nínive','Jn 3:3'],['Ainda quarenta dias','Jn 3:4'],['Os ninivitas creram','Jn 3:5'],['O rei em pano de saco','Jn 3:6'],['Deus não fez o mal','Jn 3:10']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Os ninivitas ressurgirão no Juízo com esta geração... porque se arrependeram com a pregação de Jonas.','Mt 12:41'],['Há alegria diante dos anjos de Deus por um pecador que se arrepende.','Lc 15:10'],['O Senhor... é longânimo para convosco, não querendo que alguns se percam.','2Pe 3:9']]},
 promessa:{t:'Deus perdoa quem se arrepende', ref:'Jn 3:10'},
 versiculo:{v:'E os homens de Nínive creram em Deus', ref:'Jn 3:5'},
 conversa:['Quantas vezes a palavra veio a Jonas? (Jn 3:1)','O que o rei fez? (Jn 3:6)','O que Deus fez quando viu o arrependimento? (Jn 3:10)'],
 read:'Leiam Jonas 3 e Lucas 15:7-10. Perguntem: eu acredito que até as pessoas mais distantes podem se arrepender?',
 estudo:{
  leitura:'Jeremias 18:7-10; Jonas 3; Mateus 12:38-41; Lucas 15:1-10; 2 Pedro 3:9',
  interpretar:[
   {q:'O que a segunda palavra a Jonas mostra sobre Deus?',
    ops:['Que Deus dá segundas chances a quem falhou','Que Deus esquece o que mandou na primeira vez','Que Deus não tinha outro profeta para enviar'],
    com:'E veio a palavra do Senhor segunda vez a Jonas (Jn 3:1).', refs:'Jn 3:1-3'},
   {q:'Como foi o arrependimento de Nínive?',
    com:'Creram em Deus, jejuaram, vestiram pano de saco do maior ao menor, e deixaram a violência (Jn 3:5-8).', refs:'Jn 3:5-9'},
   {q:'Por que Deus não destruiu Nínive?',
    ops:['Porque viu que eles se converteram do mau caminho','Porque Jonas pediu por eles com jejum e com lágrimas','Porque o rei mandou presentes ao templo de Jerusalém'],
    com:'E Deus viu as obras deles, como se converteram do seu mau caminho (Jn 3:10).', refs:'Jn 3:10; Jr 18:7-8'}
  ],
  comparar:{t:'arrependimento que Deus vê', passagens:[
    {ref:'Jn 3:10', t:'Deus viu as obras deles, como se converteram do seu mau caminho.'},
    {ref:'Jr 18:8', t:'Se a tal nação se converter da sua maldade... também eu me arrependerei do mal.'},
    {ref:'Mt 12:41', t:'Se arrependeram com a pregação de Jonas. E eis que está aqui quem é mais do que Jonas.'}],
   q:'O que essas passagens mostram?',
   com:'O anúncio do juízo é um convite à conversão, e Jesus é a mensagem maior.'},
  cristo:'Uma cidade inteira se arrependeu com a pregação curta de Jonas. Jesus disse: aqui está quem é maior que Jonas (Mt 12:41). Ele não pregou só juízo, mas deu a própria vida, e mandou anunciar arrependimento e perdão a todas as nações (Lc 24:47). Nínive é um prenúncio dos gentios que creriam nele.',
  aplicar:['Ore por uma pessoa ou cidade que você acha "impossível" de se converter.','Se Deus lhe deu uma segunda chance, obedeça agora.']
 }});

/* ===================== Jn 4 ===================== */
CAPS.push({...REIS, id:'jn-04', title:'Jonas 4: a planta e a compaixão de Deus', ref:'Jn 4',
 scenes:[
  {place:'Eu sabia que és misericordioso', ref:'Jn 4:1-4', bg:'deserto', cue:'luto', flags:{gente:[{...JONAS, x:200, ex:'chora'}]},
   hot:[{n:'raiva',x:300,y:240,label:'Por que Jonas fugiu'}], beats:[
    {nar:'Mas desgostou-se Jonas extremamente disso e ficou todo ressentido. E orou ao Senhor e disse: Ah! Senhor! Não foi isso o que eu disse, estando ainda na minha terra? Por isso, me preveni, fugindo para Társis.', ref:'Jn 4:1-2'},
    {who:'Jonas', t:'Pois sabia que és Deus piedoso e misericordioso, longânimo e grande em benignidade e que te arrependes do mal.', ref:'Jn 4:2'},
    {game:'lacuna', w:'misericordioso', ops:['cruel','distante']},
    {game:'texto', q:'Por que Jonas ficou irritado?', ops:['Porque Deus perdoou Nínive','Porque Nínive foi destruída','Porque estava com fome'], ref:'Jn 4:1-2', tip:'Ele sabia como Deus é.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A aboboreira', ref:'Jn 4:5-8', bg:'deserto', cue:'luto', flags:{gente:[{...JONAS, x:200}]},
   hot:[{n:'planta',x:300,y:240,label:'Planta, verme e vento'}], beats:[
    {nar:'E fez o Senhor Deus nascer uma aboboreira e a fez crescer por cima de Jonas, para que fizesse sombra sobre a sua cabeça. E Jonas se alegrou em extremo por causa da aboboreira. Mas Deus enviou um bicho, o qual feriu a aboboreira, e ela se secou.', ref:'Jn 4:6-7'},
    {game:'lacuna', w:'aboboreira', ops:['figueira','oliveira']},
    {game:'texto', q:'O que fez Jonas se alegrar muito?', ops:['A planta que lhe deu sombra','A salvação de Nínive','A chuva'], ref:'Jn 4:6', tip:'Ele se importava mais com o próprio conforto.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'E não hei de eu ter compaixão?', ref:'Jn 4:9-11', bg:'portas', cue:'alianca', flags:{gloria:true, gente:NINIVE},
   hot:[{n:'pergunta',x:300,y:240,label:'Um livro que termina com pergunta'}], beats:[
    {nar:'E disse o Senhor: Tiveste tu compaixão da aboboreira, na qual não trabalhaste, nem a fizeste crescer. E não hei de eu ter compaixão da grande cidade de Nínive, em que estão mais de cento e vinte mil homens, que não sabem discernir entre a sua mão direita e a sua mão esquerda?', ref:'Jn 4:10-11'},
    {game:'lacuna', w:'compaixão', ops:['raiva','pressa']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Jonas se desgostou extremamente','Sabia que és Deus misericordioso','Deus fez nascer uma aboboreira','Um bicho feriu a aboboreira','Tiveste compaixão da aboboreira','Não hei de eu ter compaixão de Nínive?'], ref:'Jn 4', done:'Jonas ficou furioso porque Deus perdoou Nínive. Deus lhe deu uma planta para sombra e depois a tirou. Jonas sentiu pena da planta, e Deus perguntou: e eu não posso ter compaixão de uma cidade inteira? O livro termina com a pergunta no ar, para nós.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E não hei de eu ter compaixão da grande cidade de Nínive?', ref:'Jn 4:11'}
  ]}
 ],
 notes:{
  raiva:{tipo:'teo', t:'Por que Jonas fugiu', p:['Aqui está o motivo da fuga: Jonas sabia que Deus é piedoso, misericordioso, paciente e cheio de amor (Jn 4:2; Êx 34:6). Ele não queria que a Assíria, inimiga cruel de Israel, fosse perdoada.','Jonas, que foi salvo do mar pela graça, ficou furioso com a graça dada a outros. Pediu até a morte (Jn 4:3). Deus pergunta com calma: é razoável essa sua raiva? (Jn 4:4).'], src:'Êx 34:6-7; Jl 2:13; Jn 4:1-4; Lc 15:25-32.'},
  planta:{tipo:'hist', t:'Planta, verme e vento', p:['Jonas ficou fora da cidade esperando para ver se ela seria destruída (Jn 4:5). Deus "preparou" uma planta (talvez uma mamoneira), depois "preparou" um verme e depois "preparou" um vento quente do oriente (Jn 4:6-8). O mesmo verbo usado para o peixe (Jn 1:17).','Jonas se alegrou muito com a sombra e quis morrer quando a perdeu (Jn 4:6,8). Deus usou a planta como lição viva sobre as prioridades do coração do profeta.'], src:'Jn 1:17; 4:5-9.'},
  pergunta:{tipo:'teo', t:'Um livro que termina com pergunta', p:['Deus compara: você teve pena de uma planta que não plantou e que viveu uma noite. E eu não terei compaixão de uma cidade com mais de 120 mil pessoas que não sabem distinguir a direita da esquerda, e de tantos animais? (Jn 4:10-11).','O livro termina sem a resposta de Jonas. A pergunta fica para o leitor: você compartilha a compaixão de Deus pelos perdidos, até pelos seus inimigos? É como a parábola do filho mais velho, que também termina em aberto (Lc 15:31-32).'], src:'Jn 4:9-11; Lc 15:25-32; Mt 5:43-45; 1Tm 2:3-4.'}
 },
 endTitle:'A compaixão de Deus', endText:'Jonas ficou muito irritado porque Deus poupou Nínive. Ele orou: Senhor, não foi isso que eu disse quando ainda estava em casa? Por isso fugi para Társis. Eu sabia que tu és um Deus misericordioso e compassivo, paciente e cheio de amor, que desiste de castigar. Agora, tira a minha vida. O Senhor respondeu: você tem razão de ficar com raiva? Jonas saiu da cidade e sentou-se para ver o que ia acontecer. Então Deus fez crescer uma planta que deu sombra para Jonas, e ele ficou muito feliz. Mas no dia seguinte Deus mandou um verme que atacou a planta, e ela secou. Veio um vento quente, o sol queimou a cabeça de Jonas, e ele quis morrer. Deus disse: você teve pena da planta, que não plantou nem fez crescer, que nasceu numa noite e morreu na outra. E eu não deveria ter pena de Nínive, essa grande cidade, onde há mais de cento e vinte mil pessoas que não sabem distinguir a mão direita da esquerda, além de muitos animais?',
 events:[['Jonas se desgosta','Jn 4:1'],['Sabia que és misericordioso','Jn 4:2'],['A aboboreira','Jn 4:6'],['O bicho e o vento','Jn 4:7-8'],['Tiveste compaixão da planta','Jn 4:10'],['Não hei de ter compaixão de Nínive?','Jn 4:11']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Amai a vossos inimigos... para que sejais filhos do Pai que está nos céus.','Mt 5:44-45'],['Deus... quer que todos os homens se salvem.','1Tm 2:3-4'],['Era justo alegrarmo-nos, porque este teu irmão estava morto e reviveu.','Lc 15:32']]},
 promessa:{t:'A compaixão de Deus alcança até os inimigos', ref:'Jn 4:11'},
 versiculo:{v:'E não hei de eu ter compaixão da grande cidade de Nínive?', ref:'Jn 4:11'},
 conversa:['Por que Jonas tinha fugido? (Jn 4:2)','O que Deus fez nascer para Jonas? (Jn 4:6)','Com que pergunta o livro termina? (Jn 4:11)'],
 read:'Leiam Jonas 4 e Lucas 15:25-32. Perguntem: há alguém que eu não quero que Deus perdoe?',
 estudo:{
  leitura:'Êxodo 34:6-7; Jonas 4; Mateus 5:43-48; Lucas 15:11-32; 1 Timóteo 2:1-6',
  interpretar:[
   {q:'Por que Jonas tinha fugido, segundo ele mesmo?',
    ops:['Porque sabia que Deus é misericordioso e perdoaria Nínive','Porque sabia que os ninivitas eram cruéis e temia ser morto por eles','Porque achava que não falava bem e que ninguém o ouviria ali'],
    com:'Pois sabia que és Deus piedoso e misericordioso (Jn 4:2).', refs:'Jn 4:1-3'},
   {q:'O que a planta revelou sobre o coração de Jonas?',
    com:'Que ele se importava mais com o próprio conforto do que com a vida de milhares de pessoas (Jn 4:6-10).', refs:'Jn 4:5-10'},
   {q:'Por que o livro termina com uma pergunta?',
    ops:['Para que o leitor responda se compartilha a compaixão de Deus','Para que o leitor adivinhe quantos animais havia em Nínive','Porque o final do livro se perdeu, e ninguém sabe a resposta'],
    com:'E não hei de eu ter compaixão da grande cidade de Nínive? (Jn 4:11).', refs:'Jn 4:11'}
  ],
  comparar:{t:'o irmão que não quis festejar', passagens:[
    {ref:'Jn 4:1', t:'Desgostou-se Jonas extremamente disso.'},
    {ref:'Lc 15:28', t:'Ele se indignou e não queria entrar.'},
    {ref:'Lc 15:32', t:'Era justo alegrarmo-nos.'}],
   q:'O que essas passagens mostram?',
   com:'Jonas e o irmão mais velho mostram o perigo de quem recebeu graça e se irrita com a graça dada a outros.'},
  cristo:'Jonas ficou com raiva da misericórdia de Deus para com os inimigos. Jesus, ao contrário, chorou sobre Jerusalém (Lc 19:41), comeu com pecadores e, na cruz, orou: Pai, perdoa-lhes (Lc 23:34). Ele tem a compaixão que faltou a Jonas e a dá a quem o segue, mandando o evangelho a todas as nações, inclusive aos "ninivitas" de hoje.',
  aplicar:['Ore por alguém que você considera inimigo, pedindo a salvação dele.','Pergunte-se: o que me alegra mais, o meu conforto ou a salvação de pessoas?']
 }});

})();
