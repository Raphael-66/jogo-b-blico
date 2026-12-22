/* Jó capítulo por capítulo, lote 1: a prova, o silêncio e os amigos (Jó 1 – 17). */
window.CAPS = window.CAPS || [];
(function(){
const PAT = {era:'patriarcas', eraName:'Os patriarcas'};
const JO = {id:'jo', nm:'Jó', k:'old', r:'laD'};
const ELI = {id:'elifaz', nm:'Elifaz', k:'old', r:'laA'}, BIL = {id:'bildade', nm:'Bildade', r:'laB'}, ZOF = {id:'zofar', nm:'Zofar', r:'laC'};
const AMIGOS = [{...ELI, x:230},{...BIL, x:285},{...ZOF, x:340}];

/* ===================== Jó 1 ===================== */
CAPS.push({...PAT, id:'jo-01', title:'Jó 1: íntegro e reto; o acusador diante do Senhor', ref:'Jó 1',
 scenes:[
  {place:'Na terra de Uz', ref:'Jó 1:1-5', bg:'tendas', cue:'alianca', flags:{gente:[{...JO, x:170},{id:'filho',nm:'Filho de Jó',r:'laC',x:240},{id:'filha',nm:'Filha de Jó',k:'woman',r:'laE',x:300}]},
   hot:[{n:'uz',x:300,y:240,label:'O maior do Oriente'}], beats:[
    {nar:'Havia um homem na terra de Uz, cujo nome era Jó; e era este homem sincero, reto e temente a Deus e desviava-se do mal.', ref:'Jó 1:1'},
    {game:'lacuna', w:'temente', ops:['esquecido','distante']},
    {nar:'Tinha sete filhos e três filhas, muito gado e muitíssima gente ao seu serviço. Jó se levantava de madrugada e oferecia holocaustos por cada um dos filhos, pensando: porventura pecaram meus filhos.', ref:'Jó 1:2-5'},
    {game:'texto', q:'Como a Bíblia descreve Jó?', ops:['Sincero, reto, temente a Deus e desviando-se do mal','Rico e orgulhoso','Um rei de Israel'], ref:'Jó 1:1', tip:'Deus mesmo repete essa descrição.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Porventura teme Jó a Deus debalde?', ref:'Jó 1:6-12', bg:'ceu', cue:'sonho', flags:{gloria:true},
   hot:[{n:'acusador',x:300,y:240,label:'Satanás, o acusador'}], beats:[
    {who:'O Senhor', t:'Observaste tu a meu servo Jó? Porque ninguém há na terra semelhante a ele, homem sincero e reto, temente a Deus e desviando-se do mal.', ref:'Jó 1:8'},
    {who:'O acusador', t:'Porventura, teme Jó a Deus debalde? Estende a tua mão e toca-lhe em tudo quanto tem, e verás se te não blasfema na tua face!', ref:'Jó 1:9,11'},
    {game:'lacuna', w:'debalde', ops:['sempre','sozinho']},
    {nar:'E disse o Senhor: eis que tudo quanto tem está na tua mão; somente contra ele não estendas a tua mão.', ref:'Jó 1:12'},
    {game:'texto', q:'Qual era a acusação de Satanás?', ops:['Que Jó só temia a Deus por causa das bênçãos','Que Jó era ladrão','Que Jó não oferecia sacrifícios'], ref:'Jó 1:9-11', tip:'"Debalde" quer dizer de graça.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor o deu, o Senhor o tomou', ref:'Jó 1:13-22', bg:'luto', cue:'luto', flags:{gente:[{...JO, x:200, ex:'chora'}]},
   hot:[{n:'nu',x:300,y:240,label:'Quatro mensageiros'}], beats:[
    {nar:'Num só dia, chegaram mensageiros um após outro: os sabeus levaram os bois, fogo de Deus caiu do céu sobre as ovelhas, os caldeus levaram os camelos, e um grande vento derrubou a casa sobre os filhos de Jó.', ref:'Jó 1:13-19'},
    {who:'Jó', t:'Nu saí do ventre de minha mãe e nu tornarei para lá; o Senhor o deu e o Senhor o tomou: bendito seja o nome do Senhor.', ref:'Jó 1:21'},
    {game:'lacuna', w:'bendito', ops:['esquecido','maldito']},
    {nar:'Em tudo isto Jó não pecou, nem atribuiu a Deus falta alguma.', ref:'Jó 1:22'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Jó oferece holocaustos pelos filhos','O Senhor fala de Jó','Teme Jó a Deus debalde?','Os mensageiros chegam','Jó rasga o manto e adora','Bendito seja o nome do Senhor'], ref:'Jó 1', done:'Jó perdeu tudo num dia e adorou. A acusação caiu: ele temia a Deus por quem Deus é, não pelo que tinha.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor o deu e o Senhor o tomou: bendito seja o nome do Senhor', ref:'Jó 1:21'}
  ]}
 ],
 notes:{
  uz:{tipo:'hist', t:'O maior do Oriente', p:['Uz ficava provavelmente a leste de Israel, perto de Edom (Lm 4:21). Jó vivia como um patriarca: riqueza em gado, sacrifícios feitos pelo pai de família, longa vida (Jó 1:3,5; 42:16). Por isso o livro é estudado junto com os patriarcas.','Jó era "o maior de todos os do Oriente" (Jó 1:3), mas o mais importante era o coração: sincero, reto, temente a Deus. Ezequiel o cita junto com Noé e Daniel como justo (Ez 14:14).'], src:'Jó 1:1-5; 42:16-17; Lm 4:21; Ez 14:14,20; Tg 5:11.'},
  acusador:{tipo:'teo', t:'Satanás, o acusador', p:['"Satanás" quer dizer adversário, acusador. Ele aparece entre os filhos de Deus, mas só age dentro do limite que Deus permite (Jó 1:6,12). Deus é soberano até sobre o mal.','A pergunta dele é a grande pergunta do livro: alguém ama a Deus de graça, ou só pelas bênçãos (Jó 1:9)? O próprio Deus apresenta Jó, e Jó não sabe de nada disso.'], src:'Jó 1:6-12; Zc 3:1-2; Lc 22:31-32; Ap 12:10.'},
  nu:{tipo:'teo', t:'Quatro mensageiros', p:['As perdas vieram de pessoas (sabeus, caldeus) e da natureza (fogo, vento), uma atrás da outra, "enquanto este ainda falava" (Jó 1:16-18). O pior foi a morte dos dez filhos (Jó 1:18-19).','Jó rasgou o manto, raspou a cabeça, prostrou-se e adorou (Jó 1:20). Ele chorou de verdade, e não pecou. Adorar na dor não é fingir que não dói.'], src:'Jó 1:13-22; 1Tm 6:7; 1Pe 1:6-7.'}
 },
 endTitle:'De graça', endText:'Jó morava na terra de Uz. Era um homem íntegro e reto, temia a Deus e se afastava do mal. Tinha dez filhos e muitos bens. Diante do Senhor, Satanás acusou: Jó só te teme porque tu o abençoas; tira tudo dele, e ele te amaldiçoará. Deus permitiu que Satanás tocasse nos bens de Jó, mas não nele. Num só dia, Jó perdeu os bois, as ovelhas, os camelos, os servos e todos os filhos. Jó rasgou as roupas, prostrou-se e adorou: o Senhor o deu, o Senhor o tomou; bendito seja o nome do Senhor. Em tudo isso Jó não pecou.',
 events:[['Sincero e reto','Jó 1:1'],['Holocaustos pelos filhos','Jó 1:5'],['Observaste o meu servo Jó?','Jó 1:8'],['Teme Jó a Deus debalde?','Jó 1:9'],['Os mensageiros','Jó 1:14'],['Bendito seja o nome do Senhor','Jó 1:21']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ouvistes qual foi a paciência de Jó e vistes o fim que o Senhor lhe deu.','Tg 5:11'],['Nada trouxemos para este mundo e manifesto é que nada podemos levar dele.','1Tm 6:7'],['Simão, Simão, eis que Satanás vos pediu para vos cirandar como trigo; mas eu roguei por ti.','Lc 22:31-32']]},
 promessa:{t:'Satanás só vai até onde Deus permite', ref:'Jó 1:12'},
 versiculo:{v:'O Senhor o deu e o Senhor o tomou: bendito seja o nome do Senhor', ref:'Jó 1:21'},
 conversa:['Como a Bíblia descreve Jó? (Jó 1:1)','O que Satanás perguntou sobre Jó? (Jó 1:9)','O que Jó disse depois de perder tudo? (Jó 1:21)'],
 read:'Leiam Jó 1:20-22 e Tiago 5:11. Perguntem: eu amo a Deus pelo que ele me dá ou por quem ele é?',
 estudo:{
  leitura:'Jó 1; Ezequiel 14:14; Lucas 22:31-32; 1 Timóteo 6:6-8; Tiago 5:10-11; 1 Pedro 1:6-7',
  interpretar:[
   {q:'Qual é a grande pergunta do livro de Jó?',
    ops:['Alguém teme a Deus de graça, ou só pelas bênçãos?','Quantos filhos e bens um homem justo pode ter?','Por que os amigos falam mais do que Deus?'],
    com:'Porventura, teme Jó a Deus debalde? (Jó 1:9).', refs:'Jó 1:9-11'},
   {q:'O que o capítulo mostra sobre o poder de Satanás?',
    com:'Que ele só age dentro do limite que Deus estabelece: somente contra ele não estendas a tua mão (Jó 1:12).', refs:'Jó 1:12; 2:6'},
   {q:'Como Jó reagiu às perdas?',
    ops:['Chorou, prostrou-se e adorou, sem pecar','Ficou irado e culpou os seus servos pelas perdas','Riu, saiu de casa e nunca mais orou'],
    com:'Rasgou o seu manto... e se lançou em terra, e adorou (Jó 1:20-22).', refs:'Jó 1:20-22'}
  ],
  comparar:{t:'o acusador limitado', passagens:[
    {ref:'Jó 1:12', t:'Somente contra ele não estendas a tua mão.'},
    {ref:'Lc 22:31-32', t:'Satanás vos pediu para vos cirandar como trigo; mas eu roguei por ti.'},
    {ref:'Ap 12:10', t:'Já o acusador de nossos irmãos é derribado.'}],
   q:'O que essas passagens mostram?',
   com:'O acusador precisa de permissão, Jesus intercede pelos seus e, no fim, o acusador é derrubado.'},
  cristo:'Satanás acusou Jó diante de Deus, e Jó não podia se defender. Nós temos alguém que nos defende: Jesus, que intercede por nós como fez por Pedro (Lc 22:32; Rm 8:34). E, quando Jesus perdeu tudo na cruz, também se entregou ao Pai: nas tuas mãos entrego o meu espírito (Lc 23:46). Por ele, o acusador já foi derrubado (Ap 12:10).',
  aplicar:['Diga a Deus hoje: eu te amo por quem tu és, não só pelo que me dás.','Ore por alguém que está perdendo muito e precisa de força para adorar.']
 }});

/* ===================== Jó 2 ===================== */
CAPS.push({...PAT, id:'jo-02', title:'Jó 2: a segunda prova; os três amigos chegam', ref:'Jó 2',
 scenes:[
  {place:'Pele por pele', ref:'Jó 2:1-8', bg:'redemoinho', cue:'luto', flags:{cinza:true, gente:[{...JO, x:120}]},
   hot:[{n:'chagas',x:300,y:240,label:'Da planta do pé ao alto da cabeça'}], beats:[
    {who:'O acusador', t:'Pele por pele, e tudo quanto o homem tem dará pela sua vida. Porém estende a tua mão, e toca-lhe nos ossos e na carne, e verás se te não blasfema na tua face!', ref:'Jó 2:4-5'},
    {game:'lacuna', w:'Pele', ops:['Ouro','Pão']},
    {nar:'Então, saiu Satanás da presença do Senhor e feriu a Jó de uma chaga maligna, desde a planta do pé até ao alto da cabeça. E Jó, tomando um caco para se raspar com ele, assentou-se no meio da cinza.', ref:'Jó 2:7-8'},
    {game:'texto', q:'Qual foi a segunda prova de Jó?', ops:['Uma doença de feridas no corpo inteiro','Perder outra casa','Uma guerra'], ref:'Jó 2:7', tip:'Agora no próprio corpo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Receberemos o bem e não o mal?', ref:'Jó 2:9-10', bg:'redemoinho', cue:'luto', flags:{cinza:true, gente:[{...JO, x:120},{id:'mulherjo',nm:'Mulher de Jó',k:'woman',r:'laE',x:240,ex:'chora'}]},
   hot:[{n:'mulher',x:300,y:240,label:'A dor da mulher de Jó'}], beats:[
    {who:'A mulher de Jó', t:'Ainda reténs a tua sinceridade? Amaldiçoa a Deus e morre.', ref:'Jó 2:9'},
    {who:'Jó', t:'Como fala qualquer doida, falas tu; receberemos o bem de Deus e não receberíamos o mal?', ref:'Jó 2:10'},
    {game:'lacuna', w:'mal', ops:['pão','céu']},
    {nar:'Em tudo isto não pecou Jó com os seus lábios.', ref:'Jó 2:10'},
    {game:'texto', q:'O que Jó respondeu à mulher?', ops:['Que se recebemos o bem de Deus, também podemos receber o mal','Que ela tinha razão','Que ia embora'], ref:'Jó 2:10', tip:'Confiança na soberania de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Sete dias em silêncio', ref:'Jó 2:11-13', bg:'luto', cue:'luto', flags:{gente:[{...JO, x:140, ex:'chora'},...AMIGOS.map(a => ({...a, x:a.x-20}))]},
   hot:[{n:'silencio',x:300,y:240,label:'Os amigos que ficaram calados'}], beats:[
    {nar:'Três amigos de Jó, Elifaz, Bildade e Zofar, vieram para se condoerem dele e para o consolarem. Levantando de longe os olhos, não o conheceram; e choraram em alta voz.', ref:'Jó 2:11-12'},
    {nar:'E se assentaram com ele na terra, sete dias e sete noites; e nenhum lhe dizia palavra alguma, porque viam que a dor era muito grande.', ref:'Jó 2:13'},
    {game:'lacuna', w:'dor', ops:['casa','festa']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Satanás: pele por pele','Jó é ferido de chagas','Jó se assenta na cinza','Amaldiçoa a Deus e morre','Receberemos o bem e não o mal?','Os amigos ficam sete dias calados'], ref:'Jó 2', done:'Jó perdeu a saúde e não pecou com os lábios. Os amigos começaram bem: choraram e ficaram calados com ele.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Receberemos o bem de Deus e não receberíamos o mal?', ref:'Jó 2:10'}
  ]}
 ],
 notes:{
  chagas:{tipo:'hist', t:'Da planta do pé ao alto da cabeça', p:['A doença de Jó incluía feridas com coceira, pele que escurecia e caía, febre, emagrecimento, pesadelos e mau hálito (Jó 2:7-8; 7:4-5; 19:17-20; 30:30). Ele se raspava com um caco de cerâmica e se sentava na cinza, talvez o monte de lixo fora da cidade.','Deus de novo pôs limite: poupa, porém, a sua vida (Jó 2:6).'], src:'Jó 2:1-8; 7:4-5; 19:17-20; 30:17,30.'},
  mulher:{tipo:'teo', t:'A dor da mulher de Jó', p:['A mulher de Jó também tinha perdido os dez filhos e os bens. As palavras dela vêm de uma dor imensa (Jó 2:9). Jó a corrigiu com firmeza, mas não a abandonou (Jó 19:17; 42:13).','A resposta de Jó é uma confissão de fé: Deus é soberano no bem e no mal que nos alcança (Jó 2:10). O texto diz que ele não pecou "com os seus lábios".'], src:'Jó 2:9-10; 19:17; Is 45:7; Lm 3:37-38.'},
  silencio:{tipo:'teo', t:'Os amigos que ficaram calados', p:['Elifaz, de Temã (Edom), Bildade, o suíta, e Zofar, o naamatita, combinaram vir juntos consolar Jó (Jó 2:11). Choraram, rasgaram as roupas e jogaram pó sobre a cabeça (Jó 2:12).','Os sete dias de silêncio foram o melhor que fizeram. Quando começaram a falar, trouxeram respostas prontas que feriram mais do que ajudaram (Jó 16:2). Às vezes, estar junto vale mais que explicar.'], src:'Jó 2:11-13; 16:2; Rm 12:15; Ec 3:7.'}
 },
 endTitle:'Sete dias em silêncio', endText:'Satanás voltou a acusar: o homem dá tudo para salvar a própria pele; toca no corpo dele, e ele te amaldiçoará. Deus permitiu, mas mandou poupar a vida de Jó. Jó ficou coberto de feridas da cabeça aos pés e se sentou na cinza, raspando-se com um caco. A mulher dele disse: amaldiçoa a Deus e morre. Jó respondeu: se recebemos o bem de Deus, não vamos receber também o mal? E não pecou com os lábios. Os três amigos, Elifaz, Bildade e Zofar, vieram consolá-lo. Choraram e ficaram sentados com ele sete dias e sete noites, sem dizer nada, porque a dor era muito grande.',
 events:[['Pele por pele','Jó 2:4'],['Chagas por todo o corpo','Jó 2:7'],['Sentado na cinza','Jó 2:8'],['Amaldiçoa a Deus e morre','Jó 2:9'],['O bem e o mal','Jó 2:10'],['Sete dias de silêncio','Jó 2:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Chorai com os que choram.','Rm 12:15'],['A minha graça te basta, porque o meu poder se aperfeiçoa na fraqueza.','2Co 12:9'],['Levai as cargas uns dos outros.','Gl 6:2']]},
 promessa:{t:'Deus põe limite ao sofrimento dos seus', ref:'Jó 2:6'},
 versiculo:{v:'Receberemos o bem de Deus e não receberíamos o mal?', ref:'Jó 2:10'},
 conversa:['Qual foi a segunda prova de Jó? (Jó 2:7)','O que a mulher de Jó disse? (Jó 2:9)','Quanto tempo os amigos ficaram calados? (Jó 2:13)'],
 read:'Leiam Jó 2:11-13 e Romanos 12:15. Perguntem: como posso estar junto de alguém que sofre, sem dar respostas prontas?',
 estudo:{
  leitura:'Jó 2; Isaías 45:7; Lamentações 3:31-39; Romanos 12:15; 2 Coríntios 12:7-10; Gálatas 6:2',
  interpretar:[
   {q:'O que Satanás disse na segunda acusação?',
    ops:['Que Jó amaldiçoaria a Deus se perdesse a saúde','Que Jó voltaria a ser rico se ficasse calado','Que Jó já tinha pecado em segredo muitas vezes'],
    com:'Toca-lhe nos ossos e na carne, e verás se te não blasfema na tua face (Jó 2:5).', refs:'Jó 2:4-6'},
   {q:'Como entender a resposta de Jó à mulher?',
    com:'Jó reconhece que Deus é soberano no bem e no mal, e continua confiando sem pecar com os lábios (Jó 2:10).', refs:'Jó 2:9-10'},
   {q:'O que os amigos fizeram bem no começo?',
    ops:['Choraram e ficaram calados com Jó sete dias','Trouxeram remédios e curaram as suas feridas','Defenderam Jó diante de todos os vizinhos'],
    com:'Nenhum lhe dizia palavra alguma, porque viam que a dor era muito grande (Jó 2:13).', refs:'Jó 2:11-13'}
  ],
  comparar:{t:'estar junto na dor', passagens:[
    {ref:'Jó 2:13', t:'Assentaram-se com ele na terra, sete dias e sete noites.'},
    {ref:'Jo 11:35', t:'Jesus chorou.'},
    {ref:'Rm 12:15', t:'Chorai com os que choram.'}],
   q:'O que essas passagens mostram?',
   com:'Antes das palavras, a presença: os amigos de Jó e o próprio Jesus choraram com quem sofria.'},
  cristo:'Jó, coberto de feridas e sentado na cinza, ficou irreconhecível. Isaías descreve o Servo do Senhor do mesmo jeito: o seu parecer estava tão desfigurado (Is 52:14), homem de dores (Is 53:3). Jesus foi ferido por nós, e pelas suas feridas fomos sarados (Is 53:5; 1Pe 2:24).',
  aplicar:['Visite ou mande mensagem a alguém que sofre, sem tentar explicar a dor.','Ore: Senhor, quero confiar em ti no bem e no mal.']
 }});

/* ===================== Jó 3 ===================== */
CAPS.push({...PAT, id:'jo-03', title:'Jó 3: pereça o dia em que nasci', ref:'Jó 3',
 scenes:[
  {place:'Jó abriu a boca', ref:'Jó 3:1-10', bg:'luto', cue:'luto', flags:{gente:[{...JO, x:200, ex:'chora'}]},
   hot:[{n:'lamento',x:300,y:240,label:'Um lamento honesto'}], beats:[
    {nar:'Depois disto, abriu Jó a sua boca e amaldiçoou o seu dia.', ref:'Jó 3:1'},
    {who:'Jó', t:'Pereça o dia em que nasci, e a noite em que se disse: Foi concebido um homem!', ref:'Jó 3:3'},
    {game:'lacuna', w:'nasci', ops:['casei','fugi']},
    {game:'texto', q:'O que Jó amaldiçoou?', ops:['O dia em que nasceu','A Deus','Os amigos'], ref:'Jó 3:1-3', tip:'Ele não amaldiçoou a Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Por que se dá luz ao miserável?', ref:'Jó 3:11-23', bg:'luto', cue:'luto', flags:{gente:[{...JO, x:200}]},
   hot:[{n:'porque',x:300,y:240,label:'As perguntas de Jó'}], beats:[
    {who:'Jó', t:'Por que não morri eu desde a madre? Por que se dá luz ao miserável, e vida aos amargurados de ânimo?', ref:'Jó 3:11,20'},
    {game:'lacuna', w:'luz', ops:['pão','terra']},
    {nar:'Jó descreve os mortos que descansam, onde os maus cessam de perturbar e os cansados repousam, o pequeno e o grande, e o servo livre do seu senhor.', ref:'Jó 3:17-19'},
    {game:'texto', q:'O que Jó perguntava?', ops:['Por que continuar vivendo no meio de tanto sofrimento','Por que era rico','Por que os amigos vieram'], ref:'Jó 3:11,20-23', tip:'Perguntas de quem está no fundo do poço.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O que eu temia me veio', ref:'Jó 3:24-26', bg:'redemoinho', cue:'luto', flags:{cinza:true, gente:[{...JO, x:120}]},
   hot:[{n:'semdescanso',x:300,y:240,label:'Orar o lamento'}], beats:[
    {who:'Jó', t:'Porque o que eu temia me veio, e o que receava me aconteceu. Nunca estive descansado, nem sosseguei, nem repousei, mas veio sobre mim a perturbação.', ref:'Jó 3:25-26'},
    {game:'lacuna', w:'temia', ops:['pedia','sabia']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Sete dias de silêncio','Jó abre a boca','Pereça o dia em que nasci','Por que não morri desde a madre?','Ali os cansados repousam','O que eu temia me veio'], ref:'Jó 2:13 – 3:26', done:'Jó levou a sua dor a Deus com palavras duras e honestas. A Bíblia guarda esse lamento, e Deus não o rejeita.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Nunca estive descansado, nem sosseguei, nem repousei, mas veio sobre mim a perturbação', ref:'Jó 3:26'}
  ]}
 ],
 notes:{
  lamento:{tipo:'teo', t:'Um lamento honesto', p:['Depois de sete dias de silêncio, Jó falou. Ele não amaldiçoou a Deus, como Satanás queria, mas amaldiçoou o dia do seu nascimento (Jó 3:1-10). Jeremias fez algo parecido (Jr 20:14-18).','A Bíblia guarda lamentos assim, como muitos salmos (Sl 13; 22; 88). Deus prefere a honestidade da dor dita a ele do que um silêncio amargo longe dele.'], src:'Jó 3:1-10; Jr 20:14-18; Sl 13; 88.'},
  porque:{tipo:'teo', t:'As perguntas de Jó', p:['Jó pergunta "por quê?" várias vezes (Jó 3:11,12,16,20,23). Ele não planeja tirar a própria vida; deseja ter morrido antes de nascer e anseia pelo descanso dos mortos (Jó 3:13,21-22).','O livro não responde a essas perguntas com uma fórmula. No fim, Deus responde mostrando-se a Jó (Jó 38–42). Se alguém hoje sente algo parecido, a Bíblia convida a falar com Deus e com pessoas de confiança.'], src:'Jó 3:11-23; 38:1; Sl 42:5; Mt 11:28.'},
  semdescanso:{tipo:'teo', t:'Orar o lamento', p:['"O que eu temia me veio" (Jó 3:25) não quer dizer que o medo causou o sofrimento; Jó apenas conta que o pior aconteceu. Ele termina sem descanso e sem paz (Jó 3:26).','O capítulo 3 abre a grande parte poética do livro (Jó 3–42:6). Daqui em diante, Jó e os amigos vão discutir por que ele sofre.'], src:'Jó 3:24-26; Sl 22:1-2; Hb 5:7.'}
 },
 endTitle:'Um lamento diante de Deus', endText:'Depois de sete dias de silêncio, Jó abriu a boca e amaldiçoou o dia em que nasceu: quem dera aquele dia nunca tivesse existido! Perguntou: por que não morri ao nascer? Por que Deus dá luz a quem sofre e vida a quem está amargurado? Disse que os mortos descansam, os cansados repousam e o servo fica livre do seu senhor. E terminou: o que eu temia me aconteceu; não tenho paz, nem sossego, nem descanso. Jó não amaldiçoou a Deus, mas abriu o coração diante dele com toda a sua dor.',
 events:[['Jó abre a boca','Jó 3:1'],['Pereça o dia','Jó 3:3'],['Por que não morri?','Jó 3:11'],['Os cansados repousam','Jó 3:17'],['Por que se dá luz ao miserável?','Jó 3:20'],['O que eu temia me veio','Jó 3:25']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.','Mt 11:28'],['Deus meu, Deus meu, por que me desamparaste?','Mt 27:46'],['Com grande clamor e lágrimas, ofereceu orações e súplicas.','Hb 5:7']]},
 promessa:{t:'Deus acolhe o lamento sincero', ref:'Sl 34:18; Jó 3'},
 versiculo:{v:'Nunca estive descansado, nem sosseguei, nem repousei, mas veio sobre mim a perturbação', ref:'Jó 3:26'},
 conversa:['O que Jó amaldiçoou? (Jó 3:3)','Que pergunta Jó fez? (Jó 3:20)','Como Jó terminou o lamento? (Jó 3:26)'],
 read:'Leiam Jó 3:20-26 e Mateus 11:28. Perguntem: eu levo a Deus a minha dor de verdade, ou escondo?',
 estudo:{
  leitura:'Jó 3; Jeremias 20:14-18; Salmo 13; 22:1-11; 88; Mateus 11:28-30; 27:46; Hebreus 5:7',
  interpretar:[
   {q:'Jó amaldiçoou a Deus?',
    ops:['Não; amaldiçoou o dia do seu nascimento','Sim; disse que Deus não era justo com ninguém','Sim; seguiu o conselho da sua mulher'],
    com:'Abriu Jó a sua boca e amaldiçoou o seu dia (Jó 3:1).', refs:'Jó 3:1-3'},
   {q:'Por que a Bíblia guarda lamentos tão duros?',
    com:'Porque Deus quer que levemos a ele a dor real; o lamento é uma forma de fé que fala com Deus mesmo sem entender (Jó 3; Sl 88).', refs:'Jó 3; Sl 13; 88'},
   {q:'O que Jó mais desejava naquele momento?',
    ops:['Descanso e alívio do sofrimento','Vingança contra os sabeus e os caldeus','Recuperar logo os seus rebanhos'],
    com:'Ali os cansados repousam... nunca estive descansado (Jó 3:17,26).', refs:'Jó 3:13,17,26'}
  ],
  comparar:{t:'o clamor dos que sofrem', passagens:[
    {ref:'Jó 3:20', t:'Por que se dá luz ao miserável, e vida aos amargurados de ânimo?'},
    {ref:'Sl 22:1', t:'Deus meu, Deus meu, por que me desamparaste?'},
    {ref:'Mt 11:28', t:'Vinde a mim, todos os que estais cansados e oprimidos.'}],
   q:'O que essas passagens mostram?',
   com:'O "por quê" de Jó e de Davi foi gritado por Jesus na cruz; e é ele quem chama os cansados para o descanso.'},
  cristo:'Jó perguntou "por quê?" no meio da dor. Jesus, na cruz, clamou com as palavras do Salmo 22: Deus meu, por que me desamparaste? (Mt 27:46). Ele entrou no lugar mais escuro do sofrimento para que nunca sejamos desamparados. E chama os cansados: vinde a mim, e eu vos aliviarei (Mt 11:28).',
  aplicar:['Escreva a Deus, com honestidade, uma dor que você carrega.','Se alguém perto de você está sem esperança, ouça e procure ajuda junto com ele.']
 }});

/* ===================== Jó 4–7 ===================== */
CAPS.push({...PAT, id:'jo-04', title:'Jó 4–7: Elifaz e a resposta de Jó', ref:'Jó 4–7',
 scenes:[
  {place:'Qual é o inocente que pereceu?', ref:'Jó 4–5', bg:'campo', cue:'sonho', flags:{gente:[{...JO, x:140},{...ELI, x:240}]},
   hot:[{n:'elifaz',x:300,y:240,label:'A teologia de Elifaz'}], beats:[
    {who:'Elifaz', t:'Lembra-te agora: qual é o inocente que jamais pereceu? E onde foram os sinceros destruídos? Segundo eu tenho visto, os que lavram iniquidade e semeiam o mal segam isso mesmo.', ref:'Jó 4:7-8'},
    {game:'lacuna', w:'inocente', ops:['rico','forte']},
    {who:'Elifaz', t:'Eis que bem-aventurado é o homem a quem Deus castiga; não desprezes, pois, o castigo do Todo-Poderoso.', ref:'Jó 5:17'},
    {game:'texto', q:'O que Elifaz quis dizer a Jó?', ops:['Que Jó sofria porque tinha pecado','Que Jó era inocente','Que Deus estava longe'], ref:'Jó 4:7-8', tip:'Cada um colhe o que planta, sempre?'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O amigo devia mostrar compaixão', ref:'Jó 6', bg:'luto', cue:'luto', flags:{gente:[{...JO, x:160, ex:'chora'}]},
   hot:[{n:'ribeiro',x:300,y:240,label:'Um ribeiro que secou'}], beats:[
    {who:'Jó', t:'Ao que desfalece devia o amigo mostrar compaixão, ainda ao que deixasse o temor do Todo-Poderoso.', ref:'Jó 6:14'},
    {game:'lacuna', w:'compaixão', ops:['riqueza','força']},
    {who:'Jó', t:'Meus irmãos aleivosamente me trataram, como um ribeiro, como a torrente dos ribeiros que passam.', ref:'Jó 6:15'},
    {game:'texto', q:'Do que Jó sentiu falta nos amigos?', ops:['De compaixão','De dinheiro','De conselhos de saúde'], ref:'Jó 6:14', tip:'Ele queria ser ouvido.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Que é o homem?', ref:'Jó 7', bg:'redemoinho', cue:'luto', flags:{cinza:true, gente:[{...JO, x:120}]},
   hot:[{n:'homem',x:300,y:240,label:'Mais rápidos que a lançadeira'}], beats:[
    {who:'Jó', t:'Os meus dias são mais velozes do que a lançadeira do tecelão e perecem sem esperança.', ref:'Jó 7:6'},
    {who:'Jó', t:'Que é o homem, para que tanto o estimes, e ponhas sobre ele o teu coração, e cada manhã o visites, e cada momento o proves?', ref:'Jó 7:17-18'},
    {game:'lacuna', w:'homem', ops:['rei','anjo']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Elifaz começa a falar','Qual é o inocente que pereceu?','Bem-aventurado o que Deus castiga','Jó: o amigo devia mostrar compaixão','Os irmãos como um ribeiro seco','Que é o homem?'], ref:'Jó 4–7', done:'Elifaz tinha uma explicação pronta: quem sofre pecou. Jó, ferido, pediu compaixão e falou diretamente com Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ao que desfalece devia o amigo mostrar compaixão', ref:'Jó 6:14'}
  ]}
 ],
 notes:{
  elifaz:{tipo:'teo', t:'A teologia de Elifaz', p:['Elifaz, o mais velho, falou com cuidado e lembrou que Jó tinha consolado muitos (Jó 4:3-4). Contou uma visão de noite (Jó 4:12-21) e disse coisas verdadeiras, como "bem-aventurado o homem a quem Deus castiga" (Jó 5:17; Pv 3:11).','O erro estava na regra que ele aplicou a Jó: se você sofre, é porque pecou (Jó 4:7-8). Deus mesmo diria no fim que os amigos não falaram dele o que era reto (Jó 42:7). Nem todo sofrimento é castigo por um pecado específico (Jo 9:2-3).'], src:'Jó 4–5; 42:7; Pv 3:11-12; Jo 9:1-3; Hb 12:5-11.'},
  ribeiro:{tipo:'hist', t:'Um ribeiro que secou', p:['No deserto, caravanas contavam com os ribeiros que enchem no inverno. No calor, eles secam, e os viajantes se decepcionam (Jó 6:15-20). Assim Jó sentiu os amigos: pareciam água, mas falharam quando ele mais precisava.','Jó pediu: ensinai-me, e eu me calarei; mostrai em que errei (Jó 6:24). Ele não pedia pena, mas verdade e compaixão.'], src:'Jó 6; Pv 17:17; 18:24.'},
  homem:{tipo:'teo', t:'Mais rápidos que a lançadeira', p:['Jó compara a vida a uma lançadeira de tear, a um sopro e a uma nuvem que passa (Jó 7:6-9). Ele fala direto com Deus, sem rodeios (Jó 7:11).','"Que é o homem?" (Jó 7:17) parece o Salmo 8:4, mas ao contrário: Davi se admira do cuidado de Deus; Jó sente esse cuidado como vigilância pesada. Hebreus 2:6-9 mostra que a resposta completa a essa pergunta é Jesus.'], src:'Jó 7; Sl 8:4-6; 144:3-4; Hb 2:6-9.'}
 },
 endTitle:'Respostas prontas', endText:'Elifaz foi o primeiro amigo a falar. Disse: lembra-te, que inocente já foi destruído? Quem planta o mal colhe o mal. Para ele, se Jó sofria, era porque tinha pecado, e devia aceitar o castigo de Deus. Jó respondeu que um amigo deve mostrar compaixão a quem está caindo, mas os amigos tinham sido como um riacho que seca no verão. Depois, falou com Deus: os meus dias passam rápido, mais rápido que a lançadeira do tecelão. Que é o homem, para que tu o examines a cada momento?',
 events:[['Elifaz fala','Jó 4:1'],['Qual inocente pereceu?','Jó 4:7'],['Bem-aventurado o que Deus castiga','Jó 5:17'],['O amigo devia ter compaixão','Jó 6:14'],['Como um ribeiro seco','Jó 6:15'],['Que é o homem?','Jó 7:17']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Nem ele pecou nem seus pais; mas foi assim para que se manifestem nele as obras de Deus.','Jo 9:3'],['Revesti-vos, pois... de entranhas de misericórdia, de benignidade, humildade.','Cl 3:12'],['Que é o homem, para que dele te lembres? ... Vemos, porém, coroado de glória e de honra aquele Jesus.','Hb 2:6,9']]},
 promessa:{t:'Deus se lembra do homem e cuida dele', ref:'Sl 8:4; Jó 7:17'},
 versiculo:{v:'Ao que desfalece devia o amigo mostrar compaixão', ref:'Jó 6:14'},
 conversa:['O que Elifaz disse sobre os inocentes? (Jó 4:7)','Do que Jó sentiu falta nos amigos? (Jó 6:14)','Com o que Jó comparou os seus dias? (Jó 7:6)'],
 read:'Leiam Jó 4:7-8 e João 9:1-3. Perguntem: eu julgo o sofrimento dos outros como castigo?',
 estudo:{
  leitura:'Jó 4–7; Provérbios 3:11-12; 17:17; Salmo 8; João 9:1-3; Hebreus 2:6-9; 12:5-11',
  interpretar:[
   {q:'Qual era a regra de Elifaz?',
    ops:['Quem sofre é porque pecou; quem planta o mal colhe o mal','Quem sofre é porque Deus o ama; quem é rico foi esquecido','Quem é justo sofre mais, para poder ensinar os outros'],
    com:'Os que lavram iniquidade e semeiam o mal segam isso mesmo (Jó 4:8).', refs:'Jó 4:7-8'},
   {q:'Por que a regra de Elifaz não servia para Jó?',
    com:'Porque Jó era justo e sofria por outro motivo que ninguém na terra conhecia (Jó 1:8; 42:7). Nem todo sofrimento é castigo (Jo 9:3).', refs:'Jó 1:8; 42:7; Jo 9:1-3'},
   {q:'O que Jó pediu aos amigos?',
    ops:['Compaixão e que mostrassem onde tinha errado','Dinheiro e ajuda para reconstruir a sua casa','Que fossem embora e não voltassem mais'],
    com:'Ao que desfalece devia o amigo mostrar compaixão... ensinai-me, e eu me calarei (Jó 6:14,24).', refs:'Jó 6:14,24'}
  ],
  comparar:{t:'sofrimento e pecado', passagens:[
    {ref:'Jó 4:7', t:'Qual é o inocente que jamais pereceu?'},
    {ref:'Lc 13:4-5', t:'Cuidais que foram mais culpados do que todos quantos homens habitam em Jerusalém? Não, vos digo.'},
    {ref:'Jo 9:3', t:'Nem ele pecou nem seus pais; mas foi assim para que se manifestem nele as obras de Deus.'}],
   q:'O que essas passagens mostram?',
   com:'Jesus corrigiu a mesma ideia de Elifaz: não dá para medir o pecado de alguém pelo seu sofrimento.'},
  cristo:'Elifaz disse que o inocente nunca perece. Mas o único totalmente inocente, Jesus, sofreu a cruz. Ele não sofreu por seus pecados, mas pelos nossos (1Pe 3:18). E à pergunta de Jó, "que é o homem?", Hebreus responde mostrando Jesus, que se fez homem e foi coroado de glória depois de sofrer a morte por todos (Hb 2:9).',
  aplicar:['Quando alguém sofrer, ofereça compaixão antes de qualquer conselho.','Agradeça a Deus porque ele se lembra de você e cuida de você.']
 }});

/* ===================== Jó 8–10 ===================== */
CAPS.push({...PAT, id:'jo-05', title:'Jó 8–10: Bildade; quem dera houvesse um árbitro', ref:'Jó 8–10',
 scenes:[
  {place:'Perverteria Deus o direito?', ref:'Jó 8', bg:'campo', cue:'sonho', flags:{gente:[{...JO, x:140},{...BIL, x:240}]},
   hot:[{n:'bildade',x:300,y:240,label:'A tradição dos pais'}], beats:[
    {who:'Bildade', t:'Porventura, perverteria Deus o direito? E perverteria o Todo-Poderoso a justiça? Se teus filhos pecaram contra ele, também ele os lançou na mão da sua transgressão.', ref:'Jó 8:3-4'},
    {game:'lacuna', w:'justiça', ops:['casa','festa']},
    {game:'texto', q:'O que Bildade insinuou sobre os filhos de Jó?', ops:['Que morreram por causa dos próprios pecados','Que estavam vivos','Que eram inocentes'], ref:'Jó 8:4', tip:'Uma frase cruel para um pai em luto.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não há entre nós árbitro', ref:'Jó 9', bg:'redemoinho', cue:'luto', flags:{cinza:true, gente:[{...JO, x:120}]},
   hot:[{n:'arbitro',x:300,y:240,label:'Alguém que ponha a mão sobre os dois'}], beats:[
    {who:'Jó', t:'Na verdade sei que assim é; porque como se justificaria o homem para com Deus?', ref:'Jó 9:2'},
    {who:'Jó', t:'Porque ele não é homem, como eu, a quem eu responda. Não há entre nós árbitro que ponha a mão sobre nós ambos.', ref:'Jó 9:32-33'},
    {game:'lacuna', w:'árbitro', ops:['muro','rio']},
    {game:'texto', q:'O que Jó desejava em Jó 9?', ops:['Um árbitro entre ele e Deus, que tocasse nos dois','Mais riquezas','Que os amigos falassem mais'], ref:'Jó 9:33', tip:'Um mediador.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'As tuas mãos me fizeram', ref:'Jó 10', bg:'redemoinho', cue:'luto', flags:{cinza:true, gente:[{...JO, x:120}]},
   hot:[{n:'maos',x:300,y:240,label:'Tecido como num ventre'}], beats:[
    {who:'Jó', t:'As tuas mãos me fizeram e me formaram completamente; e me destruirias tu assim? De pele e carne me vestiste e de ossos e nervos me teceste.', ref:'Jó 10:8,11'},
    {game:'lacuna', w:'mãos', ops:['palavras','asas']},
    {who:'Jó', t:'Vida e beneficência me concedeste; e o teu cuidado guardou o meu espírito.', ref:'Jó 10:12'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Bildade: Deus não perverte o direito','Se teus filhos pecaram...','Pergunta aos antepassados','Jó: como se justificaria o homem?','Não há entre nós árbitro','As tuas mãos me fizeram'], ref:'Jó 8–10', done:'Bildade defendeu a justiça de Deus e feriu Jó. Jó sentiu a distância entre ele e Deus e desejou um árbitro que tocasse nos dois.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não há entre nós árbitro que ponha a mão sobre nós ambos', ref:'Jó 9:33'}
  ]}
 ],
 notes:{
  bildade:{tipo:'teo', t:'A tradição dos pais', p:['Bildade foi mais duro que Elifaz: chamou as palavras de Jó de vento impetuoso e insinuou que os filhos morreram pelos próprios pecados (Jó 8:2-4). Apelou para a tradição dos antepassados (Jó 8:8-10).','Ele disse verdades, como "Deus não perverte a justiça" (Jó 8:3), mas usou-as como pedras. Verdade sem amor machuca e não consola (Ef 4:15).'], src:'Jó 8; Ef 4:15; Pv 25:11.'},
  arbitro:{tipo:'teo', t:'Alguém que ponha a mão sobre os dois', p:['Jó concordou que Deus é justo e poderoso, Criador das constelações (Jó 9:4-10). O problema era: como um homem pode estar certo diante de Deus (Jó 9:2)? Deus é grande demais para ser questionado (Jó 9:32).','Por isso Jó desejou um árbitro, alguém que pusesse uma mão sobre Deus e outra sobre o homem (Jó 9:33). É um dos grandes anseios do Antigo Testamento por um mediador.'], src:'Jó 9; 16:19-21; 1Tm 2:5; Hb 8:6.'},
  maos:{tipo:'teo', t:'Tecido como num ventre', p:['Jó lembra que Deus o formou com cuidado, como o oleiro forma o barro e como se tece um corpo no ventre (Jó 10:8-12). O Salmo 139:13-16 usa imagens parecidas.','A dor de Jó é justamente esta: o Deus que o fez com tanto carinho agora parecia destruí-lo (Jó 10:8). Ele não entende, mas continua falando com Deus.'], src:'Jó 10; Sl 139:13-16; Is 64:8.'}
 },
 endTitle:'Um árbitro', endText:'Bildade falou: Deus não torce a justiça. Se os teus filhos pecaram, Deus os entregou ao castigo. Pergunta aos antigos, e eles te ensinarão. Jó respondeu: eu sei que Deus é justo, mas como um homem pode ser justo diante de Deus? Ele não é homem como eu, para eu discutir com ele. Quem dera houvesse um árbitro entre nós, que pusesse a mão sobre nós dois! E falou com Deus: as tuas mãos me fizeram, me teceste com pele, carne, ossos e nervos; me deste vida e cuidaste de mim. Por que agora me destróis?',
 events:[['Bildade fala','Jó 8:1'],['Deus não perverte o direito','Jó 8:3'],['Se teus filhos pecaram','Jó 8:4'],['Como se justificaria o homem?','Jó 9:2'],['Não há árbitro','Jó 9:33'],['As tuas mãos me fizeram','Jó 10:8']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Há um só Deus e um só Mediador entre Deus e os homens, Jesus Cristo, homem.','1Tm 2:5'],['Temos um Advogado para com o Pai, Jesus Cristo, o Justo.','1Jo 2:1'],['Justificados pela fé, temos paz com Deus.','Rm 5:1']]},
 promessa:{t:'Deus providenciou o mediador que Jó desejou', ref:'Jó 9:33; 1Tm 2:5'},
 versiculo:{v:'Não há entre nós árbitro que ponha a mão sobre nós ambos', ref:'Jó 9:33'},
 conversa:['O que Bildade disse sobre os filhos de Jó? (Jó 8:4)','Que pergunta Jó fez em Jó 9:2?','O que Jó desejava em Jó 9:33?'],
 read:'Leiam Jó 9:32-33 e 1 Timóteo 2:5. Perguntem: quem é o árbitro que Jó desejou?',
 estudo:{
  leitura:'Jó 8–10; Salmo 139:13-16; Romanos 5:1; 1 Timóteo 2:5-6; Hebreus 8:6; 1 João 2:1-2',
  interpretar:[
   {q:'Qual foi o erro de Bildade?',
    ops:['Usou uma verdade sobre Deus para ferir Jó, acusando os filhos dele','Ficou calado diante de Jó, sem dizer nada que pudesse consolá-lo na dor','Disse que Deus não se importa com o que acontece na terra'],
    com:'Se teus filhos pecaram contra ele, também ele os lançou na mão da sua transgressão (Jó 8:4).', refs:'Jó 8:2-4'},
   {q:'Qual é a grande pergunta de Jó 9:2?',
    com:'Como um homem pode ser justo diante de Deus? É a pergunta que o Evangelho responde: justificados pela fé (Rm 5:1).', refs:'Jó 9:2; Rm 3:21-26; 5:1'},
   {q:'O que é o "árbitro" que Jó desejou?',
    ops:['Um mediador que tocasse em Deus e no homem ao mesmo tempo','Um juiz da cidade que obrigasse os três amigos a lhe pedir perdão','Um anjo que contasse a Satanás que a prova já tinha acabado'],
    com:'Não há entre nós árbitro que ponha a mão sobre nós ambos (Jó 9:33).', refs:'Jó 9:32-35; 1Tm 2:5'}
  ],
  comparar:{t:'o mediador', passagens:[
    {ref:'Jó 9:33', t:'Não há entre nós árbitro que ponha a mão sobre nós ambos.'},
    {ref:'1Tm 2:5', t:'Um só Mediador entre Deus e os homens, Jesus Cristo, homem.'},
    {ref:'1Jo 2:1', t:'Temos um Advogado para com o Pai, Jesus Cristo, o Justo.'}],
   q:'O que essas passagens mostram?',
   com:'O árbitro que Jó não encontrou é Jesus, Deus e homem, que põe a mão sobre os dois.'},
  cristo:'Jó desejou um árbitro que pusesse uma mão sobre Deus e outra sobre o homem. Jesus é exatamente isso: Deus que se fez homem, o único Mediador entre Deus e os homens (1Tm 2:5). Nele, a pergunta "como se justificaria o homem para com Deus?" tem resposta: justificados pela fé, temos paz com Deus (Rm 5:1).',
  aplicar:['Agradeça a Jesus por ser o seu mediador diante de Deus.','Quando for corrigir alguém, una verdade e amor, ao contrário de Bildade.']
 }});

/* ===================== Jó 11–14 ===================== */
CAPS.push({...PAT, id:'jo-06', title:'Jó 11–14: Zofar; morrendo o homem, tornará a viver?', ref:'Jó 11–14',
 scenes:[
  {place:'Alcançarás os caminhos de Deus?', ref:'Jó 11', bg:'campo', cue:'sonho', flags:{gente:[{...JO, x:140},{...ZOF, x:240}]},
   hot:[{n:'zofar',x:300,y:240,label:'Mais alto que os céus'}], beats:[
    {who:'Zofar', t:'Porventura, alcançarás os caminhos de Deus ou chegarás à perfeição do Todo-Poderoso? Como as alturas dos céus é a sua sabedoria; que poderás tu fazer?', ref:'Jó 11:7-8'},
    {game:'lacuna', w:'caminhos', ops:['muros','bens']},
    {nar:'Zofar disse ainda que Deus castigava Jó menos do que ele merecia, e que, se lançasse fora a iniquidade, a sua vida seria mais clara que o meio-dia.', ref:'Jó 11:6,14-17'},
    {game:'texto', q:'O que Zofar afirmou sobre o castigo de Jó?', ops:['Que Jó merecia ainda mais','Que Jó era inocente','Que Deus estava errado'], ref:'Jó 11:6', tip:'O mais duro dos três.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ainda que ele me mate', ref:'Jó 12–13', bg:'redemoinho', cue:'alianca', flags:{cinza:true, gente:[{...JO, x:120}]},
   hot:[{n:'mate',x:300,y:240,label:'Médicos que nada valem'}], beats:[
    {who:'Jó', t:'Vós, porém, sois inventores de mentiras e vós todos, médicos que não valem nada. Quem dera que vos calásseis de todo, pois isso seria a vossa sabedoria!', ref:'Jó 13:4-5'},
    {who:'Jó', t:'Ainda que ele me mate, nele esperarei; contudo, os meus caminhos defenderei diante dele.', ref:'Jó 13:15'},
    {game:'lacuna', w:'esperarei', ops:['fugirei','dormirei']},
    {game:'texto', q:'O que Jó declarou mesmo sem entender?', ops:['Que esperaria em Deus ainda que Deus o matasse','Que desistiria de Deus','Que os amigos tinham razão'], ref:'Jó 13:15', tip:'Fé no meio da escuridão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Há esperança para a árvore', ref:'Jó 14', bg:'campo', cue:'luto', flags:{gente:[{...JO, x:200}]},
   hot:[{n:'arvore',x:300,y:240,label:'Até que viesse a minha mudança'}], beats:[
    {who:'Jó', t:'O homem, nascido de mulher, é de bem poucos dias e farto de inquietação. Sai como a flor e se seca; foge também como a sombra e não permanece.', ref:'Jó 14:1-2'},
    {who:'Jó', t:'Morrendo o homem, porventura tornará a viver? Todos os dias de meu combate esperaria, até que viesse a minha mudança.', ref:'Jó 14:14'},
    {game:'lacuna', w:'viver', ops:['casar','reinar']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Zofar: alcançarás os caminhos de Deus?','Deus castiga menos do que mereces','Jó: médicos que nada valem','Ainda que ele me mate, nele esperarei','O homem é de poucos dias','Morrendo o homem, tornará a viver?'], ref:'Jó 11–14', done:'Zofar acusou ainda mais. Jó, no meio da dor, deu um passo de fé: esperaria em Deus e começou a perguntar pela vida depois da morte.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ainda que ele me mate, nele esperarei', ref:'Jó 13:15'}
  ]}
 ],
 notes:{
  zofar:{tipo:'teo', t:'Mais alto que os céus', p:['Zofar falou verdades bonitas sobre a grandeza de Deus: mais alto que os céus, mais fundo que o abismo (Jó 11:7-9). Mas concluiu que Jó merecia até mais castigo (Jó 11:6).','Os três amigos repetem a mesma ideia, cada vez com menos paciência: arrependa-se do seu pecado escondido e tudo ficará bem (Jó 11:13-19). Eles não imaginam que Deus tinha chamado Jó de justo (Jó 1:8).'], src:'Jó 11; 1:8; Rm 11:33.'},
  mate:{tipo:'teo', t:'Médicos que nada valem', p:['Jó disse que os amigos defendiam Deus com mentiras, como se Deus precisasse disso (Jó 13:7-8). O melhor seria ficarem calados (Jó 13:5).','"Ainda que ele me mate, nele esperarei" (Jó 13:15) é um dos pontos altos da fé de Jó. Ele não entende, reclama, mas não larga Deus. E diz que isso mesmo será a sua salvação (Jó 13:16).'], src:'Jó 12–13; Hc 3:17-18; Rm 8:35-39.'},
  arvore:{tipo:'teo', t:'Até que viesse a minha mudança', p:['Uma árvore cortada pode brotar de novo pelo cheiro da água; e o homem? (Jó 14:7-10). Jó pergunta: morrendo o homem, tornará a viver? (Jó 14:14).','Ele começa a imaginar uma esperança além da morte: Deus o esconderia no túmulo e depois se lembraria dele (Jó 14:13-15). No capítulo 19, essa esperança vai ficar mais clara. Jesus responde de vez: eu sou a ressurreição e a vida (Jo 11:25).'], src:'Jó 14; 19:25-27; Jo 11:25-26; 1Co 15:20-22.'}
 },
 endTitle:'Ainda que ele me mate', endText:'Zofar falou: tu consegues entender os caminhos de Deus? A sabedoria dele é mais alta que o céu. E disse que Deus castigava Jó menos do que ele merecia. Jó respondeu que os amigos eram como médicos que não curam: seria mais sábio se ficassem calados. Mesmo sem entender, declarou: ainda que ele me mate, nele esperarei. Depois falou da vida curta: o homem vive pouco e cheio de inquietação, como uma flor que seca. Até uma árvore cortada brota de novo. E perguntou: se o homem morre, ele voltará a viver?',
 events:[['Zofar fala','Jó 11:1'],['Alcançarás os caminhos de Deus?','Jó 11:7'],['Médicos que nada valem','Jó 13:4'],['Ainda que ele me mate','Jó 13:15'],['O homem é de poucos dias','Jó 14:1'],['Tornará a viver?','Jó 14:14']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu sou a ressurreição e a vida; quem crê em mim, ainda que esteja morto, viverá.','Jo 11:25'],['Ó profundidade das riquezas, tanto da sabedoria como da ciência de Deus!','Rm 11:33'],['Quem nos separará do amor de Cristo?','Rm 8:35']]},
 promessa:{t:'A esperança vai além da morte', ref:'Jó 14:14; Jo 11:25'},
 versiculo:{v:'Ainda que ele me mate, nele esperarei', ref:'Jó 13:15'},
 conversa:['O que Zofar perguntou sobre os caminhos de Deus? (Jó 11:7)','O que Jó declarou em Jó 13:15?','Que pergunta Jó fez sobre a morte? (Jó 14:14)'],
 read:'Leiam Jó 13:15 e 14:14 e João 11:25-26. Perguntem: onde está a minha esperança quando tudo vai mal?',
 estudo:{
  leitura:'Jó 11–14; Salmo 103:15-17; Habacuque 3:17-18; João 11:25-26; Romanos 8:35-39; 11:33; 1 Coríntios 15:20-22',
  interpretar:[
   {q:'O que Zofar disse de verdadeiro e o que disse de errado?',
    ops:['Verdadeiro: Deus é insondável; errado: que Jó merecia mais castigo','Verdadeiro: Jó tinha pecado em segredo; errado: Deus sabe de todas as coisas','Verdadeiro: Deus castiga sempre na hora; errado: Deus é maior que os céus'],
    com:'Como as alturas dos céus é a sua sabedoria... Deus te exige menos do que merece a tua iniquidade (Jó 11:6-8).', refs:'Jó 11:6-8'},
   {q:'Por que Jó 13:15 é tão importante?',
    com:'Porque mostra a fé de Jó: mesmo sem entender e sentindo-se atacado por Deus, ele continua esperando nele (Jó 13:15).', refs:'Jó 13:15-16'},
   {q:'Que esperança aparece em Jó 14?',
    ops:['Que Deus se lembraria dele depois da morte','Que os seus filhos voltariam para casa um dia','Que ele voltaria a ser jovem sem precisar morrer'],
    com:'Morrendo o homem, porventura tornará a viver? ... até que viesse a minha mudança (Jó 14:13-15).', refs:'Jó 14:7-15'}
  ],
  comparar:{t:'a esperança que não larga Deus', passagens:[
    {ref:'Jó 13:15', t:'Ainda que ele me mate, nele esperarei.'},
    {ref:'Hc 3:18', t:'Todavia, eu me alegrarei no Senhor.'},
    {ref:'Rm 8:38-39', t:'Nem a morte, nem a vida... nos poderá separar do amor de Deus.'}],
   q:'O que essas passagens mostram?',
   com:'A fé verdadeira se agarra a Deus mesmo quando tudo parece contra.'},
  cristo:'Jó perguntou: morrendo o homem, tornará a viver? Jesus respondeu diante do túmulo de Lázaro: eu sou a ressurreição e a vida (Jo 11:25). E provou ao ressuscitar ao terceiro dia, sendo as primícias dos que dormem (1Co 15:20). Por causa dele, a "mudança" que Jó esperava é certeza para quem crê.',
  aplicar:['Repita Jó 13:15 como oração num momento difícil.','Converse com alguém sobre a esperança da ressurreição em Jesus.']
 }});

/* ===================== Jó 15–17 ===================== */
CAPS.push({...PAT, id:'jo-07', title:'Jó 15–17: consoladores molestos', ref:'Jó 15–17',
 scenes:[
  {place:'A segunda rodada', ref:'Jó 15', bg:'campo', cue:'luto', flags:{gente:[{...JO, x:140},{...ELI, x:240}]},
   hot:[{n:'rodada',x:300,y:240,label:'Cada vez mais duros'}], beats:[
    {who:'Elifaz', t:'A tua boca te condena, e não eu, e os teus lábios testificam contra ti.', ref:'Jó 15:6'},
    {game:'lacuna', w:'condena', ops:['salva','canta']},
    {nar:'Elifaz descreveu o ímpio que se angustia todos os dias, ouve sons de espanto e vê o assolador vindo sobre ele, como se fosse o retrato de Jó.', ref:'Jó 15:20-24'},
    {game:'texto', q:'O que mudou na segunda fala de Elifaz?', ops:['Ficou mais duro e acusou Jó diretamente','Pediu perdão','Ficou calado'], ref:'Jó 15:4-6', tip:'Os amigos perdem a paciência.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Consoladores molestos', ref:'Jó 16:1-17', bg:'luto', cue:'luto', flags:{gente:[{...JO, x:140, ex:'chora'},...AMIGOS.map(a => ({...a, x:a.x-30}))]},
   hot:[{n:'molestos',x:300,y:240,label:'Se eu estivesse no vosso lugar'}], beats:[
    {who:'Jó', t:'Tenho ouvido muitas coisas como estas; todos vós sois consoladores molestos.', ref:'Jó 16:2'},
    {game:'lacuna', w:'consoladores', ops:['conselheiros','juízes']},
    {who:'Jó', t:'Eu também poderia falar como vós... mas eu vos fortaleceria com a minha boca, e a consolação dos meus lábios vos aliviaria.', ref:'Jó 16:4-5'},
    {game:'texto', q:'Como Jó chamou os amigos?', ops:['Consoladores molestos','Grandes sábios','Juízes justos'], ref:'Jó 16:2', tip:'Consolo que pesa em vez de aliviar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A minha testemunha está no céu', ref:'Jó 16:18 – 17:16', bg:'ceu', cue:'alianca', flags:{gente:[{...JO, x:200}]},
   hot:[{n:'testemunha',x:300,y:240,label:'Um advogado nas alturas'}], beats:[
    {who:'Jó', t:'Eis que também agora a minha testemunha está no céu, e nas alturas, o meu testemunho.', ref:'Jó 16:19'},
    {game:'lacuna', w:'testemunha', ops:['herança','casa']},
    {who:'Jó', t:'Ah! Se se pudesse contender com Deus pelo homem, como o filho do homem pelo seu amigo!', ref:'Jó 16:21'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Elifaz: a tua boca te condena','O retrato do ímpio angustiado','Jó: consoladores molestos','Eu vos fortaleceria com a minha boca','A minha testemunha está no céu','Quem pleiteie pelo homem diante de Deus'], ref:'Jó 15–17', done:'Sem consolo na terra, Jó olhou para o céu e viu, de longe, uma testemunha que defenderia a sua causa diante de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eis que também agora a minha testemunha está no céu', ref:'Jó 16:19'}
  ]}
 ],
 notes:{
  rodada:{tipo:'teo', t:'Cada vez mais duros', p:['Os capítulos 15 a 21 são a segunda rodada de discursos. Elifaz, antes gentil, agora acusa: a tua própria boca te condena (Jó 15:5-6). Ele pinta o destino do ímpio como se falasse de Jó (Jó 15:20-35).','Quando a discussão vira competição, as pessoas param de ouvir. Os amigos estavam mais preocupados em ganhar o argumento do que em consolar.'], src:'Jó 15; Pv 18:2,13; Tg 1:19.'},
  molestos:{tipo:'teo', t:'Se eu estivesse no vosso lugar', p:['"Consoladores molestos" (Jó 16:2) quer dizer consoladores que cansam e pesam. Jó diz que, no lugar deles, faria diferente: fortaleceria e aliviaria com palavras (Jó 16:4-5).','Ele descreve a dor como ataque de Deus, com imagens fortes de flechas e de um guerreiro (Jó 16:9-14). Mesmo assim, diz que as suas mãos estão limpas e a sua oração é pura (Jó 16:17).'], src:'Jó 16:1-17; 2Co 1:3-4; 1Ts 5:14.'},
  testemunha:{tipo:'teo', t:'Um advogado nas alturas', p:['No fundo da dor, Jó dá um salto de fé: no céu há uma testemunha, um defensor (Jó 16:19). Ele deseja alguém que pleiteie com Deus pelo homem, como um amigo defende outro (Jó 16:21).','Em Jó 9, ele lamentava não haver árbitro (9:33). Agora começa a crer que esse defensor existe. No capítulo 19, chamará esse defensor de Redentor (19:25). O Novo Testamento mostra quem ele é: Jesus, nosso Advogado junto ao Pai (1Jo 2:1).'], src:'Jó 9:33; 16:18-22; 19:25; Hb 7:25; 1Jo 2:1.'}
 },
 endTitle:'Uma testemunha no céu', endText:'Na segunda rodada, os amigos ficaram mais duros. Elifaz disse: a tua própria boca te condena. E descreveu o ímpio angustiado, como se falasse de Jó. Jó respondeu: já ouvi muito disso; todos vocês são consoladores que pesam. Se eu estivesse no lugar de vocês, eu os fortaleceria e aliviaria com as minhas palavras. Sem consolo na terra, Jó olhou para o alto e disse: agora mesmo a minha testemunha está no céu. Desejou que alguém defendesse o homem diante de Deus, como um amigo defende outro.',
 events:[['Elifaz fala de novo','Jó 15:1'],['A tua boca te condena','Jó 15:6'],['Consoladores molestos','Jó 16:2'],['Eu vos fortaleceria','Jó 16:5'],['A minha testemunha no céu','Jó 16:19'],['Quem pleiteie pelo homem','Jó 16:21']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Se alguém pecar, temos um Advogado para com o Pai, Jesus Cristo, o Justo.','1Jo 2:1'],['Vivendo sempre para interceder por eles.','Hb 7:25'],['Deus de toda consolação, que nos consola em toda a nossa tribulação, para que também possamos consolar.','2Co 1:3-4']]},
 promessa:{t:'Há um defensor no céu para o justo', ref:'Jó 16:19; 1Jo 2:1'},
 versiculo:{v:'Eis que também agora a minha testemunha está no céu', ref:'Jó 16:19'},
 conversa:['O que Elifaz disse na segunda fala? (Jó 15:6)','Como Jó chamou os amigos? (Jó 16:2)','Onde estava a testemunha de Jó? (Jó 16:19)'],
 read:'Leiam Jó 16:2-5,19-21 e 1 João 2:1. Perguntem: as minhas palavras aliviam ou pesam sobre quem sofre?',
 estudo:{
  leitura:'Jó 15–17; Provérbios 18:13; 2 Coríntios 1:3-7; 1 Tessalonicenses 5:14; Hebreus 7:25; 1 João 2:1-2',
  interpretar:[
   {q:'O que aconteceu com o tom dos amigos na segunda rodada?',
    ops:['Ficaram mais duros e acusadores','Ficaram calados e pensativos','Ficaram gentis e pediram perdão'],
    com:'A tua boca te condena, e não eu (Jó 15:6).', refs:'Jó 15:4-6'},
   {q:'O que Jó disse que faria no lugar dos amigos?',
    com:'Fortaleceria e aliviaria com palavras de consolo, em vez de acusar (Jó 16:4-5).', refs:'Jó 16:4-5'},
   {q:'Que esperança Jó expressou em Jó 16:19-21?',
    ops:['Uma testemunha no céu que defenderia a sua causa','Um profeta na terra que contaria a sua história aos filhos','Um amigo novo que chegaria de longe para o consolar'],
    com:'A minha testemunha está no céu... se se pudesse contender com Deus pelo homem (Jó 16:19-21).', refs:'Jó 16:18-21'}
  ],
  comparar:{t:'o defensor no céu', passagens:[
    {ref:'Jó 16:19', t:'A minha testemunha está no céu.'},
    {ref:'Rm 8:34', t:'Cristo é quem morreu... e também intercede por nós.'},
    {ref:'1Jo 2:1', t:'Temos um Advogado para com o Pai, Jesus Cristo, o Justo.'}],
   q:'O que essas passagens mostram?',
   com:'A testemunha que Jó viu de longe tem nome: Jesus, que intercede por nós.'},
  cristo:'Jó olhou para o céu e creu que lá havia uma testemunha que pleitearia por ele diante de Deus, como um amigo pelo outro. Jesus é esse amigo: ele chama os seus de amigos (Jo 15:15), está à direita de Deus e intercede por nós (Rm 8:34). E, sendo o Deus de toda consolação, nos consola para podermos consolar outros (2Co 1:3-4).',
  aplicar:['Antes de dar um conselho a quem sofre, pergunte: isto vai aliviar ou pesar?','Agradeça a Jesus por ser o seu advogado diante do Pai.']
 }});

})();
