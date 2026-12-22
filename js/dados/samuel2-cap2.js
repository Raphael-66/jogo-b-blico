/* 2 Samuel capítulo por capítulo, lote 2: 2Sm 10 – 24 e a revisão. */
window.CAPS = window.CAPS || [];
(function(){
const DAVI = {id:'davi', nm:'Davi', r:'laE'}, DAVIV = {id:'davi', nm:'Davi', k:'old', r:'laE'}, JOABE = {id:'joabe', nm:'Joabe', r:'laD'};
const NATA = {id:'nata', nm:'Natã', k:'old', r:'laA'}, URIAS = {id:'urias', nm:'Urias', r:'laC'}, ABSALAO = {id:'absalao', nm:'Absalão', r:'laB'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:120},{id:'povo',nm:'Israelita',r:'laA',x:200},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:270}];
const ERA = {era:'reino', eraName:'O reino: Samuel, Saul e Davi'};

/* ===================== 2Sm 10–11 ===================== */
CAPS.push({...ERA, id:'s2-07', title:'2 Samuel 10–11: Davi e Bate-Seba', ref:'2Sm 10–11',
 scenes:[
  {place:'Davi ficou em Jerusalém', ref:'2Sm 10:1 – 11:1', bg:'campina', cue:'sonho', flags:{gente:[{...JOABE, x:170},...POVO.slice(0,2).map((h,i) => ({...h, x:240 + i*50}))]},
   hot:[{n:'guerra',x:300,y:240,label:'No tempo em que os reis saem'}], beats:[
    {who:'Joabe', t:'Esforça-te, e esforcemo-nos pelo nosso povo e pelas cidades de nosso Deus; e faça o Senhor o que bem parecer aos seus olhos.', ref:'2Sm 10:12'},
    {nar:'E aconteceu que, tendo decorrido um ano, no tempo em que os reis saem à guerra, enviou Davi a Joabe, e a todo o Israel, e destruíram os filhos de Amom. Davi, porém, ficou em Jerusalém.', ref:'2Sm 11:1'},
    {game:'lacuna', w:'Jerusalém', ops:['Hebrom','Gate']},
    {game:'texto', q:'Onde Davi devia estar e onde estava?', ops:['Devia estar na guerra, mas ficou em casa','Devia estar em casa e foi à guerra','Estava no templo'], ref:'2Sm 11:1', tip:'O primeiro passo da queda.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O terraço', ref:'2Sm 11:2-5', bg:'portas', cue:'luto', flags:{noite:true, gente:[{...DAVI, x:200}]},
   hot:[{n:'olhar',x:300,y:240,label:'Viu, mandou, tomou'}], beats:[
    {nar:'Levantou-se Davi do seu leito, e andava passeando no terraço da casa real, e viu do terraço uma mulher que se estava lavando; e era esta mulher mui formosa. Disseram: é Bate-Seba, mulher de Urias, o heteu. Então, Davi mandou mensageiros, e a trouxe, e se deitou com ela.', kid:'Davi passeava no terraço do palácio e viu uma mulher muito bonita, Bate-Seba, que era casada com Urias. Mesmo sabendo disso, Davi mandou buscá-la e pecou com ela.', ref:'2Sm 11:2-4'},
    {game:'lacuna', w:'terraço', ops:['campo','templo']},
    {nar:'E a mulher concebeu, e mandou dizer a Davi: pejada estou.', kid:'Depois, Bate-Seba mandou avisar a Davi que estava esperando um filho.', ref:'2Sm 11:5'},
    {game:'texto', q:'O que Davi soube antes de mandar buscá-la?', ops:['Que ela era casada com Urias','Que ela era filisteia','Que ela era viúva'], ref:'2Sm 11:3', tip:'Ele podia ter parado ali.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A carta de Urias', ref:'2Sm 11:6-27', bg:'portas', cue:'luto', flags:{gente:[{...URIAS, x:200}]},
   hot:[{n:'urias',x:300,y:240,label:'Pareceu mal aos olhos do Senhor'}], beats:[
    {who:'Urias', t:'A arca, e Israel, e Judá ficam em tendas, e Joabe, meu senhor, e os servos do meu senhor estão acampados no campo; e hei de eu entrar na minha casa?', ref:'2Sm 11:11'},
    {nar:'Davi escreveu uma carta a Joabe e a mandou pela mão de Urias: ponde Urias na frente da maior força da peleja, e retirai-vos de detrás dele, para que seja ferido e morra. E morreu também Urias, o heteu. Porém esta coisa que Davi fez pareceu mal aos olhos do Senhor.', ref:'2Sm 11:14-17,27'},
    {game:'lacuna', w:'carta', ops:['espada','coroa']},
    {game:'ordem', prompt:'Ponha a queda em ordem.', items:['Davi fica em Jerusalém','Passeia no terraço e vê','Pergunta e manda buscar','Tenta encobrir com Urias','Manda a carta a Joabe','Urias morre na batalha'], ref:'2Sm 11', done:'Um pecado puxou outro: ociosidade, olhar, desejo, adultério, mentira, assassinato. E Deus viu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Porém esta coisa que Davi fez pareceu mal aos olhos do Senhor', ref:'2Sm 11:27'}
  ]}
 ],
 notes:{
  guerra:{tipo:'hist', t:'No tempo em que os reis saem', p:['Hanum, rei de Amom, humilhou os mensageiros de paz de Davi rapando metade da barba deles (2Sm 10:1-5). Veio a guerra contra Amom e os sírios, e Joabe animou o exército confiando no Senhor (2Sm 10:12).','No ano seguinte, na primavera, quando os reis iam à guerra, Davi mandou o exército cercar Rabá, mas ficou em casa (2Sm 11:1). Henry aponta a origem: o amor ao conforto; a ociosidade dá grande vantagem ao tentador.'], src:'2Sm 10:1 – 11:1; 1Cr 19–20; Matthew Henry, Comentário sobre 2 Samuel 11.'},
  olhar:{tipo:'teo', t:'Viu, mandou, tomou', p:['Davi viu, perguntou, soube que ela era casada e, mesmo assim, mandou buscar (2Sm 11:2-4). Henry comenta que ele não tinha feito, como Jó, uma aliança com os seus olhos, ou naquele momento a esquecera (Jó 31:1).','O rei usou o poder para tomar o que não era seu, exatamente o que Samuel avisara que os reis fariam (1Sm 8:11-17). A Bíblia não esconde o pecado dos seus heróis: Davi, o homem segundo o coração de Deus, caiu feio.'], src:'Jó 31:1; 1Sm 8:11-17; 2Sm 11:2-5; Tg 1:14-15; Matthew Henry, Comentário sobre 2 Samuel 11.'},
  urias:{tipo:'teo', t:'Pareceu mal aos olhos do Senhor', p:['Davi tentou encobrir trazendo Urias para casa, mas o soldado estrangeiro, um heteu, foi mais fiel que o rei: não dormiria em casa enquanto a arca e os companheiros estavam no campo (2Sm 11:8-13).','Então Davi mandou, pela mão do próprio Urias, a carta da sua morte (2Sm 11:14-15). Tudo parecia resolvido, mas o capítulo termina com a frase que muda tudo: pareceu mal aos olhos do Senhor (2Sm 11:27).'], src:'Nm 32:23; 2Sm 11:6-27; Hb 4:13.'}
 },
 endTitle:'Pareceu mal aos olhos do Senhor', endText:'Na época em que os reis iam à guerra, Davi mandou o exército e ficou em Jerusalém. Passeando no terraço, viu Bate-Seba, mulher de Urias, e, mesmo sabendo que ela era casada, mandou buscá-la e pecou com ela. Quando ela ficou grávida, Davi tentou encobrir chamando Urias para casa, mas o soldado fiel não quis descansar enquanto os outros lutavam. Então Davi mandou Joabe pôr Urias na frente da batalha para morrer. Mas aquilo pareceu mal aos olhos do Senhor.',
 events:[['A guerra contra Amom','2Sm 10:6'],['Davi fica em Jerusalém','2Sm 11:1'],['O terraço','2Sm 11:2'],['Urias não vai para casa','2Sm 11:11'],['A carta a Joabe','2Sm 11:14'],['Pareceu mal ao Senhor','2Sm 11:27']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Cada um é tentado, quando atraído e engodado pela sua própria concupiscência.','Tg 1:14'],['Aquele, pois, que cuida estar em pé, olhe não caia.','1Co 10:12'],['Não há criatura alguma encoberta diante dele.','Hb 4:13']]},
 promessa:{t:'Nada fica escondido dos olhos do Senhor', ref:'2Sm 11:27; Hb 4:13'},
 versiculo:{v:'Porém esta coisa que Davi fez pareceu mal aos olhos do Senhor', ref:'2Sm 11:27'},
 conversa:['Onde Davi ficou quando devia ir à guerra? (2Sm 11:1)','Por que Urias não foi para casa? (2Sm 11:11)','O que Deus achou do que Davi fez? (2Sm 11:27)'],
 read:'Leiam 2 Samuel 11:1-5,27 e Tiago 1:13-15. Perguntem: qual é o meu "terraço", o lugar onde fico mais vulnerável?',
 estudo:{
  leitura:'2 Samuel 10–11; Jó 31:1; Provérbios 6:27-29; Tiago 1:13-15; 1 Coríntios 10:12-13; Hebreus 4:13',
  interpretar:[
   {q:'Onde começou a queda de Davi?',
    ops:['Em ficar em casa quando devia estar no seu dever','Em ir para a guerra sem consultar o Senhor','Em tomar o trono antes de Saul morrer'],
    com:'Davi, porém, ficou em Jerusalém (2Sm 11:1). A ociosidade abriu a porta (Henry).', refs:'2Sm 11:1-2'},
   {q:'Como um pecado levou a outro?',
    com:'Olhar, desejar, tomar, encobrir, mentir e matar (2Sm 11:2-17). A concupiscência dá à luz o pecado, e o pecado, a morte (Tg 1:15).', refs:'2Sm 11:2-17; Tg 1:14-15'},
   {q:'O que a fidelidade de Urias revela?',
    ops:['Que o estrangeiro foi mais fiel a Deus e ao rei do que o próprio rei','Que o soldado já sabia do plano de Davi e aceitou morrer para proteger o rei','Que os estrangeiros não entendiam as ordens do rei e por isso desobedeciam'],
    com:'A arca, e Israel, e Judá ficam em tendas... e hei de eu entrar na minha casa? (2Sm 11:11).', refs:'2Sm 11:8-13; 23:39'}
  ],
  comparar:{t:'a tentação', passagens:[
    {ref:'2Sm 11:2', t:'Viu do terraço uma mulher que se estava lavando.'},
    {ref:'Jó 31:1', t:'Fiz concerto com os meus olhos.'},
    {ref:'Mt 5:28', t:'Qualquer que atentar numa mulher para a cobiçar já em seu coração cometeu adultério com ela.'}],
   q:'O que essas passagens mostram?',
   com:'A batalha contra o pecado começa nos olhos e no coração, antes das ações.'},
  cristo:'Davi, o rei, usou o poder para tomar a mulher de outro e mandar um inocente à morte. Jesus, o Rei verdadeiro, usou o seu poder para se dar: tomou o lugar dos culpados e morreu como o inocente, para que pecadores como Davi fossem perdoados (1Pe 2:22-24). Nada fica escondido de Deus, mas em Cristo há perdão para tudo o que é confessado (1Jo 1:9).',
  aplicar:['Identifique o seu "terraço" (lugar, hora, aparelho) e faça um "concerto com os olhos" sobre ele.','Há algo que você tenta encobrir? Leve hoje a Deus antes que vire uma cadeia de pecados.']
 }});

/* ===================== 2Sm 12 ===================== */
CAPS.push({...ERA, id:'s2-08', title:'2 Samuel 12: Natã, tu és este homem', ref:'2Sm 12',
 scenes:[
  {place:'A cordeirinha', ref:'2Sm 12:1-6', bg:'tendas', cue:'sonho', flags:{ovelhas:true, gente:[{...NATA, x:150},{...DAVI, x:240}]},
   hot:[{n:'parabola',x:300,y:240,label:'Uma só cordeirinha'}], beats:[
    {nar:'O Senhor enviou Natã a Davi. Ele contou: havia numa cidade dois homens, um rico e outro pobre. O rico tinha muitíssimas ovelhas; o pobre tinha uma só cordeirinha, que criara como filha. Chegando uma visita, o rico tomou a cordeirinha do pobre e a preparou.', ref:'2Sm 12:1-4'},
    {game:'lacuna', w:'cordeirinha', ops:['vaca','vinha']},
    {who:'Davi', t:'Vive o Senhor, que digno de morte é o homem que fez isso.', ref:'2Sm 12:5'},
    {game:'texto', q:'Por que Natã contou uma história em vez de acusar direto?', ops:['Para que Davi julgasse o pecado antes de perceber que era o dele','Para distrair o rei','Porque tinha medo de falar'], ref:'2Sm 12:1-7', tip:'Davi pronunciou a própria sentença.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Tu és este homem', ref:'2Sm 12:7-14', bg:'tendas', cue:'luto', flags:{gente:[{...NATA, x:150},{...DAVI, x:240}]},
   hot:[{n:'confissao',x:300,y:240,label:'Pequei contra o Senhor'}], beats:[
    {who:'Natã', t:'Tu és este homem. Por que, pois, desprezaste a palavra do Senhor, fazendo o mal diante de seus olhos?', ref:'2Sm 12:7,9'},
    {who:'Davi', t:'Pequei contra o Senhor.', ref:'2Sm 12:13'},
    {who:'Natã', t:'Também o Senhor traspassou o teu pecado; não morrerás.', ref:'2Sm 12:13'},
    {game:'lacuna', w:'traspassou', ops:['guardou','esqueceu']},
    {game:'texto', q:'O que Davi fez ao ser confrontado?', ops:['Confessou sem desculpas','Mandou prender Natã','Culpou Bate-Seba'], ref:'2Sm 12:13; Sl 51', tip:'Duas palavras no hebraico.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Jedidias', ref:'2Sm 12:15-31', bg:'tendas', cue:'alianca', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'filho',x:300,y:240,label:'Eu irei a ela'}], beats:[
    {nar:'O menino adoeceu, e Davi jejuou e se deitou em terra. Ao sétimo dia, o menino morreu. Então, Davi se levantou, lavou-se, entrou na Casa do Senhor e adorou.', ref:'2Sm 12:16-20'},
    {who:'Davi', t:'Poderei eu fazê-la voltar? Eu irei a ela, porém ela não voltará para mim.', ref:'2Sm 12:23'},
    {game:'lacuna', w:'voltar', ops:['crescer','reinar']},
    {nar:'Depois, Bate-Seba teve um filho, e chamou o seu nome Salomão; e o Senhor o amou e mandou chamá-lo Jedidias, amado do Senhor.', ref:'2Sm 12:24-25'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Deus envia Natã','A parábola da cordeirinha','Digno de morte é esse homem!','Tu és este homem','Pequei contra o Senhor','Nasce Salomão, amado do Senhor'], ref:'2Sm 12', done:'O pecado teve consequências, mas Deus perdoou e ainda deu um filho amado, de quem viria a linhagem do Messias.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Pequei contra o Senhor... Também o Senhor traspassou o teu pecado', ref:'2Sm 12:13'}
  ]}
 ],
 notes:{
  parabola:{tipo:'teo', t:'Uma só cordeirinha', p:['Natã era profeta e amigo do rei (2Sm 7:2). Foi enviado pelo Senhor, e usou uma parábola de pastor para alcançar o coração do ex-pastor (2Sm 12:1-4). Henry diz que por essa parábola Natã arrancou de Davi uma sentença contra si mesmo.','Davi se irou e sentenciou: digno de morte, e pagará quatro vezes (2Sm 12:5-6; Êx 22:1). Ele viu o pecado no outro com clareza, mas não no próprio espelho.'], src:'Êx 22:1; 2Sm 12:1-6; Mt 7:3-5; Matthew Henry, Comentário sobre 2 Samuel 12.'},
  confissao:{tipo:'teo', t:'Pequei contra o Senhor', p:['"Tu és este homem" (2Sm 12:7). Deus lembrou tudo o que dera a Davi e perguntou: por que desprezaste a minha palavra? (2Sm 12:7-9). A espada não se apartaria da sua casa (2Sm 12:10-12).','Henry observa que Davi não disse uma palavra para se desculpar ou diminuir o pecado, mas o confessou livremente. O perdão foi imediato: o Senhor traspassou o teu pecado (2Sm 12:13). O Salmo 51 é a oração deste momento, e o Salmo 32 canta o alívio do perdão.'], src:'2Sm 12:7-14; Sl 32; 51; 1Jo 1:9; Matthew Henry, Comentário sobre 2 Samuel 12.'},
  filho:{tipo:'teo', t:'Eu irei a ela', p:['O perdão não apagou todas as consequências: o filho adoeceu e morreu (2Sm 12:14-18). Davi jejuou enquanto havia esperança e, depois, se levantou e adorou (2Sm 12:20).','A frase "eu irei a ela, porém ela não voltará para mim" (2Sm 12:23) tem consolado muitos pais. Depois Deus deu Salomão, a quem chamou Jedidias, "amado do Senhor" (2Sm 12:24-25). Da mulher de Urias viria a linhagem de Jesus (Mt 1:6).'], src:'2Sm 12:15-25; Mt 1:6; Rm 5:20.'}
 },
 endTitle:'Tu és este homem', endText:'O Senhor enviou o profeta Natã a Davi. Natã contou a história de um rico que tomou a única cordeirinha de um pobre. Davi se irou: esse homem merece morrer! Natã disse: tu és este homem. Davi não se desculpou: pequei contra o Senhor. E Natã respondeu: o Senhor perdoou o teu pecado; não morrerás. O filho de Bate-Seba morreu, e Davi adorou ao Senhor. Depois nasceu Salomão, a quem Deus chamou Jedidias, amado do Senhor.',
 events:[['Deus envia Natã','2Sm 12:1'],['A cordeirinha do pobre','2Sm 12:3'],['Digno de morte!','2Sm 12:5'],['Tu és este homem','2Sm 12:7'],['Pequei contra o Senhor','2Sm 12:13'],['Jedidias, amado do Senhor','2Sm 12:25']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar.','1Jo 1:9'],['E Davi gerou a Salomão da que foi mulher de Urias.','Mt 1:6'],['Onde o pecado abundou, superabundou a graça.','Rm 5:20']]},
 promessa:{t:'O Senhor perdoa quem confessa', ref:'2Sm 12:13; 1Jo 1:9'},
 versiculo:{v:'Pequei contra o Senhor... Também o Senhor traspassou o teu pecado', ref:'2Sm 12:13'},
 conversa:['Que história Natã contou? (2Sm 12:1-4)','O que Natã disse a Davi? (2Sm 12:7)','Que nome Deus deu a Salomão? (2Sm 12:25)'],
 read:'Leiam 2 Samuel 12:1-13 e o Salmo 51:1-12. Perguntem: há algum pecado que eu vejo nos outros e não em mim?',
 estudo:{
  leitura:'2 Samuel 12; Salmo 32; 51; Mateus 1:6; 7:1-5; 1 João 1:8-9',
  interpretar:[
   {q:'Por que a parábola funcionou?',
    ops:['Davi julgou o pecado com clareza antes de ver que era o dele','Natã contou a história de um caso real que Davi já tinha julgado antes','Davi reconheceu logo que o homem rico era ele e tentou se defender'],
    com:'Digno de morte é o homem que fez isso (2Sm 12:5)... Tu és este homem (2Sm 12:7).', refs:'2Sm 12:1-7; Mt 7:3-5'},
   {q:'O que torna a confissão de Davi verdadeira?',
    com:'Ele não se desculpou nem culpou ninguém; reconheceu que pecou contra o Senhor (2Sm 12:13). O Salmo 51 mostra o coração quebrantado.', refs:'2Sm 12:13; Sl 51:3-4,17'},
   {q:'O perdão de Deus tirou todas as consequências?',
    ops:['Não: Davi foi perdoado, mas o pecado trouxe dor à sua casa','Sim: depois do perdão nada de ruim aconteceu mais na sua casa','Não: Davi não foi perdoado, e por isso perdeu o trono para sempre'],
    com:'O Senhor traspassou o teu pecado... todavia o filho morrerá; a espada não se apartará da tua casa (2Sm 12:10,13-14).', refs:'2Sm 12:10-14; Gl 6:7'}
  ],
  comparar:{t:'confissão', passagens:[
    {ref:'2Sm 12:13', t:'Pequei contra o Senhor.'},
    {ref:'Sl 51:4', t:'Contra ti, contra ti somente pequei.'},
    {ref:'1Jo 1:9', t:'Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar.'}],
   q:'O que essas passagens mostram?',
   com:'A confissão sincera encontra um Deus fiel para perdoar.'},
  cristo:'Davi merecia a morte que ele mesmo sentenciou, mas ouviu: não morrerás. Como Deus pôde perdoar? Porque outro morreria: o Filho de Davi, Jesus, levou a sentença no lugar do culpado (2Co 5:21). E da mulher de Urias, pela graça, veio a linhagem do Salvador (Mt 1:6).',
  aplicar:['Ore o Salmo 51 hoje, com as suas palavras.','Se alguém confrontar você com amor, responda como Davi, sem desculpas.']
 }});

/* ===================== 2Sm 13–14 ===================== */
CAPS.push({...ERA, id:'s2-09', title:'2 Samuel 13–14: Amnom, Tamar e Absalão', ref:'2Sm 13–14',
 scenes:[
  {place:'A espada na casa de Davi', ref:'2Sm 13:1-22', bg:'tendas', cue:'luto', flags:{gente:[{id:'tamar',nm:'Tamar',k:'woman',r:'laE',x:200}]},
   hot:[{n:'tamar',x:300,y:240,label:'Desolada'}], beats:[
    {nar:'Amnom, filho de Davi, forçou a sua meia-irmã Tamar, irmã de Absalão, e depois a odiou e a mandou embora. Tamar ficou desolada em casa de Absalão.', kid:'Amnom, filho de Davi, fez um mal terrível à sua meia-irmã Tamar e depois a mandou embora. Tamar ficou muito triste, morando na casa do irmão Absalão.', ref:'2Sm 13:1-20'},
    {game:'lacuna', w:'Tamar', ops:['Mical','Abigail']},
    {nar:'E, ouvindo o rei Davi todas estas coisas, muito se acendeu em ira; mas Absalão não falou com Amnom nem mal nem bem, porque o odiava.', ref:'2Sm 13:21-22'},
    {game:'texto', q:'O que Davi fez diante do crime?', ops:['Ficou irado, mas não fez justiça','Castigou Amnom','Exilou Amnom'], ref:'2Sm 13:21', tip:'A falta de ação abriu caminho para a vingança.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A vingança de Absalão', ref:'2Sm 13:23-39', bg:'tendas', cue:'luto', flags:{ovelhas:true, gente:[{...ABSALAO, x:200}]},
   hot:[{n:'absalao',x:300,y:240,label:'Dois anos depois'}], beats:[
    {nar:'Dois anos depois, na tosquia das ovelhas, Absalão convidou os filhos do rei e mandou os seus moços matarem Amnom. Absalão fugiu para Gesur e esteve ali três anos.', ref:'2Sm 13:23-38'},
    {game:'lacuna', w:'Gesur', ops:['Gaza','Hebrom']},
    {game:'texto', q:'Como Absalão respondeu ao silêncio do pai?', ops:['Fez justiça com as próprias mãos','Perdoou Amnom','Contou a Natã'], ref:'2Sm 13:28-29', tip:'A espada entrou na casa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Para que o desterrado volte', ref:'2Sm 14', bg:'portas', cue:'sonho', flags:{gente:[{...JOABE, x:150},{id:'tecoa',nm:'Mulher de Tecoa',k:'old',r:'laC',x:240}]},
   hot:[{n:'tecoa',x:300,y:240,label:'Deus projeta meios'}], beats:[
    {nar:'Joabe mandou uma mulher sábia de Tecoa contar ao rei uma história, para que ele trouxesse Absalão de volta. Ela disse: Deus não tira a vida, mas projeta meios para que o desterrado não fique de todo desterrado dele.', ref:'2Sm 14:1-14'},
    {game:'lacuna', w:'desterrado', ops:['pecador','soldado']},
    {nar:'Absalão voltou a Jerusalém, mas dois anos não viu a face do rei. Por fim, o rei beijou Absalão; porém o coração do filho já estava longe.', ref:'2Sm 14:24-33'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Amnom faz mal a Tamar','Davi se ira e não age','Absalão mata Amnom','Absalão foge para Gesur','A mulher de Tecoa fala ao rei','Absalão volta, sem ver o rei'], ref:'2Sm 13–14', done:'A espada anunciada por Natã entrou na casa de Davi. Faltou justiça, faltou perdão verdadeiro, e o filho ficou longe.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Deus projeta meios para que o desterrado não fique de todo desterrado dele', ref:'2Sm 14:14'}
  ]}
 ],
 notes:{
  tamar:{tipo:'hist', t:'Desolada', p:['Amnom, o primogênito, enganou e violentou Tamar, filha de Davi e irmã de Absalão (2Sm 13:1-14). O texto chama o que ele fez de loucura em Israel e mostra como o "amor" virou ódio logo depois (2Sm 13:12,15).','A Bíblia dá voz à vítima: Tamar rasgou a roupa, pôs cinza na cabeça e ficou desolada (2Sm 13:19-20). Davi se irou, mas não puniu o filho (2Sm 13:21). Era a espada anunciada por Natã entrando na casa (2Sm 12:10).'], src:'Dt 22:25-27; 2Sm 12:10; 13:1-22; Sl 34:18.'},
  absalao:{tipo:'teo', t:'Dois anos depois', p:['Absalão guardou o ódio por dois anos e matou Amnom numa festa de tosquia (2Sm 13:23-29). Depois fugiu para Gesur, terra do avô materno, por três anos (2Sm 13:37-38; 3:3).','Onde falta justiça de quem deveria agir, cresce a vingança. Davi chorou por Amnom e depois desejou ver Absalão (2Sm 13:36-39), mas não resolveu nada.'], src:'2Sm 3:3; 13:23-39; Rm 12:19.'},
  tecoa:{tipo:'teo', t:'Deus projeta meios', p:['Joabe usou uma mulher de Tecoa e uma história inventada, como Natã fizera, para fazer Davi decidir (2Sm 14:1-20). Ela disse uma frase bonita: Deus projeta meios para que o desterrado não fique de todo desterrado (2Sm 14:14).','Mas Absalão voltou sem arrependimento e sem reconciliação verdadeira: dois anos sem ver o rei, e depois um beijo formal (2Sm 14:24-33). Era belo e admirado (2Sm 14:25-26), mas o coração estava longe.'], src:'2Sm 14; Lc 15:20-24; 2Co 5:18-20.'}
 },
 endTitle:'A espada na casa', endText:'Como Natã avisara, a espada entrou na casa de Davi. Amnom fez um mal terrível à sua meia-irmã Tamar, e Davi se irou, mas não fez justiça. Dois anos depois, Absalão, irmão de Tamar, mandou matar Amnom e fugiu para Gesur. Joabe usou uma mulher de Tecoa para convencer o rei a trazer Absalão de volta: Deus faz meios para que o desterrado volte. Absalão voltou, mas o pai e o filho continuaram distantes.',
 events:[['O mal contra Tamar','2Sm 13:14'],['Davi se ira e não age','2Sm 13:21'],['A tosquia de Absalão','2Sm 13:28'],['Fuga para Gesur','2Sm 13:37'],['A mulher de Tecoa','2Sm 14:4'],['Absalão volta','2Sm 14:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Pais, não provoqueis a ira a vossos filhos.','Ef 6:4'],['Ainda estando ele longe, viu-o seu pai, e se moveu de íntima compaixão.','Lc 15:20'],['Deus estava em Cristo reconciliando consigo o mundo.','2Co 5:19']]},
 promessa:{t:'Deus faz meios para que o desterrado volte', ref:'2Sm 14:14'},
 versiculo:{v:'Deus projeta meios para que o desterrado não fique de todo desterrado dele', ref:'2Sm 14:14'},
 conversa:['O que Davi fez quando soube do mal contra Tamar? (2Sm 13:21)','Para onde Absalão fugiu? (2Sm 13:37)','O que a mulher de Tecoa disse sobre Deus? (2Sm 14:14)'],
 read:'Leiam 2 Samuel 14:14 e Lucas 15:11-24. Perguntem: como o perdão do Pai é diferente da volta fria de Absalão?',
 estudo:{
  leitura:'2 Samuel 12:10-12; 13–14; Salmo 34:18; Lucas 15:11-32; 2 Coríntios 5:17-21; Efésios 6:4',
  interpretar:[
   {q:'Qual foi a falha de Davi como pai e rei?',
    ops:['Ficou irado, mas não fez justiça nem cuidou da filha','Castigou os dois filhos com a morte sem ouvir ninguém da casa','Não soube de nada até que Absalão voltou de Gesur'],
    com:'Muito se acendeu em ira (2Sm 13:21), mas o texto não diz que agiu. Como Eli, não conteve o filho (1Sm 3:13).', refs:'1Sm 3:13; 2Sm 13:21'},
   {q:'Como este capítulo cumpre a palavra de Natã?',
    com:'A espada não se apartará da tua casa (2Sm 12:10): violência e morte entre os filhos de Davi (2Sm 13).', refs:'2Sm 12:10-11; 13'},
   {q:'Por que a frase da mulher de Tecoa é preciosa?',
    ops:['Mostra que Deus busca trazer de volta quem está longe','Mostra que Deus esquece para sempre quem foi mandado embora','Mostra que ela conhecia bem as leis do reino de Davi'],
    com:'Deus projeta meios para que o desterrado não fique de todo desterrado dele (2Sm 14:14).', refs:'2Sm 14:14; Lc 15:20; 2Co 5:19'}
  ],
  comparar:{t:'o filho que volta', passagens:[
    {ref:'2Sm 14:24', t:'Torne para sua casa, e não veja a minha face.'},
    {ref:'Lc 15:20', t:'Correndo, lançou-se-lhe ao pescoço, e o beijou.'},
    {ref:'2Co 5:19', t:'Deus estava em Cristo reconciliando consigo o mundo.'}],
   q:'O que essas passagens mostram?',
   com:'Davi recebeu o filho pela metade; o Pai do céu corre ao encontro e reconcilia de verdade, em Cristo.'},
  cristo:'Davi trouxe Absalão de volta sem reconciliação verdadeira, e o mal continuou. Deus fez o que a mulher de Tecoa só imaginou: criou o meio perfeito para o desterrado voltar. Esse meio é Jesus, que foi "desterrado" na cruz para que nós fôssemos trazidos para perto (Ef 2:13; 2Co 5:19-21).',
  aplicar:['Há alguém na sua família com quem a reconciliação ficou "pela metade"?','Se você conhece alguém ferido como Tamar, ouça e ajude a buscar proteção e justiça.']
 }});

/* ===================== 2Sm 15–17 ===================== */
CAPS.push({...ERA, id:'s2-10', title:'2 Samuel 15–17: a rebelião de Absalão; Davi foge', ref:'2Sm 15–17',
 scenes:[
  {place:'Furtava o coração', ref:'2Sm 15:1-12', bg:'portas', cue:'luto', flags:{gente:[{...ABSALAO, x:180},...POVO.slice(0,2).map((h,i) => ({...h, x:250 + i*50}))]},
   hot:[{n:'conspiracao',x:300,y:240,label:'Absalão reina em Hebrom'}], beats:[
    {nar:'Absalão se levantava de madrugada e parava junto ao caminho da porta; a todo homem que vinha a juízo dizia: ah! quem me dera ser juiz na terra! E assim furtava Absalão o coração dos homens de Israel.', ref:'2Sm 15:2-6'},
    {game:'lacuna', w:'coração', ops:['ouro','gado']},
    {nar:'Depois, em Hebrom, mandou tocar a trombeta: Absalão reina em Hebrom. E a conspiração se fortificava.', ref:'2Sm 15:10-12'},
    {game:'texto', q:'Como Absalão ganhou o povo?', ops:['Com promessas e bajulação à porta da cidade','Com milagres','Com uma vitória sobre os filisteus'], ref:'2Sm 15:2-6', tip:'Ele roubou corações, não os conquistou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O monte das Oliveiras', ref:'2Sm 15:13-37', bg:'estrada', cue:'luto', flags:{gente:[{...DAVIV, x:150},{id:'itai',nm:'Itai',r:'laC',x:230}]},
   hot:[{n:'fuga',x:300,y:240,label:'Eis-me aqui'}], beats:[
    {who:'Itai', t:'Vive o Senhor, e vive o rei, meu senhor, que em qualquer lugar em que estiver o rei, meu senhor, seja para morte seja para vida, aí certamente estará também o teu servo.', ref:'2Sm 15:21'},
    {who:'Davi', t:'Torna a levar a arca de Deus à cidade; se achar graça aos olhos do Senhor, ele me tornará a trazer. Se disser: não tenho prazer em ti, eis-me aqui; faça de mim como parecer bem aos seus olhos.', ref:'2Sm 15:25-26'},
    {game:'lacuna', w:'arca', ops:['espada','coroa']},
    {nar:'E subiu Davi pela subida das Oliveiras, subindo e chorando, com a cabeça coberta e os pés descalços.', ref:'2Sm 15:30'},
    {game:'texto', q:'Por que Davi mandou a arca de volta?', ops:['Não quis usar Deus como amuleto; entregou-se à vontade dele','Porque pesava demais','Porque Absalão pediu'], ref:'2Sm 15:25-26', tip:'Lembra 1Sm 4?'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Deixai-o', ref:'2Sm 16 – 17', bg:'deserto', cue:'sonho', flags:{gente:[{...DAVIV, x:150},{id:'simei',nm:'Simei',r:'laD',x:250}]},
   hot:[{n:'simei',x:300,y:240,label:'O Senhor olhará para a minha miséria'}], beats:[
    {nar:'Simei, da casa de Saul, saiu amaldiçoando Davi e atirando pedras. Abisai quis matá-lo, mas o rei disse:', ref:'2Sm 16:5-10'},
    {who:'Davi', t:'Deixai-o; que amaldiçoe. Porventura, o Senhor olhará para a minha miséria e me pagará com bem a sua maldição deste dia.', ref:'2Sm 16:11-12'},
    {game:'lacuna', w:'miséria', ops:['riqueza','vitória']},
    {nar:'Husai frustrou o conselho de Aitofel, porque o Senhor o ordenara, para aniquilar o bom conselho de Aitofel, para que o Senhor trouxesse o mal sobre Absalão.', ref:'2Sm 17:14'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Absalão furta o coração do povo','Absalão reina em Hebrom','Davi foge de Jerusalém','Itai: onde estiver o rei, ali estarei','Davi chora no monte das Oliveiras','Simei amaldiçoa Davi'], ref:'2Sm 15–17', done:'O rei expulso pelo filho subiu o monte das Oliveiras chorando, sem se vingar, entregando-se nas mãos de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eis-me aqui; faça de mim como parecer bem aos seus olhos', ref:'2Sm 15:26'}
  ]}
 ],
 notes:{
  conspiracao:{tipo:'hist', t:'Absalão reina em Hebrom', p:['Absalão, bonito e popular (2Sm 14:25), ficava à porta da cidade, onde se julgavam as causas, criticando a justiça do pai e se oferecendo como juiz (2Sm 15:2-6). Em quatro anos (ou quarenta, segundo alguns manuscritos) roubou o coração do povo.','Foi a Hebrom, a primeira capital de Davi, e se proclamou rei (2Sm 15:7-12). Até Aitofel, o conselheiro mais respeitado, avô de Bate-Seba, se juntou a ele (2Sm 15:12; 23:34; 11:3).'], src:'2Sm 11:3; 14:25; 15:1-12; 23:34.'},
  fuga:{tipo:'teo', t:'Eis-me aqui', p:['Davi saiu de Jerusalém para poupar a cidade (2Sm 15:14). Henry diz que ele tomou essa decisão como um penitente que se submete à vara. Itai, um estrangeiro de Gate, jurou fidelidade na vida e na morte (2Sm 15:19-22).','Davi devolveu a arca: não usaria a presença de Deus como amuleto, como Israel fizera em Afeque (1Sm 4:3). Entregou-se: se o Senhor não tiver prazer em mim, eis-me aqui (2Sm 15:25-26). O Salmo 3 nasceu desta fuga.'], src:'1Sm 4:3; 2Sm 15:13-37; Sl 3 (título); Matthew Henry, Comentário sobre 2 Samuel 15.'},
  simei:{tipo:'teo', t:'O Senhor olhará para a minha miséria', p:['Simei, parente de Saul, amaldiçoou Davi como "homem de sangue" (2Sm 16:7-8). Abisai quis cortar-lhe a cabeça, mas Davi recusou: talvez o Senhor lhe tenha dito que amaldiçoe (2Sm 16:9-11). Davi recebeu a humilhação como vinda da mão de Deus.','Ao mesmo tempo, Deus agia por trás: Husai, amigo de Davi, deu um conselho que atrasou Absalão, porque o Senhor o ordenara (2Sm 17:14). Aitofel, vendo o conselho rejeitado, se enforcou (2Sm 17:23).'], src:'2Sm 16:5-14; 17:1-23; Pv 21:30; Rm 8:28.'}
 },
 endTitle:'Eis-me aqui', endText:'Absalão passou anos à porta da cidade roubando o coração do povo e depois se proclamou rei em Hebrom. Davi fugiu de Jerusalém. Itai, um estrangeiro, prometeu: onde estiver o rei, ali estarei. Davi mandou a arca de volta e disse: se Deus não se agradar de mim, eis-me aqui. Subiu o monte das Oliveiras chorando e descalço. Simei o amaldiçoou e atirou pedras, e Davi disse: deixai-o; o Senhor verá a minha aflição. Enquanto isso, Deus frustrava o conselho de Aitofel.',
 events:[['Absalão à porta da cidade','2Sm 15:2'],['Absalão reina em Hebrom','2Sm 15:10'],['Davi foge','2Sm 15:14'],['Itai: na morte e na vida','2Sm 15:21'],['O monte das Oliveiras','2Sm 15:30'],['Simei amaldiçoa','2Sm 16:5']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Pai, se queres, passa de mim este cálice; todavia, não se faça a minha vontade, mas a tua.','Lc 22:42'],['Quando o injuriavam, não injuriava.','1Pe 2:23'],['E saiu e foi, como costumava, para o monte das Oliveiras.','Lc 22:39']]},
 promessa:{t:'Deus frustra o conselho dos que se levantam contra o seu ungido', ref:'2Sm 17:14'},
 versiculo:{v:'Eis-me aqui; faça de mim como parecer bem aos seus olhos', ref:'2Sm 15:26'},
 conversa:['Como Absalão ganhou o povo? (2Sm 15:6)','Por que Davi mandou a arca de volta? (2Sm 15:25)','O que Davi disse de Simei? (2Sm 16:11)'],
 read:'Leiam 2 Samuel 15:25-30 e Lucas 22:39-42. Perguntem: consigo dizer "eis-me aqui" quando não entendo o que Deus está fazendo?',
 estudo:{
  leitura:'2 Samuel 15–17; Salmo 3; 55:12-14; Lucas 22:39-48; 1 Pedro 2:21-23',
  interpretar:[
   {q:'Por que Davi não lutou por Jerusalém?',
    ops:['Para poupar a cidade e porque se submetia à disciplina de Deus','Porque os seus soldados tinham se recusado a pegar em armas contra Absalão','Porque queria atrair Absalão para o deserto e matá-lo ali em segredo'],
    com:'Davi decidiu deixar Jerusalém como um penitente que se submete à vara (Henry; 2Sm 15:14,25-26).', refs:'2Sm 12:10-11; 15:14,25-26'},
   {q:'Por que Davi não deixou matar Simei?',
    com:'Recebeu a maldição como permitida por Deus e confiou que Deus olharia a sua aflição (2Sm 16:10-12).', refs:'2Sm 16:9-12; Rm 12:19'},
   {q:'Como Deus agiu no meio da crise?',
    ops:['Frustrou o conselho de Aitofel por meio de Husai','Mandou um anjo destruir o exército de Absalão à noite','Fez Absalão se arrepender e devolver o trono'],
    com:'O Senhor o ordenara, para aniquilar o bom conselho de Aitofel (2Sm 17:14). Davi orara por isso (2Sm 15:31).', refs:'2Sm 15:31; 17:14'}
  ],
  comparar:{t:'o rei rejeitado no monte das Oliveiras', passagens:[
    {ref:'2Sm 15:30', t:'Subiu Davi pela subida das Oliveiras, subindo e chorando.'},
    {ref:'Lc 22:41-42', t:'Pôs-se de joelhos e orava, dizendo: Pai... não se faça a minha vontade, mas a tua.'},
    {ref:'Sl 41:9', t:'Até o meu próprio amigo íntimo... levantou contra mim o seu calcanhar.'}],
   q:'O que essas passagens mostram?',
   com:'Davi traído pelo filho e pelo conselheiro chorou no monte das Oliveiras; ali mesmo, o Filho de Davi, traído, se entregou à vontade do Pai.'},
  cristo:'Davi, traído pelo filho e pelo conselheiro, subiu o monte das Oliveiras chorando e disse: faça de mim o que parecer bem a Deus. Mil anos depois, no mesmo monte, Jesus, traído por um amigo, orou: não se faça a minha vontade, mas a tua (Lc 22:42). Davi sofreu pelo próprio pecado; Jesus sofreu pelo nosso.',
  aplicar:['Diga a Deus hoje, sobre uma situação difícil: eis-me aqui.','Há um "Simei" que você precisa deixar nas mãos de Deus em vez de revidar?']
 }});

/* ===================== 2Sm 18–19 ===================== */
CAPS.push({...ERA, id:'s2-11', title:'2 Samuel 18–19: Absalão, meu filho', ref:'2Sm 18–19',
 scenes:[
  {place:'O bosque de Efraim', ref:'2Sm 18:1-18', bg:'hebrom', cue:'luto', flags:{gente:[{...JOABE, x:200}]},
   hot:[{n:'carvalho',x:300,y:240,label:'Preso no carvalho'}], beats:[
    {who:'Davi', t:'Brandamente tratai, por amor de mim, o jovem Absalão.', ref:'2Sm 18:5'},
    {nar:'A batalha foi no bosque de Efraim. Absalão ia montado num mulo, e o mulo entrou debaixo de um carvalho grande; e a sua cabeça ficou presa no carvalho, e ficou pendurado entre o céu e a terra. Joabe tomou três dardos e os cravou no coração de Absalão.', kid:'A batalha foi no bosque de Efraim. Absalão fugia montado num mulo, e a sua cabeça ficou presa nos galhos de um grande carvalho. Ali Joabe o alcançou, e Absalão morreu.', ref:'2Sm 18:6-14'},
    {game:'lacuna', w:'carvalho', ops:['muro','rio']},
    {game:'texto', q:'O que Davi pediu aos capitães?', ops:['Que tratassem Absalão com brandura','Que matassem Absalão','Que trouxessem a coroa'], ref:'2Sm 18:5', tip:'O pai falava mais alto que o rei.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Quem me dera morrer por ti', ref:'2Sm 18:19-33', bg:'portas', cue:'luto', flags:{gente:[{...DAVIV, x:200}]},
   hot:[{n:'choro',x:300,y:240,label:'Meu filho, meu filho'}], beats:[
    {nar:'Davi estava assentado entre as duas portas. Quando soube da morte de Absalão, o rei se perturbou, e subiu à sala que estava por cima da porta, e chorou; e, andando, dizia:', ref:'2Sm 18:24,33'},
    {who:'Davi', t:'Meu filho Absalão, meu filho, meu filho Absalão! Quem me dera que eu morrera por ti, Absalão, meu filho, meu filho!', ref:'2Sm 18:33'},
    {game:'lacuna', w:'morrera', ops:['reinara','fugira']},
    {game:'texto', q:'O que Davi desejou?', ops:['Ter morrido no lugar do filho','Ter vencido mais rápido','Nunca ter tido filhos'], ref:'2Sm 18:33', tip:'Um desejo que Davi não podia cumprir.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A volta do rei', ref:'2Sm 19', bg:'jordao', cue:'alianca', flags:{gente:[{...DAVIV, x:130},{id:'mefibosete',nm:'Mefibosete',r:'laC',x:200},{id:'barzilai',nm:'Barzilai',k:'old',r:'laD',x:270}]},
   hot:[{n:'volta',x:300,y:240,label:'Perdão e lealdade'}], beats:[
    {nar:'Joabe repreendeu o rei, e Davi se assentou à porta diante do povo. Na volta, junto ao Jordão, Davi perdoou Simei. Mefibosete veio sem ter cuidado dos pés nem da barba desde o dia em que o rei saíra; e o velho Barzilai, que sustentara o rei em Maanaim, foi abençoado.', ref:'2Sm 19:8,18-39'},
    {game:'lacuna', w:'Jordão', ops:['Nilo','mar']},
    {who:'Mefibosete', t:'Tome ele tudo, pois já veio o rei, meu senhor, em paz à sua casa.', ref:'2Sm 19:30'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Davi: tratai com brandura Absalão','A batalha no bosque de Efraim','Absalão preso no carvalho','Meu filho, meu filho Absalão!','Joabe repreende o rei','Davi volta pelo Jordão'], ref:'2Sm 18–19', done:'Davi recuperou o trono chorando pelo filho, e voltou perdoando o inimigo e honrando os fiéis.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Quem me dera que eu morrera por ti, Absalão, meu filho, meu filho!', ref:'2Sm 18:33'}
  ]}
 ],
 notes:{
  carvalho:{tipo:'hist', t:'Preso no carvalho', p:['A batalha foi no bosque de Efraim, além do Jordão, e o bosque matou mais gente que a espada (2Sm 18:6-8). Absalão, que se orgulhava dos cabelos (2Sm 14:26), ficou preso pela cabeça num carvalho (2Sm 18:9).','Joabe desobedeceu à ordem do rei e matou Absalão (2Sm 18:14-15). Henry escreve que os jovens olhem para Absalão pendurado na árvore, amaldiçoado, abandonado pelo céu e pela terra. Ele mesmo erguera um monumento no vale do Rei, por não ter filho (2Sm 18:18).'], src:'Dt 21:22-23; 2Sm 14:26; 18:1-18; Matthew Henry, Comentário sobre 2 Samuel 18.'},
  choro:{tipo:'teo', t:'Meu filho, meu filho', p:['O lamento de Davi é um dos gritos mais dolorosos da Bíblia (2Sm 18:33). Ele chorava o filho rebelde, talvez também a própria culpa: a espada de Natã cumprida na sua casa (2Sm 12:10).','Henry observa que nem sempre os melhores estão no melhor estado; costumamos chorar demais pelo que amamos demais. Joabe teve de lembrar o rei do povo que arriscara a vida por ele (2Sm 19:1-8).'], src:'2Sm 12:10; 18:19 – 19:8; Matthew Henry, Comentário sobre 2 Samuel 18.'},
  volta:{tipo:'teo', t:'Perdão e lealdade', p:['Na volta, Davi perdoou Simei (2Sm 19:18-23). Mefibosete mostrou que nunca o traíra: não cuidara de si desde que o rei partiu e disse: fique Ziba com tudo, já que o rei voltou em paz (2Sm 19:24-30).','Barzilai, de oitenta anos, sustentara o rei no exílio e foi honrado (2Sm 19:31-39). Mas a disputa entre Judá e as outras tribos sobre "quem tem mais parte no rei" já anunciava a próxima rebelião (2Sm 19:41-43).'], src:'2Sm 17:27-29; 19:9-43.'}
 },
 endTitle:'Meu filho, meu filho', endText:'Antes da batalha, Davi pediu: tratai com brandura o jovem Absalão. No bosque de Efraim, o exército de Absalão foi derrotado, e ele ficou preso pela cabeça num carvalho, onde Joabe o matou. Ao saber, Davi subiu à sala sobre a porta chorando: meu filho Absalão, quem me dera ter morrido por ti! Joabe o lembrou do povo fiel, e o rei voltou. Junto ao Jordão, Davi perdoou Simei, recebeu o leal Mefibosete e honrou o velho Barzilai.',
 events:[['Tratai com brandura Absalão','2Sm 18:5'],['O bosque de Efraim','2Sm 18:6'],['Preso no carvalho','2Sm 18:9'],['Meu filho, meu filho','2Sm 18:33'],['Davi perdoa Simei','2Sm 19:23'],['Barzilai honrado','2Sm 19:39']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Mas Deus prova o seu amor para conosco em que Cristo morreu por nós, sendo nós ainda pecadores.','Rm 5:8'],['Maldito todo aquele que for pendurado no madeiro.','Gl 3:13'],['Pai, perdoa-lhes, porque não sabem o que fazem.','Lc 23:34']]},
 promessa:{t:'O amor que Davi desejou dar, Deus deu em Cristo', ref:'2Sm 18:33; Rm 5:8'},
 versiculo:{v:'Quem me dera que eu morrera por ti, Absalão, meu filho, meu filho!', ref:'2Sm 18:33'},
 conversa:['O que Davi pediu sobre Absalão? (2Sm 18:5)','Onde Absalão ficou preso? (2Sm 18:9)','O que Davi desejou ao chorar? (2Sm 18:33)'],
 read:'Leiam 2 Samuel 18:31-33 e Romanos 5:6-8. Perguntem: o que Davi desejou fazer e o que Jesus fez de fato?',
 estudo:{
  leitura:'2 Samuel 18–19; Deuteronômio 21:22-23; Salmo 3; Romanos 5:6-11; Gálatas 3:13',
  interpretar:[
   {q:'Por que o choro de Davi é tão forte?',
    ops:['Amava o filho rebelde e sentia a própria culpa','Perdeu ao mesmo tempo o trono e o seu melhor soldado','Percebeu que não teria mais herdeiros para o reino'],
    com:'Quem me dera que eu morrera por ti (2Sm 18:33). A espada anunciada caíra sobre a sua casa (2Sm 12:10).', refs:'2Sm 12:10; 18:33'},
   {q:'Por que Joabe repreendeu Davi?',
    com:'Porque o luto do rei estava envergonhando o povo que o salvara (2Sm 19:5-7). O amor pelo filho não podia apagar o dever com o povo.', refs:'2Sm 19:1-8'},
   {q:'Como Davi voltou ao trono?',
    ops:['Perdoando Simei, honrando Mefibosete e Barzilai','Castigando Simei e tomando as terras de Mefibosete','Vencendo pela força as tribos que ficaram com Seba'],
    com:'Hoje não morrerá ninguém em Israel (2Sm 19:22). Davi voltou com misericórdia.', refs:'2Sm 19:18-39'}
  ],
  comparar:{t:'morrer pelo filho', passagens:[
    {ref:'2Sm 18:33', t:'Quem me dera que eu morrera por ti, Absalão, meu filho.'},
    {ref:'Rm 5:8', t:'Cristo morreu por nós, sendo nós ainda pecadores.'},
    {ref:'Gl 3:13', t:'Cristo nos resgatou da maldição da lei, fazendo-se maldição por nós.'}],
   q:'O que essas passagens mostram?',
   com:'Davi quis morrer pelo filho rebelde e não pôde; Cristo morreu pelos rebeldes e pôde salvar.'},
  cristo:'Absalão morreu pendurado numa árvore, sob maldição, e Davi gritou: quem me dera morrer por ti! O que Davi só desejou, o Filho de Davi fez: foi pendurado no madeiro e se fez maldição por nós (Gl 3:13), morrendo pelos rebeldes enquanto ainda eram inimigos (Rm 5:8-10). E, como Davi no Jordão, ele volta perdoando.',
  aplicar:['Agradeça a Jesus porque ele morreu no lugar de "filhos rebeldes" como nós.','Ore por um filho, sobrinho ou jovem que está longe de Deus.']
 }});

/* ===================== 2Sm 20–21 ===================== */
CAPS.push({...ERA, id:'s2-12', title:'2 Samuel 20–21: Seba, a fome e os gibeonitas', ref:'2Sm 20–21',
 scenes:[
  {place:'Não temos parte em Davi', ref:'2Sm 20:1-22', bg:'portas', cue:'luto', flags:{gente:[{...JOABE, x:150},{id:'sabia',nm:'Mulher sábia de Abel',k:'woman',r:'laC',x:240}]},
   hot:[{n:'seba',x:300,y:240,label:'A mulher sábia de Abel'}], beats:[
    {nar:'Seba, homem de Belial, tocou a buzina: não temos parte em Davi; cada um às suas tendas, ó Israel! Joabe o perseguiu até a cidade de Abel-Bete-Maaca. Uma mulher sábia falou do muro e salvou a cidade, entregando a cabeça de Seba.', ref:'2Sm 20:1,14-22'},
    {game:'lacuna', w:'sábia', ops:['rica','estrangeira']},
    {game:'texto', q:'Quem salvou a cidade de Abel?', ops:['Uma mulher sábia que falou com Joabe','O exército de Davi','Seba'], ref:'2Sm 20:16-22', tip:'Uma palavra sábia evitou a destruição.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Três anos de fome', ref:'2Sm 21:1-9', bg:'cevada', cue:'luto', flags:{gente:[{...DAVIV, x:160},{id:'gibeonita',nm:'Gibeonita',r:'laD',x:250}]},
   hot:[{n:'juramento',x:300,y:240,label:'O juramento quebrado'}], beats:[
    {nar:'Houve fome três anos, de ano em ano; e Davi consultou ao Senhor, e o Senhor disse: é por causa de Saul e da sua casa sanguinária, porque matou os gibeonitas.', ref:'2Sm 21:1'},
    {game:'lacuna', w:'gibeonitas', ops:['filisteus','moabitas']},
    {nar:'Os filhos de Israel tinham jurado poupar os gibeonitas nos dias de Josué, mas Saul, no seu zelo, procurara feri-los.', ref:'2Sm 21:2'},
    {game:'texto', q:'Por que veio a fome?', ops:['Saul quebrou o juramento feito aos gibeonitas','Falta de chuva por acaso','Os filisteus queimaram as plantações'], ref:'2Sm 21:1-2; Js 9:15', tip:'Deus leva a sério um juramento feito em seu nome.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Rispa', ref:'2Sm 21:10-22', bg:'deserto', cue:'luto', flags:{gente:[{id:'rispa',nm:'Rispa',k:'woman',r:'laE',x:200}]},
   hot:[{n:'rispa',x:300,y:240,label:'Do princípio da sega até a chuva'}], beats:[
    {nar:'Sete descendentes de Saul foram entregues aos gibeonitas e mortos. Rispa, mãe de dois deles, estendeu um pano de cilício sobre uma penha e guardou os corpos dia e noite, do princípio da sega até que a chuva caiu do céu.', kid:'Sete descendentes de Saul morreram por causa do pecado da casa de Saul. Rispa, mãe de dois deles, ficou vigiando os corpos dos filhos, dia e noite, durante meses, até que a chuva voltou.', ref:'2Sm 21:8-10'},
    {game:'lacuna', w:'chuva', ops:['guerra','festa']},
    {nar:'Davi sepultou os ossos de Saul e de Jônatas, e os dos que foram mortos, na sepultura de Quis; e, depois disso, Deus se aplacou com a terra.', ref:'2Sm 21:12-14'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Seba: não temos parte em Davi','A mulher sábia de Abel','Três anos de fome','Davi consulta ao Senhor','Rispa vigia os filhos','Deus se aplaca com a terra'], ref:'2Sm 20–21', done:'Mesmo no fim do reinado, havia rebelião e pecados antigos por resolver. Deus leva a sério cada palavra dada.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E, depois disso, Deus se aplacou com a terra', ref:'2Sm 21:14'}
  ]}
 ],
 notes:{
  seba:{tipo:'hist', t:'A mulher sábia de Abel', p:['A briga entre Judá e as outras tribos sobre o rei (2Sm 19:41-43) virou rebelião: Seba, benjamita, gritou que Israel não tinha parte em Davi (2Sm 20:1). O mesmo grito dividiria o reino depois de Salomão (1Rs 12:16).','Joabe matou Amasa à traição e cercou Abel-Bete-Maaca (2Sm 20:8-15). Uma mulher sábia negociou do muro: uma cidade-mãe em Israel não devia ser destruída por causa de um homem (2Sm 20:16-22).'], src:'2Sm 19:41 – 20:22; 1Rs 12:16; Ec 9:14-18.'},
  juramento:{tipo:'teo', t:'O juramento quebrado', p:['Os gibeonitas tinham enganado Josué, mas Israel jurara pelo Senhor poupá-los (Js 9:15-20). Saul, "no seu zelo", tentou exterminá-los (2Sm 21:2), quebrando um juramento feito em nome de Deus.','Anos depois, veio a fome, e Davi buscou a face do Senhor (2Sm 21:1). O pecado de uma geração, não tratado, pesou sobre a terra. A justiça que os gibeonitas pediram segue a lógica dura da época, e a Bíblia a registra sem a transformar em modelo para nós.'], src:'Nm 30:2; Js 9:3-27; 2Sm 21:1-9; Ec 5:4-5.'},
  rispa:{tipo:'teo', t:'Do princípio da sega até a chuva', p:['Rispa, concubina de Saul, vigiou os corpos dos filhos por meses, espantando aves e feras (2Sm 21:10). Um retrato silencioso do amor de mãe diante da tragédia.','O gesto dela moveu Davi a sepultar com honra Saul, Jônatas e os sete, no túmulo de Quis, em Benjamim (2Sm 21:11-14). Só então "Deus se aplacou com a terra". O capítulo termina com os valentes de Davi vencendo os gigantes de Gate (2Sm 21:15-22).'], src:'2Sm 21:10-22; 1Sm 31:11-13.'}
 },
 endTitle:'Contas antigas', endText:'Seba, de Benjamim, tocou a buzina: não temos parte em Davi! Joabe o perseguiu até a cidade de Abel, onde uma mulher sábia salvou a cidade negociando do muro. Depois houve três anos de fome, e Davi consultou ao Senhor: era por causa de Saul, que quebrara o juramento feito aos gibeonitas. Sete descendentes de Saul morreram, e Rispa, mãe de dois deles, vigiou os corpos por meses. Davi sepultou com honra Saul e Jônatas, e Deus se aplacou com a terra.',
 events:[['Seba: não temos parte em Davi','2Sm 20:1'],['A mulher sábia de Abel','2Sm 20:16'],['Três anos de fome','2Sm 21:1'],['O juramento aos gibeonitas','2Sm 21:2'],['Rispa vigia os filhos','2Sm 21:10'],['Deus se aplaca com a terra','2Sm 21:14']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Seja, porém, o vosso falar: Sim, sim; não, não.','Mt 5:37'],['A sabedoria que do alto vem é, primeiramente, pura, depois, pacífica.','Tg 3:17'],['Bem-aventurados os que choram, porque eles serão consolados.','Mt 5:4']]},
 promessa:{t:'Deus ouve quem busca a sua face nas crises', ref:'2Sm 21:1,14'},
 versiculo:{v:'E, depois disso, Deus se aplacou com a terra', ref:'2Sm 21:14'},
 conversa:['O que Seba gritou? (2Sm 20:1)','Por que houve fome? (2Sm 21:1)','O que Rispa fez? (2Sm 21:10)'],
 read:'Leiam 2 Samuel 21:1-2 e Josué 9:15-20. Perguntem: há alguma palavra que eu dei e não cumpri?',
 estudo:{
  leitura:'Josué 9; 2 Samuel 20–21; Eclesiastes 5:4-5; 9:13-18; Mateus 5:33-37; Tiago 3:13-18',
  interpretar:[
   {q:'O que a mulher sábia de Abel mostra?',
    ops:['Que uma palavra sábia pode evitar a destruição de muitos','Que as cidades pequenas devem sempre se render sem conversar','Que Joabe não aceitava falar com ninguém durante uma guerra'],
    com:'Ela falou com sabedoria e salvou a cidade (2Sm 20:16-22). Melhor é a sabedoria do que as armas de guerra (Ec 9:18).', refs:'2Sm 20:16-22; Ec 9:18'},
   {q:'Por que Deus pediu contas de um juramento antigo?',
    com:'Porque o juramento tinha sido feito em nome do Senhor (Js 9:19), e Saul o quebrou. Deus leva a sério a palavra dada.', refs:'Js 9:15-20; 2Sm 21:1-2'},
   {q:'O que moveu Davi a sepultar Saul e Jônatas com honra?',
    ops:['A vigília fiel de Rispa','O pedido dos gibeonitas','O medo de uma nova seca'],
    com:'Foi anunciado a Davi o que fez Rispa... então, foi Davi e tomou os ossos de Saul e de Jônatas (2Sm 21:11-12).', refs:'2Sm 21:10-14'}
  ],
  comparar:{t:'a palavra dada', passagens:[
    {ref:'Js 9:19', t:'Nós lhes juramos pelo Senhor, Deus de Israel; pelo que não lhes podemos tocar.'},
    {ref:'Ec 5:5', t:'Melhor é que não votes do que votes e não pagues.'},
    {ref:'Mt 5:37', t:'Seja, porém, o vosso falar: Sim, sim; não, não.'}],
   q:'O que essas passagens mostram?',
   com:'Deus guarda cada palavra que dá e espera que o seu povo guarde a sua.'},
  cristo:'Israel sofreu por uma promessa quebrada por Saul. Deus nunca quebra a sua palavra: todas as suas promessas são "sim" em Cristo (2Co 1:20). E a terra só foi curada depois que a culpa foi tratada; em Cristo, a nossa culpa foi tratada de uma vez, e Deus se reconciliou conosco (Rm 5:10-11).',
  aplicar:['Há uma promessa que você fez e não cumpriu? Resolva hoje.','Seja como a mulher de Abel: use palavras sábias para evitar uma briga.']
 }});

/* ===================== 2Sm 22–23 ===================== */
CAPS.push({...ERA, id:'s2-13', title:'2 Samuel 22–23: o cântico de Davi e as últimas palavras', ref:'2Sm 22–23',
 scenes:[
  {place:'O Senhor é o meu rochedo', ref:'2Sm 22', bg:'deserto', cue:'alianca', flags:{gente:[{...DAVIV, x:200}]},
   hot:[{n:'rochedo',x:300,y:240,label:'A minha candeia'}], beats:[
    {who:'Davi', t:'O Senhor é o meu rochedo, e a minha fortaleza, e o meu libertador. Porque tu és a minha candeia, ó Senhor; e o Senhor alumiará as minhas trevas.', ref:'2Sm 22:2,29'},
    {game:'lacuna', w:'rochedo', ops:['tesouro','escudo']},
    {who:'Davi', t:'O caminho de Deus é perfeito, e a palavra do Senhor, refinada; e é o escudo de todos os que nele confiam.', ref:'2Sm 22:31'},
    {game:'texto', q:'Quando Davi cantou este cântico?', ops:['No dia em que o Senhor o livrou de todos os inimigos e de Saul','No dia do pecado com Bate-Seba','Na juventude, antes de Golias'], ref:'2Sm 22:1', tip:'É quase igual ao Salmo 18.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como a luz da manhã', ref:'2Sm 23:1-7', bg:'cevada', cue:'alianca', flags:{belem:true, gente:[{...DAVIV, x:200}]},
   hot:[{n:'ultimas',x:300,y:240,label:'Um justo que domine'}], beats:[
    {who:'Davi', t:'O Espírito do Senhor falou por mim, e a sua palavra esteve na minha boca. Haverá um justo que domine sobre os homens, que domine no temor de Deus. E será como a luz da manhã, quando sai o sol.', ref:'2Sm 23:2-4'},
    {game:'lacuna', w:'manhã', ops:['noite','guerra']},
    {nar:'Davi lembrou: ele estabeleceu comigo um concerto eterno, que em tudo será bem ordenado e guardado.', ref:'2Sm 23:5'},
    {game:'texto', q:'De quem Davi fala nas últimas palavras?', ops:['De um Rei justo que governa no temor de Deus','De Salomão apenas','De Joabe'], ref:'2Sm 23:3-5', tip:'Davi sabia que não fora esse rei perfeito.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A água de Belém', ref:'2Sm 23:8-39', bg:'cevada', cue:'sonho', flags:{belem:true, gente:[{...DAVIV, x:150},{id:'valente',nm:'Valente',r:'laA',x:230},{id:'valente',nm:'Valente',r:'laC',x:290}]},
   hot:[{n:'agua',x:300,y:240,label:'Derramou-a perante o Senhor'}], beats:[
    {who:'Davi', t:'Quem me dera beber da água da cisterna de Belém, que está junto à porta!', ref:'2Sm 23:15'},
    {nar:'Três valentes romperam pelo arraial dos filisteus, tiraram água da cisterna de Belém e a trouxeram a Davi. Porém ele não a quis beber, mas derramou-a perante o Senhor e disse: beberia eu o sangue dos homens que foram com risco da sua vida?', ref:'2Sm 23:16-17'},
    {game:'lacuna', w:'derramou-a', ops:['bebeu-a','vendeu-a']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['O Senhor livra Davi dos inimigos','O cântico: o Senhor é o meu rochedo','As últimas palavras de Davi','Um justo como a luz da manhã','Os três valentes trazem água de Belém','Davi derrama a água perante o Senhor'], ref:'2Sm 22–23', done:'No fim da vida, Davi louvou a Deus, apontou para o Rei justo que viria e honrou os que arriscaram a vida.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor é o meu rochedo, e a minha fortaleza, e o meu libertador', ref:'2Sm 22:2'}
  ]}
 ],
 notes:{
  rochedo:{tipo:'teo', t:'A minha candeia', p:['Henry diz que no dia em que Deus livrou Davi, ele cantou este cântico; e que quem recebe misericórdias especiais de Deus deve dar-lhe a glória. É praticamente o Salmo 18.','O cântico empilha imagens: rochedo, fortaleza, libertador, escudo, alto retiro, candeia (2Sm 22:2-3,29). O Deus que Davi conheceu no deserto, nas cavernas e na fuga é o mesmo do trono.'], src:'2Sm 22; Sl 18; Matthew Henry, Comentário sobre 2 Samuel 22.'},
  ultimas:{tipo:'teo', t:'Um justo que domine', p:['As "últimas palavras de Davi" são uma profecia: o Espírito do Senhor falou por ele (2Sm 23:1-2). Ele descreve o rei ideal, justo e temente a Deus, que traz vida como o sol depois da chuva (2Sm 23:3-4).','Davi sabia que a sua casa não era assim, mas confiou no concerto eterno que Deus fizera (2Sm 23:5; 7:16). Jesus disse que Davi, pelo Espírito, chamou o Messias de Senhor (Mt 22:43-45).'], src:'2Sm 7:12-16; 23:1-7; Is 11:1-5; Mt 22:41-46; At 2:29-31.'},
  agua:{tipo:'hist', t:'Derramou-a perante o Senhor', p:['O capítulo lista os valentes de Davi, muitos deles vindos da caverna de Adulão (1Sm 22:1-2; 2Sm 23:8-39). Num tempo em que os filisteus estavam em Belém, Davi suspirou pela água da sua cidade, e três deles arriscaram a vida para buscá-la (2Sm 23:13-16).','Davi não bebeu: derramou a água como oferta ao Senhor, porque custara sangue (2Sm 23:16-17). A lista termina com um nome que pesa: Urias, o heteu (2Sm 23:39).'], src:'1Sm 22:1-2; 2Sm 23:8-39; 1Cr 11:10-47.'}
 },
 endTitle:'Como a luz da manhã', endText:'Quando o Senhor o livrou de todos os inimigos, Davi cantou: o Senhor é o meu rochedo, a minha fortaleza, a minha candeia. Nas suas últimas palavras, falou pelo Espírito de um Rei justo, que governa no temor de Deus e é como a luz da manhã, e lembrou o concerto eterno. O livro lista os seus valentes: três deles trouxeram água da cisterna de Belém atravessando o arraial inimigo, e Davi a derramou perante o Senhor, porque custara o risco de vidas.',
 events:[['O Senhor é o meu rochedo','2Sm 22:2'],['Tu és a minha candeia','2Sm 22:29'],['As últimas palavras','2Sm 23:1'],['Um justo como a luz da manhã','2Sm 23:4'],['A água de Belém','2Sm 23:16'],['Urias, o heteu','2Sm 23:39']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu sou a luz do mundo.','Jo 8:12'],['Como, pois, Davi, em espírito, lhe chama Senhor?','Mt 22:43'],['Rogo-vos, pois, irmãos... que apresenteis o vosso corpo em sacrifício vivo.','Rm 12:1']]},
 promessa:{t:'O Senhor é rochedo e luz para quem nele confia', ref:'2Sm 22:2,29,31'},
 versiculo:{v:'O Senhor é o meu rochedo, e a minha fortaleza, e o meu libertador', ref:'2Sm 22:2'},
 conversa:['Como Davi chamou o Senhor no cântico? (2Sm 22:2)','De que rei Davi falou nas últimas palavras? (2Sm 23:3-4)','O que Davi fez com a água de Belém? (2Sm 23:16)'],
 read:'Leiam 2 Samuel 22:1-7,29-33 e 23:1-5. Perguntem: quem é o Rei justo como a luz da manhã?',
 estudo:{
  leitura:'2 Samuel 22–23; Salmo 18; Isaías 11:1-5; Mateus 22:41-46; João 8:12',
  interpretar:[
   {q:'O que o cântico de Davi mostra sobre a sua vida?',
    ops:['Que Deus foi o seu refúgio em todas as fases','Que ele venceu pela sua própria força em cada batalha','Que Deus só o ajudou quando ele já era rei'],
    com:'O Senhor é o meu rochedo... me livrou de todos os meus inimigos (2Sm 22:1-4).', refs:'2Sm 22:1-7,29-37'},
   {q:'Por que as últimas palavras apontam para além de Davi?',
    com:'Davi descreve um rei perfeito, justo e temente a Deus (2Sm 23:3-4), que ele mesmo não foi, e confia no concerto eterno (2Sm 23:5). É o Messias.', refs:'2Sm 23:1-5; Is 11:1-5'},
   {q:'Por que Davi derramou a água?',
    ops:['Porque custara o risco de vidas e só Deus era digno dela','Porque estava estragada e ele temia que os seus homens ficassem doentes','Porque os filisteus a tinham envenenado para matar o rei de Israel'],
    com:'Beberia eu o sangue dos homens que foram com risco da sua vida? (2Sm 23:17).', refs:'2Sm 23:15-17'}
  ],
  comparar:{t:'a luz da manhã', passagens:[
    {ref:'2Sm 23:4', t:'Será como a luz da manhã, quando sai o sol.'},
    {ref:'Ml 4:2', t:'Para vós, os que temeis o meu nome, nascerá o sol da justiça.'},
    {ref:'Lc 1:78', t:'Pela entranhável misericórdia do nosso Deus, com que o Oriente do alto nos visitou.'}],
   q:'O que essas passagens mostram?',
   com:'O Rei justo de Davi é o Sol da justiça de Malaquias e o "Oriente do alto" que Zacarias cantou: Jesus.'},
  cristo:'Nas últimas palavras, Davi viu um Rei justo como a luz da manhã, e soube que não era ele. Jesus é esse Rei: a luz do mundo (Jo 8:12), o Filho de Davi que Davi chamou de Senhor (Mt 22:43-45). E, ao contrário de Davi, que derramou a água por causa do sangue dos valentes, Jesus derramou o próprio sangue por nós.',
  aplicar:['Ore usando as imagens do cântico: meu rochedo, minha fortaleza, minha candeia.','Honre alguém que arriscou algo por você.']
 }});

/* ===================== 2Sm 24 ===================== */
CAPS.push({...ERA, id:'s2-14', title:'2 Samuel 24: o censo e a eira de Araúna', ref:'2Sm 24',
 scenes:[
  {place:'Conta o povo', ref:'2Sm 24:1-10', bg:'campina', cue:'luto', flags:{gente:[{...DAVIV, x:150},{...JOABE, x:240}]},
   hot:[{n:'censo',x:300,y:240,label:'O coração o feriu'}], beats:[
    {nar:'Davi mandou Joabe contar o povo de Israel e de Judá. Joabe resistiu, mas a palavra do rei prevaleceu. Depois de nove meses e vinte dias, deram o número.', ref:'2Sm 24:1-8'},
    {game:'lacuna', w:'contar', ops:['abençoar','reunir']},
    {who:'Davi', t:'Muito pequei no que fiz; porém, agora, ó Senhor, peço-te que traspasses a iniquidade do teu servo, porque procedi muito loucamente.', ref:'2Sm 24:10'},
    {game:'texto', q:'O que aconteceu com Davi depois do censo?', ops:['O coração o feriu e ele confessou','Ficou orgulhoso do número','Mandou contar de novo'], ref:'2Sm 24:10', tip:'A consciência falou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Nas mãos do Senhor', ref:'2Sm 24:11-17', bg:'eira', cue:'luto', flags:{gente:[{...DAVIV, x:200}]},
   hot:[{n:'peste',x:300,y:240,label:'Basta'}], beats:[
    {who:'Davi', t:'Estou em grande angústia; porém caiamos nas mãos do Senhor, porque muitas são as suas misericórdias; mas, nas mãos dos homens, não caia eu.', ref:'2Sm 24:14'},
    {game:'lacuna', w:'misericórdias', ops:['riquezas','batalhas']},
    {nar:'Veio a peste sobre Israel. Estendendo o anjo a sua mão sobre Jerusalém para a destruir, o Senhor se arrependeu daquele mal e disse ao anjo: basta, agora retira a tua mão. E o anjo estava junto à eira de Araúna.', ref:'2Sm 24:15-16'},
    {who:'Davi', t:'Eis que eu é que pequei e eu é que iniquamente procedi; porém estas ovelhas, que fizeram? Seja, pois, a tua mão contra mim.', ref:'2Sm 24:17'},
    {game:'texto', q:'Onde o anjo parou?', ops:['Junto à eira de Araúna, em Jerusalém','Em Belém','Em Hebrom'], ref:'2Sm 24:16', tip:'Um lugar que seria muito importante.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não sem custo', ref:'2Sm 24:18-25', bg:'eira', cue:'alianca', flags:{gente:[{...DAVIV, x:150},{id:'arauna',nm:'Araúna',r:'laD',x:240}]},
   hot:[{n:'eira',x:300,y:240,label:'O lugar do templo'}], beats:[
    {nar:'Gade disse a Davi: levanta um altar ao Senhor na eira de Araúna. Araúna quis dar tudo de graça ao rei: a eira, os bois e a lenha.', ref:'2Sm 24:18-23'},
    {who:'Davi', t:'Não, porém por certo preço to comprarei, porque não oferecerei ao Senhor, meu Deus, holocaustos que me não custem nada.', ref:'2Sm 24:24'},
    {game:'lacuna', w:'nada', ops:['ouro','tudo']},
    {nar:'E edificou ali Davi ao Senhor um altar e ofereceu holocaustos e ofertas pacíficas. Assim, o Senhor se aplacou para com a terra, e cessou aquele castigo de sobre Israel.', ref:'2Sm 24:25'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Davi manda contar o povo','Joabe resiste','O coração de Davi o fere','Caiamos nas mãos do Senhor','Basta: o anjo para junto à eira','Davi compra a eira e levanta o altar'], ref:'2Sm 24', done:'O livro termina com um altar e um sacrifício que custou algo, no lugar onde depois se ergueria o templo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não oferecerei ao Senhor, meu Deus, holocaustos que me não custem nada', ref:'2Sm 24:24'}
  ]}
 ],
 notes:{
  censo:{tipo:'teo', t:'O coração o feriu', p:['O texto diz que a ira do Senhor se acendeu contra Israel e incitou Davi (2Sm 24:1); Crônicas diz que Satanás o incitou (1Cr 21:1). Deus, soberano, permitiu que o tentador agisse como juízo, sem ser autor do pecado (Tg 1:13).','Henry aponta o pecado: o orgulho do coração de Davi, que confiava nos números do exército e não no Senhor. Até Joabe percebeu o erro (2Sm 24:3). Depois do censo, o coração de Davi o feriu (2Sm 24:10).'], src:'2Sm 24:1-10; 1Cr 21:1-8; Sl 20:7; Tg 1:13; Matthew Henry, Comentário sobre 2 Samuel 24.'},
  peste:{tipo:'teo', t:'Basta', p:['O profeta Gade deu três opções; Davi escolheu cair nas mãos do Senhor, porque são muitas as suas misericórdias (2Sm 24:12-14). Veio a peste, e setenta mil morreram (2Sm 24:15).','Deus disse ao anjo: basta (2Sm 24:16). Davi viu o anjo e se ofereceu: eu é que pequei; estas ovelhas, que fizeram? (2Sm 24:17). O pastor quis levar o castigo pelas ovelhas.'], src:'2Sm 24:11-17; Jo 10:11.'},
  eira:{tipo:'hist', t:'O lugar do templo', p:['Araúna (Ornã) era um jebuseu que ainda tinha uma eira no alto da cidade (2Sm 24:16). Davi a comprou: não ofereceria a Deus o que não lhe custasse nada (2Sm 24:24). Henry diz que Davi comprou o terreno para edificar o altar, e que Deus odeia o roubo para o holocausto.','Crônicas identifica esse lugar com o monte Moriá, onde Salomão construiu o templo (2Cr 3:1), o mesmo monte onde Abraão ofereceu Isaque (Gn 22:2,14). Ali o castigo parou por causa de um sacrifício.'], src:'Gn 22:2,14; 2Sm 24:18-25; 1Cr 21:18 – 22:1; 2Cr 3:1; Matthew Henry, Comentário sobre 2 Samuel 24.'}
 },
 endTitle:'Um altar que custou', endText:'Davi mandou contar o povo, confiando nos números, e depois o seu coração o feriu: pequei muito. Escolheu cair nas mãos do Senhor, porque grandes são as suas misericórdias. Veio a peste, mas quando o anjo estendeu a mão sobre Jerusalém, Deus disse: basta. O anjo parou junto à eira de Araúna. Davi disse: eu pequei; estas ovelhas, que fizeram? Comprou a eira, porque não ofereceria a Deus algo que não lhe custasse nada, levantou um altar, e o castigo cessou.',
 events:[['O censo','2Sm 24:2'],['O coração de Davi o fere','2Sm 24:10'],['Nas mãos do Senhor','2Sm 24:14'],['Basta','2Sm 24:16'],['Estas ovelhas, que fizeram?','2Sm 24:17'],['O altar na eira de Araúna','2Sm 24:25']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque fostes comprados por bom preço.','1Co 6:20'],['O bom Pastor dá a sua vida pelas ovelhas.','Jo 10:11'],['Rogo-vos... que apresenteis o vosso corpo em sacrifício vivo, santo e agradável a Deus.','Rm 12:1']]},
 promessa:{t:'Muitas são as misericórdias do Senhor', ref:'2Sm 24:14'},
 versiculo:{v:'Não oferecerei ao Senhor, meu Deus, holocaustos que me não custem nada', ref:'2Sm 24:24'},
 conversa:['O que Davi mandou contar? (2Sm 24:2)','Por que Davi escolheu cair nas mãos do Senhor? (2Sm 24:14)','Por que Davi pagou pela eira? (2Sm 24:24)'],
 read:'Leiam 2 Samuel 24:14-25 e 1 Coríntios 6:19-20. Perguntem: o que eu ofereço a Deus que realmente me custa algo?',
 estudo:{
  leitura:'Gênesis 22:1-14; 2 Samuel 24; 1 Crônicas 21; 2 Crônicas 3:1; João 10:11; 1 Coríntios 6:19-20',
  interpretar:[
   {q:'Qual era o pecado no censo?',
    ops:['Orgulho e confiança na força do número, não no Senhor','Gastar com a contagem o dinheiro que era das ofertas do templo','Contar também as mulheres e as crianças, o que a lei proibia'],
    com:'Henry: o orgulho do coração de Davi foi o seu pecado. Uns confiam em carros, nós no nome do Senhor (Sl 20:7).', refs:'2Sm 24:1-10; Sl 20:7'},
   {q:'Por que Davi preferiu cair nas mãos de Deus?',
    com:'Porque muitas são as suas misericórdias (2Sm 24:14). Mesmo no juízo, Deus disse "basta" (2Sm 24:16).', refs:'2Sm 24:14-16; Lm 3:22-23'},
   {q:'Por que a eira de Araúna é tão importante?',
    ops:['Ali o castigo parou com um sacrifício, e ali seria o templo','Ali Davi foi coroado rei, e ali seria construído o palácio de Salomão','Ali Isaque foi enterrado, e ali o povo se reunia todos os anos'],
    com:'Ali, no monte Moriá, Salomão edificou o templo (2Cr 3:1).', refs:'Gn 22:2; 2Sm 24:16-25; 2Cr 3:1'}
  ],
  comparar:{t:'o monte do sacrifício', passagens:[
    {ref:'Gn 22:14', t:'No monte do Senhor se proverá.'},
    {ref:'2Sm 24:25', t:'O Senhor se aplacou para com a terra.'},
    {ref:'2Cr 3:1', t:'Salomão começou a edificar a Casa do Senhor em Jerusalém, no monte Moriá.'}],
   q:'O que essas passagens mostram?',
   com:'Abraão, Davi e Salomão: no mesmo monte, Deus proveu o sacrifício que fez cessar a morte.'},
  cristo:'Davi se ofereceu pelas ovelhas e comprou o lugar do sacrifício, e ali o juízo parou. Jesus, o Bom Pastor, deu de fato a vida pelas ovelhas (Jo 10:11), em Jerusalém, perto do mesmo monte. O sacrifício dele custou tudo, e por isso a ira de Deus contra nós cessou para sempre (Rm 5:9; 1Co 6:20).',
  aplicar:['Em que você tem confiado nos "números" (dinheiro, seguidores, força) em vez de no Senhor?','Ofereça a Deus esta semana algo que realmente lhe custe.']
 }});

/* ===================== Revisão: 2 Samuel ===================== */
CAPS.push({...ERA, id:'s2-revisao', title:'Revisão: 2 Samuel, o reino de Davi', ref:'2Sm 1 – 24',
 scenes:[
  {place:'O trono para sempre', ref:'2Sm 1 – 10', bg:'santuario', cue:'alianca', flags:{arca:true, gente:[{...DAVI, x:150},{...NATA, x:240}]},
   hot:[{n:'reino-davi',x:300,y:240,label:'Uma casa para sempre'}], beats:[
    {nar:'Davi chorou por Saul e Jônatas, foi ungido em Hebrom e depois sobre todo Israel, tomou Jerusalém e levou a arca com alegria. E Deus lhe prometeu: o teu trono será firme para sempre.', ref:'2Sm 1:19; 5:3,7; 6:14; 7:16'},
    {game:'rota', map:'canaa', at:'hebrom', stops:['jerusalem','campina'], prompt:'Lembre o caminho de Davi: de Hebrom, onde foi ungido, a Jerusalém, a cidade de Davi, e às campinas do Jordão, por onde fugiu de Absalão.', ref:'2Sm 2 – 19',
     legs:['A fortaleza de Sião, tomada dos jebuseus.'], refs:['2Sm 5:7','2Sm 17:16'], tips:['A cidade de Davi.','As campinas junto ao Jordão.'],
     done:'Hebrom, Jerusalém e as campinas do Jordão: o reino ganho, a cidade escolhida e a fuga no tempo da disciplina.'},
    {nar:'Davi governou com juízo e justiça e pôs à sua mesa Mefibosete, filho de Jônatas, por amor do amigo.', ref:'2Sm 8:15; 9:7'},
    {game:'classificar', prompt:'Isto aconteceu antes ou depois do pecado com Bate-Seba?', cats:['Antes','Depois'], ref:'2Sm', done:'Antes, Davi subia; depois do pecado, mesmo perdoado, a espada entrou na sua casa.', items:[
      {t:'A arca sobe a Jerusalém', c:'Antes', ref:'2Sm 6'},
      {t:'A promessa do trono eterno', c:'Antes', ref:'2Sm 7'},
      {t:'Mefibosete à mesa do rei', c:'Antes', ref:'2Sm 9'},
      {t:'Absalão se rebela', c:'Depois', ref:'2Sm 15'},
      {t:'Davi chora no monte das Oliveiras', c:'Depois', ref:'2Sm 15:30'},
      {t:'O altar na eira de Araúna', c:'Depois', ref:'2Sm 24'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pecado, perdão e esperança', ref:'2Sm 11 – 24', bg:'eira', cue:'sonho', flags:{gente:[{...DAVIV, x:200}]},
   hot:[{n:'perdao-davi',x:300,y:240,label:'Pequei contra o Senhor'}], beats:[
    {nar:'Davi pecou com Bate-Seba e mandou matar Urias. Natã disse: tu és este homem. Davi confessou e foi perdoado, mas a espada entrou na sua casa: Amnom, Absalão, a fuga e o choro.', ref:'2Sm 11:27; 12:7,13; 18:33'},
    {game:'quem', ops:['Davi','Natã','Itai','Mefibosete'], ref:'2Sm', done:'O rei que pecou e se arrependeu, o profeta que confrontou, o estrangeiro fiel e o aleijado leal.', items:[
      {t:'Quem sou eu, Senhor Jeová?', who:'Davi', ref:'2Sm 7:18'},
      {t:'Tu és este homem.', who:'Natã', ref:'2Sm 12:7'},
      {t:'Seja para morte seja para vida, aí estará o teu servo.', who:'Itai', ref:'2Sm 15:21'},
      {t:'Quem é teu servo, para teres olhado para um cão morto?', who:'Mefibosete', ref:'2Sm 9:8'}]},
    {nar:'No fim, Davi cantou o Senhor como seu rochedo, falou de um Rei justo como a luz da manhã e levantou um altar na eira de Araúna.', ref:'2Sm 22:2; 23:3-4; 24:25'},
    {game:'ordem', prompt:'Ponha a história em ordem.', items:['O cântico do arco','Davi rei em Hebrom','A arca em Jerusalém','A aliança com Davi','Tu és este homem','A eira de Araúna'], ref:'2Sm 1 – 24', done:'Um rei segundo o coração de Deus, que caiu e se levantou, e que apontou para o Rei perfeito.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'A tua casa e o teu reino serão firmados para sempre diante de ti', ref:'2Sm 7:16'}
  ]}
 ],
 notes:{
  'reino-davi':{tipo:'teo', t:'Uma casa para sempre', p:['2 Samuel mostra Davi recebendo o reino sem tomá-lo à força: chorou o inimigo, esperou em Hebrom e foi ungido sobre todo Israel (2Sm 1–5). Fez de Jerusalém a sua cidade e levou a arca para lá (2Sm 5–6).','O centro do livro é a aliança: Deus faria a Davi uma casa e um trono para sempre (2Sm 7:16). Toda a esperança do Antigo Testamento sobre o Messias, o Filho de Davi, nasce aqui.'], src:'2Sm 1–10; Sl 89:3-4; Lc 1:32-33.'},
  'perdao-davi':{tipo:'teo', t:'Pequei contra o Senhor', p:['A segunda metade é honesta: o grande rei caiu em adultério e assassinato (2Sm 11). Confessou sem desculpas e foi perdoado (2Sm 12:13), mas colheu dor na família e no reino (2Sm 13–20).','O livro termina com Davi louvando o Deus rochedo, apontando para um Rei justo que ainda viria e levantando um altar onde o castigo parou (2Sm 22–24). Davi não foi o Rei perfeito; apontou para ele.'], src:'2Sm 11–24; Sl 32; 51; At 13:36-37.'}
 },
 endTitle:'O reino de Davi', endText:'2 Samuel conta como Davi recebeu o reino sem tomá-lo à força, fez de Jerusalém a sua cidade e levou a arca com alegria. Deus lhe prometeu um trono para sempre. Davi governou com justiça e mostrou bondade a Mefibosete. Mas caiu com Bate-Seba e mandou matar Urias; confessou e foi perdoado, e a espada entrou na sua casa. No fim, cantou o Senhor como rochedo, falou do Rei justo que viria e levantou um altar onde o castigo parou.',
 events:[['O cântico do arco','2Sm 1:19'],['Rei em Hebrom','2Sm 2:4'],['Jerusalém, a cidade de Davi','2Sm 5:7'],['O trono para sempre','2Sm 7:16'],['Tu és este homem','2Sm 12:7'],['O altar na eira','2Sm 24:25']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Jesus Cristo, filho de Davi, filho de Abraão.','Mt 1:1'],['Porque, na verdade, tendo Davi, no seu tempo, servido conforme a vontade de Deus, dormiu.','At 13:36'],['Eu sou a raiz e a geração de Davi, a resplandecente Estrela da manhã.','Ap 22:16']]},
 promessa:{t:'O trono do Filho de Davi é para sempre', ref:'2Sm 7:16; Lc 1:33'},
 versiculo:{v:'A tua casa e o teu reino serão firmados para sempre diante de ti', ref:'2Sm 7:16'},
 conversa:['Onde Davi foi ungido rei primeiro? (2Sm 2:4)','O que Deus prometeu a Davi? (2Sm 7:16)','O que Natã disse a Davi depois do pecado? (2Sm 12:7)'],
 read:'Leiam 2 Samuel 7:12-16, 12:13 e 23:3-5. Perguntem: como a vida de Davi aponta para Jesus?',
 estudo:{
  leitura:'2 Samuel 7:8-29; 12:1-14; 22:1-7; 23:1-7; Salmo 51; Lucas 1:30-33; Atos 13:22-37; Apocalipse 22:16',
  interpretar:[
   {q:'Qual é o centro de 2 Samuel?',
    ops:['A aliança de Deus com Davi: um trono para sempre','As guerras de Davi com os filisteus e a tomada de Jerusalém','A revolta de Absalão e a volta do rei ao palácio'],
    com:'A tua casa e o teu reino serão firmados para sempre (2Sm 7:16).', refs:'2Sm 7:12-16'},
   {q:'Por que a Bíblia mostra o pecado de Davi com tantos detalhes?',
    com:'Para mostrar que até o melhor rei precisava de perdão e que a esperança não estava em Davi, mas na promessa de Deus (2Sm 12:13; 23:5).', refs:'2Sm 11–12; 23:5'},
   {q:'Para quem apontam as últimas palavras de Davi?',
    ops:['Para o Rei justo, o Messias','Para Salomão, o seu herdeiro','Para Joabe, o seu general'],
    com:'Haverá um justo que domine sobre os homens... como a luz da manhã (2Sm 23:3-4).', refs:'2Sm 23:1-5; Mt 22:43-45'}
  ],
  comparar:{t:'o Filho de Davi', passagens:[
    {ref:'2Sm 7:12', t:'Farei levantar depois de ti a tua semente.'},
    {ref:'Mt 1:1', t:'Livro da geração de Jesus Cristo, filho de Davi.'},
    {ref:'Ap 22:16', t:'Eu sou a raiz e a geração de Davi.'}],
   q:'O que essas passagens mostram?',
   com:'A promessa a Davi se cumpre em Jesus, do começo ao fim da Bíblia.'},
  cristo:'Davi foi o maior rei de Israel e também um pecador perdoado. O livro aponta para outro: o Filho de Davi prometido em 2 Samuel 7, que reina para sempre (Lc 1:32-33), não precisou de perdão e morreu pelos que precisavam. Ele é a raiz e a geração de Davi, a resplandecente Estrela da manhã (Ap 22:16).',
  aplicar:['Que momento da vida de Davi mais falou com você? Por quê?','Agradeça porque o trono de Jesus é firme para sempre, mesmo quando tudo à volta treme.']
 }});

})();
