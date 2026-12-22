/* Naum, Habacuque e Sofonias por blocos. */
window.CAPS = window.CAPS || [];
(function(){
const JUDA = {era:'juda', eraName:'Judá sozinho: de Ezequias à queda de Jerusalém'};
const NAUM = {id:'naum', nm:'Naum', r:'laA'};
const HAB = {id:'habacuque', nm:'Habacuque', r:'laC'};
const SOF = {id:'sofonias', nm:'Sofonias', r:'laD'};
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judia',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:230},{id:'povo',nm:'Judeu',r:'laA',x:290}];

/* ===================== Na 1 ===================== */
CAPS.push({...JUDA, id:'na-01', title:'Naum 1: o Senhor é bom, uma fortaleza no dia da angústia', ref:'Na 1',
 scenes:[
  {place:'Deus zeloso e vingador', ref:'Na 1:1-6', bg:'redemoinho', cue:'luto', flags:{gloria:true},
   hot:[{n:'ninive3',x:300,y:240,label:'Cem anos depois de Jonas'}], beats:[
    {nar:'Peso de Nínive. Livro da visão de Naum, o elcosita. O Senhor é um Deus zeloso e que toma vingança; o Senhor é tardio em irar-se, mas grande em força e ao culpado não tem por inocente.', ref:'Na 1:1-3'},
    {game:'lacuna', w:'Nínive', ops:['Samaria','Edom']},
    {nar:'O Senhor tem o seu caminho na tormenta e na tempestade, e as nuvens são o pó dos seus pés.', ref:'Na 1:3'},
    {game:'texto', q:'Contra qual cidade Naum profetizou?', ops:['Nínive','Jerusalém','Babilônia'], ref:'Na 1:1', tip:'A mesma de Jonas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Uma fortaleza', ref:'Na 1:7-11', bg:'caverna', cue:'alianca', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'fortaleza',x:300,y:240,label:'Ele conhece os que nele confiam'}], beats:[
    {who:'Naum', t:'O Senhor é bom, ele serve de fortaleza no dia da angústia e conhece os que confiam nele.', ref:'Na 1:7'},
    {game:'lacuna', w:'fortaleza', ops:['tempestade','fogueira']},
    {game:'texto', q:'O que o Senhor é para os que confiam nele?', ops:['Uma fortaleza no dia da angústia','Um juiz distante','Um inimigo'], ref:'Na 1:7', tip:'O mesmo Deus que julga, protege.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os pés do que traz boas-novas', ref:'Na 1:12-15', bg:'campo', cue:'alianca', flags:{gloria:true, gente:[{id:'mensageiro',nm:'Mensageiro',r:'laC',x:200}]},
   hot:[{n:'boasnovas',x:300,y:240,label:'Paz anunciada'}], beats:[
    {nar:'Eis sobre os montes os pés do que traz boas-novas, do que anuncia a paz! Celebra as tuas festas, ó Judá.', ref:'Na 1:15'},
    {game:'lacuna', w:'paz', ops:['guerra','fome']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Peso de Nínive','O Senhor é zeloso e tardio em irar-se','As nuvens são o pó dos seus pés','O Senhor é bom, uma fortaleza','Ele conhece os que confiam nele','Os pés do que traz boas-novas'], ref:'Na 1', done:'Cem anos depois de Jonas, Nínive voltou à crueldade. Naum anunciou que o Deus paciente, mas justo, julgaria a Assíria. Para Judá, oprimido por ela, era uma boa notícia: o Senhor é bom e uma fortaleza para quem confia nele.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor é bom, ele serve de fortaleza no dia da angústia', ref:'Na 1:7'}
  ]}
 ],
 notes:{
  ninive3:{tipo:'hist', t:'Cem anos depois de Jonas', p:['Naum, de Elcós, profetizou entre a queda de Tebas (No-Amom) em 663 a.C., que ele cita (Na 3:8), e a queda de Nínive em 612 a.C. A Assíria tinha destruído Israel e humilhado Judá.','Nínive tinha se arrependido com Jonas, mas voltou à violência. Naum cita a mesma revelação de Êx 34:6-7 que Jonas citou, mas destaca a outra metade: Deus é tardio em irar-se, mas não deixa o culpado impune (Na 1:3; Jn 4:2).'], src:'Êx 34:6-7; 2Rs 17–19; Jn 4:2; Na 1:1-6; 3:8.'},
  fortaleza:{tipo:'teo', t:'Ele conhece os que nele confiam', p:['No meio de um livro de juízo, o verso 7 brilha: o Senhor é bom, é refúgio no dia da angústia e conhece os que confiam nele (Na 1:7).','O mesmo poder que derruba Nínive protege o povo que nele se abriga. "Conhecer" aqui é cuidar com intimidade, como Deus conhece os seus (Sl 1:6; 2Tm 2:19).'], src:'Sl 1:6; 46:1; Na 1:7-11; 2Tm 2:19.'},
  boasnovas:{tipo:'teo', t:'Paz anunciada', p:['O jugo assírio seria quebrado (Na 1:13). Um mensageiro corre pelos montes trazendo boas-novas de paz (Na 1:15). Isaías usa a mesma imagem para a volta do exílio (Is 52:7).','Paulo cita essa imagem para os que pregam o evangelho: quão formosos os pés dos que anunciam a paz (Rm 10:15). A queda do opressor era um prenúncio da vitória maior de Cristo sobre o pecado e a morte.'], src:'Is 52:7; Na 1:12-15; Rm 10:14-15; Ef 6:15.'}
 },
 endTitle:'Uma fortaleza', endText:'Esta é a mensagem sobre Nínive, a visão de Naum. O Senhor é um Deus zeloso que castiga; o Senhor é lento para se irar, mas é grande em poder e não deixa o culpado sem castigo. O seu caminho está no vendaval e na tempestade, e as nuvens são a poeira dos seus pés. Quem pode resistir à sua indignação? Mas o Senhor é bom; ele é um refúgio no dia da angústia e cuida dos que nele confiam. Ele vai destruir completamente Nínive. E a Judá, o Senhor diz: agora quebrarei o jugo que estava sobre você. Vejam sobre os montes os pés do mensageiro que traz boas notícias, que anuncia a paz! Celebre as suas festas, Judá.',
 events:[['Peso de Nínive','Na 1:1'],['Tardio em irar-se, grande em força','Na 1:3'],['As nuvens são o pó dos seus pés','Na 1:3'],['O Senhor é bom, uma fortaleza','Na 1:7'],['O jugo quebrado','Na 1:13'],['Os pés do que traz boas-novas','Na 1:15']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Quão formosos os pés dos que anunciam a paz.','Rm 10:15'],['O Senhor conhece os que são seus.','2Tm 2:19'],['Horrenda coisa é cair nas mãos do Deus vivo.','Hb 10:31']]},
 promessa:{t:'O Senhor é fortaleza para quem confia nele', ref:'Na 1:7'},
 versiculo:{v:'O Senhor é bom, ele serve de fortaleza no dia da angústia', ref:'Na 1:7'},
 conversa:['Contra qual cidade Naum falou? (Na 1:1)','O que o Senhor é no dia da angústia? (Na 1:7)','O que o mensageiro anuncia nos montes? (Na 1:15)'],
 read:'Leiam Naum 1:3,7 e Salmo 46:1-3. Perguntem: eu corro para Deus como fortaleza quando vem a angústia?',
 estudo:{
  leitura:'Êxodo 34:6-7; Salmo 46; Jonas 3:10 – 4:2; Naum 1; Isaías 52:7; Romanos 10:13-15',
  interpretar:[
   {q:'Por que Nínive seria julgada se antes tinha sido poupada?',
    ops:['Porque voltou à crueldade, e Deus não deixa o culpado impune para sempre','Porque Deus se arrependeu do perdão que tinha dado no tempo do profeta Jonas','Porque Judá pediu ao rei da Babilônia que atacasse a cidade no lugar dela'],
    com:'O Senhor é tardio em irar-se, mas grande em força e ao culpado não tem por inocente (Na 1:3).', refs:'Na 1:2-3; Jn 3:10'},
   {q:'Como o mesmo Deus pode ser vingador e fortaleza?',
    com:'Sua justiça derruba o opressor e, ao mesmo tempo, protege os que confiam nele (Na 1:2,7).', refs:'Na 1:2-8'},
   {q:'Como Paulo usa a imagem de Na 1:15?',
    ops:['Para os que pregam o evangelho','Para os anjos que servem no céu','Para os viajantes da fé'],
    com:'Quão formosos os pés dos que anunciam a paz (Rm 10:15).', refs:'Rm 10:14-15'}
  ],
  comparar:{t:'o refúgio na angústia', passagens:[
    {ref:'Sl 46:1', t:'Deus é o nosso refúgio e fortaleza, socorro bem presente na angústia.'},
    {ref:'Na 1:7', t:'O Senhor é bom, ele serve de fortaleza no dia da angústia.'},
    {ref:'2Tm 2:19', t:'O Senhor conhece os que são seus.'}],
   q:'O que essas passagens mostram?',
   com:'Deus é refúgio seguro e conhece pessoalmente quem se abriga nele.'},
  cristo:'Naum anunciou a queda do opressor e a paz para Judá. Jesus venceu o opressor maior, o diabo, e despojou os principados na cruz (Cl 2:15). Ele é a fortaleza de quem confia nele, e os seus mensageiros levam pelos montes a boa-nova da paz (Rm 10:15).',
  aplicar:['Memorize Naum 1:7 e use numa angústia.','Anuncie a alguém a paz que você tem em Cristo.']
 }});

/* ===================== Na 2–3 ===================== */
CAPS.push({...JUDA, id:'na-02', title:'Naum 2–3: a queda de Nínive', ref:'Na 2–3',
 scenes:[
  {place:'As portas dos rios se abrem', ref:'Na 2', bg:'nilo', cue:'luto', flags:{gente:[{id:'soldado',nm:'Soldado medo',r:'laD',x:200}]},
   hot:[{n:'queda',x:300,y:240,label:'612 a.C.'}], beats:[
    {nar:'As portas dos rios se abrirão, e o palácio se derreterá. Saqueai a prata, saqueai o ouro, porque não há fim das riquezas.', ref:'Na 2:6,9'},
    {game:'lacuna', w:'rios', ops:['montes','reis']},
    {nar:'Eis que eu estou contra ti, diz o Senhor dos Exércitos.', ref:'Na 2:13'},
    {game:'texto', q:'Por onde a cidade seria invadida?', ops:['Pelas portas dos rios','Pelo céu','Por um túnel'], ref:'Na 2:6', tip:'Nínive ficava no Tigre.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ai da cidade ensanguentada', ref:'Na 3:1-7', bg:'luto', cue:'luto', flags:{noite:true},
   hot:[{n:'sangue',x:300,y:240,label:'A crueldade assíria'}], beats:[
    {nar:'Ai da cidade ensanguentada! Ela está toda cheia de mentiras e de rapina! Não se aparta dela o roubo.', ref:'Na 3:1'},
    {game:'lacuna', w:'ensanguentada', ops:['dourada','santa']},
    {game:'texto', q:'Como Naum descreve Nínive?', ops:['Cidade de sangue, mentira e roubo','Cidade de paz','Cidade santa'], ref:'Na 3:1', tip:'Uma lista de crimes.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não há cura para a tua ferida', ref:'Na 3:8-19', bg:'portas', cue:'luto', flags:{gente:POVO},
   hot:[{n:'aplausos',x:300,y:240,label:'Todos batem palmas'}], beats:[
    {who:'Naum', t:'Não há cura para a tua ferida; a tua chaga é dolorosa. Todos os que ouvirem a tua fama baterão as palmas sobre ti; porque sobre quem não passou continuamente a tua malícia?', ref:'Na 3:19'},
    {game:'lacuna', w:'cura', ops:['festa','porta']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['As portas dos rios se abrirão','O palácio se derreterá','Eis que eu estou contra ti','Ai da cidade ensanguentada','Não há cura para a tua ferida','Todos baterão as palmas sobre ti'], ref:'Na 2–3', done:'Naum descreveu a queda de Nínive como se a visse: carros nas ruas, portas dos rios abertas, saque. A cidade cheia de sangue e mentira cairia sem remédio, e todas as nações que ela oprimiu aplaudiriam.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eis que eu estou contra ti, diz o Senhor dos Exércitos', ref:'Na 2:13'}
  ]}
 ],
 notes:{
  queda:{tipo:'hist', t:'612 a.C.', p:['Em 612 a.C., uma coalizão de babilônios e medos cercou Nínive. Relatos antigos falam de enchentes do Tigre que danificaram as muralhas, o que combina com "as portas dos rios se abrirão" (Na 2:6).','A cidade foi saqueada e destruída. Depois de um tempo, ninguém sabia mais onde Nínive ficava, até que arqueólogos a escavaram no século 19, perto de Mossul, no Iraque.'], src:'Na 2:1-10; Sf 2:13-15.'},
  sangue:{tipo:'hist', t:'A crueldade assíria', p:['Os reis assírios se gabavam, em inscrições, de esfolar, empalar e mutilar inimigos, e de deportar povos inteiros. Nínive enriqueceu com o saque das nações (Na 2:9-12; 3:1).','Naum compara Nínive a uma prostituta e feiticeira que vendia nações (Na 3:4). Deus mesmo expõe a sua vergonha (Na 3:5-7). Tebas, a grande cidade egípcia protegida pelo Nilo, já tinha caído; Nínive não seria melhor (Na 3:8-10).'], src:'2Rs 18:13-35; Is 10:5-14; Na 3:1-10.'},
  aplausos:{tipo:'teo', t:'Todos batem palmas', p:['Os pastores (líderes) da Assíria dormem, o povo se espalha pelos montes, e não há quem o ajunte (Na 3:18). A ferida é incurável (Na 3:19).','O livro termina com uma pergunta: sobre quem não passou a sua maldade? (Na 3:19). Todos os oprimidos aplaudem a queda. Jonas mostra a misericórdia de Deus para Nínive arrependida; Naum mostra a justiça de Deus para Nínive endurecida. As duas coisas são verdade.'], src:'Jn 4:11; Na 3:11-19; Ap 18:9-20.'}
 },
 endTitle:'A queda de Nínive', endText:'Naum descreveu o ataque contra Nínive: o destruidor avança; os escudos dos seus guerreiros são vermelhos, os carros brilham como tochas e correm pelas ruas. As portas dos rios se abrem, e o palácio desaba. Saqueiem a prata, saqueiem o ouro! Não há fim para os tesouros. Onde está agora a toca dos leões, onde o leão guardava a presa? Eu estou contra você, diz o Senhor dos Exércitos. Ai da cidade sanguinária, cheia de mentiras e de roubos! Ouve-se o estalo dos chicotes, o barulho das rodas, cavalos galopando e carros saltando. Você é melhor que Tebas, que ficava junto ao Nilo? Ela também caiu. Não há remédio para a sua ferida; o seu golpe é mortal. Todos os que ouvem a notícia batem palmas, porque quem não sofreu com a sua crueldade sem fim?',
 events:[['O destruidor sobe','Na 2:1'],['As portas dos rios se abrem','Na 2:6'],['Eis que eu estou contra ti','Na 2:13'],['Ai da cidade ensanguentada','Na 3:1'],['Tebas também caiu','Na 3:8'],['Não há cura para a tua ferida','Na 3:19']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Caiu, caiu a grande Babilônia.','Ap 18:2'],['Minha é a vingança; eu recompensarei, diz o Senhor.','Rm 12:19'],['Despojando os principados e potestades, os expôs publicamente.','Cl 2:15']]},
 promessa:{t:'Deus derruba os opressores', ref:'Na 2:13'},
 versiculo:{v:'Eis que eu estou contra ti, diz o Senhor dos Exércitos', ref:'Na 2:13'},
 conversa:['Por onde Nínive foi invadida? (Na 2:6)','Como Naum chama Nínive? (Na 3:1)','O que os povos fazem ao ouvir da queda? (Na 3:19)'],
 read:'Leiam Naum 3:1,19 e Romanos 12:17-21. Perguntem: eu deixo a vingança com Deus?',
 estudo:{
  leitura:'Isaías 10:5-19; Jonas 3–4; Naum 2–3; Romanos 12:17-21; Apocalipse 18:1-10',
  interpretar:[
   {q:'Por que Deus estava contra Nínive?',
    ops:['Pela sua violência, mentira e opressão das nações','Pela sua pobreza e pela falta de um templo ao Senhor','Pela aliança que fez com o reino de Judá'],
    com:'Ai da cidade ensanguentada! Ela está toda cheia de mentiras e de rapina! (Na 3:1).', refs:'Na 3:1-4'},
   {q:'O que Jonas e Naum juntos ensinam sobre Deus?',
    com:'Que Deus é misericordioso com quem se arrepende e justo com quem persiste no mal (Jn 3:10; Na 1:3).', refs:'Jn 3:10; Na 1:3; 3:19'},
   {q:'Por que a queda de Nínive era boa notícia para Judá?',
    ops:['Porque o opressor que os esmagava seria derrubado','Porque Judá ficaria com todo o ouro e a prata da cidade','Porque os ninivitas passariam a morar em Jerusalém'],
    com:'Sobre quem não passou continuamente a tua malícia? (Na 3:19).', refs:'Na 1:13-15; 3:19'}
  ],
  comparar:{t:'a queda das cidades orgulhosas', passagens:[
    {ref:'Na 3:1', t:'Ai da cidade ensanguentada!'},
    {ref:'Sf 2:15', t:'Esta é a cidade alegre... Como se tornou em desolação!'},
    {ref:'Ap 18:2', t:'Caiu, caiu a grande Babilônia.'}],
   q:'O que essas passagens mostram?',
   com:'Todo império que se levanta contra Deus e oprime cai; o reino de Deus permanece.'},
  cristo:'Nínive caiu sem remédio. Mas para o pecador que se arrepende há cura: Jesus levou as nossas feridas, e pelas suas pisaduras fomos sarados (Is 53:5; 1Pe 2:24). Na cruz, ele também derrubou o grande opressor e expôs publicamente os poderes do mal (Cl 2:15). Um dia, todo o mal será julgado.',
  aplicar:['Entregue a Deus a vontade de se vingar de alguém.','Agradeça porque, em Cristo, a sua ferida tem cura.']
 }});

/* ===================== Hc 1 ===================== */
CAPS.push({...JUDA, id:'hc-01', title:'Habacuque 1: até quando, Senhor?', ref:'Hc 1',
 scenes:[
  {place:'Clamo, e não escutas', ref:'Hc 1:1-4', bg:'portas', cue:'luto', flags:{gente:[{...HAB, x:200}]},
   hot:[{n:'queixa',x:300,y:240,label:'A primeira queixa'}], beats:[
    {who:'Habacuque', t:'Até quando, Senhor, clamarei eu, e tu não me escutarás? Gritar-te-ei: Violência! E não salvarás?', ref:'Hc 1:2'},
    {game:'lacuna', w:'Violência', ops:['Paz','Alegria']},
    {nar:'Por esta causa, a lei se afrouxa, e a sentença nunca sai; porque o ímpio cerca o justo, e sai o juízo pervertido.', ref:'Hc 1:4'},
    {game:'texto', q:'Do que Habacuque se queixava?', ops:['Da violência e injustiça em Judá, sem resposta de Deus','Da falta de comida','Do frio'], ref:'Hc 1:2-4', tip:'Ele leva a pergunta direto a Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Eu suscito os caldeus', ref:'Hc 1:5-11', bg:'caravana', cue:'luto', flags:{gente:[{id:'caldeu',nm:'Caldeu',r:'laD',x:200}]},
   hot:[{n:'caldeus',x:300,y:240,label:'Uma resposta inesperada'}], beats:[
    {nar:'Vede entre as nações, e olhai, e maravilhai-vos, e admirai-vos; porque realizo, em vossos dias, uma obra que vós não crereis, quando vos for contada. Porque eis que suscito os caldeus, nação amarga e apressada.', ref:'Hc 1:5-6'},
    {game:'lacuna', w:'caldeus', ops:['egípcios','gregos']},
    {game:'texto', q:'Quem Deus usaria para julgar Judá?', ops:['Os caldeus (babilônios)','Os egípcios','Os assírios'], ref:'Hc 1:6', tip:'Uma nação ainda pior.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Tu és tão puro de olhos', ref:'Hc 1:12-17', bg:'ceu', cue:'luto', flags:{gente:[{...HAB, x:200}]},
   hot:[{n:'segunda',x:300,y:240,label:'A segunda queixa'}], beats:[
    {who:'Habacuque', t:'Não és tu desde sempre, ó Senhor, meu Deus, meu Santo? Nós não morreremos. Tu és tão puro de olhos, que não podes ver o mal. Por que, pois, olhas para os que procedem aleivosamente?', ref:'Hc 1:12-13'},
    {game:'lacuna', w:'puro', ops:['cansado','distante']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Até quando, Senhor, clamarei?','Violência! E não salvarás?','O ímpio cerca o justo','Eis que suscito os caldeus','Tu és tão puro de olhos','Por que olhas para os traidores?'], ref:'Hc 1', done:'Habacuque perguntou por que Deus não fazia nada com a injustiça em Judá. Deus respondeu que usaria os babilônios. Isso gerou uma pergunta maior: como um Deus santo usa um povo ainda mais perverso? Habacuque leva as dúvidas a Deus, não para longe dele.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Até quando, Senhor, clamarei eu, e tu não me escutarás?', ref:'Hc 1:2'}
  ]}
 ],
 notes:{
  queixa:{tipo:'teo', t:'A primeira queixa', p:['Habacuque profetizou em Judá pouco antes da invasão babilônica (cerca de 609–598 a.C.), provavelmente nos dias de Jeoaquim, rei violento e injusto (2Rs 23:36-37; Jr 22:13-17).','O livro é um diálogo com Deus. Habacuque não fala ao povo, fala com Deus: até quando clamarei e não ouvirás? (Hc 1:2). Levar a dúvida e a dor diretamente a Deus é um ato de fé, como nos Salmos (Sl 13:1).'], src:'2Rs 23:36 – 24:4; Jr 22:13-17; Sl 13; Hc 1:1-4.'},
  caldeus:{tipo:'hist', t:'Uma resposta inesperada', p:['Deus responde com algo incrível: vou levantar os caldeus (babilônios), nação cruel e rápida, que zomba de reis e faz da sua força o seu deus (Hc 1:6-11). Em 605 a.C., Nabucodonosor venceu o Egito em Carquemis e passou a dominar Judá.','Paulo citou Hc 1:5 em Antioquia da Pisídia, avisando que Deus faria uma obra que muitos não creriam: a salvação por Jesus (At 13:40-41).'], src:'2Rs 24:1-2; Jr 25:1-11; Hc 1:5-11; At 13:40-41.'},
  segunda:{tipo:'teo', t:'A segunda queixa', p:['Habacuque começa com fé: tu és eterno, meu Santo; nós não morreremos (Hc 1:12). Mas pergunta: tu és puro demais para ver o mal; como ficas calado enquanto o ímpio engole o mais justo do que ele? (Hc 1:13).','Ele compara os babilônios a pescadores que pegam povos como peixes na rede e depois adoram a rede (Hc 1:14-17). A pergunta é honesta e ousada, e Deus a responde no capítulo 2.'], src:'Hc 1:12-17; Sl 73; Jó 21:7.'}
 },
 endTitle:'Até quando?', endText:'Habacuque orou: até quando, Senhor, vou pedir socorro sem que tu me ouças? Clamo: violência! E tu não salvas. Por que me fazes ver a injustiça? Há destruição e violência na minha frente; a lei perdeu a força, e a justiça nunca prevalece. O Senhor respondeu: olhem as nações e fiquem espantados, porque vou fazer nos seus dias algo que vocês não acreditariam se lhes contassem. Vou levantar os babilônios, povo cruel e impetuoso, que atravessa a terra para tomar casas que não são suas. Habacuque disse: Senhor, tu não és desde a eternidade, meu Deus, meu Santo? Nós não morreremos. Os teus olhos são puros demais para ver o mal. Então por que ficas calado enquanto os perversos engolem os que são mais justos do que eles?',
 events:[['Até quando, Senhor?','Hc 1:2'],['A lei se afrouxa','Hc 1:4'],['Uma obra que não crereis','Hc 1:5'],['Suscito os caldeus','Hc 1:6'],['Meu Santo, não morreremos','Hc 1:12'],['Tão puro de olhos','Hc 1:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Vede, ó desprezadores... porque eu opero uma obra em vossos dias.','At 13:41'],['Lançando sobre ele toda a vossa ansiedade, porque ele tem cuidado de vós.','1Pe 5:7'],['E Deus não fará justiça aos seus escolhidos, que clamam a ele de dia e de noite?','Lc 18:7']]},
 promessa:{t:'Deus ouve as perguntas honestas dos seus', ref:'Hc 1:12'},
 versiculo:{v:'Até quando, Senhor, clamarei eu, e tu não me escutarás?', ref:'Hc 1:2'},
 conversa:['O que Habacuque perguntou a Deus? (Hc 1:2)','Quem Deus levantaria? (Hc 1:6)','Qual era a dúvida de Habacuque sobre isso? (Hc 1:13)'],
 read:'Leiam Habacuque 1:2-4,12-13 e Salmo 13. Perguntem: eu levo as minhas dúvidas a Deus ou fujo dele com elas?',
 estudo:{
  leitura:'Salmos 13; 73; Habacuque 1; Lucas 18:1-8; Atos 13:38-41',
  interpretar:[
   {q:'A quem Habacuque dirige a sua queixa?',
    ops:['Diretamente a Deus','Aos sacerdotes do templo','Ao rei da Babilônia'],
    com:'Até quando, Senhor, clamarei eu, e tu não me escutarás? (Hc 1:2).', refs:'Hc 1:2-4'},
   {q:'Por que a resposta de Deus em Hc 1:5-11 era tão difícil?',
    com:'Porque Deus usaria os babilônios, um povo ainda mais cruel, para julgar Judá (Hc 1:6-11).', refs:'Hc 1:5-11'},
   {q:'O que Habacuque afirma antes de fazer a segunda pergunta?',
    ops:['Que Deus é eterno e santo, e que o povo não morreria','Que Deus tinha se esquecido do pacto feito com o seu povo','Que a Babilônia era mais justa do que o povo de Judá'],
    com:'Não és tu desde sempre, ó Senhor, meu Deus, meu Santo? Nós não morreremos (Hc 1:12).', refs:'Hc 1:12'}
  ],
  comparar:{t:'até quando?', passagens:[
    {ref:'Sl 13:1', t:'Até quando te esquecerás de mim, Senhor?'},
    {ref:'Hc 1:2', t:'Até quando, Senhor, clamarei eu?'},
    {ref:'Ap 6:10', t:'Até quando, ó verdadeiro e santo Senhor, não julgas?'}],
   q:'O que essas passagens mostram?',
   com:'A pergunta "até quando" atravessa a Bíblia, e Deus a acolhe.'},
  cristo:'Habacuque clamou e parecia não ser ouvido. Na cruz, Jesus também clamou: Deus meu, por que me desamparaste? (Mt 27:46). Ele entrou no silêncio de Deus para que nós fôssemos ouvidos. Por ele, podemos levar as nossas perguntas ao Pai com confiança (Hb 4:16).',
  aplicar:['Escreva uma pergunta difícil que você tem e leve a Deus em oração.','Comece a oração lembrando quem Deus é, como Habacuque fez.']
 }});

/* ===================== Hc 2 ===================== */
CAPS.push({...JUDA, id:'hc-02', title:'Habacuque 2: o justo, pela sua fé, viverá', ref:'Hc 2',
 scenes:[
  {place:'Sobre a minha guarda', ref:'Hc 2:1-3', bg:'portas', cue:'alianca', flags:{noite:true, gente:[{...HAB, x:200}]},
   hot:[{n:'torre',x:300,y:240,label:'Escreve a visão'}], beats:[
    {who:'Habacuque', t:'Sobre a minha guarda estarei, e sobre a fortaleza me apresentarei, e vigiarei para ver o que fala comigo.', ref:'Hc 2:1'},
    {nar:'Escreve a visão e torna-a bem legível sobre tábuas, para que a possa ler o que correndo passa. Se tardar, espera-o, porque, certamente, virá, não tardará.', ref:'Hc 2:2-3'},
    {game:'lacuna', w:'visão', ops:['carta','música']},
    {game:'texto', q:'O que Habacuque fez depois de perguntar?', ops:['Ficou de guarda esperando a resposta de Deus','Foi embora','Esqueceu'], ref:'Hc 2:1', tip:'Como uma sentinela.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O justo viverá pela fé', ref:'Hc 2:4', bg:'ceu', cue:'alianca', flags:{gloria:true},
   hot:[{n:'fe',x:300,y:240,label:'Citado três vezes no NT'}], beats:[
    {nar:'Eis que a sua alma se incha, não é reta nele; mas o justo, pela sua fé, viverá.', ref:'Hc 2:4'},
    {game:'lacuna', w:'fé', ops:['força','riqueza']},
    {game:'texto', q:'Como o justo viverá?', ops:['Pela sua fé','Pela sua força','Pelo seu dinheiro'], ref:'Hc 2:4', tip:'O contrário do orgulhoso.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A glória encherá a terra', ref:'Hc 2:5-20', bg:'templo', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'ais',x:300,y:240,label:'Cinco ais'}], beats:[
    {nar:'Porque a terra se encherá do conhecimento da glória do Senhor, como as águas cobrem o mar.', ref:'Hc 2:14'},
    {who:'Habacuque', t:'Mas o Senhor está no seu santo templo; cale-se diante dele toda a terra.', ref:'Hc 2:20'},
    {game:'lacuna', w:'templo', ops:['deserto','mercado']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Sobre a minha guarda estarei','Escreve a visão em tábuas','Se tardar, espera-o','O justo, pela sua fé, viverá','A terra se encherá da glória do Senhor','Cale-se diante dele toda a terra'], ref:'Hc 2', done:'Habacuque esperou como sentinela, e Deus respondeu: escreva a visão; ela virá no tempo certo. O orgulhoso cai, mas o justo viverá pela fé. Babilônia receberia cinco "ais", e um dia a terra se encheria da glória de Deus. Diante disso, toda a terra se cala.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O justo, pela sua fé, viverá', ref:'Hc 2:4'}
  ]}
 ],
 notes:{
  torre:{tipo:'teo', t:'Escreve a visão', p:['Depois de perguntar, Habacuque sobe à torre de vigia para esperar a resposta (Hc 2:1). Quem leva perguntas a Deus deve também esperar e ouvir.','Deus manda escrever a visão em tábuas, de forma clara, para que um mensageiro possa ler correndo (Hc 2:2). A visão tem tempo marcado: se demorar, espere, porque certamente virá (Hc 2:3). Hebreus aplica isso à volta de Cristo (Hb 10:37).'], src:'Is 21:6-8; Hc 2:1-3; Hb 10:36-37; 2Pe 3:9.'},
  fe:{tipo:'teo', t:'Citado três vezes no NT', p:['O orgulhoso (Babilônia) tem a alma inchada e torta, mas o justo vive pela sua fé, isto é, pela confiança fiel em Deus (Hc 2:4).','Paulo usa este verso como base da justificação pela fé (Rm 1:17; Gl 3:11), e Hebreus o usa para chamar à perseverança (Hb 10:38). Lutero contou que este verso, lido em Romanos, mudou a sua vida. A fé não é só o começo; é o modo de viver.'], src:'Gn 15:6; Hc 2:4; Rm 1:16-17; Gl 3:11; Hb 10:38-39.'},
  ais:{tipo:'hist', t:'Cinco ais', p:['Deus pronuncia cinco "ais" sobre Babilônia: pela ganância que saqueia, pelo lucro injusto, pela cidade construída com sangue, pela humilhação dos vizinhos e pela idolatria (Hc 2:6-19).','No meio dos ais, a esperança: a terra se encherá do conhecimento da glória do Senhor como as águas cobrem o mar (Hc 2:14; Is 11:9). Os ídolos são mudos, mas o Senhor está no seu santo templo; toda a terra se cale diante dele (Hc 2:18-20).'], src:'Is 11:9; Hc 2:5-20; Sl 46:10.'}
 },
 endTitle:'O justo viverá pela fé', endText:'Habacuque disse: vou ficar no meu posto de vigia e esperar para ver o que o Senhor vai me dizer. O Senhor respondeu: escreva a visão; escreva em tábuas com clareza, para que se possa ler de passagem. A visão espera o tempo certo; ela fala do fim e não falhará. Se demorar, espere, porque ela certamente virá. Veja: o orgulhoso tem a alma torta, mas o justo viverá pela sua fé. Ai de quem junta o que não é seu! Ai de quem constrói a sua casa com lucro injusto! Ai de quem edifica a cidade com sangue! Porque a terra se encherá do conhecimento da glória do Senhor, como as águas cobrem o mar. De que serve um ídolo, que não pode falar? Mas o Senhor está no seu santo templo; toda a terra se cale diante dele.',
 events:[['Sobre a minha guarda','Hc 2:1'],['Escreve a visão','Hc 2:2'],['Se tardar, espera-o','Hc 2:3'],['O justo viverá pela fé','Hc 2:4'],['A terra cheia da glória','Hc 2:14'],['Cale-se toda a terra','Hc 2:20']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Nele se descobre a justiça de Deus de fé em fé, como está escrito: Mas o justo viverá da fé.','Rm 1:17'],['É evidente que pela lei ninguém será justificado diante de Deus, porque o justo viverá da fé.','Gl 3:11'],['Ainda um poucochinho de tempo, e o que há de vir virá e não tardará.','Hb 10:37']]},
 promessa:{t:'A terra se encherá da glória do Senhor', ref:'Hc 2:14'},
 versiculo:{v:'O justo, pela sua fé, viverá', ref:'Hc 2:4'},
 conversa:['Onde Habacuque esperou a resposta? (Hc 2:1)','Como o justo viverá? (Hc 2:4)','Do que a terra se encherá? (Hc 2:14)'],
 read:'Leiam Habacuque 2:1-4 e Romanos 1:16-17. Perguntem: eu vivo pela fé ou pela vista?',
 estudo:{
  leitura:'Gênesis 15:6; Habacuque 2; Romanos 1:16-17; Gálatas 3:6-14; Hebreus 10:35-39',
  interpretar:[
   {q:'O que Deus manda fazer com a visão?',
    ops:['Escrever com clareza e esperar o seu tempo','Guardar segredo até o fim da sua vida','Contar só ao rei e aos seus sacerdotes'],
    com:'Escreve a visão e torna-a bem legível sobre tábuas... Se tardar, espera-o (Hc 2:2-3).', refs:'Hc 2:2-3'},
   {q:'Qual o contraste de Hc 2:4?',
    com:'O orgulhoso tem a alma inchada e torta; o justo vive confiando em Deus (Hc 2:4).', refs:'Hc 2:4'},
   {q:'Como Paulo usa Hc 2:4?',
    ops:['Para mostrar que somos justificados pela fé, não pelas obras da lei','Para mostrar que a fé só vale quando vem junto com a circuncisão da lei','Para mostrar que os justos nunca passam por dúvidas nem por sofrimento'],
    com:'O justo viverá da fé (Rm 1:17; Gl 3:11).', refs:'Rm 1:17; Gl 3:11'}
  ],
  comparar:{t:'o justo viverá da fé', passagens:[
    {ref:'Hc 2:4', t:'O justo, pela sua fé, viverá.'},
    {ref:'Rm 1:17', t:'Mas o justo viverá da fé.'},
    {ref:'Hb 10:38', t:'Mas o justo viverá da fé; e, se ele recuar, a minha alma não tem prazer nele.'}],
   q:'O que essas passagens mostram?',
   com:'Um verso de Habacuque se tornou o coração do evangelho: justificados e sustentados pela fé.'},
  cristo:'Deus disse a Habacuque: o justo viverá pela fé. Paulo mostrou que essa justiça vem de Deus por meio da fé em Jesus Cristo (Rm 3:22). Cristo é o Justo que viveu em fidelidade perfeita, e nele somos declarados justos. E a promessa de que a terra se encherá da glória do Senhor se cumprirá quando ele voltar.',
  aplicar:['Agradeça porque você é justificado pela fé em Cristo, não pelos seus méritos.','Escreva uma promessa de Deus e espere por ela com paciência.']
 }});

/* ===================== Hc 3 ===================== */
CAPS.push({...JUDA, id:'hc-03', title:'Habacuque 3: ainda que a figueira não floresça', ref:'Hc 3',
 scenes:[
  {place:'Na ira, lembra-te da misericórdia', ref:'Hc 3:1-2', bg:'templo', cue:'alianca', flags:{gente:[{...HAB, x:200}]},
   hot:[{n:'aviva',x:300,y:240,label:'Uma oração cantada'}], beats:[
    {who:'Habacuque', t:'Ouvi, Senhor, a tua palavra e temi; aviva, ó Senhor, a tua obra no meio dos anos, no meio dos anos a notifica; na ira, lembra-te da misericórdia.', ref:'Hc 3:2'},
    {game:'lacuna', w:'misericórdia', ops:['vingança','espada']},
    {game:'texto', q:'O que Habacuque pede a Deus na ira?', ops:['Que se lembre da misericórdia','Que destrua tudo','Que esqueça o povo'], ref:'Hc 3:2', tip:'Juízo com compaixão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Deus veio de Temã', ref:'Hc 3:3-15', bg:'redemoinho', cue:'alianca', flags:{gloria:true},
   hot:[{n:'teofania',x:300,y:240,label:'Como no Êxodo'}], beats:[
    {nar:'Deus veio de Temã, e o Santo, do monte de Parã. A sua glória cobriu os céus, e a terra encheu-se do seu louvor. E o resplendor se fez como a luz.', ref:'Hc 3:3-4'},
    {game:'lacuna', w:'glória', ops:['sombra','poeira']},
    {game:'texto', q:'Que história Habacuque lembra no cântico?', ops:['A saída do Egito e a conquista, quando Deus veio salvar','A criação de Adão','O dilúvio'], ref:'Hc 3:3-15', tip:'Mar, montes, sol e lua param.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Todavia, eu me alegrarei', ref:'Hc 3:16-19', bg:'campo', cue:'alianca', flags:{gloria:true, gente:[{...HAB, x:200}]},
   hot:[{n:'figueira',x:300,y:240,label:'Pés como os das cervas'}], beats:[
    {nar:'Porque ainda que a figueira não floresça, nem haja fruto na vide; o produto da oliveira minta, e os campos não produzam mantimento; as ovelhas da malhada sejam arrebatadas, e nos currais não haja vacas.', ref:'Hc 3:17'},
    {who:'Habacuque', t:'Todavia, eu me alegrarei no Senhor, exultarei no Deus da minha salvação. Jeová, o Senhor, é minha força, e fará os meus pés como os das cervas.', ref:'Hc 3:18-19'},
    {game:'lacuna', w:'alegrarei', ops:['queixarei','esconderei']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Ouvi, Senhor, a tua palavra e temi','Na ira, lembra-te da misericórdia','Deus veio de Temã','A sua glória cobriu os céus','Ainda que a figueira não floresça','Todavia, eu me alegrarei no Senhor'], ref:'Hc 3', done:'Habacuque terminou cantando. Pediu misericórdia, lembrou como Deus salvou o povo no passado, e decidiu: mesmo que tudo falte, a figueira, a vinha, o rebanho, eu me alegrarei no Senhor. O livro que começou com "até quando?" termina com alegria.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Todavia, eu me alegrarei no Senhor, exultarei no Deus da minha salvação', ref:'Hc 3:18'}
  ]}
 ],
 notes:{
  aviva:{tipo:'teo', t:'Uma oração cantada', p:['Hc 3 é uma oração "sobre Sigionote", com "Selá" e nota ao mestre de canto no fim (Hc 3:1,19): um salmo para ser cantado no templo.','Depois de ouvir que o juízo viria, Habacuque teme e pede: aviva a tua obra no meio dos anos; na ira, lembra-te da misericórdia (Hc 3:2). Ele não pede que o juízo seja cancelado, mas que Deus repita as suas obras de salvação e seja misericordioso.'], src:'Sl 85:6; Hc 3:1-2; Tg 2:13.'},
  teofania:{tipo:'hist', t:'Como no Êxodo', p:['Habacuque descreve Deus vindo de Temã e Parã, regiões ao sul, por onde Israel passou saindo do Sinai (Dt 33:2). Montes tremem, rios se partem, sol e lua param (Hc 3:6-11), lembrando o Mar Vermelho, o Jordão e Gibeão (Êx 14; Js 3; 10:12-13).','Deus saiu para salvar o seu povo e o seu ungido (Hc 3:13). Lembrar o que Deus fez no passado dá forças para confiar no presente.'], src:'Êx 14–15; Dt 33:2; Js 3; 10:12-14; Sl 77:11-20; Hc 3:3-15.'},
  figueira:{tipo:'teo', t:'Pés como os das cervas', p:['Habacuque imagina a perda de tudo: figueira, vinha, oliveira, campo, ovelhas e gado, toda a economia de Judá (Hc 3:17). Mesmo assim: eu me alegrarei no Senhor (Hc 3:18). A alegria não depende das circunstâncias, mas de Deus.','O Senhor é a sua força e lhe dá pés firmes como os da corça, que anda nos lugares altos e perigosos sem cair (Hc 3:19; Sl 18:33). É a fé de Hc 2:4 vivida na prática.'], src:'Sl 18:32-33; Hc 3:16-19; Fp 4:4,11-13.'}
 },
 endTitle:'Todavia, eu me alegrarei', endText:'Habacuque orou cantando: Senhor, ouvi falar da tua fama e tremo diante dos teus feitos. Realiza de novo as tuas obras nos nossos dias; na ira, lembra-te da misericórdia. Deus veio de Temã, o Santo veio do monte Parã. A sua glória cobriu os céus, e a terra se encheu do seu louvor. O seu brilho era como a luz do sol. Os montes tremeram, as águas se abriram, o sol e a lua pararam no céu. Tu saíste para salvar o teu povo. Ouvi isso, e o meu coração disparou; mas esperarei com calma o dia da angústia. Ainda que a figueira não floresça e não haja uvas nas videiras, ainda que a oliveira não dê fruto e os campos não produzam alimento, ainda que não haja ovelhas no curral nem bois nos estábulos, mesmo assim eu me alegrarei no Senhor e exultarei no Deus da minha salvação. O Senhor Deus é a minha força; ele me dá pés como os da corça e me faz andar nos lugares altos.',
 events:[['Ouvi a tua palavra e temi','Hc 3:2'],['Na ira, lembra-te da misericórdia','Hc 3:2'],['Deus veio de Temã','Hc 3:3'],['Saíste para salvar o teu povo','Hc 3:13'],['Ainda que a figueira não floresça','Hc 3:17'],['Todavia, eu me alegrarei','Hc 3:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Regozijai-vos, sempre, no Senhor; outra vez digo: regozijai-vos.','Fp 4:4'],['Já aprendi a contentar-me com o que tenho.','Fp 4:11'],['Posso todas as coisas naquele que me fortalece.','Fp 4:13']]},
 promessa:{t:'O Senhor é a força de quem confia nele', ref:'Hc 3:19'},
 versiculo:{v:'Todavia, eu me alegrarei no Senhor, exultarei no Deus da minha salvação', ref:'Hc 3:18'},
 conversa:['O que Habacuque pediu na ira? (Hc 3:2)','O que poderia faltar? (Hc 3:17)','O que ele decidiu fazer mesmo assim? (Hc 3:18)'],
 read:'Leiam Habacuque 3:17-19 e Filipenses 4:4-13. Perguntem: a minha alegria depende das circunstâncias ou do Senhor?',
 estudo:{
  leitura:'Salmos 18:30-33; 77:11-20; Habacuque 3; Filipenses 4:4-13; 2 Coríntios 4:7-18',
  interpretar:[
   {q:'Por que Habacuque lembra o Êxodo em Hc 3:3-15?',
    ops:['Para fortalecer a fé lembrando como Deus salvou no passado','Para mostrar que Deus agia no passado, mas já não age do mesmo modo hoje','Para convencer o povo a deixar Judá e fazer outra viagem pelo deserto'],
    com:'Tu saíste para salvamento do teu povo (Hc 3:13).', refs:'Hc 3:3-15'},
   {q:'O que Hc 3:17 descreve?',
    com:'A perda completa de colheitas e rebanhos, todo o sustento de uma família em Judá (Hc 3:17).', refs:'Hc 3:17'},
   {q:'Em que se baseia a alegria de Habacuque?',
    ops:['No Senhor, o Deus da sua salvação','Na boa colheita que esperava ter','Na derrota da Babilônia, já marcada'],
    com:'Todavia, eu me alegrarei no Senhor, exultarei no Deus da minha salvação (Hc 3:18).', refs:'Hc 3:18-19'}
  ],
  comparar:{t:'alegria apesar de tudo', passagens:[
    {ref:'Hc 3:18', t:'Todavia, eu me alegrarei no Senhor.'},
    {ref:'Fp 4:4', t:'Regozijai-vos, sempre, no Senhor.'},
    {ref:'2Co 4:8', t:'Em tudo somos atribulados, mas não angustiados.'}],
   q:'O que essas passagens mostram?',
   com:'A alegria do crente está em Deus, e por isso resiste às perdas.'},
  cristo:'Habacuque se alegrou no Deus da sua salvação mesmo sem figueira nem rebanho. Jesus, pela alegria que lhe estava proposta, suportou a cruz (Hb 12:2). Nele temos uma alegria que ninguém tira (Jo 16:22). O Deus que "saiu para salvar o seu ungido" (Hc 3:13) ressuscitou o seu Ungido, Jesus.',
  aplicar:['Escreva o seu próprio "ainda que... todavia eu me alegrarei".','Lembre uma obra de Deus no seu passado e agradeça.']
 }});

/* ===================== Sf 1 ===================== */
CAPS.push({...JUDA, id:'sf-01', title:'Sofonias 1: o grande dia do Senhor', ref:'Sf 1',
 scenes:[
  {place:'Nos dias de Josias', ref:'Sf 1:1-6', bg:'templo', cue:'luto', flags:{gente:[{...SOF, x:200}]},
   hot:[{n:'sofonias',x:300,y:240,label:'Bisneto de Ezequias'}], beats:[
    {nar:'Palavra do Senhor que veio a Sofonias, filho de Cusi, filho de Gedalias, filho de Amarias, filho de Ezequias, nos dias de Josias, filho de Amom, rei de Judá.', ref:'Sf 1:1'},
    {game:'lacuna', w:'Josias', ops:['Acabe','Saul']},
    {nar:'E os que se inclinam no telhado ao exército do céu; e os que se inclinam jurando ao Senhor e juram por Milcom; e os que deixam de andar em seguimento do Senhor.', ref:'Sf 1:5-6'},
    {game:'texto', q:'Em que reinado Sofonias profetizou?', ops:['No de Josias','No de Davi','No de Acabe'], ref:'Sf 1:1', tip:'O rei da reforma.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Com lanternas', ref:'Sf 1:7-13', bg:'portas', cue:'luto', flags:{noite:true, gente:POVO.slice(0,3)},
   hot:[{n:'lanternas',x:300,y:240,label:'Os acomodados'}], beats:[
    {nar:'E há de ser que, naquele tempo, esquadrinharei Jerusalém com lanternas e farei visitação sobre os homens que estão assentados sobre as suas fezes, que dizem no seu coração: O Senhor não faz bem nem faz mal.', ref:'Sf 1:12'},
    {game:'lacuna', w:'lanternas', ops:['espadas','cordas']},
    {game:'texto', q:'O que os acomodados de Jerusalém pensavam?', ops:['Que Deus não faz nem bem nem mal','Que Deus estava muito perto','Que Deus era bom'], ref:'Sf 1:12', tip:'Um Deus que não age.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Dia de indignação', ref:'Sf 1:14-18', bg:'redemoinho', cue:'luto', flags:{noite:true},
   hot:[{n:'diesirae',x:300,y:240,label:'Dies irae'}], beats:[
    {who:'Sofonias', t:'O grande dia do Senhor está perto, está perto e se apressa muito. Aquele dia é um dia de indignação, dia de angústia e de ânsia, dia de alvoroço e de assolação, dia de trevas e de escuridão.', ref:'Sf 1:14-15'},
    {game:'lacuna', w:'perto', ops:['longe','esquecido']},
    {nar:'Nem a sua prata nem o seu ouro os poderá livrar no dia da indignação do Senhor.', ref:'Sf 1:18'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['A palavra a Sofonias nos dias de Josias','Os que se inclinam ao exército do céu','Esquadrinharei Jerusalém com lanternas','O Senhor não faz bem nem mal','O grande dia do Senhor está perto','Nem prata nem ouro os livrará'], ref:'Sf 1', done:'Sofonias, descendente do rei Ezequias, profetizou nos dias de Josias. Jerusalém misturava o culto ao Senhor com ídolos, e muitos achavam que Deus não fazia nada. Sofonias anunciou: o grande dia do Senhor está perto, e nem ouro nem prata livrarão ninguém.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O grande dia do Senhor está perto, está perto e se apressa muito', ref:'Sf 1:14'}
  ]}
 ],
 notes:{
  sofonias:{tipo:'hist', t:'Bisneto de Ezequias', p:['Sofonias tem uma genealogia longa que chega ao rei Ezequias (Sf 1:1): era da família real. Profetizou nos dias de Josias (640–609 a.C.), provavelmente antes da grande reforma de 622 a.C., quando Judá ainda estava cheio dos ídolos de Manassés.','Ele denuncia o culto a Baal, às estrelas nos telhados e a Milcom (Moloque), e quem jurava pelo Senhor e pelos ídolos ao mesmo tempo (Sf 1:4-6). A pregação de Sofonias pode ter ajudado a preparar a reforma de Josias (2Cr 34:3-7).'], src:'2Rs 21:1-9; 22–23; 2Cr 34:1-7; Sf 1:1-6.'},
  lanternas:{tipo:'teo', t:'Os acomodados', p:['Deus procuraria em Jerusalém com lanternas, sem deixar canto escuro (Sf 1:12). O alvo: os que estavam "assentados sobre as suas fezes", como vinho que ficou parado e engrossou. Gente acomodada e indiferente.','Eles diziam: o Senhor não faz bem nem mal (Sf 1:12). Não negavam que Deus existe; só achavam que ele não age. Esse ateísmo prático é muito perigoso. As suas casas e vinhas seriam tomadas (Sf 1:13).'], src:'Jr 48:11; Sf 1:7-13; Sl 10:4,11; 2Pe 3:3-4.'},
  diesirae:{tipo:'teo', t:'Dies irae', p:['Sf 1:14-18 é a descrição mais intensa do dia do Senhor no Antigo Testamento: dia de ira, angústia, destruição, trevas, nuvens, trombeta e alarme. A tradução latina de Sf 1:15, "dies irae, dies illa", deu nome a um hino medieval famoso.','Nem a prata nem o ouro podem livrar naquele dia (Sf 1:18). O juízo atingiu Judá em 586 a.C., mas aponta para o juízo final, do qual só Deus pode salvar.'], src:'Jl 2:1-2; Am 5:18-20; Sf 1:14-18; 1Ts 5:2-3; Ap 6:15-17.'}
 },
 endTitle:'O grande dia', endText:'A palavra do Senhor veio a Sofonias, descendente do rei Ezequias, nos dias de Josias, rei de Judá. Deus disse: estenderei a mão contra Judá e Jerusalém e acabarei com o que resta de Baal neste lugar, com os que adoram as estrelas nos telhados e com os que juram pelo Senhor e também por Moloque, e com os que deixaram de seguir o Senhor. Naquele tempo, vasculharei Jerusalém com lanternas e castigarei os acomodados, que dizem no coração: o Senhor não faz nada, nem bem nem mal. O grande dia do Senhor está perto; está perto e vem depressa. Aquele dia será dia de ira, de angústia e aflição, de ruína e desolação, de trevas e escuridão, de nuvens e negrume, de trombeta e grito de guerra. Nem a prata nem o ouro poderão livrá-los no dia da ira do Senhor.',
 events:[['A palavra nos dias de Josias','Sf 1:1'],['Contra Baal e Milcom','Sf 1:4-5'],['Esquadrinharei com lanternas','Sf 1:12'],['Não faz bem nem mal','Sf 1:12'],['O grande dia está perto','Sf 1:14'],['Nem prata nem ouro','Sf 1:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O Dia do Senhor virá como o ladrão de noite.','1Ts 5:2'],['Onde está a promessa da sua vinda?','2Pe 3:4'],['Não foi com coisas corruptíveis, como prata ou ouro, que fostes resgatados.','1Pe 1:18']]},
 promessa:{t:'O Senhor age e virá julgar', ref:'Sf 1:14'},
 versiculo:{v:'O grande dia do Senhor está perto, está perto e se apressa muito', ref:'Sf 1:14'},
 conversa:['Em que reinado Sofonias profetizou? (Sf 1:1)','O que os acomodados diziam de Deus? (Sf 1:12)','O que não pode livrar no dia do Senhor? (Sf 1:18)'],
 read:'Leiam Sofonias 1:12-18 e 2 Pedro 3:3-10. Perguntem: eu vivo como se Deus não fizesse nada?',
 estudo:{
  leitura:'2 Crônicas 34:1-7; Sofonias 1; 1 Tessalonicenses 5:1-11; 1 Pedro 1:17-19; 2 Pedro 3:3-13',
  interpretar:[
   {q:'Qual era o problema religioso de Judá em Sf 1:5?',
    ops:['Misturavam o culto ao Senhor com o culto a ídolos','Recusavam-se a oferecer sacrifícios nas grandes festas do ano','Adoravam só o Senhor, mas em lugares pequenos e distantes'],
    com:'Os que se inclinam jurando ao Senhor e juram por Milcom (Sf 1:5).', refs:'Sf 1:4-6'},
   {q:'O que significa estar "assentado sobre as suas fezes"?',
    com:'Estar acomodado e indiferente, achando que Deus não age (Sf 1:12).', refs:'Sf 1:12'},
   {q:'O que nada pode comprar no dia do Senhor?',
    ops:['A salvação: nem prata nem ouro livram','A comida: não haverá pão para vender','O perdão dos inimigos babilônios'],
    com:'Nem a sua prata nem o seu ouro os poderá livrar (Sf 1:18).', refs:'Sf 1:18'}
  ],
  comparar:{t:'o dia do Senhor', passagens:[
    {ref:'Sf 1:14', t:'O grande dia do Senhor está perto.'},
    {ref:'1Ts 5:2', t:'O Dia do Senhor virá como o ladrão de noite.'},
    {ref:'1Pe 1:18-19', t:'Não com prata ou ouro... mas com o precioso sangue de Cristo.'}],
   q:'O que essas passagens mostram?',
   com:'O dia do Senhor virá, e só o sangue de Cristo resgata.'},
  cristo:'Sofonias disse que nem prata nem ouro livrariam no dia da ira. Pedro completa: fomos resgatados não com prata ou ouro, mas com o precioso sangue de Cristo (1Pe 1:18-19). Jesus levou na cruz o "dia de trevas" (Mt 27:45), para que quem crê nele não tema o grande dia do Senhor.',
  aplicar:['Examine se você vive como se Deus "não fizesse nem bem nem mal".','Agradeça pelo resgate que nenhum dinheiro poderia comprar.']
 }});

/* ===================== Sf 2 ===================== */
CAPS.push({...JUDA, id:'sf-02', title:'Sofonias 2: buscai ao Senhor, vós todos os mansos', ref:'Sf 2',
 scenes:[
  {place:'Antes que venha o dia', ref:'Sf 2:1-3', bg:'campo', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'mansos',x:300,y:240,label:'Porventura sereis escondidos'}], beats:[
    {who:'Sofonias', t:'Buscai ao Senhor, vós todos os mansos da terra, que pondes por obra o seu juízo; buscai a justiça, buscai a mansidão; porventura, sereis escondidos no dia da ira do Senhor.', ref:'Sf 2:3'},
    {game:'lacuna', w:'mansos', ops:['fortes','ricos']},
    {nar:'Congregai-vos e ajuntai-vos, ó nação que não tem desejo, antes que o decreto produza o seu efeito.', ref:'Sf 2:1-2'},
    {game:'texto', q:'Quem Sofonias chama a buscar ao Senhor?', ops:['Os mansos da terra','Os reis','Os soldados'], ref:'Sf 2:3', tip:'Os humildes.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ao redor de Judá', ref:'Sf 2:4-12', bg:'mar', cue:'luto', flags:{gente:[{id:'nacoes',nm:'Nações vizinhas',r:'laD',x:200}]},
   hot:[{n:'nacoes2',x:300,y:240,label:'Oeste, leste, sul e norte'}], beats:[
    {nar:'Porque Gaza será desamparada, e Ascalom, assolada. E os restos do meu povo os saquearão. O Senhor será terrível para eles, porque emagrecerá a todos os deuses da terra; e cada um, desde o seu lugar, se inclinará diante dele.', ref:'Sf 2:4,9,11'},
    {game:'lacuna', w:'deuses', ops:['rios','montes']},
    {game:'texto', q:'O que aconteceria com os deuses das nações?', ops:['Seriam enfraquecidos, e os povos adorariam o Senhor','Ficariam mais fortes','Nada'], ref:'Sf 2:11', tip:'Todos se inclinarão diante dele.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A cidade alegre', ref:'Sf 2:13-15', bg:'luto', cue:'luto', flags:{noite:true},
   hot:[{n:'ninive4',x:300,y:240,label:'Eu sou, e não há outra'}], beats:[
    {nar:'Esta é a cidade alegre e descuidada, que dizia no seu coração: Eu sou, e não há outra além de mim. Como se tornou em desolação, em pousada de animais!', ref:'Sf 2:15'},
    {game:'lacuna', w:'alegre', ops:['santa','pequena']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Buscai ao Senhor, vós todos os mansos','Buscai a justiça e a mansidão','Porventura sereis escondidos','Gaza será desamparada','Todos se inclinarão diante do Senhor','A cidade alegre virou desolação'], ref:'Sf 2', done:'Antes do dia da ira, Sofonias chama os humildes a buscar o Senhor, a justiça e a mansidão. O juízo viria sobre as nações ao redor e sobre Nínive, a cidade orgulhosa que dizia "eu sou, e não há outra". Os deuses delas cairiam, e as nações adorariam o Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Buscai ao Senhor, vós todos os mansos da terra', ref:'Sf 2:3'}
  ]}
 ],
 notes:{
  mansos:{tipo:'teo', t:'Porventura sereis escondidos', p:['Antes que o decreto se cumpra, Sofonias chama a nação a se reunir e se arrepender (Sf 2:1-2). E se dirige especialmente aos mansos: os humildes que obedecem a Deus (Sf 2:3).','O próprio nome Sofonias significa "o Senhor esconde" ou "o Senhor protegeu". "Porventura sereis escondidos no dia da ira" (Sf 2:3): Deus esconde os que buscam a ele. Jesus disse: bem-aventurados os mansos, porque herdarão a terra (Mt 5:5; Sl 37:11).'], src:'Sl 27:5; 37:11; Sf 2:1-3; Mt 5:5; 11:29.'},
  nacoes2:{tipo:'hist', t:'Oeste, leste, sul e norte', p:['Sofonias anuncia juízo nas quatro direções: a Filístia a oeste (Gaza, Ascalom), Moabe e Amom a leste, a Etiópia ao sul e a Assíria ao norte (Sf 2:4-15).','Moabe e Amom tinham zombado do povo de Deus e seriam como Sodoma e Gomorra (Sf 2:8-9). Mas há também uma nota surpreendente: os povos das ilhas adorariam o Senhor, cada um no seu lugar (Sf 2:11). O alvo final não é só destruir os ídolos, mas trazer as nações a Deus.'], src:'Gn 19:24-38; Sf 2:4-12; Ml 1:11; Jo 4:21-24.'},
  ninive4:{tipo:'hist', t:'Eu sou, e não há outra', p:['Nínive se considerava única e segura: "eu sou, e não há outra além de mim" (Sf 2:15), palavras que só Deus pode dizer de si (Is 45:5-6).','Sofonias anunciou que Nínive viraria deserto, com aves morando nas colunas (Sf 2:13-14). Isso aconteceu em 612 a.C., poucos anos depois da sua pregação. Quem passasse, zombaria dela (Sf 2:15).'], src:'Is 45:5-6; 47:8-10; Na 3; Sf 2:13-15.'}
 },
 endTitle:'Buscai ao Senhor', endText:'Sofonias disse: reúnam-se, nação sem vergonha, antes que chegue o dia da ira do Senhor. Busquem o Senhor, todos vocês, humildes da terra, que obedecem aos seus mandamentos. Busquem a justiça, busquem a humildade; talvez vocês sejam protegidos no dia da ira do Senhor. Gaza será abandonada, e Ascalom ficará deserta. Moabe e Amom, que zombaram do meu povo, ficarão como Sodoma e Gomorra. O Senhor será terrível com eles, quando destruir todos os deuses da terra; e as nações, cada uma no seu lugar, se curvarão diante dele. Ele destruirá a Assíria e fará de Nínive um deserto. Essa é a cidade alegre, que vivia segura e dizia a si mesma: eu sou, e não há outra além de mim. Como ficou arruinada, um lugar para animais!',
 events:[['Ajuntai-vos antes do dia','Sf 2:1'],['Buscai ao Senhor, ó mansos','Sf 2:3'],['Gaza desamparada','Sf 2:4'],['Moabe como Sodoma','Sf 2:9'],['As nações se inclinarão','Sf 2:11'],['A cidade alegre em desolação','Sf 2:15']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Bem-aventurados os mansos, porque eles herdarão a terra.','Mt 5:5'],['Aprendei de mim, que sou manso e humilde de coração.','Mt 11:29'],['A vossa vida está escondida com Cristo em Deus.','Cl 3:3']]},
 promessa:{t:'Deus esconde os mansos no dia da ira', ref:'Sf 2:3'},
 versiculo:{v:'Buscai ao Senhor, vós todos os mansos da terra', ref:'Sf 2:3'},
 conversa:['Quem Sofonias chama a buscar ao Senhor? (Sf 2:3)','O que as nações fariam diante do Senhor? (Sf 2:11)','O que Nínive dizia de si mesma? (Sf 2:15)'],
 read:'Leiam Sofonias 2:3 e Mateus 5:5; 11:28-30. Perguntem: eu busco a humildade ou a autossuficiência?',
 estudo:{
  leitura:'Salmo 37:7-11; Isaías 47:8-11; Sofonias 2; Mateus 5:3-5; 11:28-30; Colossenses 3:1-4',
  interpretar:[
   {q:'O que os mansos deviam buscar?',
    ops:['O Senhor, a justiça e a mansidão','O rei, o exército e os aliados','O ouro, a fama e a segurança'],
    com:'Buscai ao Senhor... buscai a justiça, buscai a mansidão (Sf 2:3).', refs:'Sf 2:3'},
   {q:'O que há de surpreendente em Sf 2:11?',
    com:'Que, depois do juízo sobre os ídolos, as nações das ilhas adorariam o Senhor, cada uma no seu lugar (Sf 2:11).', refs:'Sf 2:11'},
   {q:'Qual era o pecado de Nínive em Sf 2:15?',
    ops:['O orgulho de se achar única e segura, como se fosse Deus','A preguiça de não construir muros para se defender dos seus inimigos','A mentira de dizer aos outros povos que adorava o Deus de Israel'],
    com:'Eu sou, e não há outra além de mim (Sf 2:15).', refs:'Sf 2:15; Is 45:5'}
  ],
  comparar:{t:'os mansos', passagens:[
    {ref:'Sl 37:11', t:'Os mansos herdarão a terra.'},
    {ref:'Sf 2:3', t:'Buscai ao Senhor, vós todos os mansos da terra.'},
    {ref:'Mt 5:5', t:'Bem-aventurados os mansos, porque eles herdarão a terra.'}],
   q:'O que essas passagens mostram?',
   com:'Deus sempre honrou os humildes, e Jesus os chamou de bem-aventurados.'},
  cristo:'Sofonias chamou os mansos a buscar o Senhor para serem escondidos no dia da ira. Jesus é manso e humilde de coração (Mt 11:29) e convida os cansados a virem a ele. Nele, a nossa vida está escondida com Cristo em Deus (Cl 3:3). Ele é o abrigo seguro no dia do juízo.',
  aplicar:['Peça a Deus um coração manso e humilde.','Corra para Cristo como abrigo numa situação que assusta você.']
 }});

/* ===================== Sf 3 ===================== */
CAPS.push({...JUDA, id:'sf-03', title:'Sofonias 3: o Senhor se deleitará em ti com alegria', ref:'Sf 3',
 scenes:[
  {place:'Ai da cidade rebelde', ref:'Sf 3:1-8', bg:'portas', cue:'luto', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'rebelde',x:300,y:240,label:'Não ouviu a voz'}], beats:[
    {nar:'Ai da rebelde e contaminada, da cidade opressora! Não atende a voz, não aceita o ensino, não confia no Senhor, nem se aproxima do seu Deus.', ref:'Sf 3:1-2'},
    {game:'lacuna', w:'voz', ops:['espada','festa']},
    {game:'texto', q:'O que Jerusalém não fazia?', ops:['Não ouvia, não confiava e não se aproximava de Deus','Não tinha muros','Não tinha rei'], ref:'Sf 3:2', tip:'Quatro "nãos".'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Lábios puros', ref:'Sf 3:9-13', bg:'templo', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'labios',x:300,y:240,label:'Um povo humilde e pobre'}], beats:[
    {nar:'Porque, então, darei uma linguagem pura aos povos, para que todos invoquem o nome do Senhor, para que o sirvam com o mesmo espírito. Mas deixarei no meio de ti um povo humilde e pobre; e eles confiarão no nome do Senhor.', ref:'Sf 3:9,12'},
    {game:'lacuna', w:'humilde', ops:['orgulhoso','rico']},
    {game:'texto', q:'O que Deus daria aos povos?', ops:['Uma linguagem pura para invocar o Senhor','Uma nova terra','Um rei terreno'], ref:'Sf 3:9', tip:'O contrário de Babel.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Canta, ó filha de Sião', ref:'Sf 3:14-20', bg:'campina', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'canta',x:300,y:240,label:'Deus canta'}], beats:[
    {nar:'Canta alegremente, ó filha de Sião; rejubila, ó Israel; regozija-te e exulta de todo o coração, ó filha de Jerusalém. O Senhor afastou os teus juízos.', ref:'Sf 3:14-15'},
    {who:'Sofonias', t:'O Senhor, teu Deus, está no meio de ti, poderoso para te salvar; ele se deleitará em ti com alegria; calar-se-á por seu amor, regozijar-se-á em ti com júbilo.', ref:'Sf 3:17'},
    {game:'lacuna', w:'alegria', ops:['ira','pressa']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Ai da cidade rebelde','Não atende a voz','Darei uma linguagem pura aos povos','Um povo humilde e pobre','Canta alegremente, ó filha de Sião','O Senhor se deleitará em ti com alegria'], ref:'Sf 3', done:'Jerusalém não ouvia nem confiava em Deus. Mas depois do juízo, Deus purificaria os lábios dos povos e deixaria um povo humilde que confia nele. O livro termina com Deus no meio do seu povo, poderoso para salvar, e cantando de alegria por ele.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ele se deleitará em ti com alegria; calar-se-á por seu amor', ref:'Sf 3:17'}
  ]}
 ],
 notes:{
  rebelde:{tipo:'teo', t:'Não ouviu a voz', p:['Depois de julgar as nações, Sofonias se volta para Jerusalém: rebelde, contaminada, opressora (Sf 3:1). Não ouvia a voz, não aceitava correção, não confiava no Senhor, não se aproximava de Deus (Sf 3:2).','Príncipes como leões, juízes como lobos, profetas levianos e sacerdotes que profanavam o santuário (Sf 3:3-4). Mas no meio dela, o Senhor é justo e, a cada manhã, traz à luz o seu juízo (Sf 3:5).'], src:'Jr 7:23-28; Ez 22:25-28; Sf 3:1-8.'},
  labios:{tipo:'teo', t:'Um povo humilde e pobre', p:['Em Babel, Deus confundiu as línguas dos que queriam se exaltar (Gn 11:7-9). Aqui ele dá aos povos lábios puros, para que todos invoquem o nome do Senhor e o sirvam juntos (Sf 3:9). No Pentecostes, gente de muitas línguas ouviu as grandezas de Deus (At 2:5-11).','Deus tiraria os orgulhosos e deixaria um povo humilde e pobre que confia no seu nome; eles não fariam injustiça nem falariam mentira (Sf 3:11-13).'], src:'Gn 11:1-9; Sf 3:9-13; At 2:5-11; Ap 7:9-10.'},
  canta:{tipo:'teo', t:'Deus canta', p:['O livro que começou com o dia da ira termina com um cântico. O povo é chamado a cantar porque o Senhor tirou o juízo, afastou o inimigo e está no meio dele como Rei (Sf 3:14-15).','E a surpresa: o próprio Deus se alegra e canta sobre o seu povo (Sf 3:17). "Calar-se-á por seu amor" pode significar que ele descansa no amor, sem acusar. Deus reunirá os dispersos e dará ao seu povo fama e louvor entre todos os povos (Sf 3:19-20).'], src:'Is 62:5; Sf 3:14-20; Lc 15:6-7,22-24.'}
 },
 endTitle:'O Deus que canta', endText:'Sofonias disse: ai da cidade rebelde, impura e opressora! Ela não ouve ninguém, não aceita correção, não confia no Senhor nem se aproxima do seu Deus. Mas Deus promete: então purificarei os lábios dos povos, para que todos invoquem o nome do Senhor e o sirvam lado a lado. Deixarei no meio de você um povo humilde e pobre, que confiará no nome do Senhor. Cante, filha de Sião! Grite de alegria, Israel! Alegre-se de todo o coração, filha de Jerusalém! O Senhor anulou a sua sentença e afastou o seu inimigo. O Rei de Israel, o Senhor, está no meio de você; nunca mais você temerá mal algum. O Senhor, o seu Deus, está no meio de você, poderoso para salvar. Ele se alegrará em você com grande alegria; em seu amor, ele a renovará e se alegrará em você com cânticos.',
 events:[['Ai da cidade rebelde','Sf 3:1'],['Não atende a voz','Sf 3:2'],['Lábios puros aos povos','Sf 3:9'],['Um povo humilde e pobre','Sf 3:12'],['Canta, ó filha de Sião','Sf 3:14'],['Ele se deleitará em ti','Sf 3:17']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Há alegria diante dos anjos de Deus por um pecador que se arrepende.','Lc 15:10'],['Eis que estou convosco todos os dias.','Mt 28:20'],['Todos os ouvíamos falar em nossas próprias línguas as grandezas de Deus.','At 2:11']]},
 promessa:{t:'Deus se alegra com o seu povo e canta por ele', ref:'Sf 3:17'},
 versiculo:{v:'Ele se deleitará em ti com alegria; calar-se-á por seu amor', ref:'Sf 3:17'},
 conversa:['O que Jerusalém não fazia? (Sf 3:2)','Que tipo de povo Deus deixaria? (Sf 3:12)','O que Deus faz sobre o seu povo? (Sf 3:17)'],
 read:'Leiam Sofonias 3:14-17 e Lucas 15:20-24. Perguntem: eu sei que Deus se alegra comigo em Cristo?',
 estudo:{
  leitura:'Gênesis 11:1-9; Sofonias 3; Isaías 62:1-5; Lucas 15:1-24; Atos 2:1-11',
  interpretar:[
   {q:'Quais eram os pecados de Jerusalém em Sf 3:2?',
    ops:['Não ouvir, não aceitar correção, não confiar e não se aproximar de Deus','Não plantar, não pagar o dízimo, não jejuar e não cuidar dos muros da cidade','Não lutar, não obedecer ao rei, não vender e não receber os estrangeiros'],
    com:'Não atende a voz, não aceita o ensino, não confia no Senhor, nem se aproxima do seu Deus (Sf 3:2).', refs:'Sf 3:1-4'},
   {q:'Que relação há entre Sf 3:9 e Babel?',
    com:'Em Babel as línguas foram confundidas; aqui Deus dá lábios puros para que todos os povos o invoquem juntos (Gn 11; Sf 3:9).', refs:'Sf 3:9; Gn 11:7-9'},
   {q:'O que Sf 3:17 revela sobre o coração de Deus?',
    ops:['Que ele se alegra e canta sobre o seu povo','Que ele se cansou de ouvir as orações do povo','Que ele fica distante até o povo ser perfeito'],
    com:'Ele se deleitará em ti com alegria... regozijar-se-á em ti com júbilo (Sf 3:17).', refs:'Sf 3:14-17'}
  ],
  comparar:{t:'a alegria de Deus', passagens:[
    {ref:'Is 62:5', t:'Como o noivo se alegra da noiva, assim se alegrará de ti o teu Deus.'},
    {ref:'Sf 3:17', t:'Ele se deleitará em ti com alegria.'},
    {ref:'Lc 15:7', t:'Haverá alegria no céu por um pecador que se arrepende.'}],
   q:'O que essas passagens mostram?',
   com:'Deus não só perdoa: ele se alegra com o seu povo restaurado.'},
  cristo:'Sofonias disse: o Senhor, teu Deus, está no meio de ti, poderoso para salvar. Em Jesus, Deus veio morar no meio de nós (Jo 1:14). Ele mostrou nas parábolas a alegria do Pai quando o perdido volta (Lc 15). E no Pentecostes, gente de muitas línguas ouviu as grandezas de Deus (At 2:11), começando a cumprir Sf 3:9.',
  aplicar:['Leia Sofonias 3:17 colocando o seu nome e agradeça.','Aproxime-se de Deus hoje em oração, ao contrário de Jerusalém em Sf 3:2.']
 }});

})();
