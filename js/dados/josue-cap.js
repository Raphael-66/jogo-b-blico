/* Josué capítulo por capítulo, lote 1: Js 1 – 5. */
window.CAPS = window.CAPS || [];
(function(){
const JOS = {id:'josue', nm:'Josué', r:'laB'}, SAC = {id:'sacerdote', nm:'Sacerdote', r:'laE'};
const RAABE = {id:'raabe', nm:'Raabe', k:'woman', r:'laC'};
const ESP = [{id:'espia',nm:'Espia',r:'laD'},{id:'espia2',nm:'Espia',r:'laA'}];
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200},{id:'hebreus',nm:'Hebreia',k:'woman',r:'laE',x:260}];
const ERA = {era:'terra', eraName:'A terra e os juízes'};

/* ===================== Js 1 ===================== */
CAPS.push({...ERA, id:'js-01', title:'Josué 1: esforça-te e tem bom ânimo', ref:'Js 1',
 scenes:[
  {place:'Moisés, meu servo, é morto', ref:'Js 1:1-5', bg:'jordao', cue:'alianca', flags:{gente:[{...JOS, x:200}]},
   hot:[{n:'servo',x:300,y:240,label:'Depois da morte de Moisés'}], beats:[
    {nar:'E sucedeu, depois da morte de Moisés, servo do Senhor, que o Senhor falou a Josué, filho de Num, servidor de Moisés.', ref:'Js 1:1'},
    {who:'O Senhor', t:'Moisés, meu servo, é morto; levanta-te, pois, agora, passa este Jordão, tu e todo este povo, à terra que eu dou aos filhos de Israel.', ref:'Js 1:2'},
    {game:'lacuna', w:'Jordão', ops:['Nilo','Eufrates']},
    {who:'O Senhor', t:'Como fui com Moisés, assim serei contigo; não te deixarei, nem te desampararei.', ref:'Js 1:5'},
    {game:'texto', q:'O que Deus prometeu a Josué?', ops:['Estar com ele como esteve com Moisés','Que não haveria guerras','Que viveria para sempre'], ref:'Js 1:5', tip:'A mesma presença, um novo líder.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Este livro da lei', ref:'Js 1:6-9', bg:'arraial', cue:'sonho', flags:{gente:[{...JOS, x:200}]},
   hot:[{n:'livro',x:300,y:250,label:'Medita de dia e de noite'}], beats:[
    {who:'O Senhor', t:'Não se aparte da tua boca o livro desta Lei; antes, medita nele dia e noite, para que tenhas cuidado de fazer conforme tudo quanto nele está escrito; porque, então, farás prosperar o teu caminho.', ref:'Js 1:8'},
    {game:'lacuna', w:'medita', ops:['esquece','vende']},
    {who:'O Senhor', t:'Não to mandei eu? Esforça-te e tem bom ânimo; não temas, nem te espantes, porque o Senhor, teu Deus, é contigo, por onde quer que andares.', ref:'Js 1:9'},
    {game:'texto', q:'Qual era o segredo do sucesso de Josué?', ops:['Meditar e cumprir o livro da lei','Ter o maior exército','Conhecer bem a terra'], ref:'Js 1:7-8', tip:'Não à direita nem à esquerda.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Tudo quanto nos ordenaste faremos', ref:'Js 1:10-18', bg:'arraial', cue:'alianca', flags:{gente:[{...JOS, x:130},...HEB.map((h,i) => ({...h, x:210 + i*50}))]},
   hot:[{n:'tres',x:300,y:240,label:'Dentro de três dias'}], beats:[
    {who:'Josué', t:'Passai pelo meio do arraial e ordenai ao povo, dizendo: Provede-vos de comida, porque, dentro de três dias, passareis este Jordão.', ref:'Js 1:11'},
    {game:'lacuna', w:'três', ops:['sete','quarenta']},
    {who:'O povo', t:'Tudo quanto nos ordenaste faremos e aonde quer que nos enviares iremos. Tão somente esforça-te e tem bom ânimo.', ref:'Js 1:16,18'},
    {game:'quem', ops:['O Senhor','Josué','O povo'], ref:'Js 1', done:'Deus animou Josué, Josué animou o povo, e o povo animou Josué com as mesmas palavras.', items:[
      {t:'Como fui com Moisés, assim serei contigo.', who:'O Senhor', ref:'Js 1:5'},
      {t:'Dentro de três dias, passareis este Jordão.', who:'Josué', ref:'Js 1:11'},
      {t:'Tão somente esforça-te e tem bom ânimo.', who:'O povo', ref:'Js 1:18'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Esforça-te e tem bom ânimo; não temas, nem te espantes', ref:'Js 1:9'}
  ]}
 ],
 notes:{
  servo:{tipo:'hist', t:'Depois da morte de Moisés', p:['O livro começa onde Deuteronômio termina: Moisés morreu, e Deus fala a Josué, seu servidor por quarenta anos (Js 1:1; Êx 24:13; 33:11). O povo estava nas campinas de Moabe, do outro lado do Jordão, diante de Jericó.','A terra prometida ia do deserto ao Líbano, do Eufrates ao Mediterrâneo (Js 1:4), como prometido a Abraão (Gn 15:18). O líder mudou; a promessa e a presença não.'], src:'Gn 15:18; Dt 34:5-9; Js 1:1-5.'},
  livro:{tipo:'teo', t:'Medita de dia e de noite', p:['A coragem de Josué não viria de táticas, mas da palavra: não se aparte da tua boca o livro desta lei (Js 1:7-8). "Meditar" em hebraico é murmurar, repetir em voz baixa, até a palavra encher o pensamento.','O Salmo 1 usa a mesma linguagem: bem-aventurado o que medita na lei de dia e de noite (Sl 1:2). Três vezes Deus diz: esforça-te e tem bom ânimo (Js 1:6,7,9).'], src:'Dt 17:18-20; Js 1:6-9; Sl 1:1-3; 119:97.'},
  tres:{tipo:'hist', t:'Dentro de três dias', p:['Josué deu três dias para o povo preparar comida (Js 1:11). Lembrou a Rúben, Gade e meia tribo de Manassés a promessa feita a Moisés: os seus homens passariam armados à frente dos irmãos (Js 1:12-15; Nm 32).','O povo respondeu: como obedecemos a Moisés, obedeceremos a ti; e repetiu a palavra de Deus: esforça-te e tem bom ânimo (Js 1:16-18).'], src:'Nm 32:16-32; Js 1:10-18; 4:12-13.'}
 },
 endTitle:'Esforça-te e tem bom ânimo', endText:'Depois da morte de Moisés, o Senhor falou a Josué: levanta-te e passa o Jordão com todo o povo. Como fui com Moisés, serei contigo; não te deixarei. O segredo seria meditar no livro da lei dia e noite e cumpri-lo, com coragem, porque Deus estaria com ele por onde andasse. Josué mandou o povo se preparar para atravessar em três dias, e o povo prometeu obedecer.',
 events:[['Moisés, meu servo, é morto','Js 1:2'],['Passa este Jordão','Js 1:2'],['Não te deixarei','Js 1:5'],['Medita de dia e de noite','Js 1:8'],['Dentro de três dias','Js 1:11'],['Tudo faremos','Js 1:16']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não te deixarei, nem te desampararei.','Hb 13:5'],['E eis que eu estou convosco todos os dias.','Mt 28:20'],['Toda Escritura divinamente inspirada é proveitosa.','2Tm 3:16']]},
 promessa:{t:'Deus está com o seu povo por onde quer que ande', ref:'Js 1:5,9'},
 versiculo:{v:'Esforça-te e tem bom ânimo; não temas, nem te espantes', ref:'Js 1:9'},
 conversa:['O que Deus prometeu a Josué? (Js 1:5)','O que Josué devia fazer com o livro da lei? (Js 1:8)','O que o povo respondeu? (Js 1:16-18)'],
 read:'Leiam Josué 1:5-9 e Salmo 1. Perguntem: em que versículo vou meditar esta semana?',
 estudo:{
  leitura:'Deuteronômio 31:7-8; Josué 1; Salmo 1; Hebreus 13:5-6',
  interpretar:[
   {q:'Por que Deus repete "esforça-te e tem bom ânimo"?',
    ops:['Porque a tarefa era grande e Josué precisava de coragem vinda de Deus','Porque Josué tinha desobedecido e precisava ser repreendido várias vezes','Porque o povo não ouviu da primeira vez e pediu que ele repetisse'],
    com:'Três vezes Deus diz isso (Js 1:6,7,9), e o povo repete (Js 1:18). A coragem vem de saber que Deus está junto.', refs:'Js 1:6-9,18'},
   {q:'Qual a relação entre a palavra e a coragem?',
    com:'A coragem de Josué não era otimismo, mas obediência: cumprir a lei sem desviar à direita nem à esquerda (Js 1:7-8). Quem anda na palavra anda seguro.', refs:'Js 1:7-8; Sl 119:105'},
   {q:'Por que Rúben, Gade e Manassés tinham de lutar?',
    ops:['Para cumprir o que prometeram a Moisés e ajudar os irmãos','Para merecer a terra que ainda não tinham recebido de Moisés','Para não ficarem com fama de medrosos entre os cananeus'],
    com:'Eles já tinham terra a leste, mas prometeram lutar com os irmãos (Js 1:12-15; Nm 32).', refs:'Nm 32:16-32; Js 1:12-15'}
  ],
  comparar:{t:'não te deixarei', passagens:[
    {ref:'Js 1:5', t:'Como fui com Moisés, assim serei contigo; não te deixarei.'},
    {ref:'Mt 28:20', t:'Eis que eu estou convosco todos os dias.'},
    {ref:'Hb 13:5', t:'Não te deixarei, nem te desampararei.'}],
   q:'O que essas passagens mostram?',
   com:'A presença de Deus prometida a Josué é prometida por Cristo a toda a igreja.'},
  cristo:'Josué, cujo nome é o mesmo de Jesus, levou o povo à terra que Moisés só viu. A lei (Moisés) não podia fazer o povo entrar; Jesus, o verdadeiro Josué, nos leva ao descanso de Deus (Hb 4:8-10). E ele promete o que Deus prometeu a Josué: estou convosco todos os dias (Mt 28:20).',
  aplicar:['Escolha um versículo para meditar de dia e de noite esta semana.','Que "Jordão" você precisa atravessar confiando que Deus vai junto?']
 }});

/* ===================== Js 2 ===================== */
CAPS.push({...ERA, id:'js-02', title:'Josué 2: Raabe e o cordão de escarlata', ref:'Js 2',
 scenes:[
  {place:'Na casa de Raabe', ref:'Js 2:1-7', bg:'jerico', cue:'sonho', flags:{gente:[{...RAABE, x:200},...ESP.map((e,i) => ({...e, x:120 + i*170}))]},
   hot:[{n:'raabe',x:300,y:240,label:'Escondidos no telhado'}], beats:[
    {nar:'Josué enviou dois espias, dizendo: andai e considerai a terra e Jericó. Foram, pois, e entraram na casa de uma mulher prostituta, cujo nome era Raabe, e dormiram ali.', ref:'Js 2:1'},
    {game:'lacuna', w:'Raabe', ops:['Débora','Rute']},
    {nar:'Ela, porém, os tinha feito subir ao telhado e os tinha escondido entre as canas do linho, que pusera em ordem sobre o telhado.', ref:'Js 2:6'},
    {game:'texto', q:'Onde Raabe escondeu os espias?', ops:['No telhado, entre as canas de linho','No poço','No templo'], ref:'Js 2:6', tip:'Os telhados eram planos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor é Deus em cima nos céus', ref:'Js 2:8-14', bg:'jerico', cue:'alianca', flags:{gente:[{...RAABE, x:180},...ESP.map((e,i) => ({...e, x:250 + i*60}))]},
   hot:[{n:'fe',x:300,y:240,label:'Ouvimos o que fez'}], beats:[
    {who:'Raabe', t:'Bem sei que o Senhor vos deu esta terra; porque temos ouvido que o Senhor secou as águas do mar Vermelho diante de vós. Porque o Senhor, vosso Deus, é Deus em cima nos céus e em baixo na terra.', ref:'Js 2:9-11'},
    {game:'lacuna', w:'céus', ops:['mares','montes']},
    {who:'Os espias', t:'A nossa vida responderá pela vossa até ao ponto de morrer, se não denunciardes este nosso negócio.', ref:'Js 2:14'},
    {game:'texto', q:'O que Raabe tinha ouvido sobre o Senhor?', ops:['Que secou o mar Vermelho e venceu Seom e Ogue','Que era um deus pequeno','Nada'], ref:'Js 2:10', tip:'As notícias tinham chegado a Jericó.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O cordão na janela', ref:'Js 2:15-24', bg:'jerico', cue:'alianca', flags:{cordao:true, gente:[{...RAABE, x:200}]},
   hot:[{n:'cordao',x:200,y:200,label:'Escarlata'}], beats:[
    {who:'Os espias', t:'Eis que, vindo nós à terra, atarás este cordão de fio de escarlata à janela por que nos fizeste descer.', ref:'Js 2:18'},
    {game:'lacuna', w:'escarlata', ops:['ouro','linho']},
    {nar:'E ela disse: conforme as vossas palavras, assim seja. E os despediu, e foram-se; e ela atou o cordão de escarlata à janela.', ref:'Js 2:21'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Josué envia dois espias','Eles entram na casa de Raabe','Raabe os esconde no telhado','Ela confessa: o Senhor é Deus','Os espias juram salvá-la','Ela ata o cordão de escarlata','Os espias voltam a Josué'], ref:'Js 2', done:'Uma estrangeira de Jericó creu no Deus de Israel antes da conquista.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor, vosso Deus, é Deus em cima nos céus e em baixo na terra', ref:'Js 2:11'}
  ]}
 ],
 notes:{
  raabe:{tipo:'hist', t:'Escondidos no telhado', p:['Raabe era prostituta e tinha a casa sobre o muro de Jericó (Js 2:1,15), um lugar de passagem onde estranhos não chamavam atenção. Quando o rei mandou buscá-los, ela os escondeu entre as canas de linho que secavam no telhado (Js 2:3-6).','Jericó, num oásis abaixo do nível do mar, era a porta de entrada da terra a partir do Jordão.'], src:'Js 2:1-7; 6:17,25.'},
  fe:{tipo:'teo', t:'Ouvimos o que fez', p:['Jericó inteira tinha ouvido do mar Vermelho e de Seom e Ogue, e o coração deles se derreteu (Js 2:9-11). Mas só Raabe passou do medo à fé: o Senhor vosso Deus é Deus em cima nos céus e em baixo na terra (Js 2:11).','Uma mulher pagã, de má fama, confessou o que muitos israelitas no deserto não creram. Hebreus a põe entre os heróis da fé (Hb 11:31), e Tiago mostra que a sua fé agiu (Tg 2:25).'], src:'Js 2:8-14; Hb 11:31; Tg 2:25.'},
  cordao:{tipo:'teo', t:'Escarlata', p:['O sinal combinado era o cordão vermelho na janela; quem estivesse na casa seria salvo (Js 2:18-19), como o sangue nos umbrais na Páscoa (Êx 12:13).','Raabe foi poupada, morou em Israel (Js 6:25), casou-se com Salmom e foi mãe de Boaz, bisavô de Davi; ela está na genealogia de Jesus (Mt 1:5).'], src:'Êx 12:13,22-23; Js 2:15-21; 6:22-25; Mt 1:5.'}
 },
 endTitle:'O cordão de escarlata', endText:'Josué enviou dois espias a Jericó, e eles entraram na casa de Raabe. Ela os escondeu no telhado e enganou os homens do rei. Contou que Jericó tremia ao ouvir o que o Senhor fez no mar Vermelho e aos reis amorreus, e confessou: o Senhor é Deus nos céus e na terra. Os espias juraram salvar a ela e à sua família, se o cordão de escarlata estivesse na janela.',
 events:[['Dois espias em Jericó','Js 2:1'],['Escondidos no telhado','Js 2:6'],['Nosso coração se derreteu','Js 2:11'],['O Senhor é Deus nos céus e na terra','Js 2:11'],['O cordão de escarlata','Js 2:18'],['Toda a terra está nas nossas mãos','Js 2:24']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Pela fé, Raabe, a meretriz, não pereceu com os incrédulos.','Hb 11:31'],['E Salmom gerou, de Raabe, a Boaz.','Mt 1:5'],['Fomos resgatados... com o precioso sangue de Cristo.','1Pe 1:18-19']]},
 promessa:{t:'Quem crê e se abriga no sinal de Deus é salvo', ref:'Js 2:18-19; 6:25'},
 versiculo:{v:'O Senhor, vosso Deus, é Deus em cima nos céus e em baixo na terra', ref:'Js 2:11'},
 conversa:['Onde Raabe escondeu os espias? (Js 2:6)','O que Raabe confessou? (Js 2:11)','Qual era o sinal combinado? (Js 2:18)'],
 read:'Leiam Josué 2:8-21 e Mateus 1:5. Perguntem: o que a história de Raabe mostra sobre a graça?',
 estudo:{
  leitura:'Êxodo 12:21-23; Josué 2; 6:22-25; Mateus 1:1-6; Hebreus 11:31; Tiago 2:25',
  interpretar:[
   {q:'Por que Raabe creu, se toda Jericó ouviu as mesmas notícias?',
    ops:['Porque transformou o medo em fé no Deus de Israel','Porque foi a única que viu com os próprios olhos o mar se abrir','Porque os espias lhe prometeram ouro e uma casa na cidade'],
    com:'Todos ouviram e se derreteram de medo (Js 2:11). Raabe confessou: o Senhor é Deus (Js 2:11) e agiu.', refs:'Js 2:9-13; Hb 11:31'},
   {q:'O que o cordão de escarlata lembra?',
    com:'O sangue nos umbrais na Páscoa: quem estava dentro da casa marcada era poupado (Êx 12:13; Js 2:19). A salvação vinha pelo sinal combinado, não pelo mérito.', refs:'Êx 12:13,22; Js 2:18-19'},
   {q:'O que aconteceu com Raabe depois?',
    ops:['Foi salva, viveu em Israel e entrou na genealogia de Jesus','Foi salva, mas voltou para os cananeus e morreu sem conhecer a Deus','Foi esquecida pelos espias e morreu quando os muros caíram'],
    com:'Habitou no meio de Israel (Js 6:25) e foi mãe de Boaz (Mt 1:5).', refs:'Js 6:25; Rt 4:21; Mt 1:5'}
  ],
  comparar:{t:'a fé de Raabe', passagens:[
    {ref:'Js 2:11', t:'O Senhor, vosso Deus, é Deus em cima nos céus e em baixo na terra.'},
    {ref:'Hb 11:31', t:'Pela fé, Raabe, a meretriz, não pereceu com os incrédulos.'},
    {ref:'Tg 2:25', t:'Não foi também justificada pelas obras Raabe, a meretriz, quando recolheu os emissários?'}],
   q:'O que essas passagens mostram?',
   com:'Raabe creu e agiu. Hebreus destaca a fé; Tiago, a fé que se mostra nas obras.'},
  cristo:'Raabe, estrangeira e pecadora, foi salva pelo sinal vermelho na janela e entrou na família do Messias (Mt 1:5). Jesus veio da linhagem dela e derramou o seu sangue para salvar pecadores de todas as nações. Quem está "dentro da casa", abrigado nele, não perece.',
  aplicar:['Agradeça porque a graça alcança quem parecia longe demais.','Ore por alguém que você acha "difícil demais" de vir a Deus.']
 }});

/* ===================== Js 3 ===================== */
CAPS.push({...ERA, id:'js-03', title:'Josué 3: a travessia do Jordão', ref:'Js 3',
 scenes:[
  {place:'Seguireis a arca', ref:'Js 3:1-6', bg:'jordao', cue:'sonho', flags:{arca:true, gente:[{...JOS, x:120},{...SAC, x:200},{id:'sacerdote2',nm:'Sacerdote',r:'laD',x:250}]},
   hot:[{n:'distancia',x:300,y:240,label:'Dois mil côvados'}], beats:[
    {who:'Josué', t:'Quando virdes a arca do concerto do Senhor, vosso Deus, e que os sacerdotes levitas a levam, partireis vós também do vosso lugar e a ireis seguindo, para que saibais o caminho pelo qual haveis de ir; porquanto por este caminho nunca passastes antes.', ref:'Js 3:3-4'},
    {game:'lacuna', w:'arca', ops:['nuvem','tenda']},
    {nar:'Santificai-vos, porque amanhã fará o Senhor maravilhas no meio de vós.', ref:'Js 3:5'},
    {game:'texto', q:'Por que o povo devia seguir a arca?', ops:['Porque nunca tinham passado por aquele caminho','Porque a arca era leve','Porque Josué estava cansado'], ref:'Js 3:4', tip:'Deus ia à frente num caminho novo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os pés dos sacerdotes', ref:'Js 3:7-13', bg:'jordao', cue:'alianca', flags:{arca:true, gente:[{...JOS, x:140},{...SAC, x:230}]},
   hot:[{n:'pes',x:300,y:270,label:'Na borda das águas'}], beats:[
    {who:'O Senhor', t:'Este dia começarei a engrandecer-te perante os olhos de todo o Israel, para que saibam que, assim como fui com Moisés, assim serei contigo.', ref:'Js 3:7'},
    {who:'Josué', t:'Porque há de acontecer que, assim que as plantas dos pés dos sacerdotes que levam a arca do Senhor repousarem nas águas do Jordão, se separarão as águas do Jordão.', ref:'Js 3:13'},
    {game:'lacuna', w:'pés', ops:['mãos','olhos']},
    {game:'texto', q:'Quando as águas se separariam?', ops:['Quando os pés dos sacerdotes tocassem a água','Antes de chegarem ao rio','Depois de uma oração longa'], ref:'Js 3:13', tip:'Primeiro o passo de fé.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Em seco', ref:'Js 3:14-17', bg:'jordao', cue:'abraao', flags:{seco:true, arca:true, gente:[{...SAC, x:200},...HEB.slice(0,2).map((h,i) => ({...h, x:110 + i*180}))]},
   hot:[{n:'cheia',x:300,y:240,label:'No tempo da sega'}], beats:[
    {nar:'O Jordão transbordava sobre todas as suas ribanceiras, todos os dias da sega. Mas pararam-se as águas que vinham de cima; levantaram-se num montão, mui longe, junto da cidade de Adã.', ref:'Js 3:15-16'},
    {game:'lacuna', w:'montão', ops:['vale','lago']},
    {nar:'Porém os sacerdotes que levavam a arca pararam firmes em seco no meio do Jordão, e todo o Israel passou a pé enxuto.', ref:'Js 3:17'},
    {game:'ordem', prompt:'Ponha a travessia em ordem.', items:['O povo se santifica','A arca vai à frente','Os pés dos sacerdotes tocam a água','As águas param num montão em Adã','Os sacerdotes ficam firmes no meio','Todo o Israel passa em seco'], ref:'Js 3', done:'Como no mar Vermelho, Deus abriu caminho; agora, para entrar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Santificai-vos, porque amanhã fará o Senhor maravilhas no meio de vós', ref:'Js 3:5'}
  ]}
 ],
 notes:{
  distancia:{tipo:'teo', t:'Dois mil côvados', p:['O povo devia seguir a arca a cerca de dois mil côvados (quase um quilômetro), sem se aproximar (Js 3:4). A distância lembrava a santidade de Deus e permitia que todos vissem a arca à frente.','Henry diz que Jesus, figurado pela arca, foi adiante e atravessou o rio quando ele mais inundava a terra. Por esse caminho nunca passastes (Js 3:4): Deus guia em caminhos novos.'], src:'Js 3:1-6; Hb 6:19-20; Matthew Henry, Comentário sobre Josué 3.'},
  pes:{tipo:'teo', t:'Na borda das águas', p:['O milagre começaria quando os sacerdotes pusessem os pés na água (Js 3:13,15). Eles tiveram de dar o passo antes de ver o caminho aberto.','Deus disse que nesse dia começaria a engrandecer Josué diante do povo (Js 3:7), como fez com Moisés no mar (Êx 14:31).'], src:'Êx 14:21-31; Js 3:7-13; 4:14.'},
  cheia:{tipo:'hist', t:'No tempo da sega', p:['Era a primavera, tempo da colheita, quando o Jordão transbordava com o degelo do monte Hermom (Js 3:15). As águas pararam num montão junto à cidade de Adã, a uns 25 km ao norte.','Houve registros, em 1267 e 1927, de desmoronamentos de barrancos perto de Adã (Tell ed-Damiyeh) que represaram o Jordão por horas. Se Deus usou um meio assim, o tempo exato, no momento dos pés na água, continua sendo milagre.'], src:'Js 3:14-17; 4:18-19; Sl 114:3-5.'}
 },
 endTitle:'A pé enxuto', endText:'Josué mandou o povo se santificar e seguir a arca de longe, porque iam por um caminho nunca antes percorrido. Deus disse que começaria a engrandecer Josué diante de Israel. Quando os pés dos sacerdotes que levavam a arca tocaram o Jordão cheio, as águas pararam num montão junto à cidade de Adã. Os sacerdotes ficaram firmes no meio do rio, e todo Israel passou em seco.',
 events:[['Seguireis a arca','Js 3:3'],['Por este caminho nunca passastes','Js 3:4'],['Santificai-vos','Js 3:5'],['Começarei a engrandecer-te','Js 3:7'],['Os pés na água','Js 3:15'],['Todo o Israel passou em seco','Js 3:17']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Onde Jesus, nosso precursor, entrou por nós.','Hb 6:20'],['Eu sou o caminho, e a verdade, e a vida.','Jo 14:6'],['E todos foram batizados em Moisés, na nuvem e no mar.','1Co 10:2']]},
 promessa:{t:'Deus abre caminho quando o seu povo segue a sua presença', ref:'Js 3:4,13'},
 versiculo:{v:'Santificai-vos, porque amanhã fará o Senhor maravilhas no meio de vós', ref:'Js 3:5'},
 conversa:['Por que seguir a arca? (Js 3:4)','Quando as águas se separaram? (Js 3:13,15)','Em que época do ano foi a travessia? (Js 3:15)'],
 read:'Leiam Josué 3:5-17 e Hebreus 6:19-20. Perguntem: que passo de fé Deus está pedindo antes de abrir o caminho?',
 estudo:{
  leitura:'Êxodo 14:21-31; Josué 3; Salmo 114; Hebreus 6:17-20',
  interpretar:[
   {q:'Por que guardar distância da arca?',
    ops:['Para respeitar a santidade de Deus e todos verem o caminho','Para evitar que a água do rio respingasse na arca do Senhor','Para que o povo não ouvisse o que os sacerdotes diziam ali'],
    com:'Haja distância entre vós e ela... para que saibais o caminho (Js 3:4).', refs:'Js 3:3-4; 2Sm 6:6-7'},
   {q:'O que a cheia do Jordão acrescenta ao milagre?',
    com:'O rio estava no ponto mais alto do ano (Js 3:15). Deus escolheu o momento em que atravessar era impossível, para que ninguém duvidasse de quem abriu o caminho.', refs:'Js 3:15-17; 4:23-24'},
   {q:'Qual a semelhança com o mar Vermelho?',
    ops:['Deus abriu as águas e confirmou o líder diante do povo','Deus afogou o exército inimigo e deu ao povo as suas armas e carros','Deus mandou um vento forte soprar durante toda a noite sobre o rio'],
    com:'Assim como fui com Moisés, assim serei contigo (Js 3:7). O mar marcou a saída; o Jordão, a entrada (Js 4:23).', refs:'Js 3:7; 4:23; Sl 114:3'}
  ],
  comparar:{t:'as águas abertas', passagens:[
    {ref:'Êx 14:22', t:'E os filhos de Israel entraram pelo meio do mar em seco.'},
    {ref:'Js 3:17', t:'Todo o Israel passou a pé enxuto.'},
    {ref:'Sl 114:3', t:'O mar viu isto e fugiu; o Jordão voltou atrás.'}],
   q:'O que essas passagens mostram?',
   com:'Deus abriu as águas na saída e na entrada: do começo ao fim, a salvação é obra dele.'},
  cristo:'A arca foi à frente, entrou primeiro nas águas e ficou no meio até todos passarem. Henry vê aí Jesus, que foi adiante e atravessou o rio da morte quando estava mais cheio. Ele é o nosso precursor, que entrou por nós além do véu (Hb 6:20), e por ele passamos para a terra da promessa.',
  aplicar:['Que passo de obediência você precisa dar antes de ver o caminho aberto?','"Santificai-vos": o que precisa ser preparado no seu coração hoje?']
 }});

/* ===================== Js 4 ===================== */
CAPS.push({...ERA, id:'js-04', title:'Josué 4: as doze pedras de Gilgal', ref:'Js 4',
 scenes:[
  {place:'Doze pedras do meio do rio', ref:'Js 4:1-9', bg:'jordao', cue:'alianca', flags:{seco:true, arca:true, pedras:true, gente:[{...JOS, x:120},{id:'homem',nm:'Homem de uma tribo',r:'laD',x:220}]},
   hot:[{n:'pedras',x:300,y:270,label:'Uma por tribo'}], beats:[
    {who:'O Senhor', t:'Tomai do meio do Jordão, do lugar onde estavam firmes os pés dos sacerdotes, doze pedras, e levai-as convosco ao alojamento em que haveis de passar esta noite.', ref:'Js 4:3'},
    {game:'lacuna', w:'doze', ops:['sete','cinco']},
    {game:'texto', q:'De onde vieram as pedras do memorial?', ops:['Do meio do Jordão, onde os sacerdotes estavam','Do monte Nebo','Das ruínas de Jericó'], ref:'Js 4:3', tip:'Do fundo do rio que secou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Quando vossos filhos perguntarem', ref:'Js 4:19-24', bg:'tendas', cue:'sonho', flags:{gente:[{id:'pai',nm:'Pai',r:'laD',x:160},{id:'filho',nm:'Filho',s:.7,b:false,r:'laC',x:230}]},
   hot:[{n:'filhos',x:300,y:250,label:'Que significam estas pedras?'}], beats:[
    {who:'Josué', t:'Quando no futuro vossos filhos perguntarem a seus pais, dizendo: que significam estas pedras?, fareis saber a vossos filhos, dizendo: Israel passou em seco este Jordão.', ref:'Js 4:21-22'},
    {game:'lacuna', w:'pedras', ops:['tendas','cidades']},
    {nar:'Para que todos os povos da terra conheçam a mão do Senhor, que é forte, para que temais ao Senhor, vosso Deus, todos os dias.', ref:'Js 4:24'},
    {game:'texto', q:'Para que serviam as pedras?', ops:['Para que os filhos perguntassem e todos conhecessem a mão do Senhor','Para construir um muro','Para marcar o caminho de volta'], ref:'Js 4:21-24', tip:'Um memorial que puxa conversa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Gilgal', ref:'Js 4:10-20', bg:'arraial', cue:'abraao', flags:{gente:[{...JOS, x:150},...HEB.slice(0,2).map((h,i) => ({...h, x:240 + i*60}))]},
   hot:[{n:'gilgal',x:300,y:240,label:'Dia dez do primeiro mês'}], beats:[
    {nar:'Subiu, pois, o povo do Jordão no dia dez do mês primeiro; e alojaram-se em Gilgal, da banda oriental de Jericó. E as doze pedras que tinham tomado do Jordão levantou Josué em Gilgal.', ref:'Js 4:19-20'},
    {game:'lacuna', w:'Gilgal', ops:['Betel','Siló']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Doze homens tiram pedras do meio do rio','Josué põe doze pedras no meio do Jordão','Os sacerdotes saem com a arca','As águas voltam ao lugar','O povo acampa em Gilgal','Josué levanta as doze pedras'], ref:'Js 4', done:'Dois memoriais: um escondido no rio, outro visível em Gilgal.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Para que todos os povos da terra conheçam a mão do Senhor, que é forte', ref:'Js 4:24'}
  ]}
 ],
 notes:{
  pedras:{tipo:'teo', t:'Uma por tribo', p:['Doze homens, um de cada tribo, tiraram doze pedras do lugar onde os sacerdotes estavam firmes no leito do rio (Js 4:2-8). Josué ergueu ainda outras doze no próprio Jordão (Js 4:9).','Henry observa que foi Deus quem deu ordem para preparar esse memorial. Cada tribo carregou a sua pedra: todos tinham passado, e todos deviam lembrar.'], src:'Js 4:1-9; Matthew Henry, Comentário sobre Josué 4.'},
  filhos:{tipo:'teo', t:'Que significam estas pedras?', p:['O memorial foi feito para provocar perguntas: quando vossos filhos perguntarem (Js 4:6,21). A resposta seria contar o que Deus fez (Js 4:22-23), como na Páscoa (Êx 12:26-27).','O objetivo era duplo: que os povos conhecessem a mão forte do Senhor, e que Israel temesse a Deus todos os dias (Js 4:24). Henry pergunta: não levantaremos uma coluna ao nosso Deus, que nos tirou de perigos e aflições de modo tão maravilhoso?'], src:'Êx 12:26-27; Dt 6:20-25; Js 4:6-7,21-24; Matthew Henry, Comentário sobre Josué 4.'},
  gilgal:{tipo:'hist', t:'Dia dez do primeiro mês', p:['O povo atravessou no dia dez do primeiro mês (Js 4:19), o mesmo dia em que, quarenta anos antes, se escolhia o cordeiro da Páscoa (Êx 12:3). Acamparam em Gilgal, perto de Jericó, que seria a base da conquista.','Gilgal virou lugar de memória: ali Samuel julgava e Saul foi feito rei (1Sm 7:16; 11:15).'], src:'Êx 12:2-3; Js 4:19-20; 5:9-10; 1Sm 7:16; 11:14-15.'}
 },
 endTitle:'As doze pedras', endText:'Deus mandou que doze homens, um de cada tribo, tirassem doze pedras do meio do Jordão, onde os sacerdotes estavam firmes. Quando os sacerdotes saíram com a arca, as águas voltaram ao lugar. No dia dez do primeiro mês, o povo acampou em Gilgal, e Josué levantou ali as pedras, para que, quando os filhos perguntassem, os pais contassem que Israel passou o Jordão em seco e todos conhecessem a mão forte do Senhor.',
 events:[['Doze pedras do meio do rio','Js 4:3'],['Uma pedra por tribo','Js 4:5'],['As águas voltam','Js 4:18'],['Dia dez do primeiro mês','Js 4:19'],['As pedras em Gilgal','Js 4:20'],['Que significam estas pedras?','Js 4:21']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Fazei isto em memória de mim.','Lc 22:19'],['Vós também, como pedras vivas, sois edificados casa espiritual.','1Pe 2:5'],['Lembra-te de que Jesus Cristo... ressuscitou dos mortos.','2Tm 2:8']]},
 promessa:{t:'Deus quer que as gerações conheçam a sua mão forte', ref:'Js 4:24'},
 versiculo:{v:'Para que todos os povos da terra conheçam a mão do Senhor, que é forte', ref:'Js 4:24'},
 conversa:['De onde vieram as pedras? (Js 4:3)','O que os pais deviam responder aos filhos? (Js 4:22)','Onde o povo acampou? (Js 4:19)'],
 read:'Leiam Josué 4:19-24. Depois, cada um conte um "memorial" de algo que Deus fez na família.',
 estudo:{
  leitura:'Êxodo 12:24-27; Josué 4; Salmo 78:1-7; Lucas 22:19-20; 1 Pedro 2:4-5',
  interpretar:[
   {q:'Por que uma pedra por tribo?',
    ops:['Porque todas as tribos passaram e todas deviam lembrar','Porque eram precisas doze pedras para fazer uma ponte','Porque cada tribo queria mostrar que era a mais forte'],
    com:'Um homem de cada tribo (Js 4:2,4). O milagre era de todo o povo.', refs:'Js 4:1-8'},
   {q:'Qual o papel das perguntas dos filhos?',
    com:'O memorial servia para abrir a conversa e passar a fé adiante (Js 4:6-7,21-22). A memória de Deus se ensina em família.', refs:'Js 4:6-7,21-24; Sl 78:4-7'},
   {q:'O que liga Josué 4:19 à Páscoa?',
    ops:['O dia dez do primeiro mês, quando se escolhia o cordeiro','O dia catorze do sétimo mês, quando soavam as trombetas do templo','O dia primeiro do ano, quando os pães sem fermento eram assados'],
    com:'No dia dez se separava o cordeiro (Êx 12:3); quatro dias depois Israel celebrou a Páscoa em Gilgal (Js 5:10).', refs:'Êx 12:3; Js 4:19; 5:10'}
  ],
  comparar:{t:'memoriais', passagens:[
    {ref:'Js 4:7', t:'Estas pedras serão para sempre por memorial aos filhos de Israel.'},
    {ref:'Lc 22:19', t:'Fazei isto em memória de mim.'},
    {ref:'1Pe 2:5', t:'Vós também, como pedras vivas, sois edificados casa espiritual.'}],
   q:'O que essas passagens mostram?',
   com:'Israel tinha pedras de memória; a igreja tem a Ceia e é ela mesma feita de pedras vivas.'},
  cristo:'As pedras tiradas do lugar da morte (o fundo do rio) viraram memorial de vida. Cristo desceu às águas da morte e saiu vitorioso; na Ceia, lembramos o que ele fez (Lc 22:19). Unidos a ele, somos pedras vivas de uma casa espiritual (1Pe 2:5).',
  aplicar:['Crie um "memorial" (um objeto, uma anotação) de algo que Deus fez por você.','Responda à pergunta de um filho ou amigo contando uma obra de Deus.']
 }});

/* ===================== Js 5:1-12 ===================== */
CAPS.push({...ERA, id:'js-05', title:'Josué 5: a circuncisão e o fim do maná', ref:'Js 5:1-12',
 scenes:[
  {place:'Facas de pederneira', ref:'Js 5:1-7', bg:'arraial', cue:'luto', flags:{gente:[{...JOS, x:150},...HEB.slice(0,2).map((h,i) => ({...h, x:240 + i*60}))]},
   hot:[{n:'circuncisao',x:300,y:240,label:'A segunda vez'}], beats:[
    {who:'O Senhor', t:'Faze facas de pederneira e torna a circuncidar segunda vez aos filhos de Israel.', ref:'Js 5:2'},
    {game:'lacuna', w:'pederneira', ops:['ouro','bronze']},
    {nar:'Todo o povo que nascera no deserto, pelo caminho, depois de terem saído do Egito, não fora circuncidado.', ref:'Js 5:5'},
    {game:'texto', q:'Por que a nova geração não era circuncidada?', ops:['Porque nasceu no deserto, durante os quarenta anos','Porque eram estrangeiros','Porque Moisés proibiu'], ref:'Js 5:5-7', tip:'O sinal da aliança tinha ficado de lado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O opróbrio do Egito', ref:'Js 5:8-10', bg:'arraial', cue:'alianca', flags:{noite:true, gente:HEB.map((h,i) => ({...h, x:130 + i*70}))},
   hot:[{n:'gilgal',x:300,y:240,label:'Rolei de vós'}], beats:[
    {who:'O Senhor', t:'Hoje, revolvi de sobre vós o opróbrio do Egito; pelo que o nome daquele lugar se chamou Gilgal, até ao dia de hoje.', ref:'Js 5:9'},
    {game:'lacuna', w:'opróbrio', ops:['ouro','muro']},
    {nar:'Estando, pois, os filhos de Israel alojados em Gilgal, celebraram a Páscoa no dia catorze do mês, à tarde, nas campinas de Jericó.', ref:'Js 5:10'},
    {game:'texto', q:'O que significa o nome Gilgal?', ops:['Rolar: Deus rolou o opróbrio do Egito','Muralha','Água viva'], ref:'Js 5:9', tip:'Um jogo de palavras com "revolvi".'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O fruto da terra', ref:'Js 5:11-12', bg:'cevada', cue:'abraao', flags:{gente:HEB.map((h,i) => ({...h, x:130 + i*70}))},
   hot:[{n:'mana',x:300,y:260,label:'Cessou o maná'}], beats:[
    {nar:'E comeram do trigo da terra, do ano antecedente, ao outro dia depois da Páscoa, pães asmos e espigas tostadas.', ref:'Js 5:11'},
    {nar:'E cessou o maná no dia seguinte, depois que comeram do trigo da terra; e os filhos de Israel não tiveram mais maná.', ref:'Js 5:12'},
    {game:'lacuna', w:'maná', ops:['mel','vinho']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['O Jordão é atravessado','A nova geração é circuncidada','Deus rola o opróbrio do Egito','A Páscoa é celebrada em Gilgal','O povo come do trigo da terra','O maná cessa'], ref:'Js 5:1-12', done:'Antes de lutar, Israel renovou a aliança e celebrou a redenção. E o pão do deserto deu lugar ao fruto da promessa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Hoje, revolvi de sobre vós o opróbrio do Egito', ref:'Js 5:9'}
  ]}
 ],
 notes:{
  circuncisao:{tipo:'teo', t:'A segunda vez', p:['A geração que saiu do Egito era circuncidada, mas os filhos nascidos no deserto não (Js 5:4-7). Antes da primeira batalha, Deus mandou circuncidá-los: o sinal da aliança com Abraão (Gn 17:10-11).','Do ponto de vista militar, era loucura: todos os homens ficariam doloridos e indefesos por dias, à vista de Jericó (Js 5:8; compare Gn 34:25). Mas a aliança vinha antes da guerra.'], src:'Gn 17:9-14; 34:25; Js 5:1-8; Rm 2:28-29; Cl 2:11.'},
  gilgal:{tipo:'teo', t:'Rolei de vós', p:['"Hoje rolei de vós o opróbrio do Egito" (Js 5:9): o nome Gilgal soa como "rolar". Henry diz que a circuncisão rolou para longe a vergonha do Egito. Eles não eram mais escravos nem um povo sem sinal de aliança.','Logo depois, celebraram a Páscoa no dia catorze, nas campinas de Jericó (Js 5:10): a primeira Páscoa na terra prometida.'], src:'Êx 12:6; Js 5:8-10; Matthew Henry, Comentário sobre Josué 5.'},
  mana:{tipo:'teo', t:'Cessou o maná', p:['No dia seguinte à Páscoa, comeram do trigo da terra, e o maná cessou (Js 5:11-12). Henry observa: assim como veio quando precisavam, durou enquanto precisaram.','Quarenta anos de pão do céu, sem falhar um dia (Êx 16:35). Agora Deus os sustentaria pela terra. Jesus é o verdadeiro pão do céu, que não cessa (Jo 6:32-35).'], src:'Êx 16:35; Js 5:11-12; Jo 6:31-35; Matthew Henry, Comentário sobre Josué 5.'}
 },
 endTitle:'O opróbrio rolado', endText:'Os reis de Canaã tremeram ao saber da travessia. Deus mandou circuncidar a nova geração, nascida no deserto, com facas de pederneira. Disse: hoje rolei de vós o opróbrio do Egito, e o lugar se chamou Gilgal. Ali celebraram a Páscoa, a primeira na terra. No dia seguinte comeram do trigo da terra, e o maná cessou depois de quarenta anos.',
 events:[['Os reis de Canaã se derretem','Js 5:1'],['Facas de pederneira','Js 5:2'],['A geração do deserto circuncidada','Js 5:5'],['O opróbrio rolado: Gilgal','Js 5:9'],['A Páscoa nas campinas de Jericó','Js 5:10'],['Cessou o maná','Js 5:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['No qual também estais circuncidados com a circuncisão não feita por mão.','Cl 2:11'],['Porque Cristo, nossa Páscoa, foi sacrificado por nós.','1Co 5:7'],['Eu sou o pão vivo que desceu do céu.','Jo 6:51']]},
 promessa:{t:'Deus sustenta enquanto for preciso e depois dá o fruto da promessa', ref:'Js 5:12'},
 versiculo:{v:'Hoje, revolvi de sobre vós o opróbrio do Egito', ref:'Js 5:9'},
 conversa:['Por que circuncidar o povo de novo? (Js 5:5-7)','O que significa Gilgal? (Js 5:9)','Quando o maná cessou? (Js 5:12)'],
 read:'Leiam Josué 5:2-12 e Colossenses 2:11-14. Perguntem: que "opróbrio" Cristo rolou de mim?',
 estudo:{
  leitura:'Gênesis 17:9-14; Josué 5:1-12; João 6:31-35; 1 Coríntios 5:7-8; Colossenses 2:11-14',
  interpretar:[
   {q:'Por que circuncidar os homens antes da guerra?',
    ops:['Porque a aliança com Deus vinha antes da conquista','Porque os cananeus também faziam isso antes das batalhas','Porque os soldados precisavam de alguns dias de descanso'],
    com:'Antes de pegar em armas, o povo precisava levar o sinal da aliança (Js 5:2-8). A vitória viria de Deus, não da força.', refs:'Gn 17:10-11; Js 5:2-8'},
   {q:'O que era o "opróbrio do Egito"?',
    com:'A vergonha de escravos, e talvez a zombaria de que Deus não os levaria à terra (Êx 32:12). Com a aliança renovada na terra, isso foi "rolado" (Js 5:9).', refs:'Êx 32:12; Nm 14:13-16; Js 5:9'},
   {q:'Por que o maná cessou naquele momento?',
    ops:['Porque já podiam comer o fruto da terra','Porque o povo reclamou do gosto mais uma vez','Porque Moisés já não estava ali para pedir'],
    com:'Comeram do trigo da terra, e cessou o maná no dia seguinte (Js 5:11-12). Deus supriu exatamente pelo tempo necessário.', refs:'Êx 16:35; Js 5:11-12'}
  ],
  comparar:{t:'a circuncisão', passagens:[
    {ref:'Js 5:9', t:'Hoje, revolvi de sobre vós o opróbrio do Egito.'},
    {ref:'Rm 2:29', t:'A circuncisão é a do coração, no espírito.'},
    {ref:'Cl 2:11', t:'Estais circuncidados com a circuncisão não feita por mão... a circuncisão de Cristo.'}],
   q:'O que essas passagens mostram?',
   com:'O sinal na carne apontava para o coração; em Cristo, Deus faz a circuncisão que mãos não fazem.'},
  cristo:'Em Gilgal, Israel recebeu o sinal da aliança, celebrou a Páscoa e comeu o fruto da terra. Em Cristo fomos circuncidados no coração (Cl 2:11), ele é a nossa Páscoa (1Co 5:7) e o pão vivo que nunca cessa (Jo 6:51). A vergonha antiga foi rolada para longe na cruz.',
  aplicar:['Que vergonha do passado você precisa deixar Cristo "rolar" para longe?','Agradeça por uma provisão de Deus que durou exatamente o tempo necessário.']
 }});

/* ===================== Js 5:13-15 ===================== */
CAPS.push({...ERA, id:'js-06', title:'Josué 5: o Príncipe do exército do Senhor', ref:'Js 5:13-15',
 scenes:[
  {place:'Junto a Jericó', ref:'Js 5:13', bg:'jerico', cue:'sonho', flags:{gente:[{...JOS, x:140},{id:'principe',nm:'Príncipe do exército',r:'laA',x:260}]},
   hot:[{n:'espada',x:300,y:240,label:'A espada desembainhada'}], beats:[
    {nar:'E sucedeu que, estando Josué ao pé de Jericó, levantou os seus olhos e olhou; e eis que se pôs em pé diante dele um homem que tinha na mão uma espada nua.', ref:'Js 5:13'},
    {game:'lacuna', w:'espada', ops:['vara','lâmpada']},
    {who:'Josué', t:'És tu dos nossos ou dos nossos inimigos?', ref:'Js 5:13'},
    {game:'texto', q:'O que Josué perguntou ao homem?', ops:['Se era do lado de Israel ou dos inimigos','O seu nome','Onde ficava Jericó'], ref:'Js 5:13', tip:'Uma pergunta de soldado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não; mas venho agora', ref:'Js 5:14', bg:'jerico', cue:'alianca', flags:{gente:[{...JOS, x:150},{id:'principe',nm:'Príncipe do exército',r:'laA',x:250}]},
   hot:[{n:'principe',x:300,y:240,label:'Nem de um lado, nem de outro'}], beats:[
    {who:'O Príncipe do exército do Senhor', t:'Não, mas venho agora como Príncipe do exército do Senhor.', ref:'Js 5:14'},
    {game:'lacuna', w:'Príncipe', ops:['servo','espia']},
    {nar:'Então, Josué se prostrou sobre o seu rosto na terra, e o adorou, e disse-lhe: que diz meu senhor ao seu servo?', ref:'Js 5:14'},
    {game:'texto', q:'Como Josué reagiu?', ops:['Prostrou-se, adorou e perguntou o que o seu senhor ordenava','Atacou com a espada','Fugiu para Gilgal'], ref:'Js 5:14', tip:'O comandante virou servo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Descalça os sapatos', ref:'Js 5:15', bg:'jerico', cue:'alianca', flags:{gente:[{...JOS, x:170},{id:'principe',nm:'Príncipe do exército',r:'laA',x:260}]},
   hot:[{n:'santo',x:300,y:240,label:'Lugar santo'}], beats:[
    {who:'O Príncipe do exército do Senhor', t:'Descalça os sapatos de teus pés, porque o lugar em que estás é santo.', ref:'Js 5:15'},
    {game:'lacuna', w:'santo', ops:['seco','perigoso']},
    {nar:'E fez Josué assim.', ref:'Js 5:15'},
    {game:'quem', ops:['Josué','O Príncipe do exército do Senhor'], ref:'Js 5:13-15', done:'Josué queria saber de que lado o Príncipe estava; aprendeu que a pergunta era de que lado ele mesmo estava.', items:[
      {t:'És tu dos nossos ou dos nossos inimigos?', who:'Josué', ref:'Js 5:13'},
      {t:'Venho agora como Príncipe do exército do Senhor.', who:'O Príncipe do exército do Senhor', ref:'Js 5:14'},
      {t:'Descalça os sapatos de teus pés.', who:'O Príncipe do exército do Senhor', ref:'Js 5:15'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Descalça os sapatos de teus pés, porque o lugar em que estás é santo', ref:'Js 5:15'}
  ]}
 ],
 notes:{
  espada:{tipo:'hist', t:'A espada desembainhada', p:['Na véspera da batalha, Josué estava perto de Jericó, talvez examinando as muralhas, quando viu um homem com a espada desembainhada (Js 5:13).','A pergunta de Josué era natural: aliado ou inimigo? Henry observa que Cristo tinha a espada desembainhada, o que animou Josué a levar a guerra adiante com vigor.'], src:'Nm 22:23,31; Js 5:13; 1Cr 21:16; Matthew Henry, Comentário sobre Josué 5.'},
  principe:{tipo:'teo', t:'Nem de um lado, nem de outro', p:['A resposta foi "não": ele não tinha vindo tomar partido, mas comandar. É o Príncipe do exército do Senhor, o chefe dos exércitos celestes (Js 5:14).','Josué se prostrou e o adorou, e ele aceitou a adoração (Js 5:14). Anjos recusam ser adorados (Ap 19:10; 22:8-9). Por isso muitos intérpretes, desde os pais da igreja, veem aqui uma aparição do Filho de Deus antes da encarnação.'], src:'Js 5:14; Dn 10:5-6; Ap 19:10-16; 22:8-9.'},
  santo:{tipo:'teo', t:'Lugar santo', p:['"Descalça os sapatos": as mesmas palavras ditas a Moisés na sarça (Êx 3:5; Js 5:15). Josué recebeu a confirmação de que Deus estava com ele como esteve com Moisés.','O chão perto de Jericó, cidade cananeia, ficou santo pela presença de Deus. A conquista seria guerra santa, comandada por ele, não por Josué.'], src:'Êx 3:5; Js 1:5; 5:15; 6:2.'}
 },
 endTitle:'O Príncipe do exército', endText:'Perto de Jericó, Josué viu um homem com a espada desembainhada e perguntou: és dos nossos ou dos inimigos? Ele respondeu: não; venho como Príncipe do exército do Senhor. Josué se prostrou, adorou e perguntou o que o seu senhor mandava. A resposta foi a mesma dada a Moisés na sarça: descalça os sapatos, porque o lugar onde estás é santo. E Josué obedeceu.',
 events:[['Ao pé de Jericó','Js 5:13'],['Um homem com a espada nua','Js 5:13'],['És dos nossos?','Js 5:13'],['Príncipe do exército do Senhor','Js 5:14'],['Josué se prostra e adora','Js 5:14'],['Descalça os sapatos','Js 5:15']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E vi o céu aberto, e eis um cavalo branco; e o que estava assentado sobre ele chama-se Fiel e Verdadeiro.','Ap 19:11'],['E os exércitos que há no céu o seguiam.','Ap 19:14'],['Convinha que aquele, por cuja causa e por quem são todas as coisas... aperfeiçoasse o Príncipe da salvação deles.','Hb 2:10']]},
 promessa:{t:'O Senhor mesmo comanda a batalha do seu povo', ref:'Js 5:14; 6:2'},
 versiculo:{v:'Descalça os sapatos de teus pés, porque o lugar em que estás é santo', ref:'Js 5:15'},
 conversa:['O que o homem tinha na mão? (Js 5:13)','Quem ele disse ser? (Js 5:14)','O que mandou Josué fazer? (Js 5:15)'],
 read:'Leiam Josué 5:13-15 e Êxodo 3:1-6. Perguntem: estou do lado de Deus, ou quero Deus do meu lado?',
 estudo:{
  leitura:'Êxodo 3:1-6; Josué 5:13 – 6:2; Daniel 10:4-9; Hebreus 2:10; Apocalipse 19:11-16',
  interpretar:[
   {q:'Por que o Príncipe respondeu "não"?',
    ops:['Porque não veio tomar partido, mas assumir o comando','Porque não entendeu a pergunta que Josué tinha feito','Porque tinha vindo lutar ao lado dos moradores de Jericó'],
    com:'Não, mas venho agora como Príncipe do exército do Senhor (Js 5:14). A questão não era se Deus estava do lado de Israel, mas se Israel estava do lado de Deus.', refs:'Js 5:13-14'},
   {q:'Por que muitos veem aqui o Filho de Deus?',
    com:'Josué o adorou e ele aceitou (Js 5:14), algo que anjos recusam (Ap 22:8-9). Ele fala como o Senhor (Js 6:2) e repete as palavras da sarça (Êx 3:5).', refs:'Êx 3:2-6; Js 5:14-15; 6:2; Ap 22:8-9'},
   {q:'O que a ordem "descalça os sapatos" ligava?',
    ops:['A experiência de Josué à de Moisés na sarça','A luta de Josué à de Jacó no vau do Jaboque','A coroação de Josué à dos reis de Canaã'],
    com:'As mesmas palavras ditas a Moisés (Êx 3:5). Deus estava com Josué como esteve com Moisés (Js 1:5).', refs:'Êx 3:5; Js 1:5; 5:15'}
  ],
  comparar:{t:'chão santo', passagens:[
    {ref:'Êx 3:5', t:'Tira os teus sapatos de teus pés; porque o lugar em que tu estás é terra santa.'},
    {ref:'Js 5:15', t:'Descalça os sapatos de teus pés, porque o lugar em que estás é santo.'},
    {ref:'Ap 19:11', t:'Chama-se Fiel e Verdadeiro e julga e peleja com justiça.'}],
   q:'O que essas passagens mostram?',
   com:'O mesmo Senhor da sarça comandou a conquista e voltará como guerreiro fiel no fim.'},
  cristo:'Antes de Jericó, Josué encontrou o Príncipe do exército do Senhor, adorou e recebeu ordens. Muitos veem aqui o Filho de Deus antes de se fazer carne. Jesus é o Príncipe da nossa salvação (Hb 2:10) e o cavaleiro fiel que comanda os exércitos do céu (Ap 19:11-14). A pergunta certa é: que diz o meu Senhor ao seu servo?',
  aplicar:['Antes de uma decisão, pergunte como Josué: que diz o meu Senhor ao seu servo?','Separe um momento para adorar antes de "lutar" as tarefas da semana.']
 }});

})();
