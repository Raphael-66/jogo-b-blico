/* Neemias capítulo por capítulo, lote 2: a Palavra lida, a confissão, a aliança e as últimas reformas (Ne 7 – 13). */
window.CAPS = window.CAPS || [];
(function(){
const RET = {era:'retorno', eraName:'O retorno e a espera'};
const NEE = {id:'neemias', nm:'Neemias', r:'laC'}, ESD = {id:'esdras', nm:'Esdras', k:'old', r:'laA'};
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judeu',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',r:'laA',x:230},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:290}];
const LEV = [{id:'levita',nm:'Levita',r:'laA',x:120},{id:'levita',nm:'Levita',r:'laA',x:280}];

/* ===================== Ne 7 ===================== */
CAPS.push({...RET, id:'ne-06', title:'Neemias 7: os que voltaram', ref:'Ne 7',
 scenes:[
  {place:'Homem fiel e temente a Deus', ref:'Ne 7:1-3', bg:'portas', cue:'alianca', flags:{aberto:true, gente:[{...NEE, x:160},{id:'hananias',nm:'Hananias',k:'old',r:'laA',x:240}]},
   hot:[{n:'fiel',x:300,y:240,label:'Guardas nas portas'}], beats:[
    {nar:'Depois que o muro foi edificado e levantei as portas, dei a meu irmão Hanani e a Hananias, maioral da fortaleza, o cargo sobre Jerusalém; porque era homem fiel e temente a Deus, mais do que muitos.', ref:'Ne 7:1-2'},
    {game:'lacuna', w:'fiel', ops:['rico','forte']},
    {nar:'Disse-lhes: não se abram as portas de Jerusalém até que o sol aqueça; e ponham guardas dos moradores, cada um na sua guarda e cada um diante da sua casa.', ref:'Ne 7:3'},
    {game:'texto', q:'Por que Neemias escolheu Hananias?', ops:['Era fiel e temia a Deus mais do que muitos','Era parente do rei','Era o mais rico'], ref:'Ne 7:2', tip:'Caráter antes de cargo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Uma cidade grande e vazia', ref:'Ne 7:4-5', bg:'campo', cue:'sonho', flags:{gente:[{...NEE, x:200}]},
   hot:[{n:'vazia',x:300,y:240,label:'Deus pôs no coração'}], beats:[
    {nar:'E era a cidade larga de espaço e grande, porém pouco povo havia dentro dela; e ainda as casas não estavam edificadas.', ref:'Ne 7:4'},
    {nar:'Então, o meu Deus me pôs no coração que ajuntasse os nobres, os magistrados e o povo, para registrá-los por genealogias; e achei o livro da genealogia dos que subiram primeiro.', ref:'Ne 7:5'},
    {game:'lacuna', w:'coração', ops:['caminho','muro']},
    {game:'texto', q:'Quem deu a Neemias a ideia de registrar o povo?', ops:['Deus pôs isso no seu coração','O rei da Pérsia','Sambalate'], ref:'Ne 7:5', tip:'Neemias via a mão de Deus até nas ideias.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ofertas para a obra', ref:'Ne 7:6-73', bg:'templo', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'registro',x:300,y:240,label:'A mesma lista de Esdras 2'}], beats:[
    {nar:'Estes são os filhos da província que subiram do cativeiro e voltaram para Jerusalém e para Judá, cada um para a sua cidade. Toda esta congregação junta foi de quarenta e duas mil trezentas e sessenta pessoas.', ref:'Ne 7:6,66'},
    {game:'lacuna', w:'cativeiro', ops:['deserto','Egito']},
    {nar:'Alguns dos chefes dos pais deram para a obra; o governador deu para o tesouro ouro e bacias e vestes sacerdotais, e o resto do povo deu também. E habitaram os sacerdotes, os levitas e todo o Israel nas suas cidades.', ref:'Ne 7:70-73'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['O muro é acabado','As portas são levantadas','Hananias recebe o cargo','Guardas diante das casas','Deus põe no coração o registro','O livro da genealogia é achado'], ref:'Ne 7', done:'Muro sem povo não é cidade. Neemias pôs gente fiel nas portas e buscou as raízes do povo que Deus trouxera de volta.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Porque era homem fiel e temente a Deus, mais do que muitos', ref:'Ne 7:2'}
  ]}
 ],
 notes:{
  fiel:{tipo:'teo', t:'Guardas nas portas', p:['Com o muro pronto, Neemias organizou a defesa: porteiros, cantores e levitas nos seus postos (Ne 7:1). Para governar a cidade, escolheu Hananias pelo caráter: fiel e temente a Deus (Ne 7:2).','As portas só abririam com o sol alto, e cada morador vigiava diante da sua casa (Ne 7:3), como no capítulo 3, quando cada um construiu diante da sua casa.'], src:'Ne 3:28-30; 7:1-3; 1Tm 3:1-10; Lc 16:10.'},
  vazia:{tipo:'hist', t:'Deus pôs no coração', p:['Jerusalém tinha muro, mas pouca gente e casas em ruínas (Ne 7:4). Uma cidade vazia era fácil de atacar e não cumpria o seu papel de centro do povo.','Neemias atribuiu a Deus até a ideia de recensear o povo (Ne 7:5; compare 2:12). O resultado aparece no capítulo 11, quando um em cada dez se muda para Jerusalém.'], src:'Ne 2:12; 7:4-5; 11:1-2.'},
  registro:{tipo:'teo', t:'A mesma lista de Esdras 2', p:['A lista de Neemias 7 repete quase igual a de Esdras 2, com pequenas diferenças de números, normais em cópias antigas e em registros feitos em momentos diferentes.','Repetir a lista mostra que a identidade do povo vinha da história com Deus: eram os que ele trouxera do cativeiro. Os nomes registrados lembram o livro da vida (Fp 4:3; Ap 21:27).'], src:'Ed 2; Ne 7:6-73; Fp 4:3; Ap 21:27.'}
 },
 endTitle:'Muro e povo', endText:'Com o muro pronto e as portas no lugar, Neemias pôs Hanani e Hananias à frente de Jerusalém, porque Hananias era fiel e temia a Deus mais do que muitos. As portas só abririam com o sol alto, e cada morador vigiaria diante da sua casa. A cidade era grande, mas tinha pouca gente. Deus pôs no coração de Neemias reunir o povo e registrar as famílias. Ele achou a lista dos que tinham voltado primeiro: 42.360 pessoas. Os líderes e o povo deram ofertas para a obra, e todos foram morar nas suas cidades.',
 events:[['O muro e as portas','Ne 7:1'],['Homem fiel e temente a Deus','Ne 7:2'],['Até que o sol aqueça','Ne 7:3'],['Pouco povo na cidade','Ne 7:4'],['Deus pôs no coração','Ne 7:5'],['As ofertas para a obra','Ne 7:70']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Quem é fiel no mínimo também é fiel no muito.','Lc 16:10'],['Cujos nomes estão no livro da vida.','Fp 4:3'],['Achado fiel cada um.','1Co 4:2']]},
 promessa:{t:'Deus põe no coração o que devemos fazer', ref:'Ne 7:5'},
 versiculo:{v:'Porque era homem fiel e temente a Deus, mais do que muitos', ref:'Ne 7:2'},
 conversa:['Por que Neemias escolheu Hananias? (Ne 7:2)','Como estava a cidade depois do muro? (Ne 7:4)','Quem pôs no coração de Neemias registrar o povo? (Ne 7:5)'],
 read:'Leiam Neemias 7:1-5 e Lucas 16:10. Perguntem: as pessoas podem confiar em mim nas pequenas coisas?',
 estudo:{
  leitura:'Esdras 2; Neemias 7; 11:1-2; Lucas 16:10-12; 1 Coríntios 4:1-2; Filipenses 4:3',
  interpretar:[
   {q:'Que qualidade Neemias buscava num líder?',
    ops:['Fidelidade e temor de Deus','Riqueza e fama na cidade','Idade e força para a guerra'],
    com:'Era homem fiel e temente a Deus, mais do que muitos (Ne 7:2).', refs:'Ne 7:2'},
   {q:'Por que uma cidade com muro e sem povo era um problema?',
    com:'Porque não se defendia nem vivia como centro do povo de Deus; faltavam moradores e casas (Ne 7:4).', refs:'Ne 7:4; 11:1-2'},
   {q:'O que a lista repetida ensina?',
    ops:['Que a identidade do povo vinha de Deus tê-los trazido do cativeiro','Que só os que estavam naquela lista poderiam ser salvos por Deus','Que o povo gostava de contar quantas famílias tinham ficado ricas'],
    com:'Estes são os filhos da província que subiram do cativeiro (Ne 7:6).', refs:'Ne 7:6; Ed 2:1'}
  ],
  comparar:{t:'nomes registrados', passagens:[
    {ref:'Ne 7:5', t:'Achei o livro da genealogia dos que subiram primeiro.'},
    {ref:'Lc 10:20', t:'Alegrai-vos, antes, por estar o vosso nome escrito nos céus.'},
    {ref:'Ap 21:27', t:'Somente os que estão inscritos no livro da vida do Cordeiro.'}],
   q:'O que essas passagens mostram?',
   com:'Os que voltaram tinham os nomes registrados; os que pertencem a Jesus têm o nome escrito no céu.'},
  cristo:'Neemias buscou pessoas fiéis para guardar a cidade e registrou o nome de cada família que Deus trouxe de volta. Jesus é o fiel por excelência (Hb 3:2) e o Bom Pastor que chama as suas ovelhas pelo nome (Jo 10:3). Os nomes dos seus estão escritos no livro da vida do Cordeiro (Ap 21:27).',
  aplicar:['Seja fiel numa tarefa pequena esta semana, como se fosse para Deus.','Agradeça a Deus porque o seu nome está escrito no céu, se você pertence a Jesus.']
 }});

/* ===================== Ne 8 ===================== */
CAPS.push({...RET, id:'ne-07', title:'Neemias 8: a alegria do Senhor é a vossa força', ref:'Ne 8',
 scenes:[
  {place:'Diante da porta das Águas', ref:'Ne 8:1-6', bg:'portas', cue:'alianca', flags:{aberto:true, gente:[{...ESD, x:200},...POVO.slice(0,2)]},
   hot:[{n:'pulpito',x:300,y:240,label:'Um púlpito de madeira'}], beats:[
    {nar:'Todo o povo se ajuntou como um só homem na praça diante da porta das Águas; e disseram a Esdras, o escriba, que trouxesse o livro da Lei de Moisés.', ref:'Ne 8:1'},
    {game:'lacuna', w:'livro', ops:['ouro','rei']},
    {nar:'Esdras leu desde a alva até ao meio-dia, e os ouvidos de todo o povo estavam atentos ao livro da Lei. Quando abriu o livro, todo o povo se pôs em pé.', ref:'Ne 8:3,5'},
    {game:'texto', q:'Quem pediu que o livro fosse lido?', ops:['O próprio povo','O rei da Pérsia','Ninguém; foi obrigatório'], ref:'Ne 8:1', tip:'Tinham fome da Palavra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Explicando o sentido', ref:'Ne 8:7-12', bg:'portas', cue:'alianca', flags:{aberto:true, gente:LEV.concat([{id:'povo',nm:'Judeu',k:'woman',r:'laE',x:200,ex:'chora'}])},
   hot:[{n:'sentido',x:300,y:240,label:'Ler e fazer entender'}], beats:[
    {nar:'E leram no livro, na Lei de Deus, e declarando e explicando o sentido, faziam que, lendo, se entendesse.', ref:'Ne 8:8'},
    {game:'lacuna', w:'entendesse', ops:['esquecesse','cantasse']},
    {nar:'Todo o povo chorava, ouvindo as palavras da Lei. E Neemias, Esdras e os levitas disseram:', ref:'Ne 8:9'},
    {who:'Neemias', t:'Ide, comei as gorduras, e bebei as doçuras, e enviai porções aos que não têm nada preparado para si; porque este dia é consagrado ao nosso Senhor; portanto, não vos entristeçais, porque a alegria do Senhor é a vossa força.', ref:'Ne 8:10'},
    {game:'texto', q:'O que os levitas faziam junto com a leitura?', ops:['Explicavam o sentido para que o povo entendesse','Tocavam trombetas','Recolhiam ofertas'], ref:'Ne 8:7-8', tip:'Ler e entender.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Cabanas nos terraços', ref:'Ne 8:13-18', bg:'tendas', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'cabanas',x:300,y:240,label:'Desde os dias de Josué'}], beats:[
    {nar:'No segundo dia, acharam escrito na Lei que os filhos de Israel habitassem em cabanas na festa do sétimo mês. Então, o povo saiu e fez cabanas, cada um no seu terraço, nos seus pátios e nas praças.', ref:'Ne 8:14-16'},
    {nar:'Porque nunca fizeram assim os filhos de Israel, desde os dias de Josué, filho de Num, até àquele dia; e houve mui grande alegria.', ref:'Ne 8:17'},
    {game:'lacuna', w:'alegria', ops:['tristeza','guerra']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['O povo se ajunta como um só homem','Pedem a Esdras o livro','Leitura da alva ao meio-dia','Os levitas explicam o sentido','O povo chora','A alegria do Senhor é a vossa força'], ref:'Ne 8', done:'A Palavra lida e entendida levou ao choro e depois à alegria: Deus perdoa, e o povo celebra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não vos entristeçais, porque a alegria do Senhor é a vossa força', ref:'Ne 8:10'}
  ]}
 ],
 notes:{
  pulpito:{tipo:'hist', t:'Um púlpito de madeira', p:['No primeiro dia do sétimo mês, dia da Festa das Trombetas (Lv 23:24), homens, mulheres e todos os que podiam entender se reuniram (Ne 8:2). Esdras ficou num púlpito de madeira feito para isso, com treze líderes ao lado (Ne 8:4).','Quando ele abriu o livro, o povo se levantou; quando bendisse ao Senhor, responderam "Amém, amém!", levantando as mãos e depois se prostrando (Ne 8:5-6).'], src:'Lv 23:23-25; Dt 31:10-13; Ne 8:1-6.'},
  sentido:{tipo:'teo', t:'Ler e fazer entender', p:['Muitos, depois do exílio, falavam aramaico e não entendiam bem o hebraico. Os levitas explicavam o sentido, talvez traduzindo e comentando (Ne 8:7-8). É um modelo de pregação: ler e explicar.','O povo chorou ao ver quanto tinha se afastado da Lei (Ne 8:9). Mas aquele era um dia santo de festa, e a alegria do Senhor seria a força deles (Ne 8:10). Repartir comida com os pobres fazia parte da alegria.'], src:'Ne 8:7-12; Lc 24:27,32; At 8:30-35; 2Tm 4:2.'},
  cabanas:{tipo:'teo', t:'Desde os dias de Josué', p:['Lendo a Lei, descobriram a Festa dos Tabernáculos: morar sete dias em cabanas, lembrando o deserto (Lv 23:39-43). Fizeram cabanas de ramos de oliveira, murta e palmeira (Ne 8:15).','A festa já tinha sido celebrada antes (Ed 3:4), mas nunca com todo o povo assim, desde Josué (Ne 8:17). A leitura continuou cada dia, do primeiro ao último (Ne 8:18).'], src:'Lv 23:39-43; Ed 3:4; Ne 8:13-18; Jo 7:37-39.'}
 },
 endTitle:'A alegria do Senhor', endText:'Todo o povo se reuniu como um só homem e pediu a Esdras que trouxesse o livro da Lei. Esdras leu desde o amanhecer até o meio-dia, e todos ouviam com atenção. Os levitas explicavam o sentido para que todos entendessem. O povo chorou ao ouvir a Lei, mas Neemias disse: não fiquem tristes; comam, bebam e mandem porções a quem não tem; este dia é santo, e a alegria do Senhor é a vossa força. No dia seguinte, descobriram na Lei a Festa dos Tabernáculos, fizeram cabanas por toda a cidade, e houve muita alegria.',
 events:[['Como um só homem','Ne 8:1'],['Da alva ao meio-dia','Ne 8:3'],['Explicando o sentido','Ne 8:8'],['O povo chora','Ne 8:9'],['A alegria do Senhor','Ne 8:10'],['Cabanas nos terraços','Ne 8:16']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Começando por Moisés e por todos os profetas, explicava-lhes o que dele se achava em todas as Escrituras.','Lc 24:27'],['Entendes tu o que lês?','At 8:30'],['Alegrai-vos sempre no Senhor.','Fp 4:4']]},
 promessa:{t:'A alegria do Senhor é a vossa força', ref:'Ne 8:10'},
 versiculo:{v:'Não vos entristeçais, porque a alegria do Senhor é a vossa força', ref:'Ne 8:10'},
 conversa:['O que o povo pediu a Esdras? (Ne 8:1)','O que os levitas faziam? (Ne 8:8)','O que Neemias disse quando o povo chorou? (Ne 8:10)'],
 read:'Leiam Neemias 8:1-10 e Lucas 24:27,32. Perguntem: como posso entender melhor a Bíblia que leio?',
 estudo:{
  leitura:'Levítico 23:23-43; Deuteronômio 31:10-13; Neemias 8; Lucas 24:13-32; Atos 8:26-35; Filipenses 4:4',
  interpretar:[
   {q:'Que atitude o povo teve diante da Palavra?',
    ops:['Pediram a leitura, ouviram atentos por horas e se levantaram','Pediram que Esdras lesse só os trechos mais curtos e fáceis','Ouviram por alguns minutos e voltaram para o trabalho'],
    com:'Os ouvidos de todo o povo estavam atentos ao livro da Lei (Ne 8:3).', refs:'Ne 8:1-6'},
   {q:'Por que "explicar o sentido" era necessário?',
    com:'Para que o povo, que talvez não entendesse bem o hebraico, compreendesse e obedecesse a Palavra (Ne 8:7-8).', refs:'Ne 8:7-8'},
   {q:'Por que Neemias mandou o povo parar de chorar?',
    ops:['Era um dia santo de festa, e a alegria do Senhor seria a força deles','O choro atrapalhava a leitura, e ninguém conseguia ouvir direito a voz de Esdras','O povo não tinha pecado em nada, e por isso não havia motivo para tristeza'],
    com:'Este dia é consagrado ao nosso Senhor... a alegria do Senhor é a vossa força (Ne 8:10).', refs:'Ne 8:9-12'}
  ],
  comparar:{t:'a Palavra explicada', passagens:[
    {ref:'Ne 8:8', t:'Declarando e explicando o sentido, faziam que, lendo, se entendesse.'},
    {ref:'Lc 24:32', t:'Porventura, não ardia em nós o nosso coração quando... nos abria as Escrituras?'},
    {ref:'At 8:35', t:'Começando nesta Escritura, lhe anunciou a Jesus.'}],
   q:'O que essas passagens mostram?',
   com:'Ler e explicar as Escrituras é como Deus aquece o coração e mostra Jesus.'},
  cristo:'Os levitas abriram o sentido da Lei, e o povo chorou e depois se alegrou. No caminho de Emaús, Jesus fez o mesmo: começando por Moisés, explicou o que as Escrituras diziam dele, e o coração dos discípulos ardia (Lc 24:27,32). A alegria do Senhor vem do perdão que ele conquistou: alegrai-vos sempre no Senhor (Fp 4:4).',
  aplicar:['Leia um trecho da Bíblia com alguém e conversem sobre o sentido.','Mande uma "porção" (comida, ajuda, presente) a alguém que precisa, como parte da sua alegria.']
 }});

/* ===================== Ne 9 ===================== */
CAPS.push({...RET, id:'ne-08', title:'Neemias 9: a grande oração de confissão', ref:'Ne 9',
 scenes:[
  {place:'Um quarto do dia', ref:'Ne 9:1-5', bg:'luto', cue:'luto', flags:{gente:POVO.map(p => ({...p, ex:'chora'}))},
   hot:[{n:'jejum',x:300,y:240,label:'Ler e confessar'}], beats:[
    {nar:'No dia vinte e quatro deste mês, ajuntaram-se os filhos de Israel com jejum, com sacos e com terra sobre si. Puseram-se em pé e confessaram os seus pecados e as iniquidades de seus pais.', ref:'Ne 9:1-2'},
    {game:'lacuna', w:'confessaram', ops:['esconderam','venderam']},
    {nar:'E leram no livro da Lei do Senhor, seu Deus, uma quarta parte do dia; e, na outra quarta parte, fizeram confissão e adoraram ao Senhor, seu Deus.', ref:'Ne 9:3'},
    {game:'texto', q:'Como o povo dividiu o dia?', ops:['Uma parte lendo a Lei, outra confessando e adorando','Só festejando','Só trabalhando'], ref:'Ne 9:3', tip:'A Palavra levou à confissão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Tu só és Senhor', ref:'Ne 9:6-25', bg:'deserto', cue:'alianca', flags:{gente:LEV},
   hot:[{n:'historia',x:300,y:240,label:'A Bíblia numa oração'}], beats:[
    {who:'Os levitas', t:'Tu só és Senhor; tu fizeste o céu, o céu dos céus e todo o seu exército, a terra e tudo quanto nela há.', ref:'Ne 9:6'},
    {game:'lacuna', w:'céu', ops:['ouro','muro']},
    {who:'Os levitas', t:'Quarenta anos os sustentaste no deserto; falta nenhuma tiveram; as suas vestes se não envelheceram, e os seus pés se não incharam.', ref:'Ne 9:21'},
    {game:'texto', q:'O que a oração dos levitas relembra?', ops:['Toda a história de Deus com Israel, da criação à terra','Só o exílio','Só a vida de Neemias'], ref:'Ne 9:6-31', tip:'Criação, Abraão, Egito, Sinai, deserto.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Deus perdoador', ref:'Ne 9:16-38', bg:'templo', cue:'alianca', flags:{gente:LEV.concat([{id:'povo',nm:'Judeu',r:'laC',x:200}])},
   hot:[{n:'perdoador',x:300,y:240,label:'Hoje somos servos'}], beats:[
    {who:'Os levitas', t:'Porém tu, ó Deus perdoador, clemente e misericordioso, tardio em irar-te e grande em beneficência, tu os não desamparaste.', ref:'Ne 9:17'},
    {game:'lacuna', w:'perdoador', ops:['distante','cansado']},
    {nar:'Os levitas confessaram que o povo, uma geração após outra, se rebelara, e que Deus os entregara aos inimigos e os livrara muitas vezes. E terminaram: e, com tudo isto, fizemos um firme concerto e o escrevemos.', ref:'Ne 9:26-28,38'},
    {game:'ordem', prompt:'Ponha em ordem os momentos que a oração relembra.', items:['Tu fizeste o céu e a terra','Escolheste Abrão','Viste a aflição no Egito','Desceste ao Sinai','Quarenta anos no deserto','Entraram e possuíram a terra'], ref:'Ne 9:6-25', done:'A oração conta toda a história: o povo falhou de novo e de novo, mas Deus nunca deixou de ser perdoador e misericordioso.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Tu, ó Deus perdoador, clemente e misericordioso, tardio em irar-te e grande em beneficência', ref:'Ne 9:17'}
  ]}
 ],
 notes:{
  jejum:{tipo:'hist', t:'Ler e confessar', p:['Duas semanas depois da festa alegre, veio um dia de jejum e confissão (Ne 9:1). A ordem é importante: primeiro a alegria do perdão (Ne 8), depois a confissão profunda (Ne 9).','Separaram-se dos estrangeiros, não por desprezo, mas para assumir os próprios pecados diante de Deus (Ne 9:2). Ouviram a Palavra por umas três horas e confessaram por outras três (Ne 9:3).'], src:'Ne 9:1-5; Ed 9–10; Dn 9:3-19.'},
  historia:{tipo:'teo', t:'A Bíblia numa oração', p:['A oração de Neemias 9 é a mais longa da Bíblia e resume o Antigo Testamento: criação (9:6), Abraão e a aliança (9:7-8), Egito e o mar (9:9-11), coluna de nuvem e fogo (9:12), Sinai (9:13-14), maná e água da rocha (9:15), deserto (9:16-21), a terra (9:22-25).','Cada etapa mostra o contraste: Deus fiel, o povo rebelde. No deserto, mesmo com o bezerro de ouro, Deus não tirou a nuvem nem o maná (Ne 9:18-20).'], src:'Gn 1; 12; 15; Êx 14; 16; 19; 32; Nm 14; Ne 9:6-25; At 7.'},
  perdoador:{tipo:'teo', t:'Hoje somos servos', p:['A frase "Deus perdoador, clemente e misericordioso, tardio em irar-te" vem de Êxodo 34:6, quando Deus revelou o seu nome a Moisés depois do bezerro de ouro. É repetida em Salmo 103:8 e Jonas 4:2.','Mesmo livres para voltar, ainda eram servos de reis estrangeiros na própria terra (Ne 9:36-37). Por isso fizeram um firme concerto por escrito (Ne 9:38): a resposta à graça é compromisso.'], src:'Êx 34:6-7; Sl 103:8-14; Jn 4:2; Ne 9:16-38.'}
 },
 endTitle:'Deus perdoador', endText:'No dia 24 do mesmo mês, o povo se reuniu em jejum, vestido de saco e com terra na cabeça. Passaram três horas lendo a Lei e outras três confessando os pecados e adorando a Deus. Os levitas fizeram uma longa oração que contava toda a história: Deus criou o céu e a terra, escolheu Abraão, tirou Israel do Egito, deu a Lei no Sinai e sustentou o povo quarenta anos no deserto sem que lhes faltasse nada. O povo se rebelou muitas vezes, mas Deus era perdoador, clemente e misericordioso e não os abandonou. No fim, fizeram uma aliança por escrito.',
 events:[['Jejum, saco e terra','Ne 9:1'],['Ler e confessar','Ne 9:3'],['Tu só és Senhor','Ne 9:6'],['Deus perdoador','Ne 9:17'],['Quarenta anos sustentados','Ne 9:21'],['Um firme concerto','Ne 9:38']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar.','1Jo 1:9'],['Se formos infiéis, ele permanece fiel.','2Tm 2:13'],['Benigno e misericordioso, longânimo e grande em beneficência.','Jl 2:13']]},
 promessa:{t:'Deus perdoador não desampara o seu povo', ref:'Ne 9:17,31'},
 versiculo:{v:'Tu, ó Deus perdoador, clemente e misericordioso, tardio em irar-te e grande em beneficência', ref:'Ne 9:17'},
 conversa:['Como o povo dividiu o tempo? (Ne 9:3)','O que faltou ao povo no deserto? (Ne 9:21)','Como os levitas descreveram Deus? (Ne 9:17)'],
 read:'Leiam Neemias 9:16-21 e 2 Timóteo 2:13. Perguntem: em que momentos Deus foi fiel comigo mesmo quando eu falhei?',
 estudo:{
  leitura:'Êxodo 34:6-7; Neemias 9; Salmo 103; Salmo 106; Atos 7:2-53; 2 Timóteo 2:13; 1 João 1:9',
  interpretar:[
   {q:'Por que a confissão veio depois da festa?',
    ops:['Primeiro conheceram a alegria do Senhor, depois confessaram com profundidade','Primeiro precisavam terminar o muro, e só depois teriam tempo de orar','Neemias se esqueceu de marcar a data certa do dia da Expiação'],
    com:'O dia de festa (Ne 8) e depois o dia de jejum e confissão (Ne 9:1-3).', refs:'Ne 8:9-12; 9:1-3'},
   {q:'Que contraste aparece em toda a oração?',
    com:'Deus sempre fiel e generoso, o povo sempre rebelde; e, mesmo assim, Deus não os desampara (Ne 9:16-31).', refs:'Ne 9:16-31'},
   {q:'De onde vem a descrição "Deus perdoador, clemente e misericordioso"?',
    ops:['Do nome que Deus revelou a Moisés em Êxodo 34','Do cântico que Davi compôs no dia em que levou a arca','De uma oração que Esdras aprendeu na Babilônia'],
    com:'Senhor, Deus misericordioso e piedoso, tardio em irar-se e grande em beneficência (Êx 34:6; Ne 9:17).', refs:'Êx 34:6; Ne 9:17'}
  ],
  comparar:{t:'o nome de Deus', passagens:[
    {ref:'Êx 34:6', t:'Senhor, Senhor, Deus misericordioso e piedoso, tardio em irar-se.'},
    {ref:'Ne 9:17', t:'Tu, ó Deus perdoador, clemente e misericordioso.'},
    {ref:'Jn 4:2', t:'Sabia que és Deus piedoso e misericordioso, longânimo e grande em benignidade.'}],
   q:'O que essas passagens mostram?',
   com:'O caráter que Deus revelou a Moisés é repetido em toda a Bíblia: ele é perdoador.'},
  cristo:'A oração conta a história de um povo que falhou sempre, e de um Deus que nunca desistiu. Essa história chega ao seu ponto mais alto em Jesus: nele vemos o Deus perdoador, clemente e misericordioso feito homem (Jo 1:14,18). Quando somos infiéis, ele permanece fiel (2Tm 2:13), e na cruz ele pagou o perdão de todas as nossas rebeldias.',
  aplicar:['Escreva uma "oração de história": as vezes em que Deus foi fiel com você.','Confesse a Deus um pecado específico, confiando que ele é perdoador.']
 }});

/* ===================== Ne 10–12 ===================== */
CAPS.push({...RET, id:'ne-09', title:'Neemias 10–12: a aliança firmada e a dedicação do muro', ref:'Ne 10–12',
 scenes:[
  {place:'Não desampararemos a casa', ref:'Ne 10', bg:'templo', cue:'alianca', flags:{gente:[{...NEE, x:150},{id:'sacerdote',nm:'Sacerdote',k:'old',r:'laA',x:210},{id:'povo',nm:'Judeu',r:'laC',x:270}]},
   hot:[{n:'alianca2',x:300,y:240,label:'Promessas concretas'}], beats:[
    {nar:'Os líderes selaram o concerto, e o resto do povo se ajuntou com eles e entrou em juramento de que andariam na Lei de Deus, guardariam o sábado e trariam os dízimos e as primícias.', ref:'Ne 10:1,28-37'},
    {who:'O povo', t:'Assim, não desampararemos a Casa do nosso Deus.', ref:'Ne 10:39'},
    {game:'lacuna', w:'desampararemos', ops:['venderemos','fecharemos']},
    {game:'texto', q:'Como terminou o compromisso do povo?', ops:['Não desampararemos a Casa do nosso Deus','Voltaremos à Pérsia','Construiremos outro muro'], ref:'Ne 10:39', tip:'O coração da aliança.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um em cada dez', ref:'Ne 11', bg:'portas', cue:'campo', flags:{aberto:true, gente:POVO.slice(0,3)},
   hot:[{n:'sortes',x:300,y:240,label:'Voluntários para a cidade'}], beats:[
    {nar:'O resto do povo lançou sortes, para tomar um de dez que habitasse em Jerusalém, a cidade santa, e as nove partes nas outras cidades.', ref:'Ne 11:1'},
    {nar:'E o povo bendisse a todos os homens que voluntariamente se ofereciam para habitar em Jerusalém.', ref:'Ne 11:2'},
    {game:'lacuna', w:'voluntariamente', ops:['à força','por dinheiro']},
    {game:'texto', q:'Por que o povo abençoou os que foram morar em Jerusalém?', ops:['Porque se ofereceram de boa vontade para a cidade ficar viva e protegida','Porque eram ricos','Porque eram sacerdotes'], ref:'Ne 11:1-2', tip:'Morar ali tinha custo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Dois coros sobre o muro', ref:'Ne 12:27-47', bg:'portas', cue:'alianca', flags:{gloria:true, gente:LEV.concat([{id:'cantor',nm:'Cantor',r:'laC',x:200}])},
   hot:[{n:'coros',x:300,y:240,label:'Ouvida até de longe'}], beats:[
    {nar:'Na dedicação dos muros, buscaram os levitas para celebrarem com alegria, com louvores, cânticos, címbalos, alaúdes e harpas. Neemias pôs dois grandes coros sobre o muro, que andaram em direções opostas e se encontraram na Casa de Deus.', ref:'Ne 12:27,31,38-40'},
    {nar:'E ofereceram, no mesmo dia, grandes sacrifícios e se alegraram, porque Deus os alegrara com grande alegria; e a alegria de Jerusalém se ouviu até de longe.', ref:'Ne 12:43'},
    {game:'lacuna', w:'longe', ops:['perto','dentro']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['O concerto é selado','Promessa: sábado, dízimos, casa de Deus','Sortes: um em cada dez','Voluntários para Jerusalém','Dois coros sobem no muro','A alegria se ouve de longe'], ref:'Ne 10–12', done:'O povo prometeu não desamparar a casa de Deus, encheu a cidade e dedicou o muro com cânticos: a alegria de Jerusalém foi ouvida de longe.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Assim, não desampararemos a Casa do nosso Deus', ref:'Ne 10:39'}
  ]}
 ],
 notes:{
  alianca2:{tipo:'teo', t:'Promessas concretas', p:['O compromisso de Neemias 10 não é vago: não dar os filhos em casamento a povos idólatras, não comprar nem vender no sábado, descansar a terra no sétimo ano, perdoar dívidas, pagar a taxa do templo, trazer lenha, primícias e dízimos (Ne 10:30-39).','Tudo gira em torno de uma promessa: não desampararemos a Casa do nosso Deus (Ne 10:39). No capítulo 13, veremos quanto custou cumprir.'], src:'Êx 23:10-12; 30:11-16; Lv 27:30; Dt 7:3-4; Ne 10.'},
  sortes:{tipo:'hist', t:'Voluntários para a cidade', p:['Jerusalém ainda era perigosa e pobre; morar no campo era mais seguro e lucrativo. Os líderes já moravam lá, e o resto lançou sortes: um em cada dez famílias se mudaria (Ne 11:1).','Alguns se ofereceram sem sorteio, e o povo os abençoou (Ne 11:2). O capítulo lista as famílias de Judá, Benjamim, sacerdotes, levitas e porteiros que encheram a cidade (Ne 11:3-36).'], src:'Ne 7:4; 11; 12:1-26.'},
  coros:{tipo:'teo', t:'Ouvida até de longe', p:['Dois coros subiram no muro perto da porta do Vale. Um, com Esdras à frente, foi para a direita; o outro, com Neemias, para a esquerda. Deram a volta e se encontraram no templo (Ne 12:31-40).','O muro, que Tobias dissera que uma raposa derrubaria (Ne 4:3), agora sustentava multidões em louvor. A alegria foi tanta que se ouviu de longe (Ne 12:43), como no alicerce do templo (Ed 3:13).'], src:'Ed 3:13; Ne 4:3; 12:27-47; Sl 48:12-14.'}
 },
 endTitle:'A alegria ouvida de longe', endText:'Depois da confissão, os líderes e o povo fizeram uma aliança por escrito: andar na Lei de Deus, guardar o sábado, trazer os dízimos e as primícias, e não abandonar a casa de Deus. Como Jerusalém tinha pouca gente, lançaram sortes para que uma em cada dez famílias fosse morar lá, e o povo abençoou os que se ofereceram de boa vontade. Na dedicação do muro, Neemias pôs dois grandes coros sobre o muro, que andaram em direções opostas e se encontraram no templo. Deus os alegrou tanto que a alegria de Jerusalém foi ouvida de longe.',
 events:[['O concerto selado','Ne 10:1'],['Não desampararemos a casa','Ne 10:39'],['Um em cada dez','Ne 11:1'],['Os voluntários abençoados','Ne 11:2'],['Dois coros no muro','Ne 12:31'],['A alegria ouvida de longe','Ne 12:43']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não deixando a nossa congregação, como é costume de alguns.','Hb 10:25'],['Deus ama ao que dá com alegria.','2Co 9:7'],['Vós sois a luz do mundo; não se pode esconder uma cidade edificada sobre um monte.','Mt 5:14']]},
 promessa:{t:'Deus enche o seu povo de grande alegria', ref:'Ne 12:43'},
 versiculo:{v:'Assim, não desampararemos a Casa do nosso Deus', ref:'Ne 10:39'},
 conversa:['O que o povo prometeu? (Ne 10:39)','Como escolheram quem moraria em Jerusalém? (Ne 11:1)','Como foi a dedicação do muro? (Ne 12:31,43)'],
 read:'Leiam Neemias 10:39 e 12:43, e Hebreus 10:24-25. Perguntem: estou cuidando da "casa de Deus", a igreja?',
 estudo:{
  leitura:'Neemias 10–12; Esdras 3:10-13; Salmo 48; 2 Coríntios 9:6-8; Hebreus 10:23-25; Mateus 5:14-16',
  interpretar:[
   {q:'Qual era o centro da aliança de Neemias 10?',
    ops:['Não desamparar a Casa de Deus, com promessas concretas','Não voltar a morar na Babilônia, sob pena de morte','Não deixar que outro povo entrasse na cidade'],
    com:'Assim, não desampararemos a Casa do nosso Deus (Ne 10:39).', refs:'Ne 10:28-39'},
   {q:'Por que ir morar em Jerusalém era um sacrifício?',
    com:'A cidade era perigosa e pobre; deixar o campo custava segurança e sustento. Por isso os voluntários foram abençoados (Ne 11:1-2).', refs:'Ne 7:4; 11:1-2'},
   {q:'O que os dois coros sobre o muro mostravam?',
    ops:['Que o muro era obra de Deus e motivo de louvor','Que o muro era tão largo quanto os da Babilônia','Que os levitas queriam vigiar a cidade do alto'],
    com:'Deus os alegrara com grande alegria; e a alegria de Jerusalém se ouviu até de longe (Ne 12:43).', refs:'Ne 12:31-43'}
  ],
  comparar:{t:'a alegria ouvida', passagens:[
    {ref:'Ed 3:13', t:'As vozes se ouviam de muito longe.'},
    {ref:'Ne 12:43', t:'A alegria de Jerusalém se ouviu até de longe.'},
    {ref:'Lc 2:10', t:'Eis aqui vos trago novas de grande alegria, que será para todo o povo.'}],
   q:'O que essas passagens mostram?',
   com:'A alegria do povo de Deus é para ser ouvida de longe, até chegar a todos os povos.'},
  cristo:'O povo prometeu não abandonar a casa de Deus e dedicou o muro com cânticos que se ouviram de longe. A grande alegria anunciada aos pastores, "que será para todo o povo" (Lc 2:10), veio com Jesus, a verdadeira casa de Deus entre nós. Ele nunca nos desampara (Hb 13:5), e a sua igreja é a cidade sobre o monte que não se pode esconder (Mt 5:14).',
  aplicar:['Faça um compromisso concreto com a sua igreja (presença, serviço ou oferta).','Cante um louvor bem alto hoje, como os coros de Neemias.']
 }});

/* ===================== Ne 13 ===================== */
CAPS.push({...RET, id:'ne-10', title:'Neemias 13: Neemias e as últimas reformas', ref:'Ne 13',
 scenes:[
  {place:'Os móveis de Tobias', ref:'Ne 13:4-14', bg:'templo', cue:'luto', flags:{gente:[{...NEE, x:160},{id:'tobias',nm:'Tobias',r:'laB',x:240}]},
   hot:[{n:'camara',x:300,y:240,label:'Um quarto no templo'}], beats:[
    {nar:'Enquanto Neemias estava com o rei, o sacerdote Eliasibe preparou para Tobias uma câmara grande nos pátios da Casa de Deus, onde antes se guardavam as ofertas.', ref:'Ne 13:4-6'},
    {nar:'Isso muito me desagradou; de sorte que lancei todos os móveis da casa de Tobias fora da câmara. E mandei purificar as câmaras e tornei a trazer ali os utensílios da Casa de Deus.', ref:'Ne 13:8-9'},
    {game:'lacuna', w:'móveis', ops:['livros','ídolos']},
    {game:'texto', q:'O que Neemias encontrou ao voltar a Jerusalém?', ops:['Tobias, o inimigo, morando numa câmara do templo','O templo destruído','Tudo em perfeita ordem'], ref:'Ne 13:4-7', tip:'O inimigo de fora estava dentro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'As portas fechadas no sábado', ref:'Ne 13:15-22', bg:'portas', cue:'alianca', flags:{noite:true, gente:[{...NEE, x:160},{id:'mercador',nm:'Mercador',r:'laD',x:240}]},
   hot:[{n:'sabado',x:300,y:240,label:'Mercadores fora do muro'}], beats:[
    {nar:'Naqueles dias, vi em Judá os que pisavam lagares ao sábado e traziam cargas, e os de Tiro que vendiam peixe e toda mercadoria no sábado em Jerusalém.', ref:'Ne 13:15-16'},
    {nar:'Quando as portas de Jerusalém já começavam a fazer sombra antes do sábado, mandei que as portas se fechassem e que não as abrissem até passado o sábado.', ref:'Ne 13:19'},
    {game:'lacuna', w:'sábado', ops:['inverno','meio-dia']},
    {game:'texto', q:'O que Neemias fez para proteger o sábado?', ops:['Fechou as portas da cidade do pôr do sol até o fim do sábado','Proibiu as festas','Expulsou os sacerdotes'], ref:'Ne 13:19', tip:'O muro serviu também para isso.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Lembra-te de mim para bem', ref:'Ne 13:23-31', bg:'palacio', cue:'sonho', flags:{trono:false, gente:[{...NEE, x:200}]},
   hot:[{n:'salomao3',x:300,y:240,label:'O exemplo de Salomão'}], beats:[
    {who:'Neemias', t:'Porventura, não pecou nisso Salomão, rei de Israel, entre muitas nações, cujo semelhante não houve, e era amado de seu Deus? Todavia, as mulheres estranhas o fizeram pecar.', ref:'Ne 13:26'},
    {game:'lacuna', w:'Salomão', ops:['Davi','Moisés']},
    {who:'Neemias', t:'Lembra-te de mim, Deus meu, para bem.', ref:'Ne 13:31'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Neemias volta da corte do rei','Tobias está numa câmara do templo','Os móveis de Tobias são lançados fora','Os levitas recebem de novo os dízimos','As portas fecham no sábado','Lembra-te de mim, Deus meu, para bem'], ref:'Ne 13', done:'Mesmo depois da aliança, o povo voltou aos mesmos pecados. Neemias reformou de novo, mas ficou claro que o coração precisava de algo mais do que muros e leis.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Lembra-te de mim, Deus meu, para bem', ref:'Ne 13:31'}
  ]}
 ],
 notes:{
  camara:{tipo:'hist', t:'Um quarto no templo', p:['Neemias voltou à corte de Artaxerxes no 32º ano do rei (cerca de 433 a.C.) e depois retornou a Jerusalém (Ne 13:6-7). Na ausência dele, o sumo sacerdote Eliasibe, parente de Tobias, deu ao inimigo um quarto no templo (Ne 13:4-5).','Neemias jogou fora os móveis, purificou o lugar e devolveu os utensílios sagrados (Ne 13:8-9). Também descobriu que os levitas tinham ido trabalhar nos campos, porque não recebiam os dízimos, e os restaurou (Ne 13:10-13).'], src:'Ne 2:10; 10:37-39; 13:4-14; Jo 2:13-17.'},
  sabado:{tipo:'teo', t:'Mercadores fora do muro', p:['O povo tinha prometido não comprar nem vender no sábado (Ne 10:31). Mas o comércio voltou: lagares, cargas e peixe vendido pelos de Tiro (Ne 13:15-16).','Neemias lembrou que foi por isso que o juízo viera antes (Ne 13:18; Jr 17:21-27), fechou as portas e ameaçou os mercadores que dormiam do lado de fora (Ne 13:19-21). O sábado era um sinal da aliança e do descanso dado por Deus (Êx 31:13).'], src:'Êx 20:8-11; 31:13; Jr 17:21-27; Ne 10:31; 13:15-22; Mc 2:27.'},
  salomao3:{tipo:'teo', t:'O exemplo de Salomão', p:['Alguns tinham se casado com mulheres de Asdode, Amom e Moabe, e metade dos filhos já nem falava a língua de Judá (Ne 13:23-24). Neemias usou o exemplo de Salomão: amado de Deus e sábio, mas desviado pelas mulheres que adoravam ídolos (Ne 13:26; 1Rs 11:4).','O livro termina com uma oração: lembra-te de mim, Deus meu, para bem (Ne 13:31). É o fim da história narrada do Antigo Testamento. Malaquias, profeta da mesma época, acusa os mesmos pecados e promete o mensageiro que prepararia o caminho (Ml 3:1).'], src:'1Rs 11:1-8; Ne 13:23-31; Ml 2:10-16; 3:1.'}
 },
 endTitle:'Lembra-te de mim', endText:'Neemias voltou por um tempo para o rei da Pérsia. Quando retornou a Jerusalém, descobriu que o sacerdote Eliasibe tinha dado a Tobias, o inimigo, um quarto no templo. Neemias jogou os móveis de Tobias para fora e purificou o lugar. Os levitas não recebiam os dízimos e tinham ido para os campos; ele os trouxe de volta. O povo comprava e vendia no sábado; ele mandou fechar as portas da cidade. Alguns tinham se casado com mulheres que adoravam ídolos, e ele lembrou o exemplo de Salomão. O livro termina com a oração: lembra-te de mim, meu Deus, para bem.',
 events:[['Tobias no templo','Ne 13:5'],['Os móveis lançados fora','Ne 13:8'],['Os dízimos dos levitas','Ne 13:12'],['Mercadores no sábado','Ne 13:16'],['As portas fechadas','Ne 13:19'],['Lembra-te de mim','Ne 13:31']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Tirai daqui estes e não façais da casa de meu Pai casa de vendas.','Jo 2:16'],['O sábado foi feito por causa do homem.','Mc 2:27'],['Porei as minhas leis no seu entendimento e em seu coração as escreverei.','Hb 8:10']]},
 promessa:{t:'Deus se lembra para bem dos que o servem', ref:'Ne 13:31'},
 versiculo:{v:'Lembra-te de mim, Deus meu, para bem', ref:'Ne 13:31'},
 conversa:['O que Neemias fez com os móveis de Tobias? (Ne 13:8)','O que ele fez para proteger o sábado? (Ne 13:19)','Com que oração o livro termina? (Ne 13:31)'],
 read:'Leiam Neemias 13:7-11 e João 2:13-17. Perguntem: há algo "fora do lugar" na casa de Deus que é a minha vida?',
 estudo:{
  leitura:'1 Reis 11:1-8; Neemias 10:28-39; 13; Jeremias 17:21-27; Malaquias 2–3; João 2:13-17; Hebreus 8:7-13',
  interpretar:[
   {q:'O que mostra a gravidade do caso de Tobias?',
    ops:['O sumo sacerdote deu ao inimigo um quarto onde ficavam as ofertas','Ele entrou no templo com soldados e matou os levitas que serviam ali','O povo inteiro o escolheu como governador no lugar de Neemias'],
    com:'Preparou-lhe uma câmara grande, onde dantes se depositavam as ofertas (Ne 13:5).', refs:'Ne 13:4-9'},
   {q:'Por que o povo voltou a quebrar a aliança tão rápido?',
    com:'Porque muros, listas e promessas escritas não mudam o coração; o povo precisava de uma aliança nova, escrita no coração (Ne 13; Jr 31:31-33).', refs:'Ne 10:28-39; 13; Jr 31:31-33'},
   {q:'Por que Neemias citou Salomão?',
    ops:['Até o rei sábio e amado foi desviado pelas mulheres idólatras','O rei sábio tinha mandado que todos casassem com estrangeiras','O rei sábio nunca se casou, para servir melhor ao Senhor'],
    com:'As mulheres estranhas o fizeram pecar (Ne 13:26).', refs:'Ne 13:26; 1Rs 11:4'}
  ],
  comparar:{t:'purificar a casa', passagens:[
    {ref:'Ne 13:8', t:'Lancei todos os móveis da casa de Tobias fora da câmara.'},
    {ref:'Ml 3:1', t:'De repente, virá ao seu templo o Senhor, a quem vós buscais.'},
    {ref:'Jo 2:16', t:'Não façais da casa de meu Pai casa de vendas.'}],
   q:'O que essas passagens mostram?',
   com:'Neemias purificou o templo; Malaquias prometeu que o Senhor viria ao seu templo; Jesus veio e o purificou.'},
  cristo:'Neemias purificou o templo, mas o povo voltou aos mesmos pecados: reformas de fora não bastavam. Malaquias, na mesma época, prometeu que o Senhor viria de repente ao seu templo (Ml 3:1). Jesus veio, purificou a casa do Pai (Jo 2:16) e fez a nova aliança, escrevendo a lei de Deus no coração (Hb 8:10). A oração "lembra-te de mim" ecoa na cruz: Jesus, lembra-te de mim (Lc 23:42).',
  aplicar:['Peça a Deus que mostre algo "fora do lugar" na sua vida e tire-o hoje.','Ore com Neemias e o ladrão na cruz: lembra-te de mim, Senhor.']
 }});

})();
