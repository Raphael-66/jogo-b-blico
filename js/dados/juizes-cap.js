/* Juízes capítulo por capítulo, lote 1: Jz 1 – 6:24. */
window.CAPS = window.CAPS || [];
(function(){
const DEB = {id:'debora', nm:'Débora', k:'woman', r:'laB'}, BAR = {id:'baraque', nm:'Baraque', r:'laC'};
const GID = {id:'gideao', nm:'Gideão', r:'laC'}, JAEL = {id:'jael', nm:'Jael', k:'woman', r:'laE'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:120},{id:'povo',nm:'Israelita',r:'laA',x:200},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:270}];
const ERA = {era:'terra', eraName:'A terra e os juízes'};

/* ===================== Jz 1 ===================== */
CAPS.push({...ERA, id:'jz-01', title:'Juízes 1: a conquista incompleta', ref:'Jz 1',
 scenes:[
  {place:'Quem subirá primeiro?', ref:'Jz 1:1-7', bg:'hebrom', cue:'abraao', flags:{gente:[...POVO.slice(0,2),{id:'adonibezeque',nm:'Adoni-Bezeque',k:'old',r:'laD',x:290}]},
   hot:[{n:'juda',x:300,y:240,label:'Setenta reis'}], beats:[
    {nar:'Depois da morte de Josué, os filhos de Israel perguntaram ao Senhor: quem dentre nós primeiro subirá aos cananeus? E disse o Senhor: Judá subirá; eis que esta terra tenho dado na sua mão.', ref:'Jz 1:1-2'},
    {game:'lacuna', w:'Judá', ops:['Dã','Rúben']},
    {who:'Adoni-Bezeque', t:'Setenta reis, com os dedos polegares das mãos e dos pés cortados, apanhavam as migalhas debaixo da minha mesa; assim como eu fiz, assim Deus me pagou.', ref:'Jz 1:7'},
    {game:'texto', q:'O que Adoni-Bezeque reconheceu?', ops:['Que Deus lhe pagou conforme o que ele fez','Que Judá era cruel','Que os deuses de Canaã o abandonaram'], ref:'Jz 1:7', tip:'Assim como eu fiz, assim Deus me pagou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Carros de ferro', ref:'Jz 1:8-20', bg:'tabor', cue:'sonho', flags:{carros:true, gente:[{id:'calebe',nm:'Calebe',k:'old',r:'laD',x:130},{id:'acsa',nm:'Acsa',k:'woman',r:'laC',x:190}]},
   hot:[{n:'ferro',x:300,y:240,label:'Não expeliu os do vale'}], beats:[
    {nar:'E foi o Senhor com Judá, e despovoou as montanhas; porém não expeliu os moradores do vale, porquanto tinham carros de ferro.', ref:'Jz 1:19'},
    {game:'lacuna', w:'ferro', ops:['ouro','bronze']},
    {nar:'Calebe recebeu Hebrom, como Moisés dissera, e expeliu dali os três filhos de Enaque; e Acsa recebeu as fontes de cima e as de baixo.', ref:'Jz 1:12-15,20'},
    {game:'texto', q:'O Senhor estava com Judá, mas o que faltou?', ops:['Expulsar os do vale, por medo dos carros','Ganhar as montanhas','Tomar Hebrom'], ref:'Jz 1:19', tip:'Deus estava com eles; o problema não era a força dos carros.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não os expeliu de todo', ref:'Jz 1:21-36', bg:'campina', cue:'luto', flags:{gente:POVO},
   hot:[{n:'tributo',x:300,y:240,label:'Tributários, mas não expulsos'}], beats:[
    {nar:'E sucedeu que, quando Israel cobrou mais forças, fez dos cananeus tributários, porém não os expeliu de todo.', ref:'Jz 1:28'},
    {game:'lacuna', w:'tributários', ops:['escravos','soldados']},
    {game:'classificar', prompt:'Quem não expulsou quem?', cats:['Ficaram os cananeus','Ficaram os jebuseus'], ref:'Jz 1:21-33', done:'Tribo após tribo, a lista termina igual: "não expeliu". A desobediência começou pequena e se espalhou.', items:[
      {t:'Benjamim, em Jerusalém', c:'Ficaram os jebuseus', ref:'Jz 1:21'},
      {t:'Manassés, em Bete-Seã', c:'Ficaram os cananeus', ref:'Jz 1:27'},
      {t:'Efraim, em Gezer', c:'Ficaram os cananeus', ref:'Jz 1:29'},
      {t:'Aser, em Aco', c:'Ficaram os cananeus', ref:'Jz 1:31-32'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E foi o Senhor com Judá, e despovoou as montanhas', ref:'Jz 1:19'}
  ]}
 ],
 notes:{
  juda:{tipo:'hist', t:'Setenta reis', p:['Depois de Josué, não houve um novo líder único: Israel perguntou ao Senhor, e Deus escolheu Judá para ir primeiro (Jz 1:1-2). Judá chamou Simeão, cuja herança ficava dentro da sua (Jz 1:3).','Adoni-Bezeque mutilava os reis vencidos, para que nunca mais segurassem uma espada nem corressem. Ao receber o mesmo, reconheceu a justiça de Deus (Jz 1:6-7). Henry observa que Deus dá a tarefa conforme a força que ele mesmo deu.'], src:'Jz 1:1-7; Gl 6:7; Matthew Henry, Comentário sobre Juízes 1.'},
  ferro:{tipo:'teo', t:'Não expeliu os do vale', p:['O texto diz ao mesmo tempo que o Senhor estava com Judá e que Judá não expulsou os do vale por causa dos carros de ferro (Jz 1:19). Josué já tinha prometido: expelirás os cananeus, ainda que tenham carros de ferro (Js 17:18).','O problema não era a força do inimigo, e sim a fé que recuou diante dela. A Idade do Ferro começava, e o ferro ainda era raro e caro em Israel (1Sm 13:19-22).'], src:'Js 17:16-18; Jz 1:8-20; 4:3; 1Sm 13:19-22.'},
  tributo:{tipo:'teo', t:'Tributários, mas não expulsos', p:['O capítulo é uma lista de fracassos: Benjamim, Manassés, Efraim, Zebulom, Aser, Naftali e Dã não expulsaram os moradores (Jz 1:21-36). Quando ficaram fortes, preferiram cobrar tributo (Jz 1:28).','Deus mandara não fazer aliança nem conviver com os ídolos (Dt 7:1-5). Era o lucro em vez da obediência, e a convivência viraria laço (Jz 2:3). Henry nota que os que não molestavam ninguém também não eram molestados: a acomodação parecia paz.'], src:'Dt 7:1-5; Jz 1:21-36; 2:1-3; Matthew Henry, Comentário sobre Juízes 1.'}
 },
 endTitle:'Não os expeliu de todo', endText:'Depois da morte de Josué, Israel perguntou ao Senhor quem subiria primeiro, e Deus escolheu Judá. Adoni-Bezeque foi vencido e reconheceu: assim como eu fiz, Deus me pagou. O Senhor estava com Judá, mas Judá não expulsou os do vale por causa dos carros de ferro. E, tribo após tribo, a lista se repete: não expeliram os cananeus; quando ficaram fortes, preferiram cobrar tributo.',
 events:[['Quem subirá primeiro?','Jz 1:1'],['Judá subirá','Jz 1:2'],['Assim Deus me pagou','Jz 1:7'],['Calebe e Acsa','Jz 1:12-15'],['Carros de ferro','Jz 1:19'],['Não os expeliu de todo','Jz 1:28']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não erreis: Deus não se deixa escarnecer; porque tudo o que o homem semear, isso também ceifará.','Gl 6:7'],['Mortificai, pois, os vossos membros que estão sobre a terra.','Cl 3:5'],['Posso todas as coisas naquele que me fortalece.','Fp 4:13']]},
 promessa:{t:'O Senhor vai com quem sobe em obediência', ref:'Jz 1:2,19'},
 versiculo:{v:'E foi o Senhor com Judá, e despovoou as montanhas', ref:'Jz 1:19'},
 conversa:['Quem Deus mandou subir primeiro? (Jz 1:2)','Por que Judá não expulsou os do vale? (Jz 1:19)','O que Israel fez quando ficou forte? (Jz 1:28)'],
 read:'Leiam Juízes 1:19-36 e Colossenses 3:5. Perguntem: que "cananeu" eu deixei morando comigo porque parecia inofensivo?',
 estudo:{
  leitura:'Deuteronômio 7:1-5; Josué 17:16-18; Juízes 1; Gálatas 6:7; Colossenses 3:1-10',
  interpretar:[
   {q:'Por que Judá falhou nos vales, se o Senhor estava com ele?',
    ops:['Recuou com medo dos carros, em vez de confiar na promessa','Recuou por falta de comida, em vez de voltar para buscar mais','Foi traído por Simeão, em vez de receber a ajuda prometida'],
    com:'Foi o Senhor com Judá (Jz 1:19), e Josué tinha dito que os carros de ferro não impediriam (Js 17:18). Faltou fé, não poder.', refs:'Js 17:18; Jz 1:19'},
   {q:'O que a frase de Adoni-Bezeque ensina?',
    com:'Que Deus julga com justiça e o pecado volta sobre quem o pratica: assim como eu fiz, assim Deus me pagou (Jz 1:7).', refs:'Jz 1:7; Gl 6:7'},
   {q:'Qual era o perigo de fazer os cananeus pagar tributo?',
    ops:['Conviver com eles levaria Israel aos seus deuses','Pagar tributo deixaria os cananeus mais ricos que Israel','Os cananeus fugiriam e a terra ficaria vazia'],
    com:'Serão por laço, e os seus deuses vos serão por laço (Jz 2:3). O que parecia vantagem virou armadilha.', refs:'Dt 7:2-4; Jz 1:28; 2:3'}
  ],
  comparar:{t:'obediência pela metade', passagens:[
    {ref:'Jz 1:28', t:'Fez dos cananeus tributários, porém não os expeliu de todo.'},
    {ref:'1Sm 15:22', t:'Obedecer é melhor do que o sacrificar.'},
    {ref:'Cl 3:5', t:'Mortificai, pois, os vossos membros que estão sobre a terra.'}],
   q:'O que essas passagens mostram?',
   com:'Deus não pede obediência parcial. O pecado tolerado não fica quieto: cresce.'},
  cristo:'Israel não expulsou os inimigos de todo, e eles voltaram como laço. Cristo não deixou nenhum inimigo de pé: venceu o pecado, a morte e o diabo na cruz (Cl 2:15). Nele temos força para mortificar o que restou, não por tributo nem por acordo, mas pelo Espírito (Rm 8:13).',
  aplicar:['Que pecado você tem "cobrado tributo" em vez de abandonar?','Peça a Deus coragem para enfrentar o "carro de ferro" que tem evitado.']
 }});

/* ===================== Jz 2 ===================== */
CAPS.push({...ERA, id:'jz-02', title:'Juízes 2: Boquim e a geração que não conhecia o Senhor', ref:'Jz 2',
 scenes:[
  {place:'Boquim: o lugar do choro', ref:'Jz 2:1-5', bg:'betel', cue:'luto', flags:{gente:POVO},
   hot:[{n:'boquim',x:300,y:240,label:'Por que fizestes isso?'}], beats:[
    {who:'O Anjo do Senhor', t:'Do Egito vos fiz subir e disse: nunca invalidarei o meu concerto convosco. E vós não fareis concerto com os moradores desta terra; mas vós não obedecestes à minha voz. Por que fizestes isso?', ref:'Jz 2:1-2'},
    {game:'lacuna', w:'concerto', ops:['caminho','altar']},
    {nar:'E sucedeu que, falando o Anjo do Senhor estas palavras, o povo levantou a sua voz e chorou. Por isso, chamaram o nome daquele lugar Boquim; e sacrificaram ali ao Senhor.', ref:'Jz 2:4-5'},
    {game:'texto', q:'O que quer dizer Boquim?', ops:['Os que choram','Os vitoriosos','A casa de Deus'], ref:'Jz 2:5', tip:'O povo chorou ali.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Outra geração', ref:'Jz 2:6-10', bg:'siquem', cue:'luto', flags:{gente:[{id:'povo',nm:'Jovem',r:'laA',x:170},{id:'povo',nm:'Jovem',k:'woman',r:'laE',x:240}]},
   hot:[{n:'geracao',x:300,y:240,label:'Não conhecia o Senhor'}], beats:[
    {nar:'E serviu o povo ao Senhor todos os dias de Josué e todos os dias dos anciãos que ainda viveram muitos dias depois de Josué.', ref:'Jz 2:7'},
    {nar:'E foi também congregada toda aquela geração a seus pais, e outra geração após ela se levantou, que não conhecia o Senhor, nem tampouco a obra que fizera a Israel.', ref:'Jz 2:10'},
    {game:'lacuna', w:'geração', ops:['cidade','tribo']},
    {game:'texto', q:'O que faltou à nova geração?', ops:['Conhecer o Senhor e a obra que ele fizera','Terra para morar','Força para a guerra'], ref:'Jz 2:10', tip:'A fé não passou adiante.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O ciclo', ref:'Jz 2:11-23', bg:'campina', cue:'sonho', flags:{gente:POVO},
   hot:[{n:'ciclo',x:300,y:240,label:'Levantou o Senhor juízes'}], beats:[
    {nar:'Então, fizeram os filhos de Israel o que era mau aos olhos do Senhor; e serviram aos baalins. E levantou o Senhor juízes, que os livraram da mão dos que os despojaram.', ref:'Jz 2:11,16'},
    {game:'lacuna', w:'juízes', ops:['reis','sacerdotes']},
    {game:'ordem', prompt:'Ponha o ciclo dos juízes em ordem.', items:['Israel serve aos baalins','O Senhor os entrega aos inimigos','O povo geme na angústia','O Senhor levanta um juiz','O juiz livra o povo','Morto o juiz, eles se corrompem mais'], ref:'Jz 2:11-19', done:'Pecado, opressão, clamor, livramento. E a cada volta o povo descia mais fundo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E levantou o Senhor juízes, que os livraram da mão dos que os despojaram', ref:'Jz 2:16'}
  ]}
 ],
 notes:{
  boquim:{tipo:'teo', t:'Por que fizestes isso?', p:['O Anjo do Senhor subiu de Gilgal, o primeiro acampamento na terra, até Boquim. Ele fala na primeira pessoa como o próprio Deus: eu vos fiz subir, nunca invalidarei o meu concerto (Jz 2:1). Muitos entendem que é uma aparição do Filho antes da encarnação.','Deus permaneceu fiel; Israel quebrou a sua parte. O povo chorou e sacrificou, mas não há sinal de que tenha expulsado os ídolos. Henry diz que é de admirar que pecadores consigam ler a Bíblia de olhos secos.'], src:'Gn 16:7-13; Êx 23:20-23; Jz 2:1-5; Matthew Henry, Comentário sobre Juízes 2.'},
  geracao:{tipo:'teo', t:'Não conhecia o Senhor', p:['A geração de Josué serviu ao Senhor, porque tinha visto as suas obras (Jz 2:7). A seguinte não conhecia o Senhor nem a obra que ele fizera (Jz 2:10).','Deus tinha mandado contar aos filhos (Dt 6:6-7; Js 4:6-7). Uma só geração sem ensinar bastou para a fé quase sumir. Conhecer aqui é mais que saber fatos: é relação com Deus.'], src:'Dt 6:6-9; Js 4:6-7; 24:31; Jz 2:6-10; Sl 78:4-8.'},
  ciclo:{tipo:'teo', t:'Levantou o Senhor juízes', p:['Jz 2:11-19 resume o livro: o povo serve aos baalins, Deus o entrega aos inimigos, o povo geme, Deus levanta um juiz, há livramento; morto o juiz, eles se corrompem mais do que os pais.','Os juízes eram libertadores, não só magistrados. O Senhor se compadecia do gemido deles (Jz 2:18). A graça vinha antes de qualquer arrependimento completo. Henry exorta a declarar guerra a todo pecado e seguir a santidade todos os dias.'], src:'Jz 2:11-23; Ne 9:27-28; Sl 106:34-45; Matthew Henry, Comentário sobre Juízes 2.'}
 },
 endTitle:'Outra geração', endText:'O Anjo do Senhor subiu a Boquim e disse: eu nunca quebrarei a minha aliança, mas vós não obedecestes; por que fizestes isso? O povo chorou. Enquanto viveram Josué e os anciãos, o povo serviu ao Senhor. Mas levantou-se outra geração, que não conhecia o Senhor nem a sua obra. Começou o ciclo: pecado, opressão, clamor, um juiz que livra, e depois uma queda ainda maior.',
 events:[['O Anjo sobe a Boquim','Jz 2:1'],['Por que fizestes isso?','Jz 2:2'],['O povo chora','Jz 2:4'],['Morre Josué','Jz 2:8'],['Outra geração','Jz 2:10'],['O Senhor levanta juízes','Jz 2:16']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Criai-os na doutrina e admoestação do Senhor.','Ef 6:4'],['Desde a tua meninice sabes as sagradas letras.','2Tm 3:15'],['Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar.','1Jo 1:9']]},
 promessa:{t:'Deus nunca quebra a sua aliança', ref:'Jz 2:1'},
 versiculo:{v:'E levantou o Senhor juízes, que os livraram da mão dos que os despojaram', ref:'Jz 2:16'},
 conversa:['O que o Anjo perguntou em Boquim? (Jz 2:2)','O que faltou à nova geração? (Jz 2:10)','Como é o ciclo dos juízes? (Jz 2:11-19)'],
 read:'Leiam Juízes 2:7-12 e Salmo 78:4-7. Perguntem em família: o que Deus fez por nós que precisamos contar aos filhos?',
 estudo:{
  leitura:'Deuteronômio 6:4-9; Juízes 2; Salmo 78:1-8; Efésios 6:4; 2 Timóteo 1:5; 3:14-15',
  interpretar:[
   {q:'Por que a nova geração não conhecia o Senhor?',
    ops:['Porque a fé e as obras de Deus não foram contadas aos filhos','Porque Deus tinha se escondido de propósito dos mais jovens de Israel','Porque os livros da lei foram perdidos na travessia do rio Jordão'],
    com:'Deus mandara ensinar os filhos em casa e no caminho (Dt 6:7). Uma geração calada gerou outra que não conhecia (Jz 2:10).', refs:'Dt 6:6-9; Jz 2:10; Sl 78:4-6'},
   {q:'O choro de Boquim foi arrependimento verdadeiro?',
    com:'Houve choro e sacrifício (Jz 2:4-5), mas logo depois serviram aos baalins (Jz 2:11). Tristeza não basta: é preciso mudar de caminho (2Co 7:10).', refs:'Jz 2:4-5,11; 2Co 7:10'},
   {q:'O que o ciclo mostra sobre Deus?',
    ops:['Que ele é fiel e se compadece, mesmo de um povo infiel','Que ele se cansa depressa e abandona o povo depois do primeiro erro','Que ele só ajuda quando o povo promete nunca mais pecar'],
    com:'O Senhor se arrependia pelo seu gemido (Jz 2:18). Ele castiga, mas não abandona.', refs:'Jz 2:14-18; Ne 9:27-28'}
  ],
  comparar:{t:'contar às gerações', passagens:[
    {ref:'Jz 2:10', t:'Outra geração... que não conhecia o Senhor.'},
    {ref:'Sl 78:4', t:'Contando à geração futura os louvores do Senhor.'},
    {ref:'2Tm 1:5', t:'A fé não fingida que em ti há, a qual habitou primeiro em tua avó Loide.'}],
   q:'O que essas passagens mostram?',
   com:'A fé passa de geração em geração quando é vivida e contada em casa.'},
  cristo:'Israel precisava de um juiz depois do outro, porque cada um morria e o povo caía de novo. Jesus é o Libertador que não morre mais: vive sempre para interceder por nós (Hb 7:25). Ele não só livra do inimigo de fora, mas muda o coração de dentro, quebrando o ciclo (Ez 36:26-27).',
  aplicar:['Conte hoje a um filho, neto ou amigo mais novo uma obra que Deus fez na sua vida.','Que ciclo de pecado você precisa entregar a Cristo de uma vez?']
 }});

/* ===================== Jz 3:1-6 ===================== */
CAPS.push({...ERA, id:'jz-03', title:'Juízes 3:1-6: as nações que ficaram para provar Israel', ref:'Jz 3:1-6',
 scenes:[
  {place:'As nações que ficaram', ref:'Jz 3:1-3', bg:'campina', cue:'sonho', flags:{gente:POVO.slice(0,2)},
   hot:[{n:'nacoes',x:300,y:240,label:'Para provar Israel'}], beats:[
    {nar:'Estas, pois, são as nações que o Senhor deixou ficar, para por elas provar a Israel, a saber, a todos os que não sabiam de todas as guerras de Canaã.', ref:'Jz 3:1'},
    {game:'lacuna', w:'provar', ops:['punir','enriquecer']},
    {nar:'Os cinco príncipes dos filisteus, e todos os cananeus, e sidônios, e heveus que habitavam nas montanhas do Líbano.', ref:'Jz 3:3'},
    {game:'texto', q:'Por que Deus deixou essas nações?', ops:['Para provar Israel e ensinar a nova geração a guerrear','Porque não podia expulsá-las','Para enriquecer Israel'], ref:'Jz 3:1-2', tip:'Uma prova, não um descuido.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Para ensinar a guerra', ref:'Jz 3:2-4', bg:'tabor', cue:'alianca', flags:{gente:[{id:'povo',nm:'Jovem',r:'laA',x:160},{id:'povo',nm:'Jovem',r:'laC',x:230}]},
   hot:[{n:'guerra',x:300,y:240,label:'Se dariam ouvidos'}], beats:[
    {nar:'Tão somente para que as gerações dos filhos de Israel delas soubessem, para lhes ensinar a guerra; e para saber se dariam ouvidos aos mandamentos do Senhor.', ref:'Jz 3:2,4'},
    {game:'lacuna', w:'ouvidos', ops:['armas','muros']},
    {game:'texto', q:'O que Deus queria saber pela prova?', ops:['Se Israel obedeceria aos seus mandamentos','Quantos soldados havia','Se os filisteus eram fortes'], ref:'Jz 3:4', tip:'A prova era do coração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Serviram a seus deuses', ref:'Jz 3:5-6', bg:'siquem', cue:'luto', flags:{gente:POVO},
   hot:[{n:'mistura',x:300,y:240,label:'Casamentos e ídolos'}], beats:[
    {nar:'Habitando, pois, os filhos de Israel no meio dos cananeus, tomaram de suas filhas para si por mulheres e deram as suas filhas aos filhos deles; e serviram a seus deuses.', ref:'Jz 3:5-6'},
    {game:'lacuna', w:'deuses', ops:['reis','campos']},
    {game:'ordem', prompt:'Ponha os passos da queda em ordem.', items:['Não expulsaram os cananeus','Habitaram no meio deles','Fizeram casamentos com eles','Serviram aos seus deuses'], ref:'Jz 1:28; 3:5-6', done:'Primeiro conviver, depois casar, por fim adorar. A queda começa devagar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Para saber se dariam ouvidos aos mandamentos do Senhor', ref:'Jz 3:4'}
  ]}
 ],
 notes:{
  nacoes:{tipo:'hist', t:'Para provar Israel', p:['Restavam os cinco príncipes dos filisteus (Gaza, Asdode, Ascalom, Gate e Ecrom), os cananeus, os sidônios na costa e os heveus no Líbano (Jz 3:3; Js 13:2-6).','Os filisteus, chegados do mar Egeu por volta de 1175 a.C. entre os "povos do mar", seriam o grande inimigo de Sansão a Davi. O que Israel não expulsou, Deus usou para provar o seu povo (Jz 2:21-23).'], src:'Js 13:2-6; Jz 2:20-23; 3:1-3; Am 9:7.'},
  guerra:{tipo:'teo', t:'Se dariam ouvidos', p:['A nova geração não tinha visto as guerras de Canaã (Jz 3:1-2). Deus as deixou para ensinar a lutar, mas sobretudo para provar se o povo obedeceria (Jz 3:4; Dt 8:2).','Henry aplica aos cristãos: vivemos neste mundo, mas não somos dele, e nos é proibido conformar-nos com ele. A prova mostra a diferença entre o seguidor de Cristo e quem só professa.'], src:'Dt 8:2; Jz 3:1-4; Jo 17:15-16; Rm 12:2; Matthew Henry, Comentário sobre Juízes 3.'},
  mistura:{tipo:'teo', t:'Casamentos e ídolos', p:['Deus proibira casar com os povos de Canaã, porque desviariam os filhos para outros deuses (Dt 7:3-4). Israel fez exatamente isso e serviu aos deuses deles (Jz 3:5-6).','O mesmo laço derrubaria Sansão e Salomão (Jz 14:1-3; 1Rs 11:1-4). Logo em seguida, o livro conta o primeiro juiz, Otniel, que veio de um casamento fiel (Jz 1:13; 3:9).'], src:'Dt 7:3-4; Jz 3:5-6; 1Rs 11:1-4; 2Co 6:14.'}
 },
 endTitle:'Para provar Israel', endText:'Deus deixou na terra os filisteus, os cananeus, os sidônios e os heveus. Não foi descuido: era para ensinar a guerra à nova geração e, sobretudo, para provar se Israel daria ouvidos aos mandamentos do Senhor. Mas Israel habitou no meio deles, fez casamentos com eles e serviu aos seus deuses.',
 events:[['As nações que ficaram','Jz 3:1'],['Os cinco príncipes dos filisteus','Jz 3:3'],['Para ensinar a guerra','Jz 3:2'],['Para provar a obediência','Jz 3:4'],['Casamentos com os cananeus','Jz 3:6'],['Serviram aos seus deuses','Jz 3:6']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E não vos conformeis com este mundo, mas transformai-vos pela renovação do vosso entendimento.','Rm 12:2'],['Não peço que os tires do mundo, mas que os livres do mal.','Jo 17:15'],['Não vos prendais a um jugo desigual com os infiéis.','2Co 6:14']]},
 promessa:{t:'Deus usa as provas para formar o seu povo', ref:'Jz 3:1-4'},
 versiculo:{v:'Para saber se dariam ouvidos aos mandamentos do Senhor', ref:'Jz 3:4'},
 conversa:['Que nações ficaram? (Jz 3:3)','Para que Deus as deixou? (Jz 3:1-4)','O que Israel fez com elas? (Jz 3:5-6)'],
 read:'Leiam Juízes 3:1-6 e Romanos 12:1-2. Perguntem: em que área estou me conformando com o mundo?',
 estudo:{
  leitura:'Deuteronômio 7:1-6; 8:2; Juízes 2:20 – 3:6; João 17:14-17; Romanos 12:1-2; 2 Coríntios 6:14-18',
  interpretar:[
   {q:'As nações que ficaram eram um castigo ou uma prova?',
    ops:['As duas coisas: consequência da desobediência e prova da fidelidade','Só um castigo: Deus já tinha desistido daquele povo e da sua terra','Só uma prova: o povo não tinha feito nada de errado até ali'],
    com:'Por isso não as expulsarei (Jz 2:21), para provar Israel (Jz 3:1,4).', refs:'Jz 2:20-23; 3:1-4'},
   {q:'Por que os casamentos mistos eram tão graves?',
    com:'Porque levavam aos deuses dos cananeus (Dt 7:4). O coração vai para onde está a aliança mais próxima (Jz 3:6).', refs:'Dt 7:3-4; Jz 3:6'},
   {q:'Como isso se aplica ao cristão?',
    ops:['Viver no mundo sem se conformar a ele','Viver longe de todos os que não creem','Viver como todos, para não ser rejeitado'],
    com:'Não peço que os tires do mundo, mas que os livres do mal (Jo 17:15).', refs:'Jo 17:15; Rm 12:2'}
  ],
  comparar:{t:'no mundo, não do mundo', passagens:[
    {ref:'Jz 3:6', t:'E serviram a seus deuses.'},
    {ref:'Jo 17:15', t:'Não peço que os tires do mundo, mas que os livres do mal.'},
    {ref:'Rm 12:2', t:'E não vos conformeis com este mundo.'}],
   q:'O que essas passagens mostram?',
   com:'Israel foi absorvido pela cultura; Jesus pede que estejamos no mundo, guardados do mal.'},
  cristo:'Israel falhou na prova e serviu aos deuses dos vizinhos. Jesus foi provado em tudo, no deserto e na cruz, e não pecou (Hb 4:15). Ele ora para que sejamos guardados do mal no meio do mundo (Jo 17:15), e o seu Espírito nos transforma por dentro (Rm 12:2).',
  aplicar:['Que influência da cultura tem moldado mais o seu coração do que a Palavra?','Ore por um amigo que está "casando" a fé com os deuses deste tempo.']
 }});

/* ===================== Jz 4 ===================== */
CAPS.push({...ERA, id:'jz-04', title:'Juízes 4: Débora e Baraque, o Senhor vai adiante de ti', ref:'Jz 4',
 scenes:[
  {place:'Debaixo da palmeira', ref:'Jz 4:1-10', bg:'tabor', cue:'sonho', flags:{palmeira:true, gente:[{...DEB, x:160},{...BAR, x:240}]},
   hot:[{n:'debora',x:300,y:240,label:'Mulher profetisa'}], beats:[
    {nar:'Os filhos de Israel tornaram a fazer o que era mau, e o Senhor os vendeu em mão de Jabim, rei de Canaã, que tinha novecentos carros ferrados. E Débora, mulher profetisa, julgava a Israel naquele tempo, debaixo das palmeiras de Débora.', ref:'Jz 4:1-5'},
    {game:'lacuna', w:'profetisa', ops:['rainha','guerreira']},
    {who:'Baraque', t:'Se fores comigo, irei; porém, se não fores comigo, não irei.', ref:'Jz 4:8'},
    {who:'Débora', t:'Certamente irei contigo, porém não será tua a honra da jornada; pois à mão de uma mulher o Senhor venderá a Sísera.', ref:'Jz 4:9'},
    {game:'texto', q:'Por que a honra não seria de Baraque?', ops:['Porque hesitou em ir sem Débora','Porque perdeu a batalha','Porque não era de Israel'], ref:'Jz 4:8-9', tip:'Ele pôs uma condição.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Do Tabor ao Quisom', ref:'Jz 4:12-16', bg:'tabor', cue:'abraao', flags:{carros:true, chuva:true, gente:[{...DEB, x:120},{...BAR, x:180}]},
   hot:[{n:'quisom',x:300,y:240,label:'O Senhor saiu adiante'}], beats:[
    {who:'Débora', t:'Levanta-te, porque este é o dia em que o Senhor tem dado a Sísera na tua mão; porventura, o Senhor não saiu adiante de ti?', ref:'Jz 4:14'},
    {game:'lacuna', w:'adiante', ops:['atrás','longe']},
    {nar:'E o Senhor derrotou a Sísera, e todos os seus carros, e todo o seu exército a fio de espada diante de Baraque; e Sísera desceu do carro e fugiu a pé.', ref:'Jz 4:15'},
    {game:'texto', q:'Quem derrotou os novecentos carros?', ops:['O Senhor, diante de Baraque','Débora sozinha','Os filisteus'], ref:'Jz 4:15', tip:'Baraque desceu do monte; o Senhor fez a obra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A tenda de Jael', ref:'Jz 4:17-24', bg:'tabor', cue:'luto', flags:{tenda:true, gente:[{...JAEL, x:180},{...BAR, x:260}]},
   hot:[{n:'jael',x:300,y:240,label:'À mão de uma mulher'}], beats:[
    {nar:'Sísera fugiu à tenda de Jael. Ela o cobriu, deu-lhe leite e, enquanto ele dormia, tomou uma estaca da tenda e lha cravou na fonte.', ref:'Jz 4:17-21'},
    {who:'Jael', t:'Vem, e mostrar-te-ei o homem que buscas.', ref:'Jz 4:22'},
    {game:'lacuna', w:'homem', ops:['carro','rei']},
    {nar:'Assim, Deus, naquele dia, sujeitou a Jabim, rei de Canaã, diante dos filhos de Israel.', ref:'Jz 4:23'},
    {game:'quem', ops:['Débora','Baraque','Jael'], ref:'Jz 4', done:'Deus usou uma profetisa, um guerreiro hesitante e uma mulher de tenda. A vitória foi dele.', items:[
      {t:'Porventura, o Senhor não saiu adiante de ti?', who:'Débora', ref:'Jz 4:14'},
      {t:'Se não fores comigo, não irei.', who:'Baraque', ref:'Jz 4:8'},
      {t:'Vem, e mostrar-te-ei o homem que buscas.', who:'Jael', ref:'Jz 4:22'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Porventura, o Senhor não saiu adiante de ti?', ref:'Jz 4:14'}
  ]}
 ],
 notes:{
  debora:{tipo:'hist', t:'Mulher profetisa', p:['Jabim, rei de Hazor (cidade reconstruída depois de Josué), oprimiu Israel vinte anos com novecentos carros de ferro, comandados por Sísera (Jz 4:2-3). Débora julgava debaixo de uma palmeira, entre Ramá e Betel (Jz 4:4-5).','Ela não pegou na espada: chamou Baraque, de Naftali, com a palavra de Deus (Jz 4:6-7). Henry observa que quem despreza Deus na prosperidade se verá obrigado a buscá-lo na angústia.'], src:'Js 11:10-11; Jz 4:1-10; Hb 11:32; Matthew Henry, Comentário sobre Juízes 4.'},
  quisom:{tipo:'teo', t:'O Senhor saiu adiante', p:['Baraque desceu do monte Tabor com dez mil homens, a pé, contra os carros na planície (Jz 4:14). O cântico conta que choveu e o ribeiro de Quisom arrastou os inimigos (Jz 5:4,21): os carros atolaram na lama.','Baraque tinha hesitado (Jz 4:8), mas Hebreus o põe entre os heróis da fé (Hb 11:32). A fé dele era pequena, mas estava no Deus certo.'], src:'Jz 4:12-16; 5:4,20-21; Hb 11:32-34.'},
  jael:{tipo:'teo', t:'À mão de uma mulher', p:['Jael era mulher de Héber, queneu, um clã que tinha paz com Jabim (Jz 4:11,17). Sísera achou abrigo seguro, mas Jael tomou o lado do povo de Deus.','A palavra de Débora se cumpriu: Sísera caiu pela mão de uma mulher (Jz 4:9,21). Henry resume: assim as coisas fracas do mundo confundem as fortes (1Co 1:27).'], src:'Jz 4:9,11,17-24; 5:24-27; 1Co 1:27; Matthew Henry, Comentário sobre Juízes 4.'}
 },
 endTitle:'O Senhor saiu adiante', endText:'Israel pecou de novo e foi oprimido por Jabim, com novecentos carros de ferro. Débora, profetisa, chamou Baraque com a palavra de Deus. Ele só quis ir se ela fosse junto, e ela avisou: a honra será de uma mulher. No dia marcado, Débora disse: o Senhor não saiu adiante de ti? O Senhor desbaratou os carros, e Sísera fugiu a pé até a tenda de Jael, onde morreu. Assim Deus sujeitou Jabim.',
 events:[['Jabim e os novecentos carros','Jz 4:3'],['Débora julga debaixo da palmeira','Jz 4:5'],['Se fores comigo, irei','Jz 4:8'],['O Senhor não saiu adiante de ti?','Jz 4:14'],['Sísera foge a pé','Jz 4:15'],['A estaca de Jael','Jz 4:21']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Deus escolheu as coisas fracas deste mundo para confundir as fortes.','1Co 1:27'],['Baraque... os quais pela fé venceram reinos.','Hb 11:32-33'],['Se Deus é por nós, quem será contra nós?','Rm 8:31']]},
 promessa:{t:'O Senhor vai adiante do seu povo', ref:'Jz 4:14'},
 versiculo:{v:'Porventura, o Senhor não saiu adiante de ti?', ref:'Jz 4:14'},
 conversa:['Quem julgava Israel? (Jz 4:4)','O que Baraque exigiu? (Jz 4:8)','Quem saiu adiante de Baraque? (Jz 4:14)'],
 read:'Leiam Juízes 4:4-16 e Romanos 8:31. Perguntem: que batalha o Senhor já está indo adiante de mim?',
 estudo:{
  leitura:'Josué 11:10-11; Juízes 4; 5:19-21; 1 Coríntios 1:26-31; Hebreus 11:32-34',
  interpretar:[
   {q:'Qual era o papel de Débora?',
    ops:['Profetisa e juíza que transmitiu a palavra de Deus','General que comandou os soldados com a espada','Sacerdotisa que cuidava da arca em Siló'],
    com:'Débora julgava e falava da parte de Deus: porventura, o Senhor não deu ordem? (Jz 4:4-6). Baraque comandou a batalha.', refs:'Jz 4:4-7,14'},
   {q:'Como Israel venceu carros de ferro a pé?',
    com:'O Senhor desbaratou Sísera (Jz 4:15); o cântico fala da chuva e do Quisom que arrastou os inimigos (Jz 5:20-21). A vitória foi de Deus.', refs:'Jz 4:15; 5:20-21'},
   {q:'Por que Baraque está em Hebreus 11, se hesitou?',
    ops:['Porque, mesmo com medo, foi e confiou em Deus','Porque nunca teve medo e foi sozinho à batalha','Porque matou Sísera com as suas próprias mãos'],
    com:'A fé de Baraque foi pequena, mas obedeceu (Jz 4:10,14). Deus honra a fé verdadeira, mesmo fraca (Hb 11:32).', refs:'Jz 4:8-10; Hb 11:32'}
  ],
  comparar:{t:'Deus vai adiante', passagens:[
    {ref:'Dt 31:8', t:'O Senhor, pois, é aquele que vai adiante de ti.'},
    {ref:'Jz 4:14', t:'Porventura, o Senhor não saiu adiante de ti?'},
    {ref:'Jo 10:4', t:'E, quando tira para fora as suas ovelhas, vai adiante delas.'}],
   q:'O que essas passagens mostram?',
   com:'O Senhor que foi adiante de Israel é o Bom Pastor que vai adiante das suas ovelhas.'},
  cristo:'O Senhor saiu adiante de Baraque e venceu os carros; o inimigo caiu pela mão de uma mulher. Cristo foi adiante de nós até a cruz e esmagou a cabeça da serpente, como prometido à descendência da mulher (Gn 3:15). Ele escolhe o fraco para que ninguém se glorie, senão no Senhor (1Co 1:27-31).',
  aplicar:['Que passo de obediência você tem condicionado ("só se...")?','Agradeça por uma vitória em que Deus claramente foi adiante de você.']
 }});

/* ===================== Jz 5 ===================== */
CAPS.push({...ERA, id:'jz-05', title:'Juízes 5: o cântico de Débora', ref:'Jz 5',
 scenes:[
  {place:'Louvai ao Senhor', ref:'Jz 5:1-11', bg:'tabor', cue:'alianca', flags:{palmeira:true, gente:[{...DEB, x:150},{...BAR, x:220}]},
   hot:[{n:'cantico',x:300,y:240,label:'Mãe em Israel'}], beats:[
    {nar:'E cantou Débora e Baraque, filho de Abinoão, naquele mesmo dia, dizendo:', ref:'Jz 5:1'},
    {who:'Débora', t:'Louvai ao Senhor pela vingança de Israel, quando o povo se ofereceu voluntariamente. Cessaram as aldeias em Israel, até que eu, Débora, me levantei, por mãe em Israel.', ref:'Jz 5:2,7'},
    {game:'lacuna', w:'voluntariamente', ops:['forçadamente','tristemente']},
    {game:'texto', q:'A quem Débora dá o louvor?', ops:['Ao Senhor','A Baraque','A si mesma'], ref:'Jz 5:2-3', tip:'O cântico começa e termina no Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'As estrelas pelejaram', ref:'Jz 5:12-23', bg:'tabor', cue:'abraao', flags:{carros:true, chuva:true, gente:[{...BAR, x:150}]},
   hot:[{n:'estrelas',x:300,y:240,label:'Os que vieram e os que ficaram'}], beats:[
    {who:'Débora', t:'Desde os céus pelejaram; até as estrelas desde os lugares dos seus cursos pelejaram contra Sísera. O ribeiro de Quisom os arrastou.', ref:'Jz 5:20-21'},
    {game:'lacuna', w:'estrelas', ops:['águias','nuvens']},
    {who:'Débora', t:'Amaldiçoai a Meroz, diz o Anjo do Senhor, porquanto não vieram ao socorro do Senhor.', ref:'Jz 5:23'},
    {game:'classificar', prompt:'Quem foi e quem ficou?', cats:['Foram à peleja','Ficaram para trás'], ref:'Jz 5:14-18,23', done:'Algumas tribos arriscaram a vida; outras ficaram nos currais e nos navios. O cântico lembra as duas.', items:[
      {t:'Zebulom e Naftali', c:'Foram à peleja', ref:'Jz 5:18'},
      {t:'Issacar', c:'Foram à peleja', ref:'Jz 5:15'},
      {t:'Rúben, entre os currais', c:'Ficaram para trás', ref:'Jz 5:16'},
      {t:'Dã, nos navios', c:'Ficaram para trás', ref:'Jz 5:17'},
      {t:'Meroz', c:'Ficaram para trás', ref:'Jz 5:23'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como o sol na sua força', ref:'Jz 5:24-31', bg:'tabor', cue:'alianca', flags:{tenda:true, gente:[{...JAEL, x:150},{...DEB, x:230}]},
   hot:[{n:'sol',x:300,y:240,label:'A mãe à janela'}], beats:[
    {nar:'Bendita seja entre as mulheres Jael. A mãe de Sísera olhava pela janela: por que tarda o seu carro em vir?', ref:'Jz 5:24,28'},
    {who:'Débora', t:'Assim, ó Senhor, pereçam todos os teus inimigos! Porém os que o amam sejam como o sol quando sai na sua força.', ref:'Jz 5:31'},
    {game:'lacuna', w:'sol', ops:['mar','vento']},
    {nar:'E sossegou a terra quarenta anos.', ref:'Jz 5:31'},
    {game:'texto', q:'Como ficam os que amam o Senhor?', ops:['Como o sol quando sai na sua força','Como a palha ao vento','Como a mãe à janela'], ref:'Jz 5:31', tip:'O último verso do cântico.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Os que o amam sejam como o sol quando sai na sua força', ref:'Jz 5:31'}
  ]}
 ],
 notes:{
  cantico:{tipo:'teo', t:'Mãe em Israel', p:['Juízes 5 é um dos poemas mais antigos da Bíblia, cantado logo depois da vitória. Henry diz que, fosse o que fosse que Débora, Baraque ou o exército fizeram, o Senhor devia ter todo o louvor.','Antes de Débora, as estradas estavam vazias e as aldeias abandonadas por medo (Jz 5:6-7). Ela se levantou como "mãe em Israel". Henry comenta que ela foi mãe para Israel ao promover com diligência a salvação das almas.'], src:'Êx 15:1-21; Jz 5:1-11; Matthew Henry, Comentário sobre Juízes 5.'},
  estrelas:{tipo:'hist', t:'Os que vieram e os que ficaram', p:['O cântico mostra o que Jz 4 só sugere: uma tempestade, o Quisom cheio, os carros arrastados (Jz 5:4,20-21). Até "as estrelas" pelejaram: a criação lutou ao lado do Criador.','Zebulom e Naftali arriscaram a vida; Rúben ficou entre os currais, Gileade além do Jordão, Dã nos navios, Aser na praia (Jz 5:15-18). Meroz é amaldiçoada porque não veio ao socorro do Senhor (Jz 5:23). Ficar neutro também é escolha.'], src:'Jz 5:4-5,14-23; Sl 83:9-10.'},
  sol:{tipo:'teo', t:'A mãe à janela', p:['Jael é chamada bendita entre as mulheres (Jz 5:24). Em contraste, a mãe de Sísera espera à janela o filho que não voltará, imaginando despojos (Jz 5:28-30): a vitória dos ímpios é ilusão.','O final é oração e promessa: pereçam os inimigos do Senhor, e os que o amam sejam como o sol na sua força (Jz 5:31). Jesus usaria a mesma imagem: os justos resplandecerão como o sol (Mt 13:43).'], src:'Jz 5:24-31; Pv 4:18; Mt 13:43; Lc 1:42.'}
 },
 endTitle:'Como o sol na sua força', endText:'Depois da vitória, Débora e Baraque cantaram ao Senhor. Antes, as estradas estavam vazias, até que Débora se levantou como mãe em Israel. O cântico conta que até as estrelas pelejaram e o ribeiro de Quisom arrastou os inimigos. Lembra quem foi à peleja e quem ficou para trás. Bendiz Jael e mostra a mãe de Sísera esperando à janela em vão. E termina: os que amam o Senhor sejam como o sol quando sai na sua força.',
 events:[['Débora e Baraque cantam','Jz 5:1'],['O povo se ofereceu','Jz 5:2'],['Mãe em Israel','Jz 5:7'],['As estrelas pelejaram','Jz 5:20'],['A mãe à janela','Jz 5:28'],['Como o sol na sua força','Jz 5:31']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Então os justos resplandecerão como o sol, no Reino de seu Pai.','Mt 13:43'],['Quem não é comigo é contra mim.','Mt 12:30'],['Falando entre vós em salmos, e hinos, e cânticos espirituais.','Ef 5:19']]},
 promessa:{t:'Os que amam o Senhor brilharão como o sol', ref:'Jz 5:31'},
 versiculo:{v:'Os que o amam sejam como o sol quando sai na sua força', ref:'Jz 5:31'},
 conversa:['Por que o povo é elogiado? (Jz 5:2)','Quem ficou para trás? (Jz 5:16-17)','Como ficam os que amam o Senhor? (Jz 5:31)'],
 read:'Leiam Juízes 5:1-3,31 e Mateus 13:43. Perguntem: eu me ofereço de boa vontade ou fico "entre os currais"?',
 estudo:{
  leitura:'Êxodo 15:1-21; Juízes 5; Salmo 68:7-10; Mateus 12:30; 13:43',
  interpretar:[
   {q:'Por que o cântico elogia o povo que "se ofereceu voluntariamente"?',
    ops:['Porque foram de boa vontade, arriscando a vida','Porque foram os únicos que receberam pagamento','Porque lutaram sem que ninguém os visse'],
    com:'Quando o povo se ofereceu voluntariamente... louvai ao Senhor (Jz 5:2,9). Deus ama quem dá de coração.', refs:'Jz 5:2,9,18; 2Co 9:7'},
   {q:'O que a maldição de Meroz ensina?',
    com:'Que ficar de fora quando o Senhor chama é falta grave: não vieram ao socorro do Senhor (Jz 5:23). Neutralidade, aqui, é desobediência.', refs:'Jz 5:15-17,23; Mt 12:30'},
   {q:'O que significa "como o sol quando sai na sua força"?',
    ops:['Uma vida que cresce em luz e força ao amar o Senhor','Uma vida curta, que brilha um só dia e logo se apaga','Uma vida longe dos outros, sozinha no alto do céu'],
    com:'A vereda dos justos é como a luz da aurora, que vai brilhando mais e mais (Pv 4:18).', refs:'Jz 5:31; Pv 4:18'}
  ],
  comparar:{t:'cânticos de vitória', passagens:[
    {ref:'Êx 15:21', t:'Cantai ao Senhor, porque sumamente se exaltou.'},
    {ref:'Jz 5:3', t:'Eu, eu cantarei ao Senhor; salmodiarei ao Senhor.'},
    {ref:'Ap 15:3', t:'E cantavam o cântico de Moisés... e o cântico do Cordeiro.'}],
   q:'O que essas passagens mostram?',
   com:'De Miriã a Débora e ao Apocalipse, o povo de Deus responde às vitórias dele cantando.'},
  cristo:'Débora cantou o Senhor que fez até as estrelas pelejarem. No fim da história, os redimidos cantam o cântico do Cordeiro, que venceu de uma vez (Ap 15:3). E Jesus promete que os justos resplandecerão como o sol no Reino do Pai (Mt 13:43).',
  aplicar:['Escreva um "cântico" curto: três coisas que Deus venceu por você.','Onde Deus está chamando você a se oferecer de boa vontade, em vez de ficar nos currais?']
 }});

/* ===================== Jz 6:1-24 ===================== */
CAPS.push({...ERA, id:'jz-06', title:'Juízes 6:1-24: Gideão no lagar, o Senhor é paz', ref:'Jz 6:1-24',
 scenes:[
  {place:'Como gafanhotos', ref:'Jz 6:1-10', bg:'campina', cue:'luto', flags:{gente:POVO},
   hot:[{n:'midia',x:300,y:240,label:'Sete anos de Midiã'}], beats:[
    {nar:'Os filhos de Israel fizeram o que era mau aos olhos do Senhor; e o Senhor os deu na mão dos midianitas por sete anos. Vinham com o seu gado e as suas tendas, como gafanhotos em multidão, para destruir a terra.', ref:'Jz 6:1,5'},
    {game:'lacuna', w:'midianitas', ops:['egípcios','filisteus']},
    {nar:'Clamaram ao Senhor, e o Senhor enviou um profeta, que lhes disse: eu vos fiz subir do Egito; mas não destes ouvidos à minha voz.', ref:'Jz 6:7-10'},
    {game:'texto', q:'Qual foi a primeira resposta de Deus ao clamor?', ops:['Mandar um profeta lembrar o pecado deles','Mandar logo o exército','Ficar em silêncio'], ref:'Jz 6:8-10', tip:'Antes do livramento, a palavra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O lagar de Ofra', ref:'Jz 6:11-16', bg:'eira', cue:'sonho', flags:{gente:[{...GID, x:200}]},
   hot:[{n:'lagar',x:300,y:240,label:'Varão valoroso'}], beats:[
    {nar:'E veio o Anjo do Senhor e assentou-se debaixo do carvalho que está em Ofra. Gideão estava malhando o trigo no lagar, para o salvar dos midianitas.', ref:'Jz 6:11'},
    {who:'O Anjo do Senhor', t:'O Senhor é contigo, varão valoroso.', ref:'Jz 6:12'},
    {game:'lacuna', w:'valoroso', ops:['medroso','sábio']},
    {who:'Gideão', t:'Ai, senhor meu, se o Senhor é conosco, por que tudo isto nos sobreveio? Eis que o meu milhar é o mais pobre em Manassés, e eu, o menor na casa de meu pai.', ref:'Jz 6:13,15'},
    {who:'O Senhor', t:'Vai nesta tua força. Porquanto eu hei de ser contigo, tu ferirás os midianitas como se fossem um só homem.', ref:'Jz 6:14,16'},
    {game:'texto', q:'Qual era a força de Gideão?', ops:['O Senhor estar com ele','O exército de Manassés','A riqueza da família'], ref:'Jz 6:16', tip:'Eu hei de ser contigo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor é paz', ref:'Jz 6:17-24', bg:'eira', cue:'alianca', flags:{gente:[{...GID, x:200}]},
   hot:[{n:'paz',x:300,y:240,label:'Fogo da penha'}], beats:[
    {nar:'Gideão trouxe um cabrito e bolos asmos. O Anjo do Senhor tocou-os com a ponta do cajado, e subiu fogo da penha, e consumiu a carne e os bolos; e o Anjo desapareceu.', ref:'Jz 6:19-21'},
    {who:'O Senhor', t:'Paz seja contigo; não temas; não morrerás.', ref:'Jz 6:23'},
    {game:'lacuna', w:'Paz', ops:['Guerra','Glória']},
    {nar:'E Gideão edificou ali um altar ao Senhor e lhe chamou: O Senhor é paz.', ref:'Jz 6:24'},
    {game:'ordem', prompt:'Ponha o chamado de Gideão em ordem.', items:['Gideão malha o trigo escondido no lagar','O Senhor é contigo, varão valoroso','Por que tudo isto nos sobreveio?','Vai nesta tua força','O fogo consome a oferta','O altar: o Senhor é paz'], ref:'Jz 6:11-24', done:'Deus chamou um homem com medo e lhe deu paz antes de lhe dar a vitória.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Porquanto eu hei de ser contigo, tu ferirás os midianitas', ref:'Jz 6:16'}
  ]}
 ],
 notes:{
  midia:{tipo:'hist', t:'Sete anos de Midiã', p:['Os midianitas, com amalequitas e povos do oriente, invadiam na colheita, montados em camelos sem número (Jz 6:3-5). É um dos primeiros relatos de camelos usados em ataques em massa. Israel se escondia em covas e fortalezas nos montes (Jz 6:2).','Antes do libertador, Deus mandou um profeta sem nome lembrar o Egito e o pecado (Jz 6:8-10). O livramento começa com a palavra que expõe a causa.'], src:'Nm 31:1-12; Jz 6:1-10; Sl 83:9-11.'},
  lagar:{tipo:'teo', t:'Varão valoroso', p:['O trigo se malhava na eira, ao vento. Gideão o malhava escondido no lagar, uma cova de pisar uvas, por medo (Jz 6:11). E Deus o chamou de "varão valoroso" (Jz 6:12): Deus o via pelo que ele faria por graça.','Gideão se queixou e se diminuiu (Jz 6:13,15). Deus não discutiu: prometeu a si mesmo, eu hei de ser contigo (Jz 6:16). Henry diz que Deus se deleita em exaltar os humildes.'], src:'Êx 3:11-12; Jz 6:11-16; 1Co 1:26-29; Matthew Henry, Comentário sobre Juízes 6.'},
  paz:{tipo:'teo', t:'Fogo da penha', p:['O Anjo do Senhor aceitou a oferta com fogo saído da rocha e sumiu (Jz 6:21). Gideão temeu morrer, porque vira o Anjo do Senhor face a face (Jz 6:22).','Deus respondeu: paz seja contigo, não morrerás (Jz 6:23). Gideão ergueu o altar "o Senhor é paz" (Jz 6:24). A paz com Deus veio antes da guerra contra Midiã.'], src:'Gn 32:30; Jz 6:17-24; 13:20-22; Rm 5:1; Ef 2:14.'}
 },
 endTitle:'O Senhor é paz', endText:'Por sete anos os midianitas destruíram a colheita de Israel como gafanhotos. Deus mandou primeiro um profeta lembrar o pecado do povo. Depois o Anjo do Senhor achou Gideão malhando o trigo escondido no lagar e lhe disse: o Senhor é contigo, varão valoroso. Gideão se queixou e se achou o menor de todos, mas Deus prometeu: eu hei de ser contigo. O fogo consumiu a oferta, Deus disse "paz seja contigo", e Gideão ergueu o altar: o Senhor é paz.',
 events:[['Sete anos de Midiã','Jz 6:1'],['Um profeta é enviado','Jz 6:8'],['Gideão no lagar','Jz 6:11'],['Varão valoroso','Jz 6:12'],['Eu hei de ser contigo','Jz 6:16'],['O Senhor é paz','Jz 6:24']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Tendo sido, pois, justificados pela fé, temos paz com Deus, por nosso Senhor Jesus Cristo.','Rm 5:1'],['Porque ele é a nossa paz.','Ef 2:14'],['A minha graça te basta, porque o meu poder se aperfeiçoa na fraqueza.','2Co 12:9']]},
 promessa:{t:'O Senhor é com o fraco que ele chama', ref:'Jz 6:12,16'},
 versiculo:{v:'Porquanto eu hei de ser contigo, tu ferirás os midianitas', ref:'Jz 6:16'},
 conversa:['Onde Gideão malhava o trigo? (Jz 6:11)','Como o Anjo chamou Gideão? (Jz 6:12)','Que nome Gideão deu ao altar? (Jz 6:24)'],
 read:'Leiam Juízes 6:11-24 e 2 Coríntios 12:9. Perguntem: onde eu me vejo pequeno demais para o que Deus me chama a fazer?',
 estudo:{
  leitura:'Êxodo 3:10-12; Juízes 6:1-24; Romanos 5:1; 2 Coríntios 12:9-10; Efésios 2:14-17',
  interpretar:[
   {q:'Por que o Anjo chamou de "varão valoroso" um homem escondido?',
    ops:['Porque Deus o via pelo que ele faria com a presença divina','Porque Gideão já era conhecido como o melhor soldado de Manassés','Porque o Anjo o confundiu com o pai dele, Joás, homem de guerra'],
    com:'O Senhor é contigo, varão valoroso (Jz 6:12). A força estaria na presença do Senhor: eu hei de ser contigo (Jz 6:16).', refs:'Jz 6:12-16'},
   {q:'Como a pergunta de Gideão ("por que tudo isto?") é respondida?',
    com:'O profeta já tinha respondido: não destes ouvidos à minha voz (Jz 6:10). Deus não abandonou; o povo é que se afastou.', refs:'Jz 6:8-10,13'},
   {q:'Por que "o Senhor é paz" vem antes da batalha?',
    ops:['Porque primeiro é preciso estar em paz com Deus','Porque os midianitas pediram paz naquele mesmo dia','Porque Gideão esperava não ter mais de lutar'],
    com:'Paz seja contigo, não morrerás (Jz 6:23). Reconciliado com Deus, Gideão pôde enfrentar o inimigo.', refs:'Jz 6:22-24; Rm 5:1'}
  ],
  comparar:{t:'eu serei contigo', passagens:[
    {ref:'Êx 3:12', t:'Certamente eu serei contigo.'},
    {ref:'Jz 6:16', t:'Porquanto eu hei de ser contigo.'},
    {ref:'Mt 28:20', t:'Eis que eu estou convosco todos os dias.'}],
   q:'O que essas passagens mostram?',
   com:'Moisés, Gideão e os discípulos se sentiram pequenos, e a resposta de Deus foi sempre a mesma: a sua presença.'},
  cristo:'O Anjo do Senhor trouxe paz a Gideão, e o fogo aceitou a oferta. Jesus é a nossa paz: pela oferta dele na cruz temos paz com Deus (Rm 5:1; Ef 2:14). Ele nos chama ainda fracos e diz: a minha graça te basta (2Co 12:9).',
  aplicar:['Em que "lagar" você tem se escondido? Leve isso a Deus.','Agradeça a paz com Deus que Cristo comprou antes de qualquer luta desta semana.']
 }});

})();
