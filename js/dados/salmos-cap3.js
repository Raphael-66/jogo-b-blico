/* Salmos por blocos, lote 3: Sl 42 – 68 (sem o 51). */
window.CAPS = window.CAPS || [];
(function(){
const REINO = {era:'reino', eraName:'O reino: Samuel, Saul e Davi'}, JUDA = {era:'juda', eraName:'Judá sozinho: de Ezequias à queda de Jerusalém'};
const DAVI = {id:'davi', nm:'Davi', r:'laE'}, CORA = {id:'cora', nm:'Filho de Corá', r:'laA'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:110},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:170},{id:'povo',nm:'Israelita',r:'laA',x:230},{id:'povo',nm:'Israelita',k:'old',r:'laD',x:290}];

/* ===================== Sl 42–45 ===================== */
CAPS.push({...REINO, id:'sl-15', title:'Salmos 42–45: como o cervo brama pelas correntes das águas', ref:'Sl 42–45',
 scenes:[
  {place:'Como o cervo', ref:'Sl 42:1-5', bg:'jordao', cue:'sonho', flags:{gente:[{...CORA, x:200}]},
   hot:[{n:'cervo',x:300,y:240,label:'Longe da casa de Deus'}], beats:[
    {who:'Os filhos de Corá', t:'Como o cervo brama pelas correntes das águas, assim suspira a minha alma por ti, ó Deus! A minha alma tem sede de Deus, do Deus vivo.', ref:'Sl 42:1-2'},
    {game:'lacuna', w:'cervo', ops:['leão','pássaro']},
    {who:'Os filhos de Corá', t:'Por que estás abatida, ó minha alma, e por que te perturbas em mim? Espera em Deus, pois ainda o louvarei.', ref:'Sl 42:5'},
    {game:'texto', q:'Com quem o salmista fala em Salmo 42:5?', ops:['Com a própria alma','Com o rei','Com os inimigos'], ref:'Sl 42:5', tip:'Ele prega para si mesmo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Envia a tua luz', ref:'Sl 43–44', bg:'estrada', cue:'alianca', flags:{gente:[{...CORA, x:200}]},
   hot:[{n:'luz2',x:300,y:240,label:'Ao monte santo'}], beats:[
    {who:'Os filhos de Corá', t:'Envia a tua luz e a tua verdade, para que me guiem e me levem ao teu santo monte e aos teus tabernáculos.', ref:'Sl 43:3'},
    {game:'lacuna', w:'verdade', ops:['espada','riqueza']},
    {nar:'O Salmo 44 lembra as vitórias antigas, que não vieram pela espada, mas pela destra de Deus e pela luz do seu rosto, e pergunta por que agora o povo sofre.', ref:'Sl 44:3,23'},
    {game:'texto', q:'O que o salmista pede que Deus envie no Salmo 43:3?', ops:['A sua luz e a sua verdade','Um exército','Chuva'], ref:'Sl 43:3', tip:'Para o guiarem ao monte santo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O teu trono, ó Deus', ref:'Sl 45', bg:'palacio', cue:'alianca', flags:{gente:[{id:'rei',nm:'O Rei',r:'laB',x:170,s:1.08},{id:'noiva',nm:'A noiva',k:'woman',r:'laE',x:240}]},
   hot:[{n:'casamento',x:300,y:240,label:'Um cântico de casamento real'}], beats:[
    {who:'Os filhos de Corá', t:'Tu és mais formoso do que os filhos dos homens; a graça se derramou em teus lábios.', ref:'Sl 45:2'},
    {who:'Os filhos de Corá', t:'O teu trono, ó Deus, é eterno e perpétuo; o cetro do teu reino é um cetro de equidade.', ref:'Sl 45:6'},
    {game:'lacuna', w:'trono', ops:['palácio','exército']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Como o cervo brama pelas águas','A minha alma tem sede de Deus','Por que estás abatida, ó minha alma?','Envia a tua luz e a tua verdade','Tu és mais formoso que os filhos dos homens','O teu trono, ó Deus, é eterno'], ref:'Sl 42–45', done:'A sede de Deus leva a pedir luz e verdade, e a sede é saciada no Rei mais formoso, cujo trono é eterno.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Como o cervo brama pelas correntes das águas, assim suspira a minha alma por ti, ó Deus!', ref:'Sl 42:1'}
  ]}
 ],
 notes:{
  cervo:{tipo:'hist', t:'Longe da casa de Deus', p:['Os filhos de Corá eram levitas cantores e porteiros do templo (1Cr 9:19; 26:1). O autor do Salmo 42 está longe de Jerusalém, na região do Jordão e do Hermom (Sl 42:6), lembrando quando ia com a multidão à casa de Deus (Sl 42:4).','O refrão aparece três vezes: por que estás abatida, ó minha alma? Espera em Deus (Sl 42:5,11; 43:5). Ele não nega a tristeza, mas fala com a própria alma e a manda esperar.'], src:'1Cr 9:19; Sl 42; 43; 84:1-2.'},
  luz2:{tipo:'teo', t:'Ao monte santo', p:['O Salmo 43 continua o 42 e pede que a luz e a verdade de Deus o levem de volta ao altar, onde Deus é a sua "grande alegria" (Sl 43:3-4).','O Salmo 44 é um lamento do povo: os pais venceram por Deus, não pela espada; agora o povo sofre sem saber por quê. Paulo cita o verso 22: por amor de ti somos entregues à morte (Rm 8:36), e responde que nada nos separa do amor de Deus.'], src:'Sl 43; 44; Rm 8:35-39.'},
  casamento:{tipo:'teo', t:'Um cântico de casamento real', p:['O Salmo 45 celebra o casamento do rei: ele é formoso, vitorioso e justo, e a noiva é chamada a deixar a casa do pai e honrar o rei (Sl 45:2-11).','O salmo chama o rei de "Deus": o teu trono, ó Deus, é eterno (Sl 45:6). Hebreus aplica este verso ao Filho, acima dos anjos (Hb 1:8-9). A noiva lembra a igreja, a esposa de Cristo (Ef 5:25-27; Ap 19:7).'], src:'Sl 45; Hb 1:8-9; Ef 5:25-32; Ap 19:7-9.'}
 },
 endTitle:'Sede de Deus', endText:'Os filhos de Corá, cantores do templo, escreveram estes salmos. Um deles, longe de Jerusalém, cantou: como a corça anseia pelas águas correntes, assim a minha alma anseia por ti, ó Deus; tenho sede do Deus vivo. E falou à própria alma: por que você está abatida? Espere em Deus, porque ainda vou louvá-lo. Pediu: envia a tua luz e a tua verdade para me guiarem ao teu monte santo. O Salmo 45 é um cântico de casamento do rei: tu és o mais belo dos homens; o teu trono, ó Deus, é eterno. Hebreus diz que esse verso fala de Jesus.',
 events:[['Como o cervo','Sl 42:1'],['Sede do Deus vivo','Sl 42:2'],['Por que estás abatida?','Sl 42:5'],['Envia a tua luz','Sl 43:3'],['Mais formoso','Sl 45:2'],['O teu trono, ó Deus','Sl 45:6']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Se alguém tem sede, que venha a mim e beba.','Jo 7:37'],['Mas, do Filho, diz: Ó Deus, o teu trono subsiste pelos séculos dos séculos.','Hb 1:8'],['Vindas são as bodas do Cordeiro.','Ap 19:7']]},
 promessa:{t:'Quem espera em Deus ainda o louvará', ref:'Sl 42:5'},
 versiculo:{v:'Como o cervo brama pelas correntes das águas, assim suspira a minha alma por ti, ó Deus!', ref:'Sl 42:1'},
 conversa:['Com o que o salmista compara a sua sede de Deus? (Sl 42:1)','O que ele diz à própria alma? (Sl 42:5)','A quem Hebreus aplica o Salmo 45:6? (Hb 1:8)'],
 read:'Leiam o Salmo 42 e João 7:37-38. Perguntem: eu tenho sede de Deus?',
 estudo:{
  leitura:'Salmos 42–45; João 4:13-14; 7:37-38; Romanos 8:35-39; Hebreus 1:8-9; Apocalipse 19:6-9',
  interpretar:[
   {q:'Por que o salmista se sentia abatido?',
    ops:['Estava longe da casa de Deus e os inimigos zombavam','Estava doente, e nenhum dos seus amigos foi visitá-lo','Tinha pecado contra o rei e esperava ser castigado'],
    com:'Onde está o teu Deus? ... Lembro-me... de como ia com a multidão à Casa de Deus (Sl 42:3-4).', refs:'Sl 42:3-6'},
   {q:'O que o refrão do Salmo 42 ensina?',
    com:'A falar com a própria alma e a mandá-la esperar em Deus, em vez de só ouvir os sentimentos (Sl 42:5,11).', refs:'Sl 42:5,11; 43:5'},
   {q:'Quem é o Rei do Salmo 45, segundo Hebreus?',
    ops:['O Filho de Deus, Jesus','O rei Salomão, filho de Davi','O sumo sacerdote Arão'],
    com:'Do Filho, diz: Ó Deus, o teu trono subsiste pelos séculos dos séculos (Hb 1:8).', refs:'Sl 45:6-7; Hb 1:8-9'}
  ],
  comparar:{t:'a sede', passagens:[
    {ref:'Sl 42:2', t:'A minha alma tem sede de Deus, do Deus vivo.'},
    {ref:'Sl 63:1', t:'A minha alma tem sede de ti... em terra seca e cansada.'},
    {ref:'Jo 7:37', t:'Se alguém tem sede, que venha a mim e beba.'}],
   q:'O que essas passagens mostram?',
   com:'A sede de Deus dos salmos encontra água em Jesus.'},
  cristo:'O salmista tinha sede do Deus vivo como o cervo tem sede de água. Jesus se levantou na festa e clamou: se alguém tem sede, venha a mim e beba (Jo 7:37). E ele é o Rei do Salmo 45, mais formoso que os filhos dos homens, cujo trono é eterno (Hb 1:8), que ama a sua igreja como o noivo ama a noiva (Ef 5:25).',
  aplicar:['Quando estiver abatido, fale com a sua alma: espera em Deus.','Ore pedindo: envia a tua luz e a tua verdade para me guiarem.']
 }});

/* ===================== Sl 46–48 ===================== */
CAPS.push({...JUDA, id:'sl-16', title:'Salmos 46–48: Deus é o nosso refúgio e fortaleza', ref:'Sl 46–48',
 scenes:[
  {place:'Ainda que a terra se mude', ref:'Sl 46:1-3', bg:'redemoinho', cue:'alianca', flags:{},
   hot:[{n:'refugio2',x:300,y:240,label:'Castelo forte'}], beats:[
    {nar:'Deus é o nosso refúgio e fortaleza, socorro bem presente na angústia. Pelo que não temeremos, ainda que a terra se mude, e ainda que os montes se transportem para o meio dos mares.', ref:'Sl 46:1-2'},
    {game:'lacuna', w:'refúgio', ops:['juiz','problema']},
    {game:'texto', q:'Por que o povo não teme, mesmo se a terra tremer?', ops:['Porque Deus é o seu refúgio e socorro presente','Porque é forte','Porque não acredita em terremotos'], ref:'Sl 46:1-2', tip:'Socorro bem presente.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um rio que alegra a cidade', ref:'Sl 46:4-11', bg:'jordao', cue:'alianca', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'rio',x:300,y:240,label:'Aquietai-vos'}], beats:[
    {nar:'Há um rio cujas correntes alegram a cidade de Deus, o santuário das moradas do Altíssimo. Deus está no meio dela; não será abalada.', ref:'Sl 46:4-5'},
    {who:'O Senhor', t:'Aquietai-vos e sabei que eu sou Deus; serei exaltado entre as nações; serei exaltado sobre a terra.', ref:'Sl 46:10'},
    {game:'lacuna', w:'Aquietai-vos', ops:['Correi','Lutai']},
    {nar:'O Senhor dos Exércitos está conosco; o Deus de Jacó é o nosso refúgio.', ref:'Sl 46:11'},
    {game:'texto', q:'O que Deus manda fazer em Salmo 46:10?', ops:['Aquietar-se e saber que ele é Deus','Fugir para o monte','Fazer guerra'], ref:'Sl 46:10', tip:'Parar de lutar sozinho.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Grande é o Senhor', ref:'Sl 47–48', bg:'portas', cue:'alianca', flags:{aberto:true, gloria:true, gente:POVO},
   hot:[{n:'siao',x:300,y:240,label:'Contai as suas torres'}], beats:[
    {nar:'Batei palmas, todos os povos; aclamai a Deus com voz de triunfo. Grande é o Senhor e mui digno de louvor, na cidade do nosso Deus, no seu monte santo.', ref:'Sl 47:1; 48:1'},
    {game:'lacuna', w:'Grande', ops:['Calado','Distante']},
    {nar:'Porque este Deus é o nosso Deus para sempre; ele será o nosso guia até à morte.', ref:'Sl 48:14'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Deus é o nosso refúgio e fortaleza','Ainda que a terra se mude','Há um rio que alegra a cidade','Aquietai-vos e sabei que eu sou Deus','Batei palmas, todos os povos','Este Deus é o nosso Deus para sempre'], ref:'Sl 46–48', done:'Quando tudo treme, Deus está no meio da sua cidade. Ele manda aquietar e é o guia do seu povo para sempre.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Deus é o nosso refúgio e fortaleza, socorro bem presente na angústia', ref:'Sl 46:1'}
  ]}
 ],
 notes:{
  refugio2:{tipo:'hist', t:'Castelo forte', p:['Muitos ligam os Salmos 46–48 ao livramento de Jerusalém no tempo de Ezequias, quando o exército de Senaqueribe cercou a cidade e o anjo do Senhor o feriu (2Rs 19:32-35). Por isso o estudo está na era de Judá sozinho.','Martinho Lutero escreveu o hino "Castelo forte é nosso Deus" inspirado no Salmo 46. Mesmo que a terra e os montes se movam, Deus permanece (Sl 46:2-3).'], src:'2Rs 18–19; Sl 46:1-3; Is 37:33-36.'},
  rio:{tipo:'teo', t:'Aquietai-vos', p:['Jerusalém não tinha um grande rio, só a fonte de Giom e o túnel de Ezequias. Mas o salmo fala de um rio que alegra a cidade: a presença de Deus no meio dela (Sl 46:4-5). Ezequiel e Apocalipse veem um rio saindo do templo e do trono (Ez 47:1-12; Ap 22:1).','"Aquietai-vos" quer dizer: parem, soltem as armas, reconheçam quem é Deus (Sl 46:10). O refrão "o Senhor dos Exércitos está conosco" aparece duas vezes (Sl 46:7,11).'], src:'Sl 46:4-11; Is 8:6; Ez 47:1-12; Ap 22:1-2.'},
  siao:{tipo:'teo', t:'Contai as suas torres', p:['O Salmo 47 chama todos os povos a bater palmas ao Rei de toda a terra (Sl 47:1-2,7-9). O Salmo 48 celebra Sião: reis se juntaram contra ela, viram, se espantaram e fugiram (Sl 48:4-6).','O povo é convidado a dar a volta na cidade, contar as torres e contar às gerações seguintes: este Deus é o nosso Deus para sempre (Sl 48:12-14).'], src:'Sl 47; 48; Hb 12:22; Ap 21:2-3.'}
 },
 endTitle:'O Senhor dos Exércitos está conosco', endText:'Estes salmos celebram Deus protegendo Jerusalém, talvez no tempo em que o exército assírio cercou a cidade. Deus é o nosso refúgio e a nossa fortaleza, socorro sempre presente na angústia; por isso não temeremos, mesmo que a terra trema e os montes caiam no mar. Há um rio que alegra a cidade de Deus; Deus está no meio dela, e ela não será abalada. Deus diz: aquietem-se e saibam que eu sou Deus. O Senhor dos Exércitos está conosco. Todos os povos, batam palmas! Grande é o Senhor; este Deus é o nosso Deus para sempre e nos guiará até o fim.',
 events:[['Refúgio e fortaleza','Sl 46:1'],['Ainda que a terra se mude','Sl 46:2'],['Um rio que alegra','Sl 46:4'],['Aquietai-vos','Sl 46:10'],['Batei palmas','Sl 47:1'],['Nosso Deus para sempre','Sl 48:14']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eis que eu estou convosco todos os dias, até à consumação dos séculos.','Mt 28:20'],['Chegastes ao monte Sião e à cidade do Deus vivo.','Hb 12:22'],['Mostrou-me o rio puro da água da vida... que procedia do trono de Deus e do Cordeiro.','Ap 22:1']]},
 promessa:{t:'O Senhor dos Exércitos está conosco', ref:'Sl 46:7,11'},
 versiculo:{v:'Deus é o nosso refúgio e fortaleza, socorro bem presente na angústia', ref:'Sl 46:1'},
 conversa:['O que Deus é para o seu povo? (Sl 46:1)','O que alegra a cidade de Deus? (Sl 46:4)','O que Deus manda em Sl 46:10?'],
 read:'Leiam o Salmo 46 e Mateus 28:20. Perguntem: quando tudo treme, onde está a minha segurança?',
 estudo:{
  leitura:'2 Reis 19:32-37; Salmos 46–48; Isaías 37:33-36; Mateus 28:18-20; Hebreus 12:22-24; Apocalipse 22:1-5',
  interpretar:[
   {q:'O que mantém a cidade firme quando tudo treme?',
    ops:['Deus está no meio dela','Os seus muros são altos','O seu rei nunca dorme'],
    com:'Deus está no meio dela; não será abalada (Sl 46:5).', refs:'Sl 46:4-7'},
   {q:'O que significa "aquietai-vos e sabei que eu sou Deus"?',
    com:'Parar de lutar com as próprias forças e reconhecer que Deus governa e será exaltado entre as nações (Sl 46:10).', refs:'Sl 46:8-11'},
   {q:'O que o povo devia contar às gerações seguintes?',
    ops:['Que este Deus é o nosso Deus para sempre e nos guia','Que Sião tinha as torres mais altas de todas as cidades','Que os reis inimigos voltariam no ano seguinte'],
    com:'Para que o conteis à geração seguinte. Porque este Deus é o nosso Deus para sempre (Sl 48:13-14).', refs:'Sl 48:12-14'}
  ],
  comparar:{t:'Deus conosco', passagens:[
    {ref:'Sl 46:7', t:'O Senhor dos Exércitos está conosco.'},
    {ref:'Is 7:14', t:'Chamará o seu nome Emanuel.'},
    {ref:'Mt 1:23', t:'Emanuel, que traduzido é: Deus conosco.'}],
   q:'O que essas passagens mostram?',
   com:'O refrão do Salmo 46 vira um nome: Jesus é Deus conosco.'},
  cristo:'O refrão do Salmo 46 diz: o Senhor dos Exércitos está conosco. Em Jesus, isso virou nome: Emanuel, Deus conosco (Mt 1:23). Ele acalmou a tempestade com uma palavra (Mc 4:39) e prometeu estar com os seus todos os dias (Mt 28:20). O rio que alegra a cidade de Deus sai do trono de Deus e do Cordeiro (Ap 22:1).',
  aplicar:['Ore o Salmo 46:1 quando algo na sua vida "tremer".','Pare alguns minutos hoje em silêncio diante de Deus (Sl 46:10).']
 }});

/* ===================== Sl 49–50 ===================== */
CAPS.push({...REINO, id:'sl-17', title:'Salmos 49–50: o resgate da alma e o juízo de Deus', ref:'Sl 49–50',
 scenes:[
  {place:'Nenhum pode remir o seu irmão', ref:'Sl 49:1-12', bg:'palacio', cue:'luto', flags:{tesouro:true, gente:[{id:'rico',nm:'O rico',r:'laB',x:200}]},
   hot:[{n:'resgate2',x:300,y:240,label:'Caro é o resgate da alma'}], beats:[
    {nar:'Nenhum deles, de modo algum, pode remir a seu irmão ou dar a Deus o resgate dele. Pois a redenção da sua alma é caríssima.', ref:'Sl 49:7-8'},
    {game:'lacuna', w:'resgate', ops:['salário','imposto']},
    {nar:'Os ricos dão às suas terras os próprios nomes, mas o homem que vive em honra e não tem entendimento é semelhante aos animais, que perecem.', ref:'Sl 49:11-12'},
    {game:'texto', q:'O que a riqueza não consegue comprar, segundo o Salmo 49?', ops:['O resgate da alma diante de Deus','Uma casa','Comida'], ref:'Sl 49:7-8', tip:'É caro demais.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Deus remirá a minha alma', ref:'Sl 49:13-20', bg:'ceu', cue:'alianca', flags:{gente:[{id:'justo',nm:'O justo',r:'laC',x:200}]},
   hot:[{n:'sepultura',x:300,y:240,label:'Do poder da sepultura'}], beats:[
    {nar:'Mas Deus remirá a minha alma do poder da sepultura, pois me receberá.', ref:'Sl 49:15'},
    {game:'lacuna', w:'remirá', ops:['julgará','esquecerá']},
    {game:'texto', q:'Quem pode resgatar a alma, já que o homem não pode?', ops:['Somente Deus','O rei','O sacerdote com ouro'], ref:'Sl 49:7,15', tip:'O que ninguém pode, Deus faz.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Invoca-me no dia da angústia', ref:'Sl 50', bg:'redemoinho', cue:'alianca', flags:{},
   hot:[{n:'juizo2',x:300,y:240,label:'Meu é todo animal da selva'}], beats:[
    {who:'O Senhor', t:'Porque meu é todo animal da selva e as alimárias sobre milhares de montanhas. Oferece a Deus sacrifício de louvor e paga ao Altíssimo os teus votos.', ref:'Sl 50:10,14'},
    {who:'O Senhor', t:'E invoca-me no dia da angústia; eu te livrarei, e tu me glorificarás.', ref:'Sl 50:15'},
    {game:'lacuna', w:'angústia', ops:['festa','colheita']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Nenhum pode remir a seu irmão','A redenção da alma é caríssima','Deus remirá a minha alma','Meu é todo animal da selva','Oferece sacrifício de louvor','Invoca-me no dia da angústia'], ref:'Sl 49–50', done:'O dinheiro não paga a alma; só Deus a resgata. E ele não precisa dos nossos bois: quer louvor, gratidão e que o chamemos na angústia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E invoca-me no dia da angústia; eu te livrarei, e tu me glorificarás', ref:'Sl 50:15'}
  ]}
 ],
 notes:{
  resgate2:{tipo:'teo', t:'Caro é o resgate da alma', p:['O Salmo 49 é um ensino de sabedoria dos filhos de Corá para ricos e pobres (Sl 49:1-4). Nenhuma riqueza paga a Deus o resgate de uma vida: o preço é alto demais (Sl 49:7-9).','Os ricos põem o próprio nome em terras, mas morrem e não levam nada (Sl 49:11,17). Jesus perguntou: que dará o homem em recompensa da sua alma? (Mc 8:37).'], src:'Sl 49:1-12; Mc 8:36-37; Lc 12:16-21; 1Tm 6:7.'},
  sepultura:{tipo:'teo', t:'Do poder da sepultura', p:['O ponto alto do salmo é o verso 15: mas Deus remirá a minha alma do poder da sepultura, porque me receberá. É uma esperança que vai além da morte (Sl 49:15).','O que nenhum irmão pode pagar, Deus paga. No Novo Testamento, o preço tem nome: o sangue de Cristo (1Pe 1:18-19).'], src:'Sl 49:13-20; 73:24; Mc 10:45; 1Pe 1:18-19.'},
  juizo2:{tipo:'teo', t:'Meu é todo animal da selva', p:['No Salmo 50, de Asafe, Deus convoca o céu e a terra para julgar o seu povo (Sl 50:1-6). Ele não precisa dos animais dos sacrifícios: todos já são dele (Sl 50:9-12).','O que Deus quer é gratidão, fidelidade e que o povo o chame na angústia (Sl 50:14-15). Ele repreende quem recita a aliança mas vive na mentira (Sl 50:16-21).'], src:'Sl 50; 1Sm 15:22; Os 6:6; Hb 13:15.'}
 },
 endTitle:'O resgate que só Deus paga', endText:'O Salmo 49 ensina ricos e pobres: ninguém consegue pagar a Deus o resgate da vida de um irmão, porque o preço da alma é caríssimo. Os ricos dão o próprio nome às terras, mas morrem como todos e não levam nada. Mas Deus resgatará a minha alma do poder da sepultura e me receberá. No Salmo 50, Deus fala ao seu povo: todos os animais da floresta e do campo já são meus; eu não preciso dos seus bois. Ofereça a Deus gratidão e cumpra o que prometeu. Chame-me no dia da angústia: eu o livrarei, e você me glorificará.',
 events:[['Ninguém pode remir o irmão','Sl 49:7'],['A redenção é caríssima','Sl 49:8'],['Deus remirá a minha alma','Sl 49:15'],['Meu é todo animal','Sl 50:10'],['Sacrifício de louvor','Sl 50:14'],['Invoca-me no dia da angústia','Sl 50:15']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Que daria o homem pelo resgate da sua alma?','Mc 8:37'],['Não foi com coisas corruptíveis, como prata ou ouro, que fostes resgatados... mas com o precioso sangue de Cristo.','1Pe 1:18-19'],['Ofereçamos sempre, por ele, a Deus sacrifício de louvor.','Hb 13:15']]},
 promessa:{t:'Quem invoca o Senhor na angústia é livrado', ref:'Sl 50:15'},
 versiculo:{v:'E invoca-me no dia da angústia; eu te livrarei, e tu me glorificarás', ref:'Sl 50:15'},
 conversa:['O que ninguém pode pagar? (Sl 49:7-8)','Quem remirá a alma? (Sl 49:15)','O que Deus pede no Salmo 50:15?'],
 read:'Leiam o Salmo 49:6-15 e 1 Pedro 1:18-19. Perguntem: com o que fui resgatado?',
 estudo:{
  leitura:'Salmos 49–50; Marcos 8:34-37; 10:45; Lucas 12:15-21; Hebreus 13:15-16; 1 Pedro 1:17-21',
  interpretar:[
   {q:'Por que ninguém pode resgatar o irmão?',
    ops:['O preço da alma é alto demais para qualquer riqueza','O irmão precisa pagar sozinho com o fruto do seu trabalho','A lei só deixava resgatar os parentes que eram pobres'],
    com:'A redenção da sua alma é caríssima, e cessará para sempre (Sl 49:8).', refs:'Sl 49:7-9'},
   {q:'Que esperança aparece em Salmo 49:15?',
    com:'Que Deus mesmo resgatará a alma da morte e receberá o justo (Sl 49:15).', refs:'Sl 49:15'},
   {q:'O que Deus quer do seu povo no Salmo 50?',
    ops:['Gratidão, fidelidade e que o chamem na angústia','Mais bezerros e bodes, oferecidos todos os dias no altar','Um templo mais belo e um número maior de sacerdotes'],
    com:'Oferece a Deus sacrifício de louvor... e invoca-me no dia da angústia (Sl 50:14-15).', refs:'Sl 50:7-15,23'}
  ],
  comparar:{t:'o preço do resgate', passagens:[
    {ref:'Sl 49:7', t:'Nenhum deles... pode remir a seu irmão.'},
    {ref:'Mc 10:45', t:'O Filho do Homem... veio... para dar a sua vida em resgate de muitos.'},
    {ref:'1Pe 1:18-19', t:'Não... com prata ou ouro... mas com o precioso sangue de Cristo.'}],
   q:'O que essas passagens mostram?',
   com:'O resgate que nenhum homem podia pagar foi pago por Jesus.'},
  cristo:'Nenhum irmão pode pagar o resgate da alma do outro, porque o preço é alto demais. Jesus, o nosso irmão mais velho, pagou: deu a sua vida em resgate de muitos (Mc 10:45), não com prata ou ouro, mas com o seu precioso sangue (1Pe 1:18-19). Por isso, Deus resgata a nossa alma do poder da sepultura.',
  aplicar:['Agradeça hoje a Jesus pelo preço que ele pagou por você.','Num momento de angústia, ore o Salmo 50:15.']
 }});

/* ===================== Sl 52–55 ===================== */
CAPS.push({...REINO, id:'sl-18', title:'Salmos 52–55: salmos de Doegue e dos zifeus', ref:'Sl 52–55',
 scenes:[
  {place:'Como oliveira verde', ref:'Sl 52–53', bg:'tabernaculo', cue:'alianca', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'doegue',x:300,y:240,label:'O traidor de Nobe'}], beats:[
    {nar:'Salmo de Davi, quando o edomita Doegue foi avisar Saul: Davi foi à casa de Aimeleque.', ref:'1Sm 22:9; Sl 52:1'},
    {who:'Davi', t:'Mas eu sou como a oliveira verde na Casa de Deus; confio na misericórdia de Deus para sempre, eternamente.', ref:'Sl 52:8'},
    {game:'lacuna', w:'oliveira', ops:['pedra','palha']},
    {game:'texto', q:'Com o que Davi se compara no Salmo 52?', ops:['Com uma oliveira verde na casa de Deus','Com um leão','Com uma torre'], ref:'Sl 52:8', tip:'Enquanto o traidor seria arrancado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Deus é o meu ajudador', ref:'Sl 54', bg:'deserto', cue:'luto', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'zifeus',x:300,y:240,label:'Os zifeus contam a Saul'}], beats:[
    {nar:'Salmo de Davi, quando os zifeus vieram dizer a Saul: porventura, não está Davi escondido entre nós?', ref:'1Sm 23:19; Sl 54:1'},
    {who:'Davi', t:'Eis que Deus é o meu ajudador; o Senhor está com aqueles que sustêm a minha alma.', ref:'Sl 54:4'},
    {game:'lacuna', w:'ajudador', ops:['acusador','inimigo']},
    {game:'texto', q:'Quem traiu Davi no Salmo 54?', ops:['Os zifeus, contando a Saul onde ele estava','Os filisteus','Jônatas'], ref:'Sl 54:título; 1Sm 23:19', tip:'Gente da própria tribo de Judá.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Asas como de pomba', ref:'Sl 55', bg:'ceu', cue:'luto', flags:{gente:[{...DAVI, x:200, ex:'chora'}]},
   hot:[{n:'pomba',x:300,y:240,label:'O amigo que traiu'}], beats:[
    {who:'Davi', t:'Ah! Quem me dera asas como de pomba! Então, voaria e estaria em descanso.', ref:'Sl 55:6'},
    {nar:'Pois não era um inimigo que me afrontava; mas eras tu, homem meu igual, meu guia e meu íntimo amigo.', ref:'Sl 55:12-13'},
    {who:'Davi', t:'Lança o teu cuidado sobre o Senhor, e ele te susterá; não permitirá jamais que o justo seja abalado.', ref:'Sl 55:22'},
    {game:'lacuna', w:'cuidado', ops:['ouro','escudo']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Doegue avisa Saul','Sou como a oliveira verde','Os zifeus denunciam Davi','Deus é o meu ajudador','Quem me dera asas como de pomba','Lança o teu cuidado sobre o Senhor'], ref:'Sl 52–55', done:'Traído por um estrangeiro, por vizinhos e até por um amigo, Davi não fugiu voando: lançou o peso sobre o Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Lança o teu cuidado sobre o Senhor, e ele te susterá', ref:'Sl 55:22'}
  ]}
 ],
 notes:{
  doegue:{tipo:'hist', t:'O traidor de Nobe', p:['Doegue, edomita, viu o sacerdote Aimeleque ajudar Davi em Nobe e contou a Saul. Depois, por ordem de Saul, matou 85 sacerdotes e destruiu a cidade (1Sm 21:7; 22:9-19).','No Salmo 52, Davi denuncia a língua que trama destruição e confia que Deus arrancará o mal. Ele, porém, é como oliveira verde, viva na presença de Deus (Sl 52:2-8). O Salmo 53 repete quase igual o 14: disse o néscio, não há Deus.'], src:'1Sm 21:1-9; 22:6-23; Sl 52; 53; 14.'},
  zifeus:{tipo:'hist', t:'Os zifeus contam a Saul', p:['Zife ficava no deserto de Judá, perto de Hebrom. Duas vezes os zifeus avisaram Saul do esconderijo de Davi (1Sm 23:19; 26:1). Eram da tribo do próprio Davi.','O Salmo 54 é curto: Davi pede socorro pelo nome de Deus e termina dizendo que Deus o livrou de toda a angústia (Sl 54:1,7).'], src:'1Sm 23:14-29; 26:1; Sl 54.'},
  pomba:{tipo:'teo', t:'O amigo que traiu', p:['No Salmo 55, a dor maior não vem do inimigo, mas de um amigo íntimo, com quem Davi caminhava para a casa de Deus (Sl 55:12-14). Muitos ligam isso a Aitofel, conselheiro que traiu Davi na revolta de Absalão (2Sm 15:12,31).','Davi desejou fugir como pomba (Sl 55:6), mas terminou entregando o peso a Deus (Sl 55:22). Pedro repete esse conselho: lançai sobre ele toda a vossa ansiedade (1Pe 5:7).'], src:'2Sm 15:12,31; 17:23; Sl 55; Mt 26:47-50; 1Pe 5:7.'}
 },
 endTitle:'Lança o teu cuidado', endText:'Estes salmos nasceram de traições. Doegue, o edomita, contou a Saul que o sacerdote tinha ajudado Davi, e depois matou os sacerdotes de Nobe. Davi cantou: eu sou como uma oliveira verde na casa de Deus; confio na sua misericórdia para sempre. Os zifeus contaram a Saul onde Davi estava escondido, e ele orou: Deus é o meu ajudador. E pior, um amigo íntimo o traiu. Davi desejou: quem me dera ter asas de pomba para voar e descansar! Mas aconselhou: lance o seu fardo sobre o Senhor, e ele o sustentará; ele nunca deixará o justo cair.',
 events:[['Doegue avisa Saul','Sl 52:título'],['A oliveira verde','Sl 52:8'],['Os zifeus','Sl 54:título'],['Deus é o meu ajudador','Sl 54:4'],['Asas como de pomba','Sl 55:6'],['Lança o teu cuidado','Sl 55:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Lançando sobre ele toda a vossa ansiedade, porque ele tem cuidado de vós.','1Pe 5:7'],['Amigo, a que vieste?','Mt 26:50'],['Eu sou a videira, vós, as varas.','Jo 15:5']]},
 promessa:{t:'O Senhor sustenta quem lança sobre ele o seu cuidado', ref:'Sl 55:22'},
 versiculo:{v:'Lança o teu cuidado sobre o Senhor, e ele te susterá', ref:'Sl 55:22'},
 conversa:['Quem era Doegue? (1Sm 22:9)','O que Davi desejou no Salmo 55:6?','O que Davi aconselha em Sl 55:22?'],
 read:'Leiam o Salmo 55:12-22 e 1 Pedro 5:7. Perguntem: que peso preciso lançar sobre o Senhor hoje?',
 estudo:{
  leitura:'1 Samuel 21:1-9; 22:6-23; 23:14-29; 2 Samuel 15:12,31; Salmos 52–55; Mateus 26:47-50; 1 Pedro 5:6-7',
  interpretar:[
   {q:'Que contraste aparece no Salmo 52?',
    ops:['O traidor será arrancado, mas Davi é oliveira verde na casa de Deus','O traidor é como oliveira na casa de Deus, mas Davi será arrancado da terra','O traidor é pobre e sem amigos, mas Davi é um rei com muitas riquezas'],
    com:'Deus te... arrancará da tua habitação... Mas eu sou como a oliveira verde na Casa de Deus (Sl 52:5,8).', refs:'Sl 52:5-8'},
   {q:'Por que a traição do Salmo 55 doeu tanto?',
    com:'Porque veio de um amigo íntimo que caminhava com Davi para a casa de Deus (Sl 55:12-14).', refs:'Sl 55:12-14,20-21'},
   {q:'O que Davi fez com o peso da traição?',
    ops:['Lançou-o sobre o Senhor','Guardou-o em segredo por anos','Vingou-se do seu amigo'],
    com:'Lança o teu cuidado sobre o Senhor, e ele te susterá (Sl 55:22).', refs:'Sl 55:16-23'}
  ],
  comparar:{t:'o amigo que trai', passagens:[
    {ref:'Sl 55:13', t:'Mas eras tu, homem meu igual, meu guia e meu íntimo amigo.'},
    {ref:'Sl 41:9', t:'Até o meu próprio amigo íntimo... levantou contra mim o seu calcanhar.'},
    {ref:'Mt 26:49-50', t:'E logo, aproximando-se de Jesus, disse: Eu te saúdo, Rabi. E beijou-o. Jesus, porém, lhe disse: Amigo, a que vieste?'}],
   q:'O que essas passagens mostram?',
   com:'Davi e Jesus conheceram a dor da traição de um amigo.'},
  cristo:'Davi foi traído por Doegue, pelos zifeus e por um amigo íntimo. Jesus, o Filho de Davi, foi traído por Judas com um beijo e ainda o chamou de amigo (Mt 26:50). Ele não fugiu como pomba: entregou-se ao Pai e venceu. Por isso podemos lançar sobre ele toda a nossa ansiedade (1Pe 5:7).',
  aplicar:['Se alguém o feriu, entregue essa dor a Deus em oração antes de reagir.','Escreva um peso que você carrega e ore o Salmo 55:22 sobre ele.']
 }});

/* ===================== Sl 56–60 ===================== */
CAPS.push({...REINO, id:'sl-19', title:'Salmos 56–60: salmos da fuga, em Gate, na caverna, cercado por Saul', ref:'Sl 56–60',
 scenes:[
  {place:'As minhas lágrimas no teu odre', ref:'Sl 56', bg:'portas', cue:'luto', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'gate',x:300,y:240,label:'Preso pelos filisteus em Gate'}], beats:[
    {who:'Davi', t:'Em qualquer tempo em que eu temer, confiarei em ti.', ref:'Sl 56:3'},
    {game:'lacuna', w:'temer', ops:['cantar','dormir']},
    {who:'Davi', t:'Tu contaste as minhas vagueações; põe as minhas lágrimas no teu odre; não estão elas no teu livro?', ref:'Sl 56:8'},
    {game:'texto', q:'O que Deus faz com as lágrimas de Davi, segundo o Salmo 56:8?', ops:['Guarda-as no seu odre e as registra','Ignora-as','Seca-as com raiva'], ref:'Sl 56:8', tip:'Nenhuma lágrima é esquecida.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Na caverna', ref:'Sl 57', bg:'caverna', cue:'alianca', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'caverna2',x:300,y:240,label:'Despertarei a alva'}], beats:[
    {who:'Davi', t:'Tem misericórdia de mim, ó Deus, porque a minha alma confia em ti; e à sombra das tuas asas me abrigo, até que passem as calamidades.', ref:'Sl 57:1'},
    {game:'lacuna', w:'asas', ops:['paredes','armas']},
    {who:'Davi', t:'Preparado está o meu coração, ó Deus, preparado está o meu coração; cantarei e salmodiarei. Eu mesmo despertarei ao romper da alva.', ref:'Sl 57:7-8'},
    {game:'texto', q:'Onde Davi estava quando escreveu o Salmo 57?', ops:['Escondido de Saul numa caverna','No palácio','No templo'], ref:'Sl 57:título; 1Sm 24:3', tip:'O título conta.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O meu alto refúgio', ref:'Sl 58–60', bg:'portas', cue:'alianca', flags:{noite:true, gente:[{...DAVI, x:200}]},
   hot:[{n:'cercado',x:300,y:240,label:'A casa vigiada'}], beats:[
    {who:'Davi', t:'Eu, porém, cantarei a tua força; pela manhã louvarei com alegria a tua misericórdia; porquanto tu foste o meu alto refúgio e proteção no dia da minha angústia.', ref:'Sl 59:16'},
    {game:'lacuna', w:'manhã', ops:['guerra','festa']},
    {nar:'Em Deus faremos proezas; porque ele é que pisará os nossos inimigos.', ref:'Sl 60:12'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Em qualquer tempo em que eu temer, confiarei','Põe as minhas lágrimas no teu odre','À sombra das tuas asas me abrigo','Preparado está o meu coração','Pela manhã louvarei a tua misericórdia','Em Deus faremos proezas'], ref:'Sl 56–60', done:'Em Gate, na caverna e cercado em casa, Davi transformou o medo em confiança e a noite em cântico da manhã.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Em qualquer tempo em que eu temer, confiarei em ti', ref:'Sl 56:3'}
  ]}
 ],
 notes:{
  gate:{tipo:'hist', t:'Preso pelos filisteus em Gate', p:['O título do Salmo 56 diz: "quando os filisteus o prenderam em Gate". Davi tinha fugido para a terra de Golias, foi reconhecido e teve medo (1Sm 21:10-12).','No salmo, o medo vira decisão: quando eu tiver medo, confiarei em ti (Sl 56:3). E Deus guarda cada lágrima, como num odre de couro, e as registra no seu livro (Sl 56:8).'], src:'1Sm 21:10-15; Sl 56; Ap 7:17; 21:4.'},
  caverna2:{tipo:'hist', t:'Despertarei a alva', p:['O Salmo 57 é "quando fugia de diante de Saul, na caverna" (título). Pode ser Adulão (1Sm 22:1) ou En-Gedi, onde Saul entrou e Davi poupou a sua vida (1Sm 24:3-7).','Escondido, Davi se abriga sob as asas de Deus (Sl 57:1) e decide cantar tão cedo que vai "acordar a aurora" (Sl 57:8). A segunda parte foi reaproveitada no Salmo 108.'], src:'1Sm 22:1; 24:1-7; Sl 57; 108:1-5.'},
  cercado:{tipo:'hist', t:'A casa vigiada', p:['O Salmo 59 tem o título "quando Saul mandou guardar a casa para matá-lo". Mical desceu Davi pela janela à noite (1Sm 19:11-12). Os inimigos rondavam como cães de noite, mas Davi cantaria pela manhã (Sl 59:6,14-16).','O Salmo 60 vem de outro momento, as guerras contra Edom e Arã (2Sm 8:13), e termina confiante: em Deus faremos proezas (Sl 60:12).'], src:'1Sm 19:11-17; 2Sm 8:13-14; Sl 58; 59; 60.'}
 },
 endTitle:'Quando eu tiver medo', endText:'Estes salmos falam de momentos em que Davi fugia. Preso pelos filisteus em Gate, ele disse: quando eu tiver medo, confiarei em ti; tu contas as minhas andanças e guardas as minhas lágrimas no teu odre. Escondido de Saul numa caverna, orou: à sombra das tuas asas me abrigo até que o perigo passe; o meu coração está firme, vou cantar e acordar a aurora. Quando Saul mandou soldados vigiarem a sua casa para matá-lo, Davi cantou: de manhã louvarei a tua misericórdia, porque tu foste o meu refúgio. E mais tarde: com Deus faremos proezas.',
 events:[['Preso em Gate','Sl 56:título'],['Quando eu temer, confiarei','Sl 56:3'],['As lágrimas no odre','Sl 56:8'],['Na caverna','Sl 57:1'],['Despertarei a alva','Sl 57:8'],['Em Deus faremos proezas','Sl 60:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E Deus limpará de seus olhos toda lágrima.','Ap 21:4'],['Quantas vezes quis eu ajuntar os teus filhos, como a galinha ajunta os seus pintos debaixo das asas.','Mt 23:37'],['Não temas, crê somente.','Mc 5:36']]},
 promessa:{t:'Nenhuma lágrima dos seus é esquecida por Deus', ref:'Sl 56:8'},
 versiculo:{v:'Em qualquer tempo em que eu temer, confiarei em ti', ref:'Sl 56:3'},
 conversa:['O que Davi decidiu fazer quando tivesse medo? (Sl 56:3)','Onde Deus guarda as lágrimas? (Sl 56:8)','Onde Davi estava no Salmo 57?'],
 read:'Leiam o Salmo 56:3-4,8 e Apocalipse 21:4. Perguntem: o que faço quando tenho medo?',
 estudo:{
  leitura:'1 Samuel 19:11-17; 21:10-15; 22:1; 24:1-7; Salmos 56–60; Mateus 23:37; Apocalipse 21:3-4',
  interpretar:[
   {q:'Como Davi lidou com o medo em Gate?',
    ops:['Decidiu confiar em Deus em qualquer momento de medo','Fingiu que não tinha medo e desafiou o rei Aquis para lutar','Prometeu a si mesmo que nunca mais voltaria a sentir medo'],
    com:'Em qualquer tempo em que eu temer, confiarei em ti (Sl 56:3).', refs:'Sl 56:3-4,11'},
   {q:'O que significa "põe as minhas lágrimas no teu odre"?',
    com:'Que Deus vê, guarda e registra cada sofrimento dos seus; nenhuma lágrima é perdida (Sl 56:8; Ap 21:4).', refs:'Sl 56:8'},
   {q:'O que Davi fez escondido na caverna?',
    ops:['Abrigou-se sob as asas de Deus e decidiu cantar','Reclamou de Deus e decidiu deixar de ser o ungido do Senhor','Preparou um ataque contra Saul para a manhã seguinte'],
    com:'À sombra das tuas asas me abrigo... preparado está o meu coração; cantarei (Sl 57:1,7).', refs:'Sl 57'}
  ],
  comparar:{t:'debaixo das asas', passagens:[
    {ref:'Sl 57:1', t:'À sombra das tuas asas me abrigo.'},
    {ref:'Sl 91:4', t:'Ele te cobrirá com as suas penas, e debaixo das suas asas estarás seguro.'},
    {ref:'Mt 23:37', t:'Como a galinha ajunta os seus pintos debaixo das asas.'}],
   q:'O que essas passagens mostram?',
   com:'A proteção de Deus como asas de mãe aparece nos salmos e na voz de Jesus.'},
  cristo:'Davi se escondeu em cavernas e se abrigou sob as asas de Deus. Jesus usou a mesma imagem: quis ajuntar Jerusalém como a galinha ajunta os pintinhos debaixo das asas (Mt 23:37). E as lágrimas guardadas no odre de Deus terão fim: ele enxugará dos olhos toda lágrima (Ap 21:4).',
  aplicar:['Decore o Salmo 56:3 para os momentos de medo.','Lembre que Deus viu cada lágrima sua e agradeça por isso.']
 }});

/* ===================== Sl 61–64 ===================== */
CAPS.push({...REINO, id:'sl-20', title:'Salmos 61–64: ó Deus, tu és o meu Deus; de madrugada te buscarei', ref:'Sl 61–64',
 scenes:[
  {place:'A rocha mais alta', ref:'Sl 61–62', bg:'campo', cue:'alianca', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'rocha2',x:300,y:240,label:'Somente em Deus'}], beats:[
    {who:'Davi', t:'Desde o fim da terra clamarei a ti, quando o meu coração estiver desmaiado; leva-me para a rocha que é mais alta do que eu.', ref:'Sl 61:2'},
    {game:'lacuna', w:'rocha', ops:['casa','cidade']},
    {who:'Davi', t:'A minha alma espera somente em Deus; dele vem a minha salvação. Confiai nele, ó povo, em todos os tempos; derramai perante ele o vosso coração.', ref:'Sl 62:1,8'},
    {game:'texto', q:'O que Davi convida o povo a fazer em Sl 62:8?', ops:['Derramar o coração diante de Deus','Esconder os sentimentos','Fugir'], ref:'Sl 62:8', tip:'Deus é o nosso refúgio.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Em terra seca e cansada', ref:'Sl 63', bg:'deserto', cue:'sonho', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'deserto2',x:300,y:240,label:'No deserto de Judá'}], beats:[
    {who:'Davi', t:'Ó Deus, tu és o meu Deus; de madrugada te buscarei; a minha alma tem sede de ti; a minha carne te deseja muito em uma terra seca e cansada, onde não há água.', ref:'Sl 63:1'},
    {game:'lacuna', w:'sede', ops:['medo','fome']},
    {who:'Davi', t:'Porque a tua benignidade é melhor do que a vida, os meus lábios te louvarão.', ref:'Sl 63:3'},
    {game:'texto', q:'O que é melhor do que a vida, segundo Davi?', ops:['A benignidade de Deus','O trono','A água'], ref:'Sl 63:3', tip:'No deserto, ele descobriu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Nas vigílias da noite', ref:'Sl 63:6 – 64:10', bg:'tendas', cue:'sonho', flags:{noite:true, gente:[{...DAVI, x:200}]},
   hot:[{n:'vigilia',x:300,y:240,label:'Debaixo das asas, de novo'}], beats:[
    {who:'Davi', t:'Quando me lembrar de ti na minha cama e meditar em ti nas vigílias da noite. Porque tu tens sido o meu auxílio; então, à sombra das tuas asas me regozijarei.', ref:'Sl 63:6-7'},
    {game:'lacuna', w:'noite', ops:['festa','guerra']},
    {nar:'O justo se alegrará no Senhor e confiará nele, e todos os retos de coração se gloriarão.', ref:'Sl 64:10'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Desde o fim da terra clamarei','Leva-me para a rocha mais alta','A minha alma espera somente em Deus','Ó Deus, tu és o meu Deus','A tua benignidade é melhor que a vida','Medito em ti nas vigílias da noite'], ref:'Sl 61–63', done:'No deserto sem água, Davi descobriu que Deus mesmo é o que a alma mais deseja, de madrugada e de noite.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ó Deus, tu és o meu Deus; de madrugada te buscarei', ref:'Sl 63:1'}
  ]}
 ],
 notes:{
  rocha2:{tipo:'teo', t:'Somente em Deus', p:['No Salmo 61, Davi clama "desde o fim da terra", longe e cansado, e pede para ser levado a uma rocha alta demais para ele subir sozinho (Sl 61:2).','O Salmo 62 repete a palavra "somente": somente em Deus a alma descansa; somente ele é rocha e salvação (Sl 62:1-2,5-6). E convida o povo a derramar o coração diante dele (Sl 62:8).'], src:'Sl 61; 62; Mt 11:28; Fp 4:6.'},
  deserto2:{tipo:'hist', t:'No deserto de Judá', p:['O título do Salmo 63 diz: "estando no deserto de Judá". Pode ser na fuga de Saul ou na fuga de Absalão (1Sm 23:14; 2Sm 15:23). O deserto de Judá é seco, quente e pedregoso.','Ali, com sede física, Davi descreve a sede maior: de Deus (Sl 63:1). Ele lembra o que viu no santuário e conclui: a tua benignidade é melhor do que a vida (Sl 63:2-3).'], src:'1Sm 23:14; 2Sm 15:23-28; 16:2,14; Sl 63:1-5.'},
  vigilia:{tipo:'teo', t:'Debaixo das asas, de novo', p:['A noite era dividida em vigílias. Na cama, sem conseguir dormir, Davi meditava em Deus e se alegrava à sombra das suas asas (Sl 63:6-7). A minha alma se apega a ti, e a tua destra me sustenta (Sl 63:8).','O Salmo 64 pede proteção contra os que tramam em segredo com palavras como flechas, e termina com a alegria do justo (Sl 64:3-10).'], src:'Sl 63:6-11; 64; Lm 2:19.'}
 },
 endTitle:'Melhor que a vida', endText:'Nestes salmos, Davi está longe e cansado. Ele clama: do fim da terra eu te chamo; leva-me para uma rocha mais alta do que eu. E diz: só em Deus a minha alma descansa; dele vem a minha salvação. Povo, confiem nele sempre e derramem diante dele o coração. No deserto de Judá, com sede, Davi orou: ó Deus, tu és o meu Deus; de madrugada te busco; a minha alma tem sede de ti numa terra seca e cansada, onde não há água. A tua bondade é melhor do que a vida. Até deitado, de noite, eu medito em ti e me alegro à sombra das tuas asas.',
 events:[['Desde o fim da terra','Sl 61:2'],['A rocha mais alta','Sl 61:2'],['Somente em Deus','Sl 62:1'],['Derramai o coração','Sl 62:8'],['Tu és o meu Deus','Sl 63:1'],['Melhor do que a vida','Sl 63:3']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Bem-aventurados os que têm fome e sede de justiça.','Mt 5:6'],['Quem beber da água que eu lhe der nunca terá sede.','Jo 4:14'],['Para mim o viver é Cristo, e o morrer é ganho.','Fp 1:21']]},
 promessa:{t:'A alma que espera em Deus encontra descanso', ref:'Sl 62:1'},
 versiculo:{v:'Ó Deus, tu és o meu Deus; de madrugada te buscarei', ref:'Sl 63:1'},
 conversa:['Para onde Davi pediu para ser levado? (Sl 61:2)','Onde a alma de Davi espera? (Sl 62:1)','O que é melhor do que a vida? (Sl 63:3)'],
 read:'Leiam o Salmo 63:1-8 e João 4:13-14. Perguntem: de que eu tenho mais sede?',
 estudo:{
  leitura:'2 Samuel 15:23-28; Salmos 61–64; Mateus 5:6; João 4:13-14; Filipenses 1:21; 3:7-8',
  interpretar:[
   {q:'O que significa "leva-me para a rocha que é mais alta do que eu"?',
    ops:['Pedir a Deus um refúgio que Davi sozinho não alcança','Pedir a Deus que o leve de volta às montanhas de Judá onde nasceu','Pedir a Deus uma fortaleza de pedra maior do que a de Saul'],
    com:'Leva-me para a rocha que é mais alta do que eu (Sl 61:2).', refs:'Sl 61:1-4'},
   {q:'Por que a palavra "somente" é importante no Salmo 62?',
    com:'Porque mostra que Davi não divide a confiança: só Deus é rocha, salvação e descanso (Sl 62:1-2,5-7).', refs:'Sl 62:1-8'},
   {q:'O que Davi descobriu no deserto?',
    ops:['Que a bondade de Deus é melhor que a própria vida','Que uma vida longa e tranquila é o maior bem que existe','Que o deserto é um lugar sem a presença de Deus'],
    com:'Porque a tua benignidade é melhor do que a vida (Sl 63:3).', refs:'Sl 63:1-5'}
  ],
  comparar:{t:'melhor que a vida', passagens:[
    {ref:'Sl 63:3', t:'A tua benignidade é melhor do que a vida.'},
    {ref:'Sl 73:25', t:'Quem tenho eu no céu senão a ti? E na terra não há quem eu deseje além de ti.'},
    {ref:'Fp 3:8', t:'Considero tudo como perda, pela excelência do conhecimento de Cristo Jesus.'}],
   q:'O que essas passagens mostram?',
   com:'Davi, Asafe e Paulo concordam: conhecer a Deus vale mais que tudo.'},
  cristo:'No deserto, com sede, Davi descobriu que a bondade de Deus é melhor que a vida. Jesus ofereceu à mulher samaritana uma água que mata a sede para sempre (Jo 4:14). Paulo, tendo encontrado Cristo, considerou tudo como perda perto dele (Fp 3:8). Jesus é a rocha mais alta que nos alcança quando não conseguimos subir.',
  aplicar:['Acorde um pouco mais cedo e comece o dia buscando a Deus (Sl 63:1).','Derrame o coração diante de Deus hoje, contando tudo a ele (Sl 62:8).']
 }});

/* ===================== Sl 65–68 ===================== */
CAPS.push({...REINO, id:'sl-21', title:'Salmos 65–68: levante-se Deus, a arca sobe', ref:'Sl 65–68',
 scenes:[
  {place:'Tu visitas a terra', ref:'Sl 65–66', bg:'campina', cue:'alianca', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'colheita',x:300,y:240,label:'A chuva e a colheita'}], beats:[
    {nar:'Tu visitas a terra e a refrescas; tu a enriqueces grandemente com o rio de Deus, que está cheio de água. Coroas o ano da tua bondade.', ref:'Sl 65:9,11'},
    {game:'lacuna', w:'terra', ops:['cidade','guerra']},
    {nar:'Vinde e ouvi, todos os que temeis a Deus, e eu contarei o que ele tem feito à minha alma.', ref:'Sl 66:16'},
    {game:'texto', q:'O que o Salmo 65 celebra?', ops:['A chuva e a colheita que Deus dá','Uma vitória militar','A construção do templo'], ref:'Sl 65:9-13', tip:'Os campos se vestem de rebanhos e de trigo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Louvem-te os povos', ref:'Sl 67', bg:'campo', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'povos',x:300,y:240,label:'A bênção de Arão para o mundo'}], beats:[
    {nar:'Deus tenha misericórdia de nós e nos abençoe; e faça resplandecer o seu rosto sobre nós, para que se conheça na terra o teu caminho e, entre todas as nações, a tua salvação.', ref:'Sl 67:1-2'},
    {game:'lacuna', w:'nações', ops:['casas','muralhas']},
    {nar:'Louvem-te a ti, ó Deus, os povos; louvem-te os povos todos.', ref:'Sl 67:3'},
    {game:'texto', q:'Por que o povo pede a bênção de Deus no Salmo 67?', ops:['Para que todas as nações conheçam a salvação de Deus','Para ficar rico','Para vencer os vizinhos'], ref:'Sl 67:1-2', tip:'Abençoados para abençoar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Levante-se Deus', ref:'Sl 68', bg:'santuario', cue:'alianca', flags:{arca:true, gloria:true, gente:[{id:'levita',nm:'Levita',r:'laA',x:150},{...DAVI, x:220},{id:'levita',nm:'Levita',r:'laA',x:280}]},
   hot:[{n:'arca3',x:300,y:240,label:'Subiste ao alto'}], beats:[
    {nar:'Levante-se Deus, e sejam dissipados os seus inimigos. Pai de órfãos e juiz de viúvas é Deus no seu lugar santo. Deus faz que o solitário viva em família.', ref:'Sl 68:1,5-6'},
    {game:'lacuna', w:'órfãos', ops:['reis','soldados']},
    {nar:'Tu subiste ao alto, levaste cativo o cativeiro, recebeste dons para os homens. Bendito seja o Senhor, que de dia em dia nos cumula de benefícios.', ref:'Sl 68:18-19'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Tu visitas a terra e a refrescas','Vinde e ouvi o que Deus fez','Deus tenha misericórdia de nós','Louvem-te os povos todos','Levante-se Deus','Tu subiste ao alto'], ref:'Sl 65–68', done:'Deus dá a chuva, ouve a oração, abençoa para que as nações o conheçam e sobe vitorioso ao seu santuário.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Bendito seja o Senhor, que de dia em dia nos cumula de benefícios', ref:'Sl 68:19'}
  ]}
 ],
 notes:{
  colheita:{tipo:'teo', t:'A chuva e a colheita', p:['O Salmo 65 agradece pela chuva e pela colheita: Deus rega os sulcos, abençoa os brotos, e os campos "cantam" de alegria (Sl 65:9-13). Ele também perdoa e ouve a oração (Sl 65:2-3).','O Salmo 66 convida o mundo inteiro a ver as obras de Deus, como a passagem do mar, e termina com testemunho pessoal: vinde e ouvi o que ele fez à minha alma (Sl 66:5-6,16).'], src:'Sl 65; 66; Mt 5:45; At 14:17.'},
  povos:{tipo:'teo', t:'A bênção de Arão para o mundo', p:['O Salmo 67 começa com a bênção sacerdotal de Números 6:24-26 (o Senhor te abençoe... faça resplandecer o rosto), mas com um objetivo maior: que todas as nações conheçam a salvação de Deus (Sl 67:1-2).','É a promessa a Abraão: em ti serão benditas todas as famílias da terra (Gn 12:3). Israel era abençoado para abençoar o mundo.'], src:'Gn 12:3; Nm 6:24-26; Sl 67; Mt 28:19; Ap 7:9.'},
  arca3:{tipo:'teo', t:'Subiste ao alto', p:['"Levante-se Deus" era o grito de Moisés quando a arca partia (Nm 10:35). O Salmo 68 celebra Deus marchando do Sinai até o seu santuário em Sião, talvez quando a arca subiu a Jerusalém (Sl 68:7-8,17,24-25).','Ele é pai de órfãos e juiz de viúvas (Sl 68:5). Paulo aplica o verso 18 a Jesus, que subiu ao céu vitorioso e deu dons aos homens (Ef 4:8-10).'], src:'Nm 10:35; 2Sm 6:12-15; Sl 68; Ef 4:7-12.'}
 },
 endTitle:'De dia em dia', endText:'Estes salmos louvam a Deus de muitos jeitos. No Salmo 65, ele visita a terra com chuva, enche os rios e coroa o ano com a sua bondade: os campos se cobrem de trigo e parecem cantar. No Salmo 66, o salmista convida: venham ouvir o que Deus fez por mim. O Salmo 67 pede: que Deus nos abençoe e faça brilhar o seu rosto sobre nós, para que todas as nações conheçam a sua salvação. E o Salmo 68 canta Deus subindo ao seu santuário: levante-se Deus! Ele é pai dos órfãos e defensor das viúvas. Bendito seja o Senhor, que dia após dia nos enche de bênçãos.',
 events:[['Tu visitas a terra','Sl 65:9'],['Coroas o ano','Sl 65:11'],['Vinde e ouvi','Sl 66:16'],['Faze resplandecer o teu rosto','Sl 67:1'],['Levante-se Deus','Sl 68:1'],['Tu subiste ao alto','Sl 68:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Subindo ao alto, levou cativo o cativeiro e deu dons aos homens.','Ef 4:8'],['Ide, ensinai todas as nações.','Mt 28:19'],['Não se deixou a si mesmo sem testemunho, beneficiando-vos lá do céu, dando-vos chuvas e tempos frutíferos.','At 14:17']]},
 promessa:{t:'O Senhor de dia em dia nos cumula de benefícios', ref:'Sl 68:19'},
 versiculo:{v:'Bendito seja o Senhor, que de dia em dia nos cumula de benefícios', ref:'Sl 68:19'},
 conversa:['O que Deus faz com a terra no Salmo 65?','Para que o povo pede a bênção no Salmo 67?','O que Deus é para os órfãos? (Sl 68:5)'],
 read:'Leiam o Salmo 67 e Mateus 28:18-20. Perguntem: como a bênção que recebo pode alcançar outras pessoas?',
 estudo:{
  leitura:'Números 6:24-26; 10:35; Salmos 65–68; Mateus 28:18-20; Atos 14:15-17; Efésios 4:7-12',
  interpretar:[
   {q:'Quem dá a chuva e a colheita, segundo o Salmo 65?',
    ops:['Deus, que visita a terra','O trabalho do lavrador','O rei, que cuida dos campos'],
    com:'Tu visitas a terra e a refrescas... preparas o trigo (Sl 65:9).', refs:'Sl 65:9-13'},
   {q:'Qual é o objetivo da bênção no Salmo 67?',
    com:'Que o caminho e a salvação de Deus sejam conhecidos entre todas as nações (Sl 67:1-2,7).', refs:'Sl 67; Gn 12:3'},
   {q:'Como Paulo usa o Salmo 68:18?',
    ops:['Para falar de Jesus que subiu ao céu e deu dons à igreja','Para falar de Davi que levou a arca até o monte Sião','Para falar de Moisés que subiu ao Sinai e recebeu a lei'],
    com:'Subindo ao alto, levou cativo o cativeiro e deu dons aos homens (Ef 4:8).', refs:'Sl 68:18; Ef 4:8-12'}
  ],
  comparar:{t:'abençoados para abençoar', passagens:[
    {ref:'Gn 12:3', t:'Em ti serão benditas todas as famílias da terra.'},
    {ref:'Sl 67:2', t:'Para que se conheça... entre todas as nações, a tua salvação.'},
    {ref:'Ap 7:9', t:'Uma multidão... de todas as nações, e tribos, e povos, e línguas.'}],
   q:'O que essas passagens mostram?',
   com:'Da promessa a Abraão à multidão do Apocalipse: Deus abençoa o seu povo para alcançar o mundo.'},
  cristo:'O Salmo 68 canta: subiste ao alto, levaste cativo o cativeiro, recebeste dons para os homens. Paulo diz que isso se cumpriu em Jesus, que desceu, venceu e subiu ao céu, e deu dons à sua igreja (Ef 4:8-12). E o pedido do Salmo 67, que as nações conheçam a salvação, se cumpre quando o Evangelho de Jesus vai a todos os povos (Mt 28:19).',
  aplicar:['Agradeça a Deus por três "benefícios de cada dia" (Sl 68:19).','Ore por um povo ou país que ainda não conhece a salvação de Deus.']
 }});

})();
