/* Isaías por blocos, lote 1: Is 1 – 8. */
window.CAPS = window.CAPS || [];
(function(){
const REIS = {era:'reis', eraName:'O reino dividido: Israel e Judá'};
const ISA = {id:'isaias', nm:'Isaías', k:'old', r:'laA'};
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judia',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',r:'laA',x:230},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:290}];

/* ===================== Is 1 ===================== */
CAPS.push({...REIS, id:'is-01', title:'Isaías 1: vinde, e arrazoemos', ref:'Is 1',
 scenes:[
  {place:'Ouvi, ó céus', ref:'Is 1:1-9', bg:'portas', cue:'luto', flags:{gente:[{...ISA, x:200},...POVO.slice(0,2)]},
   hot:[{n:'visao',x:300,y:240,label:'O profeta de quatro reis'}], beats:[
    {nar:'Visão de Isaías, filho de Amoz, a qual ele viu a respeito de Judá e Jerusalém, nos dias de Uzias, Jotão, Acaz e Ezequias, reis de Judá.', ref:'Is 1:1'},
    {who:'Isaías', t:'O boi conhece o seu possuidor, e o jumento, a manjedoura do seu dono; mas Israel não tem conhecimento, o meu povo não entende.', ref:'Is 1:3'},
    {game:'lacuna', w:'manjedoura', ops:['montanha','espada']},
    {game:'texto', q:'Com o que Isaías compara Israel, que não conhecia a Deus?', ops:['Com o boi e o jumento, que conhecem o dono','Com as águias','Com os reis'], ref:'Is 1:3', tip:'Até os animais conhecem o dono.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Lavai-vos, purificai-vos', ref:'Is 1:10-17', bg:'templo', cue:'luto', flags:{gente:[{id:'sacerdote',nm:'Sacerdote',k:'old',r:'laB',x:170},{...ISA, x:240}]},
   hot:[{n:'culto',x:300,y:240,label:'Culto sem justiça'}], beats:[
    {nar:'De que me serve a mim a multidão de vossos sacrifícios? diz o Senhor. As vossas mãos estão cheias de sangue.', ref:'Is 1:11,15'},
    {who:'Isaías', t:'Lavai-vos, purificai-vos, tirai a maldade de vossos atos. Aprendei a fazer bem; praticai o que é reto; ajudai o oprimido; fazei justiça ao órfão; tratai da causa das viúvas.', ref:'Is 1:16-17'},
    {game:'lacuna', w:'viúvas', ops:['reis','ricos']},
    {game:'texto', q:'Por que Deus rejeitava os sacrifícios de Judá?', ops:['Porque vinham com mãos injustas e sem arrependimento','Porque eram poucos','Porque eram caros'], ref:'Is 1:11-15', tip:'Culto e vida andam juntos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Brancos como a neve', ref:'Is 1:18-31', bg:'campina', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'neve',x:300,y:240,label:'Escarlate e lã'}], beats:[
    {nar:'Vinde, então, e argui-me, diz o Senhor; ainda que os vossos pecados sejam como a escarlata, eles se tornarão brancos como a neve.', ref:'Is 1:18'},
    {game:'lacuna', w:'neve', ops:['pedra','noite']},
    {nar:'Sião será remida com juízo, e os que voltam para ela, com justiça.', ref:'Is 1:27'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Visão de Isaías, filho de Amoz','O boi conhece o seu possuidor','De que me serve a multidão de sacrifícios?','Lavai-vos, purificai-vos','Aprendei a fazer bem','Os pecados se tornarão brancos como a neve'], ref:'Is 1', done:'Isaías abre com um processo: o povo é acusado, o culto vazio é rejeitado, e então vem o convite da graça: os pecados vermelhos podem ficar brancos como a neve.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ainda que os vossos pecados sejam como a escarlata, eles se tornarão brancos como a neve', ref:'Is 1:18'}
  ]}
 ],
 notes:{
  visao:{tipo:'hist', t:'O profeta de quatro reis', p:['Isaías profetizou em Jerusalém por cerca de 40 anos, mais ou menos de 740 a 700 a.C., nos reinados de Uzias, Jotão, Acaz e Ezequias (Is 1:1). Foi o tempo em que a Assíria cresceu e destruiu o reino do norte (722 a.C.).','O livro começa como um tribunal: Deus chama céus e terra como testemunhas contra o seu povo (Is 1:2), como Moisés tinha feito (Dt 32:1).'], src:'Dt 32:1; 2Rs 15–20; 2Cr 26–32; Is 1:1-9.'},
  culto:{tipo:'teo', t:'Culto sem justiça', p:['O povo fazia muitos sacrifícios, festas e orações, mas vivia em injustiça: as mãos estavam cheias de sangue (Is 1:11-15). Deus não aceita culto que ignora o órfão e a viúva.','O caminho de volta é lavar-se, deixar o mal e aprender a fazer o bem (Is 1:16-17). Tiago diz: a religião pura é visitar os órfãos e as viúvas (Tg 1:27).'], src:'1Sm 15:22; Is 1:10-17; Am 5:21-24; Mq 6:6-8; Tg 1:27.'},
  neve:{tipo:'teo', t:'Escarlate e lã', p:['O escarlate era uma tinta muito firme, difícil de tirar do tecido. Assim é o pecado: não sai por esforço humano. Mas Deus promete deixar branco como a neve e como a lã (Is 1:18).','Davi orou: lava-me, e ficarei mais alvo do que a neve (Sl 51:7). O sangue de Jesus nos purifica de todo pecado (1Jo 1:7).'], src:'Sl 51:7; Is 1:18-31; 1Jo 1:7; Ap 7:14.'}
 },
 endTitle:'Brancos como a neve', endText:'Isaías, filho de Amoz, teve visões sobre Judá e Jerusalém no tempo dos reis Uzias, Jotão, Acaz e Ezequias. Ele chama céus e terra para ouvirem: criei filhos, e eles se rebelaram. O boi conhece o seu dono, e o jumento, o cocho do seu senhor; mas o meu povo não entende. Deus diz: não quero a multidão dos seus sacrifícios, porque as suas mãos estão cheias de sangue. Lavem-se, purifiquem-se, parem de fazer o mal; aprendam a fazer o bem, defendam o oprimido, o órfão e a viúva. Venham, vamos acertar as contas: ainda que os seus pecados sejam vermelhos como escarlate, ficarão brancos como a neve.',
 events:[['Visão de Isaías','Is 1:1'],['O boi conhece o dono','Is 1:3'],['A multidão de sacrifícios','Is 1:11'],['Lavai-vos, purificai-vos','Is 1:16'],['Brancos como a neve','Is 1:18'],['Sião será remida','Is 1:27']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O sangue de Jesus Cristo, seu Filho, nos purifica de todo pecado.','1Jo 1:7'],['A religião pura e imaculada... é esta: visitar os órfãos e as viúvas.','Tg 1:27'],['Lavaram os seus vestidos e os branquearam no sangue do Cordeiro.','Ap 7:14']]},
 promessa:{t:'Os pecados como escarlata ficarão brancos como a neve', ref:'Is 1:18'},
 versiculo:{v:'Ainda que os vossos pecados sejam como a escarlata, eles se tornarão brancos como a neve', ref:'Is 1:18'},
 conversa:['Quem conhece o seu dono melhor que Israel? (Is 1:3)','Por que Deus rejeitou os sacrifícios? (Is 1:15)','O que Deus promete fazer com os pecados? (Is 1:18)'],
 read:'Leiam Isaías 1:16-18 e 1 João 1:7-9. Perguntem: o meu culto a Deus combina com a forma como eu trato os outros?',
 estudo:{
  leitura:'2 Crônicas 26:1-5; Salmo 51:1-10; Isaías 1; Miqueias 6:6-8; Tiago 1:27; 1 João 1:5-9',
  interpretar:[
   {q:'Quando Isaías profetizou?',
    ops:['Nos dias de Uzias, Jotão, Acaz e Ezequias','Nos dias de Davi, Salomão, Roboão e Abias','Nos dias de Josias, Jeoaquim, Joaquim e Zedequias'],
    com:'Nos dias de Uzias, Jotão, Acaz e Ezequias, reis de Judá (Is 1:1).', refs:'Is 1:1'},
   {q:'O que estava errado no culto de Judá?',
    com:'Muitos sacrifícios e festas, mas mãos cheias de injustiça; Deus quer culto unido a uma vida justa (Is 1:11-17).', refs:'Is 1:10-17'},
   {q:'O que Deus oferece em Is 1:18?',
    ops:['Purificação completa dos pecados','Riqueza e uma colheita maior','Vitória sobre o rei da Assíria'],
    com:'Ainda que os vossos pecados sejam como a escarlata, eles se tornarão brancos como a neve (Is 1:18).', refs:'Is 1:18-20'}
  ],
  comparar:{t:'branco como a neve', passagens:[
    {ref:'Sl 51:7', t:'Lava-me, e ficarei mais alvo do que a neve.'},
    {ref:'Is 1:18', t:'Eles se tornarão brancos como a neve.'},
    {ref:'Ap 7:14', t:'Branquearam os seus vestidos no sangue do Cordeiro.'}],
   q:'O que essas passagens mostram?',
   com:'Só Deus lava o pecado, e o faz pelo sangue do Cordeiro.'},
  cristo:'Isaías promete que pecados vermelhos como escarlate podem ficar brancos como a neve. Mas como? O próprio livro responde mais adiante: o Servo do Senhor seria ferido pelas nossas transgressões (Is 53:5). O sangue de Jesus é o que lava: ele nos purifica de todo pecado (1Jo 1:7), e os seus vestem roupas brancas lavadas no sangue do Cordeiro (Ap 7:14).',
  aplicar:['Confesse a Deus um pecado e receba a promessa de Is 1:18.','Ajude esta semana um órfão, uma viúva ou alguém oprimido (Is 1:17).']
 }});

/* ===================== Is 2–4 ===================== */
CAPS.push({...REIS, id:'is-02', title:'Isaías 2–4: o monte da casa do Senhor', ref:'Is 2–4',
 scenes:[
  {place:'Nos últimos dias', ref:'Is 2:1-5', bg:'templo', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'monte',x:300,y:240,label:'Todas as nações sobem'}], beats:[
    {nar:'E acontecerá, nos últimos dias, que se firmará o monte da Casa do Senhor no cume dos montes, e concorrerão a ele todas as nações.', ref:'Is 2:2'},
    {game:'lacuna', w:'nações', ops:['ovelhas','pedras']},
    {nar:'E converterão as suas espadas em enxadões e as suas lanças, em foices; não levantará espada nação contra nação.', ref:'Is 2:4'},
    {game:'texto', q:'O que as nações farão com as espadas?', ops:['Converterão em enxadões','Afiarão para a guerra','Esconderão'], ref:'Is 2:4', tip:'A paz do reino de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O dia do Senhor contra os altivos', ref:'Is 2:6 – 3:26', bg:'portas', cue:'luto', flags:{gente:[{id:'altivo',nm:'Altivo',r:'laB',x:200}]},
   hot:[{n:'altivos',x:300,y:240,label:'Só o Senhor será exaltado'}], beats:[
    {who:'Isaías', t:'Os olhos altivos dos homens serão abatidos, e a altivez dos varões será humilhada; e só o Senhor será exaltado naquele dia.', ref:'Is 2:11'},
    {game:'lacuna', w:'exaltado', ops:['esquecido','vencido']},
    {nar:'Dizei aos justos que bem lhes irá, porque comerão do fruto das suas obras.', ref:'Is 3:10'},
    {game:'texto', q:'Quem será exaltado no dia do Senhor?', ops:['Só o Senhor','Os orgulhosos','Os reis'], ref:'Is 2:11', tip:'O orgulho humano cai.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Renovo do Senhor', ref:'Is 4', bg:'campina', cue:'sonho', flags:{gloria:true, gente:POVO.slice(1,3)},
   hot:[{n:'renovo',x:300,y:240,label:'Nuvem de dia, fogo de noite'}], beats:[
    {nar:'Naquele dia, o Renovo do Senhor será cheio de beleza e de glória. E criará o Senhor sobre toda a habitação do monte Sião uma nuvem de dia, e um resplendor de fogo de noite.', ref:'Is 4:2,5'},
    {game:'lacuna', w:'Renovo', ops:['Exército','Muro']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['O monte da Casa do Senhor firmado','Todas as nações concorrerão a ele','Espadas em enxadões','Vinde, andemos na luz do Senhor','Só o Senhor será exaltado','O Renovo do Senhor cheio de glória'], ref:'Is 2–4', done:'Isaías vê o futuro: as nações subindo ao monte do Senhor, o orgulho humano abatido e o Renovo cheio de glória, com a presença de Deus cobrindo o seu povo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Vinde, ó casa de Jacó, e andemos na luz do Senhor', ref:'Is 2:5'}
  ]}
 ],
 notes:{
  monte:{tipo:'teo', t:'Todas as nações sobem', p:['Isaías vê os "últimos dias": o monte do templo acima de todos os montes, e povos de todo o mundo subindo para aprender os caminhos de Deus (Is 2:2-3). Miqueias tem quase a mesma profecia (Mq 4:1-3).','O resultado é paz: espadas viram enxadas (Is 2:4). O convite vem logo: vinde, ó casa de Jacó, andemos na luz do Senhor (Is 2:5).'], src:'Is 2:1-5; Mq 4:1-4; At 2:17; Ef 2:13-17.'},
  altivos:{tipo:'teo', t:'Só o Senhor será exaltado', p:['O povo tinha se enchido de riqueza, cavalos e ídolos (Is 2:6-8). Isaías anuncia o dia do Senhor contra tudo o que é alto e orgulhoso: cedros, torres, navios (Is 2:12-16).','No capítulo 3, a sociedade se desfaz: líderes incapazes e mulheres vaidosas de Jerusalém perdem os seus enfeites (Is 3:16-24). Mas os justos comerão do fruto das suas obras (Is 3:10).'], src:'Is 2:6 – 3:26; Pv 16:18; Lc 1:51-52; 1Pe 5:5.'},
  renovo:{tipo:'teo', t:'Nuvem de dia, fogo de noite', p:['"Renovo" (broto) é um título do Messias nos profetas: o rebento de Davi (Is 11:1; Jr 23:5; Zc 3:8). Em Isaías 4, ele aparece cheio de beleza e glória.','Deus lavará a sujeira de Sião e cobrirá o seu povo com nuvem de dia e fogo de noite, como no êxodo (Is 4:4-5; Êx 13:21). A glória vem como luz, cobrindo e protegendo.'], src:'Êx 13:21-22; Is 4; 11:1; Jr 23:5; Zc 3:8; 6:12.'}
 },
 endTitle:'Andemos na luz do Senhor', endText:'Isaías vê que, nos últimos dias, o monte da casa do Senhor será o mais alto de todos, e todas as nações subirão a ele dizendo: venham, vamos ao monte do Senhor, para que ele nos ensine os seus caminhos. Elas transformarão as espadas em enxadas e as lanças em foices, e não haverá mais guerra. Venha, povo de Jacó, andemos na luz do Senhor. Mas o povo estava cheio de ídolos e orgulho, e o profeta anuncia o dia do Senhor, em que todo orgulho humano será abatido e só o Senhor será exaltado. Naquele dia, o Renovo do Senhor será cheio de beleza e de glória, e o Senhor cobrirá Sião com nuvem de dia e fogo de noite.',
 events:[['Nos últimos dias','Is 2:2'],['Todas as nações concorrerão','Is 2:2'],['Espadas em enxadões','Is 2:4'],['Andemos na luz do Senhor','Is 2:5'],['Só o Senhor exaltado','Is 2:11'],['O Renovo do Senhor','Is 4:2']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Nos últimos dias... derramarei do meu Espírito sobre toda a carne.','At 2:17'],['Ele é a nossa paz.','Ef 2:14'],['Eu sou a luz do mundo.','Jo 8:12']]},
 promessa:{t:'As nações subirão para aprender os caminhos de Deus', ref:'Is 2:3'},
 versiculo:{v:'Vinde, ó casa de Jacó, e andemos na luz do Senhor', ref:'Is 2:5'},
 conversa:['Quem subirá ao monte do Senhor? (Is 2:2-3)','O que acontecerá com as espadas? (Is 2:4)','Quem é o Renovo? (Is 4:2)'],
 read:'Leiam Isaías 2:2-5 e Efésios 2:13-17. Perguntem: como Jesus traz paz entre povos inimigos?',
 estudo:{
  leitura:'Êxodo 13:21-22; Isaías 2–4; Miqueias 4:1-5; João 8:12; Atos 2:14-21; Efésios 2:11-22',
  interpretar:[
   {q:'O que acontecerá "nos últimos dias" segundo Is 2:2?',
    ops:['Todas as nações subirão ao monte do Senhor','Só os israelitas poderão entrar no monte do Senhor','O monte do Senhor será coberto pelas águas'],
    com:'Se firmará o monte da Casa do Senhor... e concorrerão a ele todas as nações (Is 2:2).', refs:'Is 2:2-4'},
   {q:'Por que vem o dia do Senhor contra os altivos?',
    com:'Porque o povo se encheu de ídolos, riqueza e orgulho; no fim, só o Senhor será exaltado (Is 2:6-11).', refs:'Is 2:6-22'},
   {q:'O que a nuvem e o fogo sobre Sião lembram?',
    ops:['A presença de Deus guiando Israel no êxodo','O fogo que destruiu as cidades de Sodoma e Gomorra','A fumaça das guerras contra os filisteus'],
    com:'Uma nuvem de dia, e um resplendor de fogo de noite (Is 4:5; Êx 13:21).', refs:'Is 4:5-6; Êx 13:21'}
  ],
  comparar:{t:'os últimos dias', passagens:[
    {ref:'Is 2:2', t:'Nos últimos dias... concorrerão a ele todas as nações.'},
    {ref:'At 2:17', t:'Nos últimos dias, acontecerá, diz Deus, que do meu Espírito derramarei sobre toda a carne.'},
    {ref:'Hb 1:2', t:'Nestes últimos dias, a nós falou-nos pelo Filho.'}],
   q:'O que essas passagens mostram?',
   com:'Os "últimos dias" começaram com a vinda de Cristo e do Espírito, quando o evangelho passou a alcançar todas as nações.'},
  cristo:'Isaías vê todas as nações subindo ao monte do Senhor e anuncia o Renovo cheio de glória. Jesus é o Renovo de Davi; nele, judeus e gentios se tornam um só povo, e ele é a nossa paz (Ef 2:14). Ele é a luz do mundo (Jo 8:12), e o convite de Isaías vale hoje: vinde, andemos na luz do Senhor.',
  aplicar:['Ore pelas nações que ainda não conhecem a Deus.','Pense numa área de orgulho na sua vida e entregue-a ao Senhor.']
 }});

/* ===================== Is 5 ===================== */
CAPS.push({...REIS, id:'is-03', title:'Isaías 5: o cântico da vinha', ref:'Is 5',
 scenes:[
  {place:'A vinha num outeiro fértil', ref:'Is 5:1-7', bg:'campo', cue:'campo', flags:{gente:[{...ISA, x:200}]},
   hot:[{n:'vinha3',x:300,y:240,label:'Uvas bravas'}], beats:[
    {who:'Isaías', t:'Agora, cantarei ao meu amado o cântico do meu querido a respeito da sua vinha. Esperava que desse uvas boas, mas deu uvas bravas.', ref:'Is 5:1-2'},
    {game:'lacuna', w:'bravas', ops:['doces','grandes']},
    {nar:'Que mais se podia fazer à minha vinha, que eu lhe não tenha feito? A vinha do Senhor dos Exércitos é a casa de Israel.', ref:'Is 5:4,7'},
    {game:'texto', q:'Quem é a vinha do cântico?', ops:['A casa de Israel','O Egito','A Babilônia'], ref:'Is 5:7', tip:'Deus cuidou de tudo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os seis ais', ref:'Is 5:8-23', bg:'portas', cue:'luto', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'ais',x:300,y:240,label:'Ao mal chamam bem'}], beats:[
    {who:'Isaías', t:'Ai dos que ao mal chamam bem e ao bem, mal; que fazem das trevas luz, e da luz, trevas.', ref:'Is 5:20'},
    {game:'lacuna', w:'trevas', ops:['águas','flores']},
    {nar:'Ai dos que ajuntam casa a casa, reúnem herdade a herdade! Ai dos que são sábios a seus próprios olhos!', ref:'Is 5:8,21'},
    {game:'texto', q:'O que Isaías condena em Is 5:20?', ops:['Chamar o mal de bem e o bem de mal','Plantar vinhas','Cantar'], ref:'Is 5:20', tip:'Inverter os valores de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A bandeira para as nações', ref:'Is 5:24-30', bg:'estrada', cue:'luto', flags:{gente:[{id:'assirio',nm:'Soldado assírio',r:'laD',x:200}]},
   hot:[{n:'bandeira',x:300,y:240,label:'Um povo de longe'}], beats:[
    {nar:'Ele arvorará o estandarte para as nações de longe e lhes assobiará desde a extremidade da terra; e eis que virão apressadamente.', ref:'Is 5:26'},
    {game:'lacuna', w:'estandarte', ops:['pão','cálice']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Cantarei o cântico da vinha','Esperava uvas boas, deu bravas','Que mais se podia fazer?','A vinha é a casa de Israel','Ai dos que ao mal chamam bem','O estandarte para as nações de longe'], ref:'Is 5', done:'Deus cuidou da sua vinha com amor, mas ela deu uvas bravas: injustiça e opressão. O juízo viria por um povo distante, a Assíria.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ai dos que ao mal chamam bem e ao bem, mal', ref:'Is 5:20'}
  ]}
 ],
 notes:{
  vinha3:{tipo:'teo', t:'Uvas bravas', p:['Isaías começa como um cantor numa festa: uma canção de amor sobre a vinha de um amigo. O dono cavou, tirou as pedras, plantou as melhores videiras, construiu torre e lagar, e esperou uvas boas (Is 5:1-2).','Mas deu uvas bravas, azedas. A virada: a vinha é Israel (Is 5:7). Há um jogo de palavras em hebraico: Deus esperava mishpat (juízo) e veio mispah (opressão); esperava tsedaqah (justiça) e veio tseaqah (clamor).'], src:'Sl 80:8-16; Is 5:1-7; Mt 21:33-43; Jo 15:1-8.'},
  ais:{tipo:'teo', t:'Ao mal chamam bem', p:['Seis "ais" descrevem as uvas bravas: ganância por terras, bebedeira, zombaria de Deus, inversão do bem e do mal, orgulho intelectual e suborno nos tribunais (Is 5:8-23).','"Ai dos que ao mal chamam bem" (Is 5:20) descreve uma sociedade que perdeu a referência da Palavra de Deus e troca luz por trevas.'], src:'Is 5:8-23; Mq 2:1-2; Rm 1:21-32.'},
  bandeira:{tipo:'hist', t:'Um povo de longe', p:['Deus levanta uma bandeira e assobia, e um povo distante vem correndo, incansável, com flechas afiadas e cavalos com cascos como pedra (Is 5:26-28). É a descrição do exército assírio.','A Assíria destruiu Samaria em 722 a.C. e invadiu Judá em 701 a.C. (2Rs 17–18). Deus usa até as nações para disciplinar o seu povo.'], src:'2Rs 17:5-6; 18:13; Is 5:24-30; 10:5.'}
 },
 endTitle:'A vinha que deu uvas bravas', endText:'Isaías canta uma canção sobre a vinha do seu amigo. Ele a plantou num morro fértil, tirou as pedras, plantou as melhores videiras, fez uma torre e um lagar, e esperou que desse uvas boas; mas deu uvas azedas. O dono pergunta: o que mais eu podia ter feito pela minha vinha? Então vem a explicação: a vinha do Senhor é Israel; ele esperava justiça, e veio opressão; esperava retidão, e ouviu gritos de aflição. O profeta anuncia ais: contra os que juntam terras sem parar, os que vivem bebendo, os que chamam o mal de bem e o bem de mal. E Deus levantaria uma bandeira para chamar um povo de longe, para disciplinar Judá.',
 events:[['O cântico da vinha','Is 5:1'],['Uvas bravas','Is 5:2'],['Que mais se podia fazer?','Is 5:4'],['A vinha é Israel','Is 5:7'],['Ao mal chamam bem','Is 5:20'],['O estandarte para as nações','Is 5:26']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Houve um homem, pai de família, que plantou uma vinha.','Mt 21:33'],['Eu sou a videira verdadeira, e meu Pai é o lavrador.','Jo 15:1'],['Quem está em mim, e eu nele, esse dá muito fruto.','Jo 15:5']]},
 promessa:{t:'Deus cuida da sua vinha com amor', ref:'Is 5:4'},
 versiculo:{v:'Ai dos que ao mal chamam bem e ao bem, mal', ref:'Is 5:20'},
 conversa:['O que a vinha produziu? (Is 5:2)','Quem é a vinha? (Is 5:7)','O que é chamar o mal de bem? (Is 5:20)'],
 read:'Leiam Isaías 5:1-7 e João 15:1-8. Perguntem: que fruto eu tenho dado?',
 estudo:{
  leitura:'Salmo 80:8-19; Isaías 5; Mateus 21:33-43; João 15:1-8; Gálatas 5:19-23',
  interpretar:[
   {q:'O que o dono fez pela vinha?',
    ops:['Tudo: preparou, plantou, protegeu e esperou','Pouco: plantou e foi embora sem olhar para trás','Nada: a vinha cresceu sozinha no monte'],
    com:'Que mais se podia fazer à minha vinha, que eu lhe não tenha feito? (Is 5:4).', refs:'Is 5:1-4'},
   {q:'Quais eram as "uvas bravas" de Israel?',
    com:'Opressão no lugar de juízo e clamor no lugar de justiça; ganância, bebedeira, orgulho e suborno (Is 5:7-23).', refs:'Is 5:7-23'},
   {q:'O que significa chamar o mal de bem?',
    ops:['Inverter os valores de Deus','Perdoar quem errou','Falar com calma do inimigo'],
    com:'Ai dos que ao mal chamam bem e ao bem, mal (Is 5:20).', refs:'Is 5:20'}
  ],
  comparar:{t:'a vinha', passagens:[
    {ref:'Is 5:7', t:'A vinha do Senhor dos Exércitos é a casa de Israel.'},
    {ref:'Mt 21:33', t:'Plantou uma vinha, e circundou-a de um valado.'},
    {ref:'Jo 15:1', t:'Eu sou a videira verdadeira.'}],
   q:'O que essas passagens mostram?',
   com:'Israel falhou como vinha; Jesus é a videira verdadeira, e quem está nele dá fruto.'},
  cristo:'Israel foi a vinha que deu uvas bravas. Jesus contou a parábola dos lavradores maus, que mataram o filho do dono da vinha (Mt 21:33-39), falando da sua própria morte. Depois disse: eu sou a videira verdadeira; quem permanece em mim dá muito fruto (Jo 15:1,5). O fruto que Deus espera nasce da união com Cristo.',
  aplicar:['Leia Gálatas 5:22-23 e peça a Deus um fruto específico do Espírito.','Pense se em algo você tem chamado o mal de bem, e corrija.']
 }});

/* ===================== Is 6 ===================== */
CAPS.push({...REIS, id:'is-04', title:'Isaías 6: eis-me aqui, envia-me a mim', ref:'Is 6',
 scenes:[
  {place:'No ano em que morreu o rei Uzias', ref:'Is 6:1-4', bg:'templo', cue:'sonho', flags:{gloria:true, gente:[{...ISA, x:200}]},
   hot:[{n:'santo',x:300,y:240,label:'Santo, Santo, Santo'}], beats:[
    {who:'Isaías', t:'No ano em que morreu o rei Uzias, eu vi ao Senhor assentado sobre um alto e sublime trono, e o seu séquito enchia o templo.', ref:'Is 6:1'},
    {game:'lacuna', w:'trono', ops:['monte','barco']},
    {nar:'Os serafins clamavam uns aos outros: Santo, Santo, Santo é o Senhor dos Exércitos; toda a terra está cheia da sua glória.', ref:'Is 6:3'},
    {game:'texto', q:'O que os serafins clamavam?', ops:['Santo, Santo, Santo é o Senhor dos Exércitos','Glória ao rei Uzias','Fujam todos'], ref:'Is 6:3', tip:'Três vezes santo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ai de mim!', ref:'Is 6:5-7', bg:'templo', cue:'luto', flags:{gloria:true, gente:[{...ISA, x:200, ex:'chora'}]},
   hot:[{n:'brasa',x:300,y:240,label:'A brasa do altar'}], beats:[
    {who:'Isaías', t:'Ai de mim, que vou perecendo! Porque eu sou um homem de lábios impuros e habito no meio de um povo de impuros lábios.', ref:'Is 6:5'},
    {game:'lacuna', w:'lábios', ops:['olhos','pés']},
    {nar:'Um dos serafins voou trazendo uma brasa viva do altar, tocou a sua boca e disse: Eis que isto tocou os teus lábios; e a tua iniquidade foi tirada, e purificado o teu pecado.', ref:'Is 6:6-7'},
    {game:'texto', q:'O que a brasa do altar fez?', ops:['Tirou a iniquidade e purificou o pecado de Isaías','Queimou o templo','Calou o profeta'], ref:'Is 6:7', tip:'Do altar do sacrifício.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A quem enviarei?', ref:'Is 6:8-13', bg:'templo', cue:'alianca', flags:{gloria:true, gente:[{...ISA, x:200}]},
   hot:[{n:'enviado',x:300,y:240,label:'A santa semente'}], beats:[
    {nar:'Depois disto, ouvi a voz do Senhor, que dizia: A quem enviarei, e quem há de ir por nós?', ref:'Is 6:8'},
    {who:'Isaías', t:'Eis-me aqui, envia-me a mim.', ref:'Is 6:8'},
    {game:'lacuna', w:'envia-me', ops:['esconde-me','deixa-me']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Morreu o rei Uzias','Vi o Senhor sobre um alto trono','Santo, Santo, Santo','Ai de mim, homem de lábios impuros','A brasa tocou os seus lábios','Eis-me aqui, envia-me a mim'], ref:'Is 6', done:'Primeiro Isaías viu a santidade de Deus, depois o seu próprio pecado, depois a purificação, e só então ouviu o chamado. Quem foi perdoado responde: eis-me aqui.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Santo, Santo, Santo é o Senhor dos Exércitos; toda a terra está cheia da sua glória', ref:'Is 6:3'}
  ]}
 ],
 notes:{
  santo:{tipo:'teo', t:'Santo, Santo, Santo', p:['O rei Uzias reinou 52 anos e morreu leproso por ter invadido o templo com orgulho (2Cr 26:16-21). No ano da sua morte, Isaías viu o verdadeiro Rei no trono (Is 6:1).','Os serafins ("ardentes") cobrem o rosto diante de Deus e clamam três vezes "Santo" (Is 6:2-3). No hebraico, repetir três vezes é o grau máximo: Deus é absolutamente santo. A visão é de glória que enche tudo; Deus não é desenhado, só a sua glória é descrita.'], src:'2Cr 26:16-21; Is 6:1-4; Ap 4:8.'},
  brasa:{tipo:'teo', t:'A brasa do altar', p:['Diante do Deus santo, Isaías se vê perdido: lábios impuros (Is 6:5). Quem vê a Deus vê o próprio pecado.','A purificação vem do altar, o lugar do sacrifício (Is 6:6-7). Não foi esforço do profeta: foi graça que veio até ele. É o evangelho em miniatura: o pecado é tirado por um sacrifício.'], src:'Lv 16:12; Is 6:5-7; Lc 5:8; Hb 9:22; 1Jo 1:9.'},
  enviado:{tipo:'teo', t:'A santa semente', p:['Purificado, Isaías ouve a pergunta "a quem enviarei?" e se oferece (Is 6:8). Mas a missão seria difícil: o povo ouviria e não entenderia, até a terra ficar desolada (Is 6:9-12).','Ainda assim, ficaria um toco, como de árvore cortada, e esse toco seria "a santa semente" (Is 6:13). Jesus citou Is 6:9-10 para falar do povo que não entendia as parábolas (Mt 13:14-15).'], src:'Is 6:8-13; 11:1; Mt 13:14-15; Jo 12:39-41; At 28:25-27.'}
 },
 endTitle:'Eis-me aqui', endText:'No ano em que morreu o rei Uzias, Isaías viu o Senhor sentado num trono alto e exaltado, e a orla do seu manto enchia o templo. Os serafins voavam e clamavam uns aos outros: santo, santo, santo é o Senhor dos Exércitos; toda a terra está cheia da sua glória. O templo tremeu e se encheu de fumaça. Isaías gritou: ai de mim, estou perdido, porque sou um homem de lábios impuros. Um serafim voou com uma brasa do altar, tocou a sua boca e disse: a sua culpa foi tirada e o seu pecado, perdoado. Então ele ouviu a voz do Senhor: a quem enviarei? E respondeu: eis-me aqui, envia-me.',
 events:[['Morreu o rei Uzias','Is 6:1'],['O alto e sublime trono','Is 6:1'],['Santo, Santo, Santo','Is 6:3'],['Ai de mim','Is 6:5'],['A brasa do altar','Is 6:6'],['Eis-me aqui','Is 6:8']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Isaías disse isto quando viu a sua glória e falou dele.','Jo 12:41'],['Santo, Santo, Santo é o Senhor Deus, o Todo-poderoso.','Ap 4:8'],['Senhor, ausenta-te de mim, que sou um homem pecador.','Lc 5:8']]},
 promessa:{t:'A iniquidade tirada, o pecado purificado', ref:'Is 6:7'},
 versiculo:{v:'Santo, Santo, Santo é o Senhor dos Exércitos; toda a terra está cheia da sua glória', ref:'Is 6:3'},
 conversa:['Quando Isaías teve a visão? (Is 6:1)','O que os serafins clamavam? (Is 6:3)','O que Isaías respondeu ao chamado? (Is 6:8)'],
 read:'Leiam Isaías 6:1-8 e João 12:37-41. Perguntem: de quem era a glória que Isaías viu?',
 estudo:{
  leitura:'2 Crônicas 26:16-23; Isaías 6; Lucas 5:1-11; João 12:37-41; Apocalipse 4',
  interpretar:[
   {q:'Por que é importante que a visão foi "no ano em que morreu o rei Uzias"?',
    ops:['Porque o rei humano morreu, mas o verdadeiro Rei continuava no trono','Porque foi nesse ano que Isaías começou a reinar em Judá no lugar de Uzias','Porque Uzias tinha sido o melhor rei e Deus decidiu não falar mais com o povo'],
    com:'No ano em que morreu o rei Uzias, eu vi ao Senhor assentado sobre um alto e sublime trono (Is 6:1).', refs:'Is 6:1; 2Cr 26:21'},
   {q:'Por que Isaías disse "ai de mim"?',
    com:'Porque, diante da santidade de Deus, ele viu o seu próprio pecado e o do seu povo (Is 6:5).', refs:'Is 6:5'},
   {q:'Em que ordem acontecem as coisas em Isaías 6?',
    ops:['Visão de Deus, confissão, purificação e envio','Envio, purificação, confissão e visão de Deus','Confissão, envio, visão de Deus e purificação'],
    com:'A tua iniquidade foi tirada... Eis-me aqui, envia-me a mim (Is 6:7-8).', refs:'Is 6:1-8'}
  ],
  comparar:{t:'diante do Santo', passagens:[
    {ref:'Is 6:5', t:'Ai de mim, que vou perecendo! Porque eu sou um homem de lábios impuros.'},
    {ref:'Lc 5:8', t:'Senhor, ausenta-te de mim, que sou um homem pecador.'},
    {ref:'Ap 4:8', t:'Santo, Santo, Santo é o Senhor Deus, o Todo-poderoso.'}],
   q:'O que essas passagens mostram?',
   com:'Diante da santidade de Deus, todo homem se vê pecador; e quem é perdoado é chamado a servir.'},
  cristo:'João diz que Isaías viu a glória de Jesus e falou dele (Jo 12:41). O trono alto de Isaías 6 é o trono do Filho. E a brasa tirada do altar aponta para o sacrifício que purifica de verdade: Cristo, que se ofereceu uma vez para tirar os pecados (Hb 9:26). Perdoados por ele, respondemos: eis-me aqui, envia-me.',
  aplicar:['Leia Isaías 6 em voz alta e adore a Deus pela sua santidade.','Diga a Deus: eis-me aqui, e pergunte onde ele quer usar você esta semana.']
 }});

/* ===================== Is 7 ===================== */
CAPS.push({...REIS, id:'is-05', title:'Isaías 7: o sinal: a virgem conceberá', ref:'Is 7',
 scenes:[
  {place:'O aqueduto do tanque superior', ref:'Is 7:1-9', bg:'estrada', cue:'luto', flags:{gente:[{...ISA, x:150},{id:'searjasube',nm:'Sear-Jasube',r:'laC',s:.75,b:false,x:190},{id:'acaz',nm:'Acaz',r:'laB',x:250}]},
   hot:[{n:'acaz2',x:300,y:240,label:'Dois tições fumegantes'}], beats:[
    {nar:'Rezim, rei da Síria, e Peca, rei de Israel, subiram a Jerusalém para pelejar contra ela. E o coração de Acaz e o coração do seu povo se moveram, como se movem as árvores do bosque com o vento.', ref:'Is 7:1-2'},
    {who:'Isaías', t:'Acautela-te e aquieta-te; não temas, nem se desanime o teu coração. Se o não crerdes, certamente não ficareis firmes.', ref:'Is 7:4,9'},
    {game:'lacuna', w:'firmes', ops:['ricos','calados']},
    {game:'texto', q:'O que Isaías pediu a Acaz diante dos inimigos?', ops:['Aquietar-se, não temer e crer','Pedir ajuda à Assíria','Fugir de Jerusalém'], ref:'Is 7:4,9', tip:'Fé, não alianças humanas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pede um sinal', ref:'Is 7:10-13', bg:'palacio', cue:'luto', flags:{gente:[{...ISA, x:160},{id:'acaz',nm:'Acaz',r:'laB',x:240}]},
   hot:[{n:'recusa',x:300,y:240,label:'Uma falsa humildade'}], beats:[
    {nar:'Pede para ti ao Senhor, teu Deus, um sinal, ou embaixo nas profundezas, ou em cima nas alturas. Acaz disse: Não o pedirei, nem tentarei ao Senhor.', ref:'Is 7:11-12'},
    {game:'lacuna', w:'sinal', ops:['exército','tributo']},
    {nar:'Então, disse Isaías: Ouvi, agora, ó casa de Davi: pouco vos é afadigardes os homens, senão que também afadigareis ao meu Deus?', ref:'Is 7:13'},
    {game:'texto', q:'Por que Acaz recusou o sinal?', ops:['Porque já tinha decidido confiar na Assíria, não em Deus','Porque era muito humilde','Porque não ouviu'], ref:'Is 7:12; 2Rs 16:7', tip:'A recusa escondia incredulidade.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Emanuel', ref:'Is 7:14-25', bg:'ceu', cue:'sonho', flags:{gloria:true},
   hot:[{n:'emanuel',x:300,y:240,label:'Deus conosco'}], beats:[
    {nar:'Portanto, o mesmo Senhor vos dará um sinal: eis que uma virgem conceberá, e dará à luz um filho, e chamará o seu nome Emanuel.', ref:'Is 7:14'},
    {game:'lacuna', w:'Emanuel', ops:['Davi','Ezequias']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Síria e Israel sobem contra Jerusalém','O coração de Acaz se move como árvores','Aquieta-te, não temas','Se não crerdes, não ficareis firmes','Acaz recusa pedir um sinal','A virgem conceberá: Emanuel'], ref:'Is 7', done:'Acaz recusou confiar em Deus, mas Deus deu à casa de Davi um sinal mesmo assim: a virgem daria à luz Emanuel, Deus conosco. Mateus mostra o cumprimento em Jesus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eis que uma virgem conceberá, e dará à luz um filho, e chamará o seu nome Emanuel', ref:'Is 7:14'}
  ]}
 ],
 notes:{
  acaz2:{tipo:'hist', t:'Dois tições fumegantes', p:['Por volta de 735 a.C., a Síria (Rezim) e Israel do norte (Peca) se uniram contra a Assíria e quiseram forçar Judá a entrar na aliança. Como o rei Acaz recusou, eles atacaram Jerusalém (2Rs 16:5; Is 7:1-6).','Isaías foi ao encontro de Acaz levando o filho Sear-Jasube ("um resto voltará") e chamou os dois reis inimigos de "tições fumegantes": pareciam fogo, mas estavam se apagando (Is 7:3-4). Em poucos anos, a Assíria derrotou os dois.'], src:'2Rs 16:1-9; 2Cr 28; Is 7:1-9.'},
  recusa:{tipo:'teo', t:'Uma falsa humildade', p:['Deus ofereceu a Acaz um sinal de qualquer tamanho (Is 7:11). A recusa parecia piedosa ("não tentarei o Senhor"), mas Acaz já tinha mandado presentes ao rei da Assíria pedindo socorro (2Rs 16:7-8).','Recusar a oferta de Deus é cansar a sua paciência (Is 7:13). A Assíria, em quem Acaz confiou, seria depois o seu problema (Is 7:17-20).'], src:'2Rs 16:7-18; Is 7:10-25; Hb 3:12.'},
  emanuel:{tipo:'teo', t:'Deus conosco', p:['O sinal é dado à "casa de Davi", não só a Acaz (Is 7:13-14): a virgem conceberá e dará à luz um filho chamado Emanuel, que quer dizer "Deus conosco".','Mateus mostra o cumprimento pleno no nascimento de Jesus, concebido pelo Espírito Santo no ventre da virgem Maria (Mt 1:22-23). Os capítulos seguintes de Isaías falam mais desse filho (Is 8:8; 9:6; 11:1).'], src:'Is 7:13-16; 8:8-10; 9:6-7; Mt 1:18-23; Lc 1:26-35.'}
 },
 endTitle:'Deus conosco', endText:'Nos dias do rei Acaz, os reis da Síria e de Israel se juntaram para atacar Jerusalém, e o coração de Acaz e do povo tremeu como árvores ao vento. Deus mandou Isaías com o filho dele encontrar o rei e dizer: fique calmo, não tenha medo desses dois tições que já estão apagando; mas, se vocês não crerem, não ficarão firmes. Deus ofereceu um sinal, do mais fundo ao mais alto. Acaz disse: não vou pedir, porque já confiava no rei da Assíria. Então Isaías disse à casa de Davi: o próprio Senhor dará um sinal: a virgem ficará grávida e dará à luz um filho, e o chamará Emanuel, que quer dizer Deus conosco.',
 events:[['Síria e Israel contra Jerusalém','Is 7:1'],['O coração de Acaz treme','Is 7:2'],['Aquieta-te e não temas','Is 7:4'],['Se não crerdes','Is 7:9'],['Acaz recusa o sinal','Is 7:12'],['A virgem conceberá','Is 7:14']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eis que a virgem conceberá e dará à luz um filho, e chamá-lo-ão pelo nome de Emanuel.','Mt 1:23'],['Eis que eu estou convosco todos os dias.','Mt 28:20'],['O Espírito Santo virá sobre ti.','Lc 1:35']]},
 promessa:{t:'Emanuel, Deus conosco', ref:'Is 7:14'},
 versiculo:{v:'Eis que uma virgem conceberá, e dará à luz um filho, e chamará o seu nome Emanuel', ref:'Is 7:14'},
 conversa:['Por que o coração de Acaz tremeu? (Is 7:2)','O que Isaías disse sobre crer? (Is 7:9)','Qual foi o sinal? (Is 7:14)'],
 read:'Leiam Isaías 7:10-14 e Mateus 1:18-23. Perguntem: o que significa para mim que Jesus é Deus conosco?',
 estudo:{
  leitura:'2 Reis 16:1-9; Isaías 7; Mateus 1:18-25; Lucas 1:26-38; Mateus 28:18-20',
  interpretar:[
   {q:'Qual era o perigo que Acaz enfrentava?',
    ops:['O ataque conjunto da Síria e de Israel','A invasão dos babilônios e dos persas','A revolta dos sacerdotes de Judá'],
    com:'Rezim, rei da Síria, e Peca... subiram a Jerusalém para pelejar contra ela (Is 7:1).', refs:'Is 7:1-2; 2Rs 16:5'},
   {q:'O que estava por trás da recusa de Acaz em pedir um sinal?',
    com:'Incredulidade: ele já tinha decidido confiar na Assíria, não em Deus (Is 7:12; 2Rs 16:7).', refs:'Is 7:10-13; 2Rs 16:7-8'},
   {q:'Como Mateus entende Is 7:14?',
    ops:['Como cumprido no nascimento de Jesus da virgem Maria','Como cumprido no nascimento de João Batista em Judá','Como cumprido no nascimento de Ezequias, filho de Acaz'],
    com:'Tudo isso aconteceu para que se cumprisse o que foi dito... Eis que a virgem conceberá (Mt 1:22-23).', refs:'Mt 1:22-23'}
  ],
  comparar:{t:'Deus conosco', passagens:[
    {ref:'Is 7:14', t:'Chamará o seu nome Emanuel.'},
    {ref:'Mt 1:23', t:'Emanuel, que traduzido é: Deus conosco.'},
    {ref:'Mt 28:20', t:'Eis que eu estou convosco todos os dias, até a consumação dos séculos.'}],
   q:'O que essas passagens mostram?',
   com:'O sinal dado à casa de Davi se cumpre em Jesus, que é e continua sendo Deus conosco.'},
  cristo:'Acaz recusou confiar em Deus, mas Deus deu à casa de Davi um sinal: a virgem conceberia e daria à luz Emanuel. Setecentos anos depois, o anjo disse a José que o filho de Maria vinha do Espírito Santo, e Mateus escreveu: isto aconteceu para que se cumprisse Isaías 7:14 (Mt 1:22-23). Jesus é Deus conosco, e prometeu estar conosco todos os dias (Mt 28:20).',
  aplicar:['Diante de um medo, ore com Is 7:4: aquieta-te e não temas.','Agradeça a Deus porque, em Jesus, ele está com você.']
 }});

/* ===================== Is 8 ===================== */
CAPS.push({...REIS, id:'is-06', title:'Isaías 8: Emanuel; à lei e ao testemunho', ref:'Is 8',
 scenes:[
  {place:'Rápido-despojo-presa-segura', ref:'Is 8:1-10', bg:'tendas', cue:'luto', flags:{gente:[{...ISA, x:160},{id:'profetisa',nm:'A profetisa',k:'woman',r:'laE',x:230}]},
   hot:[{n:'nome',x:300,y:240,label:'Um nome como relógio'}], beats:[
    {nar:'O Senhor disse a Isaías: Põe-lhe o nome de Maer-Salal-Has-Baz. Porque antes que o menino saiba dizer meu pai ou minha mãe, se levarão as riquezas de Damasco e os despojos de Samaria.', ref:'Is 8:3-4'},
    {nar:'As águas do rio, fortes e impetuosas, o rei da Assíria, encherão a largura da tua terra, ó Emanuel.', ref:'Is 8:7-8'},
    {game:'lacuna', w:'Emanuel', ops:['Egito','Moabe']},
    {game:'texto', q:'Que nação viria como águas de um rio sobre Judá?', ops:['A Assíria','O Egito','Os filisteus'], ref:'Is 8:7', tip:'O rei em quem Acaz confiou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Santuário e pedra de tropeço', ref:'Is 8:11-15', bg:'templo', cue:'alianca', flags:{gente:[{...ISA, x:200}]},
   hot:[{n:'pedra',x:300,y:240,label:'Temer o Senhor, não os homens'}], beats:[
    {who:'Isaías', t:'Ao Senhor dos Exércitos, a ele santificai; e seja ele o vosso temor, e seja ele o vosso assombro. Então, ele vos será santuário; mas servirá de pedra de tropeço.', ref:'Is 8:13-14'},
    {game:'lacuna', w:'santuário', ops:['exército','muralha']},
    {game:'texto', q:'Quem devia ser o temor do povo?', ops:['O Senhor dos Exércitos','O rei da Assíria','Os vizinhos'], ref:'Is 8:13', tip:'Temer a Deus livra do medo dos homens.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'À lei e ao testemunho', ref:'Is 8:16-22', bg:'luto', cue:'luto', flags:{noite:true, gente:[{...ISA, x:160},{id:'searjasube',nm:'Sear-Jasube',r:'laC',s:.75,b:false,x:220}]},
   hot:[{n:'testemunho',x:300,y:240,label:'Sinais e maravilhas'}], beats:[
    {who:'Isaías', t:'Eis-me aqui, com os filhos que me deu o Senhor, por sinais e por maravilhas em Israel.', ref:'Is 8:18'},
    {nar:'Quando vos disserem: Consultai os que têm espíritos familiares, porventura, não consultará o povo a seu Deus? À lei e ao testemunho! Se eles não falarem segundo esta palavra, nunca verão a alva.', ref:'Is 8:19-20'},
    {game:'lacuna', w:'testemunho', ops:['espírito','adivinho']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['O filho Maer-Salal-Has-Baz','A Assíria virá como águas','Encherá a tua terra, ó Emanuel','Ao Senhor dos Exércitos santificai','Ele vos será santuário','À lei e ao testemunho!'], ref:'Is 8', done:'Quando tudo treme, Isaías aponta para o Senhor como santuário e para a Palavra como luz. Fora dela, o povo anda em trevas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'À lei e ao testemunho! Se eles não falarem segundo esta palavra, nunca verão a alva', ref:'Is 8:20'}
  ]}
 ],
 notes:{
  nome:{tipo:'hist', t:'Um nome como relógio', p:['O segundo filho de Isaías recebeu um nome enorme: Maer-Salal-Has-Baz, "rápido-despojo-presa-segura" (Is 8:1-3). Antes que ele aprendesse a dizer "papai", a Assíria saquearia Damasco e Samaria (Is 8:4). Isso aconteceu em 732 e 722 a.C.','Mas a Assíria não pararia ali: viria como um rio transbordando até o pescoço de Judá, a terra de Emanuel (Is 8:7-8). Mesmo assim, os planos das nações falhariam, porque Deus está conosco (Is 8:10).'], src:'2Rs 15:29; 16:9; 17:6; Is 8:1-10.'},
  pedra:{tipo:'teo', t:'Temer o Senhor, não os homens', p:['Deus avisa Isaías para não andar no caminho do povo nem ter os seus medos (Is 8:11-12). Quem teme a Deus não precisa temer conspirações.','O Senhor é santuário (refúgio) para quem confia, e pedra de tropeço para quem o rejeita (Is 8:14). Pedro e Paulo aplicam esse texto a Jesus (Rm 9:33; 1Pe 2:8).'], src:'Is 8:11-15; 28:16; Rm 9:32-33; 1Pe 2:6-8; 3:14-15.'},
  testemunho:{tipo:'teo', t:'Sinais e maravilhas', p:['Isaías e os seus filhos, com os seus nomes, eram sinais vivos para Israel (Is 8:18). Hebreus 2:13 põe estas palavras na boca de Cristo com os filhos que Deus lhe deu.','O povo buscava médiuns e mortos (Is 8:19), mas Isaías manda voltar à lei e ao testemunho: a Palavra de Deus é a régua; quem fala contra ela não tem luz (Is 8:20).'], src:'Dt 18:10-15; Is 8:16-22; Hb 2:13; 2Tm 3:16-17.'}
 },
 endTitle:'À lei e ao testemunho', endText:'Deus mandou Isaías dar ao seu segundo filho o nome de Maer-Salal-Has-Baz, rápido-despojo-presa-segura, porque antes que o menino soubesse dizer papai e mamãe, o rei da Assíria saquearia Damasco e Samaria. Mas a Assíria viria também sobre Judá como um rio transbordando, enchendo a terra de Emanuel. Deus avisou Isaías: não tenham medo do que o povo teme; o Senhor dos Exércitos é quem vocês devem temer; ele será um santuário, mas também uma pedra de tropeço. Isaías disse: aqui estou eu com os filhos que o Senhor me deu, como sinais em Israel. Quando disserem para consultar médiuns, voltem à lei e ao testemunho; quem não fala segundo a Palavra não verá a luz.',
 events:[['Maer-Salal-Has-Baz','Is 8:3'],['Damasco e Samaria saqueadas','Is 8:4'],['As águas do rio','Is 8:7'],['Ao Senhor santificai','Is 8:13'],['Santuário e pedra de tropeço','Is 8:14'],['À lei e ao testemunho','Is 8:20']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eis que eu ponho em Sião uma pedra de tropeço... e todo aquele que crer nela não será confundido.','Rm 9:33'],['Eis-me aqui a mim e aos filhos que Deus me deu.','Hb 2:13'],['Toda Escritura divinamente inspirada é proveitosa para ensinar.','2Tm 3:16']]},
 promessa:{t:'O Senhor será santuário para os que o temem', ref:'Is 8:14'},
 versiculo:{v:'À lei e ao testemunho! Se eles não falarem segundo esta palavra, nunca verão a alva', ref:'Is 8:20'},
 conversa:['O que o nome do filho de Isaías anunciava? (Is 8:3-4)','Quem o povo devia temer? (Is 8:13)','Onde buscar a verdade em vez dos médiuns? (Is 8:20)'],
 read:'Leiam Isaías 8:12-20 e 1 Pedro 3:14-15. Perguntem: de quem ou do que eu tenho tido medo, e onde busco orientação?',
 estudo:{
  leitura:'Deuteronômio 18:9-15; Isaías 8; Romanos 9:30-33; 2 Timóteo 3:14-17; Hebreus 2:10-15; 1 Pedro 2:6-8; 3:13-15',
  interpretar:[
   {q:'O que significava o nome Maer-Salal-Has-Baz?',
    ops:['Que Damasco e Samaria seriam saqueadas logo','Que Jerusalém ficaria rica com os presentes dos reis','Que o menino seria rei de Damasco e de Samaria'],
    com:'Antes que o menino saiba dizer meu pai ou minha mãe, se levarão as riquezas de Damasco e os despojos de Samaria (Is 8:4).', refs:'Is 8:1-4'},
   {q:'Como o Senhor pode ser santuário e pedra de tropeço?',
    com:'Para quem confia, ele é refúgio; para quem o rejeita, é a pedra em que tropeça; Pedro aplica isso a Cristo (Is 8:14; 1Pe 2:7-8).', refs:'Is 8:13-15; 1Pe 2:6-8'},
   {q:'Qual é a régua para julgar quem fala de coisas espirituais?',
    ops:['A lei e o testemunho, a Palavra de Deus','A opinião da maioria do povo e dos anciãos','Os sinais que ele faz e a sua fama na cidade'],
    com:'À lei e ao testemunho! Se eles não falarem segundo esta palavra, nunca verão a alva (Is 8:20).', refs:'Is 8:19-20'}
  ],
  comparar:{t:'a pedra', passagens:[
    {ref:'Is 8:14', t:'Ele vos será santuário; mas servirá de pedra de tropeço.'},
    {ref:'Is 28:16', t:'Eis que eu assentei em Sião uma pedra, uma pedra já provada.'},
    {ref:'1Pe 2:7', t:'Para vós, os que credes, é preciosa, mas, para os rebeldes, a pedra... é pedra de tropeço.'}],
   q:'O que essas passagens mostram?',
   com:'Jesus é a pedra: preciosa para quem crê, tropeço para quem o rejeita.'},
  cristo:'Isaías chama a terra de Judá de "terra de Emanuel" e diz que o Senhor seria santuário para uns e pedra de tropeço para outros. Pedro e Paulo aplicam isso a Jesus (Rm 9:33; 1Pe 2:7-8). Hebreus põe na boca de Cristo as palavras de Is 8:18: eis-me aqui com os filhos que Deus me deu (Hb 2:13). E ele é a luz que o povo em trevas haveria de ver (Is 9:2).',
  aplicar:['Quando tiver medo, santifique o Senhor no coração (1Pe 3:15).','Confira com a Bíblia algo que você ouviu sobre Deus esta semana.']
 }});

})();
