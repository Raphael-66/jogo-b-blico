/* Cantares por blocos: Ct 1 – 8. */
window.CAPS = window.CAPS || [];
(function(){
const SALOMAO = {era:'salomao', eraName:'Salomão: sabedoria e templo'};
const ESPOSA = {id:'esposa', nm:'A esposa', k:'woman', r:'laE'}, AMADO = {id:'amado', nm:'O amado', r:'laB'};
const FILHAS = [{id:'filhas',nm:'Filha de Jerusalém',k:'woman',r:'laC',x:100},{id:'filhas',nm:'Filha de Jerusalém',k:'woman',r:'laA',x:290}];

/* ===================== Ct 1–2 ===================== */
CAPS.push({...SALOMAO, id:'ct-01', title:'Cantares 1–2: o seu estandarte sobre mim era o amor', ref:'Ct 1–2',
 scenes:[
  {place:'O cântico dos cânticos', ref:'Ct 1', bg:'campina', cue:'alianca', flags:{gente:[{...ESPOSA, x:200},...FILHAS]},
   hot:[{n:'cantico',x:300,y:240,label:'O mais belo dos cânticos'}], beats:[
    {nar:'Cântico dos cânticos, que é de Salomão.', ref:'Ct 1:1'},
    {who:'A esposa', t:'Melhor é o teu amor do que o vinho. Leva-me tu; correremos após ti.', ref:'Ct 1:2,4'},
    {game:'lacuna', w:'amor', ops:['ouro','sono']},
    {game:'texto', q:'O que a esposa diz ser melhor do que o vinho?', ops:['O amor do amado','O ouro','A fama'], ref:'Ct 1:2', tip:'O livro canta o amor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A sala do banquete', ref:'Ct 2:1-7', bg:'palacio', cue:'alianca', flags:{gente:[{...ESPOSA, x:170},{...AMADO, x:230}]},
   hot:[{n:'estandarte',x:300,y:240,label:'A bandeira do amor'}], beats:[
    {who:'A esposa', t:'Eu sou a rosa de Sarom, o lírio dos vales. Levou-me à sala do banquete, e o seu estandarte sobre mim era o amor.', ref:'Ct 2:1,4'},
    {game:'lacuna', w:'estandarte', ops:['escudo','cajado']},
    {nar:'Conjuro-vos, ó filhas de Jerusalém, que não acordeis nem desperteis o amor, até que queira.', ref:'Ct 2:7'},
    {game:'texto', q:'Que conselho a esposa dá às filhas de Jerusalém?', ops:['Não despertar o amor antes do tempo','Casar logo','Fugir do amor'], ref:'Ct 2:7', tip:'O amor tem o seu tempo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Passou o inverno', ref:'Ct 2:8-17', bg:'campo', cue:'campo', flags:{gente:[{...AMADO, x:200}]},
   hot:[{n:'raposas',x:300,y:240,label:'As raposinhas'}], beats:[
    {who:'O amado', t:'Levanta-te, amiga minha, formosa minha, e vem. Porque eis que passou o inverno; a chuva cessou e se foi; aparecem as flores na terra.', ref:'Ct 2:10-12'},
    {game:'lacuna', w:'inverno', ops:['verão','dia']},
    {nar:'Apanhai-nos as raposas, as raposinhas, que fazem mal às vinhas. O meu amado é meu, e eu sou dele.', ref:'Ct 2:15-16'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Cântico dos cânticos de Salomão','Melhor é o teu amor do que o vinho','Eu sou a rosa de Sarom','O seu estandarte sobre mim era o amor','Passou o inverno','O meu amado é meu, e eu sou dele'], ref:'Ct 1–2', done:'Cantares celebra o amor fiel entre esposo e esposa, presente de Deus. A igreja sempre viu nele também o amor de Cristo pelo seu povo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O seu estandarte sobre mim era o amor', ref:'Ct 2:4'}
  ]}
 ],
 notes:{
  cantico:{tipo:'hist', t:'O mais belo dos cânticos', p:['"Cântico dos cânticos" é um jeito hebraico de dizer "o mais belo de todos os cânticos", como "Santo dos Santos". Salomão compôs mil e cinco cânticos (1Rs 4:32); este é o maior.','O livro é um poema de amor entre um esposo e uma esposa, com um coro (as filhas de Jerusalém). Celebra o amor no casamento como dom de Deus, desde o jardim do Éden (Gn 2:23-24).'], src:'Gn 2:23-24; 1Rs 4:32; Ct 1:1-4.'},
  estandarte:{tipo:'teo', t:'A bandeira do amor', p:['O estandarte era a bandeira que identificava uma tribo ou um exército (Nm 2:2). A esposa diz que, sobre ela, a bandeira do amado é o amor: ela pertence a ele e está protegida (Ct 2:4).','O refrão "não acordeis o amor até que queira" aparece três vezes (Ct 2:7; 3:5; 8:4): o amor tem o seu tempo e não deve ser apressado.'], src:'Nm 2:2; Ct 2:1-7; 3:5; 8:4; 1Ts 4:3-5.'},
  raposas:{tipo:'teo', t:'As raposinhas', p:['O inverno passou e a primavera chegou: flores, canto dos pássaros, figos e vinhas em flor (Ct 2:11-13). O amado chama a esposa para sair com ele.','As raposinhas que estragam as vinhas são as pequenas coisas que destroem o amor: descuidos, mágoas, palavras duras (Ct 2:15). O amor precisa de cuidado. O refrão do livro: o meu amado é meu, e eu sou dele (Ct 2:16).'], src:'Ct 2:8-17; 6:3; 7:10; Ef 4:26-27.'}
 },
 endTitle:'O meu amado é meu', endText:'O Cântico dos Cânticos, de Salomão, é o mais belo dos cânticos. A esposa diz ao amado: o teu amor é melhor que o vinho; leva-me contigo. Ela se chama de rosa de Sarom e lírio dos vales, e conta que ele a levou à sala do banquete, e a bandeira dele sobre ela era o amor. Ela pede às filhas de Jerusalém: não despertem o amor antes da hora. Então o amado vem chamá-la: levanta-te, minha querida, e vem, porque o inverno passou, a chuva acabou e as flores já aparecem. Peguem as raposinhas que estragam as vinhas. O meu amado é meu, e eu sou dele.',
 events:[['Cântico dos cânticos','Ct 1:1'],['Melhor que o vinho','Ct 1:2'],['A rosa de Sarom','Ct 2:1'],['O estandarte do amor','Ct 2:4'],['Passou o inverno','Ct 2:11'],['O meu amado é meu','Ct 2:16']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Vós, maridos, amai vossa mulher, como também Cristo amou a igreja.','Ef 5:25'],['Venerado seja entre todos o matrimônio.','Hb 13:4'],['Nós o amamos porque ele nos amou primeiro.','1Jo 4:19']]},
 promessa:{t:'Sobre os seus, o estandarte do amado é o amor', ref:'Ct 2:4'},
 versiculo:{v:'O seu estandarte sobre mim era o amor', ref:'Ct 2:4'},
 conversa:['O que quer dizer "Cântico dos cânticos"? (Ct 1:1)','O que era o estandarte sobre a esposa? (Ct 2:4)','O que são as raposinhas? (Ct 2:15)'],
 read:'Leiam Cantares 2:1-17 e Efésios 5:25-33. Perguntem: que "raposinhas" podem estragar o amor numa família?',
 estudo:{
  leitura:'Gênesis 2:18-25; 1 Reis 4:32; Cantares 1–2; Efésios 5:25-33; Hebreus 13:4; 1 João 4:19',
  interpretar:[
   {q:'Do que trata o Cântico dos Cânticos?',
    ops:['Do amor fiel entre esposo e esposa, dom de Deus','Da amizade entre dois reis, contada em forma de poesia','Da festa da colheita, celebrada todo ano em Jerusalém'],
    com:'Melhor é o teu amor do que o vinho (Ct 1:2).', refs:'Ct 1:1-4; Gn 2:23-24'},
   {q:'Por que a esposa pede que não se desperte o amor antes do tempo?',
    com:'Porque o amor tem o seu tempo certo e deve ser guardado com paciência e pureza (Ct 2:7; 3:5; 8:4).', refs:'Ct 2:7'},
   {q:'O que representam as raposinhas que estragam as vinhas?',
    ops:['Pequenos problemas que destroem o amor se não forem cuidados','Animais que os caçadores vendiam aos reis para enfeitar os jardins','Pessoas pobres que entravam na vinha para comer as uvas maduras'],
    com:'Apanhai-nos as raposas, as raposinhas, que fazem mal às vinhas (Ct 2:15).', refs:'Ct 2:15'}
  ],
  comparar:{t:'o amor que pertence', passagens:[
    {ref:'Ct 2:16', t:'O meu amado é meu, e eu sou dele.'},
    {ref:'Jo 10:14', t:'Conheço as minhas ovelhas, e das minhas sou conhecido.'},
    {ref:'Gl 2:20', t:'O Filho de Deus, o qual me amou e se entregou a si mesmo por mim.'}],
   q:'O que essas passagens mostram?',
   com:'O amor de Cantares ecoa o amor pessoal de Cristo pelos seus.'},
  cristo:'Cantares canta o amor de um esposo e uma esposa. A Bíblia usa o casamento como retrato de Cristo e da igreja (Ef 5:25-32): ele é o Noivo (Mc 2:19) que amou a sua igreja e se entregou por ela. Sobre o seu povo, a bandeira de Cristo é o amor, e quem pertence a ele pode dizer: o meu amado é meu, e eu sou dele.',
  aplicar:['Ore pelos casamentos da sua família, pedindo que Deus guarde das "raposinhas".','Agradeça a Cristo por amar você primeiro (1Jo 4:19).']
 }});

/* ===================== Ct 3–4 ===================== */
CAPS.push({...SALOMAO, id:'ct-02', title:'Cantares 3–4: o noivo vem do deserto', ref:'Ct 3–4',
 scenes:[
  {place:'Aquele a quem ama a minha alma', ref:'Ct 3:1-5', bg:'portas', cue:'sonho', flags:{noite:true, gente:[{...ESPOSA, x:200}]},
   hot:[{n:'busca',x:300,y:240,label:'Buscar e achar'}], beats:[
    {who:'A esposa', t:'De noite, busquei aquele a quem ama a minha alma; busquei-o e não o achei.', ref:'Ct 3:1'},
    {game:'lacuna', w:'alma', ops:['casa','rua']},
    {nar:'Mal passei por eles, achei aquele a quem ama a minha alma; agarrei-me a ele e não o larguei.', ref:'Ct 3:4'},
    {game:'texto', q:'O que a esposa fez quando achou o amado?', ops:['Agarrou-se a ele e não o largou','Fugiu','Ficou calada'], ref:'Ct 3:4', tip:'Depois de buscar a noite toda.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Quem é esta que sobe do deserto?', ref:'Ct 3:6-11', bg:'deserto', cue:'alianca', flags:{gente:[{id:'soldado',nm:'Valente',r:'laC',x:140},{...AMADO, x:200},{id:'soldado2',nm:'Valente',r:'laA',x:260}]},
   hot:[{n:'cortejo',x:300,y:240,label:'O cortejo do rei'}], beats:[
    {nar:'Quem é esta que sobe do deserto, como colunas de fumo, perfumada de mirra e de incenso?', ref:'Ct 3:6'},
    {game:'lacuna', w:'deserto', ops:['mar','monte']},
    {nar:'Saí, ó filhas de Sião, e contemplai o rei Salomão com a coroa com que o coroou sua mãe no dia do seu desposório, no dia do júbilo do seu coração.', ref:'Ct 3:11'},
    {game:'texto', q:'Que dia é celebrado em Ct 3:11?', ops:['O dia do casamento do rei','O dia de uma batalha','O dia da colheita'], ref:'Ct 3:11', tip:'O dia do júbilo do seu coração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Jardim fechado', ref:'Ct 4', bg:'campina', cue:'alianca', flags:{gente:[{...ESPOSA, x:170},{...AMADO, x:230}]},
   hot:[{n:'jardim2',x:300,y:240,label:'Toda formosa'}], beats:[
    {who:'O amado', t:'Tu és toda formosa, amiga minha, e em ti não há mancha. Jardim fechado és tu, irmã minha, esposa minha.', ref:'Ct 4:7,12'},
    {game:'lacuna', w:'mancha', ops:['flor','luz']},
    {who:'A esposa', t:'Levanta-te, vento norte, e vem tu, vento sul; assopra no meu jardim. Ah! Entre o meu amado no seu jardim.', ref:'Ct 4:16'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['De noite busquei o amado','Achei aquele a quem ama a minha alma','Quem é esta que sobe do deserto?','O rei com a coroa do desposório','Tu és toda formosa, sem mancha','Jardim fechado és tu'], ref:'Ct 3–4', done:'A esposa busca e acha; o rei vem em cortejo para o casamento; e o amado a vê toda formosa, sem mancha. O amor fiel é um jardim guardado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Tu és toda formosa, amiga minha, e em ti não há mancha', ref:'Ct 4:7'}
  ]}
 ],
 notes:{
  busca:{tipo:'teo', t:'Buscar e achar', p:['A esposa procura o amado à noite pela cidade, pergunta aos guardas e, logo depois, o encontra e não o larga mais (Ct 3:1-4). A expressão "aquele a quem ama a minha alma" se repete quatro vezes.','É a busca de quem ama de verdade. Maria Madalena buscou Jesus no jardim do sepulcro e o achou ressuscitado (Jo 20:11-18).'], src:'Ct 3:1-5; Jr 29:13; Jo 20:11-18.'},
  cortejo:{tipo:'hist', t:'O cortejo do rei', p:['Uma liteira real sobe do deserto, cercada por sessenta valentes e envolta em perfumes de mirra e incenso (Ct 3:6-10). É o cortejo de casamento de Salomão.','O dia do casamento é chamado "o dia do júbilo do seu coração" (Ct 3:11). Em Israel, a festa de casamento durava até sete dias (Jz 14:12).'], src:'Jz 14:12; Ct 3:6-11; Mt 25:1-10; Ap 19:7-9.'},
  jardim2:{tipo:'teo', t:'Toda formosa', p:['O amado descreve a esposa com imagens do campo e diz: tu és toda formosa, e em ti não há mancha (Ct 4:1-7). Ela é um jardim fechado, uma fonte selada: guardada só para ele (Ct 4:12).','O jardim lembra o Éden. No fim do capítulo, a esposa convida o amado ao seu jardim (Ct 4:16): o amor no casamento é o lugar certo para a entrega.'], src:'Gn 2:8-25; Ct 4; Pv 5:15-18; Ef 5:27.'}
 },
 endTitle:'Toda formosa', endText:'À noite, a esposa procurou aquele a quem a sua alma ama, e não o achou. Foi pela cidade, perguntou aos guardas e, logo depois, encontrou o amado; agarrou-se a ele e não o largou. Depois aparece um cortejo subindo do deserto, perfumado de mirra e incenso, cercado de valentes: é o rei Salomão, com a coroa que a sua mãe lhe pôs no dia do seu casamento, o dia da alegria do seu coração. E o amado diz à esposa: você é toda bonita, minha querida, e não há mancha em você. Você é um jardim fechado, uma fonte selada. E ela responde: venha o vento e sopre no meu jardim; entre o meu amado no seu jardim.',
 events:[['Busquei-o e não o achei','Ct 3:1'],['Agarrei-me a ele','Ct 3:4'],['Sobe do deserto','Ct 3:6'],['O dia do desposório','Ct 3:11'],['Toda formosa','Ct 4:7'],['Jardim fechado','Ct 4:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Para a apresentar a si mesmo igreja gloriosa, sem mácula, nem ruga.','Ef 5:27'],['Bem-aventurados aqueles que são chamados à ceia das bodas do Cordeiro.','Ap 19:9'],['Maria... voltando-se, disse-lhe: Raboni!','Jo 20:16']]},
 promessa:{t:'Quem busca o amado o acha', ref:'Ct 3:4'},
 versiculo:{v:'Tu és toda formosa, amiga minha, e em ti não há mancha', ref:'Ct 4:7'},
 conversa:['O que a esposa fez quando achou o amado? (Ct 3:4)','Que dia é celebrado em Ct 3:11?','Como o amado vê a esposa? (Ct 4:7)'],
 read:'Leiam Cantares 3:1-4; 4:7 e Efésios 5:25-27. Perguntem: como Cristo pode ver a sua igreja "sem mancha"?',
 estudo:{
  leitura:'Juízes 14:10-12; Cantares 3–4; Mateus 25:1-13; João 20:11-18; Efésios 5:25-27; Apocalipse 19:6-9',
  interpretar:[
   {q:'Como a esposa busca o amado em Ct 3?',
    ops:['Com insistência, até achá-lo, e não o larga mais','Com pressa, até cansar, e volta para casa sem ele no fim','Com cartas, até que ele responde e marca um encontro'],
    com:'Achei aquele a quem ama a minha alma; agarrei-me a ele e não o larguei (Ct 3:4).', refs:'Ct 3:1-4'},
   {q:'O que é o cortejo que sobe do deserto?',
    com:'O cortejo de casamento do rei Salomão, no dia da alegria do seu coração (Ct 3:6-11).', refs:'Ct 3:6-11'},
   {q:'O que significa a esposa ser um "jardim fechado"?',
    ops:['Que ela se guarda fielmente para o seu esposo','Que ela não deixa ninguém entrar na sua casa, nem o esposo','Que ela é triste e vive longe da vista de todas as pessoas'],
    com:'Jardim fechado és tu, irmã minha, esposa minha (Ct 4:12).', refs:'Ct 4:12-16'}
  ],
  comparar:{t:'sem mancha', passagens:[
    {ref:'Ct 4:7', t:'Tu és toda formosa, amiga minha, e em ti não há mancha.'},
    {ref:'Ef 5:27', t:'Igreja gloriosa, sem mácula, nem ruga.'},
    {ref:'Jd 1:24', t:'Apresentar-vos irrepreensíveis, com alegria, perante a sua glória.'}],
   q:'O que essas passagens mostram?',
   com:'Cristo apresenta a sua igreja sem mancha, porque ele mesmo a purificou.'},
  cristo:'O amado vê a esposa toda formosa e sem mancha. A igreja, por si mesma, tem muitas manchas; mas Cristo se entregou por ela para santificá-la e apresentá-la a si mesmo gloriosa, sem mácula nem ruga (Ef 5:25-27). O dia do casamento do rei aponta para as bodas do Cordeiro (Ap 19:7-9).',
  aplicar:['Busque a Cristo com a mesma insistência com que a esposa buscou o amado.','Agradeça porque, em Cristo, Deus vê você purificado.']
 }});

/* ===================== Ct 5–6 ===================== */
CAPS.push({...SALOMAO, id:'ct-03', title:'Cantares 5–6: o meu amado é meu, e eu sou dele', ref:'Ct 5–6',
 scenes:[
  {place:'A voz do meu amado que bate', ref:'Ct 5:2-8', bg:'tendas', cue:'luto', flags:{noite:true, gente:[{...ESPOSA, x:200}]},
   hot:[{n:'porta2',x:300,y:240,label:'A demora em abrir'}], beats:[
    {who:'A esposa', t:'Eu dormia, mas o meu coração velava; e eis a voz do meu amado que está batendo: abre-me, irmã minha, amiga minha.', ref:'Ct 5:2'},
    {game:'lacuna', w:'batendo', ops:['cantando','correndo']},
    {nar:'Eu abri ao meu amado, mas já o meu amado se tinha retirado e tinha ido; busquei-o e não o achei.', ref:'Ct 5:6'},
    {game:'texto', q:'O que aconteceu porque a esposa demorou a abrir?', ops:['Quando abriu, o amado já tinha ido','Ele entrou mesmo assim','Ela fugiu'], ref:'Ct 5:6', tip:'Ela teve de sair a procurá-lo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Entre dez mil', ref:'Ct 5:9-16', bg:'portas', cue:'alianca', flags:{gente:[{...ESPOSA, x:200},...FILHAS]},
   hot:[{n:'dezmil',x:300,y:240,label:'Totalmente desejável'}], beats:[
    {nar:'As filhas de Jerusalém perguntam: que é o teu amado mais do que outro amado, ó tu, a mais formosa entre as mulheres?', ref:'Ct 5:9'},
    {who:'A esposa', t:'O meu amado é branco e rosado; ele traz a bandeira entre dez mil. Ele é totalmente desejável. Tal é o meu amado, e tal, o meu amigo.', ref:'Ct 5:10,16'},
    {game:'lacuna', w:'desejável', ops:['distante','comum']},
    {game:'texto', q:'Como a esposa descreve o amado?', ops:['Distinto entre dez mil e totalmente desejável','Igual a todos','Difícil de achar para sempre'], ref:'Ct 5:10,16', tip:'Ela fala dele com entusiasmo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Entre os lírios', ref:'Ct 6', bg:'campina', cue:'alianca', flags:{gente:[{...ESPOSA, x:170},{...AMADO, x:230}]},
   hot:[{n:'lirios',x:300,y:240,label:'Reencontro'}], beats:[
    {who:'A esposa', t:'Eu sou do meu amado, e o meu amado é meu; ele apascenta entre os lírios.', ref:'Ct 6:3'},
    {game:'lacuna', w:'lírios', ops:['espinhos','pedras']},
    {nar:'Quem é esta que aparece como a alva do dia, formosa como a lua, brilhante como o sol?', ref:'Ct 6:10'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Eu dormia, mas o meu coração velava','A voz do amado que bate','Abri, mas ele já tinha ido','Que é o teu amado mais que outro?','Ele é totalmente desejável','Eu sou do meu amado, e ele é meu'], ref:'Ct 5–6', done:'A esposa demorou a abrir e perdeu a presença do amado por um tempo. Mas, ao falar dele, o seu amor reacendeu, e o reencontro trouxe de volta a certeza: eu sou dele, e ele é meu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eu sou do meu amado, e o meu amado é meu', ref:'Ct 6:3'}
  ]}
 ],
 notes:{
  porta2:{tipo:'teo', t:'A demora em abrir', p:['À noite, o amado bate à porta, molhado de orvalho. A esposa, já deitada, dá desculpas e demora (Ct 5:2-3). Quando finalmente abre, ele já se foi (Ct 5:6).','É um retrato da frieza que se instala aos poucos no amor. Jesus disse à igreja de Laodiceia: eis que estou à porta e bato; se alguém ouvir a minha voz e abrir, entrarei (Ap 3:20).'], src:'Ct 5:2-8; Ap 2:4-5; 3:20.'},
  dezmil:{tipo:'teo', t:'Totalmente desejável', p:['As filhas de Jerusalém perguntam o que o amado tem de especial (Ct 5:9). A esposa responde com uma descrição cheia de admiração e termina: ele é totalmente desejável; tal é o meu amado e o meu amigo (Ct 5:10-16).','Falar do amado reacende o amor. As filhas, então, querem procurá-lo com ela (Ct 6:1). O testemunho entusiasmado atrai outros.'], src:'Ct 5:9 – 6:1; Sl 45:2; Jo 1:39-46; 1Pe 2:7.'},
  lirios:{tipo:'teo', t:'Reencontro', p:['A esposa sabe onde o amado está: no seu jardim, entre os lírios (Ct 6:2). E repete a certeza do capítulo 2, invertida: eu sou do meu amado, e o meu amado é meu (Ct 6:3).','O amado a recebe sem acusar e a elogia de novo (Ct 6:4-10). O amor verdadeiro restaura depois da falha.'], src:'Ct 2:16; 6:1-13; 7:10; Os 2:14-20; Lc 15:20.'}
 },
 endTitle:'Eu sou do meu amado', endText:'A esposa conta: eu dormia, mas o meu coração estava acordado, e ouvi a voz do meu amado batendo: abre para mim, minha querida. Mas ela deu desculpas e demorou. Quando abriu, ele já tinha ido embora. Ela saiu procurando e não o achou. As filhas de Jerusalém perguntaram: o que o seu amado tem de especial? E ela respondeu: ele se destaca entre dez mil; ele é totalmente desejável; esse é o meu amado, esse é o meu amigo. As filhas quiseram procurá-lo com ela. E ela sabia onde ele estava: no seu jardim, entre os lírios. Eu sou do meu amado, e o meu amado é meu.',
 events:[['O coração velava','Ct 5:2'],['A voz que bate','Ct 5:2'],['Ele já tinha ido','Ct 5:6'],['Entre dez mil','Ct 5:10'],['Totalmente desejável','Ct 5:16'],['Eu sou do meu amado','Ct 6:3']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eis que estou à porta e bato.','Ap 3:20'],['Tenho, porém, contra ti que deixaste a tua primeira caridade.','Ap 2:4'],['E, assim, para vós, os que credes, é preciosa.','1Pe 2:7']]},
 promessa:{t:'O amado não abandona a sua esposa', ref:'Ct 6:3'},
 versiculo:{v:'Eu sou do meu amado, e o meu amado é meu', ref:'Ct 6:3'},
 conversa:['O que aconteceu quando a esposa demorou a abrir? (Ct 5:6)','Como ela descreve o amado? (Ct 5:16)','O que ela diz no reencontro? (Ct 6:3)'],
 read:'Leiam Cantares 5:2-6 e Apocalipse 3:20. Perguntem: há algum "atraso" meu em abrir a porta para Jesus?',
 estudo:{
  leitura:'Salmo 45; Cantares 5–6; Oseias 2:14-20; Lucas 15:11-24; 1 Pedro 2:6-7; Apocalipse 2:4-5; 3:20',
  interpretar:[
   {q:'O que a demora da esposa em abrir a porta representa?',
    ops:['A frieza que faz perder a comunhão com o amado','A prudência de quem protege a casa contra os ladrões','O cansaço de quem trabalhou o dia todo na vinha'],
    com:'Eu abri ao meu amado, mas já o meu amado se tinha retirado (Ct 5:6).', refs:'Ct 5:2-6; Ap 3:20'},
   {q:'O que acontece quando a esposa fala do amado às filhas de Jerusalém?',
    com:'O amor dela reacende, e as filhas querem procurá-lo também (Ct 5:9 – 6:1).', refs:'Ct 5:9 – 6:1'},
   {q:'Como termina essa crise no amor?',
    ops:['Com reencontro e a certeza de pertencer um ao outro','Com separação e a decisão de nunca mais se ver','Com o amado preso pelos guardas da cidade'],
    com:'Eu sou do meu amado, e o meu amado é meu (Ct 6:3).', refs:'Ct 6:1-4'}
  ],
  comparar:{t:'a voz que bate', passagens:[
    {ref:'Ct 5:2', t:'Eis a voz do meu amado que está batendo: abre-me.'},
    {ref:'Ap 3:20', t:'Eis que estou à porta e bato; se alguém ouvir a minha voz e abrir a porta, entrarei.'},
    {ref:'Lc 15:20', t:'Viu-o seu pai, e se moveu de íntima compaixão.'}],
   q:'O que essas passagens mostram?',
   com:'O amor de Deus continua chamando, e recebe com alegria quem volta.'},
  cristo:'Em Cantares, o amado bate à porta e a esposa demora a abrir. Jesus diz à igreja morna: eis que estou à porta e bato (Ap 3:20). Ele não desiste. E, para os que creem, ele é precioso (1Pe 2:7), totalmente desejável, o mais formoso dos filhos dos homens (Sl 45:2).',
  aplicar:['Fale de Jesus a alguém esta semana com o mesmo entusiasmo da esposa.','Se o seu amor por Deus esfriou, volte hoje em oração (Ap 2:5).']
 }});

/* ===================== Ct 7–8 ===================== */
CAPS.push({...SALOMAO, id:'ct-04', title:'Cantares 7–8: o amor é forte como a morte', ref:'Ct 7–8',
 scenes:[
  {place:'Ele me tem afeição', ref:'Ct 7', bg:'campo', cue:'campo', flags:{gente:[{...ESPOSA, x:170},{...AMADO, x:230}]},
   hot:[{n:'afeicao',x:300,y:240,label:'Vem, saiamos ao campo'}], beats:[
    {who:'A esposa', t:'Eu sou do meu amado, e ele me tem afeição. Vem, ó amado meu, saiamos ao campo; vejamos se florescem as vides.', ref:'Ct 7:10-12'},
    {game:'lacuna', w:'afeição', ops:['pressa','raiva']},
    {game:'texto', q:'O que a esposa diz em Ct 7:10?', ops:['Eu sou do meu amado, e ele me tem afeição','Eu sou sozinha','Ele me esqueceu'], ref:'Ct 7:10', tip:'A terceira vez do refrão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Encostada ao seu amado', ref:'Ct 8:1-5', bg:'deserto', cue:'alianca', flags:{gente:[{...ESPOSA, x:180},{...AMADO, x:230}]},
   hot:[{n:'encostada',x:300,y:240,label:'Do deserto, apoiada'}], beats:[
    {nar:'Quem é esta que sobe do deserto e vem encostada tão aprazivelmente ao seu amado?', ref:'Ct 8:5'},
    {game:'lacuna', w:'encostada', ops:['perdida','sozinha']},
    {nar:'Conjuro-vos, ó filhas de Jerusalém, que não acordeis nem desperteis o amor, até que queira.', ref:'Ct 8:4'},
    {game:'texto', q:'Como a esposa sobe do deserto em Ct 8:5?', ops:['Encostada ao seu amado','Correndo sozinha','Carregando o amado'], ref:'Ct 8:5', tip:'Apoiada nele.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como selo sobre o coração', ref:'Ct 8:6-14', bg:'jordao', cue:'alianca', flags:{gloria:true, gente:[{...ESPOSA, x:170},{...AMADO, x:230}]},
   hot:[{n:'selo',x:300,y:240,label:'Muitas águas não apagam'}], beats:[
    {who:'A esposa', t:'Põe-me como selo sobre o teu coração, como selo sobre o teu braço, porque o amor é forte como a morte.', ref:'Ct 8:6'},
    {game:'lacuna', w:'selo', ops:['véu','muro']},
    {nar:'As muitas águas não podem apagar este amor, nem os rios afogá-lo.', ref:'Ct 8:7'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Eu sou do meu amado, e ele me tem afeição','Vem, saiamos ao campo','Encostada ao seu amado','Põe-me como selo sobre o teu coração','O amor é forte como a morte','As muitas águas não podem apagar este amor'], ref:'Ct 7–8', done:'Cantares termina com o amor mais forte que a morte, que as águas não apagam. A Bíblia mostra esse amor perfeito em Cristo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O amor é forte como a morte', ref:'Ct 8:6'}
  ]}
 ],
 notes:{
  afeicao:{tipo:'teo', t:'Vem, saiamos ao campo', p:['O refrão aparece pela terceira vez, agora mais maduro: eu sou do meu amado, e ele me tem afeição (Ct 7:10; compare 2:16; 6:3). Primeiro ela dizia "ele é meu"; agora ela descansa no desejo dele por ela.','Ela o convida para o campo e as vinhas: o amor no casamento cresce no dia a dia, junto (Ct 7:11-13).'], src:'Ct 2:16; 6:3; 7:10-13; Gn 3:16.'},
  encostada:{tipo:'teo', t:'Do deserto, apoiada', p:['No capítulo 3, o cortejo subia do deserto com o rei. Agora é a esposa que sobe do deserto, encostada no amado (Ct 8:5). Ela não anda sozinha.','O deserto, na Bíblia, é lugar de prova e de encontro com Deus (Os 2:14). A esposa atravessa apoiada em quem a ama.'], src:'Ct 3:6; 8:1-5; Dt 8:2; Os 2:14-16; 2Co 12:9.'},
  selo:{tipo:'teo', t:'Muitas águas não apagam', p:['O selo era a marca pessoal de alguém, levada no peito ou no braço (Gn 38:18). A esposa pede para ser o selo do amado: pertencer a ele por inteiro (Ct 8:6).','O amor é forte como a morte, uma chama que as muitas águas não apagam e que não se compra com dinheiro (Ct 8:6-7). É o ponto alto do livro.'], src:'Gn 38:18; Ct 8:6-7; Rm 8:35-39; 1Co 13:7-8; Ef 1:13.'}
 },
 endTitle:'Forte como a morte', endText:'A esposa diz pela terceira vez: eu sou do meu amado, e ele me deseja. Vem, meu amado, vamos ao campo ver se as videiras já floresceram. Então alguém pergunta: quem é esta que sobe do deserto, apoiada no seu amado? E ela lhe pede: põe-me como um selo sobre o teu coração, como um selo no teu braço, porque o amor é forte como a morte; as suas brasas são brasas de fogo, chama do Senhor. As muitas águas não conseguem apagar o amor, nem os rios afogá-lo. Se alguém quisesse comprar o amor com toda a riqueza da sua casa, seria totalmente desprezado.',
 events:[['Ele me tem afeição','Ct 7:10'],['Saiamos ao campo','Ct 7:11'],['Encostada ao seu amado','Ct 8:5'],['Como selo sobre o coração','Ct 8:6'],['Forte como a morte','Ct 8:6'],['As muitas águas não apagam','Ct 8:7']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Quem nos separará do amor de Cristo?','Rm 8:35'],['A caridade nunca falha.','1Co 13:8'],['Fostes selados com o Espírito Santo da promessa.','Ef 1:13']]},
 promessa:{t:'As muitas águas não podem apagar o amor', ref:'Ct 8:7'},
 versiculo:{v:'O amor é forte como a morte', ref:'Ct 8:6'},
 conversa:['O que a esposa diz em Ct 7:10?','Como ela sobe do deserto? (Ct 8:5)','O que as muitas águas não podem fazer? (Ct 8:7)'],
 read:'Leiam Cantares 8:6-7 e Romanos 8:35-39. Perguntem: o que poderia separar você do amor de Cristo?',
 estudo:{
  leitura:'Cantares 7–8; Oseias 2:14-20; João 15:9-13; Romanos 8:31-39; 1 Coríntios 13; Efésios 1:13-14',
  interpretar:[
   {q:'Como o refrão do amor muda ao longo do livro?',
    ops:['De "ele é meu" para descansar em "ele me tem afeição"','De "ele me tem afeição" para reclamar que "ele já não é meu"','De "eu o procuro" para desistir dizendo que "ele não me quis"'],
    com:'Eu sou do meu amado, e ele me tem afeição (Ct 7:10).', refs:'Ct 2:16; 6:3; 7:10'},
   {q:'O que significa pedir para ser "como selo sobre o coração"?',
    com:'Pertencer ao amado por inteiro, como a marca pessoal que ele leva sempre consigo (Ct 8:6).', refs:'Ct 8:6'},
   {q:'O que Ct 8:6-7 diz sobre o amor verdadeiro?',
    ops:['É forte como a morte e nada o apaga','É frágil como a flor e logo murcha','É caro como o ouro e poucos o têm'],
    com:'O amor é forte como a morte... as muitas águas não podem apagar este amor (Ct 8:6-7).', refs:'Ct 8:6-7'}
  ],
  comparar:{t:'o amor que nada apaga', passagens:[
    {ref:'Ct 8:7', t:'As muitas águas não podem apagar este amor.'},
    {ref:'Rm 8:38-39', t:'Nem a morte, nem a vida... nos poderá separar do amor de Deus.'},
    {ref:'Jo 15:13', t:'Ninguém tem maior amor do que este: de dar alguém a sua vida pelos seus amigos.'}],
   q:'O que essas passagens mostram?',
   com:'O amor forte como a morte de Cantares se cumpre no amor de Cristo, mais forte que a própria morte.'},
  cristo:'Cantares diz que o amor é forte como a morte. Na cruz, o amor de Cristo enfrentou a morte e venceu: ele deu a vida pelos seus e ressuscitou (Jo 15:13; 1Co 15:55). Nada pode nos separar do amor de Deus que está em Cristo Jesus (Rm 8:39). E ele nos selou com o seu Espírito (Ef 1:13), como selo sobre o seu coração.',
  aplicar:['Leia Romanos 8:35-39 e agradeça pelo amor que nada apaga.','Demonstre hoje um amor fiel e paciente a alguém da sua família (1Co 13:4-7).']
 }});

})();
