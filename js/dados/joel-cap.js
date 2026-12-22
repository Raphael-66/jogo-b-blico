/* Joel por blocos: Jl 1 – 3. */
window.CAPS = window.CAPS || [];
(function(){
const REIS = {era:'reis', eraName:'O reino dividido: Israel e Judá'};
const JOEL = {id:'joel', nm:'Joel', r:'laA'};
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judia',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:230},{id:'povo',nm:'Judeu',r:'laA',x:290}];

/* ===================== Jl 1 ===================== */
CAPS.push({...REIS, id:'jl-01', title:'Joel 1: a praga de gafanhotos', ref:'Jl 1',
 scenes:[
  {place:'Contai-o a vossos filhos', ref:'Jl 1:1-4', bg:'campo', cue:'luto', flags:{gente:[{...JOEL, x:200}]},
   hot:[{n:'gafanhotos',x:300,y:240,label:'Quatro ondas de gafanhotos'}], beats:[
    {who:'Joel', t:'Ouvi isto, vós, velhos, e escutai, todos os moradores da terra: Aconteceu isto em vossos dias? Contai-o a vossos filhos, e vossos filhos, a seus filhos.', ref:'Jl 1:2-3'},
    {game:'lacuna', w:'filhos', ops:['vizinhos','reis']},
    {nar:'O que deixou a lagarta, o comeu o gafanhoto; e o que deixou o gafanhoto, o comeu a locusta; e o que deixou a locusta, o comeu o pulgão.', ref:'Jl 1:4'},
    {game:'texto', q:'O que destruiu as plantações de Judá?', ops:['Ondas de gafanhotos','Um terremoto','Um exército de cavalos'], ref:'Jl 1:4', tip:'Nada sobrou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A alegria se secou', ref:'Jl 1:5-12', bg:'deserto', cue:'luto', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'oferta',x:300,y:240,label:'Até as ofertas cessaram'}], beats:[
    {nar:'Cortada é a oferta de manjares e a libação da Casa do Senhor; os sacerdotes, ministros do Senhor, estão entristecidos. A vide se secou, e a figueira se murchou; certamente, já a alegria se secou entre os filhos dos homens.', ref:'Jl 1:9,12'},
    {game:'lacuna', w:'alegria', ops:['água','prata']},
    {game:'texto', q:'O que parou na Casa do Senhor por causa da praga?', ops:['As ofertas de manjares e libações','Os cânticos dos levitas','A leitura da lei'], ref:'Jl 1:9', tip:'Sem colheita, sem oferta.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Santificai um jejum', ref:'Jl 1:13-20', bg:'templo', cue:'luto', flags:{gente:POVO},
   hot:[{n:'jejum',x:300,y:240,label:'O dia do Senhor está perto'}], beats:[
    {nar:'Santificai um jejum, apregoai um dia de proibição, congregai os anciãos e todos os moradores desta terra, na Casa do Senhor, vosso Deus, e clamai ao Senhor. Ah! Aquele dia! Porque o dia do Senhor está perto.', ref:'Jl 1:14-15'},
    {game:'lacuna', w:'jejum', ops:['banquete','mercado']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Aconteceu isto em vossos dias?','Contai-o a vossos filhos','O que deixou a lagarta comeu o gafanhoto','Cortada é a oferta da Casa do Senhor','A alegria se secou','Santificai um jejum e clamai ao Senhor'], ref:'Jl 1', done:'Uma praga de gafanhotos devastou Judá: sem trigo, sem vinho, sem ofertas no templo. Joel chamou o povo a jejuar e clamar, porque a praga era um aviso do dia do Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Santificai um jejum... e clamai ao Senhor', ref:'Jl 1:14'}
  ]}
 ],
 notes:{
  gafanhotos:{tipo:'hist', t:'Quatro ondas de gafanhotos', p:['Joel não diz a data do seu ministério; muitos o situam em Judá, antes do exílio. O livro começa com uma praga de gafanhotos tão grande que devia ser contada às próximas gerações (Jl 1:2-3).','Os quatro nomes (lagarta, gafanhoto, locusta, pulgão) podem ser fases do mesmo inseto ou ondas sucessivas (Jl 1:4). Pragas assim podiam acabar com a comida de um país inteiro. Deus tinha avisado na aliança que a desobediência traria gafanhotos (Dt 28:38-42).'], src:'Dt 28:38-42; Êx 10:12-15; Jl 1:1-4.'},
  oferta:{tipo:'hist', t:'Até as ofertas cessaram', p:['Sem trigo, vinho e azeite, nem as ofertas diárias do templo podiam ser feitas (Jl 1:9,13). A vida com Deus e a vida do campo estavam ligadas.','Joel chama bêbados, lavradores e sacerdotes a chorar (Jl 1:5,11,13). A videira e a figueira, símbolos de paz e prosperidade (1Rs 4:25), secaram, e com elas a alegria do povo (Jl 1:12).'], src:'Êx 29:38-42; 1Rs 4:25; Jl 1:5-13.'},
  jejum:{tipo:'teo', t:'O dia do Senhor está perto', p:['A resposta certa à crise é espiritual: jejum, assembleia solene e clamor na Casa do Senhor (Jl 1:14). O próprio Joel ora: a ti, ó Senhor, clamo (Jl 1:19).','A praga é um aviso do "dia do Senhor" (Jl 1:15), tema central do livro: o dia em que Deus intervém para julgar e salvar. Desastres presentes lembram que um dia maior virá.'], src:'Jl 1:13-20; Is 13:6; Am 5:18; 2Pe 3:10.'}
 },
 endTitle:'A praga e o clamor', endText:'Joel disse: ouçam, anciãos; escutem, todos os moradores da terra: já aconteceu algo assim nos seus dias? Contem aos seus filhos, e eles aos filhos deles. O que a lagarta deixou, o gafanhoto comeu; o que o gafanhoto deixou, a locusta comeu; e o que a locusta deixou, o pulgão comeu. Acordem, bêbados, e chorem, porque o vinho acabou. As ofertas de cereal e de bebida foram cortadas da casa do Senhor, e os sacerdotes estão de luto. A videira secou, a figueira murchou, e a alegria dos homens se acabou. Por isso, convoquem um jejum santo, reúnam os anciãos e todo o povo na casa do Senhor e clamem a ele, porque o dia do Senhor está perto.',
 events:[['Contai-o a vossos filhos','Jl 1:3'],['A praga de gafanhotos','Jl 1:4'],['As ofertas cessaram','Jl 1:9'],['A alegria se secou','Jl 1:12'],['Santificai um jejum','Jl 1:14'],['O dia do Senhor está perto','Jl 1:15']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Chegai-vos a Deus, e ele se chegará a vós.','Tg 4:8'],['Virá o Dia do Senhor como o ladrão de noite.','2Pe 3:10'],['Senhor, ensina-nos a orar.','Lc 11:1']]},
 promessa:{t:'Quem clama ao Senhor na crise é ouvido', ref:'Jl 1:19'},
 versiculo:{v:'Santificai um jejum... e clamai ao Senhor', ref:'Jl 1:14'},
 conversa:['O que Joel mandou contar aos filhos? (Jl 1:3)','O que acabou na Casa do Senhor? (Jl 1:9)','O que o povo devia fazer? (Jl 1:14)'],
 read:'Leiam Joel 1:13-20. Perguntem: quando vem uma crise, a minha primeira reação é clamar a Deus?',
 estudo:{
  leitura:'Deuteronômio 28:38-42; Joel 1; 2 Crônicas 7:13-14; Tiago 4:8-10',
  interpretar:[
   {q:'Por que Joel manda contar a praga às gerações seguintes?',
    ops:['Para que aprendessem a lição de Deus por trás do desastre','Para que soubessem quais plantas resistem melhor aos gafanhotos','Para que os netos cobrassem dos vizinhos o prejuízo da colheita'],
    com:'Contai-o a vossos filhos, e vossos filhos, a seus filhos (Jl 1:3).', refs:'Jl 1:2-3'},
   {q:'Como a praga afetou a adoração?',
    com:'Sem colheita, não havia ofertas de cereal e vinho no templo, e os sacerdotes ficaram de luto (Jl 1:9,13).', refs:'Jl 1:9-13'},
   {q:'Qual foi a resposta que Joel pediu?',
    ops:['Jejum, assembleia e clamor ao Senhor','Trabalho dobrado para salvar o resto da colheita','Uma aliança com os povos vizinhos'],
    com:'Santificai um jejum... e clamai ao Senhor (Jl 1:14).', refs:'Jl 1:14'}
  ],
  comparar:{t:'clamar na crise', passagens:[
    {ref:'Jl 1:14', t:'Santificai um jejum... e clamai ao Senhor.'},
    {ref:'2Cr 7:13-14', t:'Se eu mandar o gafanhoto... e o meu povo se humilhar, e orar.'},
    {ref:'Tg 4:10', t:'Humilhai-vos perante o Senhor, e ele vos exaltará.'}],
   q:'O que essas passagens mostram?',
   com:'Deus usa a crise para chamar o povo à humildade e à oração.'},
  cristo:'A praga deixou Judá sem pão e sem vinho para oferecer a Deus. Em Cristo, Deus mesmo providenciou a oferta que nunca falta: Jesus é o pão da vida e deu o seu sangue, o vinho da nova aliança (Jo 6:35; Lc 22:20). Por ele, o povo que clama encontra resposta e alegria que não seca.',
  aplicar:['Conte aos mais novos uma lição que Deus ensinou a você numa crise.','Separe um tempo de oração (e, se puder, jejum) por uma necessidade real.']
 }});

/* ===================== Jl 2:1-27 ===================== */
CAPS.push({...REIS, id:'jl-02', title:'Joel 2:1-27: rasgai o vosso coração', ref:'Jl 2:1-27',
 scenes:[
  {place:'Tocai a buzina em Sião', ref:'Jl 2:1-11', bg:'portas', cue:'luto', flags:{noite:true, gente:POVO.slice(0,3)},
   hot:[{n:'exercito',x:300,y:240,label:'Um exército como gafanhotos'}], beats:[
    {nar:'Tocai a buzina em Sião e clamai em alta voz no monte da minha santidade; perturbem-se todos os moradores da terra, porque o dia do Senhor vem, ele está perto.', ref:'Jl 2:1'},
    {game:'lacuna', w:'buzina', ops:['harpa','flauta']},
    {nar:'E o Senhor levanta a sua voz diante do seu exército; porque muitíssimo grande é o seu arraial. Porque o dia do Senhor é grande e mui terrível, e quem o poderá sofrer?', ref:'Jl 2:11'},
    {game:'texto', q:'O que a buzina anunciava?', ops:['Que o dia do Senhor estava chegando','Uma festa','Uma colheita'], ref:'Jl 2:1', tip:'Um alarme.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Rasgai o coração, não as vestes', ref:'Jl 2:12-17', bg:'templo', cue:'alianca', flags:{gente:[{...JOEL, x:170},{id:'sacerdote',nm:'Sacerdote',k:'old',r:'laD',x:230}]},
   hot:[{n:'rasgai',x:300,y:240,label:'Misericordioso e compassivo'}], beats:[
    {who:'Joel', t:'Ainda assim, agora mesmo diz o Senhor: Convertei-vos a mim de todo o vosso coração. E rasgai o vosso coração, e não as vossas vestes, e convertei-vos ao Senhor, vosso Deus; porque ele é misericordioso, e compassivo, e tardio em irar-se.', ref:'Jl 2:12-13'},
    {game:'lacuna', w:'coração', ops:['manto','livro']},
    {game:'texto', q:'O que Deus pede que o povo rasgue?', ops:['O coração','As vestes','Os ídolos de papel'], ref:'Jl 2:13', tip:'Arrependimento de dentro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Restituir-vos-ei os anos', ref:'Jl 2:18-27', bg:'campina', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'restituir',x:300,y:240,label:'Os anos que o gafanhoto comeu'}], beats:[
    {nar:'E restituir-vos-ei os anos que foram consumidos pelo gafanhoto. E comereis abundantemente, e vos fartareis, e louvareis o nome do Senhor, vosso Deus, que procedeu para convosco maravilhosamente.', ref:'Jl 2:25-26'},
    {game:'lacuna', w:'anos', ops:['campos','muros']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Tocai a buzina em Sião','O dia do Senhor vem','Convertei-vos a mim de todo o coração','Rasgai o vosso coração, e não as vestes','Restituir-vos-ei os anos','Louvareis o nome do Senhor'], ref:'Jl 2:1-27', done:'Joel anunciou um dia terrível e chamou o povo a rasgar o coração, não as roupas. Deus, misericordioso, respondeu com uma promessa: devolveria os anos que o gafanhoto comeu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Rasgai o vosso coração, e não as vossas vestes', ref:'Jl 2:13'}
  ]}
 ],
 notes:{
  exercito:{tipo:'hist', t:'Um exército como gafanhotos', p:['O capítulo 2 descreve um exército avançando como os gafanhotos: escurece o céu, devasta tudo, sobe pelos muros e entra pelas janelas (Jl 2:2-9). Pode ser a própria praga descrita como exército, ou um exército humano que viria depois.','O ponto principal: é o exército do Senhor (Jl 2:11). O dia do Senhor é grande e terrível, e ninguém pode suportá-lo sozinho. A buzina (shofar) era o alarme de guerra e também o chamado para reunir o povo (Nm 10:9).'], src:'Nm 10:1-10; Jl 2:1-11; Ap 9:2-11.'},
  rasgai:{tipo:'teo', t:'Misericordioso e compassivo', p:['Rasgar as roupas era o sinal comum de luto e arrependimento (Gn 37:34; 2Rs 22:11). Deus pede algo mais profundo: rasguem o coração (Jl 2:13). O arrependimento verdadeiro é interior.','Joel cita a revelação de Deus a Moisés: misericordioso, compassivo, tardio em irar-se e grande em benignidade (Êx 34:6). "Quem sabe se não se voltará e se arrependerá" (Jl 2:14): a esperança está no caráter de Deus.'], src:'Êx 34:6-7; Jl 2:12-17; Sl 51:17; Jn 4:2.'},
  restituir:{tipo:'teo', t:'Os anos que o gafanhoto comeu', p:['Então o Senhor teve zelo pela sua terra e compaixão do seu povo (Jl 2:18). Prometeu trigo, vinho e azeite, chuva no tempo certo e eiras cheias (Jl 2:19-24).','"Restituir-vos-ei os anos que foram consumidos pelo gafanhoto" (Jl 2:25). Deus pode devolver o que foi perdido. E o povo saberia que o Senhor está no meio de Israel e nunca mais seria envergonhado (Jl 2:27).'], src:'Jl 2:18-27; Sl 126; Rm 8:28.'}
 },
 endTitle:'Rasgai o coração', endText:'Joel disse: toquem a trombeta em Sião, deem o alarme no meu santo monte; tremam todos os moradores da terra, porque o dia do Senhor está chegando. Vem um povo grande e forte, como nunca houve; diante dele, a terra é como o jardim do Éden; atrás dele, um deserto. O Senhor levanta a voz diante do seu exército. O dia do Senhor é grande e terrível; quem poderá suportá-lo? Mas agora mesmo, diz o Senhor, voltem para mim de todo o coração, com jejum, choro e lamento. Rasguem o coração, e não as roupas; voltem para o Senhor, o seu Deus, porque ele é misericordioso e compassivo, lento para se irar e cheio de amor. Então o Senhor teve compaixão do seu povo e disse: eu devolverei a vocês os anos que os gafanhotos comeram; vocês comerão até ficar satisfeitos e louvarão o nome do Senhor.',
 events:[['Tocai a buzina','Jl 2:1'],['O dia do Senhor é terrível','Jl 2:11'],['Convertei-vos de todo o coração','Jl 2:12'],['Rasgai o coração','Jl 2:13'],['O Senhor teve compaixão','Jl 2:18'],['Restituir-vos-ei os anos','Jl 2:25']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A tristeza segundo Deus opera arrependimento para a salvação.','2Co 7:10'],['Bem-aventurados os que choram, porque eles serão consolados.','Mt 5:4'],['Todas as coisas contribuem juntamente para o bem daqueles que amam a Deus.','Rm 8:28']]},
 promessa:{t:'Deus restitui os anos perdidos', ref:'Jl 2:25'},
 versiculo:{v:'Rasgai o vosso coração, e não as vossas vestes', ref:'Jl 2:13'},
 conversa:['O que a buzina anunciava? (Jl 2:1)','O que devia ser rasgado? (Jl 2:13)','O que Deus prometeu restituir? (Jl 2:25)'],
 read:'Leiam Joel 2:12-14,25-26 e Salmo 51:17. Perguntem: o meu arrependimento é de aparência ou de coração?',
 estudo:{
  leitura:'Êxodo 34:6-7; Salmo 51:16-17; Joel 2:1-27; Jonas 4:2; 2 Coríntios 7:9-10',
  interpretar:[
   {q:'O que é o "dia do Senhor" em Joel 2?',
    ops:['O dia em que Deus intervém com juízo, terrível para quem não se arrepende','O dia de descanso semanal, em que ninguém podia trabalhar nem acender fogo em casa','O dia da colheita, em que todos traziam ao templo os primeiros frutos da terra'],
    com:'Porque o dia do Senhor é grande e mui terrível, e quem o poderá sofrer? (Jl 2:11).', refs:'Jl 2:1-11'},
   {q:'O que significa rasgar o coração e não as vestes?',
    com:'Arrepender-se de verdade, por dentro, e não só com sinais externos (Jl 2:13; Sl 51:17).', refs:'Jl 2:12-13'},
   {q:'Em que se baseia a esperança do povo?',
    ops:['No caráter de Deus: misericordioso, compassivo, tardio em irar-se','No arrependimento do rei: ele rasgou as vestes e jejuou por todos','Nos sacrifícios dos sacerdotes, que ofereceram os últimos animais'],
    com:'Porque ele é misericordioso, e compassivo, e tardio em irar-se (Jl 2:13).', refs:'Jl 2:13-14; Êx 34:6'}
  ],
  comparar:{t:'o caráter de Deus', passagens:[
    {ref:'Êx 34:6', t:'Senhor, Deus misericordioso e piedoso, tardio em iras.'},
    {ref:'Jl 2:13', t:'Ele é misericordioso, e compassivo, e tardio em irar-se.'},
    {ref:'Jn 4:2', t:'Sabia que és Deus piedoso e misericordioso.'}],
   q:'O que essas passagens mostram?',
   com:'A mesma revelação de Deus a Moisés sustenta a esperança dos profetas.'},
  cristo:'Joel chamou o povo a rasgar o coração, confiando que Deus é misericordioso. Em Jesus, a misericórdia de Deus se fez carne: ele recebeu os que choravam pelos seus pecados e disse "bem-aventurados os que choram" (Mt 5:4). Na cruz, o véu do templo se rasgou (Mt 27:51), e Deus restituiu o que o pecado consumiu.',
  aplicar:['Peça a Deus um arrependimento sincero, de coração.','Entregue a Deus algo que você sente que "perdeu" e confie que ele pode restituir.']
 }});

/* ===================== Jl 2:28-32 ===================== */
CAPS.push({...REIS, id:'jl-03', title:'Joel 2:28-32: derramarei o meu Espírito', ref:'Jl 2:28-32',
 scenes:[
  {place:'Sobre toda a carne', ref:'Jl 2:28-29', bg:'ceu', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'espirito',x:300,y:240,label:'Filhos, filhas, velhos, servos'}], beats:[
    {nar:'E há de ser que, depois, derramarei o meu Espírito sobre toda a carne, e vossos filhos e vossas filhas profetizarão, os vossos velhos terão sonhos, os vossos jovens terão visões.', ref:'Jl 2:28'},
    {game:'lacuna', w:'Espírito', ops:['ouro','vinho']},
    {nar:'E também sobre os servos e sobre as servas, naqueles dias, derramarei o meu Espírito.', ref:'Jl 2:29'},
    {game:'texto', q:'Sobre quem Deus derramaria o seu Espírito?', ops:['Sobre toda a carne: filhos, filhas, velhos, jovens e servos','Só sobre os reis','Só sobre os sacerdotes'], ref:'Jl 2:28-29', tip:'Sem distinção.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Prodígios no céu', ref:'Jl 2:30-31', bg:'ceu', cue:'luto', flags:{noite:true},
   hot:[{n:'prodigios',x:300,y:240,label:'Sol em trevas, lua em sangue'}], beats:[
    {nar:'E mostrarei prodígios no céu e na terra, sangue, e fogo, e colunas de fumaça. O sol se converterá em trevas, e a lua, em sangue, antes que venha o grande e terrível dia do Senhor.', ref:'Jl 2:30-31'},
    {game:'lacuna', w:'trevas', ops:['ouro','neve']},
    {game:'texto', q:'O que aconteceria com o sol e a lua?', ops:['O sol em trevas e a lua em sangue','Ficariam mais brilhantes','Nada'], ref:'Jl 2:31', tip:'Sinais antes do dia do Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Todo aquele que invocar', ref:'Jl 2:32', bg:'templo', cue:'alianca', flags:{gloria:true, gente:POVO.slice(1,4)},
   hot:[{n:'invocar',x:300,y:240,label:'Pedro e Paulo citaram'}], beats:[
    {who:'Joel', t:'E há de ser que todo aquele que invocar o nome do Senhor será salvo; porque no monte Sião e em Jerusalém haverá livramento.', ref:'Jl 2:32'},
    {game:'lacuna', w:'salvo', ops:['rico','forte']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Derramarei o meu Espírito sobre toda a carne','Filhos e filhas profetizarão','Também sobre os servos e servas','Prodígios no céu e na terra','O sol em trevas, a lua em sangue','Todo aquele que invocar o nome do Senhor será salvo'], ref:'Jl 2:28-32', done:'Joel promete que Deus derramaria o seu Espírito sobre todo o povo, sem distinção, e que antes do grande dia haveria sinais. E dá a porta da salvação: todo aquele que invocar o nome do Senhor será salvo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Todo aquele que invocar o nome do Senhor será salvo', ref:'Jl 2:32'}
  ]}
 ],
 notes:{
  espirito:{tipo:'teo', t:'Filhos, filhas, velhos, servos', p:['No Antigo Testamento, o Espírito vinha sobre algumas pessoas para tarefas especiais: juízes, reis, profetas. Moisés desejou: tomara que todo o povo fosse profeta e o Senhor pusesse o seu Espírito sobre eles (Nm 11:29).','Joel promete exatamente isso: o Espírito sobre toda a carne, sem distinção de sexo (filhos e filhas), idade (velhos e jovens) ou classe (servos e servas) (Jl 2:28-29). No Pentecostes, Pedro disse: isto é o que foi dito pelo profeta Joel (At 2:16-18).'], src:'Nm 11:24-29; Jl 2:28-29; At 2:1-21; Gl 3:28.'},
  prodigios:{tipo:'teo', t:'Sol em trevas, lua em sangue', p:['Antes do grande dia do Senhor haveria sinais no céu e na terra: sangue, fogo, fumaça, sol escurecido e lua cor de sangue (Jl 2:30-31).','Pedro incluiu esses sinais no seu sermão (At 2:19-20). Na crucificação, o sol escureceu por três horas (Lc 23:44-45). Jesus também falou desses sinais antes da sua vinda (Mt 24:29). O tempo entre o Pentecostes e a volta de Cristo são os "últimos dias".'], src:'Jl 2:30-31; Mt 24:29-31; Lc 23:44-45; At 2:19-20; Ap 6:12.'},
  invocar:{tipo:'teo', t:'Pedro e Paulo citaram', p:['"Todo aquele que invocar o nome do Senhor será salvo" (Jl 2:32). A salvação está aberta a quem clama a Deus. O próprio verso diz que alguns invocam, mas é o Senhor quem chama (Jl 2:32b).','Pedro terminou a citação de Joel no Pentecostes com este verso e chamou o povo a se arrepender em nome de Jesus (At 2:21,38). Paulo o usou para mostrar que não há diferença entre judeu e grego: o mesmo Senhor é rico para todos os que o invocam (Rm 10:12-13).'], src:'Jl 2:32; At 2:21,36-41; Rm 10:9-13.'}
 },
 endTitle:'O Espírito derramado', endText:'Deus prometeu por Joel: depois disso, derramarei o meu Espírito sobre todas as pessoas. Os seus filhos e as suas filhas profetizarão, os velhos terão sonhos, e os jovens terão visões. Até sobre os servos e as servas derramarei o meu Espírito naqueles dias. Mostrarei maravilhas no céu e na terra: sangue, fogo e nuvens de fumaça. O sol ficará escuro, e a lua ficará vermelha como sangue, antes que venha o grande e terrível dia do Senhor. E todo aquele que invocar o nome do Senhor será salvo, porque no monte Sião e em Jerusalém haverá livramento.',
 events:[['O Espírito sobre toda a carne','Jl 2:28'],['Filhos e filhas profetizarão','Jl 2:28'],['Sobre os servos e servas','Jl 2:29'],['Prodígios no céu','Jl 2:30'],['O sol em trevas','Jl 2:31'],['Todo aquele que invocar será salvo','Jl 2:32']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Mas isto é o que foi dito pelo profeta Joel.','At 2:16'],['Todo aquele que invocar o nome do Senhor será salvo.','Rm 10:13'],['A promessa vos diz respeito a vós, a vossos filhos e a todos os que estão longe.','At 2:39']]},
 promessa:{t:'Deus derramará o seu Espírito sobre todo o seu povo', ref:'Jl 2:28'},
 versiculo:{v:'Todo aquele que invocar o nome do Senhor será salvo', ref:'Jl 2:32'},
 conversa:['Sobre quem Deus derramaria o Espírito? (Jl 2:28-29)','Que sinais haveria no céu? (Jl 2:31)','Quem será salvo? (Jl 2:32)'],
 read:'Leiam Joel 2:28-32 e Atos 2:14-21. Perguntem: o que significa para mim que o Espírito foi derramado sobre toda a igreja?',
 estudo:{
  leitura:'Números 11:24-29; Joel 2:28-32; Atos 2:1-41; Romanos 10:9-13; Gálatas 3:26-29',
  interpretar:[
   {q:'O que havia de novo na promessa do Espírito em Joel?',
    ops:['O Espírito viria sobre todo o povo, sem distinção, não só sobre alguns líderes','O Espírito viria só sobre os sacerdotes, e não mais sobre os profetas e os reis de Israel','O Espírito viria pela primeira vez ao mundo, porque antes disso ele nunca tinha agido'],
    com:'Derramarei o meu Espírito sobre toda a carne... e também sobre os servos e sobre as servas (Jl 2:28-29).', refs:'Jl 2:28-29; Nm 11:29'},
   {q:'Quando a promessa se cumpriu, segundo Pedro?',
    com:'No dia de Pentecostes, quando o Espírito desceu sobre os discípulos (At 2:16-18).', refs:'At 2:1-21'},
   {q:'Como Paulo usa Jl 2:32?',
    ops:['Para mostrar que qualquer pessoa, judeu ou grego, que invocar o Senhor será salva','Para mostrar que só os que falam a língua hebraica podem invocar o nome do Senhor','Para mostrar que basta repetir o nome do Senhor, mesmo sem crer nele de coração'],
    com:'Todo aquele que invocar o nome do Senhor será salvo (Rm 10:13).', refs:'Rm 10:12-13'}
  ],
  comparar:{t:'o Espírito derramado', passagens:[
    {ref:'Jl 2:28', t:'Derramarei o meu Espírito sobre toda a carne.'},
    {ref:'At 2:16-17', t:'Isto é o que foi dito pelo profeta Joel.'},
    {ref:'At 2:39', t:'A promessa vos diz respeito a vós, a vossos filhos e a todos os que estão longe.'}],
   q:'O que essas passagens mostram?',
   com:'A promessa de Joel se cumpriu no Pentecostes e alcança todos os que Deus chamar.'},
  cristo:'Joel prometeu o Espírito sobre toda a carne. Jesus prometeu enviá-lo (Jo 14:16-17) e, depois de subir ao céu, derramou o Espírito no Pentecostes (At 2:33). Pedro pregou que o Senhor a ser invocado é Jesus, a quem Deus fez Senhor e Cristo (At 2:36). Quem o invoca é salvo.',
  aplicar:['Agradeça pelo Espírito Santo que habita em cada cristão.','Ore por alguém que ainda não invocou o nome do Senhor.']
 }});

/* ===================== Jl 3 ===================== */
CAPS.push({...REIS, id:'jl-04', title:'Joel 3: o vale da decisão', ref:'Jl 3',
 scenes:[
  {place:'O vale de Josafá', ref:'Jl 3:1-8', bg:'campo', cue:'luto', flags:{gente:[{id:'nacoes',nm:'Nações',r:'laD',x:200}]},
   hot:[{n:'josafa',x:300,y:240,label:'O Senhor julga'}], beats:[
    {nar:'Congregarei todas as nações e as farei descer ao vale de Josafá; e ali com elas entrarei em juízo, por causa do meu povo e da minha herança, Israel, a quem elas espalharam entre as nações.', ref:'Jl 3:2'},
    {game:'lacuna', w:'Josafá', ops:['Hinom','Siló']},
    {game:'texto', q:'Por que Deus julgaria as nações?', ops:['Por terem espalhado e maltratado o seu povo','Por serem pequenas','Por não plantarem'], ref:'Jl 3:2', tip:'Deus defende o seu povo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Multidões no vale da decisão', ref:'Jl 3:9-16', bg:'arraial', cue:'luto', flags:{noite:true, gente:POVO},
   hot:[{n:'decisao',x:300,y:240,label:'Espadas e arados'}], beats:[
    {nar:'Multidões, multidões no vale da decisão! Porque o dia do Senhor está perto, no vale da decisão. E o Senhor bramará de Sião, e os céus e a terra tremerão; mas o Senhor será o refúgio do seu povo.', ref:'Jl 3:14,16'},
    {game:'lacuna', w:'refúgio', ops:['inimigo','juiz']},
    {game:'texto', q:'O que o Senhor seria para o seu povo no grande dia?', ops:['Refúgio e fortaleza','Um inimigo','Um estranho'], ref:'Jl 3:16', tip:'Os céus tremem, mas o povo está seguro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor habita em Sião', ref:'Jl 3:17-21', bg:'campina', cue:'alianca', flags:{gloria:true, gente:POVO.slice(0,3)},
   hot:[{n:'fonte',x:300,y:240,label:'Uma fonte da Casa do Senhor'}], beats:[
    {who:'Joel', t:'E será que, naquele dia, os montes destilarão mosto, e os outeiros manarão leite; e sairá uma fonte da Casa do Senhor.', ref:'Jl 3:18'},
    {game:'lacuna', w:'fonte', ops:['espada','muralha']},
    {nar:'E o Senhor habitará em Sião.', ref:'Jl 3:21'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Congregarei todas as nações','O vale de Josafá','Multidões no vale da decisão','O Senhor bramará de Sião','O Senhor será o refúgio do seu povo','Uma fonte sairá da Casa do Senhor'], ref:'Jl 3', done:'Joel termina com o grande julgamento das nações no vale da decisão. Os céus tremem, mas o Senhor é o refúgio do seu povo. Depois, a terra fica cheia de vida e uma fonte sai da casa de Deus, porque o Senhor habita no meio do seu povo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Mas o Senhor será o refúgio do seu povo', ref:'Jl 3:16'}
  ]}
 ],
 notes:{
  josafa:{tipo:'hist', t:'O Senhor julga', p:['"Josafá" significa "o Senhor julga". O vale é mais um nome simbólico do lugar do juízo do que um mapa exato (Jl 3:2,12). Lembra a vitória que Deus deu ao rei Josafá sem que Judá lutasse (2Cr 20:20-26).','Deus acusa as nações de espalhar o seu povo, repartir a sua terra e vender crianças como escravas (Jl 3:2-3). Tiro, Sidom e a Filístia tinham levado tesouros e vendido judeus aos gregos (Jl 3:4-6). Deus defende os seus.'], src:'2Cr 20:1-30; Jl 3:1-8; Am 1:6-10.'},
  decisao:{tipo:'teo', t:'Espadas e arados', p:['Deus convoca as nações para a guerra com ironia: forjai espadas das vossas enxadas (Jl 3:10). É o contrário da promessa de paz de Isaías e Miqueias, quando as espadas virarão arados (Is 2:4; Mq 4:3).','"Multidões no vale da decisão" (Jl 3:14) não é o povo decidindo, mas o Senhor dando o seu veredito. O mesmo rugido que faz tremer céus e terra é proteção para o povo de Deus (Jl 3:16).'], src:'Is 2:4; Jl 3:9-16; Am 1:2; Ap 14:14-20.'},
  fonte:{tipo:'teo', t:'Uma fonte da Casa do Senhor', p:['Depois do juízo, a terra é renovada: montes destilando vinho, colinas manando leite e ribeiros cheios de água (Jl 3:18). Uma fonte sai da Casa do Senhor e rega o vale (Jl 3:18).','Ezequiel viu um rio saindo do templo (Ez 47:1-12), e o Apocalipse mostra o rio da água da vida saindo do trono de Deus e do Cordeiro (Ap 22:1). O livro fecha com a melhor promessa: o Senhor habitará em Sião (Jl 3:21).'], src:'Ez 47:1-12; Jl 3:17-21; Jo 7:37-39; Ap 21:3; 22:1-2.'}
 },
 endTitle:'O vale da decisão', endText:'Deus disse por Joel: naqueles dias, reunirei todas as nações e as levarei ao vale de Josafá; ali as julgarei por causa do meu povo, que elas espalharam e venderam. Anunciem entre as nações: preparem-se para a guerra; transformem as enxadas em espadas. Multidões, multidões no vale da decisão! Porque o dia do Senhor está perto. O sol e a lua escurecem, e as estrelas perdem o brilho. O Senhor ruge de Sião, e os céus e a terra tremem; mas o Senhor é o refúgio do seu povo, a fortaleza dos israelitas. Então vocês saberão que eu sou o Senhor, o seu Deus, que habito em Sião. Naquele dia, os montes destilarão vinho novo, as colinas manarão leite, e uma fonte sairá da casa do Senhor. E o Senhor habitará em Sião.',
 events:[['Todas as nações reunidas','Jl 3:2'],['O vale de Josafá','Jl 3:2'],['Enxadas viram espadas','Jl 3:10'],['O vale da decisão','Jl 3:14'],['O Senhor, refúgio do seu povo','Jl 3:16'],['Uma fonte da Casa do Senhor','Jl 3:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Mostrou-me o rio puro da água da vida... procedia do trono de Deus e do Cordeiro.','Ap 22:1'],['Eis aqui o tabernáculo de Deus com os homens, pois com eles habitará.','Ap 21:3'],['Se alguém tem sede, que venha a mim e beba.','Jo 7:37']]},
 promessa:{t:'O Senhor habitará no meio do seu povo', ref:'Jl 3:21'},
 versiculo:{v:'Mas o Senhor será o refúgio do seu povo', ref:'Jl 3:16'},
 conversa:['O que significa "Josafá"? (Jl 3:2)','O que o Senhor é para o seu povo? (Jl 3:16)','O que sairá da Casa do Senhor? (Jl 3:18)'],
 read:'Leiam Joel 3:16-21 e Apocalipse 22:1-5. Perguntem: eu tenho o Senhor como meu refúgio?',
 estudo:{
  leitura:'2 Crônicas 20:20-26; Joel 3; Ezequiel 47:1-12; João 7:37-39; Apocalipse 21:1-4; 22:1-5',
  interpretar:[
   {q:'Por que as nações são julgadas em Joel 3?',
    ops:['Por espalharem, venderem e maltratarem o povo de Deus','Por se recusarem a adorar no templo de Jerusalém nas festas','Por terem plantado vinhas nas terras altas de Judá'],
    com:'Por causa do meu povo e da minha herança, Israel, a quem elas espalharam (Jl 3:2).', refs:'Jl 3:1-8'},
   {q:'O que é o "vale da decisão"?',
    com:'O lugar do veredito de Deus sobre as nações no dia do Senhor (Jl 3:14).', refs:'Jl 3:12-16'},
   {q:'Como termina o livro de Joel?',
    ops:['Com a terra renovada, uma fonte da casa de Deus e o Senhor habitando em Sião','Com uma nova praga de gafanhotos, a terra seca e o povo pedindo socorro outra vez','Com a construção do segundo templo, as portas da cidade e a festa das colheitas'],
    com:'E sairá uma fonte da Casa do Senhor... E o Senhor habitará em Sião (Jl 3:18,21).', refs:'Jl 3:17-21'}
  ],
  comparar:{t:'o rio que sai da casa de Deus', passagens:[
    {ref:'Jl 3:18', t:'E sairá uma fonte da Casa do Senhor.'},
    {ref:'Ez 47:1', t:'Saíam umas águas de debaixo do umbral da casa.'},
    {ref:'Ap 22:1', t:'O rio puro da água da vida... procedia do trono de Deus e do Cordeiro.'}],
   q:'O que essas passagens mostram?',
   com:'A vida que Deus dá brota da sua presença e enche o mundo renovado.'},
  cristo:'Joel viu a fonte saindo da Casa do Senhor e Deus habitando com o seu povo. Jesus é o templo verdadeiro (Jo 2:19-21) e disse: quem tem sede venha a mim e beba (Jo 7:37). No fim, o rio da vida sai do trono de Deus e do Cordeiro (Ap 22:1), e Deus habitará com os homens para sempre (Ap 21:3).',
  aplicar:['Faça de Deus o seu refúgio numa situação que assusta você.','Leia Apocalipse 22:1-5 e agradeça pela esperança da casa eterna.']
 }});

})();
