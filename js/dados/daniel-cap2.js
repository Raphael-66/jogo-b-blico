/* Daniel por blocos, lote 2: Dn 6 – 12. */
window.CAPS = window.CAPS || [];
(function(){
const EXILIO = {era:'exilio', eraName:'O exílio na Babilônia'}, RET = {era:'retorno', eraName:'O retorno e a espera'};
const DAN = {id:'daniel', nm:'Daniel', k:'old', r:'laC'};
const DARIO = {id:'dario', nm:'Dario', r:'laB'};

/* ===================== Dn 6 ===================== */
CAPS.push({...EXILIO, id:'dn-06', title:'Daniel 6: Daniel na cova dos leões', ref:'Dn 6',
 scenes:[
  {place:'Nenhuma culpa achamos', ref:'Dn 6:1-9', bg:'palacio', cue:'luto', flags:{gente:[{...DARIO, x:160},{id:'satrapa',nm:'Sátrapa',r:'laD',x:230}]},
   hot:[{n:'decreto',x:300,y:240,label:'Uma lei que não se revoga'}], beats:[
    {nar:'Então, os príncipes e os sátrapas procuravam achar ocasião contra Daniel; mas não podiam achar ocasião ou culpa alguma, porque ele era fiel. Disseram: Nunca acharemos ocasião alguma contra este Daniel, se não a procurarmos contra ele na lei do seu Deus.', ref:'Dn 6:4-5'},
    {game:'lacuna', w:'fiel', ops:['rico','forte']},
    {game:'texto', q:'Por que os inimigos não achavam culpa em Daniel?', ops:['Porque ele era fiel','Porque escondia tudo','Porque era amigo do rei'], ref:'Dn 6:4', tip:'Só na lei do seu Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Três vezes no dia', ref:'Dn 6:10-17', bg:'tendas', cue:'alianca', flags:{gente:[{...DAN, x:200}]},
   hot:[{n:'janelas',x:300,y:240,label:'As janelas abertas para Jerusalém'}], beats:[
    {nar:'Daniel, pois, quando soube que a escritura estava assinada, entrou em sua casa e, em cima, no seu quarto, onde havia janelas abertas da banda de Jerusalém, três vezes no dia se punha de joelhos, e orava, e dava graças, diante do seu Deus, como também antes costumava fazer.', ref:'Dn 6:10'},
    {game:'lacuna', w:'joelhos', ops:['pés','mãos']},
    {game:'texto', q:'O que Daniel fez depois do decreto?', ops:['Continuou orando três vezes ao dia como antes','Parou de orar','Orou escondido no porão'], ref:'Dn 6:10', tip:'Como antes costumava fazer.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O meu Deus enviou o seu anjo', ref:'Dn 6:18-28', bg:'caverna', cue:'alianca', flags:{gloria:true, gente:[{...DAN, x:170},{...DARIO, x:240}]},
   hot:[{n:'leoes',x:300,y:240,label:'Fechou a boca dos leões'}], beats:[
    {nar:'O rei se levantou de madrugada e foi com pressa à cova dos leões. E, chegando-se à cova, chamou por Daniel com voz triste: Daniel, servo do Deus vivo! Dar-se-ia o caso que o teu Deus te tenha podido livrar dos leões?', ref:'Dn 6:19-20'},
    {who:'Daniel', t:'O meu Deus enviou o seu anjo e fechou a boca dos leões, para que não me fizessem dano, porque foi achada em mim inocência diante dele.', ref:'Dn 6:22'},
    {game:'lacuna', w:'anjo', ops:['soldado','rei']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Não acharam culpa em Daniel','O decreto de trinta dias','Daniel ora de joelhos três vezes ao dia','Lançado na cova dos leões','O rei corre de madrugada à cova','O meu Deus fechou a boca dos leões'], ref:'Dn 6', done:'Já idoso, Daniel não mudou o seu costume de orar, mesmo sob pena de morte. Foi lançado aos leões, e Deus fechou a boca deles. O rei Dario mandou que todos temessem o Deus vivo de Daniel.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O meu Deus enviou o seu anjo e fechou a boca dos leões', ref:'Dn 6:22'}
  ]}
 ],
 notes:{
  decreto:{tipo:'hist', t:'Uma lei que não se revoga', p:['Sob Dario, o medo, Daniel, já com mais de 80 anos, era um dos três administradores principais do reino, e o rei pensava em pô-lo acima de todos (Dn 6:1-3). Os outros, com inveja, procuraram uma falha e não acharam (Dn 6:4).','Então convenceram o rei a assinar um decreto: por trinta dias ninguém poderia orar a nenhum deus ou homem, senão ao rei (Dn 6:7). As leis dos medos e persas não podiam ser revogadas (Dn 6:8; Et 1:19).'], src:'Et 1:19; 8:8; Dn 6:1-9; 1Pe 2:12.'},
  janelas:{tipo:'teo', t:'As janelas abertas para Jerusalém', p:['Daniel sabia do decreto e foi para casa orar, como sempre: de joelhos, três vezes ao dia, com as janelas abertas na direção de Jerusalém (Dn 6:10). Salomão tinha pedido que Deus ouvisse quem orasse voltado para o templo, até no exílio (1Rs 8:46-49).','Ele não fez propaganda nem se escondeu; simplesmente manteve o costume. A oração era o seu hábito, não uma reação de emergência (Sl 55:17).'], src:'1Rs 8:46-50; Sl 55:17; Dn 6:10-13; At 4:19-20; 1Ts 5:17.'},
  leoes:{tipo:'teo', t:'Fechou a boca dos leões', p:['O rei passou a noite sem dormir e, de madrugada, correu à cova chamando: Daniel, servo do Deus vivo! (Dn 6:18-20). Daniel respondeu: o meu Deus enviou o seu anjo e fechou a boca dos leões (Dn 6:22).','Hebreus lembra os que pela fé fecharam a boca dos leões (Hb 11:33). Dario escreveu a todos os povos: tremam diante do Deus de Daniel, porque ele é o Deus vivo, e o seu reino não será destruído (Dn 6:25-27).'], src:'Sl 34:7; Dn 6:18-28; 2Tm 4:17; Hb 11:33.'}
 },
 endTitle:'Na cova dos leões', endText:'O rei Dario colocou Daniel como um dos três principais administradores do reino e pensava em colocá-lo acima de todos. Os outros, com inveja, procuraram uma falha nele e não acharam, porque ele era fiel. Disseram: só encontraremos algo contra ele na lei do seu Deus. Então convenceram o rei a assinar uma lei: por trinta dias, ninguém podia orar a nenhum deus ou homem, só ao rei; quem desobedecesse seria jogado na cova dos leões. Quando Daniel soube, foi para casa e, com as janelas abertas para Jerusalém, ajoelhou-se três vezes ao dia, orou e deu graças a Deus, como sempre fazia. Ele foi denunciado e jogado na cova dos leões. O rei não dormiu e, de madrugada, correu até a cova e gritou: Daniel, servo do Deus vivo, o seu Deus pôde livrá-lo? Daniel respondeu: o meu Deus enviou o seu anjo e fechou a boca dos leões.',
 events:[['Nenhuma culpa achada','Dn 6:4'],['O decreto de trinta dias','Dn 6:7'],['Janelas abertas para Jerusalém','Dn 6:10'],['Lançado na cova','Dn 6:16'],['O rei de madrugada','Dn 6:19'],['A boca dos leões fechada','Dn 6:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Pela fé... fecharam as bocas dos leões.','Hb 11:33'],['Fui livre da boca do leão.','2Tm 4:17'],['Orai sem cessar.','1Ts 5:17']]},
 promessa:{t:'Deus livra os seus servos fiéis', ref:'Dn 6:22'},
 versiculo:{v:'O meu Deus enviou o seu anjo e fechou a boca dos leões', ref:'Dn 6:22'},
 conversa:['Por que os inimigos não achavam culpa em Daniel? (Dn 6:4)','O que Daniel fez depois do decreto? (Dn 6:10)','Quem fechou a boca dos leões? (Dn 6:22)'],
 read:'Leiam Daniel 6:10-23 e 1 Tessalonicenses 5:16-18. Perguntem: a oração é um hábito na minha vida ou só um socorro de emergência?',
 estudo:{
  leitura:'1 Reis 8:46-50; Salmo 55:16-17; Daniel 6; Atos 4:18-20; 2 Timóteo 4:16-18; Hebreus 11:32-34',
  interpretar:[
   {q:'Por que os inimigos usaram a lei de Deus contra Daniel?',
    ops:['Porque não acharam nenhuma outra falha nele','Porque Daniel tinha deixado de guardar a lei','Porque o rei queria conhecer melhor aquela lei'],
    com:'Nunca acharemos ocasião alguma contra este Daniel, se não a procurarmos contra ele na lei do seu Deus (Dn 6:5).', refs:'Dn 6:4-5'},
   {q:'O que a atitude de Daniel diante do decreto ensina?',
    com:'Que ele manteve o seu costume de orar com fidelidade, sem se esconder nem provocar, confiando em Deus (Dn 6:10).', refs:'Dn 6:10'},
   {q:'Como Daniel explicou o livramento?',
    ops:['Deus enviou o seu anjo e fechou a boca dos leões','Os leões já tinham comido e estavam dormindo','Ele acendeu um fogo e os leões ficaram longe'],
    com:'O meu Deus enviou o seu anjo e fechou a boca dos leões (Dn 6:22).', refs:'Dn 6:19-23'}
  ],
  comparar:{t:'livres dos leões', passagens:[
    {ref:'Dn 6:22', t:'O meu Deus... fechou a boca dos leões.'},
    {ref:'2Tm 4:17', t:'Fui livre da boca do leão.'},
    {ref:'1Pe 5:8-9', t:'O diabo... anda em derredor, bramando como leão... ao qual resisti firmes na fé.'}],
   q:'O que essas passagens mostram?',
   com:'Deus livra os seus dos "leões", e a fé firme resiste ao inimigo.'},
  cristo:'Daniel, inocente, foi lançado na cova, que foi selada com uma pedra, e saiu vivo de manhã. Jesus, inocente, foi posto num sepulcro selado com uma pedra (Mt 27:66), e na madrugada do terceiro dia ressuscitou. Daniel foi livrado da morte; Jesus venceu a morte. E, como Daniel, ele orava ao Pai com constância, até na noite da traição.',
  aplicar:['Escolha horários fixos para orar esta semana, como Daniel.','Viva de modo que ninguém ache culpa em você, a não ser a sua fé.']
 }});

/* ===================== Dn 7 ===================== */
CAPS.push({...EXILIO, id:'dn-07', title:'Daniel 7: os quatro animais e o Filho do Homem', ref:'Dn 7',
 scenes:[
  {place:'Quatro animais do mar', ref:'Dn 7:1-8', bg:'mar', cue:'sonho', flags:{noite:true, gente:[{...DAN, x:200}]},
   hot:[{n:'animais',x:300,y:240,label:'Os reinos como feras'}], beats:[
    {nar:'No primeiro ano de Belsazar, Daniel teve um sonho e visões. Eis que os quatro ventos do céu agitavam o mar grande. E quatro animais grandes, diferentes uns dos outros, subiam do mar.', ref:'Dn 7:1-3'},
    {game:'lacuna', w:'mar', ops:['monte','céu']},
    {nar:'O primeiro era como leão e tinha asas de águia; o segundo, semelhante a um urso; o terceiro, semelhante a um leopardo; e o quarto animal, terrível e espantoso, muito forte, tinha dentes grandes de ferro.', ref:'Dn 7:4-7'},
    {game:'texto', q:'O que Daniel viu subir do mar?', ops:['Quatro animais grandes e diferentes','Quatro navios','Quatro anjos'], ref:'Dn 7:3', tip:'Reinos com cara de fera.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Tronos foram postos', ref:'Dn 7:9-12', bg:'ceu', cue:'sonho', flags:{gloria:true},
   hot:[{n:'anciao',x:300,y:240,label:'O tribunal do céu'}], beats:[
    {nar:'Eu continuei olhando, até que foram postos uns tronos, e um Ancião de Dias se assentou; o seu trono, chamas de fogo. Um rio de fogo manava e saía de diante dele; milhares de milhares o serviam. Assentou-se o juízo, e abriram-se os livros.', ref:'Dn 7:9-10'},
    {game:'lacuna', w:'livros', ops:['portas','mares']},
    {game:'texto', q:'O que aconteceu no tribunal do céu?', ops:['Assentou-se o juízo e os livros foram abertos','Houve uma festa','Os animais venceram'], ref:'Dn 7:10', tip:'Deus julga os reinos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como o Filho do Homem', ref:'Dn 7:13-28', bg:'ceu', cue:'alianca', flags:{gloria:true},
   hot:[{n:'filhohomem2',x:300,y:240,label:'Com as nuvens do céu'}], beats:[
    {nar:'Eu estava olhando nas minhas visões da noite, e eis que vinha nas nuvens do céu um como o Filho do Homem. E foi-lhe dado o domínio, e a honra, e o reino, para que todos os povos, nações e línguas o servissem; o seu domínio é um domínio eterno, que não passará.', ref:'Dn 7:13-14'},
    {game:'lacuna', w:'nuvens', ops:['águas','montes']},
    {nar:'Mas os santos do Altíssimo receberão o reino e possuirão o reino para todo o sempre e de eternidade em eternidade.', ref:'Dn 7:18'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Os quatro ventos agitam o mar','Quatro animais sobem do mar','Tronos são postos','Abrem-se os livros','Um como o Filho do Homem vem nas nuvens','Os santos recebem o reino para sempre'], ref:'Dn 7', done:'Os reinos do mundo são como feras que sobem do mar agitado. Mas no céu há um tribunal, e Deus dá o reino eterno a "um como o Filho do Homem" que vem nas nuvens, e os santos reinam com ele.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O seu domínio é um domínio eterno, que não passará', ref:'Dn 7:14'}
  ]}
 ],
 notes:{
  animais:{tipo:'hist', t:'Os reinos como feras', p:['No primeiro ano de Belsazar (cerca de 553 a.C.), Daniel viu o mar agitado e quatro animais: um leão com asas de águia, um urso, um leopardo com quatro asas e quatro cabeças, e um quarto animal terrível com dentes de ferro e dez chifres (Dn 7:1-8).','É a mesma sequência da estátua de Dn 2, agora vista como feras. Tradicionalmente: Babilônia, Média-Pérsia, Grécia e Roma (Dn 7:17). Os reinos humanos, vistos do céu, são bestiais e violentos.'], src:'Dn 2:31-45; 7:1-8,17-27; Ap 13:1-2.'},
  anciao:{tipo:'teo', t:'O tribunal do céu', p:['De repente a cena muda: tronos são postos e o Ancião de Dias se assenta para julgar, com vestes brancas, um trono de chamas e milhares o servindo; os livros são abertos (Dn 7:9-10). Daniel descreve a cena com imagens de luz e fogo, sem desenhar Deus.','O quarto animal é morto, e os outros perdem o domínio (Dn 7:11-12). Por mais que as feras rujam, quem governa a história está no trono.'], src:'Sl 90:2; Dn 7:9-12; Ap 4:2-5; 20:11-12.'},
  filhohomem2:{tipo:'teo', t:'Com as nuvens do céu', p:['Então vem com as nuvens do céu "um como filho de homem", que se aproxima do Ancião de Dias e recebe domínio, glória e um reino eterno, servido por todos os povos (Dn 7:13-14). Diferente das feras do mar, ele é humano e vem do céu.','"Filho do Homem" foi o título que Jesus mais usou para si. Diante do sumo sacerdote, ele disse: vereis o Filho do Homem... vindo sobre as nuvens do céu (Mt 26:64). Os santos participam do seu reino (Dn 7:18,27).'], src:'Dn 7:13-14,18,27; Mt 24:30; 26:63-64; At 7:56; Ap 1:7,13.'}
 },
 endTitle:'O Filho do Homem', endText:'No primeiro ano de Belsazar, Daniel teve uma visão à noite. Os quatro ventos do céu agitavam o grande mar, e quatro animais enormes saíram do mar: o primeiro era como um leão com asas de águia; o segundo, como um urso; o terceiro, como um leopardo; e o quarto era terrível e muito forte, com dentes de ferro. Enquanto Daniel olhava, tronos foram colocados, e o Ancião de Dias se assentou; o seu trono era como chamas de fogo, e milhares o serviam. O tribunal começou, e os livros foram abertos. Então, nas visões da noite, Daniel viu alguém como um filho de homem vindo com as nuvens do céu. Ele recebeu autoridade, glória e o reino, e todos os povos, nações e línguas o serviram. O seu domínio é eterno e não passará, e o seu reino nunca será destruído. E os santos do Altíssimo receberão o reino para sempre.',
 events:[['O mar agitado','Dn 7:2'],['Quatro animais','Dn 7:3'],['O Ancião de Dias','Dn 7:9'],['Os livros abertos','Dn 7:10'],['Um como o Filho do Homem','Dn 7:13'],['O reino aos santos','Dn 7:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Vereis em breve o Filho do Homem assentado à direita do Todo-poderoso e vindo sobre as nuvens do céu.','Mt 26:64'],['Eis que vem com as nuvens, e todo olho o verá.','Ap 1:7'],['É-me dado todo o poder no céu e na terra.','Mt 28:18']]},
 promessa:{t:'O reino do Filho do Homem é eterno', ref:'Dn 7:14'},
 versiculo:{v:'O seu domínio é um domínio eterno, que não passará', ref:'Dn 7:14'},
 conversa:['O que subiu do mar? (Dn 7:3)','O que aconteceu no tribunal do céu? (Dn 7:10)','Quem veio com as nuvens do céu? (Dn 7:13)'],
 read:'Leiam Daniel 7:13-14 e Mateus 26:63-64. Perguntem: por que Jesus usou o título "Filho do Homem"?',
 estudo:{
  leitura:'Daniel 2:31-45; 7; Mateus 24:29-31; 26:57-66; Atos 7:54-56; Apocalipse 1:7,12-18',
  interpretar:[
   {q:'O que os quatro animais representam?',
    ops:['Quatro reinos humanos','Quatro profetas de Israel','Quatro anjos maus'],
    com:'Estes grandes animais, que são quatro, são quatro reis, que se levantarão da terra (Dn 7:17).', refs:'Dn 7:17'},
   {q:'O que o tribunal do Ancião de Dias mostra?',
    com:'Que, acima dos reinos violentos, Deus está no trono e julga a história (Dn 7:9-12).', refs:'Dn 7:9-12'},
   {q:'Quem é "um como o Filho do Homem"?',
    ops:['Jesus, que usou esse título para si','Daniel, que recebeu esse título do anjo','Ciro, que libertou o povo do exílio'],
    com:'Vereis o Filho do Homem... vindo sobre as nuvens do céu (Mt 26:64).', refs:'Dn 7:13-14; Mt 26:64'}
  ],
  comparar:{t:'vindo nas nuvens', passagens:[
    {ref:'Dn 7:13', t:'Vinha nas nuvens do céu um como o Filho do Homem.'},
    {ref:'Mt 26:64', t:'Vereis o Filho do Homem... vindo sobre as nuvens do céu.'},
    {ref:'Ap 1:7', t:'Eis que vem com as nuvens, e todo olho o verá.'}],
   q:'O que essas passagens mostram?',
   com:'O Filho do Homem de Daniel é Jesus, que voltará com as nuvens para reinar.'},
  cristo:'Daniel viu, depois das feras, alguém como um Filho do Homem receber um reino eterno. Jesus se chamava "Filho do Homem" e, diante do sinédrio, citou Daniel 7:13 sobre si mesmo; por isso foi acusado de blasfêmia (Mt 26:64-65). Depois da ressurreição ele disse: toda autoridade me foi dada (Mt 28:18), e voltará com as nuvens (Ap 1:7).',
  aplicar:['Quando as notícias do mundo assustarem, lembre que há um trono no céu.','Adore Jesus como o Filho do Homem que reina para sempre.']
 }});

/* ===================== Dn 8 ===================== */
CAPS.push({...EXILIO, id:'dn-08', title:'Daniel 8: o carneiro e o bode', ref:'Dn 8',
 scenes:[
  {place:'Junto ao rio Ulai', ref:'Dn 8:1-8', bg:'jordao', cue:'sonho', flags:{gente:[{...DAN, x:200}]},
   hot:[{n:'carneiro',x:300,y:240,label:'Dois chifres e um chifre notável'}], beats:[
    {nar:'Levantei os meus olhos e vi, e eis que um carneiro estava diante do rio, o qual tinha dois chifres. E eis que um bode vinha do ocidente sobre toda a terra, sem tocar no chão; e aquele bode tinha um chifre notável entre os olhos.', ref:'Dn 8:3,5'},
    {game:'lacuna', w:'bode', ops:['leão','cordeiro']},
    {game:'texto', q:'Quem venceu a luta da visão?', ops:['O bode venceu o carneiro','O carneiro venceu o bode','Ninguém'], ref:'Dn 8:7', tip:'Rápido, sem tocar o chão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O chifre pequeno', ref:'Dn 8:9-14', bg:'templo', cue:'luto', flags:{gente:[{...DAN, x:200}]},
   hot:[{n:'chifre',x:300,y:240,label:'O santuário profanado'}], beats:[
    {nar:'E de um deles saiu um chifre muito pequeno, o qual cresceu muito. E se engrandeceu até o príncipe do exército; e por ele foi tirado o contínuo sacrifício, e o lugar do seu santuário foi lançado por terra.', ref:'Dn 8:9,11'},
    {game:'lacuna', w:'santuário', ops:['mercado','castelo']},
    {nar:'Até duas mil e trezentas tardes e manhãs; e o santuário será purificado.', ref:'Dn 8:14'},
    {game:'texto', q:'O que o chifre pequeno fez?', ops:['Tirou o sacrifício contínuo e derrubou o santuário','Reconstruiu o templo','Protegeu Israel'], ref:'Dn 8:11', tip:'Mas haveria limite.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Gabriel explica', ref:'Dn 8:15-27', bg:'ceu', cue:'alianca', flags:{gloria:true, gente:[{...DAN, x:200}]},
   hot:[{n:'gabriel',x:300,y:240,label:'Média, Pérsia e Grécia'}], beats:[
    {nar:'Aquele carneiro que viste com dois chifres são os reis da Média e da Pérsia. Mas o bode peludo é o rei da Grécia. E será quebrado sem esforço de mão.', ref:'Dn 8:20-21,25'},
    {game:'lacuna', w:'Grécia', ops:['Babilônia','Egito']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['O carneiro de dois chifres junto ao rio','O bode vem do ocidente','O bode quebra o carneiro','O chifre grande é quebrado','Um chifre pequeno profana o santuário','Será quebrado sem mão humana'], ref:'Dn 8', done:'Deus mostrou a Daniel, com séculos de antecedência, a Pérsia, a Grécia e um rei cruel que profanaria o templo. Mas esse rei teria tempo contado e seria quebrado sem mão humana.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Será quebrado sem esforço de mão', ref:'Dn 8:25'}
  ]}
 ],
 notes:{
  carneiro:{tipo:'hist', t:'Dois chifres e um chifre notável', p:['No terceiro ano de Belsazar, Daniel se viu em Susã, junto ao rio Ulai (Dn 8:1-2). Um carneiro com dois chifres, um maior que o outro, avançava para todos os lados (Dn 8:3-4). O anjo explicou: são os reis da Média e da Pérsia, sendo a Pérsia o maior (Dn 8:20).','Um bode veio do ocidente tão rápido que não tocava o chão, com um chifre notável, e destruiu o carneiro (Dn 8:5-7). É a Grécia, e o chifre é Alexandre, o Grande, que conquistou o Império Persa em poucos anos (334–331 a.C.) (Dn 8:21).'], src:'Dn 8:1-8,20-22; 11:2-4.'},
  chifre:{tipo:'hist', t:'O santuário profanado', p:['O chifre grande se quebrou no auge (Alexandre morreu jovem em 323 a.C.), e o reino se dividiu em quatro (Dn 8:8,22). De um deles saiu um chifre pequeno que cresceu e atacou "a terra formosa" (Dn 8:9).','Muitos identificam esse chifre com Antíoco IV Epífanes, que em 167 a.C. suspendeu os sacrifícios e profanou o templo de Jerusalém. O templo foi purificado em 164 a.C. pelos macabeus (festa da Dedicação, Jo 10:22). O tempo do mal foi contado: 2.300 tardes e manhãs (Dn 8:14).'], src:'Dn 8:9-14,23-25; 11:21-35; Jo 10:22.'},
  gabriel:{tipo:'teo', t:'Média, Pérsia e Grécia', p:['Pela primeira vez na Bíblia aparece o nome do anjo Gabriel, que explica a visão a Daniel (Dn 8:16). Séculos depois, ele anunciaria a Zacarias e a Maria o nascimento de João e de Jesus (Lc 1:19,26).','O rei cruel se levantaria contra o Príncipe dos príncipes, mas seria quebrado sem mão humana (Dn 8:25). Deus governa até os detalhes da história; nenhum tirano dura além do tempo que ele permite. Daniel ficou abatido por dias (Dn 8:27).'], src:'Dn 8:15-27; 9:21; Lc 1:19,26-27.'}
 },
 endTitle:'O carneiro e o bode', endText:'No terceiro ano de Belsazar, Daniel teve uma visão junto ao rio Ulai. Ele viu um carneiro com dois chifres, que avançava para todos os lados, e ninguém conseguia resistir. Então veio do ocidente um bode tão rápido que não tocava o chão, com um chifre enorme entre os olhos; ele atacou o carneiro, quebrou os seus dois chifres e o derrubou. O bode ficou muito forte, mas o seu grande chifre se quebrou, e no lugar dele nasceram quatro. De um deles saiu um chifre pequeno que cresceu muito, se levantou contra o Príncipe do exército, acabou com o sacrifício diário e derrubou o santuário. Ouvi que isso duraria duas mil e trezentas tardes e manhãs, e depois o santuário seria purificado. O anjo Gabriel explicou: o carneiro são os reis da Média e da Pérsia; o bode é o rei da Grécia; e aquele rei cruel será destruído, mas não por mão humana.',
 events:[['Junto ao rio Ulai','Dn 8:2'],['O carneiro de dois chifres','Dn 8:3'],['O bode do ocidente','Dn 8:5'],['O chifre pequeno','Dn 8:9'],['O santuário purificado','Dn 8:14'],['Gabriel explica','Dn 8:16']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu sou Gabriel, que assisto diante de Deus.','Lc 1:19'],['E era em Jerusalém a festa da Dedicação, e era inverno.','Jo 10:22'],['O Senhor desfará pelo assopro da sua boca e aniquilará pelo esplendor da sua vinda.','2Ts 2:8']]},
 promessa:{t:'Os tiranos têm tempo contado e caem sem mão humana', ref:'Dn 8:25'},
 versiculo:{v:'Será quebrado sem esforço de mão', ref:'Dn 8:25'},
 conversa:['Quem eram o carneiro e o bode? (Dn 8:20-21)','O que o chifre pequeno fez? (Dn 8:11)','Qual anjo explicou a visão? (Dn 8:16)'],
 read:'Leiam Daniel 8:20-25 e 2 Tessalonicenses 2:8. Perguntem: o que significa que Deus governa até os impérios?',
 estudo:{
  leitura:'Daniel 8; 11:2-4; Lucas 1:11-20,26-33; João 10:22-23; 2 Tessalonicenses 2:3-8',
  interpretar:[
   {q:'Quem representam o carneiro e o bode?',
    ops:['A Média-Pérsia e a Grécia','O Egito e a Assíria','A Babilônia e o reino de Judá'],
    com:'Aquele carneiro... são os reis da Média e da Pérsia. Mas o bode peludo é o rei da Grécia (Dn 8:20-21).', refs:'Dn 8:20-22'},
   {q:'O que o chifre pequeno fez contra o povo de Deus?',
    com:'Engrandeceu-se contra o Príncipe do exército, tirou o sacrifício contínuo e profanou o santuário (Dn 8:9-12).', refs:'Dn 8:9-14,23-25'},
   {q:'Como esse rei cruel seria derrotado?',
    ops:['Seria quebrado sem mão humana, por Deus','Seria vencido por Daniel e seus amigos','Seria preso pelo rei da Pérsia'],
    com:'Será quebrado sem esforço de mão (Dn 8:25).', refs:'Dn 8:25'}
  ],
  comparar:{t:'quebrado sem mãos', passagens:[
    {ref:'Dn 2:34', t:'Uma pedra foi cortada, sem mão.'},
    {ref:'Dn 8:25', t:'Será quebrado sem esforço de mão.'},
    {ref:'2Ts 2:8', t:'O Senhor desfará pelo assopro da sua boca.'}],
   q:'O que essas passagens mostram?',
   com:'Deus mesmo derruba os poderes que se levantam contra ele, sem precisar de força humana.'},
  cristo:'Daniel viu impérios sucedendo-se e um tirano que profanaria o templo, mas que seria quebrado sem mão humana. O anjo Gabriel, que explicou essa visão, mais tarde anunciou a Maria o nascimento de Jesus (Lc 1:26-33). Jesus andou no templo na festa da Dedicação (Jo 10:22), que lembrava a purificação depois do tirano, e ele mesmo é o verdadeiro templo. No fim, o Senhor destruirá o iníquo com o sopro da sua boca (2Ts 2:8).',
  aplicar:['Ore pelos governantes, lembrando que Deus está acima deles.','Agradeça porque nenhum mal dura além do tempo que Deus permite.']
 }});

/* ===================== Dn 9 ===================== */
CAPS.push({...EXILIO, id:'dn-09', title:'Daniel 9: as setenta semanas', ref:'Dn 9',
 scenes:[
  {place:'Nos livros, o número dos anos', ref:'Dn 9:1-3', bg:'tendas', cue:'alianca', flags:{gente:[{...DAN, x:200}]},
   hot:[{n:'jeremias3',x:300,y:240,label:'Daniel lê Jeremias'}], beats:[
    {nar:'No primeiro ano de Dario, eu, Daniel, entendi pelos livros que o número dos anos, de que falara o Senhor ao profeta Jeremias, em que haviam de cumprir-se as desolações de Jerusalém, era de setenta anos. E dirigi o meu rosto ao Senhor Deus, para o buscar com oração, e rogos, e jejum.', ref:'Dn 9:1-3'},
    {game:'lacuna', w:'Jeremias', ops:['Isaías','Moisés']},
    {game:'texto', q:'O que Daniel fez ao ler a profecia dos setenta anos?', ops:['Buscou a Deus com oração, jejum e confissão','Esperou sem fazer nada','Foi embora para Jerusalém sozinho'], ref:'Dn 9:3', tip:'A promessa levou à oração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pecamos', ref:'Dn 9:4-19', bg:'luto', cue:'luto', flags:{gente:[{...DAN, x:200, ex:'chora'}]},
   hot:[{n:'confissao2',x:300,y:240,label:'Não por nossas justiças'}], beats:[
    {who:'Daniel', t:'Pecamos, e cometemos iniquidades, e procedemos impiamente. Porque não lançamos as nossas súplicas perante a tua face fiados em nossas justiças, mas em tuas muitas misericórdias.', ref:'Dn 9:5,18'},
    {game:'lacuna', w:'misericórdias', ops:['vitórias','riquezas']},
    {nar:'Ó Senhor, ouve; ó Senhor, perdoa; ó Senhor, atende-nos e opera sem tardar; por amor de ti mesmo, ó Deus meu.', ref:'Dn 9:19'},
    {game:'texto', q:'Em que Daniel se apoiava ao orar?', ops:['Nas muitas misericórdias de Deus','Na própria justiça','Nos méritos do povo'], ref:'Dn 9:18', tip:'Não fiados em nossas justiças.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Setenta semanas', ref:'Dn 9:20-27', bg:'ceu', cue:'sonho', flags:{gloria:true, gente:[{...DAN, x:200}]},
   hot:[{n:'semanas',x:300,y:240,label:'O Ungido cortado'}], beats:[
    {nar:'Estando eu ainda falando na oração, o varão Gabriel veio voando rapidamente e disse: Setenta semanas estão determinadas sobre o teu povo, para cessar a transgressão, e para dar fim aos pecados, e para expiar a iniquidade, e trazer a justiça eterna.', ref:'Dn 9:21,24'},
    {game:'lacuna', w:'semanas', ops:['cidades','muralhas']},
    {nar:'E, depois das sessenta e duas semanas, será tirado o Messias e não será mais.', ref:'Dn 9:26'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Daniel lê nos livros de Jeremias','Setenta anos de desolação','Busca a Deus com oração e jejum','Pecamos; confiamos nas tuas misericórdias','Gabriel vem enquanto ele ora','Setenta semanas para trazer a justiça eterna'], ref:'Dn 9', done:'Daniel leu Jeremias, entendeu que os setenta anos estavam acabando e orou confessando os pecados do povo. Deus respondeu com uma visão maior: setenta semanas até que viesse o Ungido, que seria cortado, para expiar a iniquidade e trazer a justiça eterna.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ó Senhor, ouve; ó Senhor, perdoa; ó Senhor, atende-nos', ref:'Dn 9:19'}
  ]}
 ],
 notes:{
  jeremias3:{tipo:'hist', t:'Daniel lê Jeremias', p:['Em 539 a.C., no primeiro ano de Dario, logo após a queda da Babilônia, Daniel estava lendo Jeremias e percebeu que os setenta anos de desolação estavam terminando (Dn 9:1-2; Jr 25:11-12; 29:10).','Ele não ficou parado esperando: a promessa o levou à oração, com jejum, pano de saco e cinza (Dn 9:3). Daniel lia a Escritura como palavra de Deus que se cumpre.'], src:'Jr 25:11-12; 29:10-14; 2Cr 36:21-22; Dn 9:1-3.'},
  confissao2:{tipo:'teo', t:'Não por nossas justiças', p:['A oração de Daniel é uma das maiores confissões da Bíblia. Ele, que era fiel, diz "nós pecamos" e se inclui com o povo (Dn 9:5-15). Reconhece que Deus é justo e que eles são culpados (Dn 9:7).','Ele não pede com base nos méritos do povo, mas nas muitas misericórdias de Deus e por amor do seu nome (Dn 9:18-19). Neemias e Esdras oraram de forma parecida (Ed 9; Ne 9).'], src:'Ed 9:5-15; Ne 1:4-11; 9:6-37; Dn 9:4-19; 1Jo 1:9.'},
  semanas:{tipo:'teo', t:'O Ungido cortado', p:['Ainda durante a oração, Gabriel chegou com uma revelação: setenta "semanas" (setenta setes) estavam determinadas para acabar com a transgressão, expiar a iniquidade, trazer justiça eterna e ungir o Santo dos santos (Dn 9:21-24).','Depois de um período a partir da ordem de reconstruir Jerusalém, viria um Ungido (Messias), que seria "cortado" e não teria nada (Dn 9:25-26). Os detalhes das contas são debatidos, mas a mensagem é clara: Deus marcou o tempo do Messias que seria morto para expiar o pecado.'], src:'Dn 9:20-27; Is 53:8; Gl 4:4; Hb 9:26; 10:11-14.'}
 },
 endTitle:'As setenta semanas', endText:'No primeiro ano de Dario, Daniel leu nos livros do profeta Jeremias que a desolação de Jerusalém duraria setenta anos. Então ele se voltou para o Senhor em oração, com jejum, pano de saco e cinza, e confessou: Senhor, Deus grande e temível, que guardas a aliança, nós pecamos, fizemos o mal, fomos rebeldes e não ouvimos os teus profetas. A ti pertence a justiça, e a nós, a vergonha. Não te pedimos por causa da nossa justiça, mas por causa da tua grande misericórdia. Senhor, ouve! Senhor, perdoa! Senhor, atende e age, por amor de ti mesmo. Enquanto ele ainda orava, o anjo Gabriel veio voando e disse: setenta semanas estão determinadas para o seu povo, para acabar com a rebelião, pôr fim ao pecado, fazer expiação pela culpa e trazer justiça eterna. Depois de um tempo, o Ungido será morto e nada terá.',
 events:[['Daniel lê Jeremias','Dn 9:2'],['Setenta anos','Dn 9:2'],['Oração e jejum','Dn 9:3'],['Pecamos','Dn 9:5'],['Pelas tuas misericórdias','Dn 9:18'],['Setenta semanas','Dn 9:24']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Vindo, porém, a plenitude dos tempos, Deus enviou seu Filho.','Gl 4:4'],['Uma vez, na consumação dos séculos, se manifestou para aniquilar o pecado pelo sacrifício de si mesmo.','Hb 9:26'],['Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar.','1Jo 1:9']]},
 promessa:{t:'Deus marcou o tempo de trazer a justiça eterna', ref:'Dn 9:24'},
 versiculo:{v:'Ó Senhor, ouve; ó Senhor, perdoa; ó Senhor, atende-nos', ref:'Dn 9:19'},
 conversa:['O que Daniel leu nos livros? (Dn 9:2)','Em que ele confiava ao orar? (Dn 9:18)','O que aconteceria com o Ungido? (Dn 9:26)'],
 read:'Leiam Daniel 9:3-5,17-19 e 1 João 1:8-9. Perguntem: como a oração de Daniel pode ensinar a minha oração?',
 estudo:{
  leitura:'Jeremias 29:10-14; Daniel 9; Neemias 1:4-11; Isaías 53:7-8; Gálatas 4:4-5; Hebreus 9:24-28',
  interpretar:[
   {q:'O que levou Daniel a orar?',
    ops:['A leitura da promessa dos setenta anos em Jeremias','A notícia de que Jerusalém tinha sido reconstruída','Uma ordem do rei para que todos orassem a ele'],
    com:'Entendi pelos livros que o número dos anos... era de setenta anos. E dirigi o meu rosto ao Senhor (Dn 9:2-3).', refs:'Dn 9:1-3'},
   {q:'Por que a oração de Daniel é um modelo de confissão?',
    com:'Porque ele se incluiu no pecado do povo, reconheceu a justiça de Deus e pediu com base só na misericórdia de Deus (Dn 9:5-19).', refs:'Dn 9:4-19'},
   {q:'O que as setenta semanas trariam, segundo Dn 9:24?',
    ops:['Fim do pecado, expiação e justiça eterna','Riqueza para Judá, um novo rei e a queda de Roma','Volta ao Egito, novas leis e o fim das festas'],
    com:'Para dar fim aos pecados, e para expiar a iniquidade, e trazer a justiça eterna (Dn 9:24).', refs:'Dn 9:24-27'}
  ],
  comparar:{t:'o Ungido cortado', passagens:[
    {ref:'Dn 9:26', t:'Será tirado o Messias e não será mais.'},
    {ref:'Is 53:8', t:'Foi cortado da terra dos viventes.'},
    {ref:'Hb 9:26', t:'Se manifestou para aniquilar o pecado pelo sacrifício de si mesmo.'}],
   q:'O que essas passagens mostram?',
   com:'O Messias anunciado seria morto para expiar o pecado, como Jesus foi.'},
  cristo:'Daniel orou confiando só na misericórdia de Deus, e recebeu a promessa de um Ungido que seria "cortado" para expiar a iniquidade e trazer justiça eterna. Jesus veio na plenitude dos tempos (Gl 4:4), foi morto sem ter nada, e se ofereceu de uma vez para tirar o pecado (Hb 9:26). Nele, a oração "Senhor, perdoa" é respondida.',
  aplicar:['Ore esta semana usando a estrutura de Daniel 9: adoração, confissão, pedido pela misericórdia.','Leia uma promessa da Bíblia e transforme-a em oração.']
 }});

/* ===================== Dn 10–12 ===================== */
CAPS.push({...RET, id:'dn-10', title:'Daniel 10–12: a visão final de Daniel', ref:'Dn 10–12',
 scenes:[
  {place:'Junto ao rio Tigre', ref:'Dn 10', bg:'jordao', cue:'sonho', flags:{gloria:true, gente:[{...DAN, x:200}]},
   hot:[{n:'homem2',x:300,y:240,label:'Muito amado'}], beats:[
    {nar:'No ano terceiro de Ciro, rei da Pérsia, foi revelada uma palavra a Daniel. Levantei os meus olhos, e olhei, e eis um homem vestido de linho, e os seus lombos, cingidos com ouro fino; e o seu rosto parecia um relâmpago.', ref:'Dn 10:1,5-6'},
    {game:'lacuna', w:'linho', ops:['ferro','pele']},
    {nar:'E disse: Não temas, homem muito amado; paz seja contigo; anima-te, sim, anima-te.', ref:'Dn 10:19'},
    {game:'texto', q:'Como o mensageiro chamou Daniel?', ops:['Homem muito amado','Servo inútil','Rei da Pérsia'], ref:'Dn 10:11,19', tip:'Palavras de ânimo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os reis do norte e do sul', ref:'Dn 11', bg:'palacio', cue:'luto', flags:{gente:[{id:'reinorte',nm:'Rei do norte',r:'laD',x:160},{id:'reisul',nm:'Rei do sul',r:'laB',x:240}]},
   hot:[{n:'reis2',x:300,y:240,label:'O povo que conhece a Deus'}], beats:[
    {nar:'Mas o povo que conhece ao seu Deus se esforçará e fará proezas. E os sábios entre o povo ensinarão a muitos.', ref:'Dn 11:32-33'},
    {game:'lacuna', w:'conhece', ops:['teme','esquece']},
    {game:'texto', q:'O que fará o povo que conhece a Deus nos tempos difíceis?', ops:['Será forte e fará proezas','Desistirá','Seguirá o rei mau'], ref:'Dn 11:32', tip:'Mesmo sob perseguição.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Resplandecerão como as estrelas', ref:'Dn 12', bg:'ceu', cue:'alianca', flags:{gloria:true, noite:true, gente:[{...DAN, x:200}]},
   hot:[{n:'ressurreicao',x:300,y:240,label:'Os que dormem no pó'}], beats:[
    {nar:'E muitos dos que dormem no pó da terra ressuscitarão, uns para a vida eterna, e outros para vergonha e desprezo eterno. Os entendidos, pois, resplandecerão como o resplendor do firmamento; e os que a muitos ensinam a justiça refulgirão como as estrelas, sempre e eternamente.', ref:'Dn 12:2-3'},
    {game:'lacuna', w:'estrelas', ops:['pedras','nuvens']},
    {who:'Daniel', t:'Tu, porém, vai até ao fim; porque descansarás e estarás na tua sorte, no fim dos dias.', ref:'Dn 12:13'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['No terceiro ano de Ciro','Um homem vestido de linho junto ao Tigre','Não temas, homem muito amado','O povo que conhece a Deus fará proezas','Os que dormem no pó ressuscitarão','Descansarás e te levantarás no fim dos dias'], ref:'Dn 10–12', done:'Na última visão, Daniel viu as lutas dos reinos e o sofrimento do povo, mas também a promessa mais clara do Antigo Testamento: a ressurreição. Os sábios brilharão como estrelas, e Daniel mesmo se levantaria no fim dos dias.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Os que a muitos ensinam a justiça refulgirão como as estrelas, sempre e eternamente', ref:'Dn 12:3'}
  ]}
 ],
 notes:{
  homem2:{tipo:'teo', t:'Muito amado', p:['No terceiro ano de Ciro (536 a.C.), quando os primeiros exilados já tinham voltado, Daniel, idoso, jejuou três semanas (Dn 10:1-3). Junto ao rio Tigre, viu um homem vestido de linho, com rosto como relâmpago e olhos como tochas (Dn 10:4-6). João viu uma figura muito parecida em Apocalipse 1.','O mensageiro contou que um "príncipe da Pérsia" o atrasou 21 dias, até que Miguel veio ajudar (Dn 10:12-13): há uma batalha espiritual por trás da história. E três vezes chamou Daniel de "muito amado", dizendo: não temas, anima-te (Dn 10:11,19).'], src:'Dn 10; Ef 6:12; Ap 1:12-17.'},
  reis2:{tipo:'hist', t:'O povo que conhece a Deus', p:['O capítulo 11 descreve com detalhes as guerras entre os reis do norte (os selêucidas da Síria) e os reis do sul (os ptolomeus do Egito), depois de Alexandre (Dn 11:2-20), até um rei vil que perseguiria o povo e profanaria o templo (Dn 11:21-35), geralmente identificado com Antíoco IV.','No meio da perseguição, uma frase brilha: o povo que conhece o seu Deus será forte e fará proezas; os sábios ensinarão a muitos, mesmo sofrendo (Dn 11:32-35).'], src:'Dn 8:21-25; 11; Hb 11:35-38.'},
  ressurreicao:{tipo:'teo', t:'Os que dormem no pó', p:['Daniel 12 traz a promessa mais clara de ressurreição no Antigo Testamento: muitos que dormem no pó despertarão, uns para a vida eterna, outros para vergonha eterna (Dn 12:2). Jesus falou da mesma forma (Jo 5:28-29).','Os sábios que ensinam a justiça brilharão como estrelas para sempre (Dn 12:3). E Daniel recebeu uma palavra pessoal: vai até o fim; descansarás e te levantarás para receber a tua herança no fim dos dias (Dn 12:13).'], src:'Is 26:19; Dn 12; Mt 13:43; Jo 5:28-29; 11:25; 1Co 15:51-55.'}
 },
 endTitle:'Como as estrelas', endText:'No terceiro ano de Ciro, rei da Pérsia, Daniel jejuou três semanas. Junto ao rio Tigre, ele levantou os olhos e viu um homem vestido de linho, com um cinto de ouro, o rosto brilhando como relâmpago e os olhos como tochas acesas. Daniel ficou sem forças, mas o homem o tocou e disse: não tenha medo, homem muito amado; paz para você; seja forte. Ele revelou a Daniel as guerras entre os reis do norte e do sul e um tempo de perseguição. Mas disse: o povo que conhece o seu Deus será forte e fará proezas. Naquele tempo, o seu povo será salvo. Muitos dos que dormem no pó da terra acordarão, uns para a vida eterna, outros para vergonha eterna. Os sábios brilharão como o firmamento, e os que levam muitos à justiça brilharão como as estrelas para sempre. E a Daniel ele disse: siga até o fim; você descansará e, no fim dos dias, se levantará para receber a sua herança.',
 events:[['No terceiro ano de Ciro','Dn 10:1'],['O homem vestido de linho','Dn 10:5'],['Não temas, muito amado','Dn 10:19'],['O povo que conhece a Deus','Dn 11:32'],['Os que dormem no pó','Dn 12:2'],['Como as estrelas','Dn 12:3']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Vem a hora em que todos os que estão nos sepulcros ouvirão a sua voz. E os que fizeram o bem sairão para a ressurreição da vida.','Jo 5:28-29'],['Os justos resplandecerão como o sol, no Reino de seu Pai.','Mt 13:43'],['Não temas; eu sou o Primeiro e o Último.','Ap 1:17']]},
 promessa:{t:'Os que dormem no pó ressuscitarão', ref:'Dn 12:2'},
 versiculo:{v:'Os que a muitos ensinam a justiça refulgirão como as estrelas, sempre e eternamente', ref:'Dn 12:3'},
 conversa:['Como o mensageiro chamou Daniel? (Dn 10:19)','O que fará o povo que conhece a Deus? (Dn 11:32)','O que acontecerá com os que dormem no pó? (Dn 12:2)'],
 read:'Leiam Daniel 12:1-3,13 e João 5:24-29. Perguntem: como a esperança da ressurreição muda o meu jeito de viver?',
 estudo:{
  leitura:'Isaías 26:19; Daniel 10–12; João 5:24-29; 1 Coríntios 15:50-58; Efésios 6:10-12; Apocalipse 1:12-18',
  interpretar:[
   {q:'O que Dn 10:12-13 revela sobre a oração?',
    ops:['Que há uma batalha espiritual por trás dos acontecimentos','Que Deus demora porque está ocupado com outros pedidos','Que só as orações de três semanas são ouvidas por Deus'],
    com:'Desde o primeiro dia... foram ouvidas as tuas palavras... mas o príncipe do reino da Pérsia me resistiu (Dn 10:12-13).', refs:'Dn 10:12-14; Ef 6:12'},
   {q:'O que o povo que conhece a Deus faz em tempos de perseguição?',
    com:'Permanece forte, faz proezas e os sábios ensinam a muitos, mesmo sofrendo (Dn 11:32-35).', refs:'Dn 11:32-35'},
   {q:'Que esperança Daniel 12 dá?',
    ops:['A ressurreição dos mortos e a vida eterna','A volta dos exilados e a construção do templo','O fim de todas as guerras no tempo de Ciro'],
    com:'Muitos dos que dormem no pó da terra ressuscitarão, uns para a vida eterna (Dn 12:2).', refs:'Dn 12:1-3,13'}
  ],
  comparar:{t:'a ressurreição', passagens:[
    {ref:'Dn 12:2', t:'Muitos dos que dormem no pó da terra ressuscitarão.'},
    {ref:'Jo 5:28-29', t:'Todos os que estão nos sepulcros ouvirão a sua voz.'},
    {ref:'1Co 15:52', t:'Os mortos ressuscitarão incorruptíveis.'}],
   q:'O que essas passagens mostram?',
   com:'A esperança da ressurreição anunciada por Daniel foi confirmada por Jesus e pelos apóstolos.'},
  cristo:'Daniel viu um homem vestido de linho com rosto de relâmpago e recebeu a promessa da ressurreição. João viu Jesus glorificado da mesma forma e ouviu: não temas, eu sou o que vive; estive morto, mas eis que estou vivo para sempre (Ap 1:17-18). Jesus é a ressurreição e a vida (Jo 11:25), e por ele os que dormem no pó despertarão para a vida eterna.',
  aplicar:['Leia Daniel 12:13 e lembre que a sua vida tem um fim seguro em Deus.','Ensine a justiça a alguém esta semana, como os que brilharão como estrelas.']
 }});

})();
