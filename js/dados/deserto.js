/* Era 2 — Do Egito ao Jordão. Lote B: o deserto e o Sinai (estudos 28 a 31).
   Regras: texto seguindo a ARC de perto, cada linha com o seu versículo; só fala quem o texto diz que falou;
   Deus nunca é desenhado (a nuvem, o fogo e a glória aparecem como o texto descreve). */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, ARAO = {id:'arao', nm:'Arão', r:'laC'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:140},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:260}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== 28. Maná, codornizes e a rocha ===================== */
CAPS.push({...ERA, id:'mana', num:28, title:'Maná, codornizes e a rocha', ref:'Êx 15:22 – 17:16',
 scenes:[
  {place:'As águas amargas de Mara', ref:'Êx 15:22-27', bg:'deserto', cue:'luto', flags:{poco:false, agar:false, gente:[{...MOI, x:200}, ...POVO]},
   hot:[{n:'mara-lugar',x:250,y:300,label:'Onde fica Mara?'}], beats:[
    {nar:'Moisés fez partir Israel do mar Vermelho, e andaram três dias no deserto e não acharam água.', ref:'Êx 15:22'},
    {nar:'Chegaram a Mara, mas não puderam beber as águas, porque eram amargas. E o povo murmurou contra Moisés.', ref:'Êx 15:23-24'},
    {who:'O povo', t:'Que havemos de beber?', ref:'Êx 15:24'},
    {nar:'Moisés clamou ao Senhor, e o Senhor mostrou-lhe uma árvore; ele a lançou nas águas, e as águas se tornaram doces.', ref:'Êx 15:25'},
    {game:'lacuna', w:'árvore', ops:['pedra','vara']},
    {who:'O Senhor', t:'Se ouvires atento a voz do Senhor, teu Deus, nenhuma das enfermidades porei sobre ti; porque eu sou o Senhor que te sara.', ref:'Êx 15:26'},
    {game:'texto', q:'Como o Senhor se apresentou ao povo em Mara?', ops:['Eu sou o Senhor que te sara','Eu sou o Senhor dos exércitos','Eu sou o Deus que vê'], ref:'Êx 15:26', tip:'É o fim da fala do Senhor.'},
    {nar:'Então vieram a Elim, onde havia doze fontes de água e setenta palmeiras; e ali se acamparam junto das águas.', ref:'Êx 15:27'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pão do céu', ref:'Êx 16:1-21', bg:'arraial', cue:'sonho', flags:{manha:true, codornizes:true, gente:[{...MOI, x:200},{...ARAO, x:150}, {id:'povo',nm:'Israelita',k:'woman',r:'laE',x:260}]},
   hot:[{n:'mana-pao',x:120,y:320,label:'Que é isto?'}], beats:[
    {nar:'No deserto de Sim, toda a congregação murmurou contra Moisés e contra Arão.', ref:'Êx 16:1-2'},
    {who:'O povo', t:'Quem dera que nós morrêssemos por mão do Senhor na terra do Egito, quando estávamos sentados junto às panelas das carnes!', ref:'Êx 16:3'},
    {who:'O Senhor', t:'Eis que vos farei chover pão dos céus, e o povo sairá e colherá cada dia a porção para cada dia, para que eu veja se anda em minha lei ou não.', ref:'Êx 16:4'},
    {game:'texto', q:'Por que o povo devia colher só a porção de cada dia?', ops:['Para Deus provar se andariam na sua lei','Porque o maná era pouco','Porque Moisés não confiava no povo'], ref:'Êx 16:4', tip:'Leia o fim da fala do Senhor.'},
    {nar:'À tarde subiram codornizes e cobriram o arraial. Pela manhã, sobre a face do deserto, estava uma coisa miúda, redonda, miúda como a geada sobre a terra.', ref:'Êx 16:13-14'},
    {nar:'Vendo-a os filhos de Israel, disseram uns aos outros: Que é isto? Porque não sabiam o que era. E chamaram-lhe maná.', ref:'Êx 16:15,31'},
    {who:'Moisés', t:'Este é o pão que o Senhor vos deu para comer.', ref:'Êx 16:15'},
    {game:'lacuna', w:'pão', ops:['fruto','mel']},
    {nar:'O que colhia muito não tinha de sobra, e o que colhia pouco não tinha falta. Alguns deixaram para o dia seguinte, e criou bichos e cheirava mal.', ref:'Êx 16:18-20'},
    {game:'texto', q:'O que aconteceu com o maná guardado para o dia seguinte, num dia comum?', ops:['Criou bichos e cheirava mal','Virou pão de trigo','Ficou fresco por uma semana'], ref:'Êx 16:20', tip:'A desobediência apareceu na manhã seguinte.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O sábado no deserto', ref:'Êx 16:22-36', bg:'arraial', cue:'alianca', flags:{mana:true, gente:[{...MOI, x:200}, ...POVO]},
   hot:[{n:'mana-jarro',x:290,y:300,label:'Um gômer guardado'}], beats:[
    {nar:'Ao sexto dia colheram pão em dobro, dois gômeres para cada um.', ref:'Êx 16:22'},
    {who:'Moisés', t:'Amanhã é repouso, o santo sábado do Senhor. Seis dias o colhereis, mas o sétimo dia é o sábado; nele não haverá.', ref:'Êx 16:23,26'},
    {game:'lacuna', w:'sábado', ops:['jejum','mercado']},
    {nar:'Alguns saíram no sétimo dia para colher e não acharam. E os filhos de Israel comeram maná quarenta anos, até que chegaram aos termos da terra de Canaã.', ref:'Êx 16:27,35'},
    {game:'texto', q:'Por quanto tempo Israel comeu o maná?', ops:['Quarenta anos','Quarenta dias','Sete anos'], ref:'Êx 16:35', tip:'Até a fronteira de Canaã.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A rocha em Horebe', ref:'Êx 17:1-7', bg:'arraial', cue:'luto', flags:{rocha:true, gente:[{...MOI, x:200},{id:'anciaos',nm:'Ancião',k:'old',r:'laD',x:140}, {id:'povo',nm:'Israelita',r:'laC',x:90}]},
   hot:[{n:'rocha',x:320,y:330,label:'A rocha'}], beats:[
    {nar:'Acamparam em Refidim, e não havia ali água para o povo beber. Então contendeu o povo com Moisés.', ref:'Êx 17:1-2'},
    {who:'O povo', t:'Dá-nos água para beber.', ref:'Êx 17:2'},
    {who:'Moisés', t:'Por que contendeis comigo? Por que tentais ao Senhor?', ref:'Êx 17:2'},
    {who:'O Senhor', t:'Eis que eu estarei ali diante de ti sobre a rocha, em Horebe, e tu ferirás a rocha, e dela sairão águas, e o povo beberá.', ref:'Êx 17:6'},
    {game:'lacuna', w:'rocha', ops:['areia','fonte']},
    {set:{rocha:true, agua:true}, nar:'E Moisés assim o fez, diante dos olhos dos anciãos de Israel.', ref:'Êx 17:6'},
    {nar:'E chamou aquele lugar Massá e Meribá, porque tentaram ao Senhor, dizendo: Está o Senhor no meio de nós, ou não?', ref:'Êx 17:7'},
    {game:'texto', q:'Que pergunta mostrou que o povo estava tentando ao Senhor?', ops:['Está o Senhor no meio de nós, ou não?','Para onde vamos agora?','Quem é Moisés?'], ref:'Êx 17:7', tip:'Está no nome do lugar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'As mãos levantadas', ref:'Êx 17:8-16', bg:'arraial', cue:'abraao', flags:{colina:true, gente:[{...MOI, x:60},{...ARAO, x:30},{id:'hur',nm:'Hur',k:'old',r:'laB',x:94},{id:'josue',nm:'Josué',r:'laE',x:260}]},
   hot:[{n:'bandeira',x:220,y:300,label:'O Senhor é minha bandeira'}], beats:[
    {nar:'Então veio Amaleque e pelejou contra Israel em Refidim.', ref:'Êx 17:8'},
    {who:'Moisés', t:'Escolhe-nos homens, e sai, peleja contra Amaleque; amanhã eu estarei sobre o cume do outeiro, e a vara de Deus estará na minha mão.', ref:'Êx 17:9'},
    {nar:'Quando Moisés levantava a sua mão, Israel prevalecia; mas, quando ele abaixava a sua mão, Amaleque prevalecia.', ref:'Êx 17:11'},
    {game:'texto', q:'O que acontecia quando Moisés levantava as mãos?', ops:['Israel prevalecia','Amaleque prevalecia','A batalha parava'], ref:'Êx 17:11', tip:'Veja a primeira metade do versículo.'},
    {nar:'As mãos de Moisés eram pesadas. Puseram uma pedra debaixo dele, e Arão e Hur sustentaram as suas mãos, um de um lado e o outro do outro, até que o sol se pôs.', ref:'Êx 17:12'},
    {game:'lacuna', w:'sustentaram', ops:['amarraram','abaixaram']},
    {nar:'Josué desfez a Amaleque e a seu povo ao fio da espada. E Moisés edificou um altar e chamou o seu nome: O Senhor é minha bandeira.', ref:'Êx 17:13,15'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'quem', ops:['O povo','Moisés','O Senhor'], ref:'Êx 15–17', done:'O povo murmura, Moisés clama, o Senhor responde com água, pão e vitória.', items:[
      {t:'Que havemos de beber?', who:'O povo', ref:'Êx 15:24'},
      {t:'Eis que vos farei chover pão dos céus.', who:'O Senhor', ref:'Êx 16:4'},
      {t:'Este é o pão que o Senhor vos deu para comer.', who:'Moisés', ref:'Êx 16:15'},
      {t:'Está o Senhor no meio de nós, ou não?', who:'O povo', ref:'Êx 17:7'}]},
    {game:'rota', map:'exodo', at:'mar', stops:['mara','elim','refidim'], prompt:'Trace o caminho do povo: do mar até Refidim.', ref:'Êx 15:22 – 17:1',
     legs:['Das águas amargas às doze fontes.','Pelo deserto de Sim, já perto do Sinai.'], refs:['Êx 15:23','Êx 15:27','Êx 17:1'],
     tips:['Fica ao sul do mar, na costa.','Um pouco mais ao sul de Mara.','Mais para dentro do deserto, a caminho do Sinai.'],
     done:'Do mar a Mara, de Mara a Elim, e pelo deserto de Sim até Refidim, já perto do Sinai.'},
    {game:'versiculo', v:'Eu sou o Senhor que te sara', ref:'Êx 15:26'}
  ]}
 ],
 notes:{
  'mara-lugar':{tipo:'hist', t:'Mara e Elim', p:['Mara quer dizer "amargo". A tradição a liga a Ain Hawara, uma fonte salobra na costa do golfo de Suez; Elim, ao uádi Gharandel, com água e palmeiras. As duas identificações são tradicionais, não certas.','O texto marca bem o contraste: três dias sem água, depois água amarga, depois doze fontes. O mesmo Deus conduz em Mara e em Elim.'], src:'Êx 15:22-27; Nm 33:8-9.'},
  'mana-pao':{tipo:'teo', t:'O pão do céu', p:['"Maná" vem da pergunta do povo: "Que é isto?" (Êx 16:15). Deus deu um pão que ninguém plantou, todos os dias, por quarenta anos. Moisés explica depois o propósito: para te dar a entender que o homem não viverá só de pão, mas de tudo o que sai da boca do Senhor (Dt 8:3).','Jesus citou esse versículo no deserto (Mt 4:4) e disse: Eu sou o pão da vida; aquele que vem a mim não terá fome (Jo 6:35). O maná sustentava por um dia; Cristo dá a vida eterna (Jo 6:49-51).'], src:'Êx 16:15,31; Dt 8:3; Mt 4:4; Jo 6:31-51.'},
  'mana-jarro':{tipo:'hist', t:'Um gômer guardado', p:['Moisés mandou guardar um gômer de maná diante do testemunho, para as gerações verem o pão que Deus deu no deserto (Êx 16:32-34). Hebreus 9:4 lembra o vaso de ouro com o maná dentro da arca.','O gômer era a décima parte de um efa (Êx 16:36): pouco mais de dois litros, pelas estimativas mais comuns. O sábado aparece aqui antes do Sinai, como dom de descanso para o povo.'], src:'Êx 16:22-36; Hb 9:4.'},
  rocha:{tipo:'teo', t:'A pedra era Cristo', p:['O Senhor disse que estaria sobre a rocha, e Moisés a feriu: a água veio de uma rocha ferida, diante dos anciãos (Êx 17:5-6).','Paulo diz que todos beberam de uma mesma bebida espiritual, porque bebiam da pedra espiritual que os seguia; e a pedra era Cristo (1Co 10:4). Cristo foi ferido por nós, e dele vem a água viva (Jo 7:37-39).'], src:'Êx 17:5-7; Nm 20:7-13; 1Co 10:1-4; Jo 7:37-39.'},
  bandeira:{tipo:'teo', t:'O Senhor é minha bandeira', p:['Em hebraico, Yahweh Nissi. A vitória não veio só da espada de Josué, nem das mãos de Moisés: as mãos levantadas apontavam para o Senhor, que dava a vitória (Êx 17:15-16).','Moisés precisou de Arão e Hur para não cair. A intercessão e o apoio uns dos outros fazem parte da luta do povo de Deus (Gl 6:2).'], src:'Êx 17:8-16; Dt 25:17-19; Gl 6:2.'}
 },
 endTitle:'Pão de cada dia', endText:'No deserto o povo murmurou por água e por pão, e o Senhor respondeu: águas doces em Mara, maná todas as manhãs, água da rocha em Horebe e vitória sobre Amaleque.',
 events:[['Águas amargas em Mara','Êx 15:23'],['Doze fontes e setenta palmeiras em Elim','Êx 15:27'],['O maná cai pela primeira vez','Êx 16:14'],['O sábado no deserto','Êx 16:23'],['Água da rocha em Horebe','Êx 17:6'],['Vitória sobre Amaleque','Êx 17:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu sou o pão da vida; aquele que vem a mim não terá fome.','Jo 6:35'],['Bebiam da pedra espiritual que os seguia; e a pedra era Cristo.','1Co 10:4'],['Nem só de pão viverá o homem, mas de toda a palavra que sai da boca de Deus.','Mt 4:4']]},
 promessa:{t:'O Senhor sustenta o seu povo no deserto, um dia de cada vez', ref:'Êx 16:4; Dt 8:3'},
 versiculo:{v:'Eu sou o Senhor que te sara', ref:'Êx 15:26'},
 conversa:['O que o povo fez em Mara, e o que Moisés fez? (Êx 15:24-25)','Por que o maná não podia ser guardado de um dia para o outro? (Êx 16:4,19-20)','Quem sustentou as mãos de Moisés, e o que isso ensina? (Êx 17:12)'],
 read:'Leiam Êxodo 16:1-21 e João 6:30-35. Perguntem: o que Jesus quis dizer com "Eu sou o pão da vida"?',
 estudo:{
  leitura:'Êxodo 15:22 – 17:16; Deuteronômio 8:2-3; João 6:30-51; 1 Coríntios 10:1-4',
  interpretar:[
   {q:'Segundo Deuteronômio 8:3, por que Deus deixou o povo ter fome e depois deu o maná?',
    ops:['Para ensinar que o homem não vive só de pão, mas de tudo o que sai da boca do Senhor','Para castigar o povo pelo bezerro de ouro, fazendo-o comer só um pouco de cada vez','Para mostrar que o corpo não importa e que o homem de fé pode viver sem comer nada'],
    com:'Deuteronômio 8:3: te afligiu, e te deixou ter fome, e te sustentou com o maná... para te dar a entender que o homem não viverá só de pão. A fome e o maná eram uma escola de confiança: depender de Deus a cada manhã, pela sua palavra.', refs:'Dt 8:2-3; Mt 4:4'},
   {q:'Em Mara, o povo murmurou e Moisés clamou ao Senhor (Êx 15:24-25). Qual é a diferença entre murmurar e clamar?',
    com:'Murmurar é reclamar contra Deus e contra os seus servos, como se ele tivesse falhado. Clamar é levar a necessidade a Deus, esperando nele. A mesma sede pode levar a qualquer dos dois. Paulo lembra o deserto e diz: não murmureis, como também alguns deles murmuraram (1Co 10:10).', refs:'Êx 15:24-25; 16:7-8; 1Co 10:10'},
   {q:'Paulo diz que Israel bebia da "pedra espiritual" (1Co 10:4). Quem era essa pedra?',
    ops:['Cristo','Moisés','A lei'],
    com:'E a pedra era Cristo (1Co 10:4). O Senhor que estava sobre a rocha em Horebe é o mesmo que, em Cristo, foi ferido para dar vida ao seu povo. Jesus convida: se alguém tem sede, venha a mim e beba (Jo 7:37).', refs:'1Co 10:1-4; Jo 7:37-39'}
  ],
  comparar:{t:'pão do céu', passagens:[
    {ref:'Êx 16:4', t:'O Senhor faz chover pão dos céus, a porção de cada dia.'},
    {ref:'Dt 8:3', t:'O homem não vive só de pão, mas de tudo o que sai da boca do Senhor.'},
    {ref:'Jo 6:32-35', t:'O Pai dá o verdadeiro pão do céu; Jesus diz: Eu sou o pão da vida.'}],
   q:'O que essas passagens mostram sobre o maná?',
   com:'O maná sustentava o corpo e ensinava a depender da palavra de Deus. Jesus diz que ele é o pão verdadeiro, que desce do céu e dá vida ao mundo. Quem come o maná morre um dia; quem crê nele vive para sempre (Jo 6:49-51).'},
  cristo:'No deserto, o povo não tinha como se sustentar, e Deus deu pão do céu e água da rocha ferida. Jesus é o verdadeiro pão do céu (Jo 6:35) e a rocha de onde vem a água viva (1Co 10:4). Ele mesmo foi ferido para que nós vivêssemos. A cada dia, como o maná, a sua graça basta para aquele dia (Lm 3:22-23).',
  aplicar:['Em que situação você tem murmurado em vez de clamar? Como seria levar isso a Deus hoje?','Quem são os "Arão e Hur" que sustentam você? Por quem você pode interceder esta semana?']
 }});

/* ===================== 29. O Sinai e os Dez Mandamentos ===================== */
CAPS.push({...ERA, id:'sinai', num:29, title:'O Sinai e os Dez Mandamentos', ref:'Êx 19–20',
 scenes:[
  {place:'Sobre asas de águias', ref:'Êx 19:1-8', bg:'sinai', cue:'alianca', flags:{gente:[{...MOI, x:200}, ...POVO]},
   hot:[{n:'aguias',x:210,y:200,label:'Primeiro a graça'}], beats:[
    {nar:'Ao terceiro mês da saída dos filhos de Israel da terra do Egito, vieram ao deserto do Sinai e ali acamparam defronte do monte.', ref:'Êx 19:1-2'},
    {who:'O Senhor', t:'Vós tendes visto o que fiz aos egípcios, como vos levei sobre asas de águias e vos trouxe a mim.', ref:'Êx 19:4'},
    {game:'lacuna', w:'águias', ops:['pombas','carros']},
    {who:'O Senhor', t:'Se diligentemente ouvirdes a minha voz e guardardes o meu concerto, sereis a minha propriedade peculiar dentre todos os povos; e vós me sereis reino sacerdotal e povo santo.', ref:'Êx 19:5-6'},
    {game:'texto', q:'O que Deus fez antes de dar a lei ao povo?', ops:['Libertou o povo do Egito e o trouxe a si','Exigiu que o povo se tornasse santo primeiro','Mandou o povo voltar ao Egito'], ref:'Êx 19:4', tip:'Veja a primeira fala do Senhor.'},
    {who:'O povo', t:'Tudo o que o Senhor tem falado faremos.', ref:'Êx 19:8'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O monte fumegava', ref:'Êx 19:9-25', bg:'sinai', cue:'luto', flags:{nuvem:true, limites:true, gente:[{...MOI, x:200}, ...POVO]},
   hot:[{n:'sinai-monte',x:110,y:260,label:'Onde fica o Sinai?'},{n:'limites',x:300,y:320,label:'Os limites'}], beats:[
    {nar:'O Senhor mandou Moisés santificar o povo e marcar limites ao redor do monte: quem tocasse o monte certamente morreria.', ref:'Êx 19:10-12'},
    {nar:'Ao terceiro dia houve trovões e relâmpagos, uma espessa nuvem sobre o monte e um sonido de buzina mui forte; e todo o povo estremeceu.', ref:'Êx 19:16'},
    {game:'texto', q:'Como o povo reagiu ao que viu e ouviu no monte?', ops:['Todo o povo estremeceu','O povo subiu ao monte','O povo dormiu tranquilo'], ref:'Êx 19:16', tip:'Leia o fim do versículo.'},
    {nar:'Todo o monte Sinai fumegava, porque o Senhor descera sobre ele em fogo; e a sua fumaça subia como fumaça de um forno.', ref:'Êx 19:18'},
    {game:'lacuna', w:'fogo', ops:['vento','chuva']},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'As dez palavras', ref:'Êx 20:1-17', bg:'sinai', cue:'abraao', flags:{nuvem:true, gente:[{...MOI, x:200}]},
   hot:[{n:'tratado',x:300,y:300,label:'Prólogo e mandamentos'}], beats:[
    {who:'O Senhor', t:'Eu sou o Senhor, teu Deus, que te tirei da terra do Egito, da casa da servidão. Não terás outros deuses diante de mim.', ref:'Êx 20:2-3'},
    {game:'texto', q:'Com que palavras Deus começa os mandamentos?', ops:['Lembrando que ele tirou o povo do Egito','Ameaçando o povo com castigos','Pedindo uma oferta'], ref:'Êx 20:2', tip:'Antes de "não terás", vem "eu sou".'},
    {nar:'Não farás para ti imagem de escultura. Não tomarás o nome do Senhor, teu Deus, em vão. Lembra-te do dia do sábado, para o santificar. Honra a teu pai e a tua mãe.', ref:'Êx 20:4-12'},
    {nar:'Não matarás. Não adulterarás. Não furtarás. Não dirás falso testemunho contra o teu próximo. Não cobiçarás coisa alguma do teu próximo.', ref:'Êx 20:13-17'},
    {game:'ordem', prompt:'Ponha os primeiros mandamentos na ordem do texto.', items:['Não terás outros deuses diante de mim','Não farás para ti imagem de escultura','Não tomarás o nome do Senhor em vão','Lembra-te do dia do sábado','Honra a teu pai e a tua mãe'], ref:'Êx 20:3-12', done:'Primeiro o Senhor, depois o próximo: a lei começa por quem Deus é.'},
    {game:'classificar', prompt:'Jesus resumiu a lei em dois mandamentos (Mt 22:37-39). Este mandamento fala mais do amor a Deus ou do amor ao próximo?', cats:['Amor a Deus','Amor ao próximo'], ref:'Êx 20:3-17', done:'As duas tábuas: amar a Deus de todo o coração, e ao próximo como a ti mesmo.', items:[
      {t:'Não terás outros deuses diante de mim', c:'Amor a Deus', ref:'Êx 20:3'},{t:'Não tomarás o nome do Senhor em vão', c:'Amor a Deus', ref:'Êx 20:7'},{t:'Lembra-te do dia do sábado', c:'Amor a Deus', ref:'Êx 20:8'},
      {t:'Não matarás', c:'Amor ao próximo', ref:'Êx 20:13'},{t:'Não furtarás', c:'Amor ao próximo', ref:'Êx 20:15'},{t:'Não dirás falso testemunho', c:'Amor ao próximo', ref:'Êx 20:16'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Fala tu conosco', ref:'Êx 20:18-21', bg:'sinai', cue:'sonho', flags:{nuvem:true, limites:true, gente:[{...MOI, x:200}, ...POVO]},
   hot:[{n:'mediador',x:200,y:300,label:'Um mediador'}], beats:[
    {nar:'Todo o povo viu os trovões e os relâmpagos, o sonido da buzina e o monte fumegando; e, vendo, retiraram-se e puseram-se de longe.', ref:'Êx 20:18'},
    {who:'O povo', t:'Fala tu conosco, e ouviremos; e não fale Deus conosco, para que não morramos.', ref:'Êx 20:19'},
    {who:'Moisés', t:'Não temais, que Deus veio para provar-vos, e para que o seu temor esteja diante de vós, para que não pequeis.', ref:'Êx 20:20'},
    {game:'texto', q:'Segundo Moisés, para que Deus veio daquele jeito?', ops:['Para provar o povo e para que o temor dele os guardasse do pecado','Para destruir o povo','Para mostrar que estava zangado sem motivo'], ref:'Êx 20:20', tip:'Moisés dá duas razões.'},
    {nar:'O povo ficou de longe, mas Moisés se chegou à escuridão onde Deus estava.', ref:'Êx 20:21'},
    {game:'lacuna', w:'escuridão', ops:['cidade','fonte']},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'quem', ops:['O Senhor','O povo','Moisés'], ref:'Êx 19–20', done:'Deus fala e liberta, o povo promete e teme, e Moisés fica entre os dois.', items:[
      {t:'Vos levei sobre asas de águias e vos trouxe a mim.', who:'O Senhor', ref:'Êx 19:4'},
      {t:'Tudo o que o Senhor tem falado faremos.', who:'O povo', ref:'Êx 19:8'},
      {t:'Fala tu conosco, e ouviremos.', who:'O povo', ref:'Êx 20:19'},
      {t:'Não temais, que Deus veio para provar-vos.', who:'Moisés', ref:'Êx 20:20'}]},
    {game:'map', map:'exodo', at:'refidim', to:'sinai', route:['mar','mara','elim','refidim'], note:'sinai-monte', prompt:'De Refidim, o povo chegou ao monte onde Deus deu a lei. Onde fica?', tip:'Fica ao sul, no meio das montanhas da península.', ok:'O monte Sinai, também chamado Horebe: ali Moisés tinha visto a sarça (Êx 3:1).', wrong:'Não é ali: o monte da lei fica no sul da península, entre as montanhas.', ref:'Êx 19:1-2'},
    {game:'versiculo', v:'Eu sou o Senhor, teu Deus, que te tirei da terra do Egito, da casa da servidão', ref:'Êx 20:2'}
  ]}
 ],
 notes:{
  aguias:{tipo:'teo', t:'Primeiro a graça, depois a lei', p:['Antes de qualquer mandamento, Deus lembra o que já fez: tirou o povo do Egito e o levou sobre asas de águias (Êx 19:4). A lei não foi dada para que Israel conquistasse a liberdade, mas a um povo que já tinha sido libertado.','Os Dez Mandamentos começam assim também: Eu sou o Senhor, teu Deus, que te tirei da terra do Egito (Êx 20:2). A obediência é resposta à graça. Pedro aplica Êxodo 19:6 à igreja: vós sois a geração eleita, o sacerdócio real, a nação santa (1Pe 2:9).'], src:'Êx 19:4-6; 20:2; Dt 7:7-8; 1Pe 2:9.'},
  'sinai-monte':{tipo:'hist', t:'Onde fica o Sinai?', p:['Desde o século 4 d.C., a tradição aponta o Jebel Musa, com cerca de 2.285 m, no sul da península, onde está o mosteiro de Santa Catarina. Em frente há uma planície onde um grande acampamento caberia.','Há outras propostas, inclusive no noroeste da Arábia, ligadas a Midiã (compare Gl 4:25). O texto se importa menos com o mapa e mais com o encontro: ali Deus desceu e falou (Êx 19:20).'], src:'Êx 3:1; 19:1-2,20; Gl 4:25.'},
  limites:{tipo:'teo', t:'Os limites ao redor do monte', p:['Deus é santo, e o povo não podia subir nem tocar o monte (Êx 19:12-13). O medo do povo era real: ninguém se aproxima do Deus santo por conta própria.','Hebreus 12:18-24 compara os dois montes: não chegastes ao monte palpável, aceso em fogo... mas chegastes ao monte Sião, e a Jesus, o Mediador de uma nova aliança, e ao sangue que fala melhor do que o de Abel.'], src:'Êx 19:12-13,21-24; Hb 12:18-24.'},
  tratado:{tipo:'hist', t:'Prólogo e mandamentos', p:['Tratados de aliança do segundo milênio a.C., como os dos hititas, costumavam ter: quem é o rei, o que ele já fez pelo vassalo, as obrigações, e testemunhas, bênçãos e maldições. Muitos estudiosos notaram o paralelo com Êxodo 20 e Deuteronômio.','A comparação é de forma, não de conteúdo: o rei aqui é o Senhor, e a aliança é dom dele. As duas tábuas podem ser duas cópias do mesmo concerto, uma para cada parte, como nos tratados.'], src:'Êx 20:1-17; 24:12; 31:18; Dt 5.'},
  mediador:{tipo:'teo', t:'Fala tu conosco', p:['O povo pediu um mediador: alguém que falasse com Deus por eles (Êx 20:19). Moisés aceitou esse lugar e se aproximou da escuridão onde Deus estava (Êx 20:21).','Deus prometeu levantar um profeta como Moisés (Dt 18:15-18), e o Novo Testamento aponta para Jesus: há um só Deus e um só Mediador entre Deus e os homens, Jesus Cristo, homem (1Tm 2:5). Ele não só fala por nós: ele nos leva a Deus.'], src:'Êx 20:18-21; Dt 5:23-27; 18:15-18; 1Tm 2:5; Hb 12:24.'}
 },
 endTitle:'O Deus que fala', endText:'No Sinai, o Senhor lembrou ao povo que o tinha libertado e lhe deu as dez palavras do seu concerto. O povo tremeu e pediu um mediador, e Moisés se aproximou da escuridão onde Deus estava.',
 events:[['Israel acampa diante do Sinai','Êx 19:1-2'],['Sobre asas de águias','Êx 19:4'],['Tudo o que o Senhor tem falado faremos','Êx 19:8'],['O monte fumega em fogo','Êx 19:18'],['As dez palavras','Êx 20:1-17'],['Fala tu conosco','Êx 20:19']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Amarás o Senhor, teu Deus, de todo o teu coração... e o teu próximo como a ti mesmo.','Mt 22:37-39'],['A lei nos serviu de aio, para nos conduzir a Cristo.','Gl 3:24'],['Chegastes ao monte Sião... e a Jesus, o Mediador de uma nova aliança.','Hb 12:22-24']]},
 promessa:{t:'Sereis a minha propriedade peculiar, reino sacerdotal e povo santo', ref:'Êx 19:5-6; 1Pe 2:9'},
 versiculo:{v:'Eu sou o Senhor, teu Deus, que te tirei da terra do Egito, da casa da servidão', ref:'Êx 20:2'},
 conversa:['O que Deus lembrou ao povo antes de dar a lei? (Êx 19:4; 20:2)','Por que o povo pediu que Moisés falasse por eles? (Êx 20:18-19)','Qual dos Dez Mandamentos você acha mais difícil, e por quê? (Êx 20:3-17)'],
 read:'Leiam Êxodo 19:3-8 e 20:1-21, e depois Hebreus 12:18-24. Perguntem: o que muda entre o monte Sinai e o monte Sião?',
 estudo:{
  leitura:'Êxodo 19–20; Deuteronômio 5:1-33; Mateus 22:34-40; Gálatas 3:19-24; Hebreus 12:18-24',
  interpretar:[
   {q:'A lei veio antes ou depois da libertação do Egito? Por que isso importa?',
    ops:['Depois: Deus salvou primeiro, e a lei mostra como vive o povo salvo','Antes: Deus deu a lei primeiro, e o povo saiu porque a cumpriu bem','No mesmo dia: a lei foi o preço que o povo pagou para poder sair'],
    com:'Êxodo 20:2 vem antes de 20:3. O povo não foi salvo por guardar a lei; recebeu a lei porque já tinha sido salvo. Na fé reformada, a lei tem três usos: mostra o pecado (Rm 3:20), conduz a Cristo (Gl 3:24) e guia a vida de quem já foi salvo (Sl 119:105).', refs:'Êx 19:4; 20:2; Rm 3:20; Gl 3:24'},
   {q:'Jesus disse que toda a lei depende de dois mandamentos (Mt 22:37-40). Como isso ajuda a ler os Dez Mandamentos?',
    com:'As dez palavras não são uma lista solta: começam pelo amor a Deus (não ter outros deuses, não fazer imagens, honrar o seu nome e o seu dia) e seguem para o amor ao próximo (família, vida, casamento, bens, verdade, desejos). O último, "não cobiçarás", mostra que a lei alcança o coração, não só as mãos (Rm 7:7).', refs:'Êx 20:3-17; Mt 22:37-40; Rm 7:7; 13:9-10'},
   {q:'Segundo Hebreus 12:18-24, a que monte o cristão chegou?',
    ops:['Ao monte Sião, a Jesus, o Mediador de uma nova aliança','Ao monte Sinai, a Moisés, o mediador da primeira aliança','Ao monte Moriá, a Abraão, o pai de todos os que creem'],
    com:'O Sinai era fogo, escuridão e medo; ninguém podia tocar o monte. Em Cristo, o crente chega ao monte Sião, à cidade do Deus vivo, e a Jesus, cujo sangue fala melhor do que o de Abel. O mesmo Deus santo, agora com acesso aberto pelo Mediador.', refs:'Hb 12:18-24'}
  ],
  comparar:{t:'Deus fala do monte', passagens:[
    {ref:'Êx 19:18', t:'O Sinai fumega, porque o Senhor desceu sobre ele em fogo.'},
    {ref:'Mt 5:1-2', t:'Jesus sobe a um monte, assenta-se e ensina os discípulos.'},
    {ref:'Hb 12:22-24', t:'O crente chega ao monte Sião e a Jesus, o Mediador.'}],
   q:'O que essas passagens mostram sobre o Deus que fala?',
   com:'No Sinai, Deus falou em fogo, e o povo ficou de longe. No sermão do monte, o Filho fala sentado entre os discípulos e leva a lei até o coração (Mt 5:21-28). Em Hebreus, o crente já não fica de longe: chegou-se ao Deus santo por meio de Jesus.'},
  cristo:'O povo tremeu e pediu um mediador, e Moisés subiu à escuridão onde Deus estava. Jesus é o Mediador maior: ele cumpriu a lei que nós quebramos (Mt 5:17), levou a maldição da lei por nós (Gl 3:13) e nos leva ao Pai. Por isso a lei, que nos mostra o pecado, nos conduz a Cristo (Gl 3:24), e em Cristo ela vira caminho de amor (Rm 13:10).',
  aplicar:['Leia Êxodo 20:3-17 devagar. Que mandamento o Espírito está usando para mostrar um pecado seu? Leve isso a Cristo em oração.','Como lembrar que Deus salvou você primeiro muda o jeito de obedecer esta semana?']
 }});

/* ===================== 30. O tabernáculo ===================== */
CAPS.push({...ERA, id:'tabernaculo', num:30, title:'O tabernáculo', ref:'Êx 25–31; 35–40',
 scenes:[
  {place:'Habitarei no meio deles', ref:'Êx 25:1-9; 35:20 – 36:7', bg:'arraial', cue:'alianca', flags:{gente:[{...MOI, x:200},{id:'bezalel',nm:'Bezalel',r:'laD',x:140},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:260}]},
   hot:[{n:'bezalel',x:120,y:300,label:'Cheio do Espírito'}], beats:[
    {who:'O Senhor', t:'Fala aos filhos de Israel que me tragam uma oferta alçada; de todo homem cujo coração se mover voluntariamente.', ref:'Êx 25:2'},
    {who:'O Senhor', t:'E me farão um santuário, e habitarei no meio deles.', ref:'Êx 25:8'},
    {game:'lacuna', w:'habitarei', ops:['passarei','olharei']},
    {nar:'Tudo devia ser feito conforme o modelo que o Senhor mostrou a Moisés no monte.', ref:'Êx 25:9,40'},
    {nar:'O Senhor chamou Bezalel e o encheu do Espírito de Deus, de sabedoria e de entendimento, para toda obra de arte.', ref:'Êx 31:2-3; 35:30-31'},
    {nar:'O povo trazia ofertas cada manhã, até que os artífices disseram a Moisés: o povo traz muito mais do que basta. E Moisés mandou que parassem.', ref:'Êx 36:3-6'},
    {game:'texto', q:'Por que Moisés mandou o povo parar de trazer ofertas?', ops:['Porque havia mais do que bastava para a obra','Porque o ouro tinha acabado','Porque o povo estava sendo obrigado'], ref:'Êx 36:5-7', tip:'Os artífices foram falar com Moisés.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A arca e o propiciatório', ref:'Êx 25:10-22', bg:'tabernaculo', cue:'sonho', flags:{gente:[{...MOI, x:120}]},
   hot:[{n:'planta',x:270,y:290,label:'A planta do tabernáculo'}], beats:[
    {nar:'Uma arca de madeira de cetim, coberta de ouro puro por dentro e por fora, com argolas e varas para levá-la.', ref:'Êx 25:10-14'},
    {nar:'Sobre ela, um propiciatório de ouro puro, com dois querubins de ouro, um em cada ponta, cobrindo-o com as asas.', ref:'Êx 25:17-20'},
    {game:'lacuna', w:'querubins', ops:['leões','candeeiros']},
    {who:'O Senhor', t:'E ali virei a ti, e falarei contigo de cima do propiciatório, do meio dos dois querubins que estão sobre a arca do Testemunho.', ref:'Êx 25:22'},
    {game:'texto', q:'O que ficava dentro da arca?', ops:['O Testemunho, as tábuas da lei','O ouro do povo','As roupas de Arão'], ref:'Êx 25:16,21', tip:'A arca é chamada "arca do Testemunho".'},
    {explore:'Toque na planta e depois em cada peça para conhecê-la.', minHot:1}
  ]},
  {place:'Do altar ao Santo dos Santos', ref:'Êx 26–30; 40:1-33', bg:'tabernaculo', cue:'abraao', flags:{gente:[{...ARAO, x:160},{...MOI, x:110}]},
   hot:[{n:'sacerdote',x:150,y:300,label:'Arão, o sumo sacerdote'}], beats:[
    {nar:'Diante da porta da tenda, o altar do holocausto, de madeira coberta de cobre; entre o altar e a tenda, a pia de cobre com água para lavar.', ref:'Êx 40:6-7,29-30'},
    {nar:'No Lugar Santo, a mesa com os pães da proposição ao norte, o castiçal de ouro ao sul, e o altar de ouro do incenso diante do véu.', ref:'Êx 40:22-27'},
    {nar:'O véu fazia separação entre o santuário e o Santo dos Santos, onde estava a arca.', ref:'Êx 26:33; 40:21'},
    {game:'ordem', prompt:'Quem entrasse pela porta do oriente, em que ordem passaria pelas peças?', items:['O altar do holocausto','A pia de cobre','A mesa, o castiçal e o altar do incenso','O véu','A arca no Santo dos Santos'], ref:'Êx 40:3-30', done:'Do sacrifício à presença de Deus: ninguém chegava à arca sem passar primeiro pelo altar.'},
    {nar:'Arão e seus filhos seriam ungidos e santificados para administrar o sacerdócio, com vestes santas para glória e ornamento.', ref:'Êx 28:1-2; 29:9; 40:12-15'},
    {game:'texto', q:'Quem podia administrar no santuário?', ops:['Arão e seus filhos, ungidos para o sacerdócio','Qualquer israelita que quisesse','Só Moisés'], ref:'Êx 28:1; 40:12-15', tip:'Eles receberam vestes santas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A glória enche o tabernáculo', ref:'Êx 40:33-38', bg:'tabernaculo', cue:'alianca', flags:{gloria:true, gente:[{...MOI, x:100}, {id:'povo',nm:'Israelita',r:'laC',x:60}]},
   hot:[{n:'gloria',x:270,y:200,label:'A nuvem e a glória'}], beats:[
    {nar:'Assim, Moisés acabou a obra.', ref:'Êx 40:33'},
    {nar:'Então a nuvem cobriu a tenda da congregação, e a glória do Senhor encheu o tabernáculo; e Moisés não podia entrar.', ref:'Êx 40:34-35'},
    {game:'lacuna', w:'glória', ops:['fumaça','água']},
    {nar:'Quando a nuvem se levantava de sobre o tabernáculo, os filhos de Israel partiam; e a nuvem do Senhor estava de dia sobre o tabernáculo, e o fogo de noite, aos olhos de toda a casa de Israel.', ref:'Êx 40:36-38'},
    {game:'texto', q:'Como o povo sabia a hora de partir?', ops:['Quando a nuvem se levantava de sobre o tabernáculo','Quando Moisés tocava a buzina','Quando acabava a água'], ref:'Êx 40:36-37', tip:'O sinal estava sobre a tenda.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'classificar', prompt:'Esta peça ficava no pátio, a céu aberto, ou dentro da tenda?', cats:['No pátio','Dentro da tenda'], ref:'Êx 40:6-30', done:'Fora, o altar e a pia; dentro, a mesa, o castiçal, o altar do incenso e, atrás do véu, a arca.', items:[
      {t:'O altar do holocausto', c:'No pátio', ref:'Êx 40:6'},{t:'A pia de cobre', c:'No pátio', ref:'Êx 40:7'},{t:'A mesa dos pães', c:'Dentro da tenda', ref:'Êx 40:22'},{t:'O castiçal de ouro', c:'Dentro da tenda', ref:'Êx 40:24'},{t:'A arca do concerto', c:'Dentro da tenda', ref:'Êx 40:21'}]},
    {game:'versiculo', v:'E me farão um santuário, e habitarei no meio deles', ref:'Êx 25:8'}
  ]}
 ],
 notes:{
  bezalel:{tipo:'teo', t:'Cheio do Espírito para a obra', p:['Bezalel é a primeira pessoa que a Bíblia diz estar cheia do Espírito de Deus, e foi para trabalhar com ouro, pedra e madeira (Êx 31:3-5). O trabalho bem feito, para a glória de Deus, também é dom do Espírito.','As ofertas foram voluntárias: de todo aquele cujo coração se mover (Êx 25:2). Paulo diz o mesmo da oferta cristã: Deus ama ao que dá com alegria (2Co 9:7).'], src:'Êx 31:1-11; 35:20 – 36:7; 2Co 9:7.'},
  planta:{tipo:'teo', t:'A planta do tabernáculo', p:['Toque em cada peça: a porta, o altar, a pia, a mesa, o castiçal, o altar do incenso, o véu e a arca. Cada uma aparece na Bíblia e é lembrada no Novo Testamento.','Hebreus diz que o tabernáculo era figura e sombra das coisas celestiais (Hb 8:5), e que Cristo entrou no santuário verdadeiro, não por sangue de bodes, mas pelo seu próprio sangue (Hb 9:11-12).'], src:'Êx 25–27; 30; 40; Hb 8:5; 9:1-12.'},
  sacerdote:{tipo:'teo', t:'Arão, o sumo sacerdote', p:['Arão levava sobre os ombros e sobre o peito os nomes das doze tribos, gravados em pedras, "por memória diante do Senhor" (Êx 28:12,29). O sacerdote representava o povo diante de Deus.','Hebreus mostra Jesus como o sumo sacerdote perfeito: não precisa oferecer por si mesmo, vive sempre para interceder pelos que por ele se chegam a Deus (Hb 7:25-27).'], src:'Êx 28:1-30; 29:1-9; Hb 4:14-16; 7:23-27.'},
  gloria:{tipo:'teo', t:'A glória que habita', p:['O alvo de toda a obra está em Êxodo 25:8: habitarei no meio deles. Quando o tabernáculo ficou pronto, a glória do Senhor o encheu, e a nuvem guiou o povo pelo deserto (Êx 40:34-38).','João usa a mesma imagem para Jesus: o Verbo se fez carne e habitou entre nós, e vimos a sua glória (Jo 1:14). A palavra grega para "habitou" lembra "armou a sua tenda". E no fim: eis aqui o tabernáculo de Deus com os homens (Ap 21:3).'], src:'Êx 25:8; 29:45-46; 40:34-38; Jo 1:14; Ap 21:3.'}
 },
 endTitle:'Deus no meio do povo', endText:'O povo trouxe ofertas de coração, Bezalel trabalhou cheio do Espírito, e tudo foi feito conforme o modelo. Quando a obra terminou, a glória do Senhor encheu o tabernáculo.',
 events:[['Me farão um santuário','Êx 25:8'],['A arca e o propiciatório','Êx 25:10-22'],['Bezalel cheio do Espírito','Êx 31:3'],['O povo traz mais do que basta','Êx 36:5'],['Moisés acaba a obra','Êx 40:33'],['A glória enche o tabernáculo','Êx 40:34']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O Verbo se fez carne e habitou entre nós, e vimos a sua glória.','Jo 1:14'],['Temos ousadia para entrar no Santuário, pelo sangue de Jesus, pelo novo e vivo caminho... pelo véu, isto é, pela sua carne.','Hb 10:19-20'],['O véu do templo se rasgou em dois, de alto a baixo.','Mt 27:51']]},
 promessa:{t:'Habitarei no meio deles e serei o seu Deus', ref:'Êx 25:8; 29:45; Ap 21:3'},
 versiculo:{v:'E me farão um santuário, e habitarei no meio deles', ref:'Êx 25:8'},
 conversa:['Por que Deus mandou fazer o tabernáculo? (Êx 25:8)','O que estava atrás do véu, e quem podia entrar ali? (Êx 26:33; Lv 16:2)','O que aconteceu quando a obra ficou pronta? (Êx 40:34-35)'],
 read:'Leiam Êxodo 25:1-22 e 40:33-38, e depois João 1:14 e Hebreus 10:19-22. Perguntem: como Jesus cumpre o que o tabernáculo mostrava?',
 estudo:{
  leitura:'Êxodo 25:1-40; 26:31-37; 27:1-8; 30:1-21; 40:1-38; Hebreus 8:1 – 10:22; João 1:14',
  interpretar:[
   {q:'Qual era o propósito central do tabernáculo, segundo Êxodo 25:8 e 29:45-46?',
    ops:['Que Deus habitasse no meio do seu povo','Que Israel tivesse um prédio mais bonito que o Egito','Que Moisés tivesse onde guardar o ouro'],
    com:'Habitarei no meio dos filhos de Israel e lhes serei por Deus (Êx 29:45). A história da Bíblia vai do Éden, onde Deus andava com o homem, ao tabernáculo, ao templo, a Cristo, à igreja como templo do Espírito, e por fim à nova Jerusalém, onde o tabernáculo de Deus está com os homens (Ap 21:3).', refs:'Êx 25:8; 29:45-46; 1Co 3:16; Ap 21:3'},
   {q:'Por que o altar do holocausto ficava logo na entrada, antes de tudo?',
    com:'Ninguém chegava à presença de Deus sem sacrifício. A ordem das peças conta o evangelho em forma de lugar: primeiro o sangue no altar, depois a purificação, e só então a aproximação. Hebreus diz que sem derramamento de sangue não há remissão (Hb 9:22), e que Cristo, com uma só oblação, aperfeiçoou para sempre os que são santificados (Hb 10:14).', refs:'Êx 27:1-8; 40:6,29; Hb 9:22; 10:10-14'},
   {q:'O que aconteceu com o véu do templo quando Jesus morreu?',
    ops:['Rasgou-se em dois, de alto a baixo','Pegou fogo e foi apagado pelos sacerdotes','Ficou inteiro, mas mudou de lugar no templo'],
    com:'Mateus 27:51: o véu do templo se rasgou em dois, de alto a baixo. De cima para baixo: foi Deus quem abriu. Hebreus 10:19-20 explica que agora temos ousadia para entrar no Santuário, pelo sangue de Jesus, pelo novo e vivo caminho que ele nos consagrou, pelo véu, isto é, pela sua carne.', refs:'Mt 27:50-51; Hb 10:19-22'}
  ],
  comparar:{t:'Deus habita com o seu povo', passagens:[
    {ref:'Êx 40:34', t:'A nuvem cobre a tenda, e a glória do Senhor enche o tabernáculo.'},
    {ref:'Jo 1:14', t:'O Verbo se fez carne e habitou entre nós, e vimos a sua glória.'},
    {ref:'Ap 21:3', t:'Eis aqui o tabernáculo de Deus com os homens, pois com eles habitará.'}],
   q:'O que essas passagens mostram sobre o plano de Deus?',
   com:'O tabernáculo era uma tenda no meio do arraial. Em Jesus, Deus armou a sua tenda na nossa carne. No fim, toda a criação será o lugar onde Deus habita com o seu povo. O que começou no deserto termina na nova Jerusalém.'},
  cristo:'Cada peça do tabernáculo aponta para Cristo. Ele é a porta (Jo 10:9), o sacrifício do altar (Hb 10:12), o pão da vida da mesa (Jo 6:35) e a luz do castiçal (Jo 8:12). Ele intercede como o incenso (Hb 7:25). O véu é a sua carne, rasgada para nos abrir o caminho (Hb 10:20). E é a nossa propiciação, o propiciatório onde o sangue foi aspergido (Rm 3:25). Nele, Deus habita no meio do seu povo.',
  aplicar:['Toque de novo nas peças do tabernáculo. Qual delas mais fala com você hoje sobre o que Cristo fez?','Bezalel serviu a Deus com as mãos. Como o seu trabalho desta semana pode ser feito para a glória de Deus (Cl 3:23)?']
 }});

/* ===================== 31. O bezerro de ouro ===================== */
CAPS.push({...ERA, id:'bezerro', num:31, title:'O bezerro de ouro', ref:'Êx 32–34',
 scenes:[
  {place:'Faze-nos deuses', ref:'Êx 32:1-6', bg:'sinai', cue:'luto', flags:{bezerro:true, gente:[{...ARAO, x:200}, ...POVO]},
   hot:[{n:'bezerro',x:96,y:320,label:'O bezerro'}], beats:[
    {nar:'Vendo o povo que Moisés tardava em descer do monte, ajuntou-se a Arão.', ref:'Êx 32:1'},
    {who:'O povo', t:'Levanta-te, faze-nos deuses que vão adiante de nós; porque, quanto a este Moisés, não sabemos o que lhe sucedeu.', ref:'Êx 32:1'},
    {nar:'Arão pediu os pendentes de ouro das orelhas do povo, formou-os com um buril e fez deles um bezerro de fundição.', ref:'Êx 32:2-4'},
    {game:'lacuna', w:'bezerro', ops:['carneiro','leão']},
    {who:'O povo', t:'Estes são teus deuses, ó Israel, que te tiraram da terra do Egito.', ref:'Êx 32:4'},
    {who:'Arão', t:'Amanhã será festa ao Senhor.', ref:'Êx 32:5'},
    {game:'texto', q:'O que Arão anunciou diante do bezerro?', ops:['Amanhã será festa ao Senhor','Vamos voltar ao Egito','Moisés morreu no monte'], ref:'Êx 32:5', tip:'Ele usou o nome do Senhor.'},
    {nar:'O povo ofereceu holocaustos, assentou-se a comer e a beber, e levantou-se a folgar.', ref:'Êx 32:6'},
    {explore:'Toque no ponto e depois nas figuras do registro.', minHot:1}
  ]},
  {place:'Moisés intercede', ref:'Êx 32:7-14', bg:'sinai', cue:'sonho', flags:{nuvem:true, gente:[{...MOI, x:200}]},
   hot:[{n:'intercessao',x:200,y:280,label:'O Senhor se arrependeu?'}], beats:[
    {who:'O Senhor', t:'Vai, desce; porque o teu povo, que fizeste subir do Egito, se tem corrompido.', ref:'Êx 32:7'},
    {who:'Moisés', t:'Senhor, por que se acende o teu furor contra o teu povo, que tu tiraste da terra do Egito com grande força?', ref:'Êx 32:11'},
    {who:'Moisés', t:'Lembra-te de Abraão, de Isaque e de Israel, os teus servos, aos quais por ti mesmo tens jurado.', ref:'Êx 32:13'},
    {game:'texto', q:'Em que Moisés se apoiou ao interceder pelo povo?', ops:['Na promessa jurada a Abraão, Isaque e Israel','Nas boas obras do povo','Na sua própria fidelidade'], ref:'Êx 32:13', tip:'Ele lembrou nomes do Gênesis.'},
    {nar:'Então o Senhor arrependeu-se do mal que dissera que havia de fazer ao seu povo.', ref:'Êx 32:14'},
    {game:'lacuna', w:'arrependeu-se', ops:['esqueceu-se','alegrou-se']},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'As tábuas quebradas', ref:'Êx 32:15-35', bg:'sinai', cue:'luto', flags:{bezerro:true, quebradas:true, gente:[{...MOI, x:240},{id:'josue',nm:'Josué',r:'laE',x:290},{...ARAO, x:180}]},
   hot:[{n:'dedo',x:250,y:320,label:'Escritas pelo dedo de Deus'}], beats:[
    {nar:'Moisés desceu com as duas tábuas do Testemunho. As tábuas eram obra de Deus; a escritura era a mesma escritura de Deus, esculpida nas tábuas.', ref:'Êx 32:15-16'},
    {nar:'Chegando ao arraial, viu o bezerro e as danças; acendeu-se o furor de Moisés, e arremessou as tábuas das suas mãos e quebrou-as ao pé do monte.', ref:'Êx 32:19'},
    {game:'lacuna', w:'quebrou-as', ops:['guardou-as','escondeu-as']},
    {nar:'Tomou o bezerro, queimou-o no fogo, moeu-o até que se tornou em pó, espalhou-o sobre as águas e deu-o a beber aos filhos de Israel.', ref:'Êx 32:20'},
    {who:'Arão', t:'Eu lhes disse: Quem tem ouro, arranque-o; e deram-mo, e lancei-o no fogo, e saiu este bezerro.', ref:'Êx 32:24'},
    {game:'texto', q:'Como Arão explicou o bezerro a Moisés?', ops:['Disse que lançou o ouro no fogo e "saiu este bezerro"','Confessou que ele mesmo o esculpiu','Disse que o bezerro caiu do céu'], ref:'Êx 32:24', tip:'Compare com o versículo 4: quem formou o bezerro?'},
    {who:'Moisés', t:'Agora, pois, perdoa o seu pecado; se não, risca-me, peço-te, do teu livro, que tens escrito.', ref:'Êx 32:32'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Mostra-me a tua glória', ref:'Êx 33:12 – 34:9', bg:'sinai', cue:'alianca', flags:{tabuas:true, gente:[{...MOI, x:120}]},
   hot:[{n:'nome-senhor',x:280,y:250,label:'O nome do Senhor'}], beats:[
    {who:'Moisés', t:'Se a tua presença não for comigo, não nos faças subir daqui.', ref:'Êx 33:15'},
    {who:'Moisés', t:'Rogo-te que me mostres a tua glória.', ref:'Êx 33:18'},
    {who:'O Senhor', t:'Não poderás ver a minha face, porquanto homem nenhum verá a minha face e viverá.', ref:'Êx 33:20'},
    {nar:'O Senhor pôs Moisés numa fenda da penha e o cobriu com a mão enquanto passava a sua glória.', ref:'Êx 33:21-23'},
    {game:'lacuna', w:'penha', ops:['tenda','nuvem']},
    {nar:'Moisés lavrou duas tábuas de pedra, como as primeiras, e subiu ao monte Sinai pela manhã.', ref:'Êx 34:1,4'},
    {who:'O Senhor', t:'Senhor, Senhor, Deus misericordioso e piedoso, tardio em iras e grande em beneficência e verdade.', ref:'Êx 34:6'},
    {game:'texto', q:'Como o Senhor proclamou o seu nome a Moisés?', ops:['Misericordioso e piedoso, tardio em iras, grande em beneficência e verdade','Severo, distante e sem paciência','Um Deus que deixa o culpado sem justiça'], ref:'Êx 34:6-7', tip:'O versículo 7 diz que ele "ao culpado não tem por inocente", mas o versículo 6 começa pela misericórdia.'},
    {nar:'Moisés apressou-se, inclinou a cabeça à terra e adorou.', ref:'Êx 34:8'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'quem', ops:['O povo','Arão','Moisés','O Senhor'], ref:'Êx 32–34', done:'O povo pede deuses, Arão cede, Moisés intercede, e o Senhor revela o seu nome.', items:[
      {t:'Faze-nos deuses que vão adiante de nós.', who:'O povo', ref:'Êx 32:1'},
      {t:'Lancei-o no fogo, e saiu este bezerro.', who:'Arão', ref:'Êx 32:24'},
      {t:'Perdoa o seu pecado; se não, risca-me do teu livro.', who:'Moisés', ref:'Êx 32:32'},
      {t:'Deus misericordioso e piedoso, tardio em iras.', who:'O Senhor', ref:'Êx 34:6'}]},
    {game:'versiculo', v:'Senhor, Senhor, Deus misericordioso e piedoso, tardio em iras e grande em beneficência e verdade', ref:'Êx 34:6'}
  ]}
 ],
 notes:{
  bezerro:{tipo:'hist', t:'Por que um bezerro?', p:['O touro era imagem de força e fertilidade no antigo Oriente: no Egito, o touro Ápis; em Canaã, o touro ligado a El e a Baal. Toque nas figuras para saber mais.','O povo não disse que tinha abandonado o Senhor: chamou o bezerro de "teus deuses que te tiraram do Egito" e Arão anunciou "festa ao Senhor" (Êx 32:4-5). Era adorar o Deus verdadeiro do jeito proibido (Êx 20:4). O Salmo 106:20 resume: trocaram a sua glória pela figura de um boi que come erva.'], src:'Êx 20:4-5; 32:1-6; Sl 106:19-20; 1Rs 12:28.'},
  intercessao:{tipo:'teo', t:'O Senhor se arrependeu?', p:['Deus não muda como os homens: Deus não é homem, para que minta; nem filho do homem, para que se arrependa (Nm 23:19). Quando a Bíblia diz que ele "se arrependeu", fala do jeito humano para mostrar que Deus respondeu à intercessão que ele mesmo tinha provocado, conforme as suas promessas.','Moisés não apelou para as qualidades do povo, mas para a glória de Deus diante dos egípcios e para a promessa jurada a Abraão (Êx 32:12-13). Cristo é o intercessor perfeito: vive sempre para interceder pelos que por ele se chegam a Deus (Hb 7:25).'], src:'Êx 32:9-14; Nm 23:19; 1Sm 15:29; Hb 7:25.'},
  dedo:{tipo:'teo', t:'Escritas pelo dedo de Deus', p:['As tábuas eram "obra de Deus", escritas pelo dedo de Deus (Êx 31:18; 32:16). Quebrá-las ao pé do monte mostrava o que o povo tinha feito com o concerto, logo no começo.','Deus deu tábuas novas (Êx 34:1). E prometeu mais: porei a minha lei no seu interior e a escreverei no seu coração (Jr 31:33). Paulo diz que os crentes são carta de Cristo, escrita não em tábuas de pedra, mas nas tábuas de carne do coração, pelo Espírito (2Co 3:3).'], src:'Êx 31:18; 32:15-19; 34:1; Jr 31:31-34; 2Co 3:3.'},
  'nome-senhor':{tipo:'teo', t:'O nome do Senhor', p:['Êxodo 34:6-7 é a descrição de Deus mais repetida no Antigo Testamento: aparece de novo em Números 14:18, Neemias 9:17, Salmos 86:15, 103:8 e 145:8, Joel 2:13 e Jonas 4:2.','Ele é misericordioso e perdoa a iniquidade, mas "ao culpado não tem por inocente" (Êx 34:7). Como as duas coisas podem ser verdade juntas? Na cruz: Deus é justo e justificador daquele que tem fé em Jesus (Rm 3:26). João diz que vimos a sua glória, cheia de graça e de verdade (Jo 1:14).'], src:'Êx 33:18 – 34:9; Sl 103:8; Rm 3:26; Jo 1:14-18.'}
 },
 endTitle:'Misericordioso e piedoso', endText:'Ao pé do monte, o povo fez um bezerro de ouro. Moisés quebrou as tábuas e intercedeu pelo povo. O Senhor deu tábuas novas e proclamou o seu nome: misericordioso, piedoso, tardio em iras.',
 events:[['Faze-nos deuses','Êx 32:1'],['O bezerro de fundição','Êx 32:4'],['Moisés intercede','Êx 32:11-13'],['As tábuas quebradas','Êx 32:19'],['Mostra-me a tua glória','Êx 33:18'],['O Senhor proclama o seu nome','Êx 34:6']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não vos façais idólatras, como alguns deles, conforme está escrito: O povo assentou-se a comer e a beber e levantou-se para folgar.','1Co 10:7'],['A lei foi dada por Moisés; a graça e a verdade vieram por Jesus Cristo.','Jo 1:17'],['Deus resplandeceu em nosso coração, para iluminação do conhecimento da glória de Deus, na face de Jesus Cristo.','2Co 4:6']]},
 promessa:{t:'O Senhor perdoa a iniquidade, a transgressão e o pecado', ref:'Êx 34:6-7'},
 versiculo:{v:'Senhor, Senhor, Deus misericordioso e piedoso, tardio em iras e grande em beneficência e verdade', ref:'Êx 34:6'},
 conversa:['Por que o povo pediu a Arão que fizesse deuses? (Êx 32:1)','O que Moisés pediu a Deus pelo povo, e em que se apoiou? (Êx 32:11-13,32)','Como o Senhor descreveu a si mesmo a Moisés? (Êx 34:6-7)'],
 read:'Leiam Êxodo 32:1-14 e 34:5-9, e depois João 1:14-18. Perguntem: onde vemos hoje a glória que Moisés pediu para ver?',
 estudo:{
  leitura:'Êxodo 32–34; Salmo 106:19-23; 1 Coríntios 10:6-14; 2 Coríntios 3:7-18; João 1:14-18',
  interpretar:[
   {q:'Qual mandamento o povo quebrou ao fazer o bezerro e chamá-lo de "teus deuses que te tiraram do Egito"?',
    ops:['Não farás para ti imagem de escultura (o segundo)','Lembra-te do dia do sábado, para o santificar (o quarto)','Não cobiçarás coisa alguma do teu próximo (o décimo)'],
    com:'Eles quebraram o primeiro e o segundo: puseram outro deus no lugar do Senhor e tentaram representar o Deus invisível com uma imagem (Êx 20:3-5). Arão chegou a chamar a festa de "festa ao Senhor" (Êx 32:5). A idolatria muitas vezes não troca o nome de Deus; troca Deus por um deus que se pode ver e controlar.', refs:'Êx 20:3-5; 32:4-5; Rm 1:23'},
   {q:'Moisés pediu: perdoa o seu pecado; se não, risca-me do teu livro (Êx 32:32). Em que isso aponta para Cristo, e em que é diferente?',
    com:'Moisés se ofereceu no lugar do povo, mas não podia expiar o pecado de ninguém: ele mesmo era pecador, e Deus respondeu que cada um responde pelo seu pecado (Êx 32:33). Cristo fez o que Moisés não podia: sendo sem pecado, foi feito maldição por nós (Gl 3:13) e deu a sua vida em resgate de muitos (Mc 10:45). Paulo sente o mesmo peso de Moisés pelo seu povo (Rm 9:3).', refs:'Êx 32:30-34; Rm 9:1-5; Gl 3:13'},
   {q:'Moisés pediu para ver a glória de Deus (Êx 33:18). Segundo João 1:14-18, onde ela foi vista?',
    ops:['Em Jesus, o Verbo feito carne, cheio de graça e de verdade','No templo de Salomão, coberto de ouro e cheio de uma nuvem','No rosto de Arão, quando saiu do santuário em festa'],
    com:'Deus nunca foi visto por alguém. O Filho unigênito, que está no seio do Pai, este o fez conhecer (Jo 1:18). As palavras "graça e verdade" ecoam Êxodo 34:6, "beneficência e verdade". O que Moisés viu de costas, na fenda da penha, nós vemos na face de Jesus Cristo (2Co 4:6).', refs:'Êx 33:18-23; 34:6; Jo 1:14-18; 2Co 4:6'}
  ],
  comparar:{t:'o nome do Senhor', passagens:[
    {ref:'Êx 34:6', t:'Deus misericordioso e piedoso, tardio em iras e grande em beneficência e verdade.'},
    {ref:'Jn 4:2', t:'Jonas reclama que Deus é exatamente assim: piedoso e misericordioso, até com Nínive.'},
    {ref:'Jo 1:14', t:'O Verbo habitou entre nós, cheio de graça e de verdade.'}],
   q:'O que essas passagens mostram sobre quem Deus é?',
   com:'A revelação do nome no Sinai se torna a confissão de Israel. Até Jonas a conhece, e se irrita porque Deus a pratica com os inimigos. Em Jesus, essa misericórdia e essa verdade ganham rosto: ele é o nome de Deus vivido entre nós.'},
  cristo:'Ao pé do monte, o povo quebrou o concerto logo no começo, e só a intercessão de Moisés o salvou. Moisés ofereceu a própria vida, mas não podia pagar pelo povo. Jesus, o Mediador maior, pagou: levou o nosso pecado na cruz e vive para interceder por nós (Hb 7:25). Nele vemos a glória que Moisés pediu para ver, cheia de graça e de verdade (Jo 1:14).',
  aplicar:['Que "bezerro" você tem sido tentado a fazer: algo visível e controlável no lugar de confiar no Deus que não se vê?','Por quem você pode interceder hoje, como Moisés, apoiado nas promessas de Deus e não nos méritos da pessoa?']
 }});
})();
