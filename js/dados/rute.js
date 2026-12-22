/* Era 3 — Rute, capítulo por capítulo: a volta de Moabe, o campo de Boaz, a eira e a porta da cidade.
   Base: o texto (ARC de perto); Matthew Henry (domínio público) nas citações; Hubbard (NICOT, 1988) e
   Block (NAC, 1999; ZECOT, 2015) como leitura de apoio, em paráfrase e com crédito. */
window.CAPS = window.CAPS || [];
(function(){
const RUTE = {id:'rute', nm:'Rute', k:'woman', r:'laB'}, NOEMI = {id:'noemi', nm:'Noemi', k:'woman', r:'laD'}, BOAZ = {id:'boaz', nm:'Boaz', k:'old', r:'laA'};
const ERA = {era:'terra', eraName:'A terra e os juízes'};

/* ===================== Rute 1: o teu Deus é o meu Deus ===================== */
CAPS.push({...ERA, id:'rute', title:'Rute 1: o teu Deus é o meu Deus', ref:'Rt 1',
 scenes:[
  {place:'Fome na casa do pão', ref:'Rt 1:1-5', bg:'estrada', cue:'luto', flags:{gente:[{...NOEMI, x:150},{id:'elimeleque',nm:'Elimeleque',k:'old',r:'laA',x:240}]},
   hot:[{n:'belem-lugar',x:300,y:280,label:'Belém, casa do pão'}], beats:[
    {nar:'E sucedeu que, nos dias em que os juízes julgavam, houve uma fome na terra; pelo que um homem de Belém de Judá saiu a peregrinar nos campos de Moabe, ele, e sua mulher, e seus dois filhos.', ref:'Rt 1:1'},
    {game:'lacuna', w:'Moabe', ops:['Egito','Gileade']},
    {nar:'O homem se chamava Elimeleque, que quer dizer "meu Deus é rei"; a mulher, Noemi, "agradável". Os filhos casaram com moabitas, Orfa e Rute.', ref:'Rt 1:2-4'},
    {nar:'E morreram também ambos, Malom e Quiliom, ficando assim a mulher desamparada dos seus dois filhos e de seu marido.', ref:'Rt 1:5'},
    {game:'texto', q:'Por que a família de Elimeleque saiu de Belém?', ops:['Por causa de uma fome na terra','Por causa de uma guerra','Porque Noemi era moabita'], ref:'Rt 1:1', tip:'Houve fome na "casa do pão".'},
    {game:'map', map:'canaa', at:'belem', to:'moabe', route:['belem'], note:'belem-lugar', prompt:'Para onde a família foi, atravessando o Jordão?', tip:'Fica a leste do mar Morto.', ok:'Moabe, terra dos descendentes de Ló, do outro lado do mar Morto (Rt 1:1; Gn 19:37).', wrong:'Não é ali: eles atravessaram para o leste do mar Morto.', ref:'Rt 1:1'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Orfa beijou, Rute se apegou', ref:'Rt 1:6-18', bg:'estrada', cue:'sonho', flags:{gente:[{...NOEMI, x:120},{...RUTE, x:210},{id:'orfa',nm:'Orfa',k:'woman',r:'laE',x:300}]},
   hot:[{n:'moabita',x:280,y:260,label:'Uma moabita'}], beats:[
    {nar:'Noemi ouviu na terra de Moabe que o Senhor tinha visitado o seu povo, dando-lhe pão; e se levantou para voltar.', ref:'Rt 1:6'},
    {who:'Noemi', t:'Ide, voltai cada uma à casa de sua mãe; e o Senhor use convosco de beneficência, como vós usastes com os falecidos e comigo.', ref:'Rt 1:8'},
    {nar:'Então, levantaram a sua voz e tornaram a chorar; e Orfa beijou a sua sogra; porém Rute se apegou a ela.', ref:'Rt 1:14'},
    {game:'lacuna', w:'apegou', ops:['despediu','escondeu']},
    {who:'Rute', t:'Aonde quer que tu fores irei eu, e onde quer que pousares, ali pousarei eu; o teu povo é o meu povo, o teu Deus é o meu Deus.', ref:'Rt 1:16'},
    {who:'Rute', t:'Onde quer que morreres morrerei eu e ali serei sepultada; faça-me assim o Senhor e outro tanto, se outra coisa que não seja a morte me separar de ti.', ref:'Rt 1:17'},
    {game:'texto', q:'Qual foi a diferença entre Orfa e Rute?', ops:['Orfa voltou ao seu povo e aos seus deuses; Rute ficou com Noemi e com o Deus dela','Orfa ficou e Rute voltou','As duas voltaram para Moabe'], ref:'Rt 1:14-16', tip:'Leia o versículo 15.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Chamai-me Mara', ref:'Rt 1:19-22', bg:'cevada', cue:'luto', flags:{belem:true, gente:[{...NOEMI, x:150},{...RUTE, x:240}]},
   hot:[{n:'mara',x:120,y:250,label:'Cheia e vazia'}], beats:[
    {nar:'Assim, ambas foram até chegarem a Belém; e toda a cidade se comoveu por causa delas, e diziam: Não é esta Noemi?', ref:'Rt 1:19'},
    {who:'Noemi', t:'Não me chameis Noemi; chamai-me Mara, porque grande amargura me tem dado o Todo-poderoso. Cheia parti, porém vazia o Senhor me fez tornar.', ref:'Rt 1:20-21'},
    {game:'lacuna', w:'Mara', ops:['Sara','Lia']},
    {nar:'Assim, Noemi voltou, e com ela Rute, a moabita, sua nora; e chegaram a Belém no princípio da sega das cevadas.', ref:'Rt 1:22'},
    {game:'quem', ops:['Noemi','Rute'], ref:'Rt 1', done:'Noemi fala de amargura; Rute fala de fidelidade. Deus ouvia as duas.', items:[
      {t:'O Senhor use convosco de beneficência.', who:'Noemi', ref:'Rt 1:8'},
      {t:'O teu Deus é o meu Deus.', who:'Rute', ref:'Rt 1:16'},
      {t:'Onde quer que morreres morrerei eu.', who:'Rute', ref:'Rt 1:17'},
      {t:'Cheia parti, porém vazia o Senhor me fez tornar.', who:'Noemi', ref:'Rt 1:21'}]},
    {game:'ordem', prompt:'Ponha o capítulo 1 em ordem.', items:['Fome em Belém','A família vai para Moabe','Morrem Elimeleque e os filhos','O Senhor dá pão ao seu povo','Orfa volta, Rute se apega','Chegam a Belém na sega das cevadas'], ref:'Rt 1', done:'Saíram por causa da fome; voltaram quando Deus deu pão, bem no começo da colheita.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O teu povo é o meu povo, o teu Deus é o meu Deus', ref:'Rt 1:16'}
  ]}
 ],
 notes:{
  'belem-lugar':{tipo:'hist', t:'Belém, casa do pão', p:['O nome quer dizer "casa do pão". Belém fica nos montes de Judá, uns 8 km ao sul de Jerusalém, com campos de trigo e cevada nos vales.','Houve fome na casa do pão (Rt 1:1), e Deus "visitou o seu povo, dando-lhe pão" (Rt 1:6). Matthew Henry diz que o cuidado de Elimeleque em sustentar a família não merece censura, mas a mudança para Moabe não se pode justificar, e terminou desfazendo a família. Séculos depois, em Belém, nasceu aquele que disse: Eu sou o pão da vida (Jo 6:35).'], src:'Rt 1:1,6,19; Mq 5:2; Lc 2:4-7; Jo 6:35; Matthew Henry, Comentário sobre Rute 1.'},
  moabita:{tipo:'teo', t:'Uma moabita', p:['Os moabitas eram descendentes de Ló e inimigos antigos de Israel; a lei dizia que não entrariam na congregação do Senhor (Dt 23:3). Orfa voltou "ao seu povo e aos seus deuses" (Rt 1:15). Rute entrou pela fé: o teu Deus é o meu Deus (Rt 1:16).','Matthew Henry chama Rute de exemplo da graça de Deus inclinando a alma a escolher a melhor parte. Mateus a põe na genealogia de Jesus (Mt 1:5), junto com Tamar, Raabe e a mulher de Urias. A graça de Deus alcança os de fora e os faz família.'], src:'Gn 19:37; Dt 23:3; Rt 1:15-17; Mt 1:3-6; Matthew Henry, Comentário sobre Rute 1.'},
  mara:{tipo:'teo', t:'Cheia e vazia', p:['Noemi quer dizer "agradável"; Mara, "amarga". Noemi não esconde a dor nem finge fé: fala com honestidade a Deus e sobre Deus, como Jó e os salmos de lamento.','Mas o texto mostra o que ela ainda não via: chegou "vazia", e ao lado dela estava Rute, e era o começo da colheita (Rt 1:22). Robert Hubbard (The Book of Ruth, NICOT) mostra que o livro vai do vazio à plenitude: no fim, as mulheres dirão que o Senhor não deixou Noemi sem remidor (Rt 4:14-15).'], src:'Rt 1:20-22; 4:14-17; Sl 13; Jó 1:21; R. L. Hubbard Jr., The Book of Ruth (NICOT, 1988).'}
 },
 endTitle:'Vazia, mas não sozinha', endText:'Uma fome levou a família de Belém para Moabe, e Noemi perdeu o marido e os dois filhos. Quando o Senhor deu pão ao seu povo, ela voltou. Orfa ficou em Moabe, mas Rute se apegou a ela: o teu Deus é o meu Deus. Chegaram a Belém no começo da colheita da cevada.',
 events:[['Fome em Belém','Rt 1:1'],['Morrem Elimeleque, Malom e Quiliom','Rt 1:3-5'],['O Senhor dá pão ao seu povo','Rt 1:6'],['Orfa beija, Rute se apega','Rt 1:14'],['O teu Deus é o meu Deus','Rt 1:16'],['Chamai-me Mara','Rt 1:20']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Salmom gerou, de Raabe, a Boaz; e Boaz gerou, de Rute, a Obede.','Mt 1:5'],['Vós, que antes estáveis longe, já pela virtude do sangue de Cristo chegastes perto.','Ef 2:13'],['Eu sou o pão da vida.','Jo 6:35']]},
 promessa:{t:'Deus visita o seu povo e acolhe a estrangeira que nele crê', ref:'Rt 1:6,16; Ef 2:13'},
 versiculo:{v:'O teu povo é o meu povo, o teu Deus é o meu Deus', ref:'Rt 1:16'},
 conversa:['Por que a família de Elimeleque foi para Moabe? (Rt 1:1)','O que Rute prometeu a Noemi? (Rt 1:16-17)','Por que Noemi quis ser chamada Mara? (Rt 1:20-21)'],
 read:'Leiam Rute 1:6-22 e Efésios 2:11-13. Perguntem: o que Rute deixou, e o que ela ganhou ao escolher o Deus de Noemi?',
 estudo:{
  leitura:'Rute 1; Gênesis 19:36-38; Deuteronômio 23:3; Mateus 1:1-6; Efésios 2:11-13',
  interpretar:[
   {q:'Rute era moabita, e a lei dizia que moabitas não entrariam na congregação (Dt 23:3). Como ela entrou?',
    ops:['Pela fé no Deus de Israel, acolhida pela graça','Pelo casamento com Boaz, que pagou a multa prevista na lei','Porque a lei tinha sido cancelada no tempo dos juízes'],
    com:'Rute declarou: o teu Deus é o meu Deus (Rt 1:16). Não era só amor pela sogra; era uma conversão. Ela jurou pelo nome do Senhor (Rt 1:17). A graça a acolheu e a pôs na linhagem do Messias (Mt 1:5). Em Cristo, os que estavam longe são aproximados (Ef 2:13).', refs:'Dt 23:3; Rt 1:16-17; Ef 2:11-13'},
   {q:'Orfa e Rute amavam Noemi. O que fez a diferença entre as duas?',
    com:'Orfa chorou e beijou, mas voltou "ao seu povo e aos seus deuses" (Rt 1:15). Rute se apegou: a palavra é a mesma de Gênesis 2:24, o homem que se une à sua mulher. Matthew Henry diz que Orfa não amava Noemi o bastante para deixar Moabe por ela. E que quem anda nos caminhos de Deus sem firmeza é como uma porta meio aberta, que convida o ladrão.', refs:'Gn 2:24; Rt 1:14-18; Lc 9:62'},
   {q:'Noemi disse: vazia o Senhor me fez tornar (Rt 1:21). O que o próximo versículo mostra que ela não via?',
    ops:['Que Rute estava com ela e que a colheita estava começando','Que Noemi ainda tinha muito dinheiro guardado em Moabe para recomeçar a vida','Que Elimeleque estava vivo e já vinha a caminho de Belém'],
    com:'Chegaram a Belém no princípio da sega das cevadas (Rt 1:22). Noemi se via vazia, mas Deus já tinha posto ao seu lado uma nora fiel e uma colheita a caminho. Matthew Henry escreve que a terra se torna amarga para nós para que o céu se torne precioso.', refs:'Rt 1:20-22; Rm 8:28; 2Co 4:17-18'}
  ],
  comparar:{t:'apegar-se', passagens:[
    {ref:'Gn 2:24', t:'O homem deixará o seu pai e a sua mãe e apegar-se-á à sua mulher.'},
    {ref:'Rt 1:14', t:'Orfa beijou a sua sogra; porém Rute se apegou a ela.'},
    {ref:'Dt 10:20', t:'Ao Senhor, teu Deus, temerás; a ele servirás, e a ele te achegarás.'}],
   q:'O que essas passagens mostram?',
   com:'Apegar-se é a linguagem da aliança: o casamento, a fidelidade de Rute, a fé no Senhor. Rute se apegou a Noemi porque se apegou ao Deus de Noemi. A fé verdadeira não se despede com um beijo; ela fica.'},
  cristo:'Rute deixou a sua terra e os seus deuses e se abrigou no Deus de Israel. Cristo deixou a glória do céu e veio até nós, que estávamos longe. Ele não nos deixou no vazio (Fp 2:6-7; Ef 2:13). Em Belém, a casa do pão onde houve fome, nasceria o Pão da vida (Jo 6:35). Quem vem a ele, como Rute, encontra um povo, um Deus e uma herança.',
  aplicar:['Rute disse: o teu Deus é o meu Deus. Você pode dizer isso com as suas palavras? Escreva uma frase de compromisso com o Senhor.','Há alguém "Noemi" perto de você, voltando vazio e amargo? Como você pode ficar ao lado dessa pessoa?']
 }});

/* ===================== Rute 2: no campo de Boaz ===================== */
CAPS.push({...ERA, id:'rute-campo', title:'Rute 2: no campo de Boaz', ref:'Rt 2',
 scenes:[
  {place:'Caiu-lhe em sorte', ref:'Rt 2:1-7', bg:'cevada', cue:'sonho', flags:{feixes:true, gente:[{...RUTE, x:140},{id:'segador',nm:'Segador',r:'laC',x:260}]},
   hot:[{n:'respigar',x:300,y:290,label:'A lei das espigas'}], beats:[
    {nar:'Tinha Noemi um parente de seu marido, homem valente e poderoso, da linhagem de Elimeleque; e era o seu nome Boaz.', ref:'Rt 2:1'},
    {who:'Rute', t:'Deixa-me ir ao campo, e apanharei espigas atrás daquele em cujos olhos eu achar graça.', ref:'Rt 2:2'},
    {game:'lacuna', w:'espigas', ops:['pedras','flores']},
    {nar:'Foi, pois, e chegou, e apanhava espigas no campo após os segadores; e caiu-lhe em sorte uma parte do campo de Boaz, que era da geração de Elimeleque.', ref:'Rt 2:3'},
    {game:'texto', q:'De quem era a parte do campo onde Rute foi apanhar espigas?', ops:['De Boaz, parente de Elimeleque','Do rei de Belém','De Orfa'], ref:'Rt 2:3', tip:'"Caiu-lhe em sorte".'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Sob as asas do Senhor', ref:'Rt 2:4-16', bg:'cevada', cue:'alianca', flags:{feixes:true, belem:true, gente:[{...RUTE, x:140},{...BOAZ, x:260}]},
   hot:[{n:'hesed',x:110,y:250,label:'Caiu-lhe em sorte'}], beats:[
    {nar:'Boaz veio de Belém e disse aos segadores: O Senhor seja convosco! E disseram-lhe eles: O Senhor te abençoe!', ref:'Rt 2:4'},
    {who:'Rute', t:'Por que achei graça em teus olhos, para que faças caso de mim, sendo eu uma estrangeira?', ref:'Rt 2:10'},
    {who:'Boaz', t:'O Senhor galardoe o teu feito, e seja cumprido o teu galardão do Senhor, Deus de Israel, sob cujas asas te vieste abrigar.', ref:'Rt 2:12'},
    {game:'lacuna', w:'asas', ops:['portas','muros']},
    {nar:'Boaz mandou aos moços: Até entre as gavelas deixai-a colher, e não a envergonheis; e deixai cair alguns punhados para ela.', ref:'Rt 2:15-16'},
    {game:'texto', q:'Que ordem Boaz deu aos seus moços?', ops:['Deixar Rute colher entre as gavelas e deixar cair punhados para ela','Mandar Rute embora do campo','Cobrar dela uma parte da cevada'], ref:'Rt 2:15-16', tip:'Ele foi além do que a lei pedia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um dos nossos remidores', ref:'Rt 2:17-23', bg:'cevada', cue:'abraao', flags:{belem:true, gente:[{...NOEMI, x:150},{...RUTE, x:240}]},
   hot:[{n:'efa',x:290,y:280,label:'Quase um efa'}], beats:[
    {nar:'Rute apanhou espigas até à tarde e debulhou o que tinha apanhado; e foi quase um efa de cevada.', ref:'Rt 2:17'},
    {who:'Noemi', t:'Bendito seja ele do Senhor, que ainda não tem deixado a sua beneficência nem para com os vivos nem para com os mortos. Este homem é nosso parente chegado e um dentre os nossos remidores.', ref:'Rt 2:20'},
    {game:'lacuna', w:'remidores', ops:['vizinhos','senhores']},
    {nar:'Rute ficou com as moças de Boaz, para colher, até que a sega das cevadas e a sega do trigo se acabaram; e habitava com a sua sogra.', ref:'Rt 2:23'},
    {game:'quem', ops:['Rute','Boaz','Noemi','Os segadores'], ref:'Rt 2', done:'No campo, todos falam do Senhor: a fé de Israel aparece no dia a dia.', items:[
      {t:'Deixa-me ir ao campo, e apanharei espigas.', who:'Rute', ref:'Rt 2:2'},
      {t:'O Senhor te abençoe!', who:'Os segadores', ref:'Rt 2:4'},
      {t:'Sob cujas asas te vieste abrigar.', who:'Boaz', ref:'Rt 2:12'},
      {t:'Um dentre os nossos remidores.', who:'Noemi', ref:'Rt 2:20'}]},
    {game:'classificar', prompt:'Quem mostrou esta bondade (hesed)?', cats:['Rute','Boaz','O Senhor'], ref:'Rt 1–2', done:'O hesed de Deus aparece pelas mãos de gente comum.', items:[
      {t:'Ficou com a sogra viúva e foi trabalhar por ela', c:'Rute', ref:'Rt 2:2,18'},
      {t:'Deixou cair punhados para a estrangeira', c:'Boaz', ref:'Rt 2:16'},
      {t:'Visitou o seu povo, dando-lhe pão', c:'O Senhor', ref:'Rt 1:6'},
      {t:'Não deixou a sua beneficência com os vivos e os mortos', c:'O Senhor', ref:'Rt 2:20'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor, Deus de Israel, sob cujas asas te vieste abrigar', ref:'Rt 2:12'}
  ]}
 ],
 notes:{
  respigar:{tipo:'hist', t:'A lei das espigas', p:['A lei mandava não segar os cantos do campo nem voltar para apanhar as espigas caídas: seriam para o pobre e para o estrangeiro (Lv 19:9-10; Dt 24:19). Rute, pobre, viúva e estrangeira, tinha as três condições.','Matthew Henry nota a humildade de Rute: quando a providência a fez pobre, ela se abaixou ao seu lugar com alegria. E foi ela mesma quem propôs ir ao campo. A sega da cevada vinha em abril e maio, e depois a do trigo, até o Pentecostes.'], src:'Lv 19:9-10; 23:22; Dt 24:19-22; Rt 2:2-3,23; Matthew Henry, Comentário sobre Rute 2.'},
  hesed:{tipo:'teo', t:'Caiu-lhe em sorte', p:['O texto diz que caiu em sorte a Rute uma parte do campo de Boaz (Rt 2:3). Parece acaso, mas Noemi logo reconhece a mão de Deus: bendito seja ele do Senhor, que ainda não tem deixado a sua beneficência (Rt 2:20). Matthew Henry comenta que muitas grandes coisas acontecem por uma pequena volta, que nos parece casual, mas foi dirigida pela providência com propósito.','A palavra-chave de Rute é hesed: bondade leal, amor que cumpre a aliança (Rt 1:8; 2:20; 3:10). Hubbard mostra que Deus age escondido, por meio da fidelidade de pessoas comuns. Block, no comentário a Juízes e Rute, contrasta os dois livros: depois da escuridão de Juízes, Rute mostra que o reino de Deus é construído não pela força, mas pelo seu Espírito.'], src:'Rt 1:8; 2:3,20; 3:10; Zc 4:6; R. L. Hubbard Jr., The Book of Ruth (NICOT, 1988); D. I. Block, Judges, Ruth (NAC, 1999); Matthew Henry, Comentário sobre Rute 2.'},
  efa:{tipo:'hist', t:'Quase um efa', p:['Um efa de cevada era algo entre 13 e 20 litros, comida para vários dias. Rute colheu num dia o que muitos colhiam em vários, porque Boaz mandou deixar cair punhados para ela (Rt 2:16-17).','Os "remidores" (goel) eram os parentes próximos que tinham o direito e o dever de resgatar a terra e o nome da família (Lv 25:25). Quando Noemi ouviu o nome de Boaz, a esperança acendeu: este é um dos nossos remidores (Rt 2:20).'], src:'Lv 25:25; Rt 2:17-20; Ez 45:11.'}
 },
 endTitle:'Debaixo das asas', endText:'Rute foi ao campo apanhar espigas, e "caiu-lhe em sorte" o campo de Boaz, parente de Elimeleque. Boaz a abençoou em nome do Deus sob cujas asas ela veio se abrigar e mandou deixar cair punhados para ela. Noemi reconheceu a bondade do Senhor: aquele homem era um dos seus remidores.',
 events:[['Rute pede para apanhar espigas','Rt 2:2'],['O campo de Boaz','Rt 2:3'],['O Senhor seja convosco!','Rt 2:4'],['Sob as asas do Senhor','Rt 2:12'],['Quase um efa de cevada','Rt 2:17'],['Um dos nossos remidores','Rt 2:20']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Quantas vezes quis eu ajuntar os teus filhos, como a galinha ajunta os seus pintos debaixo das asas.','Mt 23:37'],['Sabemos que todas as coisas contribuem juntamente para o bem daqueles que amam a Deus.','Rm 8:28'],['De graça recebestes, de graça dai.','Mt 10:8']]},
 promessa:{t:'Deus abriga sob as suas asas quem nele se refugia', ref:'Rt 2:12; Sl 91:4'},
 versiculo:{v:'O Senhor, Deus de Israel, sob cujas asas te vieste abrigar', ref:'Rt 2:12'},
 conversa:['Como Rute chegou ao campo de Boaz? (Rt 2:3)','Que imagem Boaz usou para falar da fé de Rute? (Rt 2:12)','O que Noemi descobriu quando ouviu o nome de Boaz? (Rt 2:20)'],
 read:'Leiam Rute 2:1-20 e o Salmo 91:1-4. Perguntem: onde vemos a mão de Deus no que parecia acaso?',
 estudo:{
  leitura:'Rute 2; Levítico 19:9-10; 25:25; Salmo 91:1-4; Mateus 23:37; Romanos 8:28',
  interpretar:[
   {q:'O texto diz que "caiu-lhe em sorte" o campo de Boaz (Rt 2:3). O que o resto do capítulo mostra?',
    ops:['Que era a mão de Deus guiando escondida','Que foi pura sorte','Que Rute escolheu o campo pelo dinheiro'],
    com:'O narrador fala como quem vê de fora: parecia acaso. Mas Noemi reconhece: bendito seja ele do Senhor, que ainda não tem deixado a sua beneficência (Rt 2:20). Deus não aparece fazendo milagres em Rute. Ele age escondido, pelos passos comuns de pessoas fiéis.', refs:'Rt 2:3,20; Pv 16:9; Rm 8:28'},
   {q:'Por que Boaz é um exemplo de alguém que vive a lei de Deus?',
    com:'A lei mandava deixar as espigas caídas para o pobre e o estrangeiro (Lv 19:9-10). Boaz foi além: deixou Rute colher entre as gavelas e mandou deixar cair punhados de propósito (Rt 2:15-16). E saudava os trabalhadores em nome do Senhor (Rt 2:4). Matthew Henry diz: na bondade de Boaz para com Rute, notemos a bondade do Senhor Jesus Cristo para com os pobres pecadores.', refs:'Lv 19:9-10; Rt 2:4-16; Tg 2:15-17'},
   {q:'Boaz disse que Rute veio se abrigar sob as asas do Senhor (Rt 2:12). Quem usou essa mesma imagem para si mesmo?',
    ops:['Jesus, chorando sobre Jerusalém','Moisés, ao se despedir do povo de Israel','Davi, chorando sobre a morte de Saul'],
    com:'Quantas vezes quis eu ajuntar os teus filhos, como a galinha ajunta os seus pintos debaixo das asas (Mt 23:37). A imagem das asas fala de abrigo, cuidado e proteção (Sl 91:4). Rute se abrigou sob as asas do Deus de Israel, e Jesus é esse abrigo.', refs:'Rt 2:12; Sl 91:4; Mt 23:37'}
  ],
  comparar:{t:'sob as asas', passagens:[
    {ref:'Rt 2:12', t:'O Senhor, Deus de Israel, sob cujas asas te vieste abrigar.'},
    {ref:'Sl 91:4', t:'Ele te cobrirá com as suas penas, e debaixo das suas asas estarás seguro.'},
    {ref:'Mt 23:37', t:'Como a galinha ajunta os seus pintos debaixo das asas.'}],
   q:'O que essas passagens mostram?',
   com:'Rute se abrigou sob as asas do Senhor; o salmo promete segurança ali; e Jesus usa a mesma imagem para si mesmo. No capítulo 3, Rute pedirá a Boaz que estenda a sua "aba", a mesma palavra hebraica que "asa": Boaz será a resposta da oração que ele mesmo fez.'},
  cristo:'Rute chegou ao campo como estrangeira, sem direito a nada, e achou graça aos olhos de Boaz. Ele a abençoou, a protegeu e deixou cair punhados de propósito para ela. Cristo é o Senhor da colheita que nos dá mais do que merecemos: graça sobre graça (Jo 1:16). Ele é também as asas sob as quais o pecador encontra abrigo (Mt 23:37).',
  aplicar:['Lembre um "caiu-lhe em sorte" na sua vida, algo que parecia acaso e depois você viu que era Deus. Agradeça por isso.','Boaz deixou cair punhados de propósito. Para quem você pode "deixar cair punhados" esta semana?']
 }});

/* ===================== Rute 3: na eira ===================== */
CAPS.push({...ERA, id:'rute-eira', title:'Rute 3: na eira, estende a tua aba', ref:'Rt 3',
 scenes:[
  {place:'Não hei de buscar descanso para ti?', ref:'Rt 3:1-5', bg:'cevada', cue:'sonho', flags:{belem:true, gente:[{...NOEMI, x:150},{...RUTE, x:240}]},
   hot:[{n:'descanso',x:300,y:280,label:'Descanso'}], beats:[
    {who:'Noemi', t:'Minha filha, não hei de buscar descanso para ti, para que bem te vá?', ref:'Rt 3:1'},
    {game:'lacuna', w:'descanso', ops:['dinheiro','trabalho']},
    {nar:'Noemi lembrou que Boaz era parente e que naquela noite ele padejava a cevada na eira. Mandou Rute lavar-se, ungir-se, pôr os seus vestidos e descer à eira.', ref:'Rt 3:2-4'},
    {who:'Rute', t:'Tudo quanto me disseres farei.', ref:'Rt 3:5'},
    {game:'texto', q:'O que Noemi queria para Rute?', ops:['Descanso: um lar e a proteção de um marido','Que ela voltasse para Moabe','Que ela trabalhasse mais no campo'], ref:'Rt 3:1', tip:'É a mesma palavra de Rt 1:9.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Estende a tua aba', ref:'Rt 3:6-13', bg:'eira', cue:'alianca', flags:{noite:true, gente:[{...BOAZ, x:150},{...RUTE, x:250}]},
   hot:[{n:'aba',x:200,y:260,label:'A aba e a asa'}], beats:[
    {nar:'À meia-noite, Boaz estremeceu e voltou-se; e eis que uma mulher jazia aos seus pés.', ref:'Rt 3:8'},
    {who:'Rute', t:'Sou Rute, tua serva; estende, pois, tua aba sobre a tua serva, porque tu és o remidor.', ref:'Rt 3:9'},
    {game:'lacuna', w:'aba', ops:['mesa','tenda']},
    {who:'Boaz', t:'Bendita sejas tu do Senhor, minha filha; melhor fizeste esta tua última beneficência do que a primeira.', ref:'Rt 3:10'},
    {who:'Boaz', t:'Agora, pois, minha filha, não temas; tudo quanto disseste te farei, pois toda a cidade do meu povo sabe que és mulher virtuosa.', ref:'Rt 3:11'},
    {game:'texto', q:'Como toda a cidade conhecia Rute?', ops:['Como mulher virtuosa','Como estrangeira perigosa','Como mulher rica'], ref:'Rt 3:11', tip:'A mesma expressão de Provérbios 31:10.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Sossega, minha filha', ref:'Rt 3:12-18', bg:'cevada', cue:'abraao', flags:{belem:true, gente:[{...NOEMI, x:150},{...RUTE, x:240}]},
   hot:[{n:'outro-remidor',x:290,y:280,label:'Um remidor mais chegado'}], beats:[
    {who:'Boaz', t:'Agora, pois, é verdade que eu sou remidor; mas ainda outro remidor há mais chegado do que eu.', ref:'Rt 3:12'},
    {nar:'Boaz encheu a capa de Rute com seis medidas de cevada, para que ela não voltasse vazia para a sua sogra.', ref:'Rt 3:15-17'},
    {game:'lacuna', w:'vazia', ops:['triste','tarde']},
    {who:'Noemi', t:'Sossega, minha filha, até que saibas como irá o caso; porque aquele homem não descansará até que conclua hoje este negócio.', ref:'Rt 3:18'},
    {game:'quem', ops:['Noemi','Rute','Boaz'], ref:'Rt 3', done:'Noemi planeja, Rute obedece e pede, Boaz promete e cumpre. E a "vazia" de Rt 1:21 começa a se encher.', items:[
      {t:'Não hei de buscar descanso para ti?', who:'Noemi', ref:'Rt 3:1'},
      {t:'Estende tua aba sobre a tua serva.', who:'Rute', ref:'Rt 3:9'},
      {t:'Toda a cidade sabe que és mulher virtuosa.', who:'Boaz', ref:'Rt 3:11'},
      {t:'Aquele homem não descansará.', who:'Noemi', ref:'Rt 3:18'}]},
    {game:'ordem', prompt:'Ponha a noite na eira em ordem.', items:['Noemi busca descanso para Rute','Rute desce à eira','À meia-noite Boaz acorda','Estende a tua aba','Há outro remidor mais chegado','Seis medidas de cevada para Noemi'], ref:'Rt 3', done:'Rute fez tudo o que lhe cabia; agora era esperar o remidor agir.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Estende, pois, tua aba sobre a tua serva, porque tu és o remidor', ref:'Rt 3:9'}
  ]}
 ],
 notes:{
  descanso:{tipo:'teo', t:'Descanso', p:['Noemi tinha desejado às noras: o Senhor vos dê que acheis descanso cada uma em casa de seu marido (Rt 1:9). Agora ela mesma trabalha para isso (Rt 3:1). Matthew Henry comenta que o casamento deve ser um descanso, tanto quanto algo na terra pode ser.','O tema do descanso atravessa a Bíblia: a terra dada a Josué (Js 21:44), o descanso que ainda resta ao povo de Deus (Hb 4:9) e o convite de Jesus: vinde a mim... e eu vos aliviarei (Mt 11:28).'], src:'Rt 1:9; 3:1; Hb 4:9; Mt 11:28-29; Matthew Henry, Comentário sobre Rute 3.'},
  aba:{tipo:'teo', t:'A aba e a asa', p:['A palavra hebraica para "aba" (canaf) é a mesma usada para "asas" em Rute 2:12. Boaz tinha orado para que o Senhor recompensasse Rute, que veio se abrigar sob as asas dele. Agora Rute pede: estende a tua aba sobre mim. Boaz se torna a resposta da sua própria oração.','Estender a aba era um pedido de casamento e de proteção, como Deus diz a Israel em Ezequiel 16:8. Matthew Henry aplica: assim devemos, pela fé, ir a Jesus Cristo como nosso parente mais chegado, capaz de nos resgatar, e pedir que estenda a sua aba sobre nós.'], src:'Rt 2:12; 3:9; Ez 16:8; Mt 23:37; Matthew Henry, Comentário sobre Rute 3.'},
  'outro-remidor':{tipo:'teo', t:'Um remidor mais chegado', p:['Boaz podia ter passado na frente do outro parente, mas foi honesto: havia um remidor mais chegado, que tinha o direito antes dele (Rt 3:12-13). Ele resolveria tudo às claras, diante da cidade.','Matthew Henry escreve que Rute tinha feito tudo o que lhe cabia, e agora devia esperar com paciência o resultado. Noemi diz o mesmo: sossega, minha filha (Rt 3:18). A fé descansa quando o caso está nas mãos de um remidor que "não descansará até que conclua".'], src:'Rt 3:12-18; Sl 37:5-7; Is 30:15; Matthew Henry, Comentário sobre Rute 3.'}
 },
 endTitle:'Aquele homem não descansará', endText:'Noemi buscou descanso para Rute e a mandou à eira. À meia-noite, Rute pediu a Boaz: estende a tua aba sobre a tua serva, porque tu és o remidor. Boaz a chamou de mulher virtuosa e prometeu resolver o caso, mas havia outro remidor mais chegado. Noemi disse: sossega, minha filha.',
 events:[['Noemi busca descanso para Rute','Rt 3:1'],['Rute desce à eira','Rt 3:6'],['Estende a tua aba','Rt 3:9'],['Mulher virtuosa','Rt 3:11'],['Outro remidor mais chegado','Rt 3:12'],['Sossega, minha filha','Rt 3:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.','Mt 11:28'],['Lançando sobre ele toda a vossa ansiedade, porque ele tem cuidado de vós.','1Pe 5:7'],['Maridos, amai vossa mulher, como também Cristo amou a igreja e a si mesmo se entregou por ela.','Ef 5:25']]},
 promessa:{t:'O remidor não descansa até concluir a redenção', ref:'Rt 3:18; Jo 19:30'},
 versiculo:{v:'Estende, pois, tua aba sobre a tua serva, porque tu és o remidor', ref:'Rt 3:9'},
 conversa:['O que Noemi queria buscar para Rute? (Rt 3:1)','O que Rute pediu a Boaz na eira, e o que significava? (Rt 3:9)','Por que Boaz não resolveu tudo naquela noite? (Rt 3:12-13)'],
 read:'Leiam Rute 3:1-18 e Mateus 11:28-30. Perguntem: o que significa descansar porque o Remidor está cuidando do caso?',
 estudo:{
  leitura:'Rute 3; Rute 2:12; Ezequiel 16:8; Provérbios 31:10; Mateus 11:28-30; Efésios 5:25-27',
  interpretar:[
   {q:'Rute pediu: estende a tua aba sobre a tua serva (Rt 3:9). O que ela estava pedindo?',
    ops:['Casamento e proteção, que Boaz agisse como remidor','Comida e trabalho, que Boaz lhe desse uma parte do campo','Perdão e esmola, que Boaz esquecesse que ela era de Moabe'],
    com:'Estender a aba era sinal de casamento e proteção (Ez 16:8). Rute pediu porque tu és o remidor (Rt 3:9): ela apelou ao direito e ao dever de Boaz como parente. E a palavra "aba" é a mesma de "asas" em Rute 2:12. Boaz tinha falado das asas de Deus; agora ele mesmo é chamado a ser o abrigo dela.', refs:'Rt 2:12; 3:9; Ez 16:8'},
   {q:'Boaz chamou Rute de "mulher virtuosa" (Rt 3:11). Onde mais aparece essa expressão?',
    com:'Mulher virtuosa, quem a achará? (Pv 31:10). Na Bíblia hebraica, o livro de Rute vem logo depois de Provérbios, como se Rute fosse o exemplo vivo da mulher de Provérbios 31. E Boaz também é chamado de homem valente (Rt 2:1), com a mesma palavra: os dois são descritos com o mesmo valor.', refs:'Rt 2:1; 3:11; Pv 31:10-31'},
   {q:'Por que Noemi disse a Rute: sossega (Rt 3:18)?',
    ops:['Porque Boaz não descansaria até concluir o negócio','Porque a colheita já tinha acabado e era tempo de descansar','Porque Boaz já tinha decidido casar com outra mulher'],
    com:'Aquele homem não descansará até que conclua hoje este negócio (Rt 3:18). Rute fez a sua parte; o resto estava com o remidor. Cristo é o Remidor que não descansou até poder dizer na cruz: está consumado (Jo 19:30). Por isso o crente pode sossegar.', refs:'Rt 3:18; Jo 19:30; Hb 4:9-10'}
  ],
  comparar:{t:'estende a tua aba', passagens:[
    {ref:'Rt 3:9', t:'Estende, pois, tua aba sobre a tua serva, porque tu és o remidor.'},
    {ref:'Ez 16:8', t:'Estendi sobre ti a ourela do meu manto... e entrei em concerto contigo, e tu ficaste sendo minha.'},
    {ref:'Ef 5:25', t:'Cristo amou a igreja e a si mesmo se entregou por ela.'}],
   q:'O que essas passagens mostram?',
   com:'O gesto de Boaz com Rute é o gesto de Deus com o seu povo: cobrir, proteger, tomar para si em aliança. Em Cristo, o Noivo se entrega pela noiva. A igreja é a "Rute" que ele cobre com a sua graça.'},
  cristo:'Rute veio aos pés de Boaz pedindo que ele a cobrisse, porque ele era o remidor. Assim o pecador vem a Cristo, o nosso parente mais chegado, e pede: estende a tua aba sobre mim. E Cristo, como Boaz, não descansou até concluir a redenção (Jo 19:30). Ele nos chama de sua noiva (Ef 5:25-27) e nos dá descanso (Mt 11:28).',
  aplicar:['Escreva com suas palavras um pedido a Cristo como o de Rute: "estende a tua aba sobre mim".','Em que situação você precisa ouvir "sossega" porque o caso já está nas mãos de Deus?']
 }});

/* ===================== Rute 4: à porta ===================== */
CAPS.push({...ERA, id:'rute-porta', title:'Rute 4: à porta, o remidor e o rei', ref:'Rt 4',
 scenes:[
  {place:'À porta da cidade', ref:'Rt 4:1-8', bg:'cevada', cue:'sonho', flags:{porta:true, gente:[{...BOAZ, x:150},{id:'remidor',nm:'O outro remidor',r:'laE',x:260}]},
   hot:[{n:'sapato',x:290,y:270,label:'O sapato'}], beats:[
    {nar:'Boaz subiu à porta e assentou-se ali; e eis que o remidor de quem Boaz tinha falado ia passando. Boaz chamou dez homens dos anciãos da cidade.', ref:'Rt 4:1-2'},
    {who:'O remidor', t:'Eu a redimirei.', ref:'Rt 4:4'},
    {nar:'Boaz disse: no dia em que comprares a terra da mão de Noemi, também a tomarás da mão de Rute, a moabita, para suscitar o nome do falecido sobre a sua herdade.', ref:'Rt 4:5'},
    {who:'O remidor', t:'Para mim não a poderei redimir, para que não cause dano à minha herança; redime tu a minha remissão para ti.', ref:'Rt 4:6'},
    {game:'lacuna', w:'herança', ops:['família','cidade']},
    {nar:'Havia em Israel este costume para confirmar todo negócio: o homem descalçava o sapato e o dava ao seu próximo. E o remidor descalçou o sapato.', ref:'Rt 4:7-8'},
    {game:'texto', q:'Por que o outro remidor desistiu?', ops:['Para não causar dano à sua própria herança','Porque não tinha dinheiro nenhum','Porque Boaz o ameaçou'], ref:'Rt 4:6', tip:'Ele pensou primeiro no que perderia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Sois hoje testemunhas', ref:'Rt 4:9-12', bg:'cevada', cue:'alianca', flags:{porta:true, gente:[{...BOAZ, x:150},{id:'anciao',nm:'Ancião',k:'old',r:'laD',x:250}]},
   hot:[{n:'goel',x:200,y:250,label:'O remidor'}], beats:[
    {who:'Boaz', t:'Sois hoje testemunhas de que tomo da mão de Noemi tudo quanto foi de Elimeleque; e de que também tomo por mulher a Rute, a moabita, para suscitar o nome do falecido sobre a sua herdade.', ref:'Rt 4:9-10'},
    {who:'Os anciãos e o povo', t:'Somos testemunhas; o Senhor faça a esta mulher, que entra na tua casa, como a Raquel e como a Lia, que ambas edificaram a casa de Israel.', ref:'Rt 4:11'},
    {game:'lacuna', w:'testemunhas', ops:['juízes','servos']},
    {nar:'E seja a tua casa como a casa de Perez, que Tamar teve de Judá, da semente que o Senhor te der desta moça.', ref:'Rt 4:12'},
    {game:'texto', q:'Com que mulheres da história de Israel o povo comparou Rute?', ops:['Raquel e Lia, e lembrou também Tamar','Sara e Agar','Miriã e Débora'], ref:'Rt 4:11-12', tip:'As mães da casa de Israel.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Obede, pai de Jessé, pai de Davi', ref:'Rt 4:13-22', bg:'cevada', cue:'abraao', flags:{belem:true, feixes:true, gente:[{...NOEMI, x:150},{...RUTE, x:240}]},
   hot:[{n:'linhagem-davi',x:300,y:300,label:'De Rute a Davi'}], beats:[
    {nar:'Assim, tomou Boaz a Rute, e ela lhe foi por mulher; e o Senhor lhe deu conceição, e teve um filho.', ref:'Rt 4:13'},
    {who:'As mulheres', t:'Bendito seja o Senhor, que não deixou hoje de te dar remidor, e seja o seu nome afamado em Israel.', ref:'Rt 4:14'},
    {nar:'As mulheres disseram que a nora que a amava era melhor para Noemi do que sete filhos. Noemi tomou o menino no colo e foi a sua ama.', ref:'Rt 4:15-16'},
    {nar:'E as vizinhas lhe deram um nome, dizendo: A Noemi nasceu um filho. E chamaram o seu nome Obede. Este é o pai de Jessé, pai de Davi.', ref:'Rt 4:17'},
    {game:'lacuna', w:'Obede', ops:['Ismael','Abel']},
    {game:'ordem', prompt:'Ponha a família em ordem, de pai para filho.', items:['Perez','Boaz e Rute','Obede','Jessé','Davi'], ref:'Rt 4:18-22', done:'De Perez, filho de Judá, a Davi; e, de Davi, a Cristo, nascido em Belém.'},
    {game:'quem', ops:['O remidor','Boaz','Os anciãos e o povo','As mulheres'], ref:'Rt 4', done:'O remidor desiste, Boaz resgata, o povo abençoa e as mulheres louvam ao Senhor.', items:[
      {t:'Para mim não a poderei redimir.', who:'O remidor', ref:'Rt 4:6'},
      {t:'Sois hoje testemunhas.', who:'Boaz', ref:'Rt 4:9'},
      {t:'Como a Raquel e como a Lia.', who:'Os anciãos e o povo', ref:'Rt 4:11'},
      {t:'Não deixou hoje de te dar remidor.', who:'As mulheres', ref:'Rt 4:14'}]},
    {game:'map', map:'canaa', at:'moabe', to:'belem', route:['moabe'], note:'belem-rei', prompt:'O livro termina com Davi. Em que cidade ele nasceria, e depois o Filho de Davi?', tip:'Fica ao sul de Jerusalém, nos montes de Judá.', ok:'Belém: a cidade de Rute e Boaz, de Davi e de Jesus (Rt 4:11; 1Sm 16:1; Lc 2:4).', wrong:'Não é ali: procure a cidade de Boaz, nos montes de Judá.', ref:'Rt 4:11'},
    {explore:'Toque nos pontos para ler os registros.', minHot:1},
    {game:'versiculo', v:'Bendito seja o Senhor, que não deixou hoje de te dar remidor', ref:'Rt 4:14'}
  ]}
 ],
 notes:{
  sapato:{tipo:'hist', t:'O sapato', p:['Descalçar o sapato e entregá-lo era o modo de confirmar que se passava um direito a outro: quem pisava a terra era o seu dono (Rt 4:7; compare Dt 25:9; Js 1:3). O texto explica o costume porque, quando o livro foi escrito, ele já era antigo.','O outro remidor nem tem o nome registrado; o texto o chama de "fulano". Matthew Henry observa que Deus deu a Boaz a honra de entrar na linhagem do Messias, enquanto o parente que teve medo de diminuir a sua herança teve o nome, a família e a herança esquecidos.'], src:'Dt 25:5-10; Js 1:3; Rt 4:1-8; Matthew Henry, Comentário sobre Rute 4.'},
  goel:{tipo:'teo', t:'O remidor', p:['O remidor (goel) era o parente próximo que resgatava a terra e o nome de quem tinha perdido tudo (Lv 25:25). Ele precisava ser parente, ter com que pagar e querer resgatar. Boaz era as três coisas (Rt 3:12-13; 4:9-10).','Cristo é o nosso Remidor: tornou-se nosso parente, participando da carne e do sangue (Hb 2:14), pagou o preço com o seu sangue (1Pe 1:18-19) e quis nos resgatar. Jó já dizia: eu sei que o meu Redentor vive (Jó 19:25).','Robert Hubbard (The Book of Ruth, NICOT) mostra que o resgate em Rute nasce de algo maior que a lei: a bondade leal de Deus, o hesed. Boaz, o remidor humano, é o meio pelo qual o Senhor, o grande Parente do seu povo, cumpre os seus propósitos.'], src:'Lv 25:25-28; Rt 3:9-13; 4:1-10; Gl 4:4-5; 1Pe 1:18-19; R. L. Hubbard Jr., The Book of Ruth (NICOT, 1988).'},
  'linhagem-davi':{tipo:'teo', t:'De Rute a Davi', p:['Toque em cada nome da figura: Rute, Boaz, Obede, Jessé e Davi.','O livro de Rute termina com uma genealogia que leva a Davi (Rt 4:17-22). Daniel Block deu ao seu segundo comentário sobre Rute (ZECOT, 2015) o título "O Rei está vindo", porque é para isso que o livro aponta. Uma história de luto numa família de Belém prepara o rei de Israel e, por ele, o Filho de Davi que nasceria na mesma cidade (Mt 1:1,5-6; Lc 2:11).'], src:'Rt 4:13-22; Mt 1:1-6; Lc 2:4-11; D. I. Block, Ruth: The King is Coming (ZECOT, 2015).'},
  'belem-rei':{tipo:'hist', t:'Belém, cidade do rei', p:['O povo abençoou Boaz: faze-te poderoso em Efrata e faze-te nome afamado em Belém (Rt 4:11). Efrata era o nome antigo da região de Belém.','Miquéias profetizou: e tu, Belém Efrata... de ti me sairá o que será Senhor em Israel (Mq 5:2). Ali Samuel ungiu Davi, o bisneto de Rute (1Sm 16:1,13), e ali nasceu Jesus (Lc 2:4-7).'], src:'Rt 4:11; Mq 5:2; 1Sm 16:1-13; Mt 2:5-6; Lc 2:4-7.'}
 },
 endTitle:'O Senhor não deixou de dar remidor', endText:'À porta de Belém, o parente mais chegado desistiu para não prejudicar a sua herança. Boaz resgatou tudo o que era de Elimeleque e tomou Rute por mulher, diante de testemunhas. Nasceu Obede, e as mulheres louvaram ao Senhor, que não deixou Noemi sem remidor. Obede foi o pai de Jessé, pai de Davi.',
 events:[['Boaz sobe à porta','Rt 4:1'],['O outro remidor desiste','Rt 4:6'],['O sapato entregue','Rt 4:8'],['Sois hoje testemunhas','Rt 4:9'],['Nasce Obede','Rt 4:13,17'],['Obede, pai de Jessé, pai de Davi','Rt 4:17']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Salmom gerou, de Raabe, a Boaz; e Boaz gerou, de Rute, a Obede; e Obede gerou a Jessé; e Jessé gerou ao rei Davi.','Mt 1:5-6'],['Fostes resgatados... com o precioso sangue de Cristo.','1Pe 1:18-19'],['Na cidade de Davi vos nasceu hoje o Salvador, que é Cristo, o Senhor.','Lc 2:11']]},
 promessa:{t:'Deus dá um Remidor e, de Belém, o Rei', ref:'Rt 4:14-17; Mq 5:2'},
 versiculo:{v:'Bendito seja o Senhor, que não deixou hoje de te dar remidor', ref:'Rt 4:14'},
 conversa:['Por que o outro remidor desistiu de resgatar? (Rt 4:6)','O que as mulheres disseram a Noemi quando nasceu Obede? (Rt 4:14-15)','Como o livro de Rute termina, e por que isso importa? (Rt 4:17-22)'],
 read:'Leiam Rute 4:1-22 e depois Mateus 1:1-6. Perguntem: como Deus usou uma moabita e um remidor de Belém na história de Jesus?',
 estudo:{
  leitura:'Rute 4; Levítico 25:23-28; Deuteronômio 25:5-10; Miquéias 5:2; Mateus 1:1-6; 1 Pedro 1:18-19',
  interpretar:[
   {q:'O outro remidor disse: para mim não a poderei redimir, para que não cause dano à minha herança (Rt 4:6). O que isso mostra?',
    ops:['Que ele pôs o próprio interesse acima do resgate da família','Que ele era pobre demais e não tinha como pagar nem uma parte daquele campo','Que a lei proibia o resgate quando a viúva era de um povo estrangeiro'],
    com:'Ele queria a terra, mas não a viúva moabita e o nome do falecido. Resgatar custava caro. O nome dele nem ficou registrado. Matthew Henry aplica: muitos rejeitam a salvação de Cristo com medo de estragar a sua herança.', refs:'Rt 4:3-8; Mc 8:35-36; Fp 3:7-8'},
   {q:'Em que Boaz é uma figura de Cristo?',
    com:'O remidor precisava ser parente, poder pagar e querer resgatar. Boaz era parente, tinha recursos e quis resgatar a herança e Rute, mesmo com custo (Rt 4:9-10). Cristo se fez nosso parente na carne (Hb 2:14) e pagou o preço com o seu sangue (1Pe 1:18-19). E quis nos salvar: amou a igreja e se entregou por ela (Ef 5:25).', refs:'Rt 3:12-13; 4:9-10; Hb 2:14-17; 1Pe 1:18-19'},
   {q:'Como termina o livro de Rute?',
    ops:['Com a genealogia que leva a Davi','Com a volta de Rute para Moabe','Com a morte de Boaz na guerra'],
    com:'Obede gerou a Jessé, e Jessé gerou a Davi (Rt 4:22). Uma história escondida, nos dias dos juízes, preparava o rei de Israel. E de Davi viria, em Belém, o Rei maior (Mt 1:1; Lc 2:11). Matthew Henry diz que Rute, sendo antepassada de Cristo, serviu à felicidade de todos os que serão salvos por ele, também dos gentios.', refs:'Rt 4:17-22; Mt 1:1-6; Lc 2:11'}
  ],
  comparar:{t:'o remidor', passagens:[
    {ref:'Rt 4:14', t:'Bendito seja o Senhor, que não deixou hoje de te dar remidor.'},
    {ref:'Jó 19:25', t:'Eu sei que o meu Redentor vive.'},
    {ref:'Gl 4:4-5', t:'Deus enviou seu Filho, nascido de mulher... para remir os que estavam debaixo da lei.'}],
   q:'O que essas passagens mostram?',
   com:'O remidor de Noemi era Boaz; Jó esperava um Redentor vivo; e na plenitude dos tempos Deus enviou o seu Filho para nos remir. É o mesmo fio, de Belém à cruz: Deus não deixa o seu povo sem Remidor.'},
  cristo:'Boaz, o remidor de Belém, resgatou Rute e a herança da família quando o outro parente desistiu por causa do custo. Cristo é o nosso Remidor: fez-se nosso parente e pagou o preço com o seu sangue, sem desistir (1Pe 1:18-19; Hb 12:2). Ele nos tomou para si (Ef 5:25). E o livro termina apontando para Davi, o rei de Belém: dessa família, na mesma cidade, nasceria o Salvador, que é Cristo, o Senhor (Lc 2:11).',
  aplicar:['O outro remidor desistiu para não perder a sua herança. Há algo que você tem medo de perder se seguir a Cristo de verdade?','Noemi, que voltou vazia, termina com um neto no colo. Que "vazio" na sua vida você pode entregar a Deus, confiando que ele enche?']
 }});

})();
