/* Neemias capítulo por capítulo, lote 1: a oração, o muro e a oposição (Ne 1 – 6). */
window.CAPS = window.CAPS || [];
(function(){
const RET = {era:'retorno', eraName:'O retorno e a espera'};
const NEE = {id:'neemias', nm:'Neemias', r:'laC'};
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judeu',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',r:'laA',x:230},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:290}];
const INIM = [{id:'sambalate',nm:'Sambalate',r:'laD',x:150},{id:'tobias',nm:'Tobias',r:'laB',x:230}];

/* ===================== Ne 1–2 ===================== */
CAPS.push({...RET, id:'ne-01', title:'Neemias 1–2: Neemias chora e ora diante do rei', ref:'Ne 1–2',
 scenes:[
  {place:'Na fortaleza de Susã', ref:'Ne 1', bg:'palacio', cue:'luto', flags:{gente:[{...NEE, x:200, ex:'chora'}]},
   hot:[{n:'copeiro',x:300,y:240,label:'Copeiro do rei'}], beats:[
    {nar:'Hanani contou a Neemias que os que tinham voltado estavam em grande miséria e desprezo, e o muro de Jerusalém fendido e as suas portas queimadas a fogo.', ref:'Ne 1:2-3'},
    {nar:'E sucedeu que, ouvindo eu estas palavras, assentei-me, e chorei, e lamentei por alguns dias; e estive jejuando e orando perante o Deus dos céus.', ref:'Ne 1:4'},
    {game:'lacuna', w:'orando', ops:['dormindo','viajando']},
    {who:'Neemias', t:'Ah! Senhor, estejam, pois, atentos os teus ouvidos à oração do teu servo e à oração dos teus servos que desejam temer o teu nome.', ref:'Ne 1:11'},
    {game:'texto', q:'O que Neemias fez quando soube do muro quebrado?', ops:['Chorou, jejuou e orou por dias','Foi logo pedir dinheiro','Não se importou'], ref:'Ne 1:4', tip:'Antes de agir, orou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Então orei ao Deus dos céus', ref:'Ne 2:1-10', bg:'palacio', cue:'alianca', flags:{gente:[{...NEE, x:160},{id:'rei',nm:'Artaxerxes',r:'laB',x:240,s:1.08}]},
   hot:[{n:'flecha',x:300,y:240,label:'Uma oração em segundos'}], beats:[
    {who:'Artaxerxes', t:'Por que está triste o teu rosto, pois não estás doente? Que me pedes agora?', ref:'Ne 2:2,4'},
    {nar:'Então, orei ao Deus dos céus e disse ao rei: se é do agrado do rei, envia-me a Judá, à cidade dos sepulcros de meus pais, para que eu a edifique.', ref:'Ne 2:4-5'},
    {game:'lacuna', w:'orei', ops:['fugi','chorei']},
    {nar:'E o rei mo deu, segundo a boa mão do meu Deus sobre mim.', ref:'Ne 2:8'},
    {game:'texto', q:'O que Neemias fez entre a pergunta do rei e a resposta?', ops:['Orou rapidamente ao Deus dos céus','Consultou os conselheiros','Saiu da sala'], ref:'Ne 2:4', tip:'Uma oração de um segundo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Levantemo-nos e edifiquemos', ref:'Ne 2:11-20', bg:'portas', cue:'alianca', flags:{noite:true, gente:[{...NEE, x:150},...POVO.slice(2)]},
   hot:[{n:'noite',x:300,y:240,label:'A inspeção de noite'}], beats:[
    {nar:'Neemias saiu de noite e examinou os muros de Jerusalém, que estavam fendidos, e as suas portas, consumidas pelo fogo. Depois disse ao povo:', ref:'Ne 2:13,17'},
    {who:'Neemias', t:'Vinde, pois, e reedifiquemos o muro de Jerusalém e não estejamos mais em opróbrio.', ref:'Ne 2:17'},
    {who:'O povo', t:'Levantemo-nos e edifiquemos.', ref:'Ne 2:18'},
    {game:'lacuna', w:'edifiquemos', ops:['descansemos','fujamos']},
    {who:'Neemias', t:'O Deus dos céus é o que nos fará prosperar; e nós, seus servos, nos levantaremos e edificaremos.', ref:'Ne 2:20'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Notícia do muro quebrado','Neemias chora, jejua e ora','O rei vê o rosto triste','Oração rápida ao Deus dos céus','Inspeção do muro de noite','Levantemo-nos e edifiquemos'], ref:'Ne 1–2', done:'Neemias orou meses em secreto e segundos diante do rei; Deus abriu a porta, e o povo se levantou para edificar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Deus dos céus é o que nos fará prosperar', ref:'Ne 2:20'}
  ]}
 ],
 notes:{
  copeiro:{tipo:'hist', t:'Copeiro do rei', p:['Neemias era copeiro de Artaxerxes I em Susã, por volta de 445 a.C., treze anos depois de Esdras (Ne 1:1,11; 2:1). O copeiro provava o vinho do rei e tinha a confiança dele.','A notícia veio no mês de quisleu (nov./dez.), e Neemias só falou ao rei em nisã (mar./abr.): foram cerca de quatro meses de oração (Ne 1:1; 2:1). A oração de Neemias 1 adora, confessa, lembra as promessas e pede.'], src:'Ne 1; 2:1; Dt 30:1-5; Dn 9:4-19.'},
  flecha:{tipo:'teo', t:'Uma oração em segundos', p:['Mostrar tristeza diante do rei persa era perigoso, e Neemias temeu muito (Ne 2:2). Entre a pergunta e a resposta, orou ao Deus dos céus (Ne 2:4).','A oração rápida veio depois de meses de oração demorada. O rei deu cartas e madeira, "segundo a boa mão do meu Deus sobre mim" (Ne 2:8), a mesma expressão de Esdras (Ed 7:9).'], src:'Ne 2:1-10; Ed 7:6,9,28; Pv 21:1; 1Ts 5:17.'},
  noite:{tipo:'hist', t:'A inspeção de noite', p:['Neemias examinou o muro em segredo, à noite, saindo pela porta do Vale (Ne 2:12-15). Em alguns trechos, os escombros eram tantos que o animal não passava.','Só depois de ver a situação ele falou com os líderes. Sambalate, Tobias e Gesém zombaram logo, mas Neemias respondeu: o Deus dos céus nos fará prosperar (Ne 2:19-20).'], src:'Ne 2:11-20; Lc 14:28-30.'}
 },
 endTitle:'Levantemo-nos e edifiquemos', endText:'Neemias era copeiro do rei da Pérsia. Quando soube que o muro de Jerusalém estava quebrado e as portas queimadas, sentou-se, chorou e passou dias jejuando e orando. Meses depois, o rei percebeu o seu rosto triste e perguntou o que ele queria. Neemias orou ao Deus dos céus e pediu para reconstruir a cidade. O rei deu tudo, porque a boa mão de Deus estava sobre ele. Em Jerusalém, Neemias examinou o muro de noite e chamou o povo: vamos reconstruir! Eles responderam: levantemo-nos e edifiquemos.',
 events:[['O muro fendido','Ne 1:3'],['Chorou e orou','Ne 1:4'],['O rosto triste','Ne 2:2'],['Então orei','Ne 2:4'],['A boa mão de Deus','Ne 2:8'],['Levantemo-nos e edifiquemos','Ne 2:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Orai sem cessar.','1Ts 5:17'],['Chorai com os que choram.','Rm 12:15'],['Somos cooperadores de Deus; vós sois... edifício de Deus.','1Co 3:9']]},
 promessa:{t:'O Deus dos céus faz prosperar a obra dos seus servos', ref:'Ne 2:20'},
 versiculo:{v:'O Deus dos céus é o que nos fará prosperar', ref:'Ne 2:20'},
 conversa:['O que Neemias fez ao saber do muro? (Ne 1:4)','O que Neemias fez antes de responder ao rei? (Ne 2:4)','O que o povo respondeu? (Ne 2:18)'],
 read:'Leiam Neemias 1:4 e 2:4-8. Perguntem: o que me faz chorar e orar? Estou pronto para orar em qualquer momento?',
 estudo:{
  leitura:'Neemias 1–2; Deuteronômio 30:1-5; Daniel 9:3-19; Provérbios 21:1; 1 Tessalonicenses 5:17; 1 Coríntios 3:9-11',
  interpretar:[
   {q:'Como Neemias reagiu às más notícias?',
    ops:['Chorou, jejuou e orou ao Deus dos céus','Ficou irado e marchou logo contra Samaria','Escondeu a notícia de todos para não sofrer'],
    com:'Assentei-me, e chorei, e lamentei por alguns dias; e estive jejuando e orando (Ne 1:4).', refs:'Ne 1:4-11'},
   {q:'O que a oração rápida de Neemias ensina?',
    com:'Que quem ora sempre pode orar em qualquer momento, até numa conversa com o rei (Ne 2:4; 1Ts 5:17).', refs:'Ne 2:4'},
   {q:'A quem Neemias atribuiu o sucesso?',
    ops:['À boa mão de Deus sobre ele','À sua amizade com o rei','Ao seu talento de organizar'],
    com:'O rei mo deu, segundo a boa mão do meu Deus sobre mim (Ne 2:8).', refs:'Ne 2:8,18,20'}
  ],
  comparar:{t:'orar e agir', passagens:[
    {ref:'Ne 2:4', t:'Então, orei ao Deus dos céus e disse ao rei.'},
    {ref:'Ne 4:9', t:'Nós oramos ao nosso Deus e pusemos uma guarda.'},
    {ref:'Tg 2:17', t:'A fé, se não tiver as obras, é morta em si mesma.'}],
   q:'O que essas passagens mostram?',
   com:'Neemias sempre une oração e ação: ele ora e trabalha.'},
  cristo:'Neemias deixou o conforto do palácio para reconstruir a cidade em ruínas do seu povo. Jesus deixou a glória do céu para reconstruir o que o pecado destruiu (Fp 2:6-8). Neemias chorou por Jerusalém; Jesus também chorou sobre ela (Lc 19:41). E ele edifica a sua igreja com pedras vivas (1Pe 2:5).',
  aplicar:['Leve a Deus em oração algo "em ruínas" que pesa no seu coração.','Pratique hoje orações rápidas no meio das tarefas, como Neemias.']
 }});

/* ===================== Ne 3 ===================== */
CAPS.push({...RET, id:'ne-02', title:'Neemias 3: cada um diante da sua casa', ref:'Ne 3',
 scenes:[
  {place:'A porta do Gado', ref:'Ne 3:1-5', bg:'portas', cue:'campo', flags:{gente:[{id:'eliasibe',nm:'Eliasibe',k:'old',r:'laA',x:160},{id:'sacerdote',nm:'Sacerdote',r:'laA',x:230}]},
   hot:[{n:'gado',x:300,y:240,label:'Começando pelos sacerdotes'}], beats:[
    {nar:'E levantou-se Eliasibe, o sumo sacerdote, com os seus irmãos, os sacerdotes, e edificaram a porta do Gado; consagraram-na e levantaram as suas portas.', ref:'Ne 3:1'},
    {game:'lacuna', w:'Gado', ops:['Peixe','Ouro']},
    {nar:'Os tecoítas repararam; porém os seus nobres não meteram o seu pescoço ao serviço do seu Senhor.', ref:'Ne 3:5'},
    {game:'texto', q:'Quem começou a reconstrução, segundo o capítulo?', ops:['O sumo sacerdote e os sacerdotes, na porta do Gado','Os soldados persas','Só Neemias'], ref:'Ne 3:1', tip:'Os líderes espirituais deram o exemplo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ourives, perfumistas e filhas', ref:'Ne 3:6-14', bg:'portas', cue:'campo', flags:{gente:[{id:'salum',nm:'Salum',k:'old',r:'laD',x:140},{id:'filha',nm:'Filha de Salum',k:'woman',r:'laE',x:200},{id:'filha',nm:'Filha de Salum',k:'woman',r:'laC',x:260}]},
   hot:[{n:'gente',x:300,y:240,label:'Todo tipo de gente'}], beats:[
    {nar:'Ao seu lado repararam ourives e perfumistas. E, ao seu lado, reparou Salum, maioral da metade do distrito de Jerusalém, ele e as suas filhas.', ref:'Ne 3:8,12'},
    {game:'lacuna', w:'filhas', ops:['servos','soldados']},
    {game:'texto', q:'Que tipo de gente trabalhou no muro?', ops:['Sacerdotes, ourives, perfumistas, governantes e até filhas','Só pedreiros profissionais','Só os persas'], ref:'Ne 3:1,8,12', tip:'Cada um com o que sabia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Defronte da sua casa', ref:'Ne 3:15-32', bg:'portas', cue:'alianca', flags:{aberto:true, gente:POVO},
   hot:[{n:'casa',x:300,y:240,label:'Dez portas e um muro'}], beats:[
    {nar:'Depois dele, repararam os sacerdotes, cada um defronte da sua casa. Depois dele, reparou Mesulão, defronte da sua câmara.', ref:'Ne 3:28,30'},
    {game:'lacuna', w:'casa', ops:['praça','vinha']},
    {nar:'E entre a câmara do canto e a porta do Gado repararam os ourives e os mercadores.', ref:'Ne 3:32'},
    {game:'ordem', prompt:'Siga o muro pelas portas, a partir da porta do Gado.', items:['Porta do Gado','Porta do Peixe','Porta Velha','Porta do Vale','Porta do Monturo','Porta da Fonte'], ref:'Ne 3:1-15', done:'O capítulo dá a volta inteira no muro e termina na mesma porta do Gado: cada trecho tinha um nome e uma família.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Repararam os sacerdotes, cada um defronte da sua casa', ref:'Ne 3:28'}
  ]}
 ],
 notes:{
  gado:{tipo:'teo', t:'Começando pelos sacerdotes', p:['A porta do Gado (ou das Ovelhas) ficava perto do templo; por ela entravam os animais para o sacrifício. O sumo sacerdote começou ali e a consagrou (Ne 3:1).','Perto dessa porta ficava o tanque de Betesda, onde Jesus curou o paralítico (Jo 5:2). Os nobres de Tecoa se recusaram a trabalhar (Ne 3:5), mas o povo simples de Tecoa fez dois trechos (Ne 3:5,27).'], src:'Ne 3:1-5,27; 12:39; Jo 5:2.'},
  gente:{tipo:'teo', t:'Todo tipo de gente', p:['Ourives e perfumistas não eram pedreiros, mas trabalharam. Salum construiu com as suas filhas (Ne 3:12). Governantes de distritos, levitas, mercadores e gente de cidades vizinhas também (Ne 3:9,17,32).','O capítulo é uma lista de nomes, como um memorial: Deus vê e registra quem trabalha na sua obra (Hb 6:10).'], src:'Ne 3; Rm 16:1-16; 1Co 12:12-27; Hb 6:10.'},
  casa:{tipo:'hist', t:'Dez portas e um muro', p:['O capítulo dá a volta no muro no sentido anti-horário, passando por portas como a do Peixe, a Velha, a do Vale, a do Monturo, a da Fonte, a das Águas, a dos Cavalos e a Oriental, até voltar à do Gado (Ne 3:1-32).','Muitos repararam "defronte da sua casa" (Ne 3:10,23,28-30): começar perto de onde se mora tornava o trabalho mais eficiente e mais pessoal. A obra grande foi feita em pedaços.'], src:'Ne 3; 12:31-40.'}
 },
 endTitle:'Cada um no seu trecho', endText:'O sumo sacerdote Eliasibe e os sacerdotes começaram reconstruindo a porta do Gado e a consagraram a Deus. Depois, o capítulo dá a volta inteira no muro, nomeando quem reconstruiu cada parte: ourives, perfumistas, comerciantes, levitas, governantes e até Salum com as suas filhas. Muitos trabalharam em frente à própria casa. Só os nobres de Tecoa não quiseram trabalhar, enquanto o povo simples de Tecoa fez dois trechos. Cada um fez a sua parte, e a obra grande foi feita em pedaços.',
 events:[['A porta do Gado','Ne 3:1'],['Os nobres de Tecoa','Ne 3:5'],['Ourives e perfumistas','Ne 3:8'],['Salum e as filhas','Ne 3:12'],['Defronte da sua casa','Ne 3:28'],['De volta à porta do Gado','Ne 3:32']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque assim como o corpo é um e tem muitos membros...','1Co 12:12'],['Deus não é injusto para se esquecer da vossa obra.','Hb 6:10'],['Cada um administre aos outros o dom como o recebeu.','1Pe 4:10']]},
 promessa:{t:'Deus vê e lembra o trabalho de cada um', ref:'Ne 3; Hb 6:10'},
 versiculo:{v:'Repararam os sacerdotes, cada um defronte da sua casa', ref:'Ne 3:28'},
 conversa:['Quem começou a reconstrução? (Ne 3:1)','Quem trabalhou com as filhas? (Ne 3:12)','Onde muitos trabalharam? (Ne 3:28)'],
 read:'Leiam Neemias 3:1,5,12,28 e 1 Pedro 4:10. Perguntem: qual é o meu "trecho do muro" na casa de Deus?',
 estudo:{
  leitura:'Neemias 3; 12:31-40; João 5:1-9; Romanos 12:4-8; 1 Coríntios 12:12-27; 1 Pedro 4:10-11',
  interpretar:[
   {q:'Por que o sumo sacerdote começou pela porta do Gado?',
    ops:['Ficava junto ao templo, por onde entravam os sacrifícios','Era a porta mais alta da cidade, de onde se via todo o vale','Era a porta mais nova, que precisava de menos trabalho'],
    com:'Edificaram a porta do Gado; consagraram-na (Ne 3:1).', refs:'Ne 3:1; Jo 5:2'},
   {q:'O que a lista de nomes ensina?',
    com:'Que a obra de Deus é feita por todos, cada um com os seus dons, e que Deus registra quem trabalha (Ne 3; Hb 6:10).', refs:'Ne 3; Hb 6:10'},
   {q:'Qual foi a falha dos nobres de Tecoa?',
    ops:['Não meteram o pescoço ao serviço do seu Senhor','Fugiram para a Pérsia com o dinheiro da obra','Construíram a sua parte mais alta que as outras'],
    com:'Os seus nobres não meteram o seu pescoço ao serviço do seu Senhor (Ne 3:5).', refs:'Ne 3:5,27'}
  ],
  comparar:{t:'muitos membros, uma obra', passagens:[
    {ref:'Ne 3:12', t:'Reparou Salum... ele e as suas filhas.'},
    {ref:'1Co 12:12', t:'Assim como o corpo é um e tem muitos membros.'},
    {ref:'Ef 4:16', t:'Todo o corpo, bem ajustado e ligado... faz o seu aumento.'}],
   q:'O que essas passagens mostram?',
   com:'O muro de Jerusalém e a igreja são construídos do mesmo jeito: cada um no seu lugar.'},
  cristo:'O muro começou e terminou na porta do Gado, a porta dos sacrifícios. Jesus é o Cordeiro de Deus e a porta das ovelhas: eu sou a porta; se alguém entrar por mim, salvar-se-á (Jo 10:7-9). E ele edifica a sua igreja com cada um dos seus, dando a cada um um dom (Ef 4:7,16).',
  aplicar:['Descubra um "trecho" concreto da sua igreja ou casa que você pode cuidar.','Agradeça a Deus por alguém que trabalha em silêncio na igreja e diga isso a essa pessoa.']
 }});

/* ===================== Ne 4 ===================== */
CAPS.push({...RET, id:'ne-03', title:'Neemias 4: com uma mão trabalhavam, e com a outra seguravam as armas', ref:'Ne 4',
 scenes:[
  {place:'Que fazem estes fracos judeus?', ref:'Ne 4:1-6', bg:'portas', cue:'luto', flags:{gente:INIM},
   hot:[{n:'zombaria',x:300,y:240,label:'Uma raposa no muro'}], beats:[
    {who:'Sambalate', t:'Que fazem estes fracos judeus? Permitir-se-lhes-á isso? Sacrificarão? Acabá-lo-ão num só dia?', ref:'Ne 4:2'},
    {who:'Tobias', t:'Ainda que edifiquem, vindo uma raposa, derrubará facilmente o seu muro de pedra.', ref:'Ne 4:3'},
    {game:'lacuna', w:'raposa', ops:['águia','tempestade']},
    {nar:'Porém edificamos o muro, e todo o muro se cerrou até sua metade; porque o povo tinha ânimo para trabalhar.', ref:'Ne 4:6'},
    {game:'texto', q:'Como o povo respondeu à zombaria?', ops:['Continuou trabalhando com ânimo, e o muro chegou à metade','Parou a obra','Respondeu com insultos'], ref:'Ne 4:6', tip:'Neemias orou e o povo trabalhou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Oramos e pusemos uma guarda', ref:'Ne 4:7-14', bg:'portas', cue:'alianca', flags:{noite:true, gente:[{...NEE, x:200},...POVO.slice(0,2)]},
   hot:[{n:'guarda',x:300,y:240,label:'Dez vezes'}], beats:[
    {nar:'Os inimigos conspiraram para pelejar contra Jerusalém. Porém nós oramos ao nosso Deus e pusemos uma guarda contra eles, de dia e de noite.', ref:'Ne 4:8-9'},
    {game:'lacuna', w:'guarda', ops:['festa','ponte']},
    {who:'Neemias', t:'Não os temais; lembrai-vos do Senhor, grande e terrível, e pelejai pelos vossos irmãos, vossos filhos, vossas filhas, vossas mulheres e vossas casas.', ref:'Ne 4:14'},
    {game:'texto', q:'O que Neemias fez diante da ameaça?', ops:['Orou e pôs guardas: fé e prudência juntas','Só orou e não fez nada','Só pôs guardas, sem orar'], ref:'Ne 4:9', tip:'As duas coisas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A espada e a trombeta', ref:'Ne 4:15-23', bg:'portas', cue:'campo', flags:{gente:[{id:'construtor',nm:'Construtor',r:'laC',x:140},{...NEE, x:200},{id:'trombeteiro',nm:'Trombeteiro',r:'laA',x:260}]},
   hot:[{n:'trombeta',x:300,y:240,label:'Nem tiramos a roupa'}], beats:[
    {nar:'Os que edificavam o muro, e os que traziam as cargas, com uma mão faziam a obra e na outra tinham as armas. E os edificadores cada um trazia a sua espada cingida aos lombos.', ref:'Ne 4:17-18'},
    {who:'Neemias', t:'No lugar onde ouvirdes o som da buzina, ali vos ajuntareis conosco; o nosso Deus pelejará por nós.', ref:'Ne 4:20'},
    {game:'lacuna', w:'pelejará', ops:['esquecerá','dormirá']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Que fazem estes fracos judeus?','Uma raposa derrubaria o muro','O muro chega à metade','Os inimigos conspiram','Oramos e pusemos uma guarda','Uma mão na obra, outra na arma'], ref:'Ne 4', done:'Zombaria, ameaça e cansaço não pararam a obra: o povo orava, vigiava e trabalhava, confiando que Deus pelejaria por eles.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Porém nós oramos ao nosso Deus e pusemos uma guarda contra eles', ref:'Ne 4:9'}
  ]}
 ],
 notes:{
  zombaria:{tipo:'hist', t:'Uma raposa no muro', p:['Sambalate era governador de Samaria, e Tobias, um oficial amonita. Um papiro de Elefantina (Egito), de 407 a.C., cita "Sambalate, governador de Samaria", confirmando a figura histórica.','A zombaria quer tirar o ânimo antes da força. Neemias não respondeu aos zombadores: orou e entregou a causa a Deus (Ne 4:4-5). O povo tinha ânimo, literalmente "coração", para trabalhar (Ne 4:6).'], src:'Ne 2:10,19; 4:1-6; Sl 123:3-4; 1Pe 2:23.'},
  guarda:{tipo:'teo', t:'Dez vezes', p:['Os judeus que moravam perto dos inimigos vieram dez vezes avisar dos ataques (Ne 4:12). Os carregadores estavam exaustos e o entulho era muito (Ne 4:10).','Neemias organizou famílias com espadas, lanças e arcos nos lugares baixos do muro e lembrou o povo de quem Deus é: grande e terrível (Ne 4:13-14). Fé não é descuido; prudência não é falta de fé.'], src:'Ne 4:7-14; Sl 127:1; Mt 26:41.'},
  trombeta:{tipo:'teo', t:'Nem tiramos a roupa', p:['Metade trabalhava e metade vigiava; os construtores levavam a espada na cintura (Ne 4:16-18). O muro era longo e o povo espalhado, então a trombeta reuniria todos no ponto atacado (Ne 4:19-20).','Neemias e os seus homens não tiravam a roupa, nem para dormir, exceto para se lavar (Ne 4:23). Paulo usa imagem parecida: a espada do Espírito, que é a palavra de Deus (Ef 6:17).'], src:'Ne 4:15-23; Ef 6:10-18; 1Pe 5:8-9.'}
 },
 endTitle:'Orar, vigiar e trabalhar', endText:'Sambalate zombou: o que fazem esses judeus fracos? Tobias riu: se uma raposa subir no muro, ele cai. Mas o povo continuou, porque tinha ânimo para trabalhar, e o muro chegou à metade. Os inimigos planejaram atacar. Neemias orou a Deus e pôs guardas de dia e de noite, e disse: não tenham medo; lembrem-se do Senhor, grande e terrível, e lutem pelas suas famílias. Os construtores trabalhavam com uma mão e seguravam a arma com a outra. Neemias disse: quando ouvirem a trombeta, juntem-se a nós; o nosso Deus lutará por nós.',
 events:[['Que fazem estes fracos judeus?','Ne 4:2'],['Uma raposa','Ne 4:3'],['O muro até a metade','Ne 4:6'],['Oramos e pusemos guarda','Ne 4:9'],['Lembrai-vos do Senhor','Ne 4:14'],['Uma mão na obra, outra na arma','Ne 4:17']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Vigiai e orai, para que não entreis em tentação.','Mt 26:41'],['Tomai a espada do Espírito, que é a palavra de Deus.','Ef 6:17'],['Não nos cansemos de fazer o bem.','Gl 6:9']]},
 promessa:{t:'O nosso Deus pelejará por nós', ref:'Ne 4:20'},
 versiculo:{v:'Porém nós oramos ao nosso Deus e pusemos uma guarda contra eles', ref:'Ne 4:9'},
 conversa:['O que Tobias disse sobre a raposa? (Ne 4:3)','O que Neemias fez quando os inimigos conspiraram? (Ne 4:9)','Como os construtores trabalhavam? (Ne 4:17)'],
 read:'Leiam Neemias 4:6-9,14 e Efésios 6:10-18. Perguntem: como eu oro, vigio e trabalho ao mesmo tempo?',
 estudo:{
  leitura:'Neemias 4; Salmo 127:1; Mateus 26:41; Gálatas 6:9; Efésios 6:10-18; 1 Pedro 5:8-9',
  interpretar:[
   {q:'O que manteve a obra quando zombaram?',
    ops:['O povo tinha ânimo para trabalhar, e Neemias orou','Os inimigos desistiram, e Neemias contratou mais soldados','O rei mandou um exército que ficou acampado junto ao muro'],
    com:'Edificamos o muro... porque o povo tinha ânimo para trabalhar (Ne 4:6).', refs:'Ne 4:4-6'},
   {q:'Como fé e prudência aparecem juntas no capítulo?',
    com:'Oraram ao nosso Deus e puseram uma guarda de dia e de noite (Ne 4:9); armados, confiavam que Deus pelejaria (Ne 4:20).', refs:'Ne 4:9,13-20'},
   {q:'Por que Neemias lembrou o povo das famílias?',
    ops:['Para lutarem por irmãos, filhos e casas, lembrando do Senhor','Para que cada um voltasse para casa e deixasse a obra para os levitas','Para mostrar que as famílias eram mais importantes do que o Senhor'],
    com:'Lembrai-vos do Senhor, grande e terrível, e pelejai pelos vossos irmãos... e vossas casas (Ne 4:14).', refs:'Ne 4:14'}
  ],
  comparar:{t:'vigiai e orai', passagens:[
    {ref:'Ne 4:9', t:'Nós oramos ao nosso Deus e pusemos uma guarda.'},
    {ref:'Mt 26:41', t:'Vigiai e orai, para que não entreis em tentação.'},
    {ref:'1Pe 5:8', t:'Sede sóbrios, vigiai, porque o diabo... anda em derredor.'}],
   q:'O que essas passagens mostram?',
   com:'Em Jerusalém e na vida cristã, a obra de Deus pede oração e vigilância juntas.'},
  cristo:'Os construtores do muro trabalhavam com a espada na cintura, porque havia inimigos ao redor. A igreja também tem um inimigo, mas Jesus já venceu na cruz (Cl 2:15) e nos dá a armadura de Deus e a espada do Espírito, a Palavra (Ef 6:11,17). Ele, como Neemias, nos chama: vigiai e orai (Mt 26:41).',
  aplicar:['Quando alguém zombar da sua fé, ore em vez de discutir.','Escolha um versículo para ser a sua "espada" esta semana e decore-o.']
 }});

/* ===================== Ne 5 ===================== */
CAPS.push({...RET, id:'ne-04', title:'Neemias 5: o clamor dos pobres', ref:'Ne 5',
 scenes:[
  {place:'Os nossos filhos são escravos', ref:'Ne 5:1-5', bg:'campina', cue:'luto', flags:{gente:[{id:'pobre',nm:'Pobre',r:'laD',x:150,ex:'chora'},{id:'pobre',nm:'Mãe',k:'woman',r:'laE',x:220,ex:'chora'}]},
   hot:[{n:'clamor',x:300,y:240,label:'Fome, impostos e juros'}], beats:[
    {nar:'Foi, porém, grande o clamor do povo e de suas mulheres contra os judeus, seus irmãos.', ref:'Ne 5:1'},
    {who:'Os pobres', t:'Empenhamos as nossas terras, as nossas vinhas e as nossas casas, para tomarmos trigo nesta fome. Eis que sujeitamos nossos filhos e nossas filhas para serem servos.', ref:'Ne 5:3,5'},
    {game:'lacuna', w:'filhas', ops:['ovelhas','moedas']},
    {game:'texto', q:'Quem estava explorando os pobres?', ops:['Os próprios irmãos judeus, os nobres e magistrados','Os persas','Sambalate'], ref:'Ne 5:1,7', tip:'O inimigo agora estava dentro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não é bom o que fazeis', ref:'Ne 5:6-13', bg:'portas', cue:'alianca', flags:{aberto:true, gente:[{...NEE, x:150},{id:'nobre',nm:'Nobre',r:'laB',x:220},{id:'nobre',nm:'Magistrado',k:'old',r:'laA',x:280}]},
   hot:[{n:'juros',x:300,y:240,label:'A lei sobre empréstimos'}], beats:[
    {nar:'Ouvindo eu o seu clamor, muito me enfadei. Repreendi os nobres e os magistrados e lhes disse:', ref:'Ne 5:6-7'},
    {who:'Neemias', t:'Não é bom o que fazeis; porventura, não andareis no temor do nosso Deus, por causa do opróbrio dos gentios, os nossos inimigos?', ref:'Ne 5:9'},
    {game:'lacuna', w:'temor', ops:['caminho','ouro']},
    {nar:'Então, disseram: restituir-lhes-emos e nada procuraremos deles; faremos assim como dizes. E toda a congregação disse: Amém! E louvaram ao Senhor.', ref:'Ne 5:12-13'},
    {game:'texto', q:'Por que Neemias disse que aquilo não era bom?', ops:['Não andavam no temor de Deus e envergonhavam o povo diante dos inimigos','Porque dava pouco lucro','Porque o rei proibia'], ref:'Ne 5:9', tip:'O testemunho estava em jogo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Por causa do temor de Deus', ref:'Ne 5:14-19', bg:'palacio', cue:'alianca', flags:{trono:false, gente:[{...NEE, x:180},...POVO.slice(1,3)]},
   hot:[{n:'pao',x:300,y:240,label:'Cento e cinquenta à mesa'}], beats:[
    {nar:'Doze anos fui governador, e eu e meus irmãos não comemos o pão do governador. Os governadores anteriores oprimiam o povo; porém eu assim não fiz, por causa do temor de Deus.', ref:'Ne 5:14-15'},
    {game:'lacuna', w:'Deus', ops:['rei','povo']},
    {who:'Neemias', t:'Lembra-te de mim para bem, ó meu Deus, e de tudo quanto fiz a este povo.', ref:'Ne 5:19'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['O clamor dos pobres','Terras e filhos empenhados','Neemias se enfada','Não é bom o que fazeis','Os nobres restituem','Neemias não come o pão do governador'], ref:'Ne 5', done:'Neemias enfrentou a injustiça entre irmãos e deu o exemplo: não usou o cargo para se servir, mas para servir.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Porém eu assim não fiz, por causa do temor de Deus', ref:'Ne 5:15'}
  ]}
 ],
 notes:{
  clamor:{tipo:'hist', t:'Fome, impostos e juros', p:['Enquanto construíam o muro, muitos não podiam cuidar das plantações. Houve fome, e para pagar o imposto do rei persa as famílias empenhavam terras e vendiam os filhos como servos aos próprios irmãos (Ne 5:2-5).','O clamor lembra o de Israel no Egito (Êx 3:7). Agora o opressor era o vizinho judeu.'], src:'Êx 3:7-9; Ne 5:1-5; Am 2:6-7; Tg 5:4.'},
  juros:{tipo:'teo', t:'A lei sobre empréstimos', p:['A lei proibia cobrar juros do irmão pobre e mandava libertar servos hebreus (Êx 22:25; Lv 25:35-43). Neemias convocou uma assembleia e expôs a injustiça publicamente (Ne 5:7-8).','Ele mesmo emprestava sem juros e pediu que todos devolvessem campos, vinhas, casas e a centésima parte cobrada (Ne 5:10-11). Sacudiu o regaço como sinal de juízo sobre quem não cumprisse (Ne 5:13).'], src:'Êx 22:25-27; Lv 25:35-43; Dt 15:7-11; Ne 5:6-13.'},
  pao:{tipo:'teo', t:'Cento e cinquenta à mesa', p:['Neemias tinha direito a um sustento de governador, pago pelo povo, mas não o cobrou durante doze anos. Pelo contrário, sustentava 150 pessoas na sua mesa, à própria custa (Ne 5:14-18).','A oração "lembra-te de mim para bem" aparece várias vezes no livro (Ne 5:19; 13:14,22,31): Neemias trabalhava diante de Deus, não para ser visto pelos homens.'], src:'Ne 5:14-19; 13:14,22,31; 1Co 9:12-18; Mt 20:25-28.'}
 },
 endTitle:'Servir, não se servir', endText:'Durante a construção do muro houve fome, e muitos pobres tiveram de empenhar campos e casas e até entregar os filhos como servos aos próprios irmãos judeus, para pagar o imposto do rei. O povo clamou. Neemias ficou muito irritado e repreendeu os nobres: não é bom o que fazeis; não deveis andar no temor de Deus? Eles prometeram devolver tudo, e o povo disse amém e louvou a Deus. Neemias mesmo, nos doze anos como governador, não cobrou o sustento a que tinha direito, por causa do temor de Deus.',
 events:[['O clamor do povo','Ne 5:1'],['Filhos como servos','Ne 5:5'],['Neemias se enfada','Ne 5:6'],['Não é bom o que fazeis','Ne 5:9'],['Restituir-lhes-emos','Ne 5:12'],['Por causa do temor de Deus','Ne 5:15']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O Filho do Homem não veio para ser servido, mas para servir.','Mc 10:45'],['A religião pura... é esta: visitar os órfãos e as viúvas nas suas tribulações.','Tg 1:27'],['Levai as cargas uns dos outros.','Gl 6:2']]},
 promessa:{t:'Deus se lembra para bem de quem serve no seu temor', ref:'Ne 5:19'},
 versiculo:{v:'Porém eu assim não fiz, por causa do temor de Deus', ref:'Ne 5:15'},
 conversa:['Por que os pobres clamaram? (Ne 5:3-5)','O que Neemias disse aos nobres? (Ne 5:9)','Por que Neemias não comeu o pão do governador? (Ne 5:15)'],
 read:'Leiam Neemias 5:9-15 e Marcos 10:42-45. Perguntem: uso o que tenho para servir ou para me servir?',
 estudo:{
  leitura:'Êxodo 22:25-27; Levítico 25:35-43; Neemias 5; Amós 2:6-7; Marcos 10:42-45; Tiago 2:14-17; 5:1-6',
  interpretar:[
   {q:'Qual era o problema dentro de Jerusalém?',
    ops:['Irmãos ricos exploravam irmãos pobres com juros e servidão','Estrangeiros ricos compravam as casas de todos os sacerdotes','Os pobres se recusavam a trabalhar no muro da cidade'],
    com:'Foi grande o clamor do povo... contra os judeus, seus irmãos (Ne 5:1).', refs:'Ne 5:1-8'},
   {q:'Por que a injustiça envergonhava o povo diante dos inimigos?',
    com:'Porque um povo que dizia temer a Deus estava agindo contra a lei de Deus e dava motivo de zombaria aos gentios (Ne 5:9).', refs:'Ne 5:9'},
   {q:'Que exemplo Neemias deu como governador?',
    ops:['Não cobrou o seu sustento e alimentava muitos à sua custa','Cobrou menos imposto dos ricos para que eles ajudassem os pobres','Deixou o cargo e foi trabalhar no campo com os lavradores'],
    com:'Não comemos o pão do governador... por causa do temor de Deus (Ne 5:14-15).', refs:'Ne 5:14-18'}
  ],
  comparar:{t:'servir o povo', passagens:[
    {ref:'Ne 5:15', t:'Porém eu assim não fiz, por causa do temor de Deus.'},
    {ref:'1Co 9:12', t:'Não usamos deste direito; antes, suportamos tudo.'},
    {ref:'Mc 10:45', t:'Não veio para ser servido, mas para servir.'}],
   q:'O que essas passagens mostram?',
   com:'Neemias e Paulo abriram mão de direitos pelo bem dos outros, seguindo o caminho que Jesus mostrou.'},
  cristo:'Neemias poderia viver às custas do povo, mas escolheu servir e sustentar outros à sua própria custa. Jesus, o Rei dos reis, não veio para ser servido, mas para servir e dar a vida em resgate de muitos (Mc 10:45). Ele resgata os que estavam vendidos e devolve a herança aos pobres (Lc 4:18).',
  aplicar:['Há alguém próximo passando necessidade? Faça algo concreto esta semana.','Pense em um direito que você pode abrir mão para servir alguém.']
 }});

/* ===================== Ne 6 ===================== */
CAPS.push({...RET, id:'ne-05', title:'Neemias 6: o muro acabado em cinquenta e dois dias', ref:'Ne 6',
 scenes:[
  {place:'Estou fazendo uma grande obra', ref:'Ne 6:1-9', bg:'portas', cue:'alianca', flags:{gente:[{...NEE, x:200},{id:'mensageiro',nm:'Mensageiro',r:'laD',x:270}]},
   hot:[{n:'ono',x:300,y:240,label:'Quatro vezes, e uma carta aberta'}], beats:[
    {nar:'Sambalate e Gesém mandaram dizer a Neemias: vem, e congreguemo-nos juntamente nas aldeias, no vale de Ono. Porém intentavam fazer-lhe mal.', ref:'Ne 6:2'},
    {who:'Neemias', t:'Estou fazendo uma grande obra, de modo que não poderei descer; por que cessaria esta obra, enquanto eu a deixasse e fosse ter convosco?', ref:'Ne 6:3'},
    {game:'lacuna', w:'obra', ops:['casa','festa']},
    {nar:'Mandaram a mesma coisa quatro vezes, e uma quinta com uma carta aberta, acusando-o de querer ser rei. Neemias orou: agora, pois, ó Deus, esforça as minhas mãos.', ref:'Ne 6:4-9'},
    {game:'texto', q:'Por que Neemias não foi ao encontro em Ono?', ops:['Estava fazendo uma grande obra e eles queriam fazer-lhe mal','Estava doente','Não sabia o caminho'], ref:'Ne 6:2-3', tip:'Não desceu do muro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um homem como eu fugiria?', ref:'Ne 6:10-14', bg:'templo', cue:'luto', flags:{gente:[{...NEE, x:160},{id:'semaias',nm:'Semaías',k:'old',r:'laD',x:240}]},
   hot:[{n:'falsoprofeta',x:300,y:240,label:'O profeta comprado'}], beats:[
    {who:'Semaías', t:'Vamos juntamente à Casa de Deus, ao meio do templo, e fechemos as portas; porque virão matar-te.', ref:'Ne 6:10'},
    {who:'Neemias', t:'Um homem como eu fugiria? E quem há, como eu, que entre no templo e viva? De maneira nenhuma entrarei.', ref:'Ne 6:11'},
    {game:'lacuna', w:'fugiria', ops:['cantaria','dormiria']},
    {nar:'E conheci que eis que não era Deus quem o enviara; mas esta profecia falou contra mim, porque Tobias e Sambalate o subornaram, para que eu temesse e pecasse.', ref:'Ne 6:12-13'},
    {game:'texto', q:'Por que Neemias não se escondeu no templo?', ops:['Não era sacerdote e entrar seria pecado; e a profecia era comprada','Porque não tinha medo de nada','Porque o templo estava fechado'], ref:'Ne 6:11-13', tip:'Medo levando ao pecado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Deus fizera esta obra', ref:'Ne 6:15-19', bg:'portas', cue:'alianca', flags:{aberto:true, gente:POVO},
   hot:[{n:'cinquenta',x:300,y:240,label:'Vinte e cinco de elul'}], beats:[
    {nar:'Acabou-se, pois, o muro aos vinte e cinco do mês de elul, em cinquenta e dois dias.', ref:'Ne 6:15'},
    {nar:'E sucedeu que, ouvindo-o todos os nossos inimigos, temeram todos os gentios que havia em roda de nós e abateram-se muito em seus próprios olhos; porque reconheceram que o nosso Deus fizera esta obra.', ref:'Ne 6:16'},
    {game:'lacuna', w:'obra', ops:['guerra','festa']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['O convite para Ono','Estou fazendo uma grande obra','A carta aberta','Esforça as minhas mãos','Semaías: fujamos para o templo','O muro acaba em 52 dias'], ref:'Ne 6', done:'Distração, mentira e medo não tiraram Neemias do muro. Em 52 dias a obra acabou, e até os inimigos viram a mão de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Estou fazendo uma grande obra, de modo que não poderei descer', ref:'Ne 6:3'}
  ]}
 ],
 notes:{
  ono:{tipo:'teo', t:'Quatro vezes, e uma carta aberta', p:['O vale de Ono ficava a cerca de 40 km de Jerusalém, perto da fronteira. Ir até lá era deixar a obra e correr perigo (Ne 6:2). Neemias respondeu sempre igual: estou fazendo uma grande obra (Ne 6:3-4).','Depois veio uma carta aberta, para que todos lessem, acusando-o de rebelião contra o rei. Neemias negou e orou: esforça as minhas mãos (Ne 6:5-9). Contra a calúnia, a verdade e a oração.'], src:'Ne 6:1-9; Mt 5:11-12; 1Pe 2:12.'},
  falsoprofeta:{tipo:'teo', t:'O profeta comprado', p:['Semaías parecia um amigo preocupado, mas estava pago por Tobias e Sambalate (Ne 6:12). Esconder-se no santuário seria pecado: só os sacerdotes podiam entrar (Nm 18:7). Era uma armadilha para desacreditar Neemias.','Neemias reconheceu a falsidade porque a "profecia" contrariava a Palavra de Deus (Ne 6:12). Também a profetisa Noadia e outros tentavam amedrontá-lo (Ne 6:14).'], src:'Nm 18:7; Dt 13:1-5; Ne 6:10-14; 1Jo 4:1.'},
  cinquenta:{tipo:'hist', t:'Vinte e cinco de elul', p:['O muro foi terminado em 25 de elul (por volta de setembro/outubro de 445 a.C.), em apenas 52 dias (Ne 6:15). Escavações na Cidade de Davi encontraram trechos de muro desse período.','A conclusão rápida mostrou a todos que a obra era de Deus (Ne 6:16). Mas Tobias continuava com cartas e alianças dentro de Jerusalém (Ne 6:17-19): a luta não terminou com o muro.'], src:'Ne 6:15-19; Sl 127:1; Zc 4:6.'}
 },
 endTitle:'Uma grande obra', endText:'Quando o muro estava quase pronto, Sambalate e Gesém convidaram Neemias para um encontro no vale de Ono, para lhe fazer mal. Neemias respondeu: estou fazendo uma grande obra e não posso descer. Eles insistiram quatro vezes e depois mandaram uma carta aberta com mentiras. Neemias orou: fortalece as minhas mãos. Depois, Semaías, um falso profeta pago pelos inimigos, disse para ele se esconder no templo, mas Neemias recusou: um homem como eu fugiria? O muro foi terminado em 52 dias, e os inimigos reconheceram que Deus tinha feito aquela obra.',
 events:[['O convite para Ono','Ne 6:2'],['Uma grande obra','Ne 6:3'],['A carta aberta','Ne 6:5'],['Esforça as minhas mãos','Ne 6:9'],['Um homem como eu fugiria?','Ne 6:11'],['Cinquenta e dois dias','Ne 6:15']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ninguém que lança mão do arado e olha para trás é apto para o Reino de Deus.','Lc 9:62'],['Não creiais a todo espírito, mas provai se os espíritos são de Deus.','1Jo 4:1'],['Acabei a obra que me deste a fazer.','Jo 17:4']]},
 promessa:{t:'A obra que Deus começa ele leva até o fim', ref:'Ne 6:16'},
 versiculo:{v:'Estou fazendo uma grande obra, de modo que não poderei descer', ref:'Ne 6:3'},
 conversa:['O que Neemias respondeu ao convite para Ono? (Ne 6:3)','Por que Neemias não se escondeu no templo? (Ne 6:11-13)','Em quantos dias o muro ficou pronto? (Ne 6:15)'],
 read:'Leiam Neemias 6:1-3,15-16 e Filipenses 1:6. Perguntem: o que tem tentado me tirar da "grande obra" que Deus me deu?',
 estudo:{
  leitura:'Números 18:7; Neemias 6; Salmo 127:1; Lucas 9:62; João 17:4; Filipenses 1:6; 1 João 4:1',
  interpretar:[
   {q:'Que estratégia os inimigos usaram em Ono?',
    ops:['Distrair Neemias e tirá-lo da obra para fazer-lhe mal','Oferecer ouro a Neemias para que ele dividisse a obra com eles','Atacar os muros de noite enquanto o povo todo dormia'],
    com:'Intentavam fazer-me mal... Estou fazendo uma grande obra, de modo que não poderei descer (Ne 6:2-3).', refs:'Ne 6:1-4'},
   {q:'Como Neemias descobriu que Semaías era falso profeta?',
    com:'A mensagem levava ao pecado (entrar no santuário) e ao medo; contrariava a Palavra, então não vinha de Deus (Ne 6:12-13).', refs:'Ne 6:10-14; Dt 13:1-3'},
   {q:'O que os inimigos reconheceram no fim?',
    ops:['Que Deus fizera aquela obra','Que Neemias tinha mais soldados','Que o rei da Pérsia os enganara'],
    com:'Reconheceram que o nosso Deus fizera esta obra (Ne 6:16).', refs:'Ne 6:15-16'}
  ],
  comparar:{t:'acabar a obra', passagens:[
    {ref:'Ne 6:15', t:'Acabou-se, pois, o muro... em cinquenta e dois dias.'},
    {ref:'Jo 17:4', t:'Tendo consumado a obra que me deste a fazer.'},
    {ref:'Fp 1:6', t:'Aquele que em vós começou a boa obra a aperfeiçoará.'}],
   q:'O que essas passagens mostram?',
   com:'Neemias terminou o muro; Jesus consumou a obra da salvação; e Deus termina a obra que começou em nós.'},
  cristo:'Neemias não desceu do muro, apesar das distrações e ameaças. Jesus também foi tentado a descer, mas não desceu da cruz quando zombaram: desce da cruz, e creremos (Mt 27:40-42). Ficou até poder dizer: está consumado (Jo 19:30). E aquele que começou a boa obra em nós vai completá-la (Fp 1:6).',
  aplicar:['Identifique uma distração que tem tirado você da obra de Deus e diga "não posso descer".','Ore com Neemias: agora, ó Deus, fortalece as minhas mãos.']
 }});

})();
