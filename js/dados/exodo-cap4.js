/* Êxodo capítulo por capítulo, lote 4: Êx 13 – 15. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, ARAO = {id:'arao', nm:'Arão', r:'laC'}, MIRIA = {id:'miria', nm:'Miriã', k:'woman', r:'laE'};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Êx 13:1-16 ===================== */
CAPS.push({...ERA, id:'ex-16', title:'Êxodo 13: os primogênitos consagrados', ref:'Êx 13:1-16',
 scenes:[
  {place:'Meu é', ref:'Êx 13:1-2', bg:'tendas', cue:'alianca', flags:{gente:[{...MOI, x:130},...HEB.map((h,i) => ({...h, x:220 + i*60}))]},
   hot:[{n:'primogenitos',x:290,y:240,label:'Todo primogênito é meu'}], beats:[
    {who:'O Senhor', t:'Santifica-me todo primogênito, o que abrir toda madre entre os filhos de Israel, de homens e de animais; porque meu é.', ref:'Êx 13:2'},
    {game:'lacuna', w:'primogênito', ops:['escravo','estrangeiro']},
    {game:'texto', q:'Por que os primogênitos pertenciam ao Senhor?', ops:['Porque ele os poupou na noite da Páscoa','Porque eram os mais fortes','Porque Moisés os escolheu'], ref:'Êx 13:2,15', tip:'Lembre o que aconteceu à meia-noite.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Lembrai-vos deste dia', ref:'Êx 13:3-10', bg:'tendas', cue:'abraao', flags:{ovelhas:true, gente:[{...MOI, x:130},{id:'menino',nm:'Menino',k:'man',s:.7,b:false,x:230}]},
   hot:[{n:'sinal-mao',x:300,y:250,label:'Sinal na mão, lembrança entre os olhos'}], beats:[
    {who:'Moisés', t:'Lembrai-vos deste mesmo dia, em que saístes do Egito, da casa da servidão; pois com mão forte o Senhor vos tirou daqui; portanto, não comereis pão levedado.', ref:'Êx 13:3'},
    {who:'Moisés', t:'E naquele mesmo dia farás saber a teu filho, dizendo: Isto é pelo que o Senhor me fez, quando eu saí do Egito.', ref:'Êx 13:8'},
    {game:'lacuna', w:'filho', ops:['rei','vizinho']},
    {nar:'E isto te será por sinal sobre tua mão e por lembrança entre teus olhos, para que a lei do Senhor esteja em tua boca.', ref:'Êx 13:9'},
    {game:'texto', q:'O que o pai devia dizer ao filho na festa dos pães asmos?', ops:['Isto é pelo que o Senhor me fez quando eu saí do Egito','É só um costume antigo','Comemos assim porque não havia fermento'], ref:'Êx 13:8', tip:'É um testemunho pessoal: "me fez".'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Todo primogênito de meus filhos eu resgato', ref:'Êx 13:11-16', bg:'tendas', cue:'alianca', flags:{ovelhas:true, gente:[{...MOI, x:130},{id:'hebreus',nm:'Pai',x:230},{id:'menino',nm:'Filho',k:'man',s:.7,b:false,x:280}]},
   hot:[{n:'resgate',x:200,y:240,label:'Resgatado com um cordeiro'}], beats:[
    {nar:'Todo primogênito da jumenta resgatarás com um cordeiro; e todo primogênito do homem entre teus filhos resgatarás.', ref:'Êx 13:13'},
    {who:'Moisés', t:'Quando teu filho te perguntar pelo tempo adiante, dizendo: Que é isto? Dir-lhe-ás: O Senhor nos tirou com mão forte do Egito, da casa da servidão.', ref:'Êx 13:14'},
    {nar:'Por isso eu sacrifico ao Senhor todos os primogênitos que abrem a madre, sendo machos; mas todo primogênito de meus filhos eu resgato.', ref:'Êx 13:15'},
    {game:'lacuna', w:'resgato', ops:['vendo','esqueço']},
    {game:'classificar', prompt:'O que era feito com cada primogênito?', cats:['Sacrificado','Resgatado'], ref:'Êx 13:12-15', done:'Os filhos nunca eram sacrificados: eram resgatados. O resgate lembrava que viviam porque outro morreu no lugar deles.', items:[
      {t:'O primogênito macho do gado', c:'Sacrificado', ref:'Êx 13:12,15'},
      {t:'O primogênito da jumenta, com um cordeiro', c:'Resgatado', ref:'Êx 13:13'},
      {t:'O primogênito dos filhos', c:'Resgatado', ref:'Êx 13:13,15'}]},
    {game:'ordem', prompt:'Ponha o ensino do capítulo em ordem.', items:['Santifica-me todo primogênito','Lembrai-vos deste mesmo dia','Sete dias de pães asmos','Farás saber a teu filho','Todo primogênito de meus filhos eu resgato'], ref:'Êx 13:1-16', done:'Consagração, memória, festa, ensino e resgate: a libertação virou vida de família.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Com mão forte o Senhor vos tirou daqui', ref:'Êx 13:3'}
  ]}
 ],
 notes:{
  primogenitos:{tipo:'teo', t:'Todo primogênito é meu', p:['Na noite da Páscoa, os primogênitos de Israel foram poupados. Por isso Deus disse: são meus (Êx 13:2; Nm 3:13). A vida deles era um presente e devia ser consagrada.','Matthew Henry comenta que mostramos que amamos a Deus acima de tudo, como devemos, quando estamos dispostos a dar a ele o que mais amamos neste mundo. E lembra que a igreja é chamada "igreja dos primogênitos" (Hb 12:23): Cristo é o primogênito entre muitos irmãos, e, unidos a ele, todos os que nascem de novo são contados como primogênitos.'], src:'Êx 13:1-2,15; Nm 3:11-13; Rm 8:29; Hb 12:23; Matthew Henry, Comentário sobre Êxodo 13.'},
  'sinal-mao':{tipo:'hist', t:'Sinal na mão, lembrança entre os olhos', p:['Moisés disse que a festa seria como um sinal na mão e uma lembrança entre os olhos (Êx 13:9,16): um modo de dizer que a libertação nunca devia sair da mente nem das ações.','Mais tarde, os judeus passaram a levar isso ao pé da letra, com os filactérios: caixinhas de couro com trechos da Lei, amarradas no braço e na testa (Mt 23:5). Jesus criticou quem os alargava para ser visto, mas não o costume. O ponto do texto é o coração: para que a lei do Senhor esteja em tua boca.'], src:'Êx 13:9,16; Dt 6:6-9; 11:18; Mt 23:5.'},
  resgate:{tipo:'teo', t:'Resgatado com um cordeiro', p:['Deus nunca aceitou sacrifício de crianças (Lv 18:21; Jr 7:31). O primogênito dos filhos era resgatado: um preço era pago no lugar dele (Êx 13:13; Nm 18:15-16). Mais tarde, os levitas foram tomados no lugar dos primogênitos (Nm 3:12).','Maria e José levaram Jesus ao templo para apresentá-lo, conforme esta lei: todo macho primogênito será consagrado ao Senhor (Lc 2:22-23). O Primogênito que foi apresentado no templo é aquele que daria a sua vida em resgate de muitos (Mc 10:45).'], src:'Êx 13:11-16; 34:19-20; Nm 3:12-13,44-51; 18:15-16; Lc 2:22-24; Mc 10:45; 1Pe 1:18-19.'}
 },
 endTitle:'Isto é pelo que o Senhor me fez', endText:'Deus mandou consagrar todo primogênito, porque os de Israel foram poupados na Páscoa. Mandou lembrar o dia da saída com sete dias de pães asmos e contar aos filhos: isto é pelo que o Senhor me fez. O primogênito do gado era sacrificado, mas o dos filhos era resgatado.',
 events:[['Todo primogênito é meu','Êx 13:2'],['Lembrai-vos deste mesmo dia','Êx 13:3'],['Sete dias de pães asmos','Êx 13:6'],['Farás saber a teu filho','Êx 13:8'],['Sinal na mão','Êx 13:9'],['Os filhos resgatados','Êx 13:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Todo macho primogênito será consagrado ao Senhor.','Lc 2:23'],['O Filho do Homem também não veio para ser servido, mas para servir e dar a sua vida em resgate de muitos.','Mc 10:45'],['À universal assembleia e igreja dos primogênitos, que estão inscritos nos céus.','Hb 12:23']]},
 promessa:{t:'Os resgatados pertencem ao Senhor', ref:'Êx 13:13-15; 1Co 6:19-20'},
 versiculo:{v:'Com mão forte o Senhor vos tirou daqui', ref:'Êx 13:3'},
 conversa:['Por que os primogênitos pertenciam ao Senhor? (Êx 13:2,15)','O que o pai devia dizer ao filho? (Êx 13:8)','O que acontecia com o primogênito dos filhos? (Êx 13:13)'],
 read:'Leiam Êxodo 13:1-16 e Lucas 2:22-24. Perguntem: o que significa pertencer ao Senhor?',
 estudo:{
  leitura:'Êxodo 13:1-16; Números 3:11-13; Lucas 2:22-24; 1 Coríntios 6:19-20; Hebreus 12:22-24',
  interpretar:[
   {q:'Por que o primogênito dos filhos devia ser resgatado e não sacrificado?',
    ops:['Porque Deus nunca quis sacrifício de crianças, e um preço era pago no lugar delas','Porque os filhos homens eram necessários para o trabalho no campo e para a guerra','Porque Moisés teve pena do povo e pediu a Deus uma lei mais branda do que a primeira'],
    com:'Todo primogênito do homem entre teus filhos resgatarás (Êx 13:13). A vida do filho era do Senhor, mas um preço era pago no lugar dele. Deus abomina o sacrifício de filhos (Jr 7:31). O resgate apontava para o preço que o próprio Deus pagaria.', refs:'Êx 13:13-15; Nm 18:15-16; Jr 7:31'},
   {q:'Qual era o propósito da festa dos pães asmos?',
    com:'Lembrar para sempre o dia da saída e ensiná-lo aos filhos: isto é pelo que o Senhor me fez (Êx 13:8). A fé de Israel era memória de uma salvação real, contada em primeira pessoa por cada pai.', refs:'Êx 13:3-10; Dt 16:3; 1Co 5:7-8'},
   {q:'O que a apresentação de Jesus no templo tem a ver com Êxodo 13?',
    ops:['Maria e José cumpriram a lei do primogênito consagrado ao Senhor','Maria e José pagaram uma multa por terem se atrasado na viagem','Maria e José entregaram Jesus para ser criado pelos sacerdotes'],
    com:'Levaram-no a Jerusalém, para o apresentarem ao Senhor, segundo o que está escrito: todo macho primogênito será consagrado ao Senhor (Lc 2:22-23). Jesus, o Primogênito, foi totalmente consagrado a Deus, e deu a sua vida em resgate por nós.', refs:'Êx 13:2,12; Lc 2:22-24; Mc 10:45'}
  ],
  comparar:{t:'o resgate', passagens:[
    {ref:'Êx 13:13', t:'Todo primogênito do homem entre teus filhos resgatarás.'},
    {ref:'Mc 10:45', t:'Dar a sua vida em resgate de muitos.'},
    {ref:'1Co 6:20', t:'Fostes comprados por bom preço; glorificai, pois, a Deus no vosso corpo.'}],
   q:'O que essas passagens mostram?',
   com:'O primogênito era do Senhor e vivia porque foi resgatado. Nós também fomos comprados por preço, o sangue de Cristo; por isso pertencemos a Deus e vivemos para a glória dele.'},
  cristo:'Os primogênitos de Israel viviam porque o cordeiro tinha morrido; depois, eram resgatados com um preço. Jesus, o Primogênito de Maria, foi apresentado no templo conforme esta lei (Lc 2:22-23). Mas ele não foi resgatado: ele mesmo foi o preço. Deu a sua vida em resgate de muitos (Mc 10:45), e fez de nós a igreja dos primogênitos (Hb 12:23).',
  aplicar:['Você foi comprado por bom preço. Que parte da sua vida ainda precisa ser consagrada ao Senhor?','Conte a alguém, em primeira pessoa, "isto é pelo que o Senhor me fez".']
 }});

/* ===================== Êx 13:17-22 ===================== */
CAPS.push({...ERA, id:'ex-17', title:'Êxodo 13: a coluna de nuvem e de fogo', ref:'Êx 13:17-22',
 scenes:[
  {place:'Não pelo caminho mais perto', ref:'Êx 13:17-18', bg:'deserto', cue:'sonho', flags:{poco:false, agar:false, gente:[{...MOI, x:130},...HEB.map((h,i) => ({...h, x:200 + i*60}))]},
   hot:[{n:'caminho-longo',x:300,y:240,label:'O caminho do deserto'}], beats:[
    {nar:'Quando Faraó deixou ir o povo, Deus não os levou pelo caminho da terra dos filisteus, que estava mais perto.', ref:'Êx 13:17'},
    {nar:'Porque Deus disse: Para que porventura o povo não se arrependa, vendo a guerra, e se torne ao Egito.', ref:'Êx 13:17'},
    {game:'lacuna', w:'guerra', ops:['fome','chuva']},
    {nar:'Mas Deus fez rodear o povo pelo caminho do deserto perto do mar Vermelho; e armados subiram os filhos de Israel da terra do Egito.', ref:'Êx 13:18'},
    {game:'texto', q:'Por que Deus não levou o povo pelo caminho mais curto?', ops:['Para que não visse a guerra e voltasse ao Egito','Porque o caminho estava fechado','Porque Moisés se perdeu'], ref:'Êx 13:17', tip:'Deus conhecia a fraqueza do povo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os ossos de José', ref:'Êx 13:19-20', bg:'deserto', cue:'abraao', flags:{poco:false, agar:false, ossos:true, gente:[{...MOI, x:150},{id:'hebreus',nm:'Hebreu',x:220}]},
   hot:[{n:'ossos-jose',x:300,y:270,label:'Certamente Deus vos visitará'}], beats:[
    {set:{ossos:true}, nar:'E Moisés levou consigo os ossos de José, porquanto havia este estreitamente ajuramentado os filhos de Israel.', ref:'Êx 13:19'},
    {nar:'José tinha dito: Certamente Deus vos visitará; fazei, pois, subir daqui os meus ossos convosco.', ref:'Êx 13:19'},
    {game:'lacuna', w:'ossos', ops:['livros','tesouros']},
    {nar:'Assim partiram de Sucote e acamparam-se em Etã, à entrada do deserto.', ref:'Êx 13:20'},
    {game:'texto', q:'Por que Moisés levou os ossos de José?', ops:['Porque José fez Israel jurar, crendo que Deus os visitaria','Porque eram de ouro','Porque Faraó mandou'], ref:'Êx 13:19; Gn 50:24-25', tip:'José morreu crendo na promessa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'De dia e de noite', ref:'Êx 13:21-22', bg:'deserto', cue:'alianca', flags:{poco:false, agar:false, coluna:true, gente:[{...MOI, x:170},...HEB.map((h,i) => ({...h, x:230 + i*55}))]},
   hot:[{n:'coluna',x:90,y:220,label:'A coluna que nunca saiu'}], beats:[
    {set:{coluna:true}, nar:'E o Senhor ia adiante deles, de dia numa coluna de nuvem, para os guiar pelo caminho, e de noite numa coluna de fogo, para os alumiar, para que caminhassem de dia e de noite.', ref:'Êx 13:21'},
    {game:'lacuna', w:'adiante', ops:['atrás','longe']},
    {nar:'Nunca tirou de diante do povo a coluna de nuvem, de dia, nem a coluna de fogo, de noite.', ref:'Êx 13:22'},
    {game:'classificar', prompt:'O que a coluna fazia de dia e de noite?', cats:['De dia','De noite'], ref:'Êx 13:21', done:'De dia, nuvem para guiar e fazer sombra; de noite, fogo para alumiar. Deus não deixou o povo sozinho em nenhuma hora.', items:[
      {t:'Coluna de nuvem', c:'De dia', ref:'Êx 13:21'},
      {t:'Para os guiar pelo caminho', c:'De dia', ref:'Êx 13:21'},
      {t:'Coluna de fogo', c:'De noite', ref:'Êx 13:21'},
      {t:'Para os alumiar', c:'De noite', ref:'Êx 13:21'}]},
    {game:'ordem', prompt:'Ponha a saída em ordem.', items:['Faraó deixa o povo ir','Deus desvia do caminho dos filisteus','Moisés leva os ossos de José','Acampam em Etã','A coluna vai adiante deles'], ref:'Êx 13:17-22', done:'Deus escolheu o caminho, cumpriu a promessa a José e foi adiante do povo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E o Senhor ia adiante deles', ref:'Êx 13:21'}
  ]}
 ],
 notes:{
  'caminho-longo':{tipo:'hist', t:'O caminho do deserto', p:['O caminho mais curto para Canaã seguia a costa do Mediterrâneo, o "caminho dos filisteus", com fortalezas egípcias ao longo dele. Um povo de escravos recém-libertos encontraria guerra logo de início.','Deus escolheu o caminho mais longo por cuidado: conhecia a fraqueza do povo (Êx 13:17). O Salmo diz: ele os guiou por caminho direito (Sl 107:7). Às vezes o caminho de Deus é mais longo, mas é o caminho seguro.'], src:'Êx 13:17-18; Dt 8:2; Sl 103:14; 107:7; 1Co 10:13.'},
  'ossos-jose':{tipo:'teo', t:'Certamente Deus vos visitará', p:['Cerca de quatrocentos anos antes, José, no leito de morte, fez os irmãos jurarem: certamente Deus vos visitará, e fareis transportar os meus ossos daqui (Gn 50:24-25). Agora a promessa se cumpria, e Moisés levou os ossos.','Hebreus cita esse pedido como um ato de fé: pela fé José... deu ordem acerca de seus ossos (Hb 11:22). Henry diz que levar os ossos era reconhecer que Deus cumpriu a promessa feita por meio de José. Eles foram enterrados em Siquém (Js 24:32).'], src:'Gn 50:24-26; Êx 13:19; Js 24:32; Hb 11:22; Matthew Henry, Comentário sobre Êxodo 13.'},
  coluna:{tipo:'teo', t:'A coluna que nunca saiu', p:['A nuvem de dia e o fogo de noite mostravam a presença do Senhor indo adiante do povo. Nunca foi tirada (Êx 13:22), até a chegada à terra. Paulo diz que os pais estiveram todos debaixo da nuvem (1Co 10:1-2).','Matthew Henry escreve que o Senhor ia adiante deles na coluna, e que Cristo estava com a igreja no deserto (1Co 10:4,9). E conclui: só Jesus Cristo, como se mostra na Bíblia, é o Caminho, a Verdade e a Vida (Jo 14:6).'], src:'Êx 13:21-22; 14:19-20; 40:36-38; Ne 9:12,19; Sl 105:39; 1Co 10:1-4; Matthew Henry, Comentário sobre Êxodo 13.'}
 },
 endTitle:'O Senhor ia adiante deles', endText:'Deus não levou o povo pelo caminho mais curto, para que não visse a guerra e voltasse. Moisés levou os ossos de José, cumprindo o juramento. De Sucote foram a Etã, à entrada do deserto. O Senhor ia adiante deles: de dia numa coluna de nuvem, de noite numa coluna de fogo, e nunca a tirou.',
 events:[['Não pelo caminho dos filisteus','Êx 13:17'],['Pelo caminho do deserto','Êx 13:18'],['Os ossos de José','Êx 13:19'],['De Sucote a Etã','Êx 13:20'],['Coluna de nuvem e de fogo','Êx 13:21'],['Nunca a tirou','Êx 13:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Todos os nossos pais estiveram debaixo da nuvem, e todos passaram pelo mar.','1Co 10:1'],['Pela fé José, próximo da morte, fez menção da saída dos filhos de Israel e deu ordem acerca de seus ossos.','Hb 11:22'],['Eis que eu estou convosco todos os dias, até à consumação dos séculos.','Mt 28:20']]},
 promessa:{t:'O Senhor vai adiante do seu povo, de dia e de noite', ref:'Êx 13:21-22; Dt 31:8; Mt 28:20'},
 versiculo:{v:'E o Senhor ia adiante deles', ref:'Êx 13:21'},
 conversa:['Por que Deus não levou o povo pelo caminho mais curto? (Êx 13:17)','Por que Moisés levou os ossos de José? (Êx 13:19)','O que a coluna fazia de dia e de noite? (Êx 13:21)'],
 read:'Leiam Êxodo 13:17-22 e Deuteronômio 31:8. Perguntem: onde está Deus quando o caminho parece longo?',
 estudo:{
  leitura:'Gênesis 50:22-26; Êxodo 13:17-22; Salmo 105:37-39; 1 Coríntios 10:1-4; Hebreus 11:22',
  interpretar:[
   {q:'O que o caminho mais longo ensina sobre a direção de Deus?',
    ops:['Que Deus escolhe o caminho pensando na nossa fraqueza e no nosso bem','Que Deus muda de caminho quando encontra um inimigo mais forte do que esperava','Que o caminho mais curto é sempre pecado, mesmo quando não há perigo nele'],
    com:'Para que porventura o povo não se arrependa, vendo a guerra (Êx 13:17). Deus conhecia a fraqueza deles e não lhes deu uma prova maior do que podiam suportar (1Co 10:13). O caminho longo foi um cuidado.', refs:'Êx 13:17-18; Sl 103:14; 1Co 10:13'},
   {q:'O que os ossos de José mostram sobre a fé?',
    com:'José morreu crendo que Deus visitaria o povo, e pediu que levassem os seus ossos (Gn 50:25). Quatrocentos anos depois, a promessa se cumpriu. A fé de José olhou além da própria morte; Hebreus a cita entre os heróis da fé (Hb 11:22).', refs:'Gn 50:24-25; Êx 13:19; Hb 11:22'},
   {q:'O que a coluna de nuvem e de fogo significava?',
    ops:['A presença do Senhor guiando e protegendo o povo o tempo todo','A fumaça dos sacrifícios que Moisés oferecia durante a viagem','Um sinal para que os egípcios soubessem onde o povo estava'],
    com:'O Senhor ia adiante deles (Êx 13:21). A coluna guiava de dia e iluminava de noite, e nunca saiu de diante do povo (Êx 13:22). Depois, ela se pôs entre Israel e os egípcios (Êx 14:19-20) e desceu sobre o tabernáculo (Êx 40:34-38).', refs:'Êx 13:21-22; 14:19-20; 40:34-38'}
  ],
  comparar:{t:'Deus adiante', passagens:[
    {ref:'Êx 13:21', t:'O Senhor ia adiante deles.'},
    {ref:'Dt 31:8', t:'O Senhor é que vai adiante de ti; ele será contigo, não te deixará, nem te desamparará.'},
    {ref:'Jo 10:4', t:'Vai adiante delas, e as ovelhas o seguem, porque conhecem a sua voz.'}],
   q:'O que essas passagens mostram?',
   com:'Deus vai adiante do seu povo: no deserto, na entrada de Canaã e, em Cristo, como o Bom Pastor que vai à frente das ovelhas.'},
  cristo:'O Senhor ia adiante do povo numa coluna de nuvem e de fogo, e nunca a tirou. Paulo diz que a rocha que os seguia era Cristo (1Co 10:4). Jesus é a luz do mundo: quem o segue não anda em trevas (Jo 8:12). É o Bom Pastor que vai adiante das ovelhas (Jo 10:4), e prometeu: eu estou convosco todos os dias (Mt 28:20).',
  aplicar:['Deus às vezes escolhe um caminho mais longo para nos proteger. Em que área você precisa confiar no caminho dele?','José morreu crendo numa promessa que só se cumpriu séculos depois. Que promessa de Deus você precisa segurar com fé?']
 }});

/* ===================== Êx 14 ===================== */
CAPS.push({...ERA, id:'ex-18', title:'Êxodo 14: o Senhor pelejará por vós', ref:'Êx 14',
 scenes:[
  {place:'Encurralados junto ao mar', ref:'Êx 14:1-12', bg:'mar', cue:'luto', flags:{rodas:true, gente:[{...MOI, x:120},...HEB.map((h,i) => ({...h, x:190 + i*60}))]},
   hot:[{n:'pi-hairote',x:300,y:240,label:'Entre Migdol e o mar'}], beats:[
    {who:'O Senhor', t:'E eu endurecerei o coração de Faraó, para que os persiga, e serei glorificado em Faraó e em todo o seu exército; e saberão os egípcios que eu sou o Senhor.', ref:'Êx 14:4'},
    {nar:'Faraó e os seus servos disseram: Por que fizemos isso, havendo deixado ir a Israel? E aparelhou o seu carro e tomou consigo o seu povo, seiscentos carros escolhidos.', ref:'Êx 14:5-7'},
    {nar:'E, chegando Faraó, os filhos de Israel levantaram seus olhos, e eis que os egípcios vinham atrás deles, e temeram muito; então, os filhos de Israel clamaram ao Senhor.', ref:'Êx 14:10'},
    {who:'Os filhos de Israel', t:'Não havia sepulcros no Egito, para nos tirar de lá, para que morramos neste deserto?', ref:'Êx 14:11'},
    {game:'lacuna', w:'sepulcros', ops:['pães','camelos']},
    {game:'texto', q:'Onde Israel estava quando Faraó chegou?', ops:['Encurralado entre o exército e o mar','Já do outro lado do mar','No monte Sinai'], ref:'Êx 14:9-10', tip:'Deus mesmo os mandou acampar ali.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Estai quietos e vede', ref:'Êx 14:13-20', bg:'mar', cue:'alianca', flags:{noite:true, coluna:true, gente:[{...MOI, x:150},...HEB.map((h,i) => ({...h, x:220 + i*50}))]},
   hot:[{n:'quietos',x:200,y:230,label:'O Senhor pelejará por vós'},{n:'nuvem-entre',x:330,y:200,label:'Escuridade para aqueles, luz para estes'}], beats:[
    {who:'Moisés', t:'Não temais; estai quietos e vede o livramento do Senhor, que hoje vos fará; porque aos egípcios, que hoje vistes, nunca mais os tornareis a ver.', ref:'Êx 14:13'},
    {who:'Moisés', t:'O Senhor pelejará por vós, e vos calareis.', ref:'Êx 14:14'},
    {game:'lacuna', w:'pelejará', ops:['fugirá','dormirá']},
    {who:'O Senhor', t:'Por que clamas a mim? Dize aos filhos de Israel que marchem.', ref:'Êx 14:15'},
    {set:{coluna:true, noite:true}, nar:'E o Anjo de Deus, que ia diante do exército de Israel, se retirou e ia atrás deles; e a coluna de nuvem se pôs atrás deles, entre o campo dos egípcios e o campo de Israel. A nuvem era escuridade para aqueles e para estes esclarecia a noite.', ref:'Êx 14:19-20'},
    {game:'texto', q:'O que a coluna de nuvem fez naquela noite?', ops:['Pôs-se entre os egípcios e Israel','Foi embora','Levou o povo de volta ao Egito'], ref:'Êx 14:19-20', tip:'Ela mudou de lugar: de frente para trás.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'Em seco pelo meio do mar', ref:'Êx 14:21-31', bg:'mar', cue:'abraao', flags:{aberto:true, coluna:true, gente:[{...MOI, x:200}]},
   hot:[{n:'muro',x:300,y:260,label:'As águas como muro'}], beats:[
    {set:{aberto:true, noite:false}, nar:'Moisés estendeu a sua mão sobre o mar, e o Senhor fez retirar o mar por um forte vento oriental toda aquela noite; e o mar tornou-se em seco, e as águas foram partidas.', ref:'Êx 14:21'},
    {nar:'E os filhos de Israel entraram pelo meio do mar em seco; e as águas lhes foram como muro à sua direita e à sua esquerda.', ref:'Êx 14:22'},
    {game:'lacuna', w:'muro', ops:['rio','chuva']},
    {who:'Os egípcios', t:'Fujamos da face de Israel, porque o Senhor por eles peleja contra os egípcios.', ref:'Êx 14:25'},
    {set:{aberto:false, rodas:true}, nar:'O mar retornou à sua força ao amanhecer, e as águas cobriram os carros e os cavaleiros de todo o exército de Faraó; nem ainda um deles ficou.', ref:'Êx 14:27-28'},
    {nar:'E viu Israel a grande mão que o Senhor mostrara aos egípcios; e temeu o povo ao Senhor, e creram no Senhor e em Moisés, seu servo.', ref:'Êx 14:31'},
    {game:'map', map:'exodo', at:'sucote', to:'mar', route:['gosen','sucote'], note:'muro', prompt:'Depois de Sucote e Etã, onde o povo foi encurralado e livrado?', tip:'Fica a sudeste, onde a água corta o caminho.', ok:'Junto ao mar Vermelho, o Senhor abriu caminho em seco.', wrong:'Ainda não: o povo foi encurralado junto ao mar.', ref:'Êx 14:2,21-22'},
    {game:'quem', ops:['O Senhor','Moisés','Os filhos de Israel','Os egípcios'], ref:'Êx 14', done:'O povo teve medo, Moisés falou de fé, Deus mandou marchar, e até os egípcios reconheceram quem pelejava.', items:[
      {t:'Não havia sepulcros no Egito?', who:'Os filhos de Israel', ref:'Êx 14:11'},
      {t:'Estai quietos e vede o livramento do Senhor.', who:'Moisés', ref:'Êx 14:13'},
      {t:'Dize aos filhos de Israel que marchem.', who:'O Senhor', ref:'Êx 14:15'},
      {t:'O Senhor por eles peleja contra os egípcios.', who:'Os egípcios', ref:'Êx 14:25'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor pelejará por vós, e vos calareis', ref:'Êx 14:14'}
  ]}
 ],
 notes:{
  'pi-hairote':{tipo:'hist', t:'Entre Migdol e o mar', p:['Deus mandou o povo voltar e acampar diante de Pi-Hairote, entre Migdol e o mar, diante de Baal-Zefom (Êx 14:2). Os lugares exatos são discutidos, mas a situação é clara: deserto de um lado, mar na frente, Faraó atrás.','Deus mesmo levou o povo para a armadilha, para que Faraó pensasse: estão embaraçados na terra (Êx 14:3). Henry observa que não havia caminho aberto para Israel a não ser para cima, e de lá veio o livramento. Se Deus põe o seu povo em apertos, achará um caminho para tirá-lo.'], src:'Êx 14:1-9; Nm 33:7-8; Matthew Henry, Comentário sobre Êxodo 14.'},
  quietos:{tipo:'teo', t:'O Senhor pelejará por vós', p:['O povo gritou de medo e acusou Moisés (Êx 14:11-12). Moisés respondeu com fé: não temais, estai quietos e vede (Êx 14:13). "Quietos" é parar de tentar se salvar sozinho, fugindo ou lutando, e esperar a ordem de Deus.','Henry escreve que é sempre nosso dever, quando não conseguimos sair das dificuldades, ao menos sair de cima dos nossos medos. E nota que as orações silenciosas de fé de Moisés valeram mais diante de Deus que os gritos de medo de Israel. Então veio a ordem: marchem (Êx 14:15). Fé espera em Deus e depois anda.'], src:'Êx 14:10-15; 2Cr 20:15-17; Sl 46:10; Is 30:15; Matthew Henry, Comentário sobre Êxodo 14.'},
  'nuvem-entre':{tipo:'teo', t:'Escuridade para aqueles, luz para estes', p:['O Anjo de Deus e a coluna, que iam à frente, passaram para trás e ficaram entre os dois acampamentos (Êx 14:19-20). A mesma nuvem era trevas para o Egito e luz para Israel.','Assim é a presença de Deus: proteção para o seu povo, juízo para os que lutam contra ele. Henry vê nisso a diferença que haverá entre a herança dos santos na luz e as trevas exteriores.'], src:'Êx 13:21; 14:19-20,24; Is 52:12; 2Co 2:15-16; Matthew Henry, Comentário sobre Êxodo 14.'},
  muro:{tipo:'teo', t:'As águas como muro', p:['O Senhor abriu o mar com um forte vento oriental durante a noite, e Israel passou em seco, com as águas como muro dos dois lados (Êx 14:21-22). Quando os egípcios entraram atrás, o mar voltou e nenhum ficou (Êx 14:28).','Paulo diz que Israel foi "batizado em Moisés, na nuvem e no mar" (1Co 10:2): passaram da escravidão para a liberdade através das águas. Hebreus diz que foi pela fé (Hb 11:29). E o povo creu no Senhor e em Moisés, seu servo (Êx 14:31).'], src:'Êx 14:21-31; Sl 77:19-20; 106:9-12; Is 63:11-14; 1Co 10:1-2; Hb 11:29.'}
 },
 endTitle:'O Senhor salvou Israel naquele dia', endText:'Faraó se arrependeu de deixar o povo ir e o perseguiu com seiscentos carros. Encurralado junto ao mar, o povo teve medo. Moisés disse: estai quietos e vede o livramento do Senhor. A coluna se pôs entre os dois campos. O Senhor abriu o mar, Israel passou em seco, e as águas cobriram o exército de Faraó. O povo temeu ao Senhor e creu.',
 events:[['Faraó persegue o povo','Êx 14:8'],['Não havia sepulcros no Egito?','Êx 14:11'],['Estai quietos e vede','Êx 14:13'],['A nuvem entre os campos','Êx 14:19-20'],['Em seco pelo meio do mar','Êx 14:22'],['Creram no Senhor','Êx 14:31']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Pela fé passaram o mar Vermelho, como por terra seca; o que intentando os egípcios, se afogaram.','Hb 11:29'],['Todos foram batizados em Moisés, na nuvem e no mar.','1Co 10:2'],['Se Deus é por nós, quem será contra nós?','Rm 8:31']]},
 promessa:{t:'O Senhor peleja pelo seu povo', ref:'Êx 14:14; Rm 8:31'},
 versiculo:{v:'O Senhor pelejará por vós, e vos calareis', ref:'Êx 14:14'},
 conversa:['O que o povo disse quando viu os egípcios? (Êx 14:11)','O que Moisés respondeu? (Êx 14:13-14)','O que aconteceu com as águas do mar? (Êx 14:21-22,28)'],
 read:'Leiam Êxodo 14 e Romanos 8:31-39. Perguntem: o que fazer quando estamos encurralados?',
 estudo:{
  leitura:'Êxodo 14; Salmo 46; Salmo 106:7-12; 1 Coríntios 10:1-4; Hebreus 11:29',
  interpretar:[
   {q:'Por que Deus levou o povo a um lugar sem saída?',
    ops:['Para ser glorificado em Faraó e mostrar que ele é o Senhor','Para castigar o povo por ter reclamado em Ramessés','Para obrigar o povo a aprender a lutar com espadas'],
    com:'Serei glorificado em Faraó e em todo o seu exército; e saberão os egípcios que eu sou o Senhor (Êx 14:4). Deus pôs o povo numa situação onde só ele poderia salvar, para que a glória fosse só dele.', refs:'Êx 14:1-4,17-18; 2Co 1:8-10'},
   {q:'Moisés disse "estai quietos" e Deus disse "marchem". Isso é contradição?',
    com:'Não. "Estai quietos" quer dizer parar de tentar se salvar com as próprias forças e confiar no livramento de Deus. "Marchem" é obedecer quando Deus abre o caminho. A fé descansa em Deus e anda na direção que ele manda.', refs:'Êx 14:13-15; Sl 46:10; Tg 2:17'},
   {q:'O que Paulo quer dizer com "batizados em Moisés, na nuvem e no mar"?',
    ops:['Que a passagem pelo mar foi uma figura do batismo: passar da escravidão para a vida nova','Que Moisés batizou o povo um por um nas águas do mar antes de seguir para o monte Sinai','Que só quem atravessou o mar com Moisés pode ser chamado de povo de Deus até hoje'],
    com:'Israel passou pelas águas e saiu do outro lado livre, unido a Moisés, o seu libertador (1Co 10:1-2). O batismo cristão mostra a mesma coisa: unidos a Cristo, passamos da morte para a vida nova (Rm 6:3-4).', refs:'1Co 10:1-2; Rm 6:3-4'}
  ],
  comparar:{t:'Deus peleja', passagens:[
    {ref:'Êx 14:14', t:'O Senhor pelejará por vós, e vos calareis.'},
    {ref:'2Cr 20:17', t:'Nesta peleja não tereis que pelejar; parai, estai em pé e vede a salvação do Senhor.'},
    {ref:'Rm 8:31', t:'Se Deus é por nós, quem será contra nós?'}],
   q:'O que essas passagens mostram?',
   com:'Diante de inimigos maiores que eles, Moisés e Josafá ouviram a mesma palavra: parai e vede a salvação do Senhor. Em Cristo, Deus é por nós, e nenhum inimigo pode nos separar do seu amor.'},
  cristo:'Israel estava encurralado, sem nenhuma força para se salvar; Deus pelejou por eles e abriu caminho pelo meio das águas. Na cruz, Cristo pelejou por nós contra o pecado, a morte e o diabo, e venceu sozinho (Cl 2:15). Unidos a ele pelo batismo, passamos da escravidão para a liberdade (Rm 6:3-4). E os inimigos que vimos hoje, nunca mais os tornaremos a ver.',
  aplicar:['Que situação parece um "mar na frente e Faraó atrás" para você? Leve-a a Deus e espere nele.','Depois de esperar em Deus, que passo de obediência ele está mandando você dar ("marchem")?']
 }});

/* ===================== Êx 15:1-21 ===================== */
CAPS.push({...ERA, id:'ex-19', title:'Êxodo 15: o cântico de Moisés e de Miriã', ref:'Êx 15:1-21',
 scenes:[
  {place:'Cantarei ao Senhor', ref:'Êx 15:1-5', bg:'mar', cue:'alianca', flags:{gente:[{...MOI, x:150},...HEB.map((h,i) => ({...h, x:220 + i*55}))]},
   hot:[{n:'cantico',x:300,y:240,label:'O primeiro cântico'}], beats:[
    {nar:'Então, cantou Moisés e os filhos de Israel este cântico ao Senhor:', ref:'Êx 15:1'},
    {who:'Moisés', t:'Cantarei ao Senhor, porque sumamente se exaltou; lançou no mar o cavalo e o seu cavaleiro.', ref:'Êx 15:1'},
    {who:'Moisés', t:'O Senhor é a minha força e o meu cântico; ele me foi por salvação; este é o meu Deus; portanto, lhe farei uma habitação.', ref:'Êx 15:2'},
    {game:'lacuna', w:'cântico', ops:['escudo','castigo']},
    {game:'texto', q:'Segundo o cântico, o que o Senhor é para Moisés?', ops:['A minha força e o meu cântico','Um Deus distante','Um dos deuses do Egito'], ref:'Êx 15:2', tip:'Força para viver e motivo para cantar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Quem é como tu?', ref:'Êx 15:6-18', bg:'mar', cue:'sonho', flags:{gente:[{...MOI, x:150},...HEB.map((h,i) => ({...h, x:220 + i*55}))]},
   hot:[{n:'quem-como-tu',x:200,y:230,label:'Glorificado em santidade'},{n:'habitacao',x:320,y:290,label:'O monte da tua herança'}], beats:[
    {who:'Moisés', t:'Ó Senhor, quem é como tu entre os deuses? Quem é como tu glorificado em santidade, terrível em louvores, operando maravilhas?', ref:'Êx 15:11'},
    {game:'lacuna', w:'santidade', ops:['riqueza','guerra']},
    {who:'Moisés', t:'Tu, com a tua beneficência, guiaste este povo, que salvaste; com a tua força o levaste à habitação da tua santidade.', ref:'Êx 15:13'},
    {nar:'O cântico olha para a frente: os povos de Canaã ouviriam e tremeriam, e Deus plantaria o seu povo no monte da sua herança, no santuário que as suas mãos firmaram.', ref:'Êx 15:14-17'},
    {who:'Moisés', t:'O Senhor reinará eterna e perpetuamente.', ref:'Êx 15:18'},
    {game:'classificar', prompt:'O cântico fala do passado ou do futuro?', cats:['O que Deus fez','O que Deus fará'], ref:'Êx 15:1-18', done:'O cântico começa no mar e termina no santuário e no reino eterno: o livramento é garantia do que Deus ainda fará.', items:[
      {t:'Lançou no mar o cavalo e o seu cavaleiro', c:'O que Deus fez', ref:'Êx 15:1'},
      {t:'Guiaste este povo, que salvaste', c:'O que Deus fez', ref:'Êx 15:13'},
      {t:'Tu os introduzirás e os plantarás no monte', c:'O que Deus fará', ref:'Êx 15:17'},
      {t:'O Senhor reinará eterna e perpetuamente', c:'O que Deus fará', ref:'Êx 15:18'}]},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'O tamboril de Miriã', ref:'Êx 15:19-21', bg:'mar', cue:'alianca', flags:{gente:[{...MIRIA, x:150},{id:'mulher',nm:'Mulher',k:'woman',r:'laB',x:220},{id:'mulher',nm:'Mulher',k:'woman',r:'laD',x:280}]},
   hot:[{n:'miria',x:90,y:260,label:'Miriã, a profetisa'}], beats:[
    {nar:'Então, Miriã, a profetisa, a irmã de Arão, tomou o tamboril na sua mão, e todas as mulheres saíram atrás dela com tamboris e com danças.', ref:'Êx 15:20'},
    {game:'lacuna', w:'tamboril', ops:['cajado','cântaro']},
    {who:'Miriã', t:'Cantai ao Senhor, porque sumamente se exaltou; e lançou no mar o cavalo com o seu cavaleiro.', ref:'Êx 15:21'},
    {game:'quem', ops:['Moisés','Miriã'], ref:'Êx 15', done:'Moisés compôs o cântico e Miriã conduziu as mulheres a responder. O povo inteiro louvou.', items:[
      {t:'O Senhor é a minha força e o meu cântico.', who:'Moisés', ref:'Êx 15:2'},
      {t:'Quem é como tu entre os deuses?', who:'Moisés', ref:'Êx 15:11'},
      {t:'Cantai ao Senhor, porque sumamente se exaltou.', who:'Miriã', ref:'Êx 15:21'}]},
    {game:'ordem', prompt:'Ponha o cântico em ordem.', items:['Cantarei ao Senhor','O Senhor é a minha força','Quem é como tu entre os deuses?','Guiaste este povo que salvaste','O Senhor reinará eternamente','Miriã toma o tamboril'], ref:'Êx 15:1-21', done:'Do mar ao reino eterno, e as mulheres respondendo com danças.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor é a minha força e o meu cântico; ele me foi por salvação', ref:'Êx 15:2'}
  ]}
 ],
 notes:{
  cantico:{tipo:'teo', t:'O primeiro cântico', p:['É o primeiro cântico registrado na Bíblia. Henry diz que é o mais antigo que conhecemos. O povo que gemia no Egito (Êx 2:23) agora canta. A salvação termina em louvor.','O centro do cântico é Deus: cantarei ao Senhor; o Senhor é a minha força e o meu cântico; este é o meu Deus (Êx 15:1-2). Henry observa que houve maravilhas de poder e maravilhas de graça, e que em ambas Deus deve ser humildemente adorado. Isaías e o Salmo 118 repetem estas palavras (Is 12:2; Sl 118:14).'], src:'Êx 2:23; 15:1-2; Sl 118:14; Is 12:2; Matthew Henry, Comentário sobre Êxodo 15.'},
  'quem-como-tu':{tipo:'teo', t:'Glorificado em santidade', p:['Quem é como tu entre os deuses? (Êx 15:11). Os deuses do Egito, o Nilo, o sol, o próprio Faraó, foram humilhados. Nenhum se compara ao Senhor, glorificado em santidade e operando maravilhas.','O nome Miguel (Mi-ka-El) quer dizer "quem é como Deus?". A pergunta atravessa a Bíblia (Sl 89:6-8; Mq 7:18). Miquéias a usa para falar da misericórdia: quem é Deus semelhante a ti, que perdoa a iniquidade?'], src:'Êx 12:12; 15:11; Sl 86:8; 89:6-8; Mq 7:18.'},
  habitacao:{tipo:'teo', t:'O monte da tua herança', p:['O cântico olha adiante: os povos de Filístia, Edom, Moabe e Canaã tremeriam (Êx 15:14-16), e Deus plantaria o seu povo no monte da sua herança, no santuário que as suas mãos estabeleceram (Êx 15:17).','A salvação não terminava no mar. O alvo era Deus morar com o seu povo: primeiro no tabernáculo, depois no templo em Sião. E o fim é o reino: o Senhor reinará eterna e perpetuamente (Êx 15:18).'], src:'Êx 15:13-18; Js 2:9-11; Sl 78:54; 2Sm 7:10; Ap 21:3.'},
  miria:{tipo:'hist', t:'Miriã, a profetisa', p:['Miriã é a primeira mulher chamada profetisa na Bíblia (Êx 15:20). Provavelmente é a irmã que vigiou o cesto de Moisés no Nilo (Êx 2:4). Agora, idosa, conduz as mulheres no louvor.','O tamboril era um pandeiro de mão, de moldura de madeira e couro, tocado em festas e vitórias (Jz 11:34; 1Sm 18:6). Miquéias lembra que Deus enviou adiante de Israel Moisés, Arão e Miriã (Mq 6:4).'], src:'Êx 2:4; 15:20-21; Nm 12:1-15; 26:59; Mq 6:4; 1Sm 18:6.'}
 },
 endTitle:'O Senhor reinará eternamente', endText:'Do outro lado do mar, Moisés e o povo cantaram: o Senhor é a minha força e o meu cântico. Quem é como tu entre os deuses? O cântico lembrou o mar e olhou adiante, para o santuário e o reino eterno de Deus. Miriã, a profetisa, tomou o tamboril, e as mulheres responderam com danças.',
 events:[['Cantarei ao Senhor','Êx 15:1'],['Minha força e meu cântico','Êx 15:2'],['Quem é como tu?','Êx 15:11'],['Guiaste o povo que salvaste','Êx 15:13'],['O Senhor reinará eternamente','Êx 15:18'],['O tamboril de Miriã','Êx 15:20']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E cantavam o cântico de Moisés, servo de Deus, e o cântico do Cordeiro.','Ap 15:3'],['Grandes e maravilhosas são as tuas obras, Senhor, Deus Todo-poderoso!','Ap 15:3'],['Falando entre vós com salmos, e hinos, e cânticos espirituais, cantando e salmodiando ao Senhor no vosso coração.','Ef 5:19']]},
 promessa:{t:'O Senhor reinará eterna e perpetuamente', ref:'Êx 15:18; Ap 11:15'},
 versiculo:{v:'O Senhor é a minha força e o meu cântico; ele me foi por salvação', ref:'Êx 15:2'},
 conversa:['O que o povo fez depois de atravessar o mar? (Êx 15:1)','Que pergunta o cântico faz sobre Deus? (Êx 15:11)','Quem conduziu as mulheres com o tamboril? (Êx 15:20)'],
 read:'Leiam Êxodo 15:1-21 e Apocalipse 15:2-4. Perguntem: o que o cântico de Moisés e o cântico do Cordeiro têm em comum?',
 estudo:{
  leitura:'Êxodo 15:1-21; Salmo 118:14-16; Isaías 12; Miquéias 7:18-20; Apocalipse 15:2-4',
  interpretar:[
   {q:'Qual é o centro do cântico de Moisés?',
    ops:['O próprio Senhor e o que ele fez','A coragem de Israel','A derrota de Faraó como vingança'],
    com:'Cantarei ao Senhor... o Senhor é a minha força e o meu cântico... este é o meu Deus (Êx 15:1-2). O cântico não exalta o povo, nem Moisés, mas Deus. Louvor verdadeiro tem Deus no centro.', refs:'Êx 15:1-3,11; Sl 115:1'},
   {q:'Por que o cântico fala do futuro (Canaã, o santuário, o reino)?',
    com:'Porque o livramento do mar era garantia do resto. O Deus que abriu o mar também levaria o povo à terra e moraria com ele, e reinaria para sempre (Êx 15:13-18). O que Deus fez é penhor do que fará.', refs:'Êx 15:13-18; Fp 1:6'},
   {q:'O que o Apocalipse quer dizer com "o cântico de Moisés e o cântico do Cordeiro"?',
    ops:['Que a vitória final de Cristo é o grande êxodo, celebrado como o do mar','Que no céu se cantará apenas a lei, sem lembrar da obra do Cordeiro na cruz','Que Moisés e o Cordeiro vão disputar qual das duas vitórias foi maior'],
    com:'Os vencedores, junto a um mar de vidro, cantam o cântico de Moisés e do Cordeiro (Ap 15:2-3). O livramento do Egito era uma figura da vitória final de Cristo sobre todos os inimigos.', refs:'Êx 15:1,11; Ap 15:2-4'}
  ],
  comparar:{t:'quem é como tu', passagens:[
    {ref:'Êx 15:11', t:'Ó Senhor, quem é como tu entre os deuses?'},
    {ref:'Mq 7:18', t:'Quem é Deus semelhante a ti, que perdoa a iniquidade?'},
    {ref:'Ap 15:4', t:'Quem te não temerá, ó Senhor, e não magnificará o teu nome? Porque só tu és santo.'}],
   q:'O que essas passagens mostram?',
   com:'Deus é incomparável no poder (o mar), na misericórdia (o perdão) e na santidade. Do Êxodo ao Apocalipse, o povo de Deus faz a mesma pergunta maravilhada.'},
  cristo:'Do outro lado do mar, Israel cantou ao Senhor que os salvou. No Apocalipse, os que venceram cantam o cântico de Moisés e o cântico do Cordeiro (Ap 15:3). Jesus é o Cordeiro que venceu o maior inimigo e nos fez passar da morte para a vida. O Senhor é a nossa força e o nosso cântico, e o reino é dele para sempre (Ap 11:15).',
  aplicar:['Escreva ou cante hoje um "cântico" seu: o que Deus já fez por você?','"O Senhor é a minha força e o meu cântico": em que situação você precisa lembrar disso esta semana?']
 }});

/* ===================== Êx 15:22-27 ===================== */
CAPS.push({...ERA, id:'ex-20', title:'Êxodo 15: Mara, o Senhor que te sara', ref:'Êx 15:22-27',
 scenes:[
  {place:'Águas amargas', ref:'Êx 15:22-24', bg:'deserto', cue:'luto', flags:{agar:false, gente:[{...MOI, x:120},...HEB.map((h,i) => ({...h, x:180 + i*50}))]},
   hot:[{n:'tres-dias',x:300,y:260,label:'Três dias sem água'}], beats:[
    {nar:'Depois Moisés fez partir os israelitas do mar Vermelho, e saíram ao deserto de Sur; e andaram três dias no deserto e não acharam água.', ref:'Êx 15:22'},
    {nar:'Então, chegaram a Mara; mas não puderam beber das águas de Mara, porque eram amargas; por isso, chamou-se o seu nome Mara.', ref:'Êx 15:23'},
    {game:'lacuna', w:'amargas', ops:['doces','salgadas']},
    {who:'O povo', t:'Que havemos de beber?', ref:'Êx 15:24'},
    {game:'texto', q:'Quanto tempo depois do cântico o povo murmurou?', ops:['Três dias','Três anos','Quarenta dias'], ref:'Êx 15:22-24', tip:'Pouco tempo depois de cantar no mar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A árvore nas águas', ref:'Êx 15:25-26', bg:'deserto', cue:'alianca', flags:{agar:false, gente:[{...MOI, x:180}]},
   hot:[{n:'arvore',x:300,y:310,label:'Uma árvore lançada nas águas'},{n:'que-te-sara',x:100,y:210,label:'Eu sou o Senhor que te sara'}], beats:[
    {nar:'E ele clamou ao Senhor, e o Senhor mostrou-lhe uma árvore, que lançou nas águas, e as águas se tornaram doces. Ali lhes deu estatutos e uma ordenação, e ali os provou.', ref:'Êx 15:25'},
    {game:'lacuna', w:'árvore', ops:['pedra','vara']},
    {who:'O Senhor', t:'Se ouvires atento a voz do Senhor, teu Deus, e fizeres o que é reto diante de seus olhos, nenhuma das enfermidades porei sobre ti, que pus sobre o Egito; porque eu sou o Senhor, que te sara.', ref:'Êx 15:26'},
    {game:'texto', q:'Com que nome Deus se apresentou em Mara?', ops:['O Senhor que te sara','O Senhor dos exércitos','O Deus de Faraó'], ref:'Êx 15:26', tip:'Ele tinha acabado de curar as águas.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'Doze fontes e setenta palmeiras', ref:'Êx 15:27', bg:'deserto', cue:'abraao', flags:{agar:false, gente:[...HEB,{...MOI, x:290}]},
   hot:[{n:'elim',x:250,y:300,label:'Elim'}], beats:[
    {nar:'Então, vieram a Elim, e havia ali doze fontes de água e setenta palmeiras; e ali se acamparam junto das águas.', ref:'Êx 15:27'},
    {game:'lacuna', w:'palmeiras', ops:['oliveiras','cidades']},
    {game:'map', map:'exodo', at:'mar', to:'mara', route:['gosen','sucote','mar'], note:'tres-dias', prompt:'Depois do mar, onde o povo achou águas amargas?', tip:'Fica ao sul, três dias pelo deserto de Sur.', ok:'Chegaram a Mara, e as águas eram amargas.', wrong:'Ainda não: o lugar das águas amargas fica um pouco ao sul.', ref:'Êx 15:22-23'},
    {game:'ordem', prompt:'Ponha a jornada em ordem.', items:['Partem do mar Vermelho','Três dias sem água no deserto de Sur','As águas amargas de Mara','A árvore torna as águas doces','Doze fontes em Elim'], ref:'Êx 15:22-27', done:'Do cântico à sede, da sede à cura, da cura ao descanso em Elim.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Porque eu sou o Senhor, que te sara', ref:'Êx 15:26'}
  ]}
 ],
 notes:{
  'tres-dias':{tipo:'hist', t:'Três dias sem água', p:['Do mar o povo entrou no deserto de Sur, uma região seca a leste do Egito (Êx 15:22). Três dias sem água, com crianças e rebanhos, era um perigo real. Quando acharam água, era amarga, imprópria para beber. Por isso o lugar se chamou Mara, "amargo".','Três dias antes, o povo cantava; agora murmurava: que havemos de beber? (Êx 15:24). Henry comenta que, embora Deus possa, por algum tempo, mandar o seu povo acampar junto às águas amargas de Mara, essa não será sempre a sua sorte: não desanimemos nas tribulações.'], src:'Êx 15:22-24; Nm 33:8; Rt 1:20; Matthew Henry, Comentário sobre Êxodo 15.'},
  arvore:{tipo:'teo', t:'Uma árvore lançada nas águas', p:['Moisés clamou, e o Senhor mostrou-lhe uma árvore (Êx 15:25). A cura não veio da árvore em si, mas do Deus que a mostrou. O povo murmurou; Moisés orou.','Henry registra que alguns veem nessa árvore uma figura da cruz de Cristo, que adoça as águas amargas da aflição para os fiéis. E acrescenta a tradição judaica de que a madeira era amarga, mas adoçou as águas: a amargura dos sofrimentos de Cristo muda a natureza dos nossos.'], src:'Êx 15:25; Gl 3:13; 1Pe 2:24; Matthew Henry, Comentário sobre Êxodo 15.'},
  'que-te-sara':{tipo:'teo', t:'Eu sou o Senhor que te sara', p:['Em Mara, Deus revelou um nome: "o Senhor, que te sara" (Êx 15:26). Ele tinha ferido o Egito com pragas e enfermidades; para o seu povo, seria médico. Henry diz: Deus é o grande médico.','A promessa vinha com um chamado: se ouvires atento a voz do Senhor (Êx 15:26). Ali Deus os provou (Êx 15:25). Jesus, o médico que veio para os doentes (Mc 2:17), curou enfermidades e, pelas suas feridas, fomos sarados (1Pe 2:24).'], src:'Êx 15:25-26; Dt 7:15; Sl 103:3; Is 53:5; Mc 2:17; 1Pe 2:24; Matthew Henry, Comentário sobre Êxodo 15.'},
  elim:{tipo:'hist', t:'Elim', p:['Pouco depois de Mara, Deus levou o povo a Elim: doze fontes de água e setenta palmeiras (Êx 15:27). A tradição liga Elim ao uádi Gharandel, um vale com água e palmeiras na costa oeste do Sinai.','Os números chamam atenção: doze, como as tribos; setenta, como os que desceram ao Egito (Êx 1:5) e os anciãos do povo (Êx 24:1). Depois do amargo, Deus deu descanso e fartura junto das águas.'], src:'Êx 1:5; 15:27; 16:1; 24:1; Nm 33:9-10; Sl 23:2.'}
 },
 endTitle:'O Senhor que te sara', endText:'Três dias depois do mar, o povo não achou água; em Mara, a água era amarga, e o povo murmurou. Moisés clamou, e o Senhor mostrou-lhe uma árvore; lançada nas águas, elas ficaram doces. Ali Deus disse: eu sou o Senhor que te sara. Depois, levou o povo a Elim, com doze fontes e setenta palmeiras.',
 events:[['Três dias no deserto de Sur','Êx 15:22'],['As águas amargas de Mara','Êx 15:23'],['Que havemos de beber?','Êx 15:24'],['A árvore nas águas','Êx 15:25'],['O Senhor que te sara','Êx 15:26'],['Doze fontes em Elim','Êx 15:27']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Os sãos não necessitam de médico, mas sim os que estão doentes.','Mc 2:17'],['Levando ele mesmo em seu corpo os nossos pecados sobre o madeiro... pelas suas feridas fostes sarados.','1Pe 2:24'],['Se alguém tem sede, venha a mim e beba.','Jo 7:37']]},
 promessa:{t:'Eu sou o Senhor que te sara', ref:'Êx 15:26; Sl 103:3'},
 versiculo:{v:'Porque eu sou o Senhor, que te sara', ref:'Êx 15:26'},
 conversa:['Por que o lugar se chamou Mara? (Êx 15:23)','O que Moisés fez quando o povo murmurou? (Êx 15:25)','O que o povo encontrou em Elim? (Êx 15:27)'],
 read:'Leiam Êxodo 15:22-27 e 1 Pedro 2:24. Perguntem: como a cruz de Cristo adoça as águas amargas da nossa vida?',
 estudo:{
  leitura:'Êxodo 15:22-27; Salmo 103:1-5; Isaías 53:4-5; João 7:37-39; 1 Pedro 2:24',
  interpretar:[
   {q:'Por que o povo murmurou tão pouco tempo depois de cantar?',
    ops:['Porque esqueceu depressa o que Deus fez e olhou só para o problema','Porque Moisés tinha escondido deles onde ficava a água boa','Porque o cântico tinha sido feito por obrigação, sem alegria nenhuma'],
    com:'Três dias depois do mar, o povo disse: que havemos de beber? (Êx 15:24). O Salmo diz que cedo se esqueceram das suas obras (Sl 106:13). O coração humano esquece rápido o que Deus fez.', refs:'Êx 15:22-24; Sl 106:12-13'},
   {q:'O que Deus quis dizer com "ali os provou" (Êx 15:25)?',
    com:'Mara foi uma prova: o povo confiaria em Deus diante da necessidade? Deus permite a dificuldade para mostrar o que há no coração e ensinar a depender dele (Dt 8:2-3). E deu estatutos: a cura vinha com o chamado a ouvir a sua voz.', refs:'Êx 15:25-26; Dt 8:2-3; Tg 1:2-4'},
   {q:'Por que Deus se apresentou como "o Senhor que te sara"?',
    ops:['Para mostrar que ele é o médico do seu povo, no corpo e na alma','Para prometer que ninguém do povo voltaria a adoecer na vida','Para mandar o povo deixar de usar remédios na viagem'],
    com:'Deus tinha curado as águas amargas e prometeu guardar o povo das enfermidades do Egito (Êx 15:26). Ele cura o corpo e, mais profundamente, o coração. Pelas feridas de Cristo fomos sarados (Is 53:5; 1Pe 2:24).', refs:'Êx 15:26; Sl 103:3; Is 53:5'}
  ],
  comparar:{t:'o madeiro', passagens:[
    {ref:'Êx 15:25', t:'O Senhor mostrou-lhe uma árvore, que lançou nas águas, e as águas se tornaram doces.'},
    {ref:'1Pe 2:24', t:'Levando ele mesmo em seu corpo os nossos pecados sobre o madeiro.'},
    {ref:'Ap 22:2', t:'A árvore da vida... e as folhas da árvore são para a saúde das nações.'}],
   q:'O que essas passagens mostram?',
   com:'Uma árvore adoçou as águas de Mara. Cristo levou os nossos pecados no madeiro, e por isso somos curados. No fim, a árvore da vida dará saúde às nações.'},
  cristo:'Em Mara, uma árvore lançada nas águas tornou doce o que era amargo. Cristo levou os nossos pecados sobre o madeiro (1Pe 2:24), e a cruz adoça as águas amargas da nossa vida. Ele é o Senhor que nos sara: veio como médico para os doentes (Mc 2:17), e pelas suas feridas fomos sarados (Is 53:5). E ele chama: se alguém tem sede, venha a mim e beba (Jo 7:37).',
  aplicar:['Há uma "Mara" na sua vida agora, algo amargo? Em vez de murmurar, clame ao Senhor como Moisés.','Lembre-se de um "Elim" que Deus já lhe deu depois de um tempo difícil e agradeça.']
 }});

})();
