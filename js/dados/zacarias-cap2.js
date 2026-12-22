/* Zacarias 7–14 por blocos. */
window.CAPS = window.CAPS || [];
(function(){
const RET = {era:'retorno', eraName:'O retorno e a espera'};
const ZAC = {id:'zacarias', nm:'Zacarias', r:'laC'};
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judia',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:230},{id:'povo',nm:'Judeu',r:'laA',x:290}];

/* ===================== Zc 7–8 ===================== */
CAPS.push({...RET, id:'zc-05', title:'Zacarias 7–8: jejum, justiça e Jerusalém restaurada', ref:'Zc 7–8',
 scenes:[
  {place:'Jejuastes para mim?', ref:'Zc 7:1-7', bg:'templo', cue:'luto', flags:{gente:[{id:'betelita',nm:'Enviado de Betel',r:'laD',x:150},{...ZAC, x:250}]},
   hot:[{n:'jejum2',x:300,y:240,label:'Setenta anos de jejum'}], beats:[
    {nar:'Quando jejuastes e pranteastes, no quinto e no sétimo mês, durante estes setenta anos, porventura, jejuastes vós para mim, para mim?', ref:'Zc 7:5'},
    {game:'lacuna', w:'jejuastes', ops:['cantastes','dormistes']},
    {game:'texto', q:'O que Deus perguntou sobre os jejuns?', ops:['Se eram de fato para ele','Se eram longos o bastante','Se tinham música'], ref:'Zc 7:5', tip:'O motivo importa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Executai juízo verdadeiro', ref:'Zc 7:8-14', bg:'portas', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'juizo3',x:300,y:240,label:'Coração como diamante'}], beats:[
    {who:'Zacarias', t:'Assim falou o Senhor dos Exércitos, dizendo: Executai juízo verdadeiro, mostrai piedade e misericórdia, cada um a seu irmão; e não oprimais a viúva, nem o órfão, nem o estrangeiro, nem o pobre.', ref:'Zc 7:9-10'},
    {game:'lacuna', w:'viúva', ops:['rainha','vizinha']},
    {game:'texto', q:'Quem não devia ser oprimido?', ops:['A viúva, o órfão, o estrangeiro e o pobre','Os sacerdotes','Os reis'], ref:'Zc 7:10', tip:'Os mais frágeis.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Velhos e meninos nas praças', ref:'Zc 8', bg:'campina', cue:'alianca', flags:{gloria:true, gente:[{id:'velho',nm:'Velho',k:'old',r:'laD',x:150},{id:'menino',nm:'Menino',r:'laC',s:.7,b:false,x:250}]},
   hot:[{n:'pracas',x:300,y:240,label:'Dez homens e um judeu'}], beats:[
    {nar:'Ainda nas praças de Jerusalém habitarão velhos e velhas. E as ruas da cidade se encherão de meninos e meninas, que nelas brincarão.', ref:'Zc 8:4-5'},
    {game:'lacuna', w:'meninos', ops:['soldados','cavalos']},
    {nar:'Naquele dia, sucederá que pegarão dez homens, de todas as línguas das nações, pegarão, sim, na orla das vestes de um judeu, dizendo: Iremos convosco, porque temos ouvido que Deus está convosco.', ref:'Zc 8:23'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Jejuastes vós para mim?','Executai juízo verdadeiro','Não oprimais a viúva nem o órfão','Velhos nas praças de Jerusalém','Meninos brincando nas ruas','Iremos convosco, porque Deus está convosco'], ref:'Zc 7–8', done:'Perguntaram a Zacarias se deviam continuar os jejuns do exílio. Deus perguntou: vocês jejuavam para mim? E lembrou o que ele queria: justiça e misericórdia com os fracos. Depois prometeu uma Jerusalém cheia de idosos e crianças, e nações buscando a Deus junto com os judeus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Iremos convosco, porque temos ouvido que Deus está convosco', ref:'Zc 8:23'}
  ]}
 ],
 notes:{
  jejum2:{tipo:'hist', t:'Setenta anos de jejum', p:['Em 518 a.C., um grupo de Betel perguntou aos sacerdotes se deviam continuar jejuando no quinto mês, data da destruição do templo, como faziam havia 70 anos (Zc 7:1-3; 2Rs 25:8-9).','Deus devolve a pergunta: quando vocês jejuavam e choravam, era para mim? E quando comiam, não era para vocês mesmos? (Zc 7:5-6). A religião deles tinha virado costume, sem coração voltado a Deus.'], src:'2Rs 25:8-9,25; Is 58:3-7; Zc 7:1-7; 8:19.'},
  juizo3:{tipo:'teo', t:'Coração como diamante', p:['Deus repete o que os profetas antigos já tinham dito: juízo verdadeiro, bondade e compaixão com o irmão; não oprimir a viúva, o órfão, o estrangeiro e o pobre; não planejar o mal no coração (Zc 7:9-10).','Os pais recusaram ouvir e tornaram o coração duro como diamante; por isso foram espalhados (Zc 7:11-14). A geração que voltou não devia repetir o erro.'], src:'Êx 22:21-24; Is 1:17; Mq 6:8; Zc 7:8-14; Tg 1:27.'},
  pracas:{tipo:'teo', t:'Dez homens e um judeu', p:['Deus diz: voltei a Sião e habitarei em Jerusalém, a cidade da verdade (Zc 8:3). Cena de paz: idosos com bengala nas praças e crianças brincando nas ruas (Zc 8:4-5). Se parece impossível para o povo, não é impossível para Deus (Zc 8:6).','Os jejuns de luto virariam festas de alegria (Zc 8:19). E muitas nações viriam buscar o Senhor em Jerusalém; dez homens segurariam a roupa de um judeu dizendo: queremos ir com vocês, porque Deus está com vocês (Zc 8:20-23).'], src:'Gn 12:3; Zc 8; Jo 4:22; At 2:5-11; Ef 2:11-19.'}
 },
 endTitle:'Jejum e justiça', endText:'Gente de Betel perguntou se devia continuar jejuando no quinto mês, como fazia havia anos. O Senhor respondeu por Zacarias: quando vocês jejuavam e choravam durante esses setenta anos, era mesmo para mim? Assim diz o Senhor dos Exércitos: julguem com verdade, mostrem bondade e compaixão uns com os outros. Não oprimam a viúva, o órfão, o estrangeiro nem o pobre, e não planejem o mal no coração. Mas os seus pais não quiseram ouvir e endureceram o coração como diamante. Agora, porém, diz o Senhor: voltarei a Sião e morarei em Jerusalém. Idosos se sentarão de novo nas praças, e as ruas ficarão cheias de meninos e meninas brincando. Os jejuns virarão festas de alegria. Naquele dia, dez homens de todas as línguas segurarão a roupa de um judeu e dirão: deixe-nos ir com você, porque ouvimos que Deus está com vocês.',
 events:[['A pergunta de Betel','Zc 7:3'],['Jejuastes para mim?','Zc 7:5'],['Executai juízo verdadeiro','Zc 7:9'],['Coração como diamante','Zc 7:12'],['Meninos brincando nas ruas','Zc 8:5'],['Iremos convosco','Zc 8:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Quando jejuardes, não vos mostreis contristados como os hipócritas.','Mt 6:16'],['A religião pura e imaculada para com Deus... é esta: visitar os órfãos e as viúvas.','Tg 1:27'],['Já não sois estrangeiros, nem forasteiros, mas concidadãos dos Santos.','Ef 2:19']]},
 promessa:{t:'As nações buscarão a Deus junto com o seu povo', ref:'Zc 8:23'},
 versiculo:{v:'Iremos convosco, porque temos ouvido que Deus está convosco', ref:'Zc 8:23'},
 conversa:['O que Deus perguntou sobre os jejuns? (Zc 7:5)','Quem não devia ser oprimido? (Zc 7:10)','O que os dez homens diriam? (Zc 8:23)'],
 read:'Leiam Zacarias 7:5-10 e Mateus 6:16-18. Perguntem: as minhas práticas religiosas são para Deus ou para mim?',
 estudo:{
  leitura:'Isaías 58:3-12; Zacarias 7–8; Mateus 6:16-18; Tiago 1:27; Efésios 2:11-22',
  interpretar:[
   {q:'Qual era o problema dos jejuns do povo?',
    ops:['Tinham virado costume, não eram de fato para Deus','Eram curtos demais, e o povo comia escondido','Tinham sido marcados fora do calendário da lei'],
    com:'Porventura, jejuastes vós para mim, para mim? (Zc 7:5).', refs:'Zc 7:4-7'},
   {q:'O que Deus queria mais do que jejuns?',
    com:'Justiça verdadeira, bondade e compaixão, especialmente com os fracos (Zc 7:9-10).', refs:'Zc 7:8-10'},
   {q:'O que a imagem de Zc 8:23 mostra?',
    ops:['Que as nações viriam buscar a Deus por causa da presença dele com o seu povo','Que as nações viriam cobrar dos judeus as dívidas do tempo em que estiveram no exílio','Que os judeus deixariam a sua terra para ensinar a sua língua a dez povos'],
    com:'Iremos convosco, porque temos ouvido que Deus está convosco (Zc 8:23).', refs:'Zc 8:20-23'}
  ],
  comparar:{t:'o jejum que Deus escolhe', passagens:[
    {ref:'Is 58:6', t:'Porventura, não é este o jejum que escolhi? Que soltes as ligaduras da impiedade.'},
    {ref:'Zc 7:9', t:'Executai juízo verdadeiro, mostrai piedade e misericórdia.'},
    {ref:'Tg 1:27', t:'Visitar os órfãos e as viúvas nas suas tribulações.'}],
   q:'O que essas passagens mostram?',
   com:'A religião que agrada a Deus se mostra no cuidado com os fracos.'},
  cristo:'Deus prometeu que as nações viriam a ele por meio do povo judeu. Jesus, judeu, disse que a salvação vem dos judeus (Jo 4:22), e por meio dele gente de todas as línguas se uniu ao povo de Deus (Ef 2:13-19). Ele também ensinou que o jejum é para o Pai, em secreto (Mt 6:16-18).',
  aplicar:['Examine uma prática religiosa sua: ela é para Deus?','Faça algo concreto por uma viúva, órfão, estrangeiro ou pobre.']
 }});

/* ===================== Zc 9 ===================== */
CAPS.push({...RET, id:'zc-06', title:'Zacarias 9: o teu rei vem, montado sobre um jumento', ref:'Zc 9',
 scenes:[
  {place:'O juízo das nações vizinhas', ref:'Zc 9:1-8', bg:'mar', cue:'luto', flags:{},
   hot:[{n:'tiro',x:300,y:240,label:'Tiro e a Filístia'}], beats:[
    {nar:'Tiro edificou para si fortalezas e amontoou prata como pó, e ouro fino como a lama das ruas. Eis que o Senhor a despojará e ferirá no mar a sua força.', ref:'Zc 9:3-4'},
    {game:'lacuna', w:'Tiro', ops:['Nínive','Damasco']},
    {nar:'E acamparei ao redor da minha casa, contra o exército.', ref:'Zc 9:8'},
    {game:'texto', q:'Em que Tiro confiava?', ops:['Nas suas fortalezas e na sua riqueza','No Senhor','Nos profetas'], ref:'Zc 9:3', tip:'Prata como pó.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Alegra-te muito, ó filha de Sião', ref:'Zc 9:9-10', bg:'portas', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'jumento',x:300,y:240,label:'Domingo de Ramos'}], beats:[
    {who:'Zacarias', t:'Alegra-te muito, ó filha de Sião; exulta, ó filha de Jerusalém; eis que o teu rei virá a ti, justo e Salvador, pobre e montado sobre um jumento, sobre um asninho, filho de jumenta.', ref:'Zc 9:9'},
    {game:'lacuna', w:'jumento', ops:['cavalo','carro']},
    {nar:'E ele anunciará paz às nações; e o seu domínio se estenderá de mar a mar e desde o rio até às extremidades da terra.', ref:'Zc 9:10'},
    {game:'texto', q:'Como o rei viria a Jerusalém?', ops:['Humilde, montado num jumento','Num cavalo de guerra','Num carro de ouro'], ref:'Zc 9:9', tip:'Um rei de paz.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Presos da esperança', ref:'Zc 9:11-17', bg:'prisao', cue:'alianca', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'sangue2',x:300,y:240,label:'O sangue do teu concerto'}], beats:[
    {nar:'Ainda quanto a ti, por causa do sangue do teu concerto, tirei os teus presos da cova em que não havia água. Voltai à fortaleza, ó presos de esperança.', ref:'Zc 9:11-12'},
    {game:'lacuna', w:'esperança', ops:['guerra','tristeza']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Tiro amontoou prata como pó','O Senhor a despojará','Alegra-te muito, ó filha de Sião','O teu rei virá a ti, montado num jumento','Anunciará paz às nações','Voltai, ó presos de esperança'], ref:'Zc 9', done:'Depois do juízo sobre os vizinhos orgulhosos, Zacarias anuncia o Rei de Jerusalém: justo, salvador e humilde, montado num jumento, trazendo paz às nações. Pelo sangue da aliança, Deus libertaria os presos. Jesus cumpriu este verso ao entrar em Jerusalém.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eis que o teu rei virá a ti, justo e Salvador, pobre e montado sobre um jumento', ref:'Zc 9:9'}
  ]}
 ],
 notes:{
  tiro:{tipo:'hist', t:'Tiro e a Filístia', p:['Zc 9:1-8 anuncia juízo sobre a Síria (Hadraque, Damasco, Hamate), sobre Tiro e Sidom e sobre as cidades filisteias (Ascalom, Gaza, Ecrom, Asdode).','Tiro era uma ilha fortificada e riquíssima, que resistiu a Nabucodonosor por 13 anos. Em 332 a.C., Alexandre, o Grande, construiu um aterro até a ilha e a destruiu, e depois desceu pela costa filisteia, mas passou por Jerusalém sem destruí-la (Zc 9:8).'], src:'Ez 26–28; Am 1:6-10; Zc 9:1-8.'},
  jumento:{tipo:'teo', t:'Domingo de Ramos', p:['Ao contrário dos conquistadores a cavalo, o Rei de Sião vem justo, salvador e humilde, montado num jumento (Zc 9:9). Ele tira os carros de guerra e os arcos e anuncia paz às nações (Zc 9:10). O jumento lembra os antigos reis de Israel (1Rs 1:33).','Jesus mandou buscar um jumentinho e entrou em Jerusalém assim, e Mateus e João citam este verso (Mt 21:1-9; Jo 12:14-16). A multidão gritava hosana. Ele veio como Rei, mas para dar a vida.'], src:'Gn 49:10-11; 1Rs 1:33-40; Zc 9:9-10; Mt 21:1-11; Jo 12:12-16.'},
  sangue2:{tipo:'teo', t:'O sangue do teu concerto', p:['"Por causa do sangue da tua aliança, tirei os teus presos da cova sem água" (Zc 9:11). A aliança no Sinai foi selada com sangue (Êx 24:8). A cova seca lembra José e Jeremias (Gn 37:24; Jr 38:6).','O povo é chamado "presos da esperança" (Zc 9:12): presos, mas a uma esperança firme. Na última ceia, Jesus disse: este é o meu sangue, o sangue da nova aliança (Mt 26:28).'], src:'Êx 24:8; Zc 9:11-17; Mt 26:28; Hb 13:20.'}
 },
 endTitle:'O Rei num jumento', endText:'O Senhor anunciou juízo sobre os vizinhos: Tiro construiu fortalezas e juntou prata como poeira e ouro como lama das ruas, mas o Senhor tomará os seus bens e lançará a sua força no mar. Então Zacarias disse: alegre-se muito, filha de Sião! Grite de alegria, filha de Jerusalém! Veja, o seu rei vem até você, justo e vitorioso, humilde e montado num jumento, num jumentinho, filho de jumenta. Ele tirará os carros de guerra de Efraim e os cavalos de Jerusalém, e o arco de guerra será quebrado. Ele anunciará paz às nações, e o seu domínio irá de mar a mar, do rio até os confins da terra. Por causa do sangue da minha aliança com você, libertarei os seus prisioneiros da cova sem água. Voltem para a fortaleza, prisioneiros da esperança.',
 events:[['Tiro amontoou prata','Zc 9:3'],['O Senhor acampa ao redor da sua casa','Zc 9:8'],['Alegra-te, filha de Sião','Zc 9:9'],['O rei num jumento','Zc 9:9'],['Paz às nações','Zc 9:10'],['Presos de esperança','Zc 9:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Dizei à filha de Sião: Eis que o teu Rei aí te vem, manso e assentado sobre uma jumenta.','Mt 21:5'],['Hosana ao Filho de Davi! Bendito o que vem em nome do Senhor!','Mt 21:9'],['Isto é o meu sangue, o sangue do Novo Testamento.','Mt 26:28']]},
 promessa:{t:'O Rei vem humilde e traz paz', ref:'Zc 9:9-10'},
 versiculo:{v:'Eis que o teu rei virá a ti, justo e Salvador, pobre e montado sobre um jumento', ref:'Zc 9:9'},
 conversa:['Em que Tiro confiava? (Zc 9:3)','Como o rei viria a Jerusalém? (Zc 9:9)','Do que o povo era "preso"? (Zc 9:12)'],
 read:'Leiam Zacarias 9:9-10 e Mateus 21:1-11. Perguntem: eu recebo Jesus como Rei humilde na minha vida?',
 estudo:{
  leitura:'Gênesis 49:10-11; 1 Reis 1:32-40; Zacarias 9; Mateus 21:1-11; João 12:12-16',
  interpretar:[
   {q:'Que tipo de rei Zacarias anuncia?',
    ops:['Justo, salvador e humilde, montado num jumento','Rico, guerreiro e temido, montado num cavalo de batalha','Jovem, sábio e viajante, levado num carro pelos servos'],
    com:'Eis que o teu rei virá a ti, justo e Salvador, pobre e montado sobre um jumento (Zc 9:9).', refs:'Zc 9:9'},
   {q:'O que esse rei fará com as armas?',
    com:'Tirará os carros e os cavalos de guerra, quebrará o arco e anunciará paz às nações (Zc 9:10).', refs:'Zc 9:10'},
   {q:'Quando Zc 9:9 se cumpriu?',
    ops:['Quando Jesus entrou em Jerusalém num jumentinho','Quando Salomão foi coroado montado na mula de Davi','Quando José e Maria levaram Jesus para o Egito'],
    com:'Eis que o teu Rei aí te vem, manso e assentado sobre uma jumenta (Mt 21:5).', refs:'Mt 21:1-11; Jo 12:14-16'}
  ],
  comparar:{t:'o Rei humilde', passagens:[
    {ref:'Zc 9:9', t:'Pobre e montado sobre um jumento.'},
    {ref:'Mt 21:5', t:'Manso e assentado sobre uma jumenta.'},
    {ref:'Fp 2:8', t:'Humilhou-se a si mesmo, sendo obediente até à morte.'}],
   q:'O que essas passagens mostram?',
   com:'O Rei prometido vence pela humildade, não pela força.'},
  cristo:'Zacarias anunciou o Rei justo e humilde num jumento, e Jesus o cumpriu ao pé da letra no Domingo de Ramos (Mt 21:5). Ele não veio com cavalos de guerra, mas para dar a vida. Pelo sangue da nova aliança (Mt 26:28), ele liberta os "presos da esperança" e anuncia paz às nações (Ef 2:17).',
  aplicar:['Receba Jesus como Rei: em que área você precisa se render a ele?','Seja portador da paz de Cristo onde há conflito.']
 }});

/* ===================== Zc 10–11 ===================== */
CAPS.push({...RET, id:'zc-07', title:'Zacarias 10–11: o pastor vendido por trinta moedas', ref:'Zc 10–11',
 scenes:[
  {place:'Ovelhas sem pastor', ref:'Zc 10', bg:'campo', cue:'alianca', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'pedra',x:300,y:240,label:'A pedra de esquina'}], beats:[
    {nar:'Por isso, andam como ovelhas; estão aflitos, porque não há pastor. Dele sairá a pedra de esquina, dele a estaca, dele o arco de guerra.', ref:'Zc 10:2,4'},
    {game:'lacuna', w:'pastor', ops:['rei','pão']},
    {nar:'E eu os fortalecerei no Senhor, e andarão no seu nome, diz o Senhor.', ref:'Zc 10:12'},
    {game:'texto', q:'Por que o povo andava aflito?', ops:['Porque não tinha pastor','Porque estava rico','Porque tinha guerra'], ref:'Zc 10:2', tip:'Ovelhas perdidas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Graça e União', ref:'Zc 11:4-11', bg:'campo', cue:'luto', flags:{gente:[{...ZAC, x:200}]},
   hot:[{n:'cajados',x:300,y:240,label:'Dois cajados quebrados'}], beats:[
    {who:'Zacarias', t:'E tomei para mim duas varas: a uma chamei Graça, e à outra chamei Laços; e apascentei as ovelhas.', ref:'Zc 11:7'},
    {game:'lacuna', w:'Graça', ops:['Força','Ouro']},
    {game:'texto', q:'Como se chamavam as duas varas do pastor?', ops:['Graça e Laços','Paz e Guerra','Ouro e Prata'], ref:'Zc 11:7', tip:'Favor e unidade.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Trinta moedas de prata', ref:'Zc 11:12-17', bg:'templo', cue:'luto', flags:{gente:[{...ZAC, x:200}]},
   hot:[{n:'trinta',x:300,y:240,label:'Ao oleiro'}], beats:[
    {nar:'E pesaram o meu salário, trinta moedas de prata. O Senhor, pois, me disse: Arroja isso ao oleiro, esse belo preço em que fui avaliado por eles. E tomei as trinta moedas de prata e as arrojei ao oleiro na Casa do Senhor.', ref:'Zc 11:12-13'},
    {game:'lacuna', w:'oleiro', ops:['rei','pastor']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Andam como ovelhas sem pastor','Dele sairá a pedra de esquina','Duas varas: Graça e Laços','Pesaram o meu salário','Trinta moedas de prata','Arrojei-as ao oleiro na Casa do Senhor'], ref:'Zc 10–11', done:'Deus viu o povo como ovelhas sem pastor e prometeu um líder de Judá, a pedra de esquina. Zacarias encenou o papel de pastor com duas varas, Graça e Laços, mas o povo o rejeitou e o avaliou em trinta moedas de prata, preço de escravo. Deus mandou jogar o dinheiro ao oleiro no templo. Judas cumpriu isso ao trair Jesus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E pesaram o meu salário, trinta moedas de prata', ref:'Zc 11:12'}
  ]}
 ],
 notes:{
  pedra:{tipo:'teo', t:'A pedra de esquina', p:['O povo seguia ídolos e adivinhos e andava como ovelhas sem pastor (Zc 10:2). Deus se irou contra os maus pastores e prometeu cuidar do seu rebanho (Zc 10:3).','De Judá sairia a pedra de esquina, a estaca da tenda e o arco de guerra (Zc 10:4): um líder firme. Jesus viu as multidões como ovelhas sem pastor (Mt 9:36) e é a pedra angular (Sl 118:22; Ef 2:20).'], src:'Sl 118:22; Ez 34; Zc 10; Mt 9:36; Ef 2:20; 1Pe 2:6-7.'},
  cajados:{tipo:'hist', t:'Dois cajados quebrados', p:['Deus manda Zacarias encenar o papel de pastor de um rebanho destinado ao abate, explorado pelos seus próprios donos (Zc 11:4-5). Ele pega duas varas: Graça (Favor) e Laços (União) (Zc 11:7).','O rebanho detestou o pastor, e ele se cansou deles (Zc 11:8). Então quebrou a vara Graça, rompendo a aliança, e depois a vara Laços, rompendo a irmandade entre Judá e Israel (Zc 11:10,14). A rejeição do bom pastor traz perda do favor e divisão.'], src:'Ez 37:15-28; Zc 11:4-14; Jo 10:11-16.'},
  trinta:{tipo:'teo', t:'Ao oleiro', p:['O pastor pediu o seu salário, e pagaram trinta moedas de prata (Zc 11:12), o preço de um escravo morto por um boi (Êx 21:32): um insulto. Deus chama isso, com ironia, de "belo preço em que fui avaliado" e manda jogar o dinheiro ao oleiro no templo (Zc 11:13).','Judas recebeu trinta moedas de prata para entregar Jesus (Mt 26:15). Arrependido, jogou o dinheiro no templo, e os sacerdotes compraram com ele o campo do oleiro (Mt 27:3-10). Mateus vê ali o cumprimento desta profecia.'], src:'Êx 21:32; Zc 11:12-13; Mt 26:14-16; 27:3-10.'}
 },
 endTitle:'O Pastor rejeitado', endText:'O Senhor disse: o povo anda como ovelhas perdidas, aflito porque não tem pastor. A minha ira está contra os pastores, mas eu cuidarei do meu rebanho. De Judá sairá a pedra principal da esquina, a estaca da tenda, o arco de guerra. Eu os fortalecerei, e eles andarão no meu nome. Depois, o Senhor mandou Zacarias cuidar de um rebanho destinado ao matadouro. Zacarias pegou duas varas: chamou uma de Graça e a outra de Laços, e pastoreou o rebanho. Mas eles o desprezaram, e ele quebrou as duas varas. Então disse: se vocês acham certo, paguem o meu salário. E pesaram trinta moedas de prata. O Senhor disse: jogue isso ao oleiro, esse belo preço em que eles me avaliaram! Então peguei as trinta moedas de prata e as joguei ao oleiro, na casa do Senhor.',
 events:[['Ovelhas sem pastor','Zc 10:2'],['A pedra de esquina','Zc 10:4'],['Duas varas: Graça e Laços','Zc 11:7'],['A vara Graça quebrada','Zc 11:10'],['Trinta moedas de prata','Zc 11:12'],['Arrojadas ao oleiro','Zc 11:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Que me quereis dar, e eu vo-lo entregarei? E eles lhe pesaram trinta moedas de prata.','Mt 26:15'],['E, tendo consultado, compraram com elas o campo de um oleiro.','Mt 27:7'],['Vendo a multidão, teve grande compaixão deles, porque andavam desgarrados... como ovelhas que não têm pastor.','Mt 9:36']]},
 promessa:{t:'Deus mesmo cuidará do seu rebanho', ref:'Zc 10:3'},
 versiculo:{v:'E pesaram o meu salário, trinta moedas de prata', ref:'Zc 11:12'},
 conversa:['Por que o povo andava aflito? (Zc 10:2)','Como se chamavam as varas? (Zc 11:7)','Quanto pagaram ao pastor, e para onde foi o dinheiro? (Zc 11:12-13)'],
 read:'Leiam Zacarias 11:12-13 e Mateus 27:3-10. Perguntem: quanto Jesus vale para mim?',
 estudo:{
  leitura:'Êxodo 21:32; Ezequiel 34:1-16; Zacarias 10–11; Mateus 26:14-16; 27:3-10; João 10:11-16',
  interpretar:[
   {q:'Quem é a "pedra de esquina" que sairia de Judá?',
    ops:['Um líder firme da linhagem de Judá, o Messias','A primeira pedra do templo, colocada por Zorobabel','Uma fortaleza construída no limite entre Judá e Israel'],
    com:'Dele sairá a pedra de esquina (Zc 10:4).', refs:'Zc 10:3-4; Ef 2:20'},
   {q:'O que significam as varas Graça e Laços quebradas?',
    com:'Que rejeitar o bom pastor levou à perda do favor de Deus e à divisão do povo (Zc 11:10,14).', refs:'Zc 11:7-14'},
   {q:'Por que trinta moedas eram um insulto?',
    ops:['Porque era o preço de um escravo','Porque as moedas eram falsas','Porque o valor combinado era o dobro'],
    com:'Esse belo preço em que fui avaliado por eles (Zc 11:13; Êx 21:32).', refs:'Zc 11:12-13; Êx 21:32'}
  ],
  comparar:{t:'trinta moedas', passagens:[
    {ref:'Êx 21:32', t:'Dará trinta siclos de prata ao senhor do servo.'},
    {ref:'Zc 11:12', t:'E pesaram o meu salário, trinta moedas de prata.'},
    {ref:'Mt 27:9', t:'Tomaram as trinta moedas de prata, preço do que foi avaliado.'}],
   q:'O que essas passagens mostram?',
   com:'O Bom Pastor foi avaliado pelo preço de um escravo, exatamente como Zacarias encenou.'},
  cristo:'Zacarias foi o pastor rejeitado e avaliado em trinta moedas. Jesus, o Bom Pastor, foi vendido por Judas pelo mesmo preço, e o dinheiro acabou no campo do oleiro (Mt 27:3-10). Mas o Pastor desprezado é a pedra rejeitada que se tornou pedra de esquina (Mt 21:42). Ele deu a vida pelas ovelhas (Jo 10:11).',
  aplicar:['Pense no valor que você dá a Jesus no seu dia a dia.','Agradeça ao Bom Pastor que foi vendido e morto para buscar você.']
 }});

/* ===================== Zc 12–13 ===================== */
CAPS.push({...RET, id:'zc-08', title:'Zacarias 12–13: olharão para mim, a quem traspassaram', ref:'Zc 12–13',
 scenes:[
  {place:'O Espírito de graça e de súplicas', ref:'Zc 12:10-14', bg:'luto', cue:'luto', flags:{gente:POVO.map(p=>({...p, ex:'chora'}))},
   hot:[{n:'traspassado',x:300,y:240,label:'Olharão para mim'}], beats:[
    {nar:'E sobre a casa de Davi e sobre os habitantes de Jerusalém derramarei o Espírito de graça e de súplicas; e olharão para mim, a quem traspassaram; e o prantearão como quem pranteia por um unigênito.', ref:'Zc 12:10'},
    {game:'lacuna', w:'traspassaram', ops:['coroaram','esqueceram']},
    {game:'texto', q:'Para quem o povo olharia chorando?', ops:['Para aquele a quem traspassaram','Para o rei da Pérsia','Para os profetas'], ref:'Zc 12:10', tip:'Como quem chora o filho único.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Uma fonte aberta', ref:'Zc 13:1-6', bg:'jordao', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'fonte2',x:300,y:240,label:'Para o pecado e a impureza'}], beats:[
    {who:'Zacarias', t:'Naquele dia, haverá uma fonte aberta para a casa de Davi e para os habitantes de Jerusalém, contra o pecado e contra a impureza.', ref:'Zc 13:1'},
    {game:'lacuna', w:'fonte', ops:['muralha','torre']},
    {game:'texto', q:'Para que serviria a fonte aberta?', ops:['Para lavar o pecado e a impureza','Para regar os campos','Para o rei beber'], ref:'Zc 13:1', tip:'Purificação.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Fere o pastor', ref:'Zc 13:7-9', bg:'campo', cue:'luto', flags:{noite:true, gente:POVO.slice(0,3)},
   hot:[{n:'ferido',x:300,y:240,label:'As ovelhas se dispersarão'}], beats:[
    {nar:'Ó espada, ergue-te contra o meu Pastor e contra o varão que é o meu companheiro, diz o Senhor dos Exércitos; fere o Pastor, e espalhar-se-ão as ovelhas.', ref:'Zc 13:7'},
    {game:'lacuna', w:'Pastor', ops:['rei','soldado']},
    {nar:'Ele invocará o meu nome, e eu o ouvirei; direi: É meu povo; e ele dirá: O Senhor é meu Deus.', ref:'Zc 13:9'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Derramarei o Espírito de graça e de súplicas','Olharão para mim, a quem traspassaram','O prantearão como por um unigênito','Uma fonte aberta contra o pecado','Ó espada, fere o Pastor','É meu povo; o Senhor é meu Deus'], ref:'Zc 12–13', done:'Deus derramaria um espírito de graça, e o povo olharia chorando para aquele que traspassaram. Haveria uma fonte aberta para lavar o pecado. E a espada feriria o Pastor, companheiro de Deus, e as ovelhas se espalhariam. Tudo isso Jesus cumpriu na cruz.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Olharão para mim, a quem traspassaram', ref:'Zc 12:10'}
  ]}
 ],
 notes:{
  traspassado:{tipo:'teo', t:'Olharão para mim', p:['Zc 12 mostra Jerusalém atacada pelas nações e defendida por Deus (Zc 12:1-9). Então vem algo surpreendente: Deus derrama espírito de graça e de súplicas, e o povo olha "para mim, a quem traspassaram" (Zc 12:10). O próprio Deus fala como aquele que foi ferido.','O choro seria como o luto por um filho único, por todas as famílias, cada uma à parte (Zc 12:10-14). João cita este verso na crucificação, quando o soldado traspassou o lado de Jesus (Jo 19:34-37), e no Apocalipse, na sua volta (Ap 1:7).'], src:'Sl 22:16; Is 53:5; Zc 12:10-14; Jo 19:34-37; Ap 1:7.'},
  fonte2:{tipo:'teo', t:'Para o pecado e a impureza', p:['Logo depois do luto pelo traspassado, Deus abre uma fonte para lavar o pecado e a impureza da casa de Davi e de Jerusalém (Zc 13:1). A purificação vem ligada à ferida.','Deus também removeria os ídolos e os falsos profetas da terra (Zc 13:2-6). Do lado ferido de Jesus saiu sangue e água (Jo 19:34). O sangue de Jesus nos purifica de todo pecado (1Jo 1:7).'], src:'Ez 36:25; Zc 13:1-6; Jo 19:34; 1Jo 1:7; Ap 7:14.'},
  ferido:{tipo:'teo', t:'As ovelhas se dispersarão', p:['Deus chama a espada contra "o meu Pastor, o homem que é meu companheiro" (Zc 13:7): alguém próximo de Deus. Ferido o Pastor, as ovelhas se espalham.','Na noite em que foi preso, Jesus citou este verso: todos vocês se escandalizarão de mim esta noite, porque está escrito: ferirei o pastor, e as ovelhas se dispersarão (Mt 26:31). E foi o que aconteceu (Mt 26:56). Depois, um restante refinado no fogo dirá: o Senhor é meu Deus (Zc 13:9).'], src:'Is 53:4-10; Zc 13:7-9; Mt 26:31,56; Jo 10:11; 1Pe 1:6-7.'}
 },
 endTitle:'O Traspassado', endText:'Deus disse: derramarei sobre a família de Davi e sobre os moradores de Jerusalém um espírito de graça e de súplica. Eles olharão para mim, aquele a quem traspassaram, e chorarão por ele como quem chora pela morte do filho único, e se lamentarão amargamente, como quem perde o filho mais velho. Naquele dia, haverá grande pranto em Jerusalém; cada família chorará à parte. Naquele dia, uma fonte será aberta para a família de Davi e para os moradores de Jerusalém, para purificá-los do pecado e da impureza. Levante-se, espada, contra o meu pastor, contra o homem que é meu companheiro, diz o Senhor dos Exércitos. Fira o pastor, e as ovelhas serão espalhadas. Um terço do povo passará pelo fogo, e eu o refinarei como se refina a prata. Ele invocará o meu nome, e eu responderei. Direi: este é o meu povo. E ele dirá: o Senhor é o meu Deus.',
 events:[['O Espírito de graça e de súplicas','Zc 12:10'],['Olharão para o traspassado','Zc 12:10'],['Pranto como por um unigênito','Zc 12:10'],['Uma fonte aberta','Zc 13:1'],['Fere o Pastor','Zc 13:7'],['É meu povo','Zc 13:9']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E outra vez diz a Escritura: Verão aquele que traspassaram.','Jo 19:37'],['Todos vós esta noite vos escandalizareis em mim, porque está escrito: Ferirei o pastor, e as ovelhas do rebanho se dispersarão.','Mt 26:31'],['O sangue de Jesus Cristo, seu Filho, nos purifica de todo pecado.','1Jo 1:7']]},
 promessa:{t:'Uma fonte aberta contra o pecado', ref:'Zc 13:1'},
 versiculo:{v:'Olharão para mim, a quem traspassaram', ref:'Zc 12:10'},
 conversa:['Para quem o povo olharia? (Zc 12:10)','Para que serviria a fonte aberta? (Zc 13:1)','O que aconteceria quando o Pastor fosse ferido? (Zc 13:7)'],
 read:'Leiam Zacarias 12:10; 13:1,7 e João 19:31-37. Perguntem: eu já olhei para o Traspassado com arrependimento e fé?',
 estudo:{
  leitura:'Isaías 53:4-6; Zacarias 12–13; Mateus 26:30-35,56; João 19:31-37; 1 João 1:7; Apocalipse 1:7',
  interpretar:[
   {q:'O que é surpreendente em Zc 12:10?',
    ops:['Deus fala como aquele que foi traspassado','Jerusalém deixa de chorar os seus mortos','Os inimigos são os que recebem o Espírito'],
    com:'E olharão para mim, a quem traspassaram (Zc 12:10).', refs:'Zc 12:10'},
   {q:'Qual a ligação entre o traspassado e a fonte de Zc 13:1?',
    com:'A purificação do pecado vem depois do luto pelo que foi ferido: a ferida abre a fonte (Zc 12:10 – 13:1).', refs:'Zc 12:10 – 13:1'},
   {q:'Quando Jesus citou Zc 13:7?',
    ops:['Na noite em que foi preso, antes dos discípulos fugirem','No dia em que chamou os primeiros discípulos junto ao mar','Na manhã da ressurreição, quando apareceu às mulheres'],
    com:'Ferirei o pastor, e as ovelhas do rebanho se dispersarão (Mt 26:31).', refs:'Mt 26:31,56'}
  ],
  comparar:{t:'o Traspassado', passagens:[
    {ref:'Is 53:5', t:'Ele foi ferido pelas nossas transgressões.'},
    {ref:'Zc 12:10', t:'Olharão para mim, a quem traspassaram.'},
    {ref:'Jo 19:37', t:'Verão aquele que traspassaram.'}],
   q:'O que essas passagens mostram?',
   com:'O Servo ferido de Isaías e o Traspassado de Zacarias se encontram na cruz.'},
  cristo:'Zacarias viu o próprio Deus traspassado, uma fonte aberta para o pecado e o Pastor ferido pela espada. Na cruz, um soldado traspassou o lado de Jesus, e saiu sangue e água (Jo 19:34-37). Os discípulos fugiram, como estava escrito (Mt 26:31). O sangue que saiu dele é a fonte que nos lava de todo pecado (1Jo 1:7).',
  aplicar:['Olhe para a cruz e agradeça pelo Traspassado que morreu por você.','Confesse um pecado e creia na fonte aberta para lavá-lo.']
 }});

/* ===================== Zc 14 ===================== */
CAPS.push({...RET, id:'zc-09', title:'Zacarias 14: o Senhor será rei sobre toda a terra', ref:'Zc 14',
 scenes:[
  {place:'O monte das Oliveiras', ref:'Zc 14:1-5', bg:'campo', cue:'alianca', flags:{gloria:true},
   hot:[{n:'oliveiras',x:300,y:240,label:'Os seus pés sobre o monte'}], beats:[
    {nar:'E, naquele dia, estarão os seus pés sobre o monte das Oliveiras, que está defronte de Jerusalém para o oriente; e o monte das Oliveiras será fendido pelo meio. Então, virá o Senhor, meu Deus, e todos os santos contigo.', ref:'Zc 14:4-5'},
    {game:'lacuna', w:'Oliveiras', ops:['Sinai','Carmelo']},
    {game:'texto', q:'Onde estarão os pés do Senhor naquele dia?', ops:['Sobre o monte das Oliveiras','Sobre o Sinai','No mar'], ref:'Zc 14:4', tip:'Defronte de Jerusalém.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Águas vivas', ref:'Zc 14:6-11', bg:'jordao', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'aguasvivas',x:300,y:240,label:'Luz à tarde'}], beats:[
    {nar:'Mas será um dia conhecido do Senhor; nem dia nem noite será; mas sucederá que, ao tempo da tarde, haverá luz. Naquele dia, também acontecerá que sairão de Jerusalém águas vivas.', ref:'Zc 14:7-8'},
    {who:'Zacarias', t:'E o Senhor será rei sobre toda a terra; naquele dia, um será o Senhor, e um será o seu nome.', ref:'Zc 14:9'},
    {game:'lacuna', w:'rei', ops:['servo','juiz']},
    {game:'texto', q:'O que sairá de Jerusalém?', ops:['Águas vivas','Exércitos','Fogo'], ref:'Zc 14:8', tip:'Para o oriente e o ocidente.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Santidade ao Senhor', ref:'Zc 14:16-21', bg:'tendas', cue:'alianca', flags:{gloria:true, gente:[{id:'nacoes',nm:'Povos das nações',r:'laD',x:150},...POVO.slice(2)]},
   hot:[{n:'santidade',x:300,y:240,label:'Até as campainhas dos cavalos'}], beats:[
    {nar:'Todos os que restarem de todas as nações que vieram contra Jerusalém subirão de ano em ano para adorarem o Rei, o Senhor dos Exércitos, e para celebrarem a Festa das Cabanas.', ref:'Zc 14:16'},
    {game:'lacuna', w:'Cabanas', ops:['Colheitas','Luzes']},
    {nar:'Naquele dia, se gravará sobre as campainhas dos cavalos: Santidade ao Senhor.', ref:'Zc 14:20'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Os seus pés sobre o monte das Oliveiras','O monte será fendido','Ao tempo da tarde haverá luz','Sairão de Jerusalém águas vivas','O Senhor será rei sobre toda a terra','Santidade ao Senhor nas campainhas dos cavalos'], ref:'Zc 14', done:'Zacarias termina com o dia do Senhor: ele vem ao monte das Oliveiras, há luz ao entardecer, águas vivas saem de Jerusalém, e o Senhor reina sobre toda a terra. As nações sobem para adorá-lo, e até as coisas comuns são santas ao Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E o Senhor será rei sobre toda a terra', ref:'Zc 14:9'}
  ]}
 ],
 notes:{
  oliveiras:{tipo:'teo', t:'Os seus pés sobre o monte', p:['Zc 14 começa com Jerusalém sitiada pelas nações e o Senhor saindo para lutar por ela (Zc 14:1-3). Os seus pés estarão sobre o monte das Oliveiras, a leste da cidade, que se partirá ao meio, abrindo um vale de fuga (Zc 14:4-5).','Foi no monte das Oliveiras que Jesus chorou sobre Jerusalém, orou no Getsêmani e de onde subiu ao céu. Os anjos disseram: este Jesus voltará do mesmo modo (At 1:9-12). "O Senhor, meu Deus, virá, e todos os santos com ele" (Zc 14:5; 1Ts 3:13).'], src:'Ez 11:23; Zc 14:1-5; Lc 19:37-41; At 1:9-12; 1Ts 3:13.'},
  aguasvivas:{tipo:'teo', t:'Luz à tarde', p:['Naquele dia único, conhecido só do Senhor, haverá luz ao entardecer, quando devia escurecer (Zc 14:6-7). Águas vivas sairão de Jerusalém, metade para o mar Morto e metade para o Mediterrâneo, no verão e no inverno (Zc 14:8; Ez 47).','O centro do capítulo é Zc 14:9: o Senhor será rei sobre toda a terra; haverá um só Senhor e um só nome. É o cumprimento do Shemá (Dt 6:4) em escala mundial. No Apocalipse, a cidade não precisa de sol, e o rio da vida sai do trono (Ap 21:23; 22:1-5).'], src:'Dt 6:4; Ez 47:1-12; Zc 14:6-11; Jo 7:37-38; Ap 21:23-25; 22:1-5.'},
  santidade:{tipo:'hist', t:'Até as campainhas dos cavalos', p:['Os que sobreviverem das nações subirão todo ano a Jerusalém para adorar o Rei e celebrar a Festa dos Tabernáculos (Cabanas), a festa da colheita e da peregrinação no deserto (Zc 14:16; Lv 23:33-43).','"Santidade ao Senhor" estava gravado na lâmina de ouro do turbante do sumo sacerdote (Êx 28:36). Naquele dia, estará até nas campainhas dos cavalos e nas panelas comuns (Zc 14:20-21). Não haverá separação entre sagrado e comum: tudo será de Deus.'], src:'Êx 28:36; Lv 23:33-43; Zc 14:16-21; 1Co 10:31; Ap 21:27.'}
 },
 endTitle:'O Senhor será rei', endText:'Vem um dia do Senhor. Ele reunirá todas as nações contra Jerusalém; então o Senhor sairá e lutará contra elas, como luta no dia da batalha. Naquele dia, os seus pés estarão sobre o monte das Oliveiras, a leste de Jerusalém, e o monte se dividirá ao meio. Então o Senhor, o meu Deus, virá, e todos os santos com ele. Será um dia único, conhecido do Senhor, nem dia nem noite; mas, ao entardecer, haverá luz. Águas vivas sairão de Jerusalém, no verão e no inverno. O Senhor será rei sobre toda a terra. Naquele dia, haverá um só Senhor e o seu nome será o único nome. Os sobreviventes das nações subirão ano após ano para adorar o Rei, o Senhor dos Exércitos, e celebrar a Festa das Cabanas. Naquele dia, até nos sinos dos cavalos estará escrito: santo para o Senhor.',
 events:[['O Senhor sai a pelejar','Zc 14:3'],['Os pés sobre o monte das Oliveiras','Zc 14:4'],['Luz ao tempo da tarde','Zc 14:7'],['Águas vivas','Zc 14:8'],['O Senhor rei sobre toda a terra','Zc 14:9'],['Santidade ao Senhor','Zc 14:20']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Esse Jesus, que dentre vós foi recebido em cima no céu, há de vir assim como para o céu o vistes ir.','At 1:11'],['Os reinos do mundo vieram a ser de nosso Senhor e do seu Cristo, e ele reinará para todo o sempre.','Ap 11:15'],['E ali não haverá mais noite.','Ap 22:5']]},
 promessa:{t:'O Senhor reinará sobre toda a terra', ref:'Zc 14:9'},
 versiculo:{v:'E o Senhor será rei sobre toda a terra', ref:'Zc 14:9'},
 conversa:['Onde estarão os pés do Senhor? (Zc 14:4)','O que sairá de Jerusalém? (Zc 14:8)','O que estará escrito nos sinos dos cavalos? (Zc 14:20)'],
 read:'Leiam Zacarias 14:4-9 e Atos 1:9-12. Perguntem: eu vivo esperando a volta do Rei?',
 estudo:{
  leitura:'Êxodo 28:36-38; Ezequiel 47:1-12; Zacarias 14; Atos 1:9-12; Apocalipse 11:15; 21:22 – 22:5',
  interpretar:[
   {q:'Que ligação há entre Zc 14:4 e a ascensão de Jesus?',
    ops:['Jesus subiu do monte das Oliveiras, e os anjos disseram que ele voltaria do mesmo modo','Jesus nasceu perto do monte das Oliveiras, e os pastores disseram que ele voltaria para lá um dia','Jesus pregou o sermão no monte das Oliveiras, e os discípulos construíram ali uma igreja'],
    com:'Estarão os seus pés sobre o monte das Oliveiras (Zc 14:4; At 1:11-12).', refs:'Zc 14:4; At 1:9-12'},
   {q:'O que é o centro de Zacarias 14?',
    com:'O reinado universal do Senhor: um só Senhor e um só nome sobre toda a terra (Zc 14:9).', refs:'Zc 14:9'},
   {q:'O que significa "Santidade ao Senhor" nas campainhas dos cavalos?',
    ops:['Que até as coisas comuns serão santas, separadas para Deus','Que os cavalos seriam oferecidos no altar em lugar dos cordeiros','Que só os sacerdotes poderiam ter cavalos dentro de Jerusalém'],
    com:'Naquele dia, se gravará sobre as campainhas dos cavalos: Santidade ao Senhor (Zc 14:20).', refs:'Zc 14:20-21; Êx 28:36'}
  ],
  comparar:{t:'o Rei de toda a terra', passagens:[
    {ref:'Dt 6:4', t:'O Senhor, nosso Deus, é o único Senhor.'},
    {ref:'Zc 14:9', t:'O Senhor será rei sobre toda a terra.'},
    {ref:'Ap 11:15', t:'Ele reinará para todo o sempre.'}],
   q:'O que essas passagens mostram?',
   com:'O Deus de Israel será reconhecido como Rei de toda a terra.'},
  cristo:'Zacarias termina com o Senhor de pé no monte das Oliveiras e reinando sobre toda a terra. Jesus subiu ao céu desse mesmo monte, e os anjos disseram que ele voltaria assim (At 1:11). Ele prometeu águas vivas a quem tem sede (Jo 7:37-38). Quando voltar, os reinos do mundo serão dele para sempre (Ap 11:15).',
  aplicar:['Viva hoje esperando a volta de Jesus.','Consagre a Deus algo "comum" do seu dia, como trabalho ou refeição.']
 }});

})();
