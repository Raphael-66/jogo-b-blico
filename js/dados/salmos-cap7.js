/* Salmos por blocos, lote 7: Sl 135 – 150. */
window.CAPS = window.CAPS || [];
(function(){
const REINO = {era:'reino', eraName:'O reino: Samuel, Saul e Davi'}, EXILIO = {era:'exilio', eraName:'O exílio na Babilônia'}, RET = {era:'retorno', eraName:'O retorno e a espera'};
const DAVI = {id:'davi', nm:'Davi', r:'laE'}, DAVIV = {id:'davi', nm:'Davi', k:'old', r:'laE'};
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judeu',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',r:'laA',x:230},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:290}];
const LEV = [{id:'levita',nm:'Levita',r:'laA',x:120},{id:'levita',nm:'Levita',r:'laA',x:280}];

/* ===================== Sl 135–136 ===================== */
CAPS.push({...RET, id:'sl-43', title:'Salmos 135–136: a sua benignidade dura para sempre', ref:'Sl 135–136',
 scenes:[
  {place:'Têm boca, mas não falam', ref:'Sl 135', bg:'templo', cue:'alianca', flags:{gente:LEV.concat([{id:'povo',nm:'Judeu',r:'laC',x:200}])},
   hot:[{n:'idolos',x:300,y:240,label:'Ídolos de prata e ouro'}], beats:[
    {nar:'Louvai ao Senhor, porque o Senhor é bom; cantai louvores ao seu nome, porque é agradável. Tudo o que o Senhor quis fez, nos céus e na terra.', ref:'Sl 135:3,6'},
    {nar:'Os ídolos das nações são prata e ouro, obra das mãos dos homens. Têm boca, mas não falam; têm olhos, mas não veem.', ref:'Sl 135:15-16'},
    {game:'lacuna', w:'ídolos', ops:['anjos','reis']},
    {game:'texto', q:'Qual é a diferença entre o Senhor e os ídolos no Salmo 135?', ops:['O Senhor faz tudo o que quer; os ídolos não falam nem veem','Os ídolos são mais fortes','Não há diferença'], ref:'Sl 135:6,15-17', tip:'Obra das mãos dos homens.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Porque a sua benignidade dura para sempre', ref:'Sl 136:1-16', bg:'deserto', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'refrao',x:300,y:240,label:'Vinte e seis vezes'}], beats:[
    {nar:'Louvai ao Senhor, porque ele é bom; porque a sua benignidade dura para sempre. Àquele que fez os grandes luminares; porque a sua benignidade dura para sempre. Àquele que dividiu o mar Vermelho em duas partes; porque a sua benignidade dura para sempre.', ref:'Sl 136:1,7,13'},
    {game:'lacuna', w:'benignidade', ops:['ira','espada']},
    {game:'texto', q:'Quantas vezes o refrão se repete no Salmo 136?', ops:['Vinte e seis, uma em cada verso','Uma vez','Três vezes'], ref:'Sl 136', tip:'Cada verso termina igual.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Lembrou-se de nós', ref:'Sl 136:17-26', bg:'campina', cue:'alianca', flags:{gente:POVO.map(p => ({...p, ex:'ri'}))},
   hot:[{n:'lembrou',x:300,y:240,label:'No nosso abatimento'}], beats:[
    {nar:'O qual se lembrou de nós em nosso abatimento; porque a sua benignidade dura para sempre. E nos remiu dos nossos inimigos; porque a sua benignidade dura para sempre.', ref:'Sl 136:23-24'},
    {game:'lacuna', w:'abatimento', ops:['palácio','festa']},
    {game:'ordem', prompt:'Ponha em ordem o que o Salmo 136 conta.', items:['Fez os céus com entendimento','Fez os grandes luminares','Feriu o Egito','Dividiu o mar Vermelho','Guiou o povo no deserto','Lembrou-se de nós no abatimento'], ref:'Sl 136', done:'Da criação ao deserto e ao exílio, cada obra de Deus termina com o mesmo refrão: a sua benignidade dura para sempre.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Louvai ao Senhor, porque ele é bom; porque a sua benignidade dura para sempre', ref:'Sl 136:1'}
  ]}
 ],
 notes:{
  idolos:{tipo:'teo', t:'Ídolos de prata e ouro', p:['O Salmo 135 louva o Senhor que escolheu Jacó, faz tudo o que quer, mandou sinais no Egito e deu a terra ao seu povo (Sl 135:4-12).','Os ídolos têm boca, olhos e ouvidos, mas não falam, não veem, não ouvem; e quem confia neles fica como eles (Sl 135:15-18; 115:4-8). Para o povo que voltou da Babilônia, cheia de ídolos, isso era bem concreto.'], src:'Sl 115:3-8; 135; Is 44:9-20; 1Ts 1:9.'},
  refrao:{tipo:'hist', t:'Vinte e seis vezes', p:['O Salmo 136 era cantado em resposta: um levita dizia a primeira metade, e o povo respondia "porque a sua benignidade dura para sempre", 26 vezes (Sl 136).','O mesmo refrão foi cantado quando a arca chegou (1Cr 16:34), na dedicação do templo (2Cr 7:3), por Josafá antes da batalha (2Cr 20:21) e no alicerce do segundo templo (Ed 3:11).'], src:'1Cr 16:34,41; 2Cr 5:13; 7:3; 20:21; Ed 3:11; Sl 136.'},
  lembrou:{tipo:'teo', t:'No nosso abatimento', p:['Depois da criação e do êxodo, o salmo chega ao presente do povo: ele se lembrou de nós no nosso abatimento e nos livrou (Sl 136:23-24). Para quem voltou do exílio, era a sua própria história.','E termina: ele dá alimento a toda carne; dai graças ao Deus dos céus (Sl 136:25-26).'], src:'Sl 136:23-26; Lc 1:48,54.'}
 },
 endTitle:'Dura para sempre', endText:'O Salmo 135 diz: louvem ao Senhor, porque ele é bom; tudo o que ele quis, ele fez no céu e na terra. Os ídolos das nações são de prata e ouro, feitos por mãos humanas: têm boca, mas não falam; têm olhos, mas não veem. O Salmo 136 era cantado em dois grupos: um lembrava uma obra de Deus, e o outro respondia: porque a sua benignidade dura para sempre. Deus fez os céus e os grandes luminares, tirou Israel do Egito, dividiu o mar Vermelho, guiou o povo no deserto, se lembrou de nós quando estávamos humilhados e nos livrou dos inimigos. A sua benignidade dura para sempre.',
 events:[['O Senhor é bom','Sl 135:3'],['Tudo o que quis fez','Sl 135:6'],['Têm boca, mas não falam','Sl 135:16'],['Dividiu o mar Vermelho','Sl 136:13'],['Lembrou-se de nós','Sl 136:23'],['Dai graças ao Deus dos céus','Sl 136:26']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Dos ídolos vos convertestes a Deus, para servir ao Deus vivo e verdadeiro.','1Ts 1:9'],['Porque atentou na baixeza de sua serva.','Lc 1:48'],['Filhinhos, guardai-vos dos ídolos.','1Jo 5:21']]},
 promessa:{t:'A benignidade do Senhor dura para sempre', ref:'Sl 136:1'},
 versiculo:{v:'Louvai ao Senhor, porque ele é bom; porque a sua benignidade dura para sempre', ref:'Sl 136:1'},
 conversa:['Como são os ídolos? (Sl 135:16)','Qual é o refrão do Salmo 136?','Quando Deus se lembrou de nós? (Sl 136:23)'],
 read:'Leiam o Salmo 136 em dois grupos, um dizendo a primeira parte e o outro o refrão. Perguntem: que obras de Deus eu colocaria neste salmo?',
 estudo:{
  leitura:'1 Crônicas 16:34; 2 Crônicas 7:3; Esdras 3:11; Salmos 115:3-8; 135–136; 1 Tessalonicenses 1:9-10; 1 João 5:21',
  interpretar:[
   {q:'Por que os ídolos não merecem confiança?',
    ops:['São obra de mãos humanas e não falam, não veem, não ouvem','São caros demais e só os reis e os ricos podem ter um em casa','São deuses mais fracos, que só ajudam quem mora perto deles'],
    com:'Têm boca, mas não falam; têm olhos, mas não veem (Sl 135:16).', refs:'Sl 135:15-18'},
   {q:'Como o Salmo 136 era cantado?',
    com:'Em resposta: um grupo lembrava uma obra de Deus e o outro respondia com o refrão (Sl 136; Ed 3:11).', refs:'Sl 136; Ed 3:11'},
   {q:'Onde a história do Salmo 136 chega no fim?',
    ops:['Ao povo humilhado de quem Deus se lembrou','Ao templo construído pelo rei Salomão','À volta do povo para a terra do Egito'],
    com:'O qual se lembrou de nós em nosso abatimento (Sl 136:23).', refs:'Sl 136:23-26'}
  ],
  comparar:{t:'o refrão eterno', passagens:[
    {ref:'1Cr 16:34', t:'Louvai ao Senhor, porque é bom; porque a sua benignidade dura para sempre.'},
    {ref:'Ed 3:11', t:'Porque é bom; porque a sua benignidade dura para sempre sobre Israel.'},
    {ref:'Sl 136:1', t:'Porque a sua benignidade dura para sempre.'}],
   q:'O que essas passagens mostram?',
   com:'A arca, o templo, a volta do exílio: em todas as épocas, o mesmo refrão.'},
  cristo:'O Salmo 136 conta que Deus se lembrou de nós no nosso abatimento e nos livrou. Maria cantou o mesmo: ele olhou para a humildade da sua serva e se lembrou da sua misericórdia (Lc 1:48,54). Em Jesus, a benignidade que dura para sempre ganhou rosto. E por ele saímos dos ídolos mudos para servir ao Deus vivo (1Ts 1:9).',
  aplicar:['Escreva o seu próprio "Salmo 136" com cinco obras de Deus na sua vida.','Identifique algo que tem sido um "ídolo" e devolva a Deus o primeiro lugar.']
 }});

/* ===================== Sl 137 ===================== */
CAPS.push({...EXILIO, id:'sl-44', title:'Salmo 137: junto aos rios da Babilônia', ref:'Sl 137',
 scenes:[
  {place:'Sentados e chorando', ref:'Sl 137:1-2', bg:'jordao', cue:'luto', flags:{gente:POVO.map(p => ({...p, ex:'chora'}))},
   hot:[{n:'rios',x:300,y:240,label:'Os canais da Babilônia'}], beats:[
    {nar:'Junto aos rios de Babilônia, nos assentamos e chorávamos, lembrando-nos de Sião. Sobre os salgueiros que há no meio dela, penduramos as nossas harpas.', ref:'Sl 137:1-2'},
    {game:'lacuna', w:'harpas', ops:['espadas','roupas']},
    {game:'texto', q:'O que os exilados fizeram com as harpas?', ops:['Penduraram nos salgueiros','Venderam','Tocaram para os babilônios'], ref:'Sl 137:2', tip:'Não havia ânimo para cantar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como cantaremos?', ref:'Sl 137:3-4', bg:'jordao', cue:'luto', flags:{gente:[{id:'babilonio',nm:'Babilônio',r:'laB',x:150},{id:'levita',nm:'Levita',r:'laA',x:230,ex:'chora'}]},
   hot:[{n:'cantai',x:300,y:240,label:'Cantai-nos um dos cânticos de Sião'}], beats:[
    {nar:'Pois lá aqueles que nos levaram cativos nos pediam canções, dizendo: cantai-nos um dos cânticos de Sião.', ref:'Sl 137:3'},
    {who:'Os exilados', t:'Como cantaremos a canção do Senhor em terra estranha?', ref:'Sl 137:4'},
    {game:'lacuna', w:'estranha', ops:['santa','boa']},
    {game:'texto', q:'Por que os exilados não queriam cantar?', ops:['Os cânticos de Sião não eram para diversão dos inimigos em terra estranha','Porque tinham esquecido','Porque estavam doentes'], ref:'Sl 137:3-4', tip:'O louvor não era espetáculo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Se eu me esquecer de ti, ó Jerusalém', ref:'Sl 137:5-9', bg:'luto', cue:'luto', flags:{gente:[{id:'levita',nm:'Levita',r:'laA',x:200}]},
   hot:[{n:'justica2',x:300,y:240,label:'Um clamor por justiça'}], beats:[
    {who:'Os exilados', t:'Se eu me esquecer de ti, ó Jerusalém, esqueça-se a minha direita da sua destreza. Apegue-se-me a língua ao paladar, se me não lembrar de ti.', ref:'Sl 137:5-6'},
    {game:'lacuna', w:'Jerusalém', ops:['Babilônia','Egito']},
    {nar:'O salmo termina com um grito duro por justiça contra Edom e Babilônia, que tinham destruído Jerusalém. É um lamento honesto, entregue a Deus, o Juiz.', ref:'Sl 137:7-9'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Junto aos rios de Babilônia','Chorávamos, lembrando-nos de Sião','Penduramos as nossas harpas','Cantai-nos um dos cânticos de Sião','Como cantaremos em terra estranha?','Se eu me esquecer de ti, ó Jerusalém'], ref:'Sl 137', done:'Longe de casa, os exilados choraram e juraram não esquecer Jerusalém. Deus guardou essa saudade e os trouxe de volta.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Junto aos rios de Babilônia, nos assentamos e chorávamos, lembrando-nos de Sião', ref:'Sl 137:1'}
  ]}
 ],
 notes:{
  rios:{tipo:'hist', t:'Os canais da Babilônia', p:['A Babilônia ficava entre o Tigre e o Eufrates, cortada por canais de irrigação com salgueiros nas margens. Ezequiel e outros exilados viviam junto ao rio Quebar, um desses canais (Ez 1:1; 3:15).','Os levitas cantores, que tocavam no templo, penduraram as harpas: o templo estava destruído e não havia ânimo para cantar (Sl 137:1-2).'], src:'2Rs 25:8-11; Sl 137:1-2; Ez 1:1-3; 3:15.'},
  cantai:{tipo:'teo', t:'Cantai-nos um dos cânticos de Sião', p:['Os babilônios pediam por diversão as canções de Sião (Sl 137:3). Mas aqueles cânticos eram louvor ao Senhor, ligados ao templo e à aliança, e não música para zombaria (Sl 137:4).','Mesmo assim, os profetas mostraram que Deus estava com o seu povo também ali: Jeremias mandou buscar a paz da cidade e orar por ela (Jr 29:7), e Daniel orava voltado para Jerusalém (Dn 6:10).'], src:'Sl 137:3-4; Jr 29:4-14; Dn 6:10; Ez 11:16.'},
  justica2:{tipo:'teo', t:'Um clamor por justiça', p:['Os exilados juram não esquecer Jerusalém (Sl 137:5-6). Os versos finais pedem justiça contra Edom, que festejou a queda da cidade (Ob 1:10-14), e contra a Babilônia, que a destruiu (Sl 137:7-9). Jeremias e Isaías anunciaram esse juízo (Is 13; Jr 51).','São palavras de dor extrema. A Bíblia as guarda para mostrar que podemos levar a Deus até o nosso desejo de justiça, em vez de nos vingar (Rm 12:19). Jesus nos ensina também a orar pelos inimigos (Mt 5:44).'], src:'Sl 137:5-9; Is 13; Jr 51:24,56; Ob 1:10-14; Rm 12:19; Mt 5:44.'}
 },
 endTitle:'Junto aos rios', endText:'Levados para a Babilônia depois da destruição de Jerusalém, os exilados se sentavam junto aos rios e choravam, lembrando-se de Sião. Penduraram as harpas nos salgueiros. Os babilônios, que os tinham levado presos, pediam: cantem para nós um dos cânticos de Sião! Mas eles respondiam: como poderíamos cantar a canção do Senhor numa terra estrangeira? E juraram: se eu me esquecer de ti, ó Jerusalém, que a minha mão direita esqueça a sua habilidade e a minha língua grude no céu da boca. O salmo termina com um grito duro por justiça, entregue a Deus.',
 events:[['Junto aos rios de Babilônia','Sl 137:1'],['Chorávamos, lembrando de Sião','Sl 137:1'],['As harpas nos salgueiros','Sl 137:2'],['Cantai-nos um cântico','Sl 137:3'],['Como cantaremos?','Sl 137:4'],['Se eu me esquecer de ti','Sl 137:5']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque não temos aqui cidade permanente, mas buscamos a futura.','Hb 13:14'],['Não vos vingueis a vós mesmos... minha é a vingança.','Rm 12:19'],['Amai a vossos inimigos e orai pelos que vos perseguem.','Mt 5:44']]},
 promessa:{t:'Deus guarda a saudade dos seus e os traz de volta', ref:'Jr 29:10-14; Sl 137'},
 versiculo:{v:'Junto aos rios de Babilônia, nos assentamos e chorávamos, lembrando-nos de Sião', ref:'Sl 137:1'},
 conversa:['Onde os exilados se sentavam? (Sl 137:1)','O que fizeram com as harpas? (Sl 137:2)','O que juraram sobre Jerusalém? (Sl 137:5)'],
 read:'Leiam o Salmo 137:1-6 e Hebreus 13:14. Perguntem: eu tenho saudade da "cidade de Deus"?',
 estudo:{
  leitura:'2 Reis 25:8-21; Salmo 137; Jeremias 29:4-14; 51:24; Daniel 6:10; Obadias 1:10-14; Romanos 12:17-21; Hebreus 11:13-16; 13:14',
  interpretar:[
   {q:'Por que os exilados penduraram as harpas?',
    ops:['Estavam de luto pela destruição de Jerusalém e do templo','Tinham esquecido as músicas depois de tantos anos longe','Os babilônios tinham proibido qualquer instrumento musical'],
    com:'Chorávamos, lembrando-nos de Sião. Sobre os salgueiros... penduramos as nossas harpas (Sl 137:1-2).', refs:'Sl 137:1-2'},
   {q:'O que significa "como cantaremos em terra estranha"?',
    com:'Que os cânticos do Senhor não eram espetáculo para os inimigos e que, longe do templo, era difícil louvar; mesmo assim, Deus continuava com eles (Sl 137:4; Jr 29:7).', refs:'Sl 137:3-4; Jr 29:7'},
   {q:'Como entender os versos duros do fim?',
    ops:['Como um lamento honesto por justiça, entregue a Deus, não como ordem de vingança','Como uma regra que o povo de Deus deve seguir sempre que for atacado por outra nação','Como palavras de um inimigo de Israel, que foram postas no salmo por engano'],
    com:'Não vos vingueis a vós mesmos... minha é a vingança (Rm 12:19).', refs:'Sl 137:7-9; Rm 12:19'}
  ],
  comparar:{t:'a cidade que se busca', passagens:[
    {ref:'Sl 137:5', t:'Se eu me esquecer de ti, ó Jerusalém.'},
    {ref:'Hb 11:16', t:'Desejam uma melhor, isto é, a celestial.'},
    {ref:'Hb 13:14', t:'Não temos aqui cidade permanente, mas buscamos a futura.'}],
   q:'O que essas passagens mostram?',
   com:'A saudade de Jerusalém aponta para a cidade que Deus prepara para os seus.'},
  cristo:'Os exilados choraram junto aos rios lembrando Sião. Jesus chorou sobre Jerusalém (Lc 19:41) e, na cruz, levou sobre si o juízo e a injustiça, orando pelos que o crucificavam (Lc 23:34). Por ele, o povo de Deus de todas as nações espera a nova Jerusalém, onde não haverá mais choro (Ap 21:2-4).',
  aplicar:['Ore pelos cristãos que vivem longe de casa ou perseguidos.','Leve a Deus, em oração, uma injustiça que você sofreu, em vez de se vingar.']
 }});

/* ===================== Sl 138–145 ===================== */
CAPS.push({...REINO, id:'sl-45', title:'Salmos 138–145: Senhor, tu me sondaste e me conheces', ref:'Sl 138–145',
 scenes:[
  {place:'Para onde fugirei?', ref:'Sl 139:1-12', bg:'ceu', cue:'sonho', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'sondaste',x:300,y:240,label:'Deus em todo lugar'}], beats:[
    {who:'Davi', t:'Senhor, tu me sondaste e me conheces. Tu conheces o meu assentar e o meu levantar; de longe entendes o meu pensamento.', ref:'Sl 139:1-2'},
    {game:'lacuna', w:'conheces', ops:['esqueces','julgas']},
    {who:'Davi', t:'Para onde me irei do teu Espírito ou para onde fugirei da tua face? Se subir ao céu, tu aí estás; se fizer no Seol a minha cama, eis que tu ali estás também.', ref:'Sl 139:7-8'},
    {game:'texto', q:'Existe algum lugar onde Deus não esteja, segundo o Salmo 139?', ops:['Não; ele está no céu, no abismo e nos confins do mar','Sim, no mar','Sim, na escuridão'], ref:'Sl 139:7-12', tip:'Até as trevas são como luz para ele.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Entreteceste-me no ventre', ref:'Sl 139:13-24', bg:'tendas', cue:'alianca', flags:{gente:[{id:'mae',nm:'Mãe',k:'woman',r:'laE',x:200}]},
   hot:[{n:'ventre',x:300,y:240,label:'Escritos no teu livro'}], beats:[
    {who:'Davi', t:'Pois possuíste o meu interior; entreteceste-me no ventre de minha mãe. Eu te louvarei, porque de um modo terrível e tão maravilhoso fui formado.', ref:'Sl 139:13-14'},
    {game:'lacuna', w:'ventre', ops:['palácio','deserto']},
    {who:'Davi', t:'Sonda-me, ó Deus, e conhece o meu coração; prova-me e conhece os meus pensamentos. E vê se há em mim algum caminho mau e guia-me pelo caminho eterno.', ref:'Sl 139:23-24'},
    {game:'texto', q:'Onde Deus formou Davi?', ops:['No ventre da sua mãe','No campo','No templo'], ref:'Sl 139:13', tip:'Antes de nascer, Deus já cuidava.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Grande é o Senhor', ref:'Sl 140–145', bg:'caverna', cue:'alianca', flags:{gente:[{...DAVIV, x:200}]},
   hot:[{n:'geracao',x:300,y:240,label:'De geração em geração'}], beats:[
    {who:'Davi', t:'Tu és o meu refúgio e a minha porção na terra dos viventes. Ensina-me a fazer a tua vontade, pois és o meu Deus.', ref:'Sl 142:5; 143:10'},
    {game:'lacuna', w:'vontade', ops:['casa','guerra']},
    {nar:'Grande é o Senhor e mui digno de ser louvado. Uma geração louvará as tuas obras à outra geração. Piedoso e benigno é o Senhor, sofredor e de grande misericórdia.', ref:'Sl 145:3-4,8'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Senhor, tu me sondaste','Para onde fugirei da tua face?','Entreteceste-me no ventre','Sonda-me e guia-me pelo caminho eterno','Ensina-me a fazer a tua vontade','Uma geração louvará à outra'], ref:'Sl 139–145', done:'O Deus que conhece cada pensamento e formou cada um no ventre é o Deus grande que as gerações louvam.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eu te louvarei, porque de um modo terrível e tão maravilhoso fui formado', ref:'Sl 139:14'}
  ]}
 ],
 notes:{
  sondaste:{tipo:'teo', t:'Deus em todo lugar', p:['O Salmo 139 fala de três verdades sobre Deus: ele conhece tudo (Sl 139:1-6), está em todo lugar (Sl 139:7-12) e criou cada pessoa com cuidado (Sl 139:13-16).','Para Davi, isso não é ameaça, mas consolo: mesmo nas trevas, a mão de Deus o guia e a sua direita o segura (Sl 139:10-12).'], src:'Sl 139:1-12; Jr 23:23-24; Hb 4:13.'},
  ventre:{tipo:'teo', t:'Escritos no teu livro', p:['Deus formou Davi no ventre como quem tece um tecido; os seus dias estavam escritos no livro de Deus antes de existirem (Sl 139:13-16). Cada vida humana, desde o ventre, é obra de Deus.','O salmo termina pedindo que Deus examine o coração e mostre qualquer caminho mau, para guiá-lo no caminho eterno (Sl 139:23-24).'], src:'Jó 10:8-12; Sl 139:13-24; Jr 1:5; Ef 2:10.'},
  geracao:{tipo:'teo', t:'De geração em geração', p:['Os Salmos 140 a 144 são orações de Davi em perigo; o 142 tem o título "quando estava na caverna" (1Sm 22:1). Ele diz: tu és o meu refúgio e a minha porção (Sl 142:5) e pede: ensina-me a fazer a tua vontade (Sl 143:10).','O Salmo 145 é o último de Davi e um acróstico de louvor: grande é o Senhor; uma geração conta à outra; o Senhor está perto de todos os que o invocam (Sl 145:3-4,18).'], src:'1Sm 22:1; Sl 140–145; Jo 4:34.'}
 },
 endTitle:'Tu me conheces', endText:'Davi orou: Senhor, tu me examinas e me conheces; sabes quando me sento e quando me levanto, e de longe entendes os meus pensamentos. Para onde eu poderia fugir da tua presença? Se eu subir ao céu, tu estás lá; se descer ao mundo dos mortos, lá também estás. Tu formaste o meu interior e me teceste no ventre da minha mãe; eu te louvo porque fui feito de modo tão maravilhoso. Sonda-me, ó Deus, e vê se há em mim algum caminho mau; guia-me pelo caminho eterno. Em outros salmos, Davi pediu: ensina-me a fazer a tua vontade. E no último, cantou: grande é o Senhor; uma geração contará as tuas obras à outra.',
 events:[['Tu me sondaste','Sl 139:1'],['Para onde fugirei?','Sl 139:7'],['Entreteceste-me no ventre','Sl 139:13'],['Sonda-me, ó Deus','Sl 139:23'],['Ensina-me a fazer a tua vontade','Sl 143:10'],['Grande é o Senhor','Sl 145:3']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não há criatura alguma encoberta diante dele.','Hb 4:13'],['Somos feitura sua, criados em Cristo Jesus para as boas obras.','Ef 2:10'],['A minha comida é fazer a vontade daquele que me enviou.','Jo 4:34']]},
 promessa:{t:'Perto está o Senhor de todos os que o invocam', ref:'Sl 145:18'},
 versiculo:{v:'Eu te louvarei, porque de um modo terrível e tão maravilhoso fui formado', ref:'Sl 139:14'},
 conversa:['O que Deus conhece de Davi? (Sl 139:1-2)','Onde Deus formou Davi? (Sl 139:13)','O que Davi pede em Sl 139:23-24?'],
 read:'Leiam o Salmo 139 e Efésios 2:10. Perguntem: o que muda saber que Deus me conhece e me formou?',
 estudo:{
  leitura:'1 Samuel 22:1; Salmos 138–145; Jeremias 1:5; João 4:34; Efésios 2:10; Hebreus 4:13',
  interpretar:[
   {q:'O que o Salmo 139 ensina sobre Deus?',
    ops:['Que ele conhece tudo, está em todo lugar e criou cada pessoa','Que ele conhece só os justos e está presente apenas no templo','Que ele criou o mundo, mas não vê o que fazemos no escuro'],
    com:'Tu me sondaste e me conheces... para onde fugirei da tua face?... entreteceste-me no ventre (Sl 139:1,7,13).', refs:'Sl 139:1-16'},
   {q:'Por que Davi pede "sonda-me"?',
    com:'Porque quer que Deus mostre o que há de errado no seu coração e o guie no caminho eterno (Sl 139:23-24).', refs:'Sl 139:23-24'},
   {q:'Qual é o tema do Salmo 145?',
    ops:['A grandeza e a bondade de Deus, contadas de geração em geração','A tristeza de Davi no fim da vida, contada aos seus filhos','As guerras de Israel e os nomes dos seus heróis antigos'],
    com:'Grande é o Senhor... uma geração louvará as tuas obras à outra (Sl 145:3-4).', refs:'Sl 145'}
  ],
  comparar:{t:'formados por Deus', passagens:[
    {ref:'Sl 139:13', t:'Entreteceste-me no ventre de minha mãe.'},
    {ref:'Jr 1:5', t:'Antes que te formasse no ventre, te conheci.'},
    {ref:'Ef 2:10', t:'Somos feitura sua, criados em Cristo Jesus para as boas obras.'}],
   q:'O que essas passagens mostram?',
   com:'Deus conhece e forma cada pessoa antes do nascimento, com um propósito.'},
  cristo:'Davi descobriu que Deus o conhecia por inteiro e estava em todo lugar. Em Jesus, esse Deus se aproximou: o Verbo se fez carne e habitou entre nós (Jo 1:14). Jesus conhecia o coração das pessoas (Jo 2:25) e veio fazer a vontade do Pai (Jo 4:34). Nele somos criados de novo para as boas obras (Ef 2:10).',
  aplicar:['Agradeça a Deus pelo seu corpo e pela sua vida, como em Sl 139:14.','Ore o Salmo 139:23-24 e esteja aberto ao que Deus mostrar.']
 }});

/* ===================== Sl 146–150 ===================== */
CAPS.push({...RET, id:'sl-46', title:'Salmos 146–150: tudo quanto tem fôlego louve ao Senhor', ref:'Sl 146–150',
 scenes:[
  {place:'Sara os quebrantados', ref:'Sl 146–147', bg:'ceu', cue:'alianca', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'estrelas',x:300,y:240,label:'Conta as estrelas e ata as feridas'}], beats:[
    {nar:'Não confieis em príncipes, nem em filho de homem, em quem não há salvação. Bem-aventurado aquele que tem o Deus de Jacó por seu auxílio.', ref:'Sl 146:3,5'},
    {nar:'Sara os quebrantados de coração e lhes ata as feridas. Conta o número das estrelas, chamando-as a todas pelos seus nomes.', ref:'Sl 147:3-4'},
    {game:'lacuna', w:'estrelas', ops:['montanhas','cidades']},
    {game:'texto', q:'O que o mesmo Deus que conta as estrelas faz?', ops:['Cura os quebrantados de coração e trata as feridas','Esquece os pequenos','Só cuida dos reis'], ref:'Sl 147:3-4', tip:'Grandeza e ternura juntas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Louvai-o, sol e lua', ref:'Sl 148–149', bg:'campina', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'criacao3',x:300,y:240,label:'Um coral do universo'}], beats:[
    {nar:'Louvai ao Senhor desde os céus. Louvai-o, sol e lua; louvai-o, todas as estrelas luzentes. Reis da terra e todos os povos, mancebos e donzelas, velhos e crianças.', ref:'Sl 148:1,3,11-12'},
    {game:'lacuna', w:'lua', ops:['guerra','noite']},
    {nar:'Cantai ao Senhor um cântico novo e o seu louvor, na congregação dos santos. Porque o Senhor se agrada do seu povo.', ref:'Sl 149:1,4'},
    {game:'texto', q:'Quem é chamado a louvar no Salmo 148?', ops:['Toda a criação: anjos, astros, animais, reis, jovens e crianças','Só os sacerdotes','Só os anjos'], ref:'Sl 148', tip:'Um coral do céu à terra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Aleluia final', ref:'Sl 150', bg:'templo', cue:'alianca', flags:{gloria:true, gente:LEV.concat([{id:'cantor',nm:'Cantor',r:'laC',x:200}])},
   hot:[{n:'aleluia',x:300,y:240,label:'Todos os instrumentos'}], beats:[
    {nar:'Louvai a Deus no seu santuário; louvai-o no firmamento do seu poder. Louvai-o com o som de trombeta; louvai-o com o saltério e a harpa. Louvai-o com o adufe e a flauta; louvai-o com címbalos sonoros.', ref:'Sl 150:1,3-5'},
    {nar:'Tudo quanto tem fôlego louve ao Senhor. Louvai ao Senhor!', ref:'Sl 150:6'},
    {game:'lacuna', w:'fôlego', ops:['ouro','força']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Não confieis em príncipes','Sara os quebrantados de coração','Conta o número das estrelas','Louvai-o, sol e lua','Cantai ao Senhor um cântico novo','Tudo quanto tem fôlego louve ao Senhor'], ref:'Sl 146–150', done:'O livro dos Salmos começa com "bem-aventurado" e termina com "aleluia": tudo o que respira foi feito para louvar ao Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Tudo quanto tem fôlego louve ao Senhor. Louvai ao Senhor!', ref:'Sl 150:6'}
  ]}
 ],
 notes:{
  estrelas:{tipo:'teo', t:'Conta as estrelas e ata as feridas', p:['Os cinco últimos salmos começam e terminam com "Aleluia" (louvai ao Senhor). O Salmo 146 avisa: não confiem em governantes humanos, que morrem; confiem no Deus que faz justiça aos oprimidos, dá pão aos famintos, liberta os presos e abre os olhos dos cegos (Sl 146:3-9).','O Salmo 147 junta grandeza e ternura: o Deus que conta e nomeia as estrelas é o mesmo que cura os de coração quebrado (Sl 147:3-4). Ele reconstrói Jerusalém e reúne os dispersos (Sl 147:2).'], src:'Sl 146; 147; Is 40:26; 61:1; Lc 4:18; 7:22.'},
  criacao3:{tipo:'teo', t:'Um coral do universo', p:['O Salmo 148 convoca um coral enorme: anjos, sol, lua, estrelas, águas, monstros do mar, fogo, neve, montes, árvores, animais, reis, juízes, jovens, velhos e crianças (Sl 148:1-12).','O Salmo 149 chama o povo de Deus a cantar um cântico novo, porque o Senhor se agrada do seu povo e enfeita os humildes com salvação (Sl 149:1,4).'], src:'Sl 148; 149; Fp 2:9-11; Ap 5:13.'},
  aleluia:{tipo:'teo', t:'Todos os instrumentos', p:['O Salmo 150 é o "aleluia" final de todo o livro. Diz onde louvar (no santuário e no céu), por que louvar (pelos seus feitos e grandeza), com o quê (trombeta, harpa, adufe, dança, flauta, címbalos) e quem deve louvar: tudo o que tem fôlego (Sl 150).','O livro começou com o justo meditando na lei (Sl 1) e passou por lamentos, confissões e louvores. Termina em louvor puro. O Apocalipse mostra toda criatura no céu e na terra louvando o Cordeiro (Ap 5:13).'], src:'Sl 1:1; 150; Ap 5:11-14; 19:1-6.'}
 },
 endTitle:'Aleluia!', endText:'Os últimos cinco salmos começam e terminam com aleluia, que quer dizer "louvem ao Senhor". O Salmo 146 diz: não confiem em governantes humanos; feliz quem tem o Deus de Jacó como ajuda; ele defende os oprimidos, dá pão aos famintos e abre os olhos dos cegos. O Salmo 147 diz: ele cura os de coração quebrado e cuida das suas feridas; conta as estrelas e chama cada uma pelo nome. O Salmo 148 chama todo o universo a louvar: anjos, sol, lua, estrelas, animais, reis, jovens, velhos e crianças. E o Salmo 150 termina o livro: louvem a Deus com trombeta, harpa, tamborim, flauta e címbalos; tudo o que tem fôlego louve ao Senhor. Aleluia!',
 events:[['Não confieis em príncipes','Sl 146:3'],['Sara os quebrantados','Sl 147:3'],['Conta as estrelas','Sl 147:4'],['Louvai-o, sol e lua','Sl 148:3'],['Um cântico novo','Sl 149:1'],['Tudo quanto tem fôlego','Sl 150:6']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Os cegos veem... e aos pobres é anunciado o evangelho.','Lc 7:22'],['Ao que está assentado sobre o trono e ao Cordeiro sejam dadas ações de graças, e honra, e glória.','Ap 5:13'],['Aleluia! Pois já o Senhor, nosso Deus, o Todo-Poderoso, reina.','Ap 19:6']]},
 promessa:{t:'O Senhor sara os quebrantados de coração', ref:'Sl 147:3'},
 versiculo:{v:'Tudo quanto tem fôlego louve ao Senhor. Louvai ao Senhor!', ref:'Sl 150:6'},
 conversa:['Em quem não devemos confiar? (Sl 146:3)','O que Deus faz com os quebrantados? (Sl 147:3)','Quem deve louvar ao Senhor? (Sl 150:6)'],
 read:'Leiam o Salmo 150 e Apocalipse 5:11-14. Perguntem: como posso louvar a Deus com tudo o que tenho?',
 estudo:{
  leitura:'Salmos 1; 146–150; Isaías 40:25-31; 61:1-3; Lucas 4:16-21; 7:18-23; Apocalipse 5:11-14; 19:1-7',
  interpretar:[
   {q:'Por que não confiar em príncipes, segundo o Salmo 146?',
    ops:['Porque são homens mortais, em quem não há salvação','Porque são ricos demais para se importar com os outros','Porque os príncipes de Israel eram todos estrangeiros'],
    com:'Não confieis em príncipes... sai-lhe o espírito, e ele volta para a terra (Sl 146:3-4).', refs:'Sl 146:3-5'},
   {q:'O que o Salmo 147:3-4 mostra sobre Deus?',
    com:'Que o Deus que conta as estrelas é o mesmo que cuida de cada coração ferido: grandeza e ternura (Sl 147:3-5).', refs:'Sl 147:2-6'},
   {q:'Como o livro dos Salmos termina?',
    ops:['Com todo ser vivo chamado a louvar ao Senhor','Com um pedido de perdão feito por todo o povo','Com a coroação de Davi em Jerusalém'],
    com:'Tudo quanto tem fôlego louve ao Senhor. Louvai ao Senhor! (Sl 150:6).', refs:'Sl 150'}
  ],
  comparar:{t:'o louvor final', passagens:[
    {ref:'Sl 150:6', t:'Tudo quanto tem fôlego louve ao Senhor.'},
    {ref:'Fp 2:10-11', t:'Para que ao nome de Jesus se dobre todo joelho... e toda língua confesse.'},
    {ref:'Ap 5:13', t:'E ouvi a toda criatura... dizer: Ao que está assentado sobre o trono e ao Cordeiro.'}],
   q:'O que essas passagens mostram?',
   com:'O aleluia final dos Salmos se cumpre quando toda criatura adora a Deus e ao Cordeiro.'},
  cristo:'O Salmo 146 diz que o Senhor abre os olhos dos cegos e liberta os presos. Jesus fez isso e disse a João Batista: os cegos veem, e aos pobres é anunciado o evangelho (Lc 7:22). O livro termina chamando tudo o que respira ao louvor; no Apocalipse, toda criatura louva a Deus e ao Cordeiro que foi morto (Ap 5:13). Os Salmos começam no caminho do justo e terminam no louvor ao Rei.',
  aplicar:['Louve a Deus hoje com música, como no Salmo 150.','Ore por alguém de coração quebrado, lembrando que Deus cura e ata feridas.']
 }});

})();
