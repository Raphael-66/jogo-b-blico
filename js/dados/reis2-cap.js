/* 2 Reis capítulo por capítulo, lote 1a: o ciclo de Elias e Eliseu (2Rs 1 – 8). */
window.CAPS = window.CAPS || [];
(function(){
const ELIAS = {id:'elias', nm:'Elias', k:'old', r:'laD'}, ELISEU = {id:'eliseu', nm:'Eliseu', r:'laC'}, GEAZI = {id:'geazi', nm:'Geazi', r:'laE', b:false};
const SUNAMITA = {id:'sunamita', nm:'A sunamita', k:'woman', r:'laA'}, MENINO = {id:'menino', nm:'Menino', r:'laB', s:.7, b:false};
const NAAMA = {id:'naama', nm:'Naamã', r:'laB', s:1.05};
const ERA = {era:'reis', eraName:'O reino dividido: Israel e Judá'};

/* ===================== 2Rs 1–2 ===================== */
CAPS.push({...ERA, id:'r2-01', title:'2 Reis 1–2: o carro de fogo', ref:'2Rs 1–2',
 scenes:[
  {place:'Não há Deus em Israel?', ref:'2Rs 1', bg:'deserto', cue:'sonho', flags:{gente:[{...ELIAS, x:200}]},
   hot:[{n:'acazias',x:300,y:240,label:'O deus de Ecrom'}], beats:[
    {nar:'O rei Acazias caiu pelas grades do quarto em Samaria e adoeceu. Mandou mensageiros consultar Baal-Zebube, deus de Ecrom. O anjo do Senhor mandou Elias sair ao encontro deles.', ref:'2Rs 1:2-3'},
    {who:'Elias', t:'Porventura, não há Deus em Israel, para irdes consultar a Baal-Zebube, deus de Ecrom?', ref:'2Rs 1:3'},
    {game:'lacuna', w:'Ecrom', ops:['Gaza','Tiro']},
    {game:'texto', q:'Qual foi o pecado de Acazias?', ops:['Buscar um ídolo em vez do Deus de Israel','Ficar doente','Ter medo de Elias'], ref:'2Rs 1:2-3,16', tip:'Para quem ele mandou perguntar?'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Porção dobrada', ref:'2Rs 2:1-10', bg:'jordao', cue:'alianca', flags:{seco:true, gente:[{...ELIAS, x:160},{...ELISEU, x:240}]},
   hot:[{n:'jornada',x:300,y:240,label:'Gilgal, Betel, Jericó, Jordão'}], beats:[
    {nar:'Elias e Eliseu foram de Gilgal a Betel, de Betel a Jericó e de Jericó ao Jordão. Três vezes Elias pediu que Eliseu ficasse, e três vezes ele respondeu: não te deixarei. Elias feriu as águas com a capa, e elas se dividiram.', ref:'2Rs 2:1-8'},
    {who:'Eliseu', t:'Peço-te que haja porção dobrada de teu espírito sobre mim.', ref:'2Rs 2:9'},
    {game:'lacuna', w:'dobrada', ops:['pequena','igual']},
    {who:'Elias', t:'Coisa dura pediste; se me vires quando for tomado de ti, assim se te fará.', ref:'2Rs 2:10'},
    {game:'rota', map:'canaa', at:'betel', stops:['jerico','campina'], prompt:'Refaça o caminho de Elias e Eliseu: de Betel desçam a Jericó e depois às margens do Jordão.', ref:'2Rs 2:2-7',
     legs:['De Jericó até a beira do rio.'], refs:['2Rs 2:4','2Rs 2:7'], tips:['A cidade das palmeiras, perto do rio.','A campina junto ao Jordão.'],
     done:'Em cada parada, Eliseu poderia ter ficado. Ele seguiu até o fim.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Carros de Israel', ref:'2Rs 2:11-25', bg:'ceu', cue:'alianca', flags:{fogo:true, gente:[{...ELISEU, x:200}]},
   hot:[{n:'carro',x:300,y:240,label:'Onde está o Senhor, Deus de Elias?'}], beats:[
    {nar:'Indo eles andando e falando, eis que um carro de fogo, com cavalos de fogo, os separou um do outro; e Elias subiu ao céu num redemoinho.', ref:'2Rs 2:11'},
    {who:'Eliseu', t:'Meu pai, meu pai, carros de Israel e seus cavaleiros!', ref:'2Rs 2:12'},
    {game:'lacuna', w:'carros', ops:['muros','reis']},
    {nar:'Eliseu levantou a capa de Elias, feriu as águas e disse: onde está o Senhor, Deus de Elias? E as águas se dividiram. Os filhos dos profetas disseram: o espírito de Elias repousa sobre Eliseu.', ref:'2Rs 2:13-15'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Acazias consulta Baal-Zebube','Elias: não há Deus em Israel?','Não te deixarei','Elias divide o Jordão','Porção dobrada','O carro de fogo'], ref:'2Rs 1–2', done:'Elias subiu sem morrer, e o mesmo Deus de Elias seguiu com Eliseu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Onde está o Senhor, Deus de Elias?', ref:'2Rs 2:14'}
  ]}
 ],
 notes:{
  acazias:{tipo:'teo', t:'O deus de Ecrom', p:['Acazias, filho de Acabe, se machucou e buscou um ídolo filisteu, Baal-Zebube, "senhor das moscas" (2Rs 1:2). No tempo de Jesus, Belzebu era nome do príncipe dos demônios (Mt 12:24).','Duas vezes o rei mandou cinquenta soldados prender Elias, e fogo desceu do céu; o terceiro capitão se humilhou e foi poupado (2Rs 1:9-15). Jesus não aprovou repetir esse fogo contra os samaritanos: o Filho do Homem não veio para destruir vidas (Lc 9:54-56).'], src:'2Rs 1; Mt 12:24; Lc 9:54-56.'},
  jornada:{tipo:'teo', t:'Gilgal, Betel, Jericó, Jordão', p:['Eliseu já servia a Elias havia anos (1Rs 19:21). Henry diz que ele seguira Elias por muito tempo e não o deixaria agora, quando esperava a bênção da despedida.','A porção dobrada era a parte do primogênito na herança (Dt 21:17): Eliseu pedia ser o herdeiro do ministério de Elias. Só Deus podia dar isso, e o sinal seria ver Elias ser levado (2Rs 2:9-10).'], src:'Dt 21:17; 1Rs 19:19-21; 2Rs 2:1-10; Matthew Henry, Comentário sobre 2 Reis 2.'},
  carro:{tipo:'teo', t:'Onde está o Senhor, Deus de Elias?', p:['Henry descreve o carro e os cavalos como fogo, algo muito glorioso, não para queimar, mas para brilhar. Como Enoque, Elias foi levado sem passar pela morte (Gn 5:24; Hb 11:5).','Eliseu não perguntou "onde está Elias?", mas "onde está o Senhor, Deus de Elias?" (2Rs 2:14). O poder não estava na capa, mas em Deus. Em Jericó, ele sarou as águas com sal (2Rs 2:19-22).'], src:'Gn 5:24; 2Rs 2:11-22; Ml 4:5; Lc 1:17; Hb 11:5; Matthew Henry, Comentário sobre 2 Reis 2.'}
 },
 endTitle:'O carro de fogo', endText:'O rei Acazias, doente, mandou consultar um ídolo, e Elias perguntou: não há Deus em Israel? Depois Elias e Eliseu caminharam de Gilgal a Betel, a Jericó e ao Jordão; três vezes Eliseu disse: não te deixarei. Elias dividiu o Jordão com a capa, e Eliseu pediu porção dobrada do seu espírito. Então um carro de fogo os separou, e Elias subiu ao céu num redemoinho. Eliseu pegou a capa, feriu as águas e disse: onde está o Senhor, Deus de Elias? E as águas se dividiram.',
 events:[['Não há Deus em Israel?','2Rs 1:3'],['Não te deixarei','2Rs 2:2'],['Elias divide o Jordão','2Rs 2:8'],['Porção dobrada','2Rs 2:9'],['O carro de fogo','2Rs 2:11'],['Onde está o Deus de Elias?','2Rs 2:14']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E irá adiante dele no espírito e virtude de Elias.','Lc 1:17'],['E aconteceu que, abençoando-os ele, se apartou deles e foi elevado ao céu.','Lc 24:51'],['Recebereis a virtude do Espírito Santo, que há de vir sobre vós.','At 1:8']]},
 promessa:{t:'O Deus de Elias continua com os que o seguem', ref:'2Rs 2:14'},
 versiculo:{v:'Onde está o Senhor, Deus de Elias?', ref:'2Rs 2:14'},
 conversa:['O que Elias perguntou aos mensageiros do rei? (2Rs 1:3)','O que Eliseu pediu a Elias? (2Rs 2:9)','Como Elias subiu ao céu? (2Rs 2:11)'],
 read:'Leiam 2 Reis 2:9-14 e Atos 1:8-9. Perguntem: como Jesus deu aos discípulos mais do que Elias deu a Eliseu?',
 estudo:{
  leitura:'2 Reis 1–2; Deuteronômio 21:17; Malaquias 4:5-6; Lucas 1:17; 9:51-56; 24:49-51; Atos 1:8-11',
  interpretar:[
   {q:'Por que Eliseu repetia "não te deixarei"?',
    ops:['Queria ficar até o fim e receber a herança do ministério','Tinha medo de voltar sozinho a Jericó, por causa dos ursos','Não acreditava que Elias seria levado e queria ver com os seus olhos'],
    com:'Henry: Eliseu seguira Elias por muito tempo e não o deixaria quando esperava a bênção da despedida (2Rs 2:2-6).', refs:'2Rs 2:1-6'},
   {q:'O que significava pedir porção dobrada?',
    com:'Era a parte do filho primogênito (Dt 21:17): Eliseu pedia ser o herdeiro do ministério de Elias, com o poder de Deus para continuá-lo.', refs:'Dt 21:17; 2Rs 2:9-15'},
   {q:'Onde estava o poder, na capa ou em Deus?',
    ops:['Em Deus: Eliseu clamou pelo Senhor, Deus de Elias','Na capa: ela abria as águas nas mãos de qualquer pessoa','No rio: as águas do Jordão obedeciam aos profetas'],
    com:'Onde está o Senhor, Deus de Elias? (2Rs 2:14).', refs:'2Rs 2:13-14'}
  ],
  comparar:{t:'o mestre que sobe', passagens:[
    {ref:'2Rs 2:11', t:'Elias subiu ao céu num redemoinho.'},
    {ref:'2Rs 2:15', t:'O espírito de Elias repousa sobre Eliseu.'},
    {ref:'At 1:8-9', t:'Recebereis a virtude do Espírito Santo... e foi elevado às alturas.'}],
   q:'O que essas passagens mostram?',
   com:'Elias subiu e deixou o seu espírito com Eliseu; Jesus subiu e enviou o Espírito Santo à igreja.'},
  cristo:'Elias subiu ao céu e deixou a capa e uma porção do seu espírito para Eliseu. Jesus foi maior: ressuscitou, subiu ao céu diante dos discípulos e derramou o próprio Espírito Santo sobre eles (Lc 24:49-51; At 2:33). Não precisamos perguntar "onde está o Deus de Elias?": em Cristo, ele está conosco todos os dias (Mt 28:20).',
  aplicar:['Em quem você busca ajuda primeiro quando algo dá errado: em "Ecrom" ou no Deus de Israel?','Peça a Deus que encha você com o Espírito Santo para servir, como Eliseu pediu.']
 }});

/* ===================== 2Rs 3 ===================== */
CAPS.push({...ERA, id:'r2-02', title:'2 Reis 3: Moabe e as covas cheias de água', ref:'2Rs 3',
 scenes:[
  {place:'Sete dias sem água', ref:'2Rs 3:1-12', bg:'deserto', cue:'luto', flags:{gente:[{id:'jorao',nm:'Jorão',r:'laB',x:120},{id:'josafa',nm:'Josafá',r:'laC',x:200},{id:'reiedom',nm:'Rei de Edom',r:'laE',x:280}]},
   hot:[{n:'mesa',x:300,y:240,label:'A revolta de Mesa'}], beats:[
    {nar:'Mesa, rei de Moabe, se revoltou contra Israel. Jorão, rei de Israel, Josafá, rei de Judá, e o rei de Edom deram a volta pelo deserto de Edom; em sete dias faltou água para o exército e para o gado.', ref:'2Rs 3:4-9'},
    {who:'Josafá', t:'Não há aqui algum profeta do Senhor, para que consultemos ao Senhor por ele?', ref:'2Rs 3:11'},
    {game:'lacuna', w:'profeta', ops:['poço','soldado']},
    {game:'texto', q:'Por que Eliseu atendeu os reis?', ops:['Por respeito a Josafá, rei de Judá','Porque gostava de Jorão','Porque estava com sede'], ref:'2Rs 3:13-14', tip:'Um dos reis buscava o Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Fazei muitas covas', ref:'2Rs 3:13-20', bg:'nebo', cue:'alianca', flags:{agua:true, gente:[{...ELISEU, x:200}]},
   hot:[{n:'covas',x:300,y:240,label:'Isto é pouco aos olhos do Senhor'}], beats:[
    {nar:'Eliseu pediu um tangedor; enquanto ele tocava, veio sobre Eliseu a mão do Senhor.', ref:'2Rs 3:15'},
    {who:'Eliseu', t:'Fazei neste vale muitas covas. Não vereis vento, nem vereis chuva; todavia, este vale se encherá de tanta água, que bebereis vós, e o vosso gado. E ainda isto é pouco aos olhos do Senhor.', ref:'2Rs 3:16-18'},
    {game:'lacuna', w:'covas', ops:['casas','torres']},
    {nar:'Pela manhã, eis que vinham as águas pelo caminho de Edom; e a terra se encheu de água.', ref:'2Rs 3:20'},
    {game:'texto', q:'O que os reis precisavam fazer antes de ver a água?', ops:['Cavar covas, crendo na palavra','Rezar a Baal','Voltar para casa'], ref:'2Rs 3:16', tip:'A obediência veio antes do milagre.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Água vermelha como sangue', ref:'2Rs 3:21-27', bg:'nebo', cue:'luto', flags:{agua:true, gente:[{id:'moabita',nm:'Moabita',r:'laD',x:200}]},
   hot:[{n:'sangue',x:300,y:240,label:'Quir-Haresete'}], beats:[
    {nar:'Os moabitas viram o sol brilhar sobre as águas, vermelhas como sangue, e pensaram que os reis tinham lutado entre si. Correram ao despojo e foram derrotados.', ref:'2Rs 3:22-24'},
    {game:'lacuna', w:'sangue', ops:['ouro','fogo']},
    {nar:'O rei de Moabe se refugiou em Quir-Haresete e, desesperado, ofereceu o próprio filho sobre o muro. E Israel se retirou para a sua terra.', kid:'O rei de Moabe se escondeu na sua cidade e, desesperado, fez uma coisa terrível ao seu deus pagão. Então o exército de Israel voltou para casa.', ref:'2Rs 3:26-27'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Moabe se revolta','Três reis saem à guerra','Sete dias sem água','Josafá busca um profeta','Fazei muitas covas','A água vem pelo caminho de Edom'], ref:'2Rs 3', done:'Sem vento e sem chuva, Deus encheu as covas: ele age por caminhos que ninguém espera.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E ainda isto é pouco aos olhos do Senhor', ref:'2Rs 3:18'}
  ]}
 ],
 notes:{
  mesa:{tipo:'hist', t:'A revolta de Mesa', p:['Moabe pagava a Israel um tributo enorme em cordeiros e carneiros (2Rs 3:4). A Pedra Moabita, achada em Dibom em 1868, traz as palavras do próprio Mesa contando como se livrou de Israel.','Jorão tirou a coluna de Baal, mas ficou no pecado de Jeroboão (2Rs 3:2-3). Josafá, outra vez aliado de um rei de Israel, ao menos lembrou de buscar o Senhor (2Rs 3:11; compare 1Rs 22:7).'], src:'1Rs 22:7; 2Rs 1:1; 3:1-12.'},
  covas:{tipo:'teo', t:'Isto é pouco aos olhos do Senhor', p:['Henry observa que, para provar a fé e a obediência deles, Eliseu mandou encher o vale de covas para receber a água. Cavar no seco, sem nuvem no céu, era crer na palavra.','A água veio na hora do sacrifício da manhã (2Rs 3:20). Henry também diz que não precisamos perguntar de onde veio a água: Deus é poderoso para fazer mais do que pedimos, e isto ainda era pouco para ele (Ef 3:20).'], src:'2Rs 3:13-20; Ef 3:20; Matthew Henry, Comentário sobre 2 Reis 3.'},
  sangue:{tipo:'hist', t:'Quir-Haresete', p:['O sol nascente sobre a água avermelhada (talvez pela terra vermelha de Edom) enganou os moabitas, e Deus os entregou (2Rs 3:22-24).','O rei de Moabe, cercado, ofereceu o filho a Quemos, seu deus. O texto registra a "grande indignação" que se seguiu e a retirada de Israel, sem explicar mais (2Rs 3:27). A Bíblia condena o sacrifício de crianças como abominação (Dt 12:31).'], src:'Dt 12:31; 2Rs 3:21-27; Mq 6:7.'}
 },
 endTitle:'Covas cheias de água', endText:'Mesa, rei de Moabe, se revoltou. Os reis de Israel, Judá e Edom saíram contra ele pelo deserto, e depois de sete dias acabou a água. Josafá perguntou: não há aqui um profeta do Senhor? Eliseu mandou cavar muitas covas no vale: não vereis vento nem chuva, mas o vale se encherá de água, e isso ainda é pouco para o Senhor. De manhã, a água veio pelo caminho de Edom. Os moabitas viram a água vermelha com o sol, pensaram que era sangue e foram vencidos.',
 events:[['Moabe se revolta','2Rs 3:5'],['Sete dias sem água','2Rs 3:9'],['Não há aqui um profeta?','2Rs 3:11'],['Fazei muitas covas','2Rs 3:16'],['A água vem de Edom','2Rs 3:20'],['Vermelha como sangue','2Rs 3:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Àquele que é poderoso para fazer tudo muito mais abundantemente além daquilo que pedimos ou pensamos.','Ef 3:20'],['Quem crê em mim... rios de água viva correrão do seu ventre.','Jo 7:38'],['Ora, a fé é o firme fundamento das coisas que se esperam.','Hb 11:1']]},
 promessa:{t:'Deus dá muito mais do que pedimos', ref:'2Rs 3:18; Ef 3:20'},
 versiculo:{v:'E ainda isto é pouco aos olhos do Senhor', ref:'2Rs 3:18'},
 conversa:['O que faltou ao exército no deserto? (2Rs 3:9)','O que Eliseu mandou fazer no vale? (2Rs 3:16)','Por onde veio a água? (2Rs 3:20)'],
 read:'Leiam 2 Reis 3:15-20 e Efésios 3:20. Perguntem: que "cova" Deus está me pedindo para cavar, crendo antes de ver?',
 estudo:{
  leitura:'2 Reis 3; Deuteronômio 12:31; Isaías 41:17-18; João 7:37-39; Efésios 3:20-21; Hebreus 11:1',
  interpretar:[
   {q:'Por que Josafá procurou um profeta?',
    ops:['Queria saber a vontade do Senhor no aperto','Queria alguém que amaldiçoasse o rei de Israel','Não confiava nos soldados do rei de Edom'],
    com:'Não há aqui algum profeta do Senhor, para que consultemos ao Senhor por ele? (2Rs 3:11).', refs:'2Rs 3:11-14'},
   {q:'O que as covas ensinam sobre a fé?',
    com:'Cavar no vale seco era agir conforme a palavra antes de ver o resultado. Henry: o pedido serviu para provar a fé e a obediência deles.', refs:'2Rs 3:16-20'},
   {q:'Como Deus usou a água também para vencer Moabe?',
    ops:['O brilho vermelho enganou os moabitas','A enchente do vale afogou os moabitas','A sede fez os moabitas se renderem'],
    com:'Viram os moabitas as águas vermelhas como sangue (2Rs 3:22).', refs:'2Rs 3:21-24'}
  ],
  comparar:{t:'água no deserto', passagens:[
    {ref:'2Rs 3:20', t:'Vinham as águas pelo caminho de Edom; e a terra se encheu de água.'},
    {ref:'Is 41:18', t:'Abrirei rios em lugares altos e fontes no meio dos vales.'},
    {ref:'Jo 7:37', t:'Se alguém tem sede, venha a mim e beba.'}],
   q:'O que essas passagens mostram?',
   com:'O Deus que enche vales secos promete água no deserto; Jesus é a fonte que mata a sede da alma.'},
  cristo:'No vale seco, sem chuva, Deus mandou água bastante para todos, e ainda disse que isso era pouco para ele. Jesus convida todo o que tem sede a vir a ele e beber, e promete rios de água viva, o Espírito Santo, dentro de quem crê (Jo 7:37-39). Ele faz muito mais do que pedimos ou pensamos (Ef 3:20).',
  aplicar:['Que passo de obediência você pode dar hoje, mesmo sem ver ainda a resposta de Deus?','Lembre de uma vez em que Deus deu mais do que você pediu e agradeça.']
 }});

/* ===================== 2Rs 4 ===================== */
CAPS.push({...ERA, id:'r2-03', title:'2 Reis 4: o azeite da viúva e o filho da sunamita', ref:'2Rs 4',
 scenes:[
  {place:'Vasos vazios, não poucos', ref:'2Rs 4:1-7', bg:'tendas', cue:'alianca', flags:{gente:[{...ELISEU, x:150},{id:'viuva',nm:'A viúva',k:'woman',r:'laE',x:230},{id:'filho',nm:'Filho',r:'laB',x:280,s:.75,b:false}]},
   hot:[{n:'azeite',x:300,y:240,label:'O azeite parou'}], beats:[
    {nar:'A mulher de um dos filhos dos profetas clamou a Eliseu: meu marido morreu, e o credor vem levar os meus dois filhos como escravos.', ref:'2Rs 4:1'},
    {who:'A viúva', t:'Tua serva não tem nada em casa, senão uma botija de azeite.', ref:'2Rs 4:2'},
    {who:'Eliseu', t:'Vai, pede para ti vasos emprestados a todos os teus vizinhos, vasos vazios, não poucos.', ref:'2Rs 4:3'},
    {game:'lacuna', w:'vazios', ops:['cheios','novos']},
    {nar:'Ela encheu vaso após vaso. Quando disse: traze-me ainda um vaso, o filho respondeu: não há mais vaso nenhum. Então, o azeite parou.', ref:'2Rs 4:5-6'},
    {game:'texto', q:'Quando o azeite parou?', ops:['Quando acabaram os vasos','Quando a botija quebrou','Quando o credor chegou'], ref:'2Rs 4:6', tip:'A medida foi o que ela preparou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um pequeno quarto', ref:'2Rs 4:8-17', bg:'tendas', cue:'sonho', flags:{gente:[{...SUNAMITA, x:160},{...ELISEU, x:240}]},
   hot:[{n:'quarto',x:300,y:240,label:'Um santo homem de Deus'}], beats:[
    {who:'A sunamita', t:'Eis que tenho observado que este que sempre passa por nós é um santo homem de Deus. Façamos-lhe, pois, um pequeno quarto.', ref:'2Rs 4:9-10'},
    {game:'lacuna', w:'quarto', ops:['templo','poço']},
    {nar:'Eliseu quis recompensá-la, mas ela não pediu nada. Geazi lembrou que ela não tinha filho, e Eliseu anunciou: por este tempo, daqui a um ano, abraçarás um filho. E assim foi.', ref:'2Rs 4:13-17'},
    {game:'texto', q:'Por que a sunamita fez o quarto?', ops:['Para receber o homem de Deus, sem pedir nada em troca','Para ganhar um filho','Para alugar'], ref:'2Rs 4:9-13', tip:'Ela disse: eu habito no meio do meu povo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Vai bem', ref:'2Rs 4:18-44', bg:'tendas', cue:'alianca', flags:{gente:[{...SUNAMITA, x:150,ex:'ri'},{...ELISEU, x:220},{...MENINO, x:270}]},
   hot:[{n:'vaibem',x:300,y:240,label:'Toma o teu filho'}], beats:[
    {nar:'Anos depois, o menino teve dor de cabeça no campo e morreu no colo da mãe. Ela o deitou na cama do homem de Deus e correu ao Carmelo. Quando lhe perguntaram se ia bem, respondeu: vai bem.', ref:'2Rs 4:18-26'},
    {game:'lacuna', w:'bem', ops:['mal','longe']},
    {nar:'Eliseu entrou, fechou a porta e orou ao Senhor. Estendeu-se sobre o menino, e o menino espirrou sete vezes e abriu os olhos. Eliseu disse: toma o teu filho.', ref:'2Rs 4:33-36'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['A viúva só tem uma botija','Vasos vazios, não poucos','A sunamita faz o quarto','Abraçarás um filho','O menino morre no colo da mãe','Toma o teu filho'], ref:'2Rs 4', done:'Na casa pobre e na casa rica, Deus sustentou, deu vida e devolveu o que parecia perdido.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Vai, pede para ti vasos emprestados... vasos vazios, não poucos', ref:'2Rs 4:3'}
  ]}
 ],
 notes:{
  azeite:{tipo:'teo', t:'O azeite parou', p:['A lei permitia que um credor tomasse filhos como servos por dívida (Lv 25:39-41); a viúva estava a ponto de perder tudo. Eliseu perguntou o que ela tinha: só uma botija de azeite (2Rs 4:2).','Henry observa que o azeite, mandado por milagre, continuou correndo enquanto ela tinha vasos vazios para recebê-lo. O limite não estava em Deus, mas nos vasos (2Rs 4:6). O azeite pagou a dívida e sustentou a família (2Rs 4:7).'], src:'Lv 25:39-41; 2Rs 4:1-7; Sl 68:5; Matthew Henry, Comentário sobre 2 Reis 4.'},
  quarto:{tipo:'hist', t:'Um santo homem de Deus', p:['Suném ficava no vale de Jezreel, no caminho entre Samaria e o Carmelo (2Rs 4:8,25). A mulher era rica e generosa e fez um quarto no terraço com cama, mesa, cadeira e candeeiro (2Rs 4:10).','Ela não pediu nada: eu habito no meio do meu povo (2Rs 4:13). Hebreus lembra os que, hospedando, receberam mais do que deram (Hb 13:2).'], src:'2Rs 4:8-17; Mt 10:41; Hb 13:2.'},
  vaibem:{tipo:'teo', t:'Toma o teu filho', p:['Henry comenta: tudo vai bem, e o menino morto em casa! A mulher não queria contar a dor a ninguém além do homem de Deus (2Rs 4:23-28).','Geazi pôs o bordão sobre o menino, e nada aconteceu; Eliseu orou e se estendeu sobre ele. Henry diz: Eliseu clamou a Deus com fé, e o filho amado foi devolvido vivo à mãe. Hebreus lembra mulheres que receberam pela ressurreição os seus mortos (Hb 11:35).'], src:'1Rs 17:17-24; 2Rs 4:18-37; Hb 11:35; Matthew Henry, Comentário sobre 2 Reis 4.'}
 },
 endTitle:'Azeite e vida', endText:'Uma viúva pobre ia perder os filhos por causa de uma dívida e só tinha uma botija de azeite. Eliseu mandou pedir muitos vasos vazios emprestados; ela encheu todos, e o azeite só parou quando acabaram os vasos. Em Suném, uma mulher rica fez um quarto para Eliseu sem pedir nada, e Deus lhe deu um filho. Anos depois o menino morreu no colo dela. Ela correu ao profeta dizendo: vai bem. Eliseu orou, o menino espirrou sete vezes e abriu os olhos: toma o teu filho.',
 events:[['Só uma botija de azeite','2Rs 4:2'],['Vasos vazios, não poucos','2Rs 4:3'],['O azeite parou','2Rs 4:6'],['O pequeno quarto','2Rs 4:10'],['Vai bem','2Rs 4:26'],['Toma o teu filho','2Rs 4:36']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O meu Deus, segundo as suas riquezas, suprirá todas as vossas necessidades em glória, por Cristo Jesus.','Fp 4:19'],['Não vos esqueçais da hospitalidade.','Hb 13:2'],['Jovem, eu te digo: levanta-te.','Lc 7:14']]},
 promessa:{t:'Deus supre a necessidade dos que clamam a ele', ref:'2Rs 4:6-7; Fp 4:19'},
 versiculo:{v:'Vai, pede para ti vasos emprestados... vasos vazios, não poucos', ref:'2Rs 4:3'},
 conversa:['O que a viúva tinha em casa? (2Rs 4:2)','Quando o azeite parou? (2Rs 4:6)','O que a sunamita respondeu quando perguntaram se ia bem? (2Rs 4:26)'],
 read:'Leiam 2 Reis 4:1-7. Perguntem: que "vasos vazios" eu posso trazer a Deus hoje?',
 estudo:{
  leitura:'Levítico 25:39-41; 2 Reis 4; Lucas 7:11-17; Filipenses 4:19; Hebreus 11:35; 13:2',
  interpretar:[
   {q:'O que limitou o milagre do azeite?',
    ops:['O número de vasos que ela preparou','O preço do azeite naquela cidade','A hora em que o sol se pôs naquele dia'],
    com:'Henry: o azeite continuou correndo enquanto havia vasos vazios para recebê-lo (2Rs 4:6).', refs:'2Rs 4:3-6'},
   {q:'O que a sunamita ensina sobre generosidade?',
    com:'Ela serviu o homem de Deus sem esperar nada em troca, e Deus a abençoou além do que ela pediu (2Rs 4:9-17).', refs:'2Rs 4:8-17; Mt 10:41'},
   {q:'Por que ela respondeu "vai bem" com o filho morto?',
    ops:['Queria levar a dor direto ao homem de Deus, com fé','Tinha perdido o juízo e não entendia o que havia acontecido','Achava que o menino só estava dormindo depois do calor'],
    com:'Henry: tudo vai bem, e o menino morto em casa! (2Rs 4:23-28).', refs:'2Rs 4:23-28'}
  ],
  comparar:{t:'filhos devolvidos às mães', passagens:[
    {ref:'1Rs 17:23', t:'Vês aí: teu filho vive (Elias, em Sarepta).'},
    {ref:'2Rs 4:36', t:'Toma o teu filho (Eliseu, em Suném).'},
    {ref:'Lc 7:15', t:'E entregou-o à sua mãe (Jesus, em Naim, junto a Suném).'}],
   q:'O que essas passagens mostram?',
   com:'Elias e Eliseu oraram e se estenderam sobre os meninos; Jesus, perto dali, ressuscitou com uma palavra.'},
  cristo:'Eliseu orou e se estendeu sobre o menino até que voltou a vida. Em Naim, a poucos quilômetros de Suném, Jesus apenas disse: jovem, levanta-te, e entregou o filho à mãe (Lc 7:11-15). Ele é a ressurreição e a vida, e o que suprimos com vasos vazios ele enche com as suas riquezas (Jo 11:25; Fp 4:19).',
  aplicar:['Traga a Deus uma necessidade concreta e "prepare vasos": dê um passo de fé.','Pense em alguém que você pode servir esta semana sem esperar nada em troca.']
 }});

/* ===================== 2Rs 5 ===================== */
CAPS.push({...ERA, id:'r2-04', title:'2 Reis 5: Naamã, o leproso', ref:'2Rs 5',
 scenes:[
  {place:'Uma menina cativa', ref:'2Rs 5:1-8', bg:'palacio', cue:'sonho', flags:{trono:false, gente:[{...NAAMA, x:150},{id:'menina',nm:'A menina',k:'woman',r:'laC',x:230,s:.72}]},
   hot:[{n:'menina',x:300,y:240,label:'Oxalá que o meu senhor'}], beats:[
    {nar:'Naamã, chefe do exército do rei da Síria, era um grande homem e valoroso, porém leproso. Na sua casa servia uma menina levada cativa de Israel.', ref:'2Rs 5:1-2'},
    {who:'A menina', t:'Oxalá que o meu senhor estivesse diante do profeta que está em Samaria; ele o restauraria da sua lepra.', ref:'2Rs 5:3'},
    {game:'lacuna', w:'profeta', ops:['rei','médico']},
    {game:'texto', q:'O que a menina fez, longe de casa?', ops:['Falou do Deus de Israel a quem a escravizou','Fugiu para Samaria','Ficou em silêncio'], ref:'2Rs 5:3', tip:'Pequena, mas cheia de fé.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Lava-te sete vezes', ref:'2Rs 5:9-14', bg:'jordao', cue:'alianca', flags:{gente:[{...NAAMA, x:200}]},
   hot:[{n:'jordao7',x:300,y:240,label:'Como a carne de um menino'}], beats:[
    {nar:'Eliseu nem saiu de casa; mandou dizer: vai, e lava-te sete vezes no Jordão, e a tua carne te tornará, e ficarás purificado. Naamã se indignou: não são o Abana e o Farpar, rios de Damasco, melhores?', ref:'2Rs 5:10-12'},
    {who:'Os servos de Naamã', t:'Meu pai, se o profeta te dissera alguma grande coisa, porventura não a farias? Quanto mais, dizendo-te ele: Lava-te e ficarás purificado.', ref:'2Rs 5:13'},
    {game:'lacuna', w:'purificado', ops:['honrado','rico']},
    {nar:'Então, desceu e mergulhou no Jordão sete vezes; e a sua carne tornou como a carne de um menino e ficou purificado.', ref:'2Rs 5:14'},
    {game:'texto', q:'O que quase impediu a cura de Naamã?', ops:['O orgulho: queria algo grandioso','A falta de dinheiro','A distância'], ref:'2Rs 5:11-13', tip:'Ele esperava outra coisa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Donde vens, Geazi?', ref:'2Rs 5:15-27', bg:'tendas', cue:'luto', flags:{gente:[{...ELISEU, x:150},{...GEAZI, x:240}]},
   hot:[{n:'geazi',x:300,y:240,label:'Era isto ocasião?'}], beats:[
    {who:'Naamã', t:'Eis que tenho conhecido que em toda a terra não há Deus senão em Israel.', ref:'2Rs 5:15'},
    {nar:'Eliseu não aceitou presente nenhum. Mas Geazi correu atrás de Naamã, pediu prata e roupas mentindo em nome do profeta e escondeu tudo. Eliseu lhe disse: era isto ocasião para tomares prata? A lepra de Naamã se pegará a ti.', ref:'2Rs 5:16,20-27'},
    {game:'lacuna', w:'prata', ops:['pão','água']},
    {game:'quem', ops:['A menina','Naamã','Os servos de Naamã','Eliseu'], ref:'2Rs 5', done:'Uma menina fiel, servos sensatos, um profeta desinteressado e um general que aprendeu a se humilhar.', items:[
      {t:'Ele o restauraria da sua lepra.', who:'A menina', ref:'2Rs 5:3'},
      {t:'Lava-te sete vezes no Jordão.', who:'Eliseu', ref:'2Rs 5:10'},
      {t:'Se o profeta te dissera alguma grande coisa...', who:'Os servos de Naamã', ref:'2Rs 5:13'},
      {t:'Em toda a terra não há Deus senão em Israel.', who:'Naamã', ref:'2Rs 5:15'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Em toda a terra não há Deus senão em Israel', ref:'2Rs 5:15'}
  ]}
 ],
 notes:{
  menina:{tipo:'hist', t:'Oxalá que o meu senhor', p:['Naamã comandava o exército de Arã (Síria), inimigo de Israel; o texto diz que por meio dele o Senhor dera livramento à Síria (2Rs 5:1). Mas tinha lepra, palavra que na Bíblia cobre várias doenças de pele que tornavam a pessoa impura.','Henry nota que Naamã não desprezou o que ela disse por ela ser humilde. O rei de Israel, ao receber a carta, rasgou as vestes, pensando que era pretexto de guerra; Eliseu mandou chamar Naamã (2Rs 5:7-8).'], src:'Lv 13; 2Rs 5:1-8; Matthew Henry, Comentário sobre 2 Reis 5.'},
  jordao7:{tipo:'teo', t:'Como a carne de um menino', p:['Naamã esperava cerimônia: que o profeta saísse, invocasse o nome de Deus e passasse a mão (2Rs 5:11). Recebeu uma ordem simples e humilhante, num rio pequeno.','Os servos o convenceram: se fosse algo grande, farias; quanto mais algo simples (2Rs 5:13). Ele obedeceu e ficou com a pele de um menino (2Rs 5:14). Jesus lembrou Naamã em Nazaré: muitos leprosos havia em Israel, mas só o sírio foi purificado (Lc 4:27).'], src:'2Rs 5:9-14; Lc 4:27; Tt 3:5.'},
  geazi:{tipo:'teo', t:'Era isto ocasião?', p:['Naamã pediu terra de Israel para adorar só ao Senhor em Damasco (2Rs 5:17). Eliseu recusou pagamento: a graça de Deus não se vende (2Rs 5:16; At 8:20).','Henry é duro: Eliseu, um santo homem de Deus, tinha um só servo, e ele se revelou um mentiroso. E completa: se quer o dinheiro de Naamã, terá também a doença dele (2Rs 5:20-27).'], src:'2Rs 5:15-27; At 8:18-20; 1Tm 6:10; Matthew Henry, Comentário sobre 2 Reis 5.'}
 },
 endTitle:'Lava-te e ficarás purificado', endText:'Naamã era o grande general da Síria, mas tinha lepra. Uma menina israelita, levada cativa, disse: se o meu senhor fosse ao profeta de Samaria, ficaria curado. Eliseu mandou dizer: lava-te sete vezes no Jordão. Naamã ficou irado; esperava algo grandioso. Os servos o convenceram, ele mergulhou sete vezes, e a sua pele ficou como a de um menino. Naamã disse: não há Deus em toda a terra senão em Israel. Eliseu não aceitou presentes, mas Geazi mentiu para pegar prata e ficou leproso.',
 events:[['Naamã, grande e leproso','2Rs 5:1'],['A menina cativa','2Rs 5:3'],['Lava-te sete vezes','2Rs 5:10'],['O orgulho de Naamã','2Rs 5:12'],['Carne como de menino','2Rs 5:14'],['A mentira de Geazi','2Rs 5:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E muitos leprosos havia em Israel no tempo do profeta Eliseu, e nenhum deles foi purificado, senão Naamã, o siro.','Lc 4:27'],['Não pelas obras de justiça que houvéssemos feito, mas, segundo a sua misericórdia, nos salvou, pela lavagem da regeneração.','Tt 3:5'],['De graça recebestes, de graça dai.','Mt 10:8']]},
 promessa:{t:'Deus purifica quem obedece com humildade', ref:'2Rs 5:14; Tt 3:5'},
 versiculo:{v:'Em toda a terra não há Deus senão em Israel', ref:'2Rs 5:15'},
 conversa:['O que a menina disse à sua senhora? (2Rs 5:3)','O que Eliseu mandou Naamã fazer? (2Rs 5:10)','O que Naamã disse depois de curado? (2Rs 5:15)'],
 read:'Leiam 2 Reis 5:9-15 e Lucas 4:27. Perguntem: em que área o meu orgulho atrapalha a obediência simples?',
 estudo:{
  leitura:'2 Reis 5; Levítico 13:45-46; Lucas 4:24-30; 17:11-19; Atos 8:18-24; Tito 3:4-7',
  interpretar:[
   {q:'Por que Naamã se irou?',
    ops:['Esperava algo grandioso e achou a ordem humilhante','Não queria deixar os seus cavalos do lado de fora','Achou que o preço pedido pela cura era alto demais'],
    com:'Eis que eu dizia comigo: certamente ele sairá... (2Rs 5:11). Não são o Abana e o Farpar melhores? (2Rs 5:12).', refs:'2Rs 5:10-12'},
   {q:'Quem ajudou Naamã a chegar à cura?',
    com:'Gente simples: uma menina escrava e os seus servos. Henry: ele não desprezou o que ela disse por ela ser humilde (2Rs 5:2-3,13).', refs:'2Rs 5:2-3,13'},
   {q:'Por que o pecado de Geazi foi tão grave?',
    ops:['Mentiu e transformou a graça de Deus em negócio','Roubou a capa de Eliseu e fugiu com ela para Damasco','Contou a Naamã um segredo de guerra do rei de Israel'],
    com:'Era isto ocasião para tomares prata...? (2Rs 5:26).', refs:'2Rs 5:20-27; At 8:20'}
  ],
  comparar:{t:'a purificação do leproso', passagens:[
    {ref:'2Rs 5:14', t:'A sua carne tornou como a carne de um menino e ficou purificado.'},
    {ref:'Mt 8:3', t:'Jesus, estendendo a mão, tocou-o, dizendo: Quero; sê limpo.'},
    {ref:'Lc 17:15-16', t:'Um deles, vendo que estava são, voltou glorificando a Deus... e este era samaritano.'}],
   q:'O que essas passagens mostram?',
   com:'Deus purifica até estrangeiros; Jesus tocou leprosos, e um estrangeiro voltou para agradecer, como Naamã.'},
  cristo:'Naamã queria uma cura grandiosa e recebeu uma ordem simples: lava-te. A salvação em Cristo é assim: não pelas nossas obras, mas pela misericórdia de Deus, que nos lava e renova (Tt 3:5). Jesus tocou leprosos que ninguém tocava (Mt 8:3) e citou Naamã para mostrar que a graça alcança os de fora (Lc 4:27). E de graça recebemos, como Eliseu ensinou recusando a prata.',
  aplicar:['Como a menina, fale de Jesus a alguém, mesmo num lugar difícil.','Há uma ordem simples de Deus que você tem resistido por orgulho? Obedeça hoje.']
 }});

/* ===================== 2Rs 6–7 ===================== */
CAPS.push({...ERA, id:'r2-05', title:'2 Reis 6–7: os olhos abertos em Dotã; o cerco de Samaria', ref:'2Rs 6–7',
 scenes:[
  {place:'O ferro que nadou', ref:'2Rs 6:1-7', bg:'jordao', cue:'campo', flags:{gente:[{...ELISEU, x:160},{id:'profeta',nm:'Filho dos profetas',r:'laA',x:240,b:false}]},
   hot:[{n:'machado',x:300,y:240,label:'E era emprestado'}], beats:[
    {nar:'Os filhos dos profetas foram cortar madeira junto ao Jordão para fazer um lugar maior. Ao cortar uma viga, o ferro do machado caiu na água.', ref:'2Rs 6:1-5'},
    {who:'O filho do profeta', t:'Ai! meu senhor! E era emprestado.', ref:'2Rs 6:5'},
    {game:'lacuna', w:'emprestado', ops:['pesado','velho']},
    {nar:'Eliseu cortou um pau, lançou-o ali e fez nadar o ferro.', ref:'2Rs 6:6'},
    {game:'texto', q:'O que o milagre do machado mostra?', ops:['Deus se importa até com uma perda pequena','Que machados flutuam','Que Eliseu era rico'], ref:'2Rs 6:5-7', tip:'Era emprestado, e ele era pobre.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Mais são os que estão conosco', ref:'2Rs 6:8-23', bg:'mispe', cue:'alianca', flags:{noite:true, gente:[{...ELISEU, x:160},{id:'moco',nm:'O moço',r:'laE',x:240,b:false}]},
   hot:[{n:'dota',x:300,y:240,label:'Cavalos e carros de fogo'}], beats:[
    {nar:'O rei da Síria mandou cercar Dotã de noite para prender Eliseu. De manhã, o moço viu o exército e gritou: ai, meu senhor, que faremos?', ref:'2Rs 6:13-15'},
    {who:'Eliseu', t:'Não temas, porque mais são os que estão conosco do que os que estão com eles. Senhor, peço-te que lhe abras os olhos, para que veja.', ref:'2Rs 6:16-17'},
    {game:'lacuna', w:'conosco', ops:['contra','longe']},
    {nar:'O Senhor abriu os olhos do moço, e eis que o monte estava cheio de cavalos e carros de fogo, em redor de Eliseu. Depois, Eliseu levou os sírios, cegos, a Samaria e mandou dar-lhes pão e água.', ref:'2Rs 6:17-23'},
    {game:'texto', q:'O que Eliseu fez com os inimigos capturados?', ops:['Mandou dar-lhes pão e água e soltá-los','Mandou matá-los','Prendeu-os para sempre'], ref:'2Rs 6:21-23', tip:'Lembra Romanos 12:20.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Dia de boas-novas', ref:'2Rs 6:24 – 7:20', bg:'portas', cue:'alianca', flags:{noite:true, gente:[{id:'leproso',nm:'Leproso',r:'laD',x:120},{id:'leproso',nm:'Leproso',r:'laA',x:180},{id:'leproso',nm:'Leproso',r:'laC',x:240},{id:'leproso',nm:'Leproso',r:'laE',x:300}]},
   hot:[{n:'leprosos',x:300,y:240,label:'Nós nos calamos'}], beats:[
    {nar:'Ben-Hadade cercou Samaria, e houve uma fome terrível. Eliseu anunciou: amanhã, a esta hora, haverá farinha barata à porta de Samaria.', kid:'Ben-Hadade cercou Samaria, e houve uma fome muito grande. Mas Eliseu anunciou: amanhã, a esta hora, haverá comida barata à porta de Samaria.', ref:'2Rs 6:24-25; 7:1'},
    {nar:'Quatro leprosos foram ao arraial sírio e o acharam vazio: o Senhor fizera os sírios ouvirem ruído de carros e fugirem. Comeram, esconderam despojos e então disseram uns aos outros: não fazemos bem; este dia é dia de boas-novas, e nós nos calamos.', ref:'2Rs 7:3-9'},
    {game:'lacuna', w:'boas-novas', ops:['tristeza','guerra']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['O ferro do machado nada','Os sírios cercam Dotã','Os olhos do moço se abrem','Samaria cercada e com fome','Os leprosos acham o arraial vazio','Dia de boas-novas'], ref:'2Rs 6–7', done:'O Deus que abre os olhos e espanta exércitos espera que quem achou a boa notícia não se cale.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Mais são os que estão conosco do que os que estão com eles', ref:'2Rs 6:16'}
  ]}
 ],
 notes:{
  machado:{tipo:'teo', t:'E era emprestado', p:['Os filhos dos profetas viviam com pouco; um machado de ferro era caro. Henry nota como o homem se preocupava com o ferro do machado, porque não era dele.','Deus cuida das grandes guerras e dos pequenos apertos. Jesus disse que até os cabelos da nossa cabeça estão contados (Mt 10:30).'], src:'2Rs 6:1-7; Mt 10:29-31; 1Pe 5:7; Matthew Henry, Comentário sobre 2 Reis 6.'},
  dota:{tipo:'teo', t:'Cavalos e carros de fogo', p:['Eliseu avisava o rei de Israel de cada emboscada síria, e o rei da Síria mandou um exército inteiro a Dotã por um só homem (2Rs 6:8-14). Henry diz que os olhos do corpo do moço estavam abertos, e com eles ele via o perigo; Eliseu orou para que se abrissem os olhos da fé.','Os carros de fogo lembram os da subida de Elias (2Rs 2:11). Eliseu ainda poupou os inimigos e mandou alimentá-los, e os bandos sírios pararam de vir (2Rs 6:22-23; Rm 12:20).'], src:'2Rs 6:8-23; Sl 34:7; Rm 12:20; Hb 1:14; Matthew Henry, Comentário sobre 2 Reis 6.'},
  leprosos:{tipo:'teo', t:'Nós nos calamos', p:['A fome em Samaria foi tão grande que o rei culpou Eliseu e quis matá-lo (2Rs 6:24-31). O capitão que zombou da promessa viu a farinha, mas não comeu dela: foi pisado à porta (2Rs 7:2,17-20).','Henry observa que a providência fez os leprosos chegarem logo depois da fuga dos sírios, e que a consciência deles dizia que viria o mal se cuidassem só de si. Os excluídos foram os primeiros a levar a boa notícia à cidade.'], src:'2Rs 6:24 – 7:20; Rm 10:14-15; Matthew Henry, Comentário sobre 2 Reis 7.'}
 },
 endTitle:'Olhos abertos', endText:'Um filho dos profetas perdeu no Jordão o ferro de um machado emprestado, e Eliseu fez o ferro boiar. O rei da Síria cercou Dotã para prender Eliseu, e o moço do profeta se apavorou. Eliseu disse: não temas, mais são os que estão conosco; e orou: Senhor, abre-lhe os olhos. O moço viu o monte cheio de cavalos e carros de fogo. Mais tarde, Samaria foi cercada e passou fome, mas Deus espantou os sírios. Quatro leprosos acharam o arraial vazio e disseram: este é dia de boas-novas, não podemos nos calar.',
 events:[['O ferro nada','2Rs 6:6'],['Dotã cercada','2Rs 6:14'],['Mais são os que estão conosco','2Rs 6:16'],['O monte cheio de carros de fogo','2Rs 6:17'],['Pão e água aos inimigos','2Rs 6:22'],['Dia de boas-novas','2Rs 7:9']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Se Deus é por nós, quem será contra nós?','Rm 8:31'],['Se o teu inimigo tiver fome, dá-lhe de comer.','Rm 12:20'],['Como pregarão, se não forem enviados? ... Quão formosos os pés dos que anunciam boas-novas!','Rm 10:15']]},
 promessa:{t:'Os que estão com o povo de Deus são mais', ref:'2Rs 6:16; Rm 8:31'},
 versiculo:{v:'Mais são os que estão conosco do que os que estão com eles', ref:'2Rs 6:16'},
 conversa:['O que caiu no Jordão? (2Rs 6:5)','O que o moço viu quando os olhos se abriram? (2Rs 6:17)','O que os leprosos disseram uns aos outros? (2Rs 7:9)'],
 read:'Leiam 2 Reis 6:15-17 e Romanos 8:31. Perguntem: de que eu tenho medo hoje? Peça a Deus que abra os seus olhos.',
 estudo:{
  leitura:'2 Reis 6–7; Salmo 34:7; Mateus 10:29-31; Romanos 8:31; 10:13-15; 12:20-21; Hebreus 1:14',
  interpretar:[
   {q:'O que o moço precisava ver?',
    ops:['A proteção de Deus que já estava ali','O caminho para fugir da cidade durante a noite','O número exato de soldados do exército sírio'],
    com:'Abre-lhe os olhos, para que veja... o monte estava cheio de cavalos e carros de fogo (2Rs 6:17).', refs:'2Rs 6:15-17; Sl 34:7'},
   {q:'Por que Eliseu alimentou os inimigos?',
    com:'Para vencer o mal com o bem: depois disso os bandos sírios não voltaram (2Rs 6:22-23; Rm 12:20-21).', refs:'2Rs 6:21-23'},
   {q:'O que os leprosos entenderam?',
    ops:['Que guardar a boa notícia só para si era errado','Que o arraial era uma armadilha e deviam fugir para longe','Que deviam ficar com tudo, porque ninguém os ajudara'],
    com:'Não fazemos bem; este dia é dia de boas-novas, e nós nos calamos (2Rs 7:9).', refs:'2Rs 7:3-11'}
  ],
  comparar:{t:'os olhos abertos', passagens:[
    {ref:'2Rs 6:17', t:'Abriu o Senhor os olhos do moço, e viu.'},
    {ref:'Lc 24:31', t:'Abriram-se-lhes os olhos, e o conheceram.'},
    {ref:'Ef 1:18', t:'Tendo iluminados os olhos do vosso entendimento.'}],
   q:'O que essas passagens mostram?',
   com:'Deus abre os olhos para vermos a sua proteção, o Cristo ressuscitado e a esperança do seu chamado.'},
  cristo:'O moço de Eliseu precisou de olhos abertos para ver que não estava sozinho. Os discípulos de Emaús também: os olhos se abriram e reconheceram Jesus (Lc 24:31). Em Cristo, Deus é por nós, e ninguém pode ser contra nós (Rm 8:31). E, como os leprosos, quem encontrou essa boa notícia não pode se calar (Rm 10:14-15).',
  aplicar:['Ore como Eliseu por alguém com medo: Senhor, abre-lhe os olhos.','A quem você vai contar uma "boa-nova" de Jesus esta semana?']
 }});

/* ===================== 2Rs 8 ===================== */
CAPS.push({...ERA, id:'r2-06', title:'2 Reis 8: a sunamita volta; Hazael', ref:'2Rs 8',
 scenes:[
  {place:'A terra devolvida', ref:'2Rs 8:1-6', bg:'palacio', cue:'alianca', flags:{gente:[{...SUNAMITA, x:130},{id:'rei',nm:'O rei',r:'laB',x:200},{...GEAZI, x:270}]},
   hot:[{n:'devolve',x:300,y:240,label:'Na hora certa'}], beats:[
    {nar:'Eliseu avisou a sunamita de uma fome de sete anos, e ela foi morar na terra dos filisteus. Quando voltou, foi pedir ao rei a sua casa e a sua terra.', ref:'2Rs 8:1-3'},
    {nar:'Naquele momento, Geazi contava ao rei como Eliseu ressuscitara um menino. E eis que chegou a mulher cujo filho ele ressuscitara. O rei mandou devolver tudo o que era dela, com todos os frutos do campo.', ref:'2Rs 8:4-6'},
    {game:'lacuna', w:'ressuscitara', ops:['curara','achara']},
    {game:'texto', q:'O que o "acaso" da chegada dela mostra?', ops:['A providência de Deus cuidando dela','Que Geazi planejou tudo','Que o rei já sabia'], ref:'2Rs 8:5', tip:'Ela chegou exatamente quando falavam dela.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O homem de Deus chorou', ref:'2Rs 8:7-15', bg:'portas', cue:'luto', flags:{gente:[{...ELISEU, x:160,ex:'chora'},{id:'hazael',nm:'Hazael',r:'laD',x:240}]},
   hot:[{n:'hazael',x:300,y:240,label:'Sei o mal que hás de fazer'}], beats:[
    {nar:'Ben-Hadade, doente em Damasco, mandou Hazael perguntar a Eliseu se sararia. Eliseu fitou o rosto de Hazael até que ele se envergonhou; e chorou o homem de Deus.', ref:'2Rs 8:7-11'},
    {who:'Eliseu', t:'Porque sei o mal que hás de fazer aos filhos de Israel.', ref:'2Rs 8:12'},
    {game:'lacuna', w:'mal', ops:['bem','plano']},
    {who:'Hazael', t:'Pois que é teu servo, que não é mais do que um cão, para fazer tão grande coisa?', ref:'2Rs 8:13'},
    {game:'texto', q:'Por que Eliseu chorou?', ops:['Viu o sofrimento que Hazael traria a Israel','Estava doente','Queria ser rei'], ref:'2Rs 8:11-12', tip:'O profeta sentia a dor do povo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Uma lâmpada para Davi', ref:'2Rs 8:16-29', bg:'templo', cue:'alianca', flags:{gente:[{id:'jeorao',nm:'Jeorão de Judá',r:'laB',x:200}]},
   hot:[{n:'lampada',x:300,y:240,label:'Por amor de Davi'}], beats:[
    {nar:'Jeorão, rei de Judá, casou com a filha de Acabe e andou nos caminhos dos reis de Israel.', ref:'2Rs 8:16-18'},
    {nar:'Porém o Senhor não quis destruir Judá, por amor de Davi, seu servo, como lhe tinha dito que lhe daria uma lâmpada, a ele e a seus filhos, para sempre.', ref:'2Rs 8:19'},
    {game:'lacuna', w:'lâmpada', ops:['espada','muralha']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Eliseu avisa da fome','A sunamita vai para a Filístia','Geazi conta o milagre ao rei','A terra é devolvida','Eliseu chora diante de Hazael','A lâmpada de Davi não se apaga'], ref:'2Rs 8', done:'Deus cuidou de uma mãe e guardou a promessa a Davi, mesmo quando os reis se desviavam.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor não quis destruir Judá, por amor de Davi, seu servo', ref:'2Rs 8:19'}
  ]}
 ],
 notes:{
  devolve:{tipo:'teo', t:'Na hora certa', p:['A fome de sete anos levou a sunamita para fora, como a fome levara Noemi a Moabe (Rt 1:1). Ao voltar, a terra estava nas mãos de outros (2Rs 8:3).','Ela entrou no exato momento em que Geazi contava a história dela ao rei (2Rs 8:5). A Bíblia não chama isso de sorte: Deus governa os tempos (Pv 16:9; Rm 8:28).'], src:'Rt 1:1; 2Rs 4:8-37; 8:1-6; Pv 16:9; Rm 8:28.'},
  hazael:{tipo:'teo', t:'Sei o mal que hás de fazer', p:['Deus já dissera a Elias que Hazael seria rei da Síria e instrumento de juízo contra Israel (1Rs 19:15-17). Eliseu chorou ao ver o que viria (2Rs 8:11-12).','Hazael fingiu humildade, mas Henry diz que ele era dissimulado e depois perseguiu Israel. No dia seguinte, ele sufocou Ben-Hadade e tomou o trono (2Rs 8:15). Henry também alerta que o diabo arruína as pessoas dizendo que certamente ficarão bem, embalando-as numa falsa segurança.'], src:'1Rs 19:15-17; 2Rs 8:7-15; 10:32; 13:3; Matthew Henry, Comentário sobre 2 Reis 8.'},
  lampada:{tipo:'teo', t:'Por amor de Davi', p:['A aliança com a casa de Acabe contaminou Judá: Jeorão casou com Atalia, filha de Acabe (2Rs 8:18,26). Edom se revoltou e Judá enfraqueceu (2Rs 8:20-22).','Mesmo assim, Deus não apagou a lâmpada de Davi (2Rs 8:19; 1Rs 11:36). A linhagem do Messias passou por reis infiéis porque a promessa dependia de Deus, não deles.'], src:'2Sm 7:12-16; 1Rs 11:36; 2Rs 8:16-29; 2Cr 21:7; Lc 1:32-33.'}
 },
 endTitle:'A providência de Deus', endText:'Eliseu avisou a sunamita de uma fome de sete anos, e ela foi para a terra dos filisteus. Quando voltou, foi pedir a sua casa e a sua terra ao rei, no momento exato em que Geazi contava ao rei como Eliseu ressuscitara o filho dela; o rei devolveu tudo. Em Damasco, Eliseu olhou para Hazael e chorou, porque viu o mal que ele faria a Israel. Em Judá, Jeorão se casou com a filha de Acabe e andou mal, mas Deus não destruiu Judá, por amor de Davi: a lâmpada não se apagou.',
 events:[['Sete anos de fome','2Rs 8:1'],['A sunamita volta','2Rs 8:3'],['A terra devolvida','2Rs 8:6'],['Eliseu chora','2Rs 8:11'],['Hazael toma o trono','2Rs 8:15'],['Uma lâmpada para Davi','2Rs 8:19']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Todas as coisas contribuem juntamente para o bem daqueles que amam a Deus.','Rm 8:28'],['E, quando ia chegando, vendo a cidade, chorou sobre ela.','Lc 19:41'],['Eu sou a luz do mundo.','Jo 8:12']]},
 promessa:{t:'Deus guarda a lâmpada da sua promessa', ref:'2Rs 8:19'},
 versiculo:{v:'O Senhor não quis destruir Judá, por amor de Davi, seu servo', ref:'2Rs 8:19'},
 conversa:['Para onde a sunamita foi na fome? (2Rs 8:2)','Por que Eliseu chorou diante de Hazael? (2Rs 8:12)','Por que Deus não destruiu Judá? (2Rs 8:19)'],
 read:'Leiam 2 Reis 8:1-6 e Romanos 8:28. Perguntem: onde eu já vi Deus agir "na hora certa"?',
 estudo:{
  leitura:'1 Reis 11:36; 19:15-17; 2 Reis 8; Provérbios 16:9; Lucas 19:41-44; Romanos 8:28',
  interpretar:[
   {q:'Como a sunamita recuperou a terra?',
    ops:['Deus fez ela chegar quando o rei ouvia a sua história','Ela pagou ao rei o valor dos sete anos de colheita da terra','Eliseu escreveu uma carta ao rei em nome dela e do filho'],
    com:'Eis que a mulher cujo filho ele ressuscitara clamou ao rei (2Rs 8:5).', refs:'2Rs 8:3-6'},
   {q:'O que o choro de Eliseu revela?',
    com:'Que o profeta sentia a dor do povo, como Jesus chorou sobre Jerusalém (2Rs 8:11-12; Lc 19:41).', refs:'2Rs 8:11-13; Lc 19:41'},
   {q:'Por que Judá não foi destruído com Jeorão?',
    ops:['Por causa da promessa a Davi','Por causa da força do seu exército','Porque Jeorão se arrependeu'],
    com:'Por amor de Davi... lhe daria uma lâmpada, a ele e a seus filhos, para sempre (2Rs 8:19).', refs:'2Sm 7:16; 2Rs 8:19'}
  ],
  comparar:{t:'a lâmpada de Davi', passagens:[
    {ref:'1Rs 11:36', t:'Para que Davi, meu servo, tenha sempre uma lâmpada diante de mim em Jerusalém.'},
    {ref:'2Rs 8:19', t:'Lhe daria uma lâmpada, a ele e a seus filhos, para sempre.'},
    {ref:'Ap 21:23', t:'A glória de Deus a tem alumiado, e o Cordeiro é a sua lâmpada.'}],
   q:'O que essas passagens mostram?',
   com:'A lâmpada de Davi atravessou a escuridão dos reis maus até Jesus, o Cordeiro que ilumina a nova Jerusalém.'},
  cristo:'Reis maus quase apagaram a casa de Davi, mas Deus manteve a lâmpada acesa por causa da sua promessa. Essa lâmpada chegou a Jesus, o Filho de Davi, a luz do mundo (Jo 8:12). Eliseu chorou pelo sofrimento que viria; Jesus chorou sobre Jerusalém e depois carregou o sofrimento por nós (Lc 19:41).',
  aplicar:['Lembre uma situação em que Deus cuidou de você "na hora certa" e agradeça.','Ore por um lugar ou povo que está sofrendo, como Eliseu chorou por Israel.']
 }});

})();
