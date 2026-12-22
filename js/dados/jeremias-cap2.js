/* Jeremias por blocos, lote 2: Jr 11 – 20. */
window.CAPS = window.CAPS || [];
(function(){
const JUDA = {era:'juda', eraName:'Judá sozinho: de Ezequias à queda de Jerusalém'};
const JER = {id:'jeremias', nm:'Jeremias', r:'laA'};
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judia',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',r:'laA',x:230},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:290}];

/* ===================== Jr 11–12 ===================== */
CAPS.push({...JUDA, id:'jr-07', title:'Jeremias 11–12: a aliança quebrada e a queixa do profeta', ref:'Jr 11–12',
 scenes:[
  {place:'Ouvi as palavras deste concerto', ref:'Jr 11:1-13', bg:'templo', cue:'luto', flags:{gente:[{...JER, x:200},...POVO.slice(0,2)]},
   hot:[{n:'alianca2',x:300,y:240,label:'Tantos deuses quantas cidades'}], beats:[
    {nar:'Maldito o homem que não escutar as palavras deste concerto, que ordenei a vossos pais no dia em que os tirei da terra do Egito. A casa de Israel e a casa de Judá quebrantaram o meu concerto.', ref:'Jr 11:3-4,10'},
    {game:'lacuna', w:'concerto', ops:['templo','muro']},
    {game:'texto', q:'O que Israel e Judá tinham quebrado?', ops:['A aliança feita no êxodo','Um tratado com o Egito','As muralhas'], ref:'Jr 11:10', tip:'O pacto do Sinai.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como manso cordeiro', ref:'Jr 11:18-23', bg:'campo', cue:'luto', flags:{gente:[{...JER, x:170},{id:'anatote',nm:'Homem de Anatote',r:'laD',x:240}]},
   hot:[{n:'conspiracao',x:300,y:240,label:'A trama em Anatote'}], beats:[
    {who:'Jeremias', t:'E eu era como manso cordeiro, que levam à matança; porque não sabia que imaginavam projetos contra mim, dizendo: Destruamos a árvore com o seu fruto.', ref:'Jr 11:19'},
    {game:'lacuna', w:'cordeiro', ops:['leão','pastor']},
    {game:'texto', q:'Quem planejava matar Jeremias?', ops:['Os homens da sua própria cidade, Anatote','Os babilônios','Os egípcios'], ref:'Jr 11:21', tip:'Gente de casa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Por que prospera o caminho dos ímpios?', ref:'Jr 12', bg:'jordao', cue:'luto', flags:{gente:[{...JER, x:200}]},
   hot:[{n:'queixa',x:300,y:240,label:'Correr com cavalos'}], beats:[
    {who:'Jeremias', t:'Justo serias, ó Senhor, ainda que eu contigo contendesse; contudo, falarei contigo dos teus juízos. Por que prospera o caminho dos ímpios?', ref:'Jr 12:1'},
    {game:'lacuna', w:'ímpios', ops:['justos','pobres']},
    {nar:'Se te fatigaste correndo com homens que vão a pé, como poderás competir com os cavalos?', ref:'Jr 12:5'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Ouvi as palavras deste concerto','Quebrantaram o meu concerto','Era como manso cordeiro levado à matança','Destruamos a árvore com o seu fruto','Por que prospera o caminho dos ímpios?','Como competirás com os cavalos?'], ref:'Jr 11–12', done:'Judá quebrou a aliança. Jeremias, traído pelos da sua cidade, abre o coração a Deus e pergunta por que os maus prosperam. Deus responde preparando-o para provas maiores.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Justo serias, ó Senhor, ainda que eu contigo contendesse', ref:'Jr 12:1'}
  ]}
 ],
 notes:{
  alianca2:{tipo:'hist', t:'Tantos deuses quantas cidades', p:['Provavelmente no tempo da reforma de Josias, quando o livro da lei foi achado (2Rs 22–23), Jeremias foi mandado a lembrar a aliança do Sinai: obedeçam e sereis o meu povo (Jr 11:1-5).','Mas o povo voltou aos pecados dos pais: tinham tantos deuses quantas cidades e tantos altares a Baal quantas ruas em Jerusalém (Jr 11:10-13). Deus diz a Jeremias que não ore por eles (Jr 11:14).'], src:'Êx 19:5-8; Dt 27:26; 2Rs 22–23; Jr 11:1-17.'},
  conspiracao:{tipo:'hist', t:'A trama em Anatote', p:['Os homens de Anatote, a cidade de Jeremias, planejaram matá-lo: não profetize em nome do Senhor, ou morrerá (Jr 11:21). Jeremias não sabia de nada, como um cordeiro levado ao abate (Jr 11:19).','Até a própria família o traía (Jr 12:6). A rejeição de casa é das mais dolorosas. Jesus também não foi recebido em Nazaré (Lc 4:28-30).'], src:'Jr 11:18-23; 12:6; Is 53:7; Lc 4:24-30.'},
  queixa:{tipo:'teo', t:'Correr com cavalos', p:['Jeremias reconhece que Deus é justo, mas pergunta: por que os maus prosperam? (Jr 12:1). É a mesma pergunta de Jó, do Salmo 73 e de Habacuque. Deus permite perguntas honestas.','A resposta de Deus é forte: se você se cansou correndo com homens, como vai competir com cavalos? (Jr 12:5). Provas maiores viriam. Mas Deus também promete ter compaixão até dos vizinhos maus, se aprenderem os seus caminhos (Jr 12:15-16).'], src:'Jó 21:7; Sl 73; Jr 12; Hc 1:2-4.'}
 },
 endTitle:'A queixa de Jeremias', endText:'Deus mandou Jeremias lembrar ao povo a aliança feita quando os tirou do Egito: obedeçam à minha voz, e vocês serão o meu povo. Mas Israel e Judá quebraram a aliança e seguiram outros deuses; tinham tantos deuses quanto cidades. Então os homens de Anatote, a cidade de Jeremias, planejaram matá-lo, e ele nem sabia; era como um cordeiro manso levado ao abate. Jeremias falou com Deus: tu és justo, Senhor, mas quero perguntar: por que o caminho dos maus prospera? Deus respondeu: se você se cansou correndo com homens a pé, como vai competir com cavalos? Até os seus irmãos e a casa do seu pai traíram você.',
 events:[['As palavras do concerto','Jr 11:3'],['Quebrantaram o concerto','Jr 11:10'],['Como manso cordeiro','Jr 11:19'],['A trama de Anatote','Jr 11:21'],['Por que prospera o ímpio?','Jr 12:1'],['Correr com cavalos','Jr 12:5']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Nenhum profeta é bem recebido na sua pátria.','Lc 4:24'],['Como uma ovelha foi levado ao matadouro.','At 8:32'],['Corramos, com paciência, a carreira que nos está proposta.','Hb 12:1']]},
 promessa:{t:'O Senhor é justo mesmo quando não entendemos', ref:'Jr 12:1'},
 versiculo:{v:'Justo serias, ó Senhor, ainda que eu contigo contendesse', ref:'Jr 12:1'},
 conversa:['O que o povo quebrou? (Jr 11:10)','Quem conspirou contra Jeremias? (Jr 11:21)','Que pergunta Jeremias fez a Deus? (Jr 12:1)'],
 read:'Leiam Jeremias 12:1-5 e Hebreus 12:1-3. Perguntem: o que eu faço quando não entendo os caminhos de Deus?',
 estudo:{
  leitura:'Êxodo 19:3-8; Salmo 73; Jeremias 11–12; Lucas 4:16-30; Hebreus 12:1-3',
  interpretar:[
   {q:'Que aliança Jeremias lembrou ao povo?',
    ops:['A aliança feita quando Deus os tirou do Egito','A aliança feita com Noé depois das águas do dilúvio','A aliança feita por Josias com o rei do Egito'],
    com:'O concerto que ordenei a vossos pais no dia em que os tirei da terra do Egito (Jr 11:4).', refs:'Jr 11:1-10'},
   {q:'Como Jeremias reagiu à traição de Anatote e à prosperidade dos maus?',
    com:'Levou a sua queixa a Deus com honestidade, reconhecendo que Deus é justo (Jr 11:20; 12:1).', refs:'Jr 11:18 – 12:4'},
   {q:'O que significa "competir com os cavalos"?',
    ops:['Que provas maiores viriam, e Jeremias precisava de resistência','Que Jeremias devia treinar para a guerra e fugir a cavalo da cidade','Que os inimigos seriam mais lentos do que os cavalos de Judá'],
    com:'Se te fatigaste correndo com homens que vão a pé, como poderás competir com os cavalos? (Jr 12:5).', refs:'Jr 12:5-6'}
  ],
  comparar:{t:'por que o ímpio prospera?', passagens:[
    {ref:'Jr 12:1', t:'Por que prospera o caminho dos ímpios?'},
    {ref:'Sl 73:3,17', t:'Tive inveja dos soberbos... até que entrei no santuário de Deus.'},
    {ref:'Hc 1:13', t:'Por que olhas para os que procedem aleivosamente?'}],
   q:'O que essas passagens mostram?',
   com:'Os servos de Deus podem levar a ele as perguntas mais difíceis, e ele responde.'},
  cristo:'Jeremias foi como um cordeiro manso levado ao abate, traído pelos da sua cidade. Jesus foi o Cordeiro de verdade: rejeitado em Nazaré, traído por um amigo, levado à morte sem abrir a boca (At 8:32). E na cruz ele também levou a Deus uma pergunta: por que me desamparaste? (Mt 27:46).',
  aplicar:['Leve a Deus uma pergunta honesta que você tem guardado.','Ore por força para a "corrida" difícil que você está vivendo.']
 }});

/* ===================== Jr 13 ===================== */
CAPS.push({...JUDA, id:'jr-08', title:'Jeremias 13: o cinto de linho', ref:'Jr 13',
 scenes:[
  {place:'Um cinto escondido no Eufrates', ref:'Jr 13:1-7', bg:'jordao', cue:'luto', flags:{gente:[{...JER, x:200}]},
   hot:[{n:'cinto',x:300,y:240,label:'Uma profecia encenada'}], beats:[
    {nar:'Vai, e compra um cinto de linho, e põe-no sobre os teus lombos. Toma o cinto e vai ao Eufrates, e esconde-o ali na fenda de uma rocha. E eis que o cinto tinha apodrecido e para nada prestava.', ref:'Jr 13:1,4,7'},
    {game:'lacuna', w:'linho', ops:['couro','ouro']},
    {game:'texto', q:'O que aconteceu com o cinto escondido?', ops:['Apodreceu e não servia para nada','Ficou novo','Virou ouro'], ref:'Jr 13:7', tip:'Depois de muitos dias.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Para que me fossem por povo', ref:'Jr 13:8-14', bg:'templo', cue:'luto', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'apegado',x:300,y:240,label:'Apegados como um cinto'}], beats:[
    {who:'Jeremias', t:'Como o cinto se apega aos lombos do homem, assim eu fiz apegar a mim toda a casa de Israel e toda a casa de Judá, para me serem por povo, e por nome, e por louvor, e por glória; mas não deram ouvidos.', ref:'Jr 13:11'},
    {game:'lacuna', w:'glória', ops:['vergonha','guerra']},
    {game:'texto', q:'Por que Deus prendeu Israel a si como um cinto?', ops:['Para ser o seu povo, louvor e glória','Para castigá-lo','Para vendê-lo'], ref:'Jr 13:11', tip:'Intimidade e honra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pode o etíope mudar a sua pele?', ref:'Jr 13:15-27', bg:'luto', cue:'luto', flags:{gente:[{...JER, x:200, ex:'chora'}]},
   hot:[{n:'pele',x:300,y:240,label:'O coração que não muda sozinho'}], beats:[
    {nar:'Dai glória ao Senhor, vosso Deus, antes que venha a escuridão. Mas, se isto não ouvirdes, a minha alma chorará em lugares ocultos, por causa da vossa soberba.', ref:'Jr 13:16-17'},
    {nar:'Pode o etíope mudar a sua pele ou o leopardo, as suas manchas? Então, podereis vós fazer o bem, sendo ensinados a fazer o mal.', ref:'Jr 13:23'},
    {game:'lacuna', w:'leopardo', ops:['cordeiro','pássaro']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Compra um cinto de linho','Esconde-o no Eufrates','O cinto apodreceu','Fiz apegar a mim toda a casa de Israel','Dai glória ao Senhor antes da escuridão','Pode o leopardo mudar as suas manchas?'], ref:'Jr 13', done:'Israel foi preso a Deus como um cinto, para a sua glória, mas apodreceu longe dele. E o pecado era tão entranhado que só Deus poderia mudar o coração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Dai glória ao Senhor, vosso Deus, antes que venha a escuridão', ref:'Jr 13:16'}
  ]}
 ],
 notes:{
  cinto:{tipo:'hist', t:'Uma profecia encenada', p:['Deus mandou Jeremias encenar uma mensagem: usar um cinto de linho novo, levá-lo ao Eufrates e escondê-lo numa fenda de rocha. Muito tempo depois, o cinto estava podre (Jr 13:1-7).','"Eufrates" (Perat) pode ser também Pará, um lugar perto de Anatote com um riacho; de todo modo, o nome lembrava o rio da Babilônia, para onde o povo seria levado. O linho lembrava as roupas dos sacerdotes (Lv 16:4).'], src:'Lv 16:4; Jr 13:1-7; Ez 4–5.'},
  apegado:{tipo:'teo', t:'Apegados como um cinto', p:['O cinto fica colado ao corpo de quem o usa. Assim Deus uniu Israel a si: para ser o seu povo, o seu nome, o seu louvor e a sua glória (Jr 13:11; Dt 26:18-19).','Mas o orgulho de Judá e de Jerusalém os fez apodrecer como o cinto longe do dono (Jr 13:9-10). Separados de Deus, eles não serviam para nada (Jo 15:5-6).'], src:'Dt 26:18-19; Jr 13:8-14; Jo 15:4-6; 1Pe 2:9.'},
  pele:{tipo:'teo', t:'O coração que não muda sozinho', p:['Jeremias faz um último apelo: deem glória a Deus antes que escureça; senão, eu vou chorar em segredo (Jr 13:16-17).','"Pode o etíope mudar a sua pele, ou o leopardo as suas manchas?" (Jr 13:23). Não se trata de cor de pele, mas de algo que a pessoa não muda por si. Assim é o pecado entranhado: ninguém se muda sozinho. Por isso Deus prometeria um coração novo (Jr 24:7; 31:33).'], src:'Jr 13:15-27; 17:9; 24:7; 31:33; Ez 36:26; Jo 3:3.'}
 },
 endTitle:'O cinto podre', endText:'Deus mandou Jeremias comprar um cinto de linho e usá-lo. Depois mandou levá-lo até o Eufrates e escondê-lo na fenda de uma rocha. Muitos dias depois, Jeremias voltou e encontrou o cinto apodrecido, sem servir para nada. Deus explicou: assim vou apodrecer o orgulho de Judá e de Jerusalém. Como o cinto fica preso à cintura de um homem, eu prendi a mim todo o povo de Israel e de Judá, para serem o meu povo, o meu nome, o meu louvor e a minha glória; mas eles não quiseram ouvir. Jeremias pediu: deem glória ao Senhor antes que chegue a escuridão; se não ouvirem, eu vou chorar em segredo. Pode o etíope mudar a sua pele, ou o leopardo, as suas manchas? Assim vocês não conseguem fazer o bem, acostumados a fazer o mal.',
 events:[['O cinto de linho','Jr 13:1'],['Escondido no Eufrates','Jr 13:4'],['O cinto apodreceu','Jr 13:7'],['Apegados como um cinto','Jr 13:11'],['Dai glória antes da escuridão','Jr 13:16'],['O leopardo e as suas manchas','Jr 13:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Sem mim nada podeis fazer.','Jo 15:5'],['Aquele que não nascer de novo não pode ver o Reino de Deus.','Jo 3:3'],['Vós sois a geração eleita... povo adquirido.','1Pe 2:9']]},
 promessa:{t:'Deus quer o seu povo junto a si, para a sua glória', ref:'Jr 13:11'},
 versiculo:{v:'Dai glória ao Senhor, vosso Deus, antes que venha a escuridão', ref:'Jr 13:16'},
 conversa:['O que aconteceu com o cinto de linho? (Jr 13:7)','Para que Deus prendeu Israel a si? (Jr 13:11)','Por que o leopardo não muda as suas manchas? (Jr 13:23)'],
 read:'Leiam Jeremias 13:1-11 e João 15:4-6. Perguntem: o que acontece comigo quando me afasto de Deus?',
 estudo:{
  leitura:'Deuteronômio 26:16-19; Jeremias 13; Ezequiel 36:25-27; João 3:1-8; 15:1-8; 1 Pedro 2:9-10',
  interpretar:[
   {q:'O que o cinto apodrecido representava?',
    ops:['O povo orgulhoso, que longe de Deus perdeu o valor','O rei da Babilônia, que perderia a sua força junto ao rio','A roupa dos sacerdotes, que precisava ser trocada por outra'],
    com:'Assim farei apodrecer a soberba de Judá e a muita soberba de Jerusalém (Jr 13:9).', refs:'Jr 13:1-10'},
   {q:'Qual era o propósito de Deus ao unir Israel a si?',
    com:'Que fossem o seu povo, o seu nome, o seu louvor e a sua glória (Jr 13:11).', refs:'Jr 13:11; Dt 26:18-19'},
   {q:'O que Jr 13:23 ensina sobre o pecado?',
    ops:['Que o homem não consegue mudar o próprio coração sozinho','Que algumas pessoas nascem más e outras nascem boas para sempre','Que o pecado é só um costume e sai com um pouco de esforço'],
    com:'Pode o etíope mudar a sua pele ou o leopardo, as suas manchas? (Jr 13:23).', refs:'Jr 13:23; 17:9'}
  ],
  comparar:{t:'o coração mudado por Deus', passagens:[
    {ref:'Jr 13:23', t:'Pode o leopardo mudar as suas manchas?'},
    {ref:'Ez 36:26', t:'Vos darei um coração novo.'},
    {ref:'2Co 5:17', t:'Se alguém está em Cristo, nova criatura é.'}],
   q:'O que essas passagens mostram?',
   com:'O que o homem não consegue mudar, Deus muda pelo novo nascimento.'},
  cristo:'Israel, preso a Deus como um cinto, apodreceu longe dele, e não conseguia mudar as suas "manchas". Jesus disse: sem mim nada podeis fazer; quem permanece em mim dá muito fruto (Jo 15:5). Ele faz o que o homem não consegue: dá o novo nascimento pelo Espírito (Jo 3:3-6), e em Cristo somos nova criatura.',
  aplicar:['Peça a Deus para mudar algo em você que você não consegue mudar sozinho.','Pense em como permanecer "preso" a Cristo no dia a dia (oração, Palavra, igreja).']
 }});

/* ===================== Jr 14–15 ===================== */
CAPS.push({...JUDA, id:'jr-09', title:'Jeremias 14–15: a seca e as lágrimas de Jeremias', ref:'Jr 14–15',
 scenes:[
  {place:'As cisternas vazias', ref:'Jr 14:1-9', bg:'deserto', cue:'luto', flags:{gente:POVO},
   hot:[{n:'seca',x:300,y:240,label:'Esperança de Israel'}], beats:[
    {nar:'Palavra do Senhor que veio a Jeremias acerca da grande seca. Os nobres mandam os seus pequenos buscar água; vêm às cisternas e não acham água; voltam com os seus vasos vazios.', ref:'Jr 14:1,3'},
    {game:'lacuna', w:'seca', ops:['chuva','festa']},
    {who:'Jeremias', t:'Ó Esperança de Israel e Redentor seu no tempo da angústia! Tu estás no meio de nós, ó Senhor, e nós somos chamados pelo teu nome; não nos desampares.', ref:'Jr 14:8-9'},
    {game:'texto', q:'Como Jeremias chama Deus na oração da seca?', ops:['Esperança de Israel e Redentor','Rei distante','Juiz cruel'], ref:'Jr 14:8', tip:'Ele intercede pelo povo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ainda que Moisés e Samuel', ref:'Jr 14:10 – 15:9', bg:'templo', cue:'luto', flags:{gente:[{...JER, x:200, ex:'chora'}]},
   hot:[{n:'intercessao',x:300,y:240,label:'Os falsos profetas da paz'}], beats:[
    {nar:'Ainda que Moisés e Samuel se pusessem diante de mim, não estaria a minha alma com este povo.', ref:'Jr 15:1'},
    {game:'lacuna', w:'Samuel', ops:['Saul','Acaz']},
    {nar:'Os meus olhos derramem lágrimas de noite e de dia, e não cessem; porque a virgem filha do meu povo está quebrantada.', ref:'Jr 14:17'},
    {game:'texto', q:'O que Deus diz sobre a intercessão em Jr 15:1?', ops:['Nem Moisés e Samuel mudariam o juízo','Que a oração era inútil sempre','Que Jeremias orava errado'], ref:'Jr 15:1', tip:'O juízo estava decidido.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Achando-se as tuas palavras', ref:'Jr 15:10-21', bg:'tendas', cue:'alianca', flags:{gente:[{...JER, x:200}]},
   hot:[{n:'comi',x:300,y:240,label:'Comi as tuas palavras'}], beats:[
    {who:'Jeremias', t:'Achando-se as tuas palavras, logo as comi, e a tua palavra foi para mim o gozo e alegria do meu coração; porque pelo teu nome me chamo, ó Senhor, Deus dos Exércitos.', ref:'Jr 15:16'},
    {game:'lacuna', w:'palavras', ops:['moedas','frutas']},
    {nar:'Se tu tornares, então, te trarei, e estarás diante de mim. Porque eu sou contigo para te guardar, para te livrar deles, diz o Senhor.', ref:'Jr 15:19-20'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['A grande seca','Voltam com os vasos vazios','Ó Esperança de Israel, não nos desampares','Ainda que Moisés e Samuel intercedessem','Achando-se as tuas palavras, logo as comi','Eu sou contigo para te guardar'], ref:'Jr 14–15', done:'Na seca, Jeremias intercede, mas o juízo estava decidido. Cansado e ferido, ele encontra alegria em "comer" a Palavra de Deus, e Deus renova a promessa de estar com ele.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'A tua palavra foi para mim o gozo e alegria do meu coração', ref:'Jr 15:16'}
  ]}
 ],
 notes:{
  seca:{tipo:'hist', t:'Esperança de Israel', p:['Uma grande seca atingiu Judá: os servos voltavam das cisternas com os jarros vazios, os lavradores cobriam a cabeça, a corça abandonava o filhote por falta de capim (Jr 14:1-6). A seca era uma das maldições da aliança (Dt 28:23-24).','Jeremias intercede com belas palavras: Esperança de Israel, Redentor na angústia, tu estás no meio de nós e somos chamados pelo teu nome (Jr 14:7-9).'], src:'Dt 28:23-24; 1Rs 17:1; Jr 14:1-9.'},
  intercessao:{tipo:'teo', t:'Os falsos profetas da paz', p:['Deus diz a Jeremias: não ores por este povo (Jr 14:11). Os falsos profetas diziam: não haverá espada nem fome (Jr 14:13-15).','Moisés e Samuel foram grandes intercessores (Êx 32:11-14; 1Sm 12:23), mas nem eles mudariam o juízo agora, por causa dos pecados acumulados desde Manassés (Jr 15:1-4; 2Rs 21:10-15). Mesmo assim, Jeremias chorava dia e noite (Jr 14:17).'], src:'Êx 32:11-14; 1Sm 12:23; 2Rs 21:10-15; Jr 14:10 – 15:9.'},
  comi:{tipo:'teo', t:'Comi as tuas palavras', p:['Jeremias desabafa: ai de mim, minha mãe, por que me deste à luz? Todos me amaldiçoam (Jr 15:10). Ele se sente como um ribeiro que engana, que seca no verão (Jr 15:18).','Mas lembra o começo: quando achei as tuas palavras, eu as comi, e elas foram a alegria do meu coração (Jr 15:16). Deus o chama a voltar e renova a promessa do chamado: farei de ti um muro de bronze; eu sou contigo (Jr 15:19-21; 1:18-19).'], src:'Jr 1:18-19; 15:10-21; Ez 3:1-3; Sl 119:103; Mt 4:4.'}
 },
 endTitle:'As palavras que alegram', endText:'Houve uma grande seca em Judá: os servos voltavam das cisternas com os jarros vazios, e até os animais sofriam. Jeremias orou: Esperança de Israel, nosso Redentor no tempo da angústia, tu estás no meio de nós e somos chamados pelo teu nome; não nos abandones! Mas Deus disse: não ore por este povo; mesmo que Moisés e Samuel intercedessem, eu não mudaria. Os falsos profetas diziam que não viria espada nem fome. Jeremias chorava dia e noite e se queixava: ai de mim, minha mãe, por que nasci? Mas ele lembrou: quando achei as tuas palavras, eu as comi, e elas foram a alegria do meu coração. Deus respondeu: se você voltar, eu o restaurarei; farei de você um muro de bronze, porque eu estou com você para o livrar.',
 events:[['A grande seca','Jr 14:1'],['Os vasos vazios','Jr 14:3'],['Ó Esperança de Israel','Jr 14:8'],['Ainda que Moisés e Samuel','Jr 15:1'],['Comi as tuas palavras','Jr 15:16'],['Eu sou contigo','Jr 15:20']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Nem só de pão viverá o homem, mas de toda a palavra que sai da boca de Deus.','Mt 4:4'],['Cristo Jesus, nossa esperança.','1Tm 1:1'],['Vive sempre para interceder por eles.','Hb 7:25']]},
 promessa:{t:'Deus está com o seu servo para o guardar', ref:'Jr 15:20'},
 versiculo:{v:'A tua palavra foi para mim o gozo e alegria do meu coração', ref:'Jr 15:16'},
 conversa:['Como Jeremias chamou Deus na seca? (Jr 14:8)','Que intercessores Deus citou? (Jr 15:1)','O que as palavras de Deus foram para Jeremias? (Jr 15:16)'],
 read:'Leiam Jeremias 15:15-21 e Salmo 119:103. Perguntem: a Palavra de Deus tem sido alegria para o meu coração?',
 estudo:{
  leitura:'Deuteronômio 28:23-24; Jeremias 14–15; Ezequiel 3:1-3; Salmo 119:97-104; Mateus 4:1-4; Hebreus 7:24-25',
  interpretar:[
   {q:'Por que veio a grande seca?',
    ops:['Como disciplina pela infidelidade do povo à aliança','Como prova de que Deus não governava as chuvas naquela terra','Como efeito da guerra, que tinha secado os poços da cidade'],
    com:'Ainda que as nossas maldades testificam contra nós... as nossas rebeldias se multiplicaram (Jr 14:7).', refs:'Jr 14:1-7; Dt 28:23-24'},
   {q:'O que Jr 15:1 mostra sobre aquele momento?',
    com:'Que o pecado tinha chegado a tal ponto que nem os maiores intercessores mudariam o juízo (Jr 15:1-4).', refs:'Jr 15:1-4'},
   {q:'O que sustentou Jeremias no desânimo?',
    ops:['A Palavra de Deus, que ele "comia" com alegria','O apoio do rei, que o recebia em casa toda semana','O carinho do povo, que gostava das suas mensagens'],
    com:'Achando-se as tuas palavras, logo as comi, e a tua palavra foi para mim o gozo e alegria do meu coração (Jr 15:16).', refs:'Jr 15:15-21'}
  ],
  comparar:{t:'comer a palavra', passagens:[
    {ref:'Jr 15:16', t:'Achando-se as tuas palavras, logo as comi.'},
    {ref:'Ez 3:3', t:'Então, o comi, e era na minha boca doce como o mel.'},
    {ref:'Mt 4:4', t:'De toda a palavra que sai da boca de Deus.'}],
   q:'O que essas passagens mostram?',
   com:'A Palavra de Deus é alimento que sustenta o servo de Deus nas provas.'},
  cristo:'Jeremias intercedeu, chorou e se sustentou comendo a Palavra de Deus. Jesus, tentado no deserto, respondeu: nem só de pão viverá o homem, mas de toda palavra de Deus (Mt 4:4). E ele é o intercessor que nunca falha: vive sempre para interceder por nós (Hb 7:25), a Esperança de Israel em pessoa.',
  aplicar:['Leia um trecho da Bíblia hoje devagar, "comendo" cada frase.','Ore por alguém em "seca" espiritual, como Jeremias.']
 }});

/* ===================== Jr 16–17 ===================== */
CAPS.push({...JUDA, id:'jr-10', title:'Jeremias 16–17: enganoso é o coração', ref:'Jr 16–17',
 scenes:[
  {place:'Não tomarás mulher', ref:'Jr 16:1-15', bg:'luto', cue:'luto', flags:{gente:[{...JER, x:200}]},
   hot:[{n:'sozinho',x:300,y:240,label:'Uma vida como sinal'}], beats:[
    {nar:'Não tomarás para ti mulher, nem terás filhos nem filhas neste lugar. Porque assim diz o Senhor: tirei a minha paz deste povo.', ref:'Jr 16:2,5'},
    {game:'lacuna', w:'paz', ops:['casa','festa']},
    {nar:'Mas vivo o Senhor, que fez subir os filhos de Israel da terra do Norte; porque eu os farei voltar à sua terra.', ref:'Jr 16:15'},
    {game:'texto', q:'O que Deus pediu a Jeremias como sinal?', ops:['Que não se casasse nem tivesse filhos','Que fosse rei','Que fugisse para o Egito'], ref:'Jr 16:2', tip:'Tempos difíceis viriam.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Bendito o varão que confia no Senhor', ref:'Jr 17:5-8', bg:'jordao', cue:'alianca', flags:{gente:[{id:'justo',nm:'Homem que confia',r:'laC',x:200}]},
   hot:[{n:'arvore',x:300,y:240,label:'O arbusto e a árvore'}], beats:[
    {nar:'Maldito o homem que confia no homem, e faz da carne mortal o seu braço, e aparta o seu coração do Senhor! Porque será como a tamargueira no deserto.', ref:'Jr 17:5-6'},
    {who:'Jeremias', t:'Bendito o varão que confia no Senhor, e cuja esperança é o Senhor. Porque ele será como a árvore plantada junto às águas, que estende as suas raízes para o ribeiro.', ref:'Jr 17:7-8'},
    {game:'lacuna', w:'árvore', ops:['pedra','espinho']},
    {game:'texto', q:'Com o que se parece quem confia no Senhor?', ops:['Com a árvore plantada junto às águas','Com o arbusto no deserto','Com a palha'], ref:'Jr 17:8', tip:'Não teme quando vem o calor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Quem o conhecerá?', ref:'Jr 17:9-18', bg:'santuario', cue:'luto', flags:{gente:[{...JER, x:200}]},
   hot:[{n:'coracao3',x:300,y:240,label:'Cura-me, Senhor'}], beats:[
    {nar:'Enganoso é o coração, mais do que todas as coisas, e perverso; quem o conhecerá? Eu, o Senhor, esquadrinho o coração.', ref:'Jr 17:9-10'},
    {game:'lacuna', w:'Enganoso', ops:['Generoso','Valente']},
    {who:'Jeremias', t:'Cura-me, Senhor, e sararei; salva-me, e serei salvo; porque tu és o meu louvor.', ref:'Jr 17:14'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Não tomarás mulher neste lugar','Tirei a minha paz deste povo','Maldito o que confia no homem','Bendito o que confia no Senhor','Enganoso é o coração','Cura-me, Senhor, e sararei'], ref:'Jr 16–17', done:'Jeremias viveu sozinho como sinal do juízo. Ele mostrou dois caminhos: confiar no homem e secar, ou confiar em Deus e florescer. E como o coração engana, só Deus pode curá-lo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Bendito o varão que confia no Senhor, e cuja esperança é o Senhor', ref:'Jr 17:7'}
  ]}
 ],
 notes:{
  sozinho:{tipo:'hist', t:'Uma vida como sinal', p:['Deus pediu a Jeremias que não se casasse nem tivesse filhos, e que não fosse a enterros nem a festas (Jr 16:1-9). A sua solidão era uma mensagem: viriam dias tão terríveis que seria melhor não ter família ali.','Mas no meio do juízo há esperança: um dia diriam "vive o Senhor que nos trouxe da terra do norte", e essa volta seria maior que o êxodo (Jr 16:14-15). Deus mandaria "pescadores" para buscar o povo (Jr 16:16).'], src:'Jr 16; 23:7-8; Mt 4:19; 1Co 7:26-29.'},
  arvore:{tipo:'teo', t:'O arbusto e a árvore', p:['Jeremias põe lado a lado dois homens: o que confia no homem é como um arbusto seco no deserto; o que confia no Senhor é como árvore junto às águas, com raízes no ribeiro, folhas verdes e fruto mesmo na seca (Jr 17:5-8).','É quase o mesmo retrato do Salmo 1. A diferença está na raiz: onde a pessoa põe a sua confiança.'], src:'Sl 1:1-3; Jr 17:5-8; Jo 15:5; Cl 2:6-7.'},
  coracao3:{tipo:'teo', t:'Cura-me, Senhor', p:['"Enganoso é o coração, mais do que todas as coisas" (Jr 17:9). O problema do ser humano não está só no que faz, mas no centro: o coração engana até o próprio dono. Só Deus o conhece de verdade (Jr 17:10; Sl 139:23-24).','Por isso Jeremias ora: cura-me, Senhor, e serei curado; salva-me, e serei salvo (Jr 17:14). A cura do coração não vem de dentro, mas de Deus. O capítulo termina com o sábado, sinal de confiança (Jr 17:19-27).'], src:'Sl 139:23-24; Jr 17:9-18; 24:7; Mt 15:18-19; Hb 4:12.'}
 },
 endTitle:'Enganoso é o coração', endText:'Deus disse a Jeremias: não se case nem tenha filhos neste lugar, e não vá a enterros nem a festas, porque tirei a minha paz deste povo. Mas virão dias em que dirão: vive o Senhor que nos trouxe de volta da terra do norte. Assim diz o Senhor: maldito quem confia no homem e se afasta do Senhor; será como um arbusto no deserto. Bendito quem confia no Senhor e põe nele a sua esperança; será como árvore plantada junto às águas, que estende as raízes para o ribeiro e não tem medo do calor; as suas folhas ficam verdes e ela continua dando fruto. O coração é mais enganoso que tudo e não tem cura; quem o entende? Eu, o Senhor, examino o coração. E Jeremias orou: cura-me, Senhor, e serei curado; salva-me, e serei salvo.',
 events:[['Não tomarás mulher','Jr 16:2'],['Tirei a minha paz','Jr 16:5'],['Da terra do Norte','Jr 16:15'],['Maldito o que confia no homem','Jr 17:5'],['A árvore junto às águas','Jr 17:8'],['Enganoso é o coração','Jr 17:9']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Do coração procedem os maus pensamentos.','Mt 15:19'],['Arraigados e edificados nele.','Cl 2:7'],['Farei que sejais pescadores de homens.','Mt 4:19']]},
 promessa:{t:'Quem confia no Senhor é como árvore junto às águas', ref:'Jr 17:8'},
 versiculo:{v:'Bendito o varão que confia no Senhor, e cuja esperança é o Senhor', ref:'Jr 17:7'},
 conversa:['O que Deus pediu a Jeremias em Jr 16:2?','Com que se parece quem confia no Senhor? (Jr 17:8)','Como é o coração humano? (Jr 17:9)'],
 read:'Leiam Jeremias 17:5-10 e Salmo 1. Perguntem: onde estão as minhas raízes?',
 estudo:{
  leitura:'Salmo 1; Salmo 139:23-24; Jeremias 16–17; Mateus 15:17-20; João 15:1-8; Colossenses 2:6-7',
  interpretar:[
   {q:'Por que Jeremias não devia se casar?',
    ops:['Como sinal dos dias terríveis que viriam','Porque era sacerdote e a lei proibia o casamento','Porque a noiva tinha sido levada para a Babilônia'],
    com:'Não tomarás para ti mulher... porque... tirei a minha paz deste povo (Jr 16:2,5).', refs:'Jr 16:1-9'},
   {q:'Qual é a diferença entre o arbusto e a árvore em Jr 17?',
    com:'O arbusto é quem confia no homem e seca; a árvore é quem confia em Deus e dá fruto mesmo na seca (Jr 17:5-8).', refs:'Jr 17:5-8'},
   {q:'Por que Jeremias pede "cura-me, Senhor"?',
    ops:['Porque o coração é enganoso e só Deus pode curá-lo','Porque tinha sido ferido na prisão e nenhum médico o atendia','Porque uma doença grave o impedia de falar em público'],
    com:'Enganoso é o coração... Cura-me, Senhor, e sararei (Jr 17:9,14).', refs:'Jr 17:9-14'}
  ],
  comparar:{t:'a árvore junto às águas', passagens:[
    {ref:'Sl 1:3', t:'Será como a árvore plantada junto a ribeiros de águas.'},
    {ref:'Jr 17:8', t:'Será como a árvore plantada junto às águas.'},
    {ref:'Jo 15:5', t:'Quem está em mim, e eu nele, esse dá muito fruto.'}],
   q:'O que essas passagens mostram?',
   com:'O fruto vem de estar enraizado em Deus, e Jesus é a fonte dessa vida.'},
  cristo:'Jeremias diz que o coração é enganoso e só Deus o conhece e cura. Jesus conhecia o que havia no coração humano (Jo 2:25) e veio para curar: os sãos não precisam de médico (Mt 9:12). Quem se enraíza nele é como árvore junto às águas e dá fruto (Jo 15:5).',
  aplicar:['Ore com Jeremias 17:14 pedindo cura para o seu coração.','Pense numa confiança humana que você precisa trocar pela confiança em Deus.']
 }});

/* ===================== Jr 18 ===================== */
CAPS.push({...JUDA, id:'jr-11', title:'Jeremias 18: o oleiro e o barro', ref:'Jr 18',
 scenes:[
  {place:'A casa do oleiro', ref:'Jr 18:1-4', bg:'olaria', cue:'campo', flags:{gente:[{id:'oleiro',nm:'Oleiro',r:'laD',x:170},{...JER, x:240}]},
   hot:[{n:'roda',x:300,y:240,label:'A roda do oleiro'}], beats:[
    {nar:'Levanta-te e desce à casa do oleiro, e lá te farei ouvir as minhas palavras. E desci à casa do oleiro, e eis que ele estava fazendo a sua obra sobre as rodas.', ref:'Jr 18:2-3'},
    {game:'lacuna', w:'oleiro', ops:['ferreiro','pastor']},
    {nar:'Como o vaso que ele fazia de barro quebrou-se na mão do oleiro, tornou a fazer dele outro vaso, conforme o que pareceu bem aos olhos do oleiro fazer.', ref:'Jr 18:4'},
    {game:'texto', q:'O que o oleiro fez com o vaso que estragou?', ops:['Fez outro vaso com o mesmo barro','Jogou fora','Vendeu assim mesmo'], ref:'Jr 18:4', tip:'Recomeçou na roda.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como o barro na mão do oleiro', ref:'Jr 18:5-12', bg:'olaria', cue:'alianca', flags:{gente:[{...JER, x:200}]},
   hot:[{n:'arrepende',x:300,y:240,label:'Se a nação se converter'}], beats:[
    {who:'Jeremias', t:'Não poderei eu fazer de vós como fez este oleiro, ó casa de Israel? Eis que, como o barro na mão do oleiro, assim sois vós na minha mão.', ref:'Jr 18:6'},
    {game:'lacuna', w:'barro', ops:['ouro','ferro']},
    {nar:'Se a tal nação, contra a qual falar, se converter da sua maldade, também eu me arrependerei do mal que pensava fazer-lhe.', ref:'Jr 18:8'},
    {game:'texto', q:'O que acontece se a nação se arrepender?', ops:['Deus também desiste do mal anunciado','Nada muda','O juízo fica pior'], ref:'Jr 18:8', tip:'Como em Nínive.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Andaremos segundo os nossos desígnios', ref:'Jr 18:12-23', bg:'portas', cue:'luto', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'recusa2',x:300,y:240,label:'Vinde, firamo-lo com a língua'}], beats:[
    {nar:'Mas eles dizem: Não há esperança, porque andaremos segundo as nossas imaginações. Então, disseram: Vinde, e firamo-lo com a língua.', ref:'Jr 18:12,18'},
    {game:'lacuna', w:'língua', ops:['espada','pedra']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Desce à casa do oleiro','O oleiro trabalhava sobre as rodas','O vaso se quebrou, e ele fez outro','Como o barro na mão do oleiro','Se a nação se converter, me arrependerei','Andaremos segundo as nossas imaginações'], ref:'Jr 18', done:'Na casa do oleiro, Jeremias aprende que Deus pode refazer o vaso estragado, se ele se deixar moldar. Mas o povo endureceu e preferiu os próprios planos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Como o barro na mão do oleiro, assim sois vós na minha mão', ref:'Jr 18:6'}
  ]}
 ],
 notes:{
  roda:{tipo:'hist', t:'A roda do oleiro', p:['O oleiro trabalhava com duas rodas de pedra ligadas por um eixo: girava a de baixo com os pés e moldava o barro na de cima com as mãos (Jr 18:3). Olarias ficavam no vale perto de Jerusalém.','Quando o vaso estragou nas mãos dele, o oleiro não jogou o barro fora: amassou-o e fez outro vaso, como achou melhor (Jr 18:4).'], src:'Jr 18:1-4; Is 29:16; 45:9; 64:8.'},
  arrepende:{tipo:'teo', t:'Se a nação se converter', p:['Deus é o Oleiro soberano: o povo está nas suas mãos como barro (Jr 18:6). Mas a soberania de Deus não é fria: se uma nação anunciada para o juízo se arrepender, ele desiste do castigo; se uma nação abençoada se corromper, ele muda a bênção (Jr 18:7-10).','Foi o que aconteceu com Nínive (Jn 3:10). Paulo usa a imagem do oleiro para falar da soberania de Deus (Rm 9:20-21).'], src:'Jn 3:4-10; Jr 18:5-11; Rm 9:20-24; 2Tm 2:20-21.'},
  recusa2:{tipo:'teo', t:'Vinde, firamo-lo com a língua', p:['A resposta do povo foi desesperada: não adianta, vamos seguir os nossos planos (Jr 18:12). Deus se espanta: nem as nações fazem isso, abandonar a neve do Líbano por águas estranhas (Jr 18:13-15).','Os líderes decidiram atacar Jeremias com palavras (Jr 18:18). Ele então orou com dor, pedindo justiça (Jr 18:19-23), como em muitos salmos.'], src:'Jr 18:12-23; Sl 35; 109; Mt 26:59-61.'}
 },
 endTitle:'O oleiro e o barro', endText:'Deus disse a Jeremias: desça à casa do oleiro, e lá eu falarei com você. Jeremias desceu e viu o oleiro trabalhando na roda. O vaso que ele fazia estragou nas suas mãos, e ele fez outro vaso com o mesmo barro, do jeito que achou melhor. Então Deus disse: será que eu não posso fazer com vocês o mesmo que este oleiro, povo de Israel? Como o barro está nas mãos do oleiro, assim vocês estão nas minhas mãos. Se uma nação que ameacei se arrepender do seu mal, eu desisto do castigo. Mas o povo respondeu: não adianta, vamos seguir os nossos próprios planos. E os líderes disseram: venham, vamos atacar Jeremias com a língua.',
 events:[['Desce à casa do oleiro','Jr 18:2'],['Sobre as rodas','Jr 18:3'],['Fez outro vaso','Jr 18:4'],['Como o barro na mão do oleiro','Jr 18:6'],['Se a nação se converter','Jr 18:8'],['Firamo-lo com a língua','Jr 18:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ou não tem o oleiro poder sobre o barro?','Rm 9:21'],['Será vaso para honra, santificado e idôneo para uso do Senhor.','2Tm 2:21'],['Temos, porém, este tesouro em vasos de barro.','2Co 4:7']]},
 promessa:{t:'Deus pode refazer o vaso que se deixa moldar', ref:'Jr 18:4'},
 versiculo:{v:'Como o barro na mão do oleiro, assim sois vós na minha mão', ref:'Jr 18:6'},
 conversa:['O que o oleiro fez com o vaso estragado? (Jr 18:4)','Como o povo estava nas mãos de Deus? (Jr 18:6)','O que o povo respondeu? (Jr 18:12)'],
 read:'Leiam Jeremias 18:1-10 e 2 Timóteo 2:20-21. Perguntem: estou deixando Deus me moldar?',
 estudo:{
  leitura:'Isaías 64:8; Jeremias 18; Jonas 3:4-10; Romanos 9:19-24; 2 Coríntios 4:6-7; 2 Timóteo 2:20-21',
  interpretar:[
   {q:'O que a cena do oleiro ensina sobre Deus?',
    ops:['Que ele é soberano e pode refazer o vaso estragado','Que ele joga fora o barro que não serve logo na primeira vez','Que ele não pode mudar o barro depois de começar a moldar'],
    com:'Como o barro na mão do oleiro, assim sois vós na minha mão (Jr 18:6).', refs:'Jr 18:1-6'},
   {q:'Como a resposta da nação afeta a palavra de Deus em Jr 18:7-10?',
    com:'Se a nação se arrepende, Deus desiste do juízo; se se corrompe, ele desiste da bênção prometida (Jr 18:7-10).', refs:'Jr 18:7-10; Jn 3:10'},
   {q:'Como o povo respondeu ao chamado?',
    ops:['Disse que seguiria os próprios planos','Pediu perdão com jejum e pano de saco','Pediu um tempo para pensar melhor'],
    com:'Andaremos segundo as nossas imaginações (Jr 18:12).', refs:'Jr 18:11-12'}
  ],
  comparar:{t:'o oleiro', passagens:[
    {ref:'Is 64:8', t:'Nós, o barro, e tu, o nosso oleiro.'},
    {ref:'Jr 18:6', t:'Como o barro na mão do oleiro.'},
    {ref:'2Co 4:7', t:'Temos, porém, este tesouro em vasos de barro.'}],
   q:'O que essas passagens mostram?',
   com:'Somos barro frágil nas mãos de Deus, e ele coloca em nós um tesouro.'},
  cristo:'Na casa do oleiro, Deus mostrou que podia refazer o vaso estragado. Em Cristo, ele faz isso conosco: quem está em Cristo é nova criatura (2Co 5:17). Paulo diz que temos um tesouro, o conhecimento da glória de Deus na face de Cristo, em vasos de barro (2Co 4:6-7). Por ironia, o dinheiro da traição de Jesus comprou um "campo do oleiro" (Mt 27:7-10).',
  aplicar:['Entregue a Deus uma área "estragada" da sua vida para que ele a refaça.','Ore pedindo um coração moldável, e não endurecido.']
 }});

/* ===================== Jr 19–20 ===================== */
CAPS.push({...JUDA, id:'jr-12', title:'Jeremias 19–20: a botija quebrada; um fogo nos meus ossos', ref:'Jr 19–20',
 scenes:[
  {place:'A porta do Oleiro', ref:'Jr 19', bg:'luto', cue:'luto', flags:{gente:[{...JER, x:150},{id:'anciao',nm:'Ancião',k:'old',r:'laB',x:230}]},
   hot:[{n:'botija',x:300,y:240,label:'O vale do filho de Hinom'}], beats:[
    {nar:'Vai e compra uma botija de oleiro, e leva contigo alguns dos anciãos do povo, e sai ao vale do filho de Hinom. Então, quebrarás a botija à vista dos homens.', ref:'Jr 19:1-2,10'},
    {game:'lacuna', w:'botija', ops:['lâmpada','espada']},
    {nar:'Assim quebrantarei eu a este povo e a esta cidade, como se quebra o vaso do oleiro, que não pode mais refazer-se.', ref:'Jr 19:11'},
    {game:'texto', q:'O que a botija quebrada significava?', ops:['Que Jerusalém seria quebrada sem conserto','Que o oleiro era ruim','Que haveria festa'], ref:'Jr 19:11', tip:'Barro cozido não se refaz.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pasur e o tronco', ref:'Jr 20:1-6', bg:'templo', cue:'luto', flags:{gente:[{id:'pasur',nm:'Pasur',r:'laB',x:170},{...JER, x:240}]},
   hot:[{n:'pasur',x:300,y:240,label:'Terror por todos os lados'}], beats:[
    {nar:'E Pasur, filho de Imer, o sacerdote, que era presidente na Casa do Senhor, feriu o profeta Jeremias e o meteu no tronco que estava na porta superior de Benjamim.', ref:'Jr 20:1-2'},
    {game:'lacuna', w:'tronco', ops:['palácio','barco']},
    {game:'texto', q:'O que Pasur fez com Jeremias?', ops:['Bateu nele e o prendeu no tronco','Fez dele sacerdote','Ouviu e se arrependeu'], ref:'Jr 20:2', tip:'Um sacerdote contra o profeta.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como fogo ardente', ref:'Jr 20:7-18', bg:'luto', cue:'luto', flags:{gente:[{...JER, x:200, ex:'chora'}]},
   hot:[{n:'fogo2',x:300,y:240,label:'Não posso me calar'}], beats:[
    {who:'Jeremias', t:'Então, disse eu: Não me lembrarei dele e não falarei mais no seu nome; mas isso foi no meu coração como fogo ardente, encerrado nos meus ossos; e estou fatigado de sofrer e não posso.', ref:'Jr 20:9'},
    {game:'lacuna', w:'fogo', ops:['gelo','pedra']},
    {nar:'Mas o Senhor está comigo como um valente terrível; por isso, tropeçarão os meus perseguidores. Cantai ao Senhor, louvai ao Senhor, pois livrou a alma do necessitado.', ref:'Jr 20:11,13'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Compra uma botija de oleiro','Quebra a botija no vale de Hinom','Pasur põe Jeremias no tronco','Não falarei mais no seu nome','Mas foi como fogo nos meus ossos','O Senhor está comigo como valente terrível'], ref:'Jr 19–20', done:'Jeremias quebrou a botija diante dos anciãos e foi preso no tronco. Quis desistir, mas a Palavra ardia como fogo nos seus ossos. No meio da dor, ele louvou o Deus que livra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor está comigo como um valente terrível', ref:'Jr 20:11'}
  ]}
 ],
 notes:{
  botija:{tipo:'hist', t:'O vale do filho de Hinom', p:['Agora Jeremias leva uma botija já cozida, não barro mole. No vale do filho de Hinom, onde filhos eram queimados a Baal, ele a quebra diante dos anciãos e sacerdotes (Jr 19:1-10).','Barro mole se refaz na roda (Jr 18); barro cozido, quebrado, não tem conserto. Assim seria a cidade, e o vale passaria a se chamar "vale da Matança" (Jr 19:6,11).'], src:'2Rs 23:10; Jr 7:31-32; 18:1-6; 19.'},
  pasur:{tipo:'hist', t:'Terror por todos os lados', p:['Pasur, sacerdote e chefe da guarda do templo, mandou bater em Jeremias e prendê-lo no tronco, um instrumento que travava pés e mãos, numa porta pública (Jr 20:1-2).','Solto no dia seguinte, Jeremias deu a Pasur um novo nome: Magor-Missabibe, "terror por todos os lados", e anunciou que ele seria levado à Babilônia (Jr 20:3-6). Foi a primeira vez que Babilônia foi nomeada no livro.'], src:'Jr 20:1-6; 2Cr 36:16; At 16:24.'},
  fogo2:{tipo:'teo', t:'Não posso me calar', p:['Jeremias desabafa com uma honestidade rara: tu me persuadiste, e eu me deixei persuadir; sou motivo de riso o dia inteiro (Jr 20:7). Ele decidiu parar de falar, mas a palavra queimava como fogo nos ossos (Jr 20:9).','Logo em seguida, ele confia e louva: o Senhor está comigo como um guerreiro valente (Jr 20:11-13). E depois volta à dor: maldito o dia em que nasci (Jr 20:14-18). A fé de Jeremias convivia com a angústia, como a de Jó.'], src:'Jó 3; Jr 20:7-18; Lc 24:32; At 4:20; 1Co 9:16.'}
 },
 endTitle:'Fogo nos ossos', endText:'Deus mandou Jeremias comprar uma botija de barro, chamar anciãos e sacerdotes e ir ao vale do filho de Hinom, onde o povo queimava os filhos a Baal. Lá ele quebrou a botija diante deles e disse: assim Deus vai quebrar este povo e esta cidade, como um vaso que não se pode consertar. Quando Pasur, sacerdote e chefe do templo, ouviu, mandou bater em Jeremias e prendê-lo no tronco na porta de Benjamim. Jeremias desabafou com Deus: sou motivo de riso o dia todo. Decidi não falar mais no teu nome, mas a tua palavra ficou no meu coração como fogo ardendo nos meus ossos, e não consegui segurar. Mas o Senhor está comigo como um guerreiro poderoso. Cantem ao Senhor, porque ele livra o necessitado.',
 events:[['A botija de oleiro','Jr 19:1'],['O vale do filho de Hinom','Jr 19:2'],['A botija quebrada','Jr 19:10'],['Pasur e o tronco','Jr 20:2'],['Fogo nos ossos','Jr 20:9'],['Como valente terrível','Jr 20:11']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não podemos deixar de falar do que temos visto e ouvido.','At 4:20'],['Ai de mim, se não anunciar o evangelho!','1Co 9:16'],['Porventura, não ardia em nós o nosso coração?','Lc 24:32']]},
 promessa:{t:'O Senhor está com o seu servo como valente guerreiro', ref:'Jr 20:11'},
 versiculo:{v:'O Senhor está comigo como um valente terrível', ref:'Jr 20:11'},
 conversa:['O que Jeremias quebrou no vale? (Jr 19:10)','O que Pasur fez com ele? (Jr 20:2)','Como a palavra era no coração de Jeremias? (Jr 20:9)'],
 read:'Leiam Jeremias 20:7-13 e Atos 4:18-20. Perguntem: a Palavra de Deus arde em mim de tal forma que não consigo calar?',
 estudo:{
  leitura:'Jeremias 18:1-6; 19–20; Jó 3:1-11; Lucas 24:13-32; Atos 4:13-20; 1 Coríntios 9:16',
  interpretar:[
   {q:'Qual é a diferença entre a lição de Jr 18 e a de Jr 19?',
    ops:['Barro mole pode ser refeito; vaso cozido quebrado não tem conserto','O oleiro de Jr 18 era israelita; o de Jr 19 era um estrangeiro da Babilônia','Em Jr 18 o vaso era grande e caro; em Jr 19 era pequeno e barato'],
    com:'Como se quebra o vaso do oleiro, que não pode mais refazer-se (Jr 19:11).', refs:'Jr 18:4; 19:10-11'},
   {q:'Por que Jeremias não conseguiu parar de profetizar?',
    com:'Porque a palavra de Deus ardia como fogo encerrado nos seus ossos (Jr 20:9).', refs:'Jr 20:7-9'},
   {q:'Como Jeremias passa da dor ao louvor?',
    ops:['Lembrando que o Senhor está com ele como valente guerreiro','Esquecendo o que sofreu e mudando a mensagem para agradar o povo','Recebendo do rei um presente e um pedido público de desculpas'],
    com:'Mas o Senhor está comigo como um valente terrível... Cantai ao Senhor (Jr 20:11,13).', refs:'Jr 20:11-13'}
  ],
  comparar:{t:'não posso calar', passagens:[
    {ref:'Jr 20:9', t:'Foi no meu coração como fogo ardente, encerrado nos meus ossos.'},
    {ref:'At 4:20', t:'Não podemos deixar de falar do que temos visto e ouvido.'},
    {ref:'1Co 9:16', t:'Ai de mim, se não anunciar o evangelho!'}],
   q:'O que essas passagens mostram?',
   com:'Quem foi tocado pela Palavra de Deus não consegue guardá-la só para si.'},
  cristo:'Jeremias foi batido e preso por um sacerdote do templo por anunciar a palavra de Deus. Jesus também foi preso a mando dos sacerdotes, esbofeteado e escarnecido (Mt 26:57-68). Depois da ressurreição, os discípulos disseram: não ardia o nosso coração enquanto ele nos explicava as Escrituras? (Lc 24:32). A palavra de Cristo é o fogo que não se apaga.',
  aplicar:['Conte a alguém uma verdade de Deus que tem "ardido" no seu coração.','Leve a Deus a sua dor com honestidade, como Jeremias, e termine em louvor.']
 }});

})();
