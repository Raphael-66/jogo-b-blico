/* Isaías por blocos, lote 6: Is 56 – 66. */
window.CAPS = window.CAPS || [];
(function(){
const RET = {era:'retorno', eraName:'O retorno e a espera'};
const ISA = {id:'isaias', nm:'Isaías', k:'old', r:'laA'};
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judia',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',r:'laA',x:230},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:290}];

/* ===================== Is 56–57 ===================== */
CAPS.push({...RET, id:'is-32', title:'Isaías 56–57: a casa de oração para todos os povos', ref:'Is 56–57',
 scenes:[
  {place:'O estrangeiro e o eunuco', ref:'Is 56:1-8', bg:'templo', cue:'alianca', flags:{gente:[{id:'estrangeiro',nm:'Estrangeiro',r:'laD',x:170},{id:'eunuco',nm:'Eunuco',r:'laB',x:230}]},
   hot:[{n:'casaoracao',x:300,y:240,label:'Um nome melhor que filhos'}], beats:[
    {nar:'E não fale o filho do estrangeiro, que se houver unido ao Senhor, dizendo: O Senhor, com efeito, me separará do seu povo; nem tampouco diga o eunuco: Eis que eu sou uma árvore seca.', ref:'Is 56:3'},
    {nar:'Também os levarei ao meu santo monte e os festejarei na minha Casa de Oração; porque a minha casa será chamada Casa de Oração para todos os povos.', ref:'Is 56:7'},
    {game:'lacuna', w:'Oração', ops:['Ouro','Guerra']},
    {game:'texto', q:'Como a casa de Deus seria chamada?', ops:['Casa de Oração para todos os povos','Casa só de Israel','Casa de comércio'], ref:'Is 56:7', tip:'Jesus citou este verso no templo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os atalaias cegos', ref:'Is 56:9 – 57:13', bg:'portas', cue:'luto', flags:{gente:[{id:'atalaia',nm:'Atalaia cego',r:'laD',x:200}]},
   hot:[{n:'caes',x:300,y:240,label:'Cães mudos'}], beats:[
    {nar:'Os seus atalaias são cegos, nada sabem; todos são cães mudos, não podem ladrar; andam adormecidos, estão deitados e amam o tosquenejar.', ref:'Is 56:10'},
    {game:'lacuna', w:'cegos', ops:['fortes','ricos']},
    {game:'texto', q:'Como Isaías descreve os líderes do povo?', ops:['Atalaias cegos e cães mudos','Pastores fiéis','Guerreiros valentes'], ref:'Is 56:10-11', tip:'Não avisavam do perigo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Com o contrito e abatido', ref:'Is 57:14-21', bg:'ceu', cue:'alianca', flags:{gloria:true, gente:POVO.slice(1,3)},
   hot:[{n:'contrito',x:300,y:240,label:'O Alto e Sublime'}], beats:[
    {who:'Isaías', t:'Porque assim diz o Alto e o Sublime, que habita na eternidade e cujo nome é Santo: Num alto e santo lugar habito e também com o contrito e abatido de espírito.', ref:'Is 57:15'},
    {game:'lacuna', w:'contrito', ops:['orgulhoso','famoso']},
    {nar:'Paz, paz, para os que estão longe e para os que estão perto, diz o Senhor, e eu os sararei. Mas os ímpios não têm paz, diz o meu Deus.', ref:'Is 57:19,21'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Não diga o estrangeiro: me separará','Nem diga o eunuco: sou árvore seca','Casa de Oração para todos os povos','Os atalaias são cegos','Habito com o contrito de espírito','Paz para os que estão longe e perto'], ref:'Is 56–57', done:'Deus abre a sua casa para os de fora, denuncia os líderes que dormem e mostra onde mora: no alto céu e no coração quebrantado. Paz para os de perto e os de longe.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'A minha casa será chamada Casa de Oração para todos os povos', ref:'Is 56:7'}
  ]}
 ],
 notes:{
  casaoracao:{tipo:'teo', t:'Um nome melhor que filhos', p:['A lei não deixava eunucos e alguns estrangeiros entrarem na assembleia (Dt 23:1-8). Isaías anuncia uma mudança: estrangeiros que amam o Senhor e eunucos fiéis teriam lugar na casa de Deus, com um nome melhor que filhos e filhas (Is 56:3-5).','A casa seria de oração para todos os povos (Is 56:7). Jesus citou este verso quando purificou o templo (Mc 11:17), e um eunuco etíope foi batizado depois de ler Isaías (At 8:27-38).'], src:'Dt 23:1-8; Is 56:1-8; Mc 11:15-17; At 8:26-39; Ef 2:19.'},
  caes:{tipo:'hist', t:'Cães mudos', p:['Os líderes do povo eram como sentinelas cegas e cães de guarda que não latem: dormiam, eram gananciosos e só pensavam em vinho (Is 56:10-12).','O capítulo 57 denuncia a volta à idolatria nos montes e debaixo das árvores (Is 57:3-13). Enquanto isso, os justos morriam e ninguém percebia (Is 57:1).'], src:'Jr 6:13-14; Ez 34:1-10; Is 56:9 – 57:13.'},
  contrito:{tipo:'teo', t:'O Alto e Sublime', p:['O Deus santo, que mora na eternidade, também mora com o quebrantado e humilde (Is 57:15). Ninguém é tão alto quanto Deus, e ninguém é tão perto do humilde quanto ele (Sl 34:18; 51:17).','"Paz para os que estão longe e para os que estão perto" (Is 57:19): Paulo cita esse texto para dizer que Cristo pregou paz a judeus e gentios (Ef 2:17). Mas para os ímpios não há paz (Is 57:21).'], src:'Sl 34:18; 51:17; Is 57:14-21; Mt 5:3; Ef 2:13-17.'}
 },
 endTitle:'Casa de oração', endText:'O Senhor diz: que o estrangeiro que se uniu ao Senhor não diga que Deus o separará do seu povo, e que o eunuco não diga que é uma árvore seca. A quem guarda a minha aliança darei um nome melhor do que filhos e filhas. Levarei os estrangeiros ao meu santo monte, e a minha casa será chamada casa de oração para todos os povos. Mas os sentinelas do povo são cegos, cães que não latem e só querem dormir. Assim diz o Alto e Sublime, que vive para sempre e cujo nome é Santo: eu moro num lugar alto e santo, e também com o quebrantado e humilde de espírito. Paz, paz para os que estão longe e para os que estão perto. Mas os ímpios não têm paz.',
 events:[['O estrangeiro unido ao Senhor','Is 56:3'],['Um nome melhor que filhos','Is 56:5'],['Casa de Oração para todos','Is 56:7'],['Os atalaias cegos','Is 56:10'],['O Alto e Sublime','Is 57:15'],['Paz para longe e perto','Is 57:19']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A minha casa será chamada, por todas as nações, casa de oração.','Mc 11:17'],['Evangelizou a paz a vós que estáveis longe e aos que estavam perto.','Ef 2:17'],['Bem-aventurados os pobres de espírito.','Mt 5:3']]},
 promessa:{t:'Deus habita com o contrito e abatido de espírito', ref:'Is 57:15'},
 versiculo:{v:'A minha casa será chamada Casa de Oração para todos os povos', ref:'Is 56:7'},
 conversa:['Quem teria lugar na casa de Deus? (Is 56:3-7)','Como eram os atalaias? (Is 56:10)','Com quem o Alto e Sublime habita? (Is 57:15)'],
 read:'Leiam Isaías 56:3-7 e Atos 8:26-39. Perguntem: quem está "longe" e precisa ouvir que há lugar para ele na casa de Deus?',
 estudo:{
  leitura:'Deuteronômio 23:1-8; Isaías 56–57; Marcos 11:15-17; Atos 8:26-39; Efésios 2:11-22',
  interpretar:[
   {q:'Que novidade Isaías anuncia para estrangeiros e eunucos?',
    ops:['Que teriam lugar e nome na casa de Deus','Que não poderiam mais entrar na cidade santa','Que formariam uma nação separada de Israel'],
    com:'Darei na minha casa... um lugar e um nome, melhor do que filhos e filhas (Is 56:5).', refs:'Is 56:3-7'},
   {q:'Por que os líderes são chamados de cães mudos?',
    com:'Porque não avisavam o povo do perigo; dormiam e buscavam o próprio ganho (Is 56:10-11).', refs:'Is 56:9-12'},
   {q:'Onde Deus habita, segundo Is 57:15?',
    ops:['No alto e santo lugar e com o contrito de espírito','Só no céu, longe de todos os homens que vivem na terra','Só no templo de Jerusalém, atrás do véu do santuário'],
    com:'Num alto e santo lugar habito e também com o contrito e abatido de espírito (Is 57:15).', refs:'Is 57:15'}
  ],
  comparar:{t:'os de longe', passagens:[
    {ref:'Is 57:19', t:'Paz, paz, para os que estão longe e para os que estão perto.'},
    {ref:'Ef 2:13', t:'Vós, que antes estáveis longe, já pelo sangue de Cristo chegastes perto.'},
    {ref:'Ef 2:19', t:'Já não sois estrangeiros, nem forasteiros, mas concidadãos dos santos.'}],
   q:'O que essas passagens mostram?',
   com:'A paz anunciada por Isaías chegou em Cristo aos que estavam longe.'},
  cristo:'Isaías diz que a casa de Deus seria de oração para todos os povos. Jesus citou esse verso ao purificar o templo (Mc 11:17), e pela cruz derrubou o muro que separava judeus e gentios, pregando paz aos de longe e aos de perto (Ef 2:14-17). O Alto e Sublime veio morar entre os humildes na pessoa de Jesus.',
  aplicar:['Acolha alguém "de fora" na sua igreja ou grupo esta semana.','Venha a Deus com um coração quebrantado, sem fingir força.']
 }});

/* ===================== Is 58 ===================== */
CAPS.push({...RET, id:'is-33', title:'Isaías 58: o jejum que escolhi', ref:'Is 58',
 scenes:[
  {place:'Clama a plenos pulmões', ref:'Is 58:1-5', bg:'templo', cue:'luto', flags:{gente:[{id:'jejuador',nm:'Judeu jejuando',r:'laB',x:200}]},
   hot:[{n:'jejum',x:300,y:240,label:'Um jejum de aparência'}], beats:[
    {nar:'Dizem: Por que jejuamos nós, e tu não atentas para isso? Eis que, no dia em que jejuais, achais o vosso próprio contentamento e exigis todo o vosso trabalho. Eis que, para contendas e debates, jejuais.', ref:'Is 58:3-4'},
    {game:'lacuna', w:'jejuais', ops:['cantais','dormis']},
    {game:'texto', q:'Qual era o problema do jejum do povo?', ops:['Jejuavam brigando e oprimindo os trabalhadores','Jejuavam pouco','Não sabiam jejuar'], ref:'Is 58:3-4', tip:'Por fora religioso, por dentro injusto.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Repartir o teu pão', ref:'Is 58:6-9', bg:'tendas', cue:'alianca', flags:{gente:[{id:'pobre',nm:'Pobre',k:'old',r:'laD',x:170},{id:'generoso',nm:'Generoso',r:'laC',x:230}]},
   hot:[{n:'escolhi',x:300,y:240,label:'Soltar as ligaduras'}], beats:[
    {who:'Isaías', t:'Porventura, não é este o jejum que escolhi: que soltes as ligaduras da impiedade, que deixes livres os quebrantados? Porventura, não é também que repartas o teu pão com o faminto e recolhas em casa os pobres desterrados?', ref:'Is 58:6-7'},
    {game:'lacuna', w:'pão', ops:['ouro','vinho']},
    {nar:'Então, romperá a tua luz como a alva, e a tua cura apressadamente brotará.', ref:'Is 58:8'},
    {game:'texto', q:'Qual é o jejum que Deus escolheu?', ops:['Libertar o oprimido e repartir o pão com o faminto','Ficar sem comer e brigar','Fazer longas orações em público'], ref:'Is 58:6-7', tip:'Justiça e misericórdia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como um jardim regado', ref:'Is 58:10-14', bg:'campina', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'jardim3',x:300,y:240,label:'O sábado deleitoso'}], beats:[
    {nar:'E o Senhor te guiará continuamente, e fartará a tua alma em lugares áridos; e serás como um jardim regado e como um manancial cujas águas nunca faltam.', ref:'Is 58:11'},
    {game:'lacuna', w:'jardim', ops:['deserto','muro']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Clama, não te detenhas','Por que jejuamos e não atentas?','Para contendas e debates jejuais','Soltar as ligaduras da impiedade','Repartir o pão com o faminto','Serás como um jardim regado'], ref:'Is 58', done:'Deus rejeita o jejum de aparência e mostra o jejum que agrada a ele: justiça, liberdade e pão para o faminto. Quem vive assim é como um jardim regado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Serás como um jardim regado e como um manancial cujas águas nunca faltam', ref:'Is 58:11'}
  ]}
 ],
 notes:{
  jejum:{tipo:'hist', t:'Um jejum de aparência', p:['Depois do exílio, o povo jejuava em datas fixas, lembrando a queda de Jerusalém (Zc 7:3-5). Eles reclamavam: jejuamos e Deus não vê (Is 58:3).','Deus responde: no dia do jejum vocês buscam o próprio interesse, exploram os trabalhadores e brigam (Is 58:3-4). Inclinar a cabeça como junco não é o que ele procura (Is 58:5). Jesus também alertou contra o jejum para ser visto (Mt 6:16-18).'], src:'Zc 7:1-10; Is 58:1-5; Mt 6:16-18; Lc 18:11-12.'},
  escolhi:{tipo:'teo', t:'Soltar as ligaduras', p:['O jejum que Deus escolhe é soltar correntes injustas, libertar oprimidos, repartir o pão, acolher os sem-teto, vestir quem está nu e não fugir da própria família (Is 58:6-7).','Então a luz rompe como a aurora e Deus responde: eis-me aqui (Is 58:8-9). Tiago diz: a fé sem obras é morta (Tg 2:15-17).'], src:'Is 58:6-9; Mt 25:35-40; Tg 1:27; 2:14-17; 1Jo 3:17-18.'},
  jardim3:{tipo:'teo', t:'O sábado deleitoso', p:['Quem gasta a vida com o faminto e o aflito é guiado por Deus e se torna jardim regado e fonte que não seca (Is 58:10-11). O povo reconstruiria as ruínas antigas (Is 58:12).','O capítulo termina com o sábado: chamá-lo de deleitoso, sem buscar o próprio interesse, encontrando a alegria no Senhor (Is 58:13-14). Jesus é o Senhor do sábado e dá descanso (Mt 11:28; 12:8).'], src:'Is 58:10-14; Jo 7:38; Mt 11:28; 12:8; Hb 4:9-10.'}
 },
 endTitle:'O jejum que escolhi', endText:'Deus manda o profeta gritar contra os pecados do povo. Eles diziam: por que jejuamos e tu não vês? Deus respondeu: no dia do seu jejum, vocês fazem o que querem, exploram os trabalhadores e jejuam brigando. O jejum que eu quero é este: quebrar as correntes da injustiça, libertar os oprimidos, repartir o seu pão com quem tem fome, receber em casa o pobre sem abrigo, vestir quem está nu. Então a sua luz romperá como a aurora, e você chamará, e o Senhor responderá: aqui estou. Se você se doar ao faminto, o Senhor o guiará sempre; você será como um jardim regado, como uma fonte que nunca seca. E se chamar o sábado de delícia, terá alegria no Senhor.',
 events:[['Clama a plenos pulmões','Is 58:1'],['Por que jejuamos?','Is 58:3'],['Para contendas jejuais','Is 58:4'],['O jejum que escolhi','Is 58:6'],['Repartir o pão','Is 58:7'],['Um jardim regado','Is 58:11']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Tive fome, e destes-me de comer.','Mt 25:35'],['A fé, se não tiver as obras, é morta em si mesma.','Tg 2:17'],['Quando jejuardes, não vos mostreis contristados como os hipócritas.','Mt 6:16']]},
 promessa:{t:'O Senhor guiará continuamente o generoso', ref:'Is 58:11'},
 versiculo:{v:'Serás como um jardim regado e como um manancial cujas águas nunca faltam', ref:'Is 58:11'},
 conversa:['Por que Deus não aceitava o jejum? (Is 58:3-4)','Qual é o jejum que Deus escolheu? (Is 58:6-7)','Como será quem vive assim? (Is 58:11)'],
 read:'Leiam Isaías 58:6-11 e Mateus 25:34-40. Perguntem: a minha fé tem chegado a quem tem fome?',
 estudo:{
  leitura:'Zacarias 7:1-10; Isaías 58; Mateus 6:16-18; 25:31-46; Tiago 2:14-17; 1 João 3:16-18',
  interpretar:[
   {q:'O que estava errado no jejum do povo?',
    ops:['Jejuavam buscando o próprio interesse, oprimindo e brigando','Jejuavam em dias errados, fora do calendário que Moisés ensinou','Jejuavam por tempo demais e ficavam fracos para o trabalho'],
    com:'No dia em que jejuais, achais o vosso próprio contentamento e exigis todo o vosso trabalho (Is 58:3).', refs:'Is 58:3-5'},
   {q:'Como é o jejum que Deus escolheu?',
    com:'Libertar os oprimidos, repartir o pão, acolher o pobre e vestir o nu (Is 58:6-7).', refs:'Is 58:6-7'},
   {q:'O que Deus promete a quem vive assim?',
    ops:['Luz, cura, resposta de oração e direção','Riqueza, fama, vida longa e muitos servos','Um trono, uma coroa e a derrota dos vizinhos'],
    com:'Romperá a tua luz como a alva... clamarás, e o Senhor dirá: Eis-me aqui (Is 58:8-9).', refs:'Is 58:8-11'}
  ],
  comparar:{t:'fé que age', passagens:[
    {ref:'Is 58:7', t:'Que repartas o teu pão com o faminto.'},
    {ref:'Mt 25:35', t:'Tive fome, e destes-me de comer.'},
    {ref:'1Jo 3:17', t:'Quem tiver bens do mundo e, vendo o seu irmão necessitado, lhe cerrar o seu coração, como estará nele a caridade de Deus?'}],
   q:'O que essas passagens mostram?',
   com:'A Bíblia toda une o amor a Deus com o cuidado prático do necessitado.'},
  cristo:'Isaías diz que o jejum que agrada a Deus é libertar os oprimidos e repartir o pão. Jesus viveu isso: alimentou multidões, curou e libertou. Ele disse que o que fazemos ao faminto fazemos a ele (Mt 25:40). E ele é a fonte que nunca seca: quem crê nele terá rios de água viva (Jo 7:38).',
  aplicar:['Separe algo (comida, dinheiro, tempo) para dar a quem precisa esta semana.','Se for jejuar, una o jejum a um ato de misericórdia.']
 }});

/* ===================== Is 59 ===================== */
CAPS.push({...RET, id:'is-34', title:'Isaías 59: o braço do Senhor não está encolhido', ref:'Is 59',
 scenes:[
  {place:'Os vossos pecados fazem separação', ref:'Is 59:1-8', bg:'portas', cue:'luto', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'separacao',x:300,y:240,label:'Teias de aranha'}], beats:[
    {who:'Isaías', t:'Eis que a mão do Senhor não está encolhida, para que não possa salvar; nem agravado o seu ouvido, para não poder ouvir. Mas as vossas iniquidades fazem divisão entre vós e o vosso Deus.', ref:'Is 59:1-2'},
    {game:'lacuna', w:'divisão', ops:['festa','ponte']},
    {game:'texto', q:'Por que Deus parecia não ouvir?', ops:['Porque os pecados faziam separação entre o povo e Deus','Porque Deus era fraco','Porque Deus estava longe demais'], ref:'Is 59:1-2', tip:'O problema não estava na mão de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Apalpamos a parede como cegos', ref:'Is 59:9-15', bg:'luto', cue:'luto', flags:{noite:true, gente:POVO},
   hot:[{n:'verdade',x:300,y:240,label:'A verdade anda tropeçando'}], beats:[
    {nar:'Esperamos pela luz, e eis que só há trevas. Apalpamos as paredes como cegos. A verdade anda tropeçando pelas ruas, e a equidade não pode entrar.', ref:'Is 59:9-10,14'},
    {game:'lacuna', w:'verdade', ops:['chuva','festa']},
    {game:'texto', q:'Como o povo se descreve em Is 59:10?', ops:['Como cegos apalpando a parede','Como águias no céu','Como reis vitoriosos'], ref:'Is 59:10', tip:'A confissão do povo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Redentor virá a Sião', ref:'Is 59:16-21', bg:'ceu', cue:'alianca', flags:{gloria:true},
   hot:[{n:'armadura',x:300,y:240,label:'A couraça da justiça'}], beats:[
    {nar:'E viu que ninguém havia, e maravilhou-se de que não houvesse um intercessor; pelo que o seu próprio braço lhe trouxe a salvação. Pôs a justiça como couraça e o capacete da salvação na sua cabeça.', ref:'Is 59:16-17'},
    {who:'Isaías', t:'E virá um Redentor a Sião e aos que se desviarem da transgressão em Jacó, diz o Senhor.', ref:'Is 59:20'},
    {game:'lacuna', w:'Redentor', ops:['exército','profeta']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['A mão do Senhor não está encolhida','As iniquidades fazem divisão','Apalpamos as paredes como cegos','Ninguém havia, nenhum intercessor','O seu braço lhe trouxe a salvação','Virá um Redentor a Sião'], ref:'Is 59', done:'O pecado separa o povo de Deus, e ninguém consegue resolver. Então o próprio Deus age com o seu braço e envia o Redentor a Sião.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'A mão do Senhor não está encolhida, para que não possa salvar', ref:'Is 59:1'}
  ]}
 ],
 notes:{
  separacao:{tipo:'teo', t:'Teias de aranha', p:['O povo achava que o problema era Deus: a mão dele estaria curta, o ouvido, surdo. Isaías mostra que o problema eram os pecados, que fazem separação e escondem o rosto de Deus (Is 59:1-2).','Mãos sujas de sangue, língua mentirosa, tribunais injustos; as suas obras eram como teias de aranha, que não servem de roupa (Is 59:3-8). Paulo cita Is 59:7-8 para mostrar que todos pecaram (Rm 3:15-17).'], src:'Is 59:1-8; Rm 3:9-18,23.'},
  verdade:{tipo:'teo', t:'A verdade anda tropeçando', p:['Em Is 59:9-15 o povo muda de tom e confessa: nós esperamos a luz, mas andamos em trevas, tropeçamos ao meio-dia como cegos (Is 59:9-10).','A justiça fica longe e a verdade tropeça na praça; quem se afasta do mal vira vítima (Is 59:14-15). É a confissão honesta de quem chegou ao fim das próprias forças.'], src:'Sl 51:3-4; Is 59:9-15; Dn 9:4-11.'},
  armadura:{tipo:'teo', t:'A couraça da justiça', p:['Deus viu que não havia ninguém para intervir. Então o seu próprio braço trouxe a salvação, vestido de justiça como couraça e da salvação como capacete (Is 59:16-17). Paulo usa essas peças na armadura de Deus para o cristão (Ef 6:14-17).','"Virá um Redentor a Sião" (Is 59:20): Paulo cita este verso falando da salvação de Israel por meio de Cristo (Rm 11:26-27). E Deus promete o seu Espírito e as suas palavras de geração em geração (Is 59:21).'], src:'Is 59:16-21; 63:5; Rm 11:26-27; Ef 6:14-17; 1Ts 5:8.'}
 },
 endTitle:'O braço que salva', endText:'A mão do Senhor não ficou curta para salvar, nem o seu ouvido ficou surdo para ouvir. São os pecados de vocês que fazem separação entre vocês e o seu Deus e o fazem esconder o rosto. As mãos estão sujas de sangue, a língua fala mentiras, ninguém busca a justiça. Então o povo confessou: esperamos a luz e só encontramos trevas; tateamos as paredes como cegos; a verdade anda tropeçando na praça. O Senhor viu que não havia justiça e se admirou porque ninguém intervinha. Então o seu próprio braço trouxe a salvação; ele vestiu a justiça como couraça e o capacete da salvação. E um Redentor virá a Sião, para os que se arrependem dos seus pecados.',
 events:[['A mão não está encolhida','Is 59:1'],['As iniquidades fazem divisão','Is 59:2'],['Teias de aranha','Is 59:5'],['Apalpamos como cegos','Is 59:10'],['O seu braço trouxe a salvação','Is 59:16'],['Virá um Redentor a Sião','Is 59:20']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Todos pecaram e destituídos estão da glória de Deus.','Rm 3:23'],['De Sião virá o Libertador, e desviará de Jacó as impiedades.','Rm 11:26'],['Vesti-vos de toda a armadura de Deus.','Ef 6:11']]},
 promessa:{t:'Virá um Redentor a Sião', ref:'Is 59:20'},
 versiculo:{v:'A mão do Senhor não está encolhida, para que não possa salvar', ref:'Is 59:1'},
 conversa:['O que separa o povo de Deus? (Is 59:2)','Como o povo se descreve na confissão? (Is 59:10)','Quem virá a Sião? (Is 59:20)'],
 read:'Leiam Isaías 59:1-2,16-20 e Romanos 3:21-26. Perguntem: quem atravessou a separação causada pelo pecado?',
 estudo:{
  leitura:'Isaías 59; Romanos 3:9-26; 11:25-27; Efésios 6:10-18',
  interpretar:[
   {q:'Por que Deus parecia não salvar?',
    ops:['Porque os pecados faziam separação','Porque estava longe e não ouvia ninguém','Porque o templo tinha sido fechado'],
    com:'As vossas iniquidades fazem divisão entre vós e o vosso Deus (Is 59:2).', refs:'Is 59:1-2'},
   {q:'O que acontece em Is 59:9-15?',
    com:'O povo confessa que anda em trevas, como cego, e que a verdade e a justiça sumiram (Is 59:9-15).', refs:'Is 59:9-15'},
   {q:'Como a salvação vem, já que ninguém podia interceder?',
    ops:['O próprio braço de Deus a traz, e ele envia o Redentor','Um rei estrangeiro a traz, com um exército que ele mesmo escolheu','O povo a conquista sozinho, depois de muitos anos de jejum'],
    com:'O seu próprio braço lhe trouxe a salvação... e virá um Redentor a Sião (Is 59:16,20).', refs:'Is 59:16-20'}
  ],
  comparar:{t:'ninguém havia', passagens:[
    {ref:'Is 59:16', t:'Viu que ninguém havia... pelo que o seu próprio braço lhe trouxe a salvação.'},
    {ref:'Is 53:1', t:'A quem se manifestou o braço do Senhor?'},
    {ref:'1Tm 2:5', t:'Há um só Deus e um só mediador entre Deus e os homens, Jesus Cristo, homem.'}],
   q:'O que essas passagens mostram?',
   com:'O braço do Senhor que salva é o Servo de Isaías 53: Jesus, o único mediador.'},
  cristo:'Isaías diz que os pecados fazem separação, que ninguém podia interceder, e que o próprio braço de Deus traria salvação. Isaías 53 já tinha perguntado: a quem se revelou o braço do Senhor? A resposta é Jesus, o único mediador (1Tm 2:5), que atravessou a separação pela cruz. Paulo diz que ele é o Redentor que vem de Sião (Rm 11:26).',
  aplicar:['Confesse a Deus algo que tem feito "separação" na sua vida.','Leia Efésios 6:10-18 e peça a Deus a armadura que ele mesmo vestiu.']
 }});

/* ===================== Is 60 ===================== */
CAPS.push({...RET, id:'is-35', title:'Isaías 60: levanta-te, resplandece', ref:'Is 60',
 scenes:[
  {place:'Já vem a tua luz', ref:'Is 60:1-3', bg:'portas', cue:'sonho', flags:{gloria:true, gente:[{id:'siao',nm:'Sião',k:'woman',r:'laE',x:200}]},
   hot:[{n:'resplandece',x:300,y:240,label:'Luz sobre as trevas'}], beats:[
    {who:'Isaías', t:'Levanta-te, resplandece, porque já vem a tua luz, e a glória do Senhor vai nascendo sobre ti.', ref:'Is 60:1'},
    {game:'lacuna', w:'resplandece', ops:['esconde-te','descansa']},
    {nar:'Porque eis que as trevas cobriram a terra, e a escuridão, os povos; mas sobre ti o Senhor virá surgindo. E as nações caminharão à tua luz.', ref:'Is 60:2-3'},
    {game:'texto', q:'Por que Sião deve resplandecer?', ops:['Porque a glória do Senhor nasce sobre ela','Porque é rica','Porque venceu uma guerra'], ref:'Is 60:1', tip:'A luz vem de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ouro e incenso', ref:'Is 60:4-14', bg:'caravana', cue:'alianca', flags:{gente:[{id:'estrangeiro',nm:'Viajante do oriente',r:'laD',x:170},{id:'estrangeiro2',nm:'Viajante de Sabá',r:'laB',x:230}]},
   hot:[{n:'presentes',x:300,y:240,label:'Os camelos de Midiã'}], beats:[
    {nar:'A multidão de camelos te cobrirá. Todos virão de Sabá; ouro e incenso trarão e publicarão os louvores do Senhor.', ref:'Is 60:6'},
    {game:'lacuna', w:'incenso', ops:['espadas','pedras']},
    {game:'texto', q:'O que os povos trariam a Sião?', ops:['Ouro e incenso, e louvores ao Senhor','Exércitos','Nada'], ref:'Is 60:6', tip:'Lembra os magos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor será a tua luz perpétua', ref:'Is 60:15-22', bg:'ceu', cue:'alianca', flags:{gloria:true, gente:[{id:'siao',nm:'Sião',k:'woman',r:'laE',x:200}]},
   hot:[{n:'luzperpetua',x:300,y:240,label:'Sem sol nem lua'}], beats:[
    {nar:'Nunca mais te servirá o sol para luz do dia, nem com o seu resplendor a lua te iluminará; mas o Senhor será a tua luz perpétua, e o teu Deus, a tua glória.', ref:'Is 60:19'},
    {game:'lacuna', w:'perpétua', ops:['fraca','pequena']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Levanta-te, resplandece','A glória do Senhor nasce sobre ti','As trevas cobrem a terra','As nações caminharão à tua luz','Ouro e incenso de Sabá','O Senhor será a tua luz perpétua'], ref:'Is 60', done:'Sobre a Sião restaurada nasce a glória do Senhor, e as nações vêm à sua luz com presentes. No fim, nem sol nem lua serão necessários: o próprio Senhor será a luz.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Levanta-te, resplandece, porque já vem a tua luz', ref:'Is 60:1'}
  ]}
 ],
 notes:{
  resplandece:{tipo:'teo', t:'Luz sobre as trevas', p:['Os que voltaram do exílio encontraram uma Jerusalém pobre e em ruínas. Isaías 60 olha além: Sião brilharia porque a glória do Senhor nasceria sobre ela, enquanto as trevas cobrem os povos (Is 60:1-2).','A luz não é dela; é refletida, como a lua reflete o sol. As nações e os reis caminhariam para essa luz (Is 60:3). Deus é desenhado só como luz e glória, nunca com forma.'], src:'Is 9:2; 60:1-3; Mt 5:14-16; Jo 1:4-9; 2Co 4:6.'},
  presentes:{tipo:'teo', t:'Os camelos de Midiã', p:['Isaías vê caravanas de camelos de Midiã, Efá e Sabá trazendo ouro e incenso e anunciando o louvor do Senhor; navios de Társis trazendo os filhos de Sião de longe (Is 60:4-9).','Os magos do oriente trouxeram ouro, incenso e mirra ao menino Jesus (Mt 2:11), um primeiro cumprimento dessa visão. Os estrangeiros reconstruiriam os muros, e as portas ficariam sempre abertas (Is 60:10-11).'], src:'Sl 72:10-11; Is 60:4-14; Mt 2:1-11; Ap 21:24-26.'},
  luzperpetua:{tipo:'teo', t:'Sem sol nem lua', p:['A cidade seria chamada "Cidade do Senhor, Sião do Santo de Israel" (Is 60:14). Violência e destruição acabariam; os muros se chamariam Salvação e as portas, Louvor (Is 60:18).','Nem sol nem lua seriam necessários: o Senhor seria a luz eterna (Is 60:19-20). O Apocalipse descreve a nova Jerusalém assim: a glória de Deus a ilumina, e o Cordeiro é a sua lâmpada (Ap 21:23; 22:5).'], src:'Is 60:15-22; Ap 21:22-26; 22:5.'}
 },
 endTitle:'A tua luz perpétua', endText:'Levante-se e brilhe, porque a sua luz chegou, e a glória do Senhor está nascendo sobre você. As trevas cobrem a terra, e a escuridão, os povos; mas sobre você o Senhor aparece, e a sua glória se vê. As nações caminharão para a sua luz, e os reis, para o brilho do seu amanhecer. Levante os olhos e veja: os seus filhos vêm de longe. Multidões de camelos virão de Sabá trazendo ouro e incenso e anunciando os louvores do Senhor. As suas portas ficarão sempre abertas. Os seus muros se chamarão Salvação, e as suas portas, Louvor. O sol não será mais a sua luz de dia, nem a lua a iluminará de noite; o Senhor será a sua luz para sempre, e o seu Deus, a sua glória.',
 events:[['Levanta-te, resplandece','Is 60:1'],['As trevas cobrem a terra','Is 60:2'],['As nações à tua luz','Is 60:3'],['Ouro e incenso de Sabá','Is 60:6'],['Muros Salvação, portas Louvor','Is 60:18'],['O Senhor, luz perpétua','Is 60:19']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Abrindo os seus tesouros, ofertaram-lhe dádivas: ouro, incenso e mirra.','Mt 2:11'],['Vós sois a luz do mundo.','Mt 5:14'],['A glória de Deus a tem alumiado, e o Cordeiro é a sua lâmpada.','Ap 21:23']]},
 promessa:{t:'O Senhor será a luz perpétua do seu povo', ref:'Is 60:19'},
 versiculo:{v:'Levanta-te, resplandece, porque já vem a tua luz', ref:'Is 60:1'},
 conversa:['Por que Sião deve resplandecer? (Is 60:1)','O que os viajantes de Sabá trariam? (Is 60:6)','Qual será a luz da cidade? (Is 60:19)'],
 read:'Leiam Isaías 60:1-6 e Mateus 2:1-11. Perguntem: como a luz de Cristo em mim pode atrair outras pessoas a ele?',
 estudo:{
  leitura:'Salmo 72:8-11; Isaías 60; Mateus 2:1-11; 5:14-16; João 8:12; Apocalipse 21:22 – 22:5',
  interpretar:[
   {q:'De onde vem a luz de Sião?',
    ops:['Da glória do Senhor que nasce sobre ela','Do sol que se levanta no oriente','Das lâmpadas de ouro do templo'],
    com:'Já vem a tua luz, e a glória do Senhor vai nascendo sobre ti (Is 60:1).', refs:'Is 60:1-2'},
   {q:'Como os magos se ligam a Is 60?',
    com:'Vieram do oriente trazendo ouro e incenso ao menino Jesus, como os povos de Is 60:6 (Mt 2:11).', refs:'Is 60:6; Mt 2:1-11'},
   {q:'Como Apocalipse descreve a cidade de Is 60:19?',
    ops:['Iluminada pela glória de Deus e pelo Cordeiro, sem sol nem lua','Iluminada por milhares de lâmpadas de ouro acesas pelos anjos','Iluminada por um sol sete vezes mais forte do que o nosso sol'],
    com:'A cidade não necessita de sol nem de lua... o Cordeiro é a sua lâmpada (Ap 21:23).', refs:'Is 60:19-20; Ap 21:23'}
  ],
  comparar:{t:'a luz', passagens:[
    {ref:'Is 60:1', t:'Levanta-te, resplandece, porque já vem a tua luz.'},
    {ref:'Jo 8:12', t:'Eu sou a luz do mundo.'},
    {ref:'Mt 5:14', t:'Vós sois a luz do mundo.'}],
   q:'O que essas passagens mostram?',
   com:'Cristo é a luz, e o seu povo brilha refletindo essa luz para as nações.'},
  cristo:'Isaías vê a glória do Senhor nascendo sobre Sião e as nações vindo com ouro e incenso. Os magos do oriente trouxeram ouro e incenso ao menino Jesus (Mt 2:11): a luz tinha chegado. Jesus disse: eu sou a luz do mundo (Jo 8:12), e no fim ele será a lâmpada da cidade de Deus (Ap 21:23).',
  aplicar:['Peça a Deus que a sua vida reflita a luz de Cristo esta semana.','Ore pelas nações para que caminhem à luz de Jesus.']
 }});

/* ===================== Is 61–62 ===================== */
CAPS.push({...RET, id:'is-36', title:'Isaías 61–62: o Espírito do Senhor Jeová está sobre mim', ref:'Is 61–62',
 scenes:[
  {place:'Ungido para pregar', ref:'Is 61:1-3', bg:'santuario', cue:'sonho', flags:{gloria:true, gente:[{id:'ungido',nm:'O Ungido',r:'laA',x:200}]},
   hot:[{n:'ungido',x:300,y:240,label:'O ano aceitável'}], beats:[
    {nar:'O Espírito do Senhor Jeová está sobre mim, porque o Senhor me ungiu para pregar boas-novas aos mansos; enviou-me a restaurar os contritos de coração, a proclamar liberdade aos cativos e a abertura de prisão aos presos.', ref:'Is 61:1'},
    {game:'lacuna', w:'ungiu', ops:['esqueceu','calou']},
    {nar:'A apregoar o ano aceitável do Senhor; a ordenar acerca dos tristes de Sião que se lhes dê glória em vez de cinza, óleo de gozo em vez de tristeza.', ref:'Is 61:2-3'},
    {game:'texto', q:'Para que o Ungido foi enviado?', ops:['Pregar boas-novas, curar os quebrantados e libertar os cativos','Conquistar nações','Construir um palácio'], ref:'Is 61:1', tip:'Jesus leu este texto em Nazaré.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Vestes de salvação', ref:'Is 61:4-11', bg:'campina', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'vestes',x:300,y:240,label:'Como noivo e noiva'}], beats:[
    {who:'Isaías', t:'Regozijar-me-ei muito no Senhor, a minha alma se alegra no meu Deus, porque me vestiu de vestes de salvação, me cobriu com o manto de justiça, como um noivo que se adorna.', ref:'Is 61:10'},
    {game:'lacuna', w:'justiça', ops:['luto','ferro']},
    {game:'texto', q:'Com que Deus veste o seu povo em Is 61:10?', ops:['Vestes de salvação e manto de justiça','Roupas de luto','Armaduras de guerra'], ref:'Is 61:10', tip:'Como roupa de casamento.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um nome novo', ref:'Is 62', bg:'portas', cue:'alianca', flags:{gloria:true, aberto:true, gente:[{id:'atalaia',nm:'Atalaia',r:'laC',x:170},{id:'siao',nm:'Sião',k:'woman',r:'laE',x:230}]},
   hot:[{n:'nomenovo',x:300,y:240,label:'Hefzibá e Beulá'}], beats:[
    {nar:'Nunca mais te chamarão Desamparada, mas chamar-te-ão Hefzibá; e à tua terra, Beulá; porque o Senhor se agrada de ti. Como o noivo se alegra da noiva, assim se alegrará de ti o teu Deus.', ref:'Is 62:4-5'},
    {game:'lacuna', w:'noiva', ops:['vizinha','serva']},
    {nar:'Ó Jerusalém, sobre os teus muros pus guardas, que todo o dia e toda a noite jamais se calarão.', ref:'Is 62:6'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['O Espírito do Senhor está sobre mim','Pregar boas-novas aos mansos','O ano aceitável do Senhor','Vestes de salvação, manto de justiça','Nunca mais Desamparada, mas Hefzibá','Guardas sobre os muros que não se calam'], ref:'Is 61–62', done:'O Ungido cheio do Espírito anuncia libertação e veste o povo de salvação. Sião recebe um nome novo: a que Deus ama, como o noivo ama a noiva.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Espírito do Senhor Jeová está sobre mim, porque o Senhor me ungiu para pregar boas-novas aos mansos', ref:'Is 61:1'}
  ]}
 ],
 notes:{
  ungido:{tipo:'teo', t:'O ano aceitável', p:['Um Ungido cheio do Espírito é enviado com boas-novas aos humildes, cura aos quebrantados e liberdade aos cativos (Is 61:1). O "ano aceitável" lembra o ano do jubileu, quando dívidas eram perdoadas e escravos libertados (Lv 25:10).','Na sinagoga de Nazaré, Jesus leu Is 61:1-2 e disse: hoje se cumpriu esta Escritura (Lc 4:16-21). Ele parou antes de "o dia da vingança", porque a sua primeira vinda foi de graça.'], src:'Lv 25:8-13; Is 61:1-3; Lc 4:16-21; At 10:38.'},
  vestes:{tipo:'teo', t:'Como noivo e noiva', p:['Os restaurados reconstruiriam as ruínas antigas e seriam chamados sacerdotes do Senhor (Is 61:4-6; Êx 19:6). Deus faria uma aliança eterna (Is 61:8).','A alegria é como a de um casamento: Deus veste o seu povo com roupas de salvação e manto de justiça (Is 61:10). Não é justiça própria, mas recebida dele (Fp 3:9; Ap 19:8).'], src:'Êx 19:6; Is 61:4-11; Zc 3:3-5; 2Co 5:21; Fp 3:9; 1Pe 2:9; Ap 19:7-8.'},
  nomenovo:{tipo:'teo', t:'Hefzibá e Beulá', p:['Por amor de Sião o profeta não se cala (Is 62:1). Ela recebe nomes novos: Hefzibá ("o meu prazer está nela") e Beulá ("casada"), no lugar de Desamparada e Assolada (Is 62:4).','Deus põe sentinelas que oram dia e noite, sem dar descanso a Deus até que ele faça de Jerusalém um louvor na terra (Is 62:6-7). Ela será chamada "Povo santo, Remidos do Senhor" (Is 62:12).'], src:'Is 62; Os 2:19-23; Lc 18:1-8; Ap 2:17; 3:12.'}
 },
 endTitle:'O Ungido', endText:'O Espírito do Senhor Deus está sobre mim, porque o Senhor me ungiu para levar boas notícias aos humildes; ele me enviou para curar os de coração quebrado, anunciar liberdade aos cativos e abrir a prisão aos presos, para anunciar o ano da graça do Senhor e consolar os que choram, dando-lhes coroa em vez de cinzas e alegria em vez de luto. Eles reconstruirão as ruínas antigas. Eu me alegro muito no Senhor, porque ele me vestiu com roupas de salvação e me cobriu com o manto da justiça, como um noivo enfeitado. Sião não será mais chamada Abandonada, mas Hefzibá, a minha alegria está nela, porque como o noivo se alegra com a noiva, assim o seu Deus se alegrará com você.',
 events:[['O Espírito sobre mim','Is 61:1'],['Liberdade aos cativos','Is 61:1'],['O ano aceitável do Senhor','Is 61:2'],['Vestes de salvação','Is 61:10'],['Hefzibá','Is 62:4'],['Guardas sobre os muros','Is 62:6']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O Espírito do Senhor é sobre mim, pois que me ungiu para evangelizar os pobres.','Lc 4:18'],['Hoje se cumpriu esta Escritura em vossos ouvidos.','Lc 4:21'],['Foi-lhe dado que se vestisse de linho fino, puro e resplandecente.','Ap 19:8']]},
 promessa:{t:'Como o noivo se alegra da noiva, Deus se alegra do seu povo', ref:'Is 62:5'},
 versiculo:{v:'O Espírito do Senhor Jeová está sobre mim, porque o Senhor me ungiu para pregar boas-novas aos mansos', ref:'Is 61:1'},
 conversa:['Para que o Ungido foi enviado? (Is 61:1)','Com que roupas Deus veste o seu povo? (Is 61:10)','Qual é o nome novo de Sião? (Is 62:4)'],
 read:'Leiam Isaías 61:1-3 e Lucas 4:16-21. Perguntem: de que prisão ou tristeza Jesus me libertou?',
 estudo:{
  leitura:'Levítico 25:8-13; Isaías 61–62; Lucas 4:16-21; Atos 10:38; Filipenses 3:7-9; Apocalipse 19:6-9',
  interpretar:[
   {q:'O que o Ungido faria, segundo Is 61:1-2?',
    ops:['Pregaria boas-novas, curaria, libertaria e anunciaria o ano da graça','Julgaria os reis, venceria os romanos e reconstruiria o templo de Salomão','Ensinaria só aos sacerdotes, curaria os ricos e anunciaria o fim do mundo'],
    com:'O Senhor me ungiu para pregar boas-novas aos mansos (Is 61:1).', refs:'Is 61:1-3'},
   {q:'Como Jesus usou Is 61?',
    com:'Leu o texto na sinagoga de Nazaré e disse que se cumpria nele naquele dia (Lc 4:16-21).', refs:'Lc 4:16-21'},
   {q:'O que significa o nome Hefzibá?',
    ops:['O meu prazer está nela','A cidade está abandonada','O filho da minha dor'],
    com:'Chamar-te-ão Hefzibá... porque o Senhor se agrada de ti (Is 62:4).', refs:'Is 62:4-5'}
  ],
  comparar:{t:'vestidos de justiça', passagens:[
    {ref:'Is 61:10', t:'Me cobriu com o manto de justiça.'},
    {ref:'Zc 3:4', t:'Tirai-lhe estes vestidos sujos... te vestirei de vestes novas.'},
    {ref:'Fp 3:9', t:'A justiça que vem de Deus, pela fé.'}],
   q:'O que essas passagens mostram?',
   com:'Deus troca as nossas roupas sujas pela justiça que ele mesmo dá em Cristo.'},
  cristo:'Jesus abriu o rolo de Isaías em Nazaré, leu Is 61:1-2 e disse: hoje se cumpriu esta Escritura (Lc 4:21). Ele é o Ungido com o Espírito que liberta os presos e cura os quebrantados. Ele nos veste com a sua justiça e se alegra com a sua igreja como o noivo se alegra com a noiva (Ef 5:25-27).',
  aplicar:['Agradeça a Jesus por uma libertação que ele trouxe à sua vida.','Seja um "guarda sobre os muros": ore por sua igreja todos os dias desta semana.']
 }});

/* ===================== Is 63–64 ===================== */
CAPS.push({...RET, id:'is-37', title:'Isaías 63–64: quem é este que vem de Edom?', ref:'Is 63–64',
 scenes:[
  {place:'O lagar pisado sozinho', ref:'Is 63:1-6', bg:'deserto', cue:'luto', flags:{gloria:true},
   hot:[{n:'lagar',x:300,y:240,label:'Vestes vermelhas'}], beats:[
    {nar:'Quem é este que vem de Edom, de Bozra, com vestes tintas? Sou eu, que falo em justiça, poderoso para salvar. Eu sozinho pisei no lagar, e dos povos ninguém houve comigo.', ref:'Is 63:1,3'},
    {game:'lacuna', w:'lagar', ops:['campo','templo']},
    {game:'texto', q:'Quem pisou o lagar?', ops:['O Senhor sozinho, poderoso para salvar','Um exército de Judá','Os povos vizinhos'], ref:'Is 63:1-3', tip:'Ninguém estava com ele.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Em toda a angústia deles', ref:'Is 63:7-19', bg:'mar', cue:'alianca', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'angustia',x:300,y:240,label:'Tu és nosso Pai'}], beats:[
    {who:'Isaías', t:'As benignidades do Senhor mencionarei. Em toda a angústia deles foi ele angustiado, e o anjo da sua face os salvou; pelo seu amor e pela sua compaixão, ele os remiu.', ref:'Is 63:7,9'},
    {game:'lacuna', w:'angústia', ops:['festa','guerra']},
    {nar:'Mas tu és nosso Pai, ainda que Abraão não nos conhece. Tu, ó Senhor, és nosso Pai; nosso Redentor é o teu nome desde a antiguidade.', ref:'Is 63:16'},
    {game:'texto', q:'Como Deus se sentia na angústia do seu povo?', ops:['Ele também se angustiava','Indiferente','Alegre'], ref:'Is 63:9', tip:'Um Deus que sente com o povo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Oh! Se fendesses os céus', ref:'Is 64', bg:'ceu', cue:'luto', flags:{gloria:true, gente:POVO},
   hot:[{n:'oleiro2',x:300,y:240,label:'Nós o barro, tu o oleiro'}], beats:[
    {nar:'Oh! Se fendesses os céus e descesses! Todos nós somos como o imundo, e todas as nossas justiças, como trapo da imundícia.', ref:'Is 64:1,6'},
    {who:'Isaías', t:'Mas, agora, ó Senhor, tu és nosso Pai; nós, o barro, e tu, o nosso oleiro; e todos nós, obra das tuas mãos.', ref:'Is 64:8'},
    {game:'lacuna', w:'oleiro', ops:['soldado','pastor']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Quem é este que vem de Edom?','Eu sozinho pisei no lagar','As benignidades do Senhor mencionarei','Em toda a angústia deles foi ele angustiado','Oh! Se fendesses os céus e descesses!','Nós, o barro; tu, o nosso oleiro'], ref:'Is 63–64', done:'O Senhor vence sozinho os inimigos. O povo lembra o seu amor no êxodo, confessa que as suas justiças são trapos e clama: rasga os céus e desce, ó nosso Pai e Oleiro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Nós, o barro, e tu, o nosso oleiro; e todos nós, obra das tuas mãos', ref:'Is 64:8'}
  ]}
 ],
 notes:{
  lagar:{tipo:'teo', t:'Vestes vermelhas', p:['Uma figura vem de Edom (Bozra), com a roupa vermelha como de quem pisa uvas no lagar. É o Senhor, voltando da batalha contra os inimigos do seu povo (Is 63:1-4).','Como em Is 59:16, ninguém estava com ele, e o seu próprio braço trouxe a salvação (Is 63:5). O Apocalipse retrata Cristo como o cavaleiro com o manto tinto de sangue que pisa o lagar da ira de Deus (Ap 19:13-15).'], src:'Is 59:16; 63:1-6; Ap 14:19-20; 19:11-16.'},
  angustia:{tipo:'teo', t:'Tu és nosso Pai', p:['O profeta lembra a bondade de Deus no êxodo: em toda a angústia deles ele se angustiou, e o anjo da sua presença os salvou (Is 63:7-9). Mas eles se rebelaram e entristeceram o seu Espírito Santo (Is 63:10; Ef 4:30).','A oração chama Deus de Pai duas vezes: mesmo que Abraão não nos reconhecesse, tu és nosso Pai e Redentor (Is 63:16). É uma das raras vezes no Antigo Testamento em que o povo ora a Deus como Pai.'], src:'Êx 3:7-9; Is 63:7-19; Ef 4:30; Hb 4:15; Mt 6:9.'},
  oleiro2:{tipo:'teo', t:'Nós o barro, tu o oleiro', p:['O povo clama: rasga os céus e desce! (Is 64:1). E confessa: todas as nossas justiças são como trapo sujo; murchamos como folha (Is 64:6). Não há mérito para apresentar.','Só resta o apelo à relação: tu és nosso Pai; nós somos o barro, tu és o oleiro (Is 64:8). Deus faz o que nenhum olho viu para quem espera nele (Is 64:4; 1Co 2:9).'], src:'Is 64; Jr 18:1-6; Mc 1:10; Rm 3:10-12; 1Co 2:9.'}
 },
 endTitle:'Fende os céus', endText:'Quem é este que vem de Edom, com as roupas vermelhas? Sou eu, que falo com justiça e sou poderoso para salvar. Por que a sua roupa está vermelha, como a de quem pisa uvas no lagar? Eu pisei sozinho o lagar, e ninguém dos povos estava comigo. O profeta lembra o amor do Senhor: em toda a angústia do seu povo, ele também se angustiou, e o anjo da sua presença os salvou; no seu amor e compaixão ele os resgatou. Mas eles se rebelaram. Mesmo assim, o profeta ora: tu és nosso Pai, nosso Redentor. Oh, se rasgasses os céus e descesses! Todas as nossas justiças são como trapos sujos. Mas tu, Senhor, és nosso Pai; nós somos o barro, e tu, o oleiro; todos nós somos obra das tuas mãos.',
 events:[['Quem vem de Edom?','Is 63:1'],['Pisei sozinho o lagar','Is 63:3'],['Angustiado na angústia deles','Is 63:9'],['Tu és nosso Pai','Is 63:16'],['Fende os céus e desce','Is 64:1'],['O barro e o oleiro','Is 64:8']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Estava vestido de uma veste salpicada de sangue, e o nome pelo qual se chama é a Palavra de Deus.','Ap 19:13'],['Viu os céus abertos e o Espírito, que, como pomba, descia sobre ele.','Mc 1:10'],['As coisas que o olho não viu... são as que Deus preparou para os que o amam.','1Co 2:9']]},
 promessa:{t:'O Senhor é poderoso para salvar', ref:'Is 63:1'},
 versiculo:{v:'Nós, o barro, e tu, o nosso oleiro; e todos nós, obra das tuas mãos', ref:'Is 64:8'},
 conversa:['Quem pisou o lagar sozinho? (Is 63:3)','Como Deus se sentia na angústia do povo? (Is 63:9)','O que o povo pede em Is 64:1?'],
 read:'Leiam Isaías 64:1-8 e Marcos 1:9-11. Perguntem: como Deus respondeu ao clamor "rasga os céus e desce"?',
 estudo:{
  leitura:'Êxodo 3:7-10; Isaías 63–64; Jeremias 18:1-6; Marcos 1:9-11; 1 Coríntios 2:9; Apocalipse 19:11-16',
  interpretar:[
   {q:'Quem é a figura que vem de Edom com roupas vermelhas?',
    ops:['O Senhor, vitorioso sobre os inimigos','O rei de Edom, fugindo depois da batalha','Esaú, voltando para a casa do seu pai'],
    com:'Sou eu, que falo em justiça, poderoso para salvar (Is 63:1).', refs:'Is 63:1-6'},
   {q:'O que Is 63:9 revela sobre Deus?',
    com:'Que ele se angustia com o sofrimento do seu povo e o salva por amor e compaixão (Is 63:9).', refs:'Is 63:7-9'},
   {q:'O que significa "nós, o barro; tu, o oleiro"?',
    ops:['Que dependemos de Deus para sermos moldados e salvos','Que Deus nos fez fracos e por isso não temos culpa do pecado','Que o trabalho com barro era o mais importante em Israel'],
    com:'Tu és nosso Pai; nós, o barro, e tu, o nosso oleiro (Is 64:8).', refs:'Is 64:6-8'}
  ],
  comparar:{t:'os céus abertos', passagens:[
    {ref:'Is 64:1', t:'Oh! Se fendesses os céus e descesses!'},
    {ref:'Mc 1:10', t:'Viu os céus abertos e o Espírito... descia sobre ele.'},
    {ref:'Jo 1:14', t:'E o Verbo se fez carne e habitou entre nós.'}],
   q:'O que essas passagens mostram?',
   com:'O clamor de Isaías foi respondido quando Deus desceu na pessoa de Jesus.'},
  cristo:'O povo clamou: rasga os céus e desce! No batismo de Jesus, os céus se rasgaram e o Espírito desceu (Mc 1:10): Deus tinha descido em seu Filho. Ele se angustiou com a nossa angústia (Hb 4:15), e pisou sozinho o lagar: na cruz, ninguém estava com ele. No fim, ele virá com as vestes tintas como o Rei vitorioso (Ap 19:13-16).',
  aplicar:['Ore como Isaías: "Senhor, tu és nosso Pai, nós o barro; molda-me".','Lembre de uma angústia em que Deus esteve com você e agradeça.']
 }});

/* ===================== Is 65–66 ===================== */
CAPS.push({...RET, id:'is-38', title:'Isaías 65–66: novos céus e nova terra', ref:'Is 65–66',
 scenes:[
  {place:'Fui achado pelos que me não buscavam', ref:'Is 65:1-16', bg:'portas', cue:'alianca', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'achado',x:300,y:240,label:'As mãos estendidas'}], beats:[
    {nar:'Fui buscado dos que não perguntavam por mim; fui achado daqueles que me não buscavam. Estendi as minhas mãos todo o dia a um povo rebelde.', ref:'Is 65:1-2'},
    {game:'lacuna', w:'mãos', ops:['portas','espadas']},
    {game:'texto', q:'O que Deus fez o dia todo para o povo rebelde?', ops:['Estendeu as mãos','Escondeu-se','Fechou a porta'], ref:'Is 65:2', tip:'Um convite paciente.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Crio novos céus', ref:'Is 65:17-25', bg:'campina', cue:'sonho', flags:{gloria:true, gente:[{id:'menino',nm:'Menino',r:'laC',s:.7,b:false,x:200}]},
   hot:[{n:'novaterra',x:300,y:240,label:'Não haverá choro'}], beats:[
    {nar:'Porque eis que eu crio céus novos e nova terra; e não haverá lembrança das coisas passadas. E nunca mais se ouvirá nela voz de choro nem voz de clamor.', ref:'Is 65:17,19'},
    {game:'lacuna', w:'novos', ops:['velhos','escuros']},
    {nar:'O lobo e o cordeiro se apascentarão juntos. Não farão mal nem dano algum em todo o meu santo monte, diz o Senhor.', ref:'Is 65:25'},
    {game:'texto', q:'O que Deus criará em Is 65:17?', ops:['Céus novos e nova terra','Um novo templo de pedra','Um novo exército'], ref:'Is 65:17', tip:'Sem choro nem clamor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Para quem olharei?', ref:'Is 66', bg:'ceu', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'humilde2',x:300,y:240,label:'Toda carne virá adorar'}], beats:[
    {who:'Isaías', t:'O céu é o meu trono, e a terra, o escabelo dos meus pés. Mas eis para quem olharei: para o pobre e abatido de espírito e que treme da minha palavra.', ref:'Is 66:1-2'},
    {game:'lacuna', w:'palavra', ops:['espada','riqueza']},
    {nar:'Como alguém a quem consola sua mãe, assim eu vos consolarei. E virá toda a carne a adorar perante mim, diz o Senhor.', ref:'Is 66:13,23'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Fui achado pelos que não me buscavam','Estendi as mãos a um povo rebelde','Crio céus novos e nova terra','Não haverá voz de choro','Olharei para o abatido que treme da minha palavra','Toda carne virá adorar'], ref:'Is 65–66', done:'Isaías termina com o fim de toda a história: Deus achado pelas nações, céus novos e nova terra sem choro, e toda a humanidade adorando. Ele olha para o humilde que treme diante da sua palavra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eis que eu crio céus novos e nova terra', ref:'Is 65:17'}
  ]}
 ],
 notes:{
  achado:{tipo:'teo', t:'As mãos estendidas', p:['Deus foi achado por quem não o procurava e estendeu as mãos o dia todo a um povo rebelde (Is 65:1-2). Paulo cita esses versos: o primeiro sobre os gentios que creram, o segundo sobre Israel que resistiu (Rm 10:20-21).','Deus guardaria um remanescente, como o suco bom num cacho de uvas (Is 65:8), e chamaria os seus servos por outro nome (Is 65:15).'], src:'Is 65:1-16; Rm 10:20-21; 11:5.'},
  novaterra:{tipo:'teo', t:'Não haverá choro', p:['Isaías termina olhando para a nova criação: céus novos e nova terra, onde as coisas antigas serão esquecidas, sem choro nem clamor (Is 65:17-19). Haverá vida longa, trabalho com fruto e oração respondida antes de ser feita (Is 65:20-24).','O lobo e o cordeiro juntos repetem Is 11:6-9. Pedro e João esperam esses céus novos e nova terra (2Pe 3:13; Ap 21:1-4).'], src:'Is 11:6-9; 65:17-25; 2Pe 3:13; Ap 21:1-5.'},
  humilde2:{tipo:'teo', t:'Toda carne virá adorar', p:['O Deus cujo trono é o céu não precisa de casa feita por homens (Is 66:1). Estêvão citou este verso diante do sinédrio (At 7:48-50). Deus olha para o humilde que treme diante da sua palavra (Is 66:2).','Sião daria à luz uma nação num só dia, e Deus consolaria o povo como uma mãe (Is 66:8,13). Mensageiros iriam às nações anunciar a sua glória, e toda carne viria adorar (Is 66:19,23). O livro termina com esse chamado universal e com um aviso solene (Is 66:24; Mc 9:48).'], src:'Is 66; Mc 9:48; Jo 4:21-24; At 7:48-50; Ap 7:9-10.'}
 },
 endTitle:'Novos céus e nova terra', endText:'Deus diz: fui encontrado por quem não me procurava; estendi as minhas mãos o dia todo a um povo rebelde. Mas guardarei os meus servos. Vejam, eu crio novos céus e nova terra; as coisas passadas não serão mais lembradas. Jerusalém será alegria, e nela não se ouvirá mais choro nem grito. Antes que chamem, eu responderei. O lobo e o cordeiro comerão juntos, e ninguém fará mal em todo o meu santo monte. O céu é o meu trono, e a terra, o apoio dos meus pés; mas eu olho para o humilde e quebrantado, que treme diante da minha palavra. Como uma mãe consola o filho, eu os consolarei. E toda a humanidade virá adorar diante de mim, diz o Senhor.',
 events:[['Achado pelos que não buscavam','Is 65:1'],['As mãos estendidas','Is 65:2'],['Céus novos e nova terra','Is 65:17'],['Sem voz de choro','Is 65:19'],['O céu é o meu trono','Is 66:1'],['Toda carne virá adorar','Is 66:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Fui achado pelos que me não buscavam.','Rm 10:20'],['Vi um novo céu e uma nova terra.','Ap 21:1'],['Esperamos novos céus e nova terra, em que habita a justiça.','2Pe 3:13']]},
 promessa:{t:'Deus criará céus novos e nova terra, sem choro', ref:'Is 65:17-19'},
 versiculo:{v:'Eis que eu crio céus novos e nova terra', ref:'Is 65:17'},
 conversa:['Por quem Deus foi achado? (Is 65:1)','O que Deus criará? (Is 65:17)','Para quem Deus olha? (Is 66:2)'],
 read:'Leiam Isaías 65:17-25 e Apocalipse 21:1-5. Perguntem: como a esperança dos novos céus muda o meu jeito de viver hoje?',
 estudo:{
  leitura:'Isaías 11:6-9; 65–66; Atos 7:44-50; Romanos 10:18-21; 2 Pedro 3:10-13; Apocalipse 21:1-5',
  interpretar:[
   {q:'Como Paulo usa Is 65:1-2?',
    ops:['Para falar dos gentios que creram e de Israel que resistiu','Para falar dos anjos que caíram e dos que ficaram fiéis a Deus','Para dizer que Deus desistiu de todos, tanto judeus como gentios'],
    com:'Fui achado pelos que me não buscavam... todo o dia estendi as minhas mãos a um povo rebelde (Rm 10:20-21).', refs:'Is 65:1-2; Rm 10:20-21'},
   {q:'Como serão os novos céus e a nova terra?',
    com:'Sem choro nem clamor, com vida longa, trabalho com fruto, oração respondida e paz até entre os animais (Is 65:17-25).', refs:'Is 65:17-25'},
   {q:'Para quem Deus olha, segundo Is 66:2?',
    ops:['Para o humilde e abatido que treme da sua palavra','Para o sábio e forte que explica bem a sua lei ao povo','Para o rico que oferece muitos sacrifícios no templo'],
    com:'Eis para quem olharei: para o pobre e abatido de espírito e que treme da minha palavra (Is 66:2).', refs:'Is 66:1-2'}
  ],
  comparar:{t:'a nova criação', passagens:[
    {ref:'Is 65:17', t:'Eis que eu crio céus novos e nova terra.'},
    {ref:'2Pe 3:13', t:'Esperamos novos céus e nova terra, em que habita a justiça.'},
    {ref:'Ap 21:1,4', t:'Vi um novo céu e uma nova terra... e não haverá mais morte, nem pranto.'}],
   q:'O que essas passagens mostram?',
   com:'A última esperança de Isaías é a última página da Bíblia: a nova criação.'},
  cristo:'Isaías termina com novos céus e nova terra e com toda carne adorando. Jesus é quem faz isso acontecer: pela sua ressurreição começou a nova criação (2Co 5:17), e no fim ele dirá: eis que faço novas todas as coisas (Ap 21:5). Ele estendeu as mãos a um povo rebelde, até na cruz, e por ele as nações acharam a Deus.',
  aplicar:['Leia Apocalipse 21:1-5 e agradeça pela esperança da nova criação.','Peça a Deus um coração humilde, que treme diante da sua palavra.']
 }});

})();
