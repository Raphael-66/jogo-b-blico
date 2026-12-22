/* 2 Crônicas capítulo por capítulo, lote 2: de Jeorão ao decreto de Ciro (2Cr 21 – 36). */
window.CAPS = window.CAPS || [];
(function(){
const LEV = [{id:'levita',nm:'Levita',r:'laA',x:120},{id:'levita',nm:'Levita',r:'laA',x:280}];
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judeu',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',r:'laA',x:230},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:290}];
const EZE = {id:'ezequias', nm:'Ezequias', r:'laB'}, JOS = {id:'josias', nm:'Josias', r:'laC'};
const REIS = {era:'reis', eraName:'O reino dividido: Israel e Judá'}, JUDA = {era:'juda', eraName:'Judá sozinho: de Ezequias à queda de Jerusalém'};

/* ===================== 2Cr 21–24 ===================== */
CAPS.push({...REIS, id:'c2-08', title:'2 Crônicas 21–24: Joás, Joiada e o profeta apedrejado', ref:'2Cr 21–24',
 scenes:[
  {place:'Escondido seis anos', ref:'2Cr 22:10 – 23:11', bg:'templo', cue:'sonho', flags:{noite:true, gente:[{id:'jeoseba',nm:'Jeoseba',k:'woman',r:'laE',x:160},{id:'joas',nm:'Joás',r:'laB',s:.6,b:false,x:220}]},
   hot:[{n:'lampada',x:300,y:240,label:'A lâmpada de Davi'}], beats:[
    {nar:'Atalia matou toda a descendência real de Judá. Mas Jeoseba, mulher do sacerdote Joiada, tomou o menino Joás e o escondeu; e esteve com eles escondido na Casa de Deus seis anos.', ref:'2Cr 22:10-12'},
    {game:'lacuna', w:'escondido', ops:['perdido','vendido']},
    {nar:'No sétimo ano, Joiada fez aliança com os chefes, tirou o filho do rei, pôs-lhe a coroa e deu-lhe o testemunho; e disseram: Viva o rei!', ref:'2Cr 23:1,11'},
    {game:'texto', q:'Por que esconder o menino Joás era tão importante?', ops:['Era o último da linhagem de Davi; a promessa dependia dele','Porque era o mais forte','Porque Atalia queria adotá-lo'], ref:'2Cr 21:7; 22:10-12', tip:'Deus prometera uma lâmpada a Davi.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A arca das ofertas', ref:'2Cr 24:1-14', bg:'templo', cue:'campo', flags:{construcao:true, gente:[{id:'joas',nm:'Joás',r:'laB',x:160},{id:'joiada',nm:'Joiada',k:'old',r:'laA',x:240}]},
   hot:[{n:'arca2',x:300,y:240,label:'Todos os dias de Joiada'}], beats:[
    {nar:'E fez Joás o que era reto aos olhos do Senhor, todos os dias do sacerdote Joiada.', ref:'2Cr 24:2'},
    {game:'lacuna', w:'Joiada', ops:['Atalia','Elias']},
    {nar:'Joás quis renovar a Casa do Senhor. Fizeram uma arca e a puseram à porta, e todos os príncipes e todo o povo se alegraram e trouxeram e lançaram nela até que ficou cheia.', ref:'2Cr 24:4,8-10'},
    {game:'texto', q:'Até quando Joás fez o que era reto?', ops:['Enquanto viveu o sacerdote Joiada','A vida inteira','Só na infância'], ref:'2Cr 24:2,17-18', tip:'A fé dele se apoiava em outro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'No pátio da Casa do Senhor', ref:'2Cr 24:15-27', bg:'luto', cue:'luto', flags:{gente:[{id:'zacarias',nm:'Zacarias',r:'laA',x:200,ex:'chora'}]},
   hot:[{n:'zacarias2',x:300,y:240,label:'De Abel a Zacarias'}], beats:[
    {nar:'Depois da morte de Joiada, os príncipes de Judá se prostraram ao rei, e deixaram a Casa do Senhor e serviram aos ídolos. Então, o Espírito de Deus revestiu a Zacarias, filho do sacerdote Joiada.', ref:'2Cr 24:17-20'},
    {who:'Zacarias', t:'Por que transgredis os mandamentos do Senhor? Pelo que não prosperareis; porque deixastes ao Senhor, também ele vos deixará.', ref:'2Cr 24:20'},
    {game:'lacuna', w:'deixará', ops:['salvará','esquecerá']},
    {nar:'E o apedrejaram, por mandado do rei, no pátio da Casa do Senhor. Assim, Joás não se lembrou da beneficência que Joiada lhe fizera.', ref:'2Cr 24:21-22'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Atalia mata a família real','Joás escondido na Casa de Deus','Viva o rei!','A arca das ofertas se enche','Joiada morre','Zacarias é apedrejado'], ref:'2Cr 22–24', done:'Deus guardou a lâmpada de Davi num menino escondido; mas Joás, sem Joiada, esqueceu o Deus que o salvara.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E fez Joás o que era reto aos olhos do Senhor, todos os dias do sacerdote Joiada', ref:'2Cr 24:2'}
  ]}
 ],
 notes:{
  lampada:{tipo:'teo', t:'A lâmpada de Davi', p:['Jeorão matou os irmãos e andou no caminho de Acabe, mas o Senhor não quis destruir a casa de Davi, por causa da aliança, pois prometera dar-lhe uma lâmpada para sempre (2Cr 21:4-7). Elias até lhe mandou uma carta de juízo (2Cr 21:12-15).','Quando Atalia tentou acabar com a linhagem, só um bebê sobrou. A promessa do Messias passou por um menino escondido no templo durante seis anos.'], src:'2Sm 7:12-16; 2Rs 11; 2Cr 21:4-7; 22:10 – 23:21; Mt 2:13-15.'},
  arca2:{tipo:'hist', t:'Todos os dias de Joiada', p:['Joiada foi pai espiritual de Joás: escolheu as suas mulheres, guiou o reino e foi sepultado entre os reis, porque fizera bem em Israel (2Cr 24:3,16).','A arca à porta do templo recolhia o imposto que Moisés ordenara (2Cr 24:6,9; Êx 30:12-16). O povo deu com alegria e a casa foi restaurada (2Cr 24:10-14).'], src:'Êx 30:12-16; 2Rs 12; 2Cr 24:1-16.'},
  zacarias2:{tipo:'teo', t:'De Abel a Zacarias', p:['Sem Joiada, Joás seguiu os príncipes e os ídolos. Matou o filho do homem que lhe salvara a vida; Zacarias morreu dizendo: o Senhor o verá e o requererá (2Cr 24:22).','Crônicas é o último livro da Bíblia hebraica. Por isso Jesus fala de todo o sangue justo, desde Abel (o primeiro livro) até Zacarias, morto entre o santuário e o altar (Mt 23:35; Lc 11:51).'], src:'2Cr 24:17-27; Mt 23:34-36; Lc 11:49-51; Hb 12:24.'}
 },
 endTitle:'A fé emprestada', endText:'Quando a rainha Atalia matou a família real, a tia Jeoseba escondeu o menino Joás na casa de Deus por seis anos. Depois, o sacerdote Joiada o coroou: viva o rei! Joás fez o que era reto enquanto Joiada viveu. Restaurou o templo com uma arca de ofertas que o povo encheu com alegria. Mas, quando Joiada morreu, Joás e os príncipes deixaram o Senhor e serviram aos ídolos. Zacarias, filho de Joiada, avisou: porque deixastes o Senhor, ele também vos deixará. Por ordem do rei, apedrejaram Zacarias no pátio do templo.',
 events:[['A carta de Elias','2Cr 21:12'],['Joás escondido','2Cr 22:12'],['Viva o rei!','2Cr 23:11'],['A arca das ofertas','2Cr 24:8'],['Joiada morre','2Cr 24:15'],['Zacarias apedrejado','2Cr 24:21']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Desde o sangue de Abel, o justo, até ao sangue de Zacarias.','Mt 23:35'],['Permanece naquilo que aprendeste.','2Tm 3:14'],['O sangue da aspersão, que fala melhor do que o de Abel.','Hb 12:24']]},
 promessa:{t:'Deus guarda a lâmpada de Davi', ref:'2Cr 21:7'},
 versiculo:{v:'E fez Joás o que era reto aos olhos do Senhor, todos os dias do sacerdote Joiada', ref:'2Cr 24:2'},
 conversa:['Onde Joás ficou escondido? (2Cr 22:12)','Até quando Joás fez o que era reto? (2Cr 24:2)','O que Zacarias disse ao povo? (2Cr 24:20)'],
 read:'Leiam 2 Crônicas 24:2,17-22 e 2 Timóteo 3:14-15. Perguntem: a minha fé é minha, ou depende só de quem está perto de mim?',
 estudo:{
  leitura:'2 Reis 11–12; 2 Crônicas 21–24; Mateus 23:34-36; 2 Timóteo 1:5; 3:14-15; Hebreus 12:24',
  interpretar:[
   {q:'Por que Deus não destruiu a casa de Davi apesar do pecado de Jeorão?',
    ops:['Por causa da aliança: prometera a Davi uma lâmpada para sempre','Por causa do templo: prometera a Salomão que ele nunca seria tocado','Por causa do povo: Judá tinha se arrependido com jejum e com choro'],
    com:'Não quis o Senhor destruir a casa de Davi, em atenção ao concerto (2Cr 21:7).', refs:'2Cr 21:7'},
   {q:'O que a vida de Joás ensina sobre a fé?',
    com:'Que a fé apoiada só em outra pessoa não se sustenta; quando Joiada morreu, Joás caiu (2Cr 24:2,17-18).', refs:'2Cr 24:2,15-18'},
   {q:'Por que Jesus citou Zacarias?',
    ops:['Ele foi o último justo morto citado na Bíblia hebraica, que termina em Crônicas','Ele foi o primeiro profeta de Israel e escreveu o livro que tem o seu nome no Antigo Testamento','Ele foi o pai de João Batista e morreu no templo quando Jesus ainda era criança'],
    com:'Desde o sangue de Abel... até ao sangue de Zacarias (Mt 23:35; 2Cr 24:21).', refs:'2Cr 24:20-22; Mt 23:35'}
  ],
  comparar:{t:'o sangue que clama', passagens:[
    {ref:'Gn 4:10', t:'A voz do sangue do teu irmão clama a mim desde a terra.'},
    {ref:'2Cr 24:22', t:'O Senhor o verá e o requererá.'},
    {ref:'Hb 12:24', t:'O sangue da aspersão, que fala melhor do que o de Abel.'}],
   q:'O que essas passagens mostram?',
   com:'O sangue de Abel e de Zacarias pedia justiça; o sangue de Jesus fala de perdão.'},
  cristo:'Deus guardou a linhagem de Davi num menino escondido no templo, e assim a promessa chegou até Jesus. Zacarias, morto no pátio, pediu que Deus requeresse o seu sangue. Jesus também foi rejeitado pelos líderes do seu povo, mas o seu sangue fala melhor do que o de Abel (Hb 12:24): na cruz ele pediu perdão pelos que o matavam (Lc 23:34).',
  aplicar:['Agradeça pelos "Joiadas" da sua vida e pergunte: a minha fé ficaria de pé sem eles?','Leia um trecho da Bíblia sozinho hoje, para firmar a sua própria fé.']
 }});

/* ===================== 2Cr 25–28 ===================== */
CAPS.push({...REIS, id:'c2-09', title:'2 Crônicas 25–28: Amazias, Uzias e Acaz, segundo Crônicas', ref:'2Cr 25–28',
 scenes:[
  {place:'Cem talentos perdidos', ref:'2Cr 25', bg:'campo', cue:'alianca', flags:{gente:[{id:'amazias',nm:'Amazias',r:'laB',x:160},{id:'homemdedeus',nm:'Homem de Deus',k:'old',r:'laA',x:240}]},
   hot:[{n:'talentos',x:300,y:240,label:'Mais tem o Senhor'}], beats:[
    {nar:'Amazias contratou cem mil soldados de Israel por cem talentos de prata. Mas um homem de Deus lhe disse que não os levasse, porque o Senhor não era com Israel.', ref:'2Cr 25:6-8'},
    {who:'Amazias', t:'Que se fará, pois, dos cem talentos de prata que dei às tropas de Israel?', ref:'2Cr 25:9'},
    {who:'O homem de Deus', t:'Mais tem o Senhor para te dar do que isso.', ref:'2Cr 25:9'},
    {game:'lacuna', w:'Senhor', ops:['rei','Egito']},
    {game:'texto', q:'O que o homem de Deus respondeu sobre o dinheiro perdido?', ops:['Que Deus tinha muito mais para dar','Que o dinheiro voltaria','Que era melhor desistir da guerra'], ref:'2Cr 25:9', tip:'Obedecer pode custar caro, mas Deus é mais rico.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O incenso de Uzias', ref:'2Cr 26', bg:'santuario', cue:'luto', flags:{candelabro:true, gente:[{id:'uzias',nm:'Uzias',r:'laB',x:160},{id:'azarias',nm:'Azarias',k:'old',r:'laA',x:240}]},
   hot:[{n:'uzias2',x:300,y:240,label:'Enquanto buscou ao Senhor'}], beats:[
    {nar:'Uzias buscou a Deus nos dias de Zacarias, entendido nas visões de Deus; e, nos dias em que buscou ao Senhor, Deus o fez prosperar.', ref:'2Cr 26:5'},
    {game:'lacuna', w:'prosperar', ops:['adoecer','fugir']},
    {nar:'Mas, havendo-se já fortificado, exaltou-se o seu coração até se corromper, e entrou no templo para queimar incenso. O sacerdote Azarias resistiu, e a lepra saiu na sua testa diante do altar.', ref:'2Cr 26:16-19'},
    {game:'texto', q:'Qual foi o pecado de Uzias?', ops:['O orgulho: quis fazer o serviço que era só dos sacerdotes','Fez guerra','Não construiu nada'], ref:'2Cr 26:16-18', tip:'O sucesso subiu à cabeça.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os bons samaritanos de Obede', ref:'2Cr 28', bg:'jerico', cue:'alianca', flags:{gente:[{id:'obede',nm:'Obede',k:'old',r:'laA',x:150},{id:'cativo',nm:'Cativo',r:'laC',x:220,ex:'chora'},{id:'cativo',nm:'Cativa',k:'woman',r:'laE',x:280}]},
   hot:[{n:'obede',x:300,y:240,label:'Levados até Jericó'}], beats:[
    {nar:'Acaz fez imagens a Baalim e queimou os filhos no fogo. Israel venceu Judá e levou duzentos mil cativos. Mas o profeta Obede saiu ao encontro do exército em Samaria e disse:', ref:'2Cr 28:2-9'},
    {who:'Obede', t:'Agora, pois, ouvi-me e tornai a enviar os cativos que trouxestes cativos de vossos irmãos; porque o ardor da ira do Senhor está sobre vós.', ref:'2Cr 28:11'},
    {game:'lacuna', w:'irmãos', ops:['inimigos','escravos']},
    {nar:'Então, vestiram os nus, calçaram-nos, deram-lhes de comer e de beber, ungiram-nos, levaram sobre jumentos os fracos e os trouxeram a Jericó, a cidade das palmeiras.', ref:'2Cr 28:15'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Amazias perde cem talentos','Mais tem o Senhor para te dar','Uzias prospera enquanto busca a Deus','Uzias entra no templo e fica leproso','Obede manda soltar os cativos','Os cativos chegam a Jericó'], ref:'2Cr 25–28', done:'Reis começaram bem e caíram no orgulho; e, no meio do pior reinado, homens de Samaria mostraram misericórdia aos irmãos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Mais tem o Senhor para te dar do que isso', ref:'2Cr 25:9'}
  ]}
 ],
 notes:{
  talentos:{tipo:'teo', t:'Mais tem o Senhor', p:['Amazias obedeceu e despediu os soldados de Israel, perdendo os cem talentos (2Cr 25:10). Deus lhe deu vitória sobre Edom (2Cr 25:11).','Mas depois trouxe os deuses de Edom e os adorou (2Cr 25:14). Fez o que era reto, "não, porém, com coração inteiro" (2Cr 25:2): obedeceu na hora do dinheiro, mas não guardou o coração.'], src:'2Rs 14:1-20; 2Cr 25; Mt 6:33; Fp 4:19.'},
  uzias2:{tipo:'teo', t:'Enquanto buscou ao Senhor', p:['Uzias foi um rei forte: venceu os filisteus, construiu torres, cavou poços e amava a agricultura (2Cr 26:6-15). A sua fama correu longe, porque foi maravilhosamente ajudado (2Cr 26:15).','O orgulho o levou a querer o papel de sacerdote (2Cr 26:16-18; Nm 18:7). Ficou leproso até a morte. No ano em que ele morreu, Isaías viu o verdadeiro Rei no seu trono (Is 6:1).'], src:'Nm 18:1-7; 2Rs 15:1-7; 2Cr 26; Is 6:1; Pv 16:18.'},
  obede:{tipo:'teo', t:'Levados até Jericó', p:['Jotão, entre Uzias e Acaz, se fortificou porque dirigiu os seus caminhos na presença do Senhor (2Cr 27:6). Acaz foi o oposto: queimou os filhos e fechou as portas do templo (2Cr 28:3,24).','No meio disso, o profeta Obede e alguns chefes de Efraim convenceram o exército a soltar os cativos de Judá. Vestiram, alimentaram, ungiram e levaram os fracos de jumento até Jericó (2Cr 28:9-15). É a cena que lembra a parábola do bom samaritano (Lc 10:30-37).'], src:'2Cr 27; 28; Lc 10:25-37.'}
 },
 endTitle:'Coração inteiro', endText:'Amazias pagou cem talentos para contratar soldados de Israel, mas um homem de Deus mandou despedi-los. Amazias perguntou: e o dinheiro? O profeta respondeu: o Senhor tem muito mais para te dar. Uzias prosperou enquanto buscou a Deus, mas o orgulho o levou a queimar incenso no templo, e ele ficou leproso. Acaz foi pior: adorou ídolos e fechou o templo. Israel levou duzentos mil cativos de Judá, mas o profeta Obede mandou soltá-los. Os homens de Samaria vestiram, alimentaram e levaram os cativos até Jericó.',
 events:[['Cem talentos','2Cr 25:6'],['Mais tem o Senhor','2Cr 25:9'],['Uzias prospera','2Cr 26:5'],['A lepra na testa','2Cr 26:19'],['Obede fala aos vencedores','2Cr 28:9'],['Levados até Jericó','2Cr 28:15']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Buscai primeiro o Reino de Deus... e todas essas coisas vos serão acrescentadas.','Mt 6:33'],['A soberba precede a ruína.','Pv 16:18'],['Vai e faze da mesma maneira.','Lc 10:37']]},
 promessa:{t:'Deus tem mais para dar do que o que perdemos ao obedecer', ref:'2Cr 25:9'},
 versiculo:{v:'Mais tem o Senhor para te dar do que isso', ref:'2Cr 25:9'},
 conversa:['O que o homem de Deus disse a Amazias? (2Cr 25:9)','Por que Uzias ficou leproso? (2Cr 26:16-19)','Para onde os cativos foram levados? (2Cr 28:15)'],
 read:'Leiam 2 Crônicas 28:9-15 e Lucas 10:30-37. Perguntem: quem é o meu próximo que precisa de ajuda?',
 estudo:{
  leitura:'2 Reis 14–16; 2 Crônicas 25–28; Isaías 6:1-5; 7:1-14; Provérbios 16:18; Lucas 10:25-37',
  interpretar:[
   {q:'O que significa "não, porém, com coração inteiro"?',
    ops:['Amazias obedecia em parte, mas o coração estava dividido','Amazias obedecia em tudo, mas o povo não o acompanhava no culto','Amazias era bom guerreiro, mas tinha um coração doente'],
    com:'E fez o que era reto aos olhos do Senhor; não, porém, com coração inteiro (2Cr 25:2).', refs:'2Cr 25:2,14-16'},
   {q:'Como o sucesso derrubou Uzias?',
    com:'Quando se fortificou, o coração se exaltou e ele quis tomar o lugar dos sacerdotes (2Cr 26:15-16).', refs:'2Cr 26:15-21'},
   {q:'Que atitude dos homens de Samaria lembra uma parábola de Jesus?',
    ops:['Cuidaram dos cativos feridos e os levaram até Jericó','Convidaram os pobres para a festa quando os amigos recusaram','Procuraram a ovelha perdida até achá-la no deserto'],
    com:'Vestiram... deram-lhes de comer... e os trouxeram a Jericó (2Cr 28:15).', refs:'2Cr 28:15; Lc 10:33-35'}
  ],
  comparar:{t:'a estrada de Jericó', passagens:[
    {ref:'2Cr 28:15', t:'Levaram sobre jumentos todos os que estavam fracos e os trouxeram a Jericó.'},
    {ref:'Lc 10:34', t:'Pondo-o sobre a sua cavalgadura, levou-o para uma estalagem e cuidou dele.'},
    {ref:'Lc 10:37', t:'Vai e faze da mesma maneira.'}],
   q:'O que essas passagens mostram?',
   com:'Jesus contou uma história que lembrava esta: a misericórdia pode vir de onde menos se espera.'},
  cristo:'Uzias quis ser rei e sacerdote ao mesmo tempo e foi ferido. Só Jesus é Rei e Sacerdote, segundo a ordem de Melquisedeque (Hb 7:1-3; Sl 110:4). E, como os homens de Samaria na estrada de Jericó, Jesus é o bom samaritano que se aproxima do ferido, cuida dele e paga o preço da sua cura (Lc 10:33-35).',
  aplicar:['Há algo que você precisa deixar por obediência? Lembre: mais tem o Senhor para te dar.','Faça hoje um ato concreto de misericórdia por alguém que precisa.']
 }});

/* ===================== 2Cr 29–31 ===================== */
CAPS.push({...JUDA, id:'c2-10', title:'2 Crônicas 29–31: Ezequias purifica o templo e celebra a Páscoa', ref:'2Cr 29–31',
 scenes:[
  {place:'No primeiro mês', ref:'2Cr 29', bg:'portas', cue:'alianca', flags:{aberto:true, gente:LEV.concat([{...EZE, x:200}])},
   hot:[{n:'portas2',x:300,y:240,label:'Dezesseis dias de limpeza'}], beats:[
    {nar:'No primeiro ano do seu reinado, no primeiro mês, Ezequias abriu as portas da Casa do Senhor e as reparou. E disse aos levitas:', ref:'2Cr 29:3-5'},
    {who:'Ezequias', t:'Filhos meus, não sejais negligentes, pois o Senhor vos tem escolhido para estardes diante dele, para o servirdes.', ref:'2Cr 29:11'},
    {game:'lacuna', w:'negligentes', ops:['fortes','alegres']},
    {nar:'E, no tempo em que começou o holocausto, começou também o canto do Senhor, com as trombetas e os instrumentos de Davi. E Ezequias e todo o povo se alegraram.', ref:'2Cr 29:27,36'},
    {game:'texto', q:'Qual foi a primeira coisa que Ezequias fez como rei?', ops:['Abriu e consertou as portas do templo','Fez guerra à Assíria','Construiu um palácio'], ref:'2Cr 29:3', tip:'Acaz tinha fechado as portas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Convertei-vos ao Senhor', ref:'2Cr 30:1-12', bg:'estrada', cue:'alianca', flags:{gente:[{id:'correio',nm:'Correio',r:'laC',x:170},{id:'povo',nm:'Israelita',r:'laD',x:240}]},
   hot:[{n:'cartas',x:300,y:240,label:'De Berseba até Dã'}], beats:[
    {nar:'Ezequias mandou cartas por todo o Israel e Judá, de Berseba até Dã, para virem celebrar a Páscoa em Jerusalém. Os correios diziam:', ref:'2Cr 30:1,5-6'},
    {who:'Ezequias', t:'Porque o Senhor, vosso Deus, é piedoso e misericordioso e não desviará de vós o seu rosto, se vos converterdes a ele.', ref:'2Cr 30:9'},
    {game:'lacuna', w:'misericordioso', ops:['distante','severo']},
    {nar:'Os correios foram de cidade em cidade; porém riram-se e zombaram deles. Todavia, alguns de Aser, de Manassés e de Zebulom se humilharam e vieram a Jerusalém.', ref:'2Cr 30:10-11'},
    {game:'texto', q:'Como o norte recebeu o convite?', ops:['Muitos zombaram, mas alguns se humilharam e vieram','Todos vieram','Ninguém respondeu'], ref:'2Cr 30:10-11', tip:'Como o convite do Evangelho.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor, que é bom, perdoe', ref:'2Cr 30:13 – 31:21', bg:'templo', cue:'alianca', flags:{sacrificio:true, gente:POVO},
   hot:[{n:'pascoa2',x:300,y:240,label:'Uma oração pelos impuros'}], beats:[
    {nar:'Muitos vindos do norte não estavam purificados e comeram a Páscoa fora do que estava escrito. Mas Ezequias orou por eles:', ref:'2Cr 30:17-18'},
    {who:'Ezequias', t:'O Senhor, que é bom, perdoe a todo aquele que tem preparado o coração para buscar ao Senhor, Deus de seus pais.', ref:'2Cr 30:18-19'},
    {game:'lacuna', w:'perdoe', ops:['castigue','afaste']},
    {nar:'E ouviu o Senhor a Ezequias e sarou o povo. E houve grande alegria em Jerusalém; porque, desde os dias de Salomão, não houve coisa semelhante.', ref:'2Cr 30:20,26'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Ezequias abre as portas do templo','Os levitas purificam a casa','O canto começa com o holocausto','Cartas de Berseba até Dã','Ezequias ora pelos impuros','Grande alegria em Jerusalém'], ref:'2Cr 29–30', done:'Ezequias abriu as portas e chamou todo o Israel; Deus ouviu a oração e sarou o povo. A graça foi maior do que a regra quebrada.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Porque o Senhor, vosso Deus, é piedoso e misericordioso', ref:'2Cr 30:9'}
  ]}
 ],
 notes:{
  portas2:{tipo:'hist', t:'Dezesseis dias de limpeza', p:['Acaz tinha fechado as portas do templo (2Cr 28:24). Ezequias as abriu logo no primeiro mês de reinado (2Cr 29:3) e chamou os levitas para tirar toda a imundícia do santuário. Levaram dezesseis dias (2Cr 29:16-17).','O culto foi restaurado como Davi ordenara: sacrifício e canto começaram juntos, com os instrumentos de Davi e os salmos de Davi e de Asafe (2Cr 29:25-30).'], src:'2Rs 18:1-7; 2Cr 28:24; 29.'},
  cartas:{tipo:'teo', t:'De Berseba até Dã', p:['O reino do norte já tinha caído para a Assíria (2Rs 17). Ezequias convidou os sobreviventes de Israel a voltar ao Deus de seus pais: Deus é misericordioso e não desviará o rosto (2Cr 30:6-9).','Muitos zombaram dos mensageiros, mas alguns se humilharam e vieram (2Cr 30:10-11). Jesus contou uma parábola parecida: muitos recusaram o convite para a festa (Lc 14:16-24).'], src:'2Rs 17; 2Cr 30:1-12; Lc 14:16-24.'},
  pascoa2:{tipo:'teo', t:'Uma oração pelos impuros', p:['A Páscoa foi celebrada no segundo mês, como a lei permitia para quem não estivesse pronto (2Cr 30:2-3; Nm 9:10-11). Muitos do norte comeram sem estar purificados (2Cr 30:18).','Ezequias pediu perdão para quem buscava a Deus de coração, mesmo sem cumprir todas as regras de purificação, e Deus sarou o povo (2Cr 30:18-20). Depois, o povo trouxe dízimos em montões (2Cr 31:5-10).'], src:'Nm 9:9-14; 2Cr 30:13 – 31:21; 1Sm 16:7; Mt 12:7.'}
 },
 endTitle:'Portas abertas', endText:'Logo no primeiro mês, Ezequias abriu as portas do templo, que Acaz tinha fechado, e chamou os levitas: não sejais negligentes. Eles limparam a casa de Deus em dezesseis dias, e o culto voltou com sacrifícios e cânticos. Ezequias mandou cartas de Berseba até Dã: voltem para o Senhor, porque ele é misericordioso. Muitos zombaram, mas alguns vieram. Muitos não estavam purificados, e Ezequias orou: o Senhor, que é bom, perdoe quem preparou o coração para buscá-lo. Deus ouviu, e houve uma alegria como não se via desde Salomão.',
 events:[['As portas abertas','2Cr 29:3'],['Não sejais negligentes','2Cr 29:11'],['O canto do Senhor','2Cr 29:27'],['Cartas por todo o Israel','2Cr 30:6'],['O Senhor, que é bom, perdoe','2Cr 30:18'],['Grande alegria','2Cr 30:26']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Vinde, que já tudo está preparado.','Lc 14:17'],['Misericórdia quero e não sacrifício.','Mt 12:7'],['Eis que estou à porta e bato.','Ap 3:20']]},
 promessa:{t:'Deus não desvia o rosto de quem volta para ele', ref:'2Cr 30:9'},
 versiculo:{v:'Porque o Senhor, vosso Deus, é piedoso e misericordioso', ref:'2Cr 30:9'},
 conversa:['O que Ezequias fez no primeiro mês? (2Cr 29:3)','Como os do norte receberam as cartas? (2Cr 30:10-11)','O que Ezequias pediu a Deus pelos impuros? (2Cr 30:18)'],
 read:'Leiam 2 Crônicas 30:6-9,18-20 e Lucas 14:16-23. Perguntem: como estou respondendo ao convite de Deus?',
 estudo:{
  leitura:'Números 9:9-14; 2 Reis 18:1-7; 2 Crônicas 29–31; Lucas 14:16-24; Apocalipse 3:20',
  interpretar:[
   {q:'Por que Ezequias começou pelo templo?',
    ops:['Porque o culto a Deus era o centro da vida do povo e estava abandonado','Porque o templo era o lugar mais seguro da cidade em caso de guerra contra a Assíria','Porque os sacerdotes ameaçaram deixar Judá se não recebessem os seus salários'],
    com:'Abriu as portas da Casa do Senhor e as reparou (2Cr 29:3).', refs:'2Cr 29:3-11'},
   {q:'O que as cartas de Ezequias mostram sobre Deus?',
    com:'Que ele é piedoso e misericordioso e não desvia o rosto de quem se converte (2Cr 30:9).', refs:'2Cr 30:6-9'},
   {q:'O que a oração pelos impuros ensina?',
    ops:['Deus olha o coração que o busca e perdoa','Deus nunca aceita quem erra no rito','Deus não se importa com a pureza'],
    com:'O Senhor, que é bom, perdoe a todo aquele que tem preparado o coração para buscar ao Senhor (2Cr 30:18-20).', refs:'2Cr 30:17-20'}
  ],
  comparar:{t:'o convite', passagens:[
    {ref:'2Cr 30:6', t:'Filhos de Israel, convertei-vos ao Senhor.'},
    {ref:'Lc 14:17', t:'Vinde, que já tudo está preparado.'},
    {ref:'Ap 22:17', t:'Quem quiser tome de graça da água da vida.'}],
   q:'O que essas passagens mostram?',
   com:'Deus sempre manda convites: com cartas, com parábolas, com o Evangelho.'},
  cristo:'Ezequias convidou todo o Israel para a Páscoa e orou pelos que não estavam limpos. Jesus é o nosso Cordeiro pascal (1Co 5:7) e o intercessor que ora por nós (Hb 7:25). Pelo seu sangue, quem prepara o coração para buscar a Deus é perdoado e purificado (1Jo 1:7). O convite continua: vinde, tudo está preparado.',
  aplicar:['Há alguma "porta fechada" na sua vida com Deus (oração, leitura, igreja)? Abra-a hoje.','Mande uma mensagem convidando alguém para a igreja ou para ler a Bíblia com você.']
 }});

/* ===================== 2Cr 32 ===================== */
CAPS.push({...JUDA, id:'c2-11', title:'2 Crônicas 32: Ezequias e Senaqueribe, segundo Crônicas', ref:'2Cr 32',
 scenes:[
  {place:'As fontes tapadas', ref:'2Cr 32:1-8', bg:'portas', cue:'campo', flags:{gente:[{...EZE, x:200},...POVO.slice(0,2)]},
   hot:[{n:'tunel',x:300,y:240,label:'O túnel de Ezequias'}], beats:[
    {nar:'Senaqueribe, rei da Assíria, entrou em Judá. Ezequias tapou as fontes de fora da cidade, reparou o muro e falou ao povo:', ref:'2Cr 32:1-6'},
    {who:'Ezequias', t:'Esforçai-vos e tende bom ânimo; não temais. Com ele está o braço de carne, mas conosco, o Senhor, nosso Deus, para nos ajudar e para guerrear nossas guerras.', ref:'2Cr 32:7-8'},
    {game:'lacuna', w:'carne', ops:['ferro','fogo']},
    {nar:'E o povo descansou nas palavras de Ezequias, rei de Judá.', ref:'2Cr 32:8'},
    {game:'texto', q:'O que é "braço de carne"?', ops:['A força humana, que é limitada','Um tipo de arma','Um anjo'], ref:'2Cr 32:8; Jr 17:5', tip:'O contrário de confiar em Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Clamaram ao céu', ref:'2Cr 32:9-23', bg:'ceu', cue:'alianca', flags:{gente:[{...EZE, x:160},{id:'isaias',nm:'Isaías',k:'old',r:'laA',x:240}]},
   hot:[{n:'anjo',x:300,y:240,label:'Um anjo no arraial'}], beats:[
    {nar:'Os servos de Senaqueribe falaram contra o Senhor e contra Ezequias, dizendo que nenhum deus livrara os povos da sua mão.', ref:'2Cr 32:13-17'},
    {nar:'Porém o rei Ezequias e o profeta Isaías, filho de Amoz, oraram por causa disso e clamaram ao céu. Então, o Senhor enviou um anjo, que destruiu os valentes no arraial do rei da Assíria.', ref:'2Cr 32:20-21'},
    {game:'lacuna', w:'anjo', ops:['exército','profeta']},
    {game:'texto', q:'O que Ezequias e Isaías fizeram diante das ameaças?', ops:['Oraram e clamaram ao céu','Pagaram tributo','Fugiram para o Egito'], ref:'2Cr 32:20', tip:'A arma de Judá foi a oração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Para saber o que havia no coração', ref:'2Cr 32:24-33', bg:'palacio', cue:'sonho', flags:{tesouro:true, gente:[{...EZE, k:'old', x:200}]},
   hot:[{n:'prova',x:300,y:240,label:'Os embaixadores de Babilônia'}], beats:[
    {nar:'Ezequias adoeceu à morte e orou ao Senhor, que lhe deu um sinal. Mas não correspondeu ao benefício, porque o seu coração se exaltou; depois, humilhou-se pela soberba do seu coração.', ref:'2Cr 32:24-26'},
    {nar:'Quando vieram os embaixadores de Babilônia, Deus o desamparou, para tentá-lo, para saber tudo o que havia no seu coração.', ref:'2Cr 32:31'},
    {game:'lacuna', w:'coração', ops:['tesouro','palácio']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Senaqueribe entra em Judá','Ezequias tapa as fontes','Conosco está o Senhor','Ezequias e Isaías clamam ao céu','O anjo fere o arraial','A prova dos embaixadores'], ref:'2Cr 32', done:'Na ameaça, Ezequias confiou e orou; na prosperidade, foi provado. Deus vê o coração nos dois tempos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Com ele está o braço de carne, mas conosco, o Senhor, nosso Deus', ref:'2Cr 32:8'}
  ]}
 ],
 notes:{
  tunel:{tipo:'hist', t:'O túnel de Ezequias', p:['Ezequias tapou o manancial de Giom e levou as águas por baixo para o lado ocidental da cidade de Davi (2Cr 32:30; 2Rs 20:20). O túnel, com cerca de 530 metros, ainda existe em Jerusalém e termina no tanque de Siloé.','Uma inscrição achada no túnel em 1880 conta como as duas equipes cavaram de lados opostos até se encontrar. Preparar-se não é falta de fé: Ezequias trabalhou e confiou ao mesmo tempo.'], src:'2Rs 20:20; 2Cr 32:2-5,30; Is 22:9-11; Jo 9:7.'},
  anjo:{tipo:'teo', t:'Um anjo no arraial', p:['Crônicas resume a longa história de 2 Reis 18–19 e Isaías 36–37. Os assírios zombaram: nenhum deus das nações livrou o seu povo (2Cr 32:13-15). Mas comparavam o Deus vivo com ídolos feitos por mãos humanas (2Cr 32:19).','Ezequias e Isaías clamaram, e Deus mandou um anjo. Senaqueribe voltou envergonhado e foi morto pelos próprios filhos no templo do seu deus (2Cr 32:21). Os anais assírios contam o cerco, mas não a tomada de Jerusalém.'], src:'2Rs 18–19; 2Cr 32:9-23; Is 36–37.'},
  prova:{tipo:'teo', t:'Os embaixadores de Babilônia', p:['Depois da cura, Ezequias se orgulhou e mostrou os tesouros aos enviados de Babilônia (2Rs 20:12-19; 2Cr 32:25,31). Deus o deixou sozinho "para saber tudo o que havia no seu coração" (2Cr 32:31).','Não que Deus não soubesse: a prova revelou a Ezequias o próprio coração. Ele se humilhou, e o juízo não veio nos seus dias (2Cr 32:26).'], src:'Dt 8:2; 2Rs 20; 2Cr 32:24-33; Sl 139:23-24.'}
 },
 endTitle:'Conosco está o Senhor', endText:'Senaqueribe, rei da Assíria, invadiu Judá. Ezequias tapou as fontes de fora da cidade, consertou o muro e encorajou o povo: eles têm um braço de carne, mas conosco está o Senhor, nosso Deus, para lutar por nós. Os assírios zombaram de Deus. Ezequias e o profeta Isaías clamaram ao céu, e Deus mandou um anjo que destruiu o exército assírio. Depois, Ezequias adoeceu, orou e foi curado, mas o seu coração se orgulhou. Quando vieram os embaixadores de Babilônia, Deus o provou para mostrar o que havia no seu coração.',
 events:[['Senaqueribe entra em Judá','2Cr 32:1'],['As fontes tapadas','2Cr 32:3'],['Conosco está o Senhor','2Cr 32:8'],['Clamaram ao céu','2Cr 32:20'],['O anjo no arraial','2Cr 32:21'],['Para saber o que havia no coração','2Cr 32:31']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Se Deus é por nós, quem será contra nós?','Rm 8:31'],['Maior é o que está em vós do que o que está no mundo.','1Jo 4:4'],['Aquele que cuida estar em pé olhe não caia.','1Co 10:12']]},
 promessa:{t:'O Senhor está conosco para lutar as nossas guerras', ref:'2Cr 32:8'},
 versiculo:{v:'Com ele está o braço de carne, mas conosco, o Senhor, nosso Deus', ref:'2Cr 32:8'},
 conversa:['O que Ezequias fez com as fontes? (2Cr 32:3-4)','O que é o "braço de carne"? (2Cr 32:8)','Por que Deus provou Ezequias? (2Cr 32:31)'],
 read:'Leiam 2 Crônicas 32:7-8,20-21 e Romanos 8:31. Perguntem: o que parece grande demais para mim hoje, e quem está comigo?',
 estudo:{
  leitura:'2 Reis 18–20; 2 Crônicas 32; Isaías 36–39; Jeremias 17:5-8; Romanos 8:31-39; 1 João 4:4',
  interpretar:[
   {q:'Preparar a defesa foi falta de fé?',
    ops:['Não: Ezequias trabalhou e confiou em Deus ao mesmo tempo','Sim: quem confia em Deus não deve tapar fontes nem construir muros','Sim: Deus castigou Ezequias por ter reforçado as defesas da cidade'],
    com:'Ele tapou as fontes e reparou o muro, e ainda disse: conosco está o Senhor (2Cr 32:3-8).', refs:'2Cr 32:2-8'},
   {q:'Qual era o erro dos assírios ao falar de Deus?',
    com:'Comparavam o Deus de Jerusalém com os deuses dos povos, obras de mãos humanas (2Cr 32:19).', refs:'2Cr 32:13-19'},
   {q:'O que a prova dos embaixadores revelou?',
    ops:['O orgulho escondido no coração de Ezequias','A sabedoria de Ezequias em lidar com reis estrangeiros','A pobreza do reino depois da guerra com a Assíria'],
    com:'Deus o desamparou, para tentá-lo, para saber tudo o que havia no seu coração (2Cr 32:31).', refs:'2Cr 32:25-26,31'}
  ],
  comparar:{t:'braço de carne', passagens:[
    {ref:'2Cr 32:8', t:'Com ele está o braço de carne, mas conosco, o Senhor.'},
    {ref:'Jr 17:5', t:'Maldito o homem que confia no homem, e faz da carne o seu braço.'},
    {ref:'Sl 20:7', t:'Uns confiam em carros, e outros, em cavalos, mas nós faremos menção do nome do Senhor.'}],
   q:'O que essas passagens mostram?',
   com:'A Bíblia contrasta sempre a força humana, que falha, com o Deus que salva.'},
  cristo:'Ezequias disse: conosco está o Senhor. Esse é o nome de Jesus: Emanuel, Deus conosco (Mt 1:23), prometido por Isaías no tempo do pai de Ezequias (Is 7:14). Ele lutou a nossa guerra contra o pecado e a morte e venceu. Por isso, se Deus é por nós, quem será contra nós? (Rm 8:31).',
  aplicar:['Escreva o seu maior "Senaqueribe" e ore: conosco está o Senhor.','Peça a Deus, com o Salmo 139:23-24, que mostre o que há no seu coração.']
 }});

/* ===================== 2Cr 33 ===================== */
CAPS.push({...JUDA, id:'c2-12', title:'2 Crônicas 33: Manassés se humilha', ref:'2Cr 33',
 scenes:[
  {place:'Pior que as nações', ref:'2Cr 33:1-10', bg:'templo', cue:'luto', flags:{gente:[{id:'manasses',nm:'Manassés',r:'laD',x:200}]},
   hot:[{n:'manasses2',x:300,y:240,label:'Cinquenta e cinco anos'}], beats:[
    {nar:'Manassés reinou cinquenta e cinco anos e fez o que era mal aos olhos do Senhor. Reedificou os altos, adorou o exército dos céus, fez passar os filhos pelo fogo no vale de Hinom e pôs uma imagem na Casa de Deus.', ref:'2Cr 33:1-7'},
    {nar:'Assim, fez Manassés errar a Judá, de maneira que fizeram pior do que as nações que o Senhor destruíra. E o Senhor falou a Manassés e ao seu povo, porém não deram ouvidos.', ref:'2Cr 33:9-10'},
    {game:'lacuna', w:'ouvidos', ops:['ofertas','soldados']},
    {game:'texto', q:'Como Manassés respondeu quando Deus falou?', ops:['Não deu ouvidos','Arrependeu-se na hora','Construiu outro templo'], ref:'2Cr 33:10', tip:'Deus falou primeiro, com paciência.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Com ganchos para Babilônia', ref:'2Cr 33:11-13', bg:'prisao', cue:'luto', flags:{gente:[{id:'manasses',nm:'Manassés',r:'laD',x:200,ex:'chora'}]},
   hot:[{n:'humilhou',x:300,y:240,label:'Orou deveras'}], beats:[
    {nar:'O Senhor trouxe os capitães do rei da Assíria, que prenderam Manassés com ganchos e o amarraram com cadeias e o levaram a Babilônia.', ref:'2Cr 33:11'},
    {nar:'E ele, angustiado, orou deveras ao Senhor, seu Deus, e humilhou-se muito perante o Deus de seus pais. E Deus ouviu a sua súplica e o tornou a trazer a Jerusalém, ao seu reino.', ref:'2Cr 33:12-13'},
    {game:'lacuna', w:'humilhou-se', ops:['vingou-se','escondeu-se']},
    {game:'texto', q:'O que Deus fez quando Manassés se humilhou?', ops:['Ouviu a súplica e o trouxe de volta a Jerusalém','Ignorou a oração','Deixou-o morrer na prisão'], ref:'2Cr 33:13', tip:'2 Crônicas 7:14 em ação.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Então conheceu que o Senhor era Deus', ref:'2Cr 33:13-25', bg:'templo', cue:'alianca', flags:{altar:true, gente:[{id:'manasses',nm:'Manassés',k:'old',r:'laD',x:170},{id:'amom',nm:'Amom',r:'laB',x:240}]},
   hot:[{n:'amom',x:300,y:240,label:'O filho que não se humilhou'}], beats:[
    {nar:'Então, conheceu Manassés que o Senhor era Deus. Tirou da Casa do Senhor os deuses estranhos e o ídolo, reparou o altar do Senhor e disse a Judá que servisse ao Senhor, Deus de Israel.', ref:'2Cr 33:13-16'},
    {game:'lacuna', w:'Deus', ops:['rei','ídolo']},
    {nar:'Mas o seu filho Amom fez o mal, como Manassés, e não se humilhou perante o Senhor, como Manassés, seu pai, se humilhara.', ref:'2Cr 33:22-23'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Manassés reedifica os altos','Põe um ídolo na Casa de Deus','Não dá ouvidos a Deus','É levado com ganchos a Babilônia','Ora e se humilha muito','Volta e tira os ídolos'], ref:'2Cr 33', done:'O pior rei de Judá se humilhou, e Deus o perdoou. Nenhum pecador está longe demais da graça.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Então, conheceu Manassés que o Senhor era Deus', ref:'2Cr 33:13'}
  ]}
 ],
 notes:{
  manasses2:{tipo:'hist', t:'Cinquenta e cinco anos', p:['Manassés teve o reinado mais longo de Judá e o mais corrupto: desfez a reforma do pai, Ezequias, e encheu o templo de ídolos (2Cr 33:1-9). 2 Reis diz que derramou muito sangue inocente (2Rs 21:16).','Registros assírios citam "Manassés, rei de Judá" entre os reis que pagavam tributo a Esar-Hadom e Assurbanipal, o que ajuda a entender a sua prisão.'], src:'2Rs 21:1-18; 2Cr 33:1-10; Jr 15:4.'},
  humilhou:{tipo:'teo', t:'Orou deveras', p:['Só Crônicas conta a conversão de Manassés (2Cr 33:11-13). É o cumprimento exato de 2 Crônicas 7:14: ele se humilhou, orou, Deus ouviu e o restaurou.','Para o povo que voltou do exílio de Babilônia, esta história era um espelho: se Deus perdoou Manassés, levado a Babilônia, também perdoaria e traria de volta o seu povo.'], src:'2Cr 7:14; 33:11-19; Lc 15:17-24; 1Tm 1:15-16.'},
  amom:{tipo:'teo', t:'O filho que não se humilhou', p:['Depois de voltar, Manassés tirou os ídolos e restaurou o altar (2Cr 33:15-16). Mas o povo continuou nos altos (2Cr 33:17): o estrago de décadas não se desfaz num dia.','Amom copiou o mal do pai, mas não o arrependimento (2Cr 33:22-23). Reinou só dois anos. O pecado passa de geração em geração com facilidade; o arrependimento é uma escolha de cada um.'], src:'2Rs 21:19-26; 2Cr 33:14-25; Ez 18:20-23.'}
 },
 endTitle:'Ninguém longe demais', endText:'Manassés foi o pior rei de Judá: reconstruiu os altares dos ídolos, queimou os próprios filhos no fogo e pôs uma imagem na casa de Deus. Deus falou com ele e com o povo, mas não deram ouvidos. Então os assírios prenderam Manassés com ganchos e o levaram para Babilônia. Na angústia, ele orou de verdade e se humilhou muito diante de Deus. Deus ouviu e o trouxe de volta para Jerusalém, e Manassés reconheceu que o Senhor era Deus. Tirou os ídolos do templo. Mas o seu filho Amom fez o mal e não se humilhou.',
 events:[['Manassés reina 55 anos','2Cr 33:1'],['O ídolo na Casa de Deus','2Cr 33:7'],['Não deram ouvidos','2Cr 33:10'],['Com ganchos a Babilônia','2Cr 33:11'],['Humilhou-se muito','2Cr 33:12'],['Conheceu que o Senhor era Deus','2Cr 33:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Este meu filho estava morto e reviveu; tinha-se perdido e foi achado.','Lc 15:24'],['Cristo Jesus veio ao mundo, para salvar os pecadores, dos quais eu sou o principal.','1Tm 1:15'],['Haverá alegria no céu por um pecador que se arrepende.','Lc 15:7']]},
 promessa:{t:'Deus ouve quem se humilha, por pior que tenha sido', ref:'2Cr 33:12-13'},
 versiculo:{v:'Então, conheceu Manassés que o Senhor era Deus', ref:'2Cr 33:13'},
 conversa:['Quanto tempo Manassés reinou? (2Cr 33:1)','O que Manassés fez na prisão? (2Cr 33:12)','O que Manassés conheceu? (2Cr 33:13)'],
 read:'Leiam 2 Crônicas 33:10-16 e Lucas 15:17-24. Perguntem: existe alguém que eu acho "longe demais" de Deus?',
 estudo:{
  leitura:'2 Reis 21; 2 Crônicas 7:14; 33; Ezequiel 18:21-23; Lucas 15:11-24; 1 Timóteo 1:12-16',
  interpretar:[
   {q:'O que mostra que Deus foi paciente com Manassés?',
    ops:['Falou com ele e com o povo antes de trazer o juízo','Deu a ele uma vitória contra a Assíria antes de o castigar','Deixou que ele reinasse em paz até o fim, sem dizer nada'],
    com:'E falou o Senhor a Manassés e ao seu povo, porém não deram ouvidos (2Cr 33:10).', refs:'2Cr 33:10-11'},
   {q:'Por que a conversão de Manassés era importante para quem voltou do exílio?',
    com:'Porque mostrava que Deus perdoa e traz de volta de Babilônia quem se humilha (2Cr 33:11-13; 7:14).', refs:'2Cr 7:14; 33:11-13'},
   {q:'Qual foi a diferença entre Manassés e Amom?',
    ops:['Amom pecou como o pai, mas não se humilhou como ele','Amom foi melhor que o pai e tirou os ídolos da cidade','Amom reinou por mais tempo e viu a chegada dos babilônios'],
    com:'Não se humilhou perante o Senhor, como Manassés, seu pai, se humilhara (2Cr 33:23).', refs:'2Cr 33:22-23'}
  ],
  comparar:{t:'o filho que volta', passagens:[
    {ref:'2Cr 33:12', t:'Orou deveras ao Senhor, seu Deus, e humilhou-se muito.'},
    {ref:'Lc 15:18', t:'Levantar-me-ei, e irei ter com meu pai.'},
    {ref:'1Tm 1:16', t:'Para que em mim, que sou o principal, Jesus Cristo mostrasse toda a sua longanimidade.'}],
   q:'O que essas passagens mostram?',
   com:'Manassés, o filho pródigo e Paulo: os piores exemplos viram vitrines da graça.'},
  cristo:'Manassés derramou sangue inocente e encheu o templo de ídolos, e mesmo assim Deus o perdoou quando ele se humilhou. Só a cruz explica uma graça assim: Jesus levou o pecado dos piores pecadores (1Tm 1:15). Como o pai da parábola, Deus corre ao encontro de quem volta (Lc 15:20).',
  aplicar:['Ore por alguém que você acha "longe demais" de Deus.','Se há um pecado que você tem escondido, humilhe-se hoje diante de Deus e confesse.']
 }});

/* ===================== 2Cr 34–35 ===================== */
CAPS.push({...JUDA, id:'c2-13', title:'2 Crônicas 34–35: Josias e a grande Páscoa, segundo Crônicas', ref:'2Cr 34–35',
 scenes:[
  {place:'Sendo ainda moço', ref:'2Cr 34:1-13', bg:'templo', cue:'alianca', flags:{construcao:true, gente:[{...JOS, s:.85, x:200}]},
   hot:[{n:'moco',x:300,y:240,label:'Aos dezesseis anos'}], beats:[
    {nar:'Josias tinha oito anos quando começou a reinar. Porque, no oitavo ano do seu reinado, sendo ainda moço, começou a buscar o Deus de Davi, seu pai; e, no duodécimo ano, começou a purificar Judá e Jerusalém dos altos e das imagens.', ref:'2Cr 34:1-3'},
    {game:'lacuna', w:'moço', ops:['velho','doente']},
    {game:'texto', q:'Com quantos anos Josias começou a buscar a Deus?', ops:['Com uns dezesseis anos, no oitavo ano do reinado','Com oitenta anos','Só depois de achar o livro'], ref:'2Cr 34:1-3', tip:'Ele reinava desde os oito.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O livro achado', ref:'2Cr 34:14-33', bg:'santuario', cue:'sonho', flags:{gente:[{...JOS, x:150},{id:'hulda',nm:'Hulda',k:'woman',r:'laE',x:230}]},
   hot:[{n:'hulda',x:300,y:240,label:'A profetisa Hulda'}], beats:[
    {nar:'Tirando o dinheiro da Casa do Senhor, o sacerdote Hilquias achou o livro da Lei do Senhor, dada pela mão de Moisés. Leram-no diante do rei, e o rei rasgou as suas vestes.', ref:'2Cr 34:14,18-19'},
    {who:'Hulda', t:'Porquanto o teu coração se enterneceu, e te humilhaste perante Deus... também eu te tenho ouvido, diz o Senhor.', ref:'2Cr 34:27'},
    {game:'lacuna', w:'enterneceu', ops:['endureceu','esqueceu']},
    {nar:'O rei subiu à Casa do Senhor, leu todas as palavras do livro aos ouvidos de todos e fez aliança de andar após o Senhor, com todo o seu coração e com toda a sua alma.', ref:'2Cr 34:30-31'},
    {game:'texto', q:'O que Josias fez ao ouvir a Lei?', ops:['Rasgou as vestes, consultou o Senhor e fez aliança com ele','Guardou o livro','Mandou queimá-lo'], ref:'2Cr 34:19-31', tip:'O oposto do neto, Jeoaquim, com Jeremias.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Nunca se celebrou tal Páscoa', ref:'2Cr 35', bg:'templo', cue:'alianca', flags:{sacrificio:true, gente:LEV.concat([{...JOS, x:200}])},
   hot:[{n:'megido',x:300,y:240,label:'O luto de Megido'}], beats:[
    {nar:'Josias celebrou a Páscoa ao Senhor em Jerusalém. Nunca se celebrou tal Páscoa em Israel, desde os dias do profeta Samuel; nenhum rei de Israel celebrou tal Páscoa como a que celebrou Josias.', ref:'2Cr 35:1,18'},
    {game:'lacuna', w:'Páscoa', ops:['guerra','festa de Baal']},
    {nar:'Depois, Neco, rei do Egito, subiu a Carquemis, e Josias saiu contra ele, sem ouvir as palavras que Deus dissera por Neco. Foi ferido em Megido e morreu; e Jeremias fez lamentações sobre Josias.', ref:'2Cr 35:20-25'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Josias reina aos oito anos','Começa a buscar a Deus','Purifica Judá dos ídolos','Hilquias acha o livro','A grande Páscoa','Josias morre em Megido'], ref:'2Cr 34–35', done:'Josias buscou a Deus desde moço e voltou o povo para a Palavra; mas até ele precisava ouvir a voz de Deus até o fim.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Sendo ainda moço, começou a buscar o Deus de Davi, seu pai', ref:'2Cr 34:3'}
  ]}
 ],
 notes:{
  moco:{tipo:'hist', t:'Aos dezesseis anos', p:['Crônicas dá as datas da caminhada de Josias: aos 16 anos começou a buscar a Deus, aos 20 purificou Judá e até as cidades do antigo reino do norte, aos 26 reformou o templo (2Cr 34:3-8).','Ele quebrou os altares de Baal e os moeu em pó, e queimou os ossos dos sacerdotes idólatras, como um profeta anunciara 300 anos antes em Betel (2Cr 34:4-5; 1Rs 13:2).'], src:'1Rs 13:2; 2Rs 22–23; 2Cr 34:1-13; Ec 12:1.'},
  hulda:{tipo:'teo', t:'A profetisa Hulda', p:['O livro da Lei, provavelmente Deuteronômio, estava esquecido no templo. Ao ouvi-lo, Josias rasgou as vestes e mandou consultar o Senhor (2Cr 34:19-21).','A profetisa Hulda confirmou o juízo sobre Jerusalém, mas disse que Josias seria poupado porque o seu coração se enterneceu (2Cr 34:23-28). O rei leu o livro ao povo e todos fizeram aliança com Deus (2Cr 34:29-33).'], src:'Dt 28–31; 2Rs 22:8-20; 2Cr 34:14-33; Jr 36:23-24.'},
  megido:{tipo:'hist', t:'O luto de Megido', p:['Em 609 a.C., o faraó Neco II subiu para ajudar a Assíria contra Babilônia em Carquemis. Josias tentou impedir em Megido e foi morto por flechas (2Cr 35:20-24).','Crônicas diz que Josias não ouviu as palavras que Deus dissera por Neco (2Cr 35:22). Jeremias o lamentou, e o luto de Megido virou lembrança nacional (2Cr 35:25; Zc 12:11).'], src:'2Rs 23:29-30; 2Cr 35:20-27; Zc 12:10-11.'}
 },
 endTitle:'O livro achado', endText:'Josias começou a reinar com oito anos e, ainda adolescente, começou a buscar o Deus de Davi. Depois tirou os ídolos de Judá e mandou consertar o templo. Lá, o sacerdote Hilquias achou o livro da Lei. Quando o leram para o rei, Josias rasgou as roupas, assustado com o quanto o povo tinha se afastado. A profetisa Hulda disse: porque o teu coração se enterneceu, Deus te ouviu. Josias leu o livro para todo o povo, fez aliança com Deus e celebrou uma Páscoa como não se via desde Samuel. Morreu em Megido, lutando contra o faraó Neco.',
 events:[['Sendo ainda moço','2Cr 34:3'],['Judá purificado','2Cr 34:3'],['O livro achado','2Cr 34:14'],['O coração se enterneceu','2Cr 34:27'],['Nunca tal Páscoa','2Cr 35:18'],['Morto em Megido','2Cr 35:24']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ninguém despreze a tua mocidade.','1Tm 4:12'],['Bem-aventurados os que ouvem a palavra de Deus e a guardam.','Lc 11:28'],['Desde a tua meninice sabes as sagradas letras.','2Tm 3:15']]},
 promessa:{t:'Deus ouve o coração que se enternece com a sua Palavra', ref:'2Cr 34:27'},
 versiculo:{v:'Sendo ainda moço, começou a buscar o Deus de Davi, seu pai', ref:'2Cr 34:3'},
 conversa:['Com quantos anos Josias começou a reinar? (2Cr 34:1)','O que Hilquias achou no templo? (2Cr 34:14)','O que Josias fez ao ouvir a Lei? (2Cr 34:19)'],
 read:'Leiam 2 Crônicas 34:14-21,30-31 e Lucas 11:28. Perguntem: a Palavra de Deus tem estado "perdida" na minha casa?',
 estudo:{
  leitura:'Deuteronômio 30:1-10; 2 Reis 22–23; 2 Crônicas 34–35; Eclesiastes 12:1; 1 Timóteo 4:12; 2 Timóteo 3:14-17',
  interpretar:[
   {q:'O que mostra que Josias buscou a Deus antes de achar o livro?',
    ops:['Começou a buscá-lo aos 16 anos e purificou Judá aos 20','Mandou o povo procurar o livro perdido assim que se tornou rei','Pediu a Hulda que lhe ensinasse a lei quando tinha 8 anos'],
    com:'No oitavo ano do seu reinado, sendo ainda moço, começou a buscar o Deus de Davi (2Cr 34:3).', refs:'2Cr 34:3-8'},
   {q:'Por que Josias rasgou as vestes?',
    com:'Porque a Palavra mostrou quanto o povo se afastara e o juízo que viria; o seu coração se enterneceu e se humilhou (2Cr 34:19-21,27).', refs:'2Cr 34:19-28'},
   {q:'O que levou Josias à morte?',
    ops:['Não ouviu a palavra de Deus dita por Neco','Fugiu da batalha contra o rei da Assíria','Confiou demais na palavra de Hulda'],
    com:'Não deu ouvidos às palavras de Neco, que saíram da boca de Deus (2Cr 35:22).', refs:'2Cr 35:20-24'}
  ],
  comparar:{t:'a Palavra ouvida', passagens:[
    {ref:'2Cr 34:19', t:'Ouvindo, pois, o rei as palavras da lei, rasgou as suas vestes.'},
    {ref:'Ne 8:9', t:'Todo o povo chorava, ouvindo as palavras da Lei.'},
    {ref:'At 2:37', t:'Ouvindo eles isto, compungiram-se em seu coração.'}],
   q:'O que essas passagens mostram?',
   com:'Quando a Palavra é lida de verdade, ela toca o coração e leva ao arrependimento.'},
  cristo:'Josias achou o livro da Lei e voltou o povo para Deus, mas a sua reforma não mudou o coração de Judá para sempre. Jesus é a Palavra viva (Jo 1:1,14): ele não só lê a Lei, ele a cumpre (Mt 5:17) e escreve a lei de Deus no coração do seu povo, como Jeremias, contemporâneo de Josias, prometeu (Jr 31:33; Hb 8:10).',
  aplicar:['Separe um tempo fixo para ler a Bíblia esta semana, como quem acha um tesouro perdido.','Se você é jovem: comece agora a buscar a Deus, como Josias.']
 }});

/* ===================== 2Cr 36 ===================== */
CAPS.push({...JUDA, id:'c2-14', title:'2 Crônicas 36: a queda e o decreto de Ciro', ref:'2Cr 36',
 scenes:[
  {place:'Madrugando e enviando', ref:'2Cr 36:1-16', bg:'portas', cue:'luto', flags:{gente:[{id:'zedequias',nm:'Zedequias',r:'laB',x:160},{id:'jeremias',nm:'Jeremias',k:'old',r:'laA',x:240}]},
   hot:[{n:'mensageiros',x:300,y:240,label:'Quatro reis em vinte anos'}], beats:[
    {nar:'Zedequias fez o que era mal aos olhos do Senhor; nem se humilhou perante o profeta Jeremias, que falava da parte do Senhor.', ref:'2Cr 36:11-12'},
    {nar:'E o Senhor lhes enviou a sua palavra pelos seus mensageiros, madrugando e enviando-os, porque se compadeceu do seu povo e da sua habitação.', ref:'2Cr 36:15'},
    {game:'lacuna', w:'compadeceu', ops:['cansou','esqueceu']},
    {nar:'Porém zombaram dos mensageiros de Deus, e desprezaram as suas palavras, e mofaram dos seus profetas, até que o furor do Senhor subiu tanto que mais nenhum remédio houve.', ref:'2Cr 36:16'},
    {game:'texto', q:'Por que Deus mandava profetas "madrugando"?', ops:['Porque tinha compaixão do seu povo','Porque gostava de acordar cedo','Porque queria castigar logo'], ref:'2Cr 36:15', tip:'O juízo veio depois de muita paciência.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Setenta anos de sábado', ref:'2Cr 36:17-21', bg:'luto', cue:'luto', flags:{gente:POVO.map(p => ({...p, ex:'chora'}))},
   hot:[{n:'sabados',x:300,y:240,label:'A terra descansou'}], beats:[
    {nar:'Os caldeus queimaram a Casa de Deus, derribaram os muros de Jerusalém e levaram para Babilônia os que escaparam da espada.', ref:'2Cr 36:17-20'},
    {nar:'Para que se cumprisse a palavra do Senhor pela boca de Jeremias, até que a terra se agradasse dos seus sábados; todos os dias da assolação repousou, até que os setenta anos se cumpriram.', ref:'2Cr 36:21'},
    {game:'lacuna', w:'sábados', ops:['frutos','muros']},
    {game:'texto', q:'Quantos anos durou o exílio, segundo Jeremias?', ops:['Setenta anos','Sete anos','Quatrocentos anos'], ref:'2Cr 36:21; Jr 25:11', tip:'A terra teve o seu descanso.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'E suba', ref:'2Cr 36:22-23', bg:'ceu', cue:'alianca', flags:{gente:[{id:'ciro',nm:'Ciro',r:'laC',x:200,s:1.08}]},
   hot:[{n:'ciro',x:300,y:240,label:'A última palavra da Bíblia hebraica'}], beats:[
    {nar:'No primeiro ano de Ciro, rei da Pérsia, para que se cumprisse a palavra do Senhor pela boca de Jeremias, despertou o Senhor o espírito de Ciro, o qual fez passar pregão por todo o seu reino:', ref:'2Cr 36:22'},
    {who:'Ciro', t:'O Senhor, Deus dos céus, me deu todos os reinos da terra e me encarregou de lhe edificar uma casa em Jerusalém. Quem há entre vós de todo o seu povo, o Senhor, seu Deus, seja com ele, e suba.', ref:'2Cr 36:23'},
    {game:'lacuna', w:'suba', ops:['fique','fuja']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Zedequias não se humilha','Deus envia mensageiros madrugando','Zombam dos profetas','O templo é queimado','Setenta anos de exílio','Ciro: quem é do seu povo, suba'], ref:'2Cr 36', done:'Crônicas termina com um convite: suba. Depois do juízo, Deus abriu de novo o caminho para Jerusalém.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Porque se compadeceu do seu povo e da sua habitação', ref:'2Cr 36:15'}
  ]}
 ],
 notes:{
  mensageiros:{tipo:'hist', t:'Quatro reis em vinte anos', p:['Depois de Josias, Judá teve quatro reis em cerca de 22 anos: Jeoacaz, levado ao Egito; Jeoaquim e Joaquim, levados a Babilônia; e Zedequias, o último (2Cr 36:1-13).','Crônicas resume a causa: Deus mandou profetas sem parar, "madrugando", por compaixão, mas o povo zombou deles até não haver mais remédio (2Cr 36:15-16; Jr 7:25).'], src:'2Rs 23:31 – 25:21; 2Cr 36:1-16; Jr 7:25-26; 25:3-4.'},
  sabados:{tipo:'teo', t:'A terra descansou', p:['A lei mandava que a terra descansasse a cada sete anos (Lv 25:1-7) e avisava que, se Israel desobedecesse, a terra descansaria durante o exílio (Lv 26:34-35).','Crônicas liga os 70 anos de Jeremias a esses sábados não guardados (2Cr 36:21; Jr 25:11; 29:10). Mesmo no juízo, Deus cumpria a sua palavra com precisão, e isso também significava que o exílio teria fim.'], src:'Lv 25:1-7; 26:33-35,40-45; 2Cr 36:17-21; Jr 25:11-12; 29:10.'},
  ciro:{tipo:'teo', t:'A última palavra da Bíblia hebraica', p:['Na Bíblia hebraica, Crônicas é o último livro, e a última palavra é "e suba" (2Cr 36:23). O livro que começou com Adão termina com um convite para voltar a Jerusalém e reconstruir a casa de Deus.','Isaías chamou Ciro pelo nome antes que ele nascesse (Is 44:28; 45:1). Esdras começa com as mesmas palavras do decreto (Ed 1:1-3), ligando os livros. A história continua aberta, esperando o Filho de Davi.'], src:'2Cr 36:22-23; Ed 1:1-4; Is 44:28 – 45:4; Lc 24:44.'}
 },
 endTitle:'E suba', endText:'Depois de Josias, os reis de Judá fizeram o mal. Zedequias não se humilhou diante do profeta Jeremias. Deus mandava mensageiros sem parar, madrugando, porque tinha compaixão do seu povo, mas eles zombavam dos profetas, até que não houve mais remédio. Os babilônios queimaram o templo, derrubaram os muros e levaram o povo cativo. A terra descansou setenta anos, como Jeremias tinha dito. Então Deus despertou Ciro, rei da Pérsia, que anunciou: Deus me mandou edificar a sua casa em Jerusalém; quem é do seu povo, suba.',
 events:[['Zedequias não se humilha','2Cr 36:12'],['Madrugando e enviando','2Cr 36:15'],['Zombaram dos mensageiros','2Cr 36:16'],['O templo queimado','2Cr 36:19'],['Setenta anos','2Cr 36:21'],['E suba','2Cr 36:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Jerusalém, Jerusalém, que matas os profetas... quantas vezes quis eu ajuntar os teus filhos!','Mt 23:37'],['Havendo Deus, antigamente, falado muitas vezes... pelos profetas, a nós falou-nos, nestes últimos dias, pelo Filho.','Hb 1:1-2'],['Eis que estou convosco todos os dias.','Mt 28:20']]},
 promessa:{t:'Deus se compadece do seu povo e abre o caminho de volta', ref:'2Cr 36:15,23'},
 versiculo:{v:'Porque se compadeceu do seu povo e da sua habitação', ref:'2Cr 36:15'},
 conversa:['Por que Deus mandava profetas sem parar? (2Cr 36:15)','Quanto tempo a terra descansou? (2Cr 36:21)','Qual é a última palavra do decreto de Ciro? (2Cr 36:23)'],
 read:'Leiam 2 Crônicas 36:15-23 e Hebreus 1:1-2. Perguntem: como estou ouvindo os "mensageiros" que Deus me manda?',
 estudo:{
  leitura:'Levítico 26:33-45; 2 Reis 24–25; 2 Crônicas 36; Jeremias 25:1-14; 29:10-14; Esdras 1:1-4; Mateus 23:37-39; Hebreus 1:1-2',
  interpretar:[
   {q:'Por que o juízo veio sobre Jerusalém?',
    ops:['Zombaram dos mensageiros de Deus até não haver remédio','Recusaram-se a pagar ao templo o dízimo de cada família','Pediram ajuda a Deus tarde da noite, em vez de pedir de dia'],
    com:'Zombaram dos mensageiros de Deus, e desprezaram as suas palavras (2Cr 36:16).', refs:'2Cr 36:14-16'},
   {q:'Qual é a ligação entre os 70 anos e os sábados?',
    com:'A terra descansou no exílio os sábados que o povo não guardou, como a lei e Jeremias tinham dito (2Cr 36:21; Lv 26:34-35).', refs:'Lv 26:34-35; 2Cr 36:21; Jr 25:11'},
   {q:'Por que é significativo que Crônicas termine com "e suba"?',
    ops:['O livro acaba com esperança e um convite para recomeçar com Deus','O livro acaba no meio porque o autor morreu antes de contar a volta do exílio','O livro acaba com uma ameaça de Ciro contra quem não quisesse sair dali'],
    com:'Quem há entre vós de todo o seu povo, o Senhor, seu Deus, seja com ele, e suba (2Cr 36:23).', refs:'2Cr 36:22-23; Ed 1:1-3'}
  ],
  comparar:{t:'Deus que fala sem parar', passagens:[
    {ref:'2Cr 36:15', t:'Madrugando e enviando-os, porque se compadeceu do seu povo.'},
    {ref:'Mt 23:37', t:'Quantas vezes quis eu ajuntar os teus filhos, como a galinha ajunta os seus pintos!'},
    {ref:'Hb 1:2', t:'A nós falou-nos, nestes últimos dias, pelo Filho.'}],
   q:'O que essas passagens mostram?',
   com:'Deus mandou profetas por compaixão, e por fim mandou o próprio Filho.'},
  cristo:'Deus mandou mensageiros madrugando, porque tinha compaixão. Por fim, mandou o Filho (Hb 1:1-2), que chorou sobre Jerusalém: quantas vezes quis ajuntar os teus filhos (Mt 23:37). A Bíblia hebraica termina com "suba", esperando a volta completa. Jesus é o Filho de Davi que reconstrói a casa de Deus e, ressuscitado, sobe ao Pai abrindo o caminho para nós (Jo 14:2-3).',
  aplicar:['Pense numa advertência de Deus que você tem adiado ouvir, e responda hoje.','Ore pelo seu "recomeço": onde Deus está dizendo a você "suba"?']
 }});

})();
