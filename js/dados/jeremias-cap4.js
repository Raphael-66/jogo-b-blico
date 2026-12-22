/* Jeremias por blocos, lote 4: Jr 30 – 39. */
window.CAPS = window.CAPS || [];
(function(){
const JUDA = {era:'juda', eraName:'Judá sozinho: de Ezequias à queda de Jerusalém'};
const JER = {id:'jeremias', nm:'Jeremias', r:'laA'};
const BAR = {id:'baruque', nm:'Baruque', r:'laC'};
const ZED = {id:'zedequias', nm:'Zedequias', r:'laB'};
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judia',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',r:'laA',x:230},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:290}];

/* ===================== Jr 30–31 ===================== */
CAPS.push({...JUDA, id:'jr-19', title:'Jeremias 30–31: a nova aliança', ref:'Jr 30–31',
 scenes:[
  {place:'Escreve num livro', ref:'Jr 30', bg:'tendas', cue:'alianca', flags:{gente:[{...JER, x:200}]},
   hot:[{n:'livro2',x:300,y:240,label:'O livro da consolação'}], beats:[
    {nar:'Escreve num livro todas as palavras que te disse. Porque eis que vêm dias em que farei voltar do cativeiro o meu povo Israel e Judá. Porque te restaurarei a saúde e te curarei das tuas chagas, diz o Senhor.', ref:'Jr 30:2-3,17'},
    {game:'lacuna', w:'livro', ops:['muro','campo']},
    {game:'texto', q:'O que Deus mandou Jeremias escrever?', ops:['As palavras da restauração do povo','Uma carta ao rei do Egito','A história de Davi'], ref:'Jr 30:2-3', tip:'Esperança para guardar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Com amor eterno te amei', ref:'Jr 31:1-20', bg:'campina', cue:'alianca', flags:{gente:[{id:'raquel',nm:'Raquel',k:'woman',r:'laE',x:200,ex:'chora'}]},
   hot:[{n:'amoreterno',x:300,y:240,label:'Raquel chora por seus filhos'}], beats:[
    {who:'Jeremias', t:'Há muito que o Senhor me apareceu, dizendo: Com amor eterno te amei; também com amável benignidade te atraí.', ref:'Jr 31:3'},
    {game:'lacuna', w:'eterno', ops:['pequeno','distante']},
    {nar:'Assim diz o Senhor: Uma voz se ouviu em Ramá, lamentação, choro amargo; Raquel chora os seus filhos. Reprime a tua voz de choro, porque há galardão para o teu trabalho; eles voltarão da terra do inimigo.', ref:'Jr 31:15-16'},
    {game:'texto', q:'Como Deus diz que ama o seu povo?', ops:['Com amor eterno','Com amor que acaba','Só quando obedecem'], ref:'Jr 31:3', tip:'E por isso o atrai.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um novo concerto', ref:'Jr 31:31-40', bg:'ceu', cue:'sonho', flags:{gloria:true, gente:POVO},
   hot:[{n:'novaalianca',x:300,y:240,label:'Escrita no coração'}], beats:[
    {nar:'Eis que dias vêm, diz o Senhor, em que farei um concerto novo com a casa de Israel e com a casa de Judá. Porei a minha lei no seu interior e a escreverei no seu coração; e eu serei o seu Deus, e eles serão o meu povo.', ref:'Jr 31:31,33'},
    {game:'lacuna', w:'coração', ops:['pedra','muro']},
    {nar:'Porque perdoarei a sua maldade e nunca mais me lembrarei dos seus pecados.', ref:'Jr 31:34'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Escreve num livro todas as palavras','Farei voltar do cativeiro o meu povo','Com amor eterno te amei','Raquel chora os seus filhos','Farei um concerto novo','Nunca mais me lembrarei dos seus pecados'], ref:'Jr 30–31', done:'No meio do juízo, Jeremias escreveu o "livro da consolação": amor eterno, volta do exílio e uma nova aliança, com a lei escrita no coração e os pecados perdoados para sempre.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Com amor eterno te amei; também com amável benignidade te atraí', ref:'Jr 31:3'}
  ]}
 ],
 notes:{
  livro2:{tipo:'teo', t:'O livro da consolação', p:['Os capítulos 30–33 são chamados "livro da consolação". Deus manda Jeremias escrever as promessas de restauração para que fossem guardadas até o cumprimento (Jr 30:1-3).','Haveria um tempo de angústia para Jacó, mas ele seria salvo dela (Jr 30:7). A ferida parecia incurável, mas Deus diz: eu te curarei (Jr 30:12-17). E levantaria para eles "Davi, o seu rei" (Jr 30:9), o Messias da família de Davi.'], src:'Jr 30; Ez 34:23-24; Os 3:5; Lc 1:68-75.'},
  amoreterno:{tipo:'teo', t:'Raquel chora por seus filhos', p:['"Com amor eterno te amei" (Jr 31:3): a base da restauração é o amor de Deus que não acaba. Por isso a virgem de Israel voltaria a dançar com tamboris (Jr 31:4).','Ramá ficava perto de onde Raquel foi sepultada; ali os exilados foram reunidos antes de serem levados (Jr 40:1). Raquel, mãe de José e Benjamim, chora pelos filhos levados. Mateus usa este verso sobre o choro das mães de Belém quando Herodes matou os meninos (Mt 2:17-18). Mas Deus responde: eles voltarão (Jr 31:16-17).'], src:'Gn 35:16-20; Jr 31:1-20; 40:1; Mt 2:16-18.'},
  novaalianca:{tipo:'teo', t:'Escrita no coração', p:['A aliança antiga, escrita em pedra, foi quebrada (Jr 31:32). A nova seria diferente: a lei escrita no coração, todos conheceriam a Deus, e os pecados seriam perdoados e esquecidos (Jr 31:33-34).','Na última ceia, Jesus disse: este cálice é a nova aliança no meu sangue (Lc 22:20). Hebreus cita Jeremias 31:31-34 por inteiro para mostrar que Cristo é o mediador dessa nova aliança (Hb 8:6-13).'], src:'Êx 24:7-8; Jr 31:31-34; Ez 36:26-27; Lc 22:20; 2Co 3:3-6; Hb 8:6-13; 10:16-17.'}
 },
 endTitle:'A nova aliança', endText:'Deus disse a Jeremias: escreva num livro todas as palavras que eu lhe disse, porque virão dias em que trarei de volta o meu povo. Haverá um tempo de angústia, mas eles serão salvos dela; eu curarei as suas feridas. O Senhor apareceu e disse: eu amei você com amor eterno, por isso continuei a atraí-lo com bondade. Ouve-se em Ramá um choro amargo: é Raquel chorando pelos seus filhos. Mas Deus diz: pare de chorar, porque eles voltarão da terra do inimigo. Virão dias em que farei uma nova aliança com o meu povo, não como a que eles quebraram. Porei a minha lei dentro deles e a escreverei no seu coração; eu serei o seu Deus, e eles serão o meu povo. Todos me conhecerão, porque perdoarei a sua maldade e nunca mais me lembrarei dos seus pecados.',
 events:[['Escreve num livro','Jr 30:2'],['Te curarei das tuas chagas','Jr 30:17'],['Com amor eterno te amei','Jr 31:3'],['Raquel chora os seus filhos','Jr 31:15'],['Um concerto novo','Jr 31:31'],['A lei no coração','Jr 31:33']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Este cálice é o Novo Testamento no meu sangue.','Lc 22:20'],['Em Ramá se ouviu uma voz... Raquel chorando os seus filhos.','Mt 2:18'],['Porei as minhas leis no seu entendimento e em seu coração as escreverei.','Hb 8:10']]},
 promessa:{t:'Deus perdoará e não se lembrará mais dos pecados', ref:'Jr 31:34'},
 versiculo:{v:'Com amor eterno te amei; também com amável benignidade te atraí', ref:'Jr 31:3'},
 conversa:['O que Deus mandou Jeremias escrever? (Jr 30:2)','Com que amor Deus ama o seu povo? (Jr 31:3)','Onde a lei seria escrita na nova aliança? (Jr 31:33)'],
 read:'Leiam Jeremias 31:31-34 e Lucas 22:19-20. Perguntem: o que Jesus quis dizer com "nova aliança no meu sangue"?',
 estudo:{
  leitura:'Êxodo 24:3-8; Jeremias 30–31; Ezequiel 36:24-28; Mateus 2:16-18; Lucas 22:14-20; Hebreus 8:6-13',
  interpretar:[
   {q:'Por que Deus traria o povo de volta?',
    ops:['Por causa do seu amor eterno','Por causa das boas obras deles','Por causa da força de Ciro'],
    com:'Com amor eterno te amei; também com amável benignidade te atraí (Jr 31:3).', refs:'Jr 31:1-4'},
   {q:'Qual é a diferença entre a aliança antiga e a nova?',
    com:'A antiga foi escrita em pedra e quebrada; a nova é escrita no coração, traz conhecimento de Deus a todos e perdão completo (Jr 31:31-34).', refs:'Jr 31:31-34'},
   {q:'Onde o Novo Testamento cita a nova aliança?',
    ops:['Na última ceia e em Hebreus 8','Na conversa com Nicodemos e em Tiago 2','No sermão do monte e em Apocalipse 21'],
    com:'Este cálice é o Novo Testamento no meu sangue (Lc 22:20; Hb 8:8-12).', refs:'Lc 22:20; Hb 8:6-13'}
  ],
  comparar:{t:'a nova aliança', passagens:[
    {ref:'Jr 31:33', t:'Porei a minha lei no seu interior e a escreverei no seu coração.'},
    {ref:'Lc 22:20', t:'Este cálice é o Novo Testamento no meu sangue.'},
    {ref:'2Co 3:3', t:'Escrita não com tinta, mas com o Espírito do Deus vivo; não em tábuas de pedra, mas nas tábuas de carne do coração.'}],
   q:'O que essas passagens mostram?',
   com:'A nova aliança prometida por Jeremias foi inaugurada por Jesus e é aplicada pelo Espírito.'},
  cristo:'Jeremias anunciou uma nova aliança: lei no coração e pecados esquecidos. Na véspera da cruz, Jesus ergueu o cálice e disse: esta é a nova aliança no meu sangue (Lc 22:20). O sangue dele garante o perdão, e o Espírito escreve a lei de Deus no coração (2Co 3:3). O amor eterno de Jr 31:3 se mostrou na cruz (Rm 5:8).',
  aplicar:['Na próxima ceia do Senhor, lembre-se de Jeremias 31:31-34.','Agradeça porque Deus não se lembra mais dos pecados que perdoou.']
 }});

/* ===================== Jr 32 ===================== */
CAPS.push({...JUDA, id:'jr-20', title:'Jeremias 32: Jeremias compra um campo', ref:'Jr 32',
 scenes:[
  {place:'No pátio da guarda', ref:'Jr 32:1-12', bg:'prisao', cue:'luto', flags:{gente:[{...JER, x:160},{id:'hanameel',nm:'Hanameel',r:'laC',x:230}]},
   hot:[{n:'campo4',x:300,y:240,label:'Comprar terra durante o cerco'}], beats:[
    {nar:'No ano décimo de Zedequias, o exército do rei de Babilônia cercava Jerusalém; e Jeremias estava encerrado no pátio da guarda. Veio a mim Hanameel, filho de meu tio, e disse: Compra agora o meu campo que está em Anatote.', ref:'Jr 32:1-2,8'},
    {game:'lacuna', w:'campo', ops:['palácio','barco']},
    {nar:'E comprei o campo de Hanameel e lhe pesei o dinheiro, dezessete siclos de prata. E dei a escritura a Baruque.', ref:'Jr 32:9,12'},
    {game:'texto', q:'Quando Jeremias comprou o campo?', ops:['Durante o cerco de Jerusalém, estando preso','Em tempo de paz','Depois do exílio'], ref:'Jr 32:1-2', tip:'Parecia loucura.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Nada te é maravilhoso demais', ref:'Jr 32:13-25', bg:'prisao', cue:'alianca', flags:{gente:[{...JER, x:170},{...BAR, x:240}]},
   hot:[{n:'vaso',x:300,y:240,label:'As escrituras no vaso de barro'}], beats:[
    {nar:'Ainda se comprarão casas, e campos, e vinhas nesta terra.', ref:'Jr 32:15'},
    {who:'Jeremias', t:'Ah! Senhor Jeová! Eis que tu fizeste os céus e a terra com o teu grande poder e com o teu braço estendido; nada há que te seja maravilhoso demais.', ref:'Jr 32:17'},
    {game:'lacuna', w:'maravilhoso', ops:['pequeno','distante']},
    {game:'texto', q:'O que Jeremias diz sobre o poder de Deus?', ops:['Nada é maravilhoso demais para ele','Que Deus estava fraco','Que o cerco era mais forte'], ref:'Jr 32:17', tip:'O Criador dos céus e da terra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Haveria coisa difícil demais para mim?', ref:'Jr 32:26-44', bg:'ceu', cue:'alianca', flags:{gloria:true},
   hot:[{n:'dificil',x:300,y:240,label:'Um só coração e um só caminho'}], beats:[
    {nar:'Eis que eu sou o Senhor, o Deus de toda carne; acaso, haveria alguma coisa demasiadamente maravilhosa para mim? E lhes darei um mesmo coração e um mesmo caminho, para que me temam todos os dias.', ref:'Jr 32:27,39'},
    {game:'lacuna', w:'carne', ops:['pedra','água']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Jerusalém cercada, Jeremias preso','Hanameel oferece o campo de Anatote','Jeremias pesa dezessete siclos','As escrituras guardadas num vaso de barro','Nada te é maravilhoso demais','Darei um mesmo coração e um mesmo caminho'], ref:'Jr 32', done:'Com a cidade prestes a cair, Jeremias comprou um campo como sinal de esperança: Deus traria o povo de volta. Nada é difícil demais para o Deus de toda carne.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Nada há que te seja maravilhoso demais', ref:'Jr 32:17'}
  ]}
 ],
 notes:{
  campo4:{tipo:'hist', t:'Comprar terra durante o cerco', p:['Em 587 a.C., o exército babilônio cercava Jerusalém, e Jeremias estava preso no pátio da guarda por anunciar a queda da cidade (Jr 32:1-5). Anatote, a sua terra natal, já estava ocupada pelo inimigo.','O primo Hanameel veio oferecer um campo, como mandava a lei do resgate, que mantinha a terra na família (Lv 25:25; Jr 32:7-8). Comprar terra naquele momento parecia jogar dinheiro fora.'], src:'Lv 25:23-25; Rt 4:1-10; Jr 32:1-12; 37:11-21.'},
  vaso:{tipo:'hist', t:'As escrituras no vaso de barro', p:['A compra foi feita com testemunhas, duas cópias da escritura (uma selada, outra aberta) e o dinheiro pesado (Jr 32:9-12). Baruque guardou tudo num vaso de barro para durar muitos anos (Jr 32:14). Os manuscritos do mar Morto foram preservados assim.','A mensagem: ainda se comprarão casas, campos e vinhas nesta terra (Jr 32:15). Jeremias, mesmo obedecendo, orou com perguntas, começando pela grandeza de Deus: nada te é difícil (Jr 32:16-25).'], src:'Jr 32:9-25; Is 8:16.'},
  dificil:{tipo:'teo', t:'Um só coração e um só caminho', p:['Deus devolve a pergunta: eu sou o Senhor, o Deus de toda carne; haverá algo difícil demais para mim? (Jr 32:27). É a mesma pergunta feita a Sara (Gn 18:14).','Deus confirma o juízo, mas promete reunir o povo, dar-lhe um só coração e um só caminho, fazer uma aliança eterna e plantá-lo na terra de todo o coração (Jr 32:36-41). Campos seriam comprados de novo (Jr 32:43-44).'], src:'Gn 18:14; Jr 32:26-44; Lc 1:37; Mt 19:26.'}
 },
 endTitle:'O campo comprado', endText:'No décimo ano do rei Zedequias, o exército babilônio cercava Jerusalém, e Jeremias estava preso no pátio da guarda. Deus lhe disse que o seu primo Hanameel viria lhe oferecer um campo em Anatote. Ele veio, e Jeremias comprou o campo, pesou dezessete moedas de prata diante de testemunhas e entregou as escrituras a Baruque, mandando guardá-las num vaso de barro, porque assim diz o Senhor: ainda se comprarão casas, campos e vinhas nesta terra. Depois Jeremias orou: ah, Senhor Deus, tu fizeste os céus e a terra com o teu grande poder; nada é difícil demais para ti. E Deus respondeu: eu sou o Senhor, o Deus de toda a humanidade; existe algo difícil demais para mim? Eu os reunirei de novo e lhes darei um só coração e um só caminho.',
 events:[['Jerusalém cercada','Jr 32:2'],['Hanameel e o campo','Jr 32:8'],['Dezessete siclos','Jr 32:9'],['O vaso de barro','Jr 32:14'],['Nada te é maravilhoso demais','Jr 32:17'],['Um mesmo coração','Jr 32:39']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Para Deus nada é impossível.','Lc 1:37'],['A fé é o firme fundamento das coisas que se esperam.','Hb 11:1'],['Aos homens é isso impossível, mas a Deus tudo é possível.','Mt 19:26']]},
 promessa:{t:'Ainda se comprarão campos e vinhas nesta terra', ref:'Jr 32:15'},
 versiculo:{v:'Nada há que te seja maravilhoso demais', ref:'Jr 32:17'},
 conversa:['Onde Jeremias estava quando comprou o campo? (Jr 32:2)','Onde as escrituras foram guardadas? (Jr 32:14)','O que é difícil demais para Deus? (Jr 32:27)'],
 read:'Leiam Jeremias 32:6-17 e Hebreus 11:1. Perguntem: que "campo" Deus está me pedindo para comprar, confiando no futuro dele?',
 estudo:{
  leitura:'Gênesis 18:9-14; Levítico 25:23-25; Jeremias 32; Lucas 1:30-37; Hebreus 11:1-3,13-16',
  interpretar:[
   {q:'Por que comprar um campo durante o cerco parecia loucura?',
    ops:['Porque a terra estava para cair nas mãos dos babilônios','Porque o campo era de outra família e a lei proibia essa compra','Porque Jeremias não tinha dinheiro e precisou pedir emprestado'],
    com:'O exército do rei de Babilônia cercava Jerusalém (Jr 32:2).', refs:'Jr 32:1-8'},
   {q:'O que a compra do campo significava?',
    com:'Que Deus traria o povo de volta e a vida normal retornaria: ainda se comprarão campos nesta terra (Jr 32:15).', refs:'Jr 32:13-15,42-44'},
   {q:'Como a oração de Jeremias começa?',
    ops:['Com a grandeza de Deus, Criador do céu e da terra','Com uma queixa contra os babilônios e o rei de Judá','Com um pedido para sair logo da prisão da guarda'],
    com:'Tu fizeste os céus e a terra com o teu grande poder... nada há que te seja maravilhoso demais (Jr 32:17).', refs:'Jr 32:16-25'}
  ],
  comparar:{t:'nada é difícil para Deus', passagens:[
    {ref:'Gn 18:14', t:'Haveria coisa alguma difícil ao Senhor?'},
    {ref:'Jr 32:27', t:'Acaso, haveria alguma coisa demasiadamente maravilhosa para mim?'},
    {ref:'Lc 1:37', t:'Para Deus nada é impossível.'}],
   q:'O que essas passagens mostram?',
   com:'De Sara a Maria, Deus mostra que nada é impossível para ele.'},
  cristo:'Jeremias comprou um campo numa terra condenada, confiando que Deus a restauraria. É uma imagem da esperança que Jesus traz: o que parece perdido será restaurado. A pergunta "há algo difícil demais para Deus?" foi respondida a Maria quando o anjo anunciou o nascimento de Jesus: para Deus nada é impossível (Lc 1:37).',
  aplicar:['Faça um ato de fé esta semana que só faz sentido se Deus cumprir a sua promessa.','Ore com Jeremias 32:17 sobre algo que parece impossível.']
 }});

/* ===================== Jr 33 ===================== */
CAPS.push({...JUDA, id:'jr-21', title:'Jeremias 33: clama a mim, e responder-te-ei', ref:'Jr 33',
 scenes:[
  {place:'Ainda encerrado no pátio da guarda', ref:'Jr 33:1-3', bg:'prisao', cue:'sonho', flags:{gente:[{...JER, x:200}]},
   hot:[{n:'clama',x:300,y:240,label:'Coisas grandes e firmes'}], beats:[
    {nar:'E veio a palavra do Senhor a Jeremias segunda vez, estando ele ainda encarcerado no pátio da guarda.', ref:'Jr 33:1'},
    {who:'Jeremias', t:'Clama a mim, e responder-te-ei e anunciar-te-ei coisas grandes e firmes, que não sabes.', ref:'Jr 33:3'},
    {game:'lacuna', w:'Clama', ops:['Cala','Foge']},
    {game:'texto', q:'O que Deus promete a quem clama a ele?', ops:['Responder e mostrar coisas grandes','Ficar em silêncio','Dar riqueza imediata'], ref:'Jr 33:3', tip:'Dito a um profeta preso.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Voz de gozo e voz de alegria', ref:'Jr 33:4-13', bg:'portas', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'gozo',x:300,y:240,label:'A voz do noivo e da noiva'}], beats:[
    {nar:'Eis que lhe trarei a ela saúde e cura. E ainda se ouvirá a voz de gozo, e a voz de alegria, e a voz do esposo, e a voz da esposa, e a voz dos que dizem: Louvai ao Senhor dos Exércitos, porque bom é o Senhor.', ref:'Jr 33:6,11'},
    {game:'lacuna', w:'alegria', ops:['guerra','choro']},
    {game:'texto', q:'O que voltaria a se ouvir em Jerusalém?', ops:['Vozes de alegria, de casamento e de louvor','Só silêncio','Vozes de guerra'], ref:'Jr 33:11', tip:'O contrário de Jr 7:34.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Renovo de justiça', ref:'Jr 33:14-26', bg:'ceu', cue:'alianca', flags:{gloria:true},
   hot:[{n:'renovo3',x:300,y:240,label:'Como o dia e a noite'}], beats:[
    {nar:'Naqueles dias e naquele tempo, farei brotar a Davi um Renovo de justiça, e ele fará juízo e justiça na terra. E este é o nome que lhe chamarão: O Senhor é a nossa justiça.', ref:'Jr 33:15-16'},
    {game:'lacuna', w:'justiça', ops:['guerra','ouro']},
    {nar:'Se puderdes invalidar o meu concerto do dia e o meu concerto da noite, também se poderá invalidar o meu concerto com Davi, meu servo.', ref:'Jr 33:20-21'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Jeremias ainda preso no pátio','Clama a mim, e responder-te-ei','Trarei saúde e cura','Voz de gozo e voz de alegria','Farei brotar a Davi um Renovo de justiça','Como o dia e a noite, a aliança com Davi'], ref:'Jr 33', done:'Preso, Jeremias ouve: clama a mim. Deus promete cura, alegria e o Renovo de Davi, e garante a aliança com Davi tão firme quanto o dia e a noite.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Clama a mim, e responder-te-ei e anunciar-te-ei coisas grandes e firmes, que não sabes', ref:'Jr 33:3'}
  ]}
 ],
 notes:{
  clama:{tipo:'teo', t:'Coisas grandes e firmes', p:['A palavra veio quando Jeremias ainda estava preso, e Jerusalém estava cercada (Jr 33:1). Do lugar mais fechado, Deus o convida: clama a mim, e eu responderei e te mostrarei coisas grandes e escondidas (Jr 33:3).','As "coisas que não sabes" eram as promessas de restauração que ninguém conseguia imaginar naquela hora: cura, perdão e volta (Jr 33:6-8).'], src:'Sl 50:15; 91:15; Jr 33:1-9; Ef 3:20.'},
  gozo:{tipo:'teo', t:'A voz do noivo e da noiva', p:['Antes, Deus tinha dito que faria cessar em Jerusalém a voz do noivo e da noiva (Jr 7:34; 16:9; 25:10). Agora promete o contrário: elas voltariam, junto com o cântico "louvai ao Senhor, porque ele é bom" (Jr 33:10-11).','Esse refrão foi cantado quando os exilados lançaram os alicerces do templo (Ed 3:11). Os pastores voltariam a contar ovelhas nas cidades (Jr 33:12-13).'], src:'Jr 7:34; 33:10-13; Ed 3:10-11; Sl 136:1.'},
  renovo3:{tipo:'teo', t:'Como o dia e a noite', p:['Jeremias repete a promessa de Jr 23:5-6: um Renovo justo de Davi. Agora até a cidade levaria o nome "O Senhor é a nossa justiça" (Jr 33:15-16).','Deus jura: assim como ninguém pode cancelar o dia e a noite, ninguém pode cancelar a aliança com Davi e com os levitas (Jr 33:20-22). Mesmo sem rei no trono depois de 586 a.C., a promessa continuou viva até Jesus.'], src:'2Sm 7:12-16; Jr 23:5-6; 33:14-26; Lc 1:32-33; Hb 7:23-25.'}
 },
 endTitle:'Clama a mim', endText:'Enquanto Jeremias ainda estava preso no pátio da guarda, a palavra do Senhor veio a ele pela segunda vez: clame a mim, e eu responderei e lhe mostrarei coisas grandes e escondidas, que você não conhece. Esta cidade será derrubada, mas eu trarei saúde e cura, a purificarei e perdoarei os seus pecados. Ainda se ouvirá neste lugar a voz de alegria, a voz do noivo e da noiva, e a voz dos que dizem: deem graças ao Senhor dos Exércitos, porque ele é bom. Virão dias em que farei brotar a Davi um Renovo justo, que praticará o juízo e a justiça na terra. Assim como ninguém pode quebrar a minha aliança com o dia e com a noite, ninguém poderá quebrar a minha aliança com Davi, meu servo.',
 events:[['Ainda no pátio da guarda','Jr 33:1'],['Clama a mim','Jr 33:3'],['Saúde e cura','Jr 33:6'],['Voz de gozo e de alegria','Jr 33:11'],['O Renovo de justiça','Jr 33:15'],['O concerto do dia e da noite','Jr 33:20']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Pedi, e dar-se-vos-á.','Mt 7:7'],['Àquele que é poderoso para fazer tudo muito mais abundantemente além daquilo que pedimos.','Ef 3:20'],['O Senhor Deus lhe dará o trono de Davi, seu pai.','Lc 1:32']]},
 promessa:{t:'Deus responde a quem clama a ele', ref:'Jr 33:3'},
 versiculo:{v:'Clama a mim, e responder-te-ei e anunciar-te-ei coisas grandes e firmes, que não sabes', ref:'Jr 33:3'},
 conversa:['Onde Jeremias estava quando ouviu Jr 33:3?','Que vozes voltariam a Jerusalém? (Jr 33:11)','Com o que Deus compara a aliança com Davi? (Jr 33:20)'],
 read:'Leiam Jeremias 33:1-3 e Efésios 3:20-21. Perguntem: o que eu tenho deixado de pedir a Deus?',
 estudo:{
  leitura:'2 Samuel 7:12-16; Jeremias 23:5-6; 33; Esdras 3:10-11; Lucas 1:30-33; Efésios 3:20-21',
  interpretar:[
   {q:'Em que situação Deus disse "clama a mim"?',
    ops:['Com Jeremias preso e Jerusalém cercada','Com Jeremias livre e a cidade em festa','Com Jeremias no Egito, junto com Baruque'],
    com:'Estando ele ainda encarcerado no pátio da guarda (Jr 33:1).', refs:'Jr 33:1-3'},
   {q:'O que a volta da "voz do esposo e da esposa" significava?',
    com:'Que a vida normal, a alegria e o louvor voltariam a Jerusalém depois do juízo (Jr 33:10-11).', refs:'Jr 33:10-13; 7:34'},
   {q:'Por que a aliança com Davi é comparada ao dia e à noite?',
    ops:['Porque é tão firme quanto a ordem da criação','Porque só valeria durante o dia e acabaria à noite','Porque Davi escreveu salmos de dia e de noite'],
    com:'Se puderdes invalidar o meu concerto do dia... também se poderá invalidar o meu concerto com Davi (Jr 33:20-21).', refs:'Jr 33:19-26'}
  ],
  comparar:{t:'o Renovo de Davi', passagens:[
    {ref:'Jr 23:5', t:'Levantarei a Davi um Renovo justo.'},
    {ref:'Jr 33:15', t:'Farei brotar a Davi um Renovo de justiça.'},
    {ref:'Lc 1:32', t:'Deus, o Senhor, lhe dará o trono de Davi, seu pai.'}],
   q:'O que essas passagens mostram?',
   com:'A promessa repetida por Jeremias se cumpriu no Filho de Maria.'},
  cristo:'Deus prometeu a Jeremias, preso, que faria brotar a Davi um Renovo de justiça, com uma aliança firme como o dia e a noite. Mesmo quando não havia mais rei em Jerusalém, a promessa continuou, até que o anjo disse a Maria: Deus lhe dará o trono de Davi, e o seu reino não terá fim (Lc 1:32-33). Jesus é o Renovo e a nossa justiça.',
  aplicar:['Clame a Deus hoje sobre algo que parece fechado como uma prisão.','Agradeça porque as promessas de Deus são firmes como o dia e a noite.']
 }});

/* ===================== Jr 34–35 ===================== */
CAPS.push({...JUDA, id:'jr-22', title:'Jeremias 34–35: a palavra quebrada e os recabitas fiéis', ref:'Jr 34–35',
 scenes:[
  {place:'A liberdade revogada', ref:'Jr 34:8-22', bg:'portas', cue:'luto', flags:{gente:[{id:'servo',nm:'Servo hebreu',r:'laD',x:170},{id:'senhor',nm:'Senhor de escravos',r:'laB',x:240}]},
   hot:[{n:'liberdade',x:300,y:240,label:'Passaram entre as partes do bezerro'}], beats:[
    {nar:'O rei Zedequias fez concerto com todo o povo para apregoar a liberdade, para que cada um despedisse forro o seu servo hebreu. Mas depois se arrependeram e fizeram voltar os servos que haviam despedido.', ref:'Jr 34:8-9,11'},
    {game:'lacuna', w:'liberdade', ops:['guerra','festa']},
    {game:'texto', q:'O que o povo fez depois de libertar os servos?', ops:['Voltou atrás e os escravizou de novo','Deu-lhes terras','Foi com eles ao templo'], ref:'Jr 34:11', tip:'Uma promessa quebrada.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Vinho diante dos recabitas', ref:'Jr 35:1-11', bg:'templo', cue:'alianca', flags:{gente:[{id:'recabita',nm:'Recabita',r:'laC',x:170},{id:'recabita2',nm:'Recabita',k:'old',r:'laA',x:230}]},
   hot:[{n:'recabitas',x:300,y:240,label:'A ordem de Jonadabe'}], beats:[
    {nar:'E pus diante dos filhos da casa dos recabitas taças cheias de vinho, e disse-lhes: Bebei vinho. Mas eles disseram: Não beberemos vinho, porque Jonadabe, filho de Recabe, nosso pai, nos mandou, dizendo: Nunca jamais bebereis vinho.', ref:'Jr 35:5-6'},
    {game:'lacuna', w:'vinho', ops:['água','leite']},
    {game:'texto', q:'Por que os recabitas não beberam o vinho?', ops:['Por obediência à ordem do seu antepassado','Porque não gostavam','Porque estava estragado'], ref:'Jr 35:6', tip:'Fidelidade de gerações.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não faltará varão', ref:'Jr 35:12-19', bg:'portas', cue:'alianca', flags:{gente:[{...JER, x:200},...POVO.slice(0,2)]},
   hot:[{n:'contraste',x:300,y:240,label:'Uma lição para Judá'}], beats:[
    {who:'Jeremias', t:'As palavras de Jonadabe, filho de Recabe, foram guardadas; mas eu vos tenho falado a vós, madrugando e falando, e não me ouvistes.', ref:'Jr 35:14'},
    {game:'lacuna', w:'Jonadabe', ops:['Hananias','Pasur']},
    {nar:'Nunca faltará varão a Jonadabe, filho de Recabe, que assista perante a minha face, todos os dias.', ref:'Jr 35:19'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Zedequias proclama liberdade aos servos','O povo volta atrás e os escraviza','Taças de vinho diante dos recabitas','Não beberemos: Jonadabe nos mandou','As palavras de Jonadabe foram guardadas','Nunca faltará varão a Jonadabe'], ref:'Jr 34–35', done:'Judá prometeu libertar os escravos e quebrou a palavra. Os recabitas guardaram por gerações a ordem de um homem. A lição: se eles obedecem a um pai humano, por que Judá não obedece a Deus?'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Nunca faltará varão a Jonadabe, filho de Recabe, que assista perante a minha face', ref:'Jr 35:19'}
  ]}
 ],
 notes:{
  liberdade:{tipo:'hist', t:'Passaram entre as partes do bezerro', p:['Durante o cerco, Zedequias e o povo fizeram uma aliança solene no templo para libertar os escravos hebreus, como a lei mandava a cada sete anos (Êx 21:2; Dt 15:12). Passaram entre as metades de um bezerro cortado, como juramento (Jr 34:18; Gn 15:10,17).','Mas quando o exército babilônio se afastou por um tempo, eles voltaram atrás e escravizaram de novo os servos (Jr 34:11,21). Deus diz: vocês proclamaram liberdade? Eu proclamo liberdade para a espada, a peste e a fome (Jr 34:17).'], src:'Gn 15:9-17; Êx 21:2; Dt 15:12-15; Jr 34; 37:5.'},
  recabitas:{tipo:'hist', t:'A ordem de Jonadabe', p:['Os recabitas eram descendentes de Jonadabe, filho de Recabe, que ajudou Jeú contra o culto a Baal (2Rs 10:15-23). Ele mandou que a família não bebesse vinho, não construísse casas nem plantasse, e morasse em tendas, vida simples e separada (Jr 35:6-7).','Fugindo dos babilônios, eles estavam em Jerusalém. Deus mandou Jeremias oferecer vinho a eles no templo, e eles recusaram, fiéis há cerca de 250 anos (Jr 35:2-11).'], src:'1Cr 2:55; 2Rs 10:15-23; Jr 35:1-11.'},
  contraste:{tipo:'teo', t:'Uma lição para Judá', p:['A cena era uma parábola viva: os recabitas obedeciam a um antepassado humano; Judá não obedecia ao próprio Deus, que falava todos os dias pelos profetas (Jr 35:12-16).','Por isso, Judá receberia o mal anunciado, e os recabitas receberiam uma promessa: nunca faltaria quem os representasse diante de Deus (Jr 35:17-19).'], src:'Ml 1:6; Jr 35:12-19; Hb 12:9.'}
 },
 endTitle:'Palavra quebrada e palavra guardada', endText:'Durante o cerco, o rei Zedequias fez uma aliança com o povo de libertar os escravos hebreus, e todos libertaram os seus servos. Mas depois mudaram de ideia e os escravizaram de novo. Deus disse: vocês quebraram a aliança que fizeram diante de mim; por isso eu proclamo liberdade para a espada, a peste e a fome. Em outro tempo, Deus mandou Jeremias levar os recabitas ao templo e oferecer-lhes taças de vinho. Eles disseram: não beberemos, porque Jonadabe, nosso antepassado, nos mandou nunca beber vinho, e obedecemos até hoje. Então Deus disse a Judá: os descendentes de Jonadabe obedeceram à ordem do pai deles; eu falei com vocês todos os dias, e vocês não me ouviram. E aos recabitas prometeu: sempre haverá um descendente de Jonadabe para me servir.',
 events:[['Liberdade aos servos','Jr 34:8'],['O povo volta atrás','Jr 34:11'],['Taças de vinho no templo','Jr 35:5'],['Não beberemos vinho','Jr 35:6'],['As palavras de Jonadabe guardadas','Jr 35:14'],['Nunca faltará varão','Jr 35:19']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Seja, porém, o vosso falar: Sim, sim; não, não.','Mt 5:37'],['Se o Filho vos libertar, verdadeiramente sereis livres.','Jo 8:36'],['Não nos sujeitaremos muito mais ao Pai dos espíritos, para vivermos?','Hb 12:9']]},
 promessa:{t:'Deus honra os que guardam fielmente a palavra', ref:'Jr 35:19'},
 versiculo:{v:'Nunca faltará varão a Jonadabe, filho de Recabe, que assista perante a minha face', ref:'Jr 35:19'},
 conversa:['O que o povo fez com os servos libertados? (Jr 34:11)','Por que os recabitas não beberam vinho? (Jr 35:6)','Qual era a lição para Judá? (Jr 35:14)'],
 read:'Leiam Jeremias 35:12-19 e Mateus 5:37. Perguntem: eu cumpro as promessas que faço a Deus e às pessoas?',
 estudo:{
  leitura:'Êxodo 21:2; Deuteronômio 15:12-15; 2 Reis 10:15-23; Jeremias 34–35; Mateus 5:33-37; João 8:31-36',
  interpretar:[
   {q:'Qual foi o pecado do povo em Jr 34?',
    ops:['Quebrar a promessa de libertar os servos','Recusar-se a lutar contra os babilônios','Comprar servos de outras nações vizinhas'],
    com:'Depois se arrependeram e fizeram voltar os servos que haviam despedido (Jr 34:11).', refs:'Jr 34:8-16'},
   {q:'Por que Deus usou os recabitas como exemplo?',
    com:'Porque eles obedeciam fielmente a um antepassado humano, enquanto Judá desobedecia a Deus, que falava todos os dias (Jr 35:12-16).', refs:'Jr 35:12-16'},
   {q:'O que Deus prometeu aos recabitas?',
    ops:['Que nunca lhes faltaria descendente para servir diante dele','Que ganhariam as terras e as vinhas dos que foram ao exílio','Que seriam os novos sacerdotes no templo de Jerusalém'],
    com:'Nunca faltará varão a Jonadabe... que assista perante a minha face (Jr 35:19).', refs:'Jr 35:18-19'}
  ],
  comparar:{t:'cumprir a palavra', passagens:[
    {ref:'Ec 5:4-5', t:'Quando a Deus fizeres algum voto, não tardes em cumpri-lo.'},
    {ref:'Jr 34:18', t:'Os homens que traspassaram o meu concerto.'},
    {ref:'Mt 5:37', t:'Seja, porém, o vosso falar: Sim, sim; não, não.'}],
   q:'O que essas passagens mostram?',
   com:'Deus leva a sério as promessas feitas diante dele.'},
  cristo:'Judá proclamou liberdade aos escravos e depois a revogou. Jesus proclamou liberdade aos cativos (Lc 4:18) e nunca volta atrás: se o Filho vos libertar, verdadeiramente sereis livres (Jo 8:36). E onde os homens quebram a palavra, ele é o "Sim" de todas as promessas de Deus (2Co 1:20).',
  aplicar:['Cumpra esta semana uma promessa que você vinha adiando.','Agradeça a Jesus pela liberdade que ele dá e nunca revoga.']
 }});

/* ===================== Jr 36 ===================== */
CAPS.push({...JUDA, id:'jr-23', title:'Jeremias 36: o rolo queimado', ref:'Jr 36',
 scenes:[
  {place:'Baruque escreve', ref:'Jr 36:1-10', bg:'templo', cue:'alianca', flags:{gente:[{...JER, x:160},{...BAR, x:230}]},
   hot:[{n:'rolo',x:300,y:240,label:'Um rolo de livro'}], beats:[
    {nar:'Toma o rolo de um livro e escreve nele todas as palavras que te tenho falado. Porventura, ouvirá a casa de Judá todo o mal que eu intento fazer-lhe, para que se convertam cada qual do seu mau caminho, e perdoarei a sua maldade.', ref:'Jr 36:2-3'},
    {game:'lacuna', w:'rolo', ops:['vaso','escudo']},
    {nar:'Então, chamou Jeremias a Baruque, e escreveu Baruque, da boca de Jeremias, todas as palavras do Senhor no rolo de um livro.', ref:'Jr 36:4'},
    {game:'texto', q:'Por que Deus mandou escrever as profecias?', ops:['Para que o povo talvez ouvisse, se arrependesse e fosse perdoado','Para guardar no palácio','Para vender'], ref:'Jr 36:3', tip:'O objetivo era o perdão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O braseiro do rei', ref:'Jr 36:11-26', bg:'palacio', cue:'luto', flags:{noite:true, gente:[{id:'jeoaquim',nm:'Jeoaquim',r:'laD',x:200}]},
   hot:[{n:'braseiro',x:300,y:240,label:'Três ou quatro colunas'}], beats:[
    {nar:'O rei estava assentado na casa de inverno, e diante dele estava um braseiro aceso. E sucedeu que, tendo Jeudi lido três ou quatro folhas, cortou-as com um canivete de escrivão e lançou-as no fogo, até que todo o rolo se consumiu.', ref:'Jr 36:22-23'},
    {game:'lacuna', w:'fogo', ops:['rio','cofre']},
    {nar:'E não temeram, nem rasgaram as suas vestes, nem o rei nem nenhum dos seus servos.', ref:'Jr 36:24'},
    {game:'texto', q:'O que o rei Jeoaquim fez com o rolo?', ops:['Cortou e queimou no braseiro','Leu e se arrependeu','Guardou no templo'], ref:'Jr 36:23', tip:'Sem temor algum.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Outro rolo', ref:'Jr 36:27-32', bg:'caverna', cue:'alianca', flags:{gente:[{...JER, x:160},{...BAR, x:230}]},
   hot:[{n:'outrorolo',x:300,y:240,label:'A Palavra não se queima'}], beats:[
    {nar:'Toma ainda outro rolo e escreve nele todas aquelas palavras que estavam no primeiro rolo, que queimou Jeoaquim. E ainda se lhes acrescentaram muitas palavras semelhantes.', ref:'Jr 36:28,32'},
    {game:'lacuna', w:'outro', ops:['nenhum','pequeno']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Toma o rolo de um livro e escreve','Baruque escreve da boca de Jeremias','Baruque lê o rolo no templo','O rei corta as folhas com o canivete','O rolo se consome no braseiro','Toma outro rolo e escreve de novo'], ref:'Jr 36', done:'O rei tentou destruir a Palavra de Deus queimando o rolo, mas Deus mandou escrever tudo de novo e ainda mais. A Palavra do Senhor não pode ser queimada.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Toma ainda outro rolo e escreve nele todas aquelas palavras que estavam no primeiro rolo', ref:'Jr 36:28'}
  ]}
 ],
 notes:{
  rolo:{tipo:'hist', t:'Um rolo de livro', p:['No quarto ano de Jeoaquim (605 a.C.), o ano em que Nabucodonosor venceu o Egito em Carquemis, Deus mandou Jeremias escrever todas as profecias desde o tempo de Josias (Jr 36:1-2).','Baruque, o escriba, escreveu o que Jeremias ditava (Jr 36:4). Como Jeremias estava impedido de ir ao templo, Baruque leu o rolo num dia de jejum, na sala de Gemarias, filho de Safã (Jr 36:5-10). É um dos relatos mais claros de como um livro da Bíblia foi escrito.'], src:'Jr 25:1; 36:1-10; 45:1; 2Pe 1:20-21.'},
  braseiro:{tipo:'hist', t:'Três ou quatro colunas', p:['Os príncipes ficaram com medo, esconderam Jeremias e Baruque e levaram o rolo ao rei (Jr 36:11-20). Era inverno, e o rei estava junto a um braseiro (Jr 36:22).','A cada três ou quatro colunas lidas, Jeoaquim cortava o pedaço com um canivete e jogava no fogo, até queimar tudo, sem rasgar as vestes nem temer (Jr 36:23-24). O contraste é com o seu pai Josias, que rasgou as vestes ao ouvir a lei (2Rs 22:11).'], src:'2Rs 22:11-13; Jr 36:11-26.'},
  outrorolo:{tipo:'teo', t:'A Palavra não se queima', p:['Deus escondeu Jeremias e Baruque (Jr 36:26) e mandou escrever outro rolo com todas as palavras do primeiro, e muitas outras foram acrescentadas (Jr 36:28,32).','Jeoaquim queimou papel, mas não a palavra. Ele morreu sem honra, e nenhum filho seu reinou de fato (Jr 36:30). Ao longo da história, muitos tentaram queimar a Bíblia, e ela permanece (Is 40:8).'], src:'Is 40:8; Jr 36:27-32; Mt 24:35; 1Pe 1:24-25.'}
 },
 endTitle:'O rolo queimado', endText:'No quarto ano do rei Jeoaquim, Deus mandou Jeremias escrever num rolo todas as palavras que lhe tinha falado, para que talvez o povo se arrependesse e fosse perdoado. Jeremias ditou, e o escriba Baruque escreveu tudo. Como Jeremias não podia ir ao templo, Baruque leu o rolo diante do povo num dia de jejum. Os príncipes ficaram com medo, esconderam Jeremias e Baruque e levaram o rolo ao rei. Era inverno, e o rei estava sentado junto a um braseiro aceso. Cada vez que liam três ou quatro colunas, o rei as cortava com um canivete e jogava no fogo, até queimar o rolo inteiro; e ninguém teve medo nem rasgou as roupas. Então Deus disse a Jeremias: pegue outro rolo e escreva tudo de novo. E muitas outras palavras foram acrescentadas.',
 events:[['Toma o rolo de um livro','Jr 36:2'],['Baruque escreve','Jr 36:4'],['Leitura no dia de jejum','Jr 36:9'],['O braseiro do rei','Jr 36:22'],['O rolo no fogo','Jr 36:23'],['Toma outro rolo','Jr 36:28']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O céu e a terra passarão, mas as minhas palavras não hão de passar.','Mt 24:35'],['A palavra de Deus não está presa.','2Tm 2:9'],['A palavra do Senhor permanece para sempre.','1Pe 1:25']]},
 promessa:{t:'A Palavra de Deus não pode ser destruída', ref:'Jr 36:28'},
 versiculo:{v:'Toma ainda outro rolo e escreve nele todas aquelas palavras que estavam no primeiro rolo', ref:'Jr 36:28'},
 conversa:['Quem escreveu o rolo? (Jr 36:4)','O que o rei fez com o rolo? (Jr 36:23)','O que Deus mandou fazer depois? (Jr 36:28)'],
 read:'Leiam Jeremias 36:20-28 e 2 Reis 22:11-13. Perguntem: como eu reajo quando a Palavra de Deus me confronta?',
 estudo:{
  leitura:'2 Reis 22:8-13; Jeremias 36; Isaías 40:6-8; Mateus 24:35; 2 Timóteo 2:8-9; 2 Pedro 1:19-21',
  interpretar:[
   {q:'Qual era o objetivo de escrever o rolo?',
    ops:['Que o povo se arrependesse e fosse perdoado','Que o rei tivesse uma cópia nova da lei','Que Baruque ficasse conhecido no palácio'],
    com:'Para que se convertam cada qual do seu mau caminho, e perdoarei a sua maldade (Jr 36:3).', refs:'Jr 36:2-3'},
   {q:'Qual é a diferença entre Jeoaquim e o seu pai Josias?',
    com:'Josias rasgou as vestes e se humilhou ao ouvir a lei; Jeoaquim cortou e queimou a Palavra sem temor (2Rs 22:11; Jr 36:24).', refs:'2Rs 22:11; Jr 36:22-24'},
   {q:'O que aconteceu depois que o rolo foi queimado?',
    ops:['Deus mandou escrever outro, com ainda mais palavras','Jeremias desistiu de escrever e passou a falar só em segredo','Deus disse que aquelas palavras já não valiam mais para Judá'],
    com:'Toma ainda outro rolo... e ainda se lhes acrescentaram muitas palavras semelhantes (Jr 36:28,32).', refs:'Jr 36:27-32'}
  ],
  comparar:{t:'a palavra que permanece', passagens:[
    {ref:'Is 40:8', t:'A palavra de nosso Deus subsiste eternamente.'},
    {ref:'Jr 36:28', t:'Toma ainda outro rolo e escreve nele todas aquelas palavras.'},
    {ref:'Mt 24:35', t:'As minhas palavras não hão de passar.'}],
   q:'O que essas passagens mostram?',
   com:'Nenhum poder humano consegue destruir a Palavra de Deus.'},
  cristo:'Jeoaquim queimou o rolo, mas a palavra de Deus foi escrita de novo. Jesus é a Palavra que se fez carne (Jo 1:14); os homens tentaram destruí-lo na cruz, mas ele ressuscitou. Ele disse: as minhas palavras não hão de passar (Mt 24:35). E Paulo, preso, escreveu: a palavra de Deus não está presa (2Tm 2:9).',
  aplicar:['Quando a Bíblia confrontar você, responda como Josias, não como Jeoaquim.','Agradeça pelas pessoas que, como Baruque, guardaram e copiaram a Palavra.']
 }});

/* ===================== Jr 37–38 ===================== */
CAPS.push({...JUDA, id:'jr-24', title:'Jeremias 37–38: Jeremias na cisterna; Ebede-Meleque', ref:'Jr 37–38',
 scenes:[
  {place:'Há alguma palavra do Senhor?', ref:'Jr 37', bg:'palacio', cue:'luto', flags:{gente:[{...ZED, x:170},{...JER, x:240}]},
   hot:[{n:'secreto',x:300,y:240,label:'Uma consulta em segredo'}], beats:[
    {nar:'E o rei Zedequias mandou trazê-lo e lhe perguntou em segredo na sua casa: Há alguma palavra do Senhor? E disse Jeremias: Há. E disse ainda: Na mão do rei de Babilônia serás entregue.', ref:'Jr 37:17'},
    {game:'lacuna', w:'segredo', ops:['festa','público']},
    {game:'texto', q:'O que Jeremias respondeu a Zedequias em segredo?', ops:['Que ele seria entregue ao rei da Babilônia','Que venceria a guerra','Que fugisse para o Egito'], ref:'Jr 37:17', tip:'A mesma mensagem de sempre.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Na cisterna de lama', ref:'Jr 38:1-6', bg:'caverna', cue:'luto', flags:{noite:true, gente:[{...JER, x:200, ex:'chora'}]},
   hot:[{n:'cisterna',x:300,y:240,label:'Atolado no lodo'}], beats:[
    {nar:'Os príncipes disseram ao rei: Morra este homem, visto que ele assim enfraquece as mãos dos homens de guerra. Então, tomaram Jeremias e o lançaram na cisterna de Malquias; e na cisterna não havia água, senão lama; e atolou-se Jeremias na lama.', ref:'Jr 38:4,6'},
    {game:'lacuna', w:'lama', ops:['água','areia']},
    {game:'texto', q:'O que havia na cisterna onde Jeremias foi jogado?', ops:['Lama, sem água','Água limpa','Ouro'], ref:'Jr 38:6', tip:'Para que morresse aos poucos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Trapos velhos e cordas', ref:'Jr 38:7-13', bg:'caverna', cue:'alianca', flags:{gente:[{id:'ebedemeleque',nm:'Ebede-Meleque',r:'laD',x:170},{...JER, x:240}]},
   hot:[{n:'ebede',x:300,y:240,label:'Um estrangeiro corajoso'}], beats:[
    {nar:'Ouvindo, pois, Ebede-Meleque, o etíope, eunuco que estava na casa do rei, que tinham posto Jeremias na cisterna, foi ao rei e disse: Ó rei, meu senhor, estes homens fizeram mal em tudo quanto fizeram a Jeremias.', ref:'Jr 38:7-9'},
    {game:'lacuna', w:'etíope', ops:['egípcio','babilônio']},
    {nar:'E Ebede-Meleque desceu trapos velhos e roupas rotas por cordas a Jeremias e disse: Põe agora esses trapos debaixo dos sovacos. E tiraram Jeremias com as cordas e o alçaram da cisterna.', ref:'Jr 38:11-13'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Zedequias pergunta em segredo','Serás entregue ao rei de Babilônia','Morra este homem','Jeremias atolado na lama da cisterna','Ebede-Meleque fala ao rei','Tirado com cordas e trapos'], ref:'Jr 37–38', done:'O rei fraco ouvia Jeremias em segredo, mas não obedecia. Os príncipes o jogaram na lama para morrer, e um estrangeiro etíope teve a coragem que faltava aos líderes de Judá.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Estes homens fizeram mal em tudo quanto fizeram a Jeremias', ref:'Jr 38:9'}
  ]}
 ],
 notes:{
  secreto:{tipo:'hist', t:'Uma consulta em segredo', p:['Quando o exército egípcio se aproximou, os babilônios suspenderam o cerco por um tempo. Jeremias tentou ir a Anatote e foi preso como desertor, espancado e posto num calabouço por muitos dias (Jr 37:5-16).','Zedequias o chamou em segredo e perguntou: há alguma palavra do Senhor? Jeremias respondeu: há, você será entregue ao rei da Babilônia (Jr 37:17). O rei mandou transferi-lo para o pátio da guarda, com um pão por dia (Jr 37:21).'], src:'Jr 37; 38:14-28; Pv 29:25.'},
  cisterna:{tipo:'hist', t:'Atolado no lodo', p:['Os príncipes acusaram Jeremias de desanimar os soldados ao dizer que quem se rendesse viveria (Jr 38:1-4). Zedequias, fraco, respondeu: ele está nas vossas mãos (Jr 38:5).','Jogaram Jeremias numa cisterna sem água, só lama, onde ele afundou (Jr 38:6). A cisterna seca lembra a de José (Gn 37:24) e o salmo: tirou-me de um lago horrível, de um charco de lodo (Sl 40:2).'], src:'Gn 37:23-24; Sl 40:1-2; 69:2; Jr 38:1-6; Lm 3:53-55.'},
  ebede:{tipo:'hist', t:'Um estrangeiro corajoso', p:['Ebede-Meleque ("servo do rei") era um eunuco etíope do palácio. Ele foi ao rei em público, na porta de Benjamim, e defendeu Jeremias (Jr 38:7-9).','Com trinta homens, desceu trapos velhos para Jeremias proteger as axilas das cordas e o puxou da lama (Jr 38:10-13). Deus prometeu salvar Ebede-Meleque na queda da cidade, porque ele confiou no Senhor (Jr 39:15-18).'], src:'Jr 38:7-13; 39:15-18; Is 56:3-5; At 8:27.'}
 },
 endTitle:'Da lama da cisterna', endText:'Durante o cerco, Jeremias foi preso, espancado e jogado num calabouço. O rei Zedequias o chamou em segredo e perguntou: há alguma palavra do Senhor? Jeremias respondeu: há; você será entregue ao rei da Babilônia. Depois, os príncipes disseram ao rei: este homem deve morrer, porque desanima os soldados. Zedequias respondeu: ele está nas mãos de vocês. Então eles desceram Jeremias com cordas numa cisterna sem água, só com lama, e ele afundou na lama. Ebede-Meleque, um etíope que servia no palácio, foi até o rei e disse: estes homens fizeram mal ao jogar Jeremias na cisterna; ele vai morrer de fome. O rei mandou tirá-lo. Ebede-Meleque desceu trapos velhos com cordas, Jeremias os pôs debaixo dos braços, e o puxaram da cisterna.',
 events:[['Jeremias preso como desertor','Jr 37:13'],['Há palavra do Senhor? Há','Jr 37:17'],['Morra este homem','Jr 38:4'],['Atolado na lama','Jr 38:6'],['Ebede-Meleque fala ao rei','Jr 38:9'],['Tirado com cordas','Jr 38:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Estive na prisão, e fostes ver-me.','Mt 25:36'],['Um homem etíope, eunuco... que viera a Jerusalém para adoração.','At 8:27'],['Lembrai-vos dos presos, como se estivésseis presos com eles.','Hb 13:3']]},
 promessa:{t:'Deus livra os que confiam nele', ref:'Jr 39:18'},
 versiculo:{v:'Estes homens fizeram mal em tudo quanto fizeram a Jeremias', ref:'Jr 38:9'},
 conversa:['O que Zedequias perguntou em segredo? (Jr 37:17)','Onde Jeremias foi jogado? (Jr 38:6)','Quem salvou Jeremias? (Jr 38:7-13)'],
 read:'Leiam Jeremias 38:6-13 e Hebreus 13:3. Perguntem: quem está "na lama" perto de mim, e como posso ser um Ebede-Meleque?',
 estudo:{
  leitura:'Gênesis 37:23-28; Salmo 40:1-3; Jeremias 37–38; 39:15-18; Atos 8:26-39; Hebreus 13:1-3',
  interpretar:[
   {q:'Qual era a fraqueza de Zedequias?',
    ops:['Ouvia Jeremias em segredo, mas tinha medo de obedecer','Desprezava Jeremias em público e se recusava a ouvi-lo','Era jovem demais e não entendia o que Jeremias falava'],
    com:'Perguntou em segredo na sua casa: Há alguma palavra do Senhor? (Jr 37:17); eis que ele está nas vossas mãos (Jr 38:5).', refs:'Jr 37:17; 38:5,19'},
   {q:'Por que os príncipes queriam matar Jeremias?',
    com:'Porque ele dizia que quem se rendesse aos babilônios viveria, e isso enfraquecia os soldados (Jr 38:2-4).', refs:'Jr 38:1-4'},
   {q:'O que é marcante na atitude de Ebede-Meleque?',
    ops:['Um estrangeiro teve coragem e compaixão que faltavam aos líderes','Um parente de Jeremias pagou aos guardas para que o soltassem do poço','Um soldado babilônio entrou na cidade e o levou para longe dali'],
    com:'Estes homens fizeram mal em tudo quanto fizeram a Jeremias (Jr 38:9).', refs:'Jr 38:7-13; 39:15-18'}
  ],
  comparar:{t:'tirado do lodo', passagens:[
    {ref:'Sl 40:2', t:'Tirou-me de um lago horrível, de um charco de lodo.'},
    {ref:'Jr 38:13', t:'Tiraram Jeremias com as cordas e o alçaram da cisterna.'},
    {ref:'Lm 3:55', t:'Invoquei o teu nome, Senhor, desde a mais profunda cova.'}],
   q:'O que essas passagens mostram?',
   com:'Deus ouve os que clamam do fundo do poço e os tira de lá.'},
  cristo:'Jeremias foi lançado numa cova para morrer por anunciar a palavra de Deus, e foi tirado vivo. Jesus foi condenado pelos líderes, morreu e foi posto num sepulcro, e Deus o tirou da morte na ressurreição (At 2:24). O etíope que salvou Jeremias lembra outro etíope que encontrou Jesus nas páginas de Isaías (At 8:35-38).',
  aplicar:['Ajude concretamente alguém que está em dificuldade, mesmo que pareça arriscado.','Fale a verdade com coragem, sem a covardia de Zedequias.']
 }});

/* ===================== Jr 39 ===================== */
CAPS.push({...JUDA, id:'jr-25', title:'Jeremias 39: a queda de Jerusalém, segundo Jeremias', ref:'Jr 39',
 scenes:[
  {place:'A brecha no muro', ref:'Jr 39:1-7', bg:'portas', cue:'luto', flags:{noite:true, gente:[{...ZED, x:200}]},
   hot:[{n:'queda',x:300,y:240,label:'O nono dia do quarto mês'}], beats:[
    {nar:'No ano undécimo de Zedequias, no quarto mês, aos nove do mês, fez-se uma brecha na cidade. Zedequias fugiu de noite, mas o exército dos caldeus o alcançou nas campinas de Jericó.', ref:'Jr 39:2,4-5'},
    {game:'lacuna', w:'brecha', ops:['festa','ponte']},
    {nar:'E o rei de Babilônia degolou os filhos de Zedequias à sua vista, e cegou os olhos de Zedequias, e o atou com cadeias de bronze, para o levar a Babilônia.', ref:'Jr 39:6-7'},
    {game:'texto', q:'O que aconteceu com Zedequias?', ops:['Foi capturado, cegado e levado à Babilônia','Escapou para o Egito','Virou governador'], ref:'Jr 39:5-7', tip:'Exatamente como Jeremias avisou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Jeremias libertado', ref:'Jr 39:8-14', bg:'prisao', cue:'alianca', flags:{gente:[{id:'nebuzaradao',nm:'Nebuzaradã',r:'laD',x:170},{...JER, x:240}]},
   hot:[{n:'libertado',x:300,y:240,label:'Cuida dele'}], beats:[
    {nar:'Mas Nabucodonosor deu ordem acerca de Jeremias, dizendo: Toma-o e põe sobre ele os teus olhos e não lhe faças mal algum. E mandaram tirar Jeremias do pátio da guarda e o entregaram a Gedalias.', ref:'Jr 39:11-12,14'},
    {game:'lacuna', w:'Gedalias', ops:['Pasur','Hananias']},
    {game:'texto', q:'Como Jeremias foi tratado depois da queda?', ops:['Foi libertado e protegido por ordem de Nabucodonosor','Foi morto','Foi levado acorrentado'], ref:'Jr 39:11-14', tip:'O inimigo cuidou do profeta.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Porque confiaste em mim', ref:'Jr 39:15-18', bg:'campina', cue:'alianca', flags:{gente:[{id:'ebedemeleque',nm:'Ebede-Meleque',r:'laD',x:200}]},
   hot:[{n:'ebede2',x:300,y:240,label:'A tua vida por despojo'}], beats:[
    {nar:'Vai e fala a Ebede-Meleque, o etíope: Mas naquele dia te livrarei, diz o Senhor, e não serás entregue na mão dos homens. Porque certamente te salvarei, porquanto confiaste em mim, diz o Senhor.', ref:'Jr 39:16-18'},
    {game:'lacuna', w:'confiaste', ops:['fugiste','lutaste']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Abre-se uma brecha no muro','Zedequias foge de noite','Alcançado nas campinas de Jericó','Os olhos de Zedequias cegados','Jeremias libertado e entregue a Gedalias','Ebede-Meleque salvo porque confiou'], ref:'Jr 39', done:'Jerusalém caiu exatamente como Jeremias anunciou por quarenta anos. O rei que não quis ouvir perdeu tudo; o profeta foi protegido, e o etíope que confiou em Deus foi salvo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Certamente te salvarei, porquanto confiaste em mim, diz o Senhor', ref:'Jr 39:18'}
  ]}
 ],
 notes:{
  queda:{tipo:'hist', t:'O nono dia do quarto mês', p:['Depois de cerca de 18 meses de cerco e fome, em julho de 586 a.C., os babilônios abriram uma brecha no muro (Jr 39:1-2; 52:4-7). Os príncipes babilônios se sentaram na porta do meio (Jr 39:3).','Zedequias fugiu de noite pelo caminho do jardim do rei, mas foi pego perto de Jericó e levado a Ribla. Viu os filhos serem mortos, teve os olhos furados e foi levado acorrentado (Jr 39:4-7). Ezequiel tinha dito que ele iria à Babilônia sem vê-la (Ez 12:13).'], src:'2Rs 25:1-7; Jr 38:17-23; 39:1-7; 52:4-11; Ez 12:13.'},
  libertado:{tipo:'hist', t:'Cuida dele', p:['Nebuzaradã, chefe da guarda, queimou o templo, o palácio e as casas, derrubou os muros e levou o povo ao exílio, deixando só os mais pobres com vinhas e campos (Jr 39:8-10).','Nabucodonosor mandou cuidar de Jeremias, que foi tirado do pátio da guarda e entregue a Gedalias, filho de Aicão, para ficar entre o povo (Jr 39:11-14). Aicão já o tinha protegido antes (Jr 26:24).'], src:'2Rs 25:8-12,22; Jr 26:24; 39:8-14; 40:1-6.'},
  ebede2:{tipo:'teo', t:'A tua vida por despojo', p:['Ainda no pátio da guarda, Jeremias recebeu uma palavra para Ebede-Meleque, o etíope que o tirou da cisterna (Jr 38:7-13): Deus o livraria no dia da queda (Jr 39:15-17).','O motivo: porque confiaste em mim (Jr 39:18). A salvação foi pela fé, não por ser israelita. Um estrangeiro foi salvo quando muitos do povo pereceram.'], src:'Jr 38:7-13; 39:15-18; Rm 10:11-13; Gl 3:7-9.'}
 },
 endTitle:'A cidade caiu', endText:'No nono ano de Zedequias, Nabucodonosor cercou Jerusalém com todo o seu exército. No décimo primeiro ano, no quarto mês, abriram uma brecha no muro, e os príncipes da Babilônia entraram. Zedequias e os seus soldados fugiram de noite, mas os babilônios os alcançaram nas campinas de Jericó. O rei da Babilônia matou os filhos de Zedequias diante dele, furou os seus olhos e o prendeu com correntes para levá-lo à Babilônia. Queimaram o palácio e as casas e derrubaram os muros. Mas Nabucodonosor mandou cuidar de Jeremias: tirem-no da prisão e não lhe façam mal. Ele foi entregue a Gedalias. E Deus mandou dizer a Ebede-Meleque, o etíope: no dia da queda eu o livrarei, porque você confiou em mim.',
 events:[['O cerco de Nabucodonosor','Jr 39:1'],['A brecha no muro','Jr 39:2'],['Zedequias foge de noite','Jr 39:4'],['Os olhos de Zedequias','Jr 39:7'],['Jeremias entregue a Gedalias','Jr 39:14'],['Porque confiaste em mim','Jr 39:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Todo aquele que nele crer não será confundido.','Rm 10:11'],['Os que são da fé são benditos com o crente Abraão.','Gl 3:9'],['Vendo a cidade, chorou sobre ela.','Lc 19:41']]},
 promessa:{t:'Deus salva quem confia nele', ref:'Jr 39:18'},
 versiculo:{v:'Certamente te salvarei, porquanto confiaste em mim, diz o Senhor', ref:'Jr 39:18'},
 conversa:['O que aconteceu com Zedequias? (Jr 39:5-7)','Como Jeremias foi tratado? (Jr 39:11-14)','Por que Ebede-Meleque foi salvo? (Jr 39:18)'],
 read:'Leiam Jeremias 39:1-18 e Lucas 19:41-44. Perguntem: o que acontece quando ignoramos a Palavra de Deus por muito tempo?',
 estudo:{
  leitura:'2 Reis 25:1-12; Jeremias 38:14-23; 39; Ezequiel 12:13; Lucas 19:41-44; Romanos 10:9-13',
  interpretar:[
   {q:'Como a queda de Jerusalém confirma Jeremias?',
    ops:['Aconteceu exatamente como ele anunciou por anos','Aconteceu de surpresa, sem que ninguém avisasse','Foi menor do que o profeta tinha anunciado'],
    com:'Na mão do rei de Babilônia serás entregue (Jr 37:17); e o atou com cadeias para o levar a Babilônia (Jr 39:7).', refs:'Jr 37:17; 38:17-18; 39:1-7'},
   {q:'O que a libertação de Jeremias mostra?',
    com:'Que Deus guardou o seu profeta, até pelas mãos do rei inimigo, como tinha prometido (Jr 1:19; 39:11-14).', refs:'Jr 1:19; 39:11-14'},
   {q:'Por que Ebede-Meleque foi salvo?',
    ops:['Porque confiou no Senhor','Porque era rico','Porque lutou com os soldados'],
    com:'Certamente te salvarei, porquanto confiaste em mim (Jr 39:18).', refs:'Jr 39:15-18'}
  ],
  comparar:{t:'Zedequias e Ebede-Meleque', passagens:[
    {ref:'Jr 38:19', t:'Zedequias disse: Receio-me dos judeus.'},
    {ref:'Jr 39:18', t:'Te salvarei, porquanto confiaste em mim.'},
    {ref:'Pv 29:25', t:'O receio do homem armará laços, mas o que confia no Senhor será posto em alto retiro.'}],
   q:'O que essas passagens mostram?',
   com:'O rei que temeu os homens caiu; o estrangeiro que confiou em Deus foi salvo.'},
  cristo:'Jerusalém caiu como Jeremias anunciou. Seis séculos depois, Jesus chorou sobre a cidade e anunciou que ela cairia de novo, porque não reconheceu o tempo da sua visitação (Lc 19:41-44), e isso aconteceu no ano 70. Mas, como Ebede-Meleque, todo aquele que confia nele é salvo (Rm 10:11-13).',
  aplicar:['Responda hoje ao que Deus tem falado com você, sem adiar.','Agradeça porque a salvação é para todo aquele que confia em Deus, de qualquer povo.']
 }});

})();
