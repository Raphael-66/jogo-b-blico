/* Era dos patriarcas — Abraão, Gênesis 16 a 22.
   Texto seguindo a ARC de perto, com citação exata só em trechos curtos e marcados.
   Fala só quem o texto diz que falou. Deus e o Anjo do Senhor nunca são desenhados. */
window.CAPS = window.CAPS || [];
const PAT = {era:'patriarcas', eraName:'Os patriarcas'};

/* ============ 7. Agar ============ */
CAPS.push({...PAT, id:'agar', num:7, title:'Agar e o Deus que vê', ref:'Gn 16',
 scenes:[
  {place:'As tendas de Abrão', ref:'Gn 16:1-6', bg:'manre', cue:'luto', flags:{agar:true}, hot:[{n:'serva', x:290, y:300, label:'A serva'}, {n:'dez-anos', x:120, y:250, label:'Dez anos'}], beats:[
    {nar:'Sarai, mulher de Abrão, não lhe dava filhos. Ela tinha uma serva egípcia, cujo nome era Agar.', ref:'Gn 16:1'},
    {who:'Sarai', t:'Eis que o Senhor me impediu de ter filhos. Peço-te que tomes a minha serva; porventura terei filhos por meio dela.', kid:'O Senhor não me deu filhos. Fique com a minha serva; talvez eu tenha filhos por meio dela.', ref:'Gn 16:2'},
    {nar:'E Abrão ouviu a voz de Sarai. Ao fim de dez anos que Abrão habitava na terra de Canaã, Sarai deu Agar por mulher a Abrão.', kid:'Abrão fez o que Sarai pediu. Eles já moravam em Canaã havia dez anos.', ref:'Gn 16:2-3'},
    {game:'texto', q:'Por que Sarai deu a sua serva a Abrão?', ops:['Porque o Senhor a impedira de ter filhos','Porque Deus mandou','Porque Agar pediu','Porque Abrão insistiu'], ref:'Gn 16:2', tip:'Leia a primeira frase que Sarai diz.'},
    {nar:'Agar concebeu. E, vendo que tinha concebido, passou a desprezar a sua senhora.', ref:'Gn 16:4'},
    {who:'Sarai', t:'A minha afronta seja sobre ti! O Senhor julgue entre mim e ti.', ref:'Gn 16:5'},
    {who:'Abrão', t:'Eis que a tua serva está na tua mão; faze-lhe o que bom for aos teus olhos.', ref:'Gn 16:6'},
    {nar:'Sarai a afligiu, e Agar fugiu de diante dela.', ref:'Gn 16:6'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'A fonte no caminho de Sur', ref:'Gn 16:7-14', bg:'deserto', cue:'alianca', hot:[{n:'sur', x:290, y:250, label:'Caminho de Sur'}, {n:'anjo', x:200, y:200, label:'O Anjo do Senhor', tipo:'teo'}, {n:'deus-ve', x:110, y:300, label:'O Deus que vê', tipo:'teo'}], beats:[
    {nar:'O Anjo do Senhor a achou junto a uma fonte de água no deserto, a fonte que está no caminho de Sur.', ref:'Gn 16:7'},
    {who:'O Anjo do Senhor', t:'Agar, serva de Sarai, de onde vens e para onde vais?', ref:'Gn 16:8'},
    {who:'Agar', t:'Venho fugindo da presença de Sarai, minha senhora.', ref:'Gn 16:8'},
    {who:'O Anjo do Senhor', t:'Torna para a tua senhora e humilha-te debaixo das suas mãos. Multiplicarei tanto a tua descendência, que não se poderá contar.', kid:'Volte para a sua senhora. Eu vou dar a você tantos descendentes que ninguém vai conseguir contar.', ref:'Gn 16:9-10'},
    {who:'O Anjo do Senhor', t:'Eis que concebeste e terás um filho, e chamarás o seu nome Ismael, porque o Senhor ouviu a tua aflição.', ref:'Gn 16:11'},
    {nar:'Ela chamou o nome do Senhor, que com ela falava: Tu és Deus que vê; porque disse: Não vi eu também aqui aquele que me vê?', kid:'Agar disse: Tu és o Deus que me vê.', ref:'Gn 16:13'},
    {nar:'Por isso aquele poço se chama Beer-Laai-Roi; ele está entre Cades e Berede.', ref:'Gn 16:14'},
    {game:'texto', q:'Que nome o Anjo mandou dar ao menino, e por quê?', ops:['Ismael, porque o Senhor ouviu a aflição de Agar','Isaque, porque Sarai riu','Eliézer, porque seria o herdeiro','Ló, porque iria para Sodoma'], ref:'Gn 16:11', tip:'O nome do menino tem a ver com ouvir.'},
    {explore:'Toque nos pontos para ler o registro e as notas.', minHot:3}
  ]},
  {place:'As tendas de Abrão', ref:'Gn 16:15-16', bg:'manre', cue:'abraao', flags:{agar:true, sarai:false}, hot:[{n:'galatas', x:200, y:250, label:'Gálatas 4', tipo:'teo'}], beats:[
    {nar:'Agar deu à luz um filho a Abrão, e Abrão chamou o nome do filho que Agar lhe deu Ismael.', ref:'Gn 16:15'},
    {nar:'Abrão tinha oitenta e seis anos quando Agar lhe deu Ismael.', ref:'Gn 16:16'},
    {explore:'Para o estudo: toque no ponto para ler como Paulo usa esta história.', minHot:0},
    {game:'quem', ref:'Gn 16:2-11', ops:['Sarai','Abrão','Agar','O Anjo do Senhor'], done:'Sarai propôs, Abrão consentiu, Agar fugiu, e o Senhor foi atrás dela.', items:[
      {t:'Porventura terei filhos por meio dela.', who:'Sarai', ref:'Gn 16:2'},
      {t:'A tua serva está na tua mão.', who:'Abrão', ref:'Gn 16:6'},
      {t:'De onde vens e para onde vais?', who:'O Anjo do Senhor', ref:'Gn 16:8'},
      {t:'Venho fugindo da presença de Sarai, minha senhora.', who:'Agar', ref:'Gn 16:8'}]},
    {game:'versiculo', v:'porque o Senhor ouviu a tua aflição', ref:'Gn 16:11'}
  ]},
  {place:'', ref:'', bg:'deserto', cue:'tapete', hot:[], beats:[{end:true}]}
 ],
 notes:{
  serva:{tipo:'hist', t:'Filhos por meio da serva', p:['Dar a própria serva ao marido para ter filhos por meio dela aparece de novo com Raquel e Bila, e com Lia e Zilpa (Gn 30:3-13). Era um recurso conhecido naquele tempo.','O texto não aprova nem condena com palavras; mostra o resultado: desprezo, briga e fuga (Gn 16:4-6).'], kid:'Naquele tempo, quem não tinha filhos às vezes fazia isso. A Bíblia mostra que deu briga e tristeza.', src:'Gn 16:1-6; 30:3-13.'},
  'dez-anos':{tipo:'hist', t:'Dez anos de espera', p:['Abrão saiu de Harã com 75 anos (Gn 12:4). Dez anos depois, com 85, Sarai propõe Agar (Gn 16:3). Ismael nasce quando Abrão tem 86 anos (Gn 16:16).','A promessa de um filho que sairia das entranhas de Abrão já tinha sido dada (Gn 15:4), mas o texto ainda não tinha dito por meio de qual mulher.'], kid:'Abrão já esperava havia dez anos pelo filho prometido.', src:'Gn 12:4; 15:4; 16:3,16.'},
  sur:{tipo:'hist', t:'O caminho de Sur', p:['Sur ficava no deserto entre Canaã e o Egito, na direção da terra de Agar (Gn 25:18). Depois de atravessar o mar Vermelho, Israel também andou três dias pelo deserto de Sur (Êx 15:22).'], kid:'Agar fugia na direção do Egito, a terra dela.', src:'Gn 16:7; 25:18; Êx 15:22.'},
  anjo:{tipo:'teo', t:'O Anjo do Senhor', p:['O Anjo do Senhor fala como o próprio Deus: Multiplicarei a tua descendência (Gn 16:10). E Agar chama o nome do Senhor, que com ela falava (Gn 16:13). O mesmo acontece em Gn 22:11-16 e Êx 3:2-6.','Muitos intérpretes, desde os primeiros séculos da igreja, viram nessas aparições o Filho de Deus antes da encarnação. O texto afirma que o Anjo fala como Deus; a identificação é uma leitura teológica.'], kid:'O Anjo do Senhor falou com Agar como o próprio Deus fala.', src:'Gn 16:10,13; 22:11-16; Êx 3:2-6.'},
  'deus-ve':{tipo:'teo', t:'O Deus que vê', p:['Agar era estrangeira, serva e estava fugindo. Mesmo assim, o Senhor foi ao encontro dela no deserto, ouviu a sua aflição e prometeu cuidar do filho (Gn 16:7-11). Ela deu a Deus um nome: o Deus que vê (Gn 16:13).','O nome Ismael quer dizer Deus ouve, e o texto explica: porque o Senhor ouviu a tua aflição (Gn 16:11).'], kid:'Agar estava sozinha no deserto, mas Deus a viu e a ouviu.', src:'Gn 16:7-13; 21:17.'},
  galatas:{tipo:'teo', estudo:true, t:'Agar em Gálatas 4', p:['Paulo usa Agar e Sara como figura de duas alianças: o filho da serva nasceu segundo a carne, e o da livre, por promessa (Gl 4:22-23). Os que creem em Cristo são filhos da promessa, como Isaque (Gl 4:28).','O próprio Paulo avisa que fala em alegoria (Gl 4:24): é a leitura do apóstolo, não um sentido escondido que possamos aplicar a todo texto.'], src:'Gl 4:21-31.'}
 },
 endTitle:'O Deus que vê',
 endText:'Cansada de esperar, Sarai tentou um caminho humano para ter o filho. Veio briga, e Agar fugiu. Mas o Senhor viu a serva estrangeira no deserto e ouviu a sua aflição. O filho da promessa, porém, ainda não tinha nascido.',
 events:[['Sarai, sem filhos, dá Agar a Abrão','Gn 16:1-3'],['Agar concebe e despreza Sarai','Gn 16:4'],['Sarai aflige Agar, e ela foge','Gn 16:6'],['O Anjo do Senhor acha Agar junto à fonte','Gn 16:7'],['Agar chama o Senhor de Deus que vê','Gn 16:13'],['Nasce Ismael; Abrão tem 86 anos','Gn 16:15-16']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O filho da serva nasceu segundo a carne; o da livre, por promessa.','Gl 4:23'],['Nós, irmãos, somos filhos da promessa, como Isaque.','Gl 4:28']]},
 promessa:{t:'O filho da promessa não vem do arranjo humano, mas da palavra de Deus', ref:'Gn 16:2; Gl 4:23'},
 versiculo:{v:'porque o Senhor ouviu a tua aflição', ref:'Gn 16:11'},
 conversa:['Por que Sarai deu Agar a Abrão? (Gn 16:2)','Onde o Anjo do Senhor encontrou Agar, e o que disse a ela? (Gn 16:7-11)','Que nome Agar deu ao Senhor? Quando você precisa lembrar que Deus vê? (Gn 16:13)'],
 read:'Leiam Gênesis 16 e conversem: o que acontece quando tentamos apressar a promessa de Deus do nosso jeito?'});

/* ============ 8. A circuncisão ============ */
CAPS.push({...PAT, id:'circuncisao', num:8, title:'Novos nomes e o sinal da aliança', ref:'Gn 17',
 scenes:[
  {place:'Noventa e nove anos', ref:'Gn 17:1-8', bg:'ceu', cue:'alianca', hot:[{n:'nomes', x:120, y:300, label:'Abrão e Abraão'}, {n:'teu-deus', x:200, y:220, label:'Serei o teu Deus', tipo:'teo'}], beats:[
    {nar:'Quando Abrão tinha noventa e nove anos, o Senhor lhe apareceu e disse:', ref:'Gn 17:1'},
    {who:'O Senhor', t:'Eu sou o Deus Todo-Poderoso; anda na minha presença e sê perfeito. Farei a minha aliança entre mim e ti e te multiplicarei grandemente.', kid:'Eu sou o Deus Todo-Poderoso. Ande comigo e seja íntegro. Vou fazer uma aliança com você.', ref:'Gn 17:1-2'},
    {nar:'Abrão caiu sobre o seu rosto, e Deus falou com ele, dizendo:', ref:'Gn 17:3'},
    {who:'Deus', t:'Serás pai de uma multidão de nações. Não te chamarás mais Abrão, mas Abraão será o teu nome, porque te fiz pai de uma multidão de nações.', kid:'Seu nome não será mais Abrão. Será Abraão, porque você será pai de muitas nações.', ref:'Gn 17:4-5'},
    {who:'Deus', t:'Estabelecerei a minha aliança entre mim e ti e a tua descendência depois de ti, em suas gerações, por aliança perpétua, para ser o teu Deus e o Deus da tua descendência. E te darei toda a terra de Canaã em possessão perpétua.', kid:'A minha aliança é para sempre: eu serei o seu Deus e o Deus dos seus filhos. E darei a terra de Canaã a vocês.', ref:'Gn 17:7-8'},
    {game:'texto', q:'Por que Deus mudou o nome de Abrão para Abraão?', ops:['Porque o fez pai de uma multidão de nações','Porque Abrão pediu um nome novo','Porque ele saiu de Ur','Porque venceu os quatro reis'], ref:'Gn 17:5', tip:'O próprio versículo explica o nome.'},
    {explore:'Toque nos pontos para ler o registro e a nota.', minHot:2}
  ]},
  {place:'O sinal da aliança', ref:'Gn 17:9-14', bg:'manre', cue:'abraao', flags:{sarai:false, novos:true, velho:true}, hot:[{n:'oito-dias', x:290, y:300, label:'Oito dias'}, {n:'selo', x:120, y:260, label:'Selo da justiça', tipo:'teo'}], beats:[
    {who:'Deus', t:'Guardarás a minha aliança, tu e a tua descendência. Todo macho entre vós será circuncidado; isso será o sinal da aliança entre mim e vós.', kid:'O sinal da minha aliança será a circuncisão, em todos os meninos.', ref:'Gn 17:9-11'},
    {who:'Deus', t:'Com oito dias será circuncidado todo macho nas vossas gerações, o nascido em casa e o comprado. O incircunciso será cortado do seu povo: quebrou a minha aliança.', kid:'Os meninos receberão o sinal com oito dias de vida.', ref:'Gn 17:12-14'},
    {game:'texto', q:'Com quantos dias o menino devia receber o sinal da aliança?', ops:['Oito dias','Um ano','Trinta dias','Doze anos'], ref:'Gn 17:12', tip:'É o mesmo dia em que Jesus recebeu o nome (Lc 2:21).'},
    {explore:'Toque nos pontos para ler o registro e a nota.', minHot:2}
  ]},
  {place:'Sara e Isaque', ref:'Gn 17:15-22', bg:'manre', cue:'abraao', flags:{sarai:false, novos:true, velho:true}, hot:[{n:'riso', x:290, y:300, label:'O riso'}], beats:[
    {who:'Deus', t:'Quanto a Sarai, tua mulher, não lhe chamarás mais Sarai, mas Sara será o seu nome. Eu a abençoarei e te darei dela um filho; ela será mãe de nações, e reis de povos sairão dela.', kid:'Sarai agora se chamará Sara. Eu vou dar a você um filho dela.', ref:'Gn 17:15-16'},
    {nar:'Então Abraão caiu sobre o seu rosto e riu-se, e disse no seu coração: A um homem de cem anos há de nascer um filho? E Sara, de noventa anos, dará à luz?', kid:'Abraão riu e pensou: vou ter um filho com cem anos? E Sara, com noventa?', ref:'Gn 17:17'},
    {who:'Abraão', t:'Tomara que Ismael viva diante de ti!', ref:'Gn 17:18'},
    {who:'Deus', t:'Na verdade, Sara, tua mulher, te dará um filho, e chamarás o seu nome Isaque; e com ele estabelecerei a minha aliança, por aliança perpétua para a sua descendência depois dele.', kid:'Sara vai ter um filho, e ele se chamará Isaque. A minha aliança será com ele.', ref:'Gn 17:19'},
    {who:'Deus', t:'Quanto a Ismael, também te ouvi: eu o abençoarei, e ele gerará doze príncipes, e farei dele uma grande nação. Mas a minha aliança estabelecerei com Isaque, que Sara te dará neste tempo, no ano que vem.', kid:'Eu também vou abençoar Ismael. Mas a aliança será com Isaque, que vai nascer no ano que vem.', ref:'Gn 17:20-21'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'quem', ref:'Gn 17:5-19', ops:['Deus','Abraão','Sara','Ismael'], done:'Deus fala quase o capítulo inteiro; Abraão diz uma frase só. Sara e Ismael não falam aqui.', items:[
      {t:'Abraão será o teu nome.', who:'Deus', ref:'Gn 17:5'},
      {t:'Tomara que Ismael viva diante de ti!', who:'Abraão', ref:'Gn 17:18'},
      {t:'Chamarás o seu nome Isaque.', who:'Deus', ref:'Gn 17:19'}]}
  ]},
  {place:'Naquele mesmo dia', ref:'Gn 17:23-27', bg:'manre', cue:'abraao', flags:{sarai:false, agar:false, novos:true, velho:true}, hot:[], beats:[
    {nar:'Naquele mesmo dia, Abraão tomou seu filho Ismael e todos os nascidos e comprados da sua casa e os circuncidou, como Deus lhe tinha dito.', kid:'No mesmo dia, Abraão obedeceu: deu o sinal a Ismael e a todos os homens da casa.', ref:'Gn 17:23'},
    {nar:'Abraão tinha noventa e nove anos, e Ismael, treze.', ref:'Gn 17:24-25'},
    {game:'classificar', prompt:'O que Deus prometeu na aliança: descendência, terra, ou ser o seu Deus?', cats:['Descendência','Terra','Ser o seu Deus'], ref:'Gn 17:4-8', done:'Descendência, terra e, acima de tudo, o próprio Deus.', items:[
      {t:'Serás pai de uma multidão de nações', c:'Descendência', ref:'Gn 17:4', tip:'Fala de filhos e povos.'},
      {t:'Reis sairão de ti', c:'Descendência', ref:'Gn 17:6', tip:'Reis seriam filhos dele.'},
      {t:'Toda a terra de Canaã em possessão perpétua', c:'Terra', ref:'Gn 17:8', tip:'Fala de um lugar.'},
      {t:'Para ser o teu Deus e o Deus da tua descendência', c:'Ser o seu Deus', ref:'Gn 17:7', tip:'Fala de quem Deus será para eles.'}]},
    {game:'versiculo', v:'E recebeu o sinal da circuncisão, selo da justiça da fé', ref:'Rm 4:11'}
  ]},
  {place:'', ref:'', bg:'manre', cue:'tapete', flags:{sarai:false}, hot:[], beats:[{end:true}]}
 ],
 notes:{
  nomes:{tipo:'hist', t:'Abrão e Abraão', p:['O texto explica o nome novo: Abraão, porque Deus o fez pai de uma multidão de nações (Gn 17:5). Sarai também recebe o nome de Sara (Gn 17:15).','Daqui em diante, o texto só usa os nomes novos. Neemias 9:7 lembra: foi Deus quem lhe pôs o nome de Abraão.'], kid:'Abraão quer dizer pai de muitos povos. Foi Deus quem deu esse nome.', src:'Gn 17:5,15; Ne 9:7.'},
  'teu-deus':{tipo:'teo', t:'Serei o teu Deus', p:['O centro da aliança é uma frase: para ser o teu Deus e o Deus da tua descendência (Gn 17:7). Ela volta em toda a Bíblia: no Êxodo (Êx 6:7), na nova aliança de Jeremias (Jr 31:33) e no fim de Apocalipse, quando Deus habita com o seu povo (Ap 21:3).','Por isso a aliança com Abraão não é só terra e filhos: é Deus dando-se a si mesmo ao seu povo.'], kid:'A maior promessa é esta: Deus será o nosso Deus, e nós seremos o seu povo.', src:'Gn 17:7; Êx 6:7; Jr 31:33; Ap 21:3.'},
  'oito-dias':{tipo:'hist', t:'O oitavo dia', p:['A Lei de Moisés repete a regra: ao oitavo dia o menino será circuncidado (Lv 12:3). João Batista foi circuncidado ao oitavo dia (Lc 1:59), e Jesus também, quando recebeu o nome (Lc 2:21).'], kid:'Até Jesus recebeu esse sinal, com oito dias de vida (Lc 2:21).', src:'Gn 17:12; Lv 12:3; Lc 1:59; 2:21.'},
  selo:{tipo:'teo', t:'Sinal e selo', p:['Paulo nota a ordem: Abraão foi considerado justo pela fé em Gn 15:6, e só depois recebeu a circuncisão, em Gn 17. Por isso a circuncisão foi selo da justiça da fé que ele já tinha (Rm 4:9-11).','O próprio AT já falava de circuncidar o coração (Dt 10:16; 30:6), e Paulo diz que a verdadeira circuncisão é a do coração (Rm 2:28-29). Em Colossenses, ele liga a circuncisão feita por Cristo ao batismo (Cl 2:11-12).'], kid:'Primeiro Abraão creu; depois recebeu o sinal. O sinal não o salvou: mostrava a fé que ele já tinha.', src:'Gn 15:6; 17:10-11; Dt 10:16; 30:6; Rm 2:28-29; 4:9-12; Cl 2:11-12.'},
  riso:{tipo:'hist', t:'O riso', p:['Abraão riu ao ouvir que teria um filho (Gn 17:17). No capítulo seguinte, Sara também ri (Gn 18:12). E quando o menino nasce, Sara diz: Deus me fez rir (Gn 21:6).','O nome Isaque está ligado a rir. Deus escolheu um nome que lembraria para sempre o riso de quem achou a promessa impossível.'], kid:'Abraão e Sara riram, achando impossível. O filho se chamaria Isaque, nome ligado a rir.', src:'Gn 17:17,19; 18:12-15; 21:3,6.'}
 },
 endTitle:'O sinal da aliança',
 endText:'Aos 99 anos, Abrão recebe um nome novo, Abraão, e a aliança recebe um sinal. Sarai vira Sara, e Deus diz o nome do filho que ainda não nasceu: Isaque. No mesmo dia, Abraão obedece.',
 events:[['O Senhor aparece a Abrão, com 99 anos','Gn 17:1'],['Abrão passa a se chamar Abraão','Gn 17:5'],['Deus dá a circuncisão como sinal da aliança','Gn 17:10-11'],['Sarai passa a se chamar Sara','Gn 17:15'],['Deus anuncia o nascimento de Isaque','Gn 17:19'],['Abraão circuncida Ismael e os da sua casa','Gn 17:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Abraão recebeu o sinal da circuncisão como selo da justiça da fé.','Rm 4:11'],['A circuncisão é a do coração, no espírito.','Rm 2:29']]},
 promessa:{t:'Serei o teu Deus e o Deus da tua descendência, em aliança perpétua', ref:'Gn 17:7'},
 versiculo:{v:'E recebeu o sinal da circuncisão, selo da justiça da fé', ref:'Rm 4:11'},
 conversa:['Por que Deus mudou os nomes de Abrão e de Sarai? (Gn 17:5,15)','O que veio primeiro: a fé de Abraão ou o sinal? (Gn 15:6; Rm 4:10-11)','Qual é a maior promessa da aliança? (Gn 17:7)'],
 read:'Leiam Gênesis 17 e Romanos 4:9-12. Perguntem: por que Paulo dá tanta importância à ordem dos capítulos 15 e 17?'});
