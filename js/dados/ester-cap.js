/* Ester capítulo por capítulo, lote 1: de Vasti ao banquete de Ester (Et 1 – 5). */
window.CAPS = window.CAPS || [];
(function(){
const RET = {era:'retorno', eraName:'O retorno e a espera'};
const REI = {id:'assuero', nm:'Assuero', r:'laB', s:1.08}, EST = {id:'ester', nm:'Ester', k:'woman', r:'laE'}, MAR = {id:'mardoqueu', nm:'Mardoqueu', k:'old', r:'laA'}, HAMA = {id:'hama', nm:'Hamã', r:'laD'};
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judeu',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',r:'laA',x:230},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:290}];

/* ===================== Et 1 ===================== */
CAPS.push({...RET, id:'et-01', title:'Ester 1: o banquete de Assuero e a rainha Vasti', ref:'Et 1',
 scenes:[
  {place:'Cento e oitenta dias', ref:'Et 1:1-8', bg:'palacio', cue:'campo', flags:{tesouro:true, gente:[{...REI, x:200}]},
   hot:[{n:'assuero',x:300,y:240,label:'Da Índia até a Etiópia'}], beats:[
    {nar:'Nos dias de Assuero, que reinou desde a Índia até à Etiópia, sobre cento e vinte e sete províncias, ele fez um banquete a todos os seus príncipes, para mostrar as riquezas da glória do seu reino, por cento e oitenta dias.', ref:'Et 1:1-4'},
    {game:'lacuna', w:'riquezas', ops:['armas','leis']},
    {nar:'Depois, fez um banquete de sete dias a todo o povo que se achava na fortaleza de Susã, no pátio do jardim do palácio.', ref:'Et 1:5'},
    {game:'texto', q:'Para que Assuero fez o banquete?', ops:['Para mostrar as riquezas e a glória do seu reino','Para celebrar a Páscoa','Para honrar os judeus'], ref:'Et 1:4', tip:'Um reino que se exibe.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Vasti recusou vir', ref:'Et 1:9-12', bg:'palacio', cue:'luto', flags:{gente:[{...REI, x:160},{id:'vasti',nm:'Vasti',k:'woman',r:'laC',x:240}]},
   hot:[{n:'vasti',x:300,y:240,label:'Uma rainha que disse não'}], beats:[
    {nar:'Ao sétimo dia, estando já o coração do rei alegre do vinho, mandou que trouxessem a rainha Vasti com a coroa real, para mostrar aos povos e aos príncipes a sua formosura.', ref:'Et 1:10-11'},
    {nar:'Porém a rainha Vasti recusou vir conforme a palavra do rei; pelo que o rei muito se enfureceu, e acendeu-se nele a sua ira.', ref:'Et 1:12'},
    {game:'lacuna', w:'recusou', ops:['correu','cantou']},
    {game:'texto', q:'Como o rei reagiu à recusa de Vasti?', ops:['Enfureceu-se e se acendeu a sua ira','Riu e esqueceu','Pediu desculpas'], ref:'Et 1:12', tip:'O rei mais poderoso não governava a si mesmo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um decreto para todas as províncias', ref:'Et 1:13-22', bg:'palacio', cue:'campo', flags:{gente:[{...REI, x:150},{id:'memuca',nm:'Memucã',k:'old',r:'laA',x:230}]},
   hot:[{n:'decreto1',x:300,y:240,label:'A lei dos medos e persas'}], beats:[
    {who:'Memucã', t:'Não somente contra o rei pecou a rainha Vasti, senão também contra todos os príncipes e contra todos os povos. Saia da parte do rei um edito real, que Vasti não entre mais na presença do rei Assuero.', ref:'Et 1:16,19'},
    {game:'lacuna', w:'Vasti', ops:['Ester','Hamã']},
    {nar:'E o rei enviou cartas a todas as províncias, a cada uma segundo a sua escritura e a cada povo segundo a sua língua.', ref:'Et 1:22'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Banquete de 180 dias','Banquete de sete dias em Susã','O rei manda buscar Vasti','Vasti recusa vir','Memucã aconselha o rei','Cartas a todas as províncias'], ref:'Et 1', done:'Um banquete, uma recusa e um decreto: sem citar o nome de Deus, o livro já começa a preparar o lugar de Ester.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O rei enviou cartas a todas as províncias... a cada povo segundo a sua língua', ref:'Et 1:22'}
  ]}
 ],
 notes:{
  assuero:{tipo:'hist', t:'Da Índia até a Etiópia', p:['Assuero é o nome hebraico de Xerxes I, rei da Pérsia de 486 a 465 a.C. O banquete do terceiro ano (cerca de 483 a.C.) pode ter sido o planejamento da grande campanha contra a Grécia (Et 1:3).','Susã era uma das capitais persas. As escavações do palácio de Dario e Xerxes revelaram pátios e colunas como os descritos em Ester 1:6. A história se passa entre Esdras 6 e Esdras 7, com muitos judeus ainda espalhados pelo império.'], src:'Ed 4:6; Et 1:1-8; Ne 1:1; Dn 8:2.'},
  vasti:{tipo:'teo', t:'Uma rainha que disse não', p:['O texto não diz por que Vasti recusou; talvez não quisesse ser exibida diante de homens bêbados (Et 1:10-12). O rei que dominava 127 províncias não dominava a própria ira (Pv 16:32).','O livro de Ester nunca cita o nome de Deus. Mas por trás de banquetes, caprichos e decretos, Deus está preparando a salvação do seu povo. É a providência escondida.'], src:'Et 1:9-12; Pv 16:32; 21:1; Rm 8:28.'},
  decreto1:{tipo:'hist', t:'A lei dos medos e persas', p:['Uma lei persa, uma vez escrita e selada, não podia ser revogada (Et 1:19; 8:8; Dn 6:8). Isso será decisivo mais adiante, quando Hamã conseguir o decreto contra os judeus.','O correio persa, com cavaleiros em estações ao longo das estradas, levava decretos a todo o império em várias línguas (Et 1:22; 3:12-15). Heródoto elogiou a rapidez desse sistema.'], src:'Et 1:13-22; 3:12-15; 8:8-10; Dn 6:8,15.'}
 },
 endTitle:'Um trono vazio ao lado do rei', endText:'Assuero, rei da Pérsia, governava 127 províncias, da Índia à Etiópia. Ele fez um banquete de 180 dias para mostrar as suas riquezas, e depois mais sete dias de festa para o povo de Susã. No sétimo dia, já alegre do vinho, mandou buscar a rainha Vasti para mostrar a sua beleza aos convidados. Vasti recusou vir, e o rei ficou furioso. O conselheiro Memucã sugeriu que Vasti nunca mais entrasse na presença do rei, e o rei mandou cartas a todas as províncias. O livro não cita o nome de Deus, mas ele já estava preparando o caminho.',
 events:[['O banquete de 180 dias','Et 1:4'],['A festa em Susã','Et 1:5'],['O rei chama Vasti','Et 1:11'],['Vasti recusa','Et 1:12'],['O conselho de Memucã','Et 1:16'],['Cartas a todas as províncias','Et 1:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Sabemos que todas as coisas contribuem juntamente para o bem daqueles que amam a Deus.','Rm 8:28'],['O fruto do Espírito é... domínio próprio.','Gl 5:22-23'],['Não vos embriagueis com vinho... mas enchei-vos do Espírito.','Ef 5:18']]},
 promessa:{t:'Deus governa a história, mesmo quando não aparece', ref:'Pv 21:1; Et 1'},
 versiculo:{v:'O rei enviou cartas a todas as províncias... a cada povo segundo a sua língua', ref:'Et 1:22'},
 conversa:['Quantos dias durou o primeiro banquete? (Et 1:4)','O que Vasti fez? (Et 1:12)','O que o rei decidiu sobre Vasti? (Et 1:19)'],
 read:'Leiam Ester 1:10-12 e Provérbios 21:1. Perguntem: onde posso ver Deus agindo mesmo quando o nome dele não é citado?',
 estudo:{
  leitura:'Ester 1; Esdras 4:6; Daniel 6:8; Provérbios 16:32; 21:1; Romanos 8:28',
  interpretar:[
   {q:'O que o banquete mostra sobre Assuero?',
    ops:['Um rei que queria exibir a sua riqueza e glória','Um rei que queria ajudar os pobres da cidade de Susã','Um rei que temia a Deus e honrava as suas leis'],
    com:'Para mostrar as riquezas da glória do seu reino (Et 1:4).', refs:'Et 1:3-8'},
   {q:'Por que o nome de Deus não aparece no livro?',
    com:'O livro mostra Deus agindo escondido, pela providência, por trás das escolhas e dos acasos (Et 4:14; Pv 21:1).', refs:'Et 4:14; Pv 21:1'},
   {q:'Por que a lei dos medos e persas importa?',
    ops:['Não podia ser revogada, o que será decisivo na história','Só podia ser lida pelo próprio rei, o que atrasaria as notícias','Mudava a cada novo ano, o que confundia todo o povo'],
    com:'Se escreva nas leis da Pérsia e da Média e não se revogue (Et 1:19; 8:8).', refs:'Et 1:19; 8:8'}
  ],
  comparar:{t:'Deus por trás dos reis', passagens:[
    {ref:'Pv 21:1', t:'Como ribeiros de águas, assim é o coração do rei na mão do Senhor.'},
    {ref:'Ed 1:1', t:'Despertou o Senhor o espírito de Ciro.'},
    {ref:'Rm 8:28', t:'Todas as coisas contribuem juntamente para o bem daqueles que amam a Deus.'}],
   q:'O que essas passagens mostram?',
   com:'Deus governa os reis e os acontecimentos, mesmo quando ninguém o menciona.'},
  cristo:'O rei Assuero mostrou a sua glória com riquezas e banquetes, mas não sabia dominar a si mesmo. Jesus, o Rei dos reis, mostrou a sua glória de outro jeito: servindo e dando a vida (Jo 13:1-5; Fp 2:6-8). E, como em Ester, Deus estava preparando em silêncio a salvação que viria por ele.',
  aplicar:['Lembre uma situação em que só depois você percebeu a mão de Deus.','Peça a Deus domínio próprio numa área em que você costuma perder o controle.']
 }});

/* ===================== Et 2 ===================== */
CAPS.push({...RET, id:'et-02', title:'Ester 2: Ester se torna rainha', ref:'Et 2',
 scenes:[
  {place:'Hadassa, isto é, Ester', ref:'Et 2:5-11', bg:'portas', cue:'sonho', flags:{gente:[{...MAR, x:160},{...EST, x:230}]},
   hot:[{n:'hadassa',x:300,y:240,label:'Órfã e criada como filha'}], beats:[
    {nar:'Havia em Susã um homem judeu, cujo nome era Mardoqueu, da tribo de Benjamim. Ele criava a Hadassa, que é Ester, filha do seu tio, porque não tinha pai nem mãe; e Mardoqueu a tomou por sua filha.', ref:'Et 2:5-7'},
    {game:'lacuna', w:'filha', ops:['serva','rainha']},
    {nar:'Ester foi levada à casa do rei. Ester, porém, não declarou o seu povo e a sua parentela, porque Mardoqueu lhe tinha ordenado que o não declarasse.', ref:'Et 2:8,10'},
    {game:'texto', q:'Quem criou Ester?', ops:['Mardoqueu, primo dela, que a tomou por filha','A rainha Vasti','Hamã'], ref:'Et 2:7', tip:'Ela era órfã.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Graça aos olhos de todos', ref:'Et 2:12-18', bg:'palacio', cue:'alianca', flags:{gente:[{...REI, x:160},{...EST, x:240}]},
   hot:[{n:'coroa',x:300,y:240,label:'Um ano de preparação'}], beats:[
    {nar:'Ester não pediu coisa alguma, senão o que disse Hegai, guarda das mulheres. E alcançou Ester graça aos olhos de todos quantos a viam.', ref:'Et 2:15'},
    {game:'lacuna', w:'graça', ops:['ouro','medo']},
    {nar:'E o rei amou a Ester mais do que a todas as mulheres, e alcançou perante ele graça e benevolência; e pôs a coroa real na sua cabeça e a fez rainha em lugar de Vasti.', ref:'Et 2:17'},
    {game:'texto', q:'O que aconteceu com Ester no palácio?', ops:['Alcançou graça e foi coroada rainha no lugar de Vasti','Foi mandada de volta','Virou serva de Hamã'], ref:'Et 2:17', tip:'Uma órfã judia no trono da Pérsia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Escrito no livro das crônicas', ref:'Et 2:19-23', bg:'portas', cue:'campo', flags:{aberto:true, gente:[{...MAR, x:200}]},
   hot:[{n:'cronicas',x:300,y:240,label:'Um favor esquecido'}], beats:[
    {nar:'Estando Mardoqueu assentado à porta do rei, dois eunucos, Bigtã e Teres, intentaram estender a mão contra o rei Assuero. Mardoqueu soube disso e o fez saber à rainha Ester, e Ester o disse ao rei em nome de Mardoqueu.', ref:'Et 2:21-22'},
    {nar:'Os dois foram enforcados numa forca; e foi escrito nas crônicas perante o rei.', ref:'Et 2:23'},
    {game:'lacuna', w:'crônicas', ops:['muralhas','moedas']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Mardoqueu cria Ester','Ester é levada ao palácio','Ester não revela o seu povo','Ester alcança graça','O rei a coroa rainha','Mardoqueu descobre a conspiração'], ref:'Et 2', done:'Uma órfã virou rainha, e um favor de Mardoqueu ficou escrito num livro esquecido. As duas coisas vão ser usadas por Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E alcançou Ester graça aos olhos de todos quantos a viam', ref:'Et 2:15'}
  ]}
 ],
 notes:{
  hadassa:{tipo:'hist', t:'Órfã e criada como filha', p:['Mardoqueu era bisneto de Quis, da tribo de Benjamim, família que foi levada para Babilônia com Jeconias (Et 2:5-6). Ester (nome persa, talvez "estrela") se chamava Hadassa, "murta", em hebraico (Et 2:7).','Mardoqueu a adotou e continuou cuidando dela, passeando cada dia diante do pátio para saber como estava (Et 2:11). Ester obedecia a Mardoqueu mesmo depois de rainha (Et 2:20).'], src:'1Sm 9:1; Et 2:5-11,20; Sl 68:5.'},
  coroa:{tipo:'teo', t:'Um ano de preparação', p:['As jovens passavam doze meses de preparação antes de ir ao rei (Et 2:12). Ester não pediu enfeites além do que Hegai aconselhou, e conquistou a simpatia de todos (Et 2:15).','A Bíblia não idealiza o harém de um rei pagão; apenas conta. Mas mostra Deus levando uma órfã exilada ao lugar exato onde, anos depois, ela salvaria o seu povo. Ester foi coroada no sétimo ano do rei (Et 2:16).'], src:'Et 2:12-18; Gn 39:21; 41:39-41; Dn 1:9.'},
  cronicas:{tipo:'teo', t:'Um favor esquecido', p:['Mardoqueu salvou a vida do rei denunciando a conspiração de Bigtã e Teres. O fato foi registrado nas crônicas do rei, mas Mardoqueu não recebeu recompensa (Et 2:21-23; 6:3).','Esse detalhe esquecido será a peça-chave do capítulo 6, numa noite em que o rei não consegue dormir. Deus não esquece o que os homens esquecem.'], src:'Et 2:19-23; 6:1-3; Ml 3:16; Hb 6:10.'}
 },
 endTitle:'Uma órfã no trono', endText:'Em Susã morava um judeu chamado Mardoqueu, que criava a prima, Hadassa, também chamada Ester, porque ela era órfã. Quando o rei procurou uma nova rainha, Ester foi levada ao palácio. Por conselho de Mardoqueu, ela não contou que era judia. Ester agradou a todos, e o rei a amou mais do que a todas as outras, pôs a coroa na sua cabeça e a fez rainha no lugar de Vasti. Pouco depois, Mardoqueu descobriu um plano para matar o rei e avisou Ester. Os traidores foram punidos, e o fato foi escrito no livro das crônicas do rei.',
 events:[['Mardoqueu cria Hadassa','Et 2:7'],['Ester levada ao palácio','Et 2:8'],['Não declarou o seu povo','Et 2:10'],['Graça aos olhos de todos','Et 2:15'],['Ester coroada rainha','Et 2:17'],['Escrito nas crônicas','Et 2:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não vos deixarei órfãos.','Jo 14:18'],['A religião pura... é esta: visitar os órfãos e as viúvas.','Tg 1:27'],['Deus não é injusto para se esquecer da vossa obra.','Hb 6:10']]},
 promessa:{t:'Deus não esquece o bem que foi feito', ref:'Et 2:23; 6:1-3'},
 versiculo:{v:'E alcançou Ester graça aos olhos de todos quantos a viam', ref:'Et 2:15'},
 conversa:['Quem criou Ester? (Et 2:7)','O que o rei fez com Ester? (Et 2:17)','O que Mardoqueu descobriu? (Et 2:21-22)'],
 read:'Leiam Ester 2:5-7,17 e Tiago 1:27. Perguntem: quem eu posso "adotar" com cuidado e atenção, como Mardoqueu?',
 estudo:{
  leitura:'Ester 2; Gênesis 39:1-6,21; Daniel 1:8-9; Salmo 68:5-6; Tiago 1:27; Hebreus 6:10',
  interpretar:[
   {q:'Que papel Mardoqueu teve na vida de Ester?',
    ops:['Criou-a como filha e continuou cuidando dela no palácio','Entregou-a ao rei em troca de um cargo importante no palácio','Conheceu-a só depois que ela já era rainha da Pérsia'],
    com:'Mardoqueu a tomou por sua filha... e passeava cada dia diante do pátio (Et 2:7,11).', refs:'Et 2:7,11,20'},
   {q:'Como Ester se parece com José e Daniel?',
    com:'Os três eram exilados que alcançaram graça diante de autoridades estrangeiras e chegaram a posições onde Deus os usaria (Et 2:15-17; Gn 39:21; Dn 1:9).', refs:'Gn 39:21; Dn 1:9; Et 2:15-17'},
   {q:'Por que o registro nas crônicas é importante?',
    ops:['Deus usará esse favor esquecido para salvar Mardoqueu','Deus usará essa prova para acusar Mardoqueu diante do rei','Nele estava escrito que Ester era judia desde o início'],
    com:'Foi escrito nas crônicas perante o rei (Et 2:23; 6:1-3).', refs:'Et 2:23; 6:1-3'}
  ],
  comparar:{t:'graça diante dos reis', passagens:[
    {ref:'Gn 39:21', t:'O Senhor... lhe deu graça aos olhos do carcereiro-mor.'},
    {ref:'Dn 1:9', t:'Deus fez que Daniel achasse graça e misericórdia.'},
    {ref:'Et 2:17', t:'Alcançou perante ele graça e benevolência.'}],
   q:'O que essas passagens mostram?',
   com:'José, Daniel e Ester: Deus coloca os seus em lugares estratégicos para salvar o seu povo.'},
  cristo:'Ester era uma órfã, adotada e cuidada por Mardoqueu, e levada a um lugar de onde poderia salvar o seu povo. Em Cristo, nós, que éramos órfãos, fomos adotados como filhos de Deus (Gl 4:4-7; Jo 14:18). E Jesus é o verdadeiro mediador que, do trono, intercede pelo seu povo (Hb 7:25).',
  aplicar:['Agradeça a Deus por alguém que cuidou de você como Mardoqueu cuidou de Ester.','Faça um bem a alguém esta semana sem esperar recompensa.']
 }});

/* ===================== Et 3 ===================== */
CAPS.push({...RET, id:'et-03', title:'Ester 3: Hamã e o decreto', ref:'Et 3',
 scenes:[
  {place:'Não se inclinava', ref:'Et 3:1-6', bg:'portas', cue:'luto', flags:{aberto:true, gente:[{...HAMA, x:160},{...MAR, x:240}]},
   hot:[{n:'agagita',x:300,y:240,label:'Hamã, o agagita'}], beats:[
    {nar:'O rei Assuero engrandeceu a Hamã, filho de Hamedata, agagita, e pôs o seu assento acima de todos os príncipes. E todos os servos do rei se inclinavam e se prostravam perante Hamã.', ref:'Et 3:1-2'},
    {nar:'Porém Mardoqueu não se inclinava nem se prostrava.', ref:'Et 3:2'},
    {game:'lacuna', w:'prostrava', ops:['escondia','calava']},
    {nar:'Hamã se encheu de furor e procurou destruir todos os judeus, o povo de Mardoqueu, em todo o reino de Assuero.', ref:'Et 3:5-6'},
    {game:'texto', q:'Por que Hamã quis destruir todos os judeus?', ops:['Porque Mardoqueu, judeu, não se prostrava diante dele','Porque os judeus atacaram a Pérsia','Porque o rei mandou'], ref:'Et 3:5-6', tip:'O orgulho ferido de um homem.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Pur, isto é, a sorte', ref:'Et 3:7-11', bg:'palacio', cue:'luto', flags:{tesouro:true, gente:[{...REI, x:150},{...HAMA, x:230}]},
   hot:[{n:'pur',x:300,y:240,label:'Os dados de Hamã'}], beats:[
    {nar:'No primeiro mês, lançou-se Pur, isto é, a sorte, perante Hamã, de dia em dia e de mês em mês, até ao duodécimo mês, que é o mês de adar.', ref:'Et 3:7'},
    {who:'Hamã', t:'Existe espalhado um povo entre os povos em todas as províncias do teu reino, e as suas leis são diferentes das leis de todos os povos, e não fazem as leis do rei.', ref:'Et 3:8'},
    {game:'lacuna', w:'leis', ops:['casas','roupas']},
    {nar:'Então, tirou o rei o anel da sua mão e o deu a Hamã, o adversário dos judeus.', ref:'Et 3:10'},
    {game:'texto', q:'Como Hamã escolheu a data do massacre?', ops:['Lançando a sorte, o Pur','Consultando os profetas','O rei escolheu'], ref:'Et 3:7', tip:'Daí vem o nome da festa de Purim.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A cidade de Susã estava confusa', ref:'Et 3:12-15', bg:'portas', cue:'luto', flags:{gente:POVO.map(p => ({...p, ex:'teme'}))},
   hot:[{n:'edito',x:300,y:240,label:'Treze de adar'}], beats:[
    {nar:'E as cartas se enviaram pela mão dos correios a todas as províncias do rei, que destruíssem, matassem e lançassem a perder a todos os judeus, desde o moço até ao velho, num mesmo dia, a treze do duodécimo mês.', ref:'Et 3:13'},
    {nar:'E o rei e Hamã se assentaram a beber, porém a cidade de Susã estava confusa.', ref:'Et 3:15'},
    {game:'lacuna', w:'confusa', ops:['alegre','vazia']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Hamã é engrandecido','Mardoqueu não se prostra','Hamã decide destruir os judeus','O Pur é lançado','O rei dá o anel a Hamã','O decreto é enviado'], ref:'Et 3', done:'Por orgulho, Hamã condenou um povo inteiro; os dados marcaram a data. Mas os dados também estão nas mãos de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'A sorte se lança no regaço, mas do Senhor procede toda a sua disposição', ref:'Pv 16:33'}
  ]}
 ],
 notes:{
  agagita:{tipo:'teo', t:'Hamã, o agagita', p:['Hamã é chamado agagita, ligado a Agague, rei de Amaleque, que Saul poupou (1Sm 15:8-9). Mardoqueu era benjamita, da família de Quis, pai de Saul (Et 2:5). O conflito antigo entre Israel e Amaleque reaparece (Êx 17:14-16).','Mardoqueu não se prostrava provavelmente porque a honra pedida a Hamã beirava a adoração, ou por causa dessa inimizade histórica. Ele explicou apenas que era judeu (Et 3:4).'], src:'Êx 17:8-16; Dt 25:17-19; 1Sm 15; Et 2:5; 3:1-6.'},
  pur:{tipo:'hist', t:'Os dados de Hamã', p:['Pur é uma palavra acádia para "sorte" ou "dado". Um dado cúbico de argila com o nome de um oficial assírio, usado para escolher datas, foi encontrado na Mesopotâmia (Et 3:7).','A sorte caiu no 12º mês, quase um ano depois. Sem saber, Hamã deu tempo para Ester agir. Provérbios diz: a sorte se lança no regaço, mas do Senhor procede toda a sua disposição (Pv 16:33).'], src:'Et 3:7; 9:24-26; Pv 16:33.'},
  edito:{tipo:'teo', t:'Treze de adar', p:['Hamã ofereceu 10 mil talentos de prata ao tesouro, uma fortuna enorme (Et 3:9). O rei entregou o anel de selar sem nem perguntar quem era o povo (Et 3:10-11).','O decreto saiu no dia 13 do primeiro mês, véspera da Páscoa (Et 3:12; Êx 12:6). Enquanto o rei e Hamã bebiam, a cidade estava confusa (Et 3:15). O povo da Páscoa estava de novo sob ameaça de morte.'], src:'Êx 12:1-14; Et 3:8-15; Sl 2:1-4.'}
 },
 endTitle:'A sorte foi lançada', endText:'O rei Assuero deu a Hamã o lugar mais alto entre os príncipes, e todos se curvavam diante dele. Mas Mardoqueu não se curvava. Hamã ficou furioso e, sabendo que Mardoqueu era judeu, decidiu destruir todos os judeus do reino. Lançou a sorte, chamada Pur, para escolher o dia, e caiu no mês de adar. Hamã disse ao rei que havia um povo com leis diferentes, e o rei lhe deu o seu anel. Cartas foram enviadas para matar todos os judeus no dia 13 de adar. O rei e Hamã se sentaram para beber, mas a cidade de Susã ficou confusa.',
 events:[['Hamã engrandecido','Et 3:1'],['Mardoqueu não se prostra','Et 3:2'],['Hamã quer destruir os judeus','Et 3:6'],['O Pur é lançado','Et 3:7'],['O anel do rei','Et 3:10'],['Susã confusa','Et 3:15']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ao Senhor, teu Deus, adorarás e só a ele servirás.','Mt 4:10'],['Mais importa obedecer a Deus do que aos homens.','At 5:29'],['As portas do inferno não prevalecerão contra ela.','Mt 16:18']]},
 promessa:{t:'Do Senhor procede toda a decisão da sorte', ref:'Pv 16:33'},
 versiculo:{v:'A sorte se lança no regaço, mas do Senhor procede toda a sua disposição', ref:'Pv 16:33'},
 conversa:['O que Mardoqueu não fazia? (Et 3:2)','Como Hamã escolheu o dia? (Et 3:7)','Como ficou a cidade de Susã? (Et 3:15)'],
 read:'Leiam Ester 3:1-7 e Provérbios 16:33. Perguntem: o que me dá paz quando parece que tudo está "nas mãos da sorte"?',
 estudo:{
  leitura:'Êxodo 17:8-16; 1 Samuel 15; Ester 3; Salmo 2; Provérbios 16:33; Daniel 3:12-18; Atos 5:29',
  interpretar:[
   {q:'Por que Mardoqueu não se prostrava?',
    ops:['Por fidelidade a Deus e ao seu povo, contra a honra exigida por Hamã','Por inveja, porque queria para si o cargo que o rei tinha dado a Hamã','Por não saber que o rei tinha dado aquela ordem a todos os servos'],
    com:'Ele lhes tinha declarado que era judeu (Et 3:4); como os amigos de Daniel, não se curvou (Dn 3:18).', refs:'Et 3:2-4; Dn 3:18'},
   {q:'O que a reação de Hamã revela?',
    com:'Um orgulho ferido que queria destruir não só um homem, mas um povo inteiro (Et 3:5-6).', refs:'Et 3:5-6'},
   {q:'O que a data sorteada mostra?',
    ops:['Que até a sorte está nas mãos de Deus, que deu tempo para agir','Que Hamã sabia escolher bem as datas e teve sorte naquele mês','Que o rei queria adiar o decreto para ajudar o povo judeu'],
    com:'A sorte se lança no regaço, mas do Senhor procede toda a sua disposição (Pv 16:33).', refs:'Et 3:7; Pv 16:33'}
  ],
  comparar:{t:'não se curvar', passagens:[
    {ref:'Et 3:2', t:'Porém Mardoqueu não se inclinava nem se prostrava.'},
    {ref:'Dn 3:18', t:'Não serviremos a teus deuses nem adoraremos a estátua.'},
    {ref:'At 5:29', t:'Mais importa obedecer a Deus do que aos homens.'}],
   q:'O que essas passagens mostram?',
   com:'O povo de Deus honra as autoridades, mas não dá a ninguém a adoração que pertence só a Deus.'},
  cristo:'Hamã quis destruir todo o povo de Deus, como Faraó e, depois, Herodes tentariam. Se tivesse conseguido, a linhagem prometida acabaria. Mas Deus guardou o seu povo, e dele veio Jesus. Os poderosos se reúnem contra o Senhor e o seu Ungido, mas aquele que habita nos céus se rirá (Sl 2:2-4).',
  aplicar:['Pense em uma pressão para "se curvar" a algo contra Deus e peça coragem para ficar de pé.','Entregue a Deus uma situação que parece decidida pela "sorte".']
 }});

/* ===================== Et 4 ===================== */
CAPS.push({...RET, id:'et-04', title:'Ester 4: para tal tempo como este', ref:'Et 4',
 scenes:[
  {place:'Pano de saco e cinza', ref:'Et 4:1-9', bg:'luto', cue:'luto', flags:{gente:[{...MAR, x:200, ex:'chora'}]},
   hot:[{n:'saco',x:300,y:240,label:'Grande luto entre os judeus'}], beats:[
    {nar:'Quando Mardoqueu soube tudo quanto se havia passado, rasgou as suas vestes, vestiu-se de um pano de saco com cinza, e saiu pelo meio da cidade, e clamou com grande e amargo clamor.', ref:'Et 4:1'},
    {game:'lacuna', w:'saco', ops:['ouro','seda']},
    {nar:'E, em todas as províncias, havia entre os judeus grande luto, com jejum, e choro, e lamentação.', ref:'Et 4:3'},
    {game:'texto', q:'Como os judeus reagiram ao decreto?', ops:['Com luto, jejum, choro e lamentação','Com festa','Fugindo da Pérsia'], ref:'Et 4:3', tip:'Jejum costuma vir com oração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Quem sabe?', ref:'Et 4:10-14', bg:'palacio', cue:'sonho', flags:{trono:false, gente:[{...EST, x:200}]},
   hot:[{n:'cetro',x:300,y:240,label:'Trinta dias sem ser chamada'}], beats:[
    {who:'Ester', t:'Todo homem ou mulher que entrar ao rei no pátio interior, sem ser chamado, uma só lei há: que morra, salvo se o rei estender para ele o cetro de ouro.', ref:'Et 4:11'},
    {who:'Mardoqueu', t:'Porque, se de todo te calares neste tempo, socorro e livramento de outra parte virá para os judeus; e quem sabe se para tal tempo como este chegaste a este reino?', ref:'Et 4:14'},
    {game:'lacuna', w:'tempo', ops:['palácio','perigo']},
    {game:'texto', q:'O que Mardoqueu quis dizer com "livramento de outra parte virá"?', ops:['Que Deus salvaria o seu povo de qualquer forma; a questão era se Ester faria a sua parte','Que o Egito ajudaria','Que Hamã mudaria de ideia'], ref:'Et 4:14', tip:'Ele confiava na promessa de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Se perecer, pereci', ref:'Et 4:15-17', bg:'palacio', cue:'alianca', flags:{trono:false, gente:[{...EST, x:200},{id:'serva',nm:'Serva',k:'woman',r:'laC',x:270}]},
   hot:[{n:'jejum3',x:300,y:240,label:'Três dias de jejum'}], beats:[
    {who:'Ester', t:'Vai, ajunta todos os judeus que se acharem em Susã, e jejuai por mim, e não comais nem bebais por três dias, nem de noite nem de dia; e eu e as minhas moças também assim jejuaremos. E assim irei ter com o rei, ainda que não é segundo a lei; e, perecendo, pereço.', ref:'Et 4:16'},
    {game:'lacuna', w:'pereço', ops:['fujo','espero']},
    {nar:'Então, Mardoqueu foi e fez conforme tudo quanto Ester lhe ordenou.', ref:'Et 4:17'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Mardoqueu se veste de saco','Luto em todas as províncias','Ester sabe do decreto','Ninguém entra sem ser chamado','Quem sabe se para tal tempo','Perecendo, pereço'], ref:'Et 4', done:'Ester trocou a segurança do palácio pelo risco de morrer pelo seu povo, depois de jejuar com todos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E quem sabe se para tal tempo como este chegaste a este reino?', ref:'Et 4:14'}
  ]}
 ],
 notes:{
  saco:{tipo:'teo', t:'Grande luto entre os judeus', p:['Pano de saco e cinza eram sinais de arrependimento, luto e súplica (Jn 3:5-6; Dn 9:3). Mardoqueu clamou publicamente até a porta do rei, onde não se podia entrar de saco (Et 4:1-2).','O jejum dos judeus em todas as províncias, embora o texto não cite oração, é jejum diante de Deus. O livro mostra a fé de um jeito discreto.'], src:'Et 4:1-3; Jl 2:12-13; Jn 3:5-9; Dn 9:3.'},
  cetro:{tipo:'hist', t:'Trinta dias sem ser chamada', p:['Relevos persas mostram o rei no trono com um cetro longo e guardas armados. Entrar sem ser chamado era arriscar a vida (Et 4:11). Ester não era chamada havia trinta dias, talvez sinal de que o rei estava distante (Et 4:11).','Mardoqueu lembrou que Ester não escaparia por estar no palácio (Et 4:13) e que Deus salvaria o seu povo de outra forma, se ela se calasse (Et 4:14). A promessa a Abraão não podia falhar (Gn 12:3).'], src:'Gn 12:3; Et 4:10-14; 5:1-2.'},
  jejum3:{tipo:'teo', t:'Três dias de jejum', p:['Ester pediu que todos os judeus de Susã jejuassem por ela três dias, e ela faria o mesmo (Et 4:16). A coragem dela nasce da dependência de Deus junto com o seu povo.','"Perecendo, pereço" é a decisão de quem coloca a vida nas mãos de Deus pelo bem dos outros. A órfã protegida agora dá ordens a Mardoqueu, que obedece (Et 4:17).'], src:'Et 4:15-17; Jo 15:13; Fp 2:3-8.'}
 },
 endTitle:'Para tal tempo como este', endText:'Quando Mardoqueu soube do decreto, rasgou as roupas, vestiu-se de saco e cinza e chorou alto pela cidade. Em todas as províncias, os judeus jejuavam e choravam. Mardoqueu pediu a Ester que fosse ao rei pedir pelo seu povo. Ester respondeu que quem entrasse sem ser chamado morreria, a não ser que o rei estendesse o cetro de ouro. Mardoqueu disse: se você se calar, o livramento virá de outro lugar; e quem sabe se não foi para um momento como este que você chegou a ser rainha? Ester pediu que todos jejuassem três dias por ela, e disse: irei ao rei, e, se eu morrer, morri.',
 events:[['Saco e cinza','Et 4:1'],['Luto em todas as províncias','Et 4:3'],['O cetro de ouro','Et 4:11'],['Livramento de outra parte','Et 4:14'],['Para tal tempo como este','Et 4:14'],['Perecendo, pereço','Et 4:16']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ninguém tem maior amor do que este: de dar alguém a sua vida pelos seus amigos.','Jo 15:13'],['Cheguemos, pois, com confiança ao trono da graça.','Hb 4:16'],['Remindo o tempo.','Ef 5:16']]},
 promessa:{t:'Deus livra o seu povo, e nos chama a fazer a nossa parte', ref:'Et 4:14'},
 versiculo:{v:'E quem sabe se para tal tempo como este chegaste a este reino?', ref:'Et 4:14'},
 conversa:['O que Mardoqueu fez ao saber do decreto? (Et 4:1)','Por que Ester tinha medo de ir ao rei? (Et 4:11)','O que Ester pediu ao povo? (Et 4:16)'],
 read:'Leiam Ester 4:13-16 e Hebreus 4:16. Perguntem: para que "tempo como este" Deus pode ter me colocado onde estou?',
 estudo:{
  leitura:'Ester 4; Gênesis 50:20; Joel 2:12-13; João 15:13; Filipenses 2:3-8; Hebreus 4:14-16',
  interpretar:[
   {q:'Por que Ester hesitou?',
    ops:['Entrar sem ser chamada podia custar a vida','Não acreditava na notícia de Mardoqueu','Preferia que outra pessoa salvasse os judeus'],
    com:'Uma só lei há: que morra, salvo se o rei estender para ele o cetro de ouro (Et 4:11).', refs:'Et 4:10-11'},
   {q:'O que a frase de Mardoqueu mostra sobre a fé dele?',
    com:'Ele confiava que Deus salvaria o povo de qualquer forma, e via a posição de Ester como parte do plano de Deus (Et 4:14).', refs:'Et 4:13-14'},
   {q:'Como Ester se preparou para o risco?',
    ops:['Jejuou três dias com todo o povo e se entregou nas mãos de Deus','Mandou preparar as suas melhores joias e estudou as leis do palácio','Escreveu uma carta ao rei e esperou a resposta durante três dias'],
    com:'Jejuai por mim... e, perecendo, pereço (Et 4:16).', refs:'Et 4:15-17'}
  ],
  comparar:{t:'o lugar certo na hora certa', passagens:[
    {ref:'Gn 50:20', t:'Vós bem intentastes mal contra mim, porém Deus o tornou em bem.'},
    {ref:'Et 4:14', t:'Quem sabe se para tal tempo como este chegaste a este reino?'},
    {ref:'Gl 4:4', t:'Vindo, porém, a plenitude dos tempos, Deus enviou seu Filho.'}],
   q:'O que essas passagens mostram?',
   com:'José, Ester e, acima de tudo, Jesus: Deus coloca a pessoa certa no tempo certo para salvar.'},
  cristo:'Ester arriscou a vida indo ao rei sem ser chamada para salvar o seu povo condenado: perecendo, pereço. Jesus fez muito mais: não só arriscou, mas deu a vida para salvar o seu povo da condenação (Jo 10:11; Rm 5:8). Por causa dele, podemos chegar com confiança ao trono da graça, onde o cetro está sempre estendido (Hb 4:16).',
  aplicar:['Pergunte a Deus: para que tempo como este o Senhor me colocou aqui?','Combine um dia de jejum ou oração por alguém que está em perigo ou sofrimento.']
 }});

/* ===================== Et 5 ===================== */
CAPS.push({...RET, id:'et-05', title:'Ester 5: Ester diante do rei', ref:'Et 5',
 scenes:[
  {place:'O cetro de ouro', ref:'Et 5:1-4', bg:'palacio', cue:'alianca', flags:{gente:[{...REI, x:160},{...EST, x:240}]},
   hot:[{n:'terceiro',x:300,y:240,label:'Ao terceiro dia'}], beats:[
    {nar:'Ao terceiro dia, Ester se vestiu de suas vestes reais e se pôs no pátio interior da casa do rei. E, vendo o rei a rainha Ester, alcançou ela graça aos seus olhos; e o rei estendeu para Ester o cetro de ouro.', ref:'Et 5:1-2'},
    {game:'lacuna', w:'cetro', ops:['véu','livro']},
    {who:'Assuero', t:'Que é o que tens, rainha Ester, ou qual é a tua petição? Até metade do reino se te dará.', ref:'Et 5:3'},
    {game:'texto', q:'O que aconteceu quando Ester entrou sem ser chamada?', ops:['O rei estendeu o cetro de ouro e a recebeu','Ela foi presa','O rei não a viu'], ref:'Et 5:2', tip:'Graça aos seus olhos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Dois banquetes', ref:'Et 5:4-8', bg:'palacio', cue:'sonho', flags:{trono:false, gente:[{...REI, x:140},{...EST, x:200},{...HAMA, x:260}]},
   hot:[{n:'banquete',x:300,y:240,label:'Paciência e sabedoria'}], beats:[
    {who:'Ester', t:'Se bem parecer ao rei, venha o rei e Hamã hoje ao banquete que lhe tenho preparado.', ref:'Et 5:4'},
    {game:'lacuna', w:'banquete', ops:['tribunal','templo']},
    {nar:'No banquete, o rei perguntou de novo a petição de Ester, e ela os convidou para outro banquete no dia seguinte, quando faria o seu pedido.', ref:'Et 5:6-8'},
    {game:'texto', q:'Por que Ester não fez o pedido logo?', ops:['Esperou o momento certo, com sabedoria','Ficou com medo e desistiu','Esqueceu'], ref:'Et 5:4-8', tip:'Entre um banquete e outro, Deus agiria.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Tudo isto não me satisfaz', ref:'Et 5:9-14', bg:'portas', cue:'luto', flags:{gente:[{...HAMA, x:150},{id:'zeres',nm:'Zeres',k:'woman',r:'laD',x:220}]},
   hot:[{n:'forca',x:300,y:240,label:'Cinquenta côvados'}], beats:[
    {nar:'Hamã saiu alegre e de bom ânimo; mas, vendo Mardoqueu à porta do rei, que não se levantara nem se movera por ele, encheu-se de furor. Em casa, contou a glória das suas riquezas e disse:', ref:'Et 5:9-11'},
    {who:'Hamã', t:'Porém tudo isto não me satisfaz, enquanto vejo o judeu Mardoqueu assentado à porta do rei.', ref:'Et 5:13'},
    {game:'lacuna', w:'satisfaz', ops:['assusta','alegra']},
    {who:'Zeres', t:'Faça-se uma forca de cinquenta côvados de altura, e amanhã dize ao rei que enforquem nela Mardoqueu.', ref:'Et 5:14'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Ester veste as roupas reais','O rei estende o cetro','Até metade do reino','O primeiro banquete','Hamã vê Mardoqueu e se enfurece','A forca de cinquenta côvados'], ref:'Et 5', done:'Ester foi recebida com graça e esperou com sabedoria; Hamã tinha tudo e nada o satisfazia, e preparou uma forca. Mas a noite seguinte mudaria tudo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Vendo o rei a rainha Ester... alcançou ela graça aos seus olhos', ref:'Et 5:2'}
  ]}
 ],
 notes:{
  terceiro:{tipo:'teo', t:'Ao terceiro dia', p:['Depois de três dias de jejum, Ester se vestiu como rainha e foi ao pátio interior (Et 5:1). O rei a viu, ela alcançou graça, e o cetro foi estendido; ela tocou a ponta do cetro (Et 5:2).','"Até metade do reino" era uma expressão de generosidade real, não uma oferta literal (Et 5:3,6; Mc 6:23). A oração do povo foi respondida sem que o nome de Deus aparecesse.'], src:'Et 4:16; 5:1-3; Mc 6:23; Hb 4:16.'},
  banquete:{tipo:'teo', t:'Paciência e sabedoria', p:['Ester não despejou o pedido no pátio, diante de todos. Preparou um banquete, criou um ambiente de confiança e convidou também Hamã (Et 5:4-5).','No banquete, adiou o pedido mais um dia (Et 5:7-8). Talvez por prudência, talvez por insegurança. Mas, nessa noite de espera, Deus agiria de um jeito que ninguém planejou (Et 6:1).'], src:'Et 5:4-8; 6:1; Pv 15:23; Ec 3:7.'},
  forca:{tipo:'teo', t:'Cinquenta côvados', p:['Hamã tinha riqueza, filhos, honra e era o único convidado da rainha (Et 5:11-12). Mesmo assim, um homem que não se levantava diante dele tirava toda a sua alegria (Et 5:13).','A mulher e os amigos sugeriram uma forca (ou estaca) de 50 côvados, cerca de 22 metros, para Mardoqueu (Et 5:14). O orgulho nunca se satisfaz. E a armadilha que Hamã preparou será a sua própria (Sl 7:15-16).'], src:'Et 5:9-14; 7:9-10; Sl 7:14-16; Pv 16:18; Ec 5:10.'}
 },
 endTitle:'O cetro estendido', endText:'Depois de três dias de jejum, Ester vestiu as roupas de rainha e foi ao pátio do rei sem ser chamada. O rei a viu, ficou contente e estendeu o cetro de ouro. Ele perguntou: o que você quer, rainha Ester? Até metade do reino eu lhe darei. Ester convidou o rei e Hamã para um banquete e, no banquete, para outro no dia seguinte. Hamã saiu feliz, mas viu Mardoqueu, que não se levantou diante dele, e ficou furioso. Em casa disse: nada disso me satisfaz enquanto eu vir Mardoqueu. A mulher dele sugeriu fazer uma forca bem alta para enforcar Mardoqueu.',
 events:[['Ao terceiro dia','Et 5:1'],['O cetro de ouro','Et 5:2'],['Até metade do reino','Et 5:3'],['O primeiro banquete','Et 5:5'],['Tudo isto não me satisfaz','Et 5:13'],['A forca de 50 côvados','Et 5:14']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Cheguemos, pois, com confiança ao trono da graça.','Hb 4:16'],['Grande ganho é a piedade com contentamento.','1Tm 6:6'],['Deus resiste aos soberbos.','Tg 4:6']]},
 promessa:{t:'Quem se aproxima com fé encontra graça', ref:'Et 5:2; Hb 4:16'},
 versiculo:{v:'Vendo o rei a rainha Ester... alcançou ela graça aos seus olhos', ref:'Et 5:2'},
 conversa:['O que o rei fez quando viu Ester? (Et 5:2)','O que Ester pediu primeiro? (Et 5:4)','O que tirava a alegria de Hamã? (Et 5:13)'],
 read:'Leiam Ester 5:1-3 e Hebreus 4:14-16. Perguntem: eu me aproximo de Deus com medo ou com confiança?',
 estudo:{
  leitura:'Ester 5; Salmo 7:14-16; Provérbios 15:23; 16:18; Eclesiastes 5:10; 1 Timóteo 6:6-10; Hebreus 4:14-16',
  interpretar:[
   {q:'O que o cetro estendido significou?',
    ops:['Que o rei aceitava Ester e a sua vida estava poupada','Que o rei daria a Ester o lugar de Hamã','Que a rainha devia sair dali imediatamente'],
    com:'Alcançou ela graça aos seus olhos; e o rei estendeu para Ester o cetro de ouro (Et 5:2).', refs:'Et 4:11; 5:2'},
   {q:'Por que Ester esperou para fazer o pedido?',
    com:'Agiu com prudência, preparando o momento; e a espera deu espaço para Deus agir naquela noite (Et 5:4-8; 6:1).', refs:'Et 5:4-8; 6:1'},
   {q:'O que a frase "tudo isto não me satisfaz" revela?',
    ops:['Que o orgulho nunca se contenta, mesmo com tudo','Que Hamã era generoso e só queria mais para poder repartir','Que Hamã estava com pena de Mardoqueu e do seu povo'],
    com:'Tudo isto não me satisfaz, enquanto vejo o judeu Mardoqueu (Et 5:13).', refs:'Et 5:11-13; Ec 5:10'}
  ],
  comparar:{t:'o caminho até o trono', passagens:[
    {ref:'Et 5:2', t:'O rei estendeu para Ester o cetro de ouro.'},
    {ref:'Hb 4:16', t:'Cheguemos, pois, com confiança ao trono da graça.'},
    {ref:'Hb 10:19-20', t:'Tendo ousadia para entrar no Santuário, pelo sangue de Jesus, pelo novo e vivo caminho.'}],
   q:'O que essas passagens mostram?',
   com:'Ester entrou com medo e foi aceita; em Jesus, temos entrada livre e confiante diante do trono de Deus.'},
  cristo:'Ester entrou tremendo no pátio do rei, sem saber se seria aceita. Nós temos um mediador melhor: Jesus abriu o caminho até o trono de Deus pelo seu sangue (Hb 10:19-20). Por isso não precisamos temer: o cetro da graça já está estendido para todos os que vêm por meio dele (Hb 4:16).',
  aplicar:['Leve hoje a Deus um pedido que você tem medo de fazer, confiando em Jesus.','Pense: há algo que "não me satisfaz" e rouba a minha alegria? Entregue a Deus.']
 }});

})();
