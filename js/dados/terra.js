/* Era 3 — A terra e os juízes: Josué, Juízes e Rute.
   Regras: texto seguindo a ARC de perto, cada linha com o seu versículo; só fala quem o texto diz que falou;
   Deus nunca é desenhado. Linha teológica: docs/linha-teologica.md. */
window.CAPS = window.CAPS || [];
(function(){
const JOSUE = {id:'josue', nm:'Josué', r:'laE'}, CALEBE = {id:'calebe', nm:'Calebe', k:'old', r:'laB'};
const RAABE = {id:'raabe', nm:'Raabe', k:'woman', r:'laE'}, GIDEAO = {id:'gideao', nm:'Gideão', r:'laC'};
const SANSAO = {id:'sansao', nm:'Sansão', r:'laA'}, RUTE = {id:'rute', nm:'Rute', k:'woman', r:'laB'};
const NOEMI = {id:'noemi', nm:'Noemi', k:'woman', r:'laD'}, BOAZ = {id:'boaz', nm:'Boaz', k:'old', r:'laA'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:120},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:280}];
const ERA = {era:'terra', eraName:'A terra e os juízes'};

/* ===================== Raabe e Jericó ===================== */
CAPS.push({...ERA, id:'jerico', title:'Raabe e Jericó', ref:'Js 1–6',
 scenes:[
  {place:'O fio de escarlata', ref:'Js 1:1-9; 2:1-21', bg:'jerico', cue:'sonho', flags:{cordao:true, gente:[{...RAABE, x:200},{id:'espia',nm:'Espia',r:'laD',x:140},{id:'espia',nm:'Espia',r:'laC',x:260}]},
   hot:[{n:'raabe-fe',x:270,y:290,label:'O fio na janela'}], beats:[
    {who:'O Senhor', t:'Esforça-te e tem bom ânimo; não pasmes, nem te espantes, porque o Senhor, teu Deus, é contigo por onde quer que andares.', ref:'Js 1:9'},
    {nar:'Josué enviou dois espias a Jericó, e eles entraram na casa de uma mulher chamada Raabe, que os escondeu no telhado, debaixo das canas do linho.', ref:'Js 2:1,6'},
    {who:'Raabe', t:'Bem sei que o Senhor vos deu esta terra; porque o Senhor, vosso Deus, é Deus em cima nos céus e embaixo na terra.', ref:'Js 2:9,11'},
    {game:'texto', q:'O que Raabe confessou sobre o Senhor?', ops:['Que ele é Deus em cima nos céus e embaixo na terra','Que ele era o deus só de Israel','Que Jericó era mais forte'], ref:'Js 2:11', tip:'Ela tinha ouvido o que Deus fez no mar Vermelho.'},
    {nar:'Os espias disseram que, quando Israel entrasse, ela atasse à janela aquele cordão de fio de escarlata, e toda a sua casa seria guardada.', ref:'Js 2:18-19'},
    {game:'lacuna', w:'escarlata', ops:['ouro','linho']},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A pé enxuto pelo Jordão', ref:'Js 3–4', bg:'jordao', cue:'abraao', flags:{seco:true, arca:true, pedras:true, gente:[{...JOSUE, x:120}, {id:'povo',nm:'Israelita',k:'woman',r:'laE',x:270}]},
   hot:[{n:'jordao-pedras',x:300,y:300,label:'As doze pedras'}], beats:[
    {nar:'Quando os sacerdotes que levavam a arca molharam os pés nas águas do Jordão, as águas que vinham de cima pararam como um montão, e todo o Israel passou a pé enxuto.', ref:'Js 3:15-17'},
    {game:'lacuna', w:'arca', ops:['tenda','espada']},
    {nar:'Josué levantou doze pedras, tiradas do meio do Jordão, uma por tribo, em Gilgal.', ref:'Js 4:8,20'},
    {who:'Josué', t:'Quando vossos filhos perguntarem: Que vos significam estas pedras? direis: Israel passou em seco este Jordão.', ref:'Js 4:21-22'},
    {game:'texto', q:'Para que serviam as doze pedras de Gilgal?', ops:['Para os filhos perguntarem e ouvirem o que Deus fez','Para construir um muro','Para marcar a fronteira com Moabe'], ref:'Js 4:21-24', tip:'Eram um memorial.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O muro caiu abaixo', ref:'Js 6:1-25', bg:'jerico', cue:'alianca', flags:{arca:true, gente:[{...JOSUE, x:200}, ...POVO]},
   hot:[{n:'jerico-lugar',x:200,y:240,label:'Jericó na arqueologia'}], beats:[
    {who:'O Senhor', t:'Olha, tenho dado na tua mão a Jericó, e ao seu rei, e aos seus homens valentes.', ref:'Js 6:2'},
    {nar:'Seis dias rodearam a cidade uma vez, com a arca e sete sacerdotes tocando buzinas; no sétimo dia, sete vezes.', ref:'Js 6:3-4,15'},
    {game:'ordem', prompt:'Ponha a tomada de Jericó em ordem.', items:['Raabe esconde os espias','Israel passa o Jordão a pé enxuto','As doze pedras em Gilgal','Seis dias de voltas ao redor da cidade','No sétimo dia, sete voltas e o grito','O muro cai, e Raabe é poupada'], ref:'Js 2–6', done:'A vitória não veio de armas: veio da palavra do Senhor e da fé.'},
    {set:{caidos:true, arca:false}, nar:'O povo gritou com grande grita, e o muro caiu abaixo, e o povo subiu à cidade.', ref:'Js 6:20'},
    {nar:'Assim deu Josué vida à prostituta Raabe, e à casa de seu pai, e a tudo quanto tinha.', ref:'Js 6:25'},
    {game:'lacuna', w:'Raabe', ops:['Acã','Miriã']},
    {game:'quem', ops:['O Senhor','Raabe','Josué'], ref:'Js 1–6', done:'O Senhor promete, Raabe crê, Josué obedece.', items:[
      {t:'Esforça-te e tem bom ânimo.', who:'O Senhor', ref:'Js 1:9'},
      {t:'Bem sei que o Senhor vos deu esta terra.', who:'Raabe', ref:'Js 2:9'},
      {t:'Que vos significam estas pedras?', who:'Josué', ref:'Js 4:21'},
      {t:'Tenho dado na tua mão a Jericó.', who:'O Senhor', ref:'Js 6:2'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Esforça-te e tem bom ânimo; o Senhor, teu Deus, é contigo por onde quer que andares', ref:'Js 1:9'}
  ]}
 ],
 notes:{
  'raabe-fe':{tipo:'teo', t:'O fio de escarlata', p:['Raabe era cananeia e prostituta, e mesmo assim creu: o Senhor é Deus em cima nos céus e embaixo na terra (Js 2:11). Hebreus a põe na galeria da fé (Hb 11:31), e Tiago, entre os que mostraram a fé por obras (Tg 2:25).','O fio vermelho na janela lembra o sangue nas portas da Páscoa: a casa marcada era poupada. E Raabe entrou na linhagem de Cristo: Salmom gerou Boaz de Raabe (Mt 1:5).'], src:'Js 2:8-21; 6:22-25; Mt 1:5; Hb 11:31; Tg 2:25.'},
  'jordao-pedras':{tipo:'teo', t:'As doze pedras', p:['As pedras eram para as crianças perguntarem e os pais contarem o que Deus fez (Js 4:6-7,21-24). A fé passa de geração em geração pela memória das obras de Deus.','O Jordão aberto repete o mar Vermelho (Js 4:23): o Deus que tirou o povo do Egito é o mesmo que o põe na terra. Josué, cujo nome é o mesmo de Jesus em hebraico, leva o povo à herança (Hb 4:8).'], src:'Js 3:14-17; 4:1-24; Sl 78:4-7; Hb 4:8.'},
  'jerico-lugar':{tipo:'hist', t:'Jericó na arqueologia', p:['Jericó é Tell es-Sultan, junto a um grande oásis. John Garstang, nos anos 1930, achou muros caídos e os ligou a Josué; Kathleen Kenyon, nos anos 1950, datou a destruição de antes; outros, como Bryant Wood, defenderam de novo a ligação. A questão continua debatida.','O texto diz que a cidade foi queimada, mas o ouro, a prata e o cobre foram para o tesouro do Senhor (Js 6:24), e que os muros caíram, e não foram derrubados por máquinas.'], src:'Js 6:20-24; Hb 11:30.'}
 },
 endTitle:'Pela fé os muros caíram', endText:'Raabe creu e atou o fio de escarlata à janela. Israel passou o Jordão a pé enxuto e levantou doze pedras. Depois de sete dias de voltas, o muro de Jericó caiu, e a casa de Raabe foi poupada.',
 events:[['Esforça-te e tem bom ânimo','Js 1:9'],['Raabe esconde os espias','Js 2:6'],['O fio de escarlata na janela','Js 2:18'],['O Jordão a pé enxuto','Js 3:17'],['Doze pedras em Gilgal','Js 4:20'],['O muro caiu abaixo','Js 6:20']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Pela fé caíram os muros de Jericó.','Hb 11:30'],['Pela fé Raabe, a meretriz, não pereceu com os incrédulos.','Hb 11:31'],['Salmom gerou, de Raabe, a Boaz.','Mt 1:5']]},
 promessa:{t:'O Senhor é com o seu povo e cumpre a palavra dada a Abraão', ref:'Js 1:3-9; 21:43-45'},
 versiculo:{v:'Esforça-te e tem bom ânimo; o Senhor, teu Deus, é contigo por onde quer que andares', ref:'Js 1:9'},
 conversa:['O que Raabe tinha ouvido sobre o Senhor, e o que ela confessou? (Js 2:9-11)','Para que serviam as doze pedras do Jordão? (Js 4:6-7)','Como caíram os muros de Jericó? (Js 6:20; Hb 11:30)'],
 read:'Leiam Josué 2:8-21 e 6:20-25, e depois Mateus 1:5. Perguntem: o que a história de Raabe ensina sobre a graça?',
 estudo:{
  leitura:'Josué 1–6; Hebreus 11:30-31; Tiago 2:25; Mateus 1:5',
  interpretar:[
   {q:'Por que Raabe, uma cananeia, foi salva?',
    ops:['Porque creu no Senhor e mostrou a fé escondendo os espias','Porque era a mulher mais importante da cidade','Porque fugiu antes da batalha'],
    com:'Raabe ouviu o que Deus tinha feito e creu (Js 2:9-11). Hebreus diz: pela fé Raabe não pereceu (Hb 11:31); Tiago acrescenta que a fé dela se mostrou nas obras, quando recolheu os mensageiros (Tg 2:25). A graça alcançou alguém de fora do povo e a pôs na linhagem do Messias (Mt 1:5).', refs:'Js 2:9-11; Hb 11:31; Tg 2:25'},
   {q:'Por que Deus mandou levantar pedras de memória no Jordão?',
    com:'Para que os filhos perguntassem e os pais contassem: Israel passou em seco este Jordão (Js 4:21-22). Deus sabe que esquecemos depressa. A Ceia do Senhor também é memória: fazei isto em memória de mim (Lc 22:19). Lembrar o que Deus fez sustenta a fé no presente.', refs:'Js 4:6-7,21-24; Lc 22:19'},
   {q:'Segundo Hebreus 11:30, como caíram os muros de Jericó?',
    ops:['Pela fé','Por um terremoto sem relação com Deus','Pelas máquinas de guerra de Israel'],
    com:'Pela fé caíram os muros de Jericó, sendo rodeados durante sete dias (Hb 11:30). O plano de Deus parecia sem sentido do ponto de vista militar: andar em volta, tocar buzinas e gritar. A vitória foi do Senhor, para que ninguém se gloriasse.', refs:'Js 6:1-20; Hb 11:30'}
  ],
  comparar:{t:'o sinal que salva', passagens:[
    {ref:'Êx 12:13', t:'O sangue nas portas: vendo o sangue, passarei por cima de vós.'},
    {ref:'Js 2:18-19', t:'O fio de escarlata na janela: quem estiver na casa será guardado.'},
    {ref:'Ef 1:7', t:'Em Cristo temos a redenção pelo seu sangue, a remissão das ofensas.'}],
   q:'O que essas passagens mostram?',
   com:'Na Páscoa e em Jericó, houve um sinal vermelho e uma casa onde se estava seguro no dia do juízo. Os dois apontam para o sangue de Cristo, em quem temos redenção. Quem está nele está a salvo.'},
  cristo:'Josué, cujo nome em hebraico é o mesmo de Jesus, levou o povo à terra prometida. Mas Hebreus diz que Josué não deu o descanso verdadeiro (Hb 4:8). Jesus é o Capitão da nossa salvação (Hb 2:10), que nos leva ao descanso de Deus. E Raabe, salva pelo fio de escarlata, entrou na linhagem de Cristo (Mt 1:5): a graça alcança até os de fora.',
  aplicar:['Que "pedras de memória" você pode contar a alguém sobre o que Deus fez na sua vida?','Raabe creu tendo só ouvido falar de Deus. O que você já ouviu dele e ainda não respondeu com fé?']
 }});

/* ===================== A terra repartida e a escolha de Josué ===================== */
CAPS.push({...ERA, id:'terra-repartida', title:'Dá-me este monte: a terra repartida', ref:'Js 13–24',
 scenes:[
  {place:'Dá-me este monte', ref:'Js 14:6-15', bg:'hebrom', cue:'abraao', flags:{gente:[{...CALEBE, x:160},{...JOSUE, x:240}]},
   hot:[{n:'calebe',x:260,y:270,label:'Perseverou'}], beats:[
    {who:'Calebe', t:'Quarenta anos tinha eu quando Moisés me enviou a espiar a terra; e eu perseverei em seguir o Senhor, meu Deus.', ref:'Js 14:7-8'},
    {who:'Calebe', t:'Agora, pois, dá-me este monte de que o Senhor falou naquele dia.', ref:'Js 14:12'},
    {game:'lacuna', w:'monte', ops:['vale','rio']},
    {nar:'Josué abençoou Calebe e lhe deu Hebrom em herança, porque perseverara em seguir o Senhor, Deus de Israel. Calebe tinha então oitenta e cinco anos.', ref:'Js 14:10,13-14'},
    {game:'texto', q:'Que idade Calebe tinha quando pediu o monte?', ops:['Oitenta e cinco anos','Quarenta anos','Cento e vinte anos'], ref:'Js 14:10', tip:'Ele tinha quarenta quando espiou a terra, e esperou mais 45 anos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Cidades de refúgio', ref:'Js 18:1; 20:1-9; 21:43-45', bg:'tendas', cue:'sonho', flags:{gente:[{...JOSUE, x:200}]},
   hot:[{n:'refugio',x:200,y:250,label:'Um lugar para fugir'}], beats:[
    {nar:'Toda a congregação se ajuntou em Siló e ali armou a tenda da congregação; e Josué repartiu a terra por sortes.', ref:'Js 18:1,10'},
    {nar:'O Senhor mandou separar cidades de refúgio, para que fugisse para ali o homicida que matasse alguém sem querer.', ref:'Js 20:2-3'},
    {game:'texto', q:'Para quem eram as cidades de refúgio?', ops:['Para quem matasse alguém sem querer','Para os inimigos de Israel','Para os sacerdotes descansarem'], ref:'Js 20:3', tip:'Leia o versículo 3.'},
    {nar:'Palavra alguma falhou de todas as boas palavras que o Senhor falara à casa de Israel; tudo se cumpriu.', ref:'Js 21:45'},
    {game:'lacuna', w:'falhou', ops:['mudou','sobrou']},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Eu e a minha casa', ref:'Js 24:1-31', bg:'siquem', cue:'alianca', flags:{gente:[{...JOSUE, x:200}, ...POVO]},
   hot:[{n:'escolha',x:200,y:250,label:'Escolhei hoje'}], beats:[
    {nar:'Josué ajuntou todas as tribos em Siquém e lembrou a história desde Tera, além do rio, até a terra que Deus lhes deu.', ref:'Js 24:1-13'},
    {who:'Josué', t:'Escolhei hoje a quem sirvais; porém eu e a minha casa serviremos ao Senhor.', ref:'Js 24:15'},
    {game:'lacuna', w:'casa', ops:['tribo','cidade']},
    {who:'O povo', t:'Nunca nos aconteça que deixemos o Senhor para servirmos a outros deuses.', ref:'Js 24:16'},
    {nar:'Josué fez concerto com o povo naquele dia, em Siquém, e pôs uma grande pedra debaixo do carvalho, junto ao santuário do Senhor. Depois morreu, com cento e dez anos.', ref:'Js 24:25-29'},
    {game:'quem', ops:['Calebe','Josué','O povo'], ref:'Js 14–24', done:'Calebe pede a herança, Josué escolhe servir ao Senhor, e o povo promete.', items:[
      {t:'Dá-me este monte.', who:'Calebe', ref:'Js 14:12'},
      {t:'Eu e a minha casa serviremos ao Senhor.', who:'Josué', ref:'Js 24:15'},
      {t:'Nunca nos aconteça que deixemos o Senhor.', who:'O povo', ref:'Js 24:16'}]},
    {game:'rota', map:'canaa', at:'jerico', stops:['silo','siquem'], prompt:'Trace o caminho de Josué na terra: de Jericó até Siquém.', ref:'Js 6 – 24',
     legs:['Depois de repartir a terra em Siló, Josué reuniu as tribos mais ao norte.'], refs:['Js 18:1','Js 24:1'],
     tips:['Onde ficou o tabernáculo, ao norte de Betel.','A cidade entre os montes Ebal e Gerizim.'],
     done:'De Jericó a Siló e a Siquém: o mesmo lugar onde Abrão levantou o primeiro altar (Gn 12:6-7).'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Porém eu e a minha casa serviremos ao Senhor', ref:'Js 24:15'}
  ]}
 ],
 notes:{
  calebe:{tipo:'teo', t:'Perseverou em seguir o Senhor', p:['Calebe tinha sido um dos dois espias fiéis (Nm 14:24). Esperou 45 anos e, com 85, pediu justamente a região dos gigantes, Hebrom (Js 14:12-15). A fé que olhou para Deus em Cades não envelheceu.','Hebrom é a terra de Abraão, onde estava a cova de Macpela (Gn 23). A herança de Calebe ficou no lugar onde os patriarcas esperaram a promessa.'], src:'Nm 14:24; Js 14:6-15; 15:13-14.'},
  refugio:{tipo:'teo', t:'Um lugar para fugir', p:['Seis cidades, espalhadas pela terra, para que ninguém ficasse longe demais de um refúgio (Js 20:7-8). Quem fugia para ela estava protegido do vingador do sangue (Nm 35:9-15).','Hebreus diz que nós, os que pomos o nosso refúgio em reter a esperança proposta, temos firme consolação (Hb 6:18). Cristo é o refúgio do pecador: quem foge para ele está seguro.'], src:'Nm 35:9-34; Js 20:1-9; Hb 6:18-20.'},
  escolha:{tipo:'teo', t:'Escolhei hoje', p:['Josué lembrou a graça antes de pedir a decisão: Deus tirou Abraão de além do rio, onde a família servia a outros deuses (Js 24:2-3), e deu a terra sem que o povo a merecesse (Js 24:13). A escolha de servir ao Senhor é resposta a essa graça.','A decisão de Josué incluía a casa: a fé é vivida em família. O povo prometeu muito, mas Juízes mostra que logo esqueceu (Jz 2:10). Só um coração novo, dado por Deus, permanece.'], src:'Js 24:1-28; Jz 2:7-10.'}
 },
 endTitle:'Palavra alguma falhou', endText:'Calebe pediu o monte prometido, a terra foi repartida em Siló, e as cidades de refúgio foram separadas. Em Siquém, Josué lembrou a graça de Deus e disse: eu e a minha casa serviremos ao Senhor.',
 events:[['Calebe pede Hebrom','Js 14:12'],['A tenda em Siló','Js 18:1'],['As cidades de refúgio','Js 20:2'],['Palavra alguma falhou','Js 21:45'],['Eu e a minha casa serviremos ao Senhor','Js 24:15'],['Morre Josué','Js 24:29']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Nós, os que pomos o nosso refúgio em reter a esperança proposta, temos firme consolação.','Hb 6:18'],['Todas quantas promessas há de Deus são nele sim; e por ele o Amém.','2Co 1:20'],['Se Josué lhes houvesse dado repouso, não falaria depois disso de outro dia.','Hb 4:8']]},
 promessa:{t:'Todas as boas palavras do Senhor se cumprem', ref:'Js 21:45; 2Co 1:20'},
 versiculo:{v:'Porém eu e a minha casa serviremos ao Senhor', ref:'Js 24:15'},
 conversa:['O que Calebe pediu, e por quê? (Js 14:8-12)','Para que serviam as cidades de refúgio? (Js 20:2-3)','O que Josué decidiu pela sua casa? (Js 24:15)'],
 read:'Leiam Josué 21:43-45 e 24:14-18, e depois Hebreus 6:17-20. Perguntem: em que Cristo é o nosso refúgio?',
 estudo:{
  leitura:'Josué 14; 20; 21:43-45; 24; Números 35:9-15; Hebreus 4:8-10; 6:17-20',
  interpretar:[
   {q:'O que Josué 21:45 afirma sobre as promessas de Deus?',
    ops:['Nenhuma falhou; todas se cumpriram','Algumas falharam por culpa de Deus','Foram esquecidas'],
    com:'Palavra alguma falhou de todas as boas palavras que o Senhor falara (Js 21:45). A terra prometida a Abraão em Gênesis 12:7 estava agora nas mãos dos seus descendentes. Paulo diz que todas as promessas de Deus são "sim" em Cristo (2Co 1:20).', refs:'Gn 12:7; Js 21:43-45; 2Co 1:20'},
   {q:'Em que as cidades de refúgio apontam para Cristo?',
    com:'O homicida corria para a cidade e ficava a salvo enquanto vivesse o sumo sacerdote (Nm 35:25). O pecador foge para Cristo e está seguro, e o nosso Sumo Sacerdote vive para sempre (Hb 7:24-25). Hebreus usa a mesma linguagem: os que pomos o nosso refúgio na esperança (Hb 6:18).', refs:'Nm 35:9-28; Js 20; Hb 6:18; 7:24-25'},
   {q:'Segundo Hebreus 4:8-9, Josué deu ao povo o descanso final?',
    ops:['Não: ainda resta um repouso para o povo de Deus','Sim: o descanso terminou em Josué','Hebreus não fala de Josué'],
    com:'Se Josué lhes houvesse dado repouso, não falaria depois disso de outro dia. Portanto, resta ainda um repouso para o povo de Deus (Hb 4:8-9). A terra era uma figura; o descanso verdadeiro está em Cristo.', refs:'Hb 4:1-11'}
  ],
  comparar:{t:'escolher a quem servir', passagens:[
    {ref:'Js 24:15', t:'Escolhei hoje a quem sirvais; eu e a minha casa serviremos ao Senhor.'},
    {ref:'1Rs 18:21', t:'Até quando coxeareis entre dois pensamentos? Se o Senhor é Deus, segui-o.'},
    {ref:'Jo 6:68-69', t:'Senhor, para quem iremos nós? Tu tens as palavras da vida eterna.'}],
   q:'O que essas passagens mostram sobre seguir a Deus?',
   com:'Josué, Elias e Pedro mostram a mesma escolha: servir ao Senhor ou aos ídolos. A resposta de Pedro é a mais completa: não há para onde ir fora de Cristo, porque só ele tem as palavras da vida eterna.'},
  cristo:'Josué dividiu a terra, mas o povo precisaria de um descanso maior (Hb 4:8). Cristo é o verdadeiro Josué, que nos dá herança incorruptível (1Pe 1:4). É a cidade de refúgio para onde o pecador foge (Hb 6:18). Nele todas as promessas de Deus são sim e amém (2Co 1:20).',
  aplicar:['Que promessa de Deus você precisa lembrar hoje de que "não falha"?','Como seria, na prática, dizer esta semana: eu e a minha casa serviremos ao Senhor?']
 }});

/* ===================== O ciclo dos juízes e Gideão ===================== */
CAPS.push({...ERA, id:'juizes', title:'Gideão: o Senhor é paz', ref:'Jz 6–8',
 scenes:[
  {place:'O Senhor é paz', ref:'Jz 6:1-24', bg:'eira', cue:'sonho', flags:{gente:[{...GIDEAO, x:200}]},
   hot:[{n:'anjo-senhor',x:280,y:260,label:'O Anjo do Senhor'}], beats:[
    {nar:'Os midianitas oprimiam Israel sete anos. Gideão malhava o trigo no lagar, para o esconder dos midianitas, quando o Anjo do Senhor lhe apareceu.', ref:'Jz 6:1-6,11'},
    {who:'O Anjo do Senhor', t:'O Senhor é contigo, varão valoroso.', ref:'Jz 6:12'},
    {who:'Gideão', t:'Ai, Senhor meu, com que livrarei a Israel? Eis que a minha família é a mais pobre em Manassés, e eu, o menor na casa de meu pai.', ref:'Jz 6:15'},
    {game:'texto', q:'Como Gideão via a si mesmo?', ops:['O menor da casa mais pobre de Manassés','O homem mais forte de Israel','Um rei escolhido'], ref:'Jz 6:15', tip:'Ele se achava pequeno demais.'},
    {nar:'Gideão edificou ali um altar ao Senhor e lhe chamou: O Senhor é paz.', ref:'Jz 6:24'},
    {game:'lacuna', w:'paz', ops:['força','guerra']},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O altar de Baal e o velo', ref:'Jz 6:25-40', bg:'eira', cue:'alianca', flags:{velo:true, gente:[{...GIDEAO, x:200}]},
   hot:[{n:'velo',x:200,y:300,label:'O velo de lã'}], beats:[
    {nar:'Naquela mesma noite, o Senhor mandou Gideão derribar o altar de Baal que era de seu pai e cortar o bosque. Gideão o fez de noite, com dez homens, porque temia a casa de seu pai.', ref:'Jz 6:25-27'},
    {nar:'Os homens da cidade queriam matá-lo, mas Joás, seu pai, disse: Se é deus, por si mesmo contenda. E chamaram a Gideão Jerubaal.', ref:'Jz 6:30-32'},
    {game:'lacuna', w:'contenda', ops:['dorme','fuja']},
    {who:'Gideão', t:'Se hás de livrar a Israel por minha mão, como tens dito, eis que eu porei um velo de lã na eira.', ref:'Jz 6:36-37'},
    {nar:'O velo ficou molhado e a terra seca. Na noite seguinte, Gideão pediu o contrário, e Deus fez assim: só o velo ficou seco, e em toda a terra havia orvalho.', ref:'Jz 6:38-40'},
    {game:'texto', q:'O que Gideão fez primeiro, antes de enfrentar Midiã?', ops:['Derribou o altar de Baal da casa do seu pai','Juntou um exército de cem mil','Fez as pazes com os midianitas'], ref:'Jz 6:25-27', tip:'A reforma começou em casa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Espada do Senhor e de Gideão', ref:'Jz 7:1 – 8:27', bg:'eira', cue:'abraao', flags:{noite:true, tochas:true, gente:[{...GIDEAO, x:200}]},
   hot:[{n:'trezentos',x:200,y:240,label:'Trezentos homens'}], beats:[
    {who:'O Senhor', t:'Muito é o povo que está contigo, para eu dar os midianitas em sua mão; a fim de que Israel se não glorie contra mim, dizendo: A minha mão me livrou.', ref:'Jz 7:2'},
    {nar:'De trinta e dois mil, ficaram trezentos. Gideão deu a cada um uma buzina e um cântaro vazio, com uma tocha dentro.', ref:'Jz 7:3-8,16'},
    {game:'lacuna', w:'trezentos', ops:['três mil','trinta']},
    {nar:'Tocaram as buzinas, quebraram os cântaros e gritaram: Espada do Senhor e de Gideão! E o Senhor tornou a espada de um contra o outro no arraial de Midiã.', ref:'Jz 7:20-22'},
    {who:'Gideão', t:'Sobre vós eu não dominarei, nem tampouco meu filho; o Senhor sobre vós dominará.', ref:'Jz 8:23'},
    {nar:'Mas Gideão fez um éfode do ouro dos despojos e o pôs na sua cidade, em Ofra; e todo o Israel se prostituiu ali após ele, e foi por tropeço a Gideão e à sua casa.', ref:'Jz 8:24-27'},
    {game:'texto', q:'Por que o Senhor reduziu o exército de Gideão?', ops:['Para que Israel não dissesse que a sua mão o livrou','Porque faltava comida','Porque os soldados eram covardes demais'], ref:'Jz 7:2', tip:'Está na primeira fala do Senhor.'},
    {game:'quem', ops:['O Anjo do Senhor','Gideão','O Senhor'], ref:'Jz 6–8', done:'O Senhor chama um homem fraco e vence com poucos, para que a glória seja dele.', items:[
      {t:'O Senhor é contigo, varão valoroso.', who:'O Anjo do Senhor', ref:'Jz 6:12'},
      {t:'Eu, o menor na casa de meu pai.', who:'Gideão', ref:'Jz 6:15'},
      {t:'A fim de que Israel se não glorie contra mim.', who:'O Senhor', ref:'Jz 7:2'},
      {t:'O Senhor sobre vós dominará.', who:'Gideão', ref:'Jz 8:23'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor é contigo, varão valoroso', ref:'Jz 6:12'}
  ]}
 ],
 notes:{
  'anjo-senhor':{tipo:'teo', t:'O Anjo do Senhor', p:['O Anjo do Senhor fala como o próprio Senhor: o Senhor olhou para ele e disse: Vai nesta tua força (Jz 6:14). Gideão teme ter visto a Deus face a face (Jz 6:22-23).','Muitos intérpretes, desde os pais da igreja, veem nessas aparições o Filho de Deus antes da encarnação, como na sarça ardente. Ele é o Senhor que traz paz: Gideão chamou o altar "O Senhor é paz" (Jz 6:24), e Cristo é a nossa paz (Ef 2:14).'], src:'Jz 6:11-24; Êx 3:2-6; Ef 2:14.'},
  velo:{tipo:'teo', t:'O velo de lã', p:['Deus já tinha dado a Gideão a promessa e um sinal (Jz 6:14-21). Mesmo assim, Gideão pediu mais dois sinais com o velo. Deus foi paciente com a fé fraca e respondeu as duas vezes (Jz 6:36-40).','O texto não apresenta o velo como modelo para descobrir a vontade de Deus; mostra a bondade de Deus com um homem medroso. Hoje temos a palavra de Deus escrita e o Espírito. Jesus disse a Tomé: bem-aventurados os que não viram e creram (Jo 20:29).'], src:'Jz 6:14-24,36-40; Jo 20:27-29; Tg 1:5-6.'},
  trezentos:{tipo:'teo', t:'Trezentos homens', p:['Deus reduziu o exército de trinta e dois mil para trezentos, para que ninguém dissesse: a minha mão me livrou (Jz 7:2). A arma eram buzinas, cântaros e tochas.','Paulo diz que temos esse tesouro em vasos de barro, para que a excelência do poder seja de Deus e não de nós (2Co 4:7). Como os cântaros quebrados deixavam a luz aparecer, Deus mostra a sua força na nossa fraqueza (2Co 12:9).','O fim de Gideão é triste: recusou ser rei, mas fez um éfode de ouro que virou laço para Israel (Jz 8:27). Daniel Block (NAC) mostra que até os libertadores do livro vão se parecendo com os cananeus.'], src:'Jz 7:1-22; 8:22-27; 2Co 4:6-7; 12:9; D. I. Block, Judges, Ruth (NAC, 1999).'}
 },
 endTitle:'O Senhor dominará', endText:'Deus chamou Gideão, o menor da casa mais pobre. Gideão derrubou o altar de Baal do seu pai, pediu o sinal do velo, e com trezentos homens, buzinas, cântaros e tochas livrou Israel de Midiã. Recusou ser rei, mas o éfode que fez virou laço.',
 events:[['O Senhor é contigo, varão valoroso','Jz 6:12'],['O altar: O Senhor é paz','Jz 6:24'],['O altar de Baal derribado','Jz 6:27'],['O velo de lã na eira','Jz 6:37'],['Trezentos homens com tochas','Jz 7:16'],['O Senhor sobre vós dominará','Jz 8:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Temos, porém, esse tesouro em vasos de barro, para que a excelência do poder seja de Deus.','2Co 4:7'],['O meu poder se aperfeiçoa na fraqueza.','2Co 12:9'],['Que mais direi? Faltar-me-ia o tempo contando de Gideão... os quais pela fé venceram reinos.','Hb 11:32-33']]},
 promessa:{t:'O Senhor está com o fraco que ele chama', ref:'Jz 6:12-16; 2Co 12:9'},
 versiculo:{v:'O Senhor é contigo, varão valoroso', ref:'Jz 6:12'},
 conversa:['Como Gideão se via, e como o Anjo do Senhor o chamou? (Jz 6:12-15)','O que Gideão fez com o altar de Baal do seu pai? (Jz 6:25-27)','Por que Deus quis vencer com só trezentos homens? (Jz 7:2)'],
 read:'Leiam Juízes 6:11-16 e 7:1-8, e depois 2 Coríntios 4:7. Perguntem: por que Deus gosta de usar o que é fraco?',
 estudo:{
  leitura:'Juízes 6–8; 2 Coríntios 4:6-7; 12:9-10; Hebreus 11:32-34',
  interpretar:[
   {q:'Antes de enfrentar Midiã, que ordem Deus deu a Gideão?',
    ops:['Derribar o altar de Baal da casa do seu pai','Fazer um éfode de ouro','Pedir ajuda ao Egito'],
    com:'Naquela mesma noite, Deus mandou derribar o altar de Baal e cortar o bosque (Jz 6:25-26). O problema de Israel não era só Midiã: era a idolatria dentro de casa. Gideão obedeceu com medo, de noite, mas obedeceu.', refs:'Jz 6:25-32; Êx 20:3-5'},
   {q:'Por que Deus escolheu Gideão, que era "o menor" (Jz 6:15)?',
    com:'Deus escolhe as coisas fracas deste mundo para confundir as fortes, para que nenhuma carne se glorie perante ele (1Co 1:27-29). A força de Gideão não era dele: vai nesta tua força... não te enviei eu? (Jz 6:14). O que tornava Gideão valoroso era o Senhor estar com ele.', refs:'Jz 6:12-16; 1Co 1:26-31'},
   {q:'Segundo 2 Coríntios 4:7, o que os vasos de barro mostram?',
    ops:['Que a excelência do poder é de Deus e não de nós','Que devemos ter vergonha de ser fracos','Que o tesouro não tem valor'],
    com:'Temos esse tesouro em vasos de barro, para que a excelência do poder seja de Deus (2Co 4:7). Como os cântaros de Gideão, quebrados para que a tocha brilhasse, a fraqueza do crente deixa aparecer a luz de Cristo.', refs:'Jz 7:16-20; 2Co 4:6-7'}
  ],
  comparar:{t:'Deus vence com poucos', passagens:[
    {ref:'Jz 7:2', t:'Muito é o povo; para que Israel não diga: a minha mão me livrou.'},
    {ref:'1Sm 14:6', t:'Para o Senhor nenhum impedimento há de livrar com muitos ou com poucos.'},
    {ref:'1Co 1:27', t:'Deus escolheu as coisas fracas deste mundo para confundir as fortes.'}],
   q:'O que essas passagens mostram sobre o modo de Deus agir?',
   com:'Deus repete o padrão: vence com poucos e com fracos, para que a glória seja dele. Na cruz o padrão chega ao máximo: o que parecia derrota e fraqueza foi a maior vitória de Deus.'},
  cristo:'Gideão foi chamado fraco, venceu com cântaros quebrados e depois tropeçou no ouro. Cristo é o Libertador que não tropeçou. Ele é o Senhor que é paz (Ef 2:14) e venceu pela fraqueza da cruz. Como os cântaros quebrados deixavam a luz brilhar, o seu corpo partido trouxe a luz ao mundo (2Co 4:6-7).',
  aplicar:['Em que você se sente "o menor"? Leia Juízes 6:14 e 2 Coríntios 12:9 e escreva o que Deus diz a você.','Que "altar de Baal" dentro de casa Deus pode estar pedindo que você derrube antes da próxima batalha?']
 }});

/* ===================== Sansão ===================== */
CAPS.push({...ERA, id:'sansao', title:'Sansão', ref:'Jz 13–16',
 scenes:[
  {place:'Nazireu desde o ventre', ref:'Jz 13:1-25', bg:'campoAberto', cue:'sonho', flags:{gente:[{id:'manoa',nm:'Manoá',k:'old',r:'laD',x:150},{id:'mulher-manoa',nm:'A mulher de Manoá',k:'woman',r:'laB',x:250}]},
   hot:[{n:'nazireu',x:200,y:250,label:'O voto de nazireu'}], beats:[
    {nar:'Os filhos de Israel tornaram a fazer o que parecia mal, e o Senhor os entregou na mão dos filisteus quarenta anos.', ref:'Jz 13:1'},
    {who:'O Anjo do Senhor', t:'Conceberás e terás um filho, sobre cuja cabeça não passará navalha; porque o menino será nazireu de Deus desde o ventre; e ele começará a livrar a Israel da mão dos filisteus.', ref:'Jz 13:5'},
    {game:'lacuna', w:'nazireu', ops:['sacerdote','rei']},
    {who:'O Anjo do Senhor', t:'Por que perguntas assim pelo meu nome, visto que é maravilhoso?', ref:'Jz 13:18'},
    {game:'texto', q:'O que o Anjo disse que Sansão começaria a fazer?', ops:['Livrar Israel da mão dos filisteus','Construir o templo','Voltar ao Egito'], ref:'Jz 13:5', tip:'Leia o fim da primeira fala do Anjo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A força e a fraqueza', ref:'Jz 14–16:22', bg:'dagom', cue:'luto', flags:{gente:[{...SANSAO, x:200},{id:'dalila',nm:'Dalila',k:'woman',r:'laE',x:270}]},
   hot:[{n:'dagom-templo',x:140,y:250,label:'Os filisteus e Dagom'}], beats:[
    {nar:'O Espírito do Senhor se apossou de Sansão muitas vezes, e ele venceu os filisteus. Mas Sansão seguia o que lhe agradava aos olhos.', ref:'Jz 14:3,6,19; 15:14'},
    {nar:'Dalila o importunou até que ele lhe descobriu todo o seu coração.', ref:'Jz 16:16-17'},
    {who:'Sansão', t:'Nunca subiu navalha à minha cabeça, porque sou nazireu de Deus desde o ventre de minha mãe.', ref:'Jz 16:17'},
    {nar:'Rasparam-lhe o cabelo, e ele não sabia que já o Senhor se tinha retirado dele. Os filisteus lhe vazaram os olhos e o fizeram moer no cárcere.', ref:'Jz 16:19-21'},
    {game:'texto', q:'O que Sansão não percebeu quando acordou?', ops:['Que o Senhor se tinha retirado dele','Que estava em Gaza','Que Dalila tinha ido embora'], ref:'Jz 16:20', tip:'É a frase mais triste da história dele.'},
    {nar:'E o cabelo da sua cabeça começou a crescer, depois que foi rapado.', ref:'Jz 16:22'},
    {game:'lacuna', w:'crescer', ops:['cair','mudar']},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Só esta vez', ref:'Jz 16:23-31', bg:'dagom', cue:'alianca', flags:{gente:[{...SANSAO, x:200}]},
   hot:[{n:'sansao-cristo',x:200,y:250,label:'Na sua morte'}], beats:[
    {nar:'Os príncipes dos filisteus se ajuntaram para oferecer sacrifício a Dagom e trouxeram Sansão para que os divertisse. Ele se pôs entre as duas colunas do meio.', ref:'Jz 16:23-29'},
    {who:'Sansão', t:'Senhor Jeová, peço-te que te lembres de mim e esforça-me, agora, só esta vez, ó Deus.', ref:'Jz 16:28'},
    {set:{caido:true}, nar:'Abraçou as duas colunas e se inclinou com força; e a casa caiu sobre os príncipes e sobre todo o povo. E foram mais os mortos que matou na sua morte do que os que matara na sua vida.', ref:'Jz 16:29-30'},
    {game:'lacuna', w:'morte', ops:['festa','fuga']},
    {game:'quem', ops:['O Anjo do Senhor','Sansão'], ref:'Jz 13–16', done:'Deus prometeu e cumpriu, apesar da fraqueza de Sansão.', items:[
      {t:'O menino será nazireu de Deus desde o ventre.', who:'O Anjo do Senhor', ref:'Jz 13:5'},
      {t:'Por que perguntas pelo meu nome, visto que é maravilhoso?', who:'O Anjo do Senhor', ref:'Jz 13:18'},
      {t:'Nunca subiu navalha à minha cabeça.', who:'Sansão', ref:'Jz 16:17'},
      {t:'Lembra-te de mim e esforça-me, só esta vez.', who:'Sansão', ref:'Jz 16:28'}]},
    {game:'map', map:'canaa', at:'zora', to:'gaza', route:['zora'], note:'dagom-templo', prompt:'Sansão nasceu em Zorá e morreu numa cidade dos filisteus, no templo de Dagom. Qual?', tip:'Fica na costa, no sul.', ok:'Gaza, uma das cinco cidades dos filisteus (Jz 16:21-30).', wrong:'Não é ali: Sansão foi levado para Gaza, na costa.', ref:'Jz 16:21'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Senhor Jeová, peço-te que te lembres de mim e esforça-me, agora, só esta vez', ref:'Jz 16:28'}
  ]}
 ],
 notes:{
  nazireu:{tipo:'teo', t:'O voto de nazireu', p:['O nazireu era separado para Deus: não bebia vinho, não cortava o cabelo e não tocava em mortos (Nm 6:1-8). Sansão o era desde o ventre, por escolha de Deus (Jz 13:5).','A força de Sansão não estava no cabelo em si, mas no Senhor, de quem o cabelo era sinal de consagração. Quando o sinal foi quebrado, o Senhor se retirou (Jz 16:20).'], src:'Nm 6:1-21; Jz 13:4-7; 16:17-20.'},
  'dagom-templo':{tipo:'hist', t:'Os filisteus e Dagom', p:['Os filisteus chegaram à costa de Canaã por volta de 1200 a.C., vindos da região do mar Egeu, e tinham cinco cidades: Gaza, Asquelom, Asdode, Gate e Ecrom (Js 13:3). Dagom era um deus adorado na região, ligado ao cereal.','Em Tell Qasile, perto de Tel Aviv, arqueólogos acharam um templo filisteu com duas bases de coluna no centro, sustentando o teto, como o texto descreve (Jz 16:29).'], src:'Js 13:3; Jz 16:23-30; 1Sm 5:1-5.'},
  'sansao-cristo':{tipo:'teo', t:'Na sua morte', p:['Sansão é um herói cheio de falhas: seguiu os olhos, revelou o segredo e perdeu a força. Mesmo assim, Hebreus o põe entre os que, pela fé, da fraqueza tiraram forças (Hb 11:32-34). Deus cumpriu a promessa apesar dele.','Sansão venceu mais na sua morte do que em vida (Jz 16:30). Cristo, sem pecado nenhum, venceu na sua morte: pela morte aniquilou o que tinha o império da morte (Hb 2:14), e com os braços abertos na cruz trouxe abaixo o domínio do inimigo.','Matthew Henry compara Sansão a um sol encoberto por nuvens que, já no poente, lançou um raio forte e glorioso. Com isso Sansão se tornou figura de Cristo, que venceu pela morte.'], src:'Jz 16:28-31; Hb 2:14-15; 11:32-34.'}
 },
 endTitle:'Na sua morte', endText:'Sansão foi separado para Deus desde o ventre, mas seguiu os próprios olhos e perdeu a força. Cego e preso, clamou: lembra-te de mim, só esta vez. Na sua morte, venceu mais do que em toda a vida.',
 events:[['O Anjo anuncia o nascimento','Jz 13:3'],['Nazireu desde o ventre','Jz 13:5'],['O Espírito se apossa de Sansão','Jz 14:6'],['Dalila descobre o segredo','Jz 16:17'],['O Senhor se retira dele','Jz 16:20'],['As colunas de Dagom caem','Jz 16:30']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Faltar-me-ia o tempo contando de Gideão, e de Baraque, e de Sansão... os quais, pela fé... da fraqueza tiraram forças.','Hb 11:32-34'],['Pela morte aniquilou o que tinha o império da morte, isto é, o diabo.','Hb 2:14'],['Despojando os principados e potestades, os expôs publicamente e deles triunfou em si mesmo.','Cl 2:15']]},
 promessa:{t:'Deus cumpre o que prometeu, mesmo por meio de servos fracos', ref:'Jz 13:5; Hb 11:32-34'},
 versiculo:{v:'Senhor Jeová, peço-te que te lembres de mim e esforça-me, agora, só esta vez', ref:'Jz 16:28'},
 conversa:['O que o Anjo do Senhor disse sobre Sansão antes de ele nascer? (Jz 13:5)','Onde estava de verdade a força de Sansão? (Jz 16:17-20)','O que Sansão pediu no fim, e o que aconteceu? (Jz 16:28-30)'],
 read:'Leiam Juízes 16:15-30 e Hebreus 11:32-34. Perguntem: por que Deus usa pessoas tão falhas?',
 estudo:{
  leitura:'Juízes 13–16; Números 6:1-8; Hebreus 11:32-34; Hebreus 2:14-15',
  interpretar:[
   {q:'Onde estava a força de Sansão?',
    ops:['No Senhor, de quem o cabelo era sinal','No cabelo, como se fosse mágico','Nos músculos que ele treinava'],
    com:'O texto diz que o Espírito do Senhor se apossava dele (Jz 14:6,19; 15:14). Quando o sinal do voto foi quebrado, o Senhor se retirou (Jz 16:20). A força era um dom de Deus ligado à consagração, não um poder de Sansão.', refs:'Jz 14:6; 15:14; 16:17-20'},
   {q:'Por que Hebreus 11 põe Sansão na lista dos heróis da fé, apesar dos seus pecados?',
    com:'Porque a lista não é de pessoas perfeitas, mas de pessoas que, no fim, confiaram em Deus. Sansão clamou ao Senhor na hora mais escura (Jz 16:28), e Deus o ouviu. Da fraqueza tiraram forças (Hb 11:34). A graça de Deus é maior do que as falhas dos seus servos.', refs:'Jz 16:28-30; Hb 11:32-34'},
   {q:'Segundo Juízes 16:30, quando Sansão venceu mais inimigos?',
    ops:['Na sua morte','No dia do casamento','Quando era jovem'],
    com:'Foram mais os mortos que matou na sua morte do que os que matara na sua vida (Jz 16:30). Isso aponta para Cristo, cuja maior vitória foi a cruz: ali ele despojou os principados e potestades e deles triunfou (Cl 2:15).', refs:'Jz 16:30; Cl 2:14-15; Hb 2:14'}
  ],
  comparar:{t:'vitória pela morte', passagens:[
    {ref:'Jz 16:30', t:'Mais foram os que matou na sua morte do que em vida.'},
    {ref:'Jo 12:24', t:'Se o grão de trigo não morrer, fica ele só; mas, se morrer, dá muito fruto.'},
    {ref:'Hb 2:14', t:'Pela morte aniquilou o que tinha o império da morte.'}],
   q:'O que essas passagens mostram?',
   com:'Sansão é uma sombra imperfeita: a vitória dele na morte foi também juízo sobre ele. Jesus, sem culpa, morreu como o grão de trigo e venceu a própria morte. O caminho de Deus para a vitória passa pela cruz.'},
  cristo:'Sansão foi anunciado por um anjo, separado desde o ventre para começar a livrar o seu povo. Mas falhou, e só na morte venceu de verdade. Cristo também foi anunciado por um anjo e separado desde o ventre (Lc 1:31-35). Ele viveu sem nenhuma falha e, na sua morte, venceu o inimigo de uma vez por todas (Hb 2:14).',
  aplicar:['Em que você tem seguido "o que agrada aos olhos", como Sansão? Como seria voltar a viver separado para Deus?','Sansão orou: lembra-te de mim. Que oração honesta você precisa fazer hoje, mesmo depois de falhar?']
 }});

/* ===================== Rute e Boaz ===================== */
CAPS.push({...ERA, id:'rute', title:'Rute e Boaz', ref:'Rt 1–4',
 scenes:[
  {place:'O teu Deus é o meu Deus', ref:'Rt 1:1-22', bg:'estrada', cue:'luto', flags:{gente:[{...NOEMI, x:150},{...RUTE, x:240}]},
   hot:[{n:'moabita',x:280,y:260,label:'Uma moabita'}], beats:[
    {nar:'Nos dias em que os juízes julgavam, houve fome, e Elimeleque, de Belém, foi com Noemi e os dois filhos para Moabe. Ali morreram o marido e os filhos.', ref:'Rt 1:1-5'},
    {who:'Rute', t:'Aonde quer que tu fores irei eu, e onde quer que pousares, ali pousarei eu; o teu povo é o meu povo, o teu Deus é o meu Deus.', ref:'Rt 1:16'},
    {game:'lacuna', w:'Deus', ops:['rei','pai']},
    {who:'Noemi', t:'Não me chameis Noemi; chamai-me Mara, porque grande amargura me tem dado o Todo-poderoso. Cheia parti, porém vazia o Senhor me fez tornar.', ref:'Rt 1:20-21'},
    {game:'texto', q:'O que Rute decidiu ao ficar com Noemi?', ops:['Que o povo e o Deus de Noemi seriam os dela','Voltar para os deuses de Moabe','Casar com um moabita'], ref:'Rt 1:16', tip:'É uma confissão de fé.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'No campo de Boaz', ref:'Rt 2:1-23', bg:'cevada', cue:'sonho', flags:{feixes:true, belem:true, gente:[{...RUTE, x:140},{...BOAZ, x:260}]},
   hot:[{n:'belem-lugar',x:300,y:290,label:'Belém, casa do pão'},{n:'hesed',x:110,y:250,label:'Caiu-lhe em sorte'}], beats:[
    {nar:'Rute foi apanhar espigas no campo, e caiu-lhe em sorte uma parte do campo de Boaz, que era da família de Elimeleque.', ref:'Rt 2:3'},
    {game:'lacuna', w:'espigas', ops:['pedras','flores']},
    {nar:'Boaz veio de Belém e disse aos segadores: O Senhor seja convosco! E disseram-lhe eles: O Senhor te abençoe!', ref:'Rt 2:4'},
    {who:'Boaz', t:'O Senhor galardoe o teu feito, e seja cumprido o teu galardão do Senhor, Deus de Israel, sob cujas asas te vieste abrigar.', ref:'Rt 2:12'},
    {game:'texto', q:'Sob as asas de quem Boaz disse que Rute veio se abrigar?', ops:['Do Senhor, Deus de Israel','De Boaz','De Noemi'], ref:'Rt 2:12', tip:'É uma imagem de proteção.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O remidor', ref:'Rt 3–4', bg:'cevada', cue:'alianca', flags:{porta:true, gente:[{...BOAZ, x:160},{id:'anciao',nm:'Ancião',k:'old',r:'laD',x:240},{...NOEMI, x:300}]},
   hot:[{n:'goel',x:200,y:250,label:'O remidor'},{n:'linhagem-davi',x:300,y:300,label:'De Rute a Davi'}], beats:[
    {who:'Rute', t:'Estende, pois, tua aba sobre a tua serva, porque tu és o remidor.', ref:'Rt 3:9'},
    {game:'lacuna', w:'remidor', ops:['juiz','profeta']},
    {nar:'Boaz subiu à porta da cidade e, diante de dez anciãos, resgatou a herança de Elimeleque e tomou Rute por mulher, para suscitar o nome do falecido sobre a sua herdade.', ref:'Rt 4:1-10'},
    {nar:'As mulheres disseram a Noemi: Bendito seja o Senhor, que não deixou hoje de te dar remidor. E chamaram ao menino Obede. Este é o pai de Jessé, pai de Davi.', ref:'Rt 4:14,17'},
    {game:'ordem', prompt:'Ponha a família em ordem, de pai para filho.', items:['Boaz e Rute','Obede','Jessé','Davi'], ref:'Rt 4:21-22', done:'De Belém, de Rute a Davi; e, de Davi, a Cristo, nascido em Belém.'},
    {game:'quem', ops:['Rute','Noemi','Boaz'], ref:'Rt 1–3', done:'Rute se apega, Noemi lamenta, Boaz resgata.', items:[
      {t:'O teu Deus é o meu Deus.', who:'Rute', ref:'Rt 1:16'},
      {t:'Cheia parti, porém vazia o Senhor me fez tornar.', who:'Noemi', ref:'Rt 1:21'},
      {t:'Sob cujas asas te vieste abrigar.', who:'Boaz', ref:'Rt 2:12'},
      {t:'Tu és o remidor.', who:'Rute', ref:'Rt 3:9'}]},
    {game:'map', map:'canaa', at:'moabe', to:'belem', route:['moabe'], note:'belem-lugar', prompt:'Noemi e Rute voltaram de Moabe para que cidade?', tip:'Fica ao sul de Jerusalém, nos montes de Judá.', ok:'Belém, a casa do pão: ali nasceria Davi, e ali nasceria Jesus (Rt 1:19; Lc 2:4).', wrong:'Não é ali: a família era de Belém de Judá.', ref:'Rt 1:19'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2},
    {game:'versiculo', v:'O teu povo é o meu povo, o teu Deus é o meu Deus', ref:'Rt 1:16'}
  ]}
 ],
 notes:{
  moabita:{tipo:'teo', t:'Uma moabita', p:['Os moabitas eram descendentes de Ló e inimigos antigos de Israel; a lei dizia que não entrariam na congregação do Senhor (Dt 23:3). Rute, a moabita, entrou pela fé: o teu Deus é o meu Deus (Rt 1:16).','Mateus a põe na genealogia de Jesus (Mt 1:5), junto com Tamar, Raabe e a mulher de Urias. A graça de Deus alcança os de fora e os faz família.'], src:'Gn 19:37; Dt 23:3; Rt 1:16-17; Mt 1:3-6.'},
  'belem-lugar':{tipo:'hist', t:'Belém, casa do pão', p:['O nome quer dizer "casa do pão". Belém fica nos montes de Judá, uns 8 km ao sul de Jerusalém, com campos de trigo e cevada nos vales, onde Rute apanhou espigas.','Houve fome na casa do pão (Rt 1:1), e Deus "visitou o seu povo, dando-lhe pão" (Rt 1:6). Séculos depois, em Belém, nasceu aquele que disse: Eu sou o pão da vida (Jo 6:35).'], src:'Rt 1:1,6,19; Mq 5:2; Lc 2:4-7; Jo 6:35.'},
  hesed:{tipo:'teo', t:'Caiu-lhe em sorte', p:['O texto diz que caiu em sorte a Rute uma parte do campo de Boaz (Rt 2:3). Parece acaso, mas Noemi logo reconhece a mão de Deus: bendito seja ele do Senhor, que ainda não tem deixado a sua beneficência (Rt 2:20). Matthew Henry comenta que muitas grandes coisas acontecem por uma pequena volta, que nos parece casual, mas foi dirigida pela providência com propósito.','A palavra-chave de Rute é hesed: bondade leal, amor que cumpre a aliança (Rt 1:8; 2:20; 3:10). Hubbard mostra que Deus age escondido, por meio da fidelidade de pessoas comuns. Block, no comentário a Juízes e Rute, contrasta os dois livros: depois da escuridão de Juízes, Rute mostra que o reino de Deus é construído não pela força, mas pelo seu Espírito.'], src:'Rt 1:8; 2:3,20; 3:10; Zc 4:6; R. L. Hubbard Jr., The Book of Ruth (NICOT, 1988); D. I. Block, Judges, Ruth (NAC, 1999); Matthew Henry, Comentário sobre Rute 2.'},
  goel:{tipo:'teo', t:'O remidor', p:['O remidor (goel) era o parente próximo que resgatava a terra e o nome de quem tinha perdido tudo (Lv 25:25). Ele precisava ser parente, ter com que pagar e querer resgatar. Boaz era as três coisas (Rt 3:12-13; 4:9-10).','Cristo é o nosso Remidor: tornou-se nosso parente, participando da carne e do sangue (Hb 2:14), pagou o preço com o seu sangue (1Pe 1:18-19) e quis nos resgatar. Jó já dizia: eu sei que o meu Redentor vive (Jó 19:25).','Robert Hubbard (The Book of Ruth, NICOT) mostra que o resgate em Rute nasce de algo maior que a lei: a bondade leal de Deus, o hesed. Boaz, o remidor humano, é o meio pelo qual o Senhor, o grande Parente do seu povo, cumpre os seus propósitos.'], src:'Lv 25:25-28; Rt 3:9-13; 4:1-10; Gl 4:4-5; 1Pe 1:18-19; R. L. Hubbard Jr., The Book of Ruth (NICOT, 1988).'},
  'linhagem-davi':{tipo:'teo', t:'De Rute a Davi', p:['Toque em cada nome da figura: Rute, Boaz, Obede, Jessé e Davi.','O livro de Rute termina com uma genealogia que leva a Davi (Rt 4:17-22). Uma história de luto numa família de Belém prepara o rei de Israel e, por ele, o Filho de Davi que nasceria na mesma cidade (Mt 1:1,5-6; Lc 2:11).'], src:'Rt 4:13-22; Mt 1:1-6; Lc 2:4-11.'}
 },
 endTitle:'Um remidor em Belém', endText:'Noemi voltou vazia de Moabe com Rute, que disse: o teu Deus é o meu Deus. No campo de Boaz, em Belém, Rute achou um remidor. Do casamento nasceu Obede, avô de Davi.',
 events:[['Fome em Belém, a família vai a Moabe','Rt 1:1'],['O teu Deus é o meu Deus','Rt 1:16'],['Rute no campo de Boaz','Rt 2:3'],['Sob as asas do Senhor','Rt 2:12'],['Tu és o remidor','Rt 3:9'],['Obede, pai de Jessé, pai de Davi','Rt 4:17']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Salmom gerou, de Raabe, a Boaz; e Boaz gerou, de Rute, a Obede; e Obede gerou a Jessé; e Jessé gerou ao rei Davi.','Mt 1:5-6'],['Fostes resgatados... com o precioso sangue de Cristo.','1Pe 1:18-19'],['Na cidade de Davi vos nasceu hoje o Salvador, que é Cristo, o Senhor.','Lc 2:11']]},
 promessa:{t:'Deus dá um Remidor e, de Belém, o Rei', ref:'Rt 4:14-17; Mq 5:2'},
 versiculo:{v:'O teu povo é o meu povo, o teu Deus é o meu Deus', ref:'Rt 1:16'},
 conversa:['O que Rute disse a Noemi, e o que isso mostra? (Rt 1:16)','Quem era o remidor, e o que ele fazia? (Rt 3:9; 4:9-10)','Como o livro de Rute termina, e por que isso importa? (Rt 4:17-22)'],
 read:'Leiam Rute 1:16-17 e 4:13-22, e depois Mateus 1:1-6. Perguntem: como Deus usou uma moabita na história de Jesus?',
 estudo:{
  leitura:'Rute 1–4; Levítico 25:25; Mateus 1:1-6; 1 Pedro 1:18-19',
  interpretar:[
   {q:'Rute era moabita, e a lei dizia que moabitas não entrariam na congregação (Dt 23:3). Como ela entrou?',
    ops:['Pela fé no Deus de Israel, acolhida pela graça','Escondendo de onde vinha','Pagando para entrar'],
    com:'Rute declarou: o teu Deus é o meu Deus (Rt 1:16), e Boaz disse que ela veio se abrigar sob as asas do Senhor (Rt 2:12). A graça a acolheu e a pôs na linhagem do Messias (Mt 1:5). Em Cristo, os que estavam longe são aproximados (Ef 2:13).', refs:'Dt 23:3; Rt 1:16; 2:12; Ef 2:11-13'},
   {q:'Em que Boaz é uma figura de Cristo?',
    com:'O remidor precisava ser parente, poder pagar e querer resgatar. Boaz era parente, tinha recursos e quis resgatar a herança e Rute (Rt 4:9-10). Cristo se fez nosso parente na carne (Hb 2:14), pagou o preço com o seu sangue (1Pe 1:18-19) e quis nos salvar: amou a igreja e se entregou por ela (Ef 5:25).', refs:'Rt 3:12-13; 4:9-10; Hb 2:14-17; 1Pe 1:18-19'},
   {q:'Como termina o livro de Rute?',
    ops:['Com a genealogia que leva a Davi','Com Rute voltando para Moabe','Com a morte de Boaz'],
    com:'Obede gerou a Jessé, e Jessé gerou a Davi (Rt 4:22). Uma história escondida, nos dias dos juízes, preparava o rei de Israel. E de Davi viria, em Belém, o Rei maior (Mt 1:1; Lc 2:11).', refs:'Rt 4:17-22; Mt 1:1-6'}
  ],
  comparar:{t:'sob as asas', passagens:[
    {ref:'Rt 2:12', t:'O Senhor, Deus de Israel, sob cujas asas te vieste abrigar.'},
    {ref:'Sl 91:4', t:'Ele te cobrirá com as suas penas, e debaixo das suas asas estarás seguro.'},
    {ref:'Mt 23:37', t:'Quantas vezes quis eu ajuntar os teus filhos, como a galinha ajunta os seus pintos debaixo das asas.'}],
   q:'O que essas passagens mostram?',
   com:'A imagem das asas fala de proteção e cuidado. Rute se abrigou sob as asas do Senhor; o salmo promete segurança ali; e Jesus usa a mesma imagem para si mesmo, chorando sobre Jerusalém. Ele é o abrigo de quem vem a ele.'},
  cristo:'Boaz, o remidor de Belém, resgatou Rute e a herança da família. Cristo é o nosso Remidor: fez-se nosso parente, pagou o preço com o seu sangue e nos tomou para si (1Pe 1:18-19; Ef 5:25). E o livro termina apontando para Davi, o rei de Belém. Dessa família, na mesma cidade, nasceria o Salvador, que é Cristo, o Senhor (Lc 2:11).',
  aplicar:['Noemi disse: vazia o Senhor me fez tornar. Em que momento você se sentiu vazio, e como Deus mostrou cuidado depois?','Rute escolheu o Deus de Noemi. Por quem você pode viver de um jeito que leve essa pessoa a dizer: o teu Deus é o meu Deus?']
 }});

/* ===================== Revisão: a terra e os juízes ===================== */
CAPS.push({...ERA, id:'terra-revisao', title:'Revisão: a terra e os juízes', ref:'Js – Rt',
 scenes:[
  {place:'A terra prometida', ref:'Js 1 – 24', bg:'jordao', cue:'abraao', flags:{pedras:true, gente:[{...JOSUE, x:160}]},
   hot:[{n:'promessa-terra',x:250,y:260,label:'A terra cumprida'}], beats:[
    {nar:'O Senhor levou o povo pelo Jordão a pé enxuto, derrubou os muros de Jericó e deu a terra prometida a Abraão. Palavra alguma falhou.', ref:'Js 3:17; 6:20; 21:45'},
    {game:'rota', map:'canaa', at:'jerico', stops:['silo','siquem'], prompt:'Lembre o caminho: de Jericó até Siquém, onde Josué renovou o concerto.', ref:'Js 6 – 24',
     legs:['Onde o povo se reuniu de novo para ouvir Josué.'], refs:['Js 18:1','Js 24:1'], tips:['Onde ficou o tabernáculo.','Entre os montes Ebal e Gerizim.'],
     done:'Jericó, Siló e Siquém: a terra foi dada, e o povo escolheu servir ao Senhor.'},
    {nar:'Josué repartiu a terra em Siló e, antes de morrer, chamou o povo em Siquém a escolher a quem serviria.', ref:'Js 18:1; 24:15'},
    {game:'classificar', prompt:'Isto aconteceu no tempo de Josué ou no tempo dos juízes?', cats:['Josué','Juízes'], ref:'Js – Jz', done:'Em Josué, a promessa se cumpre; em Juízes, o povo esquece e precisa de libertadores.', items:[
      {t:'O Jordão a pé enxuto', c:'Josué', ref:'Js 3:17'},
      {t:'As cidades de refúgio', c:'Josué', ref:'Js 20:2'},
      {t:'Uma geração que não conhecia o Senhor', c:'Juízes', ref:'Jz 2:10'},
      {t:'Trezentos homens com tochas', c:'Juízes', ref:'Jz 7:16'},
      {t:'As colunas de Dagom', c:'Juízes', ref:'Jz 16:30'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Libertadores imperfeitos', ref:'Jz 2 – Rt 4', bg:'cevada', cue:'alianca', flags:{belem:true, gente:[{...RUTE, x:160},{...BOAZ, x:240}]},
   hot:[{n:'rei-esperado',x:300,y:290,label:'Não havia rei'}], beats:[
    {nar:'Nos dias dos juízes, cada um fazia o que parecia reto aos seus olhos. Deus levantava libertadores, mas o povo voltava ao pecado. Em Belém, porém, Deus preparava uma família.', ref:'Jz 21:25; Rt 4:17'},
    {game:'quem', ops:['Raabe','Josué','Gideão','Sansão','Rute'], ref:'Js – Rt', done:'Uma cananeia, um líder fiel, um homem fraco, um herói falho e uma moabita: Deus usou todos.', items:[
      {t:'O Senhor, vosso Deus, é Deus em cima nos céus e embaixo na terra.', who:'Raabe', ref:'Js 2:11'},
      {t:'Eu e a minha casa serviremos ao Senhor.', who:'Josué', ref:'Js 24:15'},
      {t:'O Senhor sobre vós dominará.', who:'Gideão', ref:'Jz 8:23'},
      {t:'Lembra-te de mim e esforça-me, só esta vez.', who:'Sansão', ref:'Jz 16:28'},
      {t:'O teu Deus é o meu Deus.', who:'Rute', ref:'Rt 1:16'}]},
    {game:'ordem', prompt:'Ponha a história em ordem.', items:['Raabe e os espias','A queda de Jericó','Josué: eu e a minha casa','Gideão e os trezentos','Sansão e as colunas de Dagom','Boaz resgata Rute'], ref:'Js 2 – Rt 4', done:'Da terra conquistada a uma família em Belém: o próximo capítulo é o rei.'},
    {who:'As mulheres', t:'Bendito seja o Senhor, que não deixou hoje de te dar remidor.', ref:'Rt 4:14'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Palavra alguma falhou de todas as boas palavras que o Senhor falara', ref:'Js 21:45'}
  ]}
 ],
 notes:{
  'promessa-terra':{tipo:'teo', t:'A terra cumprida', p:['A promessa feita a Abraão em Siquém, "à tua semente darei esta terra" (Gn 12:7), se cumpriu nos dias de Josué: palavra alguma falhou (Js 21:45).','Mas a terra era figura de um descanso maior. Hebreus diz que resta um repouso para o povo de Deus (Hb 4:9) e que Abraão esperava a cidade que tem fundamentos, da qual o artífice e construtor é Deus (Hb 11:10).','Marten Woudstra, no seu comentário sobre Josué (NICOT, 1981), mostra que tudo no livro está a serviço de um tema: o cumprimento da promessa da terra feita aos patriarcas. A conquista, a partilha e a despedida de Josué contam a mesma coisa. Deus dá o que prometeu.'], src:'Gn 12:7; Js 21:43-45; Hb 4:8-9; 11:9-16; M. H. Woudstra, The Book of Joshua (NICOT, 1981).'},
  'rei-esperado':{tipo:'teo', t:'Não havia rei', p:['Juízes termina repetindo: naqueles dias não havia rei em Israel; cada um fazia o que parecia reto aos seus olhos (Jz 21:25). O povo precisava de um rei segundo o coração de Deus.','Rute, no mesmo tempo, termina com o nome de Davi (Rt 4:22). Deus estava preparando o rei, e, por ele, o Rei dos reis, nascido em Belém.'], src:'Jz 17:6; 21:25; Rt 4:17-22; Lc 1:32-33.'}
 },
 endTitle:'A promessa a caminho', endText:'Deus deu a terra a Israel, e nenhuma palavra falhou. O povo esqueceu e caiu no ciclo dos juízes, mas Deus levantou libertadores e, em Belém, preparou a família de Davi.',
 events:[['O Jordão a pé enxuto','Js 3:17'],['Os muros de Jericó','Js 6:20'],['Eu e a minha casa serviremos ao Senhor','Js 24:15'],['O ciclo dos juízes','Jz 2:16'],['Gideão e os trezentos','Jz 7:16'],['Obede, avô de Davi','Rt 4:17']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Pela fé caíram os muros de Jericó.','Hb 11:30'],['Resta ainda um repouso para o povo de Deus.','Hb 4:9'],['Jesus Cristo, filho de Davi, filho de Abraão.','Mt 1:1']]},
 promessa:{t:'Deus cumpre a terra prometida e prepara o rei', ref:'Js 21:45; Rt 4:17'},
 versiculo:{v:'Palavra alguma falhou de todas as boas palavras que o Senhor falara', ref:'Js 21:45'},
 conversa:['Que promessa de Deus se cumpriu nos dias de Josué? (Js 21:43-45)','Por que o livro de Juízes é tão triste? (Jz 2:10; 21:25)','Como o livro de Rute prepara a vinda de Davi e de Jesus? (Rt 4:17-22)'],
 read:'Leiam Josué 21:43-45, Juízes 21:25 e Rute 4:13-22. Perguntem: o que Deus estava preparando no meio de tudo isso?',
 estudo:{
  leitura:'Josué 21:43-45; 24:14-28; Juízes 2:7-19; 21:25; Rute 4:13-22; Hebreus 4:1-11; 11:30-34',
  interpretar:[
   {q:'O que Juízes 21:25 mostra sobre a necessidade do povo?',
    ops:['Precisavam de um rei segundo o coração de Deus','Precisavam de mais terras','Precisavam voltar ao Egito'],
    com:'Naqueles dias não havia rei em Israel; cada um fazia o que parecia reto aos seus olhos (Jz 21:25). O problema era o coração sem governo. O próximo livro conta a chegada dos reis, e o melhor deles, Davi, aponta para Cristo, o Rei que reina sobre o coração.', refs:'Jz 21:25; 1Sm 16:1; Lc 1:32-33'},
   {q:'Raabe e Rute eram estrangeiras. O que a presença delas na genealogia de Jesus ensina?',
    com:'Que a graça de Deus alcança os de fora. Uma cananeia de Jericó e uma moabita entraram na família de onde veio o Messias (Mt 1:5). A promessa a Abraão era para que em ti sejam benditas todas as famílias da terra (Gn 12:3), e em Cristo isso se cumpre.', refs:'Gn 12:3; Js 2:11; Rt 1:16; Mt 1:5; Ef 2:11-13'},
   {q:'Segundo Hebreus 4:8-9, a terra de Canaã foi o descanso final?',
    ops:['Não: resta ainda um repouso para o povo de Deus','Sim: o descanso terminou ali','A terra nunca foi dada'],
    com:'Se Josué lhes houvesse dado repouso, não falaria depois de outro dia (Hb 4:8). A terra foi dada de verdade, mas apontava para o descanso que só Cristo dá. Vinde a mim... e eu vos aliviarei (Mt 11:28).', refs:'Hb 4:1-11; Mt 11:28-29'}
  ],
  comparar:{t:'libertadores', passagens:[
    {ref:'Jz 2:16', t:'O Senhor levantou juízes, que os livraram.'},
    {ref:'Rt 4:14', t:'O Senhor não deixou de te dar remidor.'},
    {ref:'Lc 2:11', t:'Na cidade de Davi vos nasceu hoje o Salvador.'}],
   q:'O que essas passagens mostram?',
   com:'Deus levantou juízes que livraram por um tempo, e um remidor que salvou uma família. Em Belém nasceu o Salvador que livra para sempre: o Juiz, o Remidor e o Rei numa só pessoa.'},
  cristo:'De Josué a Rute, Deus cumpriu a promessa da terra e levantou libertadores imperfeitos. Cristo é o Josué que dá o descanso verdadeiro (Hb 4:8-10). É também o Juiz que liberta para sempre, o Remidor que paga o preço (1Pe 1:18-19) e o Rei da família de Davi, nascido em Belém (Lc 2:11). A história caminha para ele.',
  aplicar:['Qual personagem desta era mais falou com você: Raabe, Josué, Gideão, Sansão ou Rute? Por quê?','Juízes mostra o que acontece quando uma geração esquece. O que você pode fazer para lembrar e ensinar as obras de Deus?']
 }});
})();
