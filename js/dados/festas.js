/* Era 2 — As festas do Senhor (Lv 23), um módulo para cada: o sábado, a Páscoa, os pães asmos, as primícias,
   Pentecostes, as trombetas, o Dia da Expiação e os tabernáculos. O estudo 'festas' (lei.js) fica como visão geral.
   Base: o texto (ARC de perto); Mackintosh e Matthew Henry (domínio público) nas citações. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, ARAO = {id:'arao', nm:'Arão', r:'laC'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:120},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:280}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== 1. O sábado ===================== */
CAPS.push({...ERA, id:'f-sabado', title:'Festa 1: o sábado, o descanso do Senhor', ref:'Lv 23:1-3',
 scenes:[
  {place:'O sétimo dia', ref:'Lv 23:1-3', bg:'arraial', cue:'alianca', flags:{gente:[{...MOI, x:200}, ...POVO]},
   hot:[{n:'sabado-primeiro',x:290,y:260,label:'O primeiro da lista'}], beats:[
    {who:'O Senhor', t:'As solenidades do Senhor, que convocareis, serão santas convocações; estas são as minhas solenidades.', ref:'Lv 23:2'},
    {who:'O Senhor', t:'Seis dias trabalho se fará, mas o sétimo dia será o sábado do descanso, santa convocação; nenhuma obra fareis; sábado do Senhor é em todas as vossas habitações.', ref:'Lv 23:3'},
    {game:'lacuna', w:'descanso', ops:['trabalho','jejum']},
    {nar:'O sábado é a única festa que não depende da colheita nem da lua: volta toda semana, e era guardado em casa, em todas as habitações, não só no santuário.', ref:'Lv 23:3'},
    {game:'texto', q:'Onde o sábado devia ser guardado?', ops:['Em todas as vossas habitações','Só no tabernáculo','Só em Jerusalém'], ref:'Lv 23:3', tip:'Era uma festa de toda casa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Dois motivos para lembrar', ref:'Gn 2:2-3; Êx 20:8-11; Dt 5:12-15', bg:'tendas', cue:'sonho', flags:{gente:POVO},
   hot:[{n:'dois-motivos',x:200,y:250,label:'Criação e redenção'}], beats:[
    {nar:'E, havendo Deus acabado no dia sétimo a sua obra, que tinha feito, descansou no sétimo dia. E abençoou Deus o dia sétimo e o santificou.', ref:'Gn 2:2-3'},
    {nar:'No Sinai: Lembra-te do dia do sábado, para o santificar; porque em seis dias fez o Senhor os céus e a terra.', ref:'Êx 20:8,11'},
    {nar:'No Deuteronômio, outro motivo: te lembrarás que foste servo na terra do Egito e que o Senhor, teu Deus, te tirou dali com mão forte.', ref:'Dt 5:15'},
    {game:'lacuna', w:'servo', ops:['rei','pastor']},
    {game:'classificar', prompt:'Qual é o motivo dado para o sábado em cada texto?', cats:['A criação','A redenção'], ref:'Êx 20; Dt 5', done:'O sábado lembra o Deus que fez tudo e o Deus que libertou o seu povo.', items:[
      {t:'Em seis dias fez o Senhor os céus e a terra', c:'A criação', ref:'Êx 20:11'},
      {t:'Deus abençoou o dia sétimo', c:'A criação', ref:'Gn 2:3'},
      {t:'Foste servo na terra do Egito', c:'A redenção', ref:'Dt 5:15'},
      {t:'Para que o teu servo descanse como tu', c:'A redenção', ref:'Dt 5:14'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor do sábado', ref:'Êx 31:13; Mc 2:23-28; Hb 4:9-10', bg:'cevada', cue:'abraao', flags:{feixes:true, gente:POVO},
   hot:[{n:'senhor-sabado',x:300,y:280,label:'O descanso que resta'}], beats:[
    {who:'O Senhor', t:'Certamente guardareis meus sábados, porquanto isso é um sinal entre mim e vós nas vossas gerações; para que saibais que eu sou o Senhor, que vos santifica.', ref:'Êx 31:13'},
    {nar:'Num sábado, os discípulos de Jesus colhiam espigas pelas searas, e os fariseus os acusaram.', ref:'Mc 2:23-24'},
    {who:'Jesus', t:'O sábado foi feito por causa do homem, e não o homem por causa do sábado. Assim, o Filho do Homem até do sábado é Senhor.', ref:'Mc 2:27-28'},
    {game:'lacuna', w:'Senhor', ops:['servo','juiz']},
    {nar:'Portanto, resta ainda um repouso para o povo de Deus. Porque aquele que entrou no seu repouso, ele próprio repousou de suas obras, como Deus das suas.', ref:'Hb 4:9-10'},
    {game:'quem', ops:['O Senhor','Jesus'], ref:'Lv 23; Mc 2; Mt 11', done:'O Senhor deu o sábado como descanso; Jesus se apresenta como o Senhor do sábado e o próprio descanso.', items:[
      {t:'Sábado do Senhor é em todas as vossas habitações.', who:'O Senhor', ref:'Lv 23:3'},
      {t:'Para que saibais que eu sou o Senhor, que vos santifica.', who:'O Senhor', ref:'Êx 31:13'},
      {t:'O sábado foi feito por causa do homem.', who:'Jesus', ref:'Mc 2:27'},
      {t:'Vinde a mim... e eu vos aliviarei.', who:'Jesus', ref:'Mt 11:28'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O sábado foi feito por causa do homem, e não o homem por causa do sábado', ref:'Mc 2:27'}
  ]}
 ],
 notes:{
  'sabado-primeiro':{tipo:'teo', t:'O primeiro da lista', p:['Levítico 23 abre com o sábado antes das festas do ano. Mackintosh observa que o sábado ocupa um lugar único e independente no capítulo: ele é o alvo de tudo, o descanso de Deus para onde todas as outras festas apontam.','Matthew Henry escreve que as festas anuais, por mais solenes que fossem, não deviam apagar o brilho do sábado. E comenta que o sábado do Senhor nas nossas casas será a sua beleza, força e segurança.'], src:'Lv 23:1-3; Gn 2:2-3; C. H. Mackintosh, Notas sobre Levítico 23; Matthew Henry, Comentário sobre Levítico 23.'},
  'dois-motivos':{tipo:'teo', t:'Criação e redenção', p:['Êxodo 20 liga o sábado à criação: Deus trabalhou seis dias e descansou (Êx 20:11). Deuteronômio 5 liga o sábado à redenção: lembra-te que foste servo no Egito (Dt 5:15). E pede que o servo, o estrangeiro e até o boi descansem.','O sábado era graça: um povo que tinha sido escravo, que trabalhava sem parar para Faraó, ganhou de Deus um dia inteiro de descanso por semana. Ninguém no mundo antigo dava descanso a escravos e animais. O descanso dizia: você não é máquina, é criatura e é livre.'], src:'Gn 2:1-3; Êx 20:8-11; 23:12; Dt 5:12-15.'},
  'senhor-sabado':{tipo:'teo', t:'O descanso que resta', p:['Jesus não aboliu o descanso, mas corrigiu o uso do sábado como peso (Mc 2:27) e se apresentou como o seu Senhor (Mc 2:28). Hebreus diz que resta um repouso para o povo de Deus e que entra nele quem descansa das próprias obras, crendo (Hb 4:3,9-10).','Os cristãos, desde o começo, se reuniam no primeiro dia da semana, o dia da ressurreição (At 20:7; 1Co 16:2; Ap 1:10). Há cristãos que guardam o sábado e cristãos que guardam o domingo, e Paulo pede respeito mútuo nisso (Rm 14:5-6; Cl 2:16-17). Em todos os casos, o sábado aponta para Cristo, o descanso verdadeiro (Mt 11:28).'], src:'Mc 2:23-28; Mt 11:28-30; At 20:7; Rm 14:5-6; Cl 2:16-17; Hb 4:1-11.'}
 },
 endTitle:'O descanso do Senhor', endText:'Antes das festas do ano, Deus pôs o sábado: seis dias de trabalho e um de descanso, em todas as casas. Ele lembra a criação e a libertação do Egito. Jesus disse que o sábado foi feito por causa do homem e que ele é o Senhor do sábado. Resta um descanso para o povo de Deus.',
 events:[['Deus descansa no sétimo dia','Gn 2:2'],['Lembra-te do dia do sábado','Êx 20:8'],['Foste servo no Egito','Dt 5:15'],['O sábado abre Levítico 23','Lv 23:3'],['Sinal entre mim e vós','Êx 31:13'],['O Senhor do sábado','Mc 2:28']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O Filho do Homem até do sábado é Senhor.','Mc 2:28'],['Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.','Mt 11:28'],['Resta ainda um repouso para o povo de Deus.','Hb 4:9']]},
 promessa:{t:'Deus dá descanso ao seu povo', ref:'Lv 23:3; Hb 4:9'},
 versiculo:{v:'O sábado foi feito por causa do homem, e não o homem por causa do sábado', ref:'Mc 2:27'},
 conversa:['Por que o sábado vem antes das outras festas em Levítico 23? (Lv 23:3)','Quais são os dois motivos para guardar o sábado? (Êx 20:11; Dt 5:15)','O que Jesus disse sobre o sábado? (Mc 2:27-28)'],
 read:'Leiam Levítico 23:3, Deuteronômio 5:12-15 e Hebreus 4:9-11. Perguntem: do que eu preciso descansar, e em quem?',
 estudo:{
  leitura:'Gênesis 2:1-3; Êxodo 20:8-11; 31:12-17; Deuteronômio 5:12-15; Levítico 23:1-3; Marcos 2:23-28; Hebreus 4:1-11',
  interpretar:[
   {q:'Por que o sábado aparece antes de todas as festas anuais em Levítico 23?',
    ops:['Porque é o descanso de Deus, o alvo para onde as outras festas apontam','Porque o sábado foi a última festa a ser criada, já no tempo dos reis','Porque as outras festas eram só para os sacerdotes e o sábado para todos'],
    com:'O sábado é a base do calendário: toda semana o povo parava e lembrava que Deus é o Criador e o Redentor (Lv 23:3). Mackintosh diz que agora trabalhamos e descansaremos daqui a pouco: o sábado é amostra do descanso final.', refs:'Lv 23:3; Gn 2:2-3; Hb 4:9'},
   {q:'Deuteronômio 5:15 dá como motivo: foste servo no Egito. O que isso ensina?',
    com:'Que o descanso é presente de quem foi liberto. Um escravo não tem descanso; um povo resgatado tem. Por isso o sábado incluía o servo, o estrangeiro e os animais (Dt 5:14). O descanso era também justiça para os mais fracos.', refs:'Dt 5:12-15; Êx 23:12'},
   {q:'Segundo Hebreus 4:9-10, que repouso resta para o povo de Deus?',
    ops:['O descanso de quem confia na obra de Deus e para de tentar se salvar sozinho','O descanso de quem guarda todas as festas da lei e assim ganha o favor de Deus','O descanso de quem deixou o trabalho e já não precisa servir a mais ninguém'],
    com:'Aquele que entrou no seu repouso, ele próprio repousou de suas obras (Hb 4:10). O descanso verdadeiro é descansar em Cristo, que concluiu a obra: está consumado (Jo 19:30). E ele aponta para o descanso eterno com Deus.', refs:'Hb 4:1-11; Mt 11:28-30; Jo 19:30'}
  ],
  comparar:{t:'o descanso', passagens:[
    {ref:'Gn 2:3', t:'E abençoou Deus o dia sétimo e o santificou.'},
    {ref:'Mt 11:28', t:'Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.'},
    {ref:'Hb 4:9', t:'Resta ainda um repouso para o povo de Deus.'}],
   q:'O que essas passagens mostram?',
   com:'O descanso começa na criação, é oferecido por Jesus a quem está cansado e se completa no repouso eterno. O sábado de Levítico é uma janela para esse descanso maior.'},
  cristo:'O sábado lembrava a criação e a libertação, e apontava para um descanso maior. Jesus se apresentou como o Senhor do sábado (Mc 2:28) e chamou os cansados: vinde a mim, e eu vos aliviarei (Mt 11:28). Na cruz ele concluiu a obra (Jo 19:30), e no sábado descansou no túmulo. Quem crê entra no seu repouso (Hb 4:3).',
  aplicar:['Você tem separado tempo de descanso e de culto, ou vive como escravo do trabalho? Que mudança prática pode fazer esta semana?','De que "obras" você precisa descansar, parando de tentar merecer o amor de Deus?']
 }});

/* ===================== 2. A Páscoa ===================== */
CAPS.push({...ERA, id:'f-pascoa', title:'Festa 2: a Páscoa do Senhor', ref:'Lv 23:4-5; Nm 9',
 scenes:[
  {place:'No mês primeiro, aos catorze', ref:'Lv 23:4-5; Êx 12:1-13', bg:'tabernaculo', cue:'sonho', flags:{noite:true, gente:[{...MOI, x:110}]},
   hot:[{n:'mes-primeiro',x:280,y:280,label:'O princípio dos meses'}], beats:[
    {who:'O Senhor', t:'No mês primeiro, aos catorze do mês, pela tarde, é a Páscoa do Senhor.', ref:'Lv 23:5'},
    {game:'lacuna', w:'catorze', ops:['sete','quarenta']},
    {nar:'No Egito, cada família tomou um cordeiro sem mácula, de um ano, guardou-o até o dia catorze, sacrificou-o à tarde e pôs o sangue nas ombreiras e na verga da porta.', ref:'Êx 12:3-7'},
    {who:'O Senhor', t:'E aquele sangue vos será por sinal nas casas em que estiverdes; vendo eu sangue, passarei por cima de vós.', ref:'Êx 12:13'},
    {game:'ordem', prompt:'Ponha a primeira Páscoa em ordem.', items:['Tomar um cordeiro sem mácula no dia dez','Guardá-lo até o dia catorze','Sacrificá-lo à tarde','Pôr o sangue nos umbrais','Comer assado, com pães asmos e ervas amargas'], ref:'Êx 12:3-8', done:'O cordeiro morreu no lugar do primogênito, e o sangue na porta era o sinal.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A segunda Páscoa', ref:'Nm 9:1-14', bg:'arraial', cue:'alianca', flags:{gente:[{...MOI, x:200},{id:'povo',nm:'Israelita',r:'laC',x:110}]},
   hot:[{n:'segunda-pascoa',x:290,y:270,label:'Ninguém fica de fora'}], beats:[
    {nar:'No deserto do Sinai, alguns homens estavam imundos por terem tocado num morto e não podiam celebrar a Páscoa no dia. Vieram a Moisés e perguntaram: por que seremos privados?', ref:'Nm 9:6-7'},
    {who:'Moisés', t:'Esperai, e ouvirei o que o Senhor vos ordenará.', ref:'Nm 9:8'},
    {nar:'O Senhor respondeu: quem estiver imundo ou em viagem longe celebrará a Páscoa no segundo mês, aos catorze dias, com pães asmos e ervas amargas. E o estrangeiro que quisesse celebrá-la também podia.', ref:'Nm 9:10-14'},
    {game:'lacuna', w:'segundo', ops:['sétimo','último']},
    {game:'texto', q:'O que Deus fez pelos que estavam impedidos de celebrar a Páscoa?', ops:['Deu uma segunda data, no segundo mês','Proibiu-os para sempre','Mandou que oferecessem ouro no lugar'], ref:'Nm 9:10-11', tip:'A graça abriu um caminho.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Cristo, nossa Páscoa', ref:'Lc 22:7-20; Jo 19:36; 1Co 5:7', bg:'tabernaculo', cue:'luto', flags:{noite:true, gente:[]},
   hot:[{n:'cordeiro-cristo',x:270,y:260,label:'O Cordeiro de Deus'}], beats:[
    {who:'Jesus', t:'Desejei muito comer convosco esta Páscoa, antes que padeça.', ref:'Lc 22:15'},
    {nar:'E, tomando o pão, havendo dado graças, partiu-o e deu-lho, dizendo: Isto é o meu corpo, que por vós é dado; fazei isto em memória de mim.', ref:'Lc 22:19'},
    {nar:'Na cruz, os soldados não quebraram as pernas de Jesus, para que se cumprisse a Escritura: Nenhum dos seus ossos será quebrado.', ref:'Jo 19:33,36; Êx 12:46'},
    {nar:'Porque Cristo, nossa páscoa, foi sacrificado por nós.', ref:'1Co 5:7'},
    {game:'lacuna', w:'páscoa', ops:['vitória','bandeira']},
    {game:'quem', ops:['O Senhor','Moisés','Jesus'], ref:'Êx 12; Nm 9; Lc 22', done:'A Páscoa que o Senhor instituiu, Moisés ensinou e Jesus cumpriu.', items:[
      {t:'Vendo eu sangue, passarei por cima de vós.', who:'O Senhor', ref:'Êx 12:13'},
      {t:'Esperai, e ouvirei o que o Senhor vos ordenará.', who:'Moisés', ref:'Nm 9:8'},
      {t:'Desejei muito comer convosco esta Páscoa.', who:'Jesus', ref:'Lc 22:15'},
      {t:'Fazei isto em memória de mim.', who:'Jesus', ref:'Lc 22:19'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Porque Cristo, nossa páscoa, foi sacrificado por nós', ref:'1Co 5:7'}
  ]}
 ],
 notes:{
  'mes-primeiro':{tipo:'teo', t:'O princípio dos meses', p:['Deus disse no Egito: este mesmo mês vos será o princípio dos meses (Êx 12:2). O mês da Páscoa (Abibe, depois chamado Nisã, março-abril) virou o primeiro do ano religioso. A vida de Israel recomeçou a contar a partir da redenção.','Mackintosh escreve que o cordeiro pascal era figura da morte de Cristo. Para o crente também é assim: a vida nova começa na cruz. Se alguém está em Cristo, nova criatura é (2Co 5:17).'], src:'Êx 12:1-14; 13:4; Dt 16:1; Et 3:7; 2Co 5:17; C. H. Mackintosh, Notas sobre Levítico 23.'},
  'segunda-pascoa':{tipo:'teo', t:'Ninguém fica de fora', p:['A lei era séria: quem estivesse impuro não podia comer a Páscoa. Mas Deus abriu uma segunda data para os impedidos (Nm 9:10-11), e o estrangeiro que se juntasse ao povo também podia celebrar (Nm 9:14; Êx 12:48).','Ao mesmo tempo, quem desprezasse a Páscoa sem motivo seria cortado do povo (Nm 9:13). A graça não é desculpa para descaso. Ezequias, séculos depois, usou essa lei para celebrar a Páscoa no segundo mês com todo Israel (2Cr 30:2-3,18-20).'], src:'Êx 12:43-49; Nm 9:1-14; 2Cr 30:1-20.'},
  'cordeiro-cristo':{tipo:'teo', t:'O Cordeiro de Deus', p:['João Batista apontou para Jesus: eis o Cordeiro de Deus, que tira o pecado do mundo (Jo 1:29). Jesus morreu na época da Páscoa (Jo 19:14), e nenhum osso dele foi quebrado, como o do cordeiro (Êx 12:46; Jo 19:36).','Na última Páscoa com os discípulos, Jesus deu ao pão e ao cálice um sentido novo: o meu corpo, o meu sangue, a nova aliança (Lc 22:19-20). A Ceia do Senhor é a Páscoa cristã: anunciamos a morte do Senhor até que venha (1Co 11:26).'], src:'Êx 12:46; Jo 1:29; 19:14,31-36; Lc 22:7-20; 1Co 5:7; 11:23-26; 1Pe 1:18-19.'}
 },
 endTitle:'Passarei por cima de vós', endText:'A Páscoa abre o ano de Israel: aos catorze do primeiro mês, o cordeiro sem mácula morria, e o sangue na porta livrava a casa. Deus abriu uma segunda Páscoa para os impedidos. E Jesus, na última Páscoa, deu o pão e o cálice: Cristo, nossa páscoa, foi sacrificado por nós.',
 events:[['O princípio dos meses','Êx 12:2'],['O cordeiro sem mácula','Êx 12:5'],['O sangue nos umbrais','Êx 12:7,13'],['A Páscoa do Senhor, aos catorze','Lv 23:5'],['A segunda Páscoa','Nm 9:11'],['Cristo, nossa páscoa','1Co 5:7']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eis o Cordeiro de Deus, que tira o pecado do mundo.','Jo 1:29'],['Nenhum dos seus ossos será quebrado.','Jo 19:36'],['Todas as vezes que comerdes este pão e beberdes este cálice, anunciais a morte do Senhor, até que venha.','1Co 11:26']]},
 promessa:{t:'Deus livra pelo sangue do Cordeiro', ref:'Êx 12:13; 1Pe 1:18-19'},
 versiculo:{v:'Porque Cristo, nossa páscoa, foi sacrificado por nós', ref:'1Co 5:7'},
 conversa:['Por que o mês da Páscoa virou o primeiro do ano? (Êx 12:2)','O que Deus fez por quem estava impuro no dia da Páscoa? (Nm 9:10-11)','O que Jesus fez na última Páscoa com os discípulos? (Lc 22:15-20)'],
 read:'Leiam Êxodo 12:1-13 e Lucas 22:14-20. Perguntem: o que a Ceia do Senhor tem a ver com a Páscoa?',
 estudo:{
  leitura:'Êxodo 12; Levítico 23:4-5; Números 9:1-14; Deuteronômio 16:1-7; Lucas 22:7-20; João 19:31-37; 1 Coríntios 5:7; 11:23-26',
  interpretar:[
   {q:'O que livrava uma casa na noite da Páscoa?',
    ops:['O sangue do cordeiro nos umbrais','A oração dos pais até a meia-noite','O pão sem fermento na mesa'],
    com:'Vendo eu sangue, passarei por cima de vós (Êx 12:13). Não era a nacionalidade nem as boas obras: era o sangue. Pedro diz que fomos resgatados com o precioso sangue de Cristo, como de um cordeiro imaculado (1Pe 1:18-19).', refs:'Êx 12:13,23; 1Pe 1:18-19'},
   {q:'Números 9 mostra uma "segunda Páscoa". O que isso revela sobre Deus?',
    com:'Que ele leva a sério a santidade, mas também abre caminho para quem quer se achegar e foi impedido. Os homens impuros não fingiram: perguntaram, e Moisés esperou a resposta de Deus (Nm 9:8). A graça abriu uma porta, e o estrangeiro também foi incluído (Nm 9:14).', refs:'Nm 9:6-14; 2Cr 30:18-20'},
   {q:'Segundo 1 Coríntios 11:26, o que fazemos ao participar da Ceia?',
    ops:['Anunciamos a morte do Senhor, até que ele venha','Repetimos o sacrifício de Cristo pelos nossos pecados','Lembramos a saída do Egito, como faziam os judeus'],
    com:'Todas as vezes que comerdes este pão e beberdes este cálice, anunciais a morte do Senhor, até que venha (1Co 11:26). A Ceia olha para trás, para a cruz, e para frente, para a volta de Cristo, como a Páscoa olhava para trás e esperava.', refs:'Lc 22:19-20; 1Co 11:23-26'}
  ],
  comparar:{t:'o cordeiro', passagens:[
    {ref:'Êx 12:5', t:'O cordeiro, ou cabrito, será sem mácula, um macho de um ano.'},
    {ref:'Is 53:7', t:'Como um cordeiro, foi levado ao matadouro.'},
    {ref:'Jo 1:29', t:'Eis o Cordeiro de Deus, que tira o pecado do mundo.'}],
   q:'O que essas passagens mostram?',
   com:'O cordeiro da Páscoa, o Servo de Isaías e Jesus apontado por João são a mesma linha. O cordeiro sem mácula morreu para que o primogênito vivesse; Jesus morreu para que nós vivêssemos.'},
  cristo:'Cristo é a nossa Páscoa (1Co 5:7). Ele é o Cordeiro sem mácula, morto na época da Páscoa, sem nenhum osso quebrado (Jo 19:36). O seu sangue faz o juízo passar por cima de nós (Êx 12:13; Rm 5:9). Na última Páscoa ele deu ao pão e ao cálice o sentido do seu corpo e do seu sangue. Até que ele venha, anunciamos a sua morte (1Co 11:26).',
  aplicar:['Na próxima Ceia, lembre da noite da Páscoa: o sangue na porta, o juízo que passou por cima. Agradeça por isso.','Há algo que você usa como "desculpa" para não se achegar a Deus? Números 9 mostra que ele abre caminho para quem pergunta.']
 }});

/* ===================== 3. Os pães asmos ===================== */
CAPS.push({...ERA, id:'f-asmos', title:'Festa 3: os pães asmos', ref:'Lv 23:6-8',
 scenes:[
  {place:'Sete dias sem fermento', ref:'Lv 23:6-8; Êx 12:15-20', bg:'tabernaculo', cue:'sonho', flags:{paes:true, gente:[{...ARAO, x:160}]},
   hot:[{n:'fermento',x:300,y:270,label:'O fermento'}], beats:[
    {who:'O Senhor', t:'E aos quinze dias deste mês é a Festa dos Pães Asmos do Senhor; sete dias comereis pães asmos.', ref:'Lv 23:6'},
    {game:'lacuna', w:'sete', ops:['três','quarenta']},
    {nar:'No primeiro dia tirareis o fermento das vossas casas; porque qualquer que comer pão levedado, desde o primeiro dia até ao sétimo dia, aquela alma será cortada de Israel.', ref:'Êx 12:15'},
    {nar:'No primeiro dia e no sétimo haveria santa convocação, e nenhuma obra servil se faria.', ref:'Lv 23:7-8'},
    {game:'texto', q:'Quando começava a Festa dos Pães Asmos?', ops:['Aos quinze do primeiro mês, logo depois da Páscoa','No sétimo mês','No dia de Pentecostes'], ref:'Lv 23:5-6', tip:'A Páscoa era no dia catorze.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pão de aflição', ref:'Êx 12:34,39; 13:6-10; Dt 16:3', bg:'tendas', cue:'luto', flags:{gente:POVO},
   hot:[{n:'pao-aflicao',x:200,y:250,label:'Pão de aflição'}], beats:[
    {nar:'O povo saiu do Egito levando a massa antes que levedasse; e cozeram bolos asmos, porque, sendo lançados do Egito, não se puderam deter.', ref:'Êx 12:34,39'},
    {nar:'Sete dias comerás pães asmos, pão de aflição, porquanto apressadamente saíste da terra do Egito; para que te lembres do dia da tua saída todos os dias da tua vida.', ref:'Dt 16:3'},
    {nar:'E naquele mesmo dia o farás saber a teu filho, dizendo: Isto é pelo que o Senhor me fez, quando eu saí do Egito.', ref:'Êx 13:8'},
    {game:'lacuna', w:'filho', ops:['rei','vizinho']},
    {game:'texto', q:'Por que o pão era chamado "pão de aflição"?', ops:['Lembrava a saída às pressas do Egito','Porque era amargo','Porque era proibido aos pobres'], ref:'Dt 16:3', tip:'Não deu tempo de a massa crescer.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Uma nova massa', ref:'1Co 5:6-8; Mt 16:6-12', bg:'arraial', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'nova-massa',x:200,y:250,label:'Sinceridade e verdade'}], beats:[
    {nar:'Não sabeis que um pouco de fermento faz levedar toda a massa? Alimpai-vos, pois, do fermento velho, para que sejais uma nova massa, assim como estais sem fermento.', ref:'1Co 5:6-7'},
    {nar:'Pelo que façamos festa, não com o fermento velho, nem com o fermento da maldade e da malícia, mas com os asmos da sinceridade e da verdade.', ref:'1Co 5:8'},
    {game:'lacuna', w:'sinceridade', ops:['riqueza','força']},
    {who:'Jesus', t:'Adverti e acautelai-vos do fermento dos fariseus e dos saduceus.', ref:'Mt 16:6'},
    {game:'classificar', prompt:'Fermento velho ou pães asmos?', cats:['Fermento velho','Asmos'], ref:'1Co 5:8; Lc 12:1', done:'O fermento se espalha devagar e toma toda a massa. A vida nova é sinceridade e verdade.', items:[
      {t:'Maldade', c:'Fermento velho', ref:'1Co 5:8'},
      {t:'Malícia', c:'Fermento velho', ref:'1Co 5:8'},
      {t:'Hipocrisia', c:'Fermento velho', ref:'Lc 12:1'},
      {t:'Sinceridade', c:'Asmos', ref:'1Co 5:8'},
      {t:'Verdade', c:'Asmos', ref:'1Co 5:8'}]},
    {game:'ordem', prompt:'Ponha os dias do primeiro mês em ordem.', items:['Dia 10: escolher o cordeiro','Dia 14: a Páscoa','Dia 15: começam os pães asmos','O dia seguinte ao sábado: as primícias','Dia 21: termina a festa'], ref:'Êx 12; Lv 23:5-11', done:'Primeiro o sangue, depois a vida sem fermento: a santidade vem depois da redenção.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Façamos festa com os asmos da sinceridade e da verdade', ref:'1Co 5:8'}
  ]}
 ],
 notes:{
  fermento:{tipo:'teo', t:'O fermento', p:['O fermento é um pedaço de massa velha que faz toda a massa nova crescer. Na Bíblia, quase sempre é figura do mal que se espalha em silêncio: a hipocrisia (Lc 12:1), o falso ensino (Mt 16:12; Gl 5:9), a maldade e a malícia (1Co 5:8). Há uma exceção: Jesus usa o fermento numa parábola para mostrar o crescimento do Reino (Mt 13:33).','A Páscoa e os pães asmos andam juntos: Mackintosh lembra que a festa durava sete dias, um número completo, como figura de toda a vida do crente. A Páscoa foi um dia; a vida sem fermento é para todos os dias.'], src:'Êx 12:15-20; Lv 2:11; Mt 13:33; 16:6-12; Lc 12:1; 1Co 5:6-8; Gl 5:9; C. H. Mackintosh, Notas sobre Levítico 23.'},
  'pao-aflicao':{tipo:'hist', t:'Pão de aflição', p:['O pão asmo era pão sem fermento, achatado e simples, assado rápido. Lembrava que o povo saiu do Egito às pressas, sem tempo para a massa crescer (Êx 12:39; Dt 16:3).','A festa era também uma aula em família: o pai explicava ao filho, isto é pelo que o Senhor me fez (Êx 13:8). Até hoje, na ceia da Páscoa judaica, as crianças fazem perguntas e os pais contam a história.'], src:'Êx 12:34-39; 13:3-10; Dt 16:3-8.'},
  'nova-massa':{tipo:'teo', t:'Sinceridade e verdade', p:['Paulo fala aos coríntios como quem já está "sem fermento" (1Co 5:7): em Cristo, são uma massa nova. Por isso devem tirar o fermento velho. Primeiro Deus nos faz novos, depois nos chama a viver como novos.','Matthew Henry lembra que os sete dias de festa não eram dias ociosos, gastos em brincadeiras. A vida cristã é uma festa contínua, celebrada com sinceridade e verdade.'], src:'1Co 5:6-8; 2Co 5:17; Ef 4:22-24; Matthew Henry, Comentário sobre Levítico 23.'}
 },
 endTitle:'Sem fermento', endText:'Logo depois da Páscoa, por sete dias, Israel comia pão sem fermento e tirava o fermento das casas. Era o pão de aflição, lembrança da saída às pressas do Egito e lição para os filhos. Paulo aplica: Cristo, nossa páscoa, foi sacrificado; por isso, façamos festa com os asmos da sinceridade e da verdade.',
 events:[['Aos quinze, a Festa dos Pães Asmos','Lv 23:6'],['O fermento tirado das casas','Êx 12:15'],['A massa levada antes de levedar','Êx 12:34'],['Isto é pelo que o Senhor me fez','Êx 13:8'],['Pão de aflição','Dt 16:3'],['Uma nova massa','1Co 5:7']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Um pouco de fermento faz levedar toda a massa.','1Co 5:6'],['Acautelai-vos do fermento dos fariseus, que é a hipocrisia.','Lc 12:1'],['Se alguém está em Cristo, nova criatura é.','2Co 5:17']]},
 promessa:{t:'Deus faz do seu povo uma massa nova', ref:'1Co 5:7; 2Co 5:17'},
 versiculo:{v:'Façamos festa com os asmos da sinceridade e da verdade', ref:'1Co 5:8'},
 conversa:['Por quantos dias se comia pão sem fermento, e quando começava? (Lv 23:6)','Por que o pão asmo era chamado pão de aflição? (Dt 16:3)','O que Paulo chama de "fermento velho"? (1Co 5:8)'],
 read:'Leiam Êxodo 12:15-20 e 1 Coríntios 5:6-8. Perguntem: que "fermento velho" precisa sair da minha casa?',
 estudo:{
  leitura:'Êxodo 12:15-20,34-39; 13:3-10; Levítico 23:6-8; Deuteronômio 16:3-8; Mateus 16:6-12; 1 Coríntios 5:6-8',
  interpretar:[
   {q:'A Festa dos Pães Asmos vinha logo depois da Páscoa. O que essa ordem ensina?',
    ops:['Que a santidade vem depois da redenção, como resposta a ela','Que a santidade vem antes da redenção, como preço dela','Que as duas festas não têm nenhuma relação entre si'],
    com:'Primeiro o sangue do cordeiro (dia 14), depois sete dias sem fermento (dias 15 a 21). Deus não disse: tirem o fermento e eu os livro. Ele livrou, e então chamou a uma vida nova. Paulo segue a mesma ordem: estais sem fermento... alimpai-vos (1Co 5:7).', refs:'Lv 23:5-6; 1Co 5:7; Tt 2:11-14'},
   {q:'Por que o fermento é uma boa figura do pecado?',
    com:'Porque começa pequeno, se espalha em silêncio e toma tudo. Um pouco de fermento faz levedar toda a massa (1Co 5:6). Jesus avisou contra o fermento dos fariseus, a hipocrisia (Lc 12:1). O pecado tolerado não fica parado: cresce. Por isso a casa devia ser varrida de todo fermento.', refs:'1Co 5:6; Gl 5:9; Lc 12:1'},
   {q:'O que o pai devia dizer ao filho durante a festa (Êx 13:8)?',
    ops:['Isto é pelo que o Senhor me fez, quando eu saí do Egito','Isto é para que não fiques doente durante a viagem pelo deserto','Isto é o que os egípcios comiam quando éramos escravos deles'],
    com:'Isto é pelo que o Senhor me fez (Êx 13:8). A fé era passada como testemunho pessoal: o que Deus fez por mim. As festas eram escola para as crianças. Isso protegia a geração seguinte de "não conhecer o Senhor" (Jz 2:10).', refs:'Êx 13:8-10,14; Dt 6:20-25; Jz 2:10'}
  ],
  comparar:{t:'o fermento', passagens:[
    {ref:'Êx 12:15', t:'No primeiro dia tirareis o fermento das vossas casas.'},
    {ref:'Lc 12:1', t:'Acautelai-vos do fermento dos fariseus, que é a hipocrisia.'},
    {ref:'1Co 5:8', t:'Com os asmos da sinceridade e da verdade.'}],
   q:'O que essas passagens mostram?',
   com:'Israel tirava o fermento das casas; Jesus aponta o fermento escondido no coração religioso; Paulo chama a igreja a viver com sinceridade e verdade. A festa de sete dias virou um modo de vida.'},
  cristo:'Cristo, nossa páscoa, foi sacrificado por nós; por isso, façamos festa (1Co 5:7-8). Ele é o pão sem fermento, sem nenhum pecado (Hb 4:15), o pão da vida (Jo 6:35). Por causa dele somos uma massa nova (2Co 5:17). E o seu Espírito nos ensina a tirar o fermento velho da hipocrisia e da malícia.',
  aplicar:['Que "fermento" pequeno você tem tolerado e que está se espalhando? Leve isso a Deus em oração.','Conte a alguém mais novo, como o pai de Êxodo 13:8, algo que o Senhor fez por você.']
 }});

/* ===================== 4. As primícias ===================== */
CAPS.push({...ERA, id:'f-primicias', title:'Festa 4: as primícias', ref:'Lv 23:9-14',
 scenes:[
  {place:'O molho movido perante o Senhor', ref:'Lv 23:9-11', bg:'cevada', cue:'sonho', flags:{feixes:true, gente:[{...ARAO, x:200}]},
   hot:[{n:'dia-seguinte',x:300,y:280,label:'O dia seguinte ao sábado'}], beats:[
    {who:'O Senhor', t:'Quando houverdes entrado na terra que vos hei de dar e segardes a sua sega, então, trareis um molho das primícias da vossa sega ao sacerdote.', ref:'Lv 23:10'},
    {game:'lacuna', w:'molho', ops:['cordeiro','vaso']},
    {nar:'E ele moverá o molho perante o Senhor, para que sejais aceitos; ao seguinte dia do sábado o moverá o sacerdote.', ref:'Lv 23:11'},
    {game:'texto', q:'Em que dia o sacerdote movia o molho das primícias?', ops:['No dia seguinte ao sábado','No próprio sábado','No dia da Páscoa'], ref:'Lv 23:11', tip:'O primeiro dia da semana.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Até àquele mesmo dia', ref:'Lv 23:12-14; Js 5:10-12', bg:'jerico', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'mana-cessou',x:290,y:270,label:'E cessou o maná'}], beats:[
    {nar:'Com o molho, ofereciam um cordeiro sem mancha em holocausto, flor de farinha com azeite e vinho de libação.', ref:'Lv 23:12-13'},
    {nar:'E não comereis pão, nem trigo tostado, nem espigas verdes, até àquele mesmo dia em que trouxerdes a oferta do vosso Deus.', ref:'Lv 23:14'},
    {nar:'Em Gilgal, perto de Jericó, Israel celebrou a Páscoa; e no dia seguinte comeram do trigo da terra. E cessou o maná no dia seguinte, depois que comeram do trigo da terra.', ref:'Js 5:10-12'},
    {game:'lacuna', w:'maná', ops:['pão','vinho']},
    {game:'texto', q:'O que o povo não podia comer antes de oferecer as primícias?', ops:['Nada da nova colheita','Só a carne do cordeiro','Só o maná'], ref:'Lv 23:14', tip:'O primeiro era de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'As primícias dos que dormem', ref:'Mc 16:1-6; 1Co 15:20-23', bg:'cevada', cue:'abraao', flags:{feixes:true, gente:[]},
   hot:[{n:'primicias-ressurreicao',x:200,y:250,label:'Cristo, as primícias'}], beats:[
    {nar:'Passado o sábado, no primeiro dia da semana, muito de madrugada, as mulheres foram ao sepulcro; e o anjo lhes disse: Buscais a Jesus, o Nazareno, que foi crucificado; já ressuscitou, não está aqui.', ref:'Mc 16:1-6'},
    {nar:'Mas, agora, Cristo ressuscitou dos mortos e foi feito as primícias dos que dormem.', ref:'1Co 15:20'},
    {game:'lacuna', w:'primícias', ops:['último','juiz']},
    {nar:'Mas cada um por sua ordem: Cristo, as primícias; depois, os que são de Cristo, na sua vinda.', ref:'1Co 15:23'},
    {game:'classificar', prompt:'Figura em Levítico ou cumprimento em Cristo?', cats:['Levítico','Em Cristo'], ref:'Lv 23; 1Co 15', done:'O molho no dia seguinte ao sábado era a sombra; Cristo ressuscitado é o corpo.', items:[
      {t:'O molho movido no dia seguinte ao sábado', c:'Levítico', ref:'Lv 23:11'},
      {t:'Ressuscitou no primeiro dia da semana', c:'Em Cristo', ref:'Mc 16:2'},
      {t:'Para que sejais aceitos', c:'Levítico', ref:'Lv 23:11'},
      {t:'Aceitos no Amado', c:'Em Cristo', ref:'Ef 1:6'},
      {t:'O primeiro molho garante a colheita', c:'Levítico', ref:'Lv 23:10'},
      {t:'Depois, os que são de Cristo', c:'Em Cristo', ref:'1Co 15:23'}]},
    {game:'ordem', prompt:'Ponha os dias da semana da Páscoa em ordem.', items:['A Páscoa: o Cordeiro é morto','O sábado: descanso no túmulo','O dia seguinte ao sábado: as primícias'], ref:'Lv 23:5-11; Mc 15–16', done:'Morte, descanso e ressurreição: o calendário de Levítico 23 foi cumprido em três dias.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Cristo ressuscitou dos mortos e foi feito as primícias dos que dormem', ref:'1Co 15:20'}
  ]}
 ],
 notes:{
  'dia-seguinte':{tipo:'teo', t:'O dia seguinte ao sábado', p:['O molho das primícias era o primeiro feixe da cevada, a primeira colheita do ano. O sacerdote o movia diante do Senhor no dia seguinte ao sábado da semana da Páscoa: o primeiro dia da semana (Lv 23:11).','O molho era oferecido "para que sejais aceitos" (Lv 23:11). Mackintosh chama essa ordenança de bela figura da ressurreição de Cristo. O povo era aceito por causa do primeiro molho; nós somos aceitos no Amado (Ef 1:6).'], src:'Lv 23:9-14; Ef 1:6; C. H. Mackintosh, Notas sobre Levítico 23.'},
  'mana-cessou':{tipo:'hist', t:'E cessou o maná', p:['Esta festa só podia ser guardada "quando houverdes entrado na terra" (Lv 23:10). A primeira vez foi em Gilgal, com Josué: no dia seguinte à Páscoa comeram do trigo da terra, e o maná cessou (Js 5:10-12).','Matthew Henry nota que, ao oferecer as primícias, eles ganharam o direito ao trigo novo, e o maná não era mais necessário. O pão do deserto deu lugar ao fruto da promessa. O primeiro de tudo era de Deus: honra ao Senhor com as primícias de toda a tua renda (Pv 3:9).'], src:'Lv 23:10-14; Js 5:10-12; Pv 3:9-10; Matthew Henry, Comentário sobre Levítico 23.'},
  'primicias-ressurreicao':{tipo:'teo', t:'Cristo, as primícias', p:['Jesus ressuscitou no primeiro dia da semana, o dia seguinte ao sábado da Páscoa, exatamente o dia em que o molho das primícias era movido no templo (Mc 16:2; Lv 23:11). Matthew Henry chama atenção para isso.','As primícias garantiam o resto da colheita. A ressurreição de Cristo é a garantia da nossa: Cristo, as primícias; depois, os que são de Cristo, na sua vinda (1Co 15:23). Os crentes também são chamados primícias (Tg 1:18; Rm 8:23): o começo da nova criação.'], src:'Lv 23:10-11; Mc 16:1-6; 1Co 15:20-23; Rm 8:23; Tg 1:18; Ap 14:4.'}
 },
 endTitle:'As primícias', endText:'No dia seguinte ao sábado da Páscoa, o sacerdote movia diante do Senhor o primeiro molho da colheita, e ninguém comia da colheita nova antes disso. Em Gilgal, a festa marcou o fim do maná. E, no primeiro dia da semana, Cristo ressuscitou: as primícias dos que dormem.',
 events:[['O primeiro molho da colheita','Lv 23:10'],['Movido no dia seguinte ao sábado','Lv 23:11'],['Nada da colheita nova antes','Lv 23:14'],['Cessou o maná em Gilgal','Js 5:12'],['Ressuscitou no primeiro dia da semana','Mc 16:2'],['Cristo, as primícias','1Co 15:20']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Cristo ressuscitou dos mortos e foi feito as primícias dos que dormem.','1Co 15:20'],['Nós mesmos, que temos as primícias do Espírito, também gememos em nós mesmos, esperando a adoção.','Rm 8:23'],['Para que fôssemos como primícias das suas criaturas.','Tg 1:18']]},
 promessa:{t:'A ressurreição de Cristo garante a dos seus', ref:'Lv 23:10-11; 1Co 15:20-23'},
 versiculo:{v:'Cristo ressuscitou dos mortos e foi feito as primícias dos que dormem', ref:'1Co 15:20'},
 conversa:['Em que dia o molho das primícias era oferecido? (Lv 23:11)','O que aconteceu com o maná em Gilgal? (Js 5:10-12)','Por que Paulo chama Cristo de "as primícias dos que dormem"? (1Co 15:20-23)'],
 read:'Leiam Levítico 23:9-14 e 1 Coríntios 15:20-23. Perguntem: o que a ressurreição de Jesus garante para mim?',
 estudo:{
  leitura:'Levítico 23:9-14; Josué 5:10-12; Provérbios 3:9-10; Marcos 16:1-8; 1 Coríntios 15:12-26; Tiago 1:18',
  interpretar:[
   {q:'Por que o povo não podia comer da colheita nova antes de oferecer as primícias?',
    ops:['Porque o primeiro era de Deus, e reconhecia que a colheita vinha dele','Porque a colheita nova ainda estava verde e podia fazer mal à saúde do povo','Porque os sacerdotes precisavam vender primeiro a parte deles na feira'],
    com:'Não comereis... até àquele mesmo dia em que trouxerdes a oferta (Lv 23:14). O primeiro feixe ia para Deus, como reconhecimento de que toda a colheita era dele. Provérbios aplica: honra ao Senhor com as primícias de toda a tua renda (Pv 3:9).', refs:'Lv 23:14; Êx 23:19; Pv 3:9-10'},
   {q:'Como a festa das primícias se cumpriu em Cristo?',
    com:'Jesus morreu na Páscoa, descansou no sepulcro no sábado e ressuscitou no dia seguinte ao sábado, o dia das primícias (Lv 23:11; Mc 16:2). Ele é o primeiro molho da grande colheita da ressurreição. E assim como as primícias faziam o povo ser aceito, nós somos aceitos nele (Ef 1:6).', refs:'Lv 23:5-11; Mc 16:1-6; 1Co 15:20; Ef 1:6'},
   {q:'Segundo 1 Coríntios 15:23, o que vem depois de Cristo, as primícias?',
    ops:['A ressurreição dos que são de Cristo, na sua vinda','A destruição de todos os que já morreram na fé, sem volta','Uma nova festa das colheitas na cidade de Jerusalém'],
    com:'Cristo, as primícias; depois, os que são de Cristo, na sua vinda (1Co 15:23). As primícias são o começo da colheita, não o fim. A ressurreição de Jesus é a garantia de que todos os que são dele também ressuscitarão.', refs:'1Co 15:20-23,51-57; 1Ts 4:14'}
  ],
  comparar:{t:'primícias', passagens:[
    {ref:'Lv 23:10-11', t:'Um molho das primícias... ao seguinte dia do sábado o moverá o sacerdote.'},
    {ref:'1Co 15:20', t:'Cristo ressuscitou dos mortos e foi feito as primícias dos que dormem.'},
    {ref:'Tg 1:18', t:'Para que fôssemos como primícias das suas criaturas.'}],
   q:'O que essas passagens mostram?',
   com:'O primeiro molho garantia a colheita inteira. A ressurreição de Cristo é as primícias: garante a ressurreição de todos os que são dele. E os crentes também são primícias: o começo da nova criação de Deus.'},
  cristo:'No dia seguinte ao sábado da Páscoa, enquanto o sacerdote movia o primeiro molho no templo, Cristo ressuscitou. Ele é as primícias dos que dormem (1Co 15:20). Assim como o primeiro feixe garantia a colheita, a sua ressurreição garante a nossa (1Co 15:23). E, por ele, somos aceitos diante de Deus (Ef 1:6).',
  aplicar:['O que significa dar a Deus "as primícias" do seu tempo, do seu dinheiro e do seu dia? Escolha uma coisa para começar.','Pense em alguém que você perdeu e que morreu em Cristo. Leia 1 Coríntios 15:20-23 e agradeça pela esperança da ressurreição.']
 }});

/* ===================== 5. Pentecostes ===================== */
CAPS.push({...ERA, id:'f-pentecostes', title:'Festa 5: Pentecostes, a festa das semanas', ref:'Lv 23:15-22',
 scenes:[
  {place:'Contareis cinquenta dias', ref:'Lv 23:15-21', bg:'cevada', cue:'sonho', flags:{feixes:true, gente:[{...ARAO, x:200}]},
   hot:[{n:'dois-paes',x:120,y:260,label:'Dois pães levedados'}], beats:[
    {who:'O Senhor', t:'Até ao dia seguinte ao sétimo sábado, contareis cinquenta dias; então, oferecereis nova oferta de manjares ao Senhor.', ref:'Lv 23:16'},
    {nar:'Das vossas habitações trareis dois pães de movimento, de duas dízimas de flor de farinha; levedados se cozerão; primícias são ao Senhor.', ref:'Lv 23:17'},
    {game:'lacuna', w:'levedados', ops:['queimados','amargos']},
    {nar:'Com os pães ofereciam sete cordeiros, um novilho e dois carneiros em holocausto, um bode pelo pecado e dois cordeiros em sacrifício pacífico.', ref:'Lv 23:18-19'},
    {game:'texto', q:'Que diferença havia entre os pães de Pentecostes e os pães da Páscoa?', ops:['Os de Pentecostes eram levedados; os da Páscoa, sem fermento','Não havia diferença','Os de Pentecostes eram de cevada queimada'], ref:'Lv 23:6,17', tip:'Releia o versículo 17.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os cantos do campo', ref:'Lv 23:22; Rt 2:23', bg:'cevada', cue:'alianca', flags:{feixes:true, belem:true, gente:[{id:'rute',nm:'Rute',k:'woman',r:'laB',x:150}]},
   hot:[{n:'pentecostes-rute',x:300,y:280,label:'Rute e as semanas'}], beats:[
    {who:'O Senhor', t:'E, quando segardes a sega da vossa terra, não acabarás de segar os cantos do teu campo, nem colherás as espigas caídas da tua sega; para o pobre e para o estrangeiro as deixarás.', ref:'Lv 23:22'},
    {game:'lacuna', w:'estrangeiro', ops:['rei','sacerdote']},
    {nar:'Rute, a moabita, ficou com as moças de Boaz, colhendo, até que a sega das cevadas e a sega do trigo se acabaram.', ref:'Rt 2:23'},
    {game:'texto', q:'Por que a lei das espigas aparece justamente na festa de Pentecostes?', ops:['Porque a alegria da colheita devia incluir o pobre e o estrangeiro','Por acaso','Porque Pentecostes era uma festa de jejum'], ref:'Lv 23:22', tip:'A festa não era só para quem tinha campo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Cumprindo-se o dia de Pentecostes', ref:'At 2:1-41', bg:'tendas', cue:'abraao', flags:{gente:POVO},
   hot:[{n:'tres-mil',x:200,y:250,label:'Três mil almas'}], beats:[
    {nar:'E, cumprindo-se o dia de Pentecostes, estavam todos concordemente no mesmo lugar. E de repente veio do céu um som, como de um vento veemente e impetuoso.', ref:'At 2:1-2'},
    {nar:'E foram vistas por eles línguas repartidas, como que de fogo, as quais pousaram sobre cada um deles. E todos foram cheios do Espírito Santo.', ref:'At 2:3-4'},
    {game:'lacuna', w:'Espírito', ops:['vinho','medo']},
    {who:'Pedro', t:'Arrependei-vos, e cada um de vós seja batizado em nome de Jesus Cristo para perdão dos pecados, e recebereis o dom do Espírito Santo.', ref:'At 2:38'},
    {nar:'De sorte que foram batizados os que de bom grado receberam a sua palavra; e, naquele dia, agregaram-se quase três mil almas.', ref:'At 2:41'},
    {game:'ordem', prompt:'Ponha as festas da primavera em ordem.', items:['A Páscoa','Os pães asmos','As primícias','Cinquenta dias contados','Pentecostes'], ref:'Lv 23:5-16', done:'Cruz, ressurreição e Espírito: as festas da primavera se cumpriram na ordem certa.'},
    {game:'quem', ops:['O Senhor','Pedro'], ref:'Lv 23; At 2', done:'O Senhor marcou a festa; no dia dela, Pedro pregou e o Espírito colheu as primícias da igreja.', items:[
      {t:'Contareis cinquenta dias.', who:'O Senhor', ref:'Lv 23:16'},
      {t:'Para o pobre e para o estrangeiro as deixarás.', who:'O Senhor', ref:'Lv 23:22'},
      {t:'Arrependei-vos, e cada um de vós seja batizado.', who:'Pedro', ref:'At 2:38'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E todos foram cheios do Espírito Santo', ref:'At 2:4'}
  ]}
 ],
 notes:{
  'dois-paes':{tipo:'teo', t:'Dois pães levedados', p:['Pentecostes ("quinquagésimo", em grego) é a festa das semanas: sete semanas depois das primícias (Lv 23:15-16; Dt 16:9-10). Era a festa da colheita do trigo. A oferta principal eram dois pães levedados, a única oferta de manjares com fermento que chegava ao altar como primícias (Lv 23:17; compare Lv 2:11).','Mackintosh chama Pentecostes de figura do povo de Deus reunido pelo Espírito Santo. Ele explica o fermento assim: nenhum poder do Espírito podia apagar o fato de que havia mal no povo de Deus. Por isso os pães vinham com um sacrifício pelo pecado (Lv 23:19). Muitos intérpretes veem nos dois pães judeus e gentios num só corpo (Ef 2:14-16).'], src:'Lv 2:11; 23:15-21; Dt 16:9-12; Ef 2:14-16; C. H. Mackintosh, Notas sobre Levítico 23.'},
  'pentecostes-rute':{tipo:'hist', t:'Rute e as semanas', p:['A lei das espigas foi repetida no meio da festa de Pentecostes (Lv 23:22): a alegria da colheita devia alcançar o pobre e o estrangeiro. Rute colheu nos campos de Boaz durante as colheitas da cevada e do trigo, exatamente o tempo entre as primícias e Pentecostes (Rt 1:22; 2:23).','Por isso, na tradição judaica, o livro de Rute é lido em Shavuot (Pentecostes). A tradição também ligou a festa à entrega da lei no Sinai, que aconteceu no terceiro mês (Êx 19:1); essa ligação vem da tradição, não do texto de Levítico.'], src:'Êx 19:1; Lv 23:15-22; Dt 16:9-12; Rt 1:22; 2:23.'},
  'tres-mil':{tipo:'teo', t:'Três mil almas', p:['No Sinai, quando o povo fez o bezerro de ouro, caíram cerca de três mil homens (Êx 32:28). No Pentecostes de Atos, quase três mil almas foram salvas (At 2:41). Paulo diz que a letra mata, e o Espírito vivifica (2Co 3:6).','Matthew Henry repete o bispo Patrick: naquele dia os apóstolos apresentaram a Deus as primícias da igreja cristã. As primícias da ressurreição (Cristo) vieram cinquenta dias antes; agora vinham as primícias da colheita do Espírito.'], src:'Êx 32:28; At 2:1-41; 2Co 3:6; Rm 8:23; Matthew Henry, Comentário sobre Levítico 23.'}
 },
 endTitle:'Cinquenta dias depois', endText:'Sete semanas depois das primícias, Israel oferecia dois pães levedados, as primícias do trigo, e devia deixar os cantos do campo para o pobre e o estrangeiro. No dia de Pentecostes depois da ressurreição, o Espírito Santo desceu, Pedro pregou e quase três mil almas foram agregadas: as primícias da igreja.',
 events:[['Sete semanas contadas','Lv 23:15'],['Dois pães levedados','Lv 23:17'],['Os cantos do campo para o pobre','Lv 23:22'],['Rute colhe até a sega do trigo','Rt 2:23'],['O Espírito desce em Pentecostes','At 2:1-4'],['Quase três mil almas','At 2:41']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E todos foram cheios do Espírito Santo.','At 2:4'],['Pois todos nós fomos batizados em um Espírito, formando um corpo, quer judeus, quer gregos.','1Co 12:13'],['A letra mata, e o espírito vivifica.','2Co 3:6']]},
 promessa:{t:'Deus derrama o seu Espírito e ajunta o seu povo', ref:'Jl 2:28; At 2:16-18'},
 versiculo:{v:'E todos foram cheios do Espírito Santo', ref:'At 2:4'},
 conversa:['Quantos dias se contavam até Pentecostes? (Lv 23:16)','Por que os pães de Pentecostes eram levedados? (Lv 23:17-19)','O que aconteceu no dia de Pentecostes em Atos 2? (At 2:1-4,41)'],
 read:'Leiam Levítico 23:15-22 e Atos 2:1-4,37-41. Perguntem: o que o Espírito Santo faz quando vem sobre o povo de Deus?',
 estudo:{
  leitura:'Levítico 23:15-22; Deuteronômio 16:9-12; Rute 2; Joel 2:28-32; Atos 2; 1 Coríntios 12:12-13',
  interpretar:[
   {q:'Os pães de Pentecostes eram levedados (Lv 23:17). O que isso pode ensinar?',
    ops:['Que Deus aceita um povo ainda imperfeito, por causa do sacrifício oferecido junto','Que Deus deixou de se importar com o pecado do povo depois que a colheita terminou','Que o fermento sempre representa uma coisa boa em todas as passagens da Bíblia'],
    com:'Os pães com fermento eram oferecidos junto com um bode pelo pecado e cordeiros (Lv 23:19). Mackintosh diz que o poder do Espírito não apagava o fato de que havia mal no povo de Deus. A igreja nasce cheia do Espírito, mas ainda é feita de pecadores aceitos pelo sacrifício de Cristo.', refs:'Lv 23:17-20; 1Jo 1:8-9'},
   {q:'Por que Deus pôs a lei das espigas para o pobre dentro da festa de Pentecostes?',
    com:'Porque a festa da colheita não era só para quem tinha campo. Deuteronômio manda alegrar-se com o servo, o levita, o estrangeiro, o órfão e a viúva (Dt 16:11). Em Atos, a igreja cheia do Espírito também repartia com quem tinha necessidade (At 2:44-45).', refs:'Lv 23:22; Dt 16:11-12; At 2:44-47'},
   {q:'Como Pentecostes se cumpriu em Atos 2?',
    ops:['O Espírito desceu sobre os discípulos e três mil foram salvos','O povo levou os pães ao templo e recebeu uma nova lei','Os discípulos fugiram de Jerusalém com medo do povo'],
    com:'Cumprindo-se o dia de Pentecostes... todos foram cheios do Espírito Santo (At 2:1,4). Cinquenta dias depois da ressurreição (as primícias), veio a primeira grande colheita: quase três mil almas (At 2:41). Pedro explicou que se cumpria a promessa de Joel (At 2:16-17).', refs:'Jl 2:28-32; At 2:1-41'}
  ],
  comparar:{t:'três mil', passagens:[
    {ref:'Êx 32:28', t:'E caíram do povo, naquele dia, uns três mil homens.'},
    {ref:'At 2:41', t:'Naquele dia, agregaram-se quase três mil almas.'},
    {ref:'2Co 3:6', t:'A letra mata, e o espírito vivifica.'}],
   q:'O que essas passagens mostram?',
   com:'No Sinai, a lei quebrada trouxe morte a três mil. No Pentecostes, o Espírito trouxe vida a três mil. A lei mostra o pecado; o Espírito dá vida nova a quem crê.'},
  cristo:'Cristo ressuscitou como as primícias, e cinquenta dias depois enviou o Espírito prometido (At 2:33). O Espírito ajuntou o povo de Deus como os dois pães de Pentecostes: imperfeito, mas aceito pelo sacrifício de Cristo. Judeus e gentios formam um só corpo (1Co 12:13), e a colheita continua até o fim (Mt 9:37-38).',
  aplicar:['Peça a Deus a plenitude do Espírito Santo para esta semana, para viver e falar de Cristo (At 1:8; Ef 5:18).','Quem é o "pobre e estrangeiro" perto de você com quem você pode repartir a sua colheita?']
 }});

/* ===================== 6. As trombetas ===================== */
CAPS.push({...ERA, id:'f-trombetas', title:'Festa 6: as trombetas', ref:'Lv 23:23-25',
 scenes:[
  {place:'Memória da jubilação', ref:'Lv 23:23-25', bg:'tabernaculo', cue:'alianca', flags:{shofar:true, gente:[{...ARAO, x:160}]},
   hot:[{n:'setimo-mes',x:120,y:260,label:'O sétimo mês'}], beats:[
    {who:'O Senhor', t:'No mês sétimo, ao primeiro do mês, tereis descanso, memória da jubilação, santa convocação.', ref:'Lv 23:24'},
    {game:'lacuna', w:'sétimo', ops:['primeiro','décimo']},
    {nar:'Nenhuma obra servil fareis, mas oferecereis oferta queimada ao Senhor.', ref:'Lv 23:25'},
    {nar:'Números 29 chama esse dia de "dia de jubilação": o dia de tocar as trombetas.', ref:'Nm 29:1'},
    {game:'texto', q:'Em que dia era a festa das trombetas?', ops:['No primeiro dia do sétimo mês','No dia catorze do primeiro mês','No dia cinquenta'], ref:'Lv 23:24', tip:'Abria o mês das grandes festas do outono.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Duas trombetas de prata', ref:'Nm 10:1-10', bg:'tabernaculo', cue:'abraao', flags:{shofar:true, prata:true, gente:[{...MOI, x:160}]},
   hot:[{n:'trombetas-prata',x:200,y:240,label:'Para que serviam'}], beats:[
    {who:'O Senhor', t:'Faze-te duas trombetas de prata; de obra batida as farás; e te servirão para a convocação da congregação e para a partida dos arraiais.', ref:'Nm 10:2'},
    {game:'lacuna', w:'prata', ops:['bronze','madeira']},
    {nar:'Quando sairdes à peleja, tocareis as trombetas, e perante o Senhor, vosso Deus, haverá lembrança de vós. Também nos dias da vossa alegria e nas vossas solenidades as tocareis.', ref:'Nm 10:9-10'},
    {game:'classificar', prompt:'Para que se tocava a trombeta?', cats:['Ajuntar o povo','Partir','Guerra','Festa'], ref:'Nm 10:2-10', done:'A trombeta chamava, guiava, alertava e alegrava: era a voz de Deus organizando o seu povo.', items:[
      {t:'Convocar a congregação à porta da tenda', c:'Ajuntar o povo', ref:'Nm 10:3'},
      {t:'Os arraiais do oriente se moverem', c:'Partir', ref:'Nm 10:5'},
      {t:'Contra o inimigo que vos aperta', c:'Guerra', ref:'Nm 10:9'},
      {t:'Nos dias da vossa alegria e nas luas novas', c:'Festa', ref:'Nm 10:10'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A trombeta de Deus', ref:'Is 27:13; 1Co 15:51-52; 1Ts 4:16-17', bg:'ceu', cue:'sonho', flags:{gente:[]},
   hot:[{n:'ultima-trombeta',x:200,y:250,label:'A última trombeta'}], beats:[
    {nar:'E será, naquele dia, que se tocará uma grande trombeta, e os que andavam perdidos pela terra da Assíria e os que foram desterrados para a terra do Egito tornarão a vir e adorarão ao Senhor.', ref:'Is 27:13'},
    {nar:'Porque o mesmo Senhor descerá do céu com alarido, e com voz de arcanjo, e com a trombeta de Deus; e os que morreram em Cristo ressuscitarão primeiro.', ref:'1Ts 4:16'},
    {game:'lacuna', w:'trombeta', ops:['espada','coroa']},
    {nar:'Num momento, num abrir e fechar de olhos, ante a última trombeta; porque a trombeta soará, e os mortos ressuscitarão incorruptíveis, e nós seremos transformados.', ref:'1Co 15:52'},
    {game:'ordem', prompt:'Ponha as festas do sétimo mês em ordem.', items:['Dia 1: as trombetas','Dia 10: o Dia da Expiação','Dia 15: começam os tabernáculos','Dia 22: o oitavo dia, assembleia solene'], ref:'Lv 23:24-36', done:'A trombeta chama, a expiação purifica, os tabernáculos alegram.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Num momento, num abrir e fechar de olhos, ante a última trombeta', ref:'1Co 15:52'}
  ]}
 ],
 notes:{
  'setimo-mes':{tipo:'hist', t:'O sétimo mês', p:['O primeiro dia de cada mês era lua nova, e se tocavam trombetas (Nm 10:10; Sl 81:3). O sétimo mês (Tisri, setembro-outubro) era especial: abria com as trombetas e tinha o Dia da Expiação e a festa dos tabernáculos.','Na tradição judaica, esse dia virou Rosh Hashaná, o ano novo civil, com o toque do shofar, a buzina de chifre de carneiro. O texto de Levítico não fala em "ano novo": chama o dia de "memória da jubilação" (Lv 23:24).'], src:'Lv 23:23-25; Nm 10:10; 29:1-6; Sl 81:3; Ne 8:2.'},
  'trombetas-prata':{tipo:'teo', t:'Para que serviam', p:['As duas trombetas eram de prata batida, tocadas pelos sacerdotes (Nm 10:2,8). Elas convocavam o povo, davam o sinal de partida, soavam na guerra e nas festas. E o texto diz que, com elas, haveria lembrança de vós perante o Senhor (Nm 10:9-10).','Mackintosh liga a festa das trombetas ao Dia da Expiação, que vinha dez dias depois. Matthew Henry vê nas trombetas a pregação do evangelho, que chama os homens a se arrepender e a aceitar a salvação de Cristo, figurada no Dia da Expiação.'], src:'Nm 10:1-10; 31:6; Js 6:4; Matthew Henry, Comentário sobre Levítico 23; C. H. Mackintosh, Notas sobre Levítico 23.'},
  'ultima-trombeta':{tipo:'teo', t:'A última trombeta', p:['Os profetas falam de uma grande trombeta que ajuntará o povo disperso (Is 27:13; Zc 9:14). Jesus disse que enviará os seus anjos com grande clamor de trombeta, e ajuntarão os seus escolhidos (Mt 24:31).','Paulo fala da trombeta de Deus na volta de Cristo: os mortos em Cristo ressuscitarão e nós seremos transformados (1Ts 4:16; 1Co 15:52). Muitos intérpretes veem nas festas do outono, trombetas, expiação e tabernáculos, o que ainda está por vir, depois das festas da primavera já cumpridas.'], src:'Is 27:12-13; Jl 2:1,15; Mt 24:31; 1Co 15:51-58; 1Ts 4:13-18.'}
 },
 endTitle:'Memória da jubilação', endText:'No primeiro dia do sétimo mês, Israel parava e tocava as trombetas: memória da jubilação, santa convocação. As trombetas de prata reuniam o povo, davam a partida, soavam na guerra e na alegria. E a Bíblia termina esperando a trombeta de Deus, quando Cristo voltar e os mortos ressuscitarem.',
 events:[['O primeiro do sétimo mês','Lv 23:24'],['Memória da jubilação','Lv 23:24'],['Duas trombetas de prata','Nm 10:2'],['Lembrança diante do Senhor','Nm 10:9'],['A grande trombeta','Is 27:13'],['A última trombeta','1Co 15:52']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ele enviará os seus anjos com rijo clamor de trombeta, os quais ajuntarão os seus escolhidos.','Mt 24:31'],['O mesmo Senhor descerá do céu com a trombeta de Deus.','1Ts 4:16'],['A trombeta soará, e os mortos ressuscitarão incorruptíveis.','1Co 15:52']]},
 promessa:{t:'A trombeta de Deus ajuntará o seu povo', ref:'Is 27:13; 1Ts 4:16'},
 versiculo:{v:'Num momento, num abrir e fechar de olhos, ante a última trombeta', ref:'1Co 15:52'},
 conversa:['Em que dia era a festa das trombetas? (Lv 23:24)','Para que serviam as trombetas de prata? (Nm 10:2-10)','O que acontecerá quando soar a trombeta de Deus? (1Ts 4:16-17)'],
 read:'Leiam Levítico 23:23-25, Números 10:1-10 e 1 Tessalonicenses 4:13-18. Perguntem: como devo viver esperando a trombeta de Deus?',
 estudo:{
  leitura:'Levítico 23:23-25; Números 10:1-10; 29:1-6; Isaías 27:12-13; Joel 2:1,15-17; 1 Coríntios 15:50-58; 1 Tessalonicenses 4:13-18',
  interpretar:[
   {q:'Segundo Números 10:9, o que acontecia quando Israel tocava as trombetas na guerra?',
    ops:['Havia lembrança deles diante do Senhor, e seriam salvos','Os inimigos fugiam só de ouvir o som, sem haver batalha','Os sacerdotes tomavam o lugar dos soldados na guerra'],
    com:'Tocareis as trombetas, e perante o Senhor, vosso Deus, haverá lembrança de vós, e sereis salvos de vossos inimigos (Nm 10:9). A trombeta era um clamor a Deus. Não era o som que vencia, como em Jericó: era o Senhor que se lembrava.', refs:'Nm 10:9; Js 6:4-20; 2Cr 13:12-15'},
   {q:'Por que a festa das trombetas vinha dez dias antes do Dia da Expiação?',
    com:'As trombetas despertavam o povo para o dia mais solene do ano. Joel diz: tocai a trombeta em Sião... santificai um jejum (Jl 2:15). Matthew Henry vê nisso a pregação do evangelho, que chama ao arrependimento e leva à expiação.', refs:'Lv 23:24-27; Jl 2:1,15-17'},
   {q:'Segundo 1 Coríntios 15:52, o que acontecerá ao som da última trombeta?',
    ops:['Os mortos ressuscitarão incorruptíveis, e nós seremos transformados','Os anjos recolherão as trombetas, e a terra continuará como está','Os vivos morrerão de medo, e os mortos continuarão no pó'],
    com:'Num momento, num abrir e fechar de olhos, ante a última trombeta... os mortos ressuscitarão incorruptíveis, e nós seremos transformados (1Co 15:52). A trombeta que reunia Israel no deserto aponta para o dia em que Cristo reunirá todo o seu povo.', refs:'1Co 15:51-58; 1Ts 4:16-17; Mt 24:31'}
  ],
  comparar:{t:'a trombeta', passagens:[
    {ref:'Lv 23:24', t:'No mês sétimo, ao primeiro do mês, tereis descanso, memória da jubilação.'},
    {ref:'Is 27:13', t:'Naquele dia, se tocará uma grande trombeta, e os que andavam perdidos tornarão a vir.'},
    {ref:'1Ts 4:16', t:'O mesmo Senhor descerá do céu com a trombeta de Deus.'}],
   q:'O que essas passagens mostram?',
   com:'A trombeta de Levítico chamava o povo a se lembrar de Deus. Isaías anuncia uma trombeta que reúne os dispersos. Paulo espera a trombeta de Deus na volta de Cristo. A festa aponta para o grande ajuntamento final.'},
  cristo:'As trombetas reuniam o povo, chamavam à guerra e à festa, e anunciavam o Dia da Expiação. O evangelho é essa trombeta hoje: chama ao arrependimento e à salvação em Cristo. E um dia o próprio Senhor descerá com a trombeta de Deus (1Ts 4:16). Os mortos em Cristo ressuscitarão, e estaremos sempre com o Senhor (1Ts 4:17).',
  aplicar:['Se a trombeta de Deus soasse hoje, você estaria pronto? Leia 1 Tessalonicenses 4:13-18 e escreva o que muda na sua esperança.','A quem você pode "tocar a trombeta" do evangelho esta semana, com uma palavra simples sobre Cristo?']
 }});

/* ===================== 7. O Dia da Expiação ===================== */
CAPS.push({...ERA, id:'f-expiacao', title:'Festa 7: o Dia da Expiação', ref:'Lv 23:26-32',
 scenes:[
  {place:'Afligireis a vossa alma', ref:'Lv 23:26-32', bg:'tabernaculo', cue:'luto', flags:{bodes:true, gente:[{...ARAO, x:160}]},
   hot:[{n:'nenhuma-obra',x:270,y:260,label:'Nenhuma obra'}], beats:[
    {who:'O Senhor', t:'Mas, aos dez deste mês sétimo, será o Dia da Expiação; tereis santa convocação e afligireis a vossa alma.', ref:'Lv 23:27'},
    {game:'lacuna', w:'afligireis', ops:['enfeitareis','venderéis']},
    {nar:'Nenhuma obra fareis nesse mesmo dia, porque é o Dia da Expiação, para fazer expiação por vós perante o Senhor, vosso Deus.', ref:'Lv 23:28'},
    {nar:'Toda alma que, nesse dia, se não afligir será extirpada do seu povo. Sábado de descanso vos será, desde a tarde do nono dia até à outra tarde.', ref:'Lv 23:29,32'},
    {game:'texto', q:'Por que ninguém podia fazer obra nenhuma no Dia da Expiação?', ops:['Porque a expiação era obra de Deus, pelo sangue, e não do povo','Porque era dia de viagem','Porque o tabernáculo estava fechado'], ref:'Lv 23:28', tip:'"Para fazer expiação por vós".'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A trombeta do jubileu', ref:'Lv 25:8-10', bg:'tendas', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'liberdade-expiacao',x:200,y:250,label:'Liberdade no dia do perdão'}], beats:[
    {nar:'Contareis sete semanas de anos; e, no mês sétimo, aos dez do mês, farás passar a trombeta do jubileu; no Dia da Expiação fareis passar a trombeta por toda a vossa terra.', ref:'Lv 25:8-9'},
    {game:'lacuna', w:'jubileu', ops:['casamento','rei']},
    {nar:'E santificareis o ano quinquagésimo e apregoareis liberdade na terra a todos os seus moradores; ano de jubileu vos será, e tornareis, cada um à sua possessão.', ref:'Lv 25:10'},
    {game:'texto', q:'Em que dia começava o ano do jubileu?', ops:['No Dia da Expiação','No dia da Páscoa','No primeiro dia do ano'], ref:'Lv 25:9', tip:'A liberdade começava pelo perdão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Olharão para aquele a quem traspassaram', ref:'Zc 12:10 – 13:1; Hb 9:11-12', bg:'arraial', cue:'luto', flags:{gente:POVO},
   hot:[{n:'pranto-israel',x:200,y:250,label:'Pranto e fonte'}], beats:[
    {nar:'E sobre a casa de Davi e sobre os habitantes de Jerusalém derramarei o Espírito de graça e de súplicas; e olharão para mim, a quem traspassaram, e o prantearão como quem pranteia por um unigênito.', ref:'Zc 12:10'},
    {game:'lacuna', w:'traspassaram', ops:['coroaram','esqueceram']},
    {nar:'Naquele dia, haverá uma fonte aberta para a casa de Davi e para os habitantes de Jerusalém, contra o pecado e contra a impureza.', ref:'Zc 13:1'},
    {nar:'Mas, vindo Cristo, o sumo sacerdote dos bens futuros, nem por sangue de bodes e bezerros, mas por seu próprio sangue, entrou uma vez no santuário, havendo efetuado uma eterna redenção.', ref:'Hb 9:11-12'},
    {game:'ordem', prompt:'Ponha o Dia da Expiação (Lv 16) em ordem.', items:['O sumo sacerdote se banha e veste linho','Oferece um novilho por si e pela sua casa','Sorteia os dois bodes','Leva o sangue para dentro do véu','Confessa os pecados sobre o bode emissário'], ref:'Lv 16:4-21', done:'Uma vez por ano, só o sumo sacerdote, só com sangue. Cristo entrou uma vez por todas.'},
    {game:'classificar', prompt:'O sumo sacerdote de Israel ou Cristo?', cats:['Arão','Cristo'], ref:'Lv 16; Hb 9', done:'Arão era a sombra; Cristo é o Sumo Sacerdote que não precisa oferecer por si mesmo.', items:[
      {t:'Oferecia primeiro por seus próprios pecados', c:'Arão', ref:'Lv 16:6'},
      {t:'Entrava uma vez por ano', c:'Arão', ref:'Lv 16:34'},
      {t:'Entrou uma vez por todas', c:'Cristo', ref:'Hb 9:12'},
      {t:'Com o seu próprio sangue', c:'Cristo', ref:'Hb 9:12'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Olharão para mim, a quem traspassaram, e o prantearão', ref:'Zc 12:10'}
  ]}
 ],
 notes:{
  'nenhuma-obra':{tipo:'teo', t:'Nenhuma obra', p:['O Dia da Expiação (estudado em detalhe no estudo de Levítico 16) aparece em Levítico 23 com duas ordens: afligireis a vossa alma, e nenhuma obra fareis (Lv 23:27-28). O povo se humilhava; o trabalho era todo de Deus, pelo sangue.','Mackintosh resume: o sangue da expiação responderá a tudo. É a linguagem do evangelho: não por obras de justiça que houvéssemos feito, mas segundo a sua misericórdia, nos salvou (Tt 3:5). A aflição da alma é o arrependimento; o perdão é dom.'], src:'Lv 16; 23:26-32; Ef 2:8-9; Tt 3:5; C. H. Mackintosh, Notas sobre Levítico 23.'},
  'liberdade-expiacao':{tipo:'teo', t:'Liberdade no dia do perdão', p:['A trombeta do jubileu, a cada cinquenta anos, soava no Dia da Expiação (Lv 25:9). As dívidas de terra se desfaziam, e os escravos hebreus voltavam livres. A ordem é importante: primeiro a expiação, depois a liberdade.','Jesus leu Isaías 61 na sinagoga, falando em apregoar liberdade aos cativos e o ano aceitável do Senhor, e disse: hoje se cumpriu esta Escritura (Lc 4:18-21). A liberdade que ele dá nasce do perdão que ele conquistou.'], src:'Lv 25:8-13; Is 61:1-2; Lc 4:16-21; Jo 8:36.'},
  'pranto-israel':{tipo:'teo', t:'Pranto e fonte', p:['Zacarias anuncia um dia em que Deus derramará o Espírito de graça e de súplicas, e o seu povo olhará para aquele a quem traspassaram e o prantearão (Zc 12:10). João aplica a passagem à cruz (Jo 19:37) e à volta de Cristo (Ap 1:7).','Mackintosh vê no Dia da Expiação de Levítico 23 também o futuro de Israel: que pranto profundo, que arrependimento verdadeiro haverá! Paulo espera que todo o Israel seja salvo (Rm 11:26). E Zacarias diz que, naquele dia, haverá uma fonte aberta contra o pecado (Zc 13:1).'], src:'Zc 12:10 – 13:1; Jo 19:37; Ap 1:7; Rm 11:25-27; C. H. Mackintosh, Notas sobre Levítico 23.'}
 },
 endTitle:'O sangue responde a tudo', endText:'Aos dez do sétimo mês, Israel afligia a alma e não fazia obra nenhuma, porque a expiação era obra de Deus. No mesmo dia soava a trombeta do jubileu: liberdade começava pelo perdão. Zacarias anuncia o dia em que o povo olhará para aquele a quem traspassaram, e Hebreus mostra Cristo entrando no santuário com o seu próprio sangue.',
 events:[['Aos dez do sétimo mês','Lv 23:27'],['Afligireis a vossa alma','Lv 23:27'],['Nenhuma obra fareis','Lv 23:28'],['A trombeta do jubileu','Lv 25:9'],['Olharão para aquele a quem traspassaram','Zc 12:10'],['Entrou uma vez no santuário','Hb 9:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Por seu próprio sangue, entrou uma vez no santuário, havendo efetuado uma eterna redenção.','Hb 9:12'],['Verão aquele que traspassaram.','Jo 19:37'],['Não por obras de justiça que houvéssemos feito, mas segundo a sua misericórdia, nos salvou.','Tt 3:5']]},
 promessa:{t:'Deus abre uma fonte contra o pecado e a impureza', ref:'Zc 13:1; Hb 9:12'},
 versiculo:{v:'Olharão para mim, a quem traspassaram, e o prantearão', ref:'Zc 12:10'},
 conversa:['O que o povo devia fazer, e o que não podia fazer, no Dia da Expiação? (Lv 23:27-28)','O que começava no Dia da Expiação a cada cinquenta anos? (Lv 25:9-10)','Para quem o povo olhará, segundo Zacarias 12:10? (Zc 12:10; Jo 19:37)'],
 read:'Leiam Levítico 23:26-32, Zacarias 12:10 – 13:1 e Hebreus 9:11-14. Perguntem: o que significa afligir a alma, e o que Cristo fez por nós?',
 estudo:{
  leitura:'Levítico 16; 23:26-32; 25:8-12; Zacarias 12:10 – 13:1; Hebreus 9:6-14,24-28; Tito 3:4-7',
  interpretar:[
   {q:'O que significava "afligir a alma" no Dia da Expiação?',
    ops:['Humilhar-se diante de Deus, com jejum e arrependimento','Ferir o próprio corpo até sair sangue diante do altar','Ficar triste o ano inteiro, sem poder festejar'],
    com:'Afligir a alma era humilhar-se, com jejum e arrependimento (Sl 35:13; Is 58:5). Não pagava o pecado: o sangue fazia a expiação. Mas quem desprezava o dia, sem se humilhar, era cortado do povo (Lv 23:29). Arrependimento e fé andam juntos.', refs:'Lv 16:29-31; 23:27-29; Sl 51:17; Is 58:5'},
   {q:'Por que o jubileu começava no Dia da Expiação?',
    com:'Porque a liberdade nasce do perdão. Primeiro o pecado era coberto, depois a trombeta anunciava liberdade e volta à herança (Lv 25:9-10). Em Cristo é igual: se o Filho vos libertar, verdadeiramente sereis livres (Jo 8:36), porque ele pagou a dívida.', refs:'Lv 25:9-10; Lc 4:18-19; Jo 8:36; Cl 2:13-14'},
   {q:'Segundo Hebreus 9:12, em que Cristo é maior que o sumo sacerdote do Dia da Expiação?',
    ops:['Entrou uma vez, com o seu próprio sangue, e efetuou uma redenção eterna','Entrou todos os anos, com sangue de bodes, e nunca deixou de repetir a oferta','Entrou no templo de Jerusalém, com ouro e incenso, e abençoou o povo'],
    com:'Arão entrava uma vez por ano, com sangue de animais, e precisava oferecer primeiro pelos próprios pecados (Lv 16:6). Cristo entrou uma vez por todas, com o seu próprio sangue, e efetuou uma eterna redenção (Hb 9:12). Não precisa repetir.', refs:'Lv 16:6,34; Hb 7:27; 9:11-14,24-28'}
  ],
  comparar:{t:'olhar e ser purificado', passagens:[
    {ref:'Nm 21:8', t:'Será que todo mordido que olhar para ela viverá.'},
    {ref:'Zc 12:10', t:'Olharão para mim, a quem traspassaram, e o prantearão.'},
    {ref:'Jo 3:14-15', t:'Importa que o Filho do Homem seja levantado, para que todo aquele que nele crê não pereça.'}],
   q:'O que essas passagens mostram?',
   com:'Olhar para o que Deus levantou e viver. Israel olhou para a serpente de metal; Zacarias anuncia um povo olhando para o traspassado; Jesus diz que é ele. O Dia da Expiação termina num olhar de fé para o crucificado.'},
  cristo:'No Dia da Expiação, o povo se humilhava e não fazia obra nenhuma, porque Deus fazia a expiação pelo sangue. Cristo é o Sumo Sacerdote que entrou uma vez por todas no santuário, com o seu próprio sangue, e efetuou uma eterna redenção (Hb 9:12). Por ele vem a liberdade do jubileu (Lc 4:18). E um dia o seu povo olhará para aquele a quem traspassaram (Zc 12:10).',
  aplicar:['Separe um tempo de humilhação diante de Deus, como no Dia da Expiação: confesse o que precisa e agradeça pelo sangue de Cristo.','Que "obra" você ainda tenta fazer para pagar a sua culpa? Leia Tito 3:5 e descanse no que Cristo já fez.']
 }});

/* ===================== 8. Os tabernáculos ===================== */
CAPS.push({...ERA, id:'f-tabernaculos', title:'Festa 8: os tabernáculos', ref:'Lv 23:33-44',
 scenes:[
  {place:'Sete dias em tendas', ref:'Lv 23:33-43', bg:'tendas', cue:'abraao', flags:{gente:POVO},
   hot:[{n:'colheita-alegria',x:200,y:250,label:'Certamente te alegrarás'}], beats:[
    {who:'O Senhor', t:'Aos quinze dias deste mês sétimo, será a Festa dos Tabernáculos ao Senhor, por sete dias.', ref:'Lv 23:34'},
    {nar:'E, ao primeiro dia, tomareis para vós ramos de formosas árvores, ramos de palmas, ramos de árvores espessas e salgueiros de ribeiras; e vos alegrareis perante o Senhor, vosso Deus, por sete dias.', ref:'Lv 23:40'},
    {who:'O Senhor', t:'Sete dias habitareis debaixo de tendas; para que saibam as vossas gerações que eu fiz habitar os filhos de Israel em tendas, quando os tirei da terra do Egito.', ref:'Lv 23:42-43'},
    {game:'lacuna', w:'tendas', ops:['palácios','cavernas']},
    {game:'texto', q:'O que a festa dos tabernáculos lembrava?', ops:['Os anos em que Israel morou em tendas no deserto','A construção do templo','A queda de Jericó'], ref:'Lv 23:43', tip:'Leia o versículo 43.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Houve mui grande alegria', ref:'Ne 8:13-18', bg:'tendas', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'neemias-festa',x:200,y:250,label:'Na volta do exílio'}], beats:[
    {nar:'Depois do exílio, ao ler a lei, o povo achou escrito que deviam habitar em tendas na festa do sétimo mês. Fizeram tendas nos terraços, nos pátios e nas praças de Jerusalém.', ref:'Ne 8:14-16'},
    {nar:'Porque, desde os dias de Josué até àquele dia, os filhos de Israel não fizeram assim; e houve mui grande alegria.', ref:'Ne 8:17'},
    {game:'lacuna', w:'alegria', ops:['tristeza','guerra']},
    {nar:'E, de dia em dia, desde o primeiro dia até ao derradeiro, leu Esdras no livro da Lei de Deus; e celebraram a festa sete dias, e no oitavo dia, houve uma assembleia solene.', ref:'Ne 8:18'},
    {game:'texto', q:'O que se fazia todos os dias durante a festa, nos dias de Neemias?', ops:['Lia-se o livro da Lei de Deus','Faziam-se corridas na praça','Pagavam-se impostos ao rei'], ref:'Ne 8:18', tip:'Esdras era escriba.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Rios de água viva', ref:'Jo 7:2,37-39; 1:14; Ap 21:3', bg:'tabernaculo', cue:'sonho', flags:{gloria:true, gente:[]},
   hot:[{n:'tabernaculou',x:270,y:250,label:'Habitou entre nós'}], beats:[
    {nar:'E estava próxima a festa dos judeus, chamada dos Tabernáculos. No último dia, o grande dia da festa, Jesus pôs-se em pé e clamou:', ref:'Jo 7:2,37'},
    {who:'Jesus', t:'Se alguém tem sede, que venha a mim e beba. Quem crê em mim, como diz a Escritura, rios de água viva correrão do seu ventre.', ref:'Jo 7:37-38'},
    {game:'lacuna', w:'sede', ops:['fome','medo']},
    {nar:'E o Verbo se fez carne e habitou entre nós, e vimos a sua glória, como a glória do Unigênito do Pai, cheio de graça e de verdade.', ref:'Jo 1:14'},
    {nar:'E ouvi uma grande voz do céu, que dizia: Eis aqui o tabernáculo de Deus com os homens, pois com eles habitará, e eles serão o seu povo.', ref:'Ap 21:3'},
    {game:'quem', ops:['O Senhor','Jesus'], ref:'Lv 23; Jo 7', done:'O Senhor fez o povo morar em tendas; Jesus, na festa das tendas, se ofereceu como a água viva.', items:[
      {t:'Sete dias habitareis debaixo de tendas.', who:'O Senhor', ref:'Lv 23:42'},
      {t:'Eu fiz habitar os filhos de Israel em tendas.', who:'O Senhor', ref:'Lv 23:43'},
      {t:'Se alguém tem sede, que venha a mim e beba.', who:'Jesus', ref:'Jo 7:37'}]},
    {game:'ordem', prompt:'Ponha as oito festas de Levítico 23 em ordem.', items:['O sábado','A Páscoa','Os pães asmos','As primícias','Pentecostes','As trombetas','O Dia da Expiação','Os tabernáculos'], ref:'Lv 23', done:'Do descanso semanal à alegria final: o calendário inteiro conta a história da redenção.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E o Verbo se fez carne e habitou entre nós', ref:'Jo 1:14'}
  ]}
 ],
 notes:{
  'colheita-alegria':{tipo:'teo', t:'Certamente te alegrarás', p:['A festa dos tabernáculos, ou das cabanas, vinha no fim da colheita das uvas e das azeitonas, a "festa da colheita" (Êx 23:16). Deuteronômio manda: alegrar-te-ás na tua festa... e certamente te alegrarás (Dt 16:14-15). Era a festa mais alegre do ano.','Matthew Henry lembra que morar em cabanas recordava aos israelitas a sua origem e o seu livramento: os anos em que Deus os sustentou no deserto, morando em tendas. Mesmo na fartura da terra, deviam lembrar que eram peregrinos (Lv 25:23; Hb 11:9-10).'], src:'Êx 23:16; Lv 23:33-43; Dt 16:13-15; Hb 11:9-10; Matthew Henry, Comentário sobre Levítico 23.'},
  'neemias-festa':{tipo:'hist', t:'Na volta do exílio', p:['Depois do exílio na Babilônia, o povo voltou e, ao ouvir a lei lida por Esdras, chorou. Neemias disse: não vos entristeçais, porque a alegria do Senhor é a vossa força (Ne 8:9-10). Logo depois celebraram a festa dos tabernáculos como nunca desde Josué (Ne 8:17).','A festa terminava com um oitavo dia, uma assembleia solene (Lv 23:36,39). Mackintosh vê no primeiro e no oitavo dia da festa uma figura do descanso e da glória que ainda virão, quando a colheita de Deus estiver completa.'], src:'Lv 23:36-39; Ne 8:9-18; Ed 3:4; C. H. Mackintosh, Notas sobre Levítico 23.'},
  tabernaculou:{tipo:'teo', t:'Habitou entre nós', p:['Em João 1:14, "habitou" traduz uma palavra grega que quer dizer "armou a sua tenda". O Filho de Deus fez a sua cabana entre nós. E, na festa dos tabernáculos, Jesus clamou: se alguém tem sede, venha a mim e beba (Jo 7:37). Segundo a tradição judaica (Mishná, Sucá), nessa festa os sacerdotes derramavam água do tanque de Siloé no altar, pedindo chuva.','Mackintosh diz que a festa aponta para a glória futura. Zacarias anuncia as nações subindo para celebrar os tabernáculos (Zc 14:16). E Apocalipse termina com o tabernáculo de Deus com os homens: Deus habitando com o seu povo para sempre (Ap 21:3).'], src:'Lv 23:33-43; Zc 14:16; Jo 1:14; 7:2,37-39; Ap 7:9,15-17; 21:3; C. H. Mackintosh, Notas sobre Levítico 23.'}
 },
 endTitle:'O tabernáculo de Deus com os homens', endText:'No fim da colheita, Israel morava sete dias em cabanas de ramos, lembrando o deserto e se alegrando perante o Senhor. Na volta do exílio, a festa foi celebrada com grande alegria e leitura da lei. Na festa das tendas, Jesus clamou: se alguém tem sede, venha a mim. O Verbo armou a sua tenda entre nós, e um dia Deus habitará com o seu povo para sempre.',
 events:[['Aos quinze do sétimo mês','Lv 23:34'],['Ramos de palmas e salgueiros','Lv 23:40'],['Sete dias em tendas','Lv 23:42'],['Mui grande alegria com Neemias','Ne 8:17'],['Se alguém tem sede, venha a mim','Jo 7:37'],['O tabernáculo de Deus com os homens','Ap 21:3']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O Verbo se fez carne e habitou entre nós.','Jo 1:14'],['Se alguém tem sede, que venha a mim e beba.','Jo 7:37'],['Eis aqui o tabernáculo de Deus com os homens, pois com eles habitará.','Ap 21:3']]},
 promessa:{t:'Deus habitará com o seu povo para sempre', ref:'Lv 23:43; Ap 21:3'},
 versiculo:{v:'E o Verbo se fez carne e habitou entre nós', ref:'Jo 1:14'},
 conversa:['O que a festa dos tabernáculos lembrava? (Lv 23:42-43)','Por que houve tanta alegria nos dias de Neemias? (Ne 8:13-18)','O que Jesus disse no último dia da festa dos tabernáculos? (Jo 7:37-38)'],
 read:'Leiam Levítico 23:39-43, João 7:37-39 e Apocalipse 21:1-4. Perguntem: como a festa das tendas aponta para o fim da história?',
 estudo:{
  leitura:'Levítico 23:33-44; Deuteronômio 16:13-15; Neemias 8:13-18; Zacarias 14:16; João 1:14; 7:2,37-39; Apocalipse 21:1-4',
  interpretar:[
   {q:'Por que Deus mandou o povo morar em tendas justamente na época da fartura da colheita?',
    ops:['Para lembrar que eram peregrinos e que Deus os sustentou no deserto','Para que as casas ficassem livres para guardar os grãos da colheita','Para castigar o povo por ter colhido mais do que precisava'],
    com:'Para que saibam as vossas gerações que eu fiz habitar os filhos de Israel em tendas (Lv 23:43). Na fartura é fácil esquecer de onde se veio (Dt 8:12-14). As tendas lembravam que tudo é graça e que o povo de Deus é peregrino nesta terra (Hb 11:13).', refs:'Lv 23:42-43; Dt 8:11-18; Hb 11:9-16'},
   {q:'O que Jesus quis dizer ao clamar, na festa dos tabernáculos: se alguém tem sede, venha a mim?',
    com:'Na festa se pedia chuva e se lembrava a água da rocha no deserto. Jesus se apresentou como a fonte: quem crê nele terá rios de água viva. João explica que ele falava do Espírito que haviam de receber os que nele cressem (Jo 7:39). A pedra era Cristo (1Co 10:4).', refs:'Êx 17:6; Jo 7:37-39; 1Co 10:4; Ap 22:17'},
   {q:'Segundo Apocalipse 21:3, como termina a história?',
    ops:['Com o tabernáculo de Deus com os homens: Deus habitando com o seu povo','Com o templo de Jerusalém reconstruído: sacerdotes e sacrifícios de novo','Com o céu vazio e a terra destruída: Deus habitando sozinho'],
    com:'Eis aqui o tabernáculo de Deus com os homens, pois com eles habitará, e eles serão o seu povo (Ap 21:3). O que começou com Deus habitando no meio do arraial (Êx 25:8) e com o Verbo armando a sua tenda entre nós (Jo 1:14) termina com Deus habitando com o seu povo para sempre.', refs:'Êx 25:8; Jo 1:14; Ap 7:15-17; 21:1-4'}
  ],
  comparar:{t:'Deus habita com o seu povo', passagens:[
    {ref:'Lv 23:43', t:'Eu fiz habitar os filhos de Israel em tendas, quando os tirei da terra do Egito.'},
    {ref:'Jo 1:14', t:'O Verbo se fez carne e habitou entre nós.'},
    {ref:'Ap 21:3', t:'Eis aqui o tabernáculo de Deus com os homens.'}],
   q:'O que essas passagens mostram?',
   com:'Deus fez o povo morar em tendas e morou com ele no tabernáculo. Depois, o próprio Filho armou a sua tenda entre nós. No fim, Deus habitará com o seu povo para sempre. A festa das tendas é a última do ano, e aponta para o fim da história.'},
  cristo:'A festa dos tabernáculos lembrava o deserto, celebrava a colheita e olhava para o futuro. Cristo é o Verbo que armou a sua tenda entre nós (Jo 1:14). Na festa ele ofereceu a água viva do Espírito (Jo 7:37-39). E ele voltará para que Deus habite com o seu povo para sempre (Ap 21:3). As oito festas de Levítico 23 terminam onde a história termina: Deus conosco.',
  aplicar:['Na fartura, você tem lembrado que é peregrino? Escreva três coisas que Deus fez por você no seu "deserto".','Jesus disse: se alguém tem sede, venha a mim. De que você tem sede hoje? Leve isso a ele em oração.']
 }});

})();
