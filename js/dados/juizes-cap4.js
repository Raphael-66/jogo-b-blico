/* Juízes capítulo por capítulo, lote 4: Jz 17 – 21. */
window.CAPS = window.CAPS || [];
(function(){
const MICA = {id:'mica', nm:'Mica', r:'laA'}, LEV = {id:'levita', nm:'O levita', r:'laE'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:120},{id:'povo',nm:'Israelita',r:'laA',x:200},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:270}];
const DAN = [{id:'danita',nm:'Danita',r:'laD',x:230},{id:'danita',nm:'Danita',r:'laB',x:290}];
const ERA = {era:'terra', eraName:'A terra e os juízes'};

/* ===================== Jz 17 ===================== */
CAPS.push({...ERA, id:'jz-19', title:'Juízes 17: Mica e o ídolo de prata, um sacerdote de aluguel', ref:'Jz 17',
 scenes:[
  {place:'A prata da mãe', ref:'Jz 17:1-5', bg:'tendas', cue:'sonho', flags:{gente:[{...MICA, x:150},{id:'maemica',nm:'Mãe de Mica',k:'old',r:'laC',x:230}]},
   hot:[{n:'prata',x:300,y:240,label:'Casa de deuses'}], beats:[
    {nar:'Havia um homem da montanha de Efraim cujo nome era Mica. Ele devolveu à mãe as mil e cem moedas de prata que lhe tinha tomado.', ref:'Jz 17:1-2'},
    {who:'A mãe de Mica', t:'Bendito do Senhor seja meu filho. Inteiramente tenho dedicado esta prata ao Senhor, para fazer uma imagem de escultura e uma de fundição.', ref:'Jz 17:2-3'},
    {game:'lacuna', w:'imagem', ops:['casa','oferta']},
    {nar:'E tinha esse homem, Mica, uma casa de deuses; e fez um éfode e terafins e consagrou um de seus filhos, para que lhe fosse por sacerdote.', ref:'Jz 17:5'},
    {game:'texto', q:'O que havia de errado em "dedicar ao Senhor" uma imagem?', ops:['Deus proibira fazer imagens para adorá-lo','A prata era pouca','Faltou ouro'], ref:'Êx 20:4; Jz 17:3', tip:'O segundo mandamento.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Cada qual fazia o que parecia reto', ref:'Jz 17:6', bg:'tendas', cue:'luto', flags:{gente:POVO},
   hot:[{n:'semrei',x:300,y:240,label:'Não havia rei'}], beats:[
    {nar:'Naqueles dias, não havia rei em Israel; cada qual fazia o que parecia reto aos seus olhos.', ref:'Jz 17:6'},
    {game:'lacuna', w:'olhos', ops:['pais','juízes']},
    {nar:'Era o que a lei avisara: não fareis conforme tudo o que hoje fazemos aqui, cada qual tudo o que bem parece aos seus olhos.', ref:'Dt 12:8'},
    {game:'texto', q:'Qual era o padrão de certo e errado naqueles dias?', ops:['O que parecia reto a cada um','A lei de Moisés','A palavra dos sacerdotes'], ref:'Jz 17:6', tip:'Cada um era a sua própria lei.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um levita por sacerdote', ref:'Jz 17:7-13', bg:'tendas', cue:'alianca', flags:{gente:[{...MICA, x:150},{...LEV, x:230}]},
   hot:[{n:'levita',x:300,y:240,label:'Dez peças por ano'}], beats:[
    {who:'Mica', t:'Fica comigo e sê-me por pai e sacerdote, e cada ano te darei dez peças de prata, e o vestuário, e o teu sustento.', ref:'Jz 17:10'},
    {game:'lacuna', w:'sacerdote', ops:['servo','juiz']},
    {who:'Mica', t:'Agora sei que o Senhor me fará bem, porquanto tenho um levita por sacerdote.', ref:'Jz 17:13'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Mica rouba a prata da mãe','Devolve a prata','A mãe faz imagens "ao Senhor"','Mica faz uma casa de deuses','Contrata um levita','"Agora o Senhor me fará bem"'], ref:'Jz 17', done:'Roubo, ídolo, religião comprada, e no fim a certeza de que Deus estava satisfeito.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Naqueles dias, não havia rei em Israel; cada qual fazia o que parecia reto aos seus olhos', ref:'Jz 17:6'}
  ]}
 ],
 notes:{
  prata:{tipo:'teo', t:'Casa de deuses', p:['Mica roubou da mãe, devolveu com medo da maldição, e a mãe "dedicou ao Senhor" a prata para fazer ídolos (Jz 17:2-3). Henry diz que a prata dessa mulher já era o seu deus antes de virar imagem esculpida ou fundida.','Ela usava o nome do Senhor, mas fazia o que Deus proibira (Êx 20:4-5; Dt 27:15). Mica montou um santuário particular, com éfode, terafins e o próprio filho como sacerdote, longe de Siló (Jz 17:5).'], src:'Êx 20:4-5; Dt 12:5-14; 27:15; Jz 17:1-5; Matthew Henry, Comentário sobre Juízes 17.'},
  semrei:{tipo:'teo', t:'Não havia rei', p:['A frase aparece quatro vezes no fim do livro (Jz 17:6; 18:1; 19:1; 21:25). Não é só falta de governo: o povo tinha rejeitado o Senhor como Rei e cada um virou a própria lei.','Os capítulos 17–21 não seguem a ordem do tempo: são um apêndice que mostra como Israel estava por dentro. O neto de Moisés e o neto de Arão aparecem nesses relatos (Jz 18:30; 20:28), então aconteceram cedo, logo depois de Josué.'], src:'Dt 12:8; Jz 8:23; 17:6; 18:30; 20:28; 21:25; Pv 14:12.'},
  levita:{tipo:'hist', t:'Dez peças por ano', p:['Um jovem levita de Belém de Judá vagava procurando onde ficar (Jz 17:7-9). Os levitas deviam ter cidades e viver das ofertas (Js 21), mas o sustento falhava quando o povo esquecia a lei.','Mica o contratou por dez peças de prata por ano, roupa e comida (Jz 17:10). E concluiu: agora o Senhor me fará bem (Jz 17:13). Era religião como amuleto: um sacerdote "oficial" para garantir a bênção.'], src:'Nm 18:21-24; Dt 18:6-8; Js 21; Jz 17:7-13.'}
 },
 endTitle:'O que parecia reto', endText:'Mica roubou a prata da mãe e a devolveu. A mãe "dedicou ao Senhor" a prata, mas para fazer ídolos. Mica montou uma casa de deuses com éfode e terafins e pôs um filho como sacerdote. Naqueles dias não havia rei, e cada um fazia o que achava certo. Depois Mica contratou um levita vagante por dez peças de prata por ano e disse: agora o Senhor me fará bem.',
 events:[['Mica devolve a prata','Jz 17:2'],['Imagens "ao Senhor"','Jz 17:3'],['A casa de deuses','Jz 17:5'],['Não havia rei em Israel','Jz 17:6'],['O levita contratado','Jz 17:10'],['Agora o Senhor me fará bem','Jz 17:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Há caminho que ao homem parece direito, mas o fim dele são os caminhos da morte.','Pv 14:12'],['Deus é Espírito, e importa que os que o adoram o adorem em espírito e em verdade.','Jo 4:24'],['Filhinhos, guardai-vos dos ídolos.','1Jo 5:21']]},
 promessa:{t:'Deus quer ser adorado como ele mesmo mandou', ref:'Jo 4:23-24'},
 versiculo:{v:'Naqueles dias, não havia rei em Israel; cada qual fazia o que parecia reto aos seus olhos', ref:'Jz 17:6'},
 conversa:['O que a mãe de Mica fez com a prata? (Jz 17:3-4)','Qual era o padrão naqueles dias? (Jz 17:6)','O que Mica achou que ganharia com o levita? (Jz 17:13)'],
 read:'Leiam Juízes 17 e João 4:23-24. Perguntem: estou adorando a Deus do meu jeito ou do jeito dele?',
 estudo:{
  leitura:'Êxodo 20:1-6; Deuteronômio 12:1-14; Juízes 17; Provérbios 14:12; João 4:19-24',
  interpretar:[
   {q:'Qual foi o erro da mãe de Mica?',
    ops:['Usar o nome do Senhor para fazer o que ele proibiu','Dar ao filho um dinheiro que era de outra pessoa','Esquecer de levar a sua oferta à casa do Senhor'],
    com:'Dedicou a prata "ao Senhor" para fazer imagens (Jz 17:3), contra o segundo mandamento (Êx 20:4).', refs:'Êx 20:4-5; Jz 17:3-4'},
   {q:'O que significa "cada qual fazia o que parecia reto aos seus olhos"?',
    com:'Que o povo deixou de ter Deus como Rei e a sua palavra como regra. Cada um decidia o que era certo (Jz 17:6; Dt 12:8).', refs:'Dt 12:8; Jz 17:6; 21:25'},
   {q:'Por que Mica achou que Deus o abençoaria?',
    ops:['Porque tinha um levita "oficial", como se a religião comprasse bênção','Porque era o homem mais rico de Efraim e ajudava os pobres da região','Porque tinha recebido um sonho em que Deus lhe prometia muitos filhos'],
    com:'Agora sei que o Senhor me fará bem, porquanto tenho um levita (Jz 17:13). Forma sem obediência.', refs:'Jz 17:13; Is 29:13'}
  ],
  comparar:{t:'aos próprios olhos', passagens:[
    {ref:'Jz 17:6', t:'Cada qual fazia o que parecia reto aos seus olhos.'},
    {ref:'Pv 3:7', t:'Não sejas sábio a teus próprios olhos; teme ao Senhor e aparta-te do mal.'},
    {ref:'Pv 14:12', t:'Há caminho que ao homem parece direito, mas o fim dele são os caminhos da morte.'}],
   q:'O que essas passagens mostram?',
   com:'Quando cada um é a própria regra, o caminho que parece certo leva à morte.'},
  cristo:'Mica comprou um sacerdote para garantir a bênção. Deus nos deu um Sumo Sacerdote que não se compra: Jesus, que se ofereceu a si mesmo (Hb 7:26-27). Ele é o Rei que faltava em Israel, e nele adoramos o Pai em espírito e em verdade, não do nosso jeito (Jo 4:23-24).',
  aplicar:['Há algo na sua vida espiritual que você faz "do seu jeito", contra o que Deus disse?','Agradeça a Cristo por ser o Sacerdote que você não pode comprar.']
 }});

/* ===================== Jz 18 ===================== */
CAPS.push({...ERA, id:'jz-20', title:'Juízes 18: Dã toma o levita e o ídolo', ref:'Jz 18',
 scenes:[
  {place:'Os espias de Dã', ref:'Jz 18:1-10', bg:'tendas', cue:'sonho', flags:{gente:[{...LEV, x:140},...DAN]},
   hot:[{n:'dan',x:300,y:240,label:'Uma gente quieta e confiada'}], beats:[
    {nar:'Naqueles dias, não havia rei em Israel; e a tribo dos danitas buscava para si herança. Cinco espias passaram pela casa de Mica e reconheceram a voz do levita.', ref:'Jz 18:1-3'},
    {who:'O levita', t:'Ide em paz; perante o Senhor está o vosso caminho, pelo qual andais.', ref:'Jz 18:6'},
    {game:'lacuna', w:'paz', ops:['guerra','pressa']},
    {nar:'Chegaram a Laís e viram que o povo estava seguro, quieto e confiado, longe dos sidônios e sem ninguém que o socorresse.', ref:'Jz 18:7'},
    {game:'texto', q:'Por que Dã ainda buscava herança?', ops:['Não tinha conseguido tomar a terra que recebera','Não recebeu terra nenhuma','Queria trocar de terra por gosto'], ref:'Js 19:47; Jz 1:34; 18:1', tip:'Os amorreus os apertaram nos montes.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Que é melhor?', ref:'Jz 18:11-26', bg:'tendas', cue:'luto', flags:{gente:[{...MICA, x:120},{...LEV, x:180},...DAN]},
   hot:[{n:'roubo',x:300,y:240,label:'Que mais me fica?'}], beats:[
    {who:'Os danitas', t:'Cala-te, e põe a mão na boca, e vem conosco, e sê-nos por pai e sacerdote. Que é melhor: ser sacerdote da casa de um só homem, ou ser sacerdote de uma tribo?', ref:'Jz 18:19'},
    {nar:'Então, alegrou-se o coração do sacerdote, e tomou o éfode, e os terafins, e a imagem de escultura, e entrou no meio do povo.', ref:'Jz 18:20'},
    {game:'lacuna', w:'alegrou-se', ops:['entristeceu-se','assustou-se']},
    {who:'Mica', t:'Os meus deuses, que eu fiz, me tomastes, juntamente com o sacerdote, e vos fostes; e que mais me fica?', ref:'Jz 18:24'},
    {game:'texto', q:'O que mostra a frase de Mica "os meus deuses, que eu fiz"?', ops:['Que deuses feitos por mãos não protegem nem a si mesmos','Que Mica era artista','Que Dã era fiel'], ref:'Jz 18:24', tip:'Um deus que pode ser roubado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Laís vira Dã', ref:'Jz 18:27-31', bg:'gibeom', cue:'luto', flags:{fumaca:true, gente:DAN},
   hot:[{n:'lais',x:300,y:240,label:'Jônatas, neto de Moisés'}], beats:[
    {nar:'Vieram a Laís, a um povo quieto e confiado, e os feriram a fio de espada, e queimaram a cidade. E chamaram o nome da cidade Dã. E levantaram para si a imagem de escultura.', ref:'Jz 18:27-30'},
    {nar:'E Jônatas, filho de Gérson, filho de Manassés, ele e seus filhos foram sacerdotes da tribo dos danitas, todos os dias que a casa de Deus esteve em Siló.', ref:'Jz 18:30-31'},
    {game:'lacuna', w:'Siló', ops:['Betel','Gaza']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Dã não tem herança','Cinco espias na casa de Mica','O levita diz: ide em paz','Laís, gente quieta e confiada','Os danitas levam o ídolo e o levita','Laís queimada vira Dã'], ref:'Jz 18', done:'Uma tribo inteira trocou a terra que Deus deu por uma mais fácil, e levou junto um ídolo roubado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Os meus deuses, que eu fiz, me tomastes... e que mais me fica?', ref:'Jz 18:24'}
  ]}
 ],
 notes:{
  dan:{tipo:'hist', t:'Uma gente quieta e confiada', p:['Dã recebeu terra perto da costa, mas os amorreus a apertaram nos montes (Js 19:40-48; Jz 1:34). Em vez de lutar com fé, foram procurar um lugar mais fácil, no extremo norte.','O levita deu uma bênção genérica sem consultar o Senhor de verdade (Jz 18:5-6). Laís (Tel Dã) ficava junto às fontes do Jordão; ali foram achados restos da cidade antiga e, séculos depois, o santuário de Jeroboão.'], src:'Js 19:40-48; Jz 1:34; 18:1-10; 1Rs 12:28-30.'},
  roubo:{tipo:'teo', t:'Que mais me fica?', p:['Os danitas roubaram o ídolo e ofereceram ao levita uma promoção: sacerdote de uma tribo, não de um só homem. Ele se alegrou (Jz 18:19-20). Henry nota que os danitas resolveram levar os deuses de Mica.','Mica correu atrás: levastes os meus deuses, que eu fiz; que mais me fica? (Jz 18:24). Henry pergunta como imaginaram que esses deuses os protegeriam, se não puderam se guardar de ser roubados.'], src:'Sl 115:4-8; Is 44:9-20; Jz 18:11-26; Matthew Henry, Comentário sobre Juízes 18.'},
  lais:{tipo:'teo', t:'Jônatas, neto de Moisés', p:['O levita tinha nome: Jônatas, filho de Gérson, filho de Moisés (Jz 18:30). Os escribas judeus, por vergonha, acrescentaram uma letra para ler "Manassés", e a ARC segue essa forma. Em duas gerações, a família de Moisés servia a um ídolo.','O culto de Dã durou "todos os dias que a casa de Deus esteve em Siló" (Jz 18:31): dois santuários, um verdadeiro e um falso. Dã seria depois um dos lugares do bezerro de ouro de Jeroboão (1Rs 12:29).'], src:'Êx 2:22; Jz 18:27-31; 1Rs 12:28-30; Ap 7:4-8.'}
 },
 endTitle:'Que mais me fica?', endText:'Sem rei, a tribo de Dã procurava terra mais fácil do que a que Deus lhe dera. Os espias passaram pela casa de Mica, receberam uma bênção vaga do levita e acharam Laís, uma cidade quieta e confiada. Depois seiscentos danitas voltaram, roubaram o ídolo de Mica e levaram o levita, que se alegrou com a promoção. Mica gritou: levastes os meus deuses; que mais me fica? Dã queimou Laís e montou ali um culto com o ídolo roubado.',
 events:[['Dã busca herança','Jz 18:1'],['Ide em paz','Jz 18:6'],['Laís, quieta e confiada','Jz 18:7'],['Os danitas levam o ídolo','Jz 18:17'],['Que mais me fica?','Jz 18:24'],['Laís vira Dã','Jz 18:29']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não ajunteis tesouros na terra, onde a traça e a ferrugem tudo consomem, e onde os ladrões minam e roubam.','Mt 6:19'],['Porque o amor do dinheiro é a raiz de toda espécie de males.','1Tm 6:10'],['Filhinhos, guardai-vos dos ídolos.','1Jo 5:21']]},
 promessa:{t:'O Senhor é a herança que ninguém rouba', ref:'Sl 16:5; Mt 6:20'},
 versiculo:{v:'Os meus deuses, que eu fiz, me tomastes... e que mais me fica?', ref:'Jz 18:24'},
 conversa:['O que Dã procurava? (Jz 18:1)','Por que o levita aceitou ir com Dã? (Jz 18:19-20)','O que Mica perdeu? (Jz 18:24)'],
 read:'Leiam Juízes 18:14-26 e Mateus 6:19-21. Perguntem: se me tirassem tal coisa, eu diria "que mais me fica?"',
 estudo:{
  leitura:'Josué 19:40-48; Juízes 18; Salmo 115:1-8; Isaías 44:9-20; Mateus 6:19-21',
  interpretar:[
   {q:'Por que Dã foi buscar outra terra?',
    ops:['Porque não confiou em Deus para tomar a terra que recebeu','Porque a sua terra foi inundada pelas águas do mar','Porque Josué se esqueceu de dar a Dã a sua herança'],
    com:'Os amorreus apertaram Dã nos montes (Jz 1:34). Em vez de lutar com fé, buscaram um alvo fácil (Jz 18:1,7).', refs:'Js 19:47; Jz 1:34; 18:1,7'},
   {q:'O que move o levita neste capítulo?',
    com:'Interesse: aceitou dez peças de Mica e depois uma tribo inteira dos danitas, e se alegrou (Jz 17:10; 18:19-20). Ministério virou carreira.', refs:'Jz 17:10; 18:19-20; 1Pe 5:2'},
   {q:'O que a perda de Mica ensina sobre ídolos?',
    ops:['Que um ídolo não protege nem a si mesmo','Que um ídolo protege só a casa do dono','Que um ídolo vale pelo seu preço em prata'],
    com:'Os meus deuses, que eu fiz, me tomastes (Jz 18:24). Têm boca e não falam (Sl 115:5).', refs:'Jz 18:24; Sl 115:4-8'}
  ],
  comparar:{t:'deuses que se roubam', passagens:[
    {ref:'Gn 31:30', t:'Por que furtaste os meus deuses?'},
    {ref:'Jz 18:24', t:'Os meus deuses, que eu fiz, me tomastes.'},
    {ref:'Is 46:7', t:'Sobre os ombros o tomam... e clamam a ele, e resposta nenhuma dá.'}],
   q:'O que essas passagens mostram?',
   com:'Labão e Mica perderam deuses que tinham de ser carregados; o Deus vivo é quem nos carrega.'},
  cristo:'Mica perdeu os seus deuses e ficou sem nada. Quem tem Cristo tem uma herança que nem a traça nem o ladrão tiram (Mt 6:20; 1Pe 1:4). E, ao contrário do levita que vendeu o ministério, Jesus é o Bom Pastor que não foge nem se aluga, mas dá a vida pelas ovelhas (Jo 10:11-13).',
  aplicar:['Identifique algo que, se lhe fosse tirado, faria você dizer "que mais me fica?"','Ore pelos pastores da sua igreja, para que sirvam por amor e não por interesse.']
 }});

/* ===================== Jz 19 ===================== */
CAPS.push({...ERA, id:'jz-21', title:'Juízes 19: o levita e a concubina em Gibeá', ref:'Jz 19',
 scenes:[
  {place:'De Belém a Gibeá', ref:'Jz 19:1-15', bg:'estrada', cue:'sonho', flags:{gente:[{...LEV, x:150},{id:'concubina',nm:'A concubina',k:'woman',r:'laC',x:220}]},
   hot:[{n:'gibea',x:300,y:240,label:'Não numa cidade de estranhos'}], beats:[
    {nar:'Naqueles dias, em que não havia rei em Israel, um levita da montanha de Efraim foi a Belém de Judá buscar a sua concubina. Na volta, ao passar por Jebus, o moço quis pousar ali.', ref:'Jz 19:1-11'},
    {who:'O levita', t:'Não nos retiraremos a nenhuma cidade estranha, que não seja dos filhos de Israel; mas passaremos até Gibeá.', ref:'Jz 19:12'},
    {game:'lacuna', w:'Gibeá', ops:['Jericó','Gaza']},
    {nar:'E entraram em Gibeá de Benjamim e assentaram-se na praça da cidade, porque não houve quem os recolhesse em casa para pousarem.', ref:'Jz 19:15'},
    {game:'texto', q:'Por que o levita evitou Jebus?', ops:['Era cidade de estrangeiros, e ele achou que estaria seguro entre israelitas','Estava fechada','Era longe demais'], ref:'Jz 19:12', tip:'A ironia: o perigo estava em Israel.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A noite em Gibeá', ref:'Jz 19:16-28', bg:'luto', cue:'luto', flags:{gente:[{id:'velho',nm:'O velho de Gibeá',k:'old',r:'laD',x:200}]},
   hot:[{n:'noite',x:300,y:240,label:'Como em Sodoma'}], beats:[
    {nar:'Um velho, também da montanha de Efraim, os recolheu em sua casa. Mas os homens da cidade, filhos de Belial, cercaram a casa. O levita entregou a sua concubina; e eles abusaram dela toda a noite até pela manhã.', kid:'Um velho os recolheu em sua casa. Mas os homens da cidade, filhos de Belial, cercaram a casa e fizeram um mal terrível à mulher do levita durante a noite.', ref:'Jz 19:16-25'},
    {nar:'E, ao romper da manhã, veio a mulher e caiu à porta da casa daquele homem, e ficou ali até que se fez claro. Ela tinha as mãos sobre o limiar; mas ninguém respondeu.', ref:'Jz 19:26-28'},
    {game:'lacuna', w:'porta', ops:['praça','estrada']},
    {game:'texto', q:'Com que outra cidade este relato se parece?', ops:['Sodoma, em Gênesis 19','Jericó','Nínive'], ref:'Gn 19:4-8; Jz 19:22-24', tip:'As mesmas palavras, agora em Israel.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Considerai isso', ref:'Jz 19:29-30', bg:'luto', cue:'luto', flags:{gente:POVO},
   hot:[{n:'considerai',x:300,y:240,label:'Doze pedaços'}], beats:[
    {nar:'Chegando à sua casa, o levita dividiu o corpo dela em doze pedaços e os enviou por todos os termos de Israel. E todo aquele que o via dizia:', kid:'Chegando em casa, o levita enviou um sinal terrível a todas as doze tribos de Israel, para que vissem o que tinha acontecido. E todo aquele que o via dizia:', ref:'Jz 19:29-30'},
    {who:'O povo', t:'Nunca tal se fez, nem se viu, desde o dia em que os filhos de Israel subiram da terra do Egito até ao dia de hoje; considerai isso, aconselhai-vos e falai.', ref:'Jz 19:30'},
    {game:'lacuna', w:'considerai', ops:['esquecei','calai']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Não havia rei em Israel','O levita evita Jebus','Ninguém os recebe na praça de Gibeá','Um velho os recolhe','A noite de violência','Nunca tal se fez'], ref:'Jz 19', done:'A pior cidade não era a de estrangeiros: era uma de Israel. O povo de Deus tinha virado Sodoma.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Considerai isso, aconselhai-vos e falai', ref:'Jz 19:30'}
  ]}
 ],
 notes:{
  gibea:{tipo:'hist', t:'Não numa cidade de estranhos', p:['O levita evitou Jebus (Jerusalém), ainda cananeia, para dormir entre israelitas em Gibeá de Benjamim, a cidade de onde depois viria o rei Saul (1Sm 10:26).','Ninguém os recebeu na praça (Jz 19:15). A hospitalidade era dever sagrado (Gn 18:1-8; Lv 19:33-34); quem os acolheu foi um estrangeiro de Efraim que morava ali (Jz 19:16).'], src:'Gn 18:1-8; Lv 19:33-34; Jz 19:1-15; 1Sm 10:26; Hb 13:2.'},
  noite:{tipo:'teo', t:'Como em Sodoma', p:['As palavras repetem Gênesis 19 quase iguais: os homens cercam a casa, exigem o hóspede, o dono oferece mulheres (Gn 19:4-8; Jz 19:22-24). Mas em Sodoma os anjos protegeram; em Gibeá ninguém protegeu a mulher.','O texto não esconde a covardia do levita nem a maldade da cidade. Henry diz que o Senhor justo permite que pecadores executem justa vingança uns sobre os outros, e pergunta: se esta cena é horrível, o que serão as revelações do dia do juízo?'], src:'Gn 19:1-11; Jz 19:16-28; Os 9:9; 10:9; Matthew Henry, Comentário sobre Juízes 19.'},
  considerai:{tipo:'teo', t:'Doze pedaços', p:['O levita mandou um sinal chocante às doze tribos, e todos concordaram: nada assim tinha acontecido desde o Egito (Jz 19:29-30). Saul usaria um gesto parecido para convocar Israel (1Sm 11:7).','"Considerai isso, aconselhai-vos e falai": a Escritura registra a escuridão para que o leitor sinta o peso do pecado e o tamanho da necessidade de um Rei justo. Séculos depois, Oseias ainda lembrava "os dias de Gibeá" (Os 9:9).'], src:'Jz 19:29-30; 1Sm 11:7; Os 9:9; 10:9.'}
 },
 endTitle:'Os dias de Gibeá', endText:'Naqueles dias sem rei, um levita voltava de Belém com a sua concubina. Para não dormir numa cidade de estrangeiros, foi até Gibeá, em Benjamim. Ninguém os recebeu, até que um velho os acolheu. De noite, os homens da cidade cercaram a casa, como em Sodoma, e fizeram um mal terrível à mulher, que morreu à porta. O levita enviou um sinal às doze tribos, e todos disseram: nunca tal se fez desde o Egito; considerai isso.',
 events:[['Não havia rei','Jz 19:1'],['Longe de Jebus','Jz 19:12'],['Ninguém os recebe','Jz 19:15'],['O velho os recolhe','Jz 19:20'],['A noite em Gibeá','Jz 19:22'],['Nunca tal se fez','Jz 19:30']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não vos esqueçais da hospitalidade.','Hb 13:2'],['Maridos, amai a vossa mulher, como também Cristo amou a igreja e a si mesmo se entregou por ela.','Ef 5:25'],['Porque todos pecaram e destituídos estão da glória de Deus.','Rm 3:23']]},
 promessa:{t:'Deus vê a injustiça e não se cala', ref:'Jz 20:35; Sl 10:14'},
 versiculo:{v:'Considerai isso, aconselhai-vos e falai', ref:'Jz 19:30'},
 conversa:['Por que o levita não ficou em Jebus? (Jz 19:12)','Quem os recolheu em Gibeá? (Jz 19:16)','O que o povo disse ao ver o sinal? (Jz 19:30)'],
 read:'Leiam Juízes 19:1,15-20,30 e Efésios 5:25. Perguntem: como protejo e acolho quem está perto de mim?',
 estudo:{
  leitura:'Gênesis 19:1-11; Juízes 19; Oseias 9:9; Efésios 5:25-29; Hebreus 13:1-3',
  interpretar:[
   {q:'Qual é a grande ironia do capítulo?',
    ops:['O levita fugiu dos estrangeiros e encontrou a maldade em Israel','O levita saiu para buscar paz e acabou virando rei em Gibeá','Os estrangeiros de Jebus é que o acolheram com festa e pão'],
    com:'Não numa cidade estranha, mas em Gibeá (Jz 19:12). Israel tinha ficado igual a Sodoma.', refs:'Jz 19:12-15,22'},
   {q:'Por que a Bíblia conta uma história tão escura?',
    com:'Para mostrar até onde vai um povo quando cada um faz o que parece reto aos seus olhos (Jz 19:1; 21:25), e para que o leitor "considere" e não trate o pecado com leveza (Jz 19:30).', refs:'Jz 19:1,30; 21:25; Rm 15:4'},
   {q:'Como o levita falhou?',
    ops:['Entregou a mulher para se proteger, em vez de protegê-la','Não quis voltar para casa, mesmo com o sogro insistindo muito','Escolheu dormir na praça, em vez de pagar uma boa hospedaria'],
    com:'Ele a entregou e depois dormiu (Jz 19:25-27). O oposto de Cristo, que se entregou pela sua esposa (Ef 5:25).', refs:'Jz 19:25-28; Ef 5:25'}
  ],
  comparar:{t:'Sodoma e Gibeá', passagens:[
    {ref:'Gn 19:4', t:'Cercaram a casa, os varões daquela cidade, os varões de Sodoma.'},
    {ref:'Jz 19:22', t:'Os homens daquela cidade, filhos de Belial, cercaram a casa.'},
    {ref:'Os 9:9', t:'Mui profundamente se corromperam, como nos dias de Gibeá.'}],
   q:'O que essas passagens mostram?',
   com:'O povo de Deus, sem Deus como Rei, pode ficar igual ao mundo que Deus julgou.'},
  cristo:'Em Gibeá, o homem entregou a mulher para salvar a si mesmo. Cristo fez o contrário: o Noivo se entregou para salvar a noiva (Ef 5:25). A escuridão de Juízes clama por um Rei justo, e esse Rei veio, não para ser servido, mas para servir e dar a vida (Mc 10:45).',
  aplicar:['Há alguém sob o seu cuidado que precisa da sua proteção e não da sua conveniência?','Pratique a hospitalidade esta semana com alguém que está "na praça".']
 }});

/* ===================== Jz 20 ===================== */
CAPS.push({...ERA, id:'jz-22', title:'Juízes 20: Israel contra Benjamim', ref:'Jz 20',
 scenes:[
  {place:'Como um só homem em Mispa', ref:'Jz 20:1-17', bg:'mispe', cue:'luto', flags:{gente:POVO},
   hot:[{n:'mispa',x:300,y:240,label:'Tirai o mal de Israel'}], beats:[
    {nar:'Então, saíram todos os filhos de Israel, e a congregação se ajuntou, como se fora um só homem, desde Dã até Berseba, ao Senhor, em Mispa.', ref:'Jz 20:1'},
    {game:'lacuna', w:'Mispa', ops:['Gaza','Hebrom']},
    {who:'Os filhos de Israel', t:'Dai-nos, pois, agora aqueles homens, filhos de Belial, que estão em Gibeá, para que os matemos e tiremos o mal de Israel.', ref:'Jz 20:13'},
    {nar:'Porém os filhos de Benjamim não quiseram ouvir a voz de seus irmãos; antes, se ajuntaram para sair a pelejar. Entre eles havia setecentos canhotos, que atiravam com a funda uma pedra num cabelo e não erravam.', ref:'Jz 20:13-16'},
    {game:'texto', q:'Qual foi o erro de Benjamim?', ops:['Proteger os culpados em vez de entregá-los','Não ter soldados','Fugir para o Egito'], ref:'Jz 20:13', tip:'Escolheram a tribo acima da justiça.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Choro em Betel', ref:'Jz 20:18-28', bg:'betel', cue:'luto', flags:{gente:[{id:'fineias',nm:'Fineias',r:'laA',x:160},...POVO.slice(0,2).map((h,i) => ({...h, x:230 + i*50}))]},
   hot:[{n:'betel',x:300,y:240,label:'Duas derrotas'}], beats:[
    {nar:'Israel perdeu duas batalhas, vinte e dois mil e dezoito mil homens. Então, todo o povo subiu a Betel, e chorou, e jejuou aquele dia até à tarde, e ofereceu holocaustos perante o Senhor.', ref:'Jz 20:21-26'},
    {who:'Fineias', t:'Tornarei ainda a sair a pelejar contra os filhos de Benjamim, meu irmão, ou pararei?', ref:'Jz 20:28'},
    {who:'O Senhor', t:'Subi, que amanhã eu vo-lo entregarei na vossa mão.', ref:'Jz 20:28'},
    {game:'lacuna', w:'Subi', ops:['Parai','Fugi']},
    {game:'texto', q:'O que mudou entre a segunda e a terceira batalha?', ops:['O povo chorou, jejuou e buscou o Senhor de verdade','Arranjaram mais soldados','Benjamim se rendeu'], ref:'Jz 20:26-28', tip:'"Meu irmão": a dor de lutar contra a própria família.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A penha de Rimom', ref:'Jz 20:29-48', bg:'deserto', cue:'luto', flags:{gente:[{id:'benjamita',nm:'Benjamita',r:'laD',x:200}]},
   hot:[{n:'rimom',x:300,y:240,label:'Seiscentos restaram'}], beats:[
    {nar:'E feriu o Senhor a Benjamim diante de Israel. Seiscentos homens fugiram ao deserto, à penha de Rimom, e ficaram ali quatro meses.', ref:'Jz 20:35,47'},
    {game:'lacuna', w:'Seiscentos', ops:['Mil','Doze']},
    {game:'ordem', prompt:'Ponha a guerra em ordem.', items:['Israel se ajunta em Mispa','Benjamim se recusa a entregar os culpados','Primeira derrota de Israel','Segunda derrota','Choro e jejum em Betel','O Senhor fere Benjamim'], ref:'Jz 20', done:'A justiça precisava ser feita, mas custou uma tribo quase inteira. Ninguém saiu vencedor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Subi, que amanhã eu vo-lo entregarei na vossa mão', ref:'Jz 20:28'}
  ]}
 ],
 notes:{
  mispa:{tipo:'hist', t:'Tirai o mal de Israel', p:['Pela única vez no livro, todas as tribos agiram juntas, "como um só homem" (Jz 20:1,8,11). Mas não foi contra Canaã: foi contra uma tribo irmã.','A lei mandava tirar o mal do meio do povo (Dt 13:5; 17:7). Benjamim escolheu proteger os culpados de Gibeá por lealdade tribal (Jz 20:13). Seus setecentos canhotos com fundas eram famosos (Jz 20:16; compare Eúde, Jz 3:15).'], src:'Dt 13:12-18; 17:7; Jz 3:15; 20:1-17; 1Cr 12:2.'},
  betel:{tipo:'teo', t:'Duas derrotas', p:['Israel perguntou quem subiria primeiro, mas não se Deveria subir (Jz 20:18). Perdeu duas vezes. Só depois chorou, jejuou e ofereceu sacrifícios em Betel, onde estava a arca (Jz 20:26-27).','O sumo sacerdote era Fineias, neto de Arão (Jz 20:28): sinal de que tudo isso aconteceu logo depois de Josué. Ele perguntou: contra Benjamim, "meu irmão"? Henry diz que a ruína eterna das almas será pior e mais terrível que a destruição de uma tribo.'], src:'Nm 25:7-13; Jz 20:18-28; Matthew Henry, Comentário sobre Juízes 20.'},
  rimom:{tipo:'teo', t:'Seiscentos restaram', p:['Na terceira batalha, uma emboscada como a de Ai deu a vitória (Jz 20:29-36; Js 8). O texto insiste: o Senhor feriu a Benjamim (Jz 20:35). Morreram vinte e cinco mil benjamitas, e as cidades foram queimadas.','Só seiscentos homens escaparam para a penha de Rimom (Jz 20:47). Uma das doze tribos ficou à beira de desaparecer; dela viriam, mais tarde, o rei Saul e o apóstolo Paulo (1Sm 9:1-2; Fp 3:5).'], src:'Js 8; Jz 20:29-48; 1Sm 9:1-2; Rm 11:1; Fp 3:5.'}
 },
 endTitle:'Contra o próprio irmão', endText:'Todo Israel se ajuntou em Mispa como um só homem e pediu que Benjamim entregasse os culpados de Gibeá. Benjamim se recusou e saiu para a guerra. Israel perdeu duas batalhas e só então chorou, jejuou e buscou o Senhor em Betel, onde Fineias perguntou: devemos lutar contra Benjamim, meu irmão? O Senhor disse: subi. Benjamim foi quase destruído; restaram seiscentos homens na penha de Rimom.',
 events:[['Todo Israel em Mispa','Jz 20:1'],['Tirai o mal de Israel','Jz 20:13'],['Benjamim não quer ouvir','Jz 20:13'],['Duas derrotas','Jz 20:21,25'],['Choro e jejum em Betel','Jz 20:26'],['Seiscentos na penha de Rimom','Jz 20:47']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Tirai, pois, dentre vós a esse iníquo.','1Co 5:13'],['Se vos mordeis e devorais uns aos outros, vede não vos consumais.','Gl 5:15'],['Porque também eu sou israelita, da descendência de Abraão, da tribo de Benjamim.','Rm 11:1']]},
 promessa:{t:'Deus responde ao povo que se humilha e o busca', ref:'Jz 20:26-28'},
 versiculo:{v:'Subi, que amanhã eu vo-lo entregarei na vossa mão', ref:'Jz 20:28'},
 conversa:['Onde Israel se ajuntou? (Jz 20:1)','O que Benjamim recusou fazer? (Jz 20:13)','Quantos benjamitas sobraram? (Jz 20:47)'],
 read:'Leiam Juízes 20:12-13,26-28 e 1 Coríntios 5:11-13. Perguntem: eu já protegi um erro só porque era "dos meus"?',
 estudo:{
  leitura:'Deuteronômio 13:12-18; Juízes 20; 1 Coríntios 5:9-13; Gálatas 6:1-2; Romanos 11:1-5',
  interpretar:[
   {q:'Qual foi o pecado de Benjamim, além do crime de Gibeá?',
    ops:['Pôr a lealdade à tribo acima da justiça de Deus','Recusar-se a pagar o tributo às outras tribos','Fugir da batalha antes de o combate começar'],
    com:'Os filhos de Benjamim não quiseram ouvir a voz de seus irmãos (Jz 20:13).', refs:'Dt 17:7; Jz 20:12-14'},
   {q:'Por que Israel perdeu duas vezes, se estava do lado certo?',
    com:'Porque foi à guerra confiando na própria justiça. Só depois de chorar, jejuar e oferecer sacrifícios recebeu a promessa (Jz 20:26-28). Estar certo não dispensa humildade.', refs:'Jz 20:18-28'},
   {q:'Qual é o tom do fim do capítulo?',
    ops:['Tristeza: a vitória custou uma tribo irmã','Alegria: a tribo de Benjamim pediu perdão','Alívio: ninguém morreu no combate'],
    com:'Fineias chama Benjamim de "meu irmão" (Jz 20:28), e o capítulo seguinte começa em lamento (Jz 21:2-3).', refs:'Jz 20:28; 21:2-3'}
  ],
  comparar:{t:'tirar o mal', passagens:[
    {ref:'Jz 20:13', t:'Para que os matemos e tiremos o mal de Israel.'},
    {ref:'1Co 5:13', t:'Tirai, pois, dentre vós a esse iníquo.'},
    {ref:'Gl 6:1', t:'Encaminhai o tal com espírito de mansidão, olhando por ti mesmo.'}],
   q:'O que essas passagens mostram?',
   com:'O povo de Deus deve tratar o pecado a sério, mas com humildade e mansidão.'},
  cristo:'Israel teve de tirar o mal com espada, e quase perdeu uma tribo inteira. Em Cristo, o mal foi tratado na cruz: ele levou o juízo sobre si, para que os pecadores não fossem destruídos (1Pe 2:24). E da tribo de Benjamim, quase extinta, Deus tirou Paulo, o apóstolo da graça (Rm 11:1-5).',
  aplicar:['Há algum pecado que você protege por lealdade a alguém?','Antes de corrigir alguém, ore e jejue como Israel em Betel.']
 }});

/* ===================== Jz 21 ===================== */
CAPS.push({...ERA, id:'jz-23', title:'Juízes 21: mulheres para Benjamim; cada um fazia o que parecia reto', ref:'Jz 21',
 scenes:[
  {place:'Falta uma tribo', ref:'Jz 21:1-7', bg:'betel', cue:'luto', flags:{gente:POVO},
   hot:[{n:'juramento',x:300,y:240,label:'Um juramento precipitado'}], beats:[
    {nar:'Os homens de Israel tinham jurado em Mispa: nenhum de nós dará a sua filha aos benjamitas por mulher. E veio o povo a Betel, e chorou.', ref:'Jz 21:1-2'},
    {who:'Os filhos de Israel', t:'Ah! Senhor, Deus de Israel, por que sucedeu isto em Israel, que hoje falte em Israel uma tribo?', ref:'Jz 21:3'},
    {game:'lacuna', w:'tribo', ops:['cidade','arca']},
    {game:'texto', q:'Que problema Israel criou para si?', ops:['Jurou não dar filhas a Benjamim, e a tribo ia desaparecer','Perdeu a arca','Ficou sem rei'], ref:'Jz 21:1,6-7', tip:'Outro voto precipitado, como o de Jefté.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Jabes-Gileade e Siló', ref:'Jz 21:8-23', bg:'escol', cue:'sonho', flags:{cacho:true, gente:[{id:'moca',nm:'Moça de Siló',k:'woman',r:'laE',x:150},{id:'benjamita',nm:'Benjamita',r:'laD',x:240}]},
   hot:[{n:'silo',x:300,y:240,label:'As vinhas de Siló'}], beats:[
    {nar:'Destruíram Jabes-Gileade, que não viera a Mispa, e tomaram dali quatrocentas moças para os benjamitas. Como não bastaram, mandaram os benjamitas emboscar-se nas vinhas de Siló.', ref:'Jz 21:8-14,19-20'},
    {nar:'E, saindo as filhas de Siló a dançar nas danças, cada um tomou para si uma mulher das que dançavam e voltou à sua herança.', ref:'Jz 21:21-23'},
    {game:'lacuna', w:'Siló', ops:['Gibeá','Betel']},
    {game:'texto', q:'O que esses arranjos mostram?', ops:['Israel tentou consertar um erro com outro, por conta própria','Que Deus mandou fazer assim','Que tudo terminou bem'], ref:'Jz 21:8-23', tip:'Nenhuma vez o texto diz que perguntaram ao Senhor sobre isso.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A última frase', ref:'Jz 21:24-25', bg:'tendas', cue:'luto', flags:{gente:POVO},
   hot:[{n:'ultima',x:300,y:240,label:'Esperando um rei'}], beats:[
    {nar:'E os filhos de Israel partiram dali, cada um para a sua tribo e para a sua família.', ref:'Jz 21:24'},
    {nar:'Naqueles dias, não havia rei em Israel; porém cada um fazia o que parecia reto aos seus olhos.', ref:'Jz 21:25'},
    {game:'lacuna', w:'rei', ops:['juiz','profeta']},
    {game:'ordem', prompt:'Ponha o fim do livro em ordem.', items:['O juramento de Mispa','Choro em Betel: falta uma tribo','Jabes-Gileade destruída','As moças de Siló','Cada um volta para casa','Não havia rei em Israel'], ref:'Jz 21', done:'O livro termina sem juiz, sem livramento e sem paz. Só uma pergunta: quando virá o Rei?'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Naqueles dias, não havia rei em Israel; porém cada um fazia o que parecia reto aos seus olhos', ref:'Jz 21:25'}
  ]}
 ],
 notes:{
  juramento:{tipo:'teo', t:'Um juramento precipitado', p:['Na ira, Israel jurou não dar filhas a Benjamim (Jz 21:1). Depois da guerra, chorou: falta uma tribo (Jz 21:2-3). Henry registra que os israelitas lamentaram pelos benjamitas.','Como Jefté, ficaram presos à própria palavra precipitada. Henry observa que os homens são mais zelosos em sustentar a própria autoridade do que a de Deus.'], src:'Lv 5:4-6; Jz 11:30-35; 21:1-7; Ec 5:2; Matthew Henry, Comentário sobre Juízes 21.'},
  silo:{tipo:'hist', t:'As vinhas de Siló', p:['Para não quebrar o juramento ao pé da letra, destruíram Jabes-Gileade, que não tinha ido a Mispa, e tomaram quatrocentas moças (Jz 21:8-14). Depois deixaram os benjamitas raptarem moças numa festa em Siló (Jz 21:19-23).','Era uma solução humana, feita de violência, para guardar a forma de um voto. Jabes-Gileade não esqueceria o laço com Benjamim: mais tarde Saul, benjamita, a salvaria, e os homens de Jabes resgatariam o corpo dele (1Sm 11; 31:11-13).'], src:'Jz 21:8-23; 1Sm 11:1-11; 31:11-13.'},
  ultima:{tipo:'teo', t:'Esperando um rei', p:['O livro termina com a mesma frase do capítulo 17 (Jz 17:6; 21:25). Sem Deus como Rei, cada um fez o que achou certo, e o resultado foi idolatria, violência e quase a perda de uma tribo.','A frase prepara Rute e Samuel: logo virá um rei de Belém, Davi (Rt 4:17-22). Mas nem Davi resolveria de vez o coração humano. Juízes deixa o leitor esperando o Rei verdadeiro, que reina pela justiça e muda o coração (Is 9:6-7; Jr 23:5).'], src:'Jz 17:6; 21:25; Rt 4:17-22; Is 9:6-7; Jr 23:5-6.'}
 },
 endTitle:'Não havia rei', endText:'Na ira, Israel jurou não dar filhas a Benjamim. Depois, em Betel, chorou: falta uma tribo em Israel. Para guardar o juramento ao pé da letra, destruiu Jabes-Gileade e tomou quatrocentas moças, e deixou os benjamitas raptarem moças que dançavam nas vinhas de Siló. Cada um voltou para casa. E o livro termina: naqueles dias não havia rei em Israel; cada um fazia o que parecia reto aos seus olhos.',
 events:[['O juramento de Mispa','Jz 21:1'],['Falta uma tribo','Jz 21:3'],['Jabes-Gileade','Jz 21:10'],['As moças de Siló','Jz 21:21'],['Cada um volta para casa','Jz 21:24'],['Não havia rei em Israel','Jz 21:25']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eis que vem o teu Rei, manso.','Mt 21:5'],['Venha o teu Reino. Seja feita a tua vontade.','Mt 6:10'],['Rei dos reis e Senhor dos senhores.','Ap 19:16']]},
 promessa:{t:'Deus prepara o Rei que o seu povo precisa', ref:'Jz 21:25; Rt 4:17'},
 versiculo:{v:'Naqueles dias, não havia rei em Israel; porém cada um fazia o que parecia reto aos seus olhos', ref:'Jz 21:25'},
 conversa:['Que juramento Israel fez? (Jz 21:1)','Por que o povo chorou em Betel? (Jz 21:3)','Qual é a última frase do livro? (Jz 21:25)'],
 read:'Leiam Juízes 21:25 e Mateus 6:10. Perguntem: quem é o rei na minha vida, Cristo ou o que parece reto aos meus olhos?',
 estudo:{
  leitura:'Juízes 21; Rute 4:13-22; Isaías 9:6-7; Jeremias 23:5-6; Mateus 6:9-10; Apocalipse 19:11-16',
  interpretar:[
   {q:'Como Israel tentou resolver o problema de Benjamim?',
    ops:['Com mais violência e jeitinho, sem consultar o Senhor','Com jejum e com uma ordem clara do Senhor sobre as mulheres','Com a ajuda dos moabitas, que deram esposas aos que sobraram'],
    com:'Destruíram Jabes-Gileade e permitiram o rapto em Siló (Jz 21:10-23). Guardaram a letra do voto e quebraram o espírito da lei.', refs:'Jz 21:8-23'},
   {q:'Por que o livro termina com "não havia rei"?',
    com:'Para mostrar a causa de tudo: o povo rejeitou o Senhor como Rei e cada um virou a sua própria lei (Jz 21:25). O livro aponta para a necessidade de um rei segundo o coração de Deus.', refs:'Jz 8:23; 17:6; 21:25; 1Sm 13:14'},
   {q:'O que vem logo depois de Juízes na Bíblia?',
    ops:['Rute, que termina com Davi, de Belém','Reis, que começa com Salomão, de Jerusalém','Josué, que termina com a morte de Moisés'],
    com:'Rute acontece "nos dias em que os juízes julgavam" (Rt 1:1) e termina com a genealogia de Davi (Rt 4:22).', refs:'Rt 1:1; 4:17-22'}
  ],
  comparar:{t:'o Rei que faltava', passagens:[
    {ref:'Jz 21:25', t:'Naqueles dias, não havia rei em Israel.'},
    {ref:'Jr 23:5', t:'Levantarei a Davi um Renovo justo; e, sendo rei, reinará e prosperará.'},
    {ref:'Ap 19:16', t:'Rei dos reis e Senhor dos senhores.'}],
   q:'O que essas passagens mostram?',
   com:'O vazio do fim de Juízes é preenchido pelo Rei justo prometido, Jesus.'},
  cristo:'Juízes termina sem rei, com cada um sendo a sua própria lei. Deus não deixou o seu povo assim: de Belém viria Davi e, da casa de Davi, Jesus, o Rei que reina com justiça e escreve a lei no coração (Jr 31:33; Lc 1:32-33). Quando ele reina, não é mais "o que parece reto aos meus olhos", mas "seja feita a tua vontade" (Mt 6:10).',
  aplicar:['Em que área você ainda é "o seu próprio rei"? Entregue-a a Cristo.','Ore hoje: venha o teu Reino, seja feita a tua vontade, na minha casa.']
 }});

})();
