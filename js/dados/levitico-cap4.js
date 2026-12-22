/* Levítico capítulo por capítulo, lote 4: Lv 18 – 25:22. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, ARAO = {id:'arao', nm:'Arão', r:'laE'};
const SAC = {id:'sacerdote', nm:'Sacerdote', r:'laB'};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Lv 18; 20 ===================== */
CAPS.push({...ERA, id:'lv-16', title:'Levítico 18 e 20: a santidade da família', ref:'Lv 18; 20',
 scenes:[
  {place:'Nem segundo o Egito, nem segundo Canaã', ref:'Lv 18:1-5', bg:'tendas', cue:'alianca', flags:{gente:[{...MOI, x:130},...HEB.map((h,i) => ({...h, x:210 + i*60}))]},
   hot:[{n:'nem-egito',x:300,y:240,label:'Fazendo-os o homem, viverá'}], beats:[
    {who:'O Senhor', t:'Não fareis segundo as obras da terra do Egito, em que habitastes, nem fareis segundo as obras da terra de Canaã, para a qual eu vos levo.', ref:'Lv 18:3'},
    {who:'O Senhor', t:'Portanto, os meus estatutos e os meus juízos guardareis; os quais, fazendo-os o homem, viverá por eles. Eu sou o Senhor.', ref:'Lv 18:5'},
    {game:'lacuna', w:'viverá', ops:['morrerá','sonhará']},
    {game:'texto', q:'Que costumes Israel não devia seguir?', ops:['Os do Egito e os de Canaã','Os de Abraão','Os de Moisés'], ref:'Lv 18:3', tip:'O povo de onde saíram e o povo para onde iam.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A família protegida', ref:'Lv 18:6-23', bg:'tendas', cue:'sonho', flags:{gente:[{id:'pai',nm:'Pai',k:'old',x:140},{id:'mae',nm:'Mãe',k:'woman',r:'laE',x:200},{id:'menino',nm:'Filho',k:'man',s:.75,b:false,x:260}]},
   hot:[{n:'familia',x:300,y:240,label:'Limites dentro da casa'},{n:'moloque',x:100,y:300,label:'Moloque'}], beats:[
    {nar:'Deus estabeleceu limites claros para o casamento e a intimidade, protegendo os pais, os filhos e os parentes próximos dentro de casa.', ref:'Lv 18:6-20'},
    {who:'O Senhor', t:'E da tua semente não darás para a fazer passar pelo fogo perante Moloque; e não profanarás o nome do teu Deus. Eu sou o Senhor.', ref:'Lv 18:21'},
    {game:'lacuna', w:'Moloque', ops:['Faraó','Jetro']},
    {game:'texto', q:'O que os povos de Canaã faziam diante de Moloque?', ops:['Ofereciam os filhos no fogo','Plantavam vinhas','Construíam cidades'], ref:'Lv 18:21; 20:2', tip:'O pior dos costumes de Canaã.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'Separei-vos para serdes meus', ref:'Lv 18:24-30; 20:7-26', bg:'tendas', cue:'abraao', flags:{gente:[{...MOI, x:130},...HEB.map((h,i) => ({...h, x:210 + i*60}))]},
   hot:[{n:'separados',x:300,y:240,label:'Para que a terra vos não vomite'}], beats:[
    {nar:'Com todas essas coisas se contaminaram as nações; e a terra vomitou os seus moradores. Guardai os meus estatutos, para que a terra vos não vomite a vós também.', ref:'Lv 18:24-28'},
    {who:'O Senhor', t:'E ser-me-eis santos, porque eu, o Senhor, sou santo e separei-vos dos povos, para serdes meus.', ref:'Lv 20:26'},
    {game:'lacuna', w:'meus', ops:['livres','ricos']},
    {game:'classificar', prompt:'O que cada parte ensina?', cats:['Não imitar','Ser de Deus'], ref:'Lv 18; 20', done:'Deus separa o seu povo dos costumes que destroem para que seja dele, e para que a família seja um lugar seguro.', items:[
      {t:'Não fareis segundo as obras do Egito', c:'Não imitar', ref:'Lv 18:3'},
      {t:'Não dar os filhos a Moloque', c:'Não imitar', ref:'Lv 18:21'},
      {t:'Santificai-vos e sede santos', c:'Ser de Deus', ref:'Lv 20:7'},
      {t:'Separei-vos dos povos para serdes meus', c:'Ser de Deus', ref:'Lv 20:26'}]},
    {game:'ordem', prompt:'Ponha o ensino em ordem.', items:['Não seguir o Egito nem Canaã','Guardar os estatutos e viver por eles','Limites dentro da família','Nada de Moloque','A terra vomitou as nações','Sede santos, porque eu sou santo'], ref:'Lv 18; 20', done:'De um povo que saiu de um lugar corrompido para outro, Deus quis formar uma família santa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E ser-me-eis santos, porque eu, o Senhor, sou santo', ref:'Lv 20:26'}
  ]}
 ],
 notes:{
  'nem-egito':{tipo:'teo', t:'Fazendo-os o homem, viverá', p:['Israel tinha saído do Egito e entraria em Canaã. Deus disse: nem um, nem outro; fareis conforme os meus juízos (Lv 18:3-4). A identidade do povo não viria da cultura ao redor, mas da palavra de Deus.','"Fazendo-os o homem, viverá por eles" (Lv 18:5): a lei mostra o caminho da vida. Paulo cita esse versículo para mostrar que ninguém consegue ser justificado guardando tudo, e que Cristo nos resgatou da maldição da lei (Gl 3:10-13; Rm 10:5).'], src:'Lv 18:1-5; Ez 20:11; Rm 10:5; 12:2; Gl 3:10-13.'},
  familia:{tipo:'teo', t:'Limites dentro da casa', p:['Levítico 18 lista uniões proibidas entre parentes próximos e outras práticas dos cananeus (Lv 18:6-23). Matthew Henry diz que a aderência constante às ordenanças de Deus é a melhor proteção contra os pecados graves, e que só a graça de Deus nos guarda.','Essas leis protegiam os mais fracos dentro de casa: filhos, filhas, enteadas, viúvas. Paulo ensina que o corpo é para o Senhor, e manda: fugi da prostituição (1Co 6:13-20). E chama o casamento de figura de Cristo e da igreja (Ef 5:31-32).'], src:'Lv 18:6-23; 20:10-21; 1Co 5:1; 6:13-20; Ef 5:25-33; Matthew Henry, Comentário sobre Levítico 18.'},
  moloque:{tipo:'hist', t:'Moloque', p:['Moloque era um deus adorado com o sacrifício de crianças, queimadas no fogo (Lv 18:21; 20:2-5). Deus ordenou a pena mais dura para quem fizesse isso e chamou de abominação.','Mesmo assim, séculos depois, reis de Judá como Acaz e Manassés fizeram passar os filhos pelo fogo no vale de Hinom (2Rs 16:3; 21:6). Jeremias diz que isso nunca subiu ao coração de Deus (Jr 7:31). O nome desse vale, Geena, virou a palavra de Jesus para o inferno.'], src:'Lv 18:21; 20:1-5; 2Rs 16:3; 21:6; 23:10; Jr 7:31; Mt 5:22.'},
  separados:{tipo:'teo', t:'Para que a terra vos não vomite', p:['Deus diz que as nações de Canaã contaminaram a terra, e a terra as "vomitou" (Lv 18:24-25). Se Israel fizesse o mesmo, seria vomitado também (Lv 18:28). E foi o que aconteceu no exílio (2Rs 17:7-23).','Levítico 20 repete os mandamentos e dá o motivo: separei-vos dos povos, para serdes meus (Lv 20:26). A santidade não é só evitar o mal; é pertencer a Deus. Pedro aplica à igreja: povo adquirido (1Pe 2:9).'], src:'Lv 18:24-30; 20:7-8,22-26; 2Rs 17:7-23; 1Pe 2:9.'}
 },
 endTitle:'Separados para serem de Deus', endText:'Deus disse a Israel: não imitem os costumes do Egito, de onde saíram, nem os de Canaã, para onde vão. Guardem os meus estatutos e vivam por eles. Deu limites claros para proteger a família e proibiu oferecer filhos a Moloque. As nações contaminaram a terra, e a terra as vomitou. Por isso: sede santos, porque eu sou santo, e vos separei dos povos para serdes meus.',
 events:[['Nem o Egito, nem Canaã','Lv 18:3'],['Fazendo-os, viverá','Lv 18:5'],['Limites dentro da família','Lv 18:6'],['Nada de Moloque','Lv 18:21'],['A terra vomitou as nações','Lv 18:25'],['Separei-vos para serdes meus','Lv 20:26']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E não vos conformeis com este mundo, mas transformai-vos pela renovação do vosso entendimento.','Rm 12:2'],['Fugi da prostituição... o vosso corpo é o templo do Espírito Santo.','1Co 6:18-19'],['Vós sois a geração eleita... o povo adquirido.','1Pe 2:9']]},
 promessa:{t:'Deus separa o seu povo para ser dele', ref:'Lv 20:26; 1Pe 2:9'},
 versiculo:{v:'E ser-me-eis santos, porque eu, o Senhor, sou santo', ref:'Lv 20:26'},
 conversa:['Que costumes Israel não devia imitar? (Lv 18:3)','O que os cananeus faziam diante de Moloque? (Lv 18:21)','Por que Deus separou Israel dos povos? (Lv 20:26)'],
 read:'Leiam Levítico 18:1-5 e Romanos 12:1-2. Perguntem: como não se conformar com este mundo?',
 estudo:{
  leitura:'Levítico 18:1-5,24-30; 20:7-8,22-26; Romanos 12:1-2; 1 Coríntios 6:12-20; 1 Pedro 2:9-12',
  interpretar:[
   {q:'Por que Deus mencionou o Egito e Canaã ao mesmo tempo?',
    ops:['Porque Israel devia ser diferente tanto do lugar de onde saiu quanto do lugar para onde ia','Porque Israel devia escolher qual dos dois povos seguiria nas festas e nos casamentos','Porque o Egito e Canaã tinham as mesmas leis e o Senhor as aprovava em parte'],
    com:'Não fareis segundo as obras do Egito... nem de Canaã (Lv 18:3). O povo de Deus não pega a sua moral da cultura do passado nem da cultura ao redor, mas da palavra de Deus.', refs:'Lv 18:3-5; Rm 12:2'},
   {q:'Por que as leis da família eram tão sérias?',
    com:'Porque a família é o primeiro lugar de proteção, e o pecado ali destrói os mais fracos. E porque o casamento é figura da aliança entre Deus e o seu povo (Ef 5:31-32).', refs:'Lv 18:6-20; Ef 5:25-33; 1Ts 4:3-7'},
   {q:'O que é ser "santo" segundo Levítico 20:26?',
    ops:['Ser separado por Deus para ser dele','Ser perfeito desde o nascimento','Ser mais forte que os outros povos'],
    com:'Separei-vos dos povos, para serdes meus (Lv 20:26). Santidade começa com pertencer a Deus, e por isso viver diferente.', refs:'Lv 20:26; 1Pe 1:15-16; 2:9'}
  ],
  comparar:{t:'não se conformar', passagens:[
    {ref:'Lv 18:3', t:'Não fareis segundo as obras da terra do Egito... nem segundo as obras da terra de Canaã.'},
    {ref:'Rm 12:2', t:'Não vos conformeis com este mundo.'},
    {ref:'1Pe 2:11', t:'Rogo-vos, como a peregrinos e forasteiros, que vos abstenhais das concupiscências carnais.'}],
   q:'O que essas passagens mostram?',
   com:'Israel e a igreja receberam o mesmo chamado: viver de modo diferente do mundo ao redor, porque pertencem a Deus.'},
  cristo:'Deus separou Israel das nações para que fosse dele, mas o povo seguiu os costumes de Canaã e foi para o exílio. Cristo nos resgatou da maldição da lei (Gl 3:13) e nos tornou povo adquirido, separado para Deus (1Pe 2:9). O nosso corpo agora é templo do Espírito, comprado por bom preço (1Co 6:19-20).',
  aplicar:['Que costume da cultura ao redor você tem imitado sem perceber? Leve isso a Deus.','Ore pela sua família, para que seja um lugar seguro e santo.']
 }});

/* ===================== Lv 19 ===================== */
CAPS.push({...ERA, id:'lv-17', title:'Levítico 19: amarás o teu próximo como a ti mesmo', ref:'Lv 19',
 scenes:[
  {place:'Santos sereis', ref:'Lv 19:1-8', bg:'tendas', cue:'alianca', flags:{gente:[{...MOI, x:130},{id:'pai',nm:'Pai',k:'old',x:210},{id:'mae',nm:'Mãe',k:'woman',r:'laE',x:270}]},
   hot:[{n:'santos-sereis',x:300,y:240,label:'Santidade na vida diária'}], beats:[
    {who:'O Senhor', t:'Fala a toda a congregação dos filhos de Israel e dize-lhes: Santos sereis, porque eu, o Senhor, vosso Deus, sou santo.', ref:'Lv 19:2'},
    {who:'O Senhor', t:'Cada um temerá a sua mãe e a seu pai e guardará os meus sábados. Eu sou o Senhor, vosso Deus.', ref:'Lv 19:3'},
    {game:'lacuna', w:'sábados', ops:['tesouros','rebanhos']},
    {game:'texto', q:'Qual é o primeiro mandamento depois de "santos sereis"?', ops:['Temer pai e mãe e guardar os sábados','Fazer guerra contra Canaã','Construir um altar'], ref:'Lv 19:3', tip:'A santidade começa em casa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O canto do teu campo', ref:'Lv 19:9-18', bg:'cevada', cue:'abraao', flags:{gente:[{id:'mulher',nm:'Respigadora',k:'woman',r:'laE',x:130},{id:'jornaleiro',nm:'Jornaleiro',r:'laD',x:220},{id:'dono',nm:'Dono do campo',k:'old',x:300}]},
   hot:[{n:'respigar',x:130,y:300,label:'Para o pobre e o estrangeiro'},{n:'proximo',x:300,y:220,label:'Como a ti mesmo'}], beats:[
    {who:'O Senhor', t:'Quando também segardes a sega da vossa terra, o canto do teu campo não segarás totalmente, nem as espigas caídas colherás da tua sega; deixá-los-ás ao pobre e ao estrangeiro.', ref:'Lv 19:9-10'},
    {game:'lacuna', w:'pobre', ops:['rei','soldado']},
    {nar:'Não furtareis, nem mentireis. A paga do jornaleiro não ficará contigo até pela manhã. Não amaldiçoarás ao surdo, nem porás tropeço diante do cego.', ref:'Lv 19:11-14'},
    {who:'O Senhor', t:'Não te vingarás, nem guardarás ira contra os filhos do teu povo; mas amarás o teu próximo como a ti mesmo. Eu sou o Senhor.', ref:'Lv 19:18'},
    {game:'texto', q:'O que o dono do campo devia deixar na colheita?', ops:['O canto do campo e as espigas caídas','Nada, tudo era dele','Só as piores espigas, para os animais'], ref:'Lv 19:9-10', tip:'Foi assim que Rute colheu no campo de Boaz.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'Amá-lo-ás como a ti mesmo', ref:'Lv 19:32-37', bg:'tendas', cue:'alianca', flags:{gente:[{id:'velho',nm:'Ancião',k:'old',r:'laC',x:130},{id:'estrangeiro',nm:'Estrangeiro',k:'egy',x:210},{...MOI, x:290}]},
   hot:[{n:'estrangeiro',x:200,y:240,label:'Estrangeiros fostes'}], beats:[
    {who:'O Senhor', t:'Diante das cãs te levantarás, e honrarás a face do velho, e terás temor do teu Deus. Eu sou o Senhor.', ref:'Lv 19:32'},
    {who:'O Senhor', t:'Como um natural entre vós será o estrangeiro que peregrina convosco; amá-lo-ás como a ti mesmo, pois estrangeiros fostes na terra do Egito.', ref:'Lv 19:34'},
    {game:'lacuna', w:'estrangeiro', ops:['inimigo','sacerdote']},
    {game:'classificar', prompt:'Quem cada lei protege?', cats:['O pobre','O fraco','O estrangeiro','O idoso'], ref:'Lv 19', done:'A santidade de Levítico 19 tem nome e rosto: o pobre, o surdo, o cego, o jornaleiro, o estrangeiro e o velho.', items:[
      {t:'Deixar as espigas caídas', c:'O pobre', ref:'Lv 19:10'},
      {t:'Não pôr tropeço diante do cego', c:'O fraco', ref:'Lv 19:14'},
      {t:'Amá-lo como a ti mesmo, pois fostes estrangeiros', c:'O estrangeiro', ref:'Lv 19:34'},
      {t:'Levantar-se diante das cãs', c:'O idoso', ref:'Lv 19:32'}]},
    {game:'ordem', prompt:'Ponha os mandamentos na ordem do capítulo.', items:['Santos sereis','Temer pai e mãe','Deixar o canto do campo','Pagar o jornaleiro no mesmo dia','Amar o próximo como a si mesmo','Honrar o velho','Amar o estrangeiro','Balanças justas'], ref:'Lv 19', done:'Da casa ao campo, do tribunal ao mercado: a santidade alcança a vida inteira.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Amarás o teu próximo como a ti mesmo. Eu sou o Senhor', ref:'Lv 19:18'}
  ]}
 ],
 notes:{
  'santos-sereis':{tipo:'teo', t:'Santidade na vida diária', p:['Levítico 19 começa com "santos sereis, porque eu sou santo" (Lv 19:2) e depois fala de coisas do dia a dia: pais, sábado, colheita, salário, justiça, idosos, estrangeiros, balanças. Para Deus, santidade não é só culto; é o jeito de viver com os outros.','O refrão "eu sou o Senhor" aparece mais de quinze vezes no capítulo. Cada mandamento é motivado pelo caráter de Deus. Muitos dos Dez Mandamentos reaparecem aqui, aplicados à vida comum.'], src:'Lv 19:1-8; Êx 20:1-17; Mt 5:48; 1Pe 1:15-16.'},
  respigar:{tipo:'hist', t:'Para o pobre e o estrangeiro', p:['Na colheita, o dono não devia ceifar os cantos do campo, nem recolher as espigas caídas, nem rebuscar a vinha: isso ficava para o pobre e o estrangeiro (Lv 19:9-10). Matthew Henry resume: deviam deixar as sobras da colheita e da vindima para os pobres.','Foi essa lei que sustentou Rute, a moabita viúva, no campo de Boaz (Rt 2:2-3). A generosidade não era só caridade; era obediência. E o salário do trabalhador devia ser pago no mesmo dia (Lv 19:13; Tg 5:4).'], src:'Lv 19:9-14; 23:22; Dt 24:19-22; Rt 2:1-17; Tg 5:4; Matthew Henry, Comentário sobre Levítico 19.'},
  proximo:{tipo:'teo', t:'Como a ti mesmo', p:['"Amarás o teu próximo como a ti mesmo" (Lv 19:18) está no meio de Levítico, junto com: não odiarás o teu irmão no coração, não te vingarás, não guardarás rancor (Lv 19:17-18). Henry diz que muitas vezes temos de negar a nós mesmos pelo bem do próximo.','Jesus chamou este de o segundo grande mandamento, semelhante ao primeiro (Mt 22:39). E com a parábola do bom samaritano mostrou que o próximo é qualquer um que precise de nós (Lc 10:29-37). Paulo diz que esse amor é o cumprimento da lei (Rm 13:9-10).'], src:'Lv 19:17-18; Mt 22:37-40; Lc 10:25-37; Rm 13:8-10; Gl 5:14; Tg 2:8; Matthew Henry, Comentário sobre Levítico 19.'},
  estrangeiro:{tipo:'teo', t:'Estrangeiros fostes', p:['O estrangeiro devia ser tratado como natural da terra e amado como a si mesmo, porque Israel também tinha sido estrangeiro no Egito (Lv 19:33-34). Henry escreve que os estrangeiros, as viúvas e os órfãos estão sob o cuidado especial de Deus.','O capítulo inclui o respeito aos idosos: levanta-te diante das cãs (Lv 19:32), e a honestidade no comércio: balanças justas, pesos justos (Lv 19:35-36). Amar o próximo inclui não enganá-lo no preço.'], src:'Lv 19:32-37; Dt 10:18-19; Pv 11:1; Mt 25:35; Hb 13:2; Matthew Henry, Comentário sobre Levítico 19.'}
 },
 endTitle:'Amarás o teu próximo', endText:'Deus disse a todo o povo: santos sereis, porque eu sou santo. E mostrou como: honrar pai e mãe, guardar os sábados, deixar os cantos do campo e as espigas caídas para o pobre e o estrangeiro, pagar o trabalhador no mesmo dia, não pôr tropeço diante do cego, não se vingar, amar o próximo como a si mesmo, honrar o idoso, amar o estrangeiro e usar balanças justas.',
 events:[['Santos sereis','Lv 19:2'],['Temer pai e mãe','Lv 19:3'],['O canto do campo para o pobre','Lv 19:9-10'],['Amarás o teu próximo','Lv 19:18'],['Honrar o velho','Lv 19:32'],['Amar o estrangeiro','Lv 19:34']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E o segundo, semelhante a este, é: Amarás o teu próximo como a ti mesmo.','Mt 22:39'],['Toda a lei se cumpre numa só palavra, nesta: Amarás ao teu próximo como a ti mesmo.','Gl 5:14'],['Qual, pois, destes três te parece que foi o próximo daquele que caiu nas mãos dos salteadores?','Lc 10:36']]},
 promessa:{t:'O Deus santo forma um povo que ama', ref:'Lv 19:2,18; 1Jo 4:19'},
 versiculo:{v:'Amarás o teu próximo como a ti mesmo. Eu sou o Senhor', ref:'Lv 19:18'},
 conversa:['Com que palavras Levítico 19 começa? (Lv 19:2)','O que o dono do campo devia deixar? (Lv 19:9-10)','Por que Israel devia amar o estrangeiro? (Lv 19:34)'],
 read:'Leiam Levítico 19:9-18 e Lucas 10:25-37. Perguntem: quem é o meu próximo?',
 estudo:{
  leitura:'Levítico 19; Rute 2:1-17; Mateus 22:34-40; Lucas 10:25-37; Romanos 13:8-10; Tiago 2:8',
  interpretar:[
   {q:'Por que um capítulo sobre santidade fala de colheita, salário e balanças?',
    ops:['Porque a santidade de Deus alcança toda a vida, não só o culto','Porque os levitas também eram agricultores e comerciantes','Porque foram juntadas ali leis que não têm ligação entre si'],
    com:'Santos sereis (Lv 19:2) é seguido de leis sobre família, trabalho, justiça e comércio. A santidade se vê no jeito de tratar as pessoas.', refs:'Lv 19:2,9-15,35-36; Tg 1:27'},
   {q:'Como a lei da respiga ajudou Rute?',
    com:'Rute, viúva e estrangeira, pôde colher espigas no campo de Boaz porque a lei mandava deixá-las para o pobre e o estrangeiro (Lv 19:9-10; Rt 2:2-3). Por essa porta, ela entrou na linhagem de Davi e de Jesus.', refs:'Lv 19:9-10; Rt 2:2-17; Mt 1:5'},
   {q:'Quem é o "próximo", segundo Jesus?',
    ops:['Qualquer pessoa que precise de mim, até o estrangeiro e o inimigo','Qualquer pessoa da minha família e da minha cidade natal','Qualquer judeu que guarde a lei e frequente a sinagoga'],
    com:'Na parábola do bom samaritano, o próximo foi um estrangeiro que teve misericórdia (Lc 10:36-37). Levítico 19:34 já mandava amar o estrangeiro como a si mesmo.', refs:'Lv 19:18,34; Lc 10:29-37'}
  ],
  comparar:{t:'o próximo', passagens:[
    {ref:'Lv 19:18', t:'Amarás o teu próximo como a ti mesmo.'},
    {ref:'Mt 22:39', t:'E o segundo, semelhante a este, é: Amarás o teu próximo como a ti mesmo.'},
    {ref:'Rm 13:10', t:'O amor não faz mal ao próximo; de sorte que o cumprimento da lei é o amor.'}],
   q:'O que essas passagens mostram?',
   com:'O mandamento escondido no meio de Levítico se tornou, na boca de Jesus, o resumo de toda a lei ao lado do amor a Deus.'},
  cristo:'Levítico 19 resume o amor ao próximo: o pobre, o surdo, o cego, o estrangeiro e o idoso. Jesus o chamou de segundo grande mandamento (Mt 22:39) e o viveu por inteiro: tocou os excluídos, alimentou os pobres e deu a vida pelos inimigos (Rm 5:8). O seu amor é o modelo e a força para amarmos: amai-vos uns aos outros, como eu vos amei (Jo 13:34).',
  aplicar:['Que "canto do campo" você pode deixar para alguém necessitado esta semana: tempo, dinheiro, comida?','Há alguém de quem você guarda rancor (Lv 19:18)? Peça a Deus para liberar perdão.']
 }});

/* ===================== Lv 21–22 ===================== */
CAPS.push({...ERA, id:'lv-18', title:'Levítico 21–22: a santidade dos sacerdotes', ref:'Lv 21–22',
 scenes:[
  {place:'Santos serão a seu Deus', ref:'Lv 21:1-15', bg:'tabernaculo', cue:'alianca', flags:{gente:[{...MOI, x:130},{...ARAO, x:200},{...SAC, x:270}]},
   hot:[{n:'santos-sacerdotes',x:300,y:240,label:'O pão do seu Deus'}], beats:[
    {who:'O Senhor', t:'Santos serão a seu Deus e não profanarão o nome do seu Deus, porque oferecem as ofertas queimadas do Senhor, o pão do seu Deus; portanto, santos serão.', ref:'Lv 21:6'},
    {game:'lacuna', w:'pão', ops:['ouro','vinho']},
    {nar:'O sumo sacerdote, sobre cuja cabeça foi derramado o azeite da unção, não descobriria a cabeça nem rasgaria as vestes em luto, nem sairia do santuário.', ref:'Lv 21:10-12'},
    {game:'texto', q:'Por que os sacerdotes deviam ser santos?', ops:['Porque ofereciam as ofertas do Senhor','Porque eram ricos','Porque eram mais velhos'], ref:'Lv 21:6', tip:'Quanto mais perto, mais responsabilidade.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ninguém com defeito chegará', ref:'Lv 21:16-24', bg:'tabernaculo', cue:'sonho', flags:{gente:[{...ARAO, x:150},{id:'filho-arao',nm:'Filho de Arão',r:'laB',x:250}]},
   hot:[{n:'defeito',x:250,y:240,label:'Comerá do pão do seu Deus'}], beats:[
    {nar:'Nenhum descendente de Arão que tivesse algum defeito no corpo se chegaria para oferecer as ofertas queimadas do Senhor.', ref:'Lv 21:17-21'},
    {who:'O Senhor', t:'Ele comerá do pão do seu Deus, tanto do santíssimo como do santo.', ref:'Lv 21:22'},
    {game:'lacuna', w:'comerá', ops:['jejuará','sairá']},
    {game:'texto', q:'O sacerdote com defeito físico perdia o seu sustento?', ops:['Não; continuava comendo do pão de Deus','Sim, era expulso','Sim, e não podia entrar no arraial'], ref:'Lv 21:22', tip:'Não oferecia, mas era sustentado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Sem defeito, para que seja aceito', ref:'Lv 22:17-33', bg:'tabernaculo', cue:'abraao', flags:{fogo:true, ovelhas:true, gente:[{id:'hebreus',nm:'Israelita',r:'laC',x:150},{...SAC, x:250}]},
   hot:[{n:'sem-defeito',x:200,y:250,label:'O melhor para Deus'}], beats:[
    {who:'O Senhor', t:'Nenhuma coisa em que haja defeito oferecereis, porque não seria aceita a vosso favor.', ref:'Lv 22:20'},
    {game:'lacuna', w:'defeito', ops:['nome','dono']},
    {who:'O Senhor', t:'E não profanareis o meu santo nome, para que eu seja santificado no meio dos filhos de Israel. Eu sou o Senhor que vos santifico.', ref:'Lv 22:32'},
    {game:'classificar', prompt:'O que era aceito no altar?', cats:['Aceito','Não aceito'], ref:'Lv 22:18-25', done:'Deus não aceitava sobras. O sacrifício devia ser perfeito, porque apontava para o Cordeiro sem defeito.', items:[
      {t:'Um macho sem mancha', c:'Aceito', ref:'Lv 22:19'},
      {t:'Um animal cego ou quebrado', c:'Não aceito', ref:'Lv 22:22'},
      {t:'Um animal com ferida', c:'Não aceito', ref:'Lv 22:22'},
      {t:'Um cordeiro perfeito para ação de graças', c:'Aceito', ref:'Lv 22:21,29'}]},
    {game:'ordem', prompt:'Ponha os temas em ordem.', items:['Os sacerdotes devem ser santos','O sumo sacerdote não sai do santuário','O sacerdote com defeito não oferece, mas come','Cuidado ao comer as coisas santas','Nenhuma oferta com defeito','Eu sou o Senhor que vos santifico'], ref:'Lv 21–22', done:'Sacerdotes santos, ofertas perfeitas, e um Deus que santifica.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eu sou o Senhor que vos santifico', ref:'Lv 22:32'}
  ]}
 ],
 notes:{
  'santos-sacerdotes':{tipo:'teo', t:'O pão do seu Deus', p:['Os sacerdotes ofereciam "o pão do seu Deus" (Lv 21:6), as ofertas do altar. Por isso tinham regras mais estritas no luto, no casamento e no comportamento da família (Lv 21:1-9). O sumo sacerdote, ainda mais: não podia nem sair do santuário para o enterro dos pais (Lv 21:10-12).','Quanto mais perto de Deus, maior a responsabilidade (Lv 10:3). Tiago avisa: meus irmãos, muitos de vós não sejam mestres, sabendo que receberemos mais duro juízo (Tg 3:1).'], src:'Lv 10:3; 21:1-15; Ez 44:15-27; 1Tm 3:1-7; Tg 3:1.'},
  defeito:{tipo:'teo', t:'Comerá do pão do seu Deus', p:['O descendente de Arão com algum defeito físico não podia oferecer no altar (Lv 21:17-21), assim como os animais com defeito não podiam ser oferecidos. O culto era uma figura da perfeição de Deus.','Mas ele não era rejeitado: comia do pão do seu Deus, do santíssimo e do santo (Lv 21:22). Matthew Henry observa que muitas almas sãs e belas moram em corpos fracos e deformados. Jesus curou cegos, coxos e aleijados e os recebeu à sua mesa (Lc 14:13,21).'], src:'Lv 21:16-24; 2Sm 9:13; Lc 14:13,21; Matthew Henry, Comentário sobre Levítico 21.'},
  'sem-defeito':{tipo:'teo', t:'O melhor para Deus', p:['O animal oferecido devia ser sem defeito para ser aceito (Lv 22:19-21). Séculos depois, Malaquias denunciou os sacerdotes que ofereciam animais cegos, coxos e doentes: oferece-o, pois, ao teu príncipe; terá ele agrado em ti? (Ml 1:8).','Henry diz que Cristo, sem mancha e separado dos pecadores, exerceu o seu ofício sacerdotal na terra. Pedro: fostes resgatados com o precioso sangue de Cristo, como de um cordeiro imaculado e incontaminado (1Pe 1:19). E o capítulo termina: eu sou o Senhor que vos santifico (Lv 22:32).'], src:'Lv 22:17-33; Ml 1:6-14; Hb 7:26; 1Pe 1:18-19; Matthew Henry, Comentário sobre Levítico 21.'}
 },
 endTitle:'O Senhor que vos santifica', endText:'Os sacerdotes ofereciam o pão do seu Deus, por isso deviam ser santos, com regras mais estritas no luto e no casamento. O sumo sacerdote não podia sair do santuário. Quem tivesse defeito físico não oferecia no altar, mas comia do pão de Deus. Nenhuma oferta com defeito seria aceita. E Deus lembrou: eu sou o Senhor que vos santifico.',
 events:[['Santos serão a seu Deus','Lv 21:6'],['O sumo sacerdote não sai do santuário','Lv 21:12'],['Com defeito não oferece','Lv 21:17'],['Mas come do pão de Deus','Lv 21:22'],['Nenhuma oferta com defeito','Lv 22:20'],['Eu sou o Senhor que vos santifico','Lv 22:32']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque nos convinha tal sumo sacerdote, santo, inocente, imaculado, separado dos pecadores.','Hb 7:26'],['Como de um cordeiro imaculado e incontaminado.','1Pe 1:19'],['Vai pelas ruas e bairros da cidade e traze aqui os pobres, e aleijados, e mancos, e cegos.','Lc 14:21']]},
 promessa:{t:'Deus mesmo santifica o seu povo', ref:'Lv 22:32; 1Ts 5:23-24'},
 versiculo:{v:'Eu sou o Senhor que vos santifico', ref:'Lv 22:32'},
 conversa:['Por que os sacerdotes deviam ser santos? (Lv 21:6)','O sacerdote com defeito perdia o seu sustento? (Lv 21:22)','Que oferta não era aceita? (Lv 22:20)'],
 read:'Leiam Levítico 22:17-25 e Malaquias 1:6-8. Perguntem: estamos dando a Deus o melhor?',
 estudo:{
  leitura:'Levítico 21–22; Malaquias 1:6-14; Lucas 14:12-24; Hebreus 7:23-28; 1 Pedro 1:18-19',
  interpretar:[
   {q:'Por que os sacerdotes tinham regras mais estritas?',
    ops:['Porque serviam mais perto de Deus','Porque eram mais importantes que o povo','Porque tinham mais dinheiro'],
    com:'Oferecem as ofertas queimadas do Senhor, o pão do seu Deus; portanto, santos serão (Lv 21:6). Quem serve perto de Deus carrega mais responsabilidade (Tg 3:1).', refs:'Lv 21:6; 10:3; Tg 3:1'},
   {q:'O que a regra do sacerdote com defeito ensina?',
    com:'O culto mostrava a perfeição exigida para se aproximar de Deus. Mas a pessoa com defeito não era excluída da família sacerdotal: comia do pão santo (Lv 21:22). Deus separa o símbolo da pessoa. Cristo, perfeito, recebe à sua mesa os fracos.', refs:'Lv 21:17-23; Lc 14:13,21'},
   {q:'Por que as ofertas tinham de ser sem defeito?',
    ops:['Porque Deus merece o melhor, e elas apontavam para o Cordeiro perfeito','Porque um animal com defeito passaria doença aos sacerdotes no altar','Porque os animais perfeitos davam mais carne para a festa do povo'],
    com:'Nenhuma coisa em que haja defeito oferecereis (Lv 22:20). Malaquias denunciou ofertas de sobra (Ml 1:8). E Cristo é o Cordeiro imaculado (1Pe 1:19).', refs:'Lv 22:20; Ml 1:8; 1Pe 1:19'}
  ],
  comparar:{t:'sem defeito', passagens:[
    {ref:'Lv 22:20', t:'Nenhuma coisa em que haja defeito oferecereis, porque não seria aceita a vosso favor.'},
    {ref:'Ml 1:8', t:'Quando ofereceis o coxo ou o enfermo, isso não é mau?'},
    {ref:'1Pe 1:19', t:'Com o precioso sangue de Cristo, como de um cordeiro imaculado e incontaminado.'}],
   q:'O que essas passagens mostram?',
   com:'Deus pediu o melhor, o povo deu sobras, e Deus mesmo deu o Cordeiro perfeito.'},
  cristo:'Os sacerdotes deviam ser santos, e as ofertas, sem defeito. Nenhum sacerdote humano foi perfeito. Jesus é o Sumo Sacerdote santo, inocente e imaculado (Hb 7:26), e também a oferta sem defeito (1Pe 1:19). E ele, que é perfeito, chama à sua mesa os pobres, os aleijados e os cegos (Lc 14:21), e diz: eu sou o Senhor que vos santifico.',
  aplicar:['Você tem dado a Deus o melhor do seu tempo e dos seus dons, ou as sobras?','Quem tem alguma limitação física perto de você? Como você pode honrá-lo e incluí-lo?']
 }});

/* ===================== Lv 24 ===================== */
CAPS.push({...ERA, id:'lv-19', title:'Levítico 24: o castiçal, os pães e a blasfêmia', ref:'Lv 24',
 scenes:[
  {place:'As lâmpadas continuamente', ref:'Lv 24:1-4', bg:'santuario', cue:'alianca', flags:{candelabro:true, candX:250, oleo:true, oleoX:120, gente:[{...ARAO, x:180}]},
   hot:[{n:'luz',x:280,y:240,label:'Azeite puro, batido'}], beats:[
    {who:'O Senhor', t:'Ordena aos filhos de Israel que te tragam azeite de oliveira, puro, batido, para a luminária, para acender as lâmpadas continuamente.', ref:'Lv 24:2'},
    {game:'lacuna', w:'continuamente', ops:['raramente','amanhã']},
    {game:'texto', q:'Quem trazia o azeite para as lâmpadas?', ops:['Os filhos de Israel','Só os sacerdotes','Os egípcios'], ref:'Lv 24:2', tip:'O povo inteiro mantinha a luz acesa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Doze pães cada sábado', ref:'Lv 24:5-9', bg:'santuario', cue:'sonho', flags:{mesa:true, mesaX:200, gente:[{...SAC, x:300}]},
   hot:[{n:'doze-paes',x:200,y:300,label:'Concerto perpétuo'}], beats:[
    {nar:'Tomarás flor de farinha e dela cozerás doze bolos, e os porás em duas fileiras, seis em cada fileira, sobre a mesa pura, perante o Senhor, com incenso puro.', ref:'Lv 24:5-7'},
    {game:'lacuna', w:'doze', ops:['sete','dez']},
    {nar:'Em cada dia de sábado, isso se porá em ordem perante o Senhor continuamente, pelos filhos de Israel, por concerto perpétuo.', ref:'Lv 24:8'},
    {game:'texto', q:'Quantos pães ficavam sobre a mesa?', ops:['Doze, em duas fileiras','Sete','Quarenta'], ref:'Lv 24:5-6', tip:'Um por tribo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O filho da israelita', ref:'Lv 24:10-23', bg:'arraial', cue:'luto', flags:{gente:[{...MOI, x:130},{id:'blasfemo',nm:'O que blasfemou',k:'egy',x:230},...HEB.map((h,i) => ({...h, x:280 + i*40}))]},
   hot:[{n:'blasfemia',x:200,y:240,label:'Uma mesma lei'}], beats:[
    {nar:'O filho de uma mulher israelita e de um homem egípcio brigou no arraial, e blasfemou o nome do Senhor, e o amaldiçoou. E o puseram na guarda, até que se lhes fizesse declaração pela boca do Senhor.', ref:'Lv 24:10-12'},
    {who:'O Senhor', t:'Aquele que blasfemar o nome do Senhor certamente morrerá. Uma mesma lei tereis; assim será para o estrangeiro como para o natural.', ref:'Lv 24:16,22'},
    {game:'lacuna', w:'blasfemar', ops:['louvar','cantar']},
    {game:'classificar', prompt:'O que pertence a cada parte do capítulo?', cats:['O santuário','O arraial'], ref:'Lv 24', done:'Dentro, a luz e o pão diante de Deus continuamente; fora, o nome de Deus defendido. O nome que se honra no santuário não pode ser amaldiçoado no arraial.', items:[
      {t:'Azeite puro para as lâmpadas', c:'O santuário', ref:'Lv 24:2'},
      {t:'Doze pães com incenso puro', c:'O santuário', ref:'Lv 24:5-7'},
      {t:'A briga e a blasfêmia', c:'O arraial', ref:'Lv 24:10-11'},
      {t:'Uma mesma lei para o natural e o estrangeiro', c:'O arraial', ref:'Lv 24:22'}]},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Azeite para as lâmpadas','Doze pães sobre a mesa','A briga no arraial','A blasfêmia contra o nome','Guardado até a palavra do Senhor','Uma mesma lei para todos'], ref:'Lv 24', done:'O capítulo junta o culto e a justiça: o nome de Deus é santo em toda parte.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Para acender as lâmpadas continuamente', ref:'Lv 24:2'}
  ]}
 ],
 notes:{
  luz:{tipo:'teo', t:'Azeite puro, batido', p:['O povo trazia azeite puro, batido, e Arão cuidava das lâmpadas da tarde até a manhã, continuamente (Lv 24:2-4). A luz do santuário dependia da oferta de todos e do serviço de um.','Matthew Henry escreve que Cristo é a luz da sua igreja, a luz do mundo, e que essa luz brilha na sua palavra e por meio dela. O Salmo diz: lâmpada para os meus pés é a tua palavra (Sl 119:105).'], src:'Êx 27:20-21; Lv 24:1-4; Sl 119:105; Jo 8:12; Ap 1:12-13; Matthew Henry, Comentário sobre Levítico 24.'},
  'doze-paes':{tipo:'hist', t:'Concerto perpétuo', p:['Doze pães grandes, um por tribo, em duas fileiras, com incenso puro sobre eles, eram trocados todo sábado; os sacerdotes comiam os antigos no lugar santo (Lv 24:5-9). As doze tribos estavam sempre diante de Deus.','Davi, fugindo de Saul, comeu desses pães em Nobe (1Sm 21:1-6). Jesus citou o caso para mostrar que a misericórdia está acima do ritual (Mt 12:3-7).'], src:'Êx 25:30; Lv 24:5-9; 1Sm 21:1-6; Mt 12:1-8.'},
  blasfemia:{tipo:'teo', t:'Uma mesma lei', p:['O filho de uma israelita e de um egípcio, numa briga, amaldiçoou o nome do Senhor (Lv 24:10-11). Moisés não decidiu sozinho: esperou a palavra de Deus (Lv 24:12). Henry pergunta: que inimizade contra Deus deve haver no coração do homem, quando blasfêmias contra Deus saem da sua boca?','A sentença foi a mesma para o estrangeiro e para o natural (Lv 24:16,22). Aqui também aparece "olho por olho" (Lv 24:19-20), uma regra de justiça igual nos tribunais. O terceiro mandamento já dizia: não tomarás o nome do Senhor em vão (Êx 20:7).'], src:'Êx 20:7; Lv 24:10-23; Mt 12:34; Tg 3:9-10; Matthew Henry, Comentário sobre Levítico 24.'}
 },
 endTitle:'Luz e pão diante do Senhor', endText:'O povo trazia azeite puro para que as lâmpadas do santuário ardessem continuamente. Doze pães, um por tribo, ficavam sobre a mesa diante do Senhor e eram trocados todo sábado. No arraial, o filho de uma israelita e de um egípcio blasfemou o nome do Senhor numa briga. Moisés esperou a palavra de Deus, e a lei foi a mesma para o estrangeiro e para o natural.',
 events:[['Azeite puro para as lâmpadas','Lv 24:2'],['Da tarde até a manhã','Lv 24:3'],['Doze pães sobre a mesa','Lv 24:5-6'],['Trocados cada sábado','Lv 24:8'],['A blasfêmia no arraial','Lv 24:11'],['Uma mesma lei','Lv 24:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu sou a luz do mundo.','Jo 8:12'],['Como entrou na Casa de Deus e comeu os pães da proposição.','Mt 12:4'],['Com ela bendizemos a Deus e Pai, e com ela amaldiçoamos os homens... Meus irmãos, não convém que isto se faça assim.','Tg 3:9-10']]},
 promessa:{t:'O povo de Deus está sempre diante dele', ref:'Lv 24:8; Hb 7:25'},
 versiculo:{v:'Para acender as lâmpadas continuamente', ref:'Lv 24:2'},
 conversa:['Que azeite o povo trazia? (Lv 24:2)','Quantos pães ficavam sobre a mesa? (Lv 24:5)','O que Moisés fez quando alguém blasfemou? (Lv 24:12)'],
 read:'Leiam Levítico 24:1-9 e João 8:12. Perguntem: como manter a luz acesa?',
 estudo:{
  leitura:'Levítico 24; 1 Samuel 21:1-6; Salmo 119:105; Mateus 12:1-8; Tiago 3:5-12',
  interpretar:[
   {q:'O que os doze pães sempre diante do Senhor mostravam?',
    ops:['Que cada tribo estava sempre na presença de Deus','Que Deus comia o pão das tribos a cada sábado','Que só doze famílias podiam entrar no santuário'],
    com:'Um pão por tribo, renovado todo sábado, por concerto perpétuo (Lv 24:5-8). Nenhuma tribo era esquecida diante de Deus.', refs:'Lv 24:5-9; Êx 28:29'},
   {q:'Por que Moisés esperou antes de julgar o blasfemo?',
    com:'Porque o caso era novo e grave: o pai era egípcio. Moisés não decidiu por conta própria; esperou a declaração da boca do Senhor (Lv 24:12). Diante de decisões difíceis, buscar a vontade de Deus primeiro.', refs:'Lv 24:12; Nm 9:8; 15:34; Tg 1:5'},
   {q:'O que "uma mesma lei tereis" ensina?',
    ops:['Que a justiça de Deus vale igual para o estrangeiro e o natural','Que o estrangeiro devia pagar uma pena maior que a do natural','Que o estrangeiro não precisava obedecer a nenhuma lei de Israel'],
    com:'Assim será para o estrangeiro como para o natural (Lv 24:22). A justiça de Deus não faz acepção de pessoas.', refs:'Lv 19:34; 24:22; At 10:34'}
  ],
  comparar:{t:'a língua', passagens:[
    {ref:'Lv 24:11', t:'Blasfemou o nome do Senhor e o amaldiçoou.'},
    {ref:'Mt 12:34', t:'Do que há em abundância no coração, disso fala a boca.'},
    {ref:'Tg 3:10', t:'De uma mesma boca procede bênção e maldição. Meus irmãos, não convém que isto se faça assim.'}],
   q:'O que essas passagens mostram?',
   com:'A blasfêmia sai de um coração em guerra com Deus. A língua do povo de Deus deve bendizer o seu nome.'},
  cristo:'No santuário, a luz ardia continuamente e os doze pães estavam sempre diante de Deus. Jesus é a luz do mundo (Jo 8:12) e o pão da vida (Jo 6:35). Ele mesmo foi acusado de blasfêmia e condenado por dizer a verdade sobre quem era (Mt 26:65-66). Sobre ele caiu a sentença, para que nós, que muitas vezes desonramos o nome de Deus, fôssemos perdoados.',
  aplicar:['Que "azeite" você está trazendo para que a luz de Deus brilhe na sua casa e igreja?','Como você tem usado a sua língua? Peça a Deus que ela bendiga o nome dele.']
 }});

/* ===================== Lv 25:1-22 ===================== */
CAPS.push({...ERA, id:'lv-20', title:'Levítico 25: o ano sabático e o jubileu', ref:'Lv 25:1-22',
 scenes:[
  {place:'Um sábado para a terra', ref:'Lv 25:1-7', bg:'cevada', cue:'sonho', flags:{gente:[{id:'lavrador',nm:'Lavrador',k:'old',r:'laD',x:200}]},
   hot:[{n:'sabatico',x:300,y:260,label:'O sétimo ano'}], beats:[
    {who:'O Senhor', t:'Quando tiverdes entrado na terra, que eu vos dou, então, a terra guardará um sábado ao Senhor.', ref:'Lv 25:2'},
    {nar:'Seis anos semearás a tua terra; porém, ao sétimo ano, haverá sábado de descanso para a terra; não semearás o teu campo, nem podarás a tua vinha.', ref:'Lv 25:3-4'},
    {game:'lacuna', w:'descanso', ops:['colheita','guerra']},
    {game:'texto', q:'O que acontecia no sétimo ano?', ops:['A terra descansava: não se semeava nem se podava','Plantava-se em dobro','A terra era vendida'], ref:'Lv 25:4', tip:'Um sábado para a terra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A trombeta do jubileu', ref:'Lv 25:8-17', bg:'tabernaculo', cue:'alianca', flags:{shofar:true, gente:[{...SAC, x:200},...HEB.map((h,i) => ({...h, x:260 + i*45}))]},
   hot:[{n:'jubileu',x:120,y:240,label:'Liberdade na terra'}], beats:[
    {nar:'Sete semanas de anos, quarenta e nove anos; então, no Dia da Expiação, fareis passar a trombeta do jubileu por toda a vossa terra.', ref:'Lv 25:8-9'},
    {who:'O Senhor', t:'E santificareis o ano quinquagésimo e apregoareis liberdade na terra a todos os seus moradores; ano de jubileu vos será, e tornareis cada um à sua possessão.', ref:'Lv 25:10'},
    {game:'lacuna', w:'liberdade', ops:['guerra','fome']},
    {game:'texto', q:'Em que dia soava a trombeta do jubileu?', ops:['No Dia da Expiação','No dia da Páscoa','No primeiro dia do ano'], ref:'Lv 25:9', tip:'A liberdade começava depois do perdão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Que comeremos no ano sétimo?', ref:'Lv 25:18-22', bg:'cevada', cue:'abraao', flags:{gente:[{id:'lavrador',nm:'Lavrador',k:'old',r:'laD',x:150},{id:'mulher',nm:'Esposa',k:'woman',r:'laE',x:230}]},
   hot:[{n:'tres-anos',x:300,y:240,label:'Fruto para três anos'}], beats:[
    {nar:'E, se disserdes: Que comeremos no ano sétimo? Eis que não havemos de semear, nem fazer a nossa colheita.', ref:'Lv 25:20'},
    {who:'O Senhor', t:'Então, eu mandarei a minha bênção sobre vós no sexto ano, para que dê fruto por três anos.', ref:'Lv 25:21'},
    {game:'lacuna', w:'bênção', ops:['chuva','praga']},
    {game:'classificar', prompt:'O sabático ou o jubileu?', cats:['Ano sabático (7º)','Jubileu (50º)'], ref:'Lv 25', done:'A cada sete anos a terra descansava; a cada cinquenta, as terras voltavam e os escravos eram livres.', items:[
      {t:'Não semear nem podar', c:'Ano sabático (7º)', ref:'Lv 25:4'},
      {t:'O que nascer sozinho é para todos', c:'Ano sabático (7º)', ref:'Lv 25:6'},
      {t:'A trombeta no Dia da Expiação', c:'Jubileu (50º)', ref:'Lv 25:9'},
      {t:'Cada um volta à sua possessão', c:'Jubileu (50º)', ref:'Lv 25:10'}]},
    {game:'ordem', prompt:'Ponha o calendário em ordem.', items:['Seis anos de plantio','O sétimo ano: sábado da terra','Sete semanas de anos','O Dia da Expiação do 49º ano','A trombeta do jubileu','O quinquagésimo ano: liberdade'], ref:'Lv 25:3-10', done:'O tempo de Israel girava em torno do descanso e da liberdade que Deus dá.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Apregoareis liberdade na terra a todos os seus moradores', ref:'Lv 25:10'}
  ]}
 ],
 notes:{
  sabatico:{tipo:'teo', t:'O sétimo ano', p:['Como o homem descansava no sétimo dia, a terra descansaria no sétimo ano (Lv 25:2-4). O que nascesse sozinho seria comido por todos: dono, servos, estrangeiros e até animais (Lv 25:6-7). Deuteronômio acrescenta o perdão das dívidas no sétimo ano (Dt 15:1-2).','Israel não guardou esses sábados da terra. Crônicas diz que o exílio de setenta anos foi para que a terra se agradasse dos seus sábados (2Cr 36:21; Lv 26:34-35).'], src:'Êx 23:10-11; Lv 25:1-7; Dt 15:1-11; 2Cr 36:20-21.'},
  jubileu:{tipo:'teo', t:'Liberdade na terra', p:['Depois de sete vezes sete anos, no Dia da Expiação, soava a trombeta (yobel) e começava o ano do jubileu: a terra voltava às famílias que a tinham perdido, e os israelitas vendidos como servos eram libertos (Lv 25:8-13,39-41). A terra era de Deus, e não podia ser vendida para sempre (Lv 25:23).','Na sinagoga de Nazaré, Jesus leu Isaías: o Espírito do Senhor... me enviou a apregoar liberdade aos cativos... a anunciar o ano aceitável do Senhor; e disse: hoje se cumpriu esta Escritura (Lc 4:18-21). Ele é o jubileu.'], src:'Lv 25:8-17,23; Is 61:1-2; Lc 4:16-21.'},
  'tres-anos':{tipo:'teo', t:'Fruto para três anos', p:['A pergunta era prática: que comeremos no ano sétimo? (Lv 25:20). Deus respondeu com uma promessa: mandarei a minha bênção no sexto ano, e a terra dará fruto por três anos (Lv 25:21).','Era o mesmo princípio do maná: no sexto dia, porção dobrada (Êx 16:22,29). Guardar o descanso de Deus exige confiar na provisão de Deus. Jesus: buscai primeiro o Reino de Deus, e todas essas coisas vos serão acrescentadas (Mt 6:33).'], src:'Êx 16:22-29; Lv 25:18-22; Mt 6:25-33.'}
 },
 endTitle:'Liberdade na terra', endText:'Deus mandou que a terra descansasse a cada sétimo ano: sem semear nem podar, e o que nascesse sozinho era para todos. Depois de sete semanas de anos, no Dia da Expiação, soaria a trombeta do jubileu: liberdade na terra, e cada um voltaria à sua possessão. E quando perguntassem o que comer, Deus prometeu bênção no sexto ano para três anos.',
 events:[['A terra guardará um sábado','Lv 25:2'],['O sétimo ano de descanso','Lv 25:4'],['Sete semanas de anos','Lv 25:8'],['A trombeta no Dia da Expiação','Lv 25:9'],['Liberdade na terra','Lv 25:10'],['Fruto por três anos','Lv 25:21']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O Espírito do Senhor é sobre mim... a pôr em liberdade os oprimidos, a anunciar o ano aceitável do Senhor.','Lc 4:18-19'],['Hoje, se cumpriu esta Escritura em vossos ouvidos.','Lc 4:21'],['Se, pois, o Filho vos libertar, verdadeiramente sereis livres.','Jo 8:36']]},
 promessa:{t:'Deus proclama liberdade e provê para quem descansa nele', ref:'Lv 25:10,21; Lc 4:18-21'},
 versiculo:{v:'Apregoareis liberdade na terra a todos os seus moradores', ref:'Lv 25:10'},
 conversa:['O que acontecia com a terra no sétimo ano? (Lv 25:4)','O que era proclamado no jubileu? (Lv 25:10)','O que Deus prometeu para o ano sem plantio? (Lv 25:21)'],
 read:'Leiam Levítico 25:8-12 e Lucas 4:16-21. Perguntem: como Jesus é o nosso jubileu?',
 estudo:{
  leitura:'Levítico 25:1-22; Deuteronômio 15:1-11; Isaías 61:1-3; Lucas 4:16-21; Mateus 6:25-34',
  interpretar:[
   {q:'Por que a terra precisava "guardar um sábado"?',
    ops:['Porque a terra é de Deus, e o descanso ensina a confiar nele','Porque a terra ficava impura depois de seis anos de trabalho duro','Porque os lavradores tinham o direito de viajar no sétimo ano'],
    com:'A terra guardará um sábado ao Senhor (Lv 25:2). A terra é minha (Lv 25:23). Deixar de plantar era reconhecer que o sustento vem de Deus, não só do trabalho.', refs:'Lv 25:2-4,23; Sl 24:1'},
   {q:'Por que o jubileu começava no Dia da Expiação?',
    com:'Porque a liberdade vinha depois do perdão (Lv 25:9). Primeiro Deus tratava o pecado do povo; depois soava a trombeta da liberdade. Em Cristo, o perdão abre a porta para a verdadeira liberdade.', refs:'Lv 16:29-31; 25:9; Jo 8:34-36'},
   {q:'Como Jesus se apresentou na sinagoga de Nazaré?',
    ops:['Como aquele que anuncia o ano aceitável do Senhor, o jubileu','Como aquele que vinha libertar Israel dos soldados romanos naquele ano','Como aquele que vinha explicar as leis sobre a compra de terras'],
    com:'Ele leu Isaías 61, que usa a linguagem do jubileu, e disse: hoje se cumpriu esta Escritura (Lc 4:21). Ele liberta os cativos do pecado e restaura o que estava perdido.', refs:'Is 61:1-2; Lc 4:16-21'}
  ],
  comparar:{t:'o ano aceitável', passagens:[
    {ref:'Lv 25:10', t:'Apregoareis liberdade na terra a todos os seus moradores.'},
    {ref:'Is 61:1-2', t:'A apregoar liberdade aos cativos... a apregoar o ano aceitável do Senhor.'},
    {ref:'Lc 4:21', t:'Hoje, se cumpriu esta Escritura em vossos ouvidos.'}],
   q:'O que essas passagens mostram?',
   com:'O jubileu de Levítico virou promessa em Isaías e se cumpriu em Jesus: ele é a liberdade de Deus para os cativos.'},
  cristo:'O jubileu começava no Dia da Expiação e trazia liberdade, terra devolvida e servos libertos. Jesus anunciou, na sinagoga, o ano aceitável do Senhor e disse: hoje se cumpriu esta Escritura (Lc 4:21). Pela sua expiação na cruz, ele proclama liberdade aos cativos do pecado: se o Filho vos libertar, verdadeiramente sereis livres (Jo 8:36).',
  aplicar:['Você confia em Deus o bastante para descansar? Que "ano sabático" você pode praticar nesta semana?','Do que Jesus já libertou você? Conte a alguém o seu "jubileu".']
 }});

})();
