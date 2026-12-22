/* Levítico capítulo por capítulo, lote 1: Lv 1 – 6:7. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, ARAO = {id:'arao', nm:'Arão', r:'laE'};
const SAC = {id:'sacerdote', nm:'Sacerdote', r:'laB'}, OFE = {id:'ofertante', nm:'Israelita', r:'laC'};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Lv 1 ===================== */
CAPS.push({...ERA, id:'lv-01', title:'Levítico 1: o holocausto, tudo para Deus', ref:'Lv 1',
 scenes:[
  {place:'O Senhor chama da tenda', ref:'Lv 1:1-2', bg:'tabernaculo', cue:'alianca', flags:{gloria:true, gente:[{...MOI, x:150},...HEB.map((h,i) => ({...h, x:230 + i*55}))]},
   hot:[{n:'chamou',x:300,y:240,label:'Da tenda da congregação'}], beats:[
    {nar:'E chamou o Senhor a Moisés e falou com ele da tenda da congregação, dizendo:', ref:'Lv 1:1'},
    {who:'O Senhor', t:'Fala aos filhos de Israel e dize-lhes: Quando algum de vós oferecer oferta ao Senhor, oferecereis a vossa oferta de gado, de vacas e de ovelhas.', ref:'Lv 1:2'},
    {game:'lacuna', w:'oferta', ops:['guerra','festa']},
    {game:'texto', q:'De onde o Senhor falou a Moisés no começo de Levítico?', ops:['Da tenda da congregação','Do alto do Sinai','Da sarça ardente'], ref:'Lv 1:1', tip:'O lugar que acabara de se encher da glória (Êx 40:34).'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A mão sobre a cabeça', ref:'Lv 1:3-9', bg:'tabernaculo', cue:'luto', flags:{fogo:true, gente:[{...OFE, x:150},{...SAC, x:250}]},
   hot:[{n:'mao-cabeca',x:200,y:250,label:'Aceito por ele, para a sua expiação'}], beats:[
    {who:'O Senhor', t:'Se a sua oferta for holocausto de gado, oferecerá macho sem mancha; à porta da tenda da congregação o oferecerá, de sua própria vontade, perante o Senhor.', ref:'Lv 1:3'},
    {nar:'E porá a sua mão sobre a cabeça do holocausto, para que seja aceito por ele, para a sua expiação.', ref:'Lv 1:4'},
    {game:'lacuna', w:'mão', ops:['coroa','vara']},
    {nar:'E o sacerdote tudo isso queimará sobre o altar; holocausto é, oferta queimada, de cheiro suave ao Senhor.', ref:'Lv 1:9'},
    {game:'texto', q:'O que o ofertante fazia antes do animal ser morto?', ops:['Punha a mão sobre a cabeça dele','Lavava o animal no rio','Vendia o animal ao sacerdote'], ref:'Lv 1:4', tip:'Um gesto de identificação: este morre por mim.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Rolas e pombinhos', ref:'Lv 1:10-17', bg:'tabernaculo', cue:'abraao', flags:{fogo:true, gente:[{id:'pobre',nm:'Israelita pobre',r:'laD',x:150},{...SAC, x:250}]},
   hot:[{n:'aves',x:300,y:300,label:'Para quem não tinha gado'}], beats:[
    {nar:'Se a oferta fosse de ovelhas ou cabras, também seria macho sem mancha. E se a sua oferta ao Senhor for holocausto de aves, oferecerá a sua oferta de rolas ou de pombinhos.', ref:'Lv 1:10,14'},
    {game:'lacuna', w:'rolas', ops:['águias','corvos']},
    {game:'classificar', prompt:'Que holocausto cada um podia trazer?', cats:['Gado','Rebanho','Aves'], ref:'Lv 1', done:'Do rico ao pobre, todos podiam se aproximar de Deus. O valor não estava no tamanho do animal, mas no sacrifício aceito.', items:[
      {t:'Um novilho macho sem mancha', c:'Gado', ref:'Lv 1:3'},
      {t:'Um cordeiro ou um cabrito', c:'Rebanho', ref:'Lv 1:10'},
      {t:'Rolas ou pombinhos', c:'Aves', ref:'Lv 1:14'}]},
    {game:'ordem', prompt:'Ponha o holocausto em ordem.', items:['Trazer o animal sem mancha à porta da tenda','Pôr a mão sobre a cabeça dele','Degolá-lo perante o Senhor','Os sacerdotes espargem o sangue ao redor do altar','Tudo é queimado: cheiro suave ao Senhor'], ref:'Lv 1:3-9', done:'Nada ficava para o ofertante: o holocausto subia inteiro a Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Holocausto é, oferta queimada, de cheiro suave ao Senhor', ref:'Lv 1:9'}
  ]}
 ],
 notes:{
  chamou:{tipo:'teo', t:'Da tenda da congregação', p:['Êxodo termina com a glória enchendo o tabernáculo, tanto que nem Moisés podia entrar (Êx 40:35). Levítico começa com Deus chamando Moisés de dentro dessa tenda (Lv 1:1). O livro responde à pergunta: como um povo pecador pode se aproximar de um Deus santo?','Mackintosh observa a ordem das ofertas: o Senhor começa pelo holocausto e termina com a oferta pela culpa; ou seja, termina onde nós começamos. Nós chegamos a Deus primeiro como culpados; Deus olha primeiro para Cristo oferecido inteiro a ele.'], src:'Êx 40:34-35; Lv 1:1-2; Hb 10:19-22; C. H. Mackintosh, Notas sobre Levítico 1.'},
  'mao-cabeca':{tipo:'teo', t:'Aceito por ele, para a sua expiação', p:['O ofertante punha a mão sobre a cabeça do animal (Lv 1:4): um gesto de identificação, como quem diz "este vai no meu lugar". O próprio ofertante degolava o animal, e os sacerdotes espargiam o sangue ao redor do altar (Lv 1:5).','O holocausto era queimado inteiro: tudo subia a Deus como cheiro suave (Lv 1:9). Mackintosh vê nele Deus, o Filho, fazendo pelo Espírito a vontade do Pai: a morte de Cristo como Deus a vê e a valoriza. Paulo diz que Cristo se entregou a si mesmo por nós, em oferta e sacrifício a Deus, em cheiro suave (Ef 5:2).'], src:'Lv 1:3-9; Ef 5:2; Hb 9:14; 10:5-10; C. H. Mackintosh, Notas sobre Levítico 1.'},
  aves:{tipo:'hist', t:'Para quem não tinha gado', p:['A lei previa três níveis: gado, ovelhas ou cabras, e aves (Lv 1:3,10,14). O pobre que não tinha um novilho podia trazer rolas ou pombinhos, e o seu holocausto era igualmente "de cheiro suave ao Senhor" (Lv 1:17).','Maria e José, na apresentação de Jesus no templo, ofereceram um par de rolas ou dois pombinhos (Lc 2:24): a oferta dos pobres (Lv 12:8). Matthew Henry escreve que Cristo se ofereceu voluntariamente por nós, e que devemos nos dedicar a ele de corpo e alma.'], src:'Lv 1:10-17; 5:7; 12:8; Lc 2:22-24; Matthew Henry, Comentário sobre Levítico 1.'}
 },
 endTitle:'Cheiro suave ao Senhor', endText:'Da tenda da congregação, o Senhor chamou Moisés e explicou o holocausto. O israelita trazia um animal macho sem mancha, de sua própria vontade, punha a mão sobre a cabeça dele, e o animal morria em seu lugar. O sangue era espargido, e tudo era queimado no altar: cheiro suave ao Senhor. Quem não tinha gado podia trazer rolas ou pombinhos.',
 events:[['O Senhor chama da tenda','Lv 1:1'],['Macho sem mancha','Lv 1:3'],['A mão sobre a cabeça','Lv 1:4'],['O sangue ao redor do altar','Lv 1:5'],['Tudo queimado no altar','Lv 1:9'],['Rolas ou pombinhos','Lv 1:14']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Cristo nos amou e se entregou a si mesmo por nós, em oferta e sacrifício a Deus, em cheiro suave.','Ef 5:2'],['Que vos apresenteis o vosso corpo em sacrifício vivo, santo e agradável a Deus.','Rm 12:1'],['Cristo, que pelo Espírito eterno se ofereceu a si mesmo imaculado a Deus.','Hb 9:14']]},
 promessa:{t:'O sacrifício aceito em nosso lugar', ref:'Lv 1:4; Ef 5:2'},
 versiculo:{v:'Holocausto é, oferta queimada, de cheiro suave ao Senhor', ref:'Lv 1:9'},
 conversa:['De onde o Senhor falou a Moisés em Levítico 1:1?','Por que o ofertante punha a mão sobre a cabeça do animal? (Lv 1:4)','O que o pobre podia oferecer? (Lv 1:14)'],
 read:'Leiam Levítico 1 e Efésios 5:1-2. Perguntem: o que significa Cristo ser "cheiro suave" para Deus?',
 estudo:{
  leitura:'Levítico 1; Gênesis 22:1-14; Efésios 5:1-2; Hebreus 9:11-14; Romanos 12:1',
  interpretar:[
   {q:'Por que o holocausto era queimado inteiro?',
    ops:['Porque era todo de Deus, uma entrega completa','Porque a carne não prestava mais para comer','Porque o fogo precisava de muita gordura'],
    com:'O sacerdote tudo isso queimará sobre o altar (Lv 1:9). No holocausto nada ficava para o homem: tudo subia a Deus. É figura de Cristo, que se entregou inteiro ao Pai, e o modelo da nossa entrega (Rm 12:1).', refs:'Lv 1:9; Rm 12:1; Ef 5:2'},
   {q:'O que significava pôr a mão sobre a cabeça do animal?',
    com:'Identificar-se com ele: o animal morria no lugar do ofertante, e era aceito por ele para a sua expiação (Lv 1:4). Assim nos identificamos com Cristo pela fé: ele morreu em nosso lugar, e somos aceitos nele (Ef 1:6).', refs:'Lv 1:4; 16:21; Ef 1:6; 1Pe 2:24'},
   {q:'O que mostra a permissão de oferecer aves?',
    ops:['Que Deus abre o caminho para os pobres também','Que os pobres pecavam menos que os ricos','Que as aves agradavam mais que os bois'],
    com:'Rolas ou pombinhos (Lv 1:14) eram a oferta dos pobres, a mesma que Maria e José levaram (Lc 2:24). Ninguém ficava de fora por ser pobre.', refs:'Lv 1:14; 12:8; Lc 2:24'}
  ],
  comparar:{t:'o holocausto', passagens:[
    {ref:'Gn 22:8', t:'Deus proverá para si o cordeiro para o holocausto, meu filho.'},
    {ref:'Lv 1:4', t:'Porá a sua mão sobre a cabeça do holocausto, para que seja aceito por ele.'},
    {ref:'Ef 5:2', t:'Se entregou a si mesmo por nós, em oferta e sacrifício a Deus, em cheiro suave.'}],
   q:'O que essas passagens mostram?',
   com:'No Moriá, Deus proveu o cordeiro. No tabernáculo, o holocausto era aceito no lugar do ofertante. Em Cristo, Deus mesmo deu o sacrifício perfeito, de cheiro suave.'},
  cristo:'O holocausto era o sacrifício de entrega total: o animal sem mancha subia inteiro a Deus, e o ofertante era aceito por ele. Cristo é o nosso holocausto: pelo Espírito eterno se ofereceu a si mesmo imaculado a Deus (Hb 9:14), em cheiro suave (Ef 5:2). Unidos a ele pela fé, somos aceitos, e agora apresentamos o nosso corpo em sacrifício vivo (Rm 12:1).',
  aplicar:['O holocausto era "de sua própria vontade". O que você pode entregar inteiro a Deus hoje?','Agradeça porque você é aceito em Cristo, e não pelo tamanho da sua oferta.']
 }});

/* ===================== Lv 2 ===================== */
CAPS.push({...ERA, id:'lv-02', title:'Levítico 2: flor de farinha, azeite e sal', ref:'Lv 2',
 scenes:[
  {place:'Flor de farinha com azeite', ref:'Lv 2:1-3', bg:'tabernaculo', cue:'alianca', flags:{fogo:true, gente:[{...OFE, x:150},{...SAC, x:250}]},
   hot:[{n:'flor-farinha',x:200,y:250,label:'Uma oferta sem sangue'}], beats:[
    {who:'O Senhor', t:'E, quando alguma pessoa oferecer oferta de manjares ao Senhor, a sua oferta será de flor de farinha; e nela deitará azeite e porá o incenso sobre ela.', ref:'Lv 2:1'},
    {game:'lacuna', w:'farinha', ops:['cevada','areia']},
    {nar:'O sacerdote tomaria um punhado como memorial e o queimaria sobre o altar; e o resto seria de Arão e de seus filhos, coisa santíssima.', ref:'Lv 2:2-3'},
    {game:'texto', q:'De que era feita a oferta de manjares?', ops:['De flor de farinha, com azeite e incenso','De carne de cordeiro','De frutas do campo'], ref:'Lv 2:1', tip:'Era a única das ofertas sem sangue.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Sem fermento, sem mel', ref:'Lv 2:4-12', bg:'tendas', cue:'sonho', flags:{gente:[{id:'mulher',nm:'Israelita',k:'woman',r:'laE',x:150},{...OFE, x:240}]},
   hot:[{n:'fermento',x:300,y:240,label:'Nenhum fermento'}], beats:[
    {nar:'A oferta podia ser cozida no forno, na assadeira ou na sertã, sempre de flor de farinha amassada com azeite.', ref:'Lv 2:4-7'},
    {who:'O Senhor', t:'Nenhuma oferta de manjares, que oferecerdes ao Senhor, se fará com fermento; porque de nenhum fermento e de mel nenhum queimareis por oferta queimada ao Senhor.', ref:'Lv 2:11'},
    {game:'lacuna', w:'fermento', ops:['azeite','sal']},
    {game:'texto', q:'O que não podia entrar na oferta de manjares queimada no altar?', ops:['Fermento e mel','Azeite e incenso','Sal e farinha'], ref:'Lv 2:11', tip:'Fermento azeda; mel fermenta.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O sal do concerto', ref:'Lv 2:13-16', bg:'tabernaculo', cue:'abraao', flags:{fogo:true, gente:[{...OFE, x:150},{...SAC, x:250}]},
   hot:[{n:'sal',x:200,y:240,label:'O sal do concerto do teu Deus'}], beats:[
    {who:'O Senhor', t:'E toda oferta dos teus manjares salgarás com sal; e não deixarás faltar à tua oferta de manjares o sal do concerto do teu Deus.', ref:'Lv 2:13'},
    {game:'lacuna', w:'sal', ops:['mel','vinho']},
    {nar:'A oferta das primícias seria de espigas verdes, tostadas ao fogo, grão trilhado, com azeite e incenso.', ref:'Lv 2:14-15'},
    {game:'classificar', prompt:'O que entrava e o que não entrava na oferta?', cats:['Entrava','Não entrava'], ref:'Lv 2', done:'Farinha fina, azeite, incenso e sal; nada de fermento nem de mel. A oferta tinha de ser pura e de aliança.', items:[
      {t:'Flor de farinha', c:'Entrava', ref:'Lv 2:1'},
      {t:'Azeite e incenso', c:'Entrava', ref:'Lv 2:1'},
      {t:'O sal do concerto', c:'Entrava', ref:'Lv 2:13'},
      {t:'Fermento', c:'Não entrava', ref:'Lv 2:11'},
      {t:'Mel', c:'Não entrava', ref:'Lv 2:11'}]},
    {game:'ordem', prompt:'Ponha a oferta em ordem.', items:['Moer a flor de farinha','Deitar azeite','Pôr o incenso','Salgar com o sal do concerto','O sacerdote queima um punhado como memorial'], ref:'Lv 2:1-2,13', done:'Uma oferta de trabalho e de pão, entregue a Deus com aliança.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Em toda a tua oferta oferecerás sal', ref:'Lv 2:13'}
  ]}
 ],
 notes:{
  'flor-farinha':{tipo:'teo', t:'Uma oferta sem sangue', p:['A oferta de manjares era de flor de farinha, a farinha mais fina, com azeite e incenso (Lv 2:1). Não tinha sangue: era uma oferta do fruto do trabalho, o pão de cada dia entregue a Deus. Acompanhava o holocausto (Nm 15:1-10).','Mackintosh escreve que, assim como o holocausto é figura de Cristo na morte, a oferta de manjares é figura dele na vida: a única vida humana perfeita que andou nesta terra. Farinha fina, sem nenhum grão áspero; ungida com azeite, como Jesus foi ungido com o Espírito (Lc 4:18).'], src:'Lv 2:1-3; 6:14-18; Nm 15:1-10; Lc 4:18; C. H. Mackintosh, Notas sobre Levítico 2.'},
  fermento:{tipo:'teo', t:'Nenhum fermento', p:['A oferta queimada no altar não podia ter fermento nem mel (Lv 2:11). O fermento, que se espalha e azeda a massa, é na Bíblia imagem do pecado e da corrupção (1Co 5:6-8). O mel fermenta com facilidade.','Jesus avisou: guardai-vos do fermento dos fariseus, que é a hipocrisia (Lc 12:1). A vida de Cristo não teve fermento algum: ele não conheceu pecado (2Co 5:21; 1Pe 2:22).'], src:'Êx 12:15; Lv 2:4-12; Mt 16:6-12; Lc 12:1; 1Co 5:6-8; 1Pe 2:22.'},
  sal:{tipo:'teo', t:'O sal do concerto do teu Deus', p:['Toda oferta de manjares devia ser salgada: o sal do concerto (Lv 2:13). O sal preserva e não apodrece; comer sal juntos selava amizade e aliança no Oriente. A Bíblia fala de um "concerto de sal", perpétuo (Nm 18:19; 2Cr 13:5).','Matthew Henry diz que todo serviço religioso deve ser temperado com graça. Paulo pede: a vossa palavra seja sempre agradável, temperada com sal (Cl 4:6). E Jesus chamou os discípulos de sal da terra (Mt 5:13).'], src:'Lv 2:13; Nm 18:19; 2Cr 13:5; Mt 5:13; Mc 9:49-50; Cl 4:6; Matthew Henry, Comentário sobre Levítico 2.'}
 },
 endTitle:'O sal do concerto', endText:'A oferta de manjares era de flor de farinha, com azeite e incenso, cozida no forno ou na assadeira. O sacerdote queimava um punhado como memorial, e o resto era dos sacerdotes. Não podia ter fermento nem mel, e sempre devia ter o sal do concerto. As primícias eram espigas verdes tostadas ao fogo.',
 events:[['Flor de farinha','Lv 2:1'],['Azeite e incenso','Lv 2:1'],['Um punhado como memorial','Lv 2:2'],['Nenhum fermento nem mel','Lv 2:11'],['O sal do concerto','Lv 2:13'],['As primícias tostadas','Lv 2:14']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O qual não cometeu pecado, nem na sua boca se achou engano.','1Pe 2:22'],['Vós sois o sal da terra.','Mt 5:13'],['A vossa palavra seja sempre agradável, temperada com sal.','Cl 4:6']]},
 promessa:{t:'A aliança de Deus não se corrompe', ref:'Lv 2:13; Nm 18:19'},
 versiculo:{v:'Em toda a tua oferta oferecerás sal', ref:'Lv 2:13'},
 conversa:['De que era feita a oferta de manjares? (Lv 2:1)','O que não podia ir na oferta queimada? (Lv 2:11)','O que nunca podia faltar? (Lv 2:13)'],
 read:'Leiam Levítico 2 e Mateus 5:13-16. Perguntem: o que significa ser sal?',
 estudo:{
  leitura:'Levítico 2; 6:14-18; Números 18:19; Mateus 5:13; 1 Coríntios 5:6-8; Colossenses 4:6',
  interpretar:[
   {q:'O que a oferta de manjares representava, já que não tinha sangue?',
    ops:['A entrega a Deus do fruto do trabalho e da vida diária','O pagamento pelos pecados mais graves de toda a família','A comida de que Deus precisava durante o tempo da colheita'],
    com:'Flor de farinha, o pão do trabalho, entregue a Deus (Lv 2:1). O holocausto falava da vida entregue na morte; a oferta de manjares, da vida do dia a dia consagrada. Mackintosh vê nela a vida perfeita de Cristo.', refs:'Lv 2:1-3; Nm 15:1-10; Cl 3:23'},
   {q:'Por que o fermento era proibido no altar?',
    com:'Porque o fermento corrompe e se espalha, imagem do pecado (1Co 5:6-8). A oferta queimada a Deus devia ser pura. Só a vida de Cristo, sem pecado, foi perfeitamente "sem fermento".', refs:'Lv 2:11; 1Co 5:6-8; 1Pe 2:22'},
   {q:'O que era o "sal do concerto"?',
    ops:['Um sinal de aliança que não se corrompe','Um tempero que só os reis podiam usar','Um imposto pago ao templo todo ano'],
    com:'O sal preserva; a aliança de Deus é firme e perpétua, um concerto de sal (Nm 18:19). Toda oferta devia lembrar a aliança. Jesus chama os discípulos de sal da terra (Mt 5:13).', refs:'Lv 2:13; Nm 18:19; Mt 5:13'}
  ],
  comparar:{t:'o sal', passagens:[
    {ref:'Lv 2:13', t:'Não deixarás faltar à tua oferta de manjares o sal do concerto do teu Deus.'},
    {ref:'Mt 5:13', t:'Vós sois o sal da terra.'},
    {ref:'Cl 4:6', t:'A vossa palavra seja sempre agradável, temperada com sal.'}],
   q:'O que essas passagens mostram?',
   com:'O sal da aliança nas ofertas aponta para o povo de Deus como sal no mundo: preservando, dando sabor e lembrando a fidelidade de Deus.'},
  cristo:'A oferta de manjares era flor de farinha, sem fermento, ungida com azeite: figura da vida perfeita de Jesus, sem pecado, ungido com o Espírito (Lc 4:18; 1Pe 2:22). Ele é o pão do céu que se entregou a Deus por nós. Nele somos chamados a viver uma vida temperada com sal, fiel à aliança (Mt 5:13).',
  aplicar:['O seu trabalho de cada dia também pode ser uma oferta a Deus. Como você pode consagrá-lo esta semana?','Que "fermento" (hipocrisia, malícia) precisa sair da sua vida?']
 }});

/* ===================== Lv 3; 7:11-34 ===================== */
CAPS.push({...ERA, id:'lv-03', title:'Levítico 3: a oferta pacífica, a mesa da comunhão', ref:'Lv 3; 7:11-34',
 scenes:[
  {place:'Sacrifício pacífico', ref:'Lv 3:1-5', bg:'tabernaculo', cue:'alianca', flags:{fogo:true, gente:[{...OFE, x:150},{...SAC, x:250}]},
   hot:[{n:'pacifico',x:200,y:250,label:'Paz com Deus'}], beats:[
    {who:'O Senhor', t:'E, se a sua oferta for sacrifício pacífico, se a oferecer de gado, seja macho ou fêmea, a oferecerá sem mancha perante o Senhor.', ref:'Lv 3:1'},
    {nar:'Poria a mão sobre a cabeça da sua oferta e a degolaria; e os filhos de Arão queimariam a gordura sobre o altar, em cima do holocausto, oferta queimada de cheiro suave ao Senhor.', ref:'Lv 3:2,5'},
    {game:'lacuna', w:'holocausto', ops:['véu','monte']},
    {game:'texto', q:'Sobre o que a gordura da oferta pacífica era queimada?', ops:['Em cima do holocausto, no altar','Fora do arraial','Na mesa dos pães'], ref:'Lv 3:5', tip:'A paz se apoia na entrega já feita.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Toda a gordura é do Senhor', ref:'Lv 3:6-17', bg:'tabernaculo', cue:'sonho', flags:{fogo:true, gente:[{...SAC, x:200}]},
   hot:[{n:'gordura',x:300,y:260,label:'A gordura e o sangue'}], beats:[
    {nar:'O mesmo valia para o cordeiro e para a cabra: a gordura que cobre as entranhas e os rins seria queimada sobre o altar.', ref:'Lv 3:6-15'},
    {who:'O Senhor', t:'Toda a gordura será do Senhor. Estatuto perpétuo é nas vossas gerações: nenhuma gordura nem sangue algum comereis.', ref:'Lv 3:16-17'},
    {game:'lacuna', w:'gordura', ops:['carne','lã']},
    {game:'texto', q:'O que o povo nunca podia comer?', ops:['A gordura e o sangue','O peito e a coxa','O pão asmo'], ref:'Lv 3:17', tip:'O melhor e a vida eram do Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Comer diante do Senhor', ref:'Lv 7:11-34', bg:'tendas', cue:'abraao', flags:{gente:[{...OFE, x:120},{id:'mulher',nm:'Israelita',k:'woman',r:'laE',x:180},{...SAC, x:250},{id:'menino',nm:'Filho',k:'man',s:.7,b:false,x:310}]},
   hot:[{n:'acao-gracas',x:200,y:240,label:'Por ação de graças'}], beats:[
    {nar:'Se o sacrifício pacífico fosse por ação de graças, viria com bolos sem fermento amassados com azeite. A carne se comeria no dia do seu oferecimento; nada se deixaria até a manhã.', ref:'Lv 7:12,15'},
    {game:'lacuna', w:'graças', ops:['guerra','luto']},
    {nar:'O peito movido e a coxa alçada seriam de Arão e de seus filhos; o resto, o ofertante comia com a sua família, diante do Senhor.', ref:'Lv 7:31-34'},
    {game:'classificar', prompt:'Para quem ia cada parte da oferta pacífica?', cats:['O Senhor','Os sacerdotes','O ofertante'], ref:'Lv 3; 7', done:'Deus, o sacerdote e o povo à mesma mesa: a oferta pacífica era uma refeição de comunhão.', items:[
      {t:'A gordura queimada no altar', c:'O Senhor', ref:'Lv 3:16'},
      {t:'O peito movido', c:'Os sacerdotes', ref:'Lv 7:31'},
      {t:'A coxa direita', c:'Os sacerdotes', ref:'Lv 7:32'},
      {t:'O resto da carne, comido no mesmo dia', c:'O ofertante', ref:'Lv 7:15'}]},
    {game:'ordem', prompt:'Ponha a oferta pacífica em ordem.', items:['Trazer o animal sem mancha','Pôr a mão sobre a cabeça','O sangue espargido no altar','A gordura queimada sobre o holocausto','Os sacerdotes recebem o peito e a coxa','A família come diante do Senhor'], ref:'Lv 3; 7', done:'Primeiro o sangue e a parte de Deus; depois a mesa da comunhão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Toda a gordura será do Senhor', ref:'Lv 3:16'}
  ]}
 ],
 notes:{
  pacifico:{tipo:'teo', t:'Paz com Deus', p:['A palavra hebraica shelem, de shalom, fala de paz, bem-estar e comunhão. A oferta pacífica não era para conseguir a paz, mas para celebrá-la: o ofertante já estava em paz com Deus e comia com ele.','A gordura era queimada "em cima do holocausto" (Lv 3:5): a comunhão se apoia na entrega já feita. Matthew Henry escreve que nessas ofertas Deus e o seu povo como que festejavam juntos, em sinal de amizade, e que Cristo é a nossa paz, a nossa oferta pacífica.'], src:'Lv 3:1-5; 7:11-21; Rm 5:1; Ef 2:14; Matthew Henry, Comentário sobre Levítico 3.'},
  gordura:{tipo:'hist', t:'A gordura e o sangue', p:['A gordura das entranhas e dos rins era a parte considerada a melhor e mais rica, e era de Deus: toda a gordura será do Senhor (Lv 3:16). O sangue também nunca era comido, porque a vida está no sangue (Lv 17:11).','Abel ofereceu das primícias do rebanho "e da sua gordura" (Gn 4:4). Dar a Deus o melhor, e não as sobras, é o princípio. Os filhos de Eli pecaram justamente ao tomar a gordura para si antes de Deus (1Sm 2:15-17).'], src:'Gn 4:4; Lv 3:6-17; 7:22-27; 17:10-14; 1Sm 2:15-17.'},
  'acao-gracas':{tipo:'teo', t:'Por ação de graças', p:['A oferta pacífica podia ser por ação de graças, por um voto ou voluntária (Lv 7:12,16). A de ação de graças tinha de ser comida no mesmo dia (Lv 7:15): a alegria pela bondade de Deus não se guarda para depois.','O ofertante comia com a família diante do Senhor (Dt 12:7), e os sacerdotes recebiam o peito e a coxa (Lv 7:31-34). Mackintosh diz que a ordem das ofertas corresponde à ordem da nossa compreensão de Cristo, e que nele podemos nos alimentar, como base da nossa paz e alegria na presença de Deus. Hebreus fala do sacrifício de louvor, o fruto dos lábios (Hb 13:15).'], src:'Lv 7:11-34; Dt 12:7; Sl 116:17; Hb 13:15; 1Co 10:16-18; C. H. Mackintosh, Notas sobre Levítico 3.'}
 },
 endTitle:'A mesa da comunhão', endText:'A oferta pacífica era um animal sem mancha. O ofertante punha a mão sobre ele, o sangue era espargido e a gordura era queimada sobre o holocausto: toda a gordura é do Senhor, e nem gordura nem sangue podiam ser comidos. Os sacerdotes recebiam o peito e a coxa, e o ofertante comia o resto com a família, diante do Senhor, muitas vezes em ação de graças.',
 events:[['Sacrifício pacífico','Lv 3:1'],['A gordura sobre o holocausto','Lv 3:5'],['Toda a gordura é do Senhor','Lv 3:16'],['Nem gordura nem sangue','Lv 3:17'],['Por ação de graças','Lv 7:12'],['O peito e a coxa dos sacerdotes','Lv 7:31-34']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque ele é a nossa paz.','Ef 2:14'],['Justificados, pois, pela fé, temos paz com Deus por nosso Senhor Jesus Cristo.','Rm 5:1'],['Ofereçamos sempre, por ele, a Deus sacrifício de louvor, isto é, o fruto dos lábios.','Hb 13:15']]},
 promessa:{t:'Em Cristo temos paz e comunhão com Deus', ref:'Lv 3:1; Rm 5:1; Ef 2:14'},
 versiculo:{v:'Toda a gordura será do Senhor', ref:'Lv 3:16'},
 conversa:['Onde a gordura da oferta pacífica era queimada? (Lv 3:5)','O que o povo não podia comer? (Lv 3:17)','Quem comia a carne da oferta pacífica? (Lv 7:15,31-34)'],
 read:'Leiam Levítico 3 e Efésios 2:13-18. Perguntem: o que significa ter paz com Deus?',
 estudo:{
  leitura:'Levítico 3; 7:11-34; Deuteronômio 12:5-7; Romanos 5:1-2; Efésios 2:13-18; Hebreus 13:15',
  interpretar:[
   {q:'A oferta pacífica servia para conseguir a paz com Deus?',
    ops:['Não; celebrava a paz que já existia, numa refeição com Deus','Sim; sem ela Deus continuaria em guerra com o seu povo','Não; ela servia só para sustentar os pobres da cidade'],
    com:'Ela era queimada sobre o holocausto (Lv 3:5) e terminava em refeição diante do Senhor (Dt 12:7). Era a festa de quem já estava em paz. Justificados pela fé, temos paz com Deus (Rm 5:1), e celebramos essa paz.', refs:'Lv 3:5; 7:15; Dt 12:7; Rm 5:1'},
   {q:'Por que a gordura e o sangue eram sempre de Deus?',
    com:'A gordura era o melhor do animal, e o sangue era a vida (Lv 3:16-17; 17:11). O melhor e a vida pertencem ao Senhor. Comer com Deus não era tomar o lugar dele: a parte dele vinha primeiro.', refs:'Lv 3:16-17; 17:11; 1Sm 2:15-17'},
   {q:'Por que a carne da ação de graças devia ser comida no mesmo dia?',
    ops:['Porque a alegria pela bondade de Deus é para ser vivida agora, e partilhada','Porque era proibido guardar qualquer alimento em casa durante a noite','Porque a carne oferecida perdia a sua santidade quando o sol se punha'],
    com:'Nada se deixaria até a manhã (Lv 7:15). A gratidão se celebra no dia, à mesa, com a família e com quem quisesse chegar. Hebreus chama o louvor de sacrifício contínuo (Hb 13:15).', refs:'Lv 7:15; Dt 12:7; Hb 13:15'}
  ],
  comparar:{t:'a mesa', passagens:[
    {ref:'Lv 7:15', t:'A carne do sacrifício por ação de graças se comerá no dia do seu oferecimento.'},
    {ref:'1Co 10:16', t:'Porventura, o cálice de bênção que abençoamos não é a comunhão do sangue de Cristo?'},
    {ref:'Ap 3:20', t:'Entrarei em sua casa e com ele cearei, e ele, comigo.'}],
   q:'O que essas passagens mostram?',
   com:'A oferta pacífica terminava numa refeição com Deus. Na Ceia do Senhor, celebramos a comunhão comprada pelo sangue de Cristo, e Cristo promete cear conosco.'},
  cristo:'A oferta pacífica era a mesa da comunhão: Deus, o sacerdote e o povo comendo do mesmo sacrifício. Cristo é a nossa paz (Ef 2:14): pelo seu sangue, temos paz com Deus (Rm 5:1). Na sua mesa, a Ceia, temos comunhão com ele e uns com os outros (1Co 10:16-17), e oferecemos sempre o sacrifício de louvor (Hb 13:15).',
  aplicar:['Que bondade de Deus você pode celebrar hoje "em ação de graças", e com quem?','Você tem dado a Deus o melhor, ou as sobras?']
 }});

/* ===================== Lv 4:1 – 5:13 ===================== */
CAPS.push({...ERA, id:'lv-04', title:'Levítico 4–5: a oferta pelo pecado', ref:'Lv 4:1 – 5:13',
 scenes:[
  {place:'Quando uma alma pecar por erro', ref:'Lv 4:1-12', bg:'santuario', cue:'luto', flags:{incenso:true, incX:200, veu:true, sangue:true, gente:[{...ARAO, x:90}]},
   hot:[{n:'por-erro',x:300,y:300,label:'Sete vezes diante do véu'}], beats:[
    {who:'O Senhor', t:'Quando uma alma pecar por erro contra alguns dos mandamentos do Senhor, acerca do que se não deve fazer, e proceder contra algum deles;', ref:'Lv 4:2'},
    {game:'lacuna', w:'erro', ops:['festa','guerra']},
    {nar:'Se o sacerdote ungido pecasse, traria um novilho sem mancha. Molharia o dedo no sangue e o espargiria sete vezes perante o Senhor, diante do véu, e poria do sangue nas pontas do altar do incenso.', ref:'Lv 4:3-7'},
    {nar:'O couro e toda a carne do novilho seriam levados fora do arraial, a um lugar limpo, e ali queimados.', ref:'Lv 4:11-12'},
    {game:'texto', q:'Onde era queimado o novilho da oferta pelo pecado do sacerdote?', ops:['Fora do arraial, num lugar limpo','No altar de ouro','Dentro do lugar santíssimo'], ref:'Lv 4:12', tip:'Lembre-se de Hebreus 13:11-12.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Do sacerdote ao povo', ref:'Lv 4:13-35', bg:'tabernaculo', cue:'sonho', flags:{fogo:true, ovelhas:true, gente:[{id:'principe',nm:'Príncipe',k:'old',r:'laD',x:120},{...OFE, x:190},{...SAC, x:260}]},
   hot:[{n:'cada-um',x:300,y:240,label:'E lhe será perdoado'}], beats:[
    {nar:'Se toda a congregação errasse, traria um novilho. Se um príncipe pecasse, um bode. Se alguém do povo da terra pecasse, uma cabra ou uma cordeira sem mancha.', ref:'Lv 4:13-32'},
    {nar:'E porá a sua mão sobre a cabeça da expiação; assim o sacerdote por ela fará expiação, e lhe será perdoado.', ref:'Lv 4:29,31'},
    {game:'lacuna', w:'perdoado', ops:['esquecido','castigado']},
    {game:'classificar', prompt:'Que animal cada um trazia pelo pecado?', cats:['Novilho','Bode','Cabra ou cordeira'], ref:'Lv 4', done:'Quanto maior a responsabilidade, maior a oferta. Mas todos, do sumo sacerdote ao povo, precisavam de expiação.', items:[
      {t:'O sacerdote ungido', c:'Novilho', ref:'Lv 4:3'},
      {t:'Toda a congregação', c:'Novilho', ref:'Lv 4:14'},
      {t:'Um príncipe', c:'Bode', ref:'Lv 4:23'},
      {t:'Alguém do povo da terra', c:'Cabra ou cordeira', ref:'Lv 4:28,32'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Confessará aquilo em que pecou', ref:'Lv 5:1-13', bg:'tabernaculo', cue:'alianca', flags:{fogo:true, gente:[{id:'pobre',nm:'Israelita pobre',r:'laD',x:150},{...SAC, x:250}]},
   hot:[{n:'confessar',x:200,y:240,label:'Até um punhado de farinha'}], beats:[
    {nar:'Também quem não denunciasse o que viu, quem tocasse coisa imunda ou jurasse levianamente, ao saber da culpa:', ref:'Lv 5:1-4'},
    {who:'O Senhor', t:'Será, pois, que, culpado sendo numa destas coisas, confessará aquilo em que pecou.', ref:'Lv 5:5'},
    {game:'lacuna', w:'confessará', ops:['esconderá','negará']},
    {nar:'Se não tivesse para uma cordeira, traria duas rolas ou dois pombinhos; e, se nem isso, a décima parte de um efa de flor de farinha.', ref:'Lv 5:7,11'},
    {game:'ordem', prompt:'Ponha os passos da oferta pelo pecado em ordem.', items:['Pecar por erro','Saber que é culpado','Confessar aquilo em que pecou','Trazer a oferta ao sacerdote','Pôr a mão sobre a cabeça','O sacerdote faz expiação, e há perdão'], ref:'Lv 4:27-31; 5:5', done:'Reconhecer, confessar, trazer o sacrifício e receber o perdão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Assim o sacerdote por ela fará expiação, e lhe será perdoado', ref:'Lv 4:31'}
  ]}
 ],
 notes:{
  'por-erro':{tipo:'teo', t:'Sete vezes diante do véu', p:['A oferta pelo pecado era para pecados "por erro" (Lv 4:2): faltas sem intenção, por ignorância ou fraqueza. Mesmo o pecado sem querer precisa de expiação. Matthew Henry comenta que, para nós, errar com a Bíblia nas mãos é efeito de orgulho, preguiça e descuido.','Quando o pecador era o sumo sacerdote ou toda a congregação, o sangue era levado para dentro do santo lugar, espargido sete vezes diante do véu e posto no altar do incenso (Lv 4:5-7,16-18). O pecado de quem estava mais perto de Deus contaminava o próprio santuário. E o resto do animal era queimado fora do arraial (Lv 4:12): Hebreus diz que por isso Jesus padeceu fora da porta (Hb 13:11-12).'], src:'Lv 4:1-21; Nm 15:22-31; Hb 9:7; 13:11-12; Matthew Henry, Comentário sobre Levítico 4.'},
  'cada-um':{tipo:'teo', t:'E lhe será perdoado', p:['A oferta variava conforme a posição: novilho para o sacerdote e a congregação, bode para o príncipe, cabra ou cordeira para o povo (Lv 4). A responsabilidade de quem lidera é maior, mas ninguém está acima da necessidade de expiação.','O refrão do capítulo é o fim de cada caso: fará expiação, e lhe será perdoado (Lv 4:20,26,31,35). Mackintosh observa que as cinzas da oferta pelo pecado declaravam o juízo do pecado. Na cruz, o pecado foi julgado, e por isso há perdão.'], src:'Lv 4:13-35; Rm 3:23-25; 2Co 5:21; 1Jo 2:1-2; C. H. Mackintosh, Notas sobre Levítico 4.'},
  confessar:{tipo:'teo', t:'Até um punhado de farinha', p:['Levítico 5 acrescenta casos: quem se calou como testemunha, quem tocou algo imundo sem perceber, quem jurou sem pensar. A regra: confessará aquilo em que pecou (Lv 5:5). A confissão vinha antes do sacrifício.','E ninguém ficava sem saída: quem não tivesse uma cordeira trazia duas aves; quem nem isso, um pouco de flor de farinha (Lv 5:7-13). O pecador mais pobre também podia ser perdoado. João escreve: se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar (1Jo 1:9).'], src:'Lv 5:1-13; Sl 32:5; Pv 28:13; 1Jo 1:9.'}
 },
 endTitle:'E lhe será perdoado', endText:'A oferta pelo pecado era para quem pecasse por erro. Se o pecador fosse o sacerdote ungido ou toda a congregação, o sangue era espargido sete vezes diante do véu e o animal era queimado fora do arraial. O príncipe trazia um bode; alguém do povo, uma cabra ou cordeira. Quem soubesse da sua culpa devia confessar. Os pobres traziam aves ou farinha. E em cada caso: o sacerdote fará expiação, e lhe será perdoado.',
 events:[['Pecar por erro','Lv 4:2'],['Sangue diante do véu','Lv 4:6'],['Queimado fora do arraial','Lv 4:12'],['Do sacerdote ao povo da terra','Lv 4:3-32'],['Confessará aquilo em que pecou','Lv 5:5'],['Duas rolas ou um pouco de farinha','Lv 5:7,11']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Àquele que não conheceu pecado, o fez pecado por nós; para que, nele, fôssemos feitos justiça de Deus.','2Co 5:21'],['Por isso também Jesus, para santificar o povo pelo seu próprio sangue, padeceu fora da porta.','Hb 13:12'],['Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar.','1Jo 1:9']]},
 promessa:{t:'Quem confessa recebe o perdão', ref:'Lv 4:31; 5:5; 1Jo 1:9'},
 versiculo:{v:'Assim o sacerdote por ela fará expiação, e lhe será perdoado', ref:'Lv 4:31'},
 conversa:['Para que tipo de pecado era a oferta pelo pecado? (Lv 4:2)','Onde era queimado o novilho do sacerdote? (Lv 4:12)','O que o culpado devia fazer antes de trazer a oferta? (Lv 5:5)'],
 read:'Leiam Levítico 4:27-35 e 1 João 1:7-9. Perguntem: por que até o pecado "sem querer" precisa de perdão?',
 estudo:{
  leitura:'Levítico 4:1 – 5:13; Salmo 32:1-5; 2 Coríntios 5:21; Hebreus 13:10-13; 1 João 1:7 – 2:2',
  interpretar:[
   {q:'Por que pecados "por erro" também precisavam de sacrifício?',
    ops:['Porque todo pecado ofende a santidade de Deus, mesmo sem intenção','Porque a lei não fazia diferença entre pecado leve e pecado grave','Porque o povo precisava sustentar os sacerdotes com mais ofertas'],
    com:'Quando uma alma pecar por erro... (Lv 4:2). O pecado não depende só da intenção; é transgressão da lei de Deus. Davi orou: livra-me dos erros que me são ocultos (Sl 19:12).', refs:'Lv 4:2,13-14; Sl 19:12; Rm 3:23'},
   {q:'O que a queima do animal fora do arraial aponta?',
    com:'Que o pecado é levado para longe da presença de Deus. Hebreus diz que, assim como os corpos dos animais eram queimados fora do arraial, Jesus padeceu fora da porta, para santificar o povo pelo seu próprio sangue (Hb 13:11-12).', refs:'Lv 4:11-12,21; Hb 13:11-13'},
   {q:'O que mostra a regra das aves e da farinha para os pobres?',
    ops:['Que nenhum pecador fica sem acesso ao perdão por ser pobre','Que Deus aceita qualquer coisa, mesmo o que não foi ordenado','Que os pobres não precisavam se arrepender como os ricos'],
    com:'Se não tivesse para uma cordeira, duas rolas; se nem isso, farinha (Lv 5:7,11). Deus abriu o caminho do perdão para todos. Em Cristo, a salvação é de graça (Is 55:1; Ef 2:8).', refs:'Lv 5:7-13; Is 55:1; Ef 2:8'}
  ],
  comparar:{t:'feito pecado por nós', passagens:[
    {ref:'Lv 4:29', t:'Porá a sua mão sobre a cabeça da expiação.'},
    {ref:'Is 53:6', t:'O Senhor fez cair sobre ele a iniquidade de nós todos.'},
    {ref:'2Co 5:21', t:'Àquele que não conheceu pecado, o fez pecado por nós.'}],
   q:'O que essas passagens mostram?',
   com:'O pecado era transferido ao animal, que morria. Isaías vê o Servo carregando a iniquidade de todos, e Paulo diz que Cristo foi feito pecado por nós.'},
  cristo:'A oferta pelo pecado levava a culpa do pecador e era queimada fora do arraial. Cristo, que não conheceu pecado, foi feito pecado por nós (2Co 5:21) e padeceu fora da porta (Hb 13:12). Por ele, o refrão de Levítico 4 se cumpre para nós: se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar (1Jo 1:9).',
  aplicar:['Que pecado "por erro" ou escondido você precisa confessar a Deus hoje?','Ninguém está acima da necessidade de perdão, nem os líderes. Ore por quem lidera você.']
 }});

/* ===================== Lv 5:14 – 6:7 ===================== */
CAPS.push({...ERA, id:'lv-05', title:'Levítico 5–6: a oferta pela culpa, restituir e acrescentar', ref:'Lv 5:14 – 6:7',
 scenes:[
  {place:'As coisas sagradas do Senhor', ref:'Lv 5:14-19', bg:'tabernaculo', cue:'luto', flags:{fogo:true, gente:[{...OFE, x:150},{...SAC, x:250}]},
   hot:[{n:'coisas-sagradas',x:200,y:240,label:'Um carneiro sem mancha'}], beats:[
    {who:'O Senhor', t:'Quando alguma pessoa cometer uma transgressão e pecar por erro nas coisas sagradas do Senhor, então, trará ao Senhor um carneiro sem mancha do rebanho.', ref:'Lv 5:15'},
    {nar:'Assim restituirá o que pecou nas coisas sagradas, e ainda de mais acrescentará o seu quinto, e o dará ao sacerdote.', ref:'Lv 5:16'},
    {game:'lacuna', w:'quinto', ops:['dobro','décimo']},
    {game:'texto', q:'Quanto o culpado devia acrescentar ao restituir?', ops:['A quinta parte','Nada','O dobro'], ref:'Lv 5:16', tip:'Vinte por cento a mais.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Negar ao seu próximo', ref:'Lv 6:1-5', bg:'tendas', cue:'sonho', flags:{ovelhas:true, gente:[{...OFE, x:150},{id:'proximo',nm:'Próximo',r:'laD',x:250}]},
   hot:[{n:'contra-o-senhor',x:300,y:240,label:'Contra o Senhor'}], beats:[
    {who:'O Senhor', t:'Quando alguma pessoa pecar, e transgredir contra o Senhor, e negar ao seu próximo o que se lhe deu em guarda, ou o que roubou, ou o que achou perdido e jurar falso;', ref:'Lv 6:2-3'},
    {game:'lacuna', w:'próximo', ops:['rei','sacerdote']},
    {nar:'O restituirá no seu cabedal e ainda sobre isso acrescentará o quinto; àquele de quem é o dará no dia de sua expiação.', ref:'Lv 6:5'},
    {game:'texto', q:'Contra quem era o pecado de enganar o próximo, segundo Levítico 6:2?', ops:['Contra o Senhor','Só contra o próximo','Contra ninguém, se não fosse descoberto'], ref:'Lv 6:2', tip:'Lesar o próximo é ofender a Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Primeiro o irmão, depois o altar', ref:'Lv 6:6-7', bg:'tabernaculo', cue:'alianca', flags:{fogo:true, gente:[{...OFE, x:150},{...SAC, x:250}]},
   hot:[{n:'primeiro-irmao',x:200,y:250,label:'No dia da sua expiação'}], beats:[
    {nar:'E a sua expiação trará ao Senhor: um carneiro sem mancha do rebanho, conforme a tua avaliação, para expiação da culpa, ao sacerdote.', ref:'Lv 6:6'},
    {nar:'E o sacerdote fará expiação por ela diante do Senhor, e será perdoada de qualquer de todas as coisas que fez, sendo culpada nelas.', ref:'Lv 6:7'},
    {game:'lacuna', w:'perdoada', ops:['presa','vendida']},
    {game:'ordem', prompt:'Ponha a oferta pela culpa em ordem.', items:['Reconhecer a culpa','Devolver o que foi tomado','Acrescentar a quinta parte','Trazer o carneiro sem mancha','O sacerdote faz expiação','Ser perdoado'], ref:'Lv 6:4-7', done:'O perdão não dispensava a reparação: quem lesou, devolve e acrescenta.'},
    {game:'classificar', prompt:'Quem recebia a restituição?', cats:['O santuário','O próximo'], ref:'Lv 5:16; 6:5', done:'Se o dano era nas coisas santas, a reparação ia ao sacerdote; se era ao próximo, ia ao dono. Em ambos os casos, mais um quinto.', items:[
      {t:'O que pecou nas coisas sagradas', c:'O santuário', ref:'Lv 5:16'},
      {t:'O depósito negado', c:'O próximo', ref:'Lv 6:2,5'},
      {t:'O que foi roubado', c:'O próximo', ref:'Lv 6:2,5'},
      {t:'O achado que foi escondido', c:'O próximo', ref:'Lv 6:3,5'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O restituirá no seu cabedal e ainda sobre isso acrescentará o quinto', ref:'Lv 6:5'}
  ]}
 ],
 notes:{
  'coisas-sagradas':{tipo:'teo', t:'Um carneiro sem mancha', p:['A oferta pela culpa (asham) tratava do pecado como dívida: algo foi tirado e precisa ser devolvido. Primeiro, o caso de quem lesou "as coisas sagradas do Senhor", como dízimos ou primícias (Lv 5:15). O culpado trazia um carneiro e restituía com mais um quinto (Lv 5:16).','Isaías usa a mesma palavra para o Servo: quando a sua alma se puser por expiação do pecado (asham), verá a sua posteridade (Is 53:10). Cristo é a nossa oferta pela culpa: pagou a dívida que não podíamos pagar.'], src:'Lv 5:14-19; 22:14; Is 53:10; Ml 3:8; Cl 2:13-14.'},
  'contra-o-senhor':{tipo:'teo', t:'Contra o Senhor', p:['Levítico 6 lista pecados contra o próximo: negar um depósito, roubar, oprimir, esconder um achado, jurar falso (Lv 6:2-3). E chama tudo isso de transgressão "contra o Senhor" (Lv 6:2). Matthew Henry observa que, embora todos os casos digam respeito ao próximo, são chamados transgressão contra o Senhor.','Davi, depois de pecar contra Urias e Bate-Seba, disse a Deus: contra ti, contra ti somente pequei (Sl 51:4). Todo pecado contra uma pessoa feita à imagem de Deus é também pecado contra Deus.'], src:'Lv 6:1-5; Sl 51:4; Mt 25:40; Matthew Henry, Comentário sobre Levítico 6.'},
  'primeiro-irmao':{tipo:'teo', t:'No dia da sua expiação', p:['A ordem importa: primeiro o culpado devolvia o que tirou, com um quinto a mais, ao dono, no mesmo dia; depois trazia o carneiro (Lv 6:5-6). Henry diz que quem quisesse escapar da vingança de Deus devia fazer ampla restituição, conforme o seu poder.','Jesus ensinou o mesmo: deixa ali diante do altar a tua oferta, e vai reconciliar-te primeiro com teu irmão (Mt 5:23-24). Zaqueu, ao encontrar Jesus, devolveu quatro vezes mais a quem tinha defraudado (Lc 19:8). O perdão de Deus não anula a responsabilidade de reparar.'], src:'Lv 6:4-7; Nm 5:5-8; Mt 5:23-24; Lc 19:8-10; Matthew Henry, Comentário sobre Levítico 6.'}
 },
 endTitle:'Restituir e acrescentar', endText:'A oferta pela culpa era para quem lesou as coisas sagradas do Senhor ou o próximo: negando um depósito, roubando, escondendo um achado ou jurando falso. Tudo isso era transgressão contra o Senhor. O culpado devolvia o que tomou, acrescentava a quinta parte e entregava ao dono no mesmo dia. Depois trazia um carneiro sem mancha, o sacerdote fazia expiação, e ele era perdoado.',
 events:[['Pecar nas coisas sagradas','Lv 5:15'],['Um carneiro sem mancha','Lv 5:15'],['Restituir e acrescentar o quinto','Lv 5:16'],['Negar ao próximo','Lv 6:2'],['Devolver no dia da expiação','Lv 6:5'],['Será perdoada','Lv 6:7']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Vai reconciliar-te primeiro com teu irmão e, depois, vem e apresenta a tua oferta.','Mt 5:24'],['Se nalguma coisa tenho defraudado alguém, o restituo quadruplicado.','Lc 19:8'],['Havendo riscado a cédula que era contra nós nas suas ordenanças.','Cl 2:14']]},
 promessa:{t:'Há perdão para o culpado que repara e se volta a Deus', ref:'Lv 6:7; Is 53:10'},
 versiculo:{v:'O restituirá no seu cabedal e ainda sobre isso acrescentará o quinto', ref:'Lv 6:5'},
 conversa:['Quanto o culpado devia acrescentar ao devolver? (Lv 5:16; 6:5)','Contra quem era o pecado de enganar o próximo? (Lv 6:2)','O que vinha primeiro: devolver ou oferecer o carneiro? (Lv 6:5-6)'],
 read:'Leiam Levítico 6:1-7 e Lucas 19:1-10. Perguntem: o que Zaqueu entendeu sobre restituir?',
 estudo:{
  leitura:'Levítico 5:14 – 6:7; Números 5:5-8; Isaías 53:10; Mateus 5:23-24; Lucas 19:1-10',
  interpretar:[
   {q:'Qual a diferença da oferta pela culpa para a oferta pelo pecado?',
    ops:['A oferta pela culpa tratava o pecado como dívida, exigindo restituição','A oferta pela culpa era só para sacerdotes, e a outra para o povo','A oferta pela culpa não levava sangue, só dinheiro e farinha'],
    com:'Na oferta pela culpa, além do sacrifício, havia reparação: devolver e acrescentar a quinta parte (Lv 5:16; 6:5). O pecado causou um prejuízo que precisava ser pago.', refs:'Lv 5:16; 6:4-5; Is 53:10'},
   {q:'Por que roubar o próximo era chamado "transgressão contra o Senhor"?',
    com:'Porque Deus é o dono de tudo e o defensor do próximo. Lesar alguém é desprezar o Deus que o criou e que deu a lei (Lv 6:2). Jesus disse: o que fizestes a um destes pequeninos, a mim o fizestes (Mt 25:40).', refs:'Lv 6:2; Sl 51:4; Mt 25:40'},
   {q:'O que o exemplo de Zaqueu tem a ver com Levítico 6?',
    ops:['Ele restituiu, como a lei mandava, e foi além','Ele comprou um carneiro e o ofereceu no templo','Ele disse que a lei já não valia para ele'],
    com:'Zaqueu disse: se nalguma coisa tenho defraudado alguém, o restituo quadruplicado (Lc 19:8). A graça de Jesus não o fez esquecer a reparação; fez com que reparasse com alegria e além do exigido.', refs:'Lv 6:5; Êx 22:1; Lc 19:8-10'}
  ],
  comparar:{t:'reconciliar e reparar', passagens:[
    {ref:'Lv 6:5', t:'Àquele de quem é o dará no dia de sua expiação.'},
    {ref:'Mt 5:24', t:'Vai reconciliar-te primeiro com teu irmão e, depois, vem e apresenta a tua oferta.'},
    {ref:'Lc 19:8', t:'O restituo quadruplicado.'}],
   q:'O que essas passagens mostram?',
   com:'O culto a Deus não pode ignorar o dano feito ao próximo. Reconciliar e reparar fazem parte do arrependimento verdadeiro.'},
  cristo:'A oferta pela culpa pagava uma dívida e reparava o dano. Isaías profetizou que o Servo daria a sua alma como oferta pela culpa (Is 53:10). Cristo pagou a nossa dívida diante de Deus e riscou a cédula que era contra nós (Cl 2:14). E a sua graça nos move a reparar o mal que fizemos aos outros, como Zaqueu (Lc 19:8).',
  aplicar:['Há algo que você tomou de alguém, dinheiro, tempo, reputação, que precisa devolver? Faça isso com "o quinto a mais".','Antes da próxima vez que for adorar, há alguém com quem você precisa se reconciliar?']
 }});

})();
