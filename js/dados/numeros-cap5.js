/* Números capítulo por capítulo, lote 5: Nm 22 – 27. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, JOS = {id:'josue', nm:'Josué', r:'laB'};
const ELEAZAR = {id:'eleazar', nm:'Eleazar', r:'laE'}, FINEIAS = {id:'fineias', nm:'Fineias', r:'laD'};
const BALAAO = {id:'balaao', nm:'Balaão', k:'old', r:'laB'}, BALAQUE = {id:'balaque', nm:'Balaque', r:'laE'};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Nm 22 ===================== */
CAPS.push({...ERA, id:'nm-22', title:'Números 22: Balaque, Balaão e a jumenta', ref:'Nm 22',
 scenes:[
  {place:'Vem, amaldiçoa-me este povo', ref:'Nm 22:1-14', bg:'mispe', cue:'venda', flags:{gente:[{...BALAQUE, x:130},{...BALAAO, x:250}]},
   hot:[{n:'balaque',x:300,y:240,label:'Bendito é'}], beats:[
    {who:'Balaque', t:'Vem, pois, agora, rogo-te, amaldiçoa-me este povo, pois mais poderoso é do que eu.', ref:'Nm 22:6'},
    {who:'Deus', t:'Não irás com eles, nem amaldiçoarás a este povo, porquanto bendito é.', ref:'Nm 22:12'},
    {game:'lacuna', w:'bendito', ops:['maldito','fraco']},
    {game:'texto', q:'Por que Balaão não podia amaldiçoar Israel?', ops:['Porque Deus o tinha abençoado','Porque Israel era pequeno','Porque Balaão estava doente'], ref:'Nm 22:12', tip:'Lembre a promessa a Abraão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A jumenta viu o Anjo', ref:'Nm 22:21-30', bg:'mispe', cue:'venda', flags:{jumenta:true, gente:[{...BALAAO, x:240}]},
   hot:[{n:'jumenta',x:150,y:260,label:'A boca da jumenta'}], beats:[
    {nar:'E a jumenta viu o Anjo do Senhor, que estava no caminho, com a sua espada desembainhada na mão; pelo que se desviou a jumenta do caminho. Três vezes Balaão a espancou.', ref:'Nm 22:23-27'},
    {nar:'Então, o Senhor abriu a boca da jumenta.', ref:'Nm 22:28'},
    {who:'A jumenta', t:'Que te fiz eu, que me espancaste estas três vezes?', ref:'Nm 22:28'},
    {game:'lacuna', w:'espancaste', ops:['salvaste','vendeste']},
    {game:'quem', ops:['Balaque','Deus','A jumenta'], ref:'Nm 22', done:'O rei pagava, o profeta ia, e uma jumenta enxergou o que o profeta não via.', items:[
      {t:'Amaldiçoa-me este povo.', who:'Balaque', ref:'Nm 22:6'},
      {t:'Não amaldiçoarás a este povo, porquanto bendito é.', who:'Deus', ref:'Nm 22:12'},
      {t:'Que te fiz eu, que me espancaste estas três vezes?', who:'A jumenta', ref:'Nm 22:28'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O teu caminho é perverso', ref:'Nm 22:31-41', bg:'mispe', cue:'alianca', flags:{gente:[{...BALAAO, x:180},{...BALAQUE, x:280}]},
   hot:[{n:'anjo',x:300,y:240,label:'Só a palavra que eu te disser'}], beats:[
    {nar:'Então, o Senhor abriu os olhos a Balaão, e ele viu o Anjo do Senhor, que estava no caminho, e a sua espada desembainhada na mão; pelo que inclinou a cabeça e prostrou-se sobre a sua face.', ref:'Nm 22:31'},
    {who:'O Anjo do Senhor', t:'Vai-te com estes homens; mas somente a palavra que eu falar a ti, esta falarás.', ref:'Nm 22:35'},
    {game:'lacuna', w:'palavra', ops:['moeda','espada']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Balaque manda chamar Balaão','Deus diz: não amaldiçoarás','Balaque oferece mais honra','Balaão vai','A jumenta vê o Anjo três vezes','A jumenta fala','Balaão vê o Anjo e se prostra'], ref:'Nm 22', done:'O profeta que vendia palavras teve de aprender com uma jumenta: só a palavra de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não amaldiçoarás a este povo, porquanto bendito é', ref:'Nm 22:12'}
  ]}
 ],
 notes:{
  balaque:{tipo:'hist', t:'Bendito é', p:['Balaque, rei de Moabe, viu o que Israel fez aos amorreus e teve medo (Nm 22:2-3). Mandou chamar Balaão, um adivinho famoso de Petor, perto do Eufrates, para amaldiçoar Israel (Nm 22:5-6).','Deus disse a Balaão: não amaldiçoarás, porque bendito é (Nm 22:12). Era a promessa feita a Abraão: abençoarei os que te abençoarem e amaldiçoarei os que te amaldiçoarem (Gn 12:3).'], src:'Gn 12:2-3; Nm 22:1-14; Dt 23:4-5.'},
  jumenta:{tipo:'teo', t:'A boca da jumenta', p:['Balaão queria a recompensa de Balaque (2Pe 2:15). Deus deixou que ele fosse, mas o Anjo do Senhor se pôs no caminho como adversário (Nm 22:22). A jumenta viu o Anjo três vezes; o "vidente" não viu nada e espancou a jumenta (Nm 22:23-27).','Henry resume: o Senhor abriu a boca da jumenta. E comenta que aquele Anjo era adversário de Balaão porque Balaão o tinha por adversário. Pedro diz que uma jumenta muda, falando com voz humana, impediu a loucura do profeta (2Pe 2:16).'], src:'Nm 22:21-30; 2Pe 2:15-16; Jd 11; Matthew Henry, Comentário sobre Números 22.'},
  anjo:{tipo:'teo', t:'Só a palavra que eu te disser', p:['Quando os olhos de Balaão se abriram, ele viu o Anjo com a espada e se prostrou (Nm 22:31). O Anjo disse: o teu caminho é perverso diante de mim (Nm 22:32).','A ordem final foi clara: só falarás a palavra que eu te disser (Nm 22:35,38). Balaão podia ser contratado, mas a palavra de Deus não podia ser comprada.'], src:'Nm 22:31-41; 23:12,26; 24:13.'}
 },
 endTitle:'A jumenta que viu', endText:'Balaque, rei de Moabe, com medo de Israel, mandou chamar o adivinho Balaão para amaldiçoar o povo. Deus disse: não amaldiçoarás, porque é bendito. Mas Balaão queria a recompensa e foi. No caminho, o Anjo do Senhor se pôs à frente; a jumenta o viu três vezes e Balaão a espancou. Deus abriu a boca da jumenta, abriu os olhos de Balaão, e o Anjo disse: só falarás a palavra que eu te disser.',
 events:[['Balaque tem medo','Nm 22:3'],['Amaldiçoa-me este povo','Nm 22:6'],['Porquanto bendito é','Nm 22:12'],['A jumenta vê o Anjo','Nm 22:23'],['A jumenta fala','Nm 22:28'],['Só a palavra que eu falar','Nm 22:35']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Seguindo o caminho de Balaão, filho de Beor, que amou o prêmio da injustiça.','2Pe 2:15'],['Uma jumenta muda, falando com voz humana, impediu a loucura do profeta.','2Pe 2:16'],['Se Deus é por nós, quem será contra nós?','Rm 8:31']]},
 promessa:{t:'Ninguém amaldiçoa quem Deus abençoou', ref:'Nm 22:12; Gn 12:3'},
 versiculo:{v:'Não amaldiçoarás a este povo, porquanto bendito é', ref:'Nm 22:12'},
 conversa:['Por que Balaque chamou Balaão? (Nm 22:6)','O que a jumenta viu? (Nm 22:23)','O que o Anjo mandou Balaão falar? (Nm 22:35)'],
 read:'Leiam Números 22:21-35 e 2 Pedro 2:15-16. Perguntem: o que torna alguém "cego" para Deus?',
 estudo:{
  leitura:'Gênesis 12:1-3; Números 22; Deuteronômio 23:4-5; 2 Pedro 2:15-16; Judas 11',
  interpretar:[
   {q:'Por que Balaão foi, se Deus disse "não irás"?',
    ops:['Porque amava a recompensa de Balaque','Porque queria ensinar a lei em Moabe','Porque Israel o tinha tratado muito mal'],
    com:'Balaque ofereceu mais honra e dinheiro (Nm 22:15-17), e Balaão insistiu. Pedro diz que ele amou o prêmio da injustiça (2Pe 2:15).', refs:'Nm 22:15-20; 2Pe 2:15'},
   {q:'O que a jumenta tem a ensinar?',
    com:'O "vidente" famoso não via o Anjo; a jumenta via (Nm 22:23-27). Quando o coração está preso ao dinheiro, até um animal enxerga mais que nós.', refs:'Nm 22:22-33; 2Pe 2:16'},
   {q:'Por que Balaão só podia falar a palavra de Deus?',
    ops:['Porque a palavra de Deus não pode ser comprada','Porque tinha medo dos soldados de Balaque','Porque não sabia falar a língua de Moabe'],
    com:'Somente a palavra que eu falar a ti, esta falarás (Nm 22:35). Balaque pagou, mas quem decidia o que sairia da boca de Balaão era Deus.', refs:'Nm 22:35,38; 23:12'}
  ],
  comparar:{t:'abençoados', passagens:[
    {ref:'Gn 12:3', t:'Abençoarei os que te abençoarem e amaldiçoarei os que te amaldiçoarem.'},
    {ref:'Nm 22:12', t:'Não amaldiçoarás a este povo, porquanto bendito é.'},
    {ref:'Rm 8:31', t:'Se Deus é por nós, quem será contra nós?'}],
   q:'O que essas passagens mostram?',
   com:'A bênção de Abraão protegeu Israel de um rei e de um adivinho. Em Cristo, ninguém pode amaldiçoar quem Deus abençoou.'},
  cristo:'Balaque contratou um profeta para amaldiçoar Israel, mas Deus não deixou. Em Cristo, a bênção de Abraão chega a nós (Gl 3:13-14): ele levou a maldição para que recebêssemos a bênção. Ninguém pode condenar quem Deus justificou (Rm 8:33-34).',
  aplicar:['Há algo (dinheiro, aprovação) que tem deixado você cego para a voz de Deus?','Agradeça porque, em Cristo, você é "bendito".']
 }});

/* ===================== Nm 23–24 ===================== */
CAPS.push({...ERA, id:'nm-23', title:'Números 23–24: as quatro profecias de Balaão', ref:'Nm 23–24',
 scenes:[
  {place:'Como amaldiçoarei?', ref:'Nm 23:1-12', bg:'mispe', cue:'alianca', flags:{altares:true, gente:[{...BALAAO, x:170},{...BALAQUE, x:270}]},
   hot:[{n:'primeira',x:300,y:250,label:'Um povo que habitará só'}], beats:[
    {who:'Balaão', t:'Como amaldiçoarei o que Deus não amaldiçoa? E como detestarei, quando o Senhor não detesta? A minha alma morra da morte dos justos, e seja o meu fim como o seu.', ref:'Nm 23:8,10'},
    {game:'lacuna', w:'justos', ops:['reis','ricos']},
    {who:'Balaque', t:'Que me fizeste? Chamei-te para amaldiçoar os meus inimigos, mas eis que inteiramente os abençoaste.', ref:'Nm 23:11'},
    {game:'texto', q:'O que Balaão desejou na primeira profecia?', ops:['Morrer a morte dos justos','Ficar rico','Ser rei de Moabe'], ref:'Nm 23:10', tip:'Ele queria o fim dos justos, sem a vida deles.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Deus não é homem', ref:'Nm 23:13-24:9', bg:'mispe', cue:'alianca', flags:{altares:true, gente:[{...BALAAO, x:200}]},
   hot:[{n:'nao-mente',x:300,y:240,label:'Que maravilhas Deus tem feito'}], beats:[
    {who:'Balaão', t:'Deus não é homem, para que minta; nem filho de homem, para que se arrependa. Porventura, diria ele e não o faria?', ref:'Nm 23:19'},
    {game:'lacuna', w:'minta', ops:['durma','ande']},
    {who:'Balaão', t:'Quão formosas são as tuas tendas, ó Jacó! As tuas moradas, ó Israel! Benditos os que te abençoarem, e malditos os que te amaldiçoarem!', ref:'Nm 24:5,9'},
    {game:'texto', q:'Por que Deus não volta atrás na bênção?', ops:['Porque Deus não é homem para que minta','Porque Balaão o convenceu','Porque Israel era perfeito'], ref:'Nm 23:19', tip:'Diria ele e não o faria?'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Uma estrela de Jacó', ref:'Nm 24:15-25', bg:'mispe', cue:'jose', flags:{noite:true, estrela:true, gente:[{...BALAAO, x:200}]},
   hot:[{n:'estrela',x:200,y:200,label:'Vê-lo-ei, mas não agora'}], beats:[
    {who:'Balaão', t:'Vê-lo-ei, mas não agora; contemplá-lo-ei, mas não de perto; uma estrela procederá de Jacó, e um cetro subirá de Israel.', ref:'Nm 24:17'},
    {game:'lacuna', w:'estrela', ops:['espada','nuvem']},
    {game:'ordem', prompt:'Ponha as quatro profecias em ordem.', items:['Como amaldiçoarei o que Deus não amaldiçoa?','Deus não é homem para que minta','Quão formosas são as tuas tendas, ó Jacó!','Uma estrela procederá de Jacó'], ref:'Nm 23–24', done:'Cada vez que Balaque pagava por maldição, Deus mandava uma bênção maior.'},
    {game:'quem', ops:['Balaão','Balaque'], ref:'Nm 23–24', done:'Balaque pedia maldição; da boca de Balaão só saía bênção.', items:[
      {t:'Chamei-te para amaldiçoar os meus inimigos.', who:'Balaque', ref:'Nm 23:11'},
      {t:'Deus não é homem, para que minta.', who:'Balaão', ref:'Nm 23:19'},
      {t:'Uma estrela procederá de Jacó.', who:'Balaão', ref:'Nm 24:17'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Uma estrela procederá de Jacó, e um cetro subirá de Israel', ref:'Nm 24:17'}
  ]}
 ],
 notes:{
  primeira:{tipo:'teo', t:'Um povo que habitará só', p:['Sete altares, sete novilhos, sete carneiros, e Deus pôs a palavra na boca de Balaão (Nm 23:1-5). Ele viu Israel como um povo separado e incontável, e desejou: morra eu a morte dos justos (Nm 23:9-10).','Henry observa que muitos querem ser santos no céu, mas não santos na terra. Balaão queria o fim dos justos sem a vida dos justos, e morreu entre os inimigos de Israel (Nm 31:8).'], src:'Nm 23:1-12; 31:8; Matthew Henry, Comentário sobre Números 23.'},
  'nao-mente':{tipo:'teo', t:'Que maravilhas Deus tem feito', p:['Balaque mudou de monte, como se a bênção dependesse do lugar. A resposta: Deus não é homem para que minta (Nm 23:19). Henry diz que Deus nunca muda de ideia, e por isso nunca retira a sua promessa.','Balaão viu "o Senhor seu Deus é com ele, e nele se ouve o alarido de um rei" (Nm 23:21). Na terceira profecia, o Espírito de Deus veio sobre ele, e ele repetiu a bênção de Abraão: benditos os que te abençoarem (Nm 24:2,9).'], src:'Nm 23:13 – 24:9; 1Sm 15:29; Tt 1:2; Hb 6:17-18; Matthew Henry, Comentário sobre Números 23.'},
  estrela:{tipo:'teo', t:'Vê-lo-ei, mas não agora', p:['A quarta profecia olha para longe: uma estrela de Jacó e um cetro de Israel, que esmagaria Moabe (Nm 24:17). Cumpriu-se em parte em Davi (2Sm 8:2), e por completo em Cristo. Henry diz que ele sairia de Jacó como estrela e cetro, e que Cristo será Rei não só de Jacó e Israel, mas do mundo inteiro.','Os magos do oriente, talvez da mesma região de Balaão, vieram dizendo: vimos a sua estrela no Oriente (Mt 2:2). Jesus se chama a resplandecente Estrela da manhã (Ap 22:16).'], src:'Gn 49:10; Nm 24:15-25; 2Sm 8:2; Mt 2:1-2; Ap 22:16; Matthew Henry, Comentário sobre Números 24.'}
 },
 endTitle:'Uma estrela de Jacó', endText:'Balaque levou Balaão a três montes, com sete altares em cada um, esperando uma maldição. Mas Deus pôs a bênção na boca do adivinho: como amaldiçoarei o que Deus não amaldiçoa? Deus não é homem para que minta. Quão formosas são as tuas tendas, ó Jacó! Por fim, Balaão viu longe: uma estrela procederá de Jacó, e um cetro subirá de Israel.',
 events:[['Sete altares','Nm 23:1'],['Como amaldiçoarei?','Nm 23:8'],['A morte dos justos','Nm 23:10'],['Deus não é homem para que minta','Nm 23:19'],['Quão formosas são as tuas tendas','Nm 24:5'],['Uma estrela de Jacó','Nm 24:17']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Onde está aquele que é nascido rei dos judeus? Porque vimos a sua estrela no Oriente.','Mt 2:2'],['Eu sou a Raiz e a Geração de Davi, a resplandecente Estrela da manhã.','Ap 22:16'],['Na qual é impossível que Deus minta.','Hb 6:18']]},
 promessa:{t:'Deus não mente: a sua bênção permanece', ref:'Nm 23:19; Hb 6:18'},
 versiculo:{v:'Uma estrela procederá de Jacó, e um cetro subirá de Israel', ref:'Nm 24:17'},
 conversa:['O que Balaão desejou na primeira profecia? (Nm 23:10)','Por que Deus não muda a bênção? (Nm 23:19)','O que Balaão viu de longe? (Nm 24:17)'],
 read:'Leiam Números 24:15-19 e Mateus 2:1-2. Perguntem: como a estrela de Balaão aponta para Jesus?',
 estudo:{
  leitura:'Gênesis 49:10; Números 23–24; Mateus 2:1-12; Hebreus 6:17-20; Apocalipse 22:16',
  interpretar:[
   {q:'Por que Balaque mudava Balaão de monte?',
    ops:['Achava que a bênção dependia do lugar','Queria cansar Balaão para que ele desistisse','Queria mostrar a Balaão a beleza de Moabe'],
    com:'Vem a outro lugar... e amaldiçoa-mo dali (Nm 23:13,27). Mas a bênção vinha de Deus, que não muda (Nm 23:19-20).', refs:'Nm 23:13,19-20,27'},
   {q:'O que significa "Deus não é homem, para que minta"?',
    com:'O que Deus diz, ele faz (Nm 23:19). Ele não muda de ideia por pressão, dinheiro ou altares. Hebreus diz que é impossível Deus mentir, e por isso temos firme esperança (Hb 6:18).', refs:'Nm 23:19; 1Sm 15:29; Hb 6:17-18'},
   {q:'Quem é a estrela que procede de Jacó?',
    ops:['Cristo, o Rei descendente de Davi','Balaão, o vidente que veio de longe','Moisés, o líder que tirou o povo do Egito'],
    com:'Um cetro subirá de Israel (Nm 24:17), como em Gênesis 49:10. Cumpriu-se em Davi e plenamente em Jesus, a Estrela da manhã (Ap 22:16).', refs:'Gn 49:10; Nm 24:17; Ap 22:16'}
  ],
  comparar:{t:'a estrela', passagens:[
    {ref:'Nm 24:17', t:'Uma estrela procederá de Jacó, e um cetro subirá de Israel.'},
    {ref:'Mt 2:2', t:'Vimos a sua estrela no Oriente e viemos a adorá-lo.'},
    {ref:'Ap 22:16', t:'Eu sou a Raiz e a Geração de Davi, a resplandecente Estrela da manhã.'}],
   q:'O que essas passagens mostram?',
   com:'Um adivinho do oriente anunciou a estrela; magos do oriente a seguiram até Belém; Jesus se apresenta como ela.'},
  cristo:'Balaão foi contratado para amaldiçoar e acabou anunciando o Rei: uma estrela de Jacó, um cetro de Israel. Séculos depois, magos do oriente viram a sua estrela e vieram adorar o menino em Belém (Mt 2:1-2). Jesus é a Estrela da manhã (Ap 22:16), e nele todas as promessas de Deus são sim (2Co 1:20).',
  aplicar:['Deus não mente: que promessa dele você precisa segurar nesta semana?','Não queira só "o fim dos justos": peça a Deus uma vida justa hoje.']
 }});

/* ===================== Nm 25 ===================== */
CAPS.push({...ERA, id:'nm-24', title:'Números 25: Baal-Peor e o zelo de Fineias', ref:'Nm 25',
 scenes:[
  {place:'Sitim', ref:'Nm 25:1-5', bg:'tendas', cue:'luto', flags:{gente:[{...MOI, x:130},...HEB.map((h,i) => ({...h, x:210 + i*60}))]},
   hot:[{n:'peor',x:300,y:240,label:'O conselho de Balaão'}], beats:[
    {nar:'E Israel deteve-se em Sitim, e o povo começou a prostituir-se com as filhas dos moabitas. Elas convidaram o povo aos sacrifícios dos seus deuses; e o povo comeu e inclinou-se aos seus deuses.', ref:'Nm 25:1-2'},
    {nar:'Juntando-se, pois, Israel a Baal-Peor, a ira do Senhor se acendeu contra Israel.', ref:'Nm 25:3'},
    {game:'lacuna', w:'Baal-Peor', ops:['Betel','Hebrom']},
    {game:'texto', q:'Como Israel caiu em Sitim?', ops:['Por imoralidade e idolatria com as moabitas','Por uma derrota na guerra','Por falta de água'], ref:'Nm 25:1-2', tip:'O que a maldição não fez, a sedução fez.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Fineias se levantou', ref:'Nm 25:6-9', bg:'tabernaculo', cue:'luto', flags:{gente:[{...FINEIAS, x:180},{...MOI, x:90},...HEB.map((h,i) => ({...h, x:250 + i*50}))]},
   hot:[{n:'fineias',x:300,y:240,label:'Cessou a praga'}], beats:[
    {nar:'Diante dos olhos de Moisés e de toda a congregação, que choravam à porta da tenda, um homem de Israel trouxe uma midianita ao arraial.', ref:'Nm 25:6'},
    {nar:'Vendo isso Fineias, filho de Eleazar, filho de Arão, o sacerdote, se levantou do meio da congregação, e tomou uma lança na sua mão, e os atravessou. Então, a praga cessou de sobre os filhos de Israel.', ref:'Nm 25:7-8'},
    {game:'lacuna', w:'praga', ops:['festa','guerra']},
    {game:'texto', q:'Quantos morreram na praga?', ops:['Vinte e quatro mil','Doze','Setenta'], ref:'Nm 25:9', tip:'Paulo lembra esse número em 1 Coríntios 10:8.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O concerto de paz', ref:'Nm 25:10-18', bg:'tabernaculo', cue:'alianca', flags:{gente:[{...FINEIAS, x:160},{...ELEAZAR, x:240}]},
   hot:[{n:'paz',x:300,y:240,label:'Sacerdócio perpétuo'}], beats:[
    {who:'O Senhor', t:'Fineias desviou a minha ira de sobre os filhos de Israel, pois zelou o meu zelo no meio deles. Portanto, dize: Eis que lhe dou o meu concerto de paz.', ref:'Nm 25:11-12'},
    {game:'lacuna', w:'paz', ops:['guerra','ouro']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Israel para em Sitim','O povo se junta a Baal-Peor','A ira do Senhor se acende','O povo chora à porta da tenda','Fineias se levanta com a lança','A praga cessa','Deus dá a Fineias o concerto de paz'], ref:'Nm 25', done:'Balaão não conseguiu amaldiçoar; mas o seu conselho fez Israel pecar. O zelo de um sacerdote parou a praga.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eis que lhe dou o meu concerto de paz', ref:'Nm 25:12'}
  ]}
 ],
 notes:{
  peor:{tipo:'hist', t:'O conselho de Balaão', p:['Balaão não pôde amaldiçoar Israel, mas ensinou outro caminho: seduzir o povo à idolatria e à imoralidade. Números 31:16 diz que foi conselho de Balaão; o Apocalipse confirma: ensinava Balaque a lançar tropeços diante dos filhos de Israel (Ap 2:14).','Em Sitim, a última parada antes do Jordão, o povo comeu nos sacrifícios dos deuses de Moabe e se curvou a Baal de Peor (Nm 25:1-3). O que a maldição não fez, o pecado fez.'], src:'Nm 25:1-5; 31:16; Dt 4:3-4; Sl 106:28-31; Os 9:10; Ap 2:14.'},
  fineias:{tipo:'hist', t:'Cessou a praga', p:['Enquanto o povo chorava à porta da tenda, um príncipe de Simeão, Zinri, levou uma princesa midianita, Cosbi, para dentro do acampamento, diante de todos (Nm 25:6,14-15). Henry diz que Fineias, com a coragem do zelo e da fé, executou o juízo sobre Zinri e Cosbi, e a praga parou.','Henry também avisa: esse ato nunca pode servir de exemplo para vingança particular, perseguição religiosa ou violência pública fora da lei. Fineias agiu como sacerdote, sob ordem de juízo já dada (Nm 25:4-5). Morreram 24 mil (Nm 25:9); Paulo lembra o episódio (1Co 10:8).'], src:'Nm 25:4-15; 1Co 10:8; Matthew Henry, Comentário sobre Números 25.'},
  paz:{tipo:'teo', t:'Sacerdócio perpétuo', p:['Deus disse que Fineias "zelou o meu zelo" e fez expiação pelo povo (Nm 25:11,13). Por isso recebeu o concerto de paz e um sacerdócio perpétuo para a sua descendência (Nm 25:12-13). O Salmo diz que isso lhe foi imputado por justiça (Sl 106:30-31).','Fineias aparece de novo depois: leva os objetos santos na guerra contra Midiã (Nm 31:6) e resolve a questão do altar junto ao Jordão (Js 22:13-34).'], src:'Nm 25:10-13; 31:6; Js 22:13-34; Sl 106:30-31; Ml 2:4-5.'}
 },
 endTitle:'O zelo de Fineias', endText:'Balaão não pôde amaldiçoar Israel, mas o seu conselho levou o povo a pecar. Em Sitim, Israel se prostituiu com as moabitas e se curvou a Baal-Peor, e veio a praga. Enquanto o povo chorava à porta da tenda, um homem trouxe uma midianita ao acampamento. Fineias, neto de Arão, se levantou e executou o juízo, e a praga parou. Deus deu a Fineias o concerto de paz e um sacerdócio perpétuo.',
 events:[['Israel em Sitim','Nm 25:1'],['Baal-Peor','Nm 25:3'],['O povo chora à porta','Nm 25:6'],['Fineias se levanta','Nm 25:7'],['A praga cessa','Nm 25:8'],['O concerto de paz','Nm 25:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E não nos prostituamos, como alguns deles fizeram; e caíram num dia vinte e três mil.','1Co 10:8'],['Tens lá os que seguem a doutrina de Balaão, o qual ensinava Balaque a lançar tropeços diante dos filhos de Israel.','Ap 2:14'],['O zelo da tua casa me devorará.','Jo 2:17']]},
 promessa:{t:'Deus honra o zelo pela sua santidade', ref:'Nm 25:12-13; Sl 106:30-31'},
 versiculo:{v:'Eis que lhe dou o meu concerto de paz', ref:'Nm 25:12'},
 conversa:['Como Israel caiu em Sitim? (Nm 25:1-3)','De quem foi o conselho? (Nm 31:16)','O que Deus deu a Fineias? (Nm 25:12-13)'],
 read:'Leiam Números 25:1-13 e 1 Coríntios 10:6-13. Perguntem: que tropeços o inimigo coloca hoje?',
 estudo:{
  leitura:'Números 25; 31:16; Salmo 106:28-31; 1 Coríntios 10:6-13; Apocalipse 2:14',
  interpretar:[
   {q:'Como Balaão fez mal a Israel se não pôde amaldiçoá-lo?',
    ops:['Aconselhou Moabe a seduzir Israel ao pecado','Convenceu os filisteus a atacar Israel pelo sul','Roubou a arca enquanto o povo de Israel dormia'],
    com:'Eis que estas foram as que... por conselho de Balaão, deram ocasião aos filhos de Israel de prevaricar contra o Senhor (Nm 31:16; Ap 2:14). A tentação fez o que a maldição não fez.', refs:'Nm 25:1-3; 31:16; Ap 2:14'},
   {q:'Por que o ato de Fineias não é modelo de violência pessoal?',
    com:'Fineias era sacerdote, agiu num juízo que Deus já tinha ordenado (Nm 25:4-5) e pela vida do povo. O Novo Testamento chama a igreja a vencer o mal com o bem e deixar a vingança a Deus (Rm 12:19-21).', refs:'Nm 25:4-8; Rm 12:17-21'},
   {q:'O que foi imputado a Fineias por justiça?',
    ops:['O seu zelo pela santidade de Deus','A sua coragem de subir ao monte Sinai','A sua descendência direta de Arão'],
    com:'Fineias se levantou e executou juízo, e isso lhe foi imputado por justiça de geração em geração (Sl 106:30-31).', refs:'Nm 25:11-13; Sl 106:30-31'}
  ],
  comparar:{t:'tropeço', passagens:[
    {ref:'Nm 25:2', t:'E o povo comeu e inclinou-se aos seus deuses.'},
    {ref:'1Co 10:8', t:'E não nos prostituamos, como alguns deles fizeram.'},
    {ref:'Ap 2:14', t:'Ensinava Balaque a lançar tropeços diante dos filhos de Israel.'}],
   q:'O que essas passagens mostram?',
   com:'O tropeço de Peor virou aviso para a igreja em Corinto e em Pérgamo: o inimigo que não pode amaldiçoar tenta seduzir.'},
  cristo:'Fineias zelou pelo zelo de Deus e fez expiação, e a praga parou. Jesus é o zelo de Deus em pessoa: o zelo da tua casa me devorará (Jo 2:17). Mas, em vez de ferir os culpados, ele recebeu sobre si o juízo e fez expiação de uma vez, trazendo o verdadeiro concerto de paz (Ef 2:14-16).',
  aplicar:['Que "tropeço" tem rondado você? Afaste-se dele com decisão.','Ore pela santidade da sua família e da sua igreja.']
 }});

/* ===================== Nm 26:1 – 27:11 ===================== */
CAPS.push({...ERA, id:'nm-25', title:'Números 26–27: o segundo censo e as filhas de Zelofeade', ref:'Nm 26:1 – 27:11',
 scenes:[
  {place:'A nova geração contada', ref:'Nm 26:1-51', bg:'arraial', cue:'abraao', flags:{gente:[{...MOI, x:130},{...ELEAZAR, x:200},...HEB.map((h,i) => ({...h, x:260 + i*50}))]},
   hot:[{n:'censo2',x:300,y:240,label:'Nenhum dos contados antes'}], beats:[
    {who:'O Senhor', t:'Tomai a soma de toda a congregação dos filhos de Israel, da idade de vinte anos para cima, segundo a casa de seus pais.', ref:'Nm 26:2'},
    {game:'lacuna', w:'soma', ops:['oferta','tenda']},
    {nar:'Estes são os contados dos filhos de Israel: seiscentos e um mil e setecentos e trinta.', ref:'Nm 26:51'},
    {game:'texto', q:'Quantos foram contados no segundo censo?', ops:['601.730','603.550','70'], ref:'Nm 26:51', tip:'Quase o mesmo número, mas outras pessoas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Senão Calebe e Josué', ref:'Nm 26:63-65', bg:'arraial', cue:'alianca', flags:{gente:[{id:'calebe',nm:'Calebe',k:'old',r:'laD',x:150},{...JOS, k:'old', x:240}]},
   hot:[{n:'restaram',x:300,y:240,label:'Deus cumpriu a palavra'}], beats:[
    {nar:'E entre estes nenhum houve dos que foram contados por Moisés e Arão no deserto de Sinai. Porque o Senhor dissera deles que certamente morreriam no deserto; e nenhum deles ficou, senão Calebe e Josué.', ref:'Nm 26:64-65'},
    {game:'lacuna', w:'Calebe', ops:['Corá','Balaão']},
    {game:'classificar', prompt:'Primeiro ou segundo censo?', cats:['Primeiro censo (Nm 1)','Segundo censo (Nm 26)'], ref:'Nm 1; 26', done:'Mesmo povo, outra geração. A promessa passou dos pais aos filhos.', items:[
      {t:'603.550 homens', c:'Primeiro censo (Nm 1)', ref:'Nm 1:46'},
      {t:'Feito no deserto de Sinai', c:'Primeiro censo (Nm 1)', ref:'Nm 1:1'},
      {t:'601.730 homens', c:'Segundo censo (Nm 26)', ref:'Nm 26:51'},
      {t:'Feito nas campinas de Moabe', c:'Segundo censo (Nm 26)', ref:'Nm 26:3,63'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Dá-nos possessão', ref:'Nm 27:1-11', bg:'tabernaculo', cue:'sonho', flags:{gente:[{id:'macla',nm:'Macla',k:'woman',r:'laC',x:110},{id:'noa',nm:'Noa',k:'woman',r:'laE',x:170},{...MOI, x:270}]},
   hot:[{n:'filhas',x:300,y:270,label:'Falam bem'}], beats:[
    {nar:'As filhas de Zelofeade, Macla, Noa, Hogla, Milca e Tirza, chegaram-se à porta da tenda e disseram: nosso pai morreu no deserto e não teve filhos. Por que se tiraria o nome de nosso pai? Dá-nos possessão entre os irmãos de nosso pai.', ref:'Nm 27:1-4'},
    {game:'lacuna', w:'possessão', ops:['comida','festa']},
    {nar:'E Moisés levou a causa delas perante o Senhor. E falou o Senhor: As filhas de Zelofeade falam o que é justo; certamente lhes darás possessão de herança.', ref:'Nm 27:5-7'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['O segundo censo é feito','Só Calebe e Josué restam da geração antiga','As cinco filhas vêm à porta da tenda','Pedem a herança do pai','Moisés leva a causa ao Senhor','Deus: elas falam o que é justo'], ref:'Nm 26–27', done:'Uma nova geração, e cinco mulheres que acreditaram tanto na terra que pediram a sua parte antes de entrar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'As filhas de Zelofeade falam o que é justo', ref:'Nm 27:7'}
  ]}
 ],
 notes:{
  censo2:{tipo:'hist', t:'Nenhum dos contados antes', p:['Nas campinas de Moabe, perto do Jordão, Deus mandou contar de novo (Nm 26:1-4). O total foi 601.730, quase o mesmo do primeiro censo (Nm 26:51; 1:46). Algumas tribos cresceram, outras diminuíram muito, como Simeão, depois de Peor (Nm 26:14).','O censo servia agora para repartir a terra: a tribo maior, herança maior (Nm 26:52-56). Henry observa que, se não participarmos dos pecados dos pecadores, não participaremos das suas pragas.'], src:'Nm 1:46; 26:1-56; Matthew Henry, Comentário sobre Números 26.'},
  restaram:{tipo:'teo', t:'Deus cumpriu a palavra', p:['Nenhum dos contados no Sinai estava vivo, exceto Calebe e Josué (Nm 26:64-65). Deus tinha dito isso em Números 14:29-30, e cumpriu, tanto no juízo quanto na promessa.','Henry diz que isso deve nos levar a pensar na natureza odiosa do pecado, causa de todas essas devastações. Mas os filhos, que os pais disseram que seriam presa, estavam ali, prontos para entrar (Nm 14:31).'], src:'Nm 14:29-31; 26:63-65; Dt 2:14-15; Matthew Henry, Comentário sobre Números 26.'},
  filhas:{tipo:'teo', t:'Falam bem', p:['Zelofeade morreu sem filhos homens. Pelas regras comuns, o nome dele sumiria (Nm 27:3-4). As cinco filhas foram à porta da tenda, diante de Moisés, Eleazar e de toda a congregação, e pediram a herança do pai.','Moisés não decidiu sozinho: levou a causa a Deus (Nm 27:5). Henry resume: o pedido foi atendido. Deus disse que elas falavam o que é justo, e a lei de herança foi ampliada para todo Israel (Nm 27:7-11). Elas pediram terra que ainda nem tinha sido conquistada: isso é fé.'], src:'Nm 27:1-11; 36:1-12; Js 17:3-6; Matthew Henry, Comentário sobre Números 27.'}
 },
 endTitle:'Uma nova geração', endText:'Nas campinas de Moabe, Deus mandou contar o povo de novo: 601.730 homens. Nenhum deles tinha sido contado no Sinai, exceto Calebe e Josué: Deus cumprira a palavra. Então as cinco filhas de Zelofeade, cujo pai morreu sem filhos, pediram a herança dele na terra que ainda seria conquistada. Moisés levou a causa ao Senhor, e Deus disse: elas falam o que é justo.',
 events:[['O segundo censo','Nm 26:2'],['601.730','Nm 26:51'],['A terra repartida por sorte','Nm 26:55'],['Senão Calebe e Josué','Nm 26:65'],['As filhas de Zelofeade pedem','Nm 27:4'],['Falam o que é justo','Nm 27:7']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Nisto não há judeu nem grego... nem macho nem fêmea; porque todos vós sois um em Cristo Jesus. E, se sois de Cristo... sois herdeiros conforme a promessa.','Gl 3:28-29'],['Para uma herança incorruptível, incontaminável e que se não pode murchar, guardada nos céus para vós.','1Pe 1:4'],['Porque todas quantas promessas há de Deus são nele sim.','2Co 1:20']]},
 promessa:{t:'Deus garante herança aos que a pedem com fé', ref:'Nm 27:7; 1Pe 1:4'},
 versiculo:{v:'As filhas de Zelofeade falam o que é justo', ref:'Nm 27:7'},
 conversa:['Quantos foram contados no segundo censo? (Nm 26:51)','Quem sobrou da geração antiga? (Nm 26:65)','O que as filhas de Zelofeade pediram? (Nm 27:4)'],
 read:'Leiam Números 27:1-7 e Gálatas 3:26-29. Perguntem: quem são os herdeiros de Deus hoje?',
 estudo:{
  leitura:'Números 26:1-4,51-65; 27:1-11; Josué 17:3-6; Gálatas 3:26-29; 1 Pedro 1:3-5',
  interpretar:[
   {q:'O que o segundo censo mostra sobre a palavra de Deus?',
    ops:['Que Deus cumpriu tanto o juízo quanto a promessa','Que Deus se arrependeu do que tinha dito aos espias','Que Israel cresceu mesmo sem a ajuda do Senhor'],
    com:'Só Calebe e Josué restaram da geração antiga (Nm 26:64-65), exatamente como Deus dissera (Nm 14:29-30). E os filhos estavam lá para herdar (Nm 14:31).', refs:'Nm 14:29-31; 26:63-65'},
   {q:'Por que o pedido das filhas de Zelofeade era um ato de fé?',
    com:'Elas pediram herança numa terra ainda não conquistada, ainda do outro lado do Jordão (Nm 27:4). Agiram como se a promessa já fosse certa, e Deus confirmou (Nm 27:7; Js 17:3-6).', refs:'Nm 27:1-7; Js 17:3-6; Hb 11:1'},
   {q:'O que Moisés fez com o caso difícil?',
    ops:['Levou a causa ao Senhor','Decidiu sozinho, contra elas','Mandou-as embora'],
    com:'E Moisés levou a causa delas perante o Senhor (Nm 27:5). Diante de uma questão nova, o líder procurou a vontade de Deus.', refs:'Nm 27:5; 9:8; 15:34'}
  ],
  comparar:{t:'herdeiros', passagens:[
    {ref:'Nm 27:7', t:'As filhas de Zelofeade falam o que é justo; certamente lhes darás possessão de herança.'},
    {ref:'Gl 3:29', t:'Se sois de Cristo, então, sois descendência de Abraão e herdeiros conforme a promessa.'},
    {ref:'1Pe 1:4', t:'Para uma herança incorruptível, incontaminável e que se não pode murchar.'}],
   q:'O que essas passagens mostram?',
   com:'Deus garantiu herança às filhas que pediram com fé. Em Cristo, todos os que creem são herdeiros.'},
  cristo:'Uma geração morreu no deserto, e uma nova foi contada para herdar. As filhas de Zelofeade pediram herança e Deus disse: é justo. Em Cristo, todos os que creem, homens e mulheres, são herdeiros da promessa (Gl 3:28-29), com uma herança guardada nos céus (1Pe 1:4).',
  aplicar:['Peça a Deus com ousadia o que ele prometeu, como as filhas de Zelofeade.','Leve as questões difíceis a Deus antes de decidir.']
 }});

/* ===================== Nm 27:12-23 ===================== */
CAPS.push({...ERA, id:'nm-26', title:'Números 27: Josué no lugar de Moisés', ref:'Nm 27:12-23',
 scenes:[
  {place:'Sobe a este monte de Abarim', ref:'Nm 27:12-14', bg:'nebo', cue:'luto', flags:{gente:[{...MOI, x:200}]},
   hot:[{n:'abarim',x:300,y:240,label:'Ver, mas não entrar'}], beats:[
    {who:'O Senhor', t:'Sobe a este monte de Abarim e vê a terra que tenho dado aos filhos de Israel. E, tendo-a visto, serás recolhido ao teu povo, assim como foi recolhido teu irmão Arão.', ref:'Nm 27:12-13'},
    {game:'lacuna', w:'Abarim', ops:['Sinai','Carmelo']},
    {game:'texto', q:'Por que Moisés só veria a terra?', ops:['Por causa de Meribá, quando não santificou o Senhor','Porque estava doente','Porque não quis entrar'], ref:'Nm 27:14', tip:'Lembre a rocha ferida.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um homem sobre a congregação', ref:'Nm 27:15-17', bg:'arraial', cue:'sonho', flags:{gente:[{...MOI, x:150},...HEB.map((h,i) => ({...h, x:240 + i*60}))]},
   hot:[{n:'pastor',x:300,y:240,label:'Ovelhas sem pastor'}], beats:[
    {who:'Moisés', t:'O Senhor, Deus dos espíritos de toda carne, ponha um homem sobre esta congregação, para que a congregação do Senhor não seja como ovelhas que não têm pastor.', ref:'Nm 27:16-17'},
    {game:'lacuna', w:'pastor', ops:['rei','muro']},
    {game:'texto', q:'O que Moisés pediu ao saber que ia morrer?', ops:['Um pastor para o povo','Mais anos de vida','Uma casa na terra'], ref:'Nm 27:16-17', tip:'Ele pensou no povo, não em si.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Põe a tua mão sobre ele', ref:'Nm 27:18-23', bg:'tabernaculo', cue:'alianca', flags:{gente:[{...MOI, x:120},{...JOS, x:200},{...ELEAZAR, x:280}]},
   hot:[{n:'josue',x:200,y:250,label:'Homem em quem há o Espírito'}], beats:[
    {who:'O Senhor', t:'Toma para ti a Josué, filho de Num, homem em quem há o Espírito, e põe a tua mão sobre ele.', ref:'Nm 27:18'},
    {game:'lacuna', w:'Espírito', ops:['ouro','medo']},
    {nar:'Fez, pois, Moisés como o Senhor lhe ordenara; tomou a Josué e apresentou-o perante Eleazar, o sacerdote, e perante toda a congregação. E sobre ele pôs as suas mãos e lhe deu mandamentos.', ref:'Nm 27:22-23'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Deus: sobe ao monte e vê a terra','Moisés pede um pastor para o povo','Deus escolhe Josué','Josué é apresentado a Eleazar e ao povo','Moisés põe as mãos sobre ele'], ref:'Nm 27:12-23', done:'Moisés não entraria, mas o povo não ficaria sem pastor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Para que a congregação do Senhor não seja como ovelhas que não têm pastor', ref:'Nm 27:17'}
  ]}
 ],
 notes:{
  abarim:{tipo:'hist', t:'Ver, mas não entrar', p:['Os montes de Abarim ficam a leste do mar Morto; o monte Nebo é um deles (Dt 32:49). Dali se vê o vale do Jordão até Jericó. Deus lembrou a Moisés o motivo: em Meribá de Cades, não o santificou diante do povo (Nm 27:14; 20:12).','Henry diz que Moisés devia morrer, mas teria a satisfação de ver a terra prometida. Deuteronômio conta a subida e a morte (Dt 34).'], src:'Nm 20:12; 27:12-14; Dt 32:48-52; 34:1-5; Matthew Henry, Comentário sobre Números 27.'},
  pastor:{tipo:'teo', t:'Ovelhas sem pastor', p:['Quando ouviu que ia morrer, Moisés não reclamou: pediu um líder para o povo (Nm 27:15-17). Chamou Deus de "Deus dos espíritos de toda carne", que conhece cada coração e sabe quem escolher.','"Ovelhas que não têm pastor" (Nm 27:17): Jesus usou a mesma imagem ao ver as multidões e teve compaixão (Mt 9:36). Ele é o Bom Pastor que dá a vida pelas ovelhas (Jo 10:11).'], src:'Nm 16:22; 27:15-17; 1Rs 22:17; Mt 9:36; Jo 10:11.'},
  josue:{tipo:'teo', t:'Homem em quem há o Espírito', p:['Henry diz que Deus aponta um sucessor, Josué. Josué tinha servido Moisés desde a juventude (Nm 11:28), lutou em Refidim (Êx 17:9-13), subiu ao monte (Êx 24:13) e foi um dos dois espias fiéis (Nm 14:6-9). Deus o descreve como homem em quem há o Espírito (Nm 27:18).','Moisés pôs as mãos sobre ele diante de Eleazar e de todo o povo, e lhe deu parte da sua glória, para que o povo obedecesse (Nm 27:20-23). O nome de Josué é o mesmo de Jesus: aquele que levaria o povo à terra que Moisés só viu.'], src:'Êx 17:9-13; 24:13; 33:11; Nm 14:6-9; 27:18-23; Dt 34:9; Matthew Henry, Comentário sobre Números 27.'}
 },
 endTitle:'Um pastor para o povo', endText:'Deus mandou Moisés subir ao monte de Abarim para ver a terra que não entraria, por causa de Meribá. Moisés não pediu nada para si: pediu que Deus pusesse um homem sobre o povo, para que não ficasse como ovelhas sem pastor. Deus escolheu Josué, homem em quem há o Espírito. Diante de Eleazar e de todo o povo, Moisés pôs as mãos sobre ele.',
 events:[['Sobe ao monte de Abarim','Nm 27:12'],['Vê a terra','Nm 27:12'],['Por causa de Meribá','Nm 27:14'],['Ovelhas sem pastor','Nm 27:17'],['Josué, homem do Espírito','Nm 27:18'],['Moisés põe as mãos','Nm 27:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E, vendo a multidão, teve grande compaixão deles, porque andavam desgarrados e errantes como ovelhas que não têm pastor.','Mt 9:36'],['Eu sou o bom Pastor; o bom Pastor dá a sua vida pelas ovelhas.','Jo 10:11'],['Porque, se Josué lhes houvesse dado repouso, não falaria depois disso de outro dia.','Hb 4:8']]},
 promessa:{t:'Deus não deixa o seu povo sem pastor', ref:'Nm 27:17; Jo 10:11'},
 versiculo:{v:'Para que a congregação do Senhor não seja como ovelhas que não têm pastor', ref:'Nm 27:17'},
 conversa:['Por que Moisés não entraria na terra? (Nm 27:14)','O que Moisés pediu a Deus? (Nm 27:16-17)','Como Josué foi apresentado? (Nm 27:22-23)'],
 read:'Leiam Números 27:15-23 e João 10:11-16. Perguntem: quem é o nosso pastor?',
 estudo:{
  leitura:'Números 27:12-23; Deuteronômio 34:1-9; Mateus 9:35-38; João 10:11-16; Hebreus 4:8-10',
  interpretar:[
   {q:'Como Moisés reagiu à notícia da própria morte?',
    ops:['Pediu um pastor para o povo','Pediu para entrar na terra de qualquer jeito','Ficou em silêncio e amargurado'],
    com:'O Senhor... ponha um homem sobre esta congregação (Nm 27:16). O coração de Moisés estava no povo, até no fim.', refs:'Nm 27:15-17'},
   {q:'Por que Josué foi escolhido?',
    com:'Porque nele havia o Espírito (Nm 27:18), e porque tinha sido fiel por anos: servo de Moisés, guerreiro, espia fiel (Êx 17:9-13; Nm 14:6-9). Deus escolhe e prepara os seus líderes no caminho.', refs:'Nm 27:18; Êx 17:9; 33:11; Nm 14:6-9'},
   {q:'O que a imposição de mãos mostrava ao povo?',
    ops:['Que a autoridade passava de Moisés a Josué, diante de todos','Que Josué tinha adoecido e precisava ser curado em público por Moisés','Que Moisés queria continuar governando por meio de Josué em segredo'],
    com:'Moisés pôs as mãos sobre Josué diante de Eleazar e da congregação (Nm 27:22-23), para que todos o reconhecessem e obedecessem (Nm 27:20).', refs:'Nm 27:18-23; Dt 34:9; At 6:6'}
  ],
  comparar:{t:'o pastor', passagens:[
    {ref:'Nm 27:17', t:'Para que a congregação do Senhor não seja como ovelhas que não têm pastor.'},
    {ref:'Mt 9:36', t:'Teve grande compaixão deles, porque andavam... como ovelhas que não têm pastor.'},
    {ref:'Jo 10:11', t:'Eu sou o bom Pastor; o bom Pastor dá a sua vida pelas ovelhas.'}],
   q:'O que essas passagens mostram?',
   com:'Moisés pediu um pastor; Deus deu Josué. Jesus, o verdadeiro Josué, viu as ovelhas sem pastor e deu a vida por elas.'},
  cristo:'Moisés pediu que o povo não ficasse como ovelhas sem pastor, e Deus deu Josué. Jesus, cujo nome é o mesmo de Josué, viu as multidões como ovelhas sem pastor e teve compaixão (Mt 9:36). Ele é o Bom Pastor que dá a vida (Jo 10:11) e nos leva ao descanso que Josué não pôde dar (Hb 4:8-10).',
  aplicar:['Ore pelos pastores e líderes da sua igreja.','Em que você pode preparar alguém para servir depois de você?']
 }});

})();
