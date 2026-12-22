/* 1 Crônicas capítulo por capítulo: das genealogias ao reino de Davi e ao templo preparado. */
window.CAPS = window.CAPS || [];
(function(){
const DAVI = {id:'davi', nm:'Davi', r:'laE'}, DAVIV = {id:'davi', nm:'Davi', k:'old', r:'laE'}, SAL = {id:'salomao', nm:'Salomão', r:'laB', s:.92, b:false};
const LEV = [{id:'levita',nm:'Levita',r:'laA',x:120},{id:'levita',nm:'Levita',r:'laA',x:280}];
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:110},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:170},{id:'povo',nm:'Israelita',r:'laA',x:230},{id:'povo',nm:'Israelita',k:'old',r:'laD',x:290}];
const REINO = {era:'reino', eraName:'O reino: Samuel, Saul e Davi'}, RETORNO = {era:'retorno', eraName:'O retorno e a espera'};

/* ===================== 1Cr 1–9 ===================== */
CAPS.push({...RETORNO, id:'c1-01', title:'1 Crônicas 1–9: de Adão aos que voltaram', ref:'1Cr 1–9',
 scenes:[
  {place:'Adão, Sete, Enos', ref:'1Cr 1–3', bg:'estrada', cue:'alianca', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'nomes',x:300,y:240,label:'Por que tantos nomes?'}], beats:[
    {nar:'Crônicas começa com uma lista: Adão, Sete, Enos. Passa por Noé, Abraão, Isaque e Israel, e chega a Judá e à casa de Davi, com todos os reis até Jeconias e os seus filhos, Salatiel e Zorobabel.', ref:'1Cr 1:1; 2:1; 3:1-19'},
    {game:'lacuna', w:'Adão', ops:['Abraão','Moisés']},
    {game:'texto', q:'Com quem começa a lista de Crônicas?', ops:['Com Adão, o primeiro homem','Com Abraão','Com Davi'], ref:'1Cr 1:1', tip:'A história de Israel faz parte da história da humanidade.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A oração de Jabez', ref:'1Cr 4:9-10', bg:'campina', cue:'alianca', flags:{gente:[{id:'jabez',nm:'Jabez',r:'laC',x:200}]},
   hot:[{n:'jabez',x:300,y:240,label:'Nascido com dor'}], beats:[
    {nar:'E foi Jabez mais ilustre do que seus irmãos; e sua mãe chamou o seu nome Jabez, dizendo: porquanto com dores o dei à luz.', ref:'1Cr 4:9'},
    {who:'Jabez', t:'Se me abençoares muitíssimo, e meus termos amplificares, e a tua mão for comigo, e fizeres que do mal não seja afligido!', ref:'1Cr 4:10'},
    {game:'lacuna', w:'abençoares', ops:['deixares','julgares']},
    {nar:'E Deus lhe concedeu o que lhe tinha pedido.', ref:'1Cr 4:10'},
    {game:'texto', q:'O que Jabez fez com o nome que lembrava dor?', ops:['Invocou o Deus de Israel e pediu a sua mão','Mudou de cidade','Reclamou da mãe'], ref:'1Cr 4:10', tip:'No meio da lista, uma oração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os que voltaram', ref:'1Cr 9', bg:'templo', cue:'alianca', flags:{construcao:true, gente:LEV.concat([{id:'povo',nm:'Israelita',r:'laC',x:200}])},
   hot:[{n:'voltaram',x:300,y:240,label:'Escrito para quem voltou'}], beats:[
    {nar:'E todo o Israel foi contado por genealogias; e Judá foi transportado para Babilônia por causa da sua transgressão. Os primeiros que voltaram a habitar nas suas cidades foram israelitas, sacerdotes, levitas e servidores do templo.', ref:'1Cr 9:1-2'},
    {game:'lacuna', w:'Babilônia', ops:['Assíria','Moabe']},
    {game:'ordem', prompt:'Ponha os nomes em ordem.', items:['Adão','Noé','Abraão','Judá','Davi','Zorobabel'], ref:'1Cr 1–3', done:'De Adão a Zorobabel: Deus guardou um povo e uma linhagem, apesar do pecado e do exílio, até o Messias.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E Deus lhe concedeu o que lhe tinha pedido', ref:'1Cr 4:10'}
  ]}
 ],
 notes:{
  nomes:{tipo:'teo', t:'Por que tantos nomes?', p:['Crônicas foi escrito depois do exílio, para um povo pequeno que voltara a Jerusalém (1Cr 9:1-2). As listas diziam: vocês têm raízes, pertencem à história de Deus desde Adão.','A lista desce até Zorobabel, que liderou a volta (1Cr 3:19; Ed 3:2), e Mateus continua a mesma linha até Jesus (Mt 1:12-16). Cada nome é um elo de uma promessa que Deus não deixou cair.'], src:'1Cr 1–3; 9:1-2; Ed 3:2; Mt 1:1-17; Lc 3:23-38.'},
  jabez:{tipo:'teo', t:'Nascido com dor', p:['Henry diz que a pessoa mais notável do capítulo é Jabez. O nome soava como "dor"; ele levou a sua história a Deus e pediu bênção, espaço, a mão de Deus e proteção do mal (1Cr 4:9-10).','Henry conclui: Deus lhe concedeu o que pediu. A oração não é uma fórmula mágica, mas mostra um homem que dependia de Deus no meio de uma lista de nomes.'], src:'1Cr 4:9-10; Mt 7:7-11; Matthew Henry, Comentário sobre 1 Crônicas 4.'},
  voltaram:{tipo:'hist', t:'Escrito para quem voltou', p:['O último rei citado é Ciro (2Cr 36:22-23), e as genealogias vão até depois do exílio (1Cr 3:19-24). O autor (a tradição judaica aponta Esdras) escreveu para o povo do segundo templo.','Por isso Crônicas destaca o templo, os levitas, os cantores e a fidelidade de Deus à casa de Davi: era o que aquele povo precisava ouvir para recomeçar.'], src:'1Cr 3:17-24; 9:1-34; 2Cr 36:22-23; Ed 1:1-4.'}
 },
 endTitle:'Raízes e esperança', endText:'1 Crônicas começa com uma longa lista de nomes: de Adão a Noé, a Abraão, a Israel, às doze tribos e à casa de Davi, até Zorobabel, que voltou do exílio. No meio da lista aparece Jabez, cujo nome lembrava dor: ele orou ao Deus de Israel pedindo bênção e proteção, e Deus lhe deu o que pediu. O livro foi escrito para o povo que voltou de Babilônia, para lembrar que eles faziam parte da história de Deus desde o começo e que a promessa a Davi continuava.',
 events:[['Adão, Sete, Enos','1Cr 1:1'],['Os filhos de Israel','1Cr 2:1'],['A casa de Davi','1Cr 3:1'],['A oração de Jabez','1Cr 4:10'],['Judá levado a Babilônia','1Cr 9:1'],['Os que voltaram','1Cr 9:2']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Livro da geração de Jesus Cristo, filho de Davi, filho de Abraão.','Mt 1:1'],['Filho de Sete, filho de Adão, filho de Deus.','Lc 3:38'],['Pedi, e dar-se-vos-á.','Mt 7:7']]},
 promessa:{t:'Deus ouve quem o invoca', ref:'1Cr 4:10'},
 versiculo:{v:'E Deus lhe concedeu o que lhe tinha pedido', ref:'1Cr 4:10'},
 conversa:['Com quem começa a lista de 1 Crônicas? (1Cr 1:1)','O que Jabez pediu a Deus? (1Cr 4:10)','Para quem o livro foi escrito? (1Cr 9:1-2)'],
 read:'Leiam 1 Crônicas 4:9-10 e Mateus 1:1-17. Perguntem: como a minha história se liga à história de Deus?',
 estudo:{
  leitura:'1 Crônicas 1–9 (leitura por partes: 1:1-4; 3:1-19; 4:9-10; 9:1-3); Esdras 1:1-4; Mateus 1:1-17; Lucas 3:23-38',
  interpretar:[
   {q:'Por que Crônicas começa com Adão?',
    ops:['Para mostrar que a história de Israel faz parte do plano de Deus para a humanidade','Para provar que todos os povos da terra descendem de Israel e devem servir a Judá','Para completar o livro de Gênesis, que não fala da família de Adão nem de Sete'],
    com:'Adão, Sete, Enos (1Cr 1:1). Lucas leva a genealogia de Jesus até Adão, filho de Deus (Lc 3:38).', refs:'1Cr 1:1; Lc 3:38'},
   {q:'O que a oração de Jabez ensina?',
    com:'Que ninguém fica preso ao próprio nome ou passado: ele invocou a Deus, pediu bênção e proteção, e Deus atendeu (1Cr 4:9-10).', refs:'1Cr 4:9-10'},
   {q:'Por que as genealogias importavam para quem voltou do exílio?',
    ops:['Mostravam que continuavam sendo o povo de Deus, com a linhagem de Davi viva','Mostravam quem era mais rico e podia pagar pela reconstrução da cidade','Mostravam quais famílias deviam ficar para sempre na terra da Babilônia'],
    com:'Todo o Israel foi contado por genealogias... os primeiros que voltaram (1Cr 9:1-2).', refs:'1Cr 3:17-19; 9:1-2'}
  ],
  comparar:{t:'as genealogias', passagens:[
    {ref:'1Cr 1:1', t:'Adão, Sete, Enos.'},
    {ref:'1Cr 3:17', t:'Os filhos de Jeconias, o cativo: Salatiel.'},
    {ref:'Mt 1:1', t:'Livro da geração de Jesus Cristo, filho de Davi.'}],
   q:'O que essas passagens mostram?',
   com:'As listas de Crônicas e de Mateus contam a mesma história: de Adão e Davi até Jesus.'},
  cristo:'As genealogias de Crônicas começam em Adão e passam por Davi e Zorobabel. Mateus abre o Novo Testamento do mesmo jeito: Livro da geração de Jesus Cristo, filho de Davi, filho de Abraão (Mt 1:1). Todos aqueles nomes caminhavam para ele. E, como Jabez, quem invoca o Pai em nome de Jesus é ouvido (Jo 16:23).',
  aplicar:['Agradeça a Deus pelas pessoas que passaram a fé até você.','Faça hoje uma oração sincera como a de Jabez, entregando a Deus o seu "nome de dor".']
 }});

/* ===================== 1Cr 10–12 ===================== */
CAPS.push({...REINO, id:'c1-02', title:'1 Crônicas 10–12: os valentes de Davi', ref:'1Cr 10–12',
 scenes:[
  {place:'Não buscou ao Senhor', ref:'1Cr 10', bg:'luto', cue:'luto', flags:{gente:[{id:'saul',nm:'Saul',r:'laD',x:200,s:1.12}]},
   hot:[{n:'saul2',x:300,y:240,label:'Por causa da sua transgressão'}], beats:[
    {nar:'Os filisteus pelejaram contra Israel no monte Gilboa, e Saul e os seus filhos morreram.', ref:'1Cr 10:1-6'},
    {nar:'Assim, morreu Saul por causa da sua transgressão, que cometeu contra o Senhor, e não buscou ao Senhor; pelo que o matou e transferiu o reino a Davi, filho de Jessé.', ref:'1Cr 10:13-14'},
    {game:'lacuna', w:'buscou', ops:['venceu','temeu']},
    {game:'texto', q:'Segundo Crônicas, qual foi a raiz da queda de Saul?', ops:['Não buscou ao Senhor e consultou uma necromante','Perdeu a coroa','Foi derrotado por Davi'], ref:'1Cr 10:13-14', tip:'Crônicas resume a vida de Saul numa frase.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Teu osso e tua carne', ref:'1Cr 11', bg:'hebrom', cue:'alianca', flags:{gente:[{...DAVI, x:200},...POVO.slice(0,2).map(p => ({...p, x:p.x})),{id:'povo',nm:'Israelita',r:'laA',x:290}]},
   hot:[{n:'todoisrael',x:300,y:240,label:'Todo o Israel'}], beats:[
    {nar:'Então, todo o Israel se ajuntou a Davi em Hebrom, dizendo:', ref:'1Cr 11:1'},
    {who:'O povo', t:'Eis que somos teu osso e tua carne. O Senhor, teu Deus, te disse: Tu apascentarás o meu povo de Israel.', ref:'1Cr 11:1-2'},
    {game:'lacuna', w:'apascentarás', ops:['julgarás','venderás']},
    {nar:'E ungiram Davi rei sobre Israel, conforme a palavra do Senhor por intermédio de Samuel. E Davi tomou a fortaleza de Sião, que é a Cidade de Davi.', ref:'1Cr 11:3-5'},
    {game:'texto', q:'Que imagem o povo usou para o rei?', ops:['Pastor do povo de Deus','Senhor de escravos','General de guerra'], ref:'1Cr 11:2', tip:'Davi começou com ovelhas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Paz contigo', ref:'1Cr 12', bg:'caverna', cue:'alianca', flags:{gente:[{...DAVI, x:150},{id:'amasai',nm:'Amasai',r:'laC',x:220},{id:'valente',nm:'Valente',r:'laB',x:280}]},
   hot:[{n:'issacar',x:300,y:240,label:'Entendidos nos tempos'}], beats:[
    {nar:'Muitos vieram a Davi em Ziclague e no lugar forte do deserto. Então, o Espírito revestiu a Amasai, chefe dos capitães, que disse:', ref:'1Cr 12:1,16-18'},
    {who:'Amasai', t:'Nós somos teus, ó Davi, e contigo estamos, ó filho de Jessé; paz, paz contigo, e paz com quem te ajuda! Pois que teu Deus te ajuda.', ref:'1Cr 12:18'},
    {game:'lacuna', w:'paz', ops:['guerra','ouro']},
    {nar:'Dos filhos de Issacar vieram homens destros na ciência dos tempos, para saberem o que Israel devia fazer.', ref:'1Cr 12:32'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Saul morre no Gilboa','Saul não buscou ao Senhor','Valentes se juntam a Davi no deserto','Amasai: paz contigo!','Todo Israel em Hebrom','Davi toma Sião'], ref:'1Cr 10–12', done:'Crônicas mostra o povo unido em torno do rei que Deus escolheu: um retrato do povo reunido em volta do seu Rei.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Nós somos teus, ó Davi, e contigo estamos, ó filho de Jessé', ref:'1Cr 12:18'}
  ]}
 ],
 notes:{
  saul2:{tipo:'teo', t:'Por causa da sua transgressão', p:['Crônicas pula quase toda a história de Saul e conta só a sua morte (1Cr 10), para ir logo a Davi. A explicação é teológica: ele não guardou a palavra do Senhor, consultou uma necromante e não buscou ao Senhor (1Cr 10:13-14).','"Buscar ao Senhor" é uma das palavras-chave de Crônicas: os reis que buscam a Deus prosperam; os que não buscam caem (1Cr 28:9; 2Cr 15:2).'], src:'1Sm 28; 31; 1Cr 10; 28:9; 2Cr 15:2.'},
  todoisrael:{tipo:'teo', t:'Todo o Israel', p:['Crônicas gosta da expressão "todo o Israel": as tribos se unem em volta de Davi em Hebrom (1Cr 11:1-3; 12:38). Para o povo que voltou do exílio, pequeno e dividido, era um chamado à unidade.','Davi seria pastor do povo (1Cr 11:2). Ezequiel promete um só pastor, "meu servo Davi" (Ez 34:23), e Jesus diz: eu sou o bom Pastor (Jo 10:11).'], src:'2Sm 5:1-3; 1Cr 11:1-9; 12:38-40; Ez 34:23; Jo 10:11.'},
  issacar:{tipo:'hist', t:'Entendidos nos tempos', p:['O capítulo 12 lista os que se uniram a Davi ainda perseguido, em Ziclague, e depois em Hebrom. Henry o resume como o registro dos que se mostraram amigos de Davi enquanto ele era perseguido.','Os homens de Issacar sabiam ler o momento e o que Israel devia fazer (1Cr 12:32). O capítulo termina com três dias de festa e alegria em Israel (1Cr 12:39-40).'], src:'1Cr 12; Ef 5:15-17; Matthew Henry, Comentário sobre 1 Crônicas 12.'}
 },
 endTitle:'Contigo estamos', endText:'Crônicas conta só a morte de Saul no monte Gilboa e explica: ele morreu porque não buscou ao Senhor, e Deus passou o reino a Davi. Então todo o Israel foi a Davi em Hebrom e disse: somos teu osso e tua carne; Deus disse que tu serias o pastor do seu povo. Davi foi ungido rei e tomou Sião. O livro lista os valentes que se uniram a ele ainda perseguido; o Espírito veio sobre Amasai, que disse: nós somos teus, ó Davi, paz contigo, pois o teu Deus te ajuda.',
 events:[['Saul cai no Gilboa','1Cr 10:6'],['Não buscou ao Senhor','1Cr 10:14'],['Teu osso e tua carne','1Cr 11:1'],['Davi toma Sião','1Cr 11:5'],['Paz contigo, ó Davi','1Cr 12:18'],['Os entendidos nos tempos','1Cr 12:32']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu sou o bom Pastor.','Jo 10:11'],['Quem não é comigo é contra mim.','Mt 12:30'],['Remindo o tempo, porquanto os dias são maus.','Ef 5:16']]},
 promessa:{t:'Deus ajuda o rei que ele escolheu e os que estão com ele', ref:'1Cr 12:18'},
 versiculo:{v:'Nós somos teus, ó Davi, e contigo estamos, ó filho de Jessé', ref:'1Cr 12:18'},
 conversa:['Por que Saul morreu, segundo Crônicas? (1Cr 10:13-14)','O que o povo disse a Davi em Hebrom? (1Cr 11:1)','O que Amasai disse a Davi? (1Cr 12:18)'],
 read:'Leiam 1 Crônicas 12:16-18 e Mateus 12:30. Perguntem: posso dizer a Jesus "sou teu, contigo estou"?',
 estudo:{
  leitura:'1 Samuel 31; 2 Samuel 5:1-10; 23:8-39; 1 Crônicas 10–12; Ezequiel 34:23-24; João 10:11-16',
  interpretar:[
   {q:'Por que Crônicas fala tão pouco de Saul?',
    ops:['Para ir logo ao rei escolhido por Deus e mostrar a causa da queda','Para esconder do povo que Israel já tinha tido um rei antes de Davi','Porque os registros sobre Saul se perderam no incêndio do templo'],
    com:'Não buscou ao Senhor; pelo que o matou e transferiu o reino a Davi (1Cr 10:14).', refs:'1Cr 10:13-14'},
   {q:'O que "todo o Israel" em Hebrom ensinava ao povo que voltou do exílio?',
    com:'Que o povo de Deus é um só e se une em volta do rei que Deus escolheu (1Cr 11:1-3; 12:38).', refs:'1Cr 11:1-3; 12:38-40'},
   {q:'O que os homens de Issacar tinham de especial?',
    ops:['Entendiam os tempos e sabiam o que Israel devia fazer','Lutavam melhor que todos e nunca perderam uma batalha','Sabiam ler as estrelas e previam o futuro dos reis'],
    com:'Destros na ciência dos tempos, para saberem o que Israel devia fazer (1Cr 12:32).', refs:'1Cr 12:32'}
  ],
  comparar:{t:'o povo com o seu rei', passagens:[
    {ref:'1Cr 11:1', t:'Eis que somos teu osso e tua carne.'},
    {ref:'1Cr 12:18', t:'Nós somos teus, ó Davi, e contigo estamos.'},
    {ref:'Ef 5:30', t:'Porque somos membros do seu corpo.'}],
   q:'O que essas passagens mostram?',
   com:'Assim como Israel se uniu ao seu rei, a igreja está unida a Cristo como um corpo à cabeça.'},
  cristo:'Davi foi rejeitado e perseguido, mas homens fiéis vieram a ele no deserto e disseram: somos teus, paz contigo. Jesus também foi rejeitado, e os seus discípulos deixaram tudo para segui-lo (Mc 10:28). Ele é o Pastor que Deus prometeu (Ez 34:23), e o seu povo é osso dos seus ossos, unido a ele (Ef 5:30).',
  aplicar:['Diga a Jesus em oração: sou teu, contigo estou.','Peça a Deus sabedoria para "entender os tempos" e saber o que fazer na sua vida agora.']
 }});

/* ===================== 1Cr 13–16 ===================== */
CAPS.push({...REINO, id:'c1-03', title:'1 Crônicas 13–16: a arca e o salmo de ação de graças', ref:'1Cr 13–16',
 scenes:[
  {place:'Não o buscamos segundo a ordenança', ref:'1Cr 13; 15:1-15', bg:'campina', cue:'luto', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'uza',x:300,y:240,label:'Uma carroça nova'}], beats:[
    {nar:'Davi levou a arca num carro novo, e Uzá estendeu a mão para segurá-la quando os bois tropeçaram; e o Senhor o feriu ali. Depois, Davi entendeu o erro.', ref:'1Cr 13:7-10'},
    {who:'Davi', t:'Ninguém pode levar a arca de Deus, senão os levitas, porque o Senhor os elegeu. Porquanto não o buscamos segundo a ordenança.', ref:'1Cr 15:2,13'},
    {game:'lacuna', w:'levitas', ops:['soldados','reis']},
    {game:'texto', q:'Qual foi o erro na primeira tentativa?', ops:['Levaram a arca num carro, e não nos ombros dos levitas, como Deus mandara','Esqueceram a arca','Levaram para o lugar errado'], ref:'1Cr 15:13-15; Nm 4:15', tip:'Fizeram como os filisteus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Com música e alegria', ref:'1Cr 15:16 – 16:6', bg:'santuario', cue:'alianca', flags:{arca:true, gente:LEV.concat([{...DAVI, x:200}])},
   hot:[{n:'cantores',x:300,y:240,label:'Asafe, Hemã e Jedutum'}], beats:[
    {nar:'Os levitas levaram a arca sobre os ombros, com varais, como Moisés ordenara. Davi nomeou cantores com alaúdes, harpas e címbalos, e todo o Israel fez subir a arca com júbilo.', ref:'1Cr 15:15-28'},
    {game:'lacuna', w:'cantores', ops:['guardas','juízes']},
    {nar:'Puseram a arca no meio da tenda que Davi lhe armara, e Davi pôs levitas diante da arca para celebrar, louvar e agradecer ao Senhor, Deus de Israel.', ref:'1Cr 16:1-4'},
    {game:'texto', q:'Que trabalho novo os levitas receberam diante da arca?', ops:['Louvar e agradecer ao Senhor','Guardar o tesouro','Fazer guerra'], ref:'1Cr 16:4', tip:'Crônicas valoriza muito o louvor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A sua benignidade dura para sempre', ref:'1Cr 16:7-43', bg:'santuario', cue:'alianca', flags:{arca:true, gloria:true, gente:[{...DAVI, x:200}]},
   hot:[{n:'salmo16',x:300,y:240,label:'Um salmo de três salmos'}], beats:[
    {nar:'Naquele dia, Davi entregou pela primeira vez a Asafe e a seus irmãos este salmo, para louvarem ao Senhor:', ref:'1Cr 16:7'},
    {who:'Davi', t:'Louvai ao Senhor, invocai o seu nome, fazei notórios os seus feitos entre os povos. Louvai ao Senhor, porque é bom; porque a sua benignidade dura para sempre.', ref:'1Cr 16:8,34'},
    {game:'lacuna', w:'benignidade', ops:['espada','riqueza']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['A arca vai num carro novo','Uzá é ferido','A arca fica na casa de Obede-Edom','Os levitas levam a arca nos ombros','A arca entra na tenda','Davi entrega o salmo a Asafe'], ref:'1Cr 13–16', done:'Quando Deus foi buscado do jeito dele, a arca chegou com alegria, e o louvor passou a ser um serviço diário diante do Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Louvai ao Senhor, porque é bom; porque a sua benignidade dura para sempre', ref:'1Cr 16:34'}
  ]}
 ],
 notes:{
  uza:{tipo:'teo', t:'Uma carroça nova', p:['A primeira tentativa copiou os filisteus, que devolveram a arca numa carroça (1Sm 6:7-8). A lei mandava que os levitas coatitas a levassem nos ombros, sem tocá-la (Nm 4:15; 7:9).','Davi se irou e teve medo; a arca ficou três meses na casa de Obede-Edom, que foi abençoada (1Cr 13:11-14). Depois ele reconheceu: não o buscamos segundo a ordenança (1Cr 15:13). Boa intenção não substitui obediência.'], src:'Nm 4:15; 7:9; 1Sm 6:7-8; 2Sm 6:1-11; 1Cr 13; 15:1-15.'},
  cantores:{tipo:'hist', t:'Asafe, Hemã e Jedutum', p:['Crônicas conta em detalhe a organização da música: cantores, instrumentos, chefes de coro (1Cr 15:16-24; 25). Muitos salmos levam os nomes de Asafe (Sl 50; 73–83) e dos filhos de Corá.','Henry comenta que, embora a palavra e as ordenanças de Deus possam ficar obscurecidas por um tempo, elas voltarão a brilhar. A arca escondida por décadas voltou ao centro com alegria (1Cr 15:28).'], src:'1Cr 15:16-28; 16:1-6; 25:1-8; Sl 50; 73; Matthew Henry, Comentário sobre 1 Crônicas 16.'},
  salmo16:{tipo:'teo', t:'Um salmo de três salmos', p:['O cântico de 1 Crônicas 16:8-36 junta partes dos Salmos 105, 96 e 106. Ele chama Israel a lembrar a aliança com Abraão, a anunciar a glória de Deus entre as nações e a pedir: salva-nos e ajunta-nos (1Cr 16:15-17,24,35).','Henry resume o espírito do salmo: que Deus seja glorificado nos nossos louvores. O refrão "a sua benignidade dura para sempre" (1Cr 16:34,41) voltará na dedicação do templo (2Cr 5:13) e na volta do exílio (Ed 3:11).'], src:'1Cr 16:7-36; Sl 96; 105:1-15; 106:1,47-48; 2Cr 5:13; Ed 3:11; Matthew Henry, Comentário sobre 1 Crônicas 16.'}
 },
 endTitle:'A sua benignidade dura para sempre', endText:'Davi quis levar a arca para Jerusalém num carro novo, mas Uzá tocou na arca e morreu. Davi entendeu o erro: não tinham buscado a Deus do jeito que ele mandou; só os levitas podiam levar a arca, nos ombros. Na segunda vez, os levitas levaram a arca, com cantores, harpas e címbalos, e todo o povo se alegrou. A arca foi posta na tenda, e Davi nomeou levitas para louvar ao Senhor todos os dias. Ele entregou a Asafe um salmo: louvai ao Senhor, porque ele é bom; a sua benignidade dura para sempre.',
 events:[['O carro novo','1Cr 13:7'],['Uzá é ferido','1Cr 13:10'],['Só os levitas','1Cr 15:2'],['Música e alegria','1Cr 15:28'],['A arca na tenda','1Cr 16:1'],['O salmo de Asafe','1Cr 16:7']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Falando entre vós em salmos, e hinos, e cânticos espirituais, cantando e salmodiando ao Senhor no vosso coração.','Ef 5:19'],['Os verdadeiros adoradores adorarão o Pai em espírito e em verdade.','Jo 4:23'],['Oferecemos sempre, por ele, a Deus sacrifício de louvor.','Hb 13:15']]},
 promessa:{t:'A benignidade do Senhor dura para sempre', ref:'1Cr 16:34'},
 versiculo:{v:'Louvai ao Senhor, porque é bom; porque a sua benignidade dura para sempre', ref:'1Cr 16:34'},
 conversa:['Quem podia levar a arca? (1Cr 15:2)','O que os levitas faziam diante da arca? (1Cr 16:4)','Qual é o refrão do salmo de Davi? (1Cr 16:34)'],
 read:'Leiam 1 Crônicas 16:8-13,34 e Hebreus 13:15. Perguntem: o louvor faz parte do meu dia a dia?',
 estudo:{
  leitura:'Números 4:15; 2 Samuel 6; 1 Crônicas 13–16; Salmos 96; 105; 106; Efésios 5:18-20; Hebreus 13:15',
  interpretar:[
   {q:'O que Davi aprendeu com a morte de Uzá?',
    ops:['Que Deus deve ser buscado segundo a ordenança, não do nosso jeito','Que Deus não queria a arca em Jerusalém e preferia a casa de Obede-Edom','Que a boa intenção basta, mesmo quando a ordem de Deus é esquecida'],
    com:'Porquanto não o buscamos segundo a ordenança (1Cr 15:13).', refs:'1Cr 13:9-12; 15:2,13-15'},
   {q:'Por que Crônicas dá tanto espaço aos cantores?',
    com:'Porque o louvor organizado diante de Deus era o centro da vida do povo, e o povo do segundo templo precisava recomeçar por aí (1Cr 15:16-24; 16:4-6).', refs:'1Cr 15:16-24; 16:4-6,37-42'},
   {q:'Para quem o salmo de Davi manda anunciar os feitos de Deus?',
    ops:['Entre todos os povos','Só entre os levitas de Israel','Só entre os reis da casa de Davi'],
    com:'Fazei notórios os seus feitos entre os povos... anunciai entre as nações a sua glória (1Cr 16:8,24).', refs:'1Cr 16:8,23-31'}
  ],
  comparar:{t:'a benignidade que dura para sempre', passagens:[
    {ref:'1Cr 16:34', t:'Louvai ao Senhor, porque é bom; porque a sua benignidade dura para sempre.'},
    {ref:'2Cr 5:13', t:'Porque é bom, porque a sua benignidade dura para sempre... a casa se encheu de uma nuvem.'},
    {ref:'Ed 3:11', t:'Porque é bom; porque a sua benignidade dura para sempre sobre Israel.'}],
   q:'O que essas passagens mostram?',
   com:'O mesmo refrão acompanha a arca, a dedicação do templo e a volta do exílio: Deus é fiel em todas as etapas.'},
  cristo:'A arca, sinal da presença de Deus, só podia ser levada do jeito que Deus mandou. Em Jesus, Deus mesmo veio habitar conosco (Jo 1:14), e o caminho até ele é o que ele mesmo abriu (Jo 14:6). Por isso a igreja canta: por ele oferecemos sempre a Deus sacrifício de louvor (Hb 13:15). A benignidade do Senhor, que dura para sempre, se revelou plenamente na cruz.',
  aplicar:['Cante ou leia em voz alta o Salmo 105:1-5 hoje.','Há algo que você faz "para Deus" do seu jeito, sem buscar o que ele diz na Palavra?']
 }});

/* ===================== 1Cr 17 ===================== */
CAPS.push({...REINO, id:'c1-04', title:'1 Crônicas 17: uma casa para sempre', ref:'1Cr 17',
 scenes:[
  {place:'Uma casa de cedro', ref:'1Cr 17:1-6', bg:'palacio', cue:'sonho', flags:{trono:false, gente:[{...DAVI, x:160},{id:'nata',nm:'Natã',k:'old',r:'laA',x:240}]},
   hot:[{n:'cedro',x:300,y:240,label:'A arca debaixo de cortinas'}], beats:[
    {who:'Davi', t:'Eis que eu moro em casa de cedros, mas a arca do concerto do Senhor está debaixo de cortinas.', ref:'1Cr 17:1'},
    {game:'lacuna', w:'cortinas', ops:['pedras','tesouros']},
    {nar:'Mas, naquela mesma noite, veio a palavra de Deus a Natã: vai e dize a Davi: tu não me edificarás casa para morar.', ref:'1Cr 17:3-4'},
    {game:'texto', q:'O que Davi queria fazer?', ops:['Construir uma casa para a arca de Deus','Mudar para Hebrom','Fazer outra guerra'], ref:'1Cr 17:1', tip:'Ele morava melhor que a arca.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Confirmarei o seu trono para sempre', ref:'1Cr 17:7-15', bg:'ceu', cue:'alianca', flags:{gente:[{id:'nata',nm:'Natã',k:'old',r:'laA',x:200}]},
   hot:[{n:'semente',x:300,y:240,label:'Na minha casa e no meu reino'}], beats:[
    {nar:'O Senhor disse: eu te tomei do curral, de detrás das ovelhas, para que fosses chefe do meu povo. Eu te edificarei casa.', ref:'1Cr 17:7,10'},
    {who:'O Senhor', t:'Suscitarei a tua semente depois de ti... ele me edificará casa; e eu confirmarei o seu trono para sempre. E o confirmarei na minha casa e no meu reino para sempre.', ref:'1Cr 17:11-14'},
    {game:'lacuna', w:'semente', ops:['espada','cidade']},
    {game:'texto', q:'Em Crônicas, de quem é o reino do filho de Davi?', ops:['Do próprio Deus: "no meu reino"','Só de Davi','De Salomão, sem ligação com Deus'], ref:'1Cr 17:14', tip:'Compare com 2 Samuel 7:16, que diz "teu reino".'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Quem sou eu?', ref:'1Cr 17:16-27', bg:'santuario', cue:'alianca', flags:{arca:true, gente:[{...DAVI, x:200}]},
   hot:[{n:'quemsoueu',x:300,y:240,label:'Davi se assenta diante do Senhor'}], beats:[
    {nar:'Então, entrou o rei Davi, e ficou perante o Senhor, e disse:', ref:'1Cr 17:16'},
    {who:'Davi', t:'Quem sou eu, Senhor Deus, e qual é a minha casa, que me trouxeste até aqui?', ref:'1Cr 17:16'},
    {game:'lacuna', w:'aqui', ops:['longe','agora']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Davi mora em casa de cedro','Davi quer edificar casa para a arca','Natã ouve a palavra de Deus à noite','Tu não me edificarás casa','Eu te edificarei casa','Quem sou eu, Senhor?'], ref:'1Cr 17', done:'Davi quis dar uma casa a Deus, e Deus prometeu a Davi uma casa eterna: a graça sempre chega primeiro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O confirmarei na minha casa e no meu reino para sempre', ref:'1Cr 17:14'}
  ]}
 ],
 notes:{
  cedro:{tipo:'hist', t:'A arca debaixo de cortinas', p:['1 Crônicas 17 é quase igual a 2 Samuel 7, com pequenas diferenças que mostram o interesse do autor. Davi, já em paz, viu o contraste entre o seu palácio e a tenda da arca (1Cr 17:1).','Natã primeiro aprovou, mas Deus corrigiu naquela noite (1Cr 17:2-4). Crônicas depois explica: Davi derramara muito sangue, e a casa seria obra do filho, homem de paz (1Cr 22:8-9).'], src:'2Sm 7; 1Cr 17:1-6; 22:7-10.'},
  semente:{tipo:'teo', t:'Na minha casa e no meu reino', p:['Em 2 Samuel, Deus diz "a tua casa e o teu reino" (2Sm 7:16). Em Crônicas, diz "na minha casa e no meu reino" (1Cr 17:14). O trono de Davi é, na verdade, o trono de Deus (1Cr 29:23).','Crônicas também deixa de fora a frase sobre castigar o filho quando pecar (2Sm 7:14): o foco está no Filho prometido, cujo trono será firme para sempre. Para o povo depois do exílio, sem rei, isso era esperança no Messias.'], src:'2Sm 7:14-16; 1Cr 17:11-14; 28:5; 29:23; Lc 1:32-33.'},
  quemsoueu:{tipo:'teo', t:'Davi se assenta diante do Senhor', p:['A resposta de Davi começa com espanto: quem sou eu? Ele se lembra de que foi tirado de detrás das ovelhas (1Cr 17:7,16).','Ele termina pedindo que Deus faça o que prometeu: tu, Senhor, és Deus... abençoaste, e ficará abençoada para sempre (1Cr 17:26-27). A oração verdadeira pede a Deus que cumpra a sua própria palavra.'], src:'1Cr 17:16-27; 2Sm 7:18-29.'}
 },
 endTitle:'Uma casa para sempre', endText:'Davi morava num palácio de cedro e disse a Natã: a arca de Deus está debaixo de cortinas; quero construir uma casa para ela. Naquela noite, Deus mandou dizer: tu não me edificarás casa; eu é que edificarei uma casa para ti. Eu te tirei de detrás das ovelhas. Levantarei um filho teu, ele edificará a minha casa, e eu firmarei o seu trono para sempre, na minha casa e no meu reino. Davi entrou diante do Senhor e disse: quem sou eu, Senhor, para me trazeres até aqui?',
 events:[['A casa de cedro','1Cr 17:1'],['A palavra a Natã','1Cr 17:3'],['Do curral ao trono','1Cr 17:7'],['Eu te edificarei casa','1Cr 17:10'],['No meu reino para sempre','1Cr 17:14'],['Quem sou eu?','1Cr 17:16']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O Senhor Deus lhe dará o trono de Davi, seu pai, e reinará eternamente na casa de Jacó.','Lc 1:32-33'],['Eu serei para ele Pai, e ele me será Filho.','Hb 1:5'],['Edificarei a minha igreja.','Mt 16:18']]},
 promessa:{t:'O trono do Filho de Davi será firme para sempre', ref:'1Cr 17:14'},
 versiculo:{v:'O confirmarei na minha casa e no meu reino para sempre', ref:'1Cr 17:14'},
 conversa:['O que Davi queria construir? (1Cr 17:1)','O que Deus prometeu construir para Davi? (1Cr 17:10)','O que Davi perguntou diante do Senhor? (1Cr 17:16)'],
 read:'Leiam 1 Crônicas 17:11-14 e Lucas 1:30-33. Perguntem: como a promessa a Davi se cumpre em Jesus?',
 estudo:{
  leitura:'2 Samuel 7; 1 Crônicas 17; 22:7-10; 28:5-7; Salmo 89:3-4,26-37; Lucas 1:30-33; Hebreus 1:5',
  interpretar:[
   {q:'Por que Deus não deixou Davi construir o templo?',
    ops:['Davi derramara muito sangue; a casa seria obra do filho, homem de paz','Davi já estava muito velho; a casa seria obra dos levitas, homens de paz','Davi pecara com Bate-Seba; a casa seria obra de Natã, homem de Deus'],
    com:'Tu derramaste sangue em abundância... o filho que te nascer será homem de repouso (1Cr 22:8-9).', refs:'1Cr 17:4; 22:8-10'},
   {q:'Que diferença Crônicas faz ao dizer "no meu reino"?',
    com:'Mostra que o trono de Davi pertence a Deus; o rei verdadeiro reina no reino de Deus para sempre (1Cr 17:14; 29:23).', refs:'2Sm 7:16; 1Cr 17:14; 29:23'},
   {q:'Como Davi respondeu à promessa?',
    ops:['Com humildade e oração, pedindo que Deus cumprisse a palavra','Com tristeza e silêncio, porque queria ele mesmo construir a casa','Com uma grande festa, sem dizer nada a Deus sobre a promessa'],
    com:'Quem sou eu, Senhor Deus...? (1Cr 17:16-27).', refs:'1Cr 17:16-27'}
  ],
  comparar:{t:'o trono para sempre', passagens:[
    {ref:'1Cr 17:14', t:'O confirmarei na minha casa e no meu reino para sempre.'},
    {ref:'Sl 89:36', t:'A sua semente durará para sempre, e o seu trono, como o sol perante mim.'},
    {ref:'Lc 1:33', t:'E o seu Reino não terá fim.'}],
   q:'O que essas passagens mostram?',
   com:'A promessa a Davi atravessou os salmos e se cumpriu no anúncio do anjo a Maria.'},
  cristo:'Davi quis dar uma casa a Deus, e Deus prometeu a Davi um Filho cujo trono seria eterno, no reino do próprio Deus. Esse Filho é Jesus: o anjo disse a Maria que Deus lhe daria o trono de Davi e o seu Reino não teria fim (Lc 1:32-33). E ele edifica a casa verdadeira de Deus, a igreja, feita de pedras vivas (Mt 16:18; 1Pe 2:5).',
  aplicar:['Faça a pergunta de Davi em oração hoje: quem sou eu, Senhor, para me trazeres até aqui?','Lembre-se: a graça de Deus vem antes do que você pode fazer por ele.']
 }});

/* ===================== 1Cr 18–21 ===================== */
CAPS.push({...REINO, id:'c1-05', title:'1 Crônicas 18–21: as guerras, o censo e a eira de Ornã', ref:'1Cr 18–21',
 scenes:[
  {place:'Juízo e justiça', ref:'1Cr 18–20', bg:'palacio', cue:'campo', flags:{tesouro:true, gente:[{...DAVI, x:200}]},
   hot:[{n:'vitorias',x:300,y:240,label:'Por onde quer que ia'}], beats:[
    {nar:'O Senhor guardava a Davi por onde quer que ia. E reinou Davi sobre todo o Israel; e fazia juízo e justiça a todo o seu povo.', ref:'1Cr 18:6,14'},
    {game:'lacuna', w:'justiça', ops:['guerra','festa']},
    {nar:'Davi consagrou ao Senhor a prata e o ouro tomados das nações. Desse bronze, Salomão faria depois o mar de bronze e as colunas do templo.', ref:'1Cr 18:8,11'},
    {game:'texto', q:'Para que Davi guardou os despojos das vitórias?', ops:['Para o futuro templo do Senhor','Para o seu palácio','Para pagar o exército'], ref:'1Cr 18:8,11', tip:'Ele já pensava na casa de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Satanás se levantou', ref:'1Cr 21:1-17', bg:'campina', cue:'luto', flags:{gente:[{...DAVIV, x:200,ex:'chora'}]},
   hot:[{n:'censo2',x:300,y:240,label:'Satanás e o censo'}], beats:[
    {nar:'Então, Satanás se levantou contra Israel e incitou Davi a numerar a Israel. Joabe resistiu, mas Davi insistiu. E este negócio pareceu mal aos olhos de Deus.', ref:'1Cr 21:1-7'},
    {game:'lacuna', w:'Satanás', ops:['Joabe','Natã']},
    {who:'Davi', t:'Caia eu, pois, nas mãos do Senhor, porque são muitíssimas as suas misericórdias; mas que eu não caia nas mãos dos homens.', ref:'1Cr 21:13'},
    {game:'texto', q:'Por que Davi preferiu cair nas mãos de Deus?', ops:['Porque as misericórdias de Deus são muitíssimas','Porque não temia nada','Porque Gade mandou'], ref:'1Cr 21:13', tip:'Ele conhecia o coração de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Fogo do céu na eira', ref:'1Cr 21:18 – 22:1', bg:'templo', cue:'alianca', flags:{construcao:true, fogo:true, mar:false, gente:[{...DAVIV, x:160},{id:'orna',nm:'Ornã',r:'laD',x:240}]},
   hot:[{n:'orna',x:300,y:240,label:'Esta será a casa do Senhor'}], beats:[
    {who:'Davi', t:'Não tomarei o que é teu para o Senhor, para que não ofereça holocausto sem custo.', ref:'1Cr 21:24'},
    {nar:'Davi edificou ali um altar ao Senhor e invocou o Senhor, que lhe respondeu com fogo do céu sobre o altar do holocausto. E o Senhor mandou o anjo meter a espada na bainha.', ref:'1Cr 21:26-27'},
    {game:'lacuna', w:'fogo', ops:['chuva','vento']},
    {nar:'E disse Davi: esta será a Casa do Senhor Deus, e este será o altar do holocausto para Israel.', ref:'1Cr 22:1'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Davi vence as nações','Consagra o ouro ao Senhor','Satanás incita o censo','Caia eu nas mãos do Senhor','Davi compra a eira de Ornã','Fogo do céu sobre o altar'], ref:'1Cr 18–21', done:'O lugar do pecado e do perdão de Davi virou o lugar do templo: Deus transforma a eira da misericórdia em casa de oração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Caia eu, pois, nas mãos do Senhor, porque são muitíssimas as suas misericórdias', ref:'1Cr 21:13'}
  ]}
 ],
 notes:{
  vitorias:{tipo:'hist', t:'Por onde quer que ia', p:['Os capítulos 18–20 resumem as guerras de Davi contra filisteus, moabitas, sírios, edomitas e amonitas (1Cr 18–20). Crônicas não repete o pecado com Bate-Seba: o foco está no reino e no templo.','O bronze tomado de Hadadezer foi usado por Salomão no mar de bronze, nas colunas e nos utensílios (1Cr 18:8). As vitórias de Davi já preparavam a casa de Deus.'], src:'2Sm 8–10; 1Cr 18–20; 1Rs 7:13-47.'},
  censo2:{tipo:'teo', t:'Satanás e o censo', p:['2 Samuel diz que a ira do Senhor incitou Davi (2Sm 24:1); Crônicas diz que Satanás o incitou (1Cr 21:1). Os dois são verdade: Deus permitiu que o tentador agisse, sem ser autor do pecado (Jó 1–2; Tg 1:13).','Davi confessou: pequei gravemente (1Cr 21:8), e escolheu cair nas mãos de Deus, cujas misericórdias são muitíssimas (1Cr 21:13). Ele se ofereceu pelo povo: estas ovelhas, que fizeram? (1Cr 21:17).'], src:'2Sm 24:1; 1Cr 21:1-17; Jó 1:6-12; Tg 1:13-15.'},
  orna:{tipo:'teo', t:'Esta será a casa do Senhor', p:['Ornã (Araúna) ofereceu tudo de graça, mas Davi pagou o preço inteiro: não ofereceria a Deus o que não lhe custasse nada (1Cr 21:22-25). Deus respondeu com fogo do céu, como no tabernáculo (Lv 9:24) e depois no templo (2Cr 7:1).','Só Crônicas diz claramente que ali seria o templo (1Cr 22:1; 2Cr 3:1): o monte Moriá, onde Abraão ofereceu Isaque (Gn 22:2). O lugar do sacrifício que fez parar o juízo virou o lugar da casa de Deus.'], src:'Gn 22:2,14; Lv 9:24; 1Cr 21:18 – 22:1; 2Cr 3:1; 7:1.'}
 },
 endTitle:'A eira da misericórdia', endText:'O Senhor dava vitória a Davi por onde ia, e Davi reinava com justiça. Ele consagrou a Deus o ouro e o bronze das guerras, que serviriam para o templo. Mas Satanás incitou Davi a contar o povo, e isso pareceu mal a Deus. Davi confessou e escolheu cair nas mãos do Senhor, porque as suas misericórdias são muitíssimas. Comprou a eira de Ornã pelo preço inteiro, para não oferecer a Deus algo sem custo; Deus respondeu com fogo do céu sobre o altar. Davi disse: aqui será a casa do Senhor.',
 events:[['Juízo e justiça','1Cr 18:14'],['O ouro consagrado','1Cr 18:11'],['Satanás incita o censo','1Cr 21:1'],['Muitíssimas misericórdias','1Cr 21:13'],['A eira de Ornã','1Cr 21:24'],['Fogo do céu','1Cr 21:26']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Sede sóbrios, vigiai, porque o diabo, vosso adversário, anda em derredor.','1Pe 5:8'],['Fostes comprados por bom preço.','1Co 6:20'],['O bom Pastor dá a sua vida pelas ovelhas.','Jo 10:11']]},
 promessa:{t:'As misericórdias do Senhor são muitíssimas', ref:'1Cr 21:13'},
 versiculo:{v:'Caia eu, pois, nas mãos do Senhor, porque são muitíssimas as suas misericórdias', ref:'1Cr 21:13'},
 conversa:['O que Davi fazia a todo o seu povo? (1Cr 18:14)','Quem incitou Davi a contar o povo? (1Cr 21:1)','Como Deus respondeu ao altar de Davi? (1Cr 21:26)'],
 read:'Leiam 1 Crônicas 21:13-27 e 2 Crônicas 3:1. Perguntem: por que o lugar do perdão virou o lugar do templo?',
 estudo:{
  leitura:'Gênesis 22:1-14; 2 Samuel 8–10; 24; 1 Crônicas 18–21; 22:1; 2 Crônicas 3:1; Tiago 1:13-15; 1 Pedro 5:8-9',
  interpretar:[
   {q:'O que Davi fez com os despojos das guerras?',
    ops:['Consagrou ao Senhor para o templo','Repartiu tudo entre os seus soldados','Guardou para o seu palácio'],
    com:'Também estes consagrou o rei Davi ao Senhor (1Cr 18:11).', refs:'1Cr 18:8-11'},
   {q:'Como entender que Satanás incitou Davi?',
    com:'Deus permitiu a tentação, mas Davi foi responsável e confessou: pequei gravemente (1Cr 21:1,8; Tg 1:13-14).', refs:'2Sm 24:1; 1Cr 21:1-8; Tg 1:13-14'},
   {q:'Por que a eira de Ornã é tão importante?',
    ops:['Ali Deus aceitou o sacrifício, parou o juízo e ali seria o templo','Ali Abraão comprou a sepultura de Sara, e ali Davi quis ser enterrado','Ali os jebuseus guardavam o seu ouro, e ali ficaria o palácio do rei'],
    com:'Esta será a Casa do Senhor Deus, e este será o altar do holocausto para Israel (1Cr 22:1).', refs:'1Cr 21:26 – 22:1; 2Cr 3:1'}
  ],
  comparar:{t:'o fogo que aceita o sacrifício', passagens:[
    {ref:'Lv 9:24', t:'Saiu fogo de diante do Senhor e consumiu o holocausto.'},
    {ref:'1Cr 21:26', t:'Lhe respondeu com fogo do céu sobre o altar do holocausto.'},
    {ref:'2Cr 7:1', t:'Desceu o fogo do céu e consumiu o holocausto.'}],
   q:'O que essas passagens mostram?',
   com:'No tabernáculo, na eira e no templo, Deus mostrou com fogo que aceitava o sacrifício.'},
  cristo:'Davi pagou o preço inteiro pela eira, e ali o sacrifício fez parar o juízo. Perto desse mesmo monte, Jesus pagou o preço mais alto: nós fomos comprados por bom preço (1Co 6:20), não com prata ou ouro, mas com o seu sangue (1Pe 1:18-19). Davi se ofereceu pelas ovelhas; Jesus, o bom Pastor, de fato deu a vida por elas (Jo 10:11).',
  aplicar:['Ofereça a Deus esta semana algo que custe de verdade: tempo, conforto ou dinheiro.','Quando errar, faça como Davi: confesse e lance-se na misericórdia de Deus.']
 }});

/* ===================== 1Cr 22 ===================== */
CAPS.push({...REINO, id:'c1-06', title:'1 Crônicas 22: Davi prepara o templo', ref:'1Cr 22',
 scenes:[
  {place:'Magnífica em excelência', ref:'1Cr 22:1-5', bg:'templo', cue:'campo', flags:{construcao:true, mar:false, altar:false, gente:[{...DAVIV, x:200}]},
   hot:[{n:'prepara',x:300,y:240,label:'Pedras, ferro, bronze e cedro'}], beats:[
    {nar:'Davi mandou ajuntar os estrangeiros para lavrar pedras, preparou ferro em abundância, bronze sem peso e madeira de cedro sem número.', ref:'1Cr 22:2-4'},
    {who:'Davi', t:'Salomão, meu filho, ainda é moço e tenro, e a casa que se há de edificar para o Senhor se há de fazer magnífica em excelência; pelo que eu agora lha prepararei.', ref:'1Cr 22:5'},
    {game:'lacuna', w:'magnífica', ops:['pequena','escondida']},
    {game:'texto', q:'Se Davi não podia construir, o que ele fez?', ops:['Preparou tudo em abundância para o filho','Desistiu do templo','Construiu outro palácio'], ref:'1Cr 22:5', tip:'Ele fez o que podia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Homem de repouso', ref:'1Cr 22:6-10', bg:'palacio', cue:'alianca', flags:{trono:false, gente:[{...DAVIV, x:160},{...SAL, x:240}]},
   hot:[{n:'salomao2',x:300,y:240,label:'Salomão quer dizer paz'}], beats:[
    {nar:'Davi chamou Salomão e lhe disse: Deus me disse: tu derramaste sangue em abundância; não edificarás casa ao meu nome.', ref:'1Cr 22:6-8'},
    {who:'Davi', t:'Eis que o filho que te nascer será homem de repouso... Salomão será o seu nome; e paz e descanso darei a Israel nos seus dias. Este edificará casa ao meu nome.', ref:'1Cr 22:9-10'},
    {game:'lacuna', w:'repouso', ops:['guerra','força']},
    {game:'texto', q:'O que o nome Salomão lembra?', ops:['Paz (shalom)','Força','Riqueza'], ref:'1Cr 22:9', tip:'Paz e descanso nos seus dias.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Esforça-te e tem bom ânimo', ref:'1Cr 22:11-19', bg:'templo', cue:'alianca', flags:{construcao:true, mar:false, gente:[{...DAVIV, x:160},{...SAL, x:240}]},
   hot:[{n:'animo',x:300,y:240,label:'Levantai-vos e edificai'}], beats:[
    {who:'Davi', t:'Esforça-te e tem bom ânimo; não temas, nem te espantes.', ref:'1Cr 22:13'},
    {game:'lacuna', w:'ânimo', ops:['ouro','medo']},
    {nar:'Davi ordenou aos príncipes que ajudassem Salomão: dispondes, pois, agora o vosso coração e a vossa alma para buscardes ao Senhor, vosso Deus; e levantai-vos e edificai o santuário do Senhor Deus.', ref:'1Cr 22:17-19'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Davi escolhe o lugar do templo','Prepara pedras, ferro e cedro','Salomão ainda é moço','Tu derramaste muito sangue','O filho será homem de repouso','Esforça-te e tem bom ânimo'], ref:'1Cr 22', done:'Davi não viu o templo pronto, mas deixou tudo preparado e um filho encorajado: há obras que semeamos para outra geração colher.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Esforça-te e tem bom ânimo; não temas, nem te espantes', ref:'1Cr 22:13'}
  ]}
 ],
 notes:{
  prepara:{tipo:'teo', t:'Pedras, ferro, bronze e cedro', p:['Henry resume: Davi não podia construir, mas faria tudo o que podia; preparou em abundância antes de morrer. Ele juntou materiais "sem peso" e "sem número" (1Cr 22:3-4,14).','A casa devia ser magnífica para mostrar a glória de Deus a todas as terras (1Cr 22:5). Quem não pode fazer tudo pode preparar o caminho para outros.'], src:'1Cr 22:1-5,14-16; 29:2-5; Matthew Henry, Comentário sobre 1 Crônicas 22.'},
  salomao2:{tipo:'teo', t:'Salomão quer dizer paz', p:['Henry nota que Davi dá a Salomão a razão por que ele devia construir o templo. Davi foi homem de guerra; o templo seria obra de um rei de paz (1Cr 22:8-9).','O nome Salomão vem de shalom, paz. Isaías anuncia um Filho cujo nome será Príncipe da Paz, e da paz do seu governo não haverá fim (Is 9:6-7).'], src:'1Cr 22:6-10; 28:3; Is 9:6-7; Matthew Henry, Comentário sobre 1 Crônicas 22.'},
  animo:{tipo:'teo', t:'Levantai-vos e edificai', p:['As palavras de Davi a Salomão lembram as de Moisés a Josué: esforça-te e tem bom ânimo (Dt 31:7-8; Js 1:6-9). A força vinha de guardar a lei do Senhor (1Cr 22:12-13).','O templo não era só obra do rei: todos os príncipes deviam dispor o coração para buscar ao Senhor e edificar (1Cr 22:17-19). A obra de Deus é feita por um povo inteiro.'], src:'Dt 31:7-8; Js 1:6-9; 1Cr 22:11-19; 1Co 3:9-11.'}
 },
 endTitle:'Preparar para outra geração', endText:'Davi não podia construir o templo, mas preparou tudo: mandou lavrar pedras e juntou ferro, bronze e cedro em quantidade enorme, porque a casa de Deus devia ser magnífica. Chamou Salomão e explicou: Deus me disse que eu derramei muito sangue; o meu filho será homem de paz, e ele construirá a casa. Disse a Salomão: esforça-te e tem bom ânimo; não temas. E mandou os príncipes ajudarem: disponde o coração para buscar ao Senhor e edificai o seu santuário.',
 events:[['O lugar escolhido','1Cr 22:1'],['Pedras lavradas','1Cr 22:2'],['Magnífica em excelência','1Cr 22:5'],['Tu derramaste sangue','1Cr 22:8'],['O homem de repouso','1Cr 22:9'],['Esforça-te e tem bom ânimo','1Cr 22:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu plantei, Apolo regou; mas Deus deu o crescimento.','1Co 3:6'],['Porque o seu nome será: Maravilhoso, Conselheiro, Deus Forte, Pai da Eternidade, Príncipe da Paz.','Is 9:6'],['Sede firmes e constantes, sempre abundantes na obra do Senhor.','1Co 15:58']]},
 promessa:{t:'Deus dá paz e descanso no tempo do Filho prometido', ref:'1Cr 22:9'},
 versiculo:{v:'Esforça-te e tem bom ânimo; não temas, nem te espantes', ref:'1Cr 22:13'},
 conversa:['O que Davi preparou para o templo? (1Cr 22:2-4)','Por que Davi não construiu o templo? (1Cr 22:8)','O que Davi disse a Salomão? (1Cr 22:13)'],
 read:'Leiam 1 Crônicas 22:5-13 e 1 Coríntios 3:6-9. Perguntem: o que eu posso preparar hoje para a próxima geração conhecer a Deus?',
 estudo:{
  leitura:'Deuteronômio 31:7-8; Josué 1:6-9; 1 Crônicas 22; 28:2-10; Isaías 9:6-7; 1 Coríntios 3:6-15; 15:58',
  interpretar:[
   {q:'O que Davi fez, já que não podia construir?',
    ops:['Preparou tudo em abundância','Mandou parar toda a obra','Construiu um templo em Hebrom'],
    com:'Henry: Davi não podia construir, mas faria o que pudesse; preparou em abundância antes de morrer (1Cr 22:5).', refs:'1Cr 22:2-5,14'},
   {q:'Por que um homem de paz devia construir o templo?',
    com:'Porque a casa de Deus é lugar de paz e descanso, e o rei que a construiria era sinal do reino de paz de Deus (1Cr 22:8-10).', refs:'1Cr 22:8-10; Is 9:6-7'},
   {q:'De onde viria a força de Salomão?',
    ops:['De guardar a lei do Senhor e confiar que Deus estava com ele','Da amizade com os reis vizinhos e do ouro que Davi tinha juntado','Do exército que o seu pai deixou e dos conselhos de Joabe e Abiatar'],
    com:'Então, prosperarás, se tiveres cuidado de fazer os estatutos... esforça-te (1Cr 22:12-13).', refs:'1Cr 22:11-13,16'}
  ],
  comparar:{t:'esforça-te e tem bom ânimo', passagens:[
    {ref:'Js 1:9', t:'Esforça-te e tem bom ânimo; não pasmes, nem te espantes.'},
    {ref:'1Cr 22:13', t:'Esforça-te e tem bom ânimo; não temas, nem te espantes.'},
    {ref:'Jo 16:33', t:'Tende bom ânimo; eu venci o mundo.'}],
   q:'O que essas passagens mostram?',
   com:'Josué e Salomão receberam a mesma palavra para começar uma grande obra; Jesus a repete, porque ele venceu.'},
  cristo:'Davi preparou o templo, mas foi o filho, o rei de paz, que o construiu. Jesus é o Filho de Davi e o Príncipe da Paz (Is 9:6): ele edifica a casa de Deus, que é a igreja (Hb 3:6), e diz aos seus: tende bom ânimo, eu venci o mundo (Jo 16:33). Nós preparamos e plantamos, mas é Deus quem dá o crescimento.',
  aplicar:['O que você pode "preparar" para a fé dos seus filhos, sobrinhos ou alunos?','Leia Josué 1:9 e entregue a Deus um medo que está paralisando você.']
 }});

/* ===================== 1Cr 23–27 ===================== */
CAPS.push({...REINO, id:'c1-07', title:'1 Crônicas 23–27: levitas, cantores e porteiros', ref:'1Cr 23–27',
 scenes:[
  {place:'Cada manhã e cada tarde', ref:'1Cr 23', bg:'templo', cue:'alianca', flags:{gente:LEV.concat([{id:'levita',nm:'Levita',r:'laA',x:200}])},
   hot:[{n:'levitas',x:300,y:240,label:'Trinta e oito mil'}], beats:[
    {nar:'Davi, velho e farto de dias, fez Salomão rei e contou os levitas de trinta anos para cima: trinta e oito mil homens.', ref:'1Cr 23:1-3'},
    {nar:'O ofício deles era ajudar os sacerdotes no serviço da Casa do Senhor e estar cada manhã em pé, para louvarem e celebrarem ao Senhor; e semelhantemente à tarde.', ref:'1Cr 23:28-30'},
    {game:'lacuna', w:'manhã', ops:['festa','guerra']},
    {game:'texto', q:'Quando os levitas louvavam ao Senhor?', ops:['Cada manhã e cada tarde','Só nas festas','Só quando o rei mandava'], ref:'1Cr 23:30', tip:'Um louvor de todos os dias.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os turnos dos sacerdotes', ref:'1Cr 24', bg:'santuario', cue:'sonho', flags:{candelabro:true, gente:[{id:'sacerdote',nm:'Sacerdote',k:'old',r:'laA',x:200}]},
   hot:[{n:'abias',x:300,y:240,label:'O oitavo turno: Abias'}], beats:[
    {nar:'Os filhos de Arão foram repartidos por sortes em vinte e quatro turnos. A primeira sorte saiu a Jeoiaribe; a oitava, a Abias.', ref:'1Cr 24:1-10'},
    {game:'lacuna', w:'Abias', ops:['Arão','Abiatar']},
    {game:'texto', q:'Que sacerdote do Novo Testamento era do turno de Abias?', ops:['Zacarias, pai de João Batista','Caifás','Pedro'], ref:'1Cr 24:10; Lc 1:5', tip:'Ele estava servindo no templo quando o anjo apareceu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Profetizar com harpas', ref:'1Cr 25–27', bg:'tabernaculo', cue:'alianca', flags:{shofar:true, gente:[{id:'asafe',nm:'Asafe',r:'laC',x:140},{id:'hema',nm:'Hemã',r:'laA',x:200},{id:'jedutum',nm:'Jedutum',r:'laE',x:260}]},
   hot:[{n:'musica',x:300,y:240,label:'Cantores e porteiros'}], beats:[
    {nar:'Davi separou os filhos de Asafe, de Hemã e de Jedutum para profetizarem com harpas, com alaúdes e com címbalos. Eram duzentos e oitenta e oito, todos instruídos no canto do Senhor, o pequeno como o grande, o mestre como o discípulo.', ref:'1Cr 25:1,7-8'},
    {game:'lacuna', w:'harpas', ops:['espadas','arados']},
    {nar:'Também foram organizados os porteiros, os que cuidavam dos tesouros e os chefes do exército e da administração do reino.', ref:'1Cr 26:1; 27:1'},
    {game:'classificar', prompt:'Que grupo fazia isto?', cats:['Sacerdotes','Levitas e cantores'], ref:'1Cr 23–25', done:'Cada um tinha o seu lugar: os sacerdotes no altar, os levitas no serviço e no louvor.', items:[
      {t:'Oferecer incenso e sacrifícios', c:'Sacerdotes', ref:'1Cr 23:13'},
      {t:'Servir em 24 turnos sorteados', c:'Sacerdotes', ref:'1Cr 24:1-5'},
      {t:'Louvar cada manhã e cada tarde', c:'Levitas e cantores', ref:'1Cr 23:30'},
      {t:'Profetizar com harpas e címbalos', c:'Levitas e cantores', ref:'1Cr 25:1'},
      {t:'Cuidar das portas e dos tesouros', c:'Levitas e cantores', ref:'1Cr 26:1,20'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Para estarem cada manhã em pé, para louvarem e celebrarem ao Senhor', ref:'1Cr 23:30'}
  ]}
 ],
 notes:{
  levitas:{tipo:'hist', t:'Trinta e oito mil', p:['Com a arca em Jerusalém e o templo planejado, os levitas não precisavam mais carregar o tabernáculo; Davi lhes deu novos serviços (1Cr 23:25-32). A idade mínima baixou para vinte anos (1Cr 23:24,27).','O louvor diário, de manhã e de tarde, acompanhava os sacrifícios contínuos (1Cr 23:30-31; Êx 29:38-42). Muitos salmos foram compostos para esse serviço.'], src:'Nm 4:1-3; 1Cr 23; Êx 29:38-42; Sl 92 (título).'},
  abias:{tipo:'teo', t:'O oitavo turno: Abias', p:['Os 24 turnos garantiam que todos os sacerdotes servissem de forma organizada, por sorteio, sem favoritismo (1Cr 24:5,31).','Mil anos depois, Zacarias, "da ordem de Abias", estava no templo no seu turno quando o anjo Gabriel anunciou o nascimento de João Batista (Lc 1:5,8-13). A organização de Davi preparou o lugar onde começou o Evangelho de Lucas.'], src:'1Cr 24; Lc 1:5-13.'},
  musica:{tipo:'teo', t:'Cantores e porteiros', p:['A música do templo é chamada "profetizar" (1Cr 25:1-3): o louvor anunciava as obras de Deus. Todos aprendiam juntos, pequenos e grandes, mestres e discípulos (1Cr 25:8).','Crônicas dá valor a serviços que parecem pequenos: porteiros, tesoureiros, administradores (1Cr 26–27). Na casa de Deus, todo serviço importa.'], src:'1Cr 25–27; Sl 88 (título); 1Co 12:4-7; Cl 3:16.'}
 },
 endTitle:'Um lugar para cada um', endText:'Davi, já velho, fez Salomão rei e organizou o serviço da casa de Deus. Contou 38 mil levitas e lhes deu tarefas: ajudar os sacerdotes e louvar ao Senhor cada manhã e cada tarde. Dividiu os sacerdotes em 24 turnos por sorteio; o oitavo foi o de Abias, e mil anos depois Zacarias, pai de João Batista, servia nesse turno. Separou os filhos de Asafe, Hemã e Jedutum para profetizar com harpas e címbalos, e organizou porteiros, tesoureiros e oficiais. Cada um tinha o seu lugar no serviço a Deus.',
 events:[['Salomão feito rei','1Cr 23:1'],['38 mil levitas','1Cr 23:3'],['Louvor de manhã e de tarde','1Cr 23:30'],['24 turnos de sacerdotes','1Cr 24:18'],['O turno de Abias','1Cr 24:10'],['Profetizar com harpas','1Cr 25:1']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Zacarias, da ordem de Abias.','Lc 1:5'],['Há diversidade de dons, mas o Espírito é o mesmo.','1Co 12:4'],['Mas vós sois a geração eleita, o sacerdócio real.','1Pe 2:9']]},
 promessa:{t:'O serviço fiel a Deus nunca é esquecido', ref:'1Cr 24:10; Lc 1:5'},
 versiculo:{v:'Para estarem cada manhã em pé, para louvarem e celebrarem ao Senhor', ref:'1Cr 23:30'},
 conversa:['Quantos levitas Davi contou? (1Cr 23:3)','Quando eles louvavam? (1Cr 23:30)','Qual era o turno de Zacarias? (Lc 1:5)'],
 read:'Leiam 1 Crônicas 23:28-30 e Lucas 1:5-13. Perguntem: qual é o meu "turno" de serviço na casa de Deus?',
 estudo:{
  leitura:'Números 4:1-3; 1 Crônicas 23–27; Salmo 92; Lucas 1:5-25; Romanos 12:4-8; 1 Coríntios 12:4-27; 1 Pedro 2:5,9',
  interpretar:[
   {q:'Por que Davi reorganizou os levitas?',
    ops:['Com a arca em Jerusalém, eles ganharam o serviço do templo e do louvor','Muitos tinham morrido na guerra, e faltava gente para carregar a tenda sagrada','O povo reclamava do dízimo, e Davi quis diminuir o número de levitas'],
    com:'Não terão necessidade de levar mais o tabernáculo... seu ofício era... louvarem (1Cr 23:26-30).', refs:'1Cr 23:25-32'},
   {q:'Que ligação há entre os turnos de Davi e o Novo Testamento?',
    com:'Zacarias servia no turno de Abias, organizado por Davi, quando recebeu o anúncio de João Batista (1Cr 24:10; Lc 1:5-13).', refs:'1Cr 24:10; Lc 1:5-13'},
   {q:'O que significa "profetizar com harpas"?',
    ops:['Anunciar as obras de Deus pelo louvor','Adivinhar o futuro com a ajuda da música','Tocar músicas sem letra até dormir'],
    com:'Para profetizarem com harpas... para louvar e celebrar ao Senhor (1Cr 25:1-3).', refs:'1Cr 25:1-8'}
  ],
  comparar:{t:'o sacerdócio', passagens:[
    {ref:'1Cr 23:13', t:'Arão foi separado para santificar as coisas santíssimas.'},
    {ref:'Hb 7:24', t:'Este, porque permanece eternamente, tem um sacerdócio perpétuo.'},
    {ref:'1Pe 2:9', t:'Vós sois a geração eleita, o sacerdócio real.'}],
   q:'O que essas passagens mostram?',
   com:'O sacerdócio de Arão apontava para Jesus, o Sumo Sacerdote eterno, que faz de todo o seu povo um sacerdócio real.'},
  cristo:'Os sacerdotes serviam em turnos, porque morriam e precisavam ser substituídos. Jesus é o Sumo Sacerdote que permanece para sempre e nunca sai de turno (Hb 7:23-25). E, nele, todo o povo de Deus vira um sacerdócio real, oferecendo louvor manhã e tarde (1Pe 2:9; Hb 13:15). Foi no turno de Abias que o anjo anunciou João, o precursor de Cristo.',
  aplicar:['Separe um momento de louvor de manhã e outro à tarde, como os levitas.','Descubra um serviço "escondido" na sua igreja (portas, limpeza, cuidado) e ofereça ajuda.']
 }});

/* ===================== 1Cr 28–29 ===================== */
CAPS.push({...REINO, id:'c1-08', title:'1 Crônicas 28–29: Tua é, Senhor, a magnificência', ref:'1Cr 28–29',
 scenes:[
  {place:'Conhece o Deus de teu pai', ref:'1Cr 28', bg:'palacio', cue:'alianca', flags:{gente:[{...DAVIV, x:160},{...SAL, x:240}]},
   hot:[{n:'planta',x:300,y:240,label:'A planta do templo'}], beats:[
    {who:'Davi', t:'E tu, meu filho Salomão, conhece o Deus de teu pai e serve-o com um coração perfeito e com uma alma voluntária. Se o buscares, será achado de ti.', ref:'1Cr 28:9'},
    {game:'lacuna', w:'voluntária', ops:['cansada','dividida']},
    {nar:'Davi deu a Salomão a planta do pórtico, das casas, dos tesouros e do propiciatório, tudo o que tinha no espírito, por escrito da mão do Senhor.', ref:'1Cr 28:11-12,19'},
    {game:'texto', q:'Quem deu a Davi a planta do templo?', ops:['O Senhor, por escrito da sua mão','Hirão, rei de Tiro','Os egípcios'], ref:'1Cr 28:19', tip:'Como Moisés recebeu o modelo do tabernáculo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ofereceram voluntariamente', ref:'1Cr 29:1-9', bg:'templo', cue:'alianca', flags:{construcao:true, mar:false, gente:POVO},
   hot:[{n:'ofertas',x:300,y:240,label:'Com coração perfeito'}], beats:[
    {nar:'Davi deu do seu próprio tesouro ouro e prata para a casa de Deus e perguntou: quem, pois, está disposto a encher a sua mão, hoje, para o Senhor? Os chefes e o povo ofereceram voluntariamente.', ref:'1Cr 29:3-6'},
    {nar:'E o povo se alegrou do que deram voluntariamente; porque com coração perfeito voluntariamente deram ao Senhor; e também o rei Davi se alegrou com grande alegria.', ref:'1Cr 29:9'},
    {game:'lacuna', w:'alegrou', ops:['entristeceu','cansou']},
    {game:'texto', q:'Como o povo ofertou?', ops:['Voluntariamente e com alegria','Obrigado pelo rei','Com tristeza'], ref:'1Cr 29:9', tip:'Deus ama quem dá com alegria.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Tudo vem de ti', ref:'1Cr 29:10-30', bg:'templo', cue:'alianca', flags:{gloria:true, gente:[{...DAVIV, x:200}]},
   hot:[{n:'magnificencia',x:300,y:240,label:'Farto de dias'}], beats:[
    {who:'Davi', t:'Tua é, Senhor, a magnificência, e o poder, e a honra, e a vitória, e a majestade; porque teu é tudo quanto há nos céus e na terra.', ref:'1Cr 29:11'},
    {who:'Davi', t:'Porque quem sou eu, e quem é o meu povo, para que pudéssemos oferecer voluntariamente coisas semelhantes? Porque tudo vem de ti, e da tua mão to damos.', ref:'1Cr 29:14'},
    {game:'lacuna', w:'mão', ops:['casa','força']},
    {nar:'Salomão se assentou no trono do Senhor, como rei, em lugar de Davi, seu pai. E Davi morreu em boa velhice, farto de dias, de riquezas e de glória.', ref:'1Cr 29:23,28'},
    {game:'ordem', prompt:'Ponha a vida de Davi em Crônicas em ordem.', items:['Todo Israel unge Davi em Hebrom','A arca sobe com louvor','Uma casa para sempre','A eira de Ornã','Davi prepara o templo','Tua é, Senhor, a magnificência'], ref:'1Cr 11–29', done:'Crônicas termina Davi em louvor: tudo vem de Deus, e Salomão se assenta no trono do Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Tudo vem de ti, e da tua mão to damos', ref:'1Cr 29:14'}
  ]}
 ],
 notes:{
  planta:{tipo:'teo', t:'A planta do templo', p:['Diante de toda a assembleia, Davi entregou o reino e a obra a Salomão (1Cr 28:1-8). O centro do conselho é o coração: conhecer a Deus, servi-lo com coração perfeito e alma voluntária, buscá-lo (1Cr 28:9).','A planta veio de Deus, como o modelo do tabernáculo dado a Moisés (1Cr 28:11-19; Êx 25:9,40). Davi encerrou com a palavra de Josué: esforça-te, o Senhor não te deixará (1Cr 28:20).'], src:'Êx 25:9,40; Js 1:5-9; 1Cr 28; Hb 8:5.'},
  ofertas:{tipo:'teo', t:'Com coração perfeito', p:['Henry diz que Davi deu um bom exemplo: ofereceu do seu tesouro pessoal antes de pedir ao povo (1Cr 29:2-5). Os líderes e o povo responderam com alegria (1Cr 29:6-9).','A oferta como a do deserto, quando o povo trouxe tanto que foi preciso mandar parar (Êx 36:5-7). Paulo ensina: Deus ama ao que dá com alegria (2Co 9:7).'], src:'Êx 35:20-29; 36:5-7; 1Cr 29:1-9; 2Co 8:1-5; 9:7; Matthew Henry, Comentário sobre 1 Crônicas 29.'},
  magnificencia:{tipo:'teo', t:'Farto de dias', p:['A oração de Davi é uma das mais belas da Bíblia: tudo é de Deus, e o que oferecemos já veio da mão dele (1Cr 29:10-19). Henry diz o mesmo: tudo o que deram para o templo do Senhor era dele mesmo.','O fim de Davi em Crônicas é sereno: Salomão no "trono do Senhor" e Davi farto de dias, riquezas e glória (1Cr 29:23,28). A doxologia de Jesus no Pai-nosso ecoa esta oração: teu é o reino, o poder e a glória (Mt 6:13).'], src:'1Cr 29:10-30; Mt 6:13; Rm 11:36; Matthew Henry, Comentário sobre 1 Crônicas 29.'}
 },
 endTitle:'Tudo vem de ti', endText:'Davi reuniu todos os líderes e disse a Salomão: conhece o Deus de teu pai e serve-o de coração inteiro e de boa vontade; se o buscares, ele será achado. Entregou-lhe a planta do templo, que recebera de Deus. Deu ouro e prata do seu próprio tesouro e perguntou quem queria ofertar também; o povo deu com alegria. Então Davi orou: tua é, Senhor, a grandeza, o poder e a glória; tudo vem de ti, e só te damos o que veio da tua mão. Salomão se assentou no trono do Senhor, e Davi morreu farto de dias.',
 events:[['Conhece o Deus de teu pai','1Cr 28:9'],['A planta do templo','1Cr 28:11'],['Quem está disposto?','1Cr 29:5'],['O povo oferta com alegria','1Cr 29:9'],['Tua é a magnificência','1Cr 29:11'],['Davi, farto de dias','1Cr 29:28']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque teu é o Reino, e o poder, e a glória, para sempre. Amém!','Mt 6:13'],['Deus ama ao que dá com alegria.','2Co 9:7'],['Porque dele, e por ele, e para ele são todas as coisas.','Rm 11:36']]},
 promessa:{t:'Quem busca a Deus o encontra', ref:'1Cr 28:9'},
 versiculo:{v:'Tudo vem de ti, e da tua mão to damos', ref:'1Cr 29:14'},
 conversa:['Que conselho Davi deu a Salomão? (1Cr 28:9)','Como o povo ofertou para o templo? (1Cr 29:9)','O que Davi disse sobre tudo o que temos? (1Cr 29:14)'],
 read:'Leiam 1 Crônicas 29:10-14 e Mateus 6:9-13. Perguntem: eu ofereço a Deus como dono ou como quem devolve o que é dele?',
 estudo:{
  leitura:'Êxodo 25:8-9; 36:2-7; 1 Crônicas 28–29; Salmo 24:1; Mateus 6:9-13; Romanos 11:33-36; 2 Coríntios 9:6-8',
  interpretar:[
   {q:'Qual foi o centro do conselho de Davi a Salomão?',
    ops:['Conhecer e servir a Deus de coração perfeito e alma voluntária','Terminar depressa a obra do templo para ficar mais famoso que o pai','Vencer os inimigos que sobraram e aumentar os limites do seu reino'],
    com:'Conhece o Deus de teu pai e serve-o com um coração perfeito... se o buscares, será achado de ti (1Cr 28:9).', refs:'1Cr 28:9-10,20'},
   {q:'O que fez o povo ofertar com alegria?',
    com:'O exemplo do rei, que deu primeiro do seu tesouro, e a consciência de que davam ao Senhor (1Cr 29:3-9). Henry: Davi deu um bom exemplo.', refs:'1Cr 29:1-9'},
   {q:'O que Davi entendeu sobre as ofertas?',
    ops:['Que tudo vem de Deus e só devolvemos o que é dele','Que Deus fica em dívida com aqueles que dão muito para a sua casa','Que as ofertas dos chefes valem mais que as ofertas do povo'],
    com:'Tudo vem de ti, e da tua mão to damos (1Cr 29:14).', refs:'1Cr 29:11-16; Sl 24:1'}
  ],
  comparar:{t:'teu é o reino', passagens:[
    {ref:'1Cr 29:11', t:'Tua é, Senhor, a magnificência, e o poder, e a honra.'},
    {ref:'Mt 6:13', t:'Porque teu é o Reino, e o poder, e a glória, para sempre.'},
    {ref:'Ap 5:12', t:'Digno é o Cordeiro... de receber o poder, e riquezas, e sabedoria, e força, e honra, e glória.'}],
   q:'O que essas passagens mostram?',
   com:'O louvor de Davi se repete na oração que Jesus ensinou e no cântico ao Cordeiro no céu.'},
  cristo:'Davi terminou a vida dizendo: tua é, Senhor, a magnificência, e tudo vem de ti. Jesus ensinou os discípulos a orar assim: teu é o Reino, o poder e a glória (Mt 6:13). E no céu o mesmo louvor é dado ao Cordeiro que foi morto (Ap 5:12). Salomão se assentou no "trono do Senhor"; Jesus se assentou à direita do Pai, e o seu trono é para sempre (Hb 1:3,8).',
  aplicar:['Ore 1 Crônicas 29:11-14 em voz alta hoje.','Ofereça algo a Deus esta semana com alegria, lembrando que tudo veio da mão dele.']
 }});

})();
