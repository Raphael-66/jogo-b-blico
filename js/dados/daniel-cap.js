/* Daniel por blocos, lote 1: Dn 1 – 5. */
window.CAPS = window.CAPS || [];
(function(){
const EXILIO = {era:'exilio', eraName:'O exílio na Babilônia'};
const DAN = {id:'daniel', nm:'Daniel', r:'laC'};
const NAB = {id:'nabucodonosor', nm:'Nabucodonosor', r:'laB'};
const AMIGOS = [{id:'sadraque',nm:'Sadraque',r:'laA',x:120},{id:'mesaque',nm:'Mesaque',r:'laD',x:270},{id:'abednego',nm:'Abede-Nego',r:'laE',x:310}];

/* ===================== Dn 1 ===================== */
CAPS.push({...EXILIO, id:'dn-01', title:'Daniel 1: Daniel propôs no seu coração', ref:'Dn 1',
 scenes:[
  {place:'Jovens levados à Babilônia', ref:'Dn 1:1-7', bg:'palacio', cue:'luto', flags:{gente:[{...DAN, x:170},{id:'aspenaz',nm:'Aspenaz',r:'laB',x:240}]},
   hot:[{n:'novosnomes',x:300,y:240,label:'Nomes novos'}], beats:[
    {nar:'No ano terceiro do reinado de Jeoaquim, veio Nabucodonosor a Jerusalém e a sitiou. E disse o rei a Aspenaz que trouxesse alguns dos filhos de Israel, jovens em quem não houvesse defeito algum, de boa aparência e instruídos em toda a sabedoria.', ref:'Dn 1:1,3-4'},
    {game:'lacuna', w:'sabedoria', ops:['riqueza','guerra']},
    {nar:'E o chefe dos eunucos lhes pôs outros nomes: a Daniel pôs o de Beltessazar, e a Hananias, o de Sadraque, e a Misael, o de Mesaque, e a Azarias, o de Abede-Nego.', ref:'Dn 1:7'},
    {game:'texto', q:'Que nome Daniel recebeu na Babilônia?', ops:['Beltessazar','Sadraque','Belsazar'], ref:'Dn 1:7', tip:'Um nome ligado a um deus babilônio.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Legumes e água', ref:'Dn 1:8-16', bg:'tendas', cue:'alianca', flags:{gente:[{...DAN, x:150},...AMIGOS.slice(0,2),{id:'despenseiro',nm:'Despenseiro',r:'laD',x:210}]},
   hot:[{n:'proposito',x:300,y:240,label:'Dez dias de teste'}], beats:[
    {nar:'E Daniel assentou no seu coração não se contaminar com a porção do manjar do rei, nem com o vinho que ele bebia.', ref:'Dn 1:8'},
    {game:'lacuna', w:'coração', ops:['quarto','bolso']},
    {who:'Daniel', t:'Experimenta, peço-te, os teus servos dez dias; e que se nos deem legumes a comer e água a beber.', ref:'Dn 1:12'},
    {game:'texto', q:'O que Daniel decidiu no seu coração?', ops:['Não se contaminar com a comida do rei','Fugir da Babilônia','Mudar de nome'], ref:'Dn 1:8', tip:'Uma firmeza com respeito.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Dez vezes mais sábios', ref:'Dn 1:17-21', bg:'palacio', cue:'alianca', flags:{gente:[{...NAB, x:160},{...DAN, x:230}]},
   hot:[{n:'sabedoria4',x:300,y:240,label:'Deus deu conhecimento'}], beats:[
    {nar:'Quanto a estes quatro jovens, Deus lhes deu o conhecimento e a inteligência em todas as letras e sabedoria; mas a Daniel deu entendimento em toda visão e sonhos. E em toda matéria de sabedoria, o rei os achou dez vezes mais doutos.', ref:'Dn 1:17,20'},
    {game:'lacuna', w:'Deus', ops:['o rei','o mestre']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Nabucodonosor sitia Jerusalém','Jovens levados para a corte','Daniel recebe o nome Beltessazar','Daniel propôs não se contaminar','Dez dias de legumes e água','Dez vezes mais sábios'], ref:'Dn 1', done:'Levado jovem para a Babilônia, com nome novo e escola nova, Daniel decidiu no coração ser fiel a Deus. Pediu com respeito um teste, e Deus o honrou com sabedoria.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Daniel assentou no seu coração não se contaminar', ref:'Dn 1:8'}
  ]}
 ],
 notes:{
  novosnomes:{tipo:'hist', t:'Nomes novos', p:['Em 605 a.C., Nabucodonosor levou para a Babilônia jovens da nobreza de Judá para serem educados na língua e na cultura dos caldeus por três anos (Dn 1:1-5). Era o começo do exílio que Isaías tinha anunciado a Ezequias (Is 39:7).','Os nomes hebraicos falavam de Deus: Daniel ("Deus é meu juiz"), Hananias ("o Senhor é gracioso"), Misael ("quem é como Deus?") e Azarias ("o Senhor ajuda"). Os novos nomes homenageavam deuses babilônios, como Bel e Nebo (Dn 1:6-7).'], src:'2Rs 24:1; Is 39:5-7; Dn 1:1-7.'},
  proposito:{tipo:'teo', t:'Dez dias de teste', p:['Daniel aceitou o nome e a escola, mas não a comida do rei, provavelmente porque incluía alimentos impuros pela lei e oferecidos a ídolos (Lv 11; Dn 1:8). Ele traçou a linha onde a fidelidade a Deus estava em jogo.','Ele não se revoltou: pediu com educação e propôs um teste de dez dias com legumes e água (Dn 1:8-14). Deus deu a Daniel favor diante do chefe (Dn 1:9). No fim, eles estavam com melhor aparência que os outros (Dn 1:15).'], src:'Lv 11; Dn 1:8-16; Rm 12:1-2; 1Pe 3:15.'},
  sabedoria4:{tipo:'teo', t:'Deus deu conhecimento', p:['Quem deu a sabedoria aos quatro jovens foi Deus (Dn 1:17). Daniel também recebeu entendimento de visões e sonhos, o que seria importante nos capítulos seguintes.','O rei os achou dez vezes melhores que todos os magos do reino (Dn 1:20). Daniel serviu até o primeiro ano de Ciro (Dn 1:21): ele viveu todo o exílio, uns 70 anos.'], src:'Dn 1:17-21; 2:20-23; Tg 1:5.'}
 },
 endTitle:'Propôs no coração', endText:'No terceiro ano do rei Jeoaquim, Nabucodonosor cercou Jerusalém e levou para a Babilônia alguns jovens de Judá, bonitos e inteligentes, para aprenderem a língua e a cultura dos caldeus durante três anos, comendo da comida e do vinho do rei. Entre eles estavam Daniel, Hananias, Misael e Azarias, que receberam novos nomes: Beltessazar, Sadraque, Mesaque e Abede-Nego. Mas Daniel decidiu no seu coração não se contaminar com a comida e o vinho do rei. Ele pediu ao responsável: faça um teste conosco por dez dias; dê-nos legumes para comer e água para beber. Depois de dez dias, eles estavam mais saudáveis que os outros. Deus deu aos quatro conhecimento e sabedoria, e a Daniel o entendimento de visões e sonhos. O rei os achou dez vezes mais sábios que todos os magos do reino.',
 events:[['Nabucodonosor sitia Jerusalém','Dn 1:1'],['Os jovens escolhidos','Dn 1:4'],['Nomes novos','Dn 1:7'],['Daniel propôs no coração','Dn 1:8'],['Dez dias de teste','Dn 1:12'],['Dez vezes mais sábios','Dn 1:20']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E não vos conformeis com este mundo, mas transformai-vos pela renovação do vosso entendimento.','Rm 12:2'],['Ninguém despreze a tua mocidade; mas sê o exemplo dos fiéis.','1Tm 4:12'],['Se algum de vós tem falta de sabedoria, peça-a a Deus.','Tg 1:5']]},
 promessa:{t:'Deus honra quem decide ser fiel', ref:'Dn 1:17'},
 versiculo:{v:'Daniel assentou no seu coração não se contaminar', ref:'Dn 1:8'},
 conversa:['Que nome Daniel recebeu? (Dn 1:7)','O que Daniel decidiu no coração? (Dn 1:8)','Quem deu sabedoria aos jovens? (Dn 1:17)'],
 read:'Leiam Daniel 1:8-17 e Romanos 12:1-2. Perguntem: em que ponto eu preciso "propor no coração" ser fiel a Deus?',
 estudo:{
  leitura:'2 Reis 24:1-2; Isaías 39:5-7; Daniel 1; Romanos 12:1-2; 1 Timóteo 4:12; Tiago 1:5',
  interpretar:[
   {q:'Por que os nomes dos jovens foram trocados?',
    ops:['Para apagar a lembrança do Deus de Israel e torná-los babilônios','Porque os nomes hebreus eram difíceis de escrever e de falar na Babilônia','Porque eles mesmos pediram nomes novos para ter cargos melhores'],
    com:'O chefe dos eunucos lhes pôs outros nomes (Dn 1:7).', refs:'Dn 1:6-7'},
   {q:'Como Daniel mostrou firmeza e respeito ao mesmo tempo?',
    com:'Decidiu não se contaminar, mas pediu com educação e propôs um teste, em vez de se rebelar (Dn 1:8-14).', refs:'Dn 1:8-14'},
   {q:'De onde veio a sabedoria dos quatro jovens?',
    ops:['De Deus','Só da escola babilônica','Dos magos'],
    com:'Deus lhes deu o conhecimento e a inteligência em todas as letras e sabedoria (Dn 1:17).', refs:'Dn 1:17-20'}
  ],
  comparar:{t:'não se conformar', passagens:[
    {ref:'Dn 1:8', t:'Daniel assentou no seu coração não se contaminar.'},
    {ref:'Rm 12:2', t:'Não vos conformeis com este mundo.'},
    {ref:'1Pe 2:11-12', t:'Como a peregrinos... tendo o vosso viver honesto entre os gentios.'}],
   q:'O que essas passagens mostram?',
   com:'O povo de Deus vive no mundo sem se deixar moldar por ele.'},
  cristo:'Daniel viveu numa terra estrangeira, fiel a Deus, cheio de sabedoria que vinha dele. Jesus viveu neste mundo sem pecado e cresceu em sabedoria (Lc 2:52); nele estão escondidos todos os tesouros da sabedoria (Cl 2:3). E ele ora pelos seus: não peço que os tires do mundo, mas que os livres do mal (Jo 17:15).',
  aplicar:['Escolha uma área em que você vai "propor no coração" ser fiel a Deus esta semana.','Peça sabedoria a Deus para os estudos ou o trabalho (Tg 1:5).']
 }});

/* ===================== Dn 2 ===================== */
CAPS.push({...EXILIO, id:'dn-02', title:'Daniel 2: a estátua e a pedra cortada sem mãos', ref:'Dn 2',
 scenes:[
  {place:'Um sonho esquecido', ref:'Dn 2:1-23', bg:'palacio', cue:'luto', flags:{noite:true, gente:[{...DAN, x:150},...AMIGOS.slice(0,2)]},
   hot:[{n:'sonho2',x:300,y:240,label:'Ele revela o profundo'}], beats:[
    {nar:'Nabucodonosor teve sonhos, e o seu espírito se perturbou. Exigiu dos sábios que lhe dissessem o sonho e a interpretação, e ninguém pôde. Então, Daniel e os seus companheiros pediram misericórdia ao Deus do céu sobre este segredo.', ref:'Dn 2:1,10,18'},
    {game:'lacuna', w:'segredo', ops:['tesouro','exército']},
    {who:'Daniel', t:'Seja bendito o nome de Deus para todo o sempre, porque dele é a sabedoria e a força. Ele revela o profundo e o escondido.', ref:'Dn 2:20,22'},
    {game:'texto', q:'O que Daniel fez antes de ir ao rei?', ops:['Orou com os amigos pedindo misericórdia a Deus','Consultou os magos','Fugiu da cidade'], ref:'Dn 2:17-18', tip:'Uma reunião de oração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ouro, prata, bronze, ferro e barro', ref:'Dn 2:24-43', bg:'palacio', cue:'sonho', flags:{gente:[{...NAB, x:160},{...DAN, x:230}]},
   hot:[{n:'estatua',x:300,y:240,label:'Quatro reinos'}], beats:[
    {who:'Daniel', t:'Mas há um Deus nos céus, o qual revela os segredos. Tu, ó rei, viste uma grande estátua: a cabeça era de ouro fino; o peito e os braços, de prata; o ventre e as coxas, de bronze; as pernas, de ferro; os pés, em parte de ferro e em parte de barro.', ref:'Dn 2:28,31-33'},
    {game:'lacuna', w:'ouro', ops:['pedra','madeira']},
    {game:'texto', q:'O que a cabeça de ouro representava?', ops:['O próprio Nabucodonosor e o seu reino','O rei da Pérsia','O reino de Deus'], ref:'Dn 2:38', tip:'Tu és a cabeça de ouro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A pedra que encheu a terra', ref:'Dn 2:44-49', bg:'ceu', cue:'alianca', flags:{gloria:true},
   hot:[{n:'pedra4',x:300,y:240,label:'Um reino que não será destruído'}], beats:[
    {nar:'Uma pedra foi cortada, sem mão, a qual feriu a estátua nos pés, e os esmiuçou. E a pedra se fez um grande monte e encheu toda a terra. Nos dias desses reis, o Deus do céu levantará um reino que não será jamais destruído.', ref:'Dn 2:34-35,44'},
    {game:'lacuna', w:'reino', ops:['muro','palácio']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['O rei esquece o sonho','Os sábios não conseguem dizer','Daniel e os amigos oram','Há um Deus nos céus que revela','A estátua de ouro, prata, bronze e ferro','A pedra cortada sem mãos enche a terra'], ref:'Dn 2', done:'Deus revelou a Daniel o sonho do rei: quatro reinos humanos passariam, mas o Deus do céu levantaria um reino eterno, como uma pedra cortada sem mãos que enche toda a terra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Deus do céu levantará um reino que não será jamais destruído', ref:'Dn 2:44'}
  ]}
 ],
 notes:{
  sonho2:{tipo:'hist', t:'Ele revela o profundo', p:['Nabucodonosor teve um sonho perturbador e exigiu que os sábios contassem o sonho e a interpretação; se não, todos morreriam (Dn 2:1-12). Os magos disseram: ninguém na terra pode fazer isso, só os deuses, que não habitam com os homens (Dn 2:10-11).','Daniel pediu tempo e reuniu os amigos para orar ao Deus do céu (Dn 2:16-18). Deus revelou o segredo numa visão de noite, e Daniel louvou: dele é a sabedoria e a força; ele revela o profundo e o escondido (Dn 2:19-23).'], src:'Gn 41:8,16; Dn 2:1-23; Mt 18:19-20.'},
  estatua:{tipo:'hist', t:'Quatro reinos', p:['A estátua tinha cabeça de ouro, peito de prata, ventre de bronze, pernas de ferro e pés de ferro misturado com barro (Dn 2:31-33). Daniel explicou: tu, ó rei, és a cabeça de ouro (Dn 2:37-38).','Depois viriam outros reinos, cada vez menos nobres, mas mais duros. Os intérpretes tradicionalmente veem a Babilônia, a Média-Pérsia, a Grécia e Roma (Dn 2:39-43; compare Dn 8:20-21). Daniel deu a glória a Deus: não por sabedoria minha (Dn 2:30).'], src:'Dn 2:24-43; 7:1-17; 8:20-21.'},
  pedra4:{tipo:'teo', t:'Um reino que não será destruído', p:['Uma pedra cortada "sem mãos", isto é, não feita por homens, atingiu os pés da estátua e a reduziu a pó; e a pedra cresceu até encher a terra (Dn 2:34-35).','É o reino que o Deus do céu levantaria e que duraria para sempre (Dn 2:44-45). Jesus começou a pregar: o reino de Deus está próximo (Mc 1:15) e falou de si como a pedra rejeitada que esmaga (Mt 21:42-44). O rei se prostrou e reconheceu o Deus de Daniel (Dn 2:46-47).'], src:'Sl 118:22; Is 28:16; Dn 2:34-45; Mt 21:42-44; Mc 1:15; Ap 11:15.'}
 },
 endTitle:'A pedra que enche a terra', endText:'Nabucodonosor teve um sonho que o perturbou e exigiu que os sábios dissessem o sonho e o significado, ou todos morreriam. Ninguém conseguiu. Daniel pediu tempo e orou com os seus amigos ao Deus do céu, e de noite Deus lhe revelou o segredo. Daniel louvou: bendito seja o nome de Deus, porque a sabedoria e o poder são dele; ele revela as coisas profundas e escondidas. Diante do rei, Daniel disse: há um Deus no céu que revela os segredos. Ó rei, você viu uma grande estátua: a cabeça de ouro, o peito de prata, o ventre de bronze, as pernas de ferro e os pés de ferro e barro. Uma pedra, cortada sem mãos, atingiu os pés da estátua e a despedaçou; e a pedra virou um grande monte que encheu a terra. Você é a cabeça de ouro; depois virão outros reinos. Mas o Deus do céu levantará um reino que nunca será destruído.',
 events:[['O sonho do rei','Dn 2:1'],['Daniel e os amigos oram','Dn 2:18'],['Ele revela o profundo','Dn 2:22'],['Há um Deus nos céus','Dn 2:28'],['A estátua','Dn 2:31'],['A pedra cortada sem mãos','Dn 2:34']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O tempo está cumprido, e o Reino de Deus está próximo.','Mc 1:15'],['Quem cair sobre esta pedra despedaçar-se-á; e aquele sobre quem ela cair ficará reduzido a pó.','Mt 21:44'],['Os reinos do mundo vieram a ser de nosso Senhor e do seu Cristo, e ele reinará para todo o sempre.','Ap 11:15']]},
 promessa:{t:'O reino de Deus nunca será destruído', ref:'Dn 2:44'},
 versiculo:{v:'O Deus do céu levantará um reino que não será jamais destruído', ref:'Dn 2:44'},
 conversa:['O que Daniel fez antes de ir ao rei? (Dn 2:18)','De que era feita a estátua? (Dn 2:32-33)','O que a pedra fez? (Dn 2:35)'],
 read:'Leiam Daniel 2:20-23,44-45 e Marcos 1:14-15. Perguntem: como o reino de Deus está crescendo hoje?',
 estudo:{
  leitura:'Gênesis 41:14-16; Daniel 2; Mateus 13:31-33; 21:42-44; Marcos 1:14-15; Apocalipse 11:15',
  interpretar:[
   {q:'Como Daniel reagiu à ameaça de morte?',
    ops:['Pediu tempo e orou com os amigos','Fugiu da cidade com os três amigos','Pediu ao rei que matasse os magos'],
    com:'Pediram misericórdia ao Deus do céu sobre este segredo (Dn 2:18).', refs:'Dn 2:14-19'},
   {q:'O que a estátua representava?',
    com:'Reinos humanos que se sucederiam, começando pela Babilônia, a cabeça de ouro (Dn 2:37-43).', refs:'Dn 2:36-43'},
   {q:'O que é a pedra cortada sem mãos?',
    ops:['O reino eterno de Deus, que não é obra humana','O templo que Herodes ia construir em Jerusalém','A muralha da Babilônia, que ninguém derrubou'],
    com:'O Deus do céu levantará um reino que não será jamais destruído (Dn 2:44).', refs:'Dn 2:44-45'}
  ],
  comparar:{t:'o reino que cresce', passagens:[
    {ref:'Dn 2:35', t:'A pedra se fez um grande monte e encheu toda a terra.'},
    {ref:'Mt 13:31-32', t:'O grão de mostarda... é a maior das hortaliças.'},
    {ref:'Ap 11:15', t:'Ele reinará para todo o sempre.'}],
   q:'O que essas passagens mostram?',
   com:'O reino de Deus começa pequeno e cresce até encher a terra, para sempre.'},
  cristo:'Daniel viu uma pedra cortada sem mãos que destruiu os reinos humanos e encheu a terra. Jesus anunciou que o reino de Deus tinha chegado (Mc 1:15) e se apresentou como a pedra rejeitada pelos construtores (Mt 21:42-44). O seu reino não é feito por mãos humanas, cresce como o grão de mostarda e nunca terá fim (Lc 1:33).',
  aplicar:['Ore com amigos sobre um "segredo" difícil, como Daniel fez.','Agradeça porque, mesmo quando governos mudam, o reino de Cristo permanece.']
 }});

/* ===================== Dn 3 ===================== */
CAPS.push({...EXILIO, id:'dn-03', title:'Daniel 3: a fornalha ardente', ref:'Dn 3',
 scenes:[
  {place:'A estátua no campo de Dura', ref:'Dn 3:1-12', bg:'campina', cue:'luto', flags:{gente:[{...NAB, x:200},...AMIGOS]},
   hot:[{n:'dura',x:300,y:240,label:'Ao som da música'}], beats:[
    {nar:'O rei Nabucodonosor fez uma estátua de ouro, e a levantou no campo de Dura. No momento em que ouvirdes o som da trombeta e da harpa, vos prostrareis e adorareis a estátua de ouro. E qualquer que não se prostrar será lançado dentro do forno de fogo ardente.', ref:'Dn 3:1,5-6'},
    {game:'lacuna', w:'estátua', ops:['torre','cidade']},
    {game:'texto', q:'O que aconteceria com quem não adorasse a estátua?', ops:['Seria lançado na fornalha ardente','Pagaria uma multa','Perderia o emprego'], ref:'Dn 3:6', tip:'Todos se prostraram, menos três.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'E, se não', ref:'Dn 3:13-18', bg:'palacio', cue:'alianca', flags:{gente:[{...NAB, x:150},...AMIGOS]},
   hot:[{n:'senao',x:300,y:240,label:'A fé que não depende do livramento'}], beats:[
    {nar:'Responderam Sadraque, Mesaque e Abede-Nego: Eis que o nosso Deus, a quem nós servimos, é que nos pode livrar; ele nos livrará do forno de fogo ardente e da tua mão, ó rei.', ref:'Dn 3:16-17'},
    {game:'lacuna', w:'livrar', ops:['vender','esquecer']},
    {nar:'E, se não, fica sabendo, ó rei, que não serviremos a teus deuses nem adoraremos a estátua de ouro que levantaste.', ref:'Dn 3:18'},
    {game:'texto', q:'O que os três jovens disseram ao rei?', ops:['Deus pode nos livrar; e, se não, mesmo assim não adoraremos','Vamos adorar para não morrer','Deixa-nos pensar'], ref:'Dn 3:17-18', tip:'E, se não...'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O quarto no meio do fogo', ref:'Dn 3:19-30', bg:'luto', cue:'alianca', flags:{gloria:true, gente:AMIGOS},
   hot:[{n:'quarto',x:300,y:240,label:'Nem cheiro de fogo'}], beats:[
    {who:'Nabucodonosor', t:'Não lançamos nós três homens atados dentro do fogo? Eu vejo quatro homens soltos, que andam passeando dentro do fogo, e nada há de lesão neles; e o aspecto do quarto é semelhante a um filho dos deuses.', ref:'Dn 3:24-25'},
    {game:'lacuna', w:'quatro', ops:['dois','cinco']},
    {nar:'Nem um só cabelo da sua cabeça se tinha queimado, nem os seus vestidos se mudaram, nem cheiro de fogo tinha passado sobre eles.', ref:'Dn 3:27'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['A estátua de ouro no campo de Dura','Ao som da música, todos se prostram','Três jovens se recusam','O nosso Deus pode nos livrar; e, se não','Lançados na fornalha sete vezes mais quente','Quatro homens andando no fogo'], ref:'Dn 3', done:'Sadraque, Mesaque e Abede-Nego não se curvaram à estátua, confiando em Deus quer ele os livrasse ou não. Na fornalha, um quarto homem andou com eles, e saíram sem cheiro de fogo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O nosso Deus, a quem nós servimos, é que nos pode livrar', ref:'Dn 3:17'}
  ]}
 ],
 notes:{
  dura:{tipo:'hist', t:'Ao som da música', p:['Nabucodonosor levantou uma estátua de ouro de cerca de 27 metros de altura no campo de Dura, perto da Babilônia, e reuniu as autoridades do império para a inauguração (Dn 3:1-3). Talvez fosse uma resposta orgulhosa ao sonho: o reino todo de ouro.','Ao som dos instrumentos, todos deviam se prostrar; quem não o fizesse seria jogado numa fornalha (Dn 3:4-6). Alguns caldeus acusaram os três judeus (Dn 3:8-12). Era o segundo mandamento em jogo (Êx 20:4-5).'], src:'Êx 20:3-5; Dn 2:38; 3:1-12.'},
  senao:{tipo:'teo', t:'A fé que não depende do livramento', p:['O rei, furioso, deu uma segunda chance e desafiou: que deus vos livrará das minhas mãos? (Dn 3:13-15). Os jovens responderam sem arrogância e sem medo: não precisamos nos defender (Dn 3:16).','A resposta tem duas partes: o nosso Deus pode nos livrar; e, se não livrar, mesmo assim não adoraremos (Dn 3:17-18). A fé deles não era um negócio com Deus; era fidelidade a ele, com ou sem livramento.'], src:'Dn 3:13-18; Jó 13:15; At 4:19-20; 5:29; Hb 11:34.'},
  quarto:{tipo:'teo', t:'Nem cheiro de fogo', p:['A fornalha foi aquecida sete vezes mais, e os soldados que lançaram os três morreram com o calor (Dn 3:19-23). Mas o rei viu quatro homens andando soltos no fogo, e o quarto parecia um filho dos deuses (Dn 3:24-25).','Deus não os livrou de entrar na fornalha, mas esteve com eles dentro dela (Is 43:2). Saíram sem um fio de cabelo queimado e sem cheiro de fumaça (Dn 3:27). O rei bendisse o Deus deles (Dn 3:28-29).'], src:'Is 43:2; Dn 3:19-30; Hb 11:33-34.'}
 },
 endTitle:'No meio do fogo', endText:'Nabucodonosor fez uma estátua de ouro enorme e a colocou no campo de Dura. Ele ordenou: quando tocarem os instrumentos, todos devem se curvar e adorar a estátua; quem não adorar será jogado numa fornalha acesa. Todos se curvaram, menos Sadraque, Mesaque e Abede-Nego. Furioso, o rei os chamou e perguntou: que deus os livrará das minhas mãos? Eles responderam: o nosso Deus, a quem servimos, pode nos livrar da fornalha e das suas mãos, ó rei. E, se ele não livrar, saiba que não serviremos os seus deuses nem adoraremos a estátua. O rei mandou aquecer a fornalha sete vezes mais e jogá-los amarrados lá dentro. Então ele se levantou assustado: não jogamos três homens amarrados? Eu vejo quatro homens soltos, andando no fogo, sem nenhum ferimento, e o quarto parece um filho dos deuses. Eles saíram, e nem cheiro de fogo havia neles.',
 events:[['A estátua de ouro','Dn 3:1'],['Ao som da música','Dn 3:5'],['Três não se prostram','Dn 3:12'],['O nosso Deus pode livrar','Dn 3:17'],['E, se não','Dn 3:18'],['Quatro homens no fogo','Dn 3:25']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Mais importa obedecer a Deus do que aos homens.','At 5:29'],['Pela fé... apagaram a força do fogo.','Hb 11:33-34'],['Eis que eu estou convosco todos os dias.','Mt 28:20']]},
 promessa:{t:'Deus está com os seus dentro do fogo', ref:'Dn 3:25'},
 versiculo:{v:'O nosso Deus, a quem nós servimos, é que nos pode livrar', ref:'Dn 3:17'},
 conversa:['O que o rei ordenou? (Dn 3:5-6)','O que os jovens responderam? (Dn 3:17-18)','Quantos homens o rei viu no fogo? (Dn 3:25)'],
 read:'Leiam Daniel 3:16-28 e Isaías 43:2. Perguntem: a minha fé depende de Deus fazer o que eu quero?',
 estudo:{
  leitura:'Êxodo 20:3-6; Isaías 43:1-3; Daniel 3; Atos 5:27-32; Hebreus 11:32-40; 1 Pedro 4:12-14',
  interpretar:[
   {q:'Por que os três jovens não se curvaram?',
    ops:['Porque adorar a estátua era idolatria contra o mandamento de Deus','Porque estavam longe demais da estátua e não ouviram a ordem do rei','Porque queriam governar a Babilônia no lugar de Nabucodonosor'],
    com:'Não serviremos a teus deuses nem adoraremos a estátua de ouro (Dn 3:18).', refs:'Dn 3:12-18; Êx 20:3-5'},
   {q:'O que significa o "e, se não" de Dn 3:18?',
    com:'Que eles confiavam no poder de Deus, mas seriam fiéis mesmo que ele não os livrasse da morte (Dn 3:17-18).', refs:'Dn 3:16-18'},
   {q:'O que aconteceu na fornalha?',
    ops:['Um quarto homem andou com eles, e saíram ilesos','O fogo se apagou antes que eles fossem jogados lá dentro','O rei se arrependeu a tempo e mandou abrir a porta'],
    com:'Eu vejo quatro homens soltos, que andam passeando dentro do fogo (Dn 3:25).', refs:'Dn 3:24-27'}
  ],
  comparar:{t:'Deus no fogo', passagens:[
    {ref:'Is 43:2', t:'Quando passares pelo fogo, não te queimarás.'},
    {ref:'Dn 3:25', t:'Eu vejo quatro homens soltos, que andam passeando dentro do fogo.'},
    {ref:'1Pe 4:12-13', t:'Não estranheis a ardente prova... alegrai-vos no fato de serdes participantes das aflições de Cristo.'}],
   q:'O que essas passagens mostram?',
   com:'Deus nem sempre tira os seus da prova, mas está com eles dentro dela.'},
  cristo:'Os três jovens foram fiéis até a fornalha, e um quarto homem andou com eles no fogo. Jesus é o Deus que entra no fogo com o seu povo: ele mesmo passou pela fornalha da cruz por nós. E prometeu: estou convosco todos os dias (Mt 28:20). Como os jovens, ele confiou no Pai até a morte, e foi livrado na ressurreição.',
  aplicar:['Pense numa "estátua" diante da qual a cultura pede que você se curve, e decida não se curvar.','Ore por cristãos que hoje são perseguidos por não negarem a fé.']
 }});

/* ===================== Dn 4 ===================== */
CAPS.push({...EXILIO, id:'dn-04', title:'Daniel 4: Nabucodonosor e o Altíssimo', ref:'Dn 4',
 scenes:[
  {place:'A grande árvore', ref:'Dn 4:4-18', bg:'palacio', cue:'sonho', flags:{noite:true, gente:[{...NAB, x:200}]},
   hot:[{n:'arvore2',x:300,y:240,label:'Cortai a árvore'}], beats:[
    {who:'Nabucodonosor', t:'Eu estava vendo, e eis uma árvore no meio da terra, cuja altura era grande. Crescia a árvore e se fazia forte, de maneira que a sua altura chegava até ao céu.', ref:'Dn 4:10-11'},
    {game:'lacuna', w:'árvore', ops:['estátua','torre']},
    {nar:'E eis que um vigia, um santo, descia do céu, clamando: Derribai a árvore, mas deixai na terra o tronco com as suas raízes, a fim de que conheçam os viventes que o Altíssimo tem domínio sobre os reinos dos homens.', ref:'Dn 4:13-15,17'},
    {game:'texto', q:'O que o vigia mandou fazer com a árvore?', ops:['Cortá-la, mas deixar o tronco e as raízes','Regá-la','Mudá-la de lugar'], ref:'Dn 4:14-15', tip:'Haveria esperança.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não é esta a grande Babilônia?', ref:'Dn 4:19-33', bg:'campo', cue:'luto', flags:{gente:[{...NAB, x:200}]},
   hot:[{n:'orgulho3',x:300,y:240,label:'Comendo erva como os bois'}], beats:[
    {who:'Nabucodonosor', t:'Não é esta a grande Babilônia que eu edifiquei para a casa real, com a força do meu poder e para glória da minha magnificência?', ref:'Dn 4:30'},
    {game:'lacuna', w:'Babilônia', ops:['Jerusalém','Nínive']},
    {nar:'Ainda estava a palavra na boca do rei, quando caiu uma voz do céu. Na mesma hora, a palavra se cumpriu, e foi tirado dentre os homens, e comia erva como os bois.', ref:'Dn 4:31,33'},
    {game:'texto', q:'O que aconteceu quando o rei se orgulhou?', ops:['Perdeu a razão e viveu como os animais','Ficou mais rico','Construiu outra cidade'], ref:'Dn 4:33', tip:'Na mesma hora.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Levantei os meus olhos ao céu', ref:'Dn 4:34-37', bg:'ceu', cue:'alianca', flags:{gloria:true, gente:[{...NAB, x:200}]},
   hot:[{n:'humilhado',x:300,y:240,label:'O rei que louvou'}], beats:[
    {who:'Nabucodonosor', t:'Eu, Nabucodonosor, levantei os meus olhos ao céu, e tornou-me a vir o meu entendimento, e eu bendisse o Altíssimo, e louvei, e glorifiquei ao que vive para sempre, cujo domínio é um domínio sempiterno.', ref:'Dn 4:34'},
    {game:'lacuna', w:'Altíssimo', ops:['rei','povo']},
    {nar:'Agora, pois, eu, Nabucodonosor, louvo, e exalço, e glorifico ao Rei dos céus; porque todas as suas obras são verdades, e os seus caminhos, juízo, e pode humilhar aos que andam na soberba.', ref:'Dn 4:37'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['O sonho da grande árvore','Derribai a árvore, deixai o tronco','Não é esta a grande Babilônia?','Comia erva como os bois','Levantei os meus olhos ao céu','Louvo o Rei dos céus'], ref:'Dn 4', done:'O rei mais poderoso do mundo se orgulhou e foi humilhado até viver como um animal. Quando levantou os olhos ao céu, a razão voltou, e ele louvou o Altíssimo, que pode humilhar os soberbos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Pode humilhar aos que andam na soberba', ref:'Dn 4:37'}
  ]}
 ],
 notes:{
  arvore2:{tipo:'hist', t:'Cortai a árvore', p:['Daniel 4 é contado pelo próprio Nabucodonosor, como uma carta a todos os povos (Dn 4:1-3). Ele sonhou com uma árvore enorme, que alimentava e abrigava todos os animais e aves (Dn 4:10-12).','Um vigia santo mandou cortar a árvore, mas deixar o tronco com raízes, preso com ferro e bronze, por "sete tempos", para que todos soubessem que o Altíssimo governa os reinos dos homens (Dn 4:13-17).'], src:'Ez 31:3-14; Dn 4:1-18.'},
  orgulho3:{tipo:'hist', t:'Comendo erva como os bois', p:['Daniel interpretou: a árvore era o rei; ele seria afastado dos homens e viveria como animal até reconhecer que o Altíssimo governa. E aconselhou: deixa os teus pecados, praticando justiça e misericórdia com os pobres (Dn 4:20-27).','Doze meses depois, passeando no palácio, o rei disse: não é esta a grande Babilônia que eu construí? (Dn 4:29-30). A Babilônia de Nabucodonosor era famosa pelas muralhas, palácios e jardins. Na mesma hora, ele perdeu a razão e viveu como um animal (Dn 4:31-33).'], src:'Pv 16:18; Dn 4:19-33; At 12:21-23.'},
  humilhado:{tipo:'teo', t:'O rei que louvou', p:['No fim do tempo, o rei levantou os olhos ao céu, e a razão voltou. Ele louvou o Altíssimo, cujo reino é eterno e que faz o que quer no céu e na terra (Dn 4:34-35).','O reino lhe foi devolvido, e ele termina dizendo: louvo o Rei dos céus, que pode humilhar os que andam com orgulho (Dn 4:36-37). É uma das mais belas confissões de um rei pagão na Bíblia.'], src:'Sl 115:3; Dn 4:34-37; Lc 1:51-52; Tg 4:6,10.'}
 },
 endTitle:'O rei humilhado', endText:'O rei Nabucodonosor contou a todos os povos o que o Deus Altíssimo fez com ele. Ele sonhou com uma árvore enorme, que chegava ao céu e alimentava todos os animais. Um anjo desceu e gritou: cortem a árvore, mas deixem o tronco com as raízes, para que todos saibam que o Altíssimo governa os reinos dos homens. Daniel explicou: a árvore é você, ó rei; você será afastado dos homens até reconhecer que Deus governa; deixe os seus pecados e seja bondoso com os pobres. Um ano depois, passeando no palácio, o rei disse: não é esta a grande Babilônia que eu construí com o meu poder, para a minha glória? Na mesma hora, ele perdeu a razão e passou a viver como os animais, comendo capim. Depois de um tempo, ele levantou os olhos ao céu, a razão voltou, e ele louvou o Altíssimo: eu louvo o Rei dos céus, porque ele pode humilhar os orgulhosos.',
 events:[['A carta do rei','Dn 4:1'],['A grande árvore','Dn 4:10'],['Derribai a árvore','Dn 4:14'],['A grande Babilônia','Dn 4:30'],['Comia erva como os bois','Dn 4:33'],['Levantei os meus olhos ao céu','Dn 4:34']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Depôs dos tronos os poderosos e elevou os humildes.','Lc 1:52'],['Humilhai-vos perante o Senhor, e ele vos exaltará.','Tg 4:10'],['Ao Rei dos séculos, imortal, invisível, ao único Deus seja honra e glória.','1Tm 1:17']]},
 promessa:{t:'O Altíssimo governa os reinos dos homens', ref:'Dn 4:17'},
 versiculo:{v:'Pode humilhar aos que andam na soberba', ref:'Dn 4:37'},
 conversa:['Com o que o rei sonhou? (Dn 4:10-11)','O que o rei disse no palácio? (Dn 4:30)','O que aconteceu quando ele levantou os olhos ao céu? (Dn 4:34)'],
 read:'Leiam Daniel 4:28-37 e Tiago 4:6-10. Perguntem: em que áreas eu digo "eu construí" em vez de reconhecer Deus?',
 estudo:{
  leitura:'Provérbios 16:18-19; Daniel 4; Lucas 1:46-55; Atos 12:20-23; Tiago 4:6-10; 1 Pedro 5:5-7',
  interpretar:[
   {q:'O que a árvore cortada com o tronco preservado significava?',
    ops:['Que o rei seria humilhado, mas restaurado depois','Que o rei morreria e o seu filho reinaria no lugar dele','Que a Babilônia seria destruída naquele mesmo ano'],
    com:'Deixai na terra o tronco com as suas raízes (Dn 4:15); o teu reino tornará a ser teu (Dn 4:26).', refs:'Dn 4:15,26'},
   {q:'Qual foi o pecado de Nabucodonosor em Dn 4:30?',
    com:'O orgulho de atribuir a si mesmo a grandeza da Babilônia, para a sua própria glória (Dn 4:30).', refs:'Dn 4:29-30'},
   {q:'Quando a razão do rei voltou?',
    ops:['Quando ele levantou os olhos ao céu','Quando Daniel lhe deu um remédio','Quando os sábios oraram por ele'],
    com:'Levantei os meus olhos ao céu, e tornou-me a vir o meu entendimento (Dn 4:34).', refs:'Dn 4:34-37'}
  ],
  comparar:{t:'Deus humilha o soberbo', passagens:[
    {ref:'Dn 4:37', t:'Pode humilhar aos que andam na soberba.'},
    {ref:'Lc 1:52', t:'Depôs dos tronos os poderosos e elevou os humildes.'},
    {ref:'Tg 4:6', t:'Deus resiste aos soberbos, mas dá graça aos humildes.'}],
   q:'O que essas passagens mostram?',
   com:'Deus derruba o orgulho e levanta quem se humilha diante dele.'},
  cristo:'Nabucodonosor se exaltou e foi humilhado até o chão; quando levantou os olhos ao céu, foi restaurado. Jesus fez o caminho contrário: sendo Rei dos reis, humilhou-se até a cruz, e por isso Deus o exaltou (Fp 2:8-9). Maria cantou que Deus derruba os poderosos e exalta os humildes (Lc 1:52), e Cristo é o Rei cujo domínio é eterno.',
  aplicar:['Agradeça a Deus por uma conquista, reconhecendo que foi ele quem deu.','Levante os olhos ao céu numa situação difícil e louve a Deus.']
 }});

/* ===================== Dn 5 ===================== */
CAPS.push({...EXILIO, id:'dn-05', title:'Daniel 5: a escrita na parede', ref:'Dn 5',
 scenes:[
  {place:'O banquete de Belsazar', ref:'Dn 5:1-6', bg:'palacio', cue:'luto', flags:{noite:true, gente:[{id:'belsazar',nm:'Belsazar',r:'laD',x:200}]},
   hot:[{n:'banquete4',x:300,y:240,label:'Os vasos do templo'}], beats:[
    {nar:'O rei Belsazar deu um grande banquete a mil dos seus grandes. Mandou trazer os vasos de ouro e de prata que Nabucodonosor tinha tirado do templo de Jerusalém, e beberam neles, e deram louvores aos deuses de ouro e de prata.', ref:'Dn 5:1-4'},
    {game:'lacuna', w:'vasos', ops:['livros','escudos']},
    {nar:'Na mesma hora, apareceram uns dedos de mão de homem e escreviam na caiadura da parede do palácio real. Então, se mudou o semblante do rei.', ref:'Dn 5:5-6'},
    {game:'texto', q:'O que Belsazar fez com os vasos do templo?', ops:['Bebeu neles louvando ídolos','Devolveu-os a Jerusalém','Guardou-os com respeito'], ref:'Dn 5:2-4', tip:'Um desprezo ao Deus de Israel.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não humilhaste o teu coração', ref:'Dn 5:10-24', bg:'palacio', cue:'luto', flags:{gente:[{id:'belsazar',nm:'Belsazar',r:'laD',x:170},{...DAN, x:240}]},
   hot:[{n:'aviso',x:300,y:240,label:'Daniel, já idoso'}], beats:[
    {who:'Daniel', t:'E tu, Belsazar, que és seu filho, não humilhaste o teu coração, ainda que soubeste tudo isso. E te levantaste contra o Senhor do céu. E a Deus, em cuja mão está a tua vida e todos os teus caminhos, a ele não glorificaste.', ref:'Dn 5:22-23'},
    {game:'lacuna', w:'coração', ops:['palácio','exército']},
    {game:'texto', q:'Qual foi o pecado de Belsazar, segundo Daniel?', ops:['Não se humilhou, mesmo sabendo o que aconteceu com Nabucodonosor','Era pobre','Não sabia ler'], ref:'Dn 5:22', tip:'Ele sabia de tudo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Mene, Mene, Tequel e Parsim', ref:'Dn 5:25-31', bg:'portas', cue:'luto', flags:{noite:true, gente:[{...DAN, x:200}]},
   hot:[{n:'mene',x:300,y:240,label:'Naquela mesma noite'}], beats:[
    {nar:'Esta, pois, é a escritura que se escreveu: Mene, Mene, Tequel e Parsim. Mene: Contou Deus o teu reino e o acabou. Tequel: Pesado foste na balança e foste achado em falta. Peres: Dividido foi o teu reino e deu-se aos medos e aos persas.', ref:'Dn 5:25-28'},
    {game:'lacuna', w:'balança', ops:['fogueira','torre']},
    {nar:'Mesmo naquela noite, foi morto Belsazar, rei dos caldeus. E Dario, o medo, ocupou o reino.', ref:'Dn 5:30-31'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['O grande banquete de Belsazar','Bebem nos vasos do templo','Os dedos escrevem na parede','Daniel lembra Nabucodonosor','Pesado foste na balança','Naquela mesma noite, Belsazar morre'], ref:'Dn 5', done:'Belsazar zombou do Deus de Israel bebendo nos vasos do templo. Uma mão escreveu o juízo na parede: pesado e achado em falta. Naquela noite a Babilônia caiu diante dos medos e persas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Pesado foste na balança e foste achado em falta', ref:'Dn 5:27'}
  ]}
 ],
 notes:{
  banquete4:{tipo:'hist', t:'Os vasos do templo', p:['Belsazar era filho e corregente de Nabonido, o último rei da Babilônia, e governava a cidade enquanto o pai estava fora; por isso ofereceu a Daniel ser o "terceiro" no reino (Dn 5:7,16,29). Por muito tempo críticos duvidaram dele, até que inscrições babilônicas confirmaram o seu nome.','Em 539 a.C., com o exército persa às portas, ele deu um banquete para mil nobres e mandou trazer os vasos do templo de Jerusalém para beber louvando ídolos (Dn 5:1-4). Era um insulto direto ao Deus de Israel.'], src:'2Cr 36:18; Jr 27:21-22; Dn 1:2; 5:1-6.'},
  aviso:{tipo:'teo', t:'Daniel, já idoso', p:['Os magos não conseguiram ler a escrita. A rainha-mãe lembrou de Daniel, que tinha servido a Nabucodonosor (Dn 5:10-12). Daniel, agora com mais de 80 anos, recusou os presentes (Dn 5:17).','Ele lembrou a história de Nabucodonosor, humilhado até reconhecer o Altíssimo, e disse a Belsazar: você sabia de tudo isso e não humilhou o seu coração; não glorificou o Deus que tem na mão a sua vida (Dn 5:18-23).'], src:'Dn 4; 5:10-24; Lc 12:47-48.'},
  mene:{tipo:'hist', t:'Naquela mesma noite', p:['A escrita era em aramaico, com nomes de pesos: mene (contado), tequel (pesado), parsim (divididos, com um jogo de palavras com "persas") (Dn 5:25-28). Deus contou os dias do reino, pesou o rei e o achou leve demais.','Naquela mesma noite, a Babilônia foi tomada pelos medos e persas, e Belsazar foi morto (Dn 5:30). O historiador Heródoto conta que os persas entraram desviando o rio Eufrates enquanto a cidade festejava. Isaías e Jeremias tinham anunciado essa queda (Is 13; Jr 51).'], src:'Is 13:17-19; 21:9; Jr 51:11,39,57; Dn 5:25-31.'}
 },
 endTitle:'Pesado na balança', endText:'O rei Belsazar deu um grande banquete para mil nobres. Bêbado, mandou trazer os vasos de ouro e prata que Nabucodonosor tinha tirado do templo de Jerusalém, e eles beberam neles, louvando os deuses de ouro, prata, bronze, ferro, madeira e pedra. Naquela hora, apareceram dedos de uma mão humana e escreveram na parede do palácio. O rei ficou pálido e as suas pernas tremiam. Nenhum sábio conseguiu ler. Chamaram Daniel, que disse: ó rei, Deus deu o reino a Nabucodonosor, e quando ele se orgulhou foi humilhado até reconhecer que o Altíssimo governa. Você sabia de tudo isso e não se humilhou; você bebeu nos vasos do templo e não honrou o Deus que tem nas mãos a sua vida. A escrita diz: Mene, Mene, Tequel, Parsim. Deus contou os dias do seu reino e lhe pôs fim; você foi pesado na balança e achado em falta; o seu reino foi dividido e dado aos medos e persas. Naquela mesma noite, Belsazar foi morto.',
 events:[['O banquete de Belsazar','Dn 5:1'],['Os vasos do templo','Dn 5:3'],['Os dedos na parede','Dn 5:5'],['Não humilhaste o coração','Dn 5:22'],['Pesado foste na balança','Dn 5:27'],['Naquela mesma noite','Dn 5:30']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Louco! Esta noite te pedirão a tua alma.','Lc 12:20'],['Caiu, caiu a grande Babilônia.','Ap 18:2'],['A qualquer que muito for dado, muito se lhe pedirá.','Lc 12:48']]},
 promessa:{t:'Deus tem nas mãos a vida de todos', ref:'Dn 5:23'},
 versiculo:{v:'Pesado foste na balança e foste achado em falta', ref:'Dn 5:27'},
 conversa:['O que Belsazar fez com os vasos do templo? (Dn 5:3-4)','Por que Daniel o repreendeu? (Dn 5:22)','O que significa Tequel? (Dn 5:27)'],
 read:'Leiam Daniel 5:18-28 e Lucas 12:16-21. Perguntem: se eu fosse pesado na balança de Deus hoje, o que encontraria?',
 estudo:{
  leitura:'Isaías 13:17-19; Jeremias 51:57; Daniel 4:28-37; 5; Lucas 12:16-21,47-48; Romanos 3:23-24',
  interpretar:[
   {q:'Por que beber nos vasos do templo foi tão grave?',
    ops:['Porque desprezava o Deus de Israel louvando ídolos com objetos santos','Porque os vasos eram muito antigos e podiam se quebrar durante aquela festa','Porque a lei da Babilônia proibia o uso de vasos de ouro em banquetes'],
    com:'Beberam neles, e deram louvores aos deuses de ouro e de prata (Dn 5:4).', refs:'Dn 5:2-4,23'},
   {q:'Por que Belsazar era mais culpado?',
    com:'Porque conhecia a história de Nabucodonosor e mesmo assim não se humilhou (Dn 5:22).', refs:'Dn 5:18-23; Lc 12:47-48'},
   {q:'O que aconteceu naquela mesma noite?',
    ops:['Belsazar foi morto e a Babilônia caiu diante dos medos e persas','Belsazar se arrependeu e devolveu os vasos aos sacerdotes judeus','Daniel foi coroado rei, e o povo judeu voltou para Jerusalém'],
    com:'Mesmo naquela noite, foi morto Belsazar, rei dos caldeus (Dn 5:30).', refs:'Dn 5:30-31'}
  ],
  comparar:{t:'achado em falta', passagens:[
    {ref:'Dn 5:27', t:'Pesado foste na balança e foste achado em falta.'},
    {ref:'Rm 3:23', t:'Todos pecaram e destituídos estão da glória de Deus.'},
    {ref:'Rm 3:24', t:'Sendo justificados gratuitamente pela sua graça.'}],
   q:'O que essas passagens mostram?',
   com:'Todos somos achados em falta diante de Deus, mas a graça em Cristo nos justifica.'},
  cristo:'Belsazar foi pesado na balança e achado em falta. Todos nós, pesados pela justiça de Deus, seríamos achados em falta (Rm 3:23). Jesus é o único que foi pesado e achado perfeito, e ele se pôs no nosso lugar, para que fôssemos justificados gratuitamente pela sua graça (Rm 3:24). Belsazar zombou dos vasos santos; Cristo nos torna vasos para honra (2Tm 2:21).',
  aplicar:['Examine a sua vida diante de Deus e confesse o que precisa ser confessado.','Agradeça porque, em Cristo, a balança de Deus não condena quem crê.']
 }});

})();
