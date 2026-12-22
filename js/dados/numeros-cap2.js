/* Números capítulo por capítulo, lote 2: Nm 8 – 12. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, ARAO = {id:'arao', nm:'Arão', r:'laE'};
const LEVI = {id:'levita', nm:'Levita', r:'laD'}, JOS = {id:'josue', nm:'Josué', r:'laB'};
const MIRIA = {id:'miria', nm:'Miriã', k:'woman', r:'laC'};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Nm 8 ===================== */
CAPS.push({...ERA, id:'nm-07', title:'Números 8: as lâmpadas e a consagração dos levitas', ref:'Nm 8',
 scenes:[
  {place:'Defronte do candelabro', ref:'Nm 8:1-4', bg:'santuario', cue:'sonho', flags:{candelabro:true, gente:[{...ARAO, x:110}]},
   hot:[{n:'lampadas',x:230,y:230,label:'A luz para a frente'}], beats:[
    {who:'O Senhor', t:'Fala a Arão e dize-lhe: Quando acenderes as lâmpadas, as sete lâmpadas alumiarão defronte do candelabro.', ref:'Nm 8:2'},
    {game:'lacuna', w:'lâmpadas', ops:['pedras','tendas']},
    {nar:'E Arão fez assim: acendeu as lâmpadas do candelabro, como o Senhor ordenara a Moisés.', ref:'Nm 8:3'},
    {game:'texto', q:'Para onde as sete lâmpadas deviam alumiar?', ops:['Para a frente do candelabro','Para fora da tenda','Para o céu'], ref:'Nm 8:2', tip:'A luz iluminava o próprio santo lugar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Purificados e oferecidos', ref:'Nm 8:5-15', bg:'tabernaculo', cue:'alianca', flags:{fogo:true, gente:[{...MOI, x:120},{...LEVI, x:200},{id:'levita2',nm:'Levita',r:'laB',x:270}]},
   hot:[{n:'oferta-movida',x:300,y:240,label:'Uma oferta viva'}], beats:[
    {who:'O Senhor', t:'Toma os levitas do meio dos filhos de Israel e purifica-os.', ref:'Nm 8:6'},
    {game:'lacuna', w:'purifica', ops:['vende','esconde']},
    {nar:'Os filhos de Israel puseram as mãos sobre os levitas, e Arão os ofereceu por oferta movida perante o Senhor, para que servissem no ministério do Senhor.', ref:'Nm 8:10-11'},
    {game:'ordem', prompt:'Ponha a consagração em ordem.', items:['Espargir água da expiação','Rapar todo o corpo e lavar as vestes','O povo põe as mãos sobre os levitas','Os levitas põem as mãos sobre os novilhos','Arão os oferece como oferta movida','Entram para servir na tenda'], ref:'Nm 8:7-15', done:'Purificados, oferecidos e só então enviados ao serviço.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Dos vinte e cinco aos cinquenta', ref:'Nm 8:16-26', bg:'tabernaculo', cue:'abraao', flags:{gente:[{id:'levita-velho',nm:'Levita idoso',k:'old',r:'laD',x:140},{id:'levita-novo',nm:'Levita jovem',r:'laC',x:240}]},
   hot:[{n:'idade',x:200,y:250,label:'Servir e depois ajudar'}], beats:[
    {who:'O Senhor', t:'Porque eles do meio dos filhos de Israel me são dados; em lugar de todo aquele que abre a madre, os tenho tomado para mim.', ref:'Nm 8:16'},
    {nar:'De vinte e cinco anos para cima entrará o levita no serviço; mas desde a idade de cinquenta anos sairá; porém com seus irmãos servirá na tenda, para ter cuidado da guarda.', ref:'Nm 8:24-26'},
    {game:'lacuna', w:'guarda', ops:['lavoura','guerra']},
    {game:'classificar', prompt:'O que acontecia com o levita em cada idade?', cats:['Serviço pesado','Ajuda e guarda'], ref:'Nm 8:24-26', done:'Ninguém era descartado: o mais velho continuava servindo, ajudando os irmãos.', items:[
      {t:'Levita de 30 anos', c:'Serviço pesado', ref:'Nm 8:24'},
      {t:'Levita de 40 anos', c:'Serviço pesado', ref:'Nm 8:24'},
      {t:'Levita de 55 anos', c:'Ajuda e guarda', ref:'Nm 8:26'},
      {t:'Levita de 60 anos', c:'Ajuda e guarda', ref:'Nm 8:26'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'As sete lâmpadas alumiarão defronte do candelabro', ref:'Nm 8:2'}
  ]}
 ],
 notes:{
  lampadas:{tipo:'teo', t:'A luz para a frente', p:['As sete lâmpadas deviam iluminar para a frente do candelabro, clareando a mesa dos pães e o santo lugar (Nm 8:2). Arão acendeu-as exatamente como Deus mandou (Nm 8:3).','Matthew Henry observa que o próprio Arão acendia as lâmpadas, representando o seu divino Mestre. Jesus é a luz do mundo (Jo 8:12) e anda no meio dos sete candeeiros, as igrejas (Ap 1:12-13,20).'], src:'Êx 25:31-40; 27:20-21; Nm 8:1-4; Jo 8:12; Ap 1:12-20; Matthew Henry, Comentário sobre Números 8.'},
  'oferta-movida':{tipo:'teo', t:'Uma oferta viva', p:['Os levitas foram purificados com água, rapados, lavados, e depois "movidos" perante o Senhor como oferta (Nm 8:7-11). Eles mesmos eram o sacrifício vivo dado por Israel a Deus.','Henry aplica: primeiro nos damos ao Senhor, e então os nossos serviços. Paulo diz: apresenteis o vosso corpo em sacrifício vivo, santo e agradável a Deus (Rm 12:1).'], src:'Nm 8:5-22; Rm 12:1; 2Co 8:5; Matthew Henry, Comentário sobre Números 8.'},
  idade:{tipo:'hist', t:'Servir e depois ajudar', p:['O levita começava aos 25 anos (talvez um tempo de aprendizado, já que Nm 4:3 fala em 30) e deixava o serviço pesado aos 50 (Nm 8:24-25).','Mas não era mandado embora: continuava ajudando os irmãos e cuidando da guarda (Nm 8:26). Cada fase da vida tem o seu serviço no povo de Deus (Tt 2:2-5).'], src:'Nm 4:3; 8:23-26; 1Cr 23:24-27; Tt 2:2-5.'}
 },
 endTitle:'Purificados para servir', endText:'Arão acendeu as sete lâmpadas para iluminar a frente do candelabro. Depois os levitas foram purificados com água, rapados e lavados; o povo pôs as mãos sobre eles, e Arão os ofereceu ao Senhor como oferta movida, em lugar dos primogênitos. Serviam dos vinte e cinco aos cinquenta anos, e depois continuavam ajudando os irmãos na guarda.',
 events:[['As sete lâmpadas','Nm 8:2'],['Arão acende','Nm 8:3'],['Os levitas purificados','Nm 8:7'],['O povo põe as mãos','Nm 8:10'],['Oferta movida','Nm 8:11'],['De vinte e cinco a cinquenta anos','Nm 8:24-25']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu sou a luz do mundo; quem me segue não andará em trevas.','Jo 8:12'],['Apresenteis o vosso corpo em sacrifício vivo, santo e agradável a Deus.','Rm 12:1'],['A si mesmos se deram primeiramente ao Senhor.','2Co 8:5']]},
 promessa:{t:'Deus purifica os que separa para o seu serviço', ref:'Nm 8:6; Rm 12:1'},
 versiculo:{v:'As sete lâmpadas alumiarão defronte do candelabro', ref:'Nm 8:2'},
 conversa:['Para onde as lâmpadas deviam iluminar? (Nm 8:2)','Como os levitas foram consagrados? (Nm 8:7-11)','O que acontecia com o levita aos cinquenta anos? (Nm 8:25-26)'],
 read:'Leiam Números 8:5-11 e Romanos 12:1-2. Perguntem: o que é ser um sacrifício vivo?',
 estudo:{
  leitura:'Números 8; João 8:12; Romanos 12:1-2; 2 Coríntios 8:5; Apocalipse 1:12-20',
  interpretar:[
   {q:'O que os levitas eram diante de Deus?',
    ops:['Uma oferta viva, dada por Israel ao Senhor','Os donos do santuário, acima das outras tribos','Os juízes do povo, escolhidos por Moisés'],
    com:'Arão os ofereceu por oferta movida perante o Senhor (Nm 8:11). Eles não ofereciam só animais: eram eles mesmos oferecidos.', refs:'Nm 8:11-16; Rm 12:1'},
   {q:'Por que o povo pôs as mãos sobre os levitas?',
    com:'Para mostrar que os levitas iam no lugar do povo, especialmente dos primogênitos (Nm 8:10,16-18). O gesto ligava o povo à oferta, como a mão sobre a cabeça do animal no sacrifício.', refs:'Lv 1:4; Nm 8:10,16-18'},
   {q:'O que a regra da idade ensina?',
    ops:['Que cada fase da vida tem o seu serviço','Que os mais velhos já não têm valor para Deus','Que só os jovens podem servir no santuário'],
    com:'Aos cinquenta, o levita deixava o trabalho pesado, mas continuava servindo com os irmãos (Nm 8:26).', refs:'Nm 8:24-26; Sl 92:14'}
  ],
  comparar:{t:'consagrados', passagens:[
    {ref:'Nm 8:11', t:'Arão oferecerá os levitas por oferta movida perante o Senhor.'},
    {ref:'Rm 12:1', t:'Apresenteis o vosso corpo em sacrifício vivo, santo e agradável a Deus.'},
    {ref:'2Co 8:5', t:'A si mesmos se deram primeiramente ao Senhor.'}],
   q:'O que essas passagens mostram?',
   com:'Antes de dar serviço, damos a nós mesmos. Os levitas eram oferta viva; todo crente é chamado a ser.'},
  cristo:'Arão acendia as lâmpadas e oferecia os levitas como oferta viva. Jesus é a luz do mundo (Jo 8:12) e o Sumo Sacerdote que nos purifica e nos apresenta a Deus (Hb 10:19-22). Por ele, todo o seu povo se torna sacrifício vivo (Rm 12:1).',
  aplicar:['Ofereça-se a Deus hoje antes de oferecer qualquer serviço.','Em que fase da vida você está? Que serviço cabe a você agora?']
 }});

/* ===================== Nm 9:15 – 10:36 ===================== */
CAPS.push({...ERA, id:'nm-08', title:'Números 9–10: a nuvem, as trombetas e a partida do Sinai', ref:'Nm 9:15 – 10:36',
 scenes:[
  {place:'Ao mandado do Senhor', ref:'Nm 9:15-23', bg:'deserto', cue:'sonho', flags:{coluna:true, gente:[{...MOI, x:150},...HEB.map((h,i) => ({...h, x:230 + i*60}))]},
   hot:[{n:'nuvem',x:200,y:210,label:'Partiam ou ficavam'}], beats:[
    {nar:'No dia em que foi levantado o tabernáculo, a nuvem o cobriu; e à tarde estava sobre o tabernáculo como uma aparência de fogo até à manhã.', ref:'Nm 9:15'},
    {nar:'Ao mandado do Senhor, os filhos de Israel partiam e ao mandado do Senhor se alojavam.', ref:'Nm 9:18'},
    {game:'lacuna', w:'mandado', ops:['gosto','calor']},
    {game:'texto', q:'Quando o povo partia?', ops:['Quando a nuvem se levantava de sobre a tenda','Quando Moisés decidia','Toda segunda-feira'], ref:'Nm 9:17', tip:'Fosse um dia, um mês ou um ano.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Duas trombetas de prata', ref:'Nm 10:1-10', bg:'tabernaculo', cue:'alianca', flags:{shofar:true, gente:[{id:'sacerdote',nm:'Sacerdote',r:'laB',x:150},{id:'sacerdote2',nm:'Sacerdote',r:'laE',x:250}]},
   hot:[{n:'trombetas',x:200,y:250,label:'Lembrados perante o Senhor'}], beats:[
    {who:'O Senhor', t:'Faze-te duas trombetas de prata; de obra batida as farás; e te servirão para a convocação da congregação e para a partida dos arraiais.', ref:'Nm 10:2'},
    {game:'lacuna', w:'trombetas', ops:['bandeiras','tochas']},
    {nar:'Quando sairdes à peleja na vossa terra, tocareis as trombetas; e perante o Senhor, vosso Deus, haverá lembrança de vós, e sereis salvos de vossos inimigos.', ref:'Nm 10:9'},
    {game:'classificar', prompt:'Quando se tocavam as trombetas?', cats:['Tocava','Não tocava'], ref:'Nm 10:1-10', done:'As trombetas chamavam o povo, davam a partida, lembravam a Deus na guerra e alegravam as festas.', items:[
      {t:'Para reunir a congregação', c:'Tocava', ref:'Nm 10:3'},
      {t:'Para a partida dos arraiais', c:'Tocava', ref:'Nm 10:5-6'},
      {t:'Na guerra contra o opressor', c:'Tocava', ref:'Nm 10:9'},
      {t:'Para vender no mercado', c:'Não tocava', ref:'Nm 10:1-10'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Levanta-te, Senhor', ref:'Nm 10:11-36', bg:'deserto', cue:'abraao', flags:{coluna:true, gente:[{...MOI, x:130},{id:'hobabe',nm:'Hobabe',k:'old',r:'laD',x:220}]},
   hot:[{n:'levanta-te',x:300,y:240,label:'A arca adiante deles'}], beats:[
    {nar:'No segundo ano, no segundo mês, aos vinte do mês, a nuvem se ergueu de sobre o tabernáculo, e os filhos de Israel partiram do deserto de Sinai.', ref:'Nm 10:11-12'},
    {who:'Moisés', t:'Vai conosco, e te faremos bem; porque o Senhor falou bem sobre Israel.', ref:'Nm 10:29'},
    {nar:'Era, pois, que, partindo a arca, Moisés dizia: Levanta-te, Senhor, e dissipados sejam os teus inimigos. E, pousando ela, dizia: Volta, ó Senhor, para os muitos milhares de Israel.', ref:'Nm 10:35-36'},
    {game:'lacuna', w:'Levanta-te', ops:['Descansa','Esconde-te']},
    {game:'ordem', prompt:'Ponha a partida em ordem.', items:['A nuvem se ergue da tenda','A trombeta dá o sinal','Judá parte primeiro','Moisés convida Hobabe','A arca vai adiante','Levanta-te, Senhor!'], ref:'Nm 10:11-36', done:'Depois de quase um ano no Sinai, o povo partiu com a presença de Deus à frente.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ao mandado do Senhor partiam e ao mandado do Senhor se alojavam', ref:'Nm 9:18'}
  ]}
 ],
 notes:{
  nuvem:{tipo:'teo', t:'Partiam ou ficavam', p:['A nuvem cobria o tabernáculo de dia e parecia fogo de noite (Nm 9:15-16). Quando subia, o povo partia; quando parava, o povo acampava, fosse por dois dias, um mês ou um ano (Nm 9:22).','Matthew Henry diz que, quando a nuvem se levantava, eles partiam, por mais confortáveis que estivessem acampados; e que é muito seguro e agradável andar quando vemos Deus à frente e descansar onde ele manda descansar.'], src:'Êx 13:21-22; 40:34-38; Nm 9:15-23; Sl 32:8; Rm 8:14; Matthew Henry, Comentário sobre Números 9.'},
  trombetas:{tipo:'teo', t:'Lembrados perante o Senhor', p:['Duas trombetas de prata batida chamavam a congregação, davam o sinal de partida, soavam na guerra e nas festas (Nm 10:1-10). Na guerra, o toque era um clamor: "haverá lembrança de vós perante o Senhor" (Nm 10:9).','Henry diz que as trombetas são figura do evangelho pregado, que chama os pecadores. Paulo fala da trombeta de Deus que soará na volta do Senhor (1Ts 4:16).'], src:'Nm 10:1-10; 31:6; 2Cr 13:12-14; 1Co 15:52; 1Ts 4:16; Matthew Henry, Comentário sobre Números 10.'},
  'levanta-te':{tipo:'teo', t:'A arca adiante deles', p:['Depois de quase um ano no Sinai, o povo partiu (Nm 10:11). Moisés convidou o cunhado Hobabe, que conhecia o deserto, para ir junto e participar do bem prometido (Nm 10:29-32). Henry observa que Moisés convida os parentes a irem para Canaã.','A arca ia à frente "buscando lugar de descanso" (Nm 10:33). As palavras de Moisés viraram oração de Israel: Levante-se Deus, e sejam dissipados os seus inimigos (Sl 68:1).'], src:'Nm 10:11-36; Sl 68:1; 132:8; Hb 4:9-11; Matthew Henry, Comentário sobre Números 10.'}
 },
 endTitle:'Levanta-te, Senhor', endText:'A nuvem cobria o tabernáculo e de noite parecia fogo. Quando ela se levantava, Israel partia; quando parava, o povo acampava, ao mandado do Senhor. Deus mandou fazer duas trombetas de prata para reunir o povo, dar a partida e clamar na guerra. No segundo ano a nuvem se ergueu, e Israel deixou o Sinai. Moisés convidou Hobabe a ir junto, e, quando a arca partia, dizia: Levanta-te, Senhor!',
 events:[['A nuvem cobre a tenda','Nm 9:15'],['Ao mandado do Senhor','Nm 9:18'],['Duas trombetas de prata','Nm 10:2'],['A nuvem se ergue','Nm 10:11'],['Vai conosco','Nm 10:29'],['Levanta-te, Senhor','Nm 10:35']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque todos os que são guiados pelo Espírito de Deus, esses são filhos de Deus.','Rm 8:14'],['O mesmo Senhor descerá do céu com alarido, e com voz de arcanjo, e com a trombeta de Deus.','1Ts 4:16'],['Portanto, resta ainda um repouso para o povo de Deus.','Hb 4:9']]},
 promessa:{t:'Deus vai à frente do seu povo e o guia', ref:'Nm 9:18; 10:33; Sl 32:8'},
 versiculo:{v:'Ao mandado do Senhor partiam e ao mandado do Senhor se alojavam', ref:'Nm 9:18'},
 conversa:['Como o povo sabia a hora de partir? (Nm 9:17)','Para que serviam as trombetas? (Nm 10:2-10)','O que Moisés dizia quando a arca partia? (Nm 10:35)'],
 read:'Leiam Números 9:15-23 e Romanos 8:14. Perguntem: como Deus nos guia hoje?',
 estudo:{
  leitura:'Êxodo 40:34-38; Números 9:15 – 10:36; Salmo 68:1-7; Romanos 8:14; Hebreus 4:9-11',
  interpretar:[
   {q:'O que a nuvem ensinava ao povo?',
    ops:['A depender de Deus para partir e para ficar','A calcular bem as distâncias e o tempo de cada viagem','A procurar sempre os lugares onde havia mais água'],
    com:'Ao mandado do Senhor partiam, e ao mandado do Senhor se alojavam (Nm 9:18). Às vezes ficavam um ano; às vezes uma noite (Nm 9:21-22).', refs:'Nm 9:15-23; Pv 3:5-6'},
   {q:'Por que Moisés convidou Hobabe?',
    com:'Porque queria que ele participasse do bem que Deus prometera a Israel (Nm 10:29,32). Moisés também via a utilidade dele, que conhecia o deserto (Nm 10:31). Mas quem realmente guiava era a arca à frente (Nm 10:33).', refs:'Nm 10:29-33'},
   {q:'O que significa "Levanta-te, Senhor"?',
    ops:['Uma oração pedindo que Deus vá à frente e vença os inimigos','Uma queixa porque Deus tinha ficado parado enquanto o povo sofria','Uma ordem de Moisés para que o povo desmontasse logo as tendas'],
    com:'Moisés orava a cada partida e a cada parada (Nm 10:35-36). Israel cantou isso depois nos salmos (Sl 68:1; 132:8).', refs:'Nm 10:35-36; Sl 68:1'}
  ],
  comparar:{t:'guiados por Deus', passagens:[
    {ref:'Nm 9:18', t:'Ao mandado do Senhor partiam e ao mandado do Senhor se alojavam.'},
    {ref:'Sl 32:8', t:'Instruir-te-ei e ensinar-te-ei o caminho que deves seguir.'},
    {ref:'Rm 8:14', t:'Todos os que são guiados pelo Espírito de Deus, esses são filhos de Deus.'}],
   q:'O que essas passagens mostram?',
   com:'Deus guiou Israel pela nuvem, promete guiar o seu povo e hoje guia os seus filhos pelo Espírito.'},
  cristo:'A nuvem e a arca iam à frente, buscando lugar de descanso para o povo. Jesus é o Bom Pastor que vai adiante das suas ovelhas (Jo 10:4) e nos dá descanso (Mt 11:28). Ele subiu e enviou o Espírito para nos guiar (Jo 16:13), e voltará ao som da trombeta de Deus (1Ts 4:16).',
  aplicar:['Em que área você precisa esperar a "nuvem se levantar" antes de agir?','Comece o dia orando como Moisés: Levanta-te, Senhor, vai à minha frente.']
 }});

/* ===================== Nm 11:1-15,31-35 ===================== */
CAPS.push({...ERA, id:'nm-09', title:'Números 11: a queixa e as codornizes', ref:'Nm 11:1-15,31-35',
 scenes:[
  {place:'Taberá', ref:'Nm 11:1-3', bg:'deserto', cue:'luto', flags:{gente:[{...MOI, x:200},...HEB.map((h,i) => ({...h, x:90 + i*230}))]},
   hot:[{n:'tabera',x:300,y:240,label:'O fogo e a oração'}], beats:[
    {nar:'E aconteceu que, queixando-se o povo, era mal aos ouvidos do Senhor; e o fogo do Senhor ardeu entre eles e consumiu os que estavam na última parte do arraial.', ref:'Nm 11:1'},
    {nar:'Então, o povo clamou a Moisés, e Moisés orou ao Senhor, e o fogo se apagou.', ref:'Nm 11:2'},
    {game:'lacuna', w:'orou', ops:['fugiu','riu']},
    {game:'texto', q:'O que apagou o fogo em Taberá?', ops:['A oração de Moisés','A água do rio','O vento'], ref:'Nm 11:2', tip:'Moisés intercedeu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Quem nos dará carne?', ref:'Nm 11:4-15', bg:'arraial', cue:'luto', flags:{mana:true, gente:[{...MOI, x:120},...HEB.map((h,i) => ({...h, x:210 + i*60}))]},
   hot:[{n:'mana-desprezado',x:300,y:290,label:'Nada vemos senão este maná'}], beats:[
    {who:'O povo', t:'Quem nos dará carne a comer? Lembramo-nos dos peixes que no Egito comíamos de graça; e dos pepinos, e dos melões, e dos porros, e das cebolas, e dos alhos. Mas agora a nossa alma se seca; coisa nenhuma há senão este maná diante dos nossos olhos.', ref:'Nm 11:4-6'},
    {game:'lacuna', w:'maná', ops:['pão','mel']},
    {who:'Moisés', t:'Eu sozinho não posso levar a todo este povo, porque muito pesado é para mim.', ref:'Nm 11:14'},
    {game:'quem', ops:['O povo','Moisés'], ref:'Nm 11:4-15', done:'O povo reclamava da comida; Moisés reclamava do peso. Os dois levaram a queixa, mas só Moisés a levou a Deus.', items:[
      {t:'Quem nos dará carne a comer?', who:'O povo', ref:'Nm 11:4'},
      {t:'Lembramo-nos dos peixes que no Egito comíamos.', who:'O povo', ref:'Nm 11:5'},
      {t:'Eu sozinho não posso levar a todo este povo.', who:'Moisés', ref:'Nm 11:14'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Quibrote-Hataavá', ref:'Nm 11:31-35', bg:'arraial', cue:'luto', flags:{codornizes:true, gente:HEB.map((h,i) => ({...h, x:140 + i*100}))},
   hot:[{n:'sepulcros',x:300,y:240,label:'Os sepulcros da concupiscência'}], beats:[
    {nar:'Então, soprou um vento do Senhor, e trouxe codornizes do mar, e as espalhou pelo arraial.', ref:'Nm 11:31'},
    {nar:'Quando a carne estava ainda entre os seus dentes, a ira do Senhor se acendeu contra o povo; e chamou o nome daquele lugar Quibrote-Hataavá, porquanto ali enterraram o povo que teve o desejo.', ref:'Nm 11:33-34'},
    {game:'lacuna', w:'desejo', ops:['fome','frio']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['O povo se queixa e o fogo arde em Taberá','Moisés ora e o fogo se apaga','O povo chora pela carne do Egito','Moisés diz que o peso é grande demais','O vento traz codornizes','Quibrote-Hataavá: os sepulcros do desejo'], ref:'Nm 11', done:'Deus deu o que pediam, e eles descobriram que o desejo sem gratidão mata.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Coisa nenhuma há senão este maná diante dos nossos olhos', ref:'Nm 11:6'}
  ]}
 ],
 notes:{
  tabera:{tipo:'hist', t:'O fogo e a oração', p:['Três dias depois de partir do Sinai, o povo já se queixava (Nm 10:33; 11:1). O fogo do Senhor queimou a beira do acampamento, e o lugar recebeu o nome de Taberá, "incêndio" (Nm 11:3).','O povo clamou a Moisés; Moisés orou; o fogo se apagou (Nm 11:2). É o padrão que se repete em Números: pecado, juízo, intercessão, misericórdia.'], src:'Nm 11:1-3; Sl 78:21; 106:23; 1Co 10:10.'},
  'mana-desprezado':{tipo:'teo', t:'Nada vemos senão este maná', p:['A "mistura de gente" começou a cobiçar, e Israel chorou com ela (Nm 11:4). Lembravam-se do Egito como se fosse um banquete grátis, e esqueceram a escravidão. Henry diz que estavam cansados da provisão que Deus lhes dava, embora fosse saudável e nutritiva.','O texto descreve o maná com carinho: como semente de coentro, gosto de bolo amassado com azeite (Nm 11:7-8). O problema não era o pão, era o coração. Jesus disse: eu sou o pão da vida (Jo 6:35).'], src:'Êx 16:3,31; Nm 11:4-9; 21:5; Jo 6:31-35; Matthew Henry, Comentário sobre Números 11.'},
  sepulcros:{tipo:'teo', t:'Os sepulcros da concupiscência', p:['Deus mandou codornizes em quantidade enorme (Nm 11:31-32). Mas a carne ainda estava entre os dentes quando veio a praga, e o lugar se chamou Quibrote-Hataavá, "sepulcros do desejo" (Nm 11:33-34).','O Salmo resume: concedeu-lhes o que pediram, mas enviou magreza às suas almas (Sl 106:15). Henry observa que Deus muitas vezes concede, em ira, os desejos dos pecadores, e nega, em amor, os desejos do seu povo. Paulo usa esse episódio como aviso: para que não cobicemos as coisas más (1Co 10:6).'], src:'Nm 11:31-35; Sl 78:26-31; 106:13-15; 1Co 10:6; Matthew Henry, Comentário sobre Números 11.'}
 },
 endTitle:'O desejo que mata', endText:'Logo depois de sair do Sinai, o povo se queixou, e o fogo do Senhor ardeu na beira do acampamento até Moisés orar. Depois, chorando pela comida do Egito, desprezaram o maná. Moisés disse a Deus que o peso era demais para ele sozinho. Deus mandou codornizes com o vento, mas, enquanto a carne ainda estava entre os dentes, veio a praga. O lugar se chamou Quibrote-Hataavá, sepulcros do desejo.',
 events:[['O fogo em Taberá','Nm 11:1'],['Moisés ora','Nm 11:2'],['Quem nos dará carne?','Nm 11:4'],['Só este maná','Nm 11:6'],['Pesado demais para mim','Nm 11:14'],['Quibrote-Hataavá','Nm 11:34']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ora, estas coisas foram-nos feitas em figura, para que não cobicemos as coisas más, como eles cobiçaram.','1Co 10:6'],['E não murmureis, como também alguns deles murmuraram e pereceram.','1Co 10:10'],['Eu sou o pão da vida.','Jo 6:35']]},
 promessa:{t:'Deus ouve a intercessão e sustenta o seu povo', ref:'Nm 11:2; Fp 4:19'},
 versiculo:{v:'Coisa nenhuma há senão este maná diante dos nossos olhos', ref:'Nm 11:6'},
 conversa:['O que apagou o fogo em Taberá? (Nm 11:2)','Do que o povo sentia falta? (Nm 11:5)','O que significa Quibrote-Hataavá? (Nm 11:34)'],
 read:'Leiam Números 11:4-6 e Filipenses 4:11-13. Perguntem: do que eu tenho reclamado?',
 estudo:{
  leitura:'Números 11:1-15,31-35; Salmo 106:13-15; João 6:30-35; 1 Coríntios 10:6-13; Filipenses 4:11-13',
  interpretar:[
   {q:'Qual era o verdadeiro problema do povo?',
    ops:['Um coração ingrato que desprezava o que Deus dava','Uma fome tão grande que já não dava para suportar','Uma doença que tirava o gosto do maná do deserto'],
    com:'Eles tinham pão do céu todos os dias (Nm 11:9), mas lembravam o Egito como se fosse melhor (Nm 11:5). A ingratidão reescreve o passado.', refs:'Nm 11:4-9; Sl 78:18-22'},
   {q:'Por que Deus deu as codornizes se estava irado?',
    com:'Às vezes o juízo de Deus é dar o que o coração exige (Sl 106:15). Eles receberam carne e perderam a vida. O que pedimos pode nos fazer mal se o coração está errado (Tg 4:3).', refs:'Nm 11:31-34; Sl 106:15; Tg 4:3'},
   {q:'O que Moisés fez com o próprio cansaço?',
    ops:['Levou a queixa a Deus, com honestidade','Escondeu do povo, para não parecer fraco','Largou o cargo e voltou para a casa de Jetro'],
    com:'Moisés falou com Deus sem rodeios: sozinho não posso (Nm 11:11-15). E Deus respondeu repartindo o peso (Nm 11:16-17).', refs:'Nm 11:11-17; Sl 55:22'}
  ],
  comparar:{t:'o desejo', passagens:[
    {ref:'Nm 11:4', t:'Quem nos dará carne a comer?'},
    {ref:'Sl 106:15', t:'E ele satisfez-lhes o desejo, mas fez definhar a sua alma.'},
    {ref:'1Co 10:6', t:'Para que não cobicemos as coisas más, como eles cobiçaram.'}],
   q:'O que essas passagens mostram?',
   com:'O desejo sem gratidão pode receber o que pede e perder o que importa. Paulo escreve para que a igreja aprenda com isso.'},
  cristo:'Israel desprezou o pão do céu e morreu desejando carne. Jesus é o verdadeiro pão do céu: quem vem a ele nunca terá fome (Jo 6:35). Diferente de Israel, quando foi tentado com fome no deserto, ele respondeu: nem só de pão viverá o homem (Mt 4:4).',
  aplicar:['Agradeça hoje por três "maná" que você recebe todos os dias.','Leve o seu cansaço a Deus com honestidade, como Moisés.']
 }});

/* ===================== Nm 11:16-30 ===================== */
CAPS.push({...ERA, id:'nm-10', title:'Números 11: os setenta anciãos e o Espírito', ref:'Nm 11:16-30',
 scenes:[
  {place:'Ajuntai setenta homens', ref:'Nm 11:16-17', bg:'tabernaculo', cue:'alianca', flags:{gente:[{...MOI, x:120},{id:'anciao',nm:'Ancião',k:'old',r:'laD',x:210},{id:'anciao2',nm:'Ancião',k:'old',r:'laC',x:280}]},
   hot:[{n:'setenta',x:300,y:240,label:'Contigo levarão a carga'}], beats:[
    {who:'O Senhor', t:'Ajunta-me setenta homens dos anciãos de Israel; e tirarei do Espírito que está sobre ti e o porei sobre eles; e contigo levarão a carga do povo, para que tu só a não leves.', ref:'Nm 11:16-17'},
    {game:'lacuna', w:'carga', ops:['espada','festa']},
    {game:'texto', q:'Como Deus respondeu ao cansaço de Moisés?', ops:['Repartiu o Espírito com setenta anciãos','Tirou Moisés do cargo','Mandou o povo embora'], ref:'Nm 11:17', tip:'Contigo levarão a carga.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Profetizaram', ref:'Nm 11:24-25', bg:'tabernaculo', cue:'sonho', flags:{gloria:true, gente:[{...MOI, x:110},{id:'anciao',nm:'Ancião',k:'old',r:'laD',x:190},{id:'anciao2',nm:'Ancião',k:'old',r:'laC',x:260}]},
   hot:[{n:'nuvem-desce',x:200,y:220,label:'O Espírito repousou'}], beats:[
    {nar:'Então, o Senhor desceu na nuvem e lhe falou; e, tirando do Espírito que estava sobre ele, o pôs sobre aqueles setenta anciãos; e aconteceu que, quando o Espírito repousou sobre eles, profetizaram.', ref:'Nm 11:25'},
    {game:'lacuna', w:'profetizaram', ops:['dormiram','fugiram']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Moisés diz que o peso é grande demais','Deus manda ajuntar setenta anciãos','Moisés os põe ao redor da tenda','O Senhor desce na nuvem','O Espírito repousa sobre eles','Eles profetizam'], ref:'Nm 11:14-25', done:'Deus não tirou o peso: repartiu-o, dando o Espírito.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Eldade e Medade', ref:'Nm 11:26-30', bg:'arraial', cue:'abraao', flags:{gente:[{...MOI, x:120},{...JOS, x:200},{id:'eldade',nm:'Eldade',r:'laD',x:270}]},
   hot:[{n:'todo-o-povo',x:300,y:240,label:'Tomara que todo o povo'}], beats:[
    {nar:'Dois homens, Eldade e Medade, tinham ficado no arraial; e o Espírito repousou sobre eles, e profetizaram no arraial. Um moço correu e avisou Moisés.', ref:'Nm 11:26-27'},
    {who:'Josué', t:'Senhor meu, Moisés, proíbe-lho.', ref:'Nm 11:28'},
    {who:'Moisés', t:'Tens tu ciúmes por mim? Tomara que todo o povo do Senhor fosse profeta, que o Senhor lhes desse o seu Espírito!', ref:'Nm 11:29'},
    {game:'lacuna', w:'Espírito', ops:['ouro','reino']},
    {game:'quem', ops:['O Senhor','Josué','Moisés'], ref:'Nm 11:16-29', done:'Josué quis proteger Moisés; Moisés quis que todos recebessem o Espírito.', items:[
      {t:'Ajunta-me setenta homens dos anciãos de Israel.', who:'O Senhor', ref:'Nm 11:16'},
      {t:'Senhor meu, Moisés, proíbe-lho.', who:'Josué', ref:'Nm 11:28'},
      {t:'Tens tu ciúmes por mim?', who:'Moisés', ref:'Nm 11:29'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Tomara que todo o povo do Senhor fosse profeta', ref:'Nm 11:29'}
  ]}
 ],
 notes:{
  setenta:{tipo:'teo', t:'Contigo levarão a carga', p:['Moisés tinha dito que não aguentava mais (Nm 11:14-15). Deus não o tirou do posto: deu-lhe companheiros. Setenta anciãos receberiam do Espírito que estava sobre Moisés e levariam a carga com ele (Nm 11:16-17).','Jetro já tinha aconselhado repartir o trabalho de julgar (Êx 18:17-23). Agora Deus dá o que nenhum conselho humano podia dar: o seu Espírito. Na igreja, os apóstolos também repartiram o serviço com homens cheios do Espírito (At 6:1-7).'], src:'Êx 18:17-23; Nm 11:14-17; At 6:1-7; Gl 6:2.'},
  'nuvem-desce':{tipo:'teo', t:'O Espírito repousou', p:['O Senhor desceu na nuvem, e o Espírito repousou sobre os setenta, e eles profetizaram (Nm 11:25). O texto diz que "nunca mais" o fizeram: foi um sinal, uma vez, de que Deus os tinha separado.','A obra de Deus precisa do Espírito de Deus. Não basta experiência ou boa vontade (Zc 4:6).'], src:'Nm 11:24-25; 1Sm 10:6-10; Zc 4:6; At 2:1-4.'},
  'todo-o-povo':{tipo:'teo', t:'Tomara que todo o povo', p:['Eldade e Medade estavam na lista, mas não foram à tenda; mesmo assim o Espírito veio sobre eles no acampamento (Nm 11:26). Josué, zeloso por Moisés, quis proibi-los. Henry comenta que o Espírito de Deus não está preso ao tabernáculo, mas, como o vento, sopra onde quer.','Moisés respondeu com humildade: tomara que todo o povo fosse profeta (Nm 11:29). O desejo dele se cumpriu no Pentecostes: derramarei o meu Espírito sobre toda a carne (Jl 2:28; At 2:16-18).'], src:'Nm 11:26-30; Jl 2:28-29; Jo 3:8; At 2:16-18; Mc 9:38-40; Matthew Henry, Comentário sobre Números 11.'}
 },
 endTitle:'Tomara que todo o povo fosse profeta', endText:'Moisés não aguentava sozinho o peso do povo. Deus mandou ajuntar setenta anciãos, desceu na nuvem e pôs sobre eles do Espírito que estava sobre Moisés, e eles profetizaram. Eldade e Medade, que ficaram no acampamento, também profetizaram. Josué quis proibi-los, mas Moisés respondeu: tomara que todo o povo do Senhor fosse profeta, que o Senhor lhes desse o seu Espírito!',
 events:[['Ajunta setenta anciãos','Nm 11:16'],['Contigo levarão a carga','Nm 11:17'],['O Senhor desce na nuvem','Nm 11:25'],['Os setenta profetizam','Nm 11:25'],['Eldade e Medade','Nm 11:26'],['Tomara que todo o povo','Nm 11:29']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E nos últimos dias acontecerá, diz Deus, que do meu Espírito derramarei sobre toda a carne.','At 2:17'],['O vento assopra onde quer.','Jo 3:8'],['Não lho proibais, porque quem não é contra nós é por nós.','Mc 9:39-40']]},
 promessa:{t:'Deus derrama o seu Espírito sobre o seu povo', ref:'Nm 11:29; Jl 2:28; At 2:17'},
 versiculo:{v:'Tomara que todo o povo do Senhor fosse profeta', ref:'Nm 11:29'},
 conversa:['Como Deus aliviou o peso de Moisés? (Nm 11:16-17)','Quem eram Eldade e Medade? (Nm 11:26)','O que Moisés respondeu a Josué? (Nm 11:29)'],
 read:'Leiam Números 11:24-29 e Atos 2:14-18. Perguntem: como o desejo de Moisés se cumpriu?',
 estudo:{
  leitura:'Números 11:16-30; Joel 2:28-29; Marcos 9:38-40; Atos 2:1-18; Atos 6:1-7',
  interpretar:[
   {q:'O que Deus deu aos setenta anciãos?',
    ops:['Do Espírito que estava sobre Moisés','Uma parte do salário que Moisés recebia','Um pouco da idade e da força de Moisés'],
    com:'Tirarei do Espírito que está sobre ti e o porei sobre eles (Nm 11:17). O serviço no povo de Deus precisa do Espírito de Deus.', refs:'Nm 11:17,25; Zc 4:6'},
   {q:'Por que Josué quis proibir Eldade e Medade?',
    com:'Por zelo pela honra de Moisés (Nm 11:28-29). Era um zelo sincero mas errado. Os discípulos fizeram o mesmo com alguém que expulsava demônios, e Jesus respondeu como Moisés: não lho proibais (Mc 9:38-40).', refs:'Nm 11:28-29; Mc 9:38-40'},
   {q:'Como se cumpriu o desejo de Moisés?',
    ops:['No Pentecostes, com o Espírito derramado sobre toda a igreja','Com a morte dos setenta anciãos, quando todo o povo passou a profetizar','No tempo de Davi, quando os levitas foram organizados em turmas'],
    com:'Joel profetizou que Deus derramaria o Espírito sobre toda a carne (Jl 2:28). Pedro anunciou que isso se cumpriu no Pentecostes (At 2:16-18).', refs:'Jl 2:28-29; At 2:16-18'}
  ],
  comparar:{t:'o Espírito para todos', passagens:[
    {ref:'Nm 11:29', t:'Tomara que todo o povo do Senhor fosse profeta, que o Senhor lhes desse o seu Espírito!'},
    {ref:'Jl 2:28', t:'Derramarei o meu Espírito sobre toda a carne.'},
    {ref:'At 2:17', t:'Do meu Espírito derramarei sobre toda a carne.'}],
   q:'O que essas passagens mostram?',
   com:'O desejo de Moisés virou promessa em Joel e cumprimento em Atos. Hoje todo crente recebe o Espírito.'},
  cristo:'Deus repartiu o Espírito de Moisés com setenta anciãos, e Moisés desejou que todo o povo o recebesse. Jesus, cheio do Espírito sem medida (Jo 3:34), subiu ao céu e derramou o Espírito sobre a sua igreja (At 2:33). O que era desejo de Moisés virou realidade por Cristo.',
  aplicar:['Peça a Deus o Espírito para o serviço que ele deu a você.','Alegre-se quando Deus usa outras pessoas, como Moisés se alegrou.']
 }});

/* ===================== Nm 12 ===================== */
CAPS.push({...ERA, id:'nm-11', title:'Números 12: Miriã, Arão e o servo fiel', ref:'Nm 12',
 scenes:[
  {place:'Porventura falou só por Moisés?', ref:'Nm 12:1-3', bg:'arraial', cue:'luto', flags:{gente:[{...MIRIA, x:130},{...ARAO, x:210},{...MOI, x:300}]},
   hot:[{n:'manso',x:300,y:240,label:'Mui manso'}], beats:[
    {nar:'E falaram Miriã e Arão contra Moisés, por causa da mulher cuxita que tomara.', ref:'Nm 12:1'},
    {who:'Miriã', t:'Porventura, falou o Senhor somente por Moisés? Não falou também por nós?', ref:'Nm 12:2'},
    {nar:'E o Senhor o ouviu. E era o varão Moisés mui manso, mais do que todos os homens que havia sobre a terra.', ref:'Nm 12:2-3'},
    {game:'lacuna', w:'manso', ops:['rico','alto']},
    {game:'texto', q:'Como o texto descreve Moisés?', ops:['Mui manso, mais que todos os homens','Orgulhoso e duro','Fraco e indeciso'], ref:'Nm 12:3', tip:'Ele não se defendeu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Boca a boca', ref:'Nm 12:4-10', bg:'tabernaculo', cue:'luto', flags:{gloria:true, gente:[{...MIRIA, x:120},{...ARAO, x:200},{...MOI, x:280}]},
   hot:[{n:'fiel',x:200,y:220,label:'Fiel em toda a minha casa'}], beats:[
    {who:'O Senhor', t:'Não é assim com o meu servo Moisés, que é fiel em toda a minha casa. Boca a boca falo com ele, claramente e não por figuras; pois, por que não tivestes temor de falar contra o meu servo, contra Moisés?', ref:'Nm 12:7-8'},
    {game:'lacuna', w:'fiel', ops:['forte','sábio']},
    {nar:'E a nuvem se desviou de sobre a tenda; e eis que Miriã era leprosa como a neve.', ref:'Nm 12:10'},
    {game:'texto', q:'O que aconteceu com Miriã?', ops:['Ficou leprosa como a neve','Ficou muda','Foi expulsa para o Egito'], ref:'Nm 12:10', tip:'Ela foi quem começou a falar contra Moisés.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ó Deus, rogo-te que a cures', ref:'Nm 12:11-16', bg:'deserto', cue:'alianca', flags:{gente:[{...ARAO, x:130},{...MOI, x:210},{...MIRIA, x:310}]},
   hot:[{n:'cura',x:300,y:270,label:'Sete dias fora do arraial'}], beats:[
    {who:'Arão', t:'Ah! Senhor meu, não ponhas sobre nós este pecado, porque agimos loucamente.', ref:'Nm 12:11'},
    {who:'Moisés', t:'Ó Deus, rogo-te que a cures.', ref:'Nm 12:13'},
    {game:'lacuna', w:'cures', ops:['castigues','esqueças']},
    {nar:'Assim, Miriã esteve fechada fora do arraial sete dias; e o povo não partiu, até que recolheram a Miriã.', ref:'Nm 12:15'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Miriã e Arão falam contra Moisés','O Senhor ouve','Deus chama os três à tenda','Moisés é chamado fiel em toda a casa','Miriã fica leprosa','Moisés ora: cura-a','Sete dias fora do arraial'], ref:'Nm 12', done:'Moisés não se defendeu: Deus o defendeu. E ele orou por quem o atacou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O meu servo Moisés, que é fiel em toda a minha casa', ref:'Nm 12:7'}
  ]}
 ],
 notes:{
  manso:{tipo:'teo', t:'Mui manso', p:['Miriã e Arão usaram o casamento de Moisés como pretexto, mas o problema real era inveja: Deus não fala também por nós? (Nm 12:1-2). Miriã é nomeada primeiro e é ela quem sofre o castigo, sinal de que puxou a crítica.','"Era o varão Moisés mui manso" (Nm 12:3). Ele não se defendeu. Henry observa que nada nos atrapalha tanto no caminho do céu quanto o pecado. Jesus disse: bem-aventurados os mansos (Mt 5:5), e chamou a si mesmo manso e humilde de coração (Mt 11:29).'], src:'Nm 12:1-3; Sl 37:11; Mt 5:5; 11:29; Matthew Henry, Comentário sobre Números 12.'},
  fiel:{tipo:'teo', t:'Fiel em toda a minha casa', p:['Deus chamou os três à tenda e defendeu Moisés: aos profetas falo em visões e sonhos; com Moisés, boca a boca (Nm 12:6-8). Moisés era o servo fiel em toda a casa de Deus.','Hebreus cita esse versículo: Moisés foi fiel em toda a casa como servo, mas Cristo, como Filho, sobre a sua própria casa, que somos nós (Hb 3:2-6). Henry nota que, quando Deus se retira, vem o mal: a nuvem se afastou e Miriã estava leprosa.'], src:'Nm 12:4-10; Dt 34:10; Hb 3:1-6; Matthew Henry, Comentário sobre Números 12.'},
  cura:{tipo:'teo', t:'Sete dias fora do arraial', p:['Arão confessou: agimos loucamente (Nm 12:11). Moisés, o ofendido, orou pela irmã com uma das orações mais curtas da Bíblia: Ó Deus, rogo-te que a cures (Nm 12:13).','Deus a curou, mas ela ficou sete dias fora do acampamento, como manda a lei da lepra (Lv 13–14). E o povo inteiro esperou por ela (Nm 12:15). O pecado tem consequência, mas a graça restaura e o povo não abandona os seus.'], src:'Lv 13:46; 14:8; Nm 12:11-16; Dt 24:9; Mt 5:44.'}
 },
 endTitle:'O servo fiel', endText:'Miriã e Arão falaram contra Moisés, dizendo que Deus também falava por eles. Moisés, o homem mais manso da terra, não se defendeu. Deus chamou os três à tenda e disse que com Moisés, servo fiel em toda a sua casa, ele falava boca a boca. Quando a nuvem se afastou, Miriã estava leprosa. Arão pediu perdão, Moisés orou pela cura, e o povo esperou sete dias até Miriã voltar ao acampamento.',
 events:[['Falaram contra Moisés','Nm 12:1'],['Só por Moisés?','Nm 12:2'],['Mui manso','Nm 12:3'],['Fiel em toda a minha casa','Nm 12:7'],['Miriã leprosa','Nm 12:10'],['Ó Deus, cura-a','Nm 12:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Moisés foi fiel em toda a sua casa, como servo... mas Cristo, como Filho, sobre a sua própria casa.','Hb 3:5-6'],['Aprendei de mim, que sou manso e humilde de coração.','Mt 11:29'],['Orai pelos que vos maltratam e vos perseguem.','Mt 5:44']]},
 promessa:{t:'Deus defende os seus servos', ref:'Nm 12:8; Sl 37:5-6'},
 versiculo:{v:'O meu servo Moisés, que é fiel em toda a minha casa', ref:'Nm 12:7'},
 conversa:['O que Miriã e Arão disseram contra Moisés? (Nm 12:2)','Como Deus descreveu Moisés? (Nm 12:7-8)','O que Moisés fez quando Miriã ficou leprosa? (Nm 12:13)'],
 read:'Leiam Números 12:1-13 e Hebreus 3:1-6. Perguntem: como reajo quando sou criticado?',
 estudo:{
  leitura:'Números 12; Salmo 37:1-11; Mateus 5:5,44; Hebreus 3:1-6; Tiago 4:11',
  interpretar:[
   {q:'Qual era o verdadeiro motivo de Miriã e Arão?',
    ops:['Inveja da autoridade de Moisés','Cuidado sincero com a saúde de Moisés','Medo de voltar a passar fome no deserto'],
    com:'Falaram da mulher, mas o que disseram foi: o Senhor não fala também por nós? (Nm 12:2). O pretexto escondia o orgulho.', refs:'Nm 12:1-2; Tg 3:14-16'},
   {q:'Por que Moisés não se defendeu?',
    com:'Porque era mui manso (Nm 12:3). Ele deixou Deus cuidar da sua honra, e Deus o defendeu (Nm 12:4-8). Mansidão não é fraqueza: é confiança em Deus.', refs:'Nm 12:3-8; Sl 37:5-6; 1Pe 2:23'},
   {q:'O que Moisés fez por quem o atacou?',
    ops:['Orou pela cura dela','Pediu que o castigo fosse maior','Ficou calado e satisfeito'],
    com:'Ó Deus, rogo-te que a cures (Nm 12:13). Moisés amou a irmã que o ofendeu, como Jesus ensinou a orar pelos que nos maltratam (Mt 5:44).', refs:'Nm 12:13; Mt 5:44'}
  ],
  comparar:{t:'o servo fiel', passagens:[
    {ref:'Nm 12:7', t:'O meu servo Moisés, que é fiel em toda a minha casa.'},
    {ref:'Hb 3:5-6', t:'Moisés foi fiel em toda a sua casa, como servo... mas Cristo, como Filho.'},
    {ref:'Mt 11:29', t:'Aprendei de mim, que sou manso e humilde de coração.'}],
   q:'O que essas passagens mostram?',
   com:'Moisés foi servo fiel e manso. Cristo é maior: é o Filho fiel, sobre a casa de Deus, que somos nós.'},
  cristo:'Moisés era o homem mais manso da terra e orou por quem o atacou. Jesus é manso e humilde de coração (Mt 11:29); quando o insultavam, não revidava (1Pe 2:23), e na cruz orou: Pai, perdoa-lhes (Lc 23:34). Moisés foi fiel como servo; Cristo é fiel como Filho sobre a casa de Deus (Hb 3:5-6).',
  aplicar:['Quando for criticado, deixe Deus defender você em vez de revidar.','Ore hoje por alguém que magoou você.']
 }});

})();
