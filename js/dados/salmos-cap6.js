/* Salmos por blocos, lote 6: Sl 104 – 134. */
window.CAPS = window.CAPS || [];
(function(){
const REINO = {era:'reino', eraName:'O reino: Samuel, Saul e Davi'}, SALOMAO = {era:'salomao', eraName:'Salomão: sabedoria e templo'}, RET = {era:'retorno', eraName:'O retorno e a espera'};
const DAVI = {id:'davi', nm:'Davi', r:'laE'}, SAL = {id:'salomao', nm:'Salomão', r:'laB'};
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judeu',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',r:'laA',x:230},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:290}];
const PEREG = [{id:'peregrino',nm:'Peregrino',r:'laC',x:130},{id:'peregrina',nm:'Peregrina',k:'woman',r:'laE',x:190},{id:'peregrino',nm:'Peregrino',k:'old',r:'laA',x:250}];

/* ===================== Sl 104–107 ===================== */
CAPS.push({...RET, id:'sl-36', title:'Salmos 104–107: a criação, o êxodo e os remidos', ref:'Sl 104–107',
 scenes:[
  {place:'Quão variadas são as tuas obras', ref:'Sl 104', bg:'campina', cue:'alianca', flags:{gente:[{id:'salmista',nm:'Salmista',r:'laC',x:200}]},
   hot:[{n:'criacao2',x:300,y:240,label:'Um passeio pela criação'}], beats:[
    {nar:'Bendize, ó minha alma, ao Senhor! Senhor, Deus meu, tu és magnificentíssimo; estás vestido de glória e de majestade. Cobres-te de luz como de uma veste.', ref:'Sl 104:1-2'},
    {nar:'Ó Senhor, quão variadas são as tuas obras! Todas as coisas fizeste com sabedoria; cheia está a terra das tuas riquezas.', ref:'Sl 104:24'},
    {game:'lacuna', w:'sabedoria', ops:['pressa','força']},
    {game:'texto', q:'Que história o Salmo 104 canta?', ops:['A criação, dos céus aos animais e ao homem','O êxodo','A vida de Davi'], ref:'Sl 104', tip:'Parece Gênesis 1 em forma de canção.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Lembrai-vos das maravilhas', ref:'Sl 105–106', bg:'deserto', cue:'alianca', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'historia2',x:300,y:240,label:'Dois lados da mesma história'}], beats:[
    {nar:'Louvai ao Senhor e invocai o seu nome; fazei conhecidas as suas obras entre os povos. Adiante deles enviou um varão, José, que foi vendido por escravo.', ref:'Sl 105:1,17'},
    {game:'lacuna', w:'José', ops:['Davi','Elias']},
    {nar:'O Salmo 106 conta a mesma história pelo outro lado: o povo pecou no mar, no deserto e na terra; mas Deus olhou para a sua angústia, lembrou-se do seu concerto e se arrependeu segundo a multidão das suas misericórdias.', ref:'Sl 106:6-7,44-45'},
    {game:'texto', q:'Qual é a diferença entre os Salmos 105 e 106?', ops:['O 105 conta a fidelidade de Deus; o 106, a infidelidade do povo e a misericórdia de Deus','O 105 é triste e o 106 alegre','Nenhuma'], ref:'Sl 105; 106', tip:'A mesma história vista de dois lados.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Digam-no os remidos do Senhor', ref:'Sl 107', bg:'mar', cue:'alianca', flags:{gente:[{id:'marinheiro',nm:'Marinheiro',r:'laD',x:200}]},
   hot:[{n:'remidos',x:300,y:240,label:'Quatro grupos salvos'}], beats:[
    {nar:'Louvai ao Senhor, porque ele é bom, porque a sua benignidade dura para sempre. Digam-no os remidos do Senhor, os que remiu da mão do inimigo.', ref:'Sl 107:1-2'},
    {game:'lacuna', w:'remidos', ops:['ricos','fortes']},
    {nar:'Então, clamaram ao Senhor na sua angústia, e ele os livrou das suas necessidades. Enviou a sua palavra, e os sarou. Faz cessar a tormenta, e acalmam-se as ondas.', ref:'Sl 107:19-20,29'},
    {game:'ordem', prompt:'Ponha os salmos na ordem.', items:['Bendize, ó minha alma: a criação','Quão variadas são as tuas obras','Fazei conhecidas as suas obras: o êxodo','José vendido por escravo','O povo pecou, mas Deus se lembrou','Digam-no os remidos do Senhor'], ref:'Sl 104–107', done:'Criação, êxodo, pecado e redenção: quatro salmos que contam a Bíblia inteira e terminam com os remidos dando graças.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ó Senhor, quão variadas são as tuas obras! Todas as coisas fizeste com sabedoria', ref:'Sl 104:24'}
  ]}
 ],
 notes:{
  criacao2:{tipo:'teo', t:'Um passeio pela criação', p:['O Salmo 104 segue a ordem de Gênesis 1: luz, céus, águas, terra, plantas, sol e lua, animais do mar e da terra, e o homem que sai ao trabalho até à tarde (Sl 104:2-23).','Deus não só criou, mas sustenta tudo: todos esperam por ti, para que lhes dês o sustento; envias o teu Espírito, e são criados (Sl 104:27-30).'], src:'Gn 1; Sl 104; Jó 38–39; Mt 6:26-30; Cl 1:16-17.'},
  historia2:{tipo:'teo', t:'Dois lados da mesma história', p:['O Salmo 105 conta a história de Abraão ao êxodo pelo lado da fidelidade de Deus: aliança, José, pragas, maná, água da rocha (Sl 105:8-45).','O Salmo 106 conta a mesma época pelo lado do pecado do povo: rebelião no mar, cobiça, bezerro de ouro, Baal-Peor, idolatria em Canaã. Mas Deus os salvou muitas vezes por amor do seu nome (Sl 106:7-8,43-46). Os versos iniciais e finais aparecem em 1 Crônicas 16.'], src:'1Cr 16:8-36; Sl 105; 106; At 7.'},
  remidos:{tipo:'teo', t:'Quatro grupos salvos', p:['O Salmo 107 abre o quinto livro dos Salmos e descreve quatro grupos: perdidos no deserto, presos em correntes, doentes por causa do pecado e marinheiros na tempestade (Sl 107:4-32). Todos clamam e são salvos.','O refrão diz: louvem ao Senhor pela sua bondade e pelas suas maravilhas para com os filhos dos homens (Sl 107:8,15,21,31). "Enviou a sua palavra e os sarou" e "faz cessar a tormenta" lembram Jesus curando com uma palavra e acalmando o mar (Mt 8:8,26).'], src:'Sl 107; Mt 8:8,23-27; Lc 15:4-7.'}
 },
 endTitle:'Criação, êxodo e redenção', endText:'O Salmo 104 canta a criação: bendize, ó minha alma, ao Senhor; tu estás vestido de luz, estendeste o céu, deste água às fontes e alimento aos animais; quão variadas são as tuas obras, e todas foram feitas com sabedoria! O Salmo 105 conta a fidelidade de Deus na história: a aliança com Abraão, José vendido como escravo, as pragas, o maná e a água da rocha. O Salmo 106 conta a mesma história pelo lado do povo, que pecou muitas vezes, e de Deus, que se lembrou da aliança e teve misericórdia. E o Salmo 107 convida: louvem ao Senhor, porque ele é bom; digam isso os resgatados do Senhor! Ele enviou a sua palavra e os curou, e acalmou a tempestade.',
 events:[['Bendize, ó minha alma','Sl 104:1'],['Quão variadas são as tuas obras','Sl 104:24'],['José vendido por escravo','Sl 105:17'],['O povo pecou, Deus se lembrou','Sl 106:45'],['Digam-no os remidos','Sl 107:2'],['Faz cessar a tormenta','Sl 107:29']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Todas as coisas foram criadas por ele e para ele.','Cl 1:16'],['Dize somente uma palavra, e o meu criado sarará.','Mt 8:8'],['Levantando-se, repreendeu os ventos e o mar, e seguiu-se uma grande bonança.','Mt 8:26']]},
 promessa:{t:'O Senhor ouve os que clamam na angústia e os livra', ref:'Sl 107:6,13,19,28'},
 versiculo:{v:'Ó Senhor, quão variadas são as tuas obras! Todas as coisas fizeste com sabedoria', ref:'Sl 104:24'},
 conversa:['Que obra de Deus o Salmo 104 canta?','Quem foi enviado adiante do povo? (Sl 105:17)','Quem deve dizer que o Senhor é bom? (Sl 107:2)'],
 read:'Leiam o Salmo 107:23-31 e Mateus 8:23-27. Perguntem: de que "tempestade" o Senhor já me livrou?',
 estudo:{
  leitura:'Gênesis 1; Salmos 104–107; Mateus 8:5-13,23-27; Colossenses 1:15-20; Atos 7:2-53',
  interpretar:[
   {q:'O que o Salmo 104 ensina sobre a criação?',
    ops:['Que Deus a fez com sabedoria e continua a sustentá-la','Que Deus a fez e depois a deixou seguir sozinha','Que a natureza é divina e deve ser adorada'],
    com:'Todas as coisas fizeste com sabedoria... envias o teu Espírito, e são criados (Sl 104:24,30).', refs:'Sl 104:24-30'},
   {q:'Por que os Salmos 105 e 106 contam a mesma história de dois jeitos?',
    com:'Para mostrar a fidelidade de Deus e a infidelidade do povo; a salvação dependeu da misericórdia de Deus (Sl 105:8; 106:44-45).', refs:'Sl 105:8-11; 106:6-8,43-46'},
   {q:'O que os quatro grupos do Salmo 107 têm em comum?',
    ops:['Clamaram ao Senhor na angústia e foram salvos','Pagaram os seus votos antes de pedir socorro','Eram reis que perderam o trono na guerra'],
    com:'Então, clamaram ao Senhor na sua angústia, e ele os livrou (Sl 107:6,13,19,28).', refs:'Sl 107:4-32'}
  ],
  comparar:{t:'a palavra que sara', passagens:[
    {ref:'Sl 107:20', t:'Enviou a sua palavra, e os sarou.'},
    {ref:'Mt 8:8', t:'Dize somente uma palavra, e o meu criado sarará.'},
    {ref:'Jo 1:14', t:'E o Verbo se fez carne e habitou entre nós.'}],
   q:'O que essas passagens mostram?',
   com:'A Palavra que Deus enviou para curar veio em pessoa: Jesus.'},
  cristo:'O Salmo 104 canta o Criador; Colossenses diz que tudo foi criado por Cristo e para Cristo (Cl 1:16). O Salmo 107 diz que Deus enviou a sua palavra e curou, e que acalma a tempestade; Jesus curou com uma palavra e acalmou o mar, e os discípulos perguntaram: quem é este? (Mt 8:8,27). Ele é o Redentor dos remidos.',
  aplicar:['Saia ao ar livre e louve a Deus por cinco obras da criação.','Conte a alguém, como os remidos, algo que Deus fez por você.']
 }});

/* ===================== Sl 108–110 ===================== */
CAPS.push({...REINO, id:'sl-37', title:'Salmos 108–110: disse o Senhor ao meu Senhor', ref:'Sl 108–110',
 scenes:[
  {place:'Preparado está o meu coração', ref:'Sl 108–109', bg:'campo', cue:'alianca', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'preparado',x:300,y:240,label:'Mas eu faço oração'}], beats:[
    {who:'Davi', t:'Preparado está o meu coração, ó Deus; cantarei e salmodiarei com toda a minha alma.', ref:'Sl 108:1'},
    {game:'lacuna', w:'coração', ops:['exército','palácio']},
    {who:'Davi', t:'Em recompensa do meu amor, são meus adversários; mas eu faço oração.', ref:'Sl 109:4'},
    {game:'texto', q:'O que Davi faz quando pagam o seu amor com ódio?', ops:['Ora','Vinga-se','Foge'], ref:'Sl 109:4', tip:'Mas eu...'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Assenta-te à minha direita', ref:'Sl 110:1-3', bg:'palacio', cue:'alianca', flags:{gloria:true, gente:[{id:'rei',nm:'O Senhor de Davi',r:'laB',x:200,s:1.08}]},
   hot:[{n:'meusenhor',x:300,y:240,label:'A pergunta de Jesus'}], beats:[
    {nar:'Disse o Senhor ao meu Senhor: Assenta-te à minha mão direita, até que ponha os teus inimigos por escabelo dos teus pés.', ref:'Sl 110:1'},
    {game:'lacuna', w:'direita', ops:['porta','frente']},
    {game:'texto', q:'Que pergunta Jesus fez sobre o Salmo 110:1?', ops:['Se Davi chama o Cristo de Senhor, como é seu filho?','Quem escreveu o salmo?','Onde Davi morava?'], ref:'Mt 22:41-46', tip:'Ninguém soube responder.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Sacerdote eterno', ref:'Sl 110:4-7', bg:'santuario', cue:'alianca', flags:{gente:[{id:'melquisedeque',nm:'Melquisedeque',k:'old',r:'laA',x:200}]},
   hot:[{n:'melquisedeque',x:300,y:240,label:'Rei e sacerdote'}], beats:[
    {nar:'Jurou o Senhor e não se arrependerá: Tu és um sacerdote eterno, segundo a ordem de Melquisedeque.', ref:'Sl 110:4'},
    {game:'lacuna', w:'sacerdote', ops:['soldado','profeta']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Preparado está o meu coração','Em recompensa do meu amor, adversários','Mas eu faço oração','Disse o Senhor ao meu Senhor','Assenta-te à minha direita','Tu és sacerdote eterno, segundo Melquisedeque'], ref:'Sl 108–110', done:'O Salmo 110 é o mais citado no Novo Testamento: o Rei que se assenta à direita de Deus é também Sacerdote para sempre.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Disse o Senhor ao meu Senhor: Assenta-te à minha mão direita', ref:'Sl 110:1'}
  ]}
 ],
 notes:{
  preparado:{tipo:'teo', t:'Mas eu faço oração', p:['O Salmo 108 junta partes dos Salmos 57 e 60: louvor que acorda a aurora e confiança na vitória (Sl 108:1-13).','O Salmo 109 é um lamento duro contra um traidor que pagou o bem com o mal (Sl 109:2-5). Davi não se vinga com as próprias mãos: faz oração e entrega o caso a Deus (Sl 109:4,21,26). Pedro aplicou parte dele a Judas (At 1:20).'], src:'Sl 57:7-11; 60:5-12; 108; 109; At 1:20; Rm 12:19.'},
  meusenhor:{tipo:'teo', t:'A pergunta de Jesus', p:['No Salmo 110, Davi ouve Deus (o Senhor) falando ao seu Senhor (Adonai): senta-te à minha direita (Sl 110:1). Quem seria o Senhor de Davi, o rei?','Jesus perguntou aos fariseus: se Davi chama o Cristo de Senhor, como ele é seu filho? Ninguém respondeu (Mt 22:41-46). A resposta é que o Messias é Filho de Davi e também Senhor de Davi: Deus feito homem. Pedro citou este verso no Pentecostes (At 2:34-36).'], src:'Sl 110:1-3; Mt 22:41-46; At 2:32-36; Hb 1:13; 10:12-13.'},
  melquisedeque:{tipo:'teo', t:'Rei e sacerdote', p:['Melquisedeque era rei de Salém e sacerdote do Deus Altíssimo, e abençoou Abraão (Gn 14:18-20). Em Israel, reis vinham de Judá e sacerdotes de Levi; ninguém podia ser os dois (2Cr 26:18).','O Salmo 110 anuncia um Rei que seria Sacerdote eterno, da ordem de Melquisedeque, por juramento de Deus (Sl 110:4). Hebreus 5–7 mostra que isso se cumpre em Jesus.'], src:'Gn 14:18-20; Sl 110:4; Hb 5:5-10; 7:1-28.'}
 },
 endTitle:'O Senhor de Davi', endText:'No Salmo 108, Davi diz: o meu coração está firme, ó Deus; vou cantar com toda a alma. No Salmo 109, traído por quem ele amava, Davi responde: mas eu oro. E no Salmo 110, Davi ouve Deus falando ao seu Senhor: senta-te à minha direita, até que eu ponha os teus inimigos debaixo dos teus pés. Deus jurou: tu és sacerdote para sempre, segundo a ordem de Melquisedeque. Jesus perguntou: se Davi chama o Messias de Senhor, como ele pode ser filho de Davi? A resposta é Jesus, Filho de Davi e Senhor de Davi, Rei e Sacerdote ao mesmo tempo.',
 events:[['Preparado está o meu coração','Sl 108:1'],['Mas eu faço oração','Sl 109:4'],['Disse o Senhor ao meu Senhor','Sl 110:1'],['Assenta-te à minha direita','Sl 110:1'],['Os inimigos por escabelo','Sl 110:1'],['Sacerdote eterno','Sl 110:4']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Se Davi, pois, lhe chama Senhor, como é seu filho?','Mt 22:45'],['Assentou-se à destra da Majestade, nas alturas.','Hb 1:3'],['Tu és sacerdote eternamente, segundo a ordem de Melquisedeque.','Hb 5:6']]},
 promessa:{t:'O Rei à direita de Deus vencerá todos os inimigos', ref:'Sl 110:1'},
 versiculo:{v:'Disse o Senhor ao meu Senhor: Assenta-te à minha mão direita', ref:'Sl 110:1'},
 conversa:['O que Davi faz quando pagam o amor com ódio? (Sl 109:4)','O que Deus diz ao Senhor de Davi? (Sl 110:1)','De que ordem é o sacerdote eterno? (Sl 110:4)'],
 read:'Leiam o Salmo 110 e Mateus 22:41-46. Perguntem: Jesus é o meu Rei e o meu Sacerdote?',
 estudo:{
  leitura:'Gênesis 14:17-20; Salmos 108–110; Mateus 22:41-46; Atos 2:32-36; Hebreus 1:3,13; 5:5-10; 7:1-28',
  interpretar:[
   {q:'Como Davi reage à traição no Salmo 109?',
    ops:['Ora e entrega o caso a Deus','Reúne soldados e prende o traidor','Finge que nada aconteceu'],
    com:'Em recompensa do meu amor, são meus adversários; mas eu faço oração (Sl 109:4).', refs:'Sl 109:4,21-27'},
   {q:'Quem é o "meu Senhor" de Salmo 110:1?',
    com:'O Messias, que é Filho de Davi e também Senhor de Davi; Jesus aplicou o verso a si (Mt 22:41-46).', refs:'Sl 110:1; Mt 22:41-46; At 2:34-36'},
   {q:'O que é especial no sacerdote "segundo a ordem de Melquisedeque"?',
    ops:['É rei e sacerdote ao mesmo tempo, e para sempre','É da tribo de Levi, como Arão, e serve só até os cinquenta anos','É escolhido pelo povo todo ano e pode ter mais de uma esposa'],
    com:'Tu és um sacerdote eterno, segundo a ordem de Melquisedeque (Sl 110:4; Hb 7:1-3).', refs:'Sl 110:4; Hb 7'}
  ],
  comparar:{t:'à direita de Deus', passagens:[
    {ref:'Sl 110:1', t:'Assenta-te à minha mão direita.'},
    {ref:'At 2:34-36', t:'Disse o Senhor ao meu Senhor... Deus o fez Senhor e Cristo.'},
    {ref:'Hb 10:12', t:'Assentou-se para sempre à destra de Deus.'}],
   q:'O que essas passagens mostram?',
   com:'O lugar à direita de Deus foi ocupado por Jesus depois da ressurreição.'},
  cristo:'O Salmo 110 é o mais citado no Novo Testamento. Jesus o usou para mostrar que o Messias é Senhor de Davi (Mt 22:45). Pedro o pregou no Pentecostes: Deus fez Jesus Senhor e Cristo (At 2:36). E Hebreus mostra que Jesus é o Sacerdote eterno da ordem de Melquisedeque, que ofereceu um único sacrifício e se assentou à direita de Deus (Hb 7; 10:12).',
  aplicar:['Agradeça a Jesus por ser Rei que governa e Sacerdote que intercede por você.','Quando alguém pagar o seu bem com o mal, responda com oração.']
 }});

/* ===================== Sl 111–118 ===================== */
CAPS.push({...RET, id:'sl-38', title:'Salmos 111–118: aleluia! O Hallel da Páscoa', ref:'Sl 111–118',
 scenes:[
  {place:'Não a nós, Senhor', ref:'Sl 111–115', bg:'templo', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'hallel',x:300,y:240,label:'Cantado na ceia'}], beats:[
    {nar:'O temor do Senhor é o princípio da sabedoria. Desde o nascimento do sol até ao ocaso, seja louvado o nome do Senhor.', ref:'Sl 111:10; 113:3'},
    {nar:'Não a nós, Senhor, não a nós, mas ao teu nome dá glória, por amor da tua benignidade e da tua verdade.', ref:'Sl 115:1'},
    {game:'lacuna', w:'glória', ops:['riqueza','força']},
    {game:'texto', q:'A quem deve ir a glória, segundo o Salmo 115:1?', ops:['Ao nome do Senhor','A nós','Ao rei'], ref:'Sl 115:1', tip:'Não a nós.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O cálice da salvação', ref:'Sl 116–117', bg:'santuario', cue:'alianca', flags:{gente:[{id:'salmista',nm:'Salmista',r:'laC',x:200}]},
   hot:[{n:'calice',x:300,y:240,label:'Que darei ao Senhor?'}], beats:[
    {nar:'Que darei eu ao Senhor por todos os benefícios que me tem feito? Tomarei o cálice da salvação e invocarei o nome do Senhor.', ref:'Sl 116:12-13'},
    {game:'lacuna', w:'cálice', ops:['escudo','pão']},
    {nar:'Louvai ao Senhor todas as nações, louvai-o todos os povos. Porque a sua benignidade é grande para conosco.', ref:'Sl 117:1-2'},
    {game:'texto', q:'Qual é o menor salmo da Bíblia?', ops:['O Salmo 117, que chama todas as nações a louvar','O Salmo 1','O Salmo 119'], ref:'Sl 117', tip:'Só dois versos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A pedra rejeitada', ref:'Sl 118', bg:'portas', cue:'alianca', flags:{aberto:true, gloria:true, gente:POVO},
   hot:[{n:'pedra',x:300,y:240,label:'Bendito o que vem'}], beats:[
    {nar:'A pedra que os edificadores rejeitaram tornou-se cabeça de esquina. Da parte do Senhor se fez isso; maravilhoso é aos nossos olhos. Este é o dia que fez o Senhor; regozijemo-nos e alegremo-nos nele.', ref:'Sl 118:22-24'},
    {game:'lacuna', w:'pedra', ops:['porta','árvore']},
    {nar:'Bendito aquele que vem em nome do Senhor; nós vos bendizemos desde a Casa do Senhor.', ref:'Sl 118:26'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['O temor do Senhor é o princípio da sabedoria','Não a nós, Senhor, não a nós','Tomarei o cálice da salvação','Louvai ao Senhor todas as nações','A pedra rejeitada tornou-se cabeça de esquina','Bendito o que vem em nome do Senhor'], ref:'Sl 111–118', done:'Estes salmos eram cantados na Páscoa. Jesus os cantou na última ceia e depois foi ao monte das Oliveiras como a pedra rejeitada.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Este é o dia que fez o Senhor; regozijemo-nos e alegremo-nos nele', ref:'Sl 118:24'}
  ]}
 ],
 notes:{
  hallel:{tipo:'hist', t:'Cantado na ceia', p:['Os Salmos 113 a 118 formam o "Hallel do Egito", cantado nas grandes festas, especialmente na Páscoa: 113–114 antes da refeição e 115–118 depois. O Salmo 114 lembra o mar que fugiu e o Jordão que voltou atrás.','Na última ceia, depois de cantar um hino, Jesus e os discípulos saíram para o monte das Oliveiras (Mt 26:30). Muito provavelmente foi o Hallel.'], src:'Sl 113–118; Mt 26:30; Mc 14:26.'},
  calice:{tipo:'teo', t:'Que darei ao Senhor?', p:['O Salmo 116 é de alguém salvo da morte: os laços da morte me cercaram; clamei, e ele me livrou (Sl 116:3-8). A resposta: tomarei o cálice da salvação (Sl 116:13). "Preciosa é à vista do Senhor a morte dos seus santos" (Sl 116:15).','O Salmo 117 tem só dois versos e chama todas as nações. Paulo o cita para mostrar que os gentios também louvariam a Deus (Rm 15:11).'], src:'Sl 116; 117; Lc 22:20; Rm 15:8-11.'},
  pedra:{tipo:'teo', t:'Bendito o que vem', p:['O Salmo 118 era cantado subindo ao templo: abri-me as portas da justiça (Sl 118:19). A multidão gritou "bendito o que vem em nome do Senhor" quando Jesus entrou em Jerusalém (Sl 118:26; Mt 21:9).','Jesus disse que ele era a pedra rejeitada pelos construtores que virou pedra principal (Mt 21:42). Pedro repetiu isso diante do sinédrio (At 4:11).'], src:'Sl 118; Mt 21:9,42; At 4:10-12; 1Pe 2:4-7.'}
 },
 endTitle:'O Hallel', endText:'Os Salmos 111 a 118 são cânticos de aleluia. O temor do Senhor é o princípio da sabedoria; do nascer ao pôr do sol, seja louvado o nome do Senhor. Não a nós, Senhor, não a nós, mas ao teu nome dá glória. Alguém salvo da morte pergunta: o que darei ao Senhor por tudo de bom que ele fez? Tomarei o cálice da salvação. O Salmo 117, o menor, chama todas as nações a louvar. E o Salmo 118 diz: a pedra que os construtores rejeitaram virou a pedra principal; este é o dia que o Senhor fez; bendito o que vem em nome do Senhor. Estes salmos eram cantados na Páscoa, e Jesus os cantou na última ceia.',
 events:[['O princípio da sabedoria','Sl 111:10'],['Do nascer ao pôr do sol','Sl 113:3'],['Não a nós, Senhor','Sl 115:1'],['O cálice da salvação','Sl 116:13'],['Louvai todas as nações','Sl 117:1'],['A pedra rejeitada','Sl 118:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E, tendo cantado o hino, saíram para o monte das Oliveiras.','Mt 26:30'],['Hosana ao Filho de Davi! Bendito o que vem em nome do Senhor!','Mt 21:9'],['Ele é a pedra que foi rejeitada por vós, os edificadores, a qual foi posta por cabeça de esquina.','At 4:11']]},
 promessa:{t:'A benignidade do Senhor dura para sempre', ref:'Sl 118:1,29'},
 versiculo:{v:'Este é o dia que fez o Senhor; regozijemo-nos e alegremo-nos nele', ref:'Sl 118:24'},
 conversa:['A quem deve ir a glória? (Sl 115:1)','O que o salmista toma em Sl 116:13?','O que aconteceu com a pedra rejeitada? (Sl 118:22)'],
 read:'Leiam o Salmo 118:19-29 e Mateus 21:1-11,42. Perguntem: Jesus é a pedra principal da minha vida?',
 estudo:{
  leitura:'Salmos 111–118; Mateus 21:1-11,42; 26:26-30; Atos 4:8-12; Romanos 15:8-11; 1 Pedro 2:4-8',
  interpretar:[
   {q:'Quando o Hallel (Sl 113–118) era cantado?',
    ops:['Nas grandes festas, especialmente na Páscoa','Nos funerais dos reis da casa de Davi','Só na coroação de um novo rei em Judá'],
    com:'Tendo cantado o hino, saíram para o monte das Oliveiras (Mt 26:30).', refs:'Sl 113–118; Mt 26:30'},
   {q:'O que significa "não a nós, Senhor"?',
    com:'Que toda glória pertence a Deus, por causa da sua benignidade e verdade, e não aos nossos méritos (Sl 115:1).', refs:'Sl 115:1-8'},
   {q:'Quem é a pedra rejeitada do Salmo 118?',
    ops:['Jesus, rejeitado pelos líderes e feito pedra principal','Davi, rejeitado pelos irmãos e depois feito rei em Hebrom','Pedro, rejeitado pelos outros e feito líder da igreja'],
    com:'Ele é a pedra que foi rejeitada por vós, os edificadores (At 4:11; Mt 21:42).', refs:'Sl 118:22; Mt 21:42; At 4:11'}
  ],
  comparar:{t:'a pedra', passagens:[
    {ref:'Sl 118:22', t:'A pedra que os edificadores rejeitaram tornou-se cabeça de esquina.'},
    {ref:'Is 28:16', t:'Eis que eu assentei em Sião uma pedra... pedra preciosa de esquina.'},
    {ref:'1Pe 2:7', t:'Para vós, os que credes, é preciosa.'}],
   q:'O que essas passagens mostram?',
   com:'A pedra rejeitada pelos homens é a pedra preciosa escolhida por Deus: Jesus.'},
  cristo:'Jesus cantou o Hallel na última ceia, pouco antes de ir para a cruz (Mt 26:30). Ele tomou o cálice da salvação e o deu aos discípulos como sinal da nova aliança no seu sangue (Lc 22:20). A multidão gritou "bendito o que vem" (Mt 21:9), os líderes o rejeitaram, mas Deus o fez pedra principal ao ressuscitá-lo (At 4:11). Este é o dia que o Senhor fez!',
  aplicar:['Responda à pergunta do Salmo 116:12: o que vou dar ao Senhor esta semana?','Cante o Salmo 118:24 ao começar o domingo.']
 }});

/* ===================== Sl 119:1-88 ===================== */
CAPS.push({...RET, id:'sl-39', title:'Salmo 119:1-88: escondi a tua palavra no meu coração', ref:'Sl 119:1-88',
 scenes:[
  {place:'Como purificará o jovem?', ref:'Sl 119:1-16', bg:'santuario', cue:'alianca', flags:{gente:[{id:'jovem',nm:'Jovem',r:'laC',x:200}]},
   hot:[{n:'alfabeto',x:300,y:240,label:'Um salmo de 22 letras'}], beats:[
    {nar:'Bem-aventurados os que trilham caminhos retos e andam na lei do Senhor. Como purificará o jovem o seu caminho? Observando-o conforme a tua palavra.', ref:'Sl 119:1,9'},
    {game:'lacuna', w:'palavra', ops:['força','riqueza']},
    {nar:'Escondi a tua palavra no meu coração, para eu não pecar contra ti.', ref:'Sl 119:11'},
    {game:'texto', q:'Como o jovem pode guardar puro o seu caminho?', ops:['Vivendo de acordo com a palavra de Deus','Fugindo das pessoas','Sendo forte'], ref:'Sl 119:9', tip:'E escondendo-a no coração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Desvenda os meus olhos', ref:'Sl 119:17-48', bg:'campo', cue:'sonho', flags:{gente:[{id:'salmista',nm:'Salmista',r:'laC',x:200}]},
   hot:[{n:'olhos',x:300,y:240,label:'Peregrino na terra'}], beats:[
    {nar:'Desvenda os meus olhos, para que veja as maravilhas da tua lei. Sou peregrino na terra; não escondas de mim os teus mandamentos.', ref:'Sl 119:18-19'},
    {game:'lacuna', w:'olhos', ops:['portas','mãos']},
    {nar:'Inclina o meu coração aos teus testemunhos e não à cobiça. Desvia os meus olhos de contemplarem a vaidade.', ref:'Sl 119:36-37'},
    {game:'texto', q:'O que o salmista pede para ver em Salmo 119:18?', ops:['As maravilhas da lei de Deus','O futuro','As riquezas da terra'], ref:'Sl 119:18', tip:'Ler com os olhos abertos por Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Foi-me bom ter sido afligido', ref:'Sl 119:49-88', bg:'luto', cue:'alianca', flags:{gente:[{id:'salmista',nm:'Salmista',r:'laC',x:200}]},
   hot:[{n:'aflicao',x:300,y:240,label:'Melhor que ouro e prata'}], beats:[
    {nar:'Antes de ser afligido, andava errado; mas agora guardo a tua palavra. Foi-me bom ter sido afligido, para que aprendesse os teus estatutos.', ref:'Sl 119:67,71'},
    {game:'lacuna', w:'afligido', ops:['rico','forte']},
    {nar:'Melhor é para mim a lei da tua boca do que milhares de ouro ou prata.', ref:'Sl 119:72'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Bem-aventurados os que andam na lei','Como purificará o jovem o seu caminho?','Escondi a tua palavra no meu coração','Desvenda os meus olhos','Foi-me bom ter sido afligido','Melhor que milhares de ouro e prata'], ref:'Sl 119:1-88', done:'O maior capítulo da Bíblia é um longo amor pela Palavra: ela guarda o jovem, abre os olhos e ensina até na dor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Escondi a tua palavra no meu coração, para eu não pecar contra ti', ref:'Sl 119:11'}
  ]}
 ],
 notes:{
  alfabeto:{tipo:'hist', t:'Um salmo de 22 letras', p:['O Salmo 119 é o maior capítulo da Bíblia: 176 versos em 22 estrofes, uma para cada letra do alfabeto hebraico; os oito versos de cada estrofe começam com a mesma letra.','Quase todo verso usa uma palavra para a Palavra de Deus: lei, testemunhos, caminhos, preceitos, estatutos, mandamentos, juízos, palavra, promessa. Muitos o ligam ao tempo de Esdras, quando o povo voltou a amar a Lei (Ed 7:10; Ne 8).'], src:'Ed 7:10; Ne 8:1-12; Sl 119:1-16.'},
  olhos:{tipo:'teo', t:'Peregrino na terra', p:['O salmista sabe que precisa de Deus para entender a Palavra: desvenda os meus olhos (Sl 119:18). Jesus abriu o entendimento dos discípulos para compreenderem as Escrituras (Lc 24:45).','Ele se chama peregrino na terra (Sl 119:19) e pede que Deus incline o seu coração para a Palavra e não para a cobiça (Sl 119:36-37).'], src:'Sl 119:17-48; Lc 24:45; 1Pe 2:11.'},
  aflicao:{tipo:'teo', t:'Melhor que ouro e prata', p:['O salmista diz algo surpreendente: foi bom ser afligido, porque a dor o trouxe de volta à Palavra (Sl 119:67,71). É a escola do deserto: Deus usa a aflição para ensinar.','Ele valoriza a Palavra acima de qualquer riqueza (Sl 119:72) e espera nela mesmo cercado de perseguidores (Sl 119:81-88).'], src:'Dt 8:2-3; Sl 119:49-88; Hb 12:10-11.'}
 },
 endTitle:'Escondida no coração', endText:'O Salmo 119 é o maior capítulo da Bíblia e é todo sobre a Palavra de Deus. Tem 22 partes, uma para cada letra do alfabeto hebraico. Felizes os que andam na lei do Senhor! Como um jovem pode manter puro o seu caminho? Vivendo de acordo com a tua palavra. Guardei a tua palavra no meu coração para não pecar contra ti. Abre os meus olhos para eu ver as maravilhas da tua lei. Antes de sofrer, eu andava errado; agora guardo a tua palavra. Foi bom para mim ter sido afligido, para aprender os teus decretos. A lei da tua boca vale mais para mim do que milhares de moedas de ouro e prata.',
 events:[['Bem-aventurados os retos','Sl 119:1'],['Como purificará o jovem?','Sl 119:9'],['Escondi a tua palavra','Sl 119:11'],['Desvenda os meus olhos','Sl 119:18'],['Foi-me bom ter sido afligido','Sl 119:71'],['Melhor que ouro e prata','Sl 119:72']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Está escrito: Nem só de pão viverá o homem.','Mt 4:4'],['Então, abriu-lhes o entendimento para compreenderem as Escrituras.','Lc 24:45'],['A palavra de Cristo habite em vós abundantemente.','Cl 3:16']]},
 promessa:{t:'A Palavra guardada no coração protege do pecado', ref:'Sl 119:11'},
 versiculo:{v:'Escondi a tua palavra no meu coração, para eu não pecar contra ti', ref:'Sl 119:11'},
 conversa:['Como o jovem guarda puro o seu caminho? (Sl 119:9)','Onde o salmista escondeu a Palavra? (Sl 119:11)','Por que foi bom ser afligido? (Sl 119:71)'],
 read:'Leiam o Salmo 119:9-16 e Mateus 4:1-4. Perguntem: que versículo eu tenho escondido no coração?',
 estudo:{
  leitura:'Deuteronômio 8:2-3; Salmo 119:1-88; Mateus 4:1-11; Lucas 24:44-45; Colossenses 3:16; 2 Timóteo 3:14-17',
  interpretar:[
   {q:'Como é organizado o Salmo 119?',
    ops:['Em 22 estrofes, uma para cada letra do alfabeto hebraico','Em 12 partes, uma para cada tribo que entrou na terra prometida','Em 40 orações, uma para cada ano que Israel passou no deserto'],
    com:'Cada estrofe de oito versos começa com a mesma letra hebraica.', refs:'Sl 119'},
   {q:'Para que esconder a Palavra no coração?',
    com:'Para não pecar contra Deus: a Palavra guardada protege nas horas de tentação, como Jesus mostrou no deserto (Sl 119:11; Mt 4:4).', refs:'Sl 119:9-11; Mt 4:1-11'},
   {q:'O que a aflição ensinou ao salmista?',
    ops:['A voltar e guardar a Palavra de Deus','A não confiar em mais ninguém','A deixar de lado a lei nos dias difíceis'],
    com:'Antes de ser afligido, andava errado; mas agora guardo a tua palavra (Sl 119:67).', refs:'Sl 119:67,71,75'}
  ],
  comparar:{t:'a Palavra no coração', passagens:[
    {ref:'Dt 6:6', t:'Estas palavras que hoje te ordeno estarão no teu coração.'},
    {ref:'Sl 119:11', t:'Escondi a tua palavra no meu coração.'},
    {ref:'Cl 3:16', t:'A palavra de Cristo habite em vós abundantemente.'}],
   q:'O que essas passagens mostram?',
   com:'Desde Moisés até Paulo, a Palavra deve morar no coração do povo de Deus.'},
  cristo:'O salmista guardou a Palavra no coração para não pecar. Jesus, tentado no deserto, respondeu três vezes com "está escrito" (Mt 4:4-10): a Palavra estava no seu coração. Ele mesmo é a Palavra feita carne (Jo 1:14), e foi ele quem abriu o entendimento dos discípulos para entenderem as Escrituras (Lc 24:45).',
  aplicar:['Escolha um versículo do Salmo 119 para decorar esta semana.','Antes de ler a Bíblia, ore o Salmo 119:18.']
 }});

/* ===================== Sl 119:89-176 ===================== */
CAPS.push({...RET, id:'sl-40', title:'Salmo 119:89-176: lâmpada para os meus pés é a tua palavra', ref:'Sl 119:89-176',
 scenes:[
  {place:'Para sempre no céu', ref:'Sl 119:89-104', bg:'ceu', cue:'alianca', flags:{gente:[{id:'salmista',nm:'Salmista',r:'laC',x:200}]},
   hot:[{n:'firme',x:300,y:240,label:'Mais doce que o mel'}], beats:[
    {nar:'Para sempre, ó Senhor, a tua palavra permanece no céu. Oh! Quanto amo a tua lei! É a minha meditação em todo o dia.', ref:'Sl 119:89,97'},
    {game:'lacuna', w:'céu', ops:['mar','vento']},
    {nar:'Oh! Quão doces são as tuas palavras ao meu paladar! Mais doces do que o mel à minha boca.', ref:'Sl 119:103'},
    {game:'texto', q:'Onde a palavra de Deus permanece para sempre?', ops:['No céu','Só no templo','Em Babilônia'], ref:'Sl 119:89', tip:'Ela não muda.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Lâmpada para os meus pés', ref:'Sl 119:105-136', bg:'estrada', cue:'sonho', flags:{noite:true, gente:[{id:'viajante',nm:'Viajante',r:'laC',x:200}]},
   hot:[{n:'lampada2',x:300,y:240,label:'Uma lamparina na estrada'}], beats:[
    {nar:'Lâmpada para os meus pés é tua palavra e luz, para o meu caminho.', ref:'Sl 119:105'},
    {game:'lacuna', w:'Lâmpada', ops:['Espada','Pedra']},
    {nar:'A exposição das tuas palavras dá luz e dá entendimento aos símplices.', ref:'Sl 119:130'},
    {game:'texto', q:'O que a palavra de Deus é para os pés, segundo Sl 119:105?', ops:['Uma lâmpada','Uma corrente','Uma pedra'], ref:'Sl 119:105', tip:'Ilumina o próximo passo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como ovelha desgarrada', ref:'Sl 119:137-176', bg:'campina', cue:'alianca', flags:{gente:[{id:'salmista',nm:'Salmista',r:'laC',x:200}]},
   hot:[{n:'ovelha',x:300,y:240,label:'O último verso'}], beats:[
    {nar:'Muita paz têm os que amam a tua lei, e para eles não há tropeço.', ref:'Sl 119:165'},
    {game:'lacuna', w:'paz', ops:['ouro','medo']},
    {nar:'Ando errante como ovelha desgarrada; busca o teu servo, pois não me esqueci dos teus mandamentos.', ref:'Sl 119:176'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Para sempre a tua palavra permanece','Quanto amo a tua lei!','Mais doces que o mel','Lâmpada para os meus pés','Muita paz têm os que amam a tua lei','Busca o teu servo, como ovelha desgarrada'], ref:'Sl 119:89-176', done:'O salmo termina não com orgulho, mas com humildade: depois de 175 versos amando a Palavra, o salmista pede ao Pastor que o busque.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Lâmpada para os meus pés é tua palavra e luz, para o meu caminho', ref:'Sl 119:105'}
  ]}
 ],
 notes:{
  firme:{tipo:'teo', t:'Mais doce que o mel', p:['A segunda metade começa com a firmeza da Palavra: permanece para sempre no céu, firme como a terra que Deus fundou (Sl 119:89-91).','O salmista ama a lei e medita nela o dia inteiro; por isso fica mais sábio que os inimigos e os mestres (Sl 119:97-100). A Palavra é doce como o mel (Sl 119:103).'], src:'Sl 119:89-104; Is 40:8; Mt 24:35; 1Pe 1:24-25.'},
  lampada2:{tipo:'hist', t:'Uma lamparina na estrada', p:['No mundo antigo, à noite, levava-se uma pequena lamparina de barro com azeite, que iluminava só alguns passos à frente. A Palavra é assim: lâmpada para os pés e luz para o caminho (Sl 119:105).','"A exposição das tuas palavras dá luz" (Sl 119:130): quando a Palavra é aberta e explicada, ela ilumina até os simples, como em Neemias 8:8.'], src:'Ne 8:8; Sl 119:105-136; Pv 6:23; 2Pe 1:19.'},
  ovelha:{tipo:'teo', t:'O último verso', p:['Depois de 175 versos de amor à Palavra, o salmo termina humilde: ando errante como ovelha desgarrada; busca o teu servo (Sl 119:176).','Quem ama a Palavra não se acha perfeito; reconhece que precisa ser buscado. Jesus contou a parábola do pastor que deixa as 99 para buscar a ovelha perdida (Lc 15:4-7).'], src:'Is 53:6; Sl 119:165-176; Lc 15:4-7; 1Pe 2:25.'}
 },
 endTitle:'Lâmpada e luz', endText:'A segunda metade do Salmo 119 continua louvando a Palavra de Deus. Senhor, a tua palavra permanece para sempre, firme nos céus. Como eu amo a tua lei! Medito nela o dia todo. Como são doces as tuas palavras, mais doces que o mel! A tua palavra é lâmpada para os meus pés e luz para o meu caminho. Quando ela é explicada, traz luz e dá entendimento aos simples. Os que amam a tua lei têm muita paz. E o salmo termina com humildade: ando perdido como uma ovelha desgarrada; vem buscar o teu servo, porque não me esqueci dos teus mandamentos.',
 events:[['Para sempre no céu','Sl 119:89'],['Quanto amo a tua lei','Sl 119:97'],['Mais doces que o mel','Sl 119:103'],['Lâmpada para os meus pés','Sl 119:105'],['Muita paz','Sl 119:165'],['Busca o teu servo','Sl 119:176']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O céu e a terra passarão, mas as minhas palavras não hão de passar.','Mt 24:35'],['Eu sou a luz do mundo; quem me segue não andará em trevas.','Jo 8:12'],['O Filho do Homem veio buscar e salvar o que se havia perdido.','Lc 19:10']]},
 promessa:{t:'Muita paz têm os que amam a Palavra de Deus', ref:'Sl 119:165'},
 versiculo:{v:'Lâmpada para os meus pés é tua palavra e luz, para o meu caminho', ref:'Sl 119:105'},
 conversa:['Onde a Palavra permanece para sempre? (Sl 119:89)','O que a Palavra é para os pés? (Sl 119:105)','Como o Salmo 119 termina? (Sl 119:176)'],
 read:'Leiam o Salmo 119:105 e Lucas 15:4-7. Perguntem: estou deixando a Palavra iluminar o meu próximo passo?',
 estudo:{
  leitura:'Neemias 8:1-8; Salmo 119:89-176; Isaías 40:6-8; Mateus 24:35; Lucas 15:3-7; 2 Pedro 1:19-21',
  interpretar:[
   {q:'O que significa a Palavra permanecer "no céu"?',
    ops:['Que é firme e não muda, como Deus','Que ninguém na terra pode ler','Que só será conhecida depois da morte'],
    com:'Para sempre, ó Senhor, a tua palavra permanece no céu (Sl 119:89).', refs:'Sl 119:89-91; Mt 24:35'},
   {q:'Por que a imagem da lâmpada é tão adequada?',
    com:'Porque a lamparina antiga iluminava o próximo passo no escuro; a Palavra guia a caminhada dia a dia (Sl 119:105).', refs:'Sl 119:105,130'},
   {q:'Por que o salmo termina com "busca o teu servo"?',
    ops:['Porque quem ama a Palavra reconhece que precisa ser buscado por Deus','Porque o salmista se escondeu de Deus e não queria mais ser achado por ele','Porque o salmo ficou sem o final, que se perdeu durante o exílio'],
    com:'Ando errante como ovelha desgarrada; busca o teu servo (Sl 119:176).', refs:'Sl 119:176; Lc 15:4-7'}
  ],
  comparar:{t:'a luz', passagens:[
    {ref:'Sl 119:105', t:'Lâmpada para os meus pés é tua palavra.'},
    {ref:'Pv 6:23', t:'O mandamento é uma lâmpada, e a lei, uma luz.'},
    {ref:'Jo 8:12', t:'Eu sou a luz do mundo.'}],
   q:'O que essas passagens mostram?',
   com:'A luz da Palavra escrita aponta para a Palavra viva, Jesus.'},
  cristo:'O salmista disse que a Palavra é lâmpada para os pés; Jesus disse: eu sou a luz do mundo (Jo 8:12). O salmo termina pedindo: busca o teu servo, como ovelha desgarrada; Jesus é o Pastor que veio buscar e salvar o perdido (Lc 19:10). As palavras dele não passarão (Mt 24:35).',
  aplicar:['Leia um trecho da Bíblia antes de uma decisão desta semana.','Ore o Salmo 119:176 com sinceridade.']
 }});

/* ===================== Sl 120–126; 128–134 ===================== */
CAPS.push({...RET, id:'sl-41', title:'Salmos 120–134: os cânticos dos degraus', ref:'Sl 120–126; 128–134',
 scenes:[
  {place:'Elevo os meus olhos para os montes', ref:'Sl 120–122', bg:'estrada', cue:'alianca', flags:{gente:PEREG},
   hot:[{n:'subida',x:300,y:240,label:'A caminho de Jerusalém'}], beats:[
    {nar:'Elevo os meus olhos para os montes; de onde me virá o socorro? O meu socorro vem do Senhor, que fez o céu e a terra.', ref:'Sl 121:1-2'},
    {game:'lacuna', w:'socorro', ops:['ouro','castigo']},
    {nar:'Eis que não tosquenejará nem dormirá o guarda de Israel. Alegrei-me quando me disseram: vamos à Casa do Senhor.', ref:'Sl 121:4; 122:1'},
    {game:'texto', q:'De onde vem o socorro do peregrino?', ops:['Do Senhor, que fez o céu e a terra','Dos montes','Dos soldados'], ref:'Sl 121:1-2', tip:'Não dos montes, mas do Criador deles.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como os que sonham', ref:'Sl 123–126', bg:'campina', cue:'alianca', flags:{gente:PEREG.map(p => ({...p, ex:'ri'}))},
   hot:[{n:'sonho',x:300,y:240,label:'Semear com lágrimas'}], beats:[
    {nar:'Quando o Senhor trouxe do cativeiro os que voltaram a Sião, estávamos como os que sonham. Então, a nossa boca se encheu de riso.', ref:'Sl 126:1-2'},
    {game:'lacuna', w:'sonham', ops:['dormem','choram']},
    {nar:'Os que semeiam em lágrimas segarão com alegria.', ref:'Sl 126:5'},
    {game:'texto', q:'Como ficaram os que voltaram do cativeiro?', ops:['Como quem sonha, com a boca cheia de riso','Tristes','Com medo'], ref:'Sl 126:1-2', tip:'Parecia bom demais para ser verdade.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Contigo está o perdão', ref:'Sl 128–134', bg:'templo', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'perdao4',x:300,y:240,label:'Das profundezas'}], beats:[
    {nar:'Das profundezas a ti clamo, ó Senhor. Se tu, Senhor, observares as iniquidades, Senhor, quem subsistirá? Mas contigo está o perdão, para que sejas temido.', ref:'Sl 130:1,3-4'},
    {game:'lacuna', w:'perdão', ops:['castigo','silêncio']},
    {nar:'Oh! Quão bom e quão suave é que os irmãos vivam em união!', ref:'Sl 133:1'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Elevo os meus olhos para os montes','O meu socorro vem do Senhor','Vamos à Casa do Senhor','Estávamos como os que sonham','Contigo está o perdão','Quão bom é que os irmãos vivam em união'], ref:'Sl 120–134', done:'Os peregrinos subiam a Jerusalém cantando: confiança no caminho, alegria na chegada, perdão diante de Deus e união entre irmãos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O meu socorro vem do Senhor, que fez o céu e a terra', ref:'Sl 121:2'}
  ]}
 ],
 notes:{
  subida:{tipo:'hist', t:'A caminho de Jerusalém', p:['Os Salmos 120 a 134 têm o título "cântico dos degraus" (ou "das subidas"). Provavelmente eram cantados pelos peregrinos que subiam a Jerusalém nas três festas anuais (Dt 16:16). Jerusalém fica num monte; de qualquer lugar, era preciso "subir".','A viagem tinha perigos: sol, frio, ladrões. O peregrino olha os montes e lembra: o socorro vem do Criador, que não dorme (Sl 121). E se alegra ao chegar às portas de Jerusalém (Sl 122:1-2).'], src:'Dt 16:16; Sl 120–122; Lc 2:41-42.'},
  sonho:{tipo:'hist', t:'Semear com lágrimas', p:['O Salmo 126 lembra a volta do exílio: parecia um sonho, a boca se encheu de riso, e até as nações disseram: grandes coisas fez o Senhor por eles (Sl 126:1-3).','Mas ainda faltava muito: faze voltar os nossos cativos, como as torrentes do Neguebe (Sl 126:4). Quem semeia com lágrimas colherá com alegria (Sl 126:5-6). O Salmo 123 levanta os olhos ao Senhor, e o 124 diz: se não fosse o Senhor...'], src:'Ed 1–3; Sl 123–126; Gl 6:9.'},
  perdao4:{tipo:'teo', t:'Das profundezas', p:['O Salmo 130 é o mais conhecido dos salmos penitenciais: das profundezas clamo; se contasses os pecados, ninguém ficaria de pé; mas contigo está o perdão (Sl 130:1-4). A alma espera pelo Senhor mais do que os guardas pela manhã (Sl 130:6).','O Salmo 133 celebra a união dos irmãos, como o óleo sobre Arão e o orvalho do Hermom (Sl 133). O Salmo 134 encerra com bênção noturna no templo.'], src:'Sl 128–134; Rm 3:23-24; Ef 4:1-6; 1Jo 1:9.'}
 },
 endTitle:'Subindo a Jerusalém', endText:'Os cânticos dos degraus eram cantados pelos peregrinos que subiam a Jerusalém para as festas. No caminho, olhavam os montes e diziam: de onde virá o meu socorro? O meu socorro vem do Senhor, que fez o céu e a terra; ele não dorme, ele guarda você. Alegrei-me quando me disseram: vamos à casa do Senhor! Lembravam a volta do exílio: quando o Senhor trouxe os cativos de volta, parecia um sonho; a nossa boca se encheu de riso. Quem semeia com lágrimas colherá com alegria. Diante de Deus, oravam: das profundezas clamo a ti; se contasses os pecados, quem ficaria de pé? Mas contigo está o perdão. E celebravam: como é bom e agradável os irmãos viverem unidos!',
 events:[['Elevo os meus olhos','Sl 121:1'],['O guarda de Israel não dorme','Sl 121:4'],['Vamos à Casa do Senhor','Sl 122:1'],['Como os que sonham','Sl 126:1'],['Contigo está o perdão','Sl 130:4'],['Os irmãos em união','Sl 133:1']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E, quando tinha doze anos, subiram a Jerusalém, segundo o costume do dia da festa.','Lc 2:42'],['Não nos cansemos de fazer o bem, porque a seu tempo ceifaremos.','Gl 6:9'],['Para que todos sejam um.','Jo 17:21']]},
 promessa:{t:'O guarda de Israel não dorme', ref:'Sl 121:4'},
 versiculo:{v:'O meu socorro vem do Senhor, que fez o céu e a terra', ref:'Sl 121:2'},
 conversa:['De onde vem o socorro do peregrino? (Sl 121:2)','Como ficaram os que voltaram do cativeiro? (Sl 126:1)','O que está com o Senhor? (Sl 130:4)'],
 read:'Leiam os Salmos 121 e 130. Perguntem: em que estou confiando para o meu socorro?',
 estudo:{
  leitura:'Deuteronômio 16:16; Salmos 120–126; 128–134; Lucas 2:41-42; João 17:20-23; Gálatas 6:7-9',
  interpretar:[
   {q:'Por que estes salmos se chamam "cânticos dos degraus"?',
    ops:['Eram cantados pelos peregrinos subindo a Jerusalém','Eram cantados pelos levitas ao subir na torre do palácio','Tinham as notas escritas em forma de uma escada'],
    com:'Alegrei-me quando me disseram: Vamos à Casa do Senhor (Sl 122:1).', refs:'Sl 120–134 (títulos); Dt 16:16'},
   {q:'O que o Salmo 121 ensina sobre a proteção de Deus?',
    com:'Que o Criador guarda o seu povo dia e noite, sem cochilar, na saída e na chegada (Sl 121:3-8).', refs:'Sl 121'},
   {q:'Por que o Salmo 130 diz "contigo está o perdão, para que sejas temido"?',
    ops:['Porque o perdão leva a uma reverência amorosa por Deus','Porque o perdão só vem depois de muito medo e de muitos castigos','Porque quem é perdoado deve ter medo de errar outra vez'],
    com:'Mas contigo está o perdão, para que sejas temido (Sl 130:4).', refs:'Sl 130:3-4'}
  ],
  comparar:{t:'o guarda que não dorme', passagens:[
    {ref:'Sl 121:4', t:'Eis que não tosquenejará nem dormirá o guarda de Israel.'},
    {ref:'Sl 127:2', t:'Aos seus amados ele o dá enquanto dormem.'},
    {ref:'Jo 10:28', t:'Nunca hão de perecer, e ninguém as arrebatará das minhas mãos.'}],
   q:'O que essas passagens mostram?',
   com:'Porque Deus não dorme, os seus podem dormir em paz; Jesus guarda as suas ovelhas.'},
  cristo:'Jesus subiu a Jerusalém com a família, desde menino, cantando com os peregrinos (Lc 2:41-42). Na última subida, ele foi para a cruz, onde está o perdão de que fala o Salmo 130. Ele é o guarda que não dorme e o Pastor que nos leva à casa do Pai (Jo 10:28; 14:2). E orou para que os seus fossem um (Jo 17:21), a união do Salmo 133.',
  aplicar:['Ore o Salmo 121 antes de uma viagem ou de um dia difícil.','Faça algo para promover a união entre irmãos na sua igreja ou família.']
 }});

/* ===================== Sl 127 ===================== */
CAPS.push({...SALOMAO, id:'sl-42', title:'Salmo 127: se o Senhor não edificar a casa', ref:'Sl 127',
 scenes:[
  {place:'Em vão trabalham', ref:'Sl 127:1', bg:'templo', cue:'alianca', flags:{construcao:true, mar:false, gente:[{...SAL, x:170},{id:'pedreiro',nm:'Pedreiro',r:'laC',x:240}]},
   hot:[{n:'casa3',x:300,y:240,label:'Salomão, o construtor'}], beats:[
    {who:'Salomão', t:'Se o Senhor não edificar a casa, em vão trabalham os que a edificam; se o Senhor não guardar a cidade, em vão vigia a sentinela.', ref:'Sl 127:1'},
    {game:'lacuna', w:'casa', ops:['cerca','torre']},
    {game:'texto', q:'O que acontece com o trabalho feito sem o Senhor?', ops:['É em vão','É mais rápido','É mais bonito'], ref:'Sl 127:1', tip:'Mesmo com esforço.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Enquanto dormem', ref:'Sl 127:2', bg:'tendas', cue:'sonho', flags:{noite:true, gente:[{id:'trabalhador',nm:'Trabalhador',r:'laD',x:200}]},
   hot:[{n:'sono',x:300,y:240,label:'O pão das dores'}], beats:[
    {who:'Salomão', t:'Inútil vos será levantar de madrugada, repousar tarde, comer o pão de dores, pois assim dá ele aos seus amados o sono.', ref:'Sl 127:2'},
    {game:'lacuna', w:'sono', ops:['ouro','medo']},
    {game:'texto', q:'O que Deus dá aos seus amados, segundo Sl 127:2?', ops:['O sono, o descanso','Mais trabalho','Preocupação'], ref:'Sl 127:2', tip:'Confiança que deixa dormir.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os filhos são herança', ref:'Sl 127:3-5; 128', bg:'tendas', cue:'alianca', flags:{gente:[{id:'pai',nm:'Pai',r:'laC',x:140},{id:'mae',nm:'Mãe',k:'woman',r:'laE',x:200},{id:'filho',nm:'Filho',r:'laA',s:.7,b:false,x:250},{id:'filha',nm:'Filha',k:'woman',r:'laC',s:.65,b:false,x:290}]},
   hot:[{n:'filhos',x:300,y:240,label:'Flechas na mão do valente'}], beats:[
    {who:'Salomão', t:'Eis que os filhos são herança do Senhor, e o fruto do ventre, o seu galardão. Como flechas na mão do valente, assim são os filhos da mocidade.', ref:'Sl 127:3-4'},
    {game:'lacuna', w:'herança', ops:['peso','dívida']},
    {nar:'Bem-aventurado aquele que teme ao Senhor e anda nos seus caminhos. A tua mulher será como a videira frutífera; os teus filhos, como plantas de oliveira à roda da tua mesa.', ref:'Sl 128:1,3'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Se o Senhor não edificar a casa','Se o Senhor não guardar a cidade','Inútil levantar de madrugada','Aos seus amados dá o sono','Os filhos são herança do Senhor','Como flechas na mão do valente'], ref:'Sl 127', done:'Casa, cidade, trabalho, descanso e filhos: tudo depende do Senhor. Quem confia nele trabalha sem ansiedade e dorme em paz.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Se o Senhor não edificar a casa, em vão trabalham os que a edificam', ref:'Sl 127:1'}
  ]}
 ],
 notes:{
  casa3:{tipo:'hist', t:'Salomão, o construtor', p:['O Salmo 127 é "de Salomão", o grande construtor: o templo, o palácio, cidades e muralhas (1Rs 6–9). Justamente ele diz que, se Deus não construir, o trabalho é inútil (Sl 127:1).','"Casa" pode ser o templo, a família ou a dinastia. Deus tinha prometido a Davi: eu te edificarei uma casa (2Sm 7:11). Salomão sabia que nenhuma obra dura sem o Senhor.'], src:'2Sm 7:11-13; 1Rs 6–9; Sl 127:1; Mt 7:24-27.'},
  sono:{tipo:'teo', t:'O pão das dores', p:['Levantar muito cedo, dormir tarde e comer com ansiedade não garante nada se Deus não abençoar (Sl 127:2). O problema não é trabalhar, mas trabalhar como se tudo dependesse de nós.','"Aos seus amados ele dá o sono" lembra que Salomão também era chamado Jedidias, "amado do Senhor" (2Sm 12:25). Descansar é um ato de fé.'], src:'2Sm 12:24-25; Sl 127:2; Mt 6:25-34; Mc 4:26-29.'},
  filhos:{tipo:'teo', t:'Flechas na mão do valente', p:['Os filhos não são um peso, mas herança e presente de Deus (Sl 127:3). Como flechas, precisam ser bem formados e lançados na direção certa (Sl 127:4-5).','O Salmo 128 continua o tema: a família de quem teme ao Senhor é como videira e oliveiras ao redor da mesa (Sl 128:1-4).'], src:'Gn 33:5; Sl 127:3-5; 128; Mc 10:13-16; Ef 6:4.'}
 },
 endTitle:'Se o Senhor não edificar', endText:'Salomão, que construiu o templo e muitos palácios, escreveu: se o Senhor não construir a casa, os construtores trabalham em vão; se o Senhor não guardar a cidade, o vigia fica acordado à toa. É inútil levantar de madrugada e dormir tarde, comendo o pão com ansiedade, porque Deus dá o sono aos que ele ama. Os filhos são herança do Senhor, um presente dele; são como flechas na mão de um guerreiro. E o Salmo 128 completa: feliz quem teme ao Senhor e anda nos seus caminhos; a sua família será como uma videira e oliveiras ao redor da mesa.',
 events:[['Se o Senhor não edificar','Sl 127:1'],['Se o Senhor não guardar','Sl 127:1'],['Inútil levantar de madrugada','Sl 127:2'],['Aos amados ele dá o sono','Sl 127:2'],['Os filhos são herança','Sl 127:3'],['Como flechas','Sl 127:4']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Sem mim nada podeis fazer.','Jo 15:5'],['Não andeis inquietos... Buscai primeiro o Reino de Deus.','Mt 6:31,33'],['Deixai vir os meninos a mim e não os impeçais.','Mc 10:14']]},
 promessa:{t:'Aos seus amados o Senhor dá o sono', ref:'Sl 127:2'},
 versiculo:{v:'Se o Senhor não edificar a casa, em vão trabalham os que a edificam', ref:'Sl 127:1'},
 conversa:['Quem escreveu o Salmo 127?','O que acontece se o Senhor não edificar a casa? (Sl 127:1)','O que são os filhos? (Sl 127:3)'],
 read:'Leiam o Salmo 127 e Mateus 6:25-34. Perguntem: estou construindo com Deus ou sozinho e ansioso?',
 estudo:{
  leitura:'2 Samuel 7:11-13; 12:24-25; 1 Reis 6–9; Salmos 127–128; Mateus 6:25-34; 7:24-27; João 15:5',
  interpretar:[
   {q:'Por que é marcante Salomão escrever o Salmo 127?',
    ops:['Porque foi o maior construtor de Israel e mesmo assim dependia de Deus','Porque Salomão não sabia escrever e pediu a Davi que fizesse o salmo por ele','Porque Salomão nunca terminou nenhuma das obras que começou em Jerusalém'],
    com:'Se o Senhor não edificar a casa, em vão trabalham os que a edificam (Sl 127:1).', refs:'Sl 127:1; 1Rs 6–9'},
   {q:'O que o Salmo 127:2 ensina sobre o trabalho?',
    com:'Que trabalhar com ansiedade, sem confiar em Deus, é inútil; ele dá descanso aos seus amados (Sl 127:2; Mt 6:31-33).', refs:'Sl 127:2; Mt 6:25-34'},
   {q:'Como o salmo vê os filhos?',
    ops:['Como herança e presente de Deus','Como um peso para os pobres','Como mais braços para a guerra'],
    com:'Eis que os filhos são herança do Senhor (Sl 127:3).', refs:'Sl 127:3-5'}
  ],
  comparar:{t:'construir com Deus', passagens:[
    {ref:'Sl 127:1', t:'Se o Senhor não edificar a casa, em vão trabalham os que a edificam.'},
    {ref:'Mt 7:24', t:'Edificou a sua casa sobre a rocha.'},
    {ref:'Jo 15:5', t:'Sem mim nada podeis fazer.'}],
   q:'O que essas passagens mostram?',
   com:'Toda construção que dura depende do Senhor e da obediência à sua palavra.'},
  cristo:'Salomão disse: se o Senhor não edificar a casa, em vão trabalham os que a edificam. Jesus é o construtor da casa de Deus, a sua igreja (Mt 16:18), e disse que quem ouve e pratica as suas palavras constrói sobre a rocha (Mt 7:24). Sem ele nada podemos fazer (Jo 15:5); com ele, trabalhamos em paz e descansamos como amados.',
  aplicar:['Entregue a Deus em oração um projeto ou trabalho que está deixando você ansioso.','Se você tem filhos, irmãos ou alunos, agradeça a Deus por eles como herança.']
 }});

})();
