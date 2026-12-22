/* Oseias por blocos: Os 1 – 14. */
window.CAPS = window.CAPS || [];
(function(){
const REIS = {era:'reis', eraName:'O reino dividido: Israel e Judá'};
const OSE = {id:'oseias', nm:'Oseias', r:'laA'};
const GOMER = {id:'gomer', nm:'Gômer', k:'woman', r:'laE'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:110},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:170},{id:'povo',nm:'Israelita',r:'laA',x:230},{id:'povo',nm:'Israelita',k:'old',r:'laD',x:290}];

/* ===================== Os 1–3 ===================== */
CAPS.push({...REIS, id:'os-01', title:'Oseias 1–3: Oseias e Gômer, o amor que compra de volta', ref:'Os 1–3',
 scenes:[
  {place:'Um casamento como mensagem', ref:'Os 1', bg:'tendas', cue:'luto', flags:{gente:[{...OSE, x:170},{...GOMER, x:230}]},
   hot:[{n:'gomer',x:300,y:240,label:'Os nomes dos filhos'}], beats:[
    {nar:'O princípio da palavra do Senhor por Oseias. Disse, pois, o Senhor a Oseias: Vai, toma uma mulher de prostituições. Foi, pois, e tomou a Gômer.', ref:'Os 1:2-3'},
    {game:'lacuna', w:'Gômer', ops:['Raquel','Rute']},
    {nar:'E será que, no lugar onde se lhes dizia: Vós não sois meu povo, se lhes dirá: Vós sois filhos do Deus vivo.', ref:'Os 1:10'},
    {game:'texto', q:'O que o casamento de Oseias representava?', ops:['A infidelidade de Israel ao Senhor','Uma história de amor comum','Uma aliança com o Egito'], ref:'Os 1:2', tip:'A vida do profeta virou mensagem.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Eu a atrairei ao deserto', ref:'Os 2', bg:'deserto', cue:'alianca', flags:{gente:[{...GOMER, x:200}]},
   hot:[{n:'deserto2',x:300,y:240,label:'O vale de Acor, porta de esperança'}], beats:[
    {nar:'Portanto, eis que eu a atrairei, e a levarei para o deserto, e lhe falarei ao coração. E lhe darei o vale de Acor, por porta de esperança.', ref:'Os 2:14-15'},
    {game:'lacuna', w:'coração', ops:['ouvido','campo']},
    {who:'Oseias', t:'E desposar-te-ei comigo para sempre; desposar-te-ei comigo em justiça, e em juízo, e em benignidade, e em misericórdias.', ref:'Os 2:19'},
    {game:'texto', q:'Para onde Deus levaria a esposa infiel?', ops:['Para o deserto, para falar ao seu coração','Para o palácio','Para o Egito'], ref:'Os 2:14', tip:'Como no começo do amor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Comprada por quinze peças de prata', ref:'Os 3', bg:'portas', cue:'alianca', flags:{gente:[{...OSE, x:170},{...GOMER, x:230}]},
   hot:[{n:'resgate',x:300,y:240,label:'Ama-a de novo'}], beats:[
    {nar:'E o Senhor me disse: Vai outra vez, ama uma mulher, amada de seu amigo e adúltera, como o Senhor ama os filhos de Israel. E a comprei para mim por quinze peças de prata.', ref:'Os 3:1-2'},
    {game:'lacuna', w:'prata', ops:['ferro','pedra']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Vai, toma uma mulher','Oseias toma a Gômer','Vós sois filhos do Deus vivo','Eu a levarei ao deserto e falarei ao coração','Desposar-te-ei comigo para sempre','Comprada por quinze peças de prata'], ref:'Os 1–3', done:'Deus pediu a Oseias que vivesse na própria casa o amor de Deus por Israel: casou com Gômer, que foi infiel, e depois a comprou de volta e a amou de novo. Assim Deus ama o seu povo infiel.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Desposar-te-ei comigo para sempre', ref:'Os 2:19'}
  ]}
 ],
 notes:{
  gomer:{tipo:'hist', t:'Os nomes dos filhos', p:['Oseias profetizou em Israel, o reino do norte, por volta de 750–722 a.C., nos últimos anos antes da queda de Samaria (Os 1:1). O reino estava rico, mas cheio de idolatria a Baal.','Deus mandou Oseias se casar com Gômer, que lhe seria infiel (Os 1:2-3). Os filhos receberam nomes de juízo: Jezreel, Lo-Ruama ("não amada") e Lo-Ami ("não meu povo") (Os 1:4-9). Mas Deus promete inverter: sereis chamados filhos do Deus vivo (Os 1:10). Paulo e Pedro citam isso sobre os gentios (Rm 9:25-26; 1Pe 2:10).'], src:'2Rs 14:23-29; Os 1; Rm 9:25-26; 1Pe 2:10.'},
  deserto2:{tipo:'teo', t:'O vale de Acor, porta de esperança', p:['A esposa (Israel) dizia que os presentes vinham dos seus amantes, os baalins; não sabia que vinham do Senhor (Os 2:5,8). Deus tiraria tudo para que ela voltasse (Os 2:6-13).','Mas logo vem a virada: eu a atrairei, a levarei ao deserto e falarei ao seu coração (Os 2:14). O vale de Acor, lugar do pecado de Acã (Js 7:26), viraria porta de esperança. Deus faria um casamento eterno, com justiça, amor, misericórdia e fidelidade (Os 2:19-20).'], src:'Js 7:24-26; Os 2; Jr 2:2; Ef 5:25-27.'},
  resgate:{tipo:'teo', t:'Ama-a de novo', p:['Gômer foi embora e acabou à venda como escrava. Deus disse a Oseias: vai, ama-a de novo, como o Senhor ama Israel (Os 3:1). Oseias pagou 15 peças de prata e cevada para comprá-la de volta (Os 3:2).','É um retrato da redenção: o amor que paga o preço para trazer de volta quem foi infiel. Israel ficaria um tempo sem rei, mas depois buscaria o Senhor e Davi, seu rei, nos últimos dias (Os 3:4-5).'], src:'Os 3; Rm 5:8; 1Co 6:20; 1Pe 1:18-19.'}
 },
 endTitle:'O amor que compra de volta', endText:'Deus disse a Oseias: vá, case-se com uma mulher que será infiel, porque o meu povo tem sido infiel a mim. Oseias se casou com Gômer, e os filhos receberam nomes que anunciavam juízo: Não-amada e Não-meu-povo. Mas Deus prometeu: no lugar onde se dizia "vocês não são o meu povo", se dirá: "vocês são filhos do Deus vivo". Gômer foi atrás de outros amantes, como Israel foi atrás de Baal sem saber que era Deus quem lhe dava o trigo e o vinho. Mesmo assim, Deus disse: vou atraí-la, levá-la ao deserto e falar ao seu coração; farei do vale de Acor uma porta de esperança; vou casar com você para sempre, com justiça, amor e misericórdia. Então Deus disse a Oseias: vá de novo e ame essa mulher. E Oseias a comprou de volta por quinze peças de prata.',
 events:[['Oseias toma a Gômer','Os 1:3'],['Não meu povo','Os 1:9'],['Filhos do Deus vivo','Os 1:10'],['Falar ao coração no deserto','Os 2:14'],['Desposar-te-ei para sempre','Os 2:19'],['Comprada de volta','Os 3:2']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Chamarei meu povo ao que não era meu povo; e amada, à que não era amada.','Rm 9:25'],['Fostes comprados por bom preço.','1Co 6:20'],['Deus prova o seu amor para conosco em que Cristo morreu por nós, sendo nós ainda pecadores.','Rm 5:8']]},
 promessa:{t:'Deus desposa o seu povo para sempre', ref:'Os 2:19'},
 versiculo:{v:'Desposar-te-ei comigo para sempre', ref:'Os 2:19'},
 conversa:['Com quem Oseias se casou? (Os 1:3)','Para onde Deus levaria a esposa infiel? (Os 2:14)','Por quanto Oseias comprou Gômer de volta? (Os 3:2)'],
 read:'Leiam Oseias 3:1-3 e Romanos 5:6-8. Perguntem: o que o amor de Oseias por Gômer me ensina sobre o amor de Deus por mim?',
 estudo:{
  leitura:'Josué 7:24-26; Oseias 1–3; Romanos 5:6-8; 9:22-26; 1 Coríntios 6:19-20; 1 Pedro 2:9-10',
  interpretar:[
   {q:'Por que Deus mandou Oseias se casar com Gômer?',
    ops:['Para mostrar, na vida dele, a infidelidade de Israel e o amor de Deus','Para castigar o profeta, que tinha se recusado a pregar ao povo de Israel','Para provar que o casamento com estrangeiras era permitido pela lei'],
    com:'Porque a terra se prostituiu, desviando-se do Senhor (Os 1:2).', refs:'Os 1:2-3'},
   {q:'O que significa o vale de Acor virar "porta de esperança"?',
    com:'Que o lugar ligado ao pecado e ao juízo se tornaria começo de uma nova esperança pela graça de Deus (Os 2:15).', refs:'Os 2:14-15; Js 7:26'},
   {q:'O que a compra de Gômer representa?',
    ops:['O amor de Deus que resgata o povo infiel pagando um preço','O preço que Israel devia pagar à Assíria para não ser atacado','A dívida de Oseias, que ele pagou com o seu próprio trabalho'],
    com:'Ama uma mulher... como o Senhor ama os filhos de Israel. E a comprei para mim (Os 3:1-2).', refs:'Os 3:1-5'}
  ],
  comparar:{t:'comprados de volta', passagens:[
    {ref:'Os 3:2', t:'E a comprei para mim por quinze peças de prata.'},
    {ref:'1Co 6:20', t:'Fostes comprados por bom preço.'},
    {ref:'1Pe 1:18-19', t:'Fostes resgatados... com o precioso sangue de Cristo.'}],
   q:'O que essas passagens mostram?',
   com:'O amor que comprou Gômer de volta aponta para o resgate pago por Cristo.'},
  cristo:'Oseias comprou de volta a esposa infiel e a amou de novo. Assim Deus fez conosco em Jesus: sendo nós ainda pecadores, Cristo morreu por nós (Rm 5:8), e fomos comprados por alto preço, o seu sangue (1Pe 1:18-19). Pedro aplica Oseias à igreja: vós, que não éreis povo, agora sois povo de Deus (1Pe 2:10). Cristo é o Noivo que ama a sua igreja para sempre.',
  aplicar:['Agradeça a Deus por ter "comprado você de volta" em Cristo.','Pense num relacionamento em que você pode mostrar o amor que perdoa.']
 }});

/* ===================== Os 4–5 ===================== */
CAPS.push({...REIS, id:'os-02', title:'Oseias 4–5: o meu povo foi destruído porque lhe faltou o conhecimento', ref:'Os 4–5',
 scenes:[
  {place:'Não há conhecimento de Deus', ref:'Os 4:1-6', bg:'portas', cue:'luto', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'conhecimento',x:300,y:240,label:'A acusação de Deus'}], beats:[
    {nar:'Ouvi a palavra do Senhor, vós, filhos de Israel, porque o Senhor tem uma contenda com os habitantes da terra, porque não há verdade, nem benignidade, nem conhecimento de Deus na terra.', ref:'Os 4:1'},
    {game:'lacuna', w:'conhecimento', ops:['comida','chuva']},
    {who:'Oseias', t:'O meu povo foi destruído, porque lhe faltou o conhecimento; porque tu rejeitaste o conhecimento, também eu te rejeitarei, para que não sejas sacerdote diante de mim.', ref:'Os 4:6'},
    {game:'texto', q:'Por que o povo foi destruído?', ops:['Porque lhe faltou o conhecimento de Deus','Por falta de armas','Por falta de comida'], ref:'Os 4:6', tip:'E os sacerdotes não ensinavam.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pergunta ao seu pedaço de madeira', ref:'Os 4:7-19', bg:'campo', cue:'luto', flags:{gente:[{id:'sacerdote',nm:'Sacerdote infiel',k:'old',r:'laD',x:200}]},
   hot:[{n:'idolos3',x:300,y:240,label:'Como o povo, assim o sacerdote'}], beats:[
    {nar:'O meu povo consulta a sua madeira, e a sua vara lhe responde, porque o espírito de prostituições os enganou. Por isso, como é o povo, assim será o sacerdote.', ref:'Os 4:12,9'},
    {game:'lacuna', w:'madeira', ops:['pedra','profeta']},
    {game:'texto', q:'O que o povo consultava?', ops:['Pedaços de madeira, ídolos','Os profetas do Senhor','A lei de Moisés'], ref:'Os 4:12', tip:'Trocaram Deus por objetos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Até que se reconheçam culpados', ref:'Os 5', bg:'palacio', cue:'luto', flags:{gente:POVO.slice(1,4)},
   hot:[{n:'assiria',x:300,y:240,label:'Buscaram a Assíria'}], beats:[
    {nar:'Vendo Efraim a sua enfermidade, foi Efraim à Assíria; mas ele não poderá sarar-vos. Irei e voltarei ao meu lugar, até que se reconheçam culpados e busquem a minha face; estando eles angustiados, de madrugada me buscarão.', ref:'Os 5:13,15'},
    {game:'lacuna', w:'face', ops:['casa','espada']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['O Senhor tem uma contenda com a terra','Não há conhecimento de Deus','O meu povo foi destruído por falta de conhecimento','O povo consulta a sua madeira','Efraim foi à Assíria','Até que busquem a minha face'], ref:'Os 4–5', done:'Israel se perdeu porque rejeitou conhecer a Deus, e até os sacerdotes falharam. Em vez de buscar o Senhor, buscaram ídolos e a Assíria. Deus se afastaria até que o buscassem de verdade.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O meu povo foi destruído, porque lhe faltou o conhecimento', ref:'Os 4:6'}
  ]}
 ],
 notes:{
  conhecimento:{tipo:'teo', t:'A acusação de Deus', p:['Deus abre um processo contra Israel: não há verdade (fidelidade), nem bondade, nem conhecimento de Deus; só juramento falso, mentira, roubo, adultério e violência (Os 4:1-2).','"O meu povo foi destruído porque lhe faltou o conhecimento" (Os 4:6). Não é falta de informação, mas de relacionamento com Deus e da sua palavra. A culpa maior era dos sacerdotes, que rejeitaram e não ensinaram a lei (Os 4:6; Ml 2:7).'], src:'Os 4:1-6; 6:6; Ml 2:7; Jo 17:3.'},
  idolos3:{tipo:'hist', t:'Como o povo, assim o sacerdote', p:['O povo consultava pedaços de madeira e varas de adivinhação e fazia sacrifícios nos montes (Os 4:12-13). O culto a Baal incluía prostituição ritual (Os 4:14).','Os sacerdotes se alimentavam do pecado do povo, porque recebiam parte das ofertas pelo pecado (Os 4:8). Por isso, como o povo, assim o sacerdote (Os 4:9): os líderes não eram melhores.'], src:'Dt 18:10-12; Os 4:7-19; Jr 2:27.'},
  assiria:{tipo:'hist', t:'Buscaram a Assíria', p:['Quando Efraim (Israel) e Judá viram que estavam doentes, correram à Assíria pedindo ajuda, mas o rei da Assíria não podia curá-los (Os 5:13; 2Rs 15:19-20; 16:7).','Deus diz: voltarei ao meu lugar até que reconheçam a culpa e busquem a minha face; na angústia, me buscarão de madrugada (Os 5:15). O afastamento de Deus tinha o objetivo de trazer o povo de volta.'], src:'2Rs 15:19-20; 16:7-9; Os 5; Jr 2:18.'}
 },
 endTitle:'Faltou o conhecimento', endText:'Oseias disse: ouçam a palavra do Senhor, israelitas, porque o Senhor tem uma acusação contra vocês: não há fidelidade, nem amor, nem conhecimento de Deus na terra; só mentira, roubo, adultério e violência. O meu povo está sendo destruído porque lhe falta o conhecimento; vocês, sacerdotes, rejeitaram o conhecimento, e eu os rejeito. O meu povo consulta um pedaço de madeira, e uma vara lhe dá respostas; um espírito de infidelidade os desviou. E como o povo, assim é o sacerdote. Quando Efraim viu a sua doença, correu à Assíria, mas o rei da Assíria não pôde curá-lo. Então Deus disse: voltarei ao meu lugar até que reconheçam a sua culpa e busquem a minha face; na angústia, eles me buscarão.',
 events:[['A contenda do Senhor','Os 4:1'],['Não há conhecimento de Deus','Os 4:1'],['Destruído por falta de conhecimento','Os 4:6'],['Consultam a madeira','Os 4:12'],['Efraim foi à Assíria','Os 5:13'],['Busquem a minha face','Os 5:15']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A vida eterna é esta: que te conheçam a ti só por único Deus verdadeiro.','Jo 17:3'],['Errais, não conhecendo as Escrituras, nem o poder de Deus.','Mt 22:29'],['Crescei na graça e conhecimento de nosso Senhor e Salvador, Jesus Cristo.','2Pe 3:18']]},
 promessa:{t:'Na angústia, o povo buscará a face de Deus', ref:'Os 5:15'},
 versiculo:{v:'O meu povo foi destruído, porque lhe faltou o conhecimento', ref:'Os 4:6'},
 conversa:['O que faltava em Israel? (Os 4:1)','Por que o povo foi destruído? (Os 4:6)','A quem Efraim foi pedir ajuda? (Os 5:13)'],
 read:'Leiam Oseias 4:1-6 e João 17:3. Perguntem: eu tenho crescido no conhecimento de Deus pela sua Palavra?',
 estudo:{
  leitura:'Deuteronômio 6:4-9; Oseias 4–5; Malaquias 2:5-7; João 17:1-3; 2 Pedro 3:17-18',
  interpretar:[
   {q:'O que significa "conhecimento de Deus" em Oseias?',
    ops:['Um relacionamento de fidelidade com Deus pela sua palavra','Saber de cor toda a lei de Moisés e a história dos reis de Israel','Entender os mistérios do futuro por meio dos sonhos e das visões'],
    com:'Não há verdade, nem benignidade, nem conhecimento de Deus na terra (Os 4:1).', refs:'Os 4:1-6; 6:6'},
   {q:'Por que os sacerdotes eram tão culpados?',
    com:'Porque rejeitaram o conhecimento e não ensinaram a lei, e o povo se perdeu com eles (Os 4:6-9).', refs:'Os 4:6-9'},
   {q:'O que Deus esperava ao se afastar do povo?',
    ops:['Que reconhecessem a culpa e buscassem a sua face','Que fizessem uma aliança com o rei da Assíria','Que ficassem calados até o fim do castigo'],
    com:'Até que se reconheçam culpados e busquem a minha face (Os 5:15).', refs:'Os 5:13-15'}
  ],
  comparar:{t:'conhecer a Deus', passagens:[
    {ref:'Os 4:6', t:'O meu povo foi destruído, porque lhe faltou o conhecimento.'},
    {ref:'Jr 9:24', t:'O que se gloriar glorie-se nisto: em me entender e me conhecer.'},
    {ref:'Jo 17:3', t:'A vida eterna é esta: que te conheçam.'}],
   q:'O que essas passagens mostram?',
   com:'Conhecer a Deus não é detalhe: é a própria vida.'},
  cristo:'Israel foi destruído por falta de conhecimento de Deus. Jesus veio para dar a conhecer o Pai: ninguém conhece o Pai senão o Filho, e aquele a quem o Filho o quiser revelar (Mt 11:27). Ele disse que a vida eterna é conhecer o único Deus verdadeiro e a Jesus Cristo (Jo 17:3). Ele é o verdadeiro sacerdote que ensina e leva o povo a Deus.',
  aplicar:['Separe um tempo diário para conhecer a Deus pela Bíblia.','Ore por pastores e professores, para que ensinem fielmente a Palavra.']
 }});

/* ===================== Os 6 ===================== */
CAPS.push({...REIS, id:'os-03', title:'Oseias 6: vinde, e tornemos para o Senhor', ref:'Os 6',
 scenes:[
  {place:'Ao terceiro dia', ref:'Os 6:1-3', bg:'campina', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'terceiro',x:300,y:240,label:'Ele nos levantará'}], beats:[
    {who:'Oseias', t:'Vinde, e tornemos para o Senhor, porque ele despedaçou e nos sarará, fez a ferida e a ligará. Depois de dois dias, nos dará a vida; ao terceiro dia, nos ressuscitará, e viveremos diante dele.', ref:'Os 6:1-2'},
    {game:'lacuna', w:'terceiro', ops:['quinto','sétimo']},
    {nar:'Conheçamos e prossigamos em conhecer ao Senhor; como a alva, será a sua saída; e ele a nós virá como a chuva.', ref:'Os 6:3'},
    {game:'texto', q:'O que o povo diz que Deus fará ao terceiro dia?', ops:['Os levantará para viverem diante dele','Os abandonará','Os levará ao Egito'], ref:'Os 6:2', tip:'Uma linguagem de ressurreição.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como o orvalho da madrugada', ref:'Os 6:4-5', bg:'campo', cue:'luto', flags:{gente:POVO.slice(0,2)},
   hot:[{n:'orvalho',x:300,y:240,label:'Um amor que evapora'}], beats:[
    {nar:'Que te farei, ó Efraim? Que te farei, ó Judá? Porque a vossa benignidade é como a nuvem da manhã e como o orvalho da madrugada, que cedo passa.', ref:'Os 6:4'},
    {game:'lacuna', w:'orvalho', ops:['rio','rocha']},
    {game:'texto', q:'Com o que Deus compara o amor do povo?', ops:['Com a nuvem da manhã e o orvalho que passa logo','Com uma rocha firme','Com um rio que nunca seca'], ref:'Os 6:4', tip:'Bonito, mas passageiro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Misericórdia quero', ref:'Os 6:6-11', bg:'templo', cue:'alianca', flags:{gente:[{...OSE, x:200}]},
   hot:[{n:'misericordia',x:300,y:240,label:'Jesus citou este verso'}], beats:[
    {who:'Oseias', t:'Porque eu quero a misericórdia e não o sacrifício; e o conhecimento de Deus, mais do que os holocaustos.', ref:'Os 6:6'},
    {game:'lacuna', w:'misericórdia', ops:['riqueza','guerra']},
    {nar:'Mas eles traspassaram o concerto, como Adão; eles se portaram aleivosamente contra mim.', ref:'Os 6:7'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Vinde, e tornemos para o Senhor','Ele fez a ferida e a ligará','Ao terceiro dia nos ressuscitará','Prossigamos em conhecer ao Senhor','A vossa benignidade é como o orvalho','Misericórdia quero, e não sacrifício'], ref:'Os 6', done:'O povo cantava que voltaria ao Senhor, mas o seu amor evaporava como orvalho. Deus pede algo mais profundo que rituais: misericórdia e conhecimento dele.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eu quero a misericórdia e não o sacrifício', ref:'Os 6:6'}
  ]}
 ],
 notes:{
  terceiro:{tipo:'teo', t:'Ele nos levantará', p:['Os 6:1-3 é um cântico de volta: Deus feriu, mas vai curar; depois de dois dias nos dará vida; ao terceiro dia nos levantará (Os 6:1-2). É a linguagem de uma nação morta que Deus faz reviver em pouco tempo.','Paulo diz que Cristo ressuscitou ao terceiro dia "segundo as Escrituras" (1Co 15:4), e muitos intérpretes viram aqui uma dessas Escrituras. "Prossigamos em conhecer ao Senhor" (Os 6:3): ele é certo como o amanhecer e a chuva.'], src:'Os 5:15 – 6:3; Lc 24:46; 1Co 15:3-4.'},
  orvalho:{tipo:'teo', t:'Um amor que evapora', p:['Deus responde com tristeza: o que farei com vocês? O amor de vocês é como a neblina da manhã e o orvalho que desaparece logo (Os 6:4). Palavras bonitas sem mudança real.','Por isso Deus os "cortou" pelos profetas, e o seu juízo sai como a luz (Os 6:5). O arrependimento verdadeiro é mais que um cântico.'], src:'Os 6:4-5; Mt 13:20-21; Tg 1:6-8.'},
  misericordia:{tipo:'teo', t:'Jesus citou este verso', p:['"Eu quero misericórdia e não sacrifício; conhecimento de Deus, mais que holocaustos" (Os 6:6). Os sacrifícios eram ordenados por Deus, mas sem amor e conhecimento dele eram vazios (1Sm 15:22).','Jesus citou este verso duas vezes: quando comeu com pecadores (Mt 9:13) e quando os discípulos colheram espigas no sábado (Mt 12:7). Israel, como Adão, quebrou a aliança (Os 6:7).'], src:'1Sm 15:22; Os 6:6-11; Mq 6:6-8; Mt 9:10-13; 12:1-8.'}
 },
 endTitle:'Misericórdia quero', endText:'O povo dizia: venham, voltemos para o Senhor; ele nos feriu, mas vai nos curar; ele nos machucou, mas vai cuidar das nossas feridas. Depois de dois dias, ele nos dará vida; no terceiro dia, nos levantará, e viveremos na sua presença. Vamos conhecer o Senhor, vamos insistir em conhecê-lo; ele aparecerá com certeza, como o amanhecer, e virá como a chuva. Mas Deus respondeu: o que farei com você, Efraim? O que farei com você, Judá? O amor de vocês é como a neblina da manhã, como o orvalho que logo desaparece. Eu quero misericórdia, e não sacrifícios; quero que me conheçam, mais do que holocaustos. Mas eles, como Adão, quebraram a aliança e foram infiéis a mim.',
 events:[['Vinde, tornemos para o Senhor','Os 6:1'],['Ao terceiro dia','Os 6:2'],['Prossigamos em conhecer','Os 6:3'],['Como o orvalho que passa','Os 6:4'],['Misericórdia quero','Os 6:6'],['Como Adão','Os 6:7']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ide, porém, e aprendei o que significa: Misericórdia quero e não sacrifício.','Mt 9:13'],['Ressuscitou ao terceiro dia, segundo as Escrituras.','1Co 15:4'],['Por um homem entrou o pecado no mundo.','Rm 5:12']]},
 promessa:{t:'O Senhor virá como a chuva e como o amanhecer', ref:'Os 6:3'},
 versiculo:{v:'Eu quero a misericórdia e não o sacrifício', ref:'Os 6:6'},
 conversa:['O que o povo dizia que aconteceria ao terceiro dia? (Os 6:2)','Com o que Deus comparou o amor do povo? (Os 6:4)','O que Deus quer mais que sacrifícios? (Os 6:6)'],
 read:'Leiam Oseias 6:1-6 e Mateus 9:10-13. Perguntem: o meu amor por Deus é firme ou passa como o orvalho?',
 estudo:{
  leitura:'1 Samuel 15:22; Oseias 6; Miqueias 6:6-8; Mateus 9:10-13; 12:1-8; 1 Coríntios 15:3-4',
  interpretar:[
   {q:'O que o povo prometia em Os 6:1-3?',
    ops:['Voltar ao Senhor e prosseguir em conhecê-lo','Pagar os dízimos atrasados e reformar o templo','Fugir para o Egito e ali recomeçar a vida'],
    com:'Vinde, e tornemos para o Senhor... Conheçamos e prossigamos em conhecer ao Senhor (Os 6:1,3).', refs:'Os 6:1-3'},
   {q:'Qual era o problema do amor do povo?',
    com:'Era passageiro como neblina e orvalho: bonito na hora, mas sem firmeza (Os 6:4).', refs:'Os 6:4-5'},
   {q:'Em que ocasiões Jesus citou Os 6:6?',
    ops:['Ao comer com pecadores e na discussão sobre o sábado','Ao purificar o templo e ao entrar em Jerusalém no jumento','Ao multiplicar os pães e ao andar sobre as águas do mar'],
    com:'Ide, porém, e aprendei o que significa: Misericórdia quero e não sacrifício (Mt 9:13; 12:7).', refs:'Mt 9:13; 12:7'}
  ],
  comparar:{t:'misericórdia e não sacrifício', passagens:[
    {ref:'1Sm 15:22', t:'O obedecer é melhor do que o sacrificar.'},
    {ref:'Os 6:6', t:'Eu quero a misericórdia e não o sacrifício.'},
    {ref:'Mt 9:13', t:'Misericórdia quero e não sacrifício.'}],
   q:'O que essas passagens mostram?',
   com:'Deus sempre quis o coração, não só o ritual, e Jesus mostrou isso na prática.'},
  cristo:'O povo cantou que Deus os levantaria ao terceiro dia, mas o seu amor evaporava. Jesus ressuscitou de verdade ao terceiro dia, segundo as Escrituras (1Co 15:4), e o seu amor nunca passa. Ele citou Oseias para defender os pecadores com quem comia: misericórdia quero e não sacrifício (Mt 9:13). Ele é a misericórdia de Deus em pessoa.',
  aplicar:['Peça a Deus um amor firme, que não passe como o orvalho.','Mostre misericórdia concreta a alguém que os "religiosos" desprezam.']
 }});

/* ===================== Os 7–8 ===================== */
CAPS.push({...REIS, id:'os-04', title:'Oseias 7–8: semearam vento e segarão tormenta', ref:'Os 7–8',
 scenes:[
  {place:'Bolo que não foi virado', ref:'Os 7', bg:'tendas', cue:'luto', flags:{gente:[{id:'efraim',nm:'Efraim',r:'laD',x:200}]},
   hot:[{n:'pomba',x:300,y:240,label:'Pomba enganada, sem entendimento'}], beats:[
    {nar:'Efraim é um bolo que não foi virado. Estranhos lhe comeram a força, e ele não o sabe. Porque Efraim é como uma pomba enganada, sem entendimento; chamam o Egito, vão para a Assíria.', ref:'Os 7:8-9,11'},
    {game:'lacuna', w:'pomba', ops:['águia','leão']},
    {game:'texto', q:'Com o que Efraim é comparado?', ops:['Com um bolo não virado e uma pomba tola','Com um leão forte','Com uma árvore frutífera'], ref:'Os 7:8,11', tip:'Meio cru, meio queimado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Semearam vento', ref:'Os 8:1-7', bg:'campo', cue:'luto', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'vento',x:300,y:240,label:'O bezerro de Samaria'}], beats:[
    {nar:'Eles fizeram reis, mas não por mim. Da sua prata e do seu ouro fizeram ídolos. O teu bezerro, ó Samaria, te rejeitou.', ref:'Os 8:4-5'},
    {who:'Oseias', t:'Porque semearam vento e segarão tormenta.', ref:'Os 8:7'},
    {game:'lacuna', w:'tormenta', ops:['trigo','flores']},
    {game:'texto', q:'O que colhe quem semeia vento?', ops:['Tormenta','Trigo','Nada'], ref:'Os 8:7', tip:'A colheita é maior que a semente.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Esqueceu Israel o seu Criador', ref:'Os 8:8-14', bg:'palacio', cue:'luto', flags:{gente:POVO.slice(1,4)},
   hot:[{n:'lei2',x:300,y:240,label:'Coisa estranha'}], beats:[
    {nar:'Escrevi-lhe as grandezas da minha lei, mas isso é para eles como coisa estranha. Porque esqueceu Israel o seu Criador e edificou palácios.', ref:'Os 8:12,14'},
    {game:'lacuna', w:'Criador', ops:['vizinho','rei']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Efraim é um bolo não virado','Como pomba enganada, sem entendimento','Fizeram reis, mas não por mim','O bezerro de Samaria','Semearam vento e segarão tormenta','Esqueceu Israel o seu Criador'], ref:'Os 7–8', done:'Israel oscilava entre o Egito e a Assíria, fazia reis e ídolos sem Deus e tratava a lei como coisa estranha. Quem semeia vento colhe tempestade.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Semearam vento e segarão tormenta', ref:'Os 8:7'}
  ]}
 ],
 notes:{
  pomba:{tipo:'hist', t:'Pomba enganada, sem entendimento', p:['Os últimos anos de Israel foram de golpes: quatro reis foram assassinados em pouco tempo (Os 7:7; 2Rs 15:8-30). Ninguém clamava a Deus (Os 7:7).','Efraim era como um bolo assado de um lado só: meio cru, meio queimado (Os 7:8). Envelhecia sem perceber, como quem tem cabelos brancos e não sabe (Os 7:9). Como uma pomba tola, voava ora para o Egito, ora para a Assíria, sem buscar o Senhor (Os 7:11).'], src:'2Rs 15:8-30; 17:4; Os 7.'},
  vento:{tipo:'teo', t:'O bezerro de Samaria', p:['Israel fez reis sem consultar a Deus e ídolos com o seu ouro, como os bezerros que Jeroboão pôs em Betel e Dã (Os 8:4-6; 1Rs 12:28-30).','"Semearam vento e colherão tempestade" (Os 8:7): o pecado parece pequeno na semeadura, mas a colheita é muito maior. Paulo diz: o que o homem semear, isso também ceifará (Gl 6:7-8).'], src:'1Rs 12:26-33; Os 8:1-7; Pv 22:8; Gl 6:7-8.'},
  lei2:{tipo:'teo', t:'Coisa estranha', p:['Deus tinha escrito para eles muitas coisas da sua lei, mas eles a tratavam como algo estrangeiro, que não lhes dizia respeito (Os 8:12).','Multiplicaram altares para pecar (Os 8:11) e esqueceram o Criador, construindo palácios e cidades fortes (Os 8:14). Esquecer Deus é o começo de toda ruína (Dt 8:11-14).'], src:'Dt 8:11-20; Os 8:8-14; Sl 119:16.'}
 },
 endTitle:'Vento e tempestade', endText:'Deus disse por Oseias: Efraim é como um bolo que não foi virado, cru de um lado e queimado do outro. Estrangeiros comeram a sua força, e ele não percebe; tem cabelos brancos e não sabe. Efraim é como uma pomba tola, sem juízo: ora chama o Egito, ora corre para a Assíria. Eles fizeram reis sem me consultar e fabricaram ídolos com a sua prata e o seu ouro. O seu bezerro de Samaria será despedaçado. Eles semearam vento e colherão tempestade. Eu escrevi para eles as grandes coisas da minha lei, mas eles as tratam como algo estranho. Israel esqueceu o seu Criador e construiu palácios.',
 events:[['Ninguém clama a mim','Os 7:7'],['Um bolo não virado','Os 7:8'],['Pomba enganada','Os 7:11'],['Reis, mas não por mim','Os 8:4'],['Semearam vento','Os 8:7'],['Esqueceu o seu Criador','Os 8:14']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Tudo o que o homem semear, isso também ceifará.','Gl 6:7'],['Ninguém pode servir a dois senhores.','Mt 6:24'],['Filhinhos, guardai-vos dos ídolos.','1Jo 5:21']]},
 promessa:{t:'Quem lembra do Criador não colhe tempestade', ref:'Os 8:14'},
 versiculo:{v:'Semearam vento e segarão tormenta', ref:'Os 8:7'},
 conversa:['Com o que Efraim é comparado? (Os 7:8,11)','O que colhe quem semeia vento? (Os 8:7)','O que Israel esqueceu? (Os 8:14)'],
 read:'Leiam Oseias 8:7 e Gálatas 6:7-9. Perguntem: o que eu estou semeando hoje?',
 estudo:{
  leitura:'1 Reis 12:26-33; 2 Reis 15:8-30; Oseias 7–8; Mateus 6:24; Gálatas 6:7-10',
  interpretar:[
   {q:'O que significa Efraim ser "um bolo não virado"?',
    ops:['Uma vida dividida, meio para Deus, meio para o mundo','Um povo pobre, sem lenha nem farinha para fazer o pão','Uma tribo escolhida, guardada por Deus para o final'],
    com:'Efraim é um bolo que não foi virado (Os 7:8).', refs:'Os 7:8-11'},
   {q:'O que "semear vento e colher tempestade" ensina?',
    com:'Que o pecado traz consequências muito maiores do que parecia na hora de semear (Os 8:7; Gl 6:7).', refs:'Os 8:7; Gl 6:7-8'},
   {q:'Como Israel tratava a lei de Deus?',
    ops:['Como coisa estranha, que não era com eles','Como um tesouro, que liam e copiavam','Como regra só para os sacerdotes'],
    com:'Escrevi-lhe as grandezas da minha lei, mas isso é para eles como coisa estranha (Os 8:12).', refs:'Os 8:12-14'}
  ],
  comparar:{t:'semear e colher', passagens:[
    {ref:'Os 8:7', t:'Semearam vento e segarão tormenta.'},
    {ref:'Os 10:12', t:'Semeai para vós em justiça, ceifai segundo a misericórdia.'},
    {ref:'Gl 6:8', t:'O que semeia no Espírito do Espírito ceifará a vida eterna.'}],
   q:'O que essas passagens mostram?',
   com:'O que semeamos determina o que colhemos, e quem semeia no Espírito colhe vida.'},
  cristo:'Israel semeou vento e colheu tempestade. Jesus acalmou a tempestade com uma palavra (Mc 4:39) e, na cruz, recebeu a tempestade do juízo que o nosso pecado semeou. Nele, podemos semear no Espírito e colher vida eterna (Gl 6:8). Ele não é um rei feito por homens, mas o Rei escolhido por Deus.',
  aplicar:['Identifique um "vento" que você tem semeado e substitua por algo bom.','Agradeça a Deus como Criador, lembrando-se dele no dia a dia.']
 }});

/* ===================== Os 9–10 ===================== */
CAPS.push({...REIS, id:'os-05', title:'Oseias 9–10: Israel, vide frondosa', ref:'Os 9–10',
 scenes:[
  {place:'Como uvas no deserto', ref:'Os 9', bg:'deserto', cue:'luto', flags:{gente:[{...OSE, x:200}]},
   hot:[{n:'uvas2',x:300,y:240,label:'O profeta é louco, diziam'}], beats:[
    {nar:'Achei a Israel como uvas no deserto; vi a vossos pais como a fruta temporã da figueira no seu princípio; mas eles foram para Baal-Peor e se apartaram para essa vergonha.', ref:'Os 9:10'},
    {game:'lacuna', w:'uvas', ops:['pedras','espinhos']},
    {game:'texto', q:'Como Deus encontrou Israel no começo?', ops:['Como uvas no deserto, uma alegria','Como espinhos','Como um inimigo'], ref:'Os 9:10', tip:'Uma surpresa boa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Vide frondosa', ref:'Os 10:1-8', bg:'campo', cue:'luto', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'vide2',x:300,y:240,label:'Mais fruto, mais altares'}], beats:[
    {nar:'Israel é uma vide frondosa; dá fruto para si mesmo; conforme a abundância do seu fruto, assim multiplicou os altares. O seu coração está dividido.', ref:'Os 10:1-2'},
    {game:'lacuna', w:'dividido', ops:['alegre','firme']},
    {nar:'E dirão aos montes: Cobri-nos! E aos outeiros: Caí sobre nós!', ref:'Os 10:8'},
    {game:'texto', q:'O que Israel fazia quanto mais prosperava?', ops:['Multiplicava altares aos ídolos','Dava mais aos pobres','Ia mais ao templo do Senhor'], ref:'Os 10:1', tip:'Coração dividido.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Lavrai o campo de lavoura', ref:'Os 10:9-15', bg:'campo', cue:'alianca', flags:{gente:[{id:'lavrador',nm:'Lavrador',r:'laC',x:200}]},
   hot:[{n:'lavrai',x:300,y:240,label:'É tempo de buscar ao Senhor'}], beats:[
    {who:'Oseias', t:'Semeai para vós em justiça, ceifai segundo a misericórdia, lavrai o campo de lavoura; porque é tempo de buscar ao Senhor, até que venha, e chova a justiça sobre vós.', ref:'Os 10:12'},
    {game:'lacuna', w:'justiça', ops:['vento','prata']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Achei Israel como uvas no deserto','Foram para Baal-Peor','Israel é uma vide frondosa','Multiplicou os altares','O seu coração está dividido','É tempo de buscar ao Senhor'], ref:'Os 9–10', done:'Deus achou Israel como uvas no deserto, mas o povo usou a prosperidade para multiplicar ídolos, com o coração dividido. Ainda assim, Deus chama: lavrai o campo, é tempo de buscar ao Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'É tempo de buscar ao Senhor, até que venha, e chova a justiça sobre vós', ref:'Os 10:12'}
  ]}
 ],
 notes:{
  uvas2:{tipo:'teo', t:'O profeta é louco, diziam', p:['Deus lembra com carinho o começo: achei Israel como uvas no deserto, como os primeiros figos da estação (Os 9:10). Mas em Baal-Peor, ainda no deserto, o povo já se entregou à idolatria (Nm 25:1-3).','O povo zombava do mensageiro: o profeta é um louco, o homem de espírito é um insensato (Os 9:7). Eles seriam espalhados entre as nações (Os 9:17).'], src:'Nm 25:1-9; Os 9; Jr 2:2-3.'},
  vide2:{tipo:'hist', t:'Mais fruto, mais altares', p:['Israel era uma videira que dava muito fruto, mas para si mesma (Os 10:1). Quanto mais prosperava, mais altares e colunas a ídolos levantava. O coração estava dividido (Os 10:2).','O juízo seria tão forte que diriam aos montes: cobri-nos! (Os 10:8). Jesus usou essas palavras a caminho da cruz (Lc 23:30), e o Apocalipse também (Ap 6:16).'], src:'Os 10:1-8; Lc 23:28-31; Ap 6:15-17.'},
  lavrai:{tipo:'teo', t:'É tempo de buscar ao Senhor', p:['No meio do juízo, um convite: semeiem justiça, colham amor fiel, arem a terra não cultivada, porque é tempo de buscar ao Senhor (Os 10:12). A terra dura do coração precisa ser arada (Jr 4:3).','A promessa é que Deus virá e fará chover justiça. Mas Israel tinha arado maldade e colhido injustiça, confiando nos guerreiros e não em Deus (Os 10:13).'], src:'Jr 4:3; Os 10:9-15; Is 55:6; Tg 3:18.'}
 },
 endTitle:'A vide frondosa', endText:'Deus disse: quando encontrei Israel, foi como achar uvas no deserto; vi os seus pais como os primeiros figos da figueira. Mas eles foram a Baal-Peor e se entregaram à vergonha. O povo dizia: o profeta é um tolo, o homem inspirado é um louco. Israel era uma videira cheia de folhas e frutos, mas dava fruto só para si; quanto mais prosperava, mais altares levantava aos ídolos, porque o seu coração estava dividido. Viria um juízo tão grande que diriam aos montes: cubram-nos! E às colinas: caiam sobre nós! Mas Deus ainda chamava: semeiem justiça e colham amor; arem a terra que não foi cultivada, porque é tempo de buscar o Senhor, até que ele venha e faça chover justiça sobre vocês.',
 events:[['Uvas no deserto','Os 9:10'],['Baal-Peor','Os 9:10'],['A vide frondosa','Os 10:1'],['Coração dividido','Os 10:2'],['Cobri-nos!','Os 10:8'],['Tempo de buscar ao Senhor','Os 10:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Então, começarão a dizer aos montes: Caí sobre nós; e aos outeiros: Cobri-nos.','Lc 23:30'],['O fruto da justiça semeia-se na paz.','Tg 3:18'],['Buscai primeiro o Reino de Deus.','Mt 6:33']]},
 promessa:{t:'Deus fará chover justiça sobre quem o busca', ref:'Os 10:12'},
 versiculo:{v:'É tempo de buscar ao Senhor, até que venha, e chova a justiça sobre vós', ref:'Os 10:12'},
 conversa:['Como Deus achou Israel no começo? (Os 9:10)','O que Israel fazia com a prosperidade? (Os 10:1)','De que é tempo, segundo Os 10:12?'],
 read:'Leiam Oseias 10:1-2,12 e Mateus 6:33. Perguntem: a prosperidade tem dividido o meu coração?',
 estudo:{
  leitura:'Números 25:1-9; Oseias 9–10; Jeremias 4:3-4; Lucas 23:26-31; Tiago 3:17-18',
  interpretar:[
   {q:'O que a imagem das "uvas no deserto" mostra?',
    ops:['A alegria de Deus ao encontrar Israel no começo','A tristeza de Deus por ver Israel passar sede no deserto','A pobreza da terra que Deus tinha dado a Israel'],
    com:'Achei a Israel como uvas no deserto (Os 9:10).', refs:'Os 9:10'},
   {q:'Qual era o problema da "vide frondosa"?',
    com:'Prosperava e dava fruto para si mesma, usando a riqueza para multiplicar ídolos, com o coração dividido (Os 10:1-2).', refs:'Os 10:1-2'},
   {q:'O que Deus pede em Os 10:12?',
    ops:['Semear justiça, arar o coração e buscar ao Senhor','Plantar trigo, guardar a colheita e vender ao Egito','Trazer mais bezerros e construir novos altares'],
    com:'Lavrai o campo de lavoura; porque é tempo de buscar ao Senhor (Os 10:12).', refs:'Os 10:12'}
  ],
  comparar:{t:'buscar ao Senhor', passagens:[
    {ref:'Os 10:12', t:'É tempo de buscar ao Senhor.'},
    {ref:'Is 55:6', t:'Buscai ao Senhor enquanto se pode achar.'},
    {ref:'Mt 6:33', t:'Buscai primeiro o Reino de Deus.'}],
   q:'O que essas passagens mostram?',
   com:'O chamado a buscar a Deus atravessa os profetas e se repete em Jesus.'},
  cristo:'Israel era uma videira que dava fruto para si mesma. Jesus é a videira verdadeira; quem permanece nele dá fruto para Deus (Jo 15:1-5). A caminho da cruz, ele citou Oseias 10:8 às mulheres de Jerusalém (Lc 23:30). E Deus fez "chover justiça" ao enviar Cristo, a nossa justiça (1Co 1:30).',
  aplicar:['Separe para Deus uma parte do que você tem prosperado.','Busque a Deus esta semana antes de buscar qualquer outra coisa.']
 }});

/* ===================== Os 11 ===================== */
CAPS.push({...REIS, id:'os-06', title:'Oseias 11: do Egito chamei o meu filho', ref:'Os 11',
 scenes:[
  {place:'Quando Israel era menino', ref:'Os 11:1-4', bg:'egito', cue:'alianca', flags:{gente:[{id:'menino',nm:'Menino',r:'laC',s:.7,b:false,x:200}]},
   hot:[{n:'menino2',x:300,y:240,label:'Ensinei a andar'}], beats:[
    {nar:'Quando Israel era menino, eu o amei; e do Egito chamei a meu filho. Todavia, eu ensinei a andar a Efraim; tomei-os pelos seus braços. Atraí-os com cordas humanas, com cordas de amor.', ref:'Os 11:1,3-4'},
    {game:'lacuna', w:'Egito', ops:['deserto','mar']},
    {game:'texto', q:'Como Deus diz que tratou Israel quando era menino?', ops:['Como um pai que ensina o filho a andar','Como um rei distante','Como um juiz severo'], ref:'Os 11:3', tip:'Cordas de amor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como te deixaria, ó Efraim?', ref:'Os 11:5-9', bg:'ceu', cue:'luto', flags:{gloria:true},
   hot:[{n:'coracao5',x:300,y:240,label:'O coração de Deus se comove'}], beats:[
    {who:'Oseias', t:'Como te deixaria, ó Efraim? Como te entregaria, ó Israel? Está comovido em mim o meu coração, as minhas compaixões, à uma, se acendem.', ref:'Os 11:8'},
    {game:'lacuna', w:'coração', ops:['muro','tesouro']},
    {nar:'Não executarei o furor da minha ira; porque eu sou Deus e não homem, o Santo no meio de ti.', ref:'Os 11:9'},
    {game:'texto', q:'Por que Deus não destruiria Efraim por completo?', ops:['Porque é Deus e não homem, e o seu coração se comoveu','Porque Efraim era inocente','Porque tinha medo'], ref:'Os 11:8-9', tip:'Compaixão divina.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como leão que ruge', ref:'Os 11:10-12', bg:'estrada', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'volta2',x:300,y:240,label:'Tremendo, como pássaros'}], beats:[
    {nar:'Andarão após o Senhor; ele bramará como leão; bramando ele, os filhos, tremendo, virão do ocidente. Tremendo, virão como um passarinho os do Egito, e como uma pomba os da terra da Assíria.', ref:'Os 11:10-11'},
    {game:'lacuna', w:'leão', ops:['cordeiro','vento']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Quando Israel era menino, eu o amei','Do Egito chamei a meu filho','Ensinei Efraim a andar','Cordas de amor','Como te deixaria, ó Efraim?','Eu sou Deus e não homem'], ref:'Os 11', done:'Oseias 11 mostra o coração de Deus como Pai: amou Israel desde o Egito, ensinou-o a andar, puxou-o com cordas de amor. Mesmo diante da rebeldia, o seu coração se comove, e ele não o abandona.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Quando Israel era menino, eu o amei; e do Egito chamei a meu filho', ref:'Os 11:1'}
  ]}
 ],
 notes:{
  menino2:{tipo:'teo', t:'Ensinei a andar', p:['Deus fala como um pai lembrando a infância do filho: amei Israel quando era menino e o chamei do Egito (Os 11:1; Êx 4:22). Ensinei-o a andar segurando pelos braços; puxei-o com cordas de amor; inclinei-me para lhe dar de comer (Os 11:3-4).','Mas quanto mais Deus chamava, mais eles se afastavam para os baalins (Os 11:2). Mateus aplica Os 11:1 a Jesus, que voltou do Egito: do Egito chamei o meu Filho (Mt 2:15).'], src:'Êx 4:22-23; Dt 1:31; Os 11:1-4; Mt 2:13-15.'},
  coracao5:{tipo:'teo', t:'O coração de Deus se comove', p:['Pela lógica do juízo, Israel deveria ser destruído como Admá e Zeboim, cidades vizinhas de Sodoma (Os 11:8; Dt 29:23). Mas Deus diz: como te deixaria? O meu coração se revolve dentro de mim (Os 11:8).','"Eu sou Deus e não homem, o Santo no meio de ti" (Os 11:9). A santidade de Deus aqui não é só a que julga, mas a que perdoa de um jeito que nenhum homem faria. É um dos textos mais emocionantes da Bíblia sobre o amor de Deus.'], src:'Dt 29:23; Os 11:5-9; Jr 31:20; Lc 15:20; Rm 5:8.'},
  volta2:{tipo:'teo', t:'Tremendo, como pássaros', p:['Deus rugiria como um leão, não para destruir, mas para chamar os filhos de volta (Os 11:10). Eles viriam tremendo, como passarinhos do Egito e pombas da Assíria, e Deus os faria habitar nas suas casas (Os 11:11).','O juízo não é a última palavra; o amor do Pai é. É o mesmo coração do pai da parábola, que corre para abraçar o filho que volta (Lc 15:20).'], src:'Os 11:10-12; Am 3:8; Lc 15:11-24.'}
 },
 endTitle:'O coração do Pai', endText:'Deus disse: quando Israel era menino, eu o amei, e do Egito chamei o meu filho. Mas quanto mais eu os chamava, mais eles se afastavam e ofereciam sacrifícios aos baalins. Fui eu que ensinei Efraim a andar, segurando-o pelos braços; mas eles não perceberam que era eu quem cuidava deles. Eu os puxei com laços de bondade, com cordas de amor; fui para eles como quem tira o jugo do pescoço e me inclinei para lhes dar comida. Como posso abandonar você, Efraim? Como posso entregar você, Israel? O meu coração se comove dentro de mim, e toda a minha compaixão se acende. Não agirei com a minha ira ardente, porque eu sou Deus, e não homem; sou o Santo no meio de você. Eles seguirão o Senhor, que rugirá como leão, e os seus filhos virão tremendo, como pássaros, e eu os farei morar nas suas casas.',
 events:[['Israel menino','Os 11:1'],['Do Egito chamei meu filho','Os 11:1'],['Ensinei a andar','Os 11:3'],['Cordas de amor','Os 11:4'],['Como te deixaria?','Os 11:8'],['Deus e não homem','Os 11:9']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Para que se cumprisse o que foi dito... Do Egito chamei o meu Filho.','Mt 2:15'],['Vendo-o seu pai, se moveu de íntima compaixão e, correndo, lançou-se-lhe ao pescoço.','Lc 15:20'],['Vede quão grande caridade nos tem concedido o Pai: que fôssemos chamados filhos de Deus.','1Jo 3:1']]},
 promessa:{t:'O coração de Deus não abandona os seus filhos', ref:'Os 11:8'},
 versiculo:{v:'Quando Israel era menino, eu o amei; e do Egito chamei a meu filho', ref:'Os 11:1'},
 conversa:['De onde Deus chamou o seu filho? (Os 11:1)','Como Deus puxou Israel? (Os 11:4)','Por que Deus não destruiu Efraim? (Os 11:8-9)'],
 read:'Leiam Oseias 11:1-9 e Lucas 15:11-24. Perguntem: como o coração de Deus como Pai me trata quando eu me afasto?',
 estudo:{
  leitura:'Êxodo 4:22-23; Deuteronômio 1:29-31; Oseias 11; Mateus 2:13-15; Lucas 15:11-24; 1 João 3:1',
  interpretar:[
   {q:'Que imagem Deus usa para a sua relação com Israel em Os 11?',
    ops:['Um pai que ama, ensina a andar e alimenta o filho','Um rei que castiga, manda e cobra tributo dos seus servos','Um oleiro que molda o barro e quebra o vaso que não serviu'],
    com:'Eu ensinei a andar a Efraim; tomei-os pelos seus braços (Os 11:3).', refs:'Os 11:1-4'},
   {q:'O que Os 11:8-9 revela sobre Deus?',
    com:'Que o seu coração se comove de compaixão e que, sendo Deus e não homem, ele não destrói o filho rebelde por completo (Os 11:8-9).', refs:'Os 11:8-9'},
   {q:'Como Mateus usa Os 11:1?',
    ops:['Aplica a Jesus, que voltou do Egito','Aplica a João Batista, que veio do deserto','Aplica à fuga dos discípulos da Galileia'],
    com:'Do Egito chamei o meu Filho (Mt 2:15).', refs:'Mt 2:13-15'}
  ],
  comparar:{t:'o coração do Pai', passagens:[
    {ref:'Os 11:8', t:'Está comovido em mim o meu coração.'},
    {ref:'Jr 31:20', t:'As minhas entranhas se comovem por ele.'},
    {ref:'Lc 15:20', t:'Se moveu de íntima compaixão e, correndo, lançou-se-lhe ao pescoço.'}],
   q:'O que essas passagens mostram?',
   com:'O Deus da Bíblia é um Pai cujo coração se comove pelos filhos rebeldes.'},
  cristo:'Deus chamou o seu filho Israel do Egito, mas Israel se afastou. Mateus diz que Os 11:1 se cumpre em Jesus, que também foi chamado do Egito (Mt 2:15). Jesus é o Filho fiel, que fez o que Israel não fez. E ele nos revelou o coração do Pai que corre para abraçar o filho que volta (Lc 15:20).',
  aplicar:['Agradeça a Deus por ser um Pai que ensina você a andar.','Se você se afastou, volte hoje: o coração do Pai se comove por você.']
 }});

/* ===================== Os 12–13 ===================== */
CAPS.push({...REIS, id:'os-07', title:'Oseias 12–13: ó morte, onde estão as tuas pragas?', ref:'Os 12–13',
 scenes:[
  {place:'Jacó em Betel', ref:'Os 12', bg:'betel', cue:'alianca', flags:{gente:[{...OSE, x:200}]},
   hot:[{n:'jaco3',x:300,y:240,label:'Lutou com o anjo e chorou'}], beats:[
    {nar:'No ventre, pegou do calcanhar de seu irmão e, no seu vigor, lutou com Deus. Lutou com o anjo e prevaleceu; chorou e lhe pediu graça; em Betel o achou.', ref:'Os 12:3-4'},
    {game:'lacuna', w:'Betel', ops:['Egito','Sodoma']},
    {who:'Oseias', t:'Converte-te, pois, a teu Deus; guarda a beneficência e o juízo e em teu Deus espera sempre.', ref:'Os 12:6'},
    {game:'texto', q:'Que antepassado Oseias lembra em Os 12?', ops:['Jacó, que lutou com o anjo e chorou pedindo graça','Abraão','Moisés'], ref:'Os 12:3-4', tip:'Em Betel o achou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como a palha e a fumaça', ref:'Os 13:1-8', bg:'deserto', cue:'luto', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'esqueceram',x:300,y:240,label:'Saciados, esqueceram'}], beats:[
    {nar:'Eu te conheci no deserto, em terra muito seca. Depois, eles se fartaram; e, estando fartos, ensoberbeceu-se o seu coração; por isso, se esqueceram de mim.', ref:'Os 13:5-6'},
    {game:'lacuna', w:'fartos', ops:['famintos','tristes']},
    {game:'texto', q:'O que aconteceu quando o povo ficou farto?', ops:['O coração se encheu de orgulho e esqueceram Deus','Agradeceram mais','Deram tudo aos pobres'], ref:'Os 13:6', tip:'O perigo da abundância.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ó morte, onde estão as tuas pragas?', ref:'Os 13:9-16', bg:'luto', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'morte',x:300,y:240,label:'Eu os remirei'}], beats:[
    {who:'Oseias', t:'Eu os remirei da violência do inferno e os resgatarei da morte; onde estão, ó morte, as tuas pragas? Onde está, ó inferno, a tua perdição?', ref:'Os 13:14'},
    {game:'lacuna', w:'morte', ops:['guerra','fome']},
    {nar:'A tua ruína, ó Israel, vem de ti, mas em mim está o teu socorro.', ref:'Os 13:9'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Jacó pegou o calcanhar do irmão','Lutou com o anjo e chorou','Converte-te e espera sempre em Deus','Eu te conheci no deserto','Fartos, esqueceram-se de mim','Ó morte, onde estão as tuas pragas?'], ref:'Os 12–13', done:'Oseias lembra Jacó, que lutou e chorou pedindo graça, e chama Israel a voltar. O povo, farto, esqueceu Deus e caminhava para a morte. Mas Deus promete vencer a própria morte: onde está, ó morte, o teu aguilhão?'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Onde estão, ó morte, as tuas pragas? Onde está, ó inferno, a tua perdição?', ref:'Os 13:14'}
  ]}
 ],
 notes:{
  jaco3:{tipo:'teo', t:'Lutou com o anjo e chorou', p:['Oseias lembra a história de Jacó, o pai da nação: desde o ventre segurou o calcanhar de Esaú; adulto, lutou com Deus em Peniel e, chorando, pediu a bênção; e em Betel Deus o encontrou (Os 12:3-4; Gn 25:26; 28:10-19; 32:24-30).','Israel herdou o lado enganador de Jacó: balanças falsas e confiança na riqueza (Os 12:7-8). O chamado é voltar como Jacó voltou: converte-te, guarda o amor e a justiça e espera sempre em Deus (Os 12:6).'], src:'Gn 25:26; 28:10-22; 32:22-32; Os 12.'},
  esqueceram:{tipo:'teo', t:'Saciados, esqueceram', p:['Deus cuidou de Israel no deserto, numa terra seca. Mas quando o povo se fartou, o coração ficou orgulhoso e eles o esqueceram (Os 13:5-6). Moisés tinha avisado exatamente isso (Dt 8:10-14).','Por causa da idolatria, Israel passaria como a neblina, o orvalho, a palha levada pelo vento e a fumaça da chaminé (Os 13:3). Deus seria para eles como leão e urso (Os 13:7-8).'], src:'Dt 8:10-20; 32:15; Os 13:1-8; Pv 30:8-9.'},
  morte:{tipo:'teo', t:'Eu os remirei', p:['"A tua ruína vem de ti, mas em mim está o teu socorro" (Os 13:9). No meio de um capítulo de juízo, surge uma promessa impressionante: eu os resgatarei da sepultura, os remirei da morte (Os 13:14).','Deus desafia a morte: onde estão as tuas pragas, ó morte? Paulo cita este verso ao celebrar a ressurreição de Cristo: onde está, ó morte, o teu aguilhão? Graças a Deus, que nos dá a vitória por Jesus Cristo (1Co 15:55-57).'], src:'Is 25:8; Os 13:9-16; 1Co 15:54-57; Hb 2:14-15.'}
 },
 endTitle:'Onde está, ó morte?', endText:'Oseias lembrou Jacó, o pai do povo: ainda no ventre, ele segurou o calcanhar do irmão; adulto, lutou com Deus, chorou e pediu a bênção, e Deus o encontrou em Betel. Por isso, volte para o seu Deus, pratique o amor e a justiça e espere sempre no seu Deus. Mas Israel usava balanças desonestas e confiava na sua riqueza. Deus disse: eu cuidei de vocês no deserto, numa terra seca; mas, depois que se fartaram, ficaram orgulhosos e se esqueceram de mim. A sua destruição vem de você mesmo, Israel; mas em mim está a sua ajuda. Eu os resgatarei do poder da sepultura e os livrarei da morte. Onde estão, ó morte, as suas pragas? Onde está, ó sepultura, a sua destruição?',
 events:[['O calcanhar do irmão','Os 12:3'],['Lutou com o anjo e chorou','Os 12:4'],['Espera sempre em Deus','Os 12:6'],['Fartos, esqueceram','Os 13:6'],['Em mim está o teu socorro','Os 13:9'],['Ó morte, onde estão as tuas pragas?','Os 13:14']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Onde está, ó morte, o teu aguilhão? Onde está, ó inferno, a tua vitória?','1Co 15:55'],['Graças a Deus, que nos dá a vitória por nosso Senhor Jesus Cristo.','1Co 15:57'],['Para que, pela morte, aniquilasse o que tinha o império da morte.','Hb 2:14']]},
 promessa:{t:'Deus resgatará o seu povo da morte', ref:'Os 13:14'},
 versiculo:{v:'Onde estão, ó morte, as tuas pragas? Onde está, ó inferno, a tua perdição?', ref:'Os 13:14'},
 conversa:['O que Jacó fez quando lutou com o anjo? (Os 12:4)','O que aconteceu quando o povo ficou farto? (Os 13:6)','O que Deus desafia em Os 13:14?'],
 read:'Leiam Oseias 13:4-6,14 e 1 Coríntios 15:54-57. Perguntem: a abundância tem me feito esquecer Deus?',
 estudo:{
  leitura:'Gênesis 32:22-32; Deuteronômio 8:10-20; Oseias 12–13; 1 Coríntios 15:50-58; Hebreus 2:14-15',
  interpretar:[
   {q:'Por que Oseias lembra Jacó?',
    ops:['Para chamar Israel a voltar a Deus como Jacó fez, chorando e pedindo graça','Para mostrar que Jacó foi pior que Israel e nunca se arrependeu do que fez ao irmão','Para lembrar que as doze tribos receberam terras diferentes depois da sua morte'],
    com:'Chorou e lhe pediu graça... Converte-te, pois, a teu Deus (Os 12:4,6).', refs:'Os 12:2-6'},
   {q:'Qual é o perigo descrito em Os 13:6?',
    com:'Ficar satisfeito e orgulhoso na abundância e esquecer Deus (Os 13:6; Dt 8:10-14).', refs:'Os 13:4-6'},
   {q:'Como Paulo usa Os 13:14?',
    ops:['Para celebrar a vitória de Cristo sobre a morte na ressurreição','Para dizer que a morte ainda vence, mesmo depois da ressurreição de Cristo','Para ensinar que só Israel, e não a igreja, vai ressuscitar no último dia'],
    com:'Onde está, ó morte, o teu aguilhão? (1Co 15:55).', refs:'Os 13:14; 1Co 15:54-57'}
  ],
  comparar:{t:'a morte vencida', passagens:[
    {ref:'Is 25:8', t:'Aniquilará a morte para sempre.'},
    {ref:'Os 13:14', t:'Onde estão, ó morte, as tuas pragas?'},
    {ref:'1Co 15:55', t:'Onde está, ó morte, o teu aguilhão?'}],
   q:'O que essas passagens mostram?',
   com:'Os profetas anunciaram, e Cristo cumpriu, a vitória sobre a morte.'},
  cristo:'No meio do juízo, Deus prometeu: eu os resgatarei da morte; onde estão, ó morte, as tuas pragas? Jesus cumpriu essa promessa: pela sua morte destruiu o poder da morte (Hb 2:14) e ressuscitou. Paulo cita Oseias para celebrar: graças a Deus, que nos dá a vitória por nosso Senhor Jesus Cristo (1Co 15:55-57).',
  aplicar:['Agradeça a Deus por algo que você tem, para não esquecê-lo na abundância.','Leia 1 Coríntios 15:55-57 e celebre a vitória de Cristo sobre a morte.']
 }});

/* ===================== Os 14 ===================== */
CAPS.push({...REIS, id:'os-08', title:'Oseias 14: converte-te, ó Israel', ref:'Os 14',
 scenes:[
  {place:'Tomai convosco palavras', ref:'Os 14:1-3', bg:'templo', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'palavras',x:300,y:240,label:'Uma oração ensinada'}], beats:[
    {who:'Oseias', t:'Converte-te, ó Israel, ao Senhor, teu Deus; porque pelos teus pecados tens caído. Tomai convosco palavras e convertei-vos ao Senhor; dizei-lhe: Tira toda a iniquidade e aceita o que é bom.', ref:'Os 14:1-2'},
    {game:'lacuna', w:'palavras', ops:['armas','ouro']},
    {nar:'Não nos salvará a Assíria; e às obras das nossas mãos não diremos mais: Tu és o nosso Deus; porque por ti o órfão alcançará misericórdia.', ref:'Os 14:3'},
    {game:'texto', q:'O que o povo devia levar ao voltar para Deus?', ops:['Palavras de arrependimento','Sacrifícios caros','Presentes para a Assíria'], ref:'Os 14:2', tip:'Deus ensina até a oração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Eu sararei a sua perversão', ref:'Os 14:4-7', bg:'campina', cue:'alianca', flags:{gloria:true, gente:POVO.slice(1,3)},
   hot:[{n:'orvalho2',x:300,y:240,label:'Como o orvalho para Israel'}], beats:[
    {who:'Oseias', t:'Eu sararei a sua perversão, eu voluntariamente os amarei; porque a minha ira se apartou deles. Eu serei para Israel como orvalho; ele florescerá como o lírio.', ref:'Os 14:4-5'},
    {game:'lacuna', w:'lírio', ops:['espinho','cardo']},
    {game:'texto', q:'O que Deus promete fazer com a perversão do povo?', ops:['Curá-la e amá-los de graça','Castigar para sempre','Ignorar'], ref:'Os 14:4', tip:'Amor voluntário.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os caminhos do Senhor são retos', ref:'Os 14:8-9', bg:'campo', cue:'alianca', flags:{gente:[{...OSE, x:200}]},
   hot:[{n:'cipreste',x:300,y:240,label:'De mim é achado o teu fruto'}], beats:[
    {nar:'Eu sou como a faia verde; de mim é achado o teu fruto. Quem é sábio, para que entenda estas coisas? Porque os caminhos do Senhor são retos, e os justos andarão neles.', ref:'Os 14:8-9'},
    {game:'lacuna', w:'fruto', ops:['fogo','vento']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Converte-te, ó Israel, ao Senhor','Tomai convosco palavras','Não nos salvará a Assíria','Eu sararei a sua perversão','Serei para Israel como orvalho','Os caminhos do Senhor são retos'], ref:'Os 14', done:'Oseias termina com um convite e até com a oração pronta: voltem com palavras. Deus promete curar, amar de graça e ser como orvalho que faz o povo florescer. Todo fruto vem dele.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eu sararei a sua perversão, eu voluntariamente os amarei', ref:'Os 14:4'}
  ]}
 ],
 notes:{
  palavras:{tipo:'teo', t:'Uma oração ensinada', p:['O livro termina com um convite: volta, Israel, ao Senhor teu Deus (Os 14:1). Deus até ensina o que dizer: tira toda a iniquidade, recebe-nos com bondade, e ofereceremos o fruto dos nossos lábios (Os 14:2). Hebreus fala do "fruto dos lábios" como sacrifício de louvor (Hb 13:15).','O arrependimento inclui renunciar às falsas seguranças: a Assíria não nos salvará, nem os nossos cavalos, nem os ídolos (Os 14:3). E termina na graça: em ti o órfão encontra misericórdia.'], src:'Os 14:1-3; Lc 15:18-19; Hb 13:15; 1Jo 1:9.'},
  orvalho2:{tipo:'teo', t:'Como o orvalho para Israel', p:['A resposta de Deus é cheia de graça: curarei a sua infidelidade, os amarei de livre vontade, porque a minha ira se afastou (Os 14:4).','Antes, o amor do povo era como orvalho que passa (Os 6:4). Agora Deus mesmo será o orvalho: Israel florescerá como o lírio, terá raízes como o Líbano e perfume como o vinho do Líbano (Os 14:5-7).'], src:'Os 6:4; 14:4-7; Sl 133:3; Rm 5:8.'},
  cipreste:{tipo:'teo', t:'De mim é achado o teu fruto', p:['Deus se compara a uma árvore sempre verde: de mim vem o teu fruto (Os 14:8). Efraim não precisaria mais de ídolos.','O livro termina com um conselho de sabedoria: quem é sábio entenda isto; os caminhos do Senhor são retos, os justos andam neles, mas os rebeldes tropeçam (Os 14:9; Sl 1).'], src:'Sl 1; Os 14:8-9; Jo 15:4-5.'}
 },
 endTitle:'Converte-te', endText:'O livro de Oseias termina com um convite: volte, Israel, para o Senhor, o seu Deus, porque os seus pecados o derrubaram. Levem com vocês palavras e voltem para o Senhor; digam a ele: perdoa toda a nossa maldade e recebe-nos com bondade, e nós te ofereceremos o louvor dos nossos lábios. A Assíria não nos salvará; não diremos mais "nossos deuses" ao que as nossas mãos fizeram, porque em ti o órfão encontra misericórdia. E Deus responde: eu curarei a infidelidade deles e os amarei de todo o coração, porque a minha ira se afastou. Serei como o orvalho para Israel; ele florescerá como o lírio e terá raízes firmes como os cedros do Líbano. De mim vem o seu fruto. Quem é sábio entenda: os caminhos do Senhor são retos, e os justos andam neles.',
 events:[['Converte-te, ó Israel','Os 14:1'],['Tomai convosco palavras','Os 14:2'],['A Assíria não nos salvará','Os 14:3'],['Eu sararei a sua perversão','Os 14:4'],['Como o orvalho','Os 14:5'],['De mim é achado o teu fruto','Os 14:8']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ofereçamos sempre, por ele, a Deus sacrifício de louvor, isto é, o fruto dos lábios.','Hb 13:15'],['Sem mim nada podeis fazer.','Jo 15:5'],['Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar.','1Jo 1:9']]},
 promessa:{t:'Deus cura a infidelidade e ama de graça', ref:'Os 14:4'},
 versiculo:{v:'Eu sararei a sua perversão, eu voluntariamente os amarei', ref:'Os 14:4'},
 conversa:['O que o povo devia levar ao voltar? (Os 14:2)','O que Deus promete curar? (Os 14:4)','De onde vem o fruto de Israel? (Os 14:8)'],
 read:'Leiam Oseias 14:1-4 e 1 João 1:9. Perguntem: que "palavras" de arrependimento eu preciso levar a Deus hoje?',
 estudo:{
  leitura:'Oseias 6:4; 14; Lucas 15:17-24; João 15:1-8; Hebreus 13:15; 1 João 1:8-9',
  interpretar:[
   {q:'Por que Deus ensina ao povo o que dizer?',
    ops:['Porque quer facilitar a volta, dando até as palavras do arrependimento','Porque só ouve orações que sigam exatamente as palavras que estão na lei','Porque o povo não sabia falar bem depois de tantos anos no exílio'],
    com:'Tomai convosco palavras e convertei-vos ao Senhor; dizei-lhe: Tira toda a iniquidade (Os 14:2).', refs:'Os 14:1-3'},
   {q:'Como Deus responde ao povo que volta?',
    com:'Promete curar, amar de livre vontade, afastar a ira e fazer o povo florescer como lírio (Os 14:4-7).', refs:'Os 14:4-7'},
   {q:'O que significa "de mim é achado o teu fruto"?',
    ops:['Que todo fruto bom vem de Deus, não dos ídolos','Que o povo devia trazer mais frutos ao altar','Que as árvores de Israel eram as melhores da terra'],
    com:'Eu sou como a faia verde; de mim é achado o teu fruto (Os 14:8).', refs:'Os 14:8'}
  ],
  comparar:{t:'voltar ao Pai', passagens:[
    {ref:'Os 14:2', t:'Tomai convosco palavras e convertei-vos ao Senhor.'},
    {ref:'Lc 15:18', t:'Levantar-me-ei, e irei ter com meu pai, e dir-lhe-ei: Pai, pequei.'},
    {ref:'1Jo 1:9', t:'Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar.'}],
   q:'O que essas passagens mostram?',
   com:'Voltar a Deus com palavras honestas sempre encontra o seu perdão.'},
  cristo:'Oseias termina com Deus prometendo curar a infidelidade do povo e amá-lo de graça. Em Jesus vemos esse amor: ele veio para os doentes, não para os sãos (Mt 9:12). Ele é a videira de onde vem o nosso fruto (Jo 15:5), e por ele oferecemos a Deus o fruto dos lábios, o louvor (Hb 13:15).',
  aplicar:['Use Oseias 14:2 como oração de arrependimento esta semana.','Agradeça porque todo fruto bom na sua vida vem de Deus.']
 }});

})();
