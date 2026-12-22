/* 1 Samuel capítulo por capítulo, lote 1: 1Sm 1 – 8. */
window.CAPS = window.CAPS || [];
(function(){
const ANA = {id:'ana', nm:'Ana', k:'woman', r:'laE'}, ELCANA = {id:'elcana', nm:'Elcana', r:'laC'}, PENINA = {id:'penina', nm:'Penina', k:'woman', r:'laB'};
const ELI = {id:'eli', nm:'Eli', k:'old', r:'laD'}, SAM = {id:'samuel', nm:'Samuel', s:.7, b:false, r:'laA'}, SAMV = {id:'samuel', nm:'Samuel', k:'old', r:'laA'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:120},{id:'povo',nm:'Israelita',r:'laA',x:200},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:270}];
const FIL = [{id:'filisteu',nm:'Filisteu',r:'laD',x:230},{id:'filisteu',nm:'Filisteu',r:'laB',x:290}];
const ERA = {era:'reino', eraName:'O reino: Samuel, Saul e Davi'};

/* ===================== 1Sm 1:1 – 2:11 ===================== */
CAPS.push({...ERA, id:'sm-01', title:'1 Samuel 1:1 – 2:11: Ana e o voto, o nascimento de Samuel', ref:'1Sm 1:1 – 2:11',
 scenes:[
  {place:'Ana chora em Siló', ref:'1Sm 1:1-8', bg:'tendas', cue:'luto', flags:{gente:[{...ELCANA, x:130},{...ANA, x:200},{...PENINA, x:280}]},
   hot:[{n:'ana',x:300,y:240,label:'A competidora a irritava'}], beats:[
    {nar:'Elcana tinha duas mulheres: o nome de uma era Ana, e o da outra, Penina. Penina tinha filhos, porém Ana não tinha filhos. E a sua competidora excessivamente a irritava.', ref:'1Sm 1:2,6'},
    {game:'lacuna', w:'filhos', ops:['terras','servos']},
    {who:'Elcana', t:'Ana, por que choras? E por que não comes? E por que está mal o teu coração? Não te sou eu melhor do que dez filhos?', ref:'1Sm 1:8'},
    {game:'texto', q:'Por que Ana chorava?', ops:['Não tinha filhos e Penina a provocava','Elcana não a amava','Estava doente'], ref:'1Sm 1:6-7', tip:'Ano após ano, na subida a Siló.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Derramei a minha alma', ref:'1Sm 1:9-18', bg:'santuario', cue:'sonho', flags:{candelabro:true, gente:[{...ANA, x:170},{...ELI, x:270}]},
   hot:[{n:'voto',x:300,y:240,label:'Se de mim te lembrares'}], beats:[
    {who:'Ana', t:'Senhor dos Exércitos! Se benignamente atentares para a aflição da tua serva, e de mim te lembrares, e à tua serva deres um filho varão, ao Senhor o darei por todos os dias da sua vida.', ref:'1Sm 1:11'},
    {game:'lacuna', w:'serva', ops:['casa','tribo']},
    {who:'Ana', t:'Não, senhor meu, eu sou uma mulher atribulada de espírito; nem vinho nem bebida forte tenho bebido; porém tenho derramado a minha alma perante o Senhor.', ref:'1Sm 1:15'},
    {who:'Eli', t:'Vai em paz, e o Deus de Israel te conceda a tua petição que lhe pediste.', ref:'1Sm 1:17'},
    {game:'texto', q:'O que mudou em Ana depois de orar?', ops:['O seu semblante já não era triste','Ela ficou rica','Penina foi embora'], ref:'1Sm 1:18', tip:'Ela ainda não tinha o filho, mas tinha entregado a causa a Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ao Senhor eu o entreguei', ref:'1Sm 1:19 – 2:11', bg:'santuario', cue:'alianca', flags:{candelabro:true, gente:[{...ANA, x:150},{...SAM, x:210},{...ELI, x:280}]},
   hot:[{n:'cantico',x:300,y:240,label:'Não há santo como o Senhor'}], beats:[
    {who:'Ana', t:'Por este menino orava eu; e o Senhor me concedeu a minha petição que eu lhe tinha pedido. Pelo que também ao Senhor eu o entreguei, por todos os dias que viver.', ref:'1Sm 1:27-28'},
    {game:'lacuna', w:'menino', ops:['cordeiro','presente']},
    {who:'Ana', t:'O meu coração exulta no Senhor. Não há santo como é o Senhor; e rocha nenhuma há como o nosso Deus. Levanta o pobre do pó e exalta o poder do seu ungido.', ref:'1Sm 2:1-2,8,10'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Ana chora sem filhos','Ana ora e faz o voto','Eli: vai em paz','Nasce Samuel','Ana leva o menino a Siló','O cântico de Ana'], ref:'1Sm 1:1 – 2:11', done:'A mulher sem filhos se tornou a mãe do profeta que ungiria os reis de Israel.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não há santo como é o Senhor; e rocha nenhuma há como o nosso Deus', ref:'1Sm 2:2'}
  ]}
 ],
 notes:{
  ana:{tipo:'hist', t:'A competidora a irritava', p:['Elcana era efraimita de Ramá e subia todo ano a Siló, onde estava o tabernáculo e o sacerdote Eli (1Sm 1:1-3). Ter duas mulheres era permitido pela cultura, mas a Bíblia mostra o fruto amargo disso, como em Sara e Agar, Raquel e Lia.','No antigo Oriente, a esterilidade era vista como vergonha. Elcana amava Ana (1Sm 1:5,8), mas não entendia a dor dela. É o tempo dos juízes (Jz 21:25): a história de Israel recomeça com uma mulher orando.'], src:'Gn 16; 30:1-2; 1Sm 1:1-8.'},
  voto:{tipo:'teo', t:'Se de mim te lembrares', p:['Ana orou "com amargura de alma" e chorou muito (1Sm 1:10). Henry diz que ela misturou lágrimas às orações, considerando a misericórdia de Deus, que conhece a alma aflita. O voto lembra o de nazireu: navalha não passaria na cabeça do menino (1Sm 1:11; Nm 6:5).','Eli a julgou bêbada (1Sm 1:13-14). Ela explicou: derramei a minha alma perante o Senhor. Henry nota que ela já tinha entregado a sua causa a Deus pela oração, e Eli orara por ela; por isso o semblante mudou antes da resposta (1Sm 1:18).'], src:'Nm 6:1-5; 1Sm 1:9-18; Sl 62:8; Fp 4:6-7; Matthew Henry, Comentário sobre 1 Samuel 1.'},
  cantico:{tipo:'teo', t:'Não há santo como o Senhor', p:['Samuel quer dizer "pedido a Deus" ou "o nome de Deus" (1Sm 1:20). Henry diz que Ana apresentou o filho ao Senhor com gratidão pela bondade dele em resposta à oração, e que o coração dela se alegrou não em Samuel, mas no Senhor.','O cântico de Ana (1Sm 2:1-10) fala do Deus que humilha os soberbos e levanta os humildes, e termina com a primeira menção na Bíblia ao "ungido" (Messias) do Senhor (1Sm 2:10). Maria cantaria um cântico parecido (Lc 1:46-55).'], src:'1Sm 1:19 – 2:11; Sl 113:7-9; Lc 1:46-55; Matthew Henry, Comentário sobre 1 Samuel 1–2.'}
 },
 endTitle:'Por este menino orava eu', endText:'Ana não tinha filhos, e Penina a provocava todo ano. Em Siló, Ana derramou a alma diante do Senhor e prometeu: se me deres um filho, eu o darei ao Senhor por toda a vida. Eli achou que ela estava bêbada, mas depois a abençoou, e ela voltou em paz. Deus lhe deu Samuel. Quando o menino deixou de mamar, Ana o levou a Siló e cantou: não há santo como o Senhor; ele levanta o pobre do pó e exalta o seu ungido.',
 events:[['Ana sem filhos','1Sm 1:2'],['Ana ora em Siló','1Sm 1:10'],['O voto','1Sm 1:11'],['Vai em paz','1Sm 1:17'],['Nasce Samuel','1Sm 1:20'],['O cântico de Ana','1Sm 2:1']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A minha alma engrandece ao Senhor.','Lc 1:46'],['Depôs dos tronos os poderosos e elevou os humildes.','Lc 1:52'],['Não estejais inquietos por coisa alguma; antes, as vossas petições sejam em tudo conhecidas diante de Deus.','Fp 4:6']]},
 promessa:{t:'Deus ouve a alma aflita que se derrama diante dele', ref:'1Sm 1:15-20'},
 versiculo:{v:'Não há santo como é o Senhor; e rocha nenhuma há como o nosso Deus', ref:'1Sm 2:2'},
 conversa:['Por que Ana chorava? (1Sm 1:6-7)','O que Ana prometeu? (1Sm 1:11)','O que Ana fez com Samuel? (1Sm 1:28)'],
 read:'Leiam 1 Samuel 1:9-28 e Filipenses 4:6-7. Perguntem: que dor eu ainda não derramei diante de Deus?',
 estudo:{
  leitura:'1 Samuel 1:1 – 2:11; Salmo 62:8; 113; Lucas 1:46-55; Filipenses 4:6-7',
  interpretar:[
   {q:'Por que o semblante de Ana mudou antes de engravidar?',
    ops:['Porque entregou a causa a Deus e confiou','Porque Elcana prometeu amá-la mais que a Penina','Porque Penina lhe pediu perdão pelas ofensas'],
    com:'Foi seu caminho, e comeu, e o seu semblante já não era triste (1Sm 1:18). A paz veio da oração, não da resposta.', refs:'1Sm 1:17-18; Fp 4:6-7'},
   {q:'O que Ana fez com o filho tão desejado?',
    com:'Cumpriu o voto e o entregou ao Senhor em Siló (1Sm 1:24-28). O presente mais precioso foi devolvido a quem o deu.', refs:'1Sm 1:11,24-28'},
   {q:'Qual é a novidade no fim do cântico de Ana?',
    ops:['A primeira menção ao "ungido" do Senhor, o Messias','O primeiro uso da palavra "pecado" em toda a Bíblia','A primeira promessa de uma terra para Abraão'],
    com:'E exaltará o poder do seu ungido (1Sm 2:10). Antes de haver rei, Ana fala do Rei ungido.', refs:'1Sm 2:10; Sl 2:2'}
  ],
  comparar:{t:'o cântico de Ana e o de Maria', passagens:[
    {ref:'1Sm 2:1', t:'O meu coração exulta no Senhor.'},
    {ref:'1Sm 2:8', t:'Levanta o pobre do pó e, desde o esterco, exalta o necessitado.'},
    {ref:'Lc 1:52', t:'Depôs dos tronos os poderosos e elevou os humildes.'}],
   q:'O que essas passagens mostram?',
   com:'Ana e Maria cantam o mesmo Deus, que inverte as posições e levanta os humildes.'},
  cristo:'Ana orou por um filho e o entregou ao Senhor; o seu cântico terminou falando do Ungido do Senhor. Séculos depois, Maria cantou palavras parecidas ao receber o Filho que era o próprio Ungido (Lc 1:46-55). Deus Pai também entregou o seu Filho, não por voto, mas por amor, por todos nós (Rm 8:32).',
  aplicar:['Derrame diante de Deus hoje uma dor que você tem guardado.','O que Deus lhe deu que você precisa "devolver" a ele em serviço?']
 }});

/* ===================== 1Sm 2:12 – 3:21 ===================== */
CAPS.push({...ERA, id:'sm-02', title:'1 Samuel 2:12 – 3:21: os filhos de Eli e o chamado de Samuel', ref:'1Sm 2:12 – 3:21',
 scenes:[
  {place:'Filhos de Belial', ref:'1Sm 2:12-36', bg:'santuario', cue:'luto', flags:{candelabro:true, gente:[{...ELI, x:150},{id:'hofni',nm:'Hofni',r:'laB',x:230},{id:'fineias',nm:'Fineias',r:'laC',x:290}]},
   hot:[{n:'filhos',x:300,y:240,label:'Honras a teus filhos mais do que a mim'}], beats:[
    {nar:'Eram, porém, os filhos de Eli filhos de Belial e não conheciam o Senhor. Era, pois, muito grande o pecado destes jovens perante o Senhor, porquanto os homens desprezavam a oferta do Senhor.', ref:'1Sm 2:12,17'},
    {game:'lacuna', w:'Belial', ops:['Arão','Moisés']},
    {who:'O Senhor', t:'Por que honras a teus filhos mais do que a mim? Aos que me honram honrarei, porém os que me desprezam serão envilecidos.', ref:'1Sm 2:29-30'},
    {game:'texto', q:'Qual foi a falha de Eli?', ops:['Honrou os filhos mais do que a Deus e não os repreendeu de verdade','Ofereceu sacrifícios errados','Abandonou Siló'], ref:'1Sm 2:29; 3:13', tip:'Ele falou, mas não agiu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O menino que crescia', ref:'1Sm 2:18-26', bg:'santuario', cue:'sonho', flags:{candelabro:true, gente:[{...SAM, x:180},{...ANA, x:250}]},
   hot:[{n:'menino',x:300,y:240,label:'Uma túnica pequena'}], beats:[
    {nar:'Samuel ministrava perante o Senhor, sendo ainda jovem, vestido com um éfode de linho. Sua mãe lhe fazia uma túnica pequena e, de ano em ano, lha trazia.', ref:'1Sm 2:18-19'},
    {game:'lacuna', w:'túnica', ops:['coroa','espada']},
    {nar:'E o jovem Samuel ia crescendo e fazia-se agradável, assim para com o Senhor como também para com os homens.', ref:'1Sm 2:26'},
    {game:'texto', q:'Com quem Samuel crescia em graça?', ops:['Com o Senhor e com os homens','Só com Eli','Só com a mãe'], ref:'1Sm 2:26', tip:'Lucas diz o mesmo de Jesus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Fala, que o teu servo ouve', ref:'1Sm 3:1-21', bg:'santuario', cue:'alianca', flags:{candelabro:true, gloria:true, gente:[{...SAM, x:170},{...ELI, x:270}]},
   hot:[{n:'chamado',x:300,y:240,label:'A lâmpada ainda não se apagara'}], beats:[
    {nar:'A palavra do Senhor era de muita valia naqueles dias; não havia visão manifesta. E a lâmpada de Deus ainda não se apagara, e Samuel estava deitado no templo do Senhor.', ref:'1Sm 3:1,3'},
    {who:'Eli', t:'Vai deitar-te; e há de ser que, se te chamar, dirás: Fala, Senhor, porque o teu servo ouve.', ref:'1Sm 3:9'},
    {who:'Samuel', t:'Fala, porque o teu servo ouve.', ref:'1Sm 3:10'},
    {game:'lacuna', w:'ouve', ops:['dorme','manda']},
    {nar:'E Samuel crescia, e o Senhor era com ele, e nenhuma de todas as suas palavras deixou cair em terra. E todo o Israel, desde Dã até Berseba, conheceu que Samuel estava confirmado por profeta do Senhor.', ref:'1Sm 3:19-20'},
    {game:'ordem', prompt:'Ponha o chamado em ordem.', items:['A palavra do Senhor era rara','Samuel dorme perto da arca','Samuel corre a Eli três vezes','Eli entende que é o Senhor','Fala, porque o teu servo ouve','Todo Israel reconhece o profeta'], ref:'1Sm 3', done:'Num tempo de silêncio, Deus falou a um menino que aprendeu a ouvir.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Fala, porque o teu servo ouve', ref:'1Sm 3:10'}
  ]}
 ],
 notes:{
  filhos:{tipo:'teo', t:'Honras a teus filhos mais do que a mim', p:['Hofni e Fineias tomavam a carne do sacrifício antes de Deus receber a sua parte e se deitavam com as mulheres que serviam à porta do tabernáculo (1Sm 2:13-17,22). O povo passou a desprezar as ofertas do Senhor.','Henry diz que a repreensão de Eli foi branda demais, e que ele já tinha mimado os filhos sem usar a autoridade de pai para os corrigir quando eram pequenos. Um homem de Deus anunciou o juízo e a promessa: levantarei um sacerdote fiel (1Sm 2:35).'], src:'Lv 7:28-36; 1Sm 2:12-36; 3:13; Pv 22:6; Matthew Henry, Comentário sobre 1 Samuel 2.'},
  menino:{tipo:'hist', t:'Uma túnica pequena', p:['O éfode de linho era a veste simples de quem servia no santuário (1Sm 2:18; 2Sm 6:14). Todo ano Ana trazia uma túnica nova, um pouco maior: um retrato do cuidado de mãe à distância (1Sm 2:19).','Deus abençoou Ana com mais três filhos e duas filhas (1Sm 2:21). O texto alterna as cenas: os filhos de Eli afundando, Samuel crescendo. Lucas usa quase as mesmas palavras sobre o menino Jesus (Lc 2:52).'], src:'1Sm 2:18-26; Lc 2:52.'},
  chamado:{tipo:'teo', t:'A lâmpada ainda não se apagara', p:['A lâmpada do candelabro ardia da tarde até a manhã (Êx 27:20-21): era quase madrugada quando Deus chamou. Samuel ainda não conhecia o Senhor por revelação (1Sm 3:7) e correu três vezes a Eli.','Henry nota que Eli, percebendo que era a voz de Deus, ensinou Samuel o que dizer. A primeira mensagem foi dura: o juízo sobre a casa de Eli (1Sm 3:11-14). Eli respondeu: ele é o Senhor; faça o que bem parecer aos seus olhos (1Sm 3:18). Henry chama esse momento de a palavra do Senhor revelada pela primeira vez a Samuel.'], src:'Êx 27:20-21; 1Sm 3; Am 8:11; Matthew Henry, Comentário sobre 1 Samuel 3.'}
 },
 endTitle:'Fala, Senhor', endText:'Os filhos de Eli eram filhos de Belial: desprezavam as ofertas e pecavam no próprio santuário. Eli falou com eles, mas não os conteve, e Deus anunciou juízo sobre a casa dele. Enquanto isso, o menino Samuel crescia em graça diante de Deus e dos homens. Numa noite em que a palavra de Deus era rara, o Senhor chamou Samuel. Ensinado por Eli, ele respondeu: fala, porque o teu servo ouve. E todo Israel soube que Samuel era profeta.',
 events:[['Filhos de Belial','1Sm 2:12'],['A túnica pequena','1Sm 2:19'],['Aos que me honram honrarei','1Sm 2:30'],['Samuel, Samuel','1Sm 3:10'],['Fala, que o teu servo ouve','1Sm 3:10'],['Profeta de Dã até Berseba','1Sm 3:20']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E crescia Jesus em sabedoria, e em estatura, e em graça para com Deus e os homens.','Lc 2:52'],['As minhas ovelhas ouvem a minha voz.','Jo 10:27'],['Pais, não provoqueis a ira a vossos filhos, mas criai-os na doutrina e admoestação do Senhor.','Ef 6:4']]},
 promessa:{t:'Deus honra os que o honram', ref:'1Sm 2:30'},
 versiculo:{v:'Fala, porque o teu servo ouve', ref:'1Sm 3:10'},
 conversa:['O que os filhos de Eli faziam? (1Sm 2:17)','O que Ana levava todo ano? (1Sm 2:19)','O que Samuel respondeu ao Senhor? (1Sm 3:10)'],
 read:'Leiam 1 Samuel 3:1-10 e João 10:27. Perguntem: como eu tenho me preparado para ouvir a voz de Deus?',
 estudo:{
  leitura:'Êxodo 27:20-21; 1 Samuel 2:12 – 3:21; Provérbios 22:6; Lucas 2:52; João 10:27; Efésios 6:4',
  interpretar:[
   {q:'Eli falou com os filhos. Por que foi culpado?',
    ops:['Porque não os conteve, sabendo que pecavam','Porque os filhos eram pequenos demais para servir ali','Porque os ensinou a pecar desde a infância'],
    com:'Seus filhos se fizeram execráveis, e ele os não repreendeu (1Sm 3:13). Palavras sem ação; e honrou os filhos acima de Deus (1Sm 2:29).', refs:'1Sm 2:22-25,29; 3:13'},
   {q:'Por que Samuel não reconheceu a voz de Deus de início?',
    com:'Porque ainda não conhecia o Senhor por revelação (1Sm 3:7). Eli, mesmo falho, soube orientá-lo a ouvir (1Sm 3:9).', refs:'1Sm 3:7-10'},
   {q:'O que significa "nenhuma de suas palavras deixou cair em terra"?',
    ops:['Tudo o que Samuel falou da parte de Deus se cumpriu','Samuel escrevia todas as palavras para que ninguém esquecesse','O povo gostava de tudo o que Samuel dizia nas festas do ano'],
    com:'O Senhor confirmou as palavras do seu profeta (1Sm 3:19-20; Dt 18:22).', refs:'1Sm 3:19-21; Dt 18:21-22'}
  ],
  comparar:{t:'ouvir a voz', passagens:[
    {ref:'1Sm 3:10', t:'Fala, porque o teu servo ouve.'},
    {ref:'Is 6:8', t:'Eis-me aqui, envia-me a mim.'},
    {ref:'Jo 10:27', t:'As minhas ovelhas ouvem a minha voz, e eu conheço-as, e elas me seguem.'}],
   q:'O que essas passagens mostram?',
   com:'O servo de Deus começa ouvindo; depois é enviado e segue.'},
  cristo:'Samuel crescia em graça diante de Deus e dos homens, e foi o profeta fiel quando a casa de Eli caiu. Lucas usa as mesmas palavras para Jesus menino (Lc 2:52). Jesus é o Sacerdote fiel prometido a Eli, que faz tudo segundo o coração de Deus (1Sm 2:35; Hb 7:26-28), e o Bom Pastor cuja voz as ovelhas ouvem (Jo 10:27).',
  aplicar:['Reserve um momento de silêncio hoje e ore: fala, Senhor, que o teu servo ouve.','Se você é pai ou mãe, há algum pecado nos filhos que você tem só "comentado" sem corrigir?']
 }});

/* ===================== 1Sm 4 ===================== */
CAPS.push({...ERA, id:'sm-03', title:'1 Samuel 4: a arca tomada, Icabode', ref:'1Sm 4',
 scenes:[
  {place:'Tragamos a arca', ref:'1Sm 4:1-9', bg:'campina', cue:'sonho', flags:{gente:POVO},
   hot:[{n:'amuleto',x:300,y:240,label:'Deus veio ao arraial'}], beats:[
    {nar:'Israel saiu contra os filisteus e foi ferido diante deles. Os anciãos disseram: por que nos feriu o Senhor hoje? Tragamos de Siló a arca do concerto do Senhor, e venha no meio de nós, para que nos livre da mão de nossos inimigos.', ref:'1Sm 4:1-3'},
    {game:'lacuna', w:'arca', ops:['espada','coroa']},
    {nar:'Chegando a arca, todo o Israel jubilou com grande júbilo, até que a terra estremeceu. Os filisteus temeram: Deus veio ao arraial. Ai de nós!', ref:'1Sm 4:5-7'},
    {game:'texto', q:'Como Israel tratou a arca?', ops:['Como um amuleto para garantir a vitória','Com arrependimento e oração','Deixou-a em Siló'], ref:'1Sm 4:3', tip:'Eles não perguntaram ao Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A arca de Deus foi tomada', ref:'1Sm 4:10-18', bg:'portas', cue:'luto', flags:{gente:[{...ELI, x:160},{id:'mensageiro',nm:'Mensageiro',r:'laC',x:250}]},
   hot:[{n:'eli',x:300,y:240,label:'O coração tremendo pela arca'}], beats:[
    {nar:'Os filisteus pelejaram, e Israel foi ferido; caíram trinta mil homens. A arca de Deus foi tomada, e os dois filhos de Eli, Hofni e Fineias, morreram.', ref:'1Sm 4:10-11'},
    {nar:'Eli estava assentado sobre uma cadeira, ao lado do caminho, porquanto o seu coração estava tremendo pela arca de Deus.', ref:'1Sm 4:13'},
    {game:'lacuna', w:'tremendo', ops:['alegre','dormindo']},
    {who:'O mensageiro', t:'Israel fugiu de diante dos filisteus, e também teus dois filhos morreram, e a arca de Deus é tomada.', ref:'1Sm 4:17'},
    {game:'texto', q:'Qual notícia derrubou Eli?', ops:['A arca de Deus tomada','A morte dos filhos','A derrota do exército'], ref:'1Sm 4:18', tip:'Ao ouvir da arca, caiu da cadeira.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Foi-se a glória', ref:'1Sm 4:19-22', bg:'tendas', cue:'luto', flags:{gente:[{id:'mulherfineias',nm:'Mulher de Fineias',k:'woman',r:'laE',x:200}]},
   hot:[{n:'icabode',x:300,y:240,label:'Icabode'}], beats:[
    {nar:'A nora de Eli, mulher de Fineias, estava grávida e deu à luz ao ouvir as notícias. Morrendo, chamou ao menino Icabode, dizendo:', ref:'1Sm 4:19-21'},
    {who:'A mulher de Fineias', t:'Foi-se a glória de Israel, pois foi tomada a arca de Deus.', ref:'1Sm 4:22'},
    {game:'lacuna', w:'glória', ops:['força','paz']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Israel perde a primeira batalha','Trazem a arca de Siló','Gritos de júbilo no arraial','Trinta mil caem e a arca é tomada','Eli cai da cadeira e morre','Nasce Icabode: foi-se a glória'], ref:'1Sm 4', done:'Quem trata Deus como amuleto descobre que ele não se deixa usar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Foi-se a glória de Israel, pois foi tomada a arca de Deus', ref:'1Sm 4:22'}
  ]}
 ],
 notes:{
  amuleto:{tipo:'teo', t:'Deus veio ao arraial', p:['Depois da primeira derrota em Afeque, os anciãos não perguntaram ao Senhor nem se arrependeram: mandaram buscar a arca, como se a caixa garantisse a vitória (1Sm 4:3). Hofni e Fineias, os sacerdotes ímpios, vieram com ela (1Sm 4:4).','Os filisteus conheciam a história do Egito (1Sm 4:8). Henry diz que a tomada da arca foi um grande juízo sobre Israel e um sinal certo do desagrado de Deus. Deus não está preso a objetos, nem mesmo aos que ele mandou fazer (Jr 7:4,12-14).'], src:'Nm 10:35; 1Sm 4:1-9; Jr 7:4,12-14; Sl 78:60-61; Matthew Henry, Comentário sobre 1 Samuel 4.'},
  eli:{tipo:'hist', t:'O coração tremendo pela arca', p:['Eli tinha noventa e oito anos e já não via (1Sm 4:15). Esperava notícias à beira do caminho, com o coração tremendo pela arca, mais do que pelos filhos (1Sm 4:13).','Ao ouvir que a arca fora tomada, caiu de costas da cadeira junto à porta e quebrou o pescoço; julgara Israel quarenta anos (1Sm 4:18). Siló, ao que tudo indica, foi destruída nessa época; Jeremias a lembra como aviso (Jr 7:12), e as escavações em Khirbet Seilun mostram destruição no século XI a.C.'], src:'1Sm 4:10-18; Sl 78:60; Jr 7:12-14.'},
  icabode:{tipo:'teo', t:'Icabode', p:['Icabode quer dizer "onde está a glória?" ou "sem glória" (1Sm 4:21). A nora de Eli, ao morrer, entendeu o que muitos não entenderam: perder a arca era perder a presença de Deus no meio do povo.','Henry nota que a dor dela no fim era pela perda da arca e pela glória que se fora de Israel. Ezequiel veria séculos depois a glória deixar o templo (Ez 10:18). A glória voltaria em Cristo, que habitou entre nós (Jo 1:14).'], src:'1Sm 4:19-22; Ez 10:18; Jo 1:14; Matthew Henry, Comentário sobre 1 Samuel 4.'}
 },
 endTitle:'Foi-se a glória', endText:'Israel perdeu uma batalha para os filisteus e, em vez de buscar ao Senhor, mandou buscar a arca em Siló, como se ela garantisse a vitória. O arraial gritou tanto que a terra estremeceu. Mas Israel foi derrotado de novo: caíram trinta mil, os filhos de Eli morreram e a arca foi tomada. Eli, ao ouvir que a arca fora tomada, caiu da cadeira e morreu. A nora dele deu à luz e chamou o menino Icabode: foi-se a glória de Israel.',
 events:[['Derrota em Afeque','1Sm 4:2'],['Tragamos a arca','1Sm 4:3'],['Os filisteus temem','1Sm 4:7'],['A arca é tomada','1Sm 4:11'],['Eli cai da cadeira','1Sm 4:18'],['Icabode','1Sm 4:21']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E o Verbo se fez carne e habitou entre nós, e vimos a sua glória.','Jo 1:14'],['Não sabeis vós que sois o templo de Deus?','1Co 3:16'],['Tendo aparência de piedade, mas negando a eficácia dela.','2Tm 3:5']]},
 promessa:{t:'A glória de Deus não pode ser manipulada, mas ele a revela a quem o busca', ref:'1Sm 4:3,22; Jo 1:14'},
 versiculo:{v:'Foi-se a glória de Israel, pois foi tomada a arca de Deus', ref:'1Sm 4:22'},
 conversa:['O que os anciãos decidiram trazer? (1Sm 4:3)','O que aconteceu com a arca? (1Sm 4:11)','Que nome a mãe deu ao menino? (1Sm 4:21)'],
 read:'Leiam 1 Samuel 4:1-11 e Jeremias 7:4. Perguntem: tenho tratado coisas sagradas como amuleto?',
 estudo:{
  leitura:'Números 10:35-36; 1 Samuel 4; Salmo 78:56-64; Jeremias 7:1-15; João 1:14',
  interpretar:[
   {q:'O que estava errado em levar a arca para a batalha?',
    ops:['Usaram a presença de Deus como amuleto, sem arrependimento','Levaram a arca sem as varas, e ela caiu das mãos dos sacerdotes','Escolheram um dia de festa, em que não era permitido lutar'],
    com:'Tragamos... para que nos livre (1Sm 4:3). Não houve oração nem consulta ao Senhor; havia sacerdotes ímpios carregando a arca.', refs:'1Sm 4:3-4; Jr 7:4'},
   {q:'Por que Deus permitiu que a arca fosse tomada?',
    com:'Como juízo sobre o pecado de Israel e da casa de Eli, e para mostrar que ele não se deixa manipular (1Sm 2:34; 3:11-14; Sl 78:60-61).', refs:'1Sm 2:34; 3:11-14; Sl 78:60-61'},
   {q:'O que a mulher de Fineias entendeu?',
    ops:['Que a perda da arca era a perda da glória de Deus','Que a perda da arca faria o seu marido voltar para casa','Que os filisteus devolveriam a arca em sete meses'],
    com:'Foi-se a glória de Israel (1Sm 4:22).', refs:'1Sm 4:21-22'}
  ],
  comparar:{t:'a glória que parte e que volta', passagens:[
    {ref:'1Sm 4:22', t:'Foi-se a glória de Israel.'},
    {ref:'Ez 10:18', t:'Então, saiu a glória do Senhor de sobre a entrada da casa.'},
    {ref:'Jo 1:14', t:'E habitou entre nós, e vimos a sua glória.'}],
   q:'O que essas passagens mostram?',
   com:'A glória deixa um povo que a despreza, mas volta em Cristo, que veio morar entre nós.'},
  cristo:'Israel achou que a arca era garantia de vitória, e perdeu a arca e a glória. Em Jesus, a glória de Deus voltou a habitar no meio do povo, não numa caixa, mas numa pessoa (Jo 1:14). E ele não pode ser usado como amuleto: é o Senhor que se recebe com fé e arrependimento.',
  aplicar:['Há algo na sua fé que virou "amuleto" (um hábito, um objeto, uma frase)?','Ore pedindo que a glória de Deus seja real na sua vida, não só na aparência.']
 }});

/* ===================== 1Sm 5–6 ===================== */
CAPS.push({...ERA, id:'sm-04', title:'1 Samuel 5–6: a arca entre os filisteus, Dagom caído', ref:'1Sm 5–6',
 scenes:[
  {place:'O templo de Dagom', ref:'1Sm 5:1-5', bg:'dagom', cue:'sonho', flags:{caido:true, gente:FIL},
   hot:[{n:'dagom',x:300,y:240,label:'Só o tronco ficou'}], beats:[
    {nar:'Os filisteus tomaram a arca de Deus e a levaram a Asdode, à casa de Dagom. Levantando-se de madrugada, eis que Dagom estava caído com o rosto em terra, diante da arca do Senhor.', ref:'1Sm 5:1-3'},
    {game:'lacuna', w:'Dagom', ops:['Baal','Moloque']},
    {nar:'Puseram-no no seu lugar. No dia seguinte, Dagom estava de novo caído; a cabeça e as palmas das suas mãos estavam cortadas sobre o limiar; somente o tronco ficou a Dagom.', ref:'1Sm 5:3-4'},
    {game:'texto', q:'O que aconteceu com Dagom na segunda manhã?', ops:['Caiu e ficou sem cabeça e sem mãos','Ficou de pé','Foi levado a Gate'], ref:'1Sm 5:4', tip:'O ídolo não tinha mais rosto nem mãos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Enviai a arca', ref:'1Sm 5:6 – 6:9', bg:'jerico', cue:'luto', flags:{gente:FIL},
   hot:[{n:'mao',x:300,y:240,label:'A mão do Senhor se agravou'}], beats:[
    {nar:'A mão do Senhor se agravou sobre os de Asdode, e os assolou, e os feriu com tumores. A arca foi levada a Gate e a Ecrom, e em toda cidade a mão de Deus pesava.', ref:'1Sm 5:6-10'},
    {who:'Os filisteus', t:'Enviai a arca do Deus de Israel, e torne para o seu lugar, para que não mate nem a nós nem ao nosso povo.', ref:'1Sm 5:11'},
    {game:'lacuna', w:'Enviai', ops:['Guardai','Escondei']},
    {nar:'Os sacerdotes filisteus disseram: fazei um carro novo, prendei a ele duas vacas que criam, que nunca levaram jugo, e levai os bezerros de volta para casa. Se a arca subir pelo caminho de Bete-Semes, foi Deus quem nos fez este mal.', ref:'1Sm 6:7-9'},
    {game:'texto', q:'Por que vacas que tinham bezerros em casa?', ops:['O natural era voltarem aos filhotes; se fossem a Israel, era sinal de Deus','Porque eram mais fortes','Porque eram baratas'], ref:'1Sm 6:7-9', tip:'Uma prova contra a natureza.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Bete-Semes', ref:'1Sm 6:10-21', bg:'cevada', cue:'alianca', flags:{feixes:true, gente:POVO},
   hot:[{n:'santo',x:300,y:240,label:'Quem poderia estar perante o Senhor?'}], beats:[
    {nar:'As vacas foram direto pelo caminho de Bete-Semes, berrando, sem se desviar nem para a direita nem para a esquerda. Os de Bete-Semes segavam o trigo no vale e, levantando os olhos, viram a arca e se alegraram.', ref:'1Sm 6:12-13'},
    {game:'lacuna', w:'trigo', ops:['linho','milho']},
    {nar:'Mas o Senhor feriu os de Bete-Semes, porquanto olharam para dentro da arca do Senhor. Disseram: quem poderia estar perante o Senhor, este Deus santo?', ref:'1Sm 6:19-20'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['A arca em Asdode','Dagom caído com o rosto em terra','Dagom sem cabeça e sem mãos','Tumores em Asdode, Gate e Ecrom','As vacas levam a arca a Bete-Semes','Quem poderia estar perante este Deus santo?'], ref:'1Sm 5–6', done:'Sem exército nenhum, o Senhor derrubou o deus dos filisteus e voltou para o seu povo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Quem poderia estar perante o Senhor, este Deus santo?', ref:'1Sm 6:20'}
  ]}
 ],
 notes:{
  dagom:{tipo:'hist', t:'Só o tronco ficou', p:['Dagom era o deus dos cereais adotado pelos filisteus, com templos em Asdode e Gaza (Jz 16:23). Pôr a arca no templo dele era exibir o Deus de Israel como troféu.','Mas o troféu derrubou o vencedor. Henry resume: Dagom foi quebrado diante da arca; veja o triunfo da arca sobre Dagom. Na segunda manhã, o ídolo perdeu a cabeça e as mãos, símbolos de pensamento e poder (1Sm 5:4). Daí o costume de não pisar o limiar do templo (1Sm 5:5).'], src:'Jz 16:23; 1Sm 5:1-5; Is 46:1-2; Matthew Henry, Comentário sobre 1 Samuel 5.'},
  mao:{tipo:'hist', t:'A mão do Senhor se agravou', p:['Asdode, Gate e Ecrom, três das cinco cidades filisteias, foram feridas com tumores, e houve grande mortandade (1Sm 5:6-12). A menção a ratos e tumores de ouro (1Sm 6:4-5) leva muitos a pensar numa peste.','Os sacerdotes filisteus lembraram o Faraó: não endureçais o coração como os egípcios (1Sm 6:6). A prova das vacas foi engenhosa: vacas que nunca puxaram carro, separadas dos bezerros, só iriam para Israel se Deus as conduzisse (1Sm 6:7-9).'], src:'Êx 9:14-16; 1Sm 5:6 – 6:9.'},
  santo:{tipo:'teo', t:'Quem poderia estar perante o Senhor?', p:['As vacas foram mugindo pela estrada, contra o instinto, até o campo de Josué de Bete-Semes, uma cidade de levitas (1Sm 6:12-15; Js 21:16). Era tempo da colheita do trigo, por volta de maio e junho.','Mas alguns olharam para dentro da arca, o que a lei proibia até aos levitas (Nm 4:20), e morreram (1Sm 6:19). A pergunta deles é a certa: quem pode estar diante deste Deus santo? A arca foi para Quiriate-Jearim, onde ficou vinte anos (1Sm 7:1-2).'], src:'Nm 4:15-20; Js 21:16; 1Sm 6:10 – 7:2; Hb 10:19-22.'}
 },
 endTitle:'Este Deus santo', endText:'Os filisteus puseram a arca no templo de Dagom, em Asdode. Na manhã seguinte, Dagom estava caído com o rosto em terra diante da arca; no outro dia, sem cabeça e sem mãos. A mão do Senhor feriu Asdode, Gate e Ecrom, e os filisteus imploraram: mandai a arca embora. Puseram-na num carro puxado por duas vacas que tinham bezerros em casa; elas foram direto a Bete-Semes, mugindo. Israel se alegrou, mas aprendeu que este Deus é santo.',
 events:[['A arca em Asdode','1Sm 5:2'],['Dagom caído','1Sm 5:3'],['Só o tronco ficou','1Sm 5:4'],['Enviai a arca','1Sm 5:11'],['As vacas a Bete-Semes','1Sm 6:12'],['Este Deus santo','1Sm 6:20']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Que consenso tem o templo de Deus com os ídolos?','2Co 6:16'],['Tendo, pois, irmãos, ousadia para entrar no Santuário, pelo sangue de Jesus.','Hb 10:19'],['Para que ao nome de Jesus se dobre todo joelho.','Fp 2:10']]},
 promessa:{t:'Nenhum ídolo fica de pé diante do Senhor', ref:'1Sm 5:3-4'},
 versiculo:{v:'Quem poderia estar perante o Senhor, este Deus santo?', ref:'1Sm 6:20'},
 conversa:['Onde os filisteus puseram a arca? (1Sm 5:2)','O que aconteceu com Dagom? (1Sm 5:3-4)','Para onde as vacas levaram a arca? (1Sm 6:12)'],
 read:'Leiam 1 Samuel 5:1-5 e 6:19-20. Perguntem: que "Dagom" precisa cair diante de Deus na minha vida?',
 estudo:{
  leitura:'Números 4:15-20; 1 Samuel 5–6; Isaías 46:1-7; 2 Coríntios 6:16; Hebreus 10:19-22',
  interpretar:[
   {q:'O que a queda de Dagom mostra?',
    ops:['Que o Senhor vence sozinho, mesmo quando o seu povo foi derrotado','Que os filisteus tinham colocado mal a estátua do seu deus no templo','Que o Senhor só tem poder dentro das terras de Israel'],
    com:'Israel perdeu a batalha, mas o Senhor não perdeu: Dagom caiu diante dele (1Sm 5:3-4).', refs:'1Sm 5:1-5'},
   {q:'Por que a prova das vacas era convincente?',
    com:'Vacas recém-paridas, nunca atreladas, separadas dos bezerros, iriam naturalmente para casa. Irem mugindo direto a Israel mostrava a mão de Deus (1Sm 6:7-12).', refs:'1Sm 6:7-12'},
   {q:'Por que os de Bete-Semes foram feridos?',
    ops:['Olharam para dentro da arca, tratando o santo como comum','Ficaram com o ouro que os filisteus mandaram junto com a arca','Receberam a arca sem fazer festa nem oferecer sacrifício algum'],
    com:'A lei proibia ver as coisas santas (Nm 4:20). A santidade de Deus não é brinquedo (1Sm 6:19-20).', refs:'Nm 4:20; 1Sm 6:19-20'}
  ],
  comparar:{t:'ídolos que caem', passagens:[
    {ref:'1Sm 5:3', t:'Dagom estava caído com o rosto em terra, diante da arca do Senhor.'},
    {ref:'Is 46:1', t:'Bel se encurva, Nebo se abaixa.'},
    {ref:'Fp 2:10', t:'Para que ao nome de Jesus se dobre todo joelho.'}],
   q:'O que essas passagens mostram?',
   com:'Todo ídolo acaba prostrado diante do único Deus verdadeiro.'},
  cristo:'Dagom caiu de rosto em terra diante da arca, e os homens de Bete-Semes perguntaram quem poderia estar diante de um Deus tão santo. Em Cristo, os ídolos caem e todo joelho se dobrará (Fp 2:10). E a pergunta tem resposta: pelo sangue de Jesus temos ousadia para entrar na presença do Deus santo (Hb 10:19).',
  aplicar:['Que ídolo precisa cair de rosto em terra na sua vida?','Agradeça porque Cristo abriu o caminho para você estar diante do Deus santo.']
 }});

/* ===================== 1Sm 7 ===================== */
CAPS.push({...ERA, id:'sm-05', title:'1 Samuel 7: Ebenézer, até aqui nos ajudou o Senhor', ref:'1Sm 7',
 scenes:[
  {place:'Tirai os deuses estranhos', ref:'1Sm 7:1-4', bg:'tendas', cue:'sonho', flags:{gente:[{...SAMV, x:160},...POVO.slice(0,2).map((h,i) => ({...h, x:240 + i*50}))]},
   hot:[{n:'vinteanos',x:300,y:240,label:'Vinte anos'}], beats:[
    {nar:'A arca ficou em Quiriate-Jearim vinte anos, e toda a casa de Israel lamentava após o Senhor.', ref:'1Sm 7:2'},
    {who:'Samuel', t:'Se com todo o vosso coração vos converterdes ao Senhor, tirai dentre vós os deuses estranhos e os astarotes, e preparai o vosso coração ao Senhor, e servi a ele só.', ref:'1Sm 7:3'},
    {game:'lacuna', w:'coração', ops:['ouro','exército']},
    {nar:'Então, os filhos de Israel tiraram dentre si os baalins e os astarotes e serviram só ao Senhor.', ref:'1Sm 7:4'},
    {game:'texto', q:'O que Samuel pediu antes de qualquer batalha?', ops:['Que deixassem os ídolos e servissem só ao Senhor','Que fizessem armas','Que buscassem a arca'], ref:'1Sm 7:3', tip:'Diferente de 1Sm 4.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Mispa', ref:'1Sm 7:5-11', bg:'mispe', cue:'luto', flags:{gente:[{...SAMV, x:160},...POVO.slice(0,2).map((h,i) => ({...h, x:240 + i*50}))]},
   hot:[{n:'mispa',x:300,y:240,label:'Água derramada'}], beats:[
    {nar:'Congregaram-se em Mispa, tiraram água e a derramaram perante o Senhor, e jejuaram aquele dia, e disseram: pecamos contra o Senhor.', ref:'1Sm 7:6'},
    {game:'lacuna', w:'pecamos', ops:['vencemos','lutamos']},
    {who:'O povo', t:'Não cesses de clamar ao Senhor, nosso Deus, por nós, para que nos livre da mão dos filisteus.', ref:'1Sm 7:8'},
    {nar:'Enquanto Samuel oferecia o holocausto, os filisteus chegaram; mas o Senhor trovejou com grande trovoada sobre os filisteus e os aterrou, e foram feridos diante de Israel.', ref:'1Sm 7:10'},
    {game:'texto', q:'Quem venceu os filisteus em Mispa?', ops:['O Senhor, com um grande trovão','A arca levada à batalha','Os soldados de Samuel'], ref:'1Sm 7:10', tip:'O povo orava; Deus agiu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A pedra da ajuda', ref:'1Sm 7:12-17', bg:'mispe', cue:'alianca', flags:{gente:[{...SAMV, x:200}]},
   hot:[{n:'ebenezer',x:300,y:240,label:'Pedra da ajuda'}], beats:[
    {nar:'Então, tomou Samuel uma pedra, e a pôs entre Mispa e Sem, e chamou o seu nome Ebenézer, e disse:', ref:'1Sm 7:12'},
    {who:'Samuel', t:'Até aqui nos ajudou o Senhor.', ref:'1Sm 7:12'},
    {game:'lacuna', w:'ajudou', ops:['deixou','provou']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['A arca fica vinte anos em Quiriate-Jearim','Samuel: tirai os deuses estranhos','Israel se ajunta em Mispa','Água derramada e jejum: pecamos','O Senhor troveja sobre os filisteus','A pedra Ebenézer'], ref:'1Sm 7', done:'No mesmo lugar onde Israel caíra por confiar na arca (Ebenézer, 1Sm 4:1), agora vence por confiar no Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Até aqui nos ajudou o Senhor', ref:'1Sm 7:12'}
  ]}
 ],
 notes:{
  vinteanos:{tipo:'hist', t:'Vinte anos', p:['A arca ficou em Quiriate-Jearim, na casa de Abinadabe, cerca de vinte anos (1Sm 7:1-2), até Davi levá-la a Jerusalém (2Sm 6:2-3). Nesse tempo os filisteus dominavam e Israel lamentava após o Senhor.','O chamado de Samuel une três coisas: converter-se de todo o coração, tirar os ídolos e servir só ao Senhor (1Sm 7:3). Os baalins e as astarotes eram os deuses da fertilidade de Canaã, a mesma idolatria de Juízes.'], src:'Jz 2:13; 1Sm 7:1-4; 2Sm 6:2-3; 1Cr 13:5-6.'},
  mispa:{tipo:'teo', t:'Água derramada', p:['Em Mispa o povo derramou água diante do Senhor, jejuou e confessou: pecamos (1Sm 7:6). Henry diz que derramar água significava a humilhação e a tristeza pelo pecado. Samuel julgava e intercedia: não cesses de clamar por nós (1Sm 7:8).','Os filisteus atacaram justamente na hora do culto. O Senhor respondeu com um trovão que os pôs em pânico (1Sm 7:10), como Ana cantara: dos céus trovejará contra eles (1Sm 2:10).'], src:'1Sm 2:10; 7:5-11; Lm 2:19; Jl 2:12-13; Matthew Henry, Comentário sobre 1 Samuel 7.'},
  ebenezer:{tipo:'teo', t:'Pedra da ajuda', p:['Ebenézer quer dizer "pedra da ajuda". Henry diz que Samuel ergueu um memorial da vitória, para a glória de Deus e para animar Israel. Foi perto do lugar chamado Ebenézer onde Israel perdera a arca vinte anos antes (1Sm 4:1).','"Até aqui" olha para trás com gratidão e para a frente com confiança. Os filisteus não voltaram enquanto Samuel viveu, e ele julgou Israel indo a Betel, Gilgal e Mispa e voltando a Ramá (1Sm 7:13-17).'], src:'Gn 28:18-22; Js 4:6-7; 1Sm 4:1; 7:12-17; Matthew Henry, Comentário sobre 1 Samuel 7.'}
 },
 endTitle:'Até aqui nos ajudou o Senhor', endText:'Durante vinte anos a arca ficou em Quiriate-Jearim, e Israel lamentava. Samuel disse: se voltais ao Senhor de todo o coração, tirai os deuses estranhos e servi só a ele. O povo deixou os ídolos, reuniu-se em Mispa, derramou água diante do Senhor, jejuou e confessou: pecamos. Quando os filisteus atacaram, o Senhor trovejou e os pôs em fuga. Samuel ergueu uma pedra e a chamou Ebenézer: até aqui nos ajudou o Senhor.',
 events:[['Vinte anos de lamento','1Sm 7:2'],['Tirai os deuses estranhos','1Sm 7:3'],['Água derramada em Mispa','1Sm 7:6'],['Não cesses de clamar','1Sm 7:8'],['O Senhor troveja','1Sm 7:10'],['Ebenézer','1Sm 7:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Aquele que em vós começou a boa obra a aperfeiçoará até ao Dia de Jesus Cristo.','Fp 1:6'],['A oração feita por um justo pode muito em seus efeitos.','Tg 5:16'],['Chegai-vos a Deus, e ele se chegará a vós.','Tg 4:8']]},
 promessa:{t:'O Senhor ajuda o povo que volta para ele de todo o coração', ref:'1Sm 7:3,12'},
 versiculo:{v:'Até aqui nos ajudou o Senhor', ref:'1Sm 7:12'},
 conversa:['O que Samuel mandou tirar? (1Sm 7:3)','O que o povo fez em Mispa? (1Sm 7:6)','O que quer dizer Ebenézer? (1Sm 7:12)'],
 read:'Leiam 1 Samuel 7:3-12 e Tiago 4:8. Perguntem: qual é o meu Ebenézer? Onde posso dizer "até aqui o Senhor me ajudou"?',
 estudo:{
  leitura:'1 Samuel 4:1-3; 7; Joel 2:12-13; Tiago 4:7-10; 5:16',
  interpretar:[
   {q:'Qual a diferença entre 1Sm 4 e 1Sm 7?',
    ops:['No 4 usaram a arca como amuleto; no 7 se arrependeram e oraram','No 4 tinham poucos soldados; no 7 os vizinhos vieram ajudar na luta','No 4 Samuel comandou a luta; no 7 foi Eli quem orou pelo povo'],
    com:'Em 4:3, "tragamos a arca"; em 7:3-6, "tirai os deuses... pecamos". O mesmo inimigo, resultado oposto.', refs:'1Sm 4:3; 7:3-6'},
   {q:'O que significa derramar água diante do Senhor?',
    com:'Um gesto de humilhação e de coração derramado, junto com jejum e confissão (1Sm 7:6; Lm 2:19).', refs:'1Sm 7:6; Lm 2:19'},
   {q:'Por que Samuel ergueu uma pedra?',
    ops:['Para lembrar que a vitória foi ajuda de Deus','Para marcar a sepultura dos que morreram na luta','Para servir de altar a todos os povos vizinhos'],
    com:'Até aqui nos ajudou o Senhor (1Sm 7:12). Memoriais ajudam o povo a não esquecer.', refs:'Js 4:6-7; 1Sm 7:12'}
  ],
  comparar:{t:'pedras de memória', passagens:[
    {ref:'Gn 28:18', t:'Tomou a pedra que tinha posto por sua cabeceira e a pôs por coluna.'},
    {ref:'Js 4:7', t:'Estas pedras serão para sempre por memorial aos filhos de Israel.'},
    {ref:'1Sm 7:12', t:'E chamou o seu nome Ebenézer, e disse: Até aqui nos ajudou o Senhor.'}],
   q:'O que essas passagens mostram?',
   com:'O povo de Deus marca as ajudas do Senhor para lembrar e contar aos filhos.'},
  cristo:'Samuel intercedeu enquanto o povo se arrependia, e Deus os livrou. Jesus é o Intercessor perfeito, que vive sempre para interceder por nós (Hb 7:25). E ele é a Pedra viva, a maior ajuda de Deus (1Pe 2:4-6): em Cristo podemos dizer não só "até aqui", mas também "até o fim" (Fp 1:6).',
  aplicar:['Escreva o seu "Ebenézer": uma ajuda de Deus que você não quer esquecer.','Que "deus estranho" precisa sair da sua casa antes da próxima batalha?']
 }});

/* ===================== 1Sm 8 ===================== */
CAPS.push({...ERA, id:'sm-06', title:'1 Samuel 8: dá-nos um rei', ref:'1Sm 8',
 scenes:[
  {place:'Os filhos de Samuel', ref:'1Sm 8:1-5', bg:'portas', cue:'sonho', flags:{gente:[{...SAMV, x:140},{id:'anciao',nm:'Ancião',k:'old',r:'laD',x:220},{id:'anciao',nm:'Ancião',k:'old',r:'laB',x:280}]},
   hot:[{n:'pedido',x:300,y:240,label:'Como todas as nações'}], beats:[
    {nar:'Sendo Samuel já velho, constituiu os seus filhos por juízes. Porém seus filhos não andaram pelos caminhos dele; antes, se inclinaram à avareza, e tomaram presentes, e perverteram o direito.', ref:'1Sm 8:1-3'},
    {game:'lacuna', w:'avareza', ops:['oração','guerra']},
    {who:'Os anciãos de Israel', t:'Eis que já estás velho, e teus filhos não andam nos teus caminhos; constitui-nos, pois, agora um rei sobre nós, para que ele nos julgue, como o têm todas as nações.', ref:'1Sm 8:5'},
    {game:'texto', q:'Qual era o problema real do pedido?', ops:['Queriam ser como as nações, rejeitando o Senhor como Rei','Queriam um juiz honesto','Queriam voltar ao Egito'], ref:'1Sm 8:5,7', tip:'"Como o têm todas as nações."'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A mim me têm rejeitado', ref:'1Sm 8:6-9', bg:'mispe', cue:'luto', flags:{gente:[{...SAMV, x:200}]},
   hot:[{n:'rejeitado',x:300,y:240,label:'Não a ti'}], beats:[
    {nar:'Esta palavra pareceu mal aos olhos de Samuel, e Samuel orou ao Senhor.', ref:'1Sm 8:6'},
    {who:'O Senhor', t:'Ouve a voz do povo em tudo quanto te disserem, pois não te têm rejeitado a ti; antes, a mim me têm rejeitado, para eu não reinar sobre eles.', ref:'1Sm 8:7'},
    {game:'lacuna', w:'rejeitado', ops:['honrado','buscado']},
    {game:'texto', q:'O que Samuel fez quando o pedido lhe pareceu mal?', ops:['Orou ao Senhor','Expulsou os anciãos','Desistiu de julgar'], ref:'1Sm 8:6', tip:'Levou a dor a Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O direito do rei', ref:'1Sm 8:10-22', bg:'portas', cue:'luto', flags:{gente:[{...SAMV, x:140},...POVO.slice(0,2).map((h,i) => ({...h, x:230 + i*50}))]},
   hot:[{n:'direito',x:300,y:240,label:'Tomará, tomará, tomará'}], beats:[
    {nar:'Samuel lhes disse o direito do rei: ele tomará os vossos filhos para os seus carros, as vossas filhas para perfumistas e cozinheiras, os vossos melhores campos e vinhas, e o dízimo das vossas sementes e dos vossos rebanhos; e vós lhe sereis por servos.', ref:'1Sm 8:11-17'},
    {who:'O povo', t:'Não, mas haverá sobre nós um rei. E nós também seremos como todas as outras nações; e o nosso rei nos julgará, e sairá adiante de nós, e fará as nossas guerras.', ref:'1Sm 8:19-20'},
    {game:'lacuna', w:'nações', ops:['tribos','famílias']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Os filhos de Samuel se corrompem','Os anciãos pedem um rei','Samuel ora','O Senhor: a mim me rejeitaram','Samuel avisa: o rei tomará','O povo insiste: haverá um rei'], ref:'1Sm 8', done:'Deus deu o que pediram, mas o pedido revelava um coração que não queria Deus como Rei.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não te têm rejeitado a ti; antes, a mim me têm rejeitado', ref:'1Sm 8:7'}
  ]}
 ],
 notes:{
  pedido:{tipo:'hist', t:'Como todas as nações', p:['Os filhos de Samuel, Joel e Abias, julgavam em Berseba e aceitavam suborno (1Sm 8:1-3). Os anciãos tinham motivos reais, mas a solução que pediram revelou o coração: um rei como o das nações (1Sm 8:5).','Henry resume o capítulo: os israelitas pedem um rei. A lei já previa um rei escolhido por Deus, sujeito à lei (Dt 17:14-20). O problema não era ter rei, mas querer um rei para não depender do Senhor.'], src:'Dt 17:14-20; Jz 8:22-23; 1Sm 8:1-5; Matthew Henry, Comentário sobre 1 Samuel 8.'},
  rejeitado:{tipo:'teo', t:'Não a ti', p:['Samuel se sentiu rejeitado, mas orou (1Sm 8:6). Deus o consolou: não rejeitaram a ti, mas a mim (1Sm 8:7). Era a mesma história desde o Egito: deixaram-me e serviram a outros deuses (1Sm 8:8).','O que Gideão disse em Juízes ("o Senhor sobre vós dominará", Jz 8:23) o povo agora recusa. Deus deu o rei, mas com aviso: protestarás contra eles (1Sm 8:9).'], src:'Jz 8:23; 1Sm 8:6-9; 10:19; 12:12; Os 13:10-11.'},
  direito:{tipo:'teo', t:'Tomará, tomará, tomará', p:['O verbo "tomará" se repete: filhos, filhas, campos, vinhas, servos, gado, o dízimo (1Sm 8:11-17). O rei que eles imaginavam dar segurança custaria a liberdade. Salomão cumpriria quase tudo isso (1Rs 4:7; 12:4).','Henry observa que o povo foi teimoso e insistente no pedido. Eles queriam um rei que "saísse adiante" nas guerras (1Sm 8:20), esquecendo que o Senhor saíra adiante deles desde o mar Vermelho.'], src:'1Sm 8:10-22; 1Rs 4:7; 12:4; Matthew Henry, Comentário sobre 1 Samuel 8.'}
 },
 endTitle:'Dá-nos um rei', endText:'Samuel envelheceu, e os filhos dele, que eram juízes, aceitavam suborno. Os anciãos vieram a Ramá: dá-nos um rei, como todas as nações. Samuel ficou triste e orou. Deus respondeu: não rejeitaram a ti, rejeitaram a mim, para que eu não reine sobre eles. Samuel avisou o que um rei faria: tomará os filhos, as filhas, os campos e o dízimo. O povo insistiu: queremos um rei, como as nações. E Deus disse: dá-lhes um rei.',
 events:[['Os filhos de Samuel corrompidos','1Sm 8:3'],['Dá-nos um rei','1Sm 8:5'],['Samuel ora','1Sm 8:6'],['A mim me têm rejeitado','1Sm 8:7'],['O direito do rei','1Sm 8:11'],['Haverá sobre nós um rei','1Sm 8:19']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não queremos que este reine sobre nós.','Lc 19:14'],['Não temos rei, senão o César.','Jo 19:15'],['O meu Reino não é deste mundo.','Jo 18:36']]},
 promessa:{t:'O Senhor continua Rei, mesmo quando é rejeitado', ref:'1Sm 8:7; Sl 93:1'},
 versiculo:{v:'Não te têm rejeitado a ti; antes, a mim me têm rejeitado', ref:'1Sm 8:7'},
 conversa:['O que os filhos de Samuel faziam? (1Sm 8:3)','O que os anciãos pediram? (1Sm 8:5)','Quem o povo rejeitou de verdade? (1Sm 8:7)'],
 read:'Leiam 1 Samuel 8:4-9,19-20 e João 18:36. Perguntem: em que área eu quero "ser como todos" em vez de ter Deus como Rei?',
 estudo:{
  leitura:'Deuteronômio 17:14-20; Juízes 8:22-23; 1 Samuel 8; Oseias 13:9-11; João 18:33-37; 19:15',
  interpretar:[
   {q:'Ter um rei era pecado em si mesmo?',
    ops:['Não; o pecado era querer um rei como as nações, para não depender do Senhor','Sim; a lei de Moisés proibia que Israel tivesse um rei em qualquer tempo da história','Não; o pecado era querer um rei da tribo de Benjamim em vez de um rei da tribo de Efraim'],
    com:'A lei previa um rei escolhido por Deus (Dt 17:14-15). O pecado estava no motivo: como todas as nações (1Sm 8:5,20).', refs:'Dt 17:14-20; 1Sm 8:5,7,20'},
   {q:'Como Deus consolou Samuel?',
    com:'Mostrando que a rejeição era contra Deus, não contra ele (1Sm 8:7). O servo fiel não precisa levar sozinho a rejeição.', refs:'1Sm 8:6-8; Lc 10:16'},
   {q:'Por que Deus deu o que pediram?',
    ops:['Às vezes Deus entrega o povo ao que ele insiste em querer, com as consequências','Deus achou que o pedido era bom e quis premiar o povo pela sua grande sabedoria','Deus não tinha pensado nisso antes e aceitou a ideia dos anciãos de Israel'],
    com:'Ouve a sua voz e constitui-lhes rei (1Sm 8:22). Mais tarde: dei-te um rei na minha ira (Os 13:11).', refs:'1Sm 8:9,22; Sl 106:15; Os 13:11'}
  ],
  comparar:{t:'rejeitar o Rei', passagens:[
    {ref:'1Sm 8:7', t:'A mim me têm rejeitado, para eu não reinar sobre eles.'},
    {ref:'Lc 19:14', t:'Não queremos que este reine sobre nós.'},
    {ref:'Jo 19:15', t:'Não temos rei, senão o César.'}],
   q:'O que essas passagens mostram?',
   com:'O coração humano rejeitou o Senhor como Rei em Ramá e de novo diante de Pilatos.'},
  cristo:'Israel rejeitou o Senhor como Rei para ser como as nações, e o rei que veio tomou muito deles. Deus, porém, não desistiu: prometeu um Rei segundo o seu coração, da casa de Davi. Esse Rei veio em Jesus e também foi rejeitado ("não temos rei senão César", Jo 19:15), mas em vez de tomar, ele deu a própria vida pelo seu povo (Mc 10:45).',
  aplicar:['Em que área você tem dito "quero ser como todos" em vez de seguir a Deus?','Ore entregando de novo a Jesus o trono do seu coração.']
 }});

})();
