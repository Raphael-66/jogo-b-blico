/* Isaías por blocos, lote 3: Is 24 – 39. */
window.CAPS = window.CAPS || [];
(function(){
const JUDA = {era:'juda', eraName:'Judá sozinho: de Ezequias à queda de Jerusalém'};
const ISA = {id:'isaias', nm:'Isaías', k:'old', r:'laA'}, EZE = {id:'ezequias', nm:'Ezequias', r:'laB'};
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judia',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',r:'laA',x:230},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:290}];

/* ===================== Is 24–27 ===================== */
CAPS.push({...JUDA, id:'is-13', title:'Isaías 24–27: tragará a morte para sempre', ref:'Is 24–27',
 scenes:[
  {place:'A terra cambaleia', ref:'Is 24', bg:'redemoinho', cue:'luto', flags:{gente:POVO.slice(0,2)},
   hot:[{n:'terra3',x:300,y:240,label:'A aliança eterna quebrada'}], beats:[
    {nar:'Eis que o Senhor esvazia a terra e a desola. Porque transgridem as leis, mudam os estatutos e quebram a aliança eterna.', ref:'Is 24:1,5'},
    {game:'lacuna', w:'aliança', ops:['cidade','colheita']},
    {nar:'A terra cambaleará como um bêbado. E o Senhor dos Exércitos reinará no monte Sião e em Jerusalém.', ref:'Is 24:20,23'},
    {game:'texto', q:'Por que a terra sofre o juízo em Is 24?', ops:['Porque os homens quebraram a aliança eterna','Por causa do clima','Por acaso'], ref:'Is 24:5', tip:'O pecado alcança toda a terra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O banquete no monte', ref:'Is 25', bg:'templo', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'banquete3',x:300,y:240,label:'O véu sobre os povos'}], beats:[
    {nar:'E o Senhor dos Exércitos dará, neste monte, a todos os povos, uma festa com animais gordos. E destruirá, neste monte, a coberta que cobre todos os povos.', ref:'Is 25:6-7'},
    {who:'Isaías', t:'Aniquilará a morte para sempre, e assim enxugará o Senhor Jeová as lágrimas de todos os rostos.', ref:'Is 25:8'},
    {game:'lacuna', w:'lágrimas', ops:['portas','muralhas']},
    {game:'texto', q:'O que Deus fará com a morte, segundo Is 25:8?', ops:['Aniquilará a morte para sempre','Deixará como está','Só a adiará'], ref:'Is 25:8', tip:'E enxugará as lágrimas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Paz, paz', ref:'Is 26–27', bg:'portas', cue:'alianca', flags:{aberto:true, gente:POVO.slice(1,3)},
   hot:[{n:'pazperfeita',x:300,y:240,label:'Os teus mortos viverão'}], beats:[
    {who:'Isaías', t:'Tu conservarás em paz aquele cuja mente está firme em ti; porque ele confia em ti.', ref:'Is 26:3'},
    {game:'lacuna', w:'paz', ops:['guerra','dúvida']},
    {nar:'Os teus mortos viverão, os teus mortos ressuscitarão; despertai e exultai, os que habitais no pó.', ref:'Is 26:19'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['O Senhor esvazia a terra','Quebram a aliança eterna','A festa para todos os povos','Aniquilará a morte para sempre','Tu conservarás em paz o que confia','Os teus mortos viverão'], ref:'Is 24–27', done:'Depois do juízo sobre toda a terra, Isaías vê um banquete para todos os povos, a morte engolida e os mortos ressuscitando. É o fim da história nas mãos de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Tu conservarás em paz aquele cuja mente está firme em ti; porque ele confia em ti', ref:'Is 26:3'}
  ]}
 ],
 notes:{
  terra3:{tipo:'teo', t:'A aliança eterna quebrada', p:['Os capítulos 24–27 são chamados de "apocalipse de Isaías": depois dos oráculos contra nações específicas, o profeta vê o juízo sobre toda a terra (Is 24:1).','A causa é universal: os homens transgrediram as leis e quebraram a aliança eterna (Is 24:5), talvez a aliança com Noé (Gn 9:16). O fim do capítulo mostra o Senhor reinando em Sião com glória (Is 24:23).'], src:'Gn 9:8-17; Is 24; Rm 1:18-32; Ap 6:12-17.'},
  banquete3:{tipo:'teo', t:'O véu sobre os povos', p:['No monte Sião, Deus prepara um banquete para todos os povos, com as melhores comidas e vinhos (Is 25:6). O véu de luto que cobre as nações seria tirado (Is 25:7).','Ele engolirá a morte para sempre e enxugará as lágrimas de todos os rostos (Is 25:8). Paulo cita este verso sobre a ressurreição (1Co 15:54), e o Apocalipse também (Ap 21:4).'], src:'Is 25:6-9; Mt 8:11; 1Co 15:54-57; Ap 19:9; 21:4.'},
  pazperfeita:{tipo:'teo', t:'Os teus mortos viverão', p:['"Paz, paz" no hebraico de Is 26:3 é uma paz completa para quem tem a mente firme em Deus. A cidade forte do povo tem a salvação por muros (Is 26:1).','Is 26:19 é uma das promessas mais claras de ressurreição do Antigo Testamento: os mortos viverão e se levantarão do pó. Daniel diria o mesmo (Dn 12:2). Em Is 27, Deus vence o Leviatã, a serpente, e cuida de novo da sua vinha.'], src:'Is 26:1-4,19; 27:1-6; Dn 12:2; Jo 11:25; Fp 4:7.'}
 },
 endTitle:'A morte engolida', endText:'Isaías vê o juízo sobre toda a terra: ela é esvaziada e devastada, porque os homens quebraram as leis de Deus e a aliança eterna; a terra cambaleia como um bêbado. Mas o Senhor dos Exércitos reinará no monte Sião. Nesse monte, ele preparará um banquete para todos os povos, tirará o véu de luto que cobre as nações, engolirá a morte para sempre e enxugará as lágrimas de todos os rostos. Naquele dia dirão: este é o nosso Deus, em quem esperamos. O Senhor guardará em perfeita paz quem tem a mente firme nele, porque confia nele. Os seus mortos viverão; os que moram no pó despertarão e cantarão de alegria.',
 events:[['A terra esvaziada','Is 24:1'],['A aliança eterna quebrada','Is 24:5'],['O banquete para todos os povos','Is 25:6'],['A morte aniquilada','Is 25:8'],['Paz a quem confia','Is 26:3'],['Os teus mortos viverão','Is 26:19']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Tragada foi a morte na vitória.','1Co 15:54'],['Deus limpará de seus olhos toda lágrima, e não haverá mais morte.','Ap 21:4'],['Eu sou a ressurreição e a vida.','Jo 11:25']]},
 promessa:{t:'O Senhor aniquilará a morte para sempre', ref:'Is 25:8'},
 versiculo:{v:'Tu conservarás em paz aquele cuja mente está firme em ti; porque ele confia em ti', ref:'Is 26:3'},
 conversa:['Por que a terra é julgada? (Is 24:5)','O que Deus fará com a morte? (Is 25:8)','Quem Deus guarda em paz? (Is 26:3)'],
 read:'Leiam Isaías 25:6-9 e Apocalipse 21:1-5. Perguntem: como essa esperança muda o jeito de enfrentar a morte?',
 estudo:{
  leitura:'Isaías 24–27; Daniel 12:1-3; João 11:23-27; 1 Coríntios 15:50-58; Filipenses 4:6-7; Apocalipse 21:1-5',
  interpretar:[
   {q:'Qual é o alcance do juízo de Is 24?',
    ops:['Toda a terra','Só a Babilônia','Só Judá'],
    com:'Eis que o Senhor esvazia a terra e a desola (Is 24:1).', refs:'Is 24:1-6'},
   {q:'O que acontece no banquete do monte em Is 25?',
    com:'Todos os povos comem, o véu de luto é tirado, a morte é engolida e as lágrimas são enxugadas (Is 25:6-8).', refs:'Is 25:6-9'},
   {q:'Que esperança Is 26:19 dá sobre os mortos?',
    ops:['Que ressuscitarão','Que serão esquecidos','Que virarão anjos'],
    com:'Os teus mortos viverão, os teus mortos ressuscitarão (Is 26:19).', refs:'Is 26:19; Dn 12:2'}
  ],
  comparar:{t:'a morte vencida', passagens:[
    {ref:'Is 25:8', t:'Aniquilará a morte para sempre.'},
    {ref:'1Co 15:54', t:'Tragada foi a morte na vitória.'},
    {ref:'Ap 21:4', t:'E não haverá mais morte, nem pranto, nem clamor, nem dor.'}],
   q:'O que essas passagens mostram?',
   com:'A promessa de Isaías se cumpre na ressurreição de Cristo e será completa na nova criação.'},
  cristo:'Isaías prometeu que Deus engoliria a morte e enxugaria as lágrimas. Jesus chorou diante do túmulo de Lázaro e disse: eu sou a ressurreição e a vida (Jo 11:25,35). Ele mesmo venceu a morte ao ressuscitar, e Paulo canta com as palavras de Isaías: tragada foi a morte na vitória (1Co 15:54). O banquete no monte aponta para as bodas do Cordeiro.',
  aplicar:['Decore Isaías 26:3 e ore com ele quando estiver ansioso.','Console alguém de luto com a promessa de Is 25:8.']
 }});

/* ===================== Is 28–29 ===================== */
CAPS.push({...JUDA, id:'is-14', title:'Isaías 28–29: a pedra angular preciosa', ref:'Is 28–29',
 scenes:[
  {place:'Preceito sobre preceito', ref:'Is 28:1-13', bg:'portas', cue:'luto', flags:{gente:[{id:'sacerdote',nm:'Sacerdote bêbado',r:'laD',x:170},{...ISA, x:240}]},
   hot:[{n:'zombaria',x:300,y:240,label:'A zombaria dos líderes'}], beats:[
    {nar:'Também estes erram por causa do vinho. O sacerdote e o profeta erram por causa da bebida forte.', ref:'Is 28:7'},
    {game:'lacuna', w:'vinho', ops:['ouro','pão']},
    {nar:'Porque é mandamento sobre mandamento, regra sobre regra, um pouco aqui, um pouco ali.', ref:'Is 28:10'},
    {game:'texto', q:'Como os líderes zombavam da mensagem de Isaías?', ops:['Diziam que era repetitiva como lição de criança','Elogiavam o profeta','Choravam'], ref:'Is 28:9-10', tip:'Mandamento sobre mandamento...'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Uma pedra provada em Sião', ref:'Is 28:14-29', bg:'templo', cue:'alianca', flags:{gente:[{...ISA, x:200}]},
   hot:[{n:'pedra2',x:300,y:240,label:'A aliança com a morte'}], beats:[
    {nar:'Os líderes diziam: Fizemos concerto com a morte.', ref:'Is 28:15'},
    {who:'Isaías', t:'Eis que eu assentei em Sião uma pedra, uma pedra já provada, pedra preciosa de esquina, que está bem firme e fundada; aquele que crer não se apresse.', ref:'Is 28:16'},
    {game:'lacuna', w:'pedra', ops:['espada','torre']},
    {game:'texto', q:'O que Deus põe em Sião em Is 28:16?', ops:['Uma pedra preciosa de esquina, provada','Um exército','Uma muralha de ferro'], ref:'Is 28:16', tip:'Quem crer não será abalado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Com os lábios me honra', ref:'Is 29', bg:'santuario', cue:'luto', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'labios2',x:300,y:240,label:'O livro selado'}], beats:[
    {nar:'Este povo se aproxima de mim e, com a sua boca e com os seus lábios, me honra, mas o seu coração se afasta para longe de mim.', ref:'Is 29:13'},
    {game:'lacuna', w:'lábios', ops:['pés','olhos']},
    {nar:'E, naquele dia, os surdos ouvirão as palavras do livro, e os olhos dos cegos as verão.', ref:'Is 29:18'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Os líderes erram por causa do vinho','Mandamento sobre mandamento','Fizemos concerto com a morte','Uma pedra provada em Sião','Com os lábios me honra, o coração longe','Os surdos ouvirão, os cegos verão'], ref:'Is 28–29', done:'Os líderes de Judá zombavam e confiavam em alianças humanas. Deus oferece uma pedra firme em Sião e promete abrir ouvidos surdos e olhos cegos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eis que eu assentei em Sião uma pedra, uma pedra já provada, pedra preciosa de esquina', ref:'Is 28:16'}
  ]}
 ],
 notes:{
  zombaria:{tipo:'hist', t:'A zombaria dos líderes', p:['Isaías começa com Samaria, a "coroa de soberba" dos bêbados de Efraim, que logo cairia (Is 28:1-4). Mas os líderes de Jerusalém faziam o mesmo: sacerdotes e profetas cambaleando de vinho (Is 28:7).','Eles zombavam de Isaías imitando uma lição de criança: "tsav latsav, qav laqav", mandamento sobre mandamento (Is 28:9-10). Deus responde que falaria a eles por gente de língua estranha, os assírios (Is 28:11). Paulo cita esse texto sobre as línguas (1Co 14:21).'], src:'Is 28:1-13; 1Co 14:21.'},
  pedra2:{tipo:'teo', t:'A aliança com a morte', p:['Os líderes se sentiam seguros por uma aliança, provavelmente com o Egito, que Isaías chama de "concerto com a morte" (Is 28:15). Essa segurança seria varrida (Is 28:17-18).','No lugar dela, Deus põe em Sião uma pedra provada, preciosa, de esquina, bem firme; quem crer não precisa correr desesperado (Is 28:16). Pedro e Paulo dizem que essa pedra é Cristo (Rm 9:33; 1Pe 2:6).'], src:'Sl 118:22; Is 28:14-22; Rm 9:33; 1Pe 2:4-7.'},
  labios2:{tipo:'teo', t:'O livro selado', p:['Jerusalém ("Ariel") seria cercada, e o povo estava espiritualmente cego: a visão de Deus era como um livro selado que ninguém conseguia ler (Is 29:1-12).','O motivo: honravam a Deus com os lábios, mas o coração estava longe (Is 29:13). Jesus citou este verso contra os fariseus (Mt 15:7-9). Mas Deus promete que os surdos ouviriam e os cegos veriam (Is 29:18).'], src:'Is 29; Mt 11:5; 15:7-9; Mc 7:6-7.'}
 },
 endTitle:'A pedra provada', endText:'Isaías denunciou os líderes de Efraim e de Jerusalém: sacerdotes e profetas cambaleavam de vinho e zombavam do profeta, como se a sua mensagem fosse lição de criança, mandamento sobre mandamento. Eles diziam: fizemos um acordo com a morte, e o perigo não nos alcançará. Mas Deus disse: estou pondo em Sião uma pedra provada, uma pedra angular preciosa, um fundamento firme; quem crer não precisará fugir. O povo honrava a Deus com os lábios, mas o seu coração estava longe dele, e a visão de Deus era para eles como um livro selado. Mesmo assim, Deus prometeu: naquele dia, os surdos ouvirão as palavras do livro, e os cegos verão.',
 events:[['A coroa de soberba','Is 28:1'],['Erram por causa do vinho','Is 28:7'],['Mandamento sobre mandamento','Is 28:10'],['Concerto com a morte','Is 28:15'],['Uma pedra provada em Sião','Is 28:16'],['Com os lábios me honra','Is 29:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eis que ponho em Sião a pedra principal da esquina, eleita e preciosa.','1Pe 2:6'],['Este povo honra-me com os seus lábios, mas o seu coração está longe de mim.','Mt 15:8'],['Os cegos veem, e os coxos andam... e os surdos ouvem.','Mt 11:5']]},
 promessa:{t:'Quem crer na pedra de Sião não será abalado', ref:'Is 28:16'},
 versiculo:{v:'Eis que eu assentei em Sião uma pedra, uma pedra já provada, pedra preciosa de esquina', ref:'Is 28:16'},
 conversa:['Como os líderes zombavam de Isaías? (Is 28:9-10)','O que Deus pôs em Sião? (Is 28:16)','O que havia de errado no culto do povo? (Is 29:13)'],
 read:'Leiam Isaías 28:16 e 1 Pedro 2:4-7. Perguntem: sobre que pedra eu estou construindo a minha vida?',
 estudo:{
  leitura:'Salmo 118:22-23; Isaías 28–29; Mateus 15:1-9; 21:42; Romanos 9:30-33; 1 Pedro 2:4-8',
  interpretar:[
   {q:'Qual era o "concerto com a morte"?',
    ops:['A falsa segurança em alianças humanas','A doença que matou muita gente na cidade','A lei que punia os assassinos'],
    com:'Fizemos concerto com a morte (Is 28:15); essa segurança seria varrida (Is 28:18).', refs:'Is 28:14-18'},
   {q:'O que é a pedra posta em Sião?',
    com:'Um fundamento provado e firme oferecido por Deus; quem crê nele não é abalado. O Novo Testamento diz que é Cristo (Is 28:16; 1Pe 2:6).', refs:'Is 28:16; 1Pe 2:6'},
   {q:'O que Jesus disse citando Is 29:13?',
    ops:['Que os fariseus honravam a Deus com a boca, mas não com o coração','Que os discípulos deviam falar menos e jejuar mais do que os fariseus','Que ninguém mais precisava honrar a Deus com palavras e cânticos'],
    com:'Este povo honra-me com os seus lábios, mas o seu coração está longe de mim (Mt 15:8).', refs:'Is 29:13; Mt 15:7-9'}
  ],
  comparar:{t:'a pedra de esquina', passagens:[
    {ref:'Sl 118:22', t:'A pedra que os edificadores rejeitaram tornou-se cabeça de esquina.'},
    {ref:'Is 28:16', t:'Pedra preciosa de esquina, que está bem firme e fundada.'},
    {ref:'1Pe 2:7', t:'E assim para vós, os que credes, é preciosa.'}],
   q:'O que essas passagens mostram?',
   com:'A pedra rejeitada pelos homens é a pedra preciosa de Deus: Jesus.'},
  cristo:'Os líderes de Judá confiavam num acordo com a morte, mas Deus oferecia uma pedra firme em Sião. Jesus é essa pedra: rejeitada pelos edificadores, escolhida e preciosa para Deus (1Pe 2:4-7). Ele também abriu os olhos dos cegos e os ouvidos dos surdos (Mt 11:5) e denunciou o culto só de lábios (Mt 15:8).',
  aplicar:['Examine o seu culto: os seus lábios e o seu coração estão juntos?','Identifique uma falsa segurança e troque-a pela confiança em Cristo.']
 }});

/* ===================== Is 30–31 ===================== */
CAPS.push({...JUDA, id:'is-15', title:'Isaías 30–31: em sossego e confiança estaria a vossa força', ref:'Is 30–31',
 scenes:[
  {place:'Descem ao Egito', ref:'Is 30:1-14', bg:'nilo', cue:'luto', flags:{gente:[{id:'embaixador',nm:'Embaixador de Judá',r:'laB',x:200}]},
   hot:[{n:'egito4',x:300,y:240,label:'Raabe, que fica sentada'}], beats:[
    {nar:'Ai dos filhos rebeldes, diz o Senhor, que descem ao Egito e não perguntam à minha boca, para se fortificarem com a força de Faraó.', ref:'Is 30:1-2'},
    {game:'lacuna', w:'Egito', ops:['monte','deserto']},
    {nar:'O povo dizia aos profetas: Não profetizeis para nós o que é reto; dizei-nos coisas aprazíveis.', ref:'Is 30:10'},
    {game:'texto', q:'Qual era o erro de Judá em Is 30:1-2?', ops:['Buscar ajuda no Egito sem consultar a Deus','Orar demais','Ficar em casa'], ref:'Is 30:1-2', tip:'Força de Faraó em vez da força de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Em sossego e confiança', ref:'Is 30:15-26', bg:'tendas', cue:'alianca', flags:{gente:POVO.slice(1,3)},
   hot:[{n:'sossego',x:300,y:240,label:'Este é o caminho'}], beats:[
    {who:'Isaías', t:'Em vos converterdes e em repousardes, estaria a vossa salvação; no sossego e na confiança, estaria a vossa força; mas não quisestes.', ref:'Is 30:15'},
    {game:'lacuna', w:'confiança', ops:['pressa','riqueza']},
    {nar:'Por isso, o Senhor esperará, para ter misericórdia de vós. E os teus ouvidos ouvirão a palavra que está por detrás de ti, dizendo: Este é o caminho; andai nele.', ref:'Is 30:18,21'},
    {game:'texto', q:'Onde estaria a força de Judá?', ops:['No sossego e na confiança em Deus','Nos cavalos do Egito','Nos muros da cidade'], ref:'Is 30:15', tip:'Mas não quiseram.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os egípcios são homens, e não Deus', ref:'Is 31', bg:'portas', cue:'alianca', flags:{gente:[{...ISA, x:200}]},
   hot:[{n:'aves',x:300,y:240,label:'Como as aves que voam'}], beats:[
    {nar:'Porque os egípcios são homens, e não Deus; e os seus cavalos, carne, e não espírito.', ref:'Is 31:3'},
    {game:'lacuna', w:'carne', ops:['ferro','fogo']},
    {nar:'Como as aves voam, assim o Senhor dos Exércitos amparará a Jerusalém; ele a amparará e a livrará.', ref:'Is 31:5'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Descem ao Egito sem perguntar a Deus','Dizei-nos coisas aprazíveis','No sossego e na confiança estaria a força','O Senhor espera para ter misericórdia','Este é o caminho; andai nele','Os egípcios são homens, e não Deus'], ref:'Is 30–31', done:'Judá correu ao Egito em vez de descansar em Deus. Mesmo assim, o Senhor esperava para ter misericórdia e prometia proteger Jerusalém como uma ave protege o ninho.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'No sossego e na confiança estaria a vossa força', ref:'Is 30:15'}
  ]}
 ],
 notes:{
  egito4:{tipo:'hist', t:'Raabe, que fica sentada', p:['No tempo de Ezequias, os conselheiros de Judá queriam uma aliança com o Egito contra a Assíria e mandaram embaixadores com riquezas pelo deserto (Is 30:1-6). Deus não tinha sido consultado.','Isaías chama o Egito de "Raabe, que fica sentada": um monstro que promete muito e não se move (Is 30:7). E o povo pedia aos profetas que só dissessem coisas agradáveis (Is 30:10).'], src:'2Rs 18:21; Is 30:1-14; 36:6; 2Tm 4:3-4.'},
  sossego:{tipo:'teo', t:'Este é o caminho', p:['A salvação viria pela conversão e pelo descanso em Deus; a força, pelo sossego e pela confiança (Is 30:15). Judá preferiu cavalos velozes e acabaria fugindo (Is 30:16-17).','Ainda assim, o Senhor espera para ter misericórdia (Is 30:18). Ele promete mestres que ensinam e uma voz atrás que diz: este é o caminho, andai nele (Is 30:20-21).'], src:'Êx 14:13-14; Sl 46:10; Is 30:15-26; Mt 11:28-29.'},
  aves:{tipo:'teo', t:'Como as aves que voam', p:['"Os egípcios são homens, e não Deus; os seus cavalos, carne, e não espírito" (Is 31:3). Confiar em homens é apoiar-se em algo fraco (Jr 17:5).','O Senhor protegeria Jerusalém como as aves que voam sobre o ninho (Is 31:5). Jesus usou imagem parecida: quantas vezes quis ajuntar os teus filhos como a galinha ajunta os pintinhos (Mt 23:37).'], src:'Sl 91:4; Is 31; Jr 17:5-8; Mt 23:37.'}
 },
 endTitle:'Sossego e confiança', endText:'Deus disse: ai dos filhos rebeldes que fazem planos sem me consultar e descem ao Egito para buscar a proteção do Faraó. O Egito não ajudaria em nada. O povo pedia aos profetas: não nos digam o que é certo, digam coisas agradáveis. Mas o Senhor dizia: na conversão e no descanso está a salvação de vocês; no sossego e na confiança está a sua força; mas vocês não quiseram. Mesmo assim, o Senhor espera para ter misericórdia, e os seus ouvidos ouvirão uma voz dizendo: este é o caminho, andem nele. Os egípcios são homens, não Deus; os seus cavalos são carne, não espírito. Como as aves voam sobre o ninho, o Senhor protegerá Jerusalém.',
 events:[['Descem ao Egito','Is 30:2'],['Dizei-nos coisas aprazíveis','Is 30:10'],['No sossego e na confiança','Is 30:15'],['O Senhor espera para ter misericórdia','Is 30:18'],['Este é o caminho','Is 30:21'],['Os egípcios são homens, e não Deus','Is 31:3']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Vinde a mim... e eu vos aliviarei.','Mt 11:28'],['Eu sou o caminho, e a verdade, e a vida.','Jo 14:6'],['Quantas vezes quis eu ajuntar os teus filhos, como a galinha ajunta os seus pintos.','Mt 23:37']]},
 promessa:{t:'O Senhor espera para ter misericórdia', ref:'Is 30:18'},
 versiculo:{v:'No sossego e na confiança estaria a vossa força', ref:'Is 30:15'},
 conversa:['Onde Judá buscou ajuda? (Is 30:2)','Onde estaria a força do povo? (Is 30:15)','O que a voz diria por detrás? (Is 30:21)'],
 read:'Leiam Isaías 30:15-21 e Mateus 11:28-30. Perguntem: em que tenho buscado força em vez de descansar em Deus?',
 estudo:{
  leitura:'Êxodo 14:13-14; Salmo 46; Isaías 30–31; Jeremias 17:5-8; Mateus 11:28-30; 23:37',
  interpretar:[
   {q:'Por que ir ao Egito era um pecado?',
    ops:['Porque buscavam força em Faraó sem consultar a Deus','Porque a lei proibia qualquer viagem para fora da terra de Canaã','Porque os cavalos do Egito eram fracos e caros demais para Judá'],
    com:'Descem ao Egito e não perguntam à minha boca (Is 30:2).', refs:'Is 30:1-7'},
   {q:'O que significa "no sossego e na confiança estaria a vossa força"?',
    com:'Que a verdadeira força vem de voltar para Deus e descansar nele, não de correr atrás de soluções humanas (Is 30:15).', refs:'Is 30:15-17'},
   {q:'Como Deus responde mesmo à recusa do povo?',
    ops:['Espera para ter misericórdia e guia pelo caminho','Fica calado e entrega o povo para sempre aos seus inimigos','Obriga o povo a obedecer, tirando dele a escolha'],
    com:'O Senhor esperará, para ter misericórdia de vós (Is 30:18).', refs:'Is 30:18-21'}
  ],
  comparar:{t:'confiar em Deus ou no homem', passagens:[
    {ref:'Is 31:3', t:'Os egípcios são homens, e não Deus.'},
    {ref:'Jr 17:5,7', t:'Maldito o varão que confia no homem... bendito o varão que confia no Senhor.'},
    {ref:'Sl 46:10', t:'Aquietai-vos e sabei que eu sou Deus.'}],
   q:'O que essas passagens mostram?',
   com:'A Bíblia chama sempre a deixar de confiar no braço humano e descansar em Deus.'},
  cristo:'Isaías chamou o povo ao descanso e à confiança, mas eles não quiseram. Jesus faz o mesmo convite: vinde a mim, e eu vos aliviarei (Mt 11:28). Ele quis ajuntar Jerusalém como a ave ajunta os filhotes (Mt 23:37), e ele é o caminho de que fala a voz: este é o caminho, andai nele (Jo 14:6).',
  aplicar:['Antes de uma decisão, pare e pergunte a Deus em oração.','Separe um momento de silêncio e descanso diante de Deus esta semana.']
 }});

/* ===================== Is 32–33 ===================== */
CAPS.push({...JUDA, id:'is-16', title:'Isaías 32–33: um rei reinará com justiça', ref:'Is 32–33',
 scenes:[
  {place:'Como sombra de grande rocha', ref:'Is 32:1-8', bg:'deserto', cue:'alianca', flags:{gente:[{id:'rei',nm:'Rei justo',r:'laB',x:200}]},
   hot:[{n:'rocha2',x:300,y:240,label:'Esconderijo contra o vento'}], beats:[
    {nar:'Eis que reinará um rei com justiça. E será aquele varão como um esconderijo contra o vento, e como um refúgio contra a tempestade, como ribeiros de águas em lugares secos, e como a sombra de uma grande rocha em terra sedenta.', ref:'Is 32:1-2'},
    {game:'lacuna', w:'rocha', ops:['árvore','casa']},
    {game:'texto', q:'Como é descrito o rei justo de Is 32?', ops:['Como refúgio, ribeiro e sombra de rocha','Como guerreiro cruel','Como juiz distante'], ref:'Is 32:2', tip:'Ele protege e refresca.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Até que se derrame o Espírito', ref:'Is 32:9-20', bg:'campina', cue:'alianca', flags:{gente:POVO.slice(1,3)},
   hot:[{n:'espirito2',x:300,y:240,label:'O deserto vira campo fértil'}], beats:[
    {nar:'Até que se derrame sobre nós o Espírito lá do alto; então, o deserto se tornará em campo fértil. E o efeito da justiça será paz, e repouso e segurança para sempre.', ref:'Is 32:15,17'},
    {game:'lacuna', w:'Espírito', ops:['vento','orvalho']},
    {game:'texto', q:'O que acontece quando o Espírito é derramado?', ops:['O deserto vira campo fértil, e vem paz','Tudo seca','Vem a guerra'], ref:'Is 32:15-17', tip:'O fruto da justiça é paz.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os teus olhos verão o rei na sua formosura', ref:'Is 33', bg:'portas', cue:'alianca', flags:{gloria:true, aberto:true, gente:POVO},
   hot:[{n:'rei4',x:300,y:240,label:'O Senhor é o nosso rei'}], beats:[
    {nar:'Quem dentre nós habitará com as labaredas eternas? O que anda em justiça e fala o que é reto. Os teus olhos verão o rei na sua formosura.', ref:'Is 33:14-15,17'},
    {who:'Isaías', t:'Porque o Senhor é o nosso juiz; o Senhor é o nosso legislador; o Senhor é o nosso rei; ele nos salvará.', ref:'Is 33:22'},
    {game:'lacuna', w:'rei', ops:['servo','vizinho']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Reinará um rei com justiça','Como sombra de grande rocha','Até que se derrame o Espírito','O deserto em campo fértil','Os teus olhos verão o rei na sua formosura','O Senhor é o nosso rei; ele nos salvará'], ref:'Is 32–33', done:'Isaías vê um rei justo que protege como rocha, o Espírito derramado transformando o deserto, e o próprio Senhor como juiz, legislador e rei que salva.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor é o nosso rei; ele nos salvará', ref:'Is 33:22'}
  ]}
 ],
 notes:{
  rocha2:{tipo:'teo', t:'Esconderijo contra o vento', p:['Depois de tantos líderes bêbados e conselheiros que correram ao Egito, Isaías anuncia um rei que reinaria com justiça e príncipes que governariam com juízo (Is 32:1).','Esse rei seria abrigo contra a tempestade, água no deserto e sombra de rocha numa terra quente (Is 32:2). Os olhos dos que veem não se fechariam, e o tolo não seria mais chamado de nobre (Is 32:3-5).'], src:'2Sm 23:3-4; Sl 72; Is 9:7; 11:4-5; 32:1-8.'},
  espirito2:{tipo:'teo', t:'O deserto vira campo fértil', p:['Isaías avisa as mulheres despreocupadas de Jerusalém de que viria a desolação (Is 32:9-14). Mas só até que o Espírito fosse derramado do alto (Is 32:15).','Então o deserto vira campo fértil e a justiça produz paz, repouso e segurança para sempre (Is 32:15-17). Joel e Ezequiel prometem o mesmo derramar do Espírito, que aconteceu em Pentecostes (Jl 2:28; At 2:17).'], src:'Is 32:9-20; 44:3; Ez 36:26-27; Jl 2:28; At 2:16-18.'},
  rei4:{tipo:'teo', t:'O Senhor é o nosso rei', p:['Isaías 33 olha para o assírio destruidor e para a libertação de Jerusalém (Is 33:1-12). Quem pode morar perto do fogo santo de Deus? O que anda em justiça (Is 33:14-16; Sl 15).','Os olhos do povo veriam o rei na sua formosura, e Jerusalém seria morada tranquila (Is 33:17,20). O Senhor reúne em si as três funções: juiz, legislador e rei, e ele salva (Is 33:22).'], src:'Sl 15; 24:3-4; Is 33; Jo 1:14; Ap 22:3-4.'}
 },
 endTitle:'O rei na sua formosura', endText:'Isaías anuncia: um rei reinará com justiça, e os príncipes governarão com retidão. Cada um deles será como um abrigo contra o vento, um refúgio contra a tempestade, como rios de água no deserto e a sombra de uma grande rocha numa terra cansada. A desolação viria, até que o Espírito fosse derramado do alto; então o deserto se tornaria campo fértil, e o fruto da justiça seria paz, descanso e segurança para sempre. Quem pode morar perto do fogo santo de Deus? Quem anda com justiça e fala a verdade. Os seus olhos verão o rei na sua beleza. Porque o Senhor é o nosso juiz, o Senhor é o nosso legislador, o Senhor é o nosso rei; ele nos salvará.',
 events:[['Um rei com justiça','Is 32:1'],['A sombra de uma grande rocha','Is 32:2'],['O Espírito derramado','Is 32:15'],['O efeito da justiça será paz','Is 32:17'],['O rei na sua formosura','Is 33:17'],['O Senhor é o nosso rei','Is 33:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Derramarei do meu Espírito sobre toda a carne.','At 2:17'],['Vimos a sua glória, como a glória do Unigênito do Pai.','Jo 1:14'],['Verão o seu rosto.','Ap 22:4']]},
 promessa:{t:'O Senhor é o nosso rei; ele nos salvará', ref:'Is 33:22'},
 versiculo:{v:'O Senhor é o nosso rei; ele nos salvará', ref:'Is 33:22'},
 conversa:['Como é o rei justo? (Is 32:2)','O que acontece quando o Espírito é derramado? (Is 32:15)','O que o Senhor é para o seu povo? (Is 33:22)'],
 read:'Leiam Isaías 32:1-2,15-17 e Atos 2:14-21. Perguntem: onde o Espírito de Deus tem transformado desertos em campos férteis?',
 estudo:{
  leitura:'Salmo 15; Isaías 32–33; Joel 2:28-32; João 1:14-18; Atos 2:14-21; Apocalipse 22:1-5',
  interpretar:[
   {q:'Com que imagens o rei justo é descrito?',
    ops:['Abrigo, refúgio, ribeiros e sombra de rocha','Espada, trono, coroa e carros de guerra','Leão, fogo, tempestade e montanha alta'],
    com:'Como um esconderijo contra o vento... como a sombra de uma grande rocha em terra sedenta (Is 32:2).', refs:'Is 32:1-2'},
   {q:'O que o derramar do Espírito produz em Is 32?',
    com:'Transforma o deserto em campo fértil e faz a justiça produzir paz, repouso e segurança (Is 32:15-17).', refs:'Is 32:15-17'},
   {q:'Quais três papéis o Senhor tem em Is 33:22?',
    ops:['Juiz, legislador e rei','Pastor, sacerdote e soldado','Pai, irmão e amigo'],
    com:'O Senhor é o nosso juiz; o Senhor é o nosso legislador; o Senhor é o nosso rei (Is 33:22).', refs:'Is 33:22'}
  ],
  comparar:{t:'o Espírito derramado', passagens:[
    {ref:'Is 32:15', t:'Até que se derrame sobre nós o Espírito lá do alto.'},
    {ref:'Jl 2:28', t:'Derramarei o meu Espírito sobre toda a carne.'},
    {ref:'At 2:17', t:'Do meu Espírito derramarei sobre toda a carne.'}],
   q:'O que essas passagens mostram?',
   com:'A promessa dos profetas se cumpriu em Pentecostes, depois que Cristo foi exaltado.'},
  cristo:'Isaías anuncia um rei justo que é abrigo como a sombra de uma grande rocha, e diz: os teus olhos verão o rei na sua formosura. Jesus é esse rei; João diz: vimos a sua glória (Jo 1:14). Depois de subir ao céu, ele derramou o Espírito prometido (At 2:33), e um dia os seus servos verão o seu rosto (Ap 22:4).',
  aplicar:['Agradeça a Jesus por ser abrigo nas suas tempestades.','Ore pedindo que o Espírito transforme um "deserto" da sua vida.']
 }});

/* ===================== Is 34–35 ===================== */
CAPS.push({...JUDA, id:'is-17', title:'Isaías 34–35: o deserto florescerá como a rosa', ref:'Is 34–35',
 scenes:[
  {place:'O dia da vingança', ref:'Is 34', bg:'deserto', cue:'luto', flags:{noite:true},
   hot:[{n:'edom',x:300,y:240,label:'Edom, o inimigo antigo'}], beats:[
    {nar:'Porque será o dia da vingança do Senhor, ano de retribuições pela luta de Sião. Buscai no livro do Senhor e lede.', ref:'Is 34:8,16'},
    {game:'lacuna', w:'livro', ops:['rio','campo']},
    {game:'texto', q:'Onde Isaías manda buscar a confirmação das suas palavras?', ops:['No livro do Senhor','Nas estrelas','Com os adivinhos'], ref:'Is 34:16', tip:'A Palavra se cumpre.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O deserto florescerá', ref:'Is 35:1-4', bg:'campina', cue:'alianca', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'rosa',x:300,y:240,label:'Fortalecei as mãos fracas'}], beats:[
    {who:'Isaías', t:'O deserto e os lugares secos se alegrarão disto; e o ermo exultará e florescerá como a rosa.', ref:'Is 35:1'},
    {game:'lacuna', w:'rosa', ops:['pedra','areia']},
    {nar:'Confortai as mãos fracas e fortalecei os joelhos trementes. Dizei aos turbados de coração: Esforçai-vos e não temais; eis que o vosso Deus virá e vos salvará.', ref:'Is 35:3-4'},
    {game:'texto', q:'O que dizer aos turbados de coração?', ops:['Não temais; o vosso Deus virá e vos salvará','Desistam','Fujam'], ref:'Is 35:4', tip:'Ânimo para os fracos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Caminho Santo', ref:'Is 35:5-10', bg:'estrada', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'caminho4',x:300,y:240,label:'Os cegos verão'}], beats:[
    {nar:'Então, os olhos dos cegos serão abertos, e os ouvidos dos surdos se abrirão. Então, os coxos saltarão como cervos, e a língua dos mudos cantará.', ref:'Is 35:5-6'},
    {game:'lacuna', w:'cervos', ops:['pedras','leões']},
    {nar:'E ali haverá um alto caminho, um caminho que se chamará o Caminho Santo. E os resgatados do Senhor voltarão e virão a Sião com júbilo.', ref:'Is 35:8,10'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['O dia da vingança do Senhor','Buscai no livro do Senhor','O deserto florescerá como a rosa','Fortalecei as mãos fracas','Os cegos verão e os coxos saltarão','Os resgatados voltarão a Sião com júbilo'], ref:'Is 34–35', done:'Do juízo sobre Edom, Isaías passa à restauração: o deserto florindo, os fracos animados, os doentes curados e os resgatados voltando a Sião pelo Caminho Santo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eis que o vosso Deus virá e vos salvará', ref:'Is 35:4'}
  ]}
 ],
 notes:{
  edom:{tipo:'hist', t:'Edom, o inimigo antigo', p:['Isaías 34 é um oráculo contra as nações e, em especial, contra Edom, os descendentes de Esaú, que sempre se opuseram a Israel (Is 34:5; Ob 1:10-14). A terra viraria lugar de corujas e espinhos (Is 34:11-15).','Isaías desafia: busquem no livro do Senhor e leiam; nenhuma dessas coisas faltará (Is 34:16). A Palavra escrita é a garantia.'], src:'Gn 25:30; Sl 137:7; Is 34; Ob 1:10-15.'},
  rosa:{tipo:'teo', t:'Fortalecei as mãos fracas', p:['Isaías 35 é o contraste exato do capítulo 34: Edom vira deserto; o deserto do povo de Deus vira jardim, com a glória do Líbano e do Carmelo (Is 35:1-2).','Por isso, quem está fraco deve ser animado: fortalecei as mãos fracas e os joelhos trementes; o vosso Deus virá e vos salvará (Is 35:3-4). Hebreus usa estas palavras para encorajar os cristãos (Hb 12:12).'], src:'Is 35:1-4; 40:9-11; Hb 12:12-13.'},
  caminho4:{tipo:'teo', t:'Os cegos verão', p:['Quando Deus vem salvar, os cegos veem, os surdos ouvem, os coxos saltam e os mudos cantam (Is 35:5-6). Quando João Batista perguntou se Jesus era o Cristo, Jesus respondeu com essas palavras (Mt 11:4-5).','Haverá um Caminho Santo pelo deserto, seguro e sem leões, por onde os resgatados voltam a Sião com alegria eterna (Is 35:8-10).'], src:'Is 35:5-10; 51:11; Mt 11:2-6; Jo 14:6; At 9:2.'}
 },
 endTitle:'O Caminho Santo', endText:'Isaías anunciou o dia da vingança do Senhor contra as nações e contra Edom: a sua terra seria tomada por espinhos e animais selvagens. Procurem no livro do Senhor e leiam: nada disso vai faltar. Mas para o povo de Deus vem o contrário: o deserto e a terra seca se alegrarão, e o lugar vazio florescerá como a rosa. Fortaleçam as mãos cansadas e os joelhos que tremem; digam aos de coração aflito: sejam fortes, não tenham medo; o seu Deus virá e os salvará. Então os olhos dos cegos se abrirão, os ouvidos dos surdos também; o coxo saltará como o cervo e a língua do mudo cantará. E haverá ali o Caminho Santo, por onde os resgatados do Senhor voltarão a Sião com cânticos.',
 events:[['O dia da vingança','Is 34:8'],['Buscai no livro do Senhor','Is 34:16'],['O deserto florescerá','Is 35:1'],['Fortalecei as mãos fracas','Is 35:3'],['Os cegos verão','Is 35:5'],['O Caminho Santo','Is 35:8']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Os cegos veem, e os coxos andam... os surdos ouvem.','Mt 11:5'],['Tornai a levantar as mãos cansadas e os joelhos desconjuntados.','Hb 12:12'],['Eu sou o caminho.','Jo 14:6']]},
 promessa:{t:'O vosso Deus virá e vos salvará', ref:'Is 35:4'},
 versiculo:{v:'Eis que o vosso Deus virá e vos salvará', ref:'Is 35:4'},
 conversa:['Onde buscar a confirmação das profecias? (Is 34:16)','O que acontecerá com o deserto? (Is 35:1)','O que acontecerá com os cegos e coxos? (Is 35:5-6)'],
 read:'Leiam Isaías 35:3-6 e Mateus 11:2-6. Perguntem: como Jesus mostrou que era o Deus que vinha salvar?',
 estudo:{
  leitura:'Obadias 1:10-15; Isaías 34–35; Mateus 11:2-6; Lucas 7:18-23; Hebreus 12:12-13',
  interpretar:[
   {q:'Por que Edom é citado em Is 34?',
    ops:['Porque era o inimigo antigo de Israel, símbolo das nações rebeldes','Porque era a cidade onde Isaías nasceu e onde foi perseguido pelo rei','Porque era o único povo que tinha ajudado Israel nos tempos do exílio'],
    com:'Será o dia da vingança do Senhor, ano de retribuições pela luta de Sião (Is 34:8).', refs:'Is 34:5-8'},
   {q:'Por que devemos fortalecer as mãos fracas?',
    com:'Porque Deus vem salvar; essa esperança dá ânimo aos fracos e aflitos (Is 35:3-4).', refs:'Is 35:3-4'},
   {q:'Como Jesus usou Is 35:5-6?',
    ops:['Para mostrar a João Batista que era o Cristo','Para pedir a João que continuasse batizando o povo','Para ensinar os discípulos a curar os doentes'],
    com:'Os cegos veem, e os coxos andam... (Mt 11:5).', refs:'Mt 11:2-6'}
  ],
  comparar:{t:'os sinais da salvação', passagens:[
    {ref:'Is 35:5-6', t:'Os olhos dos cegos serão abertos... os coxos saltarão como cervos.'},
    {ref:'Mt 11:5', t:'Os cegos veem, e os coxos andam.'},
    {ref:'At 3:8', t:'E, saltando, pôs-se em pé, e andou.'}],
   q:'O que essas passagens mostram?',
   com:'Os milagres de Jesus e dos apóstolos mostraram que o Deus de Isaías 35 tinha chegado.'},
  cristo:'Isaías disse: o vosso Deus virá e vos salvará; então os cegos verão e os coxos saltarão. Quando João Batista, na prisão, perguntou se Jesus era o Cristo, Jesus mandou dizer: os cegos veem, os coxos andam, os surdos ouvem (Mt 11:4-5). Jesus é o Deus que veio salvar, e também o Caminho por onde os resgatados voltam para casa (Jo 14:6).',
  aplicar:['Encoraje alguém cansado esta semana com Is 35:4.','Agradeça por um "deserto" que Deus já fez florescer na sua vida.']
 }});

/* ===================== Is 36–37 ===================== */
CAPS.push({...JUDA, id:'is-18', title:'Isaías 36–37: Senaqueribe e a oração de Ezequias, segundo Isaías', ref:'Is 36–37',
 scenes:[
  {place:'O aqueduto do tanque superior', ref:'Is 36', bg:'portas', cue:'luto', flags:{gente:[{id:'rabsaque',nm:'Rabsaqué',r:'laD',x:150},{id:'eliaquim',nm:'Eliaquim',r:'laA',x:230}]},
   hot:[{n:'rabsaque2',x:300,y:240,label:'O mesmo lugar de Acaz'}], beats:[
    {nar:'Rabsaqué parou junto ao aqueduto do tanque superior e gritou: Que confiança é esta em que confias? Não vos engane Ezequias, dizendo: O Senhor nos livrará.', ref:'Is 36:2,4,18'},
    {game:'lacuna', w:'confiança', ops:['muralha','espada']},
    {nar:'Mas eles se calaram e não lhe responderam palavra, porque havia mandado do rei, dizendo: Não lhe respondereis.', ref:'Is 36:21'},
    {game:'texto', q:'O que Rabsaqué tentou fazer com o povo?', ops:['Tirar a confiança deles em Deus','Fazer as pazes de verdade','Pedir ajuda'], ref:'Is 36:4,18', tip:'Que confiança é esta?'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ezequias estende a carta', ref:'Is 37:1-20', bg:'templo', cue:'alianca', flags:{gente:[{...EZE, x:200}]},
   hot:[{n:'carta',x:300,y:240,label:'Diante do Senhor'}], beats:[
    {nar:'Ezequias recebeu as cartas, subiu à Casa do Senhor e as estendeu perante o Senhor.', ref:'Is 37:14'},
    {who:'Ezequias', t:'Agora, pois, ó Senhor, nosso Deus, livra-nos da sua mão, e assim saberão todos os reinos da terra que só tu és o Senhor.', ref:'Is 37:20'},
    {game:'lacuna', w:'reinos', ops:['muros','rios']},
    {game:'texto', q:'O que Ezequias fez com a carta de ameaça?', ops:['Estendeu-a diante do Senhor no templo','Queimou-a','Respondeu com insultos'], ref:'Is 37:14', tip:'Levou o problema a Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O anjo do Senhor', ref:'Is 37:21-38', bg:'arraial', cue:'luto', flags:{noite:true},
   hot:[{n:'livramento',x:300,y:240,label:'Cento e oitenta e cinco mil'}], beats:[
    {nar:'Então, Isaías mandou dizer a Ezequias: Porque me fizeste petição acerca de Senaqueribe, rei da Assíria, eu defenderei esta cidade, para a livrar, por amor de mim e por amor do meu servo Davi.', ref:'Is 37:21,35'},
    {game:'lacuna', w:'Davi', ops:['Saul','Acaz']},
    {nar:'Então, saiu o anjo do Senhor e feriu no arraial dos assírios cento e oitenta e cinco mil.', ref:'Is 37:36'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Rabsaqué junto ao aqueduto','Que confiança é esta?','O povo se calou','Ezequias estende a carta perante o Senhor','Livra-nos, para que saibam que só tu és o Senhor','O anjo feriu o arraial dos assírios'], ref:'Is 36–37', done:'No mesmo lugar onde Acaz não quis confiar, Ezequias levou a ameaça a Deus. O Senhor defendeu Jerusalém por amor do seu nome e de Davi.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Livra-nos da sua mão, e assim saberão todos os reinos da terra que só tu és o Senhor', ref:'Is 37:20'}
  ]}
 ],
 notes:{
  rabsaque2:{tipo:'hist', t:'O mesmo lugar de Acaz', p:['Em 701 a.C., Senaqueribe tomou as cidades fortificadas de Judá e mandou o seu oficial Rabsaqué a Jerusalém (Is 36:1-2). Ele parou junto ao aqueduto do tanque superior: o mesmo lugar onde Isaías tinha chamado Acaz à fé (Is 7:3).','Rabsaqué zombou de toda confiança: no Egito, em Ezequias e no próprio Senhor (Is 36:4-20). Esta história aparece também em 2 Reis 18–19 e 2 Crônicas 32; Isaías a põe no centro do seu livro como prova de que a fé vence.'], src:'2Rs 18:13-37; 2Cr 32:1-19; Is 7:3; 36.'},
  carta:{tipo:'teo', t:'Diante do Senhor', p:['Ezequias rasgou as vestes, foi ao templo e mandou chamar Isaías (Is 37:1-2). Quando chegou outra carta de ameaça, ele a abriu diante do Senhor (Is 37:14).','A oração começa pela grandeza de Deus, Criador do céu e da terra, e termina com o motivo mais alto: que todos os reinos saibam que só ele é o Senhor (Is 37:16-20).'], src:'Is 37:1-20; Fp 4:6-7; 1Pe 5:7.'},
  livramento:{tipo:'hist', t:'Cento e oitenta e cinco mil', p:['Deus respondeu por Isaías com um poema contra o orgulho de Senaqueribe: eu porei o meu anzol no teu nariz e te farei voltar pelo caminho por onde vieste (Is 37:29).','Naquela noite, o anjo do Senhor feriu 185 mil no arraial assírio, e Senaqueribe voltou a Nínive, onde foi morto pelos próprios filhos no templo do seu deus (Is 37:36-38). Os anais assírios contam o cerco, mas não falam de tomar Jerusalém.'], src:'2Rs 19:35-37; 2Cr 32:20-23; Is 37:21-38.'}
 },
 endTitle:'Só tu és o Senhor', endText:'Senaqueribe, rei da Assíria, tomou as cidades de Judá e mandou o comandante Rabsaqué a Jerusalém com um grande exército. Parado junto ao aqueduto, ele gritou em hebraico para o povo ouvir: em que vocês estão confiando? Não deixem Ezequias enganar vocês dizendo que o Senhor vai livrá-los; os deuses das outras nações não livraram ninguém. O povo ficou calado, como o rei tinha mandado. Quando Ezequias recebeu a carta de ameaça, subiu ao templo e a abriu diante do Senhor, orando: livra-nos, para que todos os reinos saibam que só tu és o Senhor. Isaías trouxe a resposta: eu defenderei esta cidade por amor de mim e de Davi. Naquela noite, o anjo do Senhor feriu 185 mil no arraial assírio.',
 events:[['Senaqueribe sobe contra Judá','Is 36:1'],['Rabsaqué junto ao aqueduto','Is 36:2'],['Que confiança é esta?','Is 36:4'],['A carta perante o Senhor','Is 37:14'],['Só tu és o Senhor','Is 37:20'],['O anjo feriu o arraial','Is 37:36']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não estejais inquietos por coisa alguma; antes, as vossas petições sejam em tudo conhecidas diante de Deus.','Fp 4:6'],['Lançando sobre ele toda a vossa ansiedade.','1Pe 5:7'],['Se Deus é por nós, quem será contra nós?','Rm 8:31']]},
 promessa:{t:'O Senhor defende o seu povo por amor do seu nome', ref:'Is 37:35'},
 versiculo:{v:'Livra-nos da sua mão, e assim saberão todos os reinos da terra que só tu és o Senhor', ref:'Is 37:20'},
 conversa:['Onde Rabsaqué parou para falar? (Is 36:2)','O que Ezequias fez com a carta? (Is 37:14)','Como Deus livrou Jerusalém? (Is 37:36)'],
 read:'Leiam Isaías 37:14-20 e Filipenses 4:6-7. Perguntem: que "carta" eu preciso estender diante do Senhor hoje?',
 estudo:{
  leitura:'2 Reis 18:13 – 19:37; Isaías 7:1-9; 36–37; Romanos 8:31-39; Filipenses 4:6-7; 1 Pedro 5:6-7',
  interpretar:[
   {q:'Por que é significativo que Rabsaqué parou junto ao aqueduto do tanque superior?',
    ops:['Porque foi ali que Acaz recusou confiar em Deus anos antes','Porque ali ficava a sepultura dos reis, lugar sagrado para Judá','Porque era o único lugar da cidade que não tinha muros de pedra'],
    com:'Parou junto ao aqueduto do tanque superior (Is 36:2; compare Is 7:3).', refs:'Is 7:3; 36:2'},
   {q:'Como foi a oração de Ezequias?',
    com:'Ele estendeu a carta diante de Deus, exaltou o Criador e pediu livramento para que todas as nações soubessem que só ele é o Senhor (Is 37:14-20).', refs:'Is 37:14-20'},
   {q:'Por amor de quem Deus defendeu Jerusalém?',
    ops:['Por amor de si mesmo e do seu servo Davi','Por amor de Ezequias e dos sacrifícios que ele ofereceu','Por amor do templo e do ouro que havia dentro dele'],
    com:'Eu defenderei esta cidade... por amor de mim e por amor do meu servo Davi (Is 37:35).', refs:'Is 37:35'}
  ],
  comparar:{t:'Acaz e Ezequias', passagens:[
    {ref:'Is 7:12', t:'Não o pedirei, nem tentarei ao Senhor.'},
    {ref:'Is 37:14', t:'Ezequias... subiu à Casa do Senhor e as estendeu perante o Senhor.'},
    {ref:'Is 7:9', t:'Se o não crerdes, certamente não ficareis firmes.'}],
   q:'O que essas passagens mostram?',
   com:'No mesmo lugar e diante da mesma ameaça, a incredulidade de Acaz contrasta com a fé de Ezequias.'},
  cristo:'Deus livrou Jerusalém "por amor do meu servo Davi". Jesus é o Filho de Davi, e é por amor dele que Deus salva o seu povo de um inimigo muito maior: o pecado e a morte. Na cruz, os inimigos zombaram como Rabsaqué: confiou em Deus, livre-o agora (Mt 27:43). Mas Deus o livrou da morte na ressurreição, e em Cristo podemos levar toda ansiedade a ele (1Pe 5:7).',
  aplicar:['Escreva uma preocupação e ore "estendendo-a" diante de Deus, como Ezequias.','Peça que Deus aja na sua vida para que outros saibam que só ele é o Senhor.']
 }});

/* ===================== Is 38–39 ===================== */
CAPS.push({...JUDA, id:'is-19', title:'Isaías 38–39: o cântico de Ezequias curado', ref:'Is 38–39',
 scenes:[
  {place:'Põe em ordem a tua casa', ref:'Is 38:1-8', bg:'palacio', cue:'luto', flags:{gente:[{...EZE, x:170, ex:'chora'},{...ISA, x:240}]},
   hot:[{n:'sombra',x:300,y:240,label:'A sombra que volta dez graus'}], beats:[
    {nar:'Naqueles dias, Ezequias adoeceu de uma enfermidade mortal. Isaías lhe disse: Põe em ordem a tua casa, porque morrerás.', ref:'Is 38:1'},
    {nar:'Então, virou Ezequias o seu rosto para a parede e orou ao Senhor, e chorou muitíssimo.', ref:'Is 38:2-3'},
    {game:'lacuna', w:'parede', ops:['janela','porta']},
    {game:'texto', q:'Que resposta Deus deu à oração de Ezequias?', ops:['Ouvi a tua oração, vi as tuas lágrimas; acrescentarei quinze anos','Nenhuma','Que morreria naquele dia'], ref:'Is 38:5', tip:'E deu um sinal no relógio de sol.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Lançaste para trás das tuas costas', ref:'Is 38:9-22', bg:'templo', cue:'alianca', flags:{gente:[{...EZE, x:200}]},
   hot:[{n:'cantico2',x:300,y:240,label:'O cântico escrito'}], beats:[
    {who:'Ezequias', t:'Eis que foi para minha paz que tive grande amargura; mas a ti agradou livrar a minha alma da cova da corrupção, porque lançaste para trás das tuas costas todos os meus pecados.', ref:'Is 38:17'},
    {game:'lacuna', w:'costas', ops:['mãos','portas']},
    {game:'texto', q:'O que Deus fez com os pecados de Ezequias?', ops:['Lançou-os para trás das suas costas','Guardou-os para depois','Mostrou-os a todos'], ref:'Is 38:17', tip:'Perdão completo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os mensageiros da Babilônia', ref:'Is 39', bg:'palacio', cue:'luto', flags:{gente:[{...EZE, x:150},{id:'babilonio',nm:'Mensageiro da Babilônia',r:'laD',x:230}]},
   hot:[{n:'tesouros',x:300,y:240,label:'Tudo o que há na minha casa'}], beats:[
    {nar:'Merodaque-Baladã, rei da Babilônia, enviou cartas e um presente a Ezequias. E Ezequias lhes mostrou a casa do seu tesouro; nada houve que lhes não mostrasse.', ref:'Is 39:1-2'},
    {nar:'Então, disse Isaías a Ezequias: Eis que virão dias em que tudo quanto houver em tua casa será levado para a Babilônia.', ref:'Is 39:5-6'},
    {game:'lacuna', w:'Babilônia', ops:['Assíria','Etiópia']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Ezequias adoece de morte','Vira o rosto para a parede e ora','Deus acrescenta quinze anos','Lançaste para trás os meus pecados','Mostra os tesouros aos babilônios','Tudo será levado para a Babilônia'], ref:'Is 38–39', done:'Ezequias foi curado e cantou o perdão de Deus, mas depois se exibiu diante da Babilônia. Isaías anunciou o exílio, e assim o livro prepara a mensagem de consolo dos capítulos 40 em diante.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Lançaste para trás das tuas costas todos os meus pecados', ref:'Is 38:17'}
  ]}
 ],
 notes:{
  sombra:{tipo:'hist', t:'A sombra que volta dez graus', p:['Ezequias ficou doente por volta do tempo da invasão assíria (Is 38:1,6). Ao receber a notícia da morte, virou-se para a parede e chorou diante de Deus (Is 38:2-3).','Deus respondeu: ouvi a tua oração e vi as tuas lágrimas; acrescentarei quinze anos (Is 38:5). O sinal foi a sombra voltar dez degraus no relógio de sol de Acaz (Is 38:8; 2Rs 20:8-11).'], src:'2Rs 20:1-11; 2Cr 32:24; Is 38:1-8; Tg 5:15-16.'},
  cantico2:{tipo:'teo', t:'O cântico escrito', p:['Curado, Ezequias escreveu um salmo (Is 38:9-20). Ele descreve a angústia da morte como uma tenda desmontada e um tecido cortado do tear (Is 38:12).','O ponto alto: Deus lançou todos os seus pecados para trás das costas (Is 38:17). O que Deus põe para trás, ele não olha mais. Miqueias diz que Deus lança os pecados nas profundezas do mar (Mq 7:19).'], src:'Sl 103:12; Is 38:9-22; Mq 7:18-19; Hb 8:12.'},
  tesouros:{tipo:'hist', t:'Tudo o que há na minha casa', p:['Merodaque-Baladã era um líder babilônio que lutava contra a Assíria e procurava aliados (Is 39:1). Ezequias, lisonjeado, mostrou-lhe todos os tesouros (Is 39:2). Crônicas diz que o seu coração se elevou, e Deus o deixou para prová-lo (2Cr 32:25,31).','Isaías anunciou que tudo seria levado para a Babilônia, e que descendentes de Ezequias serviriam no palácio de lá (Is 39:6-7). Isso se cumpriu um século depois (Dn 1:1-6). O capítulo 39 é a ponte para o consolo do capítulo 40.'], src:'2Rs 20:12-19; 2Cr 32:25-31; Is 39; Dn 1:1-6.'}
 },
 endTitle:'Para trás das costas', endText:'Naqueles dias, Ezequias ficou doente, à beira da morte, e Isaías lhe disse: ponha em ordem a sua casa, porque você vai morrer. Ezequias virou o rosto para a parede, orou e chorou muito. Deus mandou Isaías voltar: ouvi a sua oração e vi as suas lágrimas; vou acrescentar quinze anos à sua vida. Como sinal, a sombra voltou dez degraus no relógio de sol. Curado, Ezequias escreveu um cântico: tu livraste a minha vida da cova, porque lançaste para trás das tuas costas todos os meus pecados. Depois, mensageiros do rei da Babilônia vieram visitá-lo, e ele lhes mostrou todos os seus tesouros. Isaías anunciou: virão dias em que tudo isso será levado para a Babilônia.',
 events:[['Ezequias adoece','Is 38:1'],['O rosto para a parede','Is 38:2'],['Quinze anos a mais','Is 38:5'],['A sombra volta dez graus','Is 38:8'],['Os pecados para trás das costas','Is 38:17'],['Tudo será levado para a Babilônia','Is 39:6']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A oração da fé salvará o doente.','Tg 5:15'],['Dos seus pecados e das suas prevaricações não me lembrarei mais.','Hb 8:12'],['Não ajunteis tesouros na terra.','Mt 6:19']]},
 promessa:{t:'Deus lança os pecados para trás das suas costas', ref:'Is 38:17'},
 versiculo:{v:'Lançaste para trás das tuas costas todos os meus pecados', ref:'Is 38:17'},
 conversa:['O que Ezequias fez ao saber que ia morrer? (Is 38:2)','O que Deus fez com os pecados dele? (Is 38:17)','Qual foi o erro de Ezequias com os babilônios? (Is 39:2)'],
 read:'Leiam Isaías 38:1-5,17 e Hebreus 8:12. Perguntem: eu creio que Deus já pôs os meus pecados para trás?',
 estudo:{
  leitura:'2 Reis 20; 2 Crônicas 32:24-33; Salmo 103:8-14; Isaías 38–39; Miqueias 7:18-20; Tiago 5:13-16',
  interpretar:[
   {q:'Como Deus respondeu ao choro de Ezequias?',
    ops:['Ouviu, viu as lágrimas e acrescentou quinze anos','Negou o pedido, mas lhe prometeu um filho no lugar da vida','Curou-o na hora, sem dizer quanto tempo ainda viveria'],
    com:'Ouvi a tua oração e vi as tuas lágrimas; eis que acrescentarei aos teus dias quinze anos (Is 38:5).', refs:'Is 38:1-8'},
   {q:'O que quer dizer "lançaste para trás das tuas costas todos os meus pecados"?',
    com:'Que Deus perdoou completamente e não olha mais para aqueles pecados (Is 38:17; Mq 7:19).', refs:'Is 38:17'},
   {q:'Por que mostrar os tesouros aos babilônios foi um erro?',
    ops:['Porque Ezequias agiu com orgulho e confiou na aliança e na riqueza','Porque os tesouros eram do templo, e só os sacerdotes podiam mostrá-los','Porque os babilônios roubaram tudo naquela mesma noite e fugiram'],
    com:'Nada houve em sua casa... que Ezequias lhes não mostrasse (Is 39:2; 2Cr 32:25).', refs:'Is 39:1-7; 2Cr 32:25,31'}
  ],
  comparar:{t:'pecados esquecidos', passagens:[
    {ref:'Is 38:17', t:'Lançaste para trás das tuas costas todos os meus pecados.'},
    {ref:'Mq 7:19', t:'Lançarás todos os seus pecados nas profundezas do mar.'},
    {ref:'Hb 8:12', t:'Dos seus pecados e das suas prevaricações não me lembrarei mais.'}],
   q:'O que essas passagens mostram?',
   com:'O perdão de Deus é completo, e em Cristo ele é garantido pela nova aliança.'},
  cristo:'Ezequias foi curado e recebeu quinze anos, mas um dia morreu, e a sua casa foi levada à Babilônia. O Filho de Davi maior não recebeu apenas anos a mais: venceu a morte para sempre na ressurreição. Pelo seu sangue, Deus faz o que Ezequias cantou: põe os nossos pecados para trás e não se lembra mais deles (Hb 8:12; 10:17).',
  aplicar:['Agradeça a Deus porque, em Cristo, os seus pecados foram lançados para trás.','Peça a Deus que guarde o seu coração do orgulho depois de uma bênção.']
 }});

})();
