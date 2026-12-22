/* Êxodo capítulo por capítulo, lote 3: Êx 9 – 12. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, ARAO = {id:'arao', nm:'Arão', r:'laC'}, FARAO = {id:'farao', nm:'Faraó', k:'farao', flip:true};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200}];
const SERVO = {id:'servo-farao', nm:'Servo de Faraó', k:'egy', flip:true};
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Êx 9 ===================== */
CAPS.push({...ERA, id:'ex-11', title:'Êxodo 9: a peste, as úlceras e a saraiva', ref:'Êx 9',
 scenes:[
  {place:'O gado de Israel não morreu', ref:'Êx 9:1-7', bg:'egito', cue:'luto', flags:{gente:[{...MOI, x:130},{...FARAO, x:290}]},
   hot:[{n:'separacao',x:210,y:250,label:'O Senhor fará separação'}], beats:[
    {who:'O Senhor', t:'Eis que a mão do Senhor será sobre o teu gado, que está no campo, com pestilência gravíssima. E o Senhor fará separação entre o gado de Israel e o gado dos egípcios.', ref:'Êx 9:3-4'},
    {nar:'E o Senhor fez isso no dia seguinte, e todo o gado dos egípcios morreu; porém do gado dos filhos de Israel não morreu nenhum.', ref:'Êx 9:6'},
    {game:'lacuna', w:'nenhum', ops:['metade','muitos']},
    {nar:'Faraó mandou ver, e eis que do gado de Israel não morrera nenhum. Porém o coração de Faraó se agravou, e não deixou ir o povo.', ref:'Êx 9:7'},
    {game:'texto', q:'O que Faraó descobriu ao mandar ver o gado de Israel?', ops:['Que nenhum tinha morrido','Que todo tinha morrido','Que Moisés tinha escondido o gado'], ref:'Êx 9:7', tip:'Deus fez separação.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Cinza do forno', ref:'Êx 9:8-12', bg:'olaria', cue:'luto', flags:{gente:[{...MOI, x:130},{id:'mago',nm:'Mago',k:'egy',flip:true,x:250}]},
   hot:[{n:'ulceras',x:300,y:260,label:'Os magos não puderam parar'}], beats:[
    {who:'O Senhor', t:'Tomai os vossos punhos cheios de cinza do forno, e Moisés a espalhe para o céu diante dos olhos de Faraó.', ref:'Êx 9:8'},
    {nar:'Moisés a espalhou para o céu, e tornou-se em sarna, que arrebentava em úlceras nos homens e no gado.', ref:'Êx 9:10'},
    {nar:'E os magos não podiam parar diante de Moisés, por causa da sarna; porque havia sarna nos magos e em todos os egípcios.', ref:'Êx 9:11'},
    {game:'lacuna', w:'magos', ops:['hebreus','pastores']},
    {game:'texto', q:'De onde veio a cinza que virou úlceras?', ops:['Do forno','Do rio','Do monte Sinai'], ref:'Êx 9:8', tip:'O mesmo lugar onde se queimavam os tijolos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A saraiva e o fogo', ref:'Êx 9:13-35', bg:'egito', cue:'luto', flags:{granizo:true, gente:[{...MOI, x:130},{...FARAO, x:290}]},
   hot:[{n:'para-isto',x:210,y:230,label:'Para isto te mantive'},{n:'temeu-palavra',x:320,y:300,label:'Quem temia a palavra'}], beats:[
    {who:'O Senhor', t:'Mas, deveras, para isto te mantive, para mostrar o meu poder em ti, e para que o meu nome seja anunciado em toda a terra.', ref:'Êx 9:16'},
    {game:'lacuna', w:'poder', ops:['medo','ouro']},
    {nar:'Quem dos servos de Faraó temia a palavra do Senhor fez fugir os seus servos e o seu gado para as casas. Mas aquele que não aplicava o seu coração à palavra do Senhor deixou-os no campo.', ref:'Êx 9:20-21'},
    {set:{granizo:true}, nar:'Houve saraiva e fogo misturado com a saraiva, mui grave, qual nunca houve em toda a terra do Egito. Somente na terra de Gósen, onde estavam os filhos de Israel, não havia saraiva.', ref:'Êx 9:24,26'},
    {who:'Faraó', t:'Esta vez pequei; o Senhor é justo, mas eu e o meu povo, ímpios.', ref:'Êx 9:27'},
    {who:'Moisés', t:'Em saindo da cidade, estenderei as minhas mãos ao Senhor; os trovões cessarão, para que saibas que a terra é do Senhor.', ref:'Êx 9:29'},
    {nar:'Vendo Faraó que a chuva, a saraiva e os trovões cessaram, perseverou em pecar e agravou o seu coração.', ref:'Êx 9:34'},
    {game:'quem', ops:['O Senhor','Faraó','Moisés'], ref:'Êx 9', done:'Faraó confessou com a boca, mas o coração voltou a se agravar.', items:[
      {t:'Para isto te mantive, para mostrar o meu poder em ti.', who:'O Senhor', ref:'Êx 9:16'},
      {t:'Esta vez pequei; o Senhor é justo.', who:'Faraó', ref:'Êx 9:27'},
      {t:'Para que saibas que a terra é do Senhor.', who:'Moisés', ref:'Êx 9:29'}]},
    {game:'ordem', prompt:'Ponha as pragas deste capítulo em ordem.', items:['A peste no gado','As úlceras da cinza do forno','A saraiva com fogo','Faraó: esta vez pequei','Faraó agrava o coração'], ref:'Êx 9', done:'Três pragas, uma confissão de boca e o mesmo coração duro.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2},
    {game:'versiculo', v:'Para que saibas que a terra é do Senhor', ref:'Êx 9:29'}
  ]}
 ],
 notes:{
  separacao:{tipo:'teo', t:'O Senhor fará separação', p:['A quinta praga atingiu cavalos, jumentos, camelos, vacas e ovelhas (Êx 9:3). No Egito, o boi Ápis e a deusa-vaca Hator eram venerados; a praga feriu o que era riqueza e religião.','De novo Deus fez separação (Êx 9:4): do gado de Israel não morreu nenhum. Faraó mandou conferir e viu a diferença com os próprios olhos (Êx 9:7). Matthew Henry comenta que os que não melhoram com juízos e misericórdias normalmente ficam piores.'], src:'Êx 8:22; 9:1-7; 11:7; Ml 3:18; Matthew Henry, Comentário sobre Êxodo 9.'},
  ulceras:{tipo:'hist', t:'Os magos não puderam parar', p:['A cinza veio do forno, talvez dos fornos de tijolos onde Israel sofria (Êx 1:14). O que era símbolo da opressão virou instrumento de juízo.','Os magos, que imitaram as primeiras pragas, agora nem conseguiam ficar de pé diante de Moisés, cobertos de úlceras (Êx 9:11). É a última vez que aparecem. A sexta praga foi sem aviso, e pela primeira vez o texto diz que o Senhor endureceu o coração de Faraó (Êx 9:12).'], src:'Êx 1:14; 9:8-12; Dt 28:27; Ap 16:2.'},
  'para-isto':{tipo:'teo', t:'Para isto te mantive', p:['Deus poderia ter destruído Faraó de uma vez (Êx 9:15). Mas o manteve de pé para mostrar o seu poder e para que o seu nome fosse anunciado em toda a terra (Êx 9:16). E foi: quarenta anos depois, Raabe, em Jericó, ainda falava do que Deus fez no Egito (Js 2:10).','Paulo cita este versículo para mostrar que Deus é soberano até sobre os que resistem a ele (Rm 9:17). Henry observa que, quando o Senhor endurece o coração de alguém, é sempre como castigo por pecados anteriores.'], src:'Êx 9:14-16; Js 2:9-11; Rm 9:17-18; Matthew Henry, Comentário sobre Êxodo 9.'},
  'temeu-palavra':{tipo:'teo', t:'Quem temia a palavra', p:['Pela primeira vez Deus avisou como escapar: recolham o gado (Êx 9:19). Alguns egípcios temeram a palavra do Senhor e obedeceram; outros não deram atenção (Êx 9:20-21). A mesma palavra dividiu o próprio Egito.','Faraó disse "pequei" (Êx 9:27), mas quando o granizo parou, voltou a pecar (Êx 9:34). Henry escreve que ele se assustou com o juízo, mas, passado o susto, esqueceu as belas promessas.'], src:'Êx 9:19-21,27-35; Hb 11:7; Matthew Henry, Comentário sobre Êxodo 9.'}
 },
 endTitle:'A terra é do Senhor', endText:'A peste matou o gado do Egito, mas do gado de Israel não morreu nenhum. A cinza do forno virou úlceras, e os magos não puderam parar diante de Moisés. Veio a saraiva com fogo, menos em Gósen. Faraó disse "esta vez pequei", mas, quando a saraiva parou, agravou de novo o coração.',
 events:[['A peste no gado do Egito','Êx 9:6'],['O gado de Israel poupado','Êx 9:7'],['Cinza que vira úlceras','Êx 9:10'],['Para isto te mantive','Êx 9:16'],['Saraiva e fogo, menos em Gósen','Êx 9:24-26'],['Esta vez pequei','Êx 9:27']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Para isto mesmo te levantei, para em ti mostrar o meu poder, e para que o meu nome seja anunciado em toda a terra.','Rm 9:17'],['A tristeza segundo Deus opera arrependimento para a salvação; mas a tristeza do mundo opera a morte.','2Co 7:10'],['Do Senhor é a terra e a sua plenitude.','1Co 10:26']]},
 promessa:{t:'O nome do Senhor será anunciado em toda a terra', ref:'Êx 9:16; Hc 2:14'},
 versiculo:{v:'Para que saibas que a terra é do Senhor', ref:'Êx 9:29'},
 conversa:['O que aconteceu com o gado de Israel na quinta praga? (Êx 9:6-7)','Por que os magos não puderam ficar diante de Moisés? (Êx 9:11)','Faraó disse "pequei". Por que isso não foi arrependimento de verdade? (Êx 9:27,34)'],
 read:'Leiam Êxodo 9:13-35 e 2 Coríntios 7:9-11. Perguntem: qual a diferença entre arrependimento e medo do castigo?',
 estudo:{
  leitura:'Êxodo 9; Salmo 105:26-36; Romanos 9:14-18; 2 Coríntios 7:9-11',
  interpretar:[
   {q:'Por que a confissão de Faraó, "esta vez pequei", não foi arrependimento verdadeiro?',
    ops:['Porque veio do medo do castigo e passou quando o castigo parou','Porque ele disse isso em segredo e Moisés não pôde ouvir as suas palavras','Porque Deus já não aceitava o perdão de nenhum estrangeiro naquele tempo'],
    com:'Quando a saraiva parou, Faraó perseverou em pecar e agravou o coração (Êx 9:34). Ele lamentou o castigo, não o pecado. Paulo distingue a tristeza segundo Deus, que leva à salvação, da tristeza do mundo, que leva à morte (2Co 7:10).', refs:'Êx 9:27-35; 2Co 7:10'},
   {q:'Por que Deus manteve Faraó de pé (Êx 9:16)?',
    com:'Para mostrar o seu poder e para que o seu nome fosse anunciado em toda a terra. Deus poderia ter acabado com tudo de uma vez (Êx 9:15). O juízo prolongado tornou o nome do Senhor conhecido entre as nações (Js 2:10; 1Sm 4:8).', refs:'Êx 9:15-16; Js 2:10; Rm 9:17'},
   {q:'O que a reação dos servos de Faraó ao aviso da saraiva ensina?',
    ops:['Que a palavra de Deus divide quem teme e quem despreza','Que Deus avisava somente os israelitas dos seus juízos','Que os servos de Faraó eram mais ricos que os hebreus'],
    com:'Quem temia a palavra do Senhor recolheu os servos e o gado; quem não aplicava o coração deixou-os no campo (Êx 9:20-21). Até no Egito houve quem ouvisse. Noé, pela fé, também foi avisado e preparou a arca (Hb 11:7).', refs:'Êx 9:19-21; Hb 11:7'}
  ],
  comparar:{t:'a separação', passagens:[
    {ref:'Êx 9:4', t:'O Senhor fará separação entre o gado de Israel e o gado dos egípcios.'},
    {ref:'Êx 9:26', t:'Somente na terra de Gósen, onde estavam os filhos de Israel, não havia saraiva.'},
    {ref:'Ml 3:18', t:'Vereis a diferença entre o justo e o ímpio; entre o que serve a Deus e o que não o serve.'}],
   q:'O que essas passagens mostram?',
   com:'Deus faz diferença entre o seu povo e os que o rejeitam. Malaquias promete que essa diferença ficará clara no dia do Senhor.'},
  cristo:'Faraó disse "o Senhor é justo, mas eu e o meu povo, ímpios", e mesmo assim não se rendeu. Em Cristo, Deus é justo e justificador daquele que tem fé em Jesus (Rm 3:26). O verdadeiro arrependimento não é só temer o castigo, mas voltar-se para ele. E como Gósen foi guardada, os que estão em Cristo não estão debaixo da condenação (Rm 8:1).',
  aplicar:['Já houve uma vez em que você disse "pequei" só para o problema passar? Leve isso a Deus com sinceridade hoje.','O nome do Senhor deve ser anunciado em toda a terra. Para quem você pode contar hoje o que Deus fez?']
 }});

/* ===================== Êx 10 ===================== */
CAPS.push({...ERA, id:'ex-12', title:'Êxodo 10: gafanhotos e trevas', ref:'Êx 10',
 scenes:[
  {place:'Até quando?', ref:'Êx 10:1-11', bg:'egito', cue:'sonho', flags:{gente:[{...MOI, x:110},{...SERVO, x:230},{...FARAO, x:300}]},
   hot:[{n:'contar-filhos',x:170,y:240,label:'Para que contes a teus filhos'}], beats:[
    {who:'O Senhor', t:'Para que contes aos ouvidos de teus filhos e dos filhos de teus filhos as coisas que obrei no Egito; para que saibais que eu sou o Senhor.', ref:'Êx 10:2'},
    {who:'Moisés e Arão', t:'Assim diz o Senhor, o Deus dos hebreus: Até quando recusas humilhar-te diante de mim? Deixa ir o meu povo.', ref:'Êx 10:3'},
    {who:'Os servos de Faraó', t:'Até quando este nos há de ser por laço? Deixa ir os homens. Ainda não sabes que o Egito está destruído?', ref:'Êx 10:7'},
    {game:'lacuna', w:'destruído', ops:['salvo','rico']},
    {who:'Moisés', t:'Havemos de ir com os nossos meninos e com os nossos velhos; com os nossos filhos e com as nossas filhas.', ref:'Êx 10:9'},
    {nar:'Mas Faraó disse: Não será assim; andai agora vós, varões. E os lançaram da face de Faraó.', ref:'Êx 10:11'},
    {game:'texto', q:'Quem Faraó queria deixar ir?', ops:['Só os homens','Só as crianças','Todo o povo e o gado'], ref:'Êx 10:11', tip:'Ele queria ficar com as famílias como garantia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não ficou verde algum', ref:'Êx 10:12-20', bg:'egito', cue:'luto', flags:{gafanhotos:true, gente:[{...MOI, x:130},{...FARAO, x:290}]},
   hot:[{n:'gafanhotos',x:210,y:220,label:'O vento oriental'}], beats:[
    {nar:'Moisés estendeu a sua vara, e o Senhor trouxe sobre a terra um vento oriental, e o vento trouxe os gafanhotos.', ref:'Êx 10:13'},
    {set:{gafanhotos:true}, nar:'Cobriram a face de toda a terra, de modo que a terra se escureceu; e comeram toda a erva e todo o fruto das árvores que deixara a saraiva; e não ficou verde algum.', ref:'Êx 10:15'},
    {game:'lacuna', w:'verde', ops:['grão','pão']},
    {who:'Faraó', t:'Pequei contra o Senhor, vosso Deus, e contra vós. Agora, pois, peço-vos que perdoeis o meu pecado somente desta vez.', ref:'Êx 10:16-17'},
    {nar:'O Senhor tornou o vento num vento ocidental fortíssimo, e levantou os gafanhotos, e lançou-os no mar Vermelho; nem um só gafanhoto ficou em todos os termos do Egito.', ref:'Êx 10:19'},
    {game:'texto', q:'Para onde o vento levou os gafanhotos?', ops:['Para o mar Vermelho','Para Gósen','Para o deserto de Midiã'], ref:'Êx 10:19', tip:'O mesmo mar que logo se abriria.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Trevas que se apalpam', ref:'Êx 10:21-29', bg:'egito', cue:'luto', flags:{trevas:true, gente:[...HEB]},
   hot:[{n:'luz-habitacoes',x:290,y:260,label:'Tinham luz em suas habitações'}], beats:[
    {set:{trevas:true}, nar:'Moisés estendeu a sua mão para o céu, e houve trevas espessas em toda a terra do Egito por três dias. Não viram um ao outro, e ninguém se levantou do seu lugar.', ref:'Êx 10:22-23'},
    {nar:'Mas todos os filhos de Israel tinham luz em suas habitações.', ref:'Êx 10:23'},
    {game:'lacuna', w:'luz', ops:['pão','medo']},
    {who:'Faraó', t:'Ide, servi ao Senhor; somente fiquem vossas ovelhas e vossas vacas.', ref:'Êx 10:24'},
    {who:'Moisés', t:'Também o nosso gado há de ir conosco; nem uma unha ficará.', ref:'Êx 10:26'},
    {who:'Faraó', t:'Vai-te de mim; guarda-te que não mais vejas o meu rosto.', ref:'Êx 10:28'},
    {who:'Moisés', t:'Bem disseste; eu nunca mais verei o teu rosto.', ref:'Êx 10:29'},
    {game:'classificar', prompt:'O que Faraó quis reter em cada proposta?', cats:['Lugar','Famílias','Gado'], ref:'Êx 8–10', done:'Faraó tentou de tudo para ficar com uma parte. Moisés não aceitou nenhuma.', items:[
      {t:'Sacrificai nesta terra', c:'Lugar', ref:'Êx 8:25'},
      {t:'Não vades muito longe', c:'Lugar', ref:'Êx 8:28'},
      {t:'Andai agora vós, varões', c:'Famílias', ref:'Êx 10:11'},
      {t:'Fiquem vossas ovelhas e vossas vacas', c:'Gado', ref:'Êx 10:24'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Todos os filhos de Israel tinham luz em suas habitações', ref:'Êx 10:23'}
  ]}
 ],
 notes:{
  'contar-filhos':{tipo:'teo', t:'Para que contes a teus filhos', p:['Deus disse por que as pragas eram contadas: para que os pais contassem aos filhos e netos (Êx 10:2). A fé de Israel seria passada de geração em geração pela memória das obras de Deus (Sl 78:4-7).','Os próprios servos de Faraó já viam: o Egito está destruído (Êx 10:7). Mas Faraó quis deixar só os homens, ficando com as crianças como reféns. Moisés insistiu: iremos com os meninos e com os velhos. A adoração é da família inteira.'], src:'Êx 10:1-11; Dt 6:6-7,20-25; Sl 78:4-7.'},
  gafanhotos:{tipo:'hist', t:'O vento oriental', p:['Nuvens de gafanhotos do deserto ainda devastam a África e o Oriente Médio; uma só nuvem pode ter milhões de insetos e comer numa manhã o que milhares de pessoas comem num dia. O que a saraiva deixou, eles comeram (Êx 10:15).','Deus trouxe os gafanhotos com um vento oriental e os levou com um vento ocidental para o mar Vermelho (Êx 10:13,19). O vento obedece a ele; e o mesmo vento oriental abriria o mar (Êx 14:21). Joel usa a praga de gafanhotos como imagem do dia do Senhor (Jl 2:1-11).'], src:'Êx 10:12-20; 14:21; Sl 105:34-35; Jl 1:4; 2:1-11.'},
  'luz-habitacoes':{tipo:'teo', t:'Tinham luz em suas habitações', p:['Rá, o deus-sol, era o maior deus do Egito, e Faraó era chamado filho de Rá. Por três dias o sol "não existiu" para o Egito, e as trevas eram tais que se podiam apalpar (Êx 10:21). Mas os filhos de Israel tinham luz.','Matthew Henry escreve que Faraó e o seu povo se rebelaram contra a luz da palavra de Deus, e por isso foram justamente castigados com trevas. E pergunta: se três dias de trevas foram tão terríveis, como serão as trevas eternas? Onde houver um verdadeiro israelita, mesmo neste mundo escuro, há luz.'], src:'Êx 10:21-23; Sl 112:4; Jo 8:12; 1Pe 2:9; Matthew Henry, Comentário sobre Êxodo 10.'}
 },
 endTitle:'Luz nas habitações', endText:'Deus mandou contar estas obras aos filhos. Os próprios servos de Faraó disseram: o Egito está destruído. Faraó quis deixar só os homens. Vieram os gafanhotos e não ficou verde algum. Depois, três dias de trevas no Egito, mas Israel tinha luz em suas habitações. Faraó expulsou Moisés: não verás mais o meu rosto.',
 events:[['Contar aos filhos','Êx 10:2'],['O Egito está destruído','Êx 10:7'],['Só os homens','Êx 10:11'],['Os gafanhotos','Êx 10:15'],['Três dias de trevas','Êx 10:22'],['Luz nas habitações de Israel','Êx 10:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu sou a luz do mundo; quem me segue não andará em trevas, mas terá a luz da vida.','Jo 8:12'],['Vós sois a geração eleita... que vos chamou das trevas para a sua maravilhosa luz.','1Pe 2:9'],['E houve trevas sobre toda a terra, até à hora nona.','Mc 15:33']]},
 promessa:{t:'O povo de Deus tem luz mesmo nas trevas', ref:'Êx 10:23; Sl 112:4; Jo 8:12'},
 versiculo:{v:'Todos os filhos de Israel tinham luz em suas habitações', ref:'Êx 10:23'},
 conversa:['Por que Deus mandou contar as pragas aos filhos? (Êx 10:2)','O que os gafanhotos deixaram no Egito? (Êx 10:15)','O que havia nas casas dos israelitas durante as trevas? (Êx 10:23)'],
 read:'Leiam Êxodo 10:21-29 e João 8:12. Perguntem: o que significa ter luz nas trevas?',
 estudo:{
  leitura:'Êxodo 10; Salmo 78:1-7; Joel 2:1-11; João 8:12; 1 Pedro 2:9',
  interpretar:[
   {q:'Por que Moisés não aceitou deixar as crianças nem o gado?',
    ops:['Porque a adoração era do povo inteiro, sem deixar nada como refém no Egito','Porque as crianças sabiam o caminho e o gado carregava as tendas do povo','Porque Faraó tinha prometido dar às crianças uma terra melhor no Egito'],
    com:'Faraó queria ficar com uma parte como garantia de que voltariam. Moisés disse: nem uma unha ficará (Êx 10:26). Servir a Deus não é dar uma parte e deixar o resto preso ao mundo.', refs:'Êx 10:9-11,24-26; Rm 12:1'},
   {q:'O que a nona praga, as trevas, mostrou sobre os deuses do Egito?',
    com:'O sol era adorado como o deus Rá, e Faraó era chamado filho de Rá. Por três dias, trevas espessas cobriram o Egito, mas Israel tinha luz. O Deus que criou a luz no primeiro dia (Gn 1:3) é quem governa o sol.', refs:'Gn 1:3,16; Êx 10:21-23; 12:12'},
   {q:'Por que as pragas deviam ser contadas aos filhos e netos?',
    ops:['Para que as gerações seguintes soubessem que ele é o Senhor','Para que as gerações seguintes odiassem os egípcios para sempre','Para que os netos soubessem a que família pertenciam'],
    com:'Para que saibais que eu sou o Senhor (Êx 10:2). A memória das obras de Deus contada em casa é o caminho pelo qual a fé passa de pais para filhos (Sl 78:4-7; Dt 6:20-25).', refs:'Êx 10:2; Dt 6:20-25; Sl 78:4-7'}
  ],
  comparar:{t:'luz e trevas', passagens:[
    {ref:'Êx 10:23', t:'Todos os filhos de Israel tinham luz em suas habitações.'},
    {ref:'Mc 15:33', t:'Houve trevas sobre toda a terra, até à hora nona.'},
    {ref:'Jo 8:12', t:'Eu sou a luz do mundo; quem me segue não andará em trevas.'}],
   q:'O que essas passagens mostram?',
   com:'As trevas caíram sobre o Egito como juízo. Na cruz, as trevas cobriram a terra enquanto Jesus carregava o juízo do pecado. Por isso, quem o segue tem a luz da vida.'},
  cristo:'No Egito, a nona praga trouxe três dias de trevas, e a décima trouxe a morte dos primogênitos. Na cruz, houve trevas sobre a terra por três horas, e então morreu o Primogênito de Deus (Mc 15:33-37). Ele entrou nas trevas do juízo para que nós tivéssemos luz: quem o segue não andará em trevas (Jo 8:12).',
  aplicar:['Que obra de Deus na sua vida você pode contar hoje a um filho, neto ou alguém mais novo?','Há alguma "parte" sua que você quer deixar no Egito enquanto serve a Deus? Entregue a ele "sem deixar uma unha".']
 }});

/* ===================== Êx 11 ===================== */
CAPS.push({...ERA, id:'ex-13', title:'Êxodo 11: o anúncio da última praga', ref:'Êx 11',
 scenes:[
  {place:'Ainda uma praga', ref:'Êx 11:1-3', bg:'egito', cue:'alianca', flags:{gente:[...HEB,{...MOI, x:290}]},
   hot:[{n:'despojo',x:200,y:250,label:'Prata e ouro dos vizinhos'}], beats:[
    {who:'O Senhor', t:'Ainda uma praga trarei sobre Faraó e sobre o Egito; depois vos deixará ir daqui.', ref:'Êx 11:1'},
    {nar:'O povo pediria aos vizinhos objetos de prata e de ouro. E o Senhor deu ao povo graça aos olhos dos egípcios; também o varão Moisés era mui grande na terra do Egito.', ref:'Êx 11:2-3'},
    {game:'lacuna', w:'graça', ops:['ódio','medo']},
    {game:'texto', q:'Como os egípcios passaram a ver o povo e Moisés?', ops:['Com graça; Moisés era mui grande no Egito','Com desprezo','Como inimigos de guerra'], ref:'Êx 11:3', tip:'Deus mudou o coração deles.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'À meia-noite', ref:'Êx 11:4-8', bg:'egito', cue:'luto', flags:{gente:[{...MOI, x:130},{...FARAO, x:290}]},
   hot:[{n:'meia-noite',x:210,y:240,label:'Do trono até a mó'},{n:'cao',x:320,y:300,label:'Nem um cão moverá a língua'}], beats:[
    {who:'Moisés', t:'Assim o Senhor tem dito: À meia-noite eu sairei pelo meio do Egito; e todo primogênito na terra do Egito morrerá, desde o primogênito de Faraó até ao primogênito da serva que está detrás da mó.', ref:'Êx 11:4-5'},
    {game:'lacuna', w:'meia-noite', ops:['manhã','tarde']},
    {who:'Moisés', t:'Mas entre todos os filhos de Israel nem ainda um cão moverá a sua língua, para que saibais que o Senhor fez diferença entre os egípcios e os israelitas.', ref:'Êx 11:7'},
    {nar:'E Moisés saiu de Faraó com ardor de ira.', ref:'Êx 11:8'},
    {game:'texto', q:'Quem seria atingido pela última praga?', ops:['Todo primogênito do Egito, do trono até a mó','Só o filho de Faraó','Só os soldados'], ref:'Êx 11:5', tip:'Do mais alto ao mais baixo.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'Faraó não vos ouvirá', ref:'Êx 11:9-10', bg:'portas', cue:'sonho', flags:{gente:[...HEB]},
   hot:[{n:'ultima',x:300,y:260,label:'A última e a primeira'}], beats:[
    {nar:'O Senhor dissera a Moisés: Faraó não vos ouvirá, para que as minhas maravilhas se multipliquem na terra do Egito.', ref:'Êx 11:9'},
    {nar:'E Moisés e Arão fizeram todas estas maravilhas diante de Faraó; mas o Senhor endureceu o coração de Faraó, que não deixou ir os filhos de Israel da sua terra.', ref:'Êx 11:10'},
    {game:'lacuna', w:'maravilhas', ops:['guerras','festas']},
    {game:'ordem', prompt:'Ponha as dez pragas em ordem.', items:['Sangue','Rãs','Piolhos','Moscas','Peste','Úlceras','Saraiva','Gafanhotos','Trevas','Primogênitos'], ref:'Êx 7–12', done:'Dez pragas. A última foi anunciada primeiro, em Êxodo 4:23, e era a única que exigia sangue nas portas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor fez diferença entre os egípcios e os israelitas', ref:'Êx 11:7'}
  ]}
 ],
 notes:{
  despojo:{tipo:'teo', t:'Prata e ouro dos vizinhos', p:['Deus tinha prometido a Abraão: sairão com grande fazenda (Gn 15:14), e a Moisés: não saireis vazios (Êx 3:21-22). Agora os egípcios dariam ao povo prata e ouro, como salário de séculos de trabalho escravo.','Matthew Henry observa que Deus mudou o espírito dos egípcios para com Israel, e fez com que os opressores tivessem compaixão deles: os que honram a Deus, ele os honra. Parte desse ouro iria, depois, para o tabernáculo (Êx 35:22), e parte, tristemente, para o bezerro (Êx 32:2-4).'], src:'Gn 15:14; Êx 3:21-22; 11:2-3; 12:35-36; 32:2-4; 35:22; Matthew Henry, Comentário sobre Êxodo 11.'},
  'meia-noite':{tipo:'teo', t:'Do trono até a mó', p:['A última praga atingiria do primogênito de Faraó, no trono, ao da serva que mói grão atrás da mó (Êx 11:5). Ninguém era alto demais para ser alcançado, nem baixo demais para ser notado. O juízo de Deus não faz acepção de pessoas.','Esta praga foi anunciada primeiro (Êx 4:23) e executada por último. Henry comenta: veja como Deus é tardio em irar-se. Deu nove avisos antes do golpe final.'], src:'Êx 4:22-23; 11:4-6; 12:29; Rm 2:11; 2Pe 3:9; Matthew Henry, Comentário sobre Êxodo 11.'},
  cao:{tipo:'teo', t:'Nem um cão moverá a língua', p:['Enquanto haveria grande clamor no Egito, entre os israelitas nem um cão latiria (Êx 11:6-7). A frase quer dizer: nenhum mal, nem um som hostil, os tocaria.','Henry vê aqui um penhor da diferença que haverá no grande dia entre o povo de Deus e os seus inimigos. Se os homens soubessem a diferença que Deus põe, e porá por toda a eternidade, entre os que o servem e os que não o servem, a religião não lhes pareceria uma coisa indiferente.'], src:'Êx 11:6-8; Ml 3:18; Mt 25:31-46; Matthew Henry, Comentário sobre Êxodo 11.'},
  ultima:{tipo:'hist', t:'A última e a primeira', p:['As nove primeiras pragas podem ser lidas em três grupos de três. Nos três grupos, a primeira praga é anunciada a Faraó de manhã junto ao rio (Êx 7:15; 8:20; 9:13), a segunda no palácio, e a terceira chega sem aviso (Êx 8:16; 9:8; 10:21). A décima fica sozinha.','A décima praga é diferente: só ela exige que Israel faça algo para ser poupado. Gósen foi poupada das outras sem nada fazer; desta, só quem estivesse debaixo do sangue do cordeiro (Êx 12:13).'], src:'Êx 7:15; 8:16,20; 9:8,13; 10:21; 12:12-13; Sl 78:43-51; 105:27-36.'}
 },
 endTitle:'Ainda uma praga', endText:'Deus anunciou a última praga e mandou o povo pedir prata e ouro aos egípcios, que agora os viam com graça. Moisés avisou Faraó: à meia-noite todo primogênito do Egito morrerá, do trono até a mó, mas contra Israel nem um cão moverá a língua. Moisés saiu irado, e Faraó endureceu o coração.',
 events:[['Ainda uma praga','Êx 11:1'],['Prata e ouro dos vizinhos','Êx 11:2'],['Moisés, mui grande no Egito','Êx 11:3'],['À meia-noite','Êx 11:4'],['Nem um cão moverá a língua','Êx 11:7'],['Moisés sai irado','Êx 11:8']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O Senhor não retarda a sua promessa... mas é longânimo para convosco, não querendo que alguns se percam.','2Pe 3:9'],['Para com Deus não há acepção de pessoas.','Rm 2:11'],['Porque à meia-noite ouviu-se um clamor: Aí vem o esposo, saí-lhe ao encontro.','Mt 25:6']]},
 promessa:{t:'O Senhor faz diferença e guarda o seu povo', ref:'Êx 11:7; Sl 91:7-10'},
 versiculo:{v:'O Senhor fez diferença entre os egípcios e os israelitas', ref:'Êx 11:7'},
 conversa:['O que o povo devia pedir aos vizinhos egípcios? (Êx 11:2)','A que hora viria a última praga? (Êx 11:4)','O que quer dizer "nem um cão moverá a língua"? (Êx 11:7)'],
 read:'Leiam Êxodo 11 e 2 Pedro 3:8-10. Perguntem: por que Deus dá tantos avisos antes do juízo?',
 estudo:{
  leitura:'Gênesis 15:13-14; Êxodo 4:22-23; 11; Mateus 25:1-13; 2 Pedro 3:8-10',
  interpretar:[
   {q:'Por que os egípcios deram prata e ouro aos israelitas?',
    ops:['Porque o Senhor deu ao povo graça aos olhos deles, cumprindo a promessa','Porque os israelitas ameaçaram tomar tudo à força durante aquela noite','Porque Faraó mandou pagar os salários atrasados de todos os escravos'],
    com:'O Senhor deu ao povo graça aos olhos dos egípcios (Êx 11:3). Cumpria-se a palavra a Abraão: sairão com grande fazenda (Gn 15:14). Deus mudou o coração dos opressores.', refs:'Gn 15:14; Êx 3:21-22; 11:2-3; Pv 16:7'},
   {q:'O que significa a praga atingir "do trono até a mó"?',
    com:'Que ninguém escapa do juízo de Deus por ser importante, nem passa despercebido por ser pequeno. O primogênito de Faraó e o da serva estavam debaixo da mesma sentença, e só o sangue do cordeiro faria diferença (Êx 12:13).', refs:'Êx 11:5; 12:29; Rm 2:11; 3:22-23'},
   {q:'Por que a última praga foi anunciada primeiro (Êx 4:23) e executada só no fim?',
    ops:['Porque Deus é tardio em irar-se e deu muitas chances','Porque Moisés pediu mais tempo para preparar a saída','Porque Deus só decidiu o que fazer depois das trevas'],
    com:'Deus deu nove avisos antes do golpe final. É longânimo, não querendo que ninguém se perca (2Pe 3:9). Mas a paciência de Deus tem fim, e a meia-noite chegou.', refs:'Êx 4:23; 11:1; 2Pe 3:9-10'}
  ],
  comparar:{t:'a meia-noite', passagens:[
    {ref:'Êx 11:4', t:'À meia-noite eu sairei pelo meio do Egito.'},
    {ref:'Êx 12:29', t:'Aconteceu, à meia-noite, que o Senhor feriu todos os primogênitos.'},
    {ref:'Mt 25:6', t:'À meia-noite ouviu-se um clamor: Aí vem o esposo, saí-lhe ao encontro.'}],
   q:'O que essas passagens mostram?',
   com:'A meia-noite da Páscoa foi hora de juízo para o Egito e de libertação para Israel. Jesus usa a mesma imagem: à meia-noite virá o esposo. A pergunta é a mesma: estamos prontos?'},
  cristo:'A última praga atingiria todo primogênito do Egito, do trono até a mó. Ninguém estava seguro por ser grande ou pequeno; só o sangue faria diferença. Por isso Deus deu o seu próprio Primogênito: Cristo morreu para que nós não morrêssemos (Rm 8:32). E à meia-noite ele virá de novo, como o Esposo (Mt 25:6).',
  aplicar:['Deus deu nove avisos a Faraó. Há algum aviso de Deus que você tem adiado?','Deus deu graça a Israel aos olhos dos inimigos. Ore por alguém que hoje parece estar contra você.']
 }});

/* ===================== Êx 12:1-28 ===================== */
CAPS.push({...ERA, id:'ex-14', title:'Êxodo 12: o sangue nos umbrais', ref:'Êx 12:1-28',
 scenes:[
  {place:'O princípio dos meses', ref:'Êx 12:1-6', bg:'tendas', cue:'alianca', flags:{ovelhas:true, gente:[...HEB,{...MOI, x:290}]},
   hot:[{n:'cordeiro',x:90,y:300,label:'Um cordeiro sem mácula'}], beats:[
    {who:'O Senhor', t:'Este mesmo mês vos será o princípio dos meses; este vos será o primeiro dos meses do ano.', ref:'Êx 12:2'},
    {who:'O Senhor', t:'Aos dez deste mês tome cada um para si um cordeiro, segundo as casas dos pais, um cordeiro para cada família.', ref:'Êx 12:3'},
    {nar:'O cordeiro seria sem mácula, um macho de um ano. Seria guardado até ao décimo quarto dia do mês, e todo o ajuntamento da congregação o sacrificaria à tarde.', ref:'Êx 12:5-6'},
    {game:'lacuna', w:'mácula', ops:['nome','pressa']},
    {game:'texto', q:'Como devia ser o cordeiro da Páscoa?', ops:['Sem mácula, macho de um ano','O maior do rebanho','Qualquer um, mesmo doente'], ref:'Êx 12:5', tip:'Perfeito, sem defeito.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Vendo eu sangue', ref:'Êx 12:7-14', bg:'portas', cue:'luto', flags:{sangue:true, gente:[...HEB]},
   hot:[{n:'sangue-umbrais',x:200,y:250,label:'Passarei por cima de vós'},{n:'apressadamente',x:320,y:300,label:'Lombos cingidos'}], beats:[
    {set:{sangue:true}, nar:'Tomarão do sangue e pô-lo-ão em ambas as ombreiras e na verga da porta, nas casas em que o comerem.', ref:'Êx 12:7'},
    {nar:'Naquela noite comerão a carne assada ao fogo, com pães asmos; com ervas amargosas a comerão. Com os lombos cingidos, sapatos nos pés e cajado na mão; e o comereis apressadamente; esta é a Páscoa do Senhor.', ref:'Êx 12:8,11'},
    {who:'O Senhor', t:'E aquele sangue vos será por sinal nas casas em que estiverdes; vendo eu sangue, passarei por cima de vós.', ref:'Êx 12:13'},
    {game:'lacuna', w:'sangue', ops:['fogo','pão']},
    {game:'classificar', prompt:'O que cada parte da Páscoa lembrava?', cats:['A pressa','A escravidão','O livramento'], ref:'Êx 12:7-13', done:'Cada detalhe da ceia contava a história: a dor da escravidão, a pressa da saída e o sangue que salvou.', items:[
      {t:'Ervas amargosas', c:'A escravidão', ref:'Êx 12:8; 1:14'},
      {t:'Lombos cingidos e cajado na mão', c:'A pressa', ref:'Êx 12:11'},
      {t:'Pães sem fermento', c:'A pressa', ref:'Êx 12:39'},
      {t:'O sangue nas ombreiras e na verga', c:'O livramento', ref:'Êx 12:13'}]},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'Que culto é este?', ref:'Êx 12:21-28', bg:'tendas', cue:'abraao', flags:{gente:[{...MOI, x:120},...HEB.map((h,i) => ({...h, x:220 + i*60}))]},
   hot:[{n:'que-culto',x:300,y:240,label:'Quando os filhos perguntarem'}], beats:[
    {who:'Moisés', t:'Tomai um molho de hissopo, e molhai-o no sangue que estiver na bacia, e lançai na verga da porta e em ambas as ombreiras; e nenhum de vós saia da porta da sua casa até à manhã.', ref:'Êx 12:22'},
    {game:'lacuna', w:'hissopo', ops:['ramo de oliveira','cajado']},
    {who:'Moisés', t:'E acontecerá que, quando vossos filhos vos disserem: Que culto é este vosso? Então direis: Este é o sacrifício da Páscoa ao Senhor, que passou as casas dos filhos de Israel no Egito.', ref:'Êx 12:26-27'},
    {nar:'Então o povo inclinou-se e adorou. E foram os filhos de Israel e fizeram isso; como o Senhor ordenara a Moisés e a Arão, assim fizeram.', ref:'Êx 12:27-28'},
    {game:'ordem', prompt:'Ponha os passos da Páscoa em ordem.', items:['Escolher o cordeiro no dia dez','Guardá-lo até o dia catorze','Sacrificá-lo à tarde','Pôr o sangue na porta com hissopo','Comer apressadamente, prontos para sair'], ref:'Êx 12:3-11,22', done:'Israel obedeceu passo a passo, e a fé virou ação: o sangue na porta.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Vendo eu sangue, passarei por cima de vós', ref:'Êx 12:13'}
  ]}
 ],
 notes:{
  cordeiro:{tipo:'teo', t:'Um cordeiro sem mácula', p:['A salvação mudou o calendário: este mês vos será o princípio dos meses (Êx 12:2). A vida de Israel recomeçaria a partir da Páscoa. Matthew Henry diz que o Senhor faz novas todas as coisas para os que ele livra da escravidão de Satanás.','O cordeiro era sem mácula, guardado quatro dias, sacrificado à tarde por toda a congregação. João Batista apontou para Jesus: eis o Cordeiro de Deus (Jo 1:29). Pedro diz que fomos resgatados com o precioso sangue de Cristo, como de um cordeiro imaculado e incontaminado (1Pe 1:19).'], src:'Êx 12:1-6; Jo 1:29; 1Co 5:7; 1Pe 1:18-19; Matthew Henry, Comentário sobre Êxodo 12.'},
  'sangue-umbrais':{tipo:'teo', t:'Passarei por cima de vós', p:['Não bastava matar o cordeiro: o sangue precisava ser aplicado na porta (Êx 12:7,22). Henry diz que a fé é o molho de hissopo pelo qual aplicamos a nós mesmos as promessas e os benefícios do sangue de Cristo.','O sangue ia nas ombreiras e na verga, mas não na soleira, onde se pisa. Henry vê aí um aviso para não pisarmos o sangue da aliança (Hb 10:29): é sangue precioso e deve ser precioso para nós. "Vendo eu sangue" (Êx 12:13): a segurança estava no sangue que Deus via, não no sentimento de quem estava dentro.'], src:'Êx 12:7,13,22-23; Hb 10:29; 11:28; 1Pe 1:2; Matthew Henry, Comentário sobre Êxodo 12.'},
  apressadamente:{tipo:'hist', t:'Lombos cingidos', p:['Cingir os lombos era prender a túnica longa no cinto para poder andar ou correr. Sapatos nos pés e cajado na mão: era uma refeição de viajantes, comida de pé, prontos para partir (Êx 12:11).','As ervas amargosas lembravam a amargura da escravidão (Êx 1:14), e o pão sem fermento, a pressa (Êx 12:39). Jesus manda os discípulos estarem do mesmo jeito: cingidos os vossos lombos, e acesas as vossas candeias (Lc 12:35).'], src:'Êx 1:14; 12:8-11,39; Dt 16:3; Lc 12:35; 1Pe 1:13.'},
  'que-culto':{tipo:'teo', t:'Quando os filhos perguntarem', p:['A Páscoa seria guardada para sempre, e cada geração explicaria aos filhos: este é o sacrifício da Páscoa ao Senhor (Êx 12:26-27). A celebração era uma aula de fé dentro de casa.','Jesus celebrou a Páscoa com os discípulos na noite em que foi traído e lhe deu um novo sentido: este é o meu corpo; este é o meu sangue, o sangue do Novo Testamento (Lc 22:15-20). Na Ceia do Senhor anunciamos a morte do Senhor até que venha (1Co 11:26).'], src:'Êx 12:14,24-28; 13:8,14; Lc 22:7-20; 1Co 11:23-26.'}
 },
 endTitle:'Esta é a Páscoa do Senhor', endText:'Deus fez daquele mês o primeiro do ano. Cada família tomou um cordeiro sem mácula, sacrificou-o à tarde e pôs o sangue nas ombreiras e na verga com hissopo. Comeram de pé, prontos para sair, com pão sem fermento e ervas amargosas. Deus prometeu: vendo eu sangue, passarei por cima de vós. E o povo adorou e obedeceu.',
 events:[['O princípio dos meses','Êx 12:2'],['Um cordeiro para cada casa','Êx 12:3'],['Sacrificado à tarde','Êx 12:6'],['O sangue nas ombreiras e na verga','Êx 12:7'],['Vendo eu sangue, passarei','Êx 12:13'],['Que culto é este?','Êx 12:26']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Cristo, nossa páscoa, foi sacrificado por nós.','1Co 5:7'],['Eis o Cordeiro de Deus, que tira o pecado do mundo.','Jo 1:29'],['Pela fé celebrou a páscoa e a aspersão do sangue, para que o destruidor dos primogênitos lhes não tocasse.','Hb 11:28']]},
 promessa:{t:'Debaixo do sangue, o juízo passa por cima', ref:'Êx 12:13; 1Co 5:7'},
 versiculo:{v:'Vendo eu sangue, passarei por cima de vós', ref:'Êx 12:13'},
 conversa:['Como devia ser o cordeiro da Páscoa? (Êx 12:5)','Onde o sangue devia ser posto? (Êx 12:7,22)','O que os pais deviam responder quando os filhos perguntassem? (Êx 12:26-27)'],
 read:'Leiam Êxodo 12:1-28 e 1 Pedro 1:18-19. Perguntem: em que Jesus é o nosso cordeiro da Páscoa?',
 estudo:{
  leitura:'Êxodo 12:1-28; Lucas 22:7-20; João 1:29; 1 Coríntios 5:7-8; 1 Pedro 1:18-19',
  interpretar:[
   {q:'O que salvou os primogênitos de Israel naquela noite?',
    ops:['O sangue do cordeiro aplicado na porta','Ser descendentes de Abraão, mesmo sem sangue','Ser melhores que os egípcios'],
    com:'Vendo eu sangue, passarei por cima de vós (Êx 12:13). Israel também estava debaixo da sentença; o que fez diferença foi o sangue do cordeiro posto na porta, pela fé (Hb 11:28).', refs:'Êx 12:13,23; Hb 11:28'},
   {q:'Por que não bastava matar o cordeiro, mas era preciso pôr o sangue na porta?',
    com:'Porque o sacrifício precisava ser aplicado a cada casa. Da mesma forma, Cristo morreu uma vez por todos, mas cada um precisa receber pela fé o que ele fez. Henry chama a fé de "molho de hissopo" que aplica o sangue a nós.', refs:'Êx 12:7,22; Rm 3:25; 5:11'},
   {q:'Por que a Páscoa devia ser comida "apressadamente"?',
    ops:['Porque o povo ia partir naquela noite e precisava estar pronto','Porque a carne assada estragava logo no calor do Egito','Porque era pecado comer devagar diante do Senhor'],
    com:'Com lombos cingidos, sapatos nos pés e cajado na mão (Êx 12:11). Quem foi salvo pelo sangue não fica no Egito: está pronto para caminhar com Deus. Pedro diz: cingindo os lombos do vosso entendimento (1Pe 1:13).', refs:'Êx 12:11; 1Pe 1:13'}
  ],
  comparar:{t:'o Cordeiro', passagens:[
    {ref:'Êx 12:5', t:'O cordeiro... será sem mácula.'},
    {ref:'Jo 1:29', t:'Eis o Cordeiro de Deus, que tira o pecado do mundo.'},
    {ref:'1Co 5:7', t:'Cristo, nossa páscoa, foi sacrificado por nós.'}],
   q:'O que essas passagens mostram?',
   com:'O cordeiro da Páscoa apontava para Jesus. Ele era sem pecado, foi morto na época da Páscoa, e o seu sangue nos livra do juízo. Ele é a nossa Páscoa.'},
  cristo:'Jesus é o Cordeiro de Deus, sem mácula (1Pe 1:19). Morreu na festa da Páscoa, à tarde, na hora em que os cordeiros eram sacrificados. Na última ceia, ele tomou o pão e o cálice da Páscoa e disse: este é o meu sangue (Lc 22:20). Cristo, nossa Páscoa, foi sacrificado por nós (1Co 5:7): debaixo do seu sangue, o juízo passa por cima.',
  aplicar:['Você está "debaixo do sangue"? Já recebeu pela fé o que Jesus fez por você?','Se um filho ou amigo perguntasse "que culto é este?" sobre a Ceia do Senhor, o que você responderia?']
 }});

/* ===================== Êx 12:29-51 ===================== */
CAPS.push({...ERA, id:'ex-15', title:'Êxodo 12: a saída do Egito', ref:'Êx 12:29-51',
 scenes:[
  {place:'Grande clamor no Egito', ref:'Êx 12:29-32', bg:'portas', cue:'luto', flags:{sangue:true, gente:[{...MOI, x:130},{...FARAO, x:290}]},
   hot:[{n:'clamor',x:210,y:240,label:'Não havia casa sem um morto'}], beats:[
    {nar:'E aconteceu, à meia-noite, que o Senhor feriu todos os primogênitos na terra do Egito, desde o primogênito de Faraó até ao primogênito do cativo que estava no cárcere.', ref:'Êx 12:29'},
    {nar:'Faraó levantou-se de noite, e houve grande clamor no Egito, porque não havia casa em que não houvesse um morto.', ref:'Êx 12:30'},
    {game:'lacuna', w:'clamor', ops:['silêncio','festa']},
    {who:'Faraó', t:'Levantai-vos, saí do meio do meu povo, tanto vós como os filhos de Israel; e ide, servi ao Senhor, como tendes dito. E abençoai-me também a mim.', ref:'Êx 12:31-32'},
    {game:'texto', q:'O que Faraó pediu a Moisés no fim?', ops:['Que saíssem e o abençoassem também','Que ficassem mais um dia','Que deixassem o gado'], ref:'Êx 12:32', tip:'O rei que perguntou "quem é o Senhor?" agora pede bênção.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'De Ramessés para Sucote', ref:'Êx 12:33-42', bg:'deserto', cue:'abraao', flags:{poco:false, agar:false, gente:[{...MOI, x:110},...HEB.map((h,i) => ({...h, x:190 + i*60})),{id:'hebreus',nm:'Hebreu',k:'woman',r:'laE',x:310}]},
   hot:[{n:'saida',x:200,y:230,label:'Quatrocentos e trinta anos'},{n:'mistura',x:320,y:300,label:'Uma mistura de gente'}], beats:[
    {nar:'O povo levou a sua massa antes que levedasse, e os seus amassadores atados em suas vestes sobre os ombros. E pediram aos egípcios objetos de prata e de ouro, e despojaram os egípcios.', ref:'Êx 12:34-36'},
    {nar:'Assim partiram os filhos de Israel de Ramessés para Sucote, coisa de seiscentos mil de pé, somente de varões, sem contar os meninos. E subiu também com eles uma mistura de gente.', ref:'Êx 12:37-38'},
    {game:'lacuna', w:'Sucote', ops:['Sinai','Canaã']},
    {game:'map', map:'exodo', at:'gosen', to:'sucote', route:['gosen'], note:'saida', prompt:'De Ramessés, para onde os filhos de Israel partiram primeiro?', tip:'É a primeira parada, um pouco a sudeste.', ok:'Partiram os filhos de Israel de Ramessés para Sucote.', wrong:'Ainda não: a primeira parada foi outra.', ref:'Êx 12:37'},
    {nar:'O tempo que os filhos de Israel habitaram no Egito foi de quatrocentos e trinta anos. E aconteceu que, naquele mesmo dia, todos os exércitos do Senhor saíram da terra do Egito.', ref:'Êx 12:40-41'},
    {game:'texto', q:'Quanto tempo Israel habitou no Egito?', ops:['Quatrocentos e trinta anos','Quarenta anos','Setenta anos'], ref:'Êx 12:40', tip:'Deus tinha falado a Abraão de cerca de quatrocentos anos (Gn 15:13).'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'Uma mesma lei', ref:'Êx 12:43-51', bg:'tendas', cue:'alianca', flags:{gente:[{...MOI, x:130},{...ARAO, x:200},{id:'estrangeiro',nm:'Estrangeiro',k:'egy',x:290}]},
   hot:[{n:'osso',x:290,y:260,label:'Nem dele quebrareis osso'}], beats:[
    {nar:'Esta é a ordenança da Páscoa: nenhum filho de estrangeiro comerá dela. O cordeiro se comerá numa casa; não levareis daquela carne fora da casa, nem dele quebrareis osso.', ref:'Êx 12:43,46'},
    {game:'lacuna', w:'osso', ops:['pão','vaso']},
    {nar:'Porém, se algum estrangeiro se hospedar contigo e quiser celebrar a Páscoa ao Senhor, seja-lhe circuncidado todo macho, e então chegará a celebrá-la. Uma mesma lei haja para o natural e para o estrangeiro.', ref:'Êx 12:48-49'},
    {game:'quem', ops:['O Senhor','Faraó','Moisés'], ref:'Êx 11–12', done:'Deus anunciou, Moisés transmitiu, e Faraó, no fim, mandou o povo sair.', items:[
      {t:'Vendo eu sangue, passarei por cima de vós.', who:'O Senhor', ref:'Êx 12:13'},
      {t:'Nenhum de vós saia da porta da sua casa até à manhã.', who:'Moisés', ref:'Êx 12:22'},
      {t:'Levantai-vos, saí do meio do meu povo.', who:'Faraó', ref:'Êx 12:31'},
      {t:'Abençoai-me também a mim.', who:'Faraó', ref:'Êx 12:32'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Naquele mesmo dia, todos os exércitos do Senhor saíram da terra do Egito', ref:'Êx 12:41'}
  ]}
 ],
 notes:{
  clamor:{tipo:'teo', t:'Não havia casa sem um morto', p:['Faraó tinha mandado lançar os meninos hebreus no Nilo (Êx 1:22). Agora o clamor que um dia subiu de Israel (Êx 3:7) subia de todas as casas do Egito (Êx 12:30). Deus tinha avisado: Israel é meu primogênito; se não o deixares ir, matarei o teu primogênito (Êx 4:22-23).','O homem que perguntou "quem é o Senhor?" (Êx 5:2) agora pediu: ide, servi ao Senhor, e abençoai-me também a mim (Êx 12:31-32). O juízo é terrível; Henry lembra que horrenda coisa é cair nas mãos do Deus vivo.'], src:'Êx 1:22; 3:7; 4:22-23; 5:2; 12:29-32; Hb 10:31; Matthew Henry, Comentário sobre Êxodo 11–12.'},
  saida:{tipo:'hist', t:'Quatrocentos e trinta anos', p:['Israel saiu de Ramessés, no delta oriental do Nilo, para Sucote (Êx 12:37). Seiscentos mil homens, sem contar mulheres e crianças: um povo inteiro, como Deus prometera a Abraão (Gn 15:5).','Quatrocentos e trinta anos depois da chegada de Jacó, "naquele mesmo dia" (Êx 12:41), Deus cumpriu a palavra. Gálatas também fala em quatrocentos e trinta anos (Gl 3:17). Deus não se atrasa nem um dia.'], src:'Gn 15:13-16; Êx 12:37-42; Nm 33:3-5; At 7:6; Gl 3:17.'},
  mistura:{tipo:'teo', t:'Uma mistura de gente', p:['Com Israel saiu uma mistura de gente (Êx 12:38): egípcios e outros estrangeiros que se juntaram ao povo, talvez os que temeram a palavra do Senhor na saraiva (Êx 9:20). Desde o início, o povo de Deus estava aberto a quem quisesse se unir a ele.','Para comer a Páscoa, o estrangeiro precisava ser circuncidado, entrar na aliança: e então seria como o natural da terra (Êx 12:48-49). Raabe e Rute fariam esse caminho. Em Cristo, os gentios que estavam longe se aproximaram pelo sangue (Ef 2:12-13).'], src:'Êx 9:20; 12:38,43-49; Nm 11:4; Rt 1:16; Ef 2:11-19.'},
  osso:{tipo:'teo', t:'Nem dele quebrareis osso', p:['O cordeiro devia ser comido inteiro, numa casa, sem quebrar nenhum osso (Êx 12:46). Era uma refeição de família e de comunhão.','Na cruz, os soldados quebraram as pernas dos dois ladrões, mas não as de Jesus, porque ele já estava morto. João escreve: isto aconteceu para que se cumprisse a Escritura: nenhum dos seus ossos será quebrado (Jo 19:33,36). Jesus é o Cordeiro da Páscoa até nesse detalhe.'], src:'Êx 12:46; Nm 9:12; Sl 34:20; Jo 19:31-36; 1Co 5:7.'}
 },
 endTitle:'Os exércitos do Senhor saíram', endText:'À meia-noite, o Senhor feriu todos os primogênitos do Egito, e houve grande clamor. Faraó mandou: saí, servi ao Senhor, e abençoai-me também. O povo saiu com a massa sem fermento, com prata e ouro dos egípcios, de Ramessés para Sucote, seiscentos mil homens e uma mistura de gente. Depois de quatrocentos e trinta anos, naquele mesmo dia, os exércitos do Senhor saíram do Egito.',
 events:[['À meia-noite, os primogênitos','Êx 12:29'],['Grande clamor no Egito','Êx 12:30'],['Saí e abençoai-me','Êx 12:31-32'],['A massa antes de levedar','Êx 12:34'],['De Ramessés para Sucote','Êx 12:37'],['Quatrocentos e trinta anos','Êx 12:40-41']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Nenhum dos seus ossos será quebrado.','Jo 19:36'],['Vós, que antes estáveis longe, já pelo sangue de Cristo chegastes perto.','Ef 2:13'],['O qual nos tirou da potestade das trevas e nos transportou para o Reino do Filho do seu amor.','Cl 1:13']]},
 promessa:{t:'Deus cumpre a sua palavra no dia certo', ref:'Êx 12:41; Gn 15:13-14; Gl 4:4'},
 versiculo:{v:'Naquele mesmo dia, todos os exércitos do Senhor saíram da terra do Egito', ref:'Êx 12:41'},
 conversa:['O que Faraó pediu a Moisés depois da última praga? (Êx 12:31-32)','Para onde o povo partiu primeiro? (Êx 12:37)','O que Jesus tem a ver com "nem dele quebrareis osso"? (Êx 12:46; Jo 19:36)'],
 read:'Leiam Êxodo 12:29-51 e João 19:31-37. Perguntem: como a Páscoa aponta para a cruz?',
 estudo:{
  leitura:'Gênesis 15:13-16; Êxodo 12:29-51; João 19:31-37; Efésios 2:11-19; Gálatas 4:4-5',
  interpretar:[
   {q:'Por que o texto destaca que Israel saiu "naquele mesmo dia", depois de 430 anos?',
    ops:['Para mostrar que Deus cumpre a palavra no tempo exato','Para mostrar que Moisés calculou bem a data da viagem','Para mostrar que Faraó escolheu o dia da saída'],
    com:'Naquele mesmo dia saíram todos os exércitos do Senhor (Êx 12:41). Deus tinha anunciado a Abraão (Gn 15:13-14). Do mesmo modo, vindo a plenitude dos tempos, Deus enviou o seu Filho (Gl 4:4).', refs:'Gn 15:13-14; Êx 12:40-42; Gl 4:4'},
   {q:'O que a "mistura de gente" e a lei do estrangeiro ensinam?',
    com:'Que o povo de Deus nunca foi só de sangue: quem quisesse podia se unir pela aliança e comer a Páscoa, e haveria uma mesma lei para o natural e o estrangeiro (Êx 12:48-49). Em Cristo, gentios e judeus são um só povo (Ef 2:14-19).', refs:'Êx 12:38,48-49; Ef 2:11-19'},
   {q:'Como "nem dele quebrareis osso" se cumpriu em Jesus?',
    ops:['Os soldados não quebraram as pernas de Jesus na cruz','Os discípulos tiraram Jesus da cruz antes de ele morrer','Os soldados tiveram medo do povo que estava ao redor'],
    com:'Os soldados quebraram as pernas dos dois crucificados com ele, mas, vendo que Jesus já estava morto, não lhe quebraram as pernas. João diz que isso cumpriu a Escritura (Jo 19:33,36). Jesus é o Cordeiro da Páscoa.', refs:'Êx 12:46; Sl 34:20; Jo 19:31-36'}
  ],
  comparar:{t:'a noite da saída', passagens:[
    {ref:'Êx 12:42', t:'Esta noite se guardará ao Senhor, porque nela os tirou da terra do Egito.'},
    {ref:'Lc 22:15', t:'Desejei muito comer convosco esta Páscoa, antes que padeça.'},
    {ref:'1Co 11:26', t:'Todas as vezes que comerdes este pão e beberdes este cálice anunciais a morte do Senhor, até que venha.'}],
   q:'O que essas passagens mostram?',
   com:'Israel guardou a noite da saída como memória para sempre. Jesus fez da sua última Páscoa a Ceia do Senhor, a memória da nossa libertação, até que ele venha.'},
  cristo:'Naquela noite, os primogênitos do Egito morreram e os de Israel foram poupados pelo sangue do cordeiro. Na cruz, o Primogênito de Deus morreu para que nós fôssemos poupados; e nenhum dos seus ossos foi quebrado (Jo 19:36). Henry escreve: o sangue de Cristo é o único resgate das nossas almas; sem derramá-lo não há remissão, sem aspergi-lo não há salvação.',
  aplicar:['Deus cumpriu a palavra "naquele mesmo dia". Que promessa de Deus você precisa esperar com paciência?','Com Israel saiu uma mistura de gente. Quem está "de fora" que você pode convidar para conhecer o povo de Deus?']
 }});

})();
