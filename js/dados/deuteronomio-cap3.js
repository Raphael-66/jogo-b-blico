/* Deuteronômio capítulo por capítulo, lote 3: Dt 12 – 18. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, LEVI = {id:'levita', nm:'Levita', r:'laD'};
const SAC = {id:'sacerdote', nm:'Sacerdote', r:'laB'};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200},{id:'hebreus',nm:'Hebreia',k:'woman',r:'laE',x:260}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Dt 12 ===================== */
CAPS.push({...ERA, id:'dt-12', title:'Deuteronômio 12: o lugar que o Senhor escolher', ref:'Dt 12',
 scenes:[
  {place:'Destruireis todos os lugares', ref:'Dt 12:1-4', bg:'campina', cue:'luto', flags:{gente:[{...MOI, x:180}]},
   hot:[{n:'altos',x:300,y:240,label:'Debaixo de toda árvore verde'}], beats:[
    {who:'Moisés', t:'Totalmente destruireis todos os lugares onde as nações que possuireis serviram os seus deuses, sobre as altas montanhas, e sobre os outeiros, e debaixo de toda árvore verde.', ref:'Dt 12:2'},
    {game:'lacuna', w:'montanhas', ops:['cavernas','cidades']},
    {nar:'Assim não fareis ao Senhor, vosso Deus.', ref:'Dt 12:4'},
    {game:'texto', q:'Por que não adorar a Deus nos lugares dos cananeus?', ops:['Para não adorar a Deus do jeito dos ídolos','Porque eram longe','Porque eram pequenos'], ref:'Dt 12:4,30-31', tip:'Assim não fareis ao Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O lugar que o Senhor escolher', ref:'Dt 12:5-14', bg:'tabernaculo', cue:'alianca', flags:{fogo:true, gente:[{...SAC, x:150},...HEB.slice(0,2).map((h,i) => ({...h, x:230 + i*60}))]},
   hot:[{n:'lugar',x:300,y:250,label:'Para ali pôr o seu nome'}], beats:[
    {who:'Moisés', t:'Mas buscareis o lugar que o Senhor, vosso Deus, escolher de todas as vossas tribos, para ali pôr o seu nome, e sua habitação buscareis, e ali vireis.', ref:'Dt 12:5'},
    {game:'lacuna', w:'nome', ops:['trono','exército']},
    {nar:'E ali comereis perante o Senhor, vosso Deus, e vos alegrareis em tudo em que puserdes a vossa mão, vós e as vossas casas.', ref:'Dt 12:7'},
    {game:'texto', q:'Como devia ser a adoração no lugar escolhido?', ops:['Com alegria, com toda a casa','Em silêncio e tristeza','Só pelos sacerdotes'], ref:'Dt 12:7,12', tip:'Vos alegrareis.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O sangue é a vida', ref:'Dt 12:15-32', bg:'tendas', cue:'sonho', flags:{gente:[{...LEVI, x:150},{id:'israelita',nm:'Israelita',r:'laC',x:240}]},
   hot:[{n:'sangue',x:300,y:240,label:'Não comereis o sangue'}], beats:[
    {who:'Moisés', t:'Somente esforça-te para que não comas o sangue, pois o sangue é a vida; pelo que não comerás a vida com a carne.', ref:'Dt 12:23'},
    {game:'lacuna', w:'vida', ops:['gordura','lã']},
    {nar:'Tudo o que eu te ordeno, observarás para fazer; nada lhe acrescentarás, nem diminuirás.', ref:'Dt 12:32'},
    {game:'classificar', prompt:'Permitido ou proibido?', cats:['Permitido','Proibido'], ref:'Dt 12', done:'A adoração devia ser no lugar e do jeito que Deus mandou; a carne comum podia ser comida em casa, sem o sangue.', items:[
      {t:'Comer carne em casa, em qualquer lugar', c:'Permitido', ref:'Dt 12:15'},
      {t:'Alegrar-se perante o Senhor com o levita', c:'Permitido', ref:'Dt 12:12,18'},
      {t:'Comer o sangue', c:'Proibido', ref:'Dt 12:23'},
      {t:'Imitar como os cananeus serviam aos deuses', c:'Proibido', ref:'Dt 12:30-31'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O lugar que o Senhor, vosso Deus, escolher... para ali pôr o seu nome', ref:'Dt 12:5'}
  ]}
 ],
 notes:{
  altos:{tipo:'hist', t:'Debaixo de toda árvore verde', p:['Os cananeus adoravam nos "altos", em montes e bosques, com colunas de pedra e postes de Aserá (Dt 12:2-3). Israel devia destruí-los e não adorar ao Senhor da mesma forma (Dt 12:4,31).','A pior prática era queimar filhos aos deuses (Dt 12:31). Os livros dos Reis mostram que os "altos" foram uma ferida aberta em Israel por séculos (1Rs 14:23; 2Rs 23:13-15).'], src:'Dt 12:1-4,29-31; 1Rs 14:23; 2Rs 17:9-11; 23:13-15.'},
  lugar:{tipo:'teo', t:'Para ali pôr o seu nome', p:['Deus escolheria um lugar para pôr o seu nome: primeiro Siló, depois Jerusalém (Jr 7:12; 1Rs 8:29). Ali viriam com ofertas, dízimos e primícias (Dt 12:5-6).','A adoração era uma festa: comer perante o Senhor e alegrar-se com a família, os servos e o levita (Dt 12:7,12). Henry diz que a obra para Deus deve ser feita com santa alegria. Jesus disse à samaritana que viria a hora em que se adoraria em espírito e em verdade, não só num monte (Jo 4:21-24).'], src:'Dt 12:5-14; 1Rs 8:29; Jr 7:12; Jo 4:21-24; Matthew Henry, Comentário sobre Deuteronômio 12.'},
  sangue:{tipo:'teo', t:'Não comereis o sangue', p:['Na terra, as pessoas poderiam matar e comer carne em casa, longe do santuário, mas sem o sangue, derramado na terra como água (Dt 12:15-16,20-25). O sangue representava a vida, que pertence a Deus (Lv 17:11).','O capítulo termina com o princípio: nada acrescentarás, nem diminuirás (Dt 12:32). Henry lembra que, comendo ou bebendo, devemos fazer tudo para a glória de Deus (1Co 10:31).'], src:'Gn 9:4; Lv 17:10-14; Dt 12:15-28,32; At 15:20; 1Co 10:31; Matthew Henry, Comentário sobre Deuteronômio 12.'}
 },
 endTitle:'O lugar do nome', endText:'Na terra, Israel devia destruir os altos dos cananeus e não adorar a Deus do jeito deles. Deus escolheria um lugar para pôr o seu nome, e ali o povo traria ofertas e dízimos e comeria com alegria perante o Senhor, com a família, os servos e o levita. A carne comum podia ser comida em casa, mas nunca o sangue, porque o sangue é a vida. E nada se acrescentaria nem tiraria da palavra.',
 events:[['Destruir os altos','Dt 12:2'],['Assim não fareis ao Senhor','Dt 12:4'],['O lugar que o Senhor escolher','Dt 12:5'],['Vos alegrareis','Dt 12:7'],['O sangue é a vida','Dt 12:23'],['Nada acrescentarás','Dt 12:32']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A hora vem, em que nem neste monte nem em Jerusalém adorareis o Pai.','Jo 4:21'],['Os verdadeiros adoradores adorarão o Pai em espírito e em verdade.','Jo 4:23'],['Portanto, quer comais, quer bebais... fazei tudo para glória de Deus.','1Co 10:31']]},
 promessa:{t:'Deus escolhe onde se encontrar com o seu povo', ref:'Dt 12:5; Jo 4:23'},
 versiculo:{v:'O lugar que o Senhor, vosso Deus, escolher... para ali pôr o seu nome', ref:'Dt 12:5'},
 conversa:['O que Israel devia fazer com os altos? (Dt 12:2-3)','Como era a adoração no lugar escolhido? (Dt 12:7)','Por que não comer o sangue? (Dt 12:23)'],
 read:'Leiam Deuteronômio 12:5-7 e João 4:19-24. Perguntem: onde e como Deus quer ser adorado hoje?',
 estudo:{
  leitura:'Deuteronômio 12; 1 Reis 8:27-30; João 4:19-24; 1 Coríntios 10:31',
  interpretar:[
   {q:'Por que um só lugar de sacrifício?',
    ops:['Para proteger a adoração pura e unir o povo','Para que os sacerdotes controlassem o dinheiro','Para que as outras cidades não crescessem'],
    com:'Nos altos, o culto ao Senhor logo se misturava com Baal (Dt 12:4,30). Um só lugar, escolhido por Deus, guardava a adoração verdadeira.', refs:'Dt 12:4-14,29-31'},
   {q:'O que a alegria tem a ver com adoração?',
    com:'Deus mandou comer e se alegrar perante ele, com toda a casa, os servos e o levita (Dt 12:7,12,18). A adoração bíblica é celebração da bondade de Deus.', refs:'Dt 12:7,12,18; Sl 100:2'},
   {q:'Qual o princípio de Dt 12:32?',
    ops:['Não acrescentar nem tirar nada do que Deus ordenou','Mudar o que for preciso, conforme o costume de cada lugar','Guardar só os mandamentos que fazem sentido para nós'],
    com:'Tudo o que eu te ordeno... nada lhe acrescentarás, nem diminuirás (Dt 12:32). A adoração segue a palavra de Deus.', refs:'Dt 4:2; 12:32; Ap 22:18-19'}
  ],
  comparar:{t:'o lugar', passagens:[
    {ref:'Dt 12:5', t:'O lugar que o Senhor... escolher... para ali pôr o seu nome.'},
    {ref:'1Rs 8:29', t:'Para este lugar, do qual disseste: o meu nome estará ali.'},
    {ref:'Jo 2:21', t:'Mas ele falava do templo do seu corpo.'}],
   q:'O que essas passagens mostram?',
   com:'O lugar do nome foi o templo de Jerusalém; Jesus disse que o verdadeiro templo é o seu corpo.'},
  cristo:'Deus escolheu um lugar para pôr o seu nome e encontrar o seu povo. Em Jesus, o nome de Deus habitou entre nós (Jo 1:14); ele chamou o próprio corpo de templo (Jo 2:19-21). Agora o encontro com Deus não depende de um monte, mas de vir a ele em espírito e em verdade (Jo 4:23).',
  aplicar:['Prepare o próximo culto como uma festa diante de Deus, com alegria.','Há algo na sua adoração que segue mais o costume do que a palavra?']
 }});

/* ===================== Dt 13 ===================== */
CAPS.push({...ERA, id:'dt-13', title:'Deuteronômio 13: o falso profeta e a sedução', ref:'Dt 13',
 scenes:[
  {place:'Ainda que o sinal aconteça', ref:'Dt 13:1-5', bg:'arraial', cue:'luto', flags:{gente:[{id:'profeta',nm:'Falso profeta',k:'old',r:'laE',x:150},...HEB.slice(0,2).map((h,i) => ({...h, x:240 + i*60}))]},
   hot:[{n:'prova',x:300,y:240,label:'O Senhor vos prova'}], beats:[
    {who:'Moisés', t:'Quando profeta ou sonhador de sonhos se levantar no meio de ti e te der um sinal ou prodígio, e suceder o tal sinal, e disser: Vamos após outros deuses, não ouvirás as palavras daquele profeta.', ref:'Dt 13:1-3'},
    {game:'lacuna', w:'sinal', ops:['pão','cântico']},
    {nar:'Porquanto o Senhor, vosso Deus, vos prova, para saber se amais o Senhor, vosso Deus, com todo o vosso coração.', ref:'Dt 13:3'},
    {game:'texto', q:'O que provava que o profeta era falso?', ops:['Chamar para outros deuses, mesmo com sinais','Não ter barba','Ser de outra tribo'], ref:'Dt 13:1-3', tip:'O conteúdo importa mais que o milagre.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Teu irmão, teu amigo', ref:'Dt 13:6-11', bg:'tendas', cue:'luto', flags:{gente:[{id:'amigo',nm:'Amigo',r:'laC',x:160},{id:'israelita',nm:'Israelita',r:'laD',x:240}]},
   hot:[{n:'amigo',x:300,y:240,label:'Em segredo'}], beats:[
    {who:'Moisés', t:'Quando te incitar teu irmão, ou teu filho, ou tua mulher, ou teu amigo, que te é como a tua alma, dizendo-te em segredo: Vamos e sirvamos a outros deuses, não consentirás com ele.', ref:'Dt 13:6-8'},
    {game:'lacuna', w:'segredo', ops:['voz alta','festa']},
    {game:'texto', q:'Quem poderia ser usado para desviar o coração?', ops:['Até o irmão, a esposa ou o amigo mais íntimo','Só estrangeiros','Só reis'], ref:'Dt 13:6', tip:'A tentação muitas vezes vem de perto.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Inquirirás bem', ref:'Dt 13:12-18', bg:'arraial', cue:'alianca', flags:{gente:[{id:'juiz',nm:'Juiz',k:'old',r:'laD',x:170},{...LEVI, x:250}]},
   hot:[{n:'inquirir',x:300,y:240,label:'Inquirir, perguntar, examinar'}], beats:[
    {who:'Moisés', t:'Então, inquirirás, e informar-te-ás, e com diligência perguntarás; e eis que, sendo verdade e certo que se fez tal abominação no meio de ti...', ref:'Dt 13:14'},
    {game:'lacuna', w:'diligência', ops:['pressa','raiva']},
    {game:'ordem', prompt:'Ponha os passos diante de um boato de idolatria em ordem.', items:['Ouve-se que uma cidade foi seduzida','Inquirir e informar-se','Perguntar com diligência','Confirmar se é verdade','Só então julgar'], ref:'Dt 13:12-15', done:'Nenhum juízo por boato: primeiro investigar com cuidado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor, vosso Deus, vos prova, para saber se amais o Senhor, vosso Deus', ref:'Dt 13:3'}
  ]}
 ],
 notes:{
  prova:{tipo:'teo', t:'O Senhor vos prova', p:['Um sinal que se cumpre não prova que o profeta é de Deus. Se ele chama para outros deuses, é falso (Dt 13:1-3). O teste é a fidelidade à palavra de Deus, não o espetáculo.','Deus permite essas situações para provar se o povo o ama de todo o coração (Dt 13:3). Jesus avisou sobre falsos cristos que fariam grandes sinais (Mt 24:24), e Paulo, sobre um "outro evangelho", mesmo pregado por um anjo (Gl 1:8).'], src:'Dt 13:1-5; 18:20-22; Mt 24:24; Gl 1:8; 1Jo 4:1.'},
  amigo:{tipo:'teo', t:'Em segredo', p:['A sedução mais perigosa podia vir de dentro de casa: irmão, filho, esposa, amigo íntimo, falando em segredo (Dt 13:6). O amor a Deus precisava vir antes de todo outro amor.','Henry diz que não devemos, para agradar amigos, quebrar a lei de Deus. Jesus disse: quem ama o pai ou a mãe mais do que a mim não é digno de mim (Mt 10:37). Henry também observa que, na era cristã, a disciplina é espiritual: a igreja não usa a espada (compare 1Co 5:12-13).'], src:'Dt 13:6-11; Mt 10:34-37; 1Co 5:11-13; Matthew Henry, Comentário sobre Deuteronômio 13.'},
  inquirir:{tipo:'hist', t:'Inquirir, perguntar, examinar', p:['Antes de qualquer juízo sobre uma cidade acusada de idolatria, era preciso inquirir, informar-se e perguntar com diligência (Dt 13:14). Boato não bastava.','A lei protegia contra acusações falsas: o mesmo cuidado aparece na exigência de duas ou três testemunhas (Dt 17:6; 19:15). Paulo aplica esse princípio na igreja (2Co 13:1).'], src:'Dt 13:12-18; 17:4-6; 19:15-19; 2Co 13:1.'}
 },
 endTitle:'Não ouvirás', endText:'Moisés avisou: se um profeta der um sinal que se cumpra, mas chamar para outros deuses, não o ouvirás; é Deus provando se o amas de todo o coração. Mesmo que quem te seduza seja teu irmão, teu filho, tua esposa ou teu amigo mais íntimo, falando em segredo, não consentirás. E diante de um boato de idolatria numa cidade, era preciso investigar com cuidado antes de qualquer juízo.',
 events:[['Sinal ou prodígio','Dt 13:1'],['Vamos após outros deuses','Dt 13:2'],['O Senhor vos prova','Dt 13:3'],['Teu amigo, em segredo','Dt 13:6'],['Não consentirás','Dt 13:8'],['Inquirirás com diligência','Dt 13:14']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque surgirão falsos cristos e falsos profetas e farão tão grandes sinais e prodígios que, se possível fora, enganariam até os escolhidos.','Mt 24:24'],['Mas, ainda que nós mesmos ou um anjo do céu vos anuncie outro evangelho... seja anátema.','Gl 1:8'],['Provai se os espíritos são de Deus.','1Jo 4:1']]},
 promessa:{t:'Quem se apega a Deus é guardado do engano', ref:'Dt 13:4; 1Jo 4:4'},
 versiculo:{v:'O Senhor, vosso Deus, vos prova, para saber se amais o Senhor, vosso Deus', ref:'Dt 13:3'},
 conversa:['Um sinal que se cumpre prova que o profeta é de Deus? (Dt 13:1-3)','Quem poderia tentar desviar o coração? (Dt 13:6)','O que fazer antes de julgar um boato? (Dt 13:14)'],
 read:'Leiam Deuteronômio 13:1-4 e 1 João 4:1-6. Perguntem: como provo o que ouço sobre Deus?',
 estudo:{
  leitura:'Deuteronômio 13; Mateus 24:23-25; Gálatas 1:6-9; 1 João 4:1-6',
  interpretar:[
   {q:'Qual o critério para provar um profeta em Dt 13?',
    ops:['Se ele leva ao Deus verdadeiro e à sua palavra','Se os sinais que ele faz acontecem mesmo, venham de onde vierem','Se o povo gosta dele e muitos o seguem'],
    com:'Mesmo com sinal cumprido, se diz "vamos após outros deuses", é falso (Dt 13:1-3).', refs:'Dt 13:1-5; Gl 1:8'},
   {q:'Por que Deus permitiria um falso sinal?',
    com:'Para provar o amor do povo: se amais o Senhor de todo o coração (Dt 13:3). A fidelidade se mostra quando algo impressionante tenta nos afastar.', refs:'Dt 8:2; 13:3; Tg 1:12'},
   {q:'Como essa lei se aplica hoje?',
    ops:['Pela disciplina espiritual e pela firmeza na verdade, não pela espada','Pela força da lei e pelo castigo físico de quem ensina o erro','Pelo silêncio diante do erro, para que haja paz entre todos'],
    com:'A igreja não executa ninguém; ela ensina, adverte e, se preciso, disciplina (1Co 5:12-13; Tt 3:10).', refs:'1Co 5:11-13; Tt 3:10'}
  ],
  comparar:{t:'falsos profetas', passagens:[
    {ref:'Dt 13:3', t:'Não ouvirás as palavras daquele profeta.'},
    {ref:'Mt 7:15', t:'Acautelai-vos dos falsos profetas, que vêm até vós vestidos como ovelhas.'},
    {ref:'1Jo 4:1', t:'Provai se os espíritos são de Deus.'}],
   q:'O que essas passagens mostram?',
   com:'O povo de Deus sempre precisou provar o que ouve. O critério é a fidelidade ao Deus verdadeiro e a Cristo.'},
  cristo:'Moisés avisou sobre profetas que fariam sinais para afastar do Senhor. Jesus fez sinais que sempre levaram ao Pai (Jo 5:36; 14:10), e avisou sobre falsos cristos (Mt 24:24). O teste final é confessar que Jesus Cristo veio em carne (1Jo 4:2).',
  aplicar:['Antes de aceitar um ensino porque "funciona", compare-o com a Escritura.','Há alguém próximo puxando você para longe de Deus? Ore e tome uma decisão.']
 }});

/* ===================== Dt 14–15 ===================== */
CAPS.push({...ERA, id:'dt-14', title:'Deuteronômio 14–15: dízimos e o ano da remissão', ref:'Dt 14–15',
 scenes:[
  {place:'O dízimo com alegria', ref:'Dt 14:22-29', bg:'tabernaculo', cue:'alianca', flags:{fogo:true, gente:[{id:'israelita',nm:'Israelita',r:'laC',x:130},{...LEVI, x:210},{id:'viuva',nm:'Viúva',k:'woman',r:'laE',x:280}]},
   hot:[{n:'dizimo',x:300,y:250,label:'Para aprender a temer'}], beats:[
    {who:'Moisés', t:'Certamente darás os dízimos de toda a novidade da tua semente; e, perante o Senhor, teu Deus, comerás, para que aprendas a temer ao Senhor, teu Deus, todos os dias.', ref:'Dt 14:22-23'},
    {game:'lacuna', w:'dízimos', ops:['tijolos','espadas']},
    {nar:'Ao fim de três anos, o dízimo ficaria na cidade, e viriam o levita, o estrangeiro, o órfão e a viúva, e comeriam e se fartariam.', ref:'Dt 14:28-29'},
    {game:'texto', q:'Quem comia o dízimo do terceiro ano?', ops:['O levita, o estrangeiro, o órfão e a viúva','Só o rei','Só o dono da colheita'], ref:'Dt 14:29', tip:'O dízimo também cuidava dos pobres.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O ano da remissão', ref:'Dt 15:1-11', bg:'tendas', cue:'sonho', flags:{gente:[{id:'credor',nm:'Credor',k:'old',r:'laD',x:150},{id:'pobre',nm:'Pobre',r:'laC',x:240}]},
   hot:[{n:'remissao',x:300,y:240,label:'Abrirás a tua mão'}], beats:[
    {who:'Moisés', t:'Ao fim dos sete anos, farás remissão. Todo credor que emprestou ao seu próximo o remitirá; não o exigirá do seu próximo ou do seu irmão, pois a remissão do Senhor é apregoada.', ref:'Dt 15:1-2'},
    {game:'lacuna', w:'remissão', ops:['cobrança','guerra']},
    {who:'Moisés', t:'Livremente lhe abrirás a tua mão, e livremente lhe emprestarás o que lhe falta. Pois nunca cessará o pobre do meio da terra.', ref:'Dt 15:8,11'},
    {game:'texto', q:'O que fazia o credor no sétimo ano?', ops:['Perdoava a dívida do irmão','Dobrava os juros','Tomava a terra'], ref:'Dt 15:1-2', tip:'Remissão quer dizer liberação.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não o despedirás vazio', ref:'Dt 15:12-18', bg:'tendas', cue:'alianca', flags:{gente:[{id:'servo',nm:'Servo',r:'laD',x:160},{id:'senhor',nm:'Senhor da casa',k:'old',r:'laC',x:240}]},
   hot:[{n:'servo',x:300,y:240,label:'Lembra-te que foste servo'}], beats:[
    {who:'Moisés', t:'E, quando o despedires livre, não o despedirás vazio. Liberalmente o fornecerás do teu rebanho, e da tua eira, e do teu lagar. E lembrar-te-ás de que foste servo na terra do Egito.', ref:'Dt 15:13-15'},
    {game:'lacuna', w:'vazio', ops:['cedo','sozinho']},
    {game:'classificar', prompt:'O que acontecia no sétimo ano?', cats:['Lei de Dt 15','Não está na lei'], ref:'Dt 15', done:'O sétimo ano era um recomeço para o devedor e para o servo hebreu.', items:[
      {t:'Perdão da dívida do irmão', c:'Lei de Dt 15', ref:'Dt 15:2'},
      {t:'O servo hebreu sai livre', c:'Lei de Dt 15', ref:'Dt 15:12'},
      {t:'O servo recebe do rebanho e da colheita', c:'Lei de Dt 15', ref:'Dt 15:14'},
      {t:'O credor toma a casa do pobre', c:'Não está na lei', ref:'Dt 15:7-9'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Livremente lhe abrirás a tua mão', ref:'Dt 15:8'}
  ]}
 ],
 notes:{
  dizimo:{tipo:'teo', t:'Para aprender a temer', p:['Dt 14 começa com os animais limpos e imundos (repetindo Levítico 11) e passa ao dízimo. O dízimo era comido perante o Senhor, numa festa com a família e o levita, para que aprendessem a temer ao Senhor todos os dias (Dt 14:22-27).','A cada três anos, o dízimo ficava na cidade para o levita, o estrangeiro, o órfão e a viúva (Dt 14:28-29). Dar era adoração e era cuidado com os pobres.'], src:'Lv 11; 27:30-32; Dt 14:1-29; 26:12-13.'},
  remissao:{tipo:'teo', t:'Abrirás a tua mão', p:['A cada sete anos, as dívidas entre israelitas eram perdoadas (Dt 15:1-2). Deus avisou contra o coração mesquinho que deixasse de emprestar porque o sétimo ano estava perto (Dt 15:9).','"Nunca cessará o pobre": por isso, abre a mão (Dt 15:11). Jesus citou isso (Mt 26:11). Henry diz que é terrível ter contra nós, com razão, o clamor do pobre, e lembra que somos devedores à justiça divina sem ter com que pagar.'], src:'Dt 15:1-11; Mt 6:12; 18:23-35; 26:11; Matthew Henry, Comentário sobre Deuteronômio 15.'},
  servo:{tipo:'hist', t:'Lembra-te que foste servo', p:['O hebreu que se vendia como servo por dívida servia seis anos e saía livre no sétimo (Dt 15:12). Não podia sair de mãos vazias: o senhor lhe dava do rebanho, da eira e do lagar (Dt 15:13-14).','O motivo: lembra-te que foste servo no Egito, e o Senhor te resgatou (Dt 15:15). Se o servo quisesse ficar por amor, tinha a orelha furada na porta e ficava para sempre (Dt 15:16-17; compare Sl 40:6).'], src:'Êx 21:2-6; Dt 15:12-18; Sl 40:6-8; Jr 34:8-17.'}
 },
 endTitle:'Mão aberta', endText:'Moisés ensinou a dar o dízimo e comê-lo perante o Senhor com alegria, para aprender a temê-lo; a cada três anos, o dízimo ficava para o levita, o estrangeiro, o órfão e a viúva. A cada sete anos, as dívidas entre irmãos eram perdoadas, e ninguém devia fechar a mão ao pobre. O servo hebreu saía livre no sétimo ano, e não de mãos vazias, porque Israel também tinha sido servo no Egito.',
 events:[['Animais limpos e imundos','Dt 14:3-21'],['O dízimo perante o Senhor','Dt 14:23'],['O dízimo do terceiro ano','Dt 14:28'],['A remissão do sétimo ano','Dt 15:1'],['Abrirás a tua mão','Dt 15:8'],['Não o despedirás vazio','Dt 15:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E perdoa-nos as nossas dívidas, assim como nós perdoamos aos nossos devedores.','Mt 6:12'],['Porque sempre tendes os pobres convosco.','Mt 26:11'],['Deus ama ao que dá com alegria.','2Co 9:7']]},
 promessa:{t:'Deus abençoa a mão aberta', ref:'Dt 15:10; 2Co 9:7-8'},
 versiculo:{v:'Livremente lhe abrirás a tua mão', ref:'Dt 15:8'},
 conversa:['Para que servia comer o dízimo perante o Senhor? (Dt 14:23)','O que acontecia com as dívidas no sétimo ano? (Dt 15:1-2)','Por que o servo não saía vazio? (Dt 15:14-15)'],
 read:'Leiam Deuteronômio 15:7-11 e Mateus 18:21-35. Perguntem: a quem eu preciso "abrir a mão" ou perdoar?',
 estudo:{
  leitura:'Deuteronômio 14:22 – 15:18; Mateus 6:12; 18:21-35; 2 Coríntios 9:6-9',
  interpretar:[
   {q:'O que o dízimo ensinava?',
    ops:['A temer a Deus e a se alegrar com ele, cuidando dos pobres','A guardar uma reserva para a velhice, sem depender de ninguém','A sustentar o rei e o seu exército nos tempos de guerra'],
    com:'Para que aprendas a temer ao Senhor (Dt 14:23); e o terceiro ano alimentava o levita, o órfão, a viúva e o estrangeiro (Dt 14:29).', refs:'Dt 14:22-29'},
   {q:'Qual era o perigo que Deus previu em Dt 15:9?',
    com:'Um coração mesquinho que deixasse de emprestar porque o ano da remissão estava perto. Deus via o coração, não só a regra.', refs:'Dt 15:7-11'},
   {q:'Por que lembrar do Egito ao libertar o servo?',
    ops:['Porque Deus resgatou Israel da servidão','Porque os servos hebreus tinham vindo de lá','Porque o Egito também libertava os servos'],
    com:'Lembrar-te-ás de que foste servo... e o Senhor te resgatou (Dt 15:15). A graça recebida vira generosidade.', refs:'Dt 15:15; Mt 18:32-33'}
  ],
  comparar:{t:'perdão de dívidas', passagens:[
    {ref:'Dt 15:2', t:'Todo credor que emprestou ao seu próximo o remitirá.'},
    {ref:'Mt 6:12', t:'Perdoa-nos as nossas dívidas, assim como nós perdoamos aos nossos devedores.'},
    {ref:'Cl 2:14', t:'Havendo riscado a cédula que era contra nós.'}],
   q:'O que essas passagens mostram?',
   com:'A remissão do sétimo ano antecipava o perdão de Deus, que Cristo realizou cancelando a nossa dívida.'},
  cristo:'No sétimo ano, as dívidas eram perdoadas e o servo saía livre, com as mãos cheias. Jesus anunciou "o ano aceitável do Senhor" (Lc 4:18-19) e riscou a dívida que era contra nós (Cl 2:14). Livres e ricos de graça, aprendemos a perdoar e a abrir a mão.',
  aplicar:['Perdoe uma "dívida" (ofensa ou valor) que você vem cobrando.','Separe algo para alguém necessitado esta semana, com alegria.']
 }});

/* ===================== Dt 16:1-17 ===================== */
CAPS.push({...ERA, id:'dt-15', title:'Deuteronômio 16: as três festas de peregrinação', ref:'Dt 16:1-17',
 scenes:[
  {place:'A Páscoa no lugar escolhido', ref:'Dt 16:1-8', bg:'portas', cue:'sonho', flags:{sangue:true, gente:[{id:'pai',nm:'Pai',r:'laD',x:170},{id:'filho',nm:'Filho',s:.7,b:false,r:'laC',x:240}]},
   hot:[{n:'pascoa',x:300,y:240,label:'Pão da aflição'}], beats:[
    {who:'Moisés', t:'Guarda o mês de abibe e celebra a Páscoa ao Senhor, teu Deus; porque, no mês de abibe, o Senhor, teu Deus, te tirou do Egito, de noite.', ref:'Dt 16:1'},
    {game:'lacuna', w:'abibe', ops:['inverno','outono']},
    {nar:'Sete dias comerás pães asmos, pão de aflição, para que te lembres do dia da tua saída da terra do Egito, todos os dias da tua vida.', ref:'Dt 16:3'},
    {game:'texto', q:'Por que o pão asmo se chamava "pão de aflição"?', ops:['Lembrava a saída apressada do Egito','Era amargo de propósito','Era feito por escravos'], ref:'Dt 16:3', tip:'Saíram às pressas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Sete semanas', ref:'Dt 16:9-12', bg:'cevada', cue:'abraao', flags:{gente:[{id:'ceifeiro',nm:'Ceifeiro',r:'laD',x:150},{id:'viuva',nm:'Viúva',k:'woman',r:'laE',x:230}]},
   hot:[{n:'semanas',x:300,y:250,label:'Alegra-te'}], beats:[
    {who:'Moisés', t:'Sete semanas contarás; e alegrar-te-ás perante o Senhor, teu Deus, tu, e o teu filho, e a tua filha, e o teu servo, e a tua serva, e o levita, e o estrangeiro, e o órfão, e a viúva.', ref:'Dt 16:9-11'},
    {game:'lacuna', w:'semanas', ops:['luas','anos']},
    {game:'texto', q:'Quem devia se alegrar na festa das Semanas?', ops:['Toda a casa, servos, levita, estrangeiro, órfão e viúva','Só o pai','Só os sacerdotes'], ref:'Dt 16:11', tip:'Uma festa sem excluídos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não aparecerá vazio', ref:'Dt 16:13-17', bg:'tendas', cue:'alianca', flags:{gente:HEB.map((h,i) => ({...h, x:130 + i*70}))},
   hot:[{n:'tabernaculos',x:300,y:240,label:'Somente alegre'}], beats:[
    {who:'Moisés', t:'A festa dos tabernáculos guardarás sete dias. Porque o Senhor, teu Deus, te há de abençoar em toda a tua novidade e em toda a obra das tuas mãos; pelo que somente estarás alegre.', ref:'Dt 16:13,15'},
    {game:'lacuna', w:'alegre', ops:['cansado','calado']},
    {nar:'Três vezes no ano todo varão aparecerá perante o Senhor, no lugar que escolher; porém não aparecerá vazio perante o Senhor; cada um, conforme o dom da sua mão.', ref:'Dt 16:16-17'},
    {game:'ordem', prompt:'Ponha as três festas na ordem do ano.', items:['Páscoa e pães asmos (mês de abibe)','Semanas (sete semanas depois)','Tabernáculos (depois da colheita)'], ref:'Dt 16:1-16', done:'Três vezes por ano, todo Israel subia ao lugar que Deus escolheu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor, teu Deus, te há de abençoar... pelo que somente estarás alegre', ref:'Dt 16:15'}
  ]}
 ],
 notes:{
  pascoa:{tipo:'teo', t:'Pão da aflição', p:['A Páscoa no mês de abibe (março–abril) devia ser celebrada no lugar escolhido por Deus, não em qualquer cidade (Dt 16:2,5-6). Os pães asmos eram "pão de aflição", lembrando a saída às pressas (Dt 16:3).','O objetivo: lembrar o dia da saída do Egito todos os dias da vida (Dt 16:3). Jesus celebrou a Páscoa em Jerusalém e deu a ela um novo sentido: fazei isto em memória de mim (Lc 22:19).'], src:'Êx 12; Dt 16:1-8; Lc 22:7-20; 1Co 5:7-8.'},
  semanas:{tipo:'teo', t:'Alegra-te', p:['Sete semanas depois do início da colheita vinha a festa das Semanas (Pentecostes), com ofertas voluntárias segundo a bênção recebida (Dt 16:9-10).','A alegria devia incluir todos: filhos, servos, levita, estrangeiro, órfão e viúva (Dt 16:11). Henry observa que o nosso dever deve ser também o nosso prazer e alegria. Foi numa festa de Pentecostes que o Espírito foi derramado (At 2:1-4).'], src:'Lv 23:15-21; Dt 16:9-12; At 2:1-11; Matthew Henry, Comentário sobre Deuteronômio 16.'},
  tabernaculos:{tipo:'teo', t:'Somente alegre', p:['Depois da colheita, sete dias de festa dos Tabernáculos (Dt 16:13-15). O mandamento é curioso: estarás somente alegre (Dt 16:15).','Três vezes por ano, os homens subiam ao lugar escolhido, e ninguém aparecia de mãos vazias: cada um conforme a bênção que recebeu (Dt 16:16-17). Paulo diz o mesmo: cada um contribua segundo propôs no coração (2Co 9:7).'], src:'Lv 23:33-43; Dt 16:13-17; Jo 7:37-39; 2Co 9:6-7.'}
 },
 endTitle:'Três festas de alegria', endText:'Moisés repetiu as três festas de peregrinação. A Páscoa, no mês de abibe, com sete dias de pão de aflição, lembrava a saída do Egito. Sete semanas depois, a festa das Semanas reunia toda a casa, com o levita, o estrangeiro, o órfão e a viúva. Depois da colheita, sete dias de Tabernáculos, para estar somente alegre. Três vezes por ano, cada um subia ao lugar escolhido, e ninguém aparecia de mãos vazias.',
 events:[['O mês de abibe','Dt 16:1'],['Pão de aflição','Dt 16:3'],['Sete semanas','Dt 16:9'],['Alegrar-te-ás com o órfão e a viúva','Dt 16:11'],['Somente estarás alegre','Dt 16:15'],['Não aparecerá vazio','Dt 16:16']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque Cristo, nossa Páscoa, foi sacrificado por nós.','1Co 5:7'],['E, cumprindo-se o dia de Pentecostes, estavam todos reunidos no mesmo lugar.','At 2:1'],['Cada um contribua segundo propôs no seu coração; não com tristeza ou por necessidade.','2Co 9:7']]},
 promessa:{t:'Deus abençoa a obra das mãos do seu povo', ref:'Dt 16:15'},
 versiculo:{v:'O Senhor, teu Deus, te há de abençoar... pelo que somente estarás alegre', ref:'Dt 16:15'},
 conversa:['Por que o pão asmo era "pão de aflição"? (Dt 16:3)','Quem se alegrava na festa das Semanas? (Dt 16:11)','Como cada um devia aparecer diante do Senhor? (Dt 16:16-17)'],
 read:'Leiam Deuteronômio 16:11-17 e Atos 2:1-4. Perguntem: quem posso incluir na minha alegria?',
 estudo:{
  leitura:'Levítico 23; Deuteronômio 16:1-17; Lucas 22:7-20; Atos 2:1-11; 2 Coríntios 9:6-8',
  interpretar:[
   {q:'O que as três festas tinham em comum?',
    ops:['Eram no lugar escolhido e com alegria diante de Deus','Eram só para os sacerdotes, dentro do santuário','Eram no inverno, quando não havia trabalho no campo'],
    com:'Todas eram no lugar que o Senhor escolhesse (Dt 16:2,11,15) e marcadas por lembrança e alegria.', refs:'Dt 16:1-17'},
   {q:'Por que incluir o órfão, a viúva e o estrangeiro?',
    com:'Porque a alegria de Israel nascia da graça recebida no Egito; quem foi servo deve abrir a mesa (Dt 16:11-12).', refs:'Dt 16:11-14; Lc 14:12-14'},
   {q:'O que significa "não aparecerá vazio"?',
    ops:['Cada um traz uma oferta conforme a bênção recebida','Todos trazem a mesma quantia, sejam ricos ou pobres','Ninguém entra na festa se não vestir uma roupa nova'],
    com:'Cada um conforme o dom da sua mão, conforme a bênção do Senhor (Dt 16:17).', refs:'Dt 16:16-17; 2Co 9:7'}
  ],
  comparar:{t:'as festas', passagens:[
    {ref:'Dt 16:1', t:'Celebra a Páscoa ao Senhor, teu Deus.'},
    {ref:'1Co 5:7', t:'Cristo, nossa Páscoa, foi sacrificado por nós.'},
    {ref:'At 2:1', t:'Cumprindo-se o dia de Pentecostes, estavam todos reunidos.'}],
   q:'O que essas passagens mostram?',
   com:'As festas de Israel se cumprem na morte de Cristo, nossa Páscoa, e no derramamento do Espírito no Pentecostes.'},
  cristo:'As festas lembravam a libertação e a bênção da colheita. Jesus morreu na Páscoa como nosso Cordeiro (1Co 5:7), derramou o Espírito no Pentecostes (At 2), e na festa dos Tabernáculos convidou: se alguém tem sede, venha a mim (Jo 7:37). Nele, a festa é para sempre.',
  aplicar:['Convide alguém sozinho para uma refeição ou celebração.','Traga a Deus uma oferta proporcional ao que recebeu.']
 }});

/* ===================== Dt 16:18 – 17:20 ===================== */
CAPS.push({...ERA, id:'dt-16', title:'Deuteronômio 16–17: juízes, sacerdotes e o rei segundo a lei', ref:'Dt 16:18 – 17:20',
 scenes:[
  {place:'A justiça, a justiça seguirás', ref:'Dt 16:18-20', bg:'portas', cue:'alianca', flags:{gente:[{id:'juiz',nm:'Juiz',k:'old',r:'laD',x:150},{id:'israelita',nm:'Israelita',r:'laC',x:240}]},
   hot:[{n:'justica',x:300,y:240,label:'Nas portas'}], beats:[
    {who:'Moisés', t:'Juízes e oficiais porás em todas as tuas portas. Não torcerás o juízo, não farás acepção de pessoas, nem tomarás peitas. A justiça, a justiça seguirás.', ref:'Dt 16:18-20'},
    {game:'lacuna', w:'justiça', ops:['riqueza','vingança']},
    {game:'texto', q:'O que a peita (suborno) faz, segundo Moisés?', ops:['Cega os olhos dos sábios','Ajuda o pobre','Acelera o juízo'], ref:'Dt 16:19', tip:'Perverte as palavras dos justos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Duas ou três testemunhas', ref:'Dt 17:2-13', bg:'arraial', cue:'luto', flags:{gente:[{...SAC, x:140},{id:'juiz',nm:'Juiz',k:'old',r:'laD',x:220},{id:'testemunha',nm:'Testemunha',r:'laC',x:290}]},
   hot:[{n:'testemunhas',x:300,y:250,label:'Não por uma só'}], beats:[
    {who:'Moisés', t:'Por boca de duas testemunhas ou três testemunhas, será morto o que houver de morrer; por boca de uma só testemunha, não morrerá.', ref:'Dt 17:6'},
    {game:'lacuna', w:'testemunhas', ops:['espadas','pedras']},
    {nar:'Quando alguma coisa te for dificultosa em juízo, irás ao lugar que o Senhor escolher, aos sacerdotes levitas e ao juiz que houver naqueles dias.', ref:'Dt 17:8-9'},
    {game:'texto', q:'Quantas testemunhas eram necessárias para condenar alguém à morte?', ops:['Duas ou três','Uma bastava','Nenhuma'], ref:'Dt 17:6', tip:'A lei protegia contra a acusação falsa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O rei e o livro', ref:'Dt 17:14-20', bg:'tabernaculo', cue:'sonho', flags:{gente:[{id:'rei',nm:'Rei',r:'laE',x:160},{...LEVI, x:250}]},
   hot:[{n:'rei',x:300,y:240,label:'Uma cópia da lei'}], beats:[
    {who:'Moisés', t:'Porás sobre ti como rei aquele que escolher o Senhor, teu Deus. Porém ele não multiplicará para si cavalos, nem mulheres, nem prata e ouro em grande quantidade.', ref:'Dt 17:15-17'},
    {nar:'Quando se assentar sobre o trono do seu reino, escreverá para si um traslado desta lei num livro, e o lerá todos os dias da sua vida, para que aprenda a temer ao Senhor, seu Deus, e não se levante o seu coração sobre os seus irmãos.', ref:'Dt 17:18-20'},
    {game:'lacuna', w:'livro', ops:['carro','palácio']},
    {game:'classificar', prompt:'O rei segundo a lei:', cats:['Devia','Não devia'], ref:'Dt 17:14-20', done:'O rei de Israel seria um irmão sob a lei, não um senhor acima dela.', items:[
      {t:'Ser escolhido pelo Senhor', c:'Devia', ref:'Dt 17:15'},
      {t:'Ler a lei todos os dias', c:'Devia', ref:'Dt 17:19'},
      {t:'Multiplicar cavalos e mulheres', c:'Não devia', ref:'Dt 17:16-17'},
      {t:'Elevar o coração sobre os irmãos', c:'Não devia', ref:'Dt 17:20'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'A justiça, a justiça seguirás', ref:'Dt 16:20'}
  ]}
 ],
 notes:{
  justica:{tipo:'teo', t:'Nas portas', p:['Na porta da cidade se faziam negócios e julgamentos (Rt 4:1-2). Ali deviam estar juízes e oficiais justos, sem acepção de pessoas e sem suborno, porque a peita cega os olhos dos sábios (Dt 16:18-19).','"A justiça, a justiça seguirás": a repetição dá ênfase (Dt 16:20). Henry diz que todo favoritismo pessoal deve ser deixado de lado, para que se faça justiça a todos e injustiça a ninguém.'], src:'Êx 23:6-8; Dt 16:18-20; Rt 4:1-2; Am 5:15; Matthew Henry, Comentário sobre Deuteronômio 16.'},
  testemunhas:{tipo:'hist', t:'Não por uma só', p:['Ninguém podia ser condenado pela palavra de uma só testemunha (Dt 17:6; 19:15). As testemunhas tinham de ser as primeiras a agir na execução, assumindo a responsabilidade (Dt 17:7).','Casos difíceis iam ao lugar escolhido, aos sacerdotes e ao juiz (Dt 17:8-9): uma espécie de tribunal superior. No julgamento de Jesus, buscaram testemunhas falsas, e elas não concordavam (Mc 14:55-59).'], src:'Nm 35:30; Dt 17:2-13; 19:15-21; Mc 14:55-59; 2Co 13:1.'},
  rei:{tipo:'teo', t:'Uma cópia da lei', p:['Moisés previu o pedido de um rei "como todas as nações" (Dt 17:14; 1Sm 8:5). O rei seria escolhido por Deus, israelita, e não multiplicaria cavalos, mulheres e ouro (Dt 17:15-17). Salomão quebrou as três regras (1Rs 10:26 – 11:4).','O rei devia escrever uma cópia da lei e lê-la todos os dias (Dt 17:18-19). Henry diz que escrever e ler não valeriam nada se o rei não praticasse o que lia, e que ele devia evitar tudo o que o desviasse de Deus.'], src:'Dt 17:14-20; 1Sm 8:4-22; 1Rs 10:26 – 11:6; Matthew Henry, Comentário sobre Deuteronômio 17.'}
 },
 endTitle:'Justiça e o rei sob a lei', endText:'Moisés mandou pôr juízes nas portas de todas as cidades, sem acepção de pessoas e sem suborno: a justiça, a justiça seguirás. Ninguém seria condenado por uma só testemunha, e os casos difíceis iriam aos sacerdotes e ao juiz no lugar escolhido. Se o povo quisesse um rei, seria o escolhido por Deus, sem multiplicar cavalos, mulheres e ouro, e leria a lei todos os dias para não se elevar sobre os irmãos.',
 events:[['Juízes em todas as portas','Dt 16:18'],['A justiça, a justiça seguirás','Dt 16:20'],['Duas ou três testemunhas','Dt 17:6'],['Os casos difíceis','Dt 17:8'],['O rei que Deus escolher','Dt 17:15'],['Uma cópia da lei','Dt 17:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Pela boca de duas ou de três testemunhas, toda a palavra será confirmada.','2Co 13:1'],['O meu Reino não é deste mundo.','Jo 18:36'],['Aprendei de mim, que sou manso e humilde de coração.','Mt 11:29']]},
 promessa:{t:'Quem segue a justiça vive e possui a terra', ref:'Dt 16:20'},
 versiculo:{v:'A justiça, a justiça seguirás', ref:'Dt 16:20'},
 conversa:['O que o suborno faz? (Dt 16:19)','Quantas testemunhas eram exigidas? (Dt 17:6)','O que o rei devia fazer todos os dias? (Dt 17:19)'],
 read:'Leiam Deuteronômio 17:14-20 e 1 Reis 10:26 – 11:4. Perguntem: o que aconteceu quando o rei ignorou a lei?',
 estudo:{
  leitura:'Deuteronômio 16:18 – 17:20; 1 Samuel 8; 1 Reis 10:26 – 11:6; Marcos 14:55-59',
  interpretar:[
   {q:'Por que a lei exigia duas ou três testemunhas?',
    ops:['Para proteger contra acusações falsas','Para que o julgamento durasse mais tempo','Para que os juízes pudessem descansar'],
    com:'Por boca de uma só testemunha, não morrerá (Dt 17:6). A vida humana exigia prova séria.', refs:'Dt 17:6-7; 19:15-19'},
   {q:'Quais as três tentações do rei?',
    com:'Cavalos (força militar e dependência do Egito), mulheres (alianças que desviam o coração) e ouro (riqueza que gera orgulho) (Dt 17:16-17). Salomão caiu nas três.', refs:'Dt 17:16-17; 1Rs 10:26 – 11:4'},
   {q:'Para que o rei devia ler a lei todos os dias?',
    ops:['Para temer a Deus e não se elevar sobre os irmãos','Para ensinar os escribas a copiar o texto sem errar','Para poder mudar as leis que o povo não cumpria'],
    com:'Para que aprenda a temer ao Senhor... e não se levante o seu coração sobre os seus irmãos (Dt 17:19-20).', refs:'Dt 17:18-20; Js 1:8'}
  ],
  comparar:{t:'o rei', passagens:[
    {ref:'Dt 17:20', t:'E não se levante o seu coração sobre os seus irmãos.'},
    {ref:'Zc 9:9', t:'Eis que o teu rei virá a ti... humilde e montado sobre um jumento.'},
    {ref:'Mt 11:29', t:'Aprendei de mim, que sou manso e humilde de coração.'}],
   q:'O que essas passagens mostram?',
   com:'O rei ideal de Deus é humilde e vive sob a palavra; esse Rei é Jesus.'},
  cristo:'Moisés descreveu um rei escolhido por Deus, humilde, que lê a lei todos os dias e não se exalta sobre os irmãos. Nenhum rei de Israel foi assim por inteiro. Jesus é esse Rei: veio humilde, montado num jumento (Zc 9:9), cumpriu toda a lei (Mt 5:17) e chama os seus de irmãos (Hb 2:11).',
  aplicar:['Onde você tem sido tentado a "fazer acepção de pessoas"?','Leia a Palavra hoje como o rei devia ler: para obedecer.']
 }});

/* ===================== Dt 18 ===================== */
CAPS.push({...ERA, id:'dt-17', title:'Deuteronômio 18: um profeta como eu', ref:'Dt 18',
 scenes:[
  {place:'O Senhor é a sua herança', ref:'Dt 18:1-8', bg:'tabernaculo', cue:'alianca', flags:{fogo:true, gente:[{...SAC, x:150},{...LEVI, x:230}]},
   hot:[{n:'levitas',x:300,y:240,label:'Herança sem terra'}], beats:[
    {who:'Moisés', t:'Os sacerdotes levitas, toda a tribo de Levi, não terão parte nem herança com Israel; das ofertas queimadas do Senhor e da sua herança comerão. O Senhor é a sua herança.', ref:'Dt 18:1-2'},
    {game:'lacuna', w:'herança', ops:['espada','fronteira']},
    {game:'texto', q:'De que viviam os levitas?', ops:['Das ofertas do povo ao Senhor','De terras próprias','De guerras'], ref:'Dt 18:1-4', tip:'O Senhor era a herança deles.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não aprendas as abominações', ref:'Dt 18:9-14', bg:'campina', cue:'luto', flags:{gente:[{...MOI, x:180}]},
   hot:[{n:'ocultismo',x:300,y:240,label:'Adivinhos e encantadores'}], beats:[
    {who:'Moisés', t:'Entre ti se não achará quem faça passar pelo fogo o seu filho ou a sua filha, nem adivinhador, nem prognosticador, nem agoureiro, nem feiticeiro, nem encantador, nem quem consulte os mortos.', ref:'Dt 18:10-11'},
    {game:'lacuna', w:'adivinhador', ops:['pastor','oleiro']},
    {nar:'Perfeito serás, como o Senhor, teu Deus.', ref:'Dt 18:13'},
    {game:'texto', q:'Por que Israel não devia consultar adivinhos?', ops:['Porque Deus mesmo falaria por um profeta','Porque eram caros','Porque eram estrangeiros'], ref:'Dt 18:14-15', tip:'A resposta vem no versículo seguinte.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um profeta como eu', ref:'Dt 18:15-22', bg:'sinai', cue:'sonho', flags:{nuvem:true, gente:[{...MOI, x:200}]},
   hot:[{n:'profeta',x:300,y:240,label:'A ele ouvireis'}], beats:[
    {who:'Moisés', t:'O Senhor, teu Deus, te despertará um profeta do meio de ti, de teus irmãos, como eu; a ele ouvireis.', ref:'Dt 18:15'},
    {game:'lacuna', w:'profeta', ops:['rei','guerreiro']},
    {who:'O Senhor', t:'Eis que lhes suscitarei um profeta do meio de seus irmãos, como tu, e porei as minhas palavras na sua boca, e ele lhes falará tudo o que eu lhe ordenar.', ref:'Dt 18:18'},
    {game:'quem', ops:['Moisés','O Senhor'], ref:'Dt 18', done:'Moisés anunciou, e Deus confirmou: viria um Profeta com as palavras de Deus na boca.', items:[
      {t:'O Senhor é a sua herança.', who:'Moisés', ref:'Dt 18:2'},
      {t:'A ele ouvireis.', who:'Moisés', ref:'Dt 18:15'},
      {t:'Porei as minhas palavras na sua boca.', who:'O Senhor', ref:'Dt 18:18'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor, teu Deus, te despertará um profeta do meio de ti, de teus irmãos, como eu', ref:'Dt 18:15'}
  ]}
 ],
 notes:{
  levitas:{tipo:'teo', t:'Herança sem terra', p:['Os levitas não teriam território: o Senhor era a herança deles (Dt 18:1-2). Viviam das porções das ofertas, das primícias do trigo, do vinho, do azeite e da lã (Dt 18:3-5).','Um levita de qualquer cidade podia ir servir no lugar escolhido e receber a mesma porção (Dt 18:6-8). Paulo usa o princípio: os que servem ao altar participam do altar (1Co 9:13-14).'], src:'Nm 18:20-24; Dt 18:1-8; 1Co 9:13-14.'},
  ocultismo:{tipo:'hist', t:'Adivinhos e encantadores', p:['Os povos de Canaã buscavam o futuro por adivinhação, presságios, feitiçaria e consulta aos mortos, e chegavam a queimar filhos aos deuses (Dt 18:9-12). Por causa dessas abominações, Deus os expulsava.','Saul, já afastado de Deus, procurou uma necromante em En-Dor (1Sm 28). Isaías perguntou: acaso não consultará o povo a seu Deus? (Is 8:19).'], src:'Lv 19:31; 20:6; Dt 18:9-14; 1Sm 28:3-20; Is 8:19-20; At 16:16-18.'},
  profeta:{tipo:'teo', t:'A ele ouvireis', p:['Em vez de adivinhos, Deus levantaria um profeta como Moisés, do meio dos irmãos, com as palavras de Deus na boca (Dt 18:15,18). Quem não o ouvisse prestaria contas a Deus (Dt 18:19). O falso profeta se revelava quando a palavra não se cumpria (Dt 18:22).','No fim do Pentateuco se diz que nunca mais se levantou profeta como Moisés (Dt 34:10): Israel esperava esse Profeta (Jo 1:21; 6:14). Henry diz que ele seria semelhante a Moisés, porém acima dele. Pedro e Estêvão afirmam que é Jesus (At 3:22-26; 7:37).'], src:'Dt 18:15-22; 34:10-12; Jo 1:21,45; 6:14; At 3:22-26; 7:37; Matthew Henry, Comentário sobre Deuteronômio 18.'}
 },
 endTitle:'Um profeta como Moisés', endText:'Os levitas não teriam terra: o Senhor era a herança deles, e viveriam das ofertas. Israel não devia imitar os povos de Canaã, que buscavam o futuro com adivinhos, feiticeiros e consulta aos mortos. Em vez disso, Deus levantaria do meio dos irmãos um profeta como Moisés, poria as suas palavras na boca dele, e o povo devia ouvi-lo.',
 events:[['O Senhor é a herança dos levitas','Dt 18:2'],['As porções dos sacerdotes','Dt 18:3'],['Nada de adivinhos','Dt 18:10'],['Perfeito serás','Dt 18:13'],['Um profeta como eu','Dt 18:15'],['As minhas palavras na sua boca','Dt 18:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque Moisés disse: O Senhor, vosso Deus, levantará dentre vossos irmãos um profeta semelhante a mim; a ele ouvireis.','At 3:22'],['Este é verdadeiramente o profeta que devia vir ao mundo.','Jo 6:14'],['Este é o meu Filho amado... escutai-o.','Mt 17:5']]},
 promessa:{t:'Deus fala ao seu povo pelo Profeta que ele levanta', ref:'Dt 18:15,18; Hb 1:1-2'},
 versiculo:{v:'O Senhor, teu Deus, te despertará um profeta do meio de ti, de teus irmãos, como eu', ref:'Dt 18:15'},
 conversa:['Qual era a herança dos levitas? (Dt 18:2)','Que práticas eram proibidas? (Dt 18:10-11)','Quem seria o profeta como Moisés? (Dt 18:15; At 3:22)'],
 read:'Leiam Deuteronômio 18:15-19 e Atos 3:19-26. Perguntem: estou ouvindo o Profeta que Deus enviou?',
 estudo:{
  leitura:'Deuteronômio 18; Isaías 8:19-20; João 6:14; Atos 3:19-26; Hebreus 1:1-2',
  interpretar:[
   {q:'Por que Deus proíbe adivinhação e consulta aos mortos?',
    ops:['Porque ele mesmo fala ao seu povo e não quer que busquem outros poderes','Porque os adivinhos cobravam caro e deixavam o povo sem dinheiro para as ofertas','Porque só os sacerdotes podiam consultar os mortos em nome de todo o povo'],
    com:'Não te permitiu o Senhor assim; o Senhor te despertará um profeta (Dt 18:14-15). Buscar o oculto é desconfiar da palavra de Deus.', refs:'Dt 18:9-15; Is 8:19-20'},
   {q:'Como reconhecer um falso profeta, segundo Dt 18?',
    com:'Se a palavra que ele diz em nome do Senhor não se cumpre, o Senhor não falou (Dt 18:21-22). Somado a Dt 13: se leva a outros deuses, também é falso.', refs:'Dt 13:1-5; 18:20-22'},
   {q:'Quem é o profeta como Moisés?',
    ops:['Jesus, segundo Pedro e Estêvão','Josué, segundo Estêvão e Paulo','Elias, segundo Pedro e João'],
    com:'Pedro cita Dt 18:15 sobre Jesus (At 3:22-23), e Estêvão também (At 7:37). No monte, o Pai disse: a ele ouvi (Mt 17:5).', refs:'At 3:22-23; 7:37; Mt 17:5'}
  ],
  comparar:{t:'a ele ouvireis', passagens:[
    {ref:'Dt 18:15', t:'Te despertará um profeta... como eu; a ele ouvireis.'},
    {ref:'Mt 17:5', t:'Este é o meu Filho amado... escutai-o.'},
    {ref:'Hb 1:1-2', t:'A nós falou-nos, nestes últimos dias, pelo Filho.'}],
   q:'O que essas passagens mostram?',
   com:'A promessa de Moisés se cumpre no Filho, a palavra final de Deus.'},
  cristo:'Moisés prometeu um profeta como ele, com as palavras de Deus na boca. Jesus é esse Profeta, e maior que Moisés: não só traz a palavra, ele é a Palavra (Jo 1:1,14). No monte da transfiguração, ao lado de Moisés, o Pai disse: este é o meu Filho amado; a ele ouvi (Mt 17:3-5).',
  aplicar:['Onde você busca direção além da Palavra de Deus?','Separe um tempo para "ouvir o Profeta": leia um trecho dos Evangelhos.']
 }});

})();
