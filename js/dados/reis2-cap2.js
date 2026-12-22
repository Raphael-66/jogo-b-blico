/* 2 Reis capítulo por capítulo, lote 1b: de Jeú à queda de Samaria (2Rs 9 – 17). */
window.CAPS = window.CAPS || [];
(function(){
const JEU = {id:'jeu', nm:'Jeú', r:'laD', s:1.05}, ELISEUV = {id:'eliseu', nm:'Eliseu', k:'old', r:'laC'};
const JOIADA = {id:'joiada', nm:'Joiada', k:'old', r:'laA'}, JOAS = {id:'joas', nm:'Joás', r:'laB', s:.72, b:false};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:120},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:180},{id:'povo',nm:'Israelita',r:'laA',x:240},{id:'povo',nm:'Israelita',k:'old',r:'laD',x:300}];
const ERA = {era:'reis', eraName:'O reino dividido: Israel e Judá'};

/* ===================== 2Rs 9–10 ===================== */
CAPS.push({...ERA, id:'r2-07', title:'2 Reis 9–10: Jeú e o fim da casa de Acabe', ref:'2Rs 9–10',
 scenes:[
  {place:'Ungi-te rei', ref:'2Rs 9:1-13', bg:'tendas', cue:'sonho', flags:{gente:[{id:'profeta',nm:'Jovem profeta',r:'laA',x:160,b:false},{...JEU, x:240}]},
   hot:[{n:'uncao',x:300,y:240,label:'Ramote de Gileade'}], beats:[
    {nar:'Eliseu mandou um dos filhos dos profetas a Ramote de Gileade com um vaso de azeite. Ele chamou Jeú, capitão do exército, a um quarto, derramou o azeite sobre a sua cabeça e disse:', ref:'2Rs 9:1-6'},
    {who:'O profeta', t:'Assim diz o Senhor, Deus de Israel: Ungi-te rei sobre o povo do Senhor, sobre Israel.', ref:'2Rs 9:6'},
    {game:'lacuna', w:'rei', ops:['juiz','sacerdote']},
    {game:'texto', q:'Quem tinha anunciado, anos antes, que Jeú seria rei?', ops:['O Senhor, falando a Elias no Horebe','Acabe','Jezabel'], ref:'1Rs 19:16; 2Rs 9:36', tip:'Lembra a voz mansa e delicada?'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Que paz?', ref:'2Rs 9:14-37', bg:'portas', cue:'luto', flags:{gente:[{...JEU, x:200}]},
   hot:[{n:'jezabel2',x:300,y:240,label:'Conforme a palavra de Elias'}], beats:[
    {nar:'Jeú correu de carro a Jezreel. A sentinela disse: o andar se parece com o andar de Jeú, porque anda furiosamente. O rei Jorão saiu ao encontro dele, junto ao campo de Nabote.', ref:'2Rs 9:16-21'},
    {who:'Jeú', t:'Que paz, enquanto as prostituições da tua mãe Jezabel e as suas feitiçarias são tantas?', ref:'2Rs 9:22'},
    {game:'lacuna', w:'paz', ops:['guerra','festa']},
    {nar:'Jorão foi ferido e lançado no campo de Nabote. Jezabel pintou os olhos e olhou pela janela; os seus servos a lançaram abaixo, e ela morreu, conforme a palavra que o Senhor falara por Elias.', kid:'Jorão morreu no campo de Nabote. Jezabel, a rainha que perseguira os profetas, também morreu naquele dia em Jezreel, como o Senhor tinha avisado por meio de Elias.', ref:'2Rs 9:24,30-37'},
    {game:'texto', q:'Onde Jorão caiu?', ops:['No campo de Nabote, em Jezreel','Em Samaria','No Carmelo'], ref:'2Rs 9:21-26; 1Rs 21:19', tip:'A vinha que Acabe tomara.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Zelo pela metade', ref:'2Rs 10', bg:'bezerros', cue:'luto', flags:{gente:[{...JEU, x:180}]},
   hot:[{n:'zelo',x:300,y:240,label:'Não teve cuidado'}], beats:[
    {who:'Jeú', t:'Vem comigo e verás o meu zelo para com o Senhor.', ref:'2Rs 10:16'},
    {nar:'Jeú acabou com a casa de Acabe e destruiu o templo de Baal em Samaria. Assim, Jeú destruiu a Baal de Israel. Porém, dos pecados de Jeroboão, os bezerros de ouro em Betel e em Dã, deles não se apartou Jeú.', kid:'Jeú tirou do poder a família de Acabe e destruiu o templo de Baal em Samaria. Mas deixou ficar os bezerros de ouro de Betel e de Dã.', ref:'2Rs 10:11,26-29'},
    {game:'lacuna', w:'Baal', ops:['Dagom','Quemos']},
    {nar:'Mas Jeú não teve cuidado de andar com todo o seu coração na lei do Senhor, Deus de Israel.', ref:'2Rs 10:31'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Jeú é ungido em Ramote','Corre furiosamente a Jezreel','Que paz?','Jorão cai no campo de Nabote','Jezabel morre','O templo de Baal é destruído'], ref:'2Rs 9–10', done:'Deus cumpriu a palavra contra a casa de Acabe, mas Jeú tirou Baal e guardou os bezerros: zelo sem coração inteiro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Mas Jeú não teve cuidado de andar com todo o seu coração na lei do Senhor', ref:'2Rs 10:31'}
  ]}
 ],
 notes:{
  uncao:{tipo:'hist', t:'Ramote de Gileade', p:['O exército de Israel guardava Ramote de Gileade contra Hazael, da Síria; o rei Jorão estava ferido em Jezreel (2Rs 8:28-29; 9:14-15). Henry descreve Jeú como homem de espírito ardente.','A unção cumpriu o que Deus dissera a Elias no Horebe (1Rs 19:16). Os outros capitães estenderam as capas no chão e tocaram a trombeta: Jeú reina! (2Rs 9:13).'], src:'1Rs 19:15-17; 2Rs 8:28 – 9:13; Matthew Henry, Comentário sobre 2 Reis 9.'},
  jezabel2:{tipo:'teo', t:'Conforme a palavra de Elias', p:['Jorão caiu exatamente no campo de Nabote, e Jeú lembrou a palavra de Deus a Acabe sobre aquele sangue (2Rs 9:25-26; 1Rs 21:19). Acazias, rei de Judá, neto de Acabe, também morreu (2Rs 9:27).','Jezabel enfrentou Jeú com zombaria; Henry nota que os próprios servos dela a entregaram. A Bíblia registra que a palavra de Elias se cumpriu ao pé da letra (2Rs 9:36-37). O juízo de Deus pode demorar, mas vem.'], src:'1Rs 21:19-24; 2Rs 9:14-37; Gl 6:7; Matthew Henry, Comentário sobre 2 Reis 9.'},
  zelo:{tipo:'teo', t:'Não teve cuidado', p:['Jeú cumpriu o juízo contra a casa de Acabe e acabou com o culto a Baal (2Rs 10:11,28). Deus reconheceu o que ele fez e prometeu quatro gerações no trono (2Rs 10:30; 15:12).','Mas o zelo de Jeú misturava a causa de Deus com a sua ambição: ele manteve os bezerros de Jeroboão, que davam unidade política ao reino (2Rs 10:29,31). Oseias depois condena o sangue derramado em Jezreel (Os 1:4). Zelo verdadeiro é com todo o coração.'], src:'2Rs 10; 15:12; Os 1:4; Rm 10:2.'}
 },
 endTitle:'Zelo pela metade', endText:'Eliseu mandou um jovem profeta ungir Jeú rei de Israel. Jeú correu de carro a Jezreel, "furiosamente". O rei Jorão perguntou: há paz? Jeú respondeu: que paz, com tanta idolatria de Jezabel? Jorão caiu no campo de Nabote, e Jezabel também morreu, como Elias tinha dito. Jeú acabou com a casa de Acabe e destruiu o templo de Baal, mas não tirou os bezerros de ouro de Betel e de Dã, nem andou com todo o coração na lei do Senhor.',
 events:[['Jeú é ungido','2Rs 9:6'],['Anda furiosamente','2Rs 9:20'],['Que paz?','2Rs 9:22'],['O campo de Nabote','2Rs 9:26'],['O fim de Jezabel','2Rs 9:36'],['O templo de Baal destruído','2Rs 10:27']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque lhes dou testemunho de que têm zelo de Deus, mas não com entendimento.','Rm 10:2'],['Amarás o Senhor, teu Deus, de todo o teu coração.','Mt 22:37'],['Não erreis: Deus não se deixa escarnecer; porque tudo o que o homem semear, isso também ceifará.','Gl 6:7']]},
 promessa:{t:'Nenhuma palavra de Deus cai por terra', ref:'2Rs 10:10'},
 versiculo:{v:'Mas Jeú não teve cuidado de andar com todo o seu coração na lei do Senhor', ref:'2Rs 10:31'},
 conversa:['Quem ungiu Jeú? (2Rs 9:4-6)','Como Jeú dirigia o carro? (2Rs 9:20)','O que Jeú não tirou de Israel? (2Rs 10:29)'],
 read:'Leiam 2 Reis 10:28-31 e Mateus 22:37. Perguntem: há algum "bezerro" que eu deixo ficar enquanto combato outros pecados?',
 estudo:{
  leitura:'1 Reis 19:15-17; 21:17-24; 2 Reis 9–10; Oseias 1:4; Mateus 22:37; Romanos 10:2',
  interpretar:[
   {q:'Por que Jorão caiu justamente no campo de Nabote?',
    ops:['Para cumprir a palavra de Deus contra Acabe','Porque era o campo mais perto da cidade','Porque Jorão tinha comprado aquela terra'],
    com:'Conforme a palavra do Senhor... neste mesmo campo te pagarei (2Rs 9:26; 1Rs 21:19).', refs:'1Rs 21:19; 2Rs 9:25-26'},
   {q:'O que estava certo e o que estava errado no zelo de Jeú?',
    com:'Ele acabou com Baal, como Deus mandou, mas manteve os bezerros e não andou de todo o coração na lei; havia ambição misturada (2Rs 10:28-31; Os 1:4).', refs:'2Rs 10:28-31'},
   {q:'O que a palavra cumprida em Jezabel ensina?',
    ops:['Que o juízo de Deus pode tardar, mas vem','Que o juízo de Deus só vem pela mão de reis','Que Deus castiga na hora todo pecado'],
    com:'Esta é a palavra do Senhor, que falou pelo ministério de Elias (2Rs 9:36).', refs:'2Rs 9:36-37; 10:10'}
  ],
  comparar:{t:'o coração inteiro', passagens:[
    {ref:'2Rs 10:31', t:'Jeú não teve cuidado de andar com todo o seu coração na lei do Senhor.'},
    {ref:'1Rs 15:14', t:'O coração de Asa foi perfeito para com o Senhor todos os seus dias.'},
    {ref:'Mt 22:37', t:'Amarás o Senhor, teu Deus, de todo o teu coração.'}],
   q:'O que essas passagens mostram?',
   com:'Deus não quer só reformas de fora, mas um coração inteiro.'},
  cristo:'Jeú foi instrumento do juízo de Deus, mas o seu zelo ficou pela metade. Jesus também teve zelo pela casa de Deus (Jo 2:17), mas um zelo perfeito, sem ambição: em vez de derramar o sangue dos inimigos, derramou o próprio sangue por eles (Rm 5:10). Ele é o Rei de coração inteiro que Israel nunca teve.',
  aplicar:['Peça a Deus que mostre um "bezerro" que você tem deixado ficar na sua vida.','Faça hoje algo para Deus de todo o coração, não só por fora.']
 }});

/* ===================== 2Rs 11–12 ===================== */
CAPS.push({...ERA, id:'r2-08', title:'2 Reis 11–12: Atalia e o menino rei Joás', ref:'2Rs 11–12',
 scenes:[
  {place:'Escondido na casa do Senhor', ref:'2Rs 11:1-3', bg:'santuario', cue:'luto', flags:{candelabro:true, gente:[{id:'jeoseba',nm:'Jeoseba',k:'woman',r:'laE',x:170},{...JOAS, x:230, s:.55}]},
   hot:[{n:'atalia',x:300,y:240,label:'Seis anos escondido'}], beats:[
    {nar:'Atalia, mãe de Acazias e filha de Acabe, vendo que o filho estava morto, levantou-se e destruiu toda a descendência real de Judá.', kid:'Atalia, filha de Acabe, quis ser rainha de Judá e mandou acabar com toda a família do rei.', ref:'2Rs 11:1'},
    {nar:'Mas Jeoseba, irmã de Acazias, tomou o menino Joás e o escondeu com a sua ama. E esteve com ela escondido na casa do Senhor seis anos.', ref:'2Rs 11:2-3'},
    {game:'lacuna', w:'escondido', ops:['perdido','vendido']},
    {game:'texto', q:'Por que a vida do menino Joás era tão importante?', ops:['Ele era o último da linhagem de Davi, de onde viria o Messias','Ele era rico','Ele era profeta'], ref:'2Sm 7:16; 2Rs 11:1-3', tip:'Lembra a lâmpada de Davi?'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Viva o rei!', ref:'2Rs 11:4-21', bg:'templo', cue:'alianca', flags:{gente:[{...JOIADA, x:150},{...JOAS, x:200},{id:'guarda',nm:'Guarda',r:'laB',x:250},{id:'guarda',nm:'Guarda',r:'laB',x:300}]},
   hot:[{n:'coroa',x:300,y:240,label:'A aliança renovada'}], beats:[
    {nar:'No sétimo ano, o sacerdote Joiada reuniu os capitães e os guardas na casa do Senhor. Trouxe para fora o filho do rei, pôs-lhe a coroa e lhe deu o testemunho; e o fizeram rei, e o ungiram, e bateram as palmas, e disseram: Viva o rei!', ref:'2Rs 11:4,12'},
    {game:'lacuna', w:'coroa', ops:['espada','capa']},
    {nar:'Atalia ouviu o barulho, entrou no templo e gritou: traição! traição! Foi levada para fora e morta. Joiada fez aliança entre o Senhor, o rei e o povo, e o povo derrubou o templo de Baal.', ref:'2Rs 11:13-18'},
    {game:'texto', q:'O que Joiada deu ao menino junto com a coroa?', ops:['O testemunho, a lei de Deus','Um exército','Ouro'], ref:'2Rs 11:12; Dt 17:18-19', tip:'O rei devia ter a lei consigo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Enquanto Joiada o dirigia', ref:'2Rs 12', bg:'templo', cue:'campo', flags:{gente:[{id:'joasr',nm:'Joás',r:'laB',x:180},{...JOIADA, x:250}]},
   hot:[{n:'cofre',x:300,y:240,label:'Uma arca com um buraco na tampa'}], beats:[
    {nar:'E fez Joás o que era reto aos olhos do Senhor todos os seus dias, em que o sacerdote Joiada o dirigia.', ref:'2Rs 12:2'},
    {game:'lacuna', w:'dirigia', ops:['temia','pagava']},
    {nar:'Joiada furou a tampa de uma arca e a pôs junto ao altar; o dinheiro das ofertas foi usado para reparar as brechas da casa do Senhor.', ref:'2Rs 12:9-12'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Atalia destrói a família real','Jeoseba esconde Joás','Seis anos no templo','Joiada coroa o menino','Traição! traição!','A casa do Senhor é reparada'], ref:'2Rs 11–12', done:'Uma mulher corajosa e um sacerdote fiel guardaram a lâmpada de Davi, que quase se apagou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E fez Joás o que era reto aos olhos do Senhor', ref:'2Rs 12:2'}
  ]}
 ],
 notes:{
  atalia:{tipo:'teo', t:'Seis anos escondido', p:['Atalia, filha de Acabe e Jezabel, tinha levado a idolatria a Judá pelo casamento (2Rs 8:18,26). Henry diz que ela destruiu todos os que sabia serem parentes da coroa.','Mas um dos filhos do rei, Joás, foi escondido. Se ele morresse, a linhagem de Davi acabaria. Deus usou Jeoseba, mulher do sacerdote Joiada (2Cr 22:11), para guardar a promessa (2Sm 7:16).'], src:'2Sm 7:16; 2Rs 8:18,26; 11:1-3; 2Cr 22:10-12; Matthew Henry, Comentário sobre 2 Reis 11.'},
  coroa:{tipo:'hist', t:'A aliança renovada', p:['Joiada organizou os guardas em turnos para proteger o menino no templo (2Rs 11:4-11). O "testemunho" era a cópia da lei que o rei devia ter e ler (Dt 17:18-19).','Joiada fez duas alianças: entre o Senhor e o rei e o povo, para serem povo do Senhor, e entre o rei e o povo (2Rs 11:17). A reforma começou com a palavra de Deus no centro.'], src:'Dt 17:18-20; 2Rs 11:4-21; 2Cr 23.'},
  cofre:{tipo:'teo', t:'Uma arca com um buraco na tampa', p:['O templo estava estragado desde Atalia (2Cr 24:7). Os sacerdotes demoraram, e Joiada fez um cofre com um buraco na tampa para as ofertas; os trabalhadores eram tão fiéis que ninguém pedia contas (2Rs 12:6-15).','Mas o texto avisa: Joás fez o que era reto enquanto Joiada o dirigia (2Rs 12:2). Crônicas conta que, depois da morte de Joiada, ele se desviou e mandou matar Zacarias, filho do sacerdote (2Cr 24:17-22; Mt 23:35).'], src:'2Rs 12; 2Cr 24; Mt 23:35.'}
 },
 endTitle:'A lâmpada quase se apagou', endText:'Atalia, filha de Acabe, quis reinar em Judá e mandou acabar com toda a família do rei. Mas Jeoseba escondeu o pequeno Joás, e ele ficou seis anos escondido na casa do Senhor. No sétimo ano, o sacerdote Joiada mostrou o menino aos guardas, pôs nele a coroa e o testemunho da lei, e todos bateram palmas: viva o rei! Atalia gritou traição, mas caiu. Joás fez o que era reto enquanto Joiada o guiava e reparou o templo com as ofertas do povo.',
 events:[['Atalia destrói a família real','2Rs 11:1'],['Joás escondido','2Rs 11:2'],['Seis anos no templo','2Rs 11:3'],['Viva o rei!','2Rs 11:12'],['Traição! traição!','2Rs 11:14'],['O templo reparado','2Rs 12:11']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Jesus Cristo, filho de Davi.','Mt 1:1'],['E tu, menino, serás chamado profeta do Altíssimo.','Lc 1:76'],['Lembrai-vos dos vossos pastores, que vos falaram a palavra de Deus.','Hb 13:7']]},
 promessa:{t:'Deus guarda a linhagem do Messias', ref:'2Sm 7:16; 2Rs 11:2'},
 versiculo:{v:'E fez Joás o que era reto aos olhos do Senhor', ref:'2Rs 12:2'},
 conversa:['Quem escondeu o menino Joás? (2Rs 11:2)','Onde ele ficou escondido? (2Rs 11:3)','O que o povo gritou quando Joás foi coroado? (2Rs 11:12)'],
 read:'Leiam 2 Reis 11:1-3,12 e Mateus 2:13-15. Perguntem: como Deus protegeu a linhagem de Jesus muitas vezes?',
 estudo:{
  leitura:'2 Samuel 7:12-16; 2 Reis 11–12; 2 Crônicas 22:10 – 24:27; Deuteronômio 17:18-20; Mateus 2:13-18; Hebreus 13:7',
  interpretar:[
   {q:'O que estava em jogo quando Atalia destruiu a família real?',
    ops:['A promessa de Deus a Davi e a linhagem do Messias','O direito de Joiada ser o próximo rei de Judá e de Israel','A paz com Israel, que dependia da rainha e dos seus filhos'],
    com:'Henry: ela destruiu todos os que sabia serem parentes da coroa. Mas Joás foi escondido (2Rs 11:1-2).', refs:'2Sm 7:16; 2Rs 11:1-3'},
   {q:'Por que Joiada deu ao rei o "testemunho"?',
    com:'Porque o rei devia governar com a lei de Deus nas mãos (Dt 17:18-19); a aliança renovada pôs o Senhor no centro (2Rs 11:12,17).', refs:'Dt 17:18-20; 2Rs 11:12,17'},
   {q:'Qual foi o ponto fraco de Joás?',
    ops:['A sua fé dependia de Joiada','A sua idade o impedia de governar','O seu exército era menor que o da Síria'],
    com:'Fez o que era reto... em que o sacerdote Joiada o dirigia (2Rs 12:2; 2Cr 24:17-18).', refs:'2Rs 12:2; 2Cr 24:17-22'}
  ],
  comparar:{t:'o menino rei escondido', passagens:[
    {ref:'2Rs 11:2', t:'Tomou a Joás, filho de Acazias, e o furtou dentre os filhos do rei.'},
    {ref:'Mt 2:13', t:'Toma o menino e sua mãe, e foge para o Egito.'},
    {ref:'Ap 12:5', t:'E deu à luz um filho, um varão que há de reger todas as nações.'}],
   q:'O que essas passagens mostram?',
   com:'O inimigo tentou várias vezes destruir a semente prometida, e Deus sempre a guardou até Jesus.'},
  cristo:'Atalia quase apagou a linhagem de Davi, mas Deus escondeu um menino no templo. Séculos depois, Herodes tentou matar o Menino de Belém, e Deus o guardou no Egito (Mt 2:13-15). Jesus é o Rei que nenhuma Atalia conseguiu destruir, e a sua fé nunca dependeu de outro: ele é o próprio Filho fiel (Hb 3:6).',
  aplicar:['Agradeça a Deus por alguém que guardou e ensinou você na fé, como Joiada.','Pergunte-se: a minha fé é minha, ou depende só de quem está ao meu lado?']
 }});

/* ===================== 2Rs 13 ===================== */
CAPS.push({...ERA, id:'r2-09', title:'2 Reis 13: a morte de Eliseu', ref:'2Rs 13',
 scenes:[
  {place:'Carros de Israel', ref:'2Rs 13:1-14', bg:'tendas', cue:'luto', flags:{gente:[{...ELISEUV, x:170},{id:'reijoas',nm:'Rei Joás',r:'laB',x:240,ex:'chora'}]},
   hot:[{n:'misericordia',x:300,y:240,label:'Mas o Senhor teve misericórdia'}], beats:[
    {nar:'Eliseu adoeceu da enfermidade de que morreu. Joás, rei de Israel, desceu a ele, chorou sobre o seu rosto e disse:', ref:'2Rs 13:14'},
    {who:'O rei Joás', t:'Meu pai, meu pai, carros de Israel e seus cavaleiros!', ref:'2Rs 13:14'},
    {game:'lacuna', w:'carros', ops:['muros','servos']},
    {game:'texto', q:'Quem tinha dito as mesmas palavras antes?', ops:['Eliseu, quando Elias subiu ao céu','Jeú, em Jezreel','Naamã, no Jordão'], ref:'2Rs 2:12; 13:14', tip:'Volte ao carro de fogo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A flecha do livramento', ref:'2Rs 13:15-19', bg:'portas', cue:'sonho', flags:{aberto:true, gente:[{...ELISEUV, x:170},{id:'reijoas',nm:'Rei Joás',r:'laB',x:240}]},
   hot:[{n:'flechas',x:300,y:240,label:'Cinco ou seis vezes'}], beats:[
    {nar:'Eliseu mandou o rei abrir a janela para o oriente e atirar. Disse: a flecha do livramento do Senhor é a flecha do livramento contra os sírios. Depois mandou ferir a terra com as flechas, e o rei feriu três vezes e parou.', ref:'2Rs 13:15-18'},
    {who:'Eliseu', t:'Cinco ou seis vezes a deverias ter ferido; então, feririas os sírios até os consumir; porém, agora, só três vezes ferirás os sírios.', ref:'2Rs 13:19'},
    {game:'lacuna', w:'três', ops:['sete','dez']},
    {game:'texto', q:'Por que Eliseu se indignou?', ops:['O rei parou cedo, com pouca fé e pouco empenho','O rei quebrou o arco','O rei não abriu a janela'], ref:'2Rs 13:18-19', tip:'O sinal mostrava o tamanho da sua confiança.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os ossos de Eliseu', ref:'2Rs 13:20-25', bg:'luto', cue:'alianca', flags:{gente:[{id:'israelita',nm:'Israelita',r:'laC',x:200}]},
   hot:[{n:'ossos',x:300,y:240,label:'Por amor do seu concerto'}], beats:[
    {nar:'Eliseu morreu e foi sepultado. Mais tarde, enquanto enterravam um homem, viram um bando de moabitas e lançaram o corpo na sepultura de Eliseu. Tocando os ossos de Eliseu, o homem reviveu e se levantou sobre os seus pés.', ref:'2Rs 13:20-21'},
    {game:'lacuna', w:'reviveu', ops:['fugiu','dormiu']},
    {nar:'Porém o Senhor teve misericórdia deles, e se compadeceu deles, e tornou-se para eles, por amor do seu concerto com Abraão, Isaque e Jacó.', ref:'2Rs 13:23'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Eliseu adoece','O rei chora: carros de Israel!','A flecha do livramento','Três golpes e parou','Eliseu morre','Um morto revive nos ossos de Eliseu'], ref:'2Rs 13', done:'Até depois de morto, Eliseu foi sinal de que a vida vem de Deus, que é fiel à sua aliança.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor teve misericórdia deles... por amor do seu concerto com Abraão, Isaque e Jacó', ref:'2Rs 13:23'}
  ]}
 ],
 notes:{
  misericordia:{tipo:'teo', t:'Mas o Senhor teve misericórdia', p:['Jeoacaz, filho de Jeú, foi oprimido por Hazael; ele orou, e o Senhor o ouviu e deu um libertador (2Rs 13:3-5). Mesmo com os bezerros de pé, Deus não desistiu do povo.','Joás, neto de Jeú, chorou diante do profeta moribundo usando as palavras de Eliseu para Elias (2Rs 2:12; 13:14): o profeta valia mais para Israel do que carros de guerra.'], src:'2Rs 2:12; 13:1-14.'},
  flechas:{tipo:'teo', t:'Cinco ou seis vezes', p:['As mãos de Eliseu sobre as mãos do rei mostravam que a vitória vinha do Senhor (2Rs 13:16). A flecha para o oriente apontava para a Síria (2Rs 13:17).','Henry observa que, desprezando o sinal, o rei perdeu a coisa significada, para tristeza do profeta moribundo. A falta de empenho revelou pouca fé (2Rs 13:18-19,25).'], src:'2Rs 13:15-19,25; Tg 1:6-7; Matthew Henry, Comentário sobre 2 Reis 13.'},
  ossos:{tipo:'teo', t:'Por amor do seu concerto', p:['Henry diz que o corpo morto de Eliseu foi meio de dar vida a outro corpo morto. Não era magia nos ossos, mas um sinal de que o Deus de Eliseu dá vida.','A misericórdia de Deus tinha uma razão: o concerto com Abraão, Isaque e Jacó (2Rs 13:23). Deus ainda não os lançou da sua presença.'], src:'Gn 17:7; 2Rs 13:20-25; Mt 27:52-53; Matthew Henry, Comentário sobre 2 Reis 13.'}
 },
 endTitle:'A flecha do livramento', endText:'Eliseu, já velho, ficou doente. O rei Joás chorou junto dele: meu pai, carros de Israel e seus cavaleiros! Eliseu pôs as mãos sobre as do rei e mandou atirar uma flecha pela janela: é a flecha do livramento do Senhor. Depois mandou ferir a terra com as flechas, mas o rei feriu só três vezes. Eliseu se indignou: devias ter ferido cinco ou seis vezes. Eliseu morreu. Mais tarde, um morto lançado na sua sepultura tocou os seus ossos e reviveu. E Deus teve misericórdia de Israel por causa da sua aliança.',
 events:[['Eliseu adoece','2Rs 13:14'],['Carros de Israel!','2Rs 13:14'],['A flecha do livramento','2Rs 13:17'],['Só três vezes','2Rs 13:18'],['Um morto revive','2Rs 13:21'],['Por amor do seu concerto','2Rs 13:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Peça-a, porém, com fé, não duvidando.','Tg 1:6'],['E abriram-se os sepulcros, e muitos corpos de santos que dormiam foram ressuscitados.','Mt 27:52'],['Eu sou a ressurreição e a vida.','Jo 11:25']]},
 promessa:{t:'Deus se lembra da sua aliança', ref:'2Rs 13:23'},
 versiculo:{v:'O Senhor teve misericórdia deles... por amor do seu concerto com Abraão, Isaque e Jacó', ref:'2Rs 13:23'},
 conversa:['O que o rei disse ao chorar sobre Eliseu? (2Rs 13:14)','Quantas vezes o rei feriu a terra? (2Rs 13:18)','O que aconteceu quando o morto tocou os ossos de Eliseu? (2Rs 13:21)'],
 read:'Leiam 2 Reis 13:14-21. Perguntem: em que eu tenho "parado depois de três vezes" com Deus?',
 estudo:{
  leitura:'2 Reis 2:12; 13; Gênesis 17:7; Mateus 27:51-53; João 11:25; Tiago 1:5-8',
  interpretar:[
   {q:'O que significavam as mãos de Eliseu sobre as do rei?',
    ops:['Que a vitória vinha do Senhor','Que Eliseu queria reinar no lugar dele','Que o rei não sabia usar um arco'],
    com:'Pôs Eliseu as suas mãos sobre as mãos do rei... a flecha do livramento do Senhor (2Rs 13:16-17).', refs:'2Rs 13:16-17'},
   {q:'Por que três golpes foram pouco?',
    com:'O gesto mostrava o tamanho da fé e do empenho; Henry diz que, desprezando o sinal, o rei perdeu o que ele significava (2Rs 13:18-19).', refs:'2Rs 13:18-19,25'},
   {q:'O que o milagre dos ossos ensina?',
    ops:['Que a vida vem do Deus de Eliseu, mesmo depois da morte do profeta','Que os ossos de qualquer homem justo têm poder de curar doenças e dar vida','Que Eliseu não tinha morrido de verdade e saiu andando do sepulcro'],
    com:'Henry: o corpo morto de Eliseu foi meio de dar vida a outro corpo morto (2Rs 13:21).', refs:'2Rs 13:20-21'}
  ],
  comparar:{t:'a vida que vem da morte', passagens:[
    {ref:'2Rs 13:21', t:'Tocando os ossos de Eliseu, reviveu.'},
    {ref:'Ez 37:5', t:'Eis que farei entrar em vós o espírito, e vivereis.'},
    {ref:'Jo 11:25', t:'Quem crê em mim, ainda que esteja morto, viverá.'}],
   q:'O que essas passagens mostram?',
   com:'O Deus que deu vida junto aos ossos de Eliseu promete vida aos ossos secos, e Jesus é a própria ressurreição.'},
  cristo:'Um morto tocou os ossos de Eliseu e reviveu; mas Eliseu continuou no sepulcro. Jesus é maior: ele mesmo ressuscitou e dá vida a todo o que está unido a ele (Jo 11:25; Rm 6:4). A morte dele é a fonte da nossa vida. E, como a flecha do livramento, a vitória dele contra o inimigo é completa, não pela metade (Cl 2:15).',
  aplicar:['Ore com perseverança por algo que você parou de pedir: "fira a terra" mais vezes.','Agradeça pela vida nova que vem de Jesus.']
 }});

/* ===================== 2Rs 14:23-29 ===================== */
CAPS.push({...ERA, id:'r2-10', title:'2 Reis 14: Jeroboão II e o profeta Jonas', ref:'2Rs 14:23-29',
 scenes:[
  {place:'A fronteira restaurada', ref:'2Rs 14:23-25', bg:'palacio', cue:'campo', flags:{tesouro:true, gente:[{id:'jeroboao2',nm:'Jeroboão II',r:'laD',x:200}]},
   hot:[{n:'jeroboao2',x:300,y:240,label:'Quarenta e um anos'}], beats:[
    {nar:'Jeroboão II reinou em Samaria quarenta e um anos e fez o que era mau, como Jeroboão, filho de Nebate. Ainda assim, restaurou os termos de Israel, desde a entrada de Hamate até o mar da Arabá.', ref:'2Rs 14:23-25'},
    {nar:'Isso foi conforme a palavra do Senhor, que falara pelo ministério de seu servo Jonas, filho de Amitai, o profeta que era de Gate-Hefer.', ref:'2Rs 14:25'},
    {game:'lacuna', w:'Jonas', ops:['Amós','Natã']},
    {game:'texto', q:'Que profeta anunciou a vitória de Jeroboão II?', ops:['Jonas, filho de Amitai','Elias','Isaías'], ref:'2Rs 14:25', tip:'O mesmo que foi mandado a Nínive.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Muito amarga', ref:'2Rs 14:26-27', bg:'portas', cue:'alianca', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'amarga',x:300,y:240,label:'Não falara em apagar o nome'}], beats:[
    {nar:'Porque viu o Senhor que a miséria de Israel era muito amarga, e que não havia quem ajudasse Israel. E ainda não falara o Senhor em apagar o nome de Israel de debaixo do céu; porém os livrou por mão de Jeroboão.', ref:'2Rs 14:26-27'},
    {game:'lacuna', w:'amarga', ops:['doce','pequena']},
    {game:'texto', q:'Por que Deus ajudou Israel nos dias de um rei mau?', ops:['Por compaixão, vendo a miséria do povo','Porque Jeroboão se arrependeu','Porque Israel tirou os bezerros'], ref:'2Rs 14:26-27', tip:'Não foi por mérito deles.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Amós, Oseias e Jonas', ref:'2Rs 14:28-29; Am 1:1; Os 1:1; Jn 1:1-2', bg:'campina', cue:'sonho', flags:{gente:[{id:'amos',nm:'Amós',r:'laC',x:140},{id:'oseias',nm:'Oseias',r:'laA',x:200},{id:'jonas',nm:'Jonas',r:'laE',x:260}]},
   hot:[{n:'profetas',x:300,y:240,label:'Prosperidade e aviso'}], beats:[
    {nar:'Nos dias de Jeroboão II, Israel prosperou. Mas Deus mandou Amós e Oseias avisar que o luxo, a injustiça e a idolatria trariam o fim do reino. E mandou Jonas a Nínive, a capital dos inimigos, para chamá-la ao arrependimento.', ref:'Am 1:1; 6:1-7; Os 1:1; Jn 1:1-2'},
    {game:'lacuna', w:'Nínive', ops:['Samaria','Damasco']},
    {game:'classificar', prompt:'O que Deus fez nos dias de Jeroboão II?', cats:['Socorro','Aviso'], ref:'2Rs 14; Am; Os; Jn', done:'Deus socorreu um povo que não merecia e, ao mesmo tempo, avisou com amor que o juízo viria se não se convertesse.', items:[
      {t:'Restaurou a fronteira de Israel', c:'Socorro', ref:'2Rs 14:25'},
      {t:'Viu que a miséria era muito amarga', c:'Socorro', ref:'2Rs 14:26'},
      {t:'Amós condena as camas de marfim', c:'Aviso', ref:'Am 6:4'},
      {t:'Oseias chama Israel de volta', c:'Aviso', ref:'Os 14:1'},
      {t:'Jonas prega a Nínive', c:'Aviso', ref:'Jn 3:4'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Viu o Senhor que a miséria de Israel era muito amarga', ref:'2Rs 14:26'}
  ]}
 ],
 notes:{
  jeroboao2:{tipo:'hist', t:'Quarenta e um anos', p:['Jeroboão II (c. 793–753 a.C.) reinou no tempo em que a Síria tinha sido enfraquecida pela Assíria; Israel recuperou terras até Hamate e Damasco (2Rs 14:25,28).','Jonas, de Gate-Hefer, na Galileia (Js 19:13), já era profeta em Israel antes da missão a Nínive. Os fariseus diziam que da Galileia não sai profeta (Jo 7:52), mas Jonas era galileu.'], src:'Js 19:13; 2Rs 14:23-29; Jn 1:1; Jo 7:52.'},
  amarga:{tipo:'teo', t:'Não falara em apagar o nome', p:['A vitória não veio porque o rei era bom; o texto diz que ele fez o mal (2Rs 14:24). Veio porque Deus viu a miséria amarga e ninguém para ajudar (2Rs 14:26).','É a mesma compaixão que Deus mostrou no Egito (Êx 3:7) e que Jonas depois veria em Nínive (Jn 4:11). Mas a paciência de Deus não é aprovação: era tempo de se arrepender (Rm 2:4).'], src:'Êx 3:7; 2Rs 14:24-27; Jn 4:11; Rm 2:4.'},
  profetas:{tipo:'teo', t:'Prosperidade e aviso', p:['Amós, um pastor de Tecoa, viu ricos em camas de marfim enquanto pobres eram vendidos por um par de sandálias (Am 2:6; 6:4). Oseias comparou Israel a uma esposa infiel que Deus ainda amava (Os 3:1).','Jonas foi mandado a Nínive, capital da Assíria, o império que logo levaria Israel cativo. Deus queria salvar até os inimigos (Jn 4:11). Esses livros serão estudados à parte.'], src:'Am 1:1; 2:6; 6:1-7; Os 1:1; 3:1; Jn 1:1-2; 4:11.'}
 },
 endTitle:'Socorro e aviso', endText:'Jeroboão II reinou quarenta e um anos em Samaria. Fez o que era mau, mas Deus usou ele para restaurar as fronteiras de Israel, como o profeta Jonas tinha anunciado. O Senhor viu que a miséria de Israel era muito amarga e que ninguém os ajudava, e ainda não tinha decidido apagar o nome de Israel. Naqueles dias de prosperidade, Deus mandou Amós e Oseias avisar Israel do juízo, e mandou Jonas pregar até à grande cidade inimiga, Nínive.',
 events:[['Jeroboão II reina 41 anos','2Rs 14:23'],['Fez o que era mau','2Rs 14:24'],['A fronteira restaurada','2Rs 14:25'],['A palavra de Jonas','2Rs 14:25'],['A miséria muito amarga','2Rs 14:26'],['Não apagar o nome de Israel','2Rs 14:27']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque, assim como Jonas foi sinal para os ninivitas, assim o Filho do Homem o será também para esta geração.','Lc 11:30'],['Ignorando que a benignidade de Deus te leva ao arrependimento?','Rm 2:4'],['E, vendo a multidão, teve grande compaixão deles.','Mt 9:36']]},
 promessa:{t:'Deus vê a miséria do seu povo', ref:'2Rs 14:26'},
 versiculo:{v:'Viu o Senhor que a miséria de Israel era muito amarga', ref:'2Rs 14:26'},
 conversa:['Que profeta anunciou a vitória de Jeroboão II? (2Rs 14:25)','O que Deus viu em Israel? (2Rs 14:26)','Para que cidade Jonas foi mandado? (Jn 1:2)'],
 read:'Leiam 2 Reis 14:25-27 e Jonas 4:10-11. Perguntem: o que isso mostra sobre o coração de Deus?',
 estudo:{
  leitura:'2 Reis 14:23-29; Êxodo 3:7; Amós 1:1; 6:1-7; Oseias 1:1; 11:8; Jonas 1:1-2; 4:10-11; Lucas 11:29-32',
  interpretar:[
   {q:'Por que Deus deu vitória a um rei mau?',
    ops:['Por compaixão do povo e fidelidade ao seu nome','Por causa das ofertas que Jeroboão levou a Jerusalém','Porque os inimigos de Israel eram ainda mais fracos'],
    com:'Viu o Senhor que a miséria de Israel era muito amarga... ainda não falara em apagar o nome de Israel (2Rs 14:26-27).', refs:'2Rs 14:26-27'},
   {q:'Que perigo havia na prosperidade de Jeroboão II?',
    com:'O povo achou que estava tudo bem, mas Amós e Oseias mostraram a injustiça e a idolatria por trás do luxo (Am 6:1-7; Os 4:1-2).', refs:'Am 6:1-7; Os 4:1-2'},
   {q:'O que a missão de Jonas a Nínive revela?',
    ops:['Que Deus se importa até com os inimigos de Israel','Que Deus tinha escolhido Nínive para ficar no lugar de Israel','Que Jonas era o único profeta que falava aquela língua'],
    com:'E não hei de eu ter compaixão da grande cidade de Nínive? (Jn 4:11).', refs:'Jn 4:10-11'}
  ],
  comparar:{t:'a compaixão de Deus', passagens:[
    {ref:'Êx 3:7', t:'Tenho visto atentamente a aflição do meu povo.'},
    {ref:'2Rs 14:26', t:'Viu o Senhor que a miséria de Israel era muito amarga.'},
    {ref:'Mt 9:36', t:'Teve grande compaixão deles, porque andavam desgarrados.'}],
   q:'O que essas passagens mostram?',
   com:'O Deus que vê a aflição do seu povo se fez carne em Jesus, que olhou as multidões com compaixão.'},
  cristo:'Deus viu a miséria de Israel e mandou livramento, mesmo sem merecimento. Jesus disse que o sinal de Jonas apontava para ele: assim como Jonas ficou três dias no ventre do peixe, o Filho do Homem ficaria três dias na terra e ressuscitaria (Mt 12:40). Nele, a compaixão que Deus teve de Israel e de Nínive chega a todas as nações.',
  aplicar:['Em tempos bons, examine: há algo de errado que a prosperidade está escondendo?','Ore por alguém que você vê como "inimigo", como Deus amou Nínive.']
 }});

/* ===================== 2Rs 15–16 ===================== */
CAPS.push({...ERA, id:'r2-11', title:'2 Reis 15–16: Uzias, Jotão e Acaz', ref:'2Rs 15–16',
 scenes:[
  {place:'O rei leproso', ref:'2Rs 15:1-7', bg:'templo', cue:'luto', flags:{gente:[{id:'uzias',nm:'Uzias',r:'laB',x:200}]},
   hot:[{n:'uzias',x:300,y:240,label:'No ano em que morreu o rei Uzias'}], beats:[
    {nar:'Azarias, também chamado Uzias, reinou cinquenta e dois anos em Jerusalém e fez o que era reto aos olhos do Senhor. Porém o Senhor o feriu, e ele ficou leproso até o dia da sua morte, e habitou numa casa separada.', ref:'2Rs 15:1-5'},
    {game:'lacuna', w:'leproso', ops:['cego','surdo']},
    {game:'texto', q:'Segundo Crônicas, por que Uzias ficou leproso?', ops:['Entrou no templo para queimar incenso, o que só os sacerdotes podiam fazer','Porque perdeu uma guerra','Porque foi a Nínive'], ref:'2Cr 26:16-21', tip:'O orgulho depois do sucesso.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Reis que caem um atrás do outro', ref:'2Rs 15:8-38', bg:'portas', cue:'luto', flags:{noite:true, gente:[{id:'reiisr',nm:'Rei de Israel',r:'laD',x:200}]},
   hot:[{n:'golpes',x:300,y:240,label:'Tiglate-Pileser'}], beats:[
    {nar:'Em Israel, Zacarias reinou seis meses e foi morto por Salum; Salum reinou um mês e foi morto por Menaém. Menaém pagou mil talentos de prata a Pul, rei da Assíria. Peca matou Pecaías, e nos seus dias Tiglate-Pileser tomou a Galileia e levou o povo cativo para a Assíria.', ref:'2Rs 15:8-29'},
    {game:'lacuna', w:'Assíria', ops:['Babilônia','Pérsia']},
    {game:'classificar', prompt:'Judá ou Israel?', cats:['Judá (sul)','Israel (norte)'], ref:'2Rs 15', done:'Em Judá, a casa de Davi continuava; em Israel, os reis se matavam uns aos outros e a Assíria se aproximava.', items:[
      {t:'Uzias reina 52 anos', c:'Judá (sul)', ref:'2Rs 15:2'},
      {t:'Jotão edifica a porta do templo', c:'Judá (sul)', ref:'2Rs 15:35'},
      {t:'Salum reina um mês', c:'Israel (norte)', ref:'2Rs 15:13'},
      {t:'Menaém paga mil talentos à Assíria', c:'Israel (norte)', ref:'2Rs 15:19'},
      {t:'A Galileia é levada cativa', c:'Israel (norte)', ref:'2Rs 15:29'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O altar de Damasco', ref:'2Rs 16', bg:'templo', cue:'luto', flags:{gente:[{id:'acaz',nm:'Acaz',r:'laB',x:180},{id:'urias',nm:'Sacerdote Urias',k:'old',r:'laA',x:250}]},
   hot:[{n:'acaz',x:300,y:240,label:'Teu servo e teu filho'}], beats:[
    {nar:'Acaz, rei de Judá, não fez o que era reto; até fez passar o filho pelo fogo, segundo as abominações das nações. Cercado pela Síria e por Israel, mandou dizer a Tiglate-Pileser: eu sou teu servo e teu filho; sobe e livra-me.', kid:'Acaz, rei de Judá, fez o que era mau, até seguindo os costumes cruéis dos povos pagãos. Cercado pela Síria e por Israel, em vez de confiar em Deus, mandou dizer ao rei da Assíria: eu sou teu servo e teu filho; vem me livrar.', ref:'2Rs 16:2-7'},
    {game:'lacuna', w:'servo', ops:['senhor','rei']},
    {nar:'Em Damasco, Acaz viu um altar pagão e mandou ao sacerdote Urias a planta dele. O novo altar tomou o lugar do altar de bronze do Senhor.', ref:'2Rs 16:10-15'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Uzias reina e fica leproso','Jotão edifica a porta do templo','Reis de Israel caem por golpes','Tiglate-Pileser leva a Galileia','Acaz chama a Assíria','O altar de Damasco no templo'], ref:'2Rs 15–16', done:'Judá ainda tinha a casa de Davi, mas Acaz trocou a confiança em Deus pela proteção da Assíria e o altar de Deus por um altar copiado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eis que a virgem conceberá, e dará à luz um filho, e chamará o seu nome Emanuel', ref:'Is 7:14'}
  ]}
 ],
 notes:{
  uzias:{tipo:'teo', t:'No ano em que morreu o rei Uzias', p:['Uzias (Azarias) teve um reinado longo e forte: fortificou Jerusalém, venceu os filisteus e cuidou da agricultura (2Cr 26:6-15). Mas, quando se fortificou, o coração se exaltou: entrou no templo para queimar incenso e foi ferido de lepra (2Cr 26:16-21).','Isaías foi chamado no ano em que Uzias morreu, quando viu o Senhor no alto e sublime trono (Is 6:1). O rei de Judá morreu, mas o Rei verdadeiro continuava reinando.'], src:'2Rs 15:1-7; 2Cr 26; Is 6:1-8.'},
  golpes:{tipo:'hist', t:'Tiglate-Pileser', p:['Em cerca de 30 anos, seis reis governaram Israel, quatro deles mortos em golpes (2Rs 15:8-31). Oseias lamentou: fizeram reis, mas não por mim (Os 8:4).','Tiglate-Pileser III (Pul) fez da Assíria um império que deportava povos inteiros. Em 732 a.C. tomou a Galileia e Naftali (2Rs 15:29). Isaías prometeu que justamente sobre a Galileia, a terra humilhada, brilharia uma grande luz (Is 9:1-2).'], src:'2Rs 15:8-31; Is 9:1-2; Os 8:4; Mt 4:13-16.'},
  acaz:{tipo:'teo', t:'Teu servo e teu filho', p:['Quando a Síria e Israel cercaram Jerusalém, Isaías foi a Acaz e disse: não temas, pede um sinal ao Senhor. Acaz recusou, e Deus deu o sinal mesmo assim: a virgem conceberá e dará à luz um filho, Emanuel (Is 7:1-14).','Acaz preferiu chamar-se servo do rei da Assíria. Henry observa que até então o altar de Deus tinha sido mantido no seu lugar e em uso, e Acaz pôs outro no lugar dele. Copiou o altar de Damasco e mudou o culto no templo para agradar o império (2Rs 16:10-18).'], src:'2Rs 16; 2Cr 28; Is 7:1-14; Mt 1:23; Matthew Henry, Comentário sobre 2 Reis 16.'}
 },
 endTitle:'Emanuel, Deus conosco', endText:'Uzias reinou 52 anos em Judá e fez o que era reto, mas ficou leproso; no ano da sua morte, Isaías viu o Senhor no trono. Em Israel, os reis se matavam uns aos outros, e o rei da Assíria, Tiglate-Pileser, levou cativa a Galileia. Em Judá, Jotão foi fiel, mas o filho dele, Acaz, fez o que era mau. Cercado, em vez de confiar em Deus, mandou dizer ao rei da Assíria: sou teu servo. Até copiou um altar pagão de Damasco para o templo. Foi a Acaz que Isaías anunciou o sinal: a virgem conceberá, e o filho se chamará Emanuel.',
 events:[['Uzias fica leproso','2Rs 15:5'],['Isaías vê o Senhor','Is 6:1'],['Reis mortos em golpes','2Rs 15:10-30'],['A Galileia levada cativa','2Rs 15:29'],['Acaz: sou teu servo','2Rs 16:7'],['O altar de Damasco','2Rs 16:10']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eis que a virgem conceberá e dará à luz um filho, e chamá-lo-ão pelo nome de Emanuel.','Mt 1:23'],['O povo que estava assentado em trevas viu uma grande luz.','Mt 4:16'],['Antes, importa obedecer a Deus do que aos homens.','At 5:29']]},
 promessa:{t:'Emanuel: Deus conosco', ref:'Is 7:14; Mt 1:23'},
 versiculo:{v:'Eis que a virgem conceberá, e dará à luz um filho, e chamará o seu nome Emanuel', ref:'Is 7:14'},
 conversa:['O que aconteceu com o rei Uzias? (2Rs 15:5)','O que Tiglate-Pileser tomou de Israel? (2Rs 15:29)','O que Acaz mandou dizer ao rei da Assíria? (2Rs 16:7)'],
 read:'Leiam Isaías 7:10-14 e Mateus 1:22-23. Perguntem: em quem eu confio quando estou cercado de problemas?',
 estudo:{
  leitura:'2 Reis 15–16; 2 Crônicas 26–28; Isaías 6:1-8; 7:1-14; 9:1-7; Oseias 8:4; Mateus 1:22-23; 4:12-16',
  interpretar:[
   {q:'O que derrubou Uzias depois de tanto sucesso?',
    ops:['O orgulho: quis fazer o que só os sacerdotes podiam','A inveja: mandou matar os sacerdotes que eram amados pelo povo','A preguiça: deixou de cuidar do exército e das muralhas'],
    com:'Havendo-se já fortificado, exaltou-se o seu coração (2Cr 26:16).', refs:'2Rs 15:5; 2Cr 26:16-21'},
   {q:'Por que Israel teve tantos reis em tão pouco tempo?',
    com:'Os reis subiam por golpes, sem buscar a Deus: fizeram reis, mas não por mim (Os 8:4). A instabilidade abriu caminho para a Assíria (2Rs 15:8-31).', refs:'2Rs 15:8-31; Os 8:4'},
   {q:'Qual foi o erro de Acaz?',
    ops:['Confiou na Assíria em vez de Deus e mudou o altar do templo','Lutou sozinho contra a Síria e perdeu a arca para o rei de Damasco','Fechou as portas da cidade e deixou o rei da Assíria do lado de fora'],
    com:'Eu sou teu servo e teu filho; sobe e livra-me (2Rs 16:7). Henry: Acaz pôs outro altar no lugar do altar de Deus.', refs:'2Rs 16:7-18; Is 7:9'}
  ],
  comparar:{t:'o sinal dado ao rei', passagens:[
    {ref:'Is 7:12', t:'Não o pedirei, nem tentarei ao Senhor (Acaz).'},
    {ref:'Is 7:14', t:'Eis que a virgem conceberá, e dará à luz um filho, e chamará o seu nome Emanuel.'},
    {ref:'Mt 1:23', t:'Emanuel, que traduzido é: Deus conosco.'}],
   q:'O que essas passagens mostram?',
   com:'Acaz recusou confiar, mas Deus deu o sinal assim mesmo: o Filho da virgem, Deus conosco, Jesus.'},
  cristo:'Acaz, cercado, preferiu dizer ao rei da Assíria: sou teu servo, livra-me. Deus lhe ofereceu um sinal melhor: o Emanuel, Deus conosco (Is 7:14). Esse sinal se cumpriu em Jesus, nascido da virgem Maria (Mt 1:23). E sobre a Galileia, a primeira terra levada cativa, brilhou a grande luz quando Jesus começou ali o seu ministério (Is 9:1-2; Mt 4:13-16).',
  aplicar:['Quando estiver cercado de problemas, pare e diga a Deus: confio em ti, não em "Assírias".','Há algum "altar de Damasco", um costume do mundo, que entrou no seu culto a Deus?']
 }});

/* ===================== 2Rs 17 ===================== */
CAPS.push({...ERA, id:'r2-12', title:'2 Reis 17: a queda de Samaria', ref:'2Rs 17',
 scenes:[
  {place:'Samaria cercada', ref:'2Rs 17:1-6', bg:'portas', cue:'luto', flags:{noite:true, gente:[{id:'oseiasrei',nm:'Oseias, rei',r:'laD',x:200}]},
   hot:[{n:'queda',x:300,y:240,label:'722 a.C.'}], beats:[
    {nar:'Oseias, o último rei de Israel, deixou de pagar tributo à Assíria e buscou ajuda no Egito. Salmaneser cercou Samaria três anos.', ref:'2Rs 17:3-5'},
    {nar:'No ano nono de Oseias, o rei da Assíria tomou a Samaria e transportou a Israel para a Assíria; e os fez habitar em Hala, e junto a Habor, o rio de Gozã, e nas cidades dos medos.', ref:'2Rs 17:6'},
    {game:'lacuna', w:'Samaria', ops:['Jerusalém','Siquém']},
    {game:'rota', map:'crescente', at:'canaa', stops:['damasco','hara'], prompt:'Siga o caminho dos cativos de Israel rumo à Assíria: de Canaã a Damasco e para o norte, à região de Harã e do rio Habor.', ref:'2Rs 17:6',
     legs:['Pela grande estrada do norte, rumo ao Eufrates.'], refs:['2Rs 16:9','2Rs 17:6; 19:12'], tips:['A cidade síria já tomada pela Assíria.','Gozã e o Habor ficavam nessa região.'],
     done:'O povo que Deus tirou do Egito foi levado cativo para longe da terra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Porque pecaram', ref:'2Rs 17:7-23', bg:'bezerros', cue:'luto', flags:{gente:POVO},
   hot:[{n:'porque',x:300,y:240,label:'Pelo ministério de todos os profetas'}], beats:[
    {nar:'E sucedeu isso porquanto os filhos de Israel pecaram contra o Senhor, seu Deus, que os fizera subir da terra do Egito. E o Senhor protestou a Israel e a Judá, pelo ministério de todos os profetas: convertei-vos de vossos maus caminhos.', ref:'2Rs 17:7,13'},
    {game:'lacuna', w:'profetas', ops:['reis','soldados']},
    {nar:'Porém não deram ouvidos; antes, endureceram a sua cerviz, como a cerviz de seus pais, que não creram no Senhor, seu Deus.', ref:'2Rs 17:14'},
    {game:'texto', q:'Por que Israel caiu, segundo o próprio texto?', ops:['Porque pecou contra o Deus que o tirou do Egito e não ouviu os profetas','Porque a Assíria era forte','Porque não tinha rei'], ref:'2Rs 17:7-18', tip:'A causa não foi política.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Temiam ao Senhor e serviam a seus deuses', ref:'2Rs 17:24-41', bg:'siquem', cue:'luto', flags:{gente:[{id:'colono',nm:'Colono',r:'laE',x:150},{id:'colono',nm:'Colono',k:'woman',r:'laB',x:210},{id:'colono',nm:'Colono',r:'laA',x:270}]},
   hot:[{n:'samaritanos',x:300,y:240,label:'A origem dos samaritanos'}], beats:[
    {nar:'O rei da Assíria trouxe gente de Babilônia, de Cuta, de Hamate e de outras terras e a fez habitar nas cidades de Samaria. Eles aprenderam a temer o Senhor, mas continuaram com os seus ídolos.', ref:'2Rs 17:24-32'},
    {nar:'Ao Senhor temiam e, também, a seus deuses serviam.', ref:'2Rs 17:33'},
    {game:'lacuna', w:'deuses', ops:['reis','campos']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Oseias busca o Egito','Salmaneser cerca Samaria','Samaria cai','Israel é levado para a Assíria','Os profetas tinham avisado','Novos povos habitam Samaria'], ref:'2Rs 17', done:'Depois de quase dois séculos de avisos, o reino do norte acabou. Ficou Judá, com a casa de Davi.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Convertei-vos de vossos maus caminhos', ref:'2Rs 17:13'}
  ]}
 ],
 notes:{
  queda:{tipo:'hist', t:'722 a.C.', p:['Oseias (rei, não o profeta) tentou se livrar da Assíria aliando-se ao Egito (2Rs 17:4). Salmaneser V cercou Samaria, e a cidade caiu em 722 a.C.; Sargão II, o rei seguinte, diz nas suas inscrições que levou 27.290 pessoas.','Henry observa que os levados cativos para longe se perderam, em grande parte, entre as nações. As dez tribos do norte deixaram de existir como reino.'], src:'2Rs 17:1-6; 18:9-12; inscrições de Sargão II; Matthew Henry, Comentário sobre 2 Reis 17.'},
  porque:{tipo:'teo', t:'Pelo ministério de todos os profetas', p:['O capítulo é um sermão sobre a história: a queda veio porque Israel esqueceu o Deus do Êxodo, seguiu os costumes das nações, fez os bezerros e Aserá, adorou Baal e as estrelas e passou filhos pelo fogo (2Rs 17:7-17).','Deus avisou muitas vezes, por Elias, Eliseu, Amós, Oseias e outros (2Rs 17:13). Henry diz que, quando a medida do pecado se enche, o Senhor não espera mais. O pecado de Jeroboão é citado como a raiz de tudo (2Rs 17:21-22).'], src:'2Rs 17:7-23; Dt 28:15,36,64; Matthew Henry, Comentário sobre 2 Reis 17.'},
  samaritanos:{tipo:'hist', t:'A origem dos samaritanos', p:['A Assíria trocava povos de lugar para acabar com revoltas. Os novos moradores misturaram o culto ao Senhor com os seus deuses (2Rs 17:24-41).','Daí veio a inimizade entre judeus e samaritanos (Jo 4:9). Jesus atravessou essa barreira: falou com a samaritana, contou a parábola do bom samaritano e mandou pregar em Samaria (Jo 4; Lc 10:33; At 1:8).'], src:'2Rs 17:24-41; Ed 4:1-3; Lc 10:30-37; Jo 4:9,39-42; At 1:8; 8:5.'}
 },
 endTitle:'A queda de Samaria', endText:'Oseias, o último rei de Israel, deixou de pagar tributo à Assíria e pediu ajuda ao Egito. O rei da Assíria cercou Samaria três anos e a tomou, e levou o povo de Israel para longe, junto ao rio Habor e às cidades dos medos. A Bíblia explica por quê: Israel pecou contra o Deus que o tirou do Egito, serviu ídolos e não ouviu os profetas, que diziam: convertei-vos dos vossos maus caminhos. Outros povos foram morar em Samaria e misturaram o culto ao Senhor com os seus deuses.',
 events:[['Oseias busca o Egito','2Rs 17:4'],['Três anos de cerco','2Rs 17:5'],['Samaria cai','2Rs 17:6'],['Porque pecaram','2Rs 17:7'],['Convertei-vos','2Rs 17:13'],['Novos povos em Samaria','2Rs 17:24']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Havendo Deus, antigamente, falado... pelos profetas, a nós falou-nos, nestes últimos dias, pelo Filho.','Hb 1:1-2'],['Como os judeus não se comunicam com os samaritanos...','Jo 4:9'],['Ser-me-eis testemunhas, tanto em Jerusalém como em toda a Judeia e Samaria.','At 1:8']]},
 promessa:{t:'Deus chama ao arrependimento antes do juízo', ref:'2Rs 17:13'},
 versiculo:{v:'Convertei-vos de vossos maus caminhos', ref:'2Rs 17:13'},
 conversa:['Quem tomou Samaria? (2Rs 17:6)','Por que Israel caiu? (2Rs 17:7)','O que os profetas diziam ao povo? (2Rs 17:13)'],
 read:'Leiam 2 Reis 17:7-14 e Hebreus 3:7-8. Perguntem: Deus tem me avisado de algo que eu não estou ouvindo?',
 estudo:{
  leitura:'Deuteronômio 28:15,36,64; 2 Reis 17; 18:9-12; Oseias 13:16; Amós 7:10-17; João 4:4-42; Atos 1:8; 8:4-8; Hebreus 3:7-15',
  interpretar:[
   {q:'Qual foi a verdadeira causa da queda de Samaria?',
    ops:['O pecado de Israel contra o Senhor','A traição do rei do Egito','A falta de água durante o cerco'],
    com:'E sucedeu isso porquanto os filhos de Israel pecaram contra o Senhor (2Rs 17:7).', refs:'2Rs 17:7-18'},
   {q:'Deus avisou antes de julgar?',
    com:'Sim, muitas vezes, pelo ministério de todos os profetas; mas eles endureceram a cerviz (2Rs 17:13-14). Henry: quando a medida do pecado se enche, o Senhor não espera mais.', refs:'2Rs 17:13-14'},
   {q:'Como surgiram os samaritanos?',
    ops:['De povos trazidos pela Assíria que misturaram o culto ao Senhor com ídolos','De judeus fiéis que fugiram de Jerusalém e guardaram a lei sem mudar nada','De soldados de Jeú que receberam terras em Samaria depois da guerra'],
    com:'Ao Senhor temiam e, também, a seus deuses serviam (2Rs 17:33).', refs:'2Rs 17:24-41; Jo 4:9'}
  ],
  comparar:{t:'Samaria', passagens:[
    {ref:'2Rs 17:33', t:'Ao Senhor temiam e, também, a seus deuses serviam.'},
    {ref:'Jo 4:23', t:'Os verdadeiros adoradores adorarão o Pai em espírito e em verdade.'},
    {ref:'At 8:5', t:'E, descendo Filipe à cidade de Samaria, lhes pregava a Cristo.'}],
   q:'O que essas passagens mostram?',
   com:'Samaria, terra do culto misturado, recebeu de Jesus e dos apóstolos o convite ao culto verdadeiro.'},
  cristo:'Samaria caiu porque o povo não ouviu os profetas. Mas a história não acabou ali. Jesus sentou-se junto ao poço de Jacó, em Samaria, e ofereceu água viva a uma mulher samaritana (Jo 4). Depois mandou os discípulos serem testemunhas em Samaria (At 1:8). O Deus que julgou o pecado de Samaria é o mesmo que, em Cristo, foi buscar os samaritanos.',
  aplicar:['Ouça hoje um aviso de Deus que você tem adiado e responda com arrependimento.','Há algum "culto misturado" em você: Deus junto com outros "deuses"? Escolha servir só a ele.']
 }});

})();
