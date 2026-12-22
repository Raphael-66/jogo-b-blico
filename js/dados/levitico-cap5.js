/* Levítico capítulo por capítulo, lote 5: Lv 25:23 – 27. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'};
const SAC = {id:'sacerdote', nm:'Sacerdote', r:'laB'};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Lv 25:23-55 ===================== */
CAPS.push({...ERA, id:'lv-21', title:'Levítico 25: o resgatador, a terra e o irmão empobrecido', ref:'Lv 25:23-55',
 scenes:[
  {place:'A terra é minha', ref:'Lv 25:23-28', bg:'cevada', cue:'alianca', flags:{gente:[{id:'pobre',nm:'Irmão empobrecido',r:'laD',x:150},{id:'remidor',nm:'Parente resgatador',k:'old',r:'laC',x:250}]},
   hot:[{n:'resgatador',x:300,y:240,label:'O seu resgatador, seu parente'}], beats:[
    {who:'O Senhor', t:'Também a terra não se venderá em perpetuidade, porque a terra é minha; pois vós sois estrangeiros e peregrinos comigo.', ref:'Lv 25:23'},
    {nar:'Quando teu irmão empobrecer e vender alguma parte da sua possessão, então, virá o seu resgatador, seu parente, e resgatará o que vendeu seu irmão.', ref:'Lv 25:25'},
    {game:'lacuna', w:'resgatador', ops:['inimigo','vizinho']},
    {game:'texto', q:'Quem devia resgatar a terra do irmão empobrecido?', ops:['O parente mais próximo, o resgatador','O rei','O sacerdote'], ref:'Lv 25:25', tip:'Como Boaz fez com a terra de Elimeleque.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Sustentá-lo-ás', ref:'Lv 25:35-46', bg:'tendas', cue:'sonho', flags:{gente:[{id:'pobre',nm:'Irmão empobrecido',r:'laD',x:150},{id:'hebreus',nm:'Israelita',r:'laC',x:250}]},
   hot:[{n:'sem-juros',x:300,y:240,label:'Não como escravo'}], beats:[
    {who:'O Senhor', t:'E, quando teu irmão empobrecer, e as suas forças decaírem, então, sustentá-lo-ás, como estrangeiro e peregrino, para que viva contigo. Não tomarás dele juros nem ganho.', ref:'Lv 25:35-36'},
    {game:'lacuna', w:'juros', ops:['pão','terra']},
    {nar:'Se ele se vendesse a ti, não o farias servir serviço de escravo; como jornaleiro estaria contigo até o ano do jubileu. Porque são meus servos, que tirei da terra do Egito.', ref:'Lv 25:39-42'},
    {game:'texto', q:'Por que um israelita não podia ser tratado como escravo?', ops:['Porque todos eram servos de Deus, tirados do Egito','Porque eram ricos','Porque eram sacerdotes'], ref:'Lv 25:42', tip:'Já tinham um Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Haverá resgate para ele', ref:'Lv 25:47-55', bg:'tendas', cue:'abraao', flags:{gente:[{id:'estrangeiro',nm:'Estrangeiro rico',k:'egy',x:130},{id:'pobre',nm:'Vendido',r:'laD',x:210},{id:'remidor',nm:'Parente',k:'old',r:'laC',x:290}]},
   hot:[{n:'resgate-pessoa',x:200,y:240,label:'Um de seus irmãos o resgatará'}], beats:[
    {nar:'Se o teu irmão se vendesse a um estrangeiro rico, depois que se houver vendido, haverá resgate para ele; um de seus irmãos o resgatará, ou seu tio, ou o filho de seu tio, ou algum parente chegado.', ref:'Lv 25:47-49'},
    {game:'lacuna', w:'resgate', ops:['perdão','castigo']},
    {who:'O Senhor', t:'Porque os filhos de Israel me são servos; meus servos são eles, que tirei da terra do Egito. Eu sou o Senhor, vosso Deus.', ref:'Lv 25:55'},
    {game:'classificar', prompt:'O que o resgatador podia resgatar?', cats:['A terra','A pessoa'], ref:'Lv 25', done:'O parente resgatador recuperava a herança e libertava o irmão. Em Rute, Boaz fez as duas coisas.', items:[
      {t:'A possessão que o irmão vendeu', c:'A terra', ref:'Lv 25:25'},
      {t:'A casa numa aldeia sem muro', c:'A terra', ref:'Lv 25:31'},
      {t:'O irmão vendido a um estrangeiro', c:'A pessoa', ref:'Lv 25:47-49'},
      {t:'O irmão que trabalhava como jornaleiro', c:'A pessoa', ref:'Lv 25:39-41'}]},
    {game:'ordem', prompt:'Ponha a lei em ordem.', items:['A terra é minha','O irmão empobrece e vende a terra','O parente resgatador a compra de volta','O irmão empobrecido é sustentado sem juros','O irmão vendido pode ser resgatado','No jubileu, tudo volta'], ref:'Lv 25:23-55', done:'Deus não deixava o pobre perdido: havia um resgatador e havia o jubileu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'A terra é minha; pois vós sois estrangeiros e peregrinos comigo', ref:'Lv 25:23'}
  ]}
 ],
 notes:{
  resgatador:{tipo:'teo', t:'O seu resgatador, seu parente', p:['A terra era de Deus; Israel era inquilino (Lv 25:23). Quando alguém empobrecia e vendia parte da terra, o parente mais próximo, o go\'el (resgatador), devia comprá-la de volta para a família (Lv 25:25).','É exatamente o que Boaz fez no livro de Rute: como parente, resgatou a terra de Elimeleque e tomou Rute por mulher (Rt 4:1-10). Jó disse: eu sei que o meu Redentor (go\'el) vive (Jó 19:25). Jesus se fez nosso parente, homem como nós, para nos resgatar (Hb 2:14-17).'], src:'Lv 25:23-34; Rt 2:20; 3:9-13; 4:1-10; Jó 19:25; Is 41:14; Hb 2:14-17.'},
  'sem-juros':{tipo:'teo', t:'Não como escravo', p:['O irmão empobrecido devia ser sustentado como hóspede, sem cobrança de juros nem lucro sobre a comida (Lv 25:35-37). Se se vendesse, trabalharia como empregado, não como escravo, e sairia livre no jubileu (Lv 25:39-41).','O motivo: são meus servos, que tirei do Egito (Lv 25:42). Ninguém podia escravizar quem já pertencia a Deus. Paulo diz: fostes comprados por bom preço; não vos façais servos dos homens (1Co 7:23).'], src:'Êx 22:25; Lv 25:35-46; Dt 15:7-11; 1Co 7:23; Tg 2:15-16.'},
  'resgate-pessoa':{tipo:'teo', t:'Um de seus irmãos o resgatará', p:['Mesmo vendido a um estrangeiro, o israelita podia ser resgatado por um irmão, tio, primo ou parente (Lv 25:47-49). O preço era calculado pelos anos até o jubileu (Lv 25:50-52).','Matthew Henry diz que isso era figura da redenção por Cristo da escravidão do pecado e de Satanás. Não podíamos nos resgatar a nós mesmos; Jesus se fez nosso irmão e pagou o preço com o seu sangue (1Pe 1:18-19; Hb 2:11).'], src:'Lv 25:47-55; Mc 10:45; Gl 4:4-5; Hb 2:11-15; 1Pe 1:18-19; Matthew Henry, Comentário sobre Levítico 25.'}
 },
 endTitle:'O resgatador', endText:'Deus disse: a terra é minha, e vós sois peregrinos comigo. Quando um israelita empobrecia e vendia a terra, o parente mais próximo, o resgatador, devia comprá-la de volta. O irmão empobrecido devia ser sustentado sem juros e, se se vendesse, trabalharia como empregado, não como escravo. Se se vendesse a um estrangeiro, um parente podia resgatá-lo. Porque todos eram servos de Deus, tirados do Egito.',
 events:[['A terra é minha','Lv 25:23'],['O resgatador, seu parente','Lv 25:25'],['Sustentá-lo-ás','Lv 25:35'],['Sem juros nem ganho','Lv 25:36'],['Não como escravo','Lv 25:39'],['Haverá resgate para ele','Lv 25:48']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Pelo que convinha que, em tudo, fosse semelhante aos irmãos.','Hb 2:17'],['O Filho do Homem também não veio para ser servido, mas para servir e dar a sua vida em resgate de muitos.','Mc 10:45'],['Fostes comprados por bom preço; não vos façais servos dos homens.','1Co 7:23']]},
 promessa:{t:'Há um resgatador para o irmão perdido', ref:'Lv 25:25,48; Jó 19:25'},
 versiculo:{v:'A terra é minha; pois vós sois estrangeiros e peregrinos comigo', ref:'Lv 25:23'},
 conversa:['De quem é a terra, segundo Levítico 25:23?','Quem devia resgatar a terra do irmão empobrecido? (Lv 25:25)','Por que um israelita não podia ser escravo de outro? (Lv 25:42)'],
 read:'Leiam Levítico 25:23-25 e Rute 4:1-10. Perguntem: o que Boaz fez como resgatador?',
 estudo:{
  leitura:'Levítico 25:23-55; Rute 4:1-10; Jó 19:25-27; Marcos 10:45; Hebreus 2:11-17',
  interpretar:[
   {q:'Por que a terra não podia ser vendida para sempre?',
    ops:['Porque a terra era de Deus, e Israel era peregrino nela','Porque a terra era do rei, e ele a repartia todo ano entre as tribos','Porque não havia quem tivesse dinheiro para comprá-la'],
    com:'A terra é minha; vós sois estrangeiros e peregrinos comigo (Lv 25:23). Cada família tinha a sua herança de Deus, e ela devia voltar a ela.', refs:'Lv 25:23; Sl 24:1; Hb 11:13'},
   {q:'Quem era o "resgatador" e qual era o seu papel?',
    com:'O parente mais próximo, que comprava de volta a terra ou a liberdade do irmão empobrecido (Lv 25:25,48-49). Boaz foi o resgatador de Rute e Noemi (Rt 4:9-10).', refs:'Lv 25:25,47-49; Rt 3:9-12; 4:1-10'},
   {q:'Como Jesus é o nosso resgatador?',
    ops:['Ele se fez nosso irmão, homem como nós, e pagou o preço do resgate','Ele nos ensinou a pagar aos poucos a nossa própria dívida com Deus','Ele convenceu o Pai a esquecer o pecado sem que fosse pago preço algum'],
    com:'Convinha que em tudo fosse semelhante aos irmãos (Hb 2:17). Ele deu a sua vida em resgate de muitos (Mc 10:45). Só um parente podia resgatar; por isso Deus se fez homem.', refs:'Mc 10:45; Gl 4:4-5; Hb 2:11-17'}
  ],
  comparar:{t:'o resgatador', passagens:[
    {ref:'Lv 25:25', t:'Virá o seu resgatador, seu parente, e resgatará o que vendeu seu irmão.'},
    {ref:'Rt 4:10', t:'Também tomo por mulher a Rute, a moabita... para suscitar o nome do falecido sobre a sua herdade.'},
    {ref:'Jó 19:25', t:'Eu sei que o meu Redentor vive.'}],
   q:'O que essas passagens mostram?',
   com:'O resgatador de Levítico aparece em Boaz e na esperança de Jó, e se cumpre em Cristo, o Redentor que vive.'},
  cristo:'Quando um israelita perdia a terra ou a liberdade, só um parente próximo podia resgatá-lo. Nós estávamos vendidos ao pecado, sem poder nos resgatar. Jesus se fez nosso parente, semelhante aos irmãos em tudo (Hb 2:17), e deu a sua vida em resgate (Mc 10:45). Ele é o Resgatador que Jó esperava: eu sei que o meu Redentor vive (Jó 19:25).',
  aplicar:['Que irmão "empobrecido" perto de você precisa ser sustentado sem esperar nada em troca?','Agradeça a Jesus por ter se feito seu parente para resgatar você.']
 }});

/* ===================== Lv 26 ===================== */
CAPS.push({...ERA, id:'lv-22', title:'Levítico 26: andarei no meio de vós', ref:'Lv 26',
 scenes:[
  {place:'Se andardes nos meus estatutos', ref:'Lv 26:1-13', bg:'cevada', cue:'alianca', flags:{gente:[{...MOI, x:130},...HEB.map((h,i) => ({...h, x:210 + i*60}))]},
   hot:[{n:'bencaos',x:300,y:240,label:'Andarei no meio de vós'},{n:'jugo',x:100,y:300,label:'Vos fiz andar direitos'}], beats:[
    {who:'O Senhor', t:'Se andardes nos meus estatutos, e guardardes os meus mandamentos, e os fizerdes, então, eu vos darei as vossas chuvas a seu tempo, e a terra dará a sua novidade.', ref:'Lv 26:3-4'},
    {nar:'Também darei paz na terra, e dormireis seguros, e não haverá quem vos espante.', ref:'Lv 26:6'},
    {game:'lacuna', w:'paz', ops:['guerra','fome']},
    {who:'O Senhor', t:'E andarei no meio de vós, e eu vos serei por Deus, e vós me sereis por povo. Eu sou o Senhor, vosso Deus, que vos tirei da terra dos egípcios; quebrei os timões do vosso jugo e vos fiz andar direitos.', ref:'Lv 26:12-13'},
    {game:'texto', q:'Qual é a maior bênção prometida em Levítico 26?', ops:['Deus andar no meio do povo','Muito ouro','Vencer o Egito de novo'], ref:'Lv 26:11-12', tip:'A presença de Deus.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'Se me não ouvirdes', ref:'Lv 26:14-39', bg:'luto', cue:'luto', flags:{gente:[...HEB]},
   hot:[{n:'disciplina',x:300,y:240,label:'Sete vezes mais'}], beats:[
    {who:'O Senhor', t:'Mas, se me não ouvirdes e não fizerdes todos estes mandamentos, e se rejeitardes os meus estatutos, e a vossa alma se enfadar dos meus juízos, invalidando o meu concerto,', ref:'Lv 26:14-15'},
    {nar:'Viriam doenças, derrotas, seca, feras e fome, cada vez mais fortes, se o povo continuasse resistindo. E vos espalharei entre as nações, e a vossa terra será assolada.', ref:'Lv 26:16-33'},
    {game:'lacuna', w:'nações', ops:['cidades','montes']},
    {game:'texto', q:'Qual seria o último castigo, se o povo não se arrependesse?', ops:['Ser espalhado entre as nações','Ficar sem maná','Voltar ao Egito'], ref:'Lv 26:33', tip:'O exílio.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Lembrar-me-ei do meu concerto', ref:'Lv 26:40-46', bg:'tendas', cue:'alianca', flags:{gente:[{...MOI, x:200}]},
   hot:[{n:'lembrar',x:300,y:240,label:'Não os rejeitarei'}], beats:[
    {nar:'Então, confessarão a sua iniquidade e a iniquidade de seus pais.', ref:'Lv 26:40'},
    {who:'O Senhor', t:'Também eu me lembrarei do meu concerto com Jacó, e também do meu concerto com Isaque, e também do meu concerto com Abraão me lembrarei, e da terra me lembrarei.', ref:'Lv 26:42'},
    {game:'lacuna', w:'concerto', ops:['castigo','reino']},
    {who:'O Senhor', t:'E, demais disto também, estando eles na terra dos seus inimigos, não os rejeitarei nem me enfadarei deles, para consumi-los e invalidar o meu concerto com eles.', ref:'Lv 26:44'},
    {game:'classificar', prompt:'Bênção, disciplina ou restauração?', cats:['Bênção','Disciplina','Restauração'], ref:'Lv 26', done:'O capítulo não termina no castigo: termina com Deus lembrando a aliança.', items:[
      {t:'Chuvas a seu tempo', c:'Bênção', ref:'Lv 26:4'},
      {t:'Andarei no meio de vós', c:'Bênção', ref:'Lv 26:12'},
      {t:'Espalhados entre as nações', c:'Disciplina', ref:'Lv 26:33'},
      {t:'Confessarão a sua iniquidade', c:'Restauração', ref:'Lv 26:40'},
      {t:'Lembrar-me-ei do concerto com Abraão', c:'Restauração', ref:'Lv 26:42'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E andarei no meio de vós, e eu vos serei por Deus, e vós me sereis por povo', ref:'Lv 26:12'}
  ]}
 ],
 notes:{
  bencaos:{tipo:'teo', t:'Andarei no meio de vós', p:['As bênçãos da obediência incluíam chuva, colheita, paz, segurança e vitória (Lv 26:3-10). Mas a maior de todas: porei o meu tabernáculo no meio de vós... andarei no meio de vós, e eu vos serei por Deus (Lv 26:11-12).','"Andarei" é o mesmo verbo de Deus andando no jardim do Éden (Gn 3:8). A promessa reaparece na nova aliança: Paulo cita este versículo para a igreja (2Co 6:16), e o Apocalipse o vê cumprido no fim (Ap 21:3).'], src:'Gn 3:8; Lv 26:3-13; 2Co 6:16; Ap 21:3.'},
  jugo:{tipo:'teo', t:'Vos fiz andar direitos', p:['Deus lembrou o êxodo com uma imagem: quebrei os timões do vosso jugo e vos fiz andar direitos (Lv 26:13). O povo que andava curvado sob a carga do Egito agora andava de cabeça erguida.','Jesus usou a mesma imagem ao contrário: tomai sobre vós o meu jugo, porque o meu jugo é suave e o meu fardo é leve (Mt 11:29-30). Ele também curou uma mulher que andava curvada havia dezoito anos, e ela se endireitou (Lc 13:11-13).'], src:'Lv 26:13; Mt 11:28-30; Lc 13:10-13; Gl 5:1.'},
  disciplina:{tipo:'teo', t:'Sete vezes mais', p:['Se o povo rejeitasse a aliança, viria disciplina em etapas, cada uma mais forte, "sete vezes mais", se continuassem resistindo (Lv 26:18,21,24,28). O alvo era trazer o povo de volta, não destruí-lo.','Matthew Henry escreve que, cedo ou tarde, o pecado será a ruína, e não só a vergonha, de todo povo. A história confirmou: o reino do norte foi levado pela Assíria (2Rs 17) e Judá pela Babilônia (2Rs 25). O exílio deu à terra os sábados que não tinha guardado (Lv 26:34-35; 2Cr 36:21).'], src:'Lv 26:14-39; Dt 28:15-68; 2Rs 17:7-23; 2Cr 36:15-21; Hb 12:5-11; Matthew Henry, Comentário sobre Levítico 26.'},
  lembrar:{tipo:'teo', t:'Não os rejeitarei', p:['O capítulo não acaba no castigo. Se confessassem a sua iniquidade e humilhassem o coração, Deus se lembraria da aliança com Jacó, Isaque e Abraão (Lv 26:40-42). Mesmo no exílio, não os rejeitaria nem os consumiria (Lv 26:44).','Daniel, no exílio, fez essa oração de confissão (Dn 9:4-19), e Neemias também (Ne 1:5-11). Zacarias, pai de João Batista, cantou que Deus se lembrou do seu santo concerto, o juramento a Abraão, em Jesus (Lc 1:72-73).'], src:'Lv 26:40-46; Dt 30:1-6; Ne 1:5-11; Dn 9:4-19; Lc 1:68-75.'}
 },
 endTitle:'Lembrar-me-ei do meu concerto', endText:'Deus prometeu bênçãos à obediência: chuva a seu tempo, colheita, paz e, acima de tudo, a sua presença: andarei no meio de vós, e eu vos serei por Deus. Avisou também da disciplina, cada vez mais forte, se o povo rejeitasse a aliança, até ser espalhado entre as nações. Mas se confessassem a sua iniquidade, Deus se lembraria da aliança com Jacó, Isaque e Abraão, e não os rejeitaria.',
 events:[['Chuvas a seu tempo','Lv 26:4'],['Paz na terra','Lv 26:6'],['Andarei no meio de vós','Lv 26:12'],['Se me não ouvirdes','Lv 26:14'],['Espalhados entre as nações','Lv 26:33'],['Lembrar-me-ei do concerto','Lv 26:42']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Neles habitarei e entre eles andarei; e eu serei o seu Deus, e eles serão o meu povo.','2Co 6:16'],['Tomai sobre vós o meu jugo... porque o meu jugo é suave, e o meu fardo é leve.','Mt 11:29-30'],['Para se lembrar do seu santo concerto e do juramento que jurou a Abraão, nosso pai.','Lc 1:72-73']]},
 promessa:{t:'Deus anda no meio do seu povo e se lembra da sua aliança', ref:'Lv 26:12,42; 2Co 6:16'},
 versiculo:{v:'E andarei no meio de vós, e eu vos serei por Deus, e vós me sereis por povo', ref:'Lv 26:12'},
 conversa:['Qual é a maior bênção prometida em Levítico 26? (Lv 26:11-12)','O que aconteceria se o povo rejeitasse a aliança? (Lv 26:33)','De que Deus se lembraria se o povo confessasse? (Lv 26:40-42)'],
 read:'Leiam Levítico 26:3-13 e 2 Coríntios 6:16-18. Perguntem: o que significa Deus andar no meio de nós?',
 estudo:{
  leitura:'Levítico 26; Deuteronômio 30:1-10; Neemias 1:5-11; Daniel 9:4-19; 2 Coríntios 6:16-18',
  interpretar:[
   {q:'Qual é o centro das bênçãos de Levítico 26?',
    ops:['A presença de Deus no meio do povo','A riqueza do povo no meio das nações','A força do exército contra os vizinhos'],
    com:'Porei o meu tabernáculo no meio de vós... andarei no meio de vós (Lv 26:11-12). Chuva e paz eram boas, mas a maior bênção era o próprio Deus.', refs:'Lv 26:11-12; Sl 16:11; Ap 21:3'},
   {q:'Para que serviam as disciplinas crescentes?',
    com:'Para trazer o povo de volta. A cada etapa, Deus dava uma nova chance antes de algo mais duro (Lv 26:18,21,23). Hebreus diz que o Senhor corrige a quem ama (Hb 12:6).', refs:'Lv 26:14-39; Am 4:6-12; Hb 12:5-11'},
   {q:'Como o capítulo termina?',
    ops:['Com Deus se lembrando da aliança e não rejeitando o povo','Com Deus escolhendo outro povo para ocupar o lugar de Israel','Com o povo cumprindo toda a lei e vivendo sem inimigos'],
    com:'Lembrar-me-ei do meu concerto com Jacó... Isaque... Abraão (Lv 26:42), e não os rejeitarei (Lv 26:44). A fidelidade de Deus é maior que a infidelidade do povo (2Tm 2:13).', refs:'Lv 26:40-45; 2Tm 2:13'}
  ],
  comparar:{t:'Deus no meio do povo', passagens:[
    {ref:'Lv 26:12', t:'E andarei no meio de vós, e eu vos serei por Deus, e vós me sereis por povo.'},
    {ref:'2Co 6:16', t:'Neles habitarei e entre eles andarei.'},
    {ref:'Ap 21:3', t:'Eis aqui o tabernáculo de Deus com os homens, pois com eles habitará.'}],
   q:'O que essas passagens mostram?',
   com:'A promessa de Levítico 26 atravessa a Bíblia: Deus andando com o seu povo, na igreja hoje e para sempre na nova criação.'},
  cristo:'Levítico 26 promete bênção à obediência e disciplina à rebeldia, e Israel acabou no exílio. Mas Deus se lembrou da aliança com Abraão. Em Cristo, ele cumpriu a promessa (Lc 1:72-73): Jesus carregou a maldição (Gl 3:13) e trouxe a bênção. Agora Deus anda no meio do seu povo pelo Espírito (2Co 6:16), e o seu jugo é suave (Mt 11:30).',
  aplicar:['Que bênção de Deus você tem valorizado mais do que a presença do próprio Deus?','Há algo a confessar para "voltar" a Deus? Ele se lembra da aliança e não rejeita quem se arrepende.']
 }});

/* ===================== Lv 27 ===================== */
CAPS.push({...ERA, id:'lv-23', title:'Levítico 27: votos, primogênitos e dízimos', ref:'Lv 27',
 scenes:[
  {place:'Quando alguém fizer um voto', ref:'Lv 27:1-25', bg:'tabernaculo', cue:'sonho', flags:{gente:[{id:'hebreus',nm:'Israelita',r:'laC',x:150},{...SAC, x:250}]},
   hot:[{n:'votos',x:200,y:240,label:'Conforme a tua avaliação'}], beats:[
    {who:'O Senhor', t:'Quando alguém fizer particular voto, segundo a tua avaliação serão as pessoas ao Senhor.', ref:'Lv 27:2'},
    {nar:'O sacerdote faria a avaliação de pessoas, animais, casas e campos dedicados ao Senhor; e quem quisesse resgatar o que dedicou pagaria o valor e mais um quinto.', ref:'Lv 27:8-19'},
    {game:'lacuna', w:'quinto', ops:['dobro','nada']},
    {game:'texto', q:'Quem fazia a avaliação do que era dedicado?', ops:['O sacerdote','O rei','O próprio ofertante'], ref:'Lv 27:8,12,14', tip:'Era uma questão diante de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Coisa santíssima ao Senhor', ref:'Lv 27:26-29', bg:'tabernaculo', cue:'alianca', flags:{fogo:true, ovelhas:true, gente:[{...SAC, x:200}]},
   hot:[{n:'consagrado',x:300,y:260,label:'Não se vende, não se resgata'}], beats:[
    {nar:'O primogênito dos animais, que já é do Senhor, ninguém o podia dedicar de novo.', ref:'Lv 27:26'},
    {who:'O Senhor', t:'Todavia, nenhuma coisa consagrada que alguém consagrar ao Senhor de tudo o que tem não será vendida, nem será resgatada; toda coisa consagrada será uma coisa santíssima ao Senhor.', ref:'Lv 27:28'},
    {game:'lacuna', w:'consagrada', ops:['perdida','emprestada']},
    {game:'texto', q:'O que acontecia com a coisa totalmente consagrada ao Senhor?', ops:['Não podia ser vendida nem resgatada','Podia ser vendida depois de um ano','Voltava ao dono no jubileu'], ref:'Lv 27:28', tip:'Era definitivamente de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Santas são ao Senhor', ref:'Lv 27:30-34', bg:'cevada', cue:'abraao', flags:{gente:[{id:'lavrador',nm:'Lavrador',k:'old',r:'laD',x:150},{...SAC, x:250}]},
   hot:[{n:'dizimo',x:300,y:240,label:'A décima parte'}], beats:[
    {who:'O Senhor', t:'Também todas as dízimas do campo, da semente do campo, do fruto das árvores, são do Senhor; santas são ao Senhor.', ref:'Lv 27:30'},
    {game:'lacuna', w:'dízimas', ops:['dívidas','sobras']},
    {nar:'Estes são os mandamentos que o Senhor ordenou a Moisés, para os filhos de Israel, no monte Sinai.', ref:'Lv 27:34'},
    {game:'classificar', prompt:'O que podia ser resgatado e o que não podia?', cats:['Podia resgatar','Não podia resgatar'], ref:'Lv 27', done:'O que se prometia podia ser resgatado pagando o preço e mais um quinto; o que era totalmente consagrado, nunca.', items:[
      {t:'A casa dedicada por voto', c:'Podia resgatar', ref:'Lv 27:14-15'},
      {t:'O campo dedicado por voto', c:'Podia resgatar', ref:'Lv 27:16-19'},
      {t:'A coisa totalmente consagrada', c:'Não podia resgatar', ref:'Lv 27:28'},
      {t:'O dízimo do gado que passa debaixo da vara', c:'Não podia resgatar', ref:'Lv 27:32-33'}]},
    {game:'ordem', prompt:'Ponha os temas do capítulo em ordem.', items:['Votos de pessoas','Votos de animais','Casas e campos dedicados','Os primogênitos já são do Senhor','A coisa consagrada não se vende','Os dízimos são do Senhor','Estes são os mandamentos do Sinai'], ref:'Lv 27', done:'Levítico termina com o que o povo entrega a Deus de livre vontade, e com o lembrete de que tudo veio do Sinai.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Todas as dízimas do campo são do Senhor; santas são ao Senhor', ref:'Lv 27:30'}
  ]}
 ],
 notes:{
  votos:{tipo:'teo', t:'Conforme a tua avaliação', p:['Um voto era uma promessa voluntária feita a Deus, muitas vezes em momentos de aflição ou gratidão. Ninguém era obrigado a fazer votos, mas quem fizesse devia cumprir (Dt 23:21-23; Ec 5:4-5). Ana dedicou Samuel ao Senhor por um voto (1Sm 1:11).','O sacerdote avaliava o valor de pessoas, animais, casas e campos dedicados (Lv 27:2-25). Quem quisesse ficar com o que dedicou pagava o valor e mais um quinto. Matthew Henry observa que Deus não aprovava um zelo que arruinasse a própria família: os pobres pagavam conforme podiam (Lv 27:8).'], src:'Lv 27:1-25; Nm 30:1-2; Dt 23:21-23; 1Sm 1:11; Ec 5:4-5; Mc 7:11-13; Matthew Henry, Comentário sobre Levítico 27.'},
  consagrado:{tipo:'teo', t:'Não se vende, não se resgata', p:['Os primogênitos já pertenciam ao Senhor e não podiam ser "dedicados" de novo (Lv 27:26). E o que fosse totalmente consagrado (herem) era santíssimo: não se vendia nem se resgatava (Lv 27:28).','Henry escreve que as coisas consagradas eram santíssimas ao Senhor e não podiam ser tomadas de volta nem usadas para outros fins. Ananias e Safira prometeram tudo e retiveram parte, e foram julgados (At 5:1-11).'], src:'Êx 13:2; Lv 27:26-29; Js 6:17-19; 7:1; At 5:1-11; Matthew Henry, Comentário sobre Levítico 27.'},
  dizimo:{tipo:'teo', t:'A décima parte', p:['O dízimo, a décima parte da semente, das frutas e do gado, era do Senhor (Lv 27:30-32). Abraão já tinha dado o dízimo a Melquisedeque (Gn 14:20), e Jacó prometeu o dízimo em Betel (Gn 28:22). O dízimo sustentava os levitas, que não tinham terra (Nm 18:21).','Malaquias denunciou o povo que roubava a Deus nos dízimos e ofertas (Ml 3:8-10). Jesus não aboliu a generosidade: criticou quem dizimava até a hortelã e esquecia a justiça, a misericórdia e a fé (Mt 23:23). E Paulo ensina: cada um contribua segundo propôs no seu coração (2Co 9:7). Levítico termina lembrando: estes são os mandamentos do Sinai (Lv 27:34).'], src:'Gn 14:20; 28:22; Lv 27:30-34; Nm 18:21-24; Ml 3:8-10; Mt 23:23; 2Co 9:6-8.'}
 },
 endTitle:'Santo ao Senhor', endText:'Levítico termina com o que o povo entregava a Deus. Quem fazia um voto dedicava pessoas, animais, casas ou campos, avaliados pelo sacerdote, e podia resgatá-los pagando o valor e mais um quinto. Os primogênitos já eram do Senhor, e o que fosse totalmente consagrado não se vendia nem se resgatava. E o dízimo do campo e do gado era santo ao Senhor. Estes são os mandamentos dados no Sinai.',
 events:[['O voto','Lv 27:2'],['A avaliação do sacerdote','Lv 27:8'],['Resgatar com mais um quinto','Lv 27:13'],['O primogênito já é do Senhor','Lv 27:26'],['A coisa consagrada','Lv 27:28'],['Os dízimos são do Senhor','Lv 27:30']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Cada um contribua segundo propôs no seu coração, não com tristeza ou por necessidade; porque Deus ama ao que dá com alegria.','2Co 9:7'],['Deveis, porém, fazer estas coisas e não omitir aquelas.','Mt 23:23'],['Retendo parte do preço... Não mentiste aos homens, mas a Deus.','At 5:2,4']]},
 promessa:{t:'O que é dado a Deus é santo para ele', ref:'Lv 27:28,30; 2Co 9:7'},
 versiculo:{v:'Todas as dízimas do campo são do Senhor; santas são ao Senhor', ref:'Lv 27:30'},
 conversa:['Quem avaliava o que era dedicado por voto? (Lv 27:8)','O que acontecia com a coisa totalmente consagrada? (Lv 27:28)','De quem era o dízimo? (Lv 27:30)'],
 read:'Leiam Levítico 27:28-34 e 2 Coríntios 9:6-8. Perguntem: como dar a Deus com alegria?',
 estudo:{
  leitura:'Levítico 27; Gênesis 28:20-22; Eclesiastes 5:4-5; Malaquias 3:8-10; 2 Coríntios 9:6-8',
  interpretar:[
   {q:'O que a Bíblia ensina sobre votos?',
    ops:['Ninguém é obrigado a fazer, mas quem faz deve cumprir','Todos são obrigados a fazer, mas ninguém precisa cumprir','Quem faz pode desistir quando quiser, sem dever nada'],
    com:'Quando fizeres algum voto a Deus, não tardes em cumpri-lo... melhor é que não votes do que votes e não cumpras (Ec 5:4-5). Prometer a Deus é coisa séria.', refs:'Lv 27:2; Dt 23:21-23; Ec 5:4-5'},
   {q:'Por que o que era totalmente consagrado não podia ser resgatado?',
    com:'Porque passava definitivamente para Deus: coisa santíssima (Lv 27:28). Ananias e Safira fingiram consagrar tudo e retiveram parte (At 5:1-4). O problema não foi dar pouco, mas mentir a Deus.', refs:'Lv 27:28; At 5:1-11'},
   {q:'Como Levítico 27 termina o livro?',
    ops:['Lembrando que tudo foram mandamentos dados no Sinai','Contando a morte de Moisés no alto do monte Nebo','Anunciando a entrada do povo na terra de Canaã'],
    com:'Estes são os mandamentos que o Senhor ordenou a Moisés... no monte Sinai (Lv 27:34). O livro inteiro é palavra de Deus ao seu povo, para que vivesse santo diante dele.', refs:'Lv 1:1; 27:34'}
  ],
  comparar:{t:'dar a Deus', passagens:[
    {ref:'Lv 27:30', t:'Todas as dízimas do campo... são do Senhor; santas são ao Senhor.'},
    {ref:'Ml 3:10', t:'Trazei todos os dízimos à casa do tesouro... e depois fazei prova de mim.'},
    {ref:'2Co 9:7', t:'Deus ama ao que dá com alegria.'}],
   q:'O que essas passagens mostram?',
   com:'Em todas as épocas, Deus ensinou o seu povo a dar: com fidelidade, com confiança e, acima de tudo, com alegria.'},
  cristo:'Levítico termina com votos, primogênitos, coisas consagradas e dízimos: o que o povo entregava a Deus. Jesus foi o Primogênito totalmente consagrado, que não foi "resgatado", mas entregou a si mesmo por nós (Hb 10:10). Por isso pertencemos a ele por inteiro (1Co 6:19-20). E a sua graça nos faz dar com alegria (2Co 8:9; 9:7).',
  aplicar:['Há alguma promessa que você fez a Deus e ainda não cumpriu?','Como está a sua generosidade? Dê a Deus com alegria esta semana.']
 }});

})();
