/* Números capítulo por capítulo, lote 1: Nm 1 – 7. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, ARAO = {id:'arao', nm:'Arão', r:'laE'};
const SAC = {id:'sacerdote', nm:'Sacerdote', r:'laB'}, LEVI = {id:'levita', nm:'Levita', r:'laD'};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Nm 1 ===================== */
CAPS.push({...ERA, id:'nm-01', title:'Números 1: o censo, o Senhor conta o seu povo', ref:'Nm 1',
 scenes:[
  {place:'Tomai a soma', ref:'Nm 1:1-4', bg:'arraial', cue:'alianca', flags:{gente:[{...MOI, x:130},{...ARAO, x:200},...HEB.map((h,i) => ({...h, x:260 + i*50}))]},
   hot:[{n:'censo',x:300,y:240,label:'Cabeça por cabeça'}], beats:[
    {nar:'Falou mais o Senhor a Moisés no deserto de Sinai, na tenda da congregação, no primeiro dia do mês segundo, no segundo ano da sua saída da terra do Egito, dizendo:', ref:'Nm 1:1'},
    {who:'O Senhor', t:'Tomai a soma de toda a congregação dos filhos de Israel, segundo as suas gerações, conforme o número dos nomes de todo varão, cabeça por cabeça.', ref:'Nm 1:2'},
    {game:'lacuna', w:'soma', ops:['oferta','tenda']},
    {nar:'Da idade de vinte anos para cima, todos os que saem à guerra em Israel; a estes contareis segundo os seus exércitos.', ref:'Nm 1:3'},
    {game:'texto', q:'Quem era contado no censo?', ops:['Os homens de vinte anos para cima, que saíam à guerra','Só os sacerdotes','As crianças'], ref:'Nm 1:3', tip:'Era um censo para a marcha e a guerra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Seiscentos e três mil', ref:'Nm 1:5-46', bg:'arraial', cue:'abraao', flags:{gente:[{id:'principe',nm:'Príncipe de tribo',k:'old',r:'laD',x:150},{...MOI, x:240}]},
   hot:[{n:'numero',x:300,y:240,label:'Como as estrelas do céu'}], beats:[
    {nar:'Doze príncipes, um de cada tribo, ajudaram Moisés e Arão a contar o povo.', ref:'Nm 1:4-16'},
    {nar:'Foram, pois, todos os contados seiscentos e três mil, quinhentos e cinquenta.', ref:'Nm 1:46'},
    {game:'lacuna', w:'seiscentos', ops:['setenta','doze']},
    {game:'texto', q:'Quantos homens foram contados?', ops:['603.550','12.000','70'], ref:'Nm 1:46', tip:'A promessa a Abraão estava se cumprindo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os levitas ao redor do tabernáculo', ref:'Nm 1:47-54', bg:'tabernaculo', cue:'sonho', flags:{gente:[{...LEVI, x:150},{id:'levita2',nm:'Levita',r:'laB',x:250}]},
   hot:[{n:'levitas',x:200,y:250,label:'Para que não haja indignação'}], beats:[
    {nar:'Mas os levitas não foram contados entre eles. O Senhor disse a Moisés: põe os levitas sobre o tabernáculo do Testemunho; eles o levarão e o servirão.', ref:'Nm 1:47-50'},
    {who:'O Senhor', t:'Mas os levitas assentarão as suas tendas ao redor do tabernáculo do Testemunho, para que não haja indignação sobre a congregação.', ref:'Nm 1:53'},
    {game:'lacuna', w:'levitas', ops:['soldados','egípcios']},
    {game:'ordem', prompt:'Ponha o capítulo em ordem.', items:['O Senhor fala no segundo ano','Tomai a soma do povo','Doze príncipes ajudam','603.550 homens contados','Os levitas ficam de fora','Os levitas acampam ao redor do tabernáculo'], ref:'Nm 1', done:'Um povo contado, organizado e com o tabernáculo no centro.'},
    {game:'classificar', prompt:'Quem foi contado para a guerra?', cats:['Contado','Não contado'], ref:'Nm 1', done:'Os levitas não iam à guerra: o serviço deles era o tabernáculo.', items:[
      {t:'Um homem de Judá, de vinte anos', c:'Contado', ref:'Nm 1:3,27'},
      {t:'Um homem de Efraim, de trinta anos', c:'Contado', ref:'Nm 1:3,33'},
      {t:'Um levita', c:'Não contado', ref:'Nm 1:47'},
      {t:'Um menino de dez anos', c:'Não contado', ref:'Nm 1:3'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Tomai a soma de toda a congregação dos filhos de Israel', ref:'Nm 1:2'}
  ]}
 ],
 notes:{
  censo:{tipo:'hist', t:'Cabeça por cabeça', p:['Números recebeu esse nome pelos dois censos, no começo (Nm 1) e no fim (Nm 26). O título hebraico é "No deserto": o livro conta os quase quarenta anos entre o Sinai e a margem do Jordão.','O primeiro censo, no segundo ano depois do Egito, contou os homens de vinte anos para cima "pelos seus nomes" (Nm 1:2). Deus conhece cada um. Jesus disse que até os cabelos da nossa cabeça estão contados (Mt 10:30).'], src:'Êx 30:11-16; Nm 1:1-4; 26:1-4; Sl 147:4; Mt 10:30.'},
  numero:{tipo:'teo', t:'Como as estrelas do céu', p:['Setenta pessoas desceram ao Egito (Êx 1:5). Agora havia 603.550 homens de guerra, além de mulheres, crianças e levitas (Nm 1:46). Deus tinha prometido a Abraão uma descendência como as estrelas do céu (Gn 15:5).','O censo também preparava a marcha: cada tribo tinha um príncipe (Nm 1:4-16). Matthew Henry observa que serviços singulares serão recompensados com honras singulares: os nomes desses líderes ficaram registrados.'], src:'Gn 15:5; 46:27; Êx 1:5-7; 12:37; Nm 1:4-46; Matthew Henry, Comentário sobre Números 1.'},
  levitas:{tipo:'teo', t:'Para que não haja indignação', p:['Os levitas não foram contados para a guerra. O serviço deles era levar, montar e guardar o tabernáculo, e acampar ao redor dele (Nm 1:49-53). Eles eram como uma cerca viva entre o santuário e o povo.','"Para que não haja indignação sobre a congregação" (Nm 1:53): se qualquer um se aproximasse do santuário de qualquer jeito, morreria. Henry diz que é preciso grande cuidado para prevenir o pecado, porque prevenir o pecado é prevenir a ira.'], src:'Nm 1:47-54; 3:5-10; 18:1-7; Matthew Henry, Comentário sobre Números 1.'}
 },
 endTitle:'O Senhor conta o seu povo', endText:'No segundo ano depois do Egito, ainda no Sinai, Deus mandou contar os homens de vinte anos para cima, cada um pelo nome, tribo por tribo. Doze príncipes ajudaram, e o total foi 603.550. Os levitas não foram contados: o serviço deles era cuidar do tabernáculo e acampar ao redor dele, para que não houvesse ira sobre o povo.',
 events:[['No segundo ano','Nm 1:1'],['Tomai a soma','Nm 1:2'],['De vinte anos para cima','Nm 1:3'],['Doze príncipes','Nm 1:4'],['603.550','Nm 1:46'],['Os levitas ao redor do tabernáculo','Nm 1:53']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E até mesmo os cabelos da vossa cabeça estão todos contados.','Mt 10:30'],['O Senhor conhece os que são seus.','2Tm 2:19'],['Alegrai-vos, antes, por estar o vosso nome escrito nos céus.','Lc 10:20']]},
 promessa:{t:'Deus conhece o seu povo pelo nome', ref:'Nm 1:2; 2Tm 2:19'},
 versiculo:{v:'Tomai a soma de toda a congregação dos filhos de Israel', ref:'Nm 1:2'},
 conversa:['Quem era contado no censo? (Nm 1:3)','Quantos homens foram contados? (Nm 1:46)','Por que os levitas não foram contados? (Nm 1:49-50)'],
 read:'Leiam Números 1:1-4,44-54 e Lucas 10:17-20. Perguntem: o que significa ter o nome escrito nos céus?',
 estudo:{
  leitura:'Gênesis 15:5; Números 1; Salmo 147:4; Lucas 10:17-20; 2 Timóteo 2:19',
  interpretar:[
   {q:'O que o número 603.550 mostrava?',
    ops:['Que Deus estava cumprindo a promessa feita a Abraão','Que Moisés tinha soldados demais para alimentar no deserto','Que Israel já era maior do que o Egito inteiro'],
    com:'De setenta pessoas no Egito a um povo enorme (Êx 1:5; Nm 1:46). Deus prometeu uma descendência como as estrelas (Gn 15:5) e cumpriu.', refs:'Gn 15:5; Êx 1:5-7; Nm 1:46'},
   {q:'Por que o censo era "pelos nomes"?',
    com:'Porque Deus não conta multidões anônimas: conhece cada um (Nm 1:2). O Bom Pastor chama as suas ovelhas pelo nome (Jo 10:3).', refs:'Nm 1:2,18; Jo 10:3; 2Tm 2:19'},
   {q:'Qual era o lugar dos levitas no acampamento?',
    ops:['Ao redor do tabernáculo, servindo e guardando','Na entrada do arraial, guardando o gado do povo','Fora do arraial, cuidando dos leprosos e feridos'],
    com:'Assentarão as suas tendas ao redor do tabernáculo (Nm 1:53). Eles serviam e protegiam o povo de se aproximar do santo de qualquer jeito.', refs:'Nm 1:50-53; 3:38'}
  ],
  comparar:{t:'contados por Deus', passagens:[
    {ref:'Nm 1:2', t:'Conforme o número dos nomes de todo varão, cabeça por cabeça.'},
    {ref:'Sl 147:4', t:'Conta o número das estrelas, chamando-as a todas pelos seus nomes.'},
    {ref:'Lc 10:20', t:'Alegrai-vos, antes, por estar o vosso nome escrito nos céus.'}],
   q:'O que essas passagens mostram?',
   com:'O Deus que conta as estrelas conta o seu povo pelo nome. O maior motivo de alegria é ter o nome escrito nos céus.'},
  cristo:'Deus contou Israel cabeça por cabeça, pelo nome. Jesus é o Bom Pastor que chama as suas ovelhas pelo nome (Jo 10:3) e não perde nenhuma das que o Pai lhe deu (Jo 6:39). Por ele, os nomes dos seus estão escritos nos céus (Lc 10:20).',
  aplicar:['Deus conhece você pelo nome. Como isso muda o seu dia?','Que lugar Deus deu a você no "acampamento" do seu povo?']
 }});

/* ===================== Nm 2 ===================== */
CAPS.push({...ERA, id:'nm-02', title:'Números 2: cada um junto à sua bandeira', ref:'Nm 2',
 scenes:[
  {place:'Debaixo da sua bandeira', ref:'Nm 2:1-2', bg:'arraial', cue:'alianca', flags:{gente:[{...MOI, x:200}]},
   hot:[{n:'bandeiras',x:300,y:240,label:'Ao redor da tenda'}], beats:[
    {who:'O Senhor', t:'Os filhos de Israel assentarão as suas tendas, cada um debaixo da sua bandeira, segundo as insígnias da casa de seus pais; ao redor, defronte da tenda da congregação, assentarão as suas tendas.', ref:'Nm 2:2'},
    {game:'lacuna', w:'bandeira', ops:['árvore','montanha']},
    {game:'texto', q:'Onde ficava a tenda da congregação no acampamento?', ops:['No centro, com as tribos ao redor','Na frente, guiando','Fora, longe de todos'], ref:'Nm 2:2,17', tip:'Deus no meio do povo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Judá ao oriente', ref:'Nm 2:3-31', bg:'arraial', cue:'abraao', flags:{gente:[{id:'juda',nm:'Judá',k:'old',r:'laD',x:150},{id:'ruben',nm:'Rúben',r:'laC',x:220},{id:'efraim',nm:'Efraim',r:'laB',x:290}]},
   hot:[{n:'juda-frente',x:150,y:240,label:'Do lado do nascente'}], beats:[
    {nar:'Os que assentarem as suas tendas ao oriente, para o nascente, serão os da bandeira do arraial de Judá, com Issacar e Zebulom. Estes partirão primeiro.', ref:'Nm 2:3-9'},
    {game:'lacuna', w:'Judá', ops:['Dã','Levi']},
    {nar:'Ao sul, Rúben, Simeão e Gade; ao ocidente, Efraim, Manassés e Benjamim; ao norte, Dã, Aser e Naftali.', ref:'Nm 2:10-31'},
    {game:'classificar', prompt:'Em que lado cada tribo acampava?', cats:['Oriente','Sul','Ocidente','Norte'], ref:'Nm 2', done:'Doze tribos em quatro grupos de três, todas voltadas para a tenda no centro.', items:[
      {t:'Judá', c:'Oriente', ref:'Nm 2:3'},
      {t:'Rúben', c:'Sul', ref:'Nm 2:10'},
      {t:'Efraim', c:'Ocidente', ref:'Nm 2:18'},
      {t:'Dã', c:'Norte', ref:'Nm 2:25'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Assim assentaram o arraial', ref:'Nm 2:32-34', bg:'tabernaculo', cue:'alianca', flags:{gloria:true, gente:[{...MOI, x:130},...HEB.map((h,i) => ({...h, x:210 + i*60}))]},
   hot:[{n:'meio',x:200,y:220,label:'Deus no meio'}], beats:[
    {nar:'Então, partirá a tenda da congregação com o arraial dos levitas no meio dos arraiais.', ref:'Nm 2:17'},
    {nar:'E fizeram os filhos de Israel conforme tudo o que o Senhor ordenara a Moisés; assim assentaram o arraial nas suas bandeiras e assim marcharam.', ref:'Nm 2:34'},
    {game:'lacuna', w:'marcharam', ops:['dormiram','fugiram']},
    {game:'ordem', prompt:'Ponha a ordem de marcha.', items:['O arraial de Judá','O arraial de Rúben','A tenda e os levitas no meio','O arraial de Efraim','O arraial de Dã'], ref:'Nm 2:9-31', done:'Na marcha, como no acampamento, a presença de Deus ficava no meio.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Cada um debaixo da sua bandeira, ao redor da tenda da congregação', ref:'Nm 2:2'}
  ]}
 ],
 notes:{
  bandeiras:{tipo:'hist', t:'Ao redor da tenda', p:['Cada tribo tinha a sua bandeira e as insígnias da casa paterna (Nm 2:2). O acampamento formava um quadrado: três tribos de cada lado, os levitas num anel interno e a tenda da congregação no centro.','Matthew Henry diz que isso era sinal da presença graciosa de Deus, e que as tribos acampavam a certa distância, em reverência ao santuário. Um povo de mais de dois milhões de pessoas, no deserto, tudo em ordem.'], src:'Nm 2:1-2,17; 3:38; 1Co 14:33,40; Matthew Henry, Comentário sobre Números 2.'},
  'juda-frente':{tipo:'teo', t:'Do lado do nascente', p:['Judá acampava ao oriente, do lado da entrada do tabernáculo, e marchava primeiro (Nm 2:3,9). Rúben era o primogênito, mas Judá recebeu a liderança, como Jacó tinha profetizado: o cetro não se arredará de Judá (Gn 49:10).','Da tribo de Judá viria Davi, e de Davi, Jesus, "o Leão da tribo de Judá" (Ap 5:5).'], src:'Gn 49:8-10; Nm 2:3-9; 10:14; 1Cr 5:1-2; Ap 5:5.'},
  meio:{tipo:'teo', t:'Deus no meio', p:['Na marcha, a tenda ia "no meio dos arraiais" (Nm 2:17). Tudo girava em volta da presença de Deus. E o povo fez "conforme tudo o que o Senhor ordenara" (Nm 2:34).','O Salmo diz: Deus está no meio dela; não se abalará (Sl 46:5). Jesus prometeu: onde estiverem dois ou três reunidos em meu nome, aí estou eu no meio deles (Mt 18:20). No Apocalipse, o Cordeiro está no meio do trono (Ap 7:17).'], src:'Nm 2:17,34; Sl 46:5; Mt 18:20; Ap 7:17; 21:3.'}
 },
 endTitle:'Deus no meio do acampamento', endText:'Deus organizou o acampamento: cada tribo debaixo da sua bandeira, ao redor da tenda da congregação. Judá, Issacar e Zebulom ao oriente; Rúben, Simeão e Gade ao sul; Efraim, Manassés e Benjamim ao ocidente; Dã, Aser e Naftali ao norte. Na marcha, Judá ia primeiro, e a tenda com os levitas ia no meio. O povo fez tudo como o Senhor ordenara.',
 events:[['Cada um debaixo da sua bandeira','Nm 2:2'],['Judá ao oriente','Nm 2:3'],['Rúben ao sul','Nm 2:10'],['A tenda no meio','Nm 2:17'],['Efraim ao ocidente','Nm 2:18'],['Dã ao norte','Nm 2:25']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque Deus não é Deus de confusão, senão de paz.','1Co 14:33'],['Onde estiverem dois ou três reunidos em meu nome, aí estou eu no meio deles.','Mt 18:20'],['Eis aqui o Leão da tribo de Judá, a Raiz de Davi, que venceu.','Ap 5:5']]},
 promessa:{t:'Deus está no meio do seu povo', ref:'Nm 2:17; Sl 46:5; Mt 18:20'},
 versiculo:{v:'Cada um debaixo da sua bandeira, ao redor da tenda da congregação', ref:'Nm 2:2'},
 conversa:['Onde ficava a tenda da congregação? (Nm 2:2,17)','Que tribo acampava ao oriente e marchava primeiro? (Nm 2:3,9)','Como o povo respondeu às ordens? (Nm 2:34)'],
 read:'Leiam Números 2:1-3,17,34 e Mateus 18:20. Perguntem: Deus está no centro da nossa vida?',
 estudo:{
  leitura:'Gênesis 49:8-10; Números 2; Salmo 46; Mateus 18:19-20; Apocalipse 5:5',
  interpretar:[
   {q:'O que mostrava a tenda no centro do acampamento?',
    ops:['Que Deus estava no meio do povo, e tudo girava em torno dele','Que Moisés era o dono do arraial, e tudo dependia da ordem dele','Que o centro era o lugar mais seguro para guardar o ouro do povo'],
    com:'Ao redor, defronte da tenda da congregação (Nm 2:2). A presença de Deus era o centro da vida de Israel, no acampamento e na marcha.', refs:'Nm 2:2,17; Sl 46:5'},
   {q:'Por que Judá marchava na frente?',
    com:'Porque Deus deu a Judá a liderança, como Jacó tinha dito (Gn 49:10). Dessa tribo viria o rei Davi e, depois, Jesus, o Leão de Judá (Ap 5:5).', refs:'Gn 49:8-10; Nm 2:3,9; Ap 5:5'},
   {q:'O que Números 2:34 ensina?',
    ops:['Que o povo obedeceu em tudo, e assim havia ordem','Que o povo discutiu muito, e assim cada um escolheu o lugar','Que só os levitas obedeceram, e os outros reclamaram'],
    com:'Fizeram conforme tudo o que o Senhor ordenara (Nm 2:34). A ordem do acampamento vinha da obediência.', refs:'Nm 2:34; 1Co 14:40'}
  ],
  comparar:{t:'Deus no meio', passagens:[
    {ref:'Nm 2:17', t:'Partirá a tenda da congregação com o arraial dos levitas no meio dos arraiais.'},
    {ref:'Sl 46:5', t:'Deus está no meio dela; não se abalará.'},
    {ref:'Mt 18:20', t:'Aí estou eu no meio deles.'}],
   q:'O que essas passagens mostram?',
   com:'Do acampamento no deserto à igreja reunida, o lugar de Deus é no meio do seu povo.'},
  cristo:'No acampamento, a tenda de Deus ficava no meio, e Judá ia à frente. Jesus, o Leão da tribo de Judá (Ap 5:5), é também o Deus que armou tenda entre nós (Jo 1:14). Ele prometeu estar no meio dos que se reúnem em seu nome (Mt 18:20), e no fim o Cordeiro estará no meio do trono (Ap 7:17).',
  aplicar:['O que está no "centro" da sua vida hoje? Coloque Deus no meio.','Qual é a sua "bandeira", o seu lugar no povo de Deus? Como você pode servir ali?']
 }});

/* ===================== Nm 3–4 ===================== */
CAPS.push({...ERA, id:'nm-03', title:'Números 3–4: os levitas no lugar dos primogênitos', ref:'Nm 3–4',
 scenes:[
  {place:'Os levitas serão meus', ref:'Nm 3:5-13', bg:'tabernaculo', cue:'alianca', flags:{gente:[{...ARAO, x:130},{...LEVI, x:210},{id:'levita2',nm:'Levita',r:'laB',x:280}]},
   hot:[{n:'em-lugar',x:300,y:240,label:'Em lugar de todo primogênito'}], beats:[
    {who:'O Senhor', t:'E eu, eis que tenho tomado os levitas do meio dos filhos de Israel, em lugar de todo primogênito; e os levitas serão meus.', ref:'Nm 3:12'},
    {nar:'Porque todo primogênito é meu; desde o dia em que tenho ferido todo primogênito na terra do Egito, santifiquei para mim todo primogênito em Israel.', ref:'Nm 3:13'},
    {game:'lacuna', w:'primogênito', ops:['estrangeiro','soldado']},
    {game:'texto', q:'Por que os primogênitos pertenciam a Deus?', ops:['Porque foram poupados na noite da Páscoa','Porque eram mais fortes','Porque herdavam mais terra'], ref:'Nm 3:13', tip:'Lembre a décima praga.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O preço do resgate', ref:'Nm 3:40-51', bg:'tabernaculo', cue:'sonho', flags:{prata:true, gente:[{...MOI, x:150},{...ARAO, x:230}]},
   hot:[{n:'resgate',x:250,y:280,label:'Os duzentos e setenta e três'}], beats:[
    {nar:'Os primogênitos de Israel eram duzentos e setenta e três a mais que os levitas. Por esses, Moisés tomou cinco siclos por cabeça, e deu o dinheiro a Arão e a seus filhos.', ref:'Nm 3:46-48'},
    {game:'lacuna', w:'siclos', ops:['ovelhas','pães']},
    {game:'texto', q:'O que aconteceu com os primogênitos que excediam os levitas?', ops:['Foram resgatados com cinco siclos cada um','Viraram levitas','Foram mandados embora'], ref:'Nm 3:46-48', tip:'Um preço por cada vida.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Cada um no seu serviço', ref:'Nm 4', bg:'tabernaculo', cue:'abraao', flags:{gente:[{id:'coate',nm:'Coatita',r:'laD',x:130},{id:'gerson',nm:'Gersonita',r:'laC',x:210},{id:'merari',nm:'Merarita',r:'laB',x:290}]},
   hot:[{n:'servicos',x:200,y:240,label:'Coate, Gérson e Merari'}], beats:[
    {nar:'Os filhos de Coate levariam a arca e os utensílios santos, depois que Arão e seus filhos os cobrissem; mas não tocariam no santuário, para que não morressem.', ref:'Nm 4:4-15'},
    {nar:'Os filhos de Gérson levariam as cortinas e as coberturas; os filhos de Merari, as tábuas, as colunas e as bases.', ref:'Nm 4:24-32'},
    {game:'lacuna', w:'cortinas', ops:['espadas','tijolos']},
    {game:'classificar', prompt:'Que família levava cada coisa?', cats:['Coate','Gérson','Merari'], ref:'Nm 3–4', done:'Cada família tinha a sua parte. Ninguém carregava tudo, e nada ficava sem ser levado.', items:[
      {t:'A arca coberta', c:'Coate', ref:'Nm 4:5-6,15'},
      {t:'A mesa e o castiçal', c:'Coate', ref:'Nm 4:7-9,15'},
      {t:'As cortinas e as peles', c:'Gérson', ref:'Nm 4:25'},
      {t:'As tábuas e as bases', c:'Merari', ref:'Nm 4:31-32'}]},
    {game:'ordem', prompt:'Ponha os passos para mover o santuário.', items:['A nuvem se levanta','Arão e os filhos cobrem a arca e os utensílios','Os coatitas levam as coisas santas aos ombros','Os gersonitas levam as cortinas','Os meraritas levam as tábuas'], ref:'Nm 4', done:'Primeiro os sacerdotes cobriam; depois cada família levava a sua parte.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E os levitas serão meus', ref:'Nm 3:12'}
  ]}
 ],
 notes:{
  'em-lugar':{tipo:'teo', t:'Em lugar de todo primogênito', p:['Na Páscoa, Deus poupou os primogênitos de Israel e disse: todo primogênito é meu (Êx 13:2). Agora tomou os levitas no lugar deles (Nm 3:12-13). Os levitas viveriam consagrados ao serviço do santuário, representando os primogênitos de todo o povo.','Matthew Henry diz que todos os homens são do Senhor pela criação, e todos os verdadeiros cristãos são dele pela redenção. A igreja é chamada de "igreja dos primogênitos" (Hb 12:23).'], src:'Êx 13:1-2,11-15; 32:26-29; Nm 3:5-13; 8:14-19; Hb 12:23; Matthew Henry, Comentário sobre Números 3.'},
  resgate:{tipo:'hist', t:'Os duzentos e setenta e três', p:['Contaram-se 22.000 levitas e 22.273 primogênitos (Nm 3:39,43). Os 273 que sobravam foram resgatados com cinco siclos de prata cada um, dados a Arão (Nm 3:46-51).','Cada vida tinha um preço. Nenhum primogênito podia simplesmente ficar sem representante ou sem resgate. Pedro diz que não fomos resgatados com prata ou ouro, mas com o precioso sangue de Cristo (1Pe 1:18-19).'], src:'Nm 3:39-51; 18:15-16; 1Pe 1:18-19.'},
  servicos:{tipo:'teo', t:'Coate, Gérson e Merari', p:['Os três filhos de Levi formavam três famílias, cada uma com uma tarefa: Coate levava as peças santas (depois de cobertas pelos sacerdotes), Gérson as cortinas e coberturas, Merari a estrutura (Nm 4). Serviam dos trinta aos cinquenta anos (Nm 4:3).','Os coatitas não podiam nem olhar para as coisas santas descobertas (Nm 4:20). Henry diz que a quem Deus dá trabalho, ele dá também ajuda. Paulo descreve a igreja como um corpo em que cada membro tem a sua função (1Co 12:12-27).'], src:'Nm 3:17-37; 4:1-49; 7:9; 1Cr 15:2,13-15; 1Co 12:12-27; Matthew Henry, Comentário sobre Números 3.'}
 },
 endTitle:'Os levitas serão meus', endText:'Deus tomou os levitas no lugar dos primogênitos de Israel, que ele poupara na Páscoa. Como os primogênitos eram 273 a mais que os levitas, esses foram resgatados com cinco siclos cada um. Cada família levítica recebeu uma tarefa: Coate levava as coisas santas, cobertas pelos sacerdotes; Gérson, as cortinas; Merari, as tábuas e as colunas.',
 events:[['Os levitas no lugar dos primogênitos','Nm 3:12'],['Todo primogênito é meu','Nm 3:13'],['Os 273 resgatados','Nm 3:46'],['Coate leva as coisas santas','Nm 4:15'],['Gérson leva as cortinas','Nm 4:25'],['Merari leva as tábuas','Nm 4:31']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['À universal assembleia e igreja dos primogênitos, que estão inscritos nos céus.','Hb 12:23'],['Porque também o corpo não é um só membro, mas muitos.','1Co 12:14'],['Não fostes resgatados com coisas corruptíveis, como prata ou ouro... mas com o precioso sangue de Cristo.','1Pe 1:18-19']]},
 promessa:{t:'Os resgatados pertencem a Deus', ref:'Nm 3:12-13; 1Co 6:19-20'},
 versiculo:{v:'E os levitas serão meus', ref:'Nm 3:12'},
 conversa:['No lugar de quem os levitas foram tomados? (Nm 3:12)','Quanto valia o resgate de cada primogênito a mais? (Nm 3:47)','O que cada família levítica levava? (Nm 4)'],
 read:'Leiam Números 3:11-13 e 1 Coríntios 12:12-27. Perguntem: qual é o meu serviço no corpo de Cristo?',
 estudo:{
  leitura:'Êxodo 13:1-2; Números 3–4; 1 Crônicas 15:2,13-15; 1 Coríntios 12:12-27; 1 Pedro 1:18-19',
  interpretar:[
   {q:'Por que os levitas foram tomados no lugar dos primogênitos?',
    ops:['Para servir a Deus em nome dos primogênitos que ele poupou','Para castigar a tribo de Levi pela violência cometida em Siquém','Para que as outras famílias não precisassem mais adorar a Deus'],
    com:'Todo primogênito é meu, desde o Egito (Nm 3:13). Em vez de cada família entregar o seu primeiro filho ao serviço do santuário, Deus separou uma tribo inteira.', refs:'Êx 13:2; Nm 3:12-13; 8:16-18'},
   {q:'Por que os coatitas não podiam tocar nas coisas santas?',
    com:'Porque a santidade de Deus é perigosa para o homem pecador (Nm 4:15,20). Só os sacerdotes as cobriam. Quando Uzá tocou a arca, morreu (2Sm 6:6-7), e Davi aprendeu que os levitas deviam levá-la aos ombros (1Cr 15:13-15).', refs:'Nm 4:15-20; 2Sm 6:6-7; 1Cr 15:13-15'},
   {q:'O que a divisão de tarefas entre as famílias levíticas ensina?',
    ops:['Que cada um tem o seu serviço, e todos juntos levam a obra de Deus','Que algumas famílias eram mais santas, e só elas tocavam na obra de Deus','Que Moisés distribuía as tarefas por sorteio, para evitar as brigas'],
    com:'Coate, Gérson e Merari tinham tarefas diferentes, e todas eram necessárias (Nm 4). Assim é o corpo de Cristo (1Co 12:12-27).', refs:'Nm 4; 1Co 12:12-27'}
  ],
  comparar:{t:'em lugar de', passagens:[
    {ref:'Nm 3:12', t:'Tenho tomado os levitas... em lugar de todo primogênito.'},
    {ref:'Mc 10:45', t:'Para servir e dar a sua vida em resgate de muitos.'},
    {ref:'1Pe 1:18-19', t:'Não com prata ou ouro... mas com o precioso sangue de Cristo.'}],
   q:'O que essas passagens mostram?',
   com:'Os levitas serviram no lugar dos primogênitos, e o resgate se pagava com prata. Cristo deu a sua vida em nosso lugar, e o preço foi o seu sangue.'},
  cristo:'Deus poupou os primogênitos de Israel e tomou os levitas no lugar deles; os que sobravam foram resgatados com prata. Jesus, o Primogênito de Deus, não foi poupado (Rm 8:32): deu a sua vida em resgate de muitos (Mc 10:45). Por isso somos "igreja dos primogênitos" (Hb 12:23), e cada um serve no corpo dele com o dom que recebeu.',
  aplicar:['Qual é a sua "parte" no serviço da igreja? Faça-a com fidelidade.','Você foi resgatado por um preço. Como isso muda o seu jeito de servir?']
 }});

/* ===================== Nm 5:1 – 6:21 ===================== */
CAPS.push({...ERA, id:'nm-04', title:'Números 5–6: a pureza do arraial e o voto do nazireu', ref:'Nm 5:1 – 6:21',
 scenes:[
  {place:'Para que não contaminem os seus arraiais', ref:'Nm 5:1-10', bg:'arraial', cue:'sonho', flags:{gente:[{...MOI, x:150},{id:'hebreus',nm:'Israelita',r:'laC',x:240}]},
   hot:[{n:'pureza',x:300,y:240,label:'No meio dos quais eu habito'}], beats:[
    {who:'O Senhor', t:'Ordena aos filhos de Israel que lancem fora do arraial a todo leproso, para que não contaminem os seus arraiais, no meio dos quais eu habito.', ref:'Nm 5:2-3'},
    {nar:'Quando um homem ou mulher fizer algum de todos os pecados humanos, confessará o pecado que fizer e restituirá pela sua culpa, e ainda acrescentará o seu quinto.', ref:'Nm 5:6-7'},
    {game:'lacuna', w:'confessará', ops:['esconderá','venderá']},
    {game:'texto', q:'O que fazia quem pecava contra o próximo?', ops:['Confessava, restituía e acrescentava um quinto','Fugia do arraial','Pagava ao rei'], ref:'Nm 5:6-7', tip:'Como em Levítico 6.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A lei dos ciúmes', ref:'Nm 5:11-31', bg:'tabernaculo', cue:'luto', flags:{gente:[{id:'marido',nm:'Marido',r:'laC',x:130},{id:'mulher',nm:'Mulher',k:'woman',r:'laE',x:210},{...SAC, x:290}]},
   hot:[{n:'ciumes',x:200,y:240,label:'Deus decide, não o marido'}], beats:[
    {nar:'Se um marido suspeitasse da sua mulher, sem provas, não podia julgá-la sozinho: devia trazê-la ao sacerdote, e o caso era levado diante do Senhor.', ref:'Nm 5:12-15'},
    {game:'lacuna', w:'sacerdote', ops:['vizinho','juiz']},
    {nar:'Se ela fosse inocente, ficaria livre e teria filhos; se culpada, Deus mesmo a julgaria.', ref:'Nm 5:27-28'},
    {game:'texto', q:'Quem decidia o caso de ciúmes sem provas?', ops:['O Senhor, diante do sacerdote','O marido sozinho','A família da mulher'], ref:'Nm 5:15-16', tip:'A mulher não ficava à mercê da raiva do marido.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Separado ao Senhor', ref:'Nm 6:1-21', bg:'tendas', cue:'alianca', flags:{gente:[{id:'nazireu',nm:'Nazireu',r:'laD',x:200}]},
   hot:[{n:'nazireu',x:300,y:240,label:'Santo será ao Senhor'}], beats:[
    {who:'O Senhor', t:'Quando um homem ou mulher se tiver separado, fazendo voto de nazireu, para se separar ao Senhor, de vinho e de bebida forte se apartará.', ref:'Nm 6:2-3'},
    {nar:'Todos os dias do voto do seu nazireado sobre a sua cabeça não passará navalha; e não se chegará a corpo morto. Todos os dias do seu nazireado santo será ao Senhor.', ref:'Nm 6:5-8'},
    {game:'lacuna', w:'navalha', ops:['coroa','lã']},
    {game:'classificar', prompt:'O que o nazireu não podia fazer?', cats:['Proibido ao nazireu','Permitido'], ref:'Nm 6:1-21', done:'Três sinais separavam o nazireu: nada da videira, cabelo sem cortar, nenhum contato com morto. Qualquer israelita, homem ou mulher, podia fazer o voto.', items:[
      {t:'Beber vinho ou comer uvas', c:'Proibido ao nazireu', ref:'Nm 6:3-4'},
      {t:'Cortar o cabelo durante o voto', c:'Proibido ao nazireu', ref:'Nm 6:5'},
      {t:'Tocar num corpo morto', c:'Proibido ao nazireu', ref:'Nm 6:6'},
      {t:'Uma mulher fazer o voto', c:'Permitido', ref:'Nm 6:2'}]},
    {game:'ordem', prompt:'Ponha o voto do nazireu em ordem.', items:['Fazer o voto de se separar ao Senhor','Apartar-se do vinho','Deixar o cabelo crescer','Não tocar em morto','Ao fim, oferecer os sacrifícios','Rapar a cabeça e queimar o cabelo no fogo'], ref:'Nm 6:2-18', done:'Um tempo inteiro dedicado a Deus, encerrado com sacrifícios.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Todos os dias do seu nazireado santo será ao Senhor', ref:'Nm 6:8'}
  ]}
 ],
 notes:{
  pureza:{tipo:'teo', t:'No meio dos quais eu habito', p:['O motivo da pureza do arraial era a presença de Deus: no meio dos quais eu habito (Nm 5:3). O povo já estava contado e organizado; agora era preciso ser santo.','A lei da restituição de Levítico 6 é repetida, com um detalhe: se a vítima tivesse morrido e não houvesse parente, a restituição iria para o sacerdote (Nm 5:8). Ninguém ficava dispensado de reparar o mal.'], src:'Lv 6:1-7; 13:46; Nm 5:1-10; 2Co 6:16 – 7:1.'},
  ciumes:{tipo:'hist', t:'Deus decide, não o marido', p:['A lei dos ciúmes tratava de um caso difícil: um marido desconfiado, sem testemunhas (Nm 5:12-14). Em vez de deixar a mulher à mercê da raiva dele ou da multidão, a lei levava o caso ao sacerdote e a Deus (Nm 5:15-16).','O rito usava água santa e pó do chão do tabernáculo, e o resultado dependia de Deus, não de mãos humanas (Nm 5:17-28). Se a mulher fosse inocente, ficava livre. Era uma proteção para a mulher num mundo em que ela tinha pouca defesa.'], src:'Nm 5:11-31; Dt 22:13-21; Pv 6:34.'},
  nazireu:{tipo:'teo', t:'Santo será ao Senhor', p:['Qualquer israelita, homem ou mulher, podia fazer um voto de nazireu por um tempo (Nm 6:2). Matthew Henry explica que a palavra nazireu significa separação. Três sinais: não tocar no fruto da videira, não cortar o cabelo, não tocar em morto (Nm 6:3-7).','Henry diz que os que se separam para Deus não devem satisfazer os desejos do corpo, mas mantê-lo sob controle. Sansão, Samuel e João Batista foram separados assim desde o nascimento (Jz 13:5; 1Sm 1:11; Lc 1:15). Paulo também fez um voto parecido (At 18:18; 21:23-26).'], src:'Nm 6:1-21; Jz 13:5; 1Sm 1:11; Lc 1:15; At 18:18; 21:23-26; Matthew Henry, Comentário sobre Números 6.'}
 },
 endTitle:'Separado ao Senhor', endText:'Deus mandou manter o arraial puro, porque ele habitava no meio do povo. Quem lesasse o próximo devia confessar, restituir e acrescentar um quinto. Num caso de ciúmes sem provas, o marido não podia julgar sozinho: a questão ia ao sacerdote e a Deus. E qualquer homem ou mulher podia fazer o voto de nazireu: separar-se ao Senhor, sem vinho, sem cortar o cabelo e sem tocar em morto.',
 events:[['O arraial puro','Nm 5:3'],['Confessar e restituir','Nm 5:7'],['O caso levado ao sacerdote','Nm 5:15'],['O voto do nazireu','Nm 6:2'],['Sem navalha na cabeça','Nm 6:5'],['Santo ao Senhor','Nm 6:8']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque será grande diante do Senhor, e não beberá vinho, nem bebida forte, e será cheio do Espírito Santo.','Lc 1:15'],['Purifiquemo-nos de toda imundícia da carne e do espírito.','2Co 7:1'],['Antes, subjugo o meu corpo e o reduzo à servidão.','1Co 9:27']]},
 promessa:{t:'Quem se separa para Deus é santo para ele', ref:'Nm 6:8; 2Tm 2:21'},
 versiculo:{v:'Todos os dias do seu nazireado santo será ao Senhor', ref:'Nm 6:8'},
 conversa:['Por que o arraial devia ser puro? (Nm 5:3)','Quem decidia o caso de ciúmes? (Nm 5:15-16)','Quais eram os três sinais do nazireu? (Nm 6:3-6)'],
 read:'Leiam Números 6:1-8 e Lucas 1:13-17. Perguntem: o que significa ser separado para Deus?',
 estudo:{
  leitura:'Números 5:1-10; 6:1-21; Juízes 13:2-5; Lucas 1:13-17; 2 Coríntios 6:16 – 7:1',
  interpretar:[
   {q:'Qual o motivo da pureza do arraial?',
    ops:['Deus habitava no meio do povo','Os inimigos temiam o povo limpo','A água era pouca para tanta gente'],
    com:'Para que não contaminem os seus arraiais, no meio dos quais eu habito (Nm 5:3). A santidade nasce da presença de Deus.', refs:'Nm 5:3; 2Co 6:16 – 7:1'},
   {q:'Como a lei dos ciúmes protegia a mulher?',
    com:'Ela tirava o caso das mãos do marido e o levava a Deus (Nm 5:15-16). Uma acusação sem provas não podia virar castigo por conta própria. Se ela fosse inocente, ficava livre (Nm 5:28).', refs:'Nm 5:12-31'},
   {q:'Quem podia fazer o voto de nazireu?',
    ops:['Qualquer israelita, homem ou mulher','Somente os homens da tribo de Levi','Somente os primogênitos solteiros'],
    com:'Quando um homem ou mulher se tiver separado (Nm 6:2). A consagração especial a Deus não era só para sacerdotes; estava aberta a todos.', refs:'Nm 6:2; Jl 2:28-29'}
  ],
  comparar:{t:'separados para Deus', passagens:[
    {ref:'Nm 6:2', t:'Fazendo voto de nazireu, para se separar ao Senhor.'},
    {ref:'Lc 1:15', t:'Não beberá vinho, nem bebida forte, e será cheio do Espírito Santo.'},
    {ref:'2Tm 2:21', t:'Se alguém se purificar destas coisas, será vaso para honra, santificado e idôneo para uso do Senhor.'}],
   q:'O que essas passagens mostram?',
   com:'O nazireu se separava por um tempo. João Batista foi separado desde o ventre. Todo crente é chamado a ser vaso santificado para uso do Senhor.'},
  cristo:'O nazireu se separava ao Senhor por um tempo, com sinais visíveis. Jesus viveu inteiramente consagrado ao Pai, todos os dias (Jo 17:19). Ele é o verdadeiro "santo de Deus" (Mc 1:24), e nos separa para ele, não por regras de cabelo ou de comida, mas pelo seu Espírito (1Co 6:11).',
  aplicar:['De que você pode se "separar" por um tempo para buscar a Deus com mais foco?','Há algo a confessar e restituir a alguém (Nm 5:7)? Faça isso esta semana.']
 }});

/* ===================== Nm 6:22-27 ===================== */
CAPS.push({...ERA, id:'nm-05', title:'Números 6: a bênção sacerdotal', ref:'Nm 6:22-27',
 scenes:[
  {place:'Assim abençoareis', ref:'Nm 6:22-23', bg:'tabernaculo', cue:'alianca', flags:{gente:[{...MOI, x:120},{...ARAO, x:200},{id:'filho-arao',nm:'Filho de Arão',r:'laB',x:270}]},
   hot:[{n:'abencoareis',x:300,y:240,label:'Arão e seus filhos'}], beats:[
    {who:'O Senhor', t:'Fala a Arão e a seus filhos, dizendo: Assim abençoareis os filhos de Israel, dizendo-lhes:', ref:'Nm 6:23'},
    {game:'lacuna', w:'abençoareis', ops:['julgareis','contareis']},
    {game:'texto', q:'Quem devia abençoar o povo?', ops:['Arão e seus filhos, os sacerdotes','Os príncipes das tribos','Os levitas de Merari'], ref:'Nm 6:23', tip:'Era um ofício sacerdotal.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor te abençoe', ref:'Nm 6:24-26', bg:'tabernaculo', cue:'sonho', flags:{gloria:true, gente:[{...ARAO, x:200},...HEB.map((h,i) => ({...h, x:120 + i*180}))]},
   hot:[{n:'tres-linhas',x:200,y:220,label:'Três vezes o Senhor'}], beats:[
    {who:'Arão', t:'O Senhor te abençoe e te guarde.', ref:'Nm 6:24'},
    {who:'Arão', t:'O Senhor faça resplandecer o seu rosto sobre ti e tenha misericórdia de ti.', ref:'Nm 6:25'},
    {who:'Arão', t:'O Senhor sobre ti levante o seu rosto e te dê a paz.', ref:'Nm 6:26'},
    {game:'lacuna', w:'paz', ops:['ouro','terra']},
    {game:'ordem', prompt:'Ponha a bênção em ordem.', items:['O Senhor te abençoe','e te guarde','O Senhor faça resplandecer o seu rosto sobre ti','e tenha misericórdia de ti','O Senhor sobre ti levante o seu rosto','e te dê a paz'], ref:'Nm 6:24-26', done:'Três frases, cada uma com o nome do Senhor, cada uma maior que a anterior.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Porão o meu nome', ref:'Nm 6:27', bg:'arraial', cue:'abraao', flags:{gente:[{...ARAO, x:130},...HEB.map((h,i) => ({...h, x:210 + i*60}))]},
   hot:[{n:'meu-nome',x:300,y:240,label:'Eu os abençoarei'}], beats:[
    {who:'O Senhor', t:'Assim, porão o meu nome sobre os filhos de Israel, e eu os abençoarei.', ref:'Nm 6:27'},
    {game:'lacuna', w:'nome', ops:['jugo','preço']},
    {game:'classificar', prompt:'O que cada parte da bênção pede?', cats:['Proteção','Graça','Paz'], ref:'Nm 6:24-26', done:'Guarda, graça e paz: tudo vindo do rosto de Deus voltado para o seu povo.', items:[
      {t:'Te guarde', c:'Proteção', ref:'Nm 6:24'},
      {t:'Faça resplandecer o seu rosto', c:'Graça', ref:'Nm 6:25'},
      {t:'Tenha misericórdia de ti', c:'Graça', ref:'Nm 6:25'},
      {t:'Te dê a paz', c:'Paz', ref:'Nm 6:26'}]},
    {game:'quem', ops:['O Senhor','Arão'], ref:'Nm 6:22-27', done:'O sacerdote pronunciava as palavras, mas quem abençoava era o Senhor.', items:[
      {t:'Assim abençoareis os filhos de Israel.', who:'O Senhor', ref:'Nm 6:23'},
      {t:'O Senhor te abençoe e te guarde.', who:'Arão', ref:'Nm 6:24'},
      {t:'E eu os abençoarei.', who:'O Senhor', ref:'Nm 6:27'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor te abençoe e te guarde', ref:'Nm 6:24'}
  ]}
 ],
 notes:{
  abencoareis:{tipo:'teo', t:'Arão e seus filhos', p:['Deus deu aos sacerdotes as próprias palavras para abençoar o povo (Nm 6:23). Matthew Henry diz que os sacerdotes deviam abençoar o povo solenemente em nome do Senhor. Arão já tinha levantado as mãos e abençoado o povo no primeiro culto (Lv 9:22).','Essa bênção é uma das mais antigas da Bíblia. Arqueólogos acharam em Jerusalém dois pequenos rolos de prata, do século 7 a.C., com essas palavras gravadas: o texto bíblico mais antigo já encontrado.'], src:'Lv 9:22-23; Nm 6:22-23; Dt 10:8; 21:5; Matthew Henry, Comentário sobre Números 6.'},
  'tres-linhas':{tipo:'teo', t:'Três vezes o Senhor', p:['São três frases, cada uma com o nome do Senhor, e cada uma mais longa que a anterior (Nm 6:24-26). A bênção cresce: proteção, graça e, por fim, paz (shalom), o bem completo.','"Faça resplandecer o seu rosto": o rosto de Deus voltado com favor para o seu povo. O Salmo 67 ecoa essa bênção para todas as nações: Deus tenha misericórdia de nós e nos abençoe; faça resplandecer o seu rosto sobre nós (Sl 67:1). Paulo vê a glória de Deus na face de Jesus Cristo (2Co 4:6).'], src:'Nm 6:24-26; Sl 4:6; 67:1-2; 80:3; 2Co 4:6; 13:13.'},
  'meu-nome':{tipo:'teo', t:'Eu os abençoarei', p:['Ao abençoar, os sacerdotes "punham o nome do Senhor" sobre o povo (Nm 6:27). O povo era marcado como propriedade dele. E quem abençoava de fato era Deus: e eu os abençoarei.','Ao subir ao céu, Jesus levantou as mãos e abençoou os discípulos (Lc 24:50-51). E as cartas do Novo Testamento muitas vezes terminam com uma bênção em nome do Pai, do Filho e do Espírito (2Co 13:13).'], src:'Nm 6:27; Dt 28:10; Lc 24:50-51; 2Co 13:13; Ap 22:4.'}
 },
 endTitle:'O Senhor te abençoe', endText:'Deus deu a Arão e a seus filhos as palavras com que deviam abençoar o povo: o Senhor te abençoe e te guarde; o Senhor faça resplandecer o seu rosto sobre ti e tenha misericórdia de ti; o Senhor sobre ti levante o seu rosto e te dê a paz. Assim poriam o nome do Senhor sobre Israel, e ele os abençoaria.',
 events:[['Assim abençoareis','Nm 6:23'],['Te abençoe e te guarde','Nm 6:24'],['Faça resplandecer o seu rosto','Nm 6:25'],['Tenha misericórdia de ti','Nm 6:25'],['Te dê a paz','Nm 6:26'],['Porão o meu nome','Nm 6:27']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E, levantando as suas mãos, os abençoou.','Lc 24:50'],['A graça do Senhor Jesus Cristo, e o amor de Deus, e a comunhão do Espírito Santo seja com vós todos.','2Co 13:13'],['Deixo-vos a paz, a minha paz vos dou.','Jo 14:27']]},
 promessa:{t:'O Senhor abençoa, guarda e dá a paz', ref:'Nm 6:24-26; Jo 14:27'},
 versiculo:{v:'O Senhor te abençoe e te guarde', ref:'Nm 6:24'},
 conversa:['Quem devia abençoar o povo? (Nm 6:23)','Quais são as três frases da bênção? (Nm 6:24-26)','O que significa "porão o meu nome"? (Nm 6:27)'],
 read:'Leiam Números 6:22-27 em voz alta, uns sobre os outros. Depois leiam 2 Coríntios 13:13.',
 estudo:{
  leitura:'Números 6:22-27; Salmo 67; Lucas 24:50-53; João 14:27; 2 Coríntios 13:13',
  interpretar:[
   {q:'Quem de fato abençoava o povo?',
    ops:['O Senhor, por meio das palavras do sacerdote','Arão, pelo poder que tinha nas suas próprias mãos','Moisés, quando subia sozinho ao monte'],
    com:'Porão o meu nome sobre os filhos de Israel, e eu os abençoarei (Nm 6:27). O sacerdote falava; Deus abençoava.', refs:'Nm 6:23,27; Lv 9:22-23'},
   {q:'O que significa Deus "fazer resplandecer o seu rosto"?',
    com:'É Deus olhando para o seu povo com favor e alegria, como um pai que sorri para o filho. O contrário seria esconder o rosto (Dt 31:17). Em Cristo, vemos a luz do rosto de Deus (2Co 4:6).', refs:'Nm 6:25; Sl 67:1; 2Co 4:6'},
   {q:'Qual é a última palavra da bênção?',
    ops:['Paz','Riqueza','Vitória'],
    com:'E te dê a paz (Nm 6:26). Shalom é mais que ausência de guerra: é o bem completo que vem de Deus. Jesus disse: a minha paz vos dou (Jo 14:27).', refs:'Nm 6:26; Jo 14:27; Rm 5:1'}
  ],
  comparar:{t:'a bênção', passagens:[
    {ref:'Nm 6:24', t:'O Senhor te abençoe e te guarde.'},
    {ref:'Sl 67:1', t:'Deus tenha misericórdia de nós e nos abençoe; e faça resplandecer o seu rosto sobre nós.'},
    {ref:'Lc 24:50', t:'E, levantando as suas mãos, os abençoou.'}],
   q:'O que essas passagens mostram?',
   com:'A bênção de Arão virou oração de Israel e foi cumprida em Jesus, que abençoou os seus ao subir ao céu.'},
  cristo:'Deus deu aos sacerdotes as palavras da bênção: guarda, graça e paz. Jesus, o grande Sumo Sacerdote, levantou as mãos e abençoou os discípulos ao subir ao céu (Lc 24:50-51). Nele, o rosto de Deus resplandece sobre nós (2Co 4:6), e ele nos dá a sua paz (Jo 14:27).',
  aplicar:['Ore Números 6:24-26 hoje sobre alguém da sua família, dizendo o nome da pessoa.','Que "paz" você precisa receber de Deus nesta semana?']
 }});

/* ===================== Nm 7 ===================== */
CAPS.push({...ERA, id:'nm-06', title:'Números 7: as ofertas dos príncipes', ref:'Nm 7',
 scenes:[
  {place:'Carros e bois para o serviço', ref:'Nm 7:1-9', bg:'tabernaculo', cue:'alianca', flags:{gente:[{...MOI, x:120},{id:'principe',nm:'Príncipe',k:'old',r:'laD',x:200},{...LEVI, x:280}]},
   hot:[{n:'carros',x:300,y:270,label:'Aos ombros'}], beats:[
    {nar:'No dia em que Moisés acabou de levantar o tabernáculo, os príncipes de Israel trouxeram seis carros cobertos e doze bois, e Moisés os deu aos levitas, conforme o serviço de cada um.', ref:'Nm 7:1-6'},
    {nar:'Mas aos filhos de Coate nada deu, porquanto a seu cargo estava o ministério do santuário, e o levavam aos ombros.', ref:'Nm 7:9'},
    {game:'lacuna', w:'ombros', ops:['carros','camelos']},
    {game:'texto', q:'Por que os coatitas não receberam carros?', ops:['Porque levavam as coisas santas aos ombros','Porque eram poucos','Porque não sabiam guiar bois'], ref:'Nm 7:9', tip:'A arca não ia em carro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Cada um no seu dia', ref:'Nm 7:10-83', bg:'tabernaculo', cue:'abraao', flags:{fogo:true, prata:true, gente:[{id:'naassom',nm:'Naassom',k:'old',r:'laD',x:150},{...SAC, x:250}]},
   hot:[{n:'doze-dias',x:200,y:240,label:'Doze dias, a mesma oferta'}], beats:[
    {who:'O Senhor', t:'Cada príncipe oferecerá a sua oferta, cada um no seu dia, para a consagração do altar.', ref:'Nm 7:11'},
    {nar:'O que ofereceu a sua oferta no primeiro dia foi Naassom, filho de Aminadabe, pela tribo de Judá: um prato de prata, uma bacia de prata, uma taça de ouro, cheia de incenso, e animais para os sacrifícios.', ref:'Nm 7:12-17'},
    {game:'lacuna', w:'Naassom', ops:['Calebe','Josué']},
    {nar:'E cada um dos doze príncipes, em doze dias, trouxe exatamente a mesma oferta.', ref:'Nm 7:18-83'},
    {game:'texto', q:'Qual era a diferença entre a oferta de Judá e a de Naftali, no último dia?', ops:['Nenhuma: eram iguais','A de Judá era muito maior','A de Naftali era só de pão'], ref:'Nm 7:12-17,78-83', tip:'Doze dias, a mesma oferta.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A voz de cima do propiciatório', ref:'Nm 7:84-89', bg:'santuario', cue:'alianca', flags:{arca:true, gloria:true, gente:[{...MOI, x:90}]},
   hot:[{n:'voz',x:220,y:240,label:'Ouvia a voz que lhe falava'}], beats:[
    {nar:'E, quando Moisés entrava na tenda da congregação para falar com ele, então, ouvia a voz que lhe falava de cima do propiciatório, que está sobre a arca do Testemunho, entre os dois querubins; e falava com ele.', ref:'Nm 7:89'},
    {game:'lacuna', w:'propiciatório', ops:['candelabro','altar']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['O tabernáculo é levantado e ungido','Os príncipes trazem carros e bois','Os carros vão para Gérson e Merari','Doze dias de ofertas iguais','Moisés ouve a voz de cima do propiciatório'], ref:'Nm 7', done:'O povo deu, e Deus falou: a comunhão começou no lugar que ele escolheu.'},
    {game:'classificar', prompt:'Quem recebeu carros?', cats:['Recebeu carros','Não recebeu'], ref:'Nm 7:6-9', done:'Cada família recebeu conforme o seu serviço: mais peso, mais carros; coisas santas, aos ombros.', items:[
      {t:'Os filhos de Gérson: dois carros', c:'Recebeu carros', ref:'Nm 7:7'},
      {t:'Os filhos de Merari: quatro carros', c:'Recebeu carros', ref:'Nm 7:8'},
      {t:'Os filhos de Coate', c:'Não recebeu', ref:'Nm 7:9'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ouvia a voz que lhe falava de cima do propiciatório', ref:'Nm 7:89'}
  ]}
 ],
 notes:{
  carros:{tipo:'hist', t:'Aos ombros', p:['Os príncipes deram seis carros cobertos e doze bois para levar o tabernáculo (Nm 7:3). Moisés deu dois aos gersonitas, que levavam as cortinas, e quatro aos meraritas, que levavam as tábuas pesadas (Nm 7:7-8).','Os coatitas não receberam nenhum, porque as coisas santas, como a arca, eram levadas aos ombros (Nm 7:9). Séculos depois, Davi pôs a arca num carro novo, e Uzá morreu ao tocá-la (2Sm 6:3-7). Davi aprendeu: os levitas a levariam aos ombros, como Moisés ordenara (1Cr 15:13-15).'], src:'Nm 4:15; 7:1-9; 2Sm 6:1-11; 1Cr 15:2,13-15.'},
  'doze-dias':{tipo:'teo', t:'Doze dias, a mesma oferta', p:['Durante doze dias, cada príncipe trouxe exatamente a mesma oferta, e o texto repete tudo, palavra por palavra, doze vezes (Nm 7:12-83). É o capítulo mais longo do Pentateuco.','A repetição honra cada tribo: a pequena Benjamim é registrada com o mesmo cuidado que a grande Judá. Nenhuma foi esquecida diante de Deus. Matthew Henry observa que as obrigações necessárias vêm antes das ofertas voluntárias, e que, mesmo bem estabelecidos, devemos nos preparar para as mudanças.'], src:'Nm 7:10-88; Mc 12:41-44; Matthew Henry, Comentário sobre Números 7.'},
  voz:{tipo:'teo', t:'Ouvia a voz que lhe falava', p:['O capítulo termina com Moisés entrando na tenda e ouvindo a voz de Deus de cima do propiciatório, entre os querubins (Nm 7:89). Era o que Deus tinha prometido: ali virei a ti e falarei contigo (Êx 25:22).','O povo trouxe ofertas; Deus respondeu com a sua palavra. O lugar onde Deus fala é o propiciatório, o lugar da expiação. Hebreus diz que Deus nos falou pelo Filho (Hb 1:1-2), que é a propiciação pelos nossos pecados (1Jo 2:2).'], src:'Êx 25:22; Nm 7:89; Hb 1:1-2; 4:16; 1Jo 2:2.'}
 },
 endTitle:'Deus fala do propiciatório', endText:'Quando o tabernáculo foi levantado, os príncipes deram seis carros e doze bois, que Moisés entregou aos levitas conforme o serviço; os coatitas levavam as coisas santas aos ombros. Depois, durante doze dias, cada príncipe trouxe a mesma oferta para a consagração do altar, começando por Naassom, de Judá. E Moisés, entrando na tenda, ouvia a voz que lhe falava de cima do propiciatório.',
 events:[['O tabernáculo levantado','Nm 7:1'],['Seis carros e doze bois','Nm 7:3'],['Coate leva aos ombros','Nm 7:9'],['Cada um no seu dia','Nm 7:11'],['Naassom, de Judá, primeiro','Nm 7:12'],['A voz de cima do propiciatório','Nm 7:89']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Havendo Deus, antigamente, falado... a nós falou-nos, nestes últimos dias, pelo Filho.','Hb 1:1-2'],['Cheguemos, pois, com confiança ao trono da graça.','Hb 4:16'],['Esta pobre viúva deitou mais do que todos.','Mc 12:43']]},
 promessa:{t:'Deus fala com o seu povo no lugar da expiação', ref:'Nm 7:89; Hb 4:16'},
 versiculo:{v:'Ouvia a voz que lhe falava de cima do propiciatório', ref:'Nm 7:89'},
 conversa:['Por que os coatitas não receberam carros? (Nm 7:9)','Quantos dias duraram as ofertas dos príncipes? (Nm 7:11,78)','De onde Moisés ouvia a voz de Deus? (Nm 7:89)'],
 read:'Leiam Números 7:1-11,89 e Hebreus 4:14-16. Perguntem: onde Deus fala conosco hoje?',
 estudo:{
  leitura:'Êxodo 25:22; Números 7; 1 Crônicas 15:11-15; Hebreus 1:1-2; Hebreus 4:14-16',
  interpretar:[
   {q:'Por que os carros foram divididos de forma diferente?',
    ops:['Conforme o peso do serviço de cada família','Conforme a riqueza de cada uma das tribos','Conforme a idade do chefe de cada família'],
    com:'Gérson, com as cortinas, dois carros; Merari, com as tábuas, quatro; Coate, com as coisas santas, nenhum (Nm 7:7-9). Deus dá a cada um os recursos para o seu serviço.', refs:'Nm 7:6-9; 1Co 12:4-7'},
   {q:'Por que o texto repete doze vezes a mesma oferta?',
    com:'Para honrar cada tribo igualmente. Deus registrou com o mesmo cuidado a oferta de Judá e a de Naftali (Nm 7:12-83). Nenhuma oferta feita a ele passa despercebida.', refs:'Nm 7:10-88; Ml 3:16'},
   {q:'O que a voz "de cima do propiciatório" ensina?',
    ops:['Que Deus fala ao seu povo a partir do lugar da expiação','Que Deus só falava quando o sacerdote levava ouro para dentro da tenda','Que Moisés ouvia ali os seus próprios pensamentos sobre a lei'],
    com:'Deus prometeu falar de cima do propiciatório (Êx 25:22) e cumpriu (Nm 7:89). A comunhão com Deus vem pelo caminho da expiação. Em Cristo, nos aproximamos do trono da graça (Hb 4:16).', refs:'Êx 25:22; Nm 7:89; Hb 4:16'}
  ],
  comparar:{t:'Deus fala', passagens:[
    {ref:'Êx 25:22', t:'E ali virei a ti e falarei contigo de cima do propiciatório.'},
    {ref:'Nm 7:89', t:'Ouvia a voz que lhe falava de cima do propiciatório.'},
    {ref:'Hb 1:2', t:'A nós falou-nos, nestes últimos dias, pelo Filho.'}],
   q:'O que essas passagens mostram?',
   com:'Deus prometeu falar, falou a Moisés no propiciatório e, por fim, nos falou pelo Filho.'},
  cristo:'Os príncipes trouxeram ofertas, e Deus respondeu falando de cima do propiciatório. Jesus é o nosso propiciatório (Rm 3:25) e a Palavra de Deus feita carne (Jo 1:14): por ele Deus nos fala (Hb 1:2). Nele podemos nos aproximar com confiança do trono da graça (Hb 4:16).',
  aplicar:['Deus registra cada oferta feita a ele. Que oferta você pode trazer, por menor que pareça?','Separe um tempo hoje para "entrar na tenda" e ouvir Deus na sua Palavra.']
 }});

})();
