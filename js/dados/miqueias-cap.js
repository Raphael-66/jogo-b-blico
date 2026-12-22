/* Miqueias por blocos: Mq 1 – 7. */
window.CAPS = window.CAPS || [];
(function(){
const REIS = {era:'reis', eraName:'O reino dividido: Israel e Judá'};
const MIQ = {id:'miqueias', nm:'Miqueias', r:'laA'};
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judia',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:230},{id:'povo',nm:'Judeu',r:'laA',x:290}];
const CHEFES = [{id:'chefe',nm:'Chefe de Jacó',k:'old',r:'laD',x:150},{id:'profeta',nm:'Falso profeta',r:'laA',x:250}];

/* ===================== Mq 1–2 ===================== */
CAPS.push({...REIS, id:'mq-01', title:'Miqueias 1–2: o juízo sobre Samaria e Jerusalém', ref:'Mq 1–2',
 scenes:[
  {place:'O Senhor sai do seu lugar', ref:'Mq 1:1-7', bg:'campo', cue:'luto', flags:{gente:[{...MIQ, x:200}]},
   hot:[{n:'moresete',x:300,y:240,label:'Miqueias de Moresete'}], beats:[
    {nar:'Palavra do Senhor que veio a Miqueias, morastita, nos dias de Jotão, Acaz e Ezequias, reis de Judá, a qual ele viu sobre Samaria e Jerusalém.', ref:'Mq 1:1'},
    {game:'lacuna', w:'Samaria', ops:['Nínive','Tiro']},
    {who:'Miqueias', t:'Porque eis que o Senhor sai do seu lugar, e descerá, e andará sobre as alturas da terra.', ref:'Mq 1:3'},
    {game:'texto', q:'Sobre quais cidades Miqueias profetizou?', ops:['Samaria e Jerusalém','Babilônia e Nínive','Tiro e Sidom'], ref:'Mq 1:1', tip:'As duas capitais.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pranto e lamento', ref:'Mq 1:8-16', bg:'luto', cue:'luto', flags:{gente:[{...MIQ, x:200, ex:'chora'}]},
   hot:[{n:'cidades',x:300,y:240,label:'Jogos de palavras com cidades'}], beats:[
    {nar:'Por isso, lamentarei e uivarei; andarei despojado e nu; farei lamentação como de chacais. Porque a sua chaga é incurável, porque chegou até Judá; estendeu-se até à porta do meu povo, até Jerusalém.', ref:'Mq 1:8-9'},
    {game:'lacuna', w:'incurável', ops:['pequena','curada']},
    {game:'texto', q:'Como o próprio profeta reagiu ao juízo?', ops:['Chorou e lamentou','Comemorou','Fugiu'], ref:'Mq 1:8', tip:'O profeta sentia a dor do povo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Cobiçam campos', ref:'Mq 2', bg:'campo', cue:'alianca', flags:{gente:CHEFES},
   hot:[{n:'campos',x:300,y:240,label:'O pastor que reúne'}], beats:[
    {nar:'Ai daqueles que, nas suas camas, intentam a iniquidade! E cobiçam campos e os arrebatam, e casas, e as tomam; assim, fazem violência a um homem e à sua casa.', ref:'Mq 2:1-2'},
    {game:'lacuna', w:'campos', ops:['estrelas','livros']},
    {nar:'Certamente, te ajuntarei todo, ó Jacó; como ovelhas no aprisco as porei todas juntas. Subirá diante deles o que abrirá o caminho; e o seu Rei irá adiante deles, e o Senhor, à sua frente.', ref:'Mq 2:12-13'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['A palavra a Miqueias, o morastita','O Senhor sai do seu lugar','A chaga chegou até Jerusalém','Lamentarei e uivarei','Cobiçam campos e os arrebatam','O seu Rei irá adiante deles'], ref:'Mq 1–2', done:'Miqueias viu o Senhor descendo para julgar Samaria e Jerusalém e chorou pelo povo. Os poderosos planejavam na cama como tomar campos e casas dos pobres. Mas no fim de Mq 2 vem a esperança: Deus reunirá o seu rebanho, e o Rei irá à frente deles.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O seu Rei irá adiante deles, e o Senhor, à sua frente', ref:'Mq 2:13'}
  ]}
 ],
 notes:{
  moresete:{tipo:'hist', t:'Miqueias de Moresete', p:['Miqueias era de Moresete-Gate, uma vila na região baixa de Judá, perto da fronteira com os filisteus (Mq 1:1,14). Profetizou nos dias de Jotão, Acaz e Ezequias (cerca de 740–700 a.C.), ao mesmo tempo que Isaías.','Ele viu a queda de Samaria para a Assíria (722 a.C.) e o avanço assírio sobre Judá (701 a.C.). Um século depois, os anciãos lembraram que a pregação de Miqueias levou Ezequias ao arrependimento (Jr 26:18-19).'], src:'2Rs 17–18; Jr 26:17-19; Mq 1:1-7.'},
  cidades:{tipo:'hist', t:'Jogos de palavras com cidades', p:['Em Mq 1:10-15, Miqueias faz trocadilhos com nomes de cidades de Judá: em Bete-Leafra ("casa do pó") revolvei-vos no pó; Laquis (parecido com "cavalo") atrela os cavalos. O lamento passa pelas cidades que a Assíria realmente atacaria.','A Assíria destruiu Laquis em 701 a.C., e Senaqueribe mandou esculpir a cena em relevos no seu palácio em Nínive. A chaga de Samaria chegou à porta de Jerusalém (Mq 1:9; 2Rs 18:13-17).'], src:'2Rs 18:13-17; 2Sm 1:20; Mq 1:8-16.'},
  campos:{tipo:'teo', t:'O pastor que reúne', p:['Os poderosos passavam a noite planejando como tomar terras e casas, desrespeitando a herança que Deus deu a cada família (Mq 2:1-2; Lv 25:23). E queriam profetas que pregassem sobre vinho e bebida (Mq 2:6,11).','Mas o capítulo termina com o Pastor: Deus reunirá o restante como ovelhas no curral. O "que abre caminho" vai à frente, rompendo a porta, e o Rei e o Senhor vão adiante do povo (Mq 2:12-13).'], src:'Lv 25:23; 1Rs 21; Mq 2; Jo 10:3-4,9.'}
 },
 endTitle:'O Senhor desce para julgar', endText:'A palavra do Senhor veio a Miqueias, de Moresete, nos dias dos reis Jotão, Acaz e Ezequias, sobre Samaria e Jerusalém. Ouçam, todos os povos: o Senhor sai do seu lugar e desce sobre as alturas da terra; os montes se derretem debaixo dele. Tudo isso por causa da rebeldia de Jacó e dos pecados de Israel. Por isso, Miqueias disse: vou chorar e lamentar; a ferida de Samaria é incurável, e chegou até Judá, até a porta de Jerusalém. Ai dos que planejam o mal deitados na cama e, ao amanhecer, o executam! Eles cobiçam campos e os tomam, cobiçam casas e as roubam. Mas Deus promete: certamente reunirei todos vocês, Jacó, como ovelhas no curral. Aquele que abre caminho irá à frente deles; o seu Rei passará diante deles, e o Senhor estará à frente.',
 events:[['A palavra a Miqueias','Mq 1:1'],['O Senhor sai do seu lugar','Mq 1:3'],['A chaga chegou a Jerusalém','Mq 1:9'],['Cobiçam campos','Mq 2:2'],['Ovelhas no aprisco','Mq 2:12'],['O Rei vai adiante','Mq 2:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu sou a porta; se alguém entrar por mim, salvar-se-á.','Jo 10:9'],['Quando tira para fora as suas ovelhas, vai adiante delas.','Jo 10:4'],['Guardai-vos da avareza.','Lc 12:15']]},
 promessa:{t:'O Rei vai à frente do seu povo', ref:'Mq 2:13'},
 versiculo:{v:'O seu Rei irá adiante deles, e o Senhor, à sua frente', ref:'Mq 2:13'},
 conversa:['Sobre quais cidades Miqueias falou? (Mq 1:1)','O que os poderosos cobiçavam? (Mq 2:2)','Quem vai adiante do povo? (Mq 2:13)'],
 read:'Leiam Miqueias 2:1-2,12-13 e João 10:1-4. Perguntem: eu sigo o Pastor que vai à minha frente?',
 estudo:{
  leitura:'1 Reis 21:1-19; Jeremias 26:17-19; Miqueias 1–2; João 10:1-11; Lucas 12:13-21',
  interpretar:[
   {q:'Por que o juízo começou por Samaria e Jerusalém?',
    ops:['Porque eram as capitais e o centro do pecado de Israel e Judá','Porque eram as cidades mais próximas da casa em que Miqueias morava','Porque eram as cidades mais pobres e já não tinham como se defender'],
    com:'Qual é a transgressão de Jacó? Não é Samaria? E quais os altos de Judá? Não é Jerusalém? (Mq 1:5).', refs:'Mq 1:5-9'},
   {q:'Qual era o pecado dos poderosos em Mq 2?',
    com:'Cobiçar e tomar campos e casas dos outros, planejando o mal até na cama (Mq 2:1-2).', refs:'Mq 2:1-2'},
   {q:'Que esperança aparece em Mq 2:12-13?',
    ops:['Deus reunirá o seu povo como ovelhas, e o Rei irá à frente','Deus espalhará o seu povo entre as nações, e cada um irá sozinho','Deus dará ao povo um rei assírio, que cuidará bem das ovelhas'],
    com:'Te ajuntarei todo, ó Jacó... e o seu Rei irá adiante deles (Mq 2:12-13).', refs:'Mq 2:12-13'}
  ],
  comparar:{t:'o Pastor que vai à frente', passagens:[
    {ref:'Mq 2:13', t:'O seu Rei irá adiante deles.'},
    {ref:'Is 40:11', t:'Como pastor, apascentará o seu rebanho.'},
    {ref:'Jo 10:4', t:'Vai adiante delas, e as ovelhas o seguem.'}],
   q:'O que essas passagens mostram?',
   com:'O Rei prometido é também o Pastor que guia o rebanho, e Jesus se apresenta assim.'},
  cristo:'Miqueias viu o Rei e o Senhor indo à frente do rebanho reunido, rompendo a porta. Jesus disse: eu sou a porta e o bom pastor; ele vai adiante das ovelhas (Jo 10:4,9). Ele rompeu a porta da morte na ressurreição e conduz o seu povo para fora do cativeiro do pecado.',
  aplicar:['Examine se há cobiça no seu coração por algo que é dos outros.','Ore seguindo o Pastor: "Senhor, vai à minha frente hoje".']
 }});

/* ===================== Mq 3 ===================== */
CAPS.push({...REIS, id:'mq-02', title:'Miqueias 3: os chefes que aborrecem o bem', ref:'Mq 3',
 scenes:[
  {place:'Comem a carne do meu povo', ref:'Mq 3:1-4', bg:'palacio', cue:'luto', flags:{gente:CHEFES},
   hot:[{n:'chefes',x:300,y:240,label:'Líderes como açougueiros'}], beats:[
    {who:'Miqueias', t:'Ouvi, peço-vos, ó chefes de Jacó, e vós, ó príncipes da casa de Israel: Não é a vós que pertence saber o juízo? A vós que aborreceis o bem e amais o mal.', ref:'Mq 3:1-2'},
    {game:'lacuna', w:'juízo', ops:['ouro','vinho']},
    {game:'texto', q:'O que os líderes deviam saber, mas não praticavam?', ops:['O juízo (a justiça)','A guerra','A música'], ref:'Mq 3:1', tip:'Era a função deles.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Cheio de força pelo Espírito', ref:'Mq 3:5-8', bg:'templo', cue:'alianca', flags:{gente:[{...MIQ, x:170},{id:'profeta',nm:'Falso profeta',r:'laA',x:230}]},
   hot:[{n:'profetas',x:300,y:240,label:'Profetas que pregam por comida'}], beats:[
    {nar:'Assim diz o Senhor acerca dos profetas que fazem errar o meu povo, que mordem com os seus dentes e clamam: Paz! Mas contra aquele que nada lhes mete na boca preparam guerra.', ref:'Mq 3:5'},
    {who:'Miqueias', t:'Mas, decerto, eu sou cheio da força do Espírito do Senhor, e cheio de juízo e de ânimo, para anunciar a Jacó a sua transgressão e a Israel o seu pecado.', ref:'Mq 3:8'},
    {game:'lacuna', w:'Espírito', ops:['vinho','exército']},
    {game:'texto', q:'O que dava força a Miqueias para pregar a verdade?', ops:['O Espírito do Senhor','Dinheiro','O apoio do rei'], ref:'Mq 3:8', tip:'Diferente dos falsos profetas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Sião será lavrada como um campo', ref:'Mq 3:9-12', bg:'portas', cue:'luto', flags:{gente:POVO},
   hot:[{n:'siao2',x:300,y:240,label:'Lembrado um século depois'}], beats:[
    {nar:'Os seus chefes dão as sentenças por presentes, e os seus sacerdotes ensinam por interesse, e os seus profetas adivinham por dinheiro; e ainda se encostam ao Senhor, dizendo: Não está o Senhor no meio de nós?', ref:'Mq 3:11'},
    {game:'lacuna', w:'dinheiro', ops:['amor','oração']},
    {nar:'Portanto, por causa de vós, Sião será lavrada como um campo, e Jerusalém se tornará em montões de pedras.', ref:'Mq 3:12'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Ouvi, ó chefes de Jacó','Aborreceis o bem e amais o mal','Profetas que clamam paz por comida','Eu sou cheio da força do Espírito','Chefes, sacerdotes e profetas por dinheiro','Sião será lavrada como um campo'], ref:'Mq 3', done:'Miqueias denunciou os líderes que exploravam o povo, os sacerdotes e profetas que trabalhavam por dinheiro e diziam "Deus está conosco". Ele, cheio do Espírito, anunciou que Jerusalém viraria um campo arado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eu sou cheio da força do Espírito do Senhor', ref:'Mq 3:8'}
  ]}
 ],
 notes:{
  chefes:{tipo:'teo', t:'Líderes como açougueiros', p:['Os chefes de Jacó deviam conhecer e praticar a justiça (Mq 3:1). Em vez disso, odiavam o bem e amavam o mal.','Miqueias usa uma imagem chocante: eles arrancavam a pele e a carne do povo e o cortavam como carne para a panela (Mq 3:2-3). Quando clamassem ao Senhor, ele não responderia (Mq 3:4). Líderes que deviam pastorear o rebanho o devoravam (Ez 34:2-4).'], src:'Mq 3:1-4; Ez 34:1-10; 1Pe 5:2-3.'},
  profetas:{tipo:'hist', t:'Profetas que pregam por comida', p:['Os falsos profetas anunciavam paz para quem lhes dava comida e declaravam guerra contra quem não pagava (Mq 3:5). A mensagem dependia do pagamento.','Por isso, ficariam sem visão, em trevas, envergonhados (Mq 3:6-7). Miqueias é o contraste: cheio do Espírito, de justiça e de coragem para dizer o pecado do povo (Mq 3:8). O verdadeiro profeta fala o que Deus diz, não o que agrada.'], src:'Jr 6:13-14; Mq 3:5-8; 2Tm 4:3-4.'},
  siao2:{tipo:'hist', t:'Lembrado um século depois', p:['Juízes, sacerdotes e profetas trabalhavam por suborno e dinheiro, e ainda diziam: o Senhor está conosco; nenhum mal virá (Mq 3:11). Confiavam no templo como amuleto.','"Sião será lavrada como um campo" (Mq 3:12). Cerca de cem anos depois, quando Jeremias foi ameaçado de morte, os anciãos citaram este verso e lembraram que Ezequias se arrependeu e Deus poupou a cidade naquela época (Jr 26:18-19). Mas o aviso se cumpriu em 586 a.C.'], src:'Jr 7:4; 26:16-19; Mq 3:9-12; Lm 5:18.'}
 },
 endTitle:'Os chefes que aborrecem o bem', endText:'Miqueias disse: ouçam, chefes de Jacó e governantes de Israel: vocês não deviam conhecer a justiça? Mas vocês odeiam o bem e amam o mal; arrancam a pele do meu povo e devoram a sua carne. Assim diz o Senhor sobre os profetas que enganam o meu povo: quando têm o que comer, anunciam paz; mas a quem não lhes dá comida, declaram guerra. Por isso, a noite cairá sobre eles, sem visão. Mas eu estou cheio de poder, cheio do Espírito do Senhor, de justiça e de coragem, para anunciar a Jacó a sua rebeldia e a Israel o seu pecado. Os seus chefes julgam por suborno, os sacerdotes ensinam por pagamento, os profetas adivinham por dinheiro, e ainda dizem: o Senhor está no meio de nós; nenhum mal nos acontecerá. Por isso, por causa de vocês, Sião será arada como um campo, e Jerusalém virará um monte de entulho.',
 events:[['Ouvi, chefes de Jacó','Mq 3:1'],['Aborreceis o bem','Mq 3:2'],['Profetas que clamam paz por comida','Mq 3:5'],['Cheio do Espírito do Senhor','Mq 3:8'],['Tudo por dinheiro','Mq 3:11'],['Sião lavrada como campo','Mq 3:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Apascentai o rebanho de Deus... não por torpe ganância.','1Pe 5:2'],['Recebereis a virtude do Espírito Santo... e ser-me-eis testemunhas.','At 1:8'],['Não ficará aqui pedra sobre pedra.','Mt 24:2']]},
 promessa:{t:'O Espírito dá força para anunciar a verdade', ref:'Mq 3:8'},
 versiculo:{v:'Eu sou cheio da força do Espírito do Senhor', ref:'Mq 3:8'},
 conversa:['O que os chefes deviam saber? (Mq 3:1)','O que enchia Miqueias? (Mq 3:8)','O que aconteceria com Sião? (Mq 3:12)'],
 read:'Leiam Miqueias 3:5-12 e 1 Pedro 5:1-4. Perguntem: eu falo a verdade mesmo quando não me traz vantagem?',
 estudo:{
  leitura:'Jeremias 26:16-19; Ezequiel 34:1-10; Miqueias 3; Atos 1:8; 1 Pedro 5:1-4',
  interpretar:[
   {q:'Por que Miqueias compara os líderes a quem corta carne para a panela?',
    ops:['Porque exploravam e "devoravam" o povo que deviam proteger','Porque comiam carne em dias de jejum, contra a ordem dos sacerdotes do templo','Porque trabalhavam como cozinheiros no palácio antes de governar o povo'],
    com:'Comeis a carne do meu povo, e lhes arrancais a pele (Mq 3:3).', refs:'Mq 3:1-4'},
   {q:'Qual a diferença entre os falsos profetas e Miqueias?',
    com:'Os falsos pregavam conforme o pagamento; Miqueias, cheio do Espírito, pregava o pecado do povo mesmo sem vantagem (Mq 3:5-8).', refs:'Mq 3:5-8'},
   {q:'Qual era a falsa segurança dos líderes?',
    ops:['Achar que a presença do templo garantia que nenhum mal viria','Achar que o tributo pago à Assíria manteria a cidade em paz','Achar que os seus soldados eram os melhores de toda a região'],
    com:'Não está o Senhor no meio de nós? Nenhum mal nos sobrevirá (Mq 3:11).', refs:'Mq 3:11; Jr 7:4'}
  ],
  comparar:{t:'cheios do Espírito para falar', passagens:[
    {ref:'Mq 3:8', t:'Eu sou cheio da força do Espírito do Senhor.'},
    {ref:'Lc 4:18', t:'O Espírito do Senhor é sobre mim, pois que me ungiu.'},
    {ref:'At 4:31', t:'Todos foram cheios do Espírito Santo e anunciavam com ousadia a palavra.'}],
   q:'O que essas passagens mostram?',
   com:'O Espírito dá coragem para falar a verdade de Deus.'},
  cristo:'Os líderes de Jerusalém devoravam o povo e vendiam a palavra. Jesus, cheio do Espírito (Lc 4:18), denunciou os líderes religiosos (Mt 23) e anunciou a destruição do templo (Mt 24:2). Mas ele é o Bom Pastor que, em vez de devorar as ovelhas, dá a vida por elas (Jo 10:11).',
  aplicar:['Ore pelos líderes da sua igreja e cidade, para que sirvam com justiça.','Peça ao Espírito coragem para falar a verdade com amor.']
 }});

/* ===================== Mq 4 ===================== */
CAPS.push({...REIS, id:'mq-03', title:'Miqueias 4: espadas em enxadas', ref:'Mq 4',
 scenes:[
  {place:'O monte da Casa do Senhor', ref:'Mq 4:1-2', bg:'templo', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'monte4',x:300,y:240,label:'Igual a Isaías 2'}], beats:[
    {nar:'Mas, nos últimos dias, acontecerá que o monte da Casa do Senhor será estabelecido no cume dos montes, e concorrerão a ele os povos.', ref:'Mq 4:1'},
    {who:'Miqueias', t:'Vinde, e subamos ao monte do Senhor, e à Casa do Deus de Jacó, para que nos ensine os seus caminhos, e andemos pelas suas veredas.', ref:'Mq 4:2'},
    {game:'lacuna', w:'caminhos', ops:['tesouros','segredos']},
    {game:'texto', q:'Para que os povos subiriam ao monte do Senhor?', ops:['Para aprender os caminhos de Deus','Para guerrear','Para comprar'], ref:'Mq 4:2', tip:'Querem ser ensinados.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Debaixo da sua videira', ref:'Mq 4:3-5', bg:'campina', cue:'alianca', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'paz',x:300,y:240,label:'Paz sem medo'}], beats:[
    {nar:'E converterão as suas espadas em enxadas e as suas lanças, em foices; uma nação não levantará a espada contra outra nação, nem aprenderão mais a guerra. Mas assentar-se-á cada um debaixo da sua videira e debaixo da sua figueira, e não haverá quem os espante.', ref:'Mq 4:3-4'},
    {game:'lacuna', w:'enxadas', ops:['muralhas','carros']},
    {game:'texto', q:'O que fariam com as espadas?', ops:['Transformariam em ferramentas de agricultura','Guardariam para a guerra','Venderiam'], ref:'Mq 4:3', tip:'O fim da guerra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como a que está de parto', ref:'Mq 4:6-13', bg:'estrada', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'babilonia3',x:300,y:240,label:'Até Babilônia, e de lá resgatada'}], beats:[
    {nar:'Sofre dores e trabalha, ó filha de Sião, como a que está de parto, porque, agora, sairás da cidade, e morarás no campo, e virás até Babilônia; ali, porém, serás livrada; ali te remirá o Senhor da mão de teus inimigos.', ref:'Mq 4:10'},
    {game:'lacuna', w:'Babilônia', ops:['Assíria','Edom']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Nos últimos dias, o monte do Senhor','Os povos concorrerão a ele','Ensine-nos os seus caminhos','Espadas em enxadas','Cada um debaixo da sua videira','Ali te remirá o Senhor'], ref:'Mq 4', done:'Depois do anúncio de que Sião seria arada, Miqueias vê o futuro: o monte do Senhor exaltado, as nações vindo aprender com Deus, as armas virando ferramentas e cada um em paz. Antes disso, Judá iria para a Babilônia, mas de lá Deus o resgataria.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Converterão as suas espadas em enxadas e as suas lanças, em foices', ref:'Mq 4:3'}
  ]}
 ],
 notes:{
  monte4:{tipo:'teo', t:'Igual a Isaías 2', p:['Mq 4:1-3 é quase idêntico a Is 2:2-4. Miqueias e Isaías eram contemporâneos e anunciaram a mesma esperança. Logo depois de dizer que Sião seria arada (Mq 3:12), vem a promessa: nos últimos dias, ela será o monte mais alto (Mq 4:1).','O mais bonito: as nações sobem não para conquistar, mas para aprender os caminhos de Deus (Mq 4:2). A palavra do Senhor sai de Jerusalém para o mundo, como Jesus mandou depois (Lc 24:47; At 1:8).'], src:'Is 2:2-4; Mq 3:12 – 4:2; Lc 24:47; At 1:8.'},
  paz:{tipo:'teo', t:'Paz sem medo', p:['O próprio Senhor julgará entre as nações, e elas transformarão espadas em enxadas e lanças em foices (Mq 4:3). Não aprenderão mais a guerra.','"Cada um debaixo da sua videira e da sua figueira, e não haverá quem os espante" (Mq 4:4) é a imagem de paz e segurança do tempo de Salomão (1Rs 4:25). É a paz que só o reinado de Deus pode trazer.'], src:'1Rs 4:25; Mq 4:3-5; Zc 3:10; Ap 21:4.'},
  babilonia3:{tipo:'hist', t:'Até Babilônia, e de lá resgatada', p:['Miqueias anunciou, mais de cem anos antes, que Judá iria até Babilônia, quando a grande potência ainda era a Assíria (Mq 4:10). Isso se cumpriu em 586 a.C.','Mas no mesmo verso vem o resgate: ali serás livrada, ali te remirá o Senhor. O exílio seria como dores de parto: sofrimento que dá à luz algo novo (Mq 4:9-10). Deus reuniria a coxa e a desgarrada e reinaria sobre elas em Sião para sempre (Mq 4:6-7).'], src:'2Rs 20:16-18; Mq 4:6-13; Ed 1:1-4; Jo 16:21.'}
 },
 endTitle:'Espadas em enxadas', endText:'Nos últimos dias, o monte do templo do Senhor será firmado como o mais alto dos montes, e os povos correrão para ele. Muitas nações virão e dirão: venham, vamos subir ao monte do Senhor, ao templo do Deus de Jacó, para que ele nos ensine os seus caminhos e andemos nas suas veredas. Porque de Sião sairá a lei, e de Jerusalém a palavra do Senhor. Ele julgará entre muitos povos, e eles transformarão as suas espadas em enxadas e as suas lanças em foices. Nenhuma nação levantará a espada contra outra, e não aprenderão mais a guerra. Cada um se sentará debaixo da sua videira e da sua figueira, e ninguém o assustará. Sofra e grite, filha de Sião, como mulher em trabalho de parto, porque você irá até a Babilônia; mas ali você será libertada; ali o Senhor a resgatará das mãos dos seus inimigos.',
 events:[['O monte da Casa do Senhor','Mq 4:1'],['Os povos sobem','Mq 4:2'],['Espadas em enxadas','Mq 4:3'],['Debaixo da videira','Mq 4:4'],['Até Babilônia','Mq 4:10'],['Ali te remirá o Senhor','Mq 4:10']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Que em seu nome se pregasse o arrependimento e a remissão dos pecados, em todas as nações, começando por Jerusalém.','Lc 24:47'],['Ele é a nossa paz.','Ef 2:14'],['Bem-aventurados os pacificadores.','Mt 5:9']]},
 promessa:{t:'Deus trará paz entre as nações', ref:'Mq 4:3'},
 versiculo:{v:'Converterão as suas espadas em enxadas e as suas lanças, em foices', ref:'Mq 4:3'},
 conversa:['Para que os povos subiriam ao monte? (Mq 4:2)','O que fariam com as espadas? (Mq 4:3)','Para onde Judá iria, e o que aconteceria lá? (Mq 4:10)'],
 read:'Leiam Miqueias 4:1-5 e Efésios 2:13-18. Perguntem: como Jesus trouxe paz entre povos que eram inimigos?',
 estudo:{
  leitura:'1 Reis 4:25; Isaías 2:2-4; Miqueias 4; Lucas 24:46-48; Efésios 2:13-18',
  interpretar:[
   {q:'O que é novo na vinda das nações a Sião?',
    ops:['Elas vêm para aprender os caminhos de Deus, não para atacar','Elas vêm para trazer tributo e ouro ao rei, não para guardar a lei','Elas vêm para ver o templo por curiosidade, não para adorar'],
    com:'Para que nos ensine os seus caminhos, e andemos pelas suas veredas (Mq 4:2).', refs:'Mq 4:1-2'},
   {q:'O que significa cada um debaixo da sua videira?',
    com:'Paz, segurança e descanso, sem medo de inimigos (Mq 4:4; 1Rs 4:25).', refs:'Mq 4:4'},
   {q:'Que previsão surpreendente aparece em Mq 4:10?',
    ops:['Que Judá iria para a Babilônia e seria resgatada de lá','Que Judá venceria a Babilônia e tomaria a sua terra','Que a Babilônia se converteria antes de Nínive'],
    com:'Virás até Babilônia; ali, porém, serás livrada (Mq 4:10).', refs:'Mq 4:9-10'}
  ],
  comparar:{t:'a paz do reino', passagens:[
    {ref:'Mq 4:3', t:'Converterão as suas espadas em enxadas.'},
    {ref:'Is 9:6', t:'Príncipe da Paz.'},
    {ref:'Ef 2:14', t:'Ele é a nossa paz, o qual de ambos os povos fez um.'}],
   q:'O que essas passagens mostram?',
   com:'A paz prometida chega pelo Rei, o Príncipe da Paz.'},
  cristo:'Miqueias viu as nações subindo para aprender de Deus e as armas virando ferramentas. Jesus é o Príncipe da Paz (Is 9:6), que derrubou o muro de inimizade entre judeus e gentios (Ef 2:14). A partir de Jerusalém, o evangelho foi às nações (Lc 24:47). E um dia a paz completa virá quando ele reinar sobre tudo.',
  aplicar:['Faça as pazes com alguém com quem você está em conflito.','Ore pelas nações em guerra, pedindo a paz de Cristo.']
 }});

/* ===================== Mq 5 ===================== */
CAPS.push({...REIS, id:'mq-04', title:'Miqueias 5: e tu, Belém Efrata', ref:'Mq 5',
 scenes:[
  {place:'O juiz ferido na face', ref:'Mq 5:1', bg:'portas', cue:'luto', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'cerco',x:300,y:240,label:'Jerusalém sitiada'}], beats:[
    {nar:'Agora, ajunta-te em tropas, ó filha de tropas; pôs-se cerco contra nós; ferirão com a vara no queixo ao juiz de Israel.', ref:'Mq 5:1'},
    {game:'lacuna', w:'cerco', ops:['festa','jardim']},
    {game:'texto', q:'O que acontecia com o juiz de Israel?', ops:['Era ferido no rosto','Era coroado','Fugia'], ref:'Mq 5:1', tip:'Humilhação.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Belém, pequena entre milhares', ref:'Mq 5:2-4', bg:'campina', cue:'alianca', flags:{gloria:true, noite:true, gente:[{id:'pastor',nm:'Pastor',r:'laC',x:200}]},
   hot:[{n:'belem',x:300,y:240,label:'A cidade de Davi'}], beats:[
    {who:'Miqueias', t:'E tu, Belém Efrata, posto que pequena entre milhares de Judá, de ti me sairá o que será Senhor em Israel, e cujas saídas são desde os tempos antigos, desde os dias da eternidade.', ref:'Mq 5:2'},
    {game:'lacuna', w:'Belém', ops:['Samaria','Nínive']},
    {nar:'E ele permanecerá e apascentará o povo na força do Senhor. E este será a nossa paz.', ref:'Mq 5:4-5'},
    {game:'texto', q:'De onde sairia o Senhor de Israel?', ops:['De Belém Efrata','De Jerusalém','Do Egito'], ref:'Mq 5:2', tip:'Pequena entre milhares.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como orvalho entre os povos', ref:'Mq 5:7-15', bg:'campo', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'resto',x:300,y:240,label:'O resto de Jacó'}], beats:[
    {nar:'E estará o resto de Jacó no meio de muitos povos, como orvalho da parte do Senhor, como chuvisco sobre a erva.', ref:'Mq 5:7'},
    {game:'lacuna', w:'orvalho', ops:['fogo','pedra']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Pôs-se cerco contra nós','Ferirão o juiz de Israel no queixo','E tu, Belém Efrata','De ti me sairá o Senhor em Israel','Apascentará na força do Senhor','Este será a nossa paz'], ref:'Mq 5', done:'Com Jerusalém cercada e o seu líder humilhado, Deus aponta para a pequena Belém: dali sairia o governante eterno, que pastorearia o povo na força do Senhor e seria a sua paz. Setecentos anos depois, Jesus nasceu em Belém.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E tu, Belém Efrata... de ti me sairá o que será Senhor em Israel', ref:'Mq 5:2'}
  ]}
 ],
 notes:{
  cerco:{tipo:'hist', t:'Jerusalém sitiada', p:['Mq 5:1 descreve Jerusalém cercada e o seu governante humilhado, ferido com vara no rosto. Pode lembrar o cerco assírio de 701 a.C. ou o babilônico de 586 a.C.','O contraste é forte: o juiz humilhado em Jerusalém e o Rei verdadeiro que viria da pequena Belém (Mq 5:2). Séculos depois, o próprio Jesus foi ferido no rosto pelos soldados (Mt 27:30; Jo 19:3).'], src:'2Rs 25:1-7; Mq 5:1; Mt 27:30.'},
  belem:{tipo:'teo', t:'A cidade de Davi', p:['Belém Efrata era uma vila pequena de Judá, terra de Rute, Boaz e Davi (Rt 4:11; 1Sm 16:1). Dali sairia o governante de Israel cujas origens são "desde os dias da eternidade" (Mq 5:2): um Rei humano da linhagem de Davi, mas eterno.','Quando os magos perguntaram onde nasceria o rei dos judeus, os sacerdotes e escribas responderam com Mq 5:2: em Belém da Judeia (Mt 2:4-6). Ele pastorearia o povo na força do Senhor, seria grande até os confins da terra e seria a nossa paz (Mq 5:4-5).'], src:'Rt 4:11-22; 1Sm 16:1; Mq 5:2-5; Mt 2:1-6; Jo 7:42.'},
  resto:{tipo:'teo', t:'O resto de Jacó', p:['O resto fiel de Jacó seria como orvalho entre os povos, uma bênção que vem do Senhor e não depende dos homens (Mq 5:7). E também como leão, forte diante dos inimigos (Mq 5:8).','Deus tiraria do povo os cavalos, as fortalezas, as feitiçarias e os ídolos (Mq 5:10-14). Tudo em que confiavam seria removido, para que confiassem só no Rei que viria.'], src:'Mq 5:7-15; Os 14:5; Rm 11:5.'}
 },
 endTitle:'Belém Efrata', endText:'Jerusalém estava cercada, e o líder de Israel seria ferido no rosto com uma vara. Mas o Senhor disse: e você, Belém Efrata, tão pequena entre as cidades de Judá, de você sairá para mim aquele que governará Israel. As origens dele vêm de tempos antigos, desde a eternidade. Ele se levantará e pastoreará o seu rebanho na força do Senhor, na majestade do nome do Senhor, o seu Deus. E eles viverão em segurança, porque a grandeza dele chegará até os confins da terra. E ele será a nossa paz. O restante de Jacó estará no meio de muitos povos como orvalho que vem do Senhor, como chuva sobre a relva, que não espera pelos homens.',
 events:[['Cerco contra nós','Mq 5:1'],['O juiz ferido no queixo','Mq 5:1'],['E tu, Belém Efrata','Mq 5:2'],['Desde os dias da eternidade','Mq 5:2'],['Apascentará na força do Senhor','Mq 5:4'],['Este será a nossa paz','Mq 5:5']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E tu, Belém, terra de Judá, de modo nenhum és a menor entre as capitais de Judá, porque de ti sairá o Guia.','Mt 2:6'],['Não diz a Escritura que o Cristo vem... de Belém, da aldeia de onde era Davi?','Jo 7:42'],['Porque ele é a nossa paz.','Ef 2:14']]},
 promessa:{t:'De Belém sairia o Rei eterno', ref:'Mq 5:2'},
 versiculo:{v:'E tu, Belém Efrata... de ti me sairá o que será Senhor em Israel', ref:'Mq 5:2'},
 conversa:['De onde sairia o governante de Israel? (Mq 5:2)','Desde quando são as suas origens? (Mq 5:2)','O que ele seria para o povo? (Mq 5:5)'],
 read:'Leiam Miqueias 5:2-5 e Mateus 2:1-6. Perguntem: o que significa para mim que Jesus é "a nossa paz"?',
 estudo:{
  leitura:'Rute 4:11-22; 1 Samuel 16:1-13; Miqueias 5; Mateus 2:1-12; Lucas 2:1-20; João 7:40-43',
  interpretar:[
   {q:'Por que é significativo o Rei vir de Belém?',
    ops:['Belém era pequena e era a cidade de Davi','Belém era grande e era a capital de Judá','Belém ficava longe de todos os inimigos'],
    com:'Posto que pequena entre milhares de Judá, de ti me sairá o que será Senhor em Israel (Mq 5:2).', refs:'Mq 5:2; 1Sm 16:1'},
   {q:'O que significa que as suas origens são "desde a eternidade"?',
    com:'Que esse governante não começa em Belém: ele existe desde sempre. Aponta para o Filho eterno que se fez homem (Mq 5:2; Jo 1:1,14).', refs:'Mq 5:2; Jo 1:1-14'},
   {q:'Como Mt 2 usa Mq 5:2?',
    ops:['Os escribas citam para dizer a Herodes onde o Cristo nasceria','Os magos citam para explicar a Herodes a estrela que viram','José cita para convencer Maria a viajar até a cidade de Davi'],
    com:'E tu, Belém, terra de Judá... de ti sairá o Guia (Mt 2:6).', refs:'Mt 2:4-6'}
  ],
  comparar:{t:'o Rei de Belém', passagens:[
    {ref:'Mq 5:2', t:'E tu, Belém Efrata... de ti me sairá o que será Senhor em Israel.'},
    {ref:'Mt 2:6', t:'De ti sairá o Guia que há de apascentar o meu povo de Israel.'},
    {ref:'Lc 2:11', t:'Na cidade de Davi, vos nasceu hoje o Salvador, que é Cristo, o Senhor.'}],
   q:'O que essas passagens mostram?',
   com:'A profecia de Miqueias se cumpriu literalmente no nascimento de Jesus.'},
  cristo:'Miqueias anunciou, uns setecentos anos antes, que o Rei eterno sairia da pequena Belém. Jesus nasceu em Belém, numa manjedoura (Lc 2:4-7). Ele é o Pastor que apascenta o povo na força do Senhor e é a nossa paz (Mq 5:4-5; Ef 2:14). O mesmo que foi ferido no rosto (Mq 5:1; Mt 27:30) reina para sempre.',
  aplicar:['Agradeça a Deus por cumprir a promessa de Belém em Jesus.','Lembre-se de que Deus usa o que é pequeno: entregue a ele o seu "pouco".']
 }});

/* ===================== Mq 6 ===================== */
CAPS.push({...REIS, id:'mq-05', title:'Miqueias 6: que é o que o Senhor pede de ti?', ref:'Mq 6',
 scenes:[
  {place:'A contenda do Senhor', ref:'Mq 6:1-5', bg:'campo', cue:'alianca', flags:{gente:[{...MIQ, x:200}]},
   hot:[{n:'contenda',x:300,y:240,label:'Um tribunal com os montes'}], beats:[
    {who:'Miqueias', t:'Povo meu, que te tenho feito? E em que te enfadei? Testifica contra mim. Certamente, te fiz subir da terra do Egito e da casa da servidão te remi.', ref:'Mq 6:3-4'},
    {game:'lacuna', w:'Egito', ops:['Assíria','Babilônia']},
    {game:'texto', q:'O que Deus lembra ao povo no tribunal?', ops:['Que os tirou do Egito e os resgatou','Que eram ricos','Que eram fortes'], ref:'Mq 6:4', tip:'A graça vem primeiro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Com que me apresentarei?', ref:'Mq 6:6-8', bg:'templo', cue:'alianca', flags:{gente:POVO.slice(0,2)},
   hot:[{n:'pede',x:300,y:240,label:'Justiça, amor, humildade'}], beats:[
    {nar:'Com que me apresentarei ao Senhor e me inclinarei ante o Deus Altíssimo? Agradar-se-á o Senhor de milhares de carneiros? Darei o meu primogênito pela minha transgressão?', ref:'Mq 6:6-7'},
    {who:'Miqueias', t:'Ele te declarou, ó homem, o que é bom; e que é o que o Senhor pede de ti, senão que pratiques a justiça, e ames a beneficência, e andes humildemente com o teu Deus?', ref:'Mq 6:8'},
    {game:'lacuna', w:'humildemente', ops:['rapidamente','sozinho']},
    {game:'texto', q:'O que o Senhor pede?', ops:['Justiça, amor à bondade e andar humildemente com Deus','Milhares de carneiros','O primogênito'], ref:'Mq 6:8', tip:'Três coisas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Balanças falsas na cidade', ref:'Mq 6:9-16', bg:'portas', cue:'luto', flags:{gente:CHEFES},
   hot:[{n:'balanca2',x:300,y:240,label:'Os estatutos de Onri'}], beats:[
    {nar:'Poderei eu ser limpo com balanças falsas e com um saco de pesos enganosos? Porque os seus ricos estão cheios de violência, e os seus habitantes falam mentiras.', ref:'Mq 6:11-12'},
    {game:'lacuna', w:'balanças', ops:['harpas','lâmpadas']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Povo meu, que te tenho feito?','Te fiz subir da terra do Egito','Com que me apresentarei ao Senhor?','Milhares de carneiros?','Pratiques a justiça e ames a beneficência','Andes humildemente com o teu Deus'], ref:'Mq 6', done:'Deus abriu um processo contra o seu povo, lembrando tudo o que fez por eles. O povo perguntou que oferta grande agradaria a Deus. A resposta: Deus já mostrou o que é bom: justiça, amor fiel e andar humildemente com ele.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Que pratiques a justiça, e ames a beneficência, e andes humildemente com o teu Deus', ref:'Mq 6:8'}
  ]}
 ],
 notes:{
  contenda:{tipo:'teo', t:'Um tribunal com os montes', p:['Deus chama os montes e os fundamentos da terra como testemunhas de um processo contra Israel (Mq 6:1-2). Mas em vez de acusar logo, pergunta: povo meu, o que eu fiz a você? Em que o cansei? (Mq 6:3).','Ele lembra a história da graça: o Egito, Moisés, Arão e Miriã, Balaque e Balaão, e a travessia de Sitim a Gilgal (Mq 6:4-5). A acusação começa lembrando o amor de Deus.'], src:'Nm 22–24; Js 3–4; Mq 6:1-5; Is 1:2.'},
  pede:{tipo:'teo', t:'Justiça, amor, humildade', p:['O povo sobe o preço da oferta: novilhos, milhares de carneiros, rios de azeite, até o primogênito (Mq 6:6-7). Como se Deus pudesse ser comprado.','A resposta é simples e profunda: praticar a justiça, amar a misericórdia (hesed, amor fiel) e andar humildemente com o teu Deus (Mq 6:8). Não é salvação por obras: é a vida de quem já foi resgatado (Mq 6:4). Jesus resumiu a lei no mesmo espírito (Mt 23:23).'], src:'1Sm 15:22; Os 6:6; Mq 6:6-8; Mt 22:37-40; 23:23.'},
  balanca2:{tipo:'hist', t:'Os estatutos de Onri', p:['A cidade estava cheia de pesos falsos, ricos violentos e mentiras (Mq 6:10-12). Deus não pode declarar limpo quem engana (Mq 6:11).','Eles seguiam os estatutos de Onri e as obras da casa de Acabe (Mq 6:16), os reis de Israel mais ligados a Baal e à injustiça (1Rs 16:25-33; 21). Comeriam e não se fartariam; plantariam e não colheriam (Mq 6:14-15).'], src:'Lv 19:35-36; 1Rs 16:25-33; 21; Mq 6:9-16.'}
 },
 endTitle:'O que o Senhor pede', endText:'Ouçam o que o Senhor diz: levante-se, defenda a sua causa diante dos montes. O Senhor tem uma acusação contra o seu povo. Meu povo, o que foi que eu lhe fiz? Em que o cansei? Responda! Eu tirei você do Egito, resgatei você da casa da escravidão e enviei Moisés, Arão e Miriã para guiá-lo. Então o povo perguntou: com que eu irei diante do Senhor? Devo levar holocaustos, bezerros de um ano? Será que o Senhor se agrada de milhares de carneiros, de rios de azeite? Devo dar o meu filho mais velho pelo meu pecado? Ele já mostrou a você o que é bom, ó homem. E o que o Senhor pede de você? Que pratique a justiça, ame a misericórdia e ande humildemente com o seu Deus. Mas a cidade está cheia de balanças falsas, os ricos são violentos e os moradores mentem.',
 events:[['O Senhor tem uma contenda','Mq 6:2'],['Povo meu, que te fiz?','Mq 6:3'],['Te fiz subir do Egito','Mq 6:4'],['Com que me apresentarei?','Mq 6:6'],['O que o Senhor pede de ti','Mq 6:8'],['Balanças falsas','Mq 6:11']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Desprezais o mais importante da lei: o juízo, a misericórdia e a fé.','Mt 23:23'],['Rogo-vos... que apresenteis o vosso corpo em sacrifício vivo.','Rm 12:1'],['Humilhai-vos perante o Senhor.','Tg 4:10']]},
 promessa:{t:'Deus já mostrou o que é bom', ref:'Mq 6:8'},
 versiculo:{v:'Que pratiques a justiça, e ames a beneficência, e andes humildemente com o teu Deus', ref:'Mq 6:8'},
 conversa:['O que Deus lembrou ao povo? (Mq 6:4)','Que ofertas o povo pensou em levar? (Mq 6:6-7)','Quais são as três coisas que o Senhor pede? (Mq 6:8)'],
 read:'Leiam Miqueias 6:6-8 e Mateus 23:23. Perguntem: qual das três coisas eu mais preciso praticar esta semana?',
 estudo:{
  leitura:'1 Samuel 15:22; Oseias 6:6; Miqueias 6; Mateus 22:34-40; 23:23; Romanos 12:1-2',
  interpretar:[
   {q:'Por que Deus começa o processo lembrando o Egito?',
    ops:['Porque a obediência é resposta à graça que ele já deu','Porque Israel ainda devia pagar a Deus o preço da sua saída','Porque queria que o povo voltasse a morar ali por um tempo'],
    com:'Certamente, te fiz subir da terra do Egito e da casa da servidão te remi (Mq 6:4).', refs:'Mq 6:3-5'},
   {q:'Qual era o erro das perguntas de Mq 6:6-7?',
    com:'Achar que Deus se agrada de ofertas cada vez maiores, como se pudesse ser comprado, em vez de um coração transformado (Mq 6:6-7).', refs:'Mq 6:6-7'},
   {q:'O que significa "andar humildemente com o teu Deus"?',
    ops:['Viver cada dia em comunhão e dependência de Deus','Viver escondido, sem falar com ninguém sobre a própria fé','Andar devagar e de cabeça baixa quando se vai ao templo'],
    com:'E andes humildemente com o teu Deus (Mq 6:8).', refs:'Mq 6:8'}
  ],
  comparar:{t:'o que agrada a Deus', passagens:[
    {ref:'1Sm 15:22', t:'O obedecer é melhor do que o sacrificar.'},
    {ref:'Mq 6:8', t:'Que pratiques a justiça, e ames a beneficência, e andes humildemente.'},
    {ref:'Mt 23:23', t:'O juízo, a misericórdia e a fé.'}],
   q:'O que essas passagens mostram?',
   com:'O que Deus quer é a vida inteira, não só ofertas.'},
  cristo:'O povo perguntou se devia dar o primogênito pelo pecado. Deus não pediu isso de nós: ele mesmo deu o seu Filho primogênito pelos nossos pecados (Jo 3:16; Rm 8:32). Jesus viveu perfeitamente Mq 6:8: justo, cheio de misericórdia e humilde (Fp 2:8). Agora, salvos por ele, podemos andar humildemente com Deus.',
  aplicar:['Escolha uma ação de justiça, uma de misericórdia e um tempo de oração humilde esta semana.','Agradeça porque Deus deu o próprio Filho, e não pediu o seu.']
 }});

/* ===================== Mq 7 ===================== */
CAPS.push({...REIS, id:'mq-06', title:'Miqueias 7: quem é Deus semelhante a ti?', ref:'Mq 7',
 scenes:[
  {place:'Ai de mim!', ref:'Mq 7:1-6', bg:'luto', cue:'luto', flags:{gente:[{...MIQ, x:200, ex:'chora'}]},
   hot:[{n:'ninguem',x:300,y:240,label:'Nem o amigo, nem a família'}], beats:[
    {nar:'Ai de mim! Porque estou como quando são colhidas as frutas do verão: não há cacho para comer. Pereceu o piedoso da terra, e não há entre os homens um que seja reto.', ref:'Mq 7:1-2'},
    {game:'lacuna', w:'piedoso', ops:['soldado','rico']},
    {game:'texto', q:'Como Miqueias descreve a sociedade?', ops:['Sem ninguém reto; até a família desconfiava','Cheia de justos','Em paz'], ref:'Mq 7:2,6', tip:'Os inimigos estão em casa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Eu olharei para o Senhor', ref:'Mq 7:7-13', bg:'caverna', cue:'alianca', flags:{noite:true, gente:[{...MIQ, x:200}]},
   hot:[{n:'olharei',x:300,y:240,label:'Quando cair, levantar-me-ei'}], beats:[
    {who:'Miqueias', t:'Eu, porém, esperarei no Senhor; esperarei no Deus da minha salvação; o meu Deus me ouvirá.', ref:'Mq 7:7'},
    {game:'lacuna', w:'esperarei', ops:['fugirei','dormirei']},
    {nar:'Ó inimiga minha, não te alegres a meu respeito; ainda que eu tenha caído, levantar-me-ei; se morar nas trevas, o Senhor será a minha luz.', ref:'Mq 7:8'},
    {game:'texto', q:'O que Miqueias diz quando cai?', ops:['Levantar-me-ei; o Senhor será a minha luz','Desisto','Vou me vingar'], ref:'Mq 7:8', tip:'Esperança no escuro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'No fundo do mar', ref:'Mq 7:18-20', bg:'mar', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'mar2',x:300,y:240,label:'Quem é como tu?'}], beats:[
    {who:'Miqueias', t:'Quem é Deus semelhante a ti, que perdoa a iniquidade e que passa por cima da rebelião do restante da sua herança? Ele não retém a sua ira para sempre, porque tem prazer na benignidade.', ref:'Mq 7:18'},
    {game:'lacuna', w:'benignidade', ops:['vingança','guerra']},
    {nar:'Tornará a apiedar-se de nós; subjugará as nossas iniquidades e lançará todos os nossos pecados nas profundezas do mar.', ref:'Mq 7:19'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Ai de mim! Não há cacho para comer','Não há um que seja reto','Eu, porém, esperarei no Senhor','Ainda que eu tenha caído, levantar-me-ei','Quem é Deus semelhante a ti?','Lançará os nossos pecados no fundo do mar'], ref:'Mq 7', done:'Miqueias olhou ao redor e não viu ninguém fiel, nem na família. Mas decidiu esperar no Senhor: mesmo caído e no escuro, Deus seria a sua luz. O livro termina em louvor: quem é como Deus, que perdoa e joga os nossos pecados no fundo do mar?'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Lançará todos os nossos pecados nas profundezas do mar', ref:'Mq 7:19'}
  ]}
 ],
 notes:{
  ninguem:{tipo:'hist', t:'Nem o amigo, nem a família', p:['Miqueias se sente como quem procura fruta depois da colheita e não acha nada: os fiéis sumiram (Mq 7:1-2). Os poderosos se uniam para fazer o mal, e o juiz pedia suborno (Mq 7:3).','A desconfiança chegou à família: não confie no amigo, guarde a boca até da esposa; o filho despreza o pai, a filha se levanta contra a mãe, e os inimigos são os da própria casa (Mq 7:5-6). Jesus citou estas palavras ao falar das divisões que o evangelho traria (Mt 10:35-36).'], src:'Sl 12:1; Mq 7:1-6; Mt 10:34-36.'},
  olharei:{tipo:'teo', t:'Quando cair, levantar-me-ei', p:['"Eu, porém" (Mq 7:7) é a virada do capítulo. Quando não havia em quem confiar entre os homens, Miqueias olha para o Senhor, espera e sabe que será ouvido.','Falando como a própria Jerusalém caída, ele diz à inimiga: não se alegre; se eu cair, me levantarei; se estiver nas trevas, o Senhor será a minha luz (Mq 7:8). Ele aceita a disciplina, porque pecou, até que Deus faça justiça e o traga à luz (Mq 7:9).'], src:'Sl 27:1; 130:5-6; Mq 7:7-10; Pv 24:16.'},
  mar2:{tipo:'teo', t:'Quem é como tu?', p:['O nome Miqueias significa "Quem é como o Senhor?". O livro termina com essa pergunta: quem é Deus como tu, que perdoa o pecado? (Mq 7:18). Ele não guarda a ira para sempre, porque tem prazer no amor fiel.','Deus pisará os nossos pecados e os lançará no fundo do mar (Mq 7:19), como lançou o exército do faraó (Êx 15:4-5). E cumprirá a fidelidade prometida a Jacó e o amor jurado a Abraão (Mq 7:20; Lc 1:72-73).'], src:'Êx 15:4-5,11; Sl 103:12; Mq 7:18-20; Lc 1:68-75.'}
 },
 endTitle:'Quem é como Deus?', endText:'Miqueias lamentou: ai de mim! Sou como quem procura frutas depois da colheita e não encontra nem um cacho. Os fiéis desapareceram da terra; não há ninguém honesto. Não confie no vizinho, nem no amigo; os inimigos de um homem são os da sua própria casa. Mas eu olho para o Senhor, espero no Deus da minha salvação; o meu Deus me ouvirá. Não se alegre com a minha desgraça, inimiga minha! Embora eu tenha caído, vou me levantar. Embora eu esteja na escuridão, o Senhor será a minha luz. Quem é Deus como tu, que perdoa o pecado e esquece a rebeldia do restante do seu povo? Tu não ficas irado para sempre, porque tens prazer em mostrar amor. De novo terás compaixão de nós; pisarás as nossas maldades e lançarás todos os nossos pecados no fundo do mar. Serás fiel a Jacó e mostrarás amor a Abraão, como prometeste aos nossos pais desde os tempos antigos.',
 events:[['Ai de mim!','Mq 7:1'],['Não há um reto','Mq 7:2'],['Esperarei no Senhor','Mq 7:7'],['Levantar-me-ei','Mq 7:8'],['Quem é Deus semelhante a ti?','Mq 7:18'],['Pecados no fundo do mar','Mq 7:19']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Para usar de misericórdia com nossos pais e lembrar-se do seu santo concerto, e do juramento que jurou a Abraão.','Lc 1:72-73'],['Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar.','1Jo 1:9'],['Eu sou a luz do mundo.','Jo 8:12']]},
 promessa:{t:'Deus lança os nossos pecados no fundo do mar', ref:'Mq 7:19'},
 versiculo:{v:'Lançará todos os nossos pecados nas profundezas do mar', ref:'Mq 7:19'},
 conversa:['O que Miqueias decidiu fazer quando não havia ninguém fiel? (Mq 7:7)','O que ele diz quando cai? (Mq 7:8)','Para onde Deus lança os nossos pecados? (Mq 7:19)'],
 read:'Leiam Miqueias 7:7-8,18-20 e Salmo 103:8-12. Perguntem: eu acredito que Deus jogou os meus pecados no fundo do mar?',
 estudo:{
  leitura:'Êxodo 15:4-11; Salmo 103:8-12; Miqueias 7; Mateus 10:34-36; Lucas 1:68-75; 1 João 1:9',
  interpretar:[
   {q:'Como Miqueias reage à corrupção total ao seu redor?',
    ops:['Decide esperar e olhar para o Senhor','Decide fugir para as montanhas de Judá','Decide lutar sozinho contra os reis'],
    com:'Eu, porém, esperarei no Senhor; esperarei no Deus da minha salvação (Mq 7:7).', refs:'Mq 7:1-7'},
   {q:'O que Mq 7:8 ensina sobre a queda?',
    com:'Que quem pertence a Deus pode cair, mas se levanta, e o Senhor é a sua luz mesmo nas trevas (Mq 7:8).', refs:'Mq 7:8-10'},
   {q:'Que imagem Deus usa para o perdão em Mq 7:19?',
    ops:['Lançar os pecados no fundo do mar','Escrever os pecados na areia da praia','Queimar os pecados no altar do templo'],
    com:'E lançará todos os nossos pecados nas profundezas do mar (Mq 7:19).', refs:'Mq 7:18-20'}
  ],
  comparar:{t:'o perdão completo de Deus', passagens:[
    {ref:'Sl 103:12', t:'Quanto está longe o oriente do ocidente, assim afasta de nós as nossas transgressões.'},
    {ref:'Mq 7:19', t:'Lançará todos os nossos pecados nas profundezas do mar.'},
    {ref:'1Jo 1:9', t:'Ele é fiel e justo para nos perdoar os pecados.'}],
   q:'O que essas passagens mostram?',
   com:'O perdão de Deus é completo e definitivo.'},
  cristo:'Miqueias terminou perguntando: quem é Deus como tu, que perdoa? A resposta completa está na cruz: Deus pôs sobre Cristo os nossos pecados e os afundou de vez (1Pe 2:24). Zacarias, pai de João Batista, cantou que, com a vinda de Jesus, Deus cumpria o juramento feito a Abraão (Lc 1:72-73), o mesmo de Mq 7:20.',
  aplicar:['Entregue a Deus um pecado que você ainda carrega e creia que ele foi lançado ao mar.','Se você caiu, levante-se olhando para o Senhor, a sua luz.']
 }});

})();
