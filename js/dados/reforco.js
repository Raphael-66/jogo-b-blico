/* Reforço de conteúdo: Naum, Habacuque, Eclesiastes e Cantares.
   Estes estudos tinham menos texto bíblico, menos registros e notas mais curtas que o resto do app.
   Aqui cada estudo ganha: mais versos (ARC) nas cenas, um registro novo, um parágrafo a mais em cada
   registro, uma pergunta de interpretação e uma aplicação. As regras do app continuam valendo:
   a Bíblia como autoridade, contexto histórico como apoio, Cristo no centro.
   Formato de cada entrada:
     beats: [[cena, [falas...], 'fim'?]]  -> entram logo depois da lacuna da cena (ou antes da exploração, com 'fim')
     hot:   [cena, {n,x,y,label}, nota]   -> um ponto novo na cena e o seu registro
     mais:  {chave: 'parágrafo'}          -> um parágrafo a mais no registro existente
     interp, aplicar                      -> acrescentados ao estudo */
window.REFORCO = {

/* ===================== NAUM ===================== */
'na-01': {
 beats:[
  [0, [{nar:'Quem pode permanecer diante do seu furor? E quem subsistirá diante do ardor da sua ira? A sua cólera se derrama como fogo, e as rochas por ele são derribadas.', ref:'Na 1:6'}]],
  [1, [{who:'Naum', t:'Mas com uma inundação transbordante acabará de uma vez com o seu lugar, e as trevas perseguirão os seus inimigos.', ref:'Na 1:8'}]],
  [2, [{who:'O Senhor', t:'Mas agora quebrarei o seu jugo de sobre ti e romperei as tuas ataduras.', ref:'Na 1:13'}]]
 ],
 hot:[1, {n:'r-na1-zeloso', x:130, y:280, label:'Deus zeloso'},
  {tipo:'teo', t:'Deus zeloso', p:['"Zeloso" (Na 1:2) não é ciúme mesquinho. É o amor da aliança, que não aceita dividir o coração do povo com ídolos (Êx 20:5; 34:14). O mesmo zelo que exige fidelidade também defende o povo contra quem o oprime.','Por isso o zelo de Deus é boa notícia para quem se abriga nele. Em Cristo, a ira que nós merecíamos caiu sobre ele, e agora somos salvos da ira por meio dele (Rm 5:9). Os discípulos lembraram do Salmo ao ver Jesus purificar o templo: o zelo da tua casa me devorará (Jo 2:17).'], src:'Êx 20:5; 34:14; Na 1:2; Jo 2:17; Rm 5:9.'}],
 mais:{
  ninive3:'O nome Naum significa "consolo". Para Judá, esmagado pela Assíria, a profecia contra Nínive era consolação: o Deus de Israel governa até o império mais forte da terra. Não se sabe onde ficava Elcós; Cafarnaum ("aldeia de Naum") talvez guarde o seu nome.',
  fortaleza:'Na 1:7 está entre duas descrições de juízo (Na 1:6 e 1:8), como uma rocha no meio da enchente: a inundação que leva Nínive não alcança quem está abrigado no Senhor. Jesus usa uma imagem parecida na casa construída sobre a rocha (Mt 7:24-25).',
  boasnovas:'O mesmo verso chama Judá a responder: celebra as tuas festas, cumpre os teus votos (Na 1:15). Quem recebe livramento responde com adoração e obediência, não com indiferença.'
 },
 interp:{q:'O que significa Deus ser "zeloso" em Na 1:2?',
  ops:['Que o seu amor de aliança não aceita rivais e defende o seu povo','Que ele se irrita com facilidade e muda de ideia a cada nova ofensa','Que ele tem inveja dos outros deuses e do culto que eles recebem'],
  com:'Zelo é o amor que não divide o coração do povo com ídolos (Êx 34:14) e que defende os seus contra o opressor (Na 1:2,13).', refs:'Êx 34:14; Na 1:2,13'},
 aplicar:'Leia Na 1:6-8 e repare onde está o verso 7. Agradeça em oração pelo abrigo que Cristo é no meio do juízo.'
},

'na-02': {
 beats:[
  [0, [{nar:'Porque o Senhor restaurará a glória de Jacó, como a glória de Israel; porque os saqueadores os despojaram e destruíram os seus sarmentos.', ref:'Na 2:2'}]],
  [1, [{nar:'Eis que eu estou contra ti, diz o Senhor dos Exércitos, e levantarei as tuas fraldas sobre a tua face, e às nações mostrarei a tua nudez, e aos reinos, a tua vergonha.', ref:'Na 3:5'}]],
  [2, [{who:'Naum', t:'És tu melhor do que Nô-Amom, que estava assentada entre os rios, cercada de águas? Todavia, ela foi levada, foi para o cativeiro.', ref:'Na 3:8,10'}]]
 ],
 hot:[0, {n:'r-na2-leoes', x:130, y:280, label:'O covil dos leões'},
  {tipo:'hist', t:'O covil dos leões', p:['"Onde está agora o covil dos leões?" (Na 2:11). Os reis assírios se apresentavam como caçadores de leões, e os relevos do palácio de Assurbanipal, em Nínive, mostram essas caçadas. Naum vira a imagem contra eles: a Assíria era o leão que despedaçava as nações para alimentar os seus filhotes (Na 2:12).','A Bíblia apresenta outro Leão: o Leão da tribo de Judá, que venceu (Ap 5:5). Quando João olha, vê um Cordeiro como havendo sido morto (Ap 5:6). Cristo não venceu despedaçando os outros, mas entregando a própria vida.'], src:'Na 2:11-13; Ap 5:5-6; relevos de caça de Assurbanipal, palácio norte de Nínive (séc. VII a.C.).'}],
 mais:{
  queda:'Relatos antigos falam de uma inundação que ajudou a abrir as defesas da cidade, o que combina com "as portas dos rios" (Na 2:6). A destruição foi tão completa que, duzentos anos depois, o historiador grego Xenofonte passou pelas ruínas sem saber que ali estivera Nínive.',
  sangue:'Naum compara Nínive a uma prostituta e feiticeira que vendia nações (Na 3:4): o poder assírio seduzia e escravizava. Deus não julga a cidade por ser grande, mas pela violência e pela mentira com que oprimia os fracos.',
  aplausos:'O livro termina com uma pergunta: sobre quem não passou continuamente a tua malícia? (Na 3:19). Jonas também termina com uma pergunta (Jn 4:11). Lidos juntos, os dois livros mostram a misericórdia oferecida e a justiça que vem quando a misericórdia é desprezada.'
 },
 interp:{q:'O que a promessa de restaurar "a glória de Jacó" (Na 2:2) mostra sobre o juízo de Nínive?',
  com:'O juízo tinha um alvo: libertar e restaurar o povo de Deus. A queda do opressor abria caminho para a restauração prometida (Na 1:13,15; 2:2).', refs:'Na 1:13,15; 2:2'},
 aplicar:'Pense em algo que parece grande e ameaçador demais na sua vida e entregue isso ao Senhor em oração (Na 1:7).'
},

/* ===================== HABACUQUE ===================== */
'hc-01': {
 beats:[
  [0, [{who:'Habacuque', t:'Por que me mostras a iniquidade e me fazes ver a vexação? Porque a destruição e a violência estão diante de mim; há também quem suscite a contenda e o litígio.', ref:'Hc 1:3'}]],
  [1, [{nar:'Os seus cavalos são mais ligeiros do que os leopardos e mais perspicazes do que os lobos à tarde; os seus cavaleiros vêm de longe; voam como águia que se apressa a comer.', ref:'Hc 1:8'}]],
  [2, [{who:'Habacuque', t:'E farias os homens como os peixes do mar, como os répteis, que não têm quem os governe?', ref:'Hc 1:14'}]]
 ],
 hot:[1, {n:'r-hc1-forca', x:130, y:280, label:'A sua força é o seu deus'},
  {tipo:'teo', t:'A sua força é o seu deus', p:['Deus descreve o babilônio como quem faz da própria força o seu deus (Hc 1:11). Ele sacrifica à sua rede e queima incenso à sua varredoura, porque por elas engorda a sua porção (Hc 1:16). A idolatria aqui não é uma estátua: é confiar no próprio poder.','O capítulo seguinte traz o contraste: o soberbo se incha, mas o justo, pela sua fé, viverá (Hc 2:4). O reino de Cristo não avança pela força das redes humanas. Ele foi crucificado em fraqueza, mas vive pelo poder de Deus (2Co 13:4).'], src:'Hc 1:11,15-16; 2:4; 2Co 13:4.'}],
 mais:{
  queixa:'Habacuque não reclama de Deus para os outros: ele leva a sua queixa a Deus. A oração honesta, mesmo cheia de perguntas, é um ato de fé, como nos salmos de lamento (Sl 13; 22).',
  caldeus:'Paulo cita Hc 1:5 em Antioquia da Pisídia como aviso a quem despreza o evangelho: vede, ó desprezadores, e espantai-vos (At 13:40-41). A obra que Deus realiza "em vossos dias" chegou ao auge na cruz e na ressurreição de Cristo.',
  segunda:'Mesmo perplexo, Habacuque se apoia no caráter de Deus: eterno, santo, Rocha (Hc 1:12). Quando não entendemos os caminhos de Deus, nos firmamos naquilo que sabemos dele.'
 },
 interp:{q:'O que a atitude de Habacuque ensina sobre a oração em tempos difíceis?',
  ops:['Que podemos levar a Deus as nossas perguntas, com honestidade e fé','Que é melhor não orar enquanto não entendermos o que está acontecendo','Que Deus fica irado com quem pergunta e só ouve quem fica em silêncio'],
  com:'Habacuque leva a sua dor ao Senhor e, ao mesmo tempo, confessa quem Deus é (Hc 1:2,12). A oração honesta é um caminho de fé, como nos salmos de lamento.', refs:'Hc 1:2,12; Sl 13'},
 aplicar:'Escreva uma oração honesta com a sua pergunta "até quando?" e termine com o que você sabe sobre Deus (Hc 1:12).'
},

'hc-02': {
 beats:[
  [1, [{nar:'Quanto mais que, por ser dado ao vinho, é desleal; é um homem soberbo que não se contém, que alarga como o inferno a sua alma e é como a morte, que não se farta.', ref:'Hc 2:5'}]],
  [2, [{nar:'Ai daquele que edifica a cidade com sangue e que funda a cidade com iniquidade!', ref:'Hc 2:12'},
       {nar:'Que aproveita o ídolo, para que o seu artífice o forme? É imagem de fundição, que ensina a mentira.', ref:'Hc 2:18'}]]
 ],
 hot:[0, {n:'r-hc2-espera', x:130, y:280, label:'Se tardar, espera-o'},
  {tipo:'teo', t:'Se tardar, espera-o', p:['A visão tem tempo determinado: se tardar, espera-o, porque certamente virá (Hc 2:3). Esperar aqui não é ficar parado, é vigiar, como o profeta sobre a sua torre (Hc 2:1). Hebreus aplica o verso à vinda de Cristo: aquele que há de vir virá e não tardará (Hb 10:37).','Antes do Natal, Simeão esperava a consolação de Israel e Ana falava do menino a todos os que esperavam a redenção (Lc 2:25,38). Deus cumpriu a promessa no tempo certo, em Belém, e cumprirá também a promessa da volta de Cristo.'], src:'Hc 2:1-3; Lc 2:25-38; Hb 10:36-38.'}],
 mais:{
  torre:'Escrever em tábuas, de modo legível "para que a possa ler o que correndo passa", fazia da visão um anúncio público e duradouro (Hc 2:2). A Palavra de Deus foi escrita para ser lida, guardada e conferida quando se cumprisse.',
  fe:'O justo vive pela fé: confiando na palavra de Deus e permanecendo fiel enquanto espera. Lutero contou que, ao entender este verso citado em Romanos 1:17, sentiu como se entrasse pelas portas abertas do paraíso: a justiça de Deus é dada de graça e recebida pela fé.',
  ais:'Os cinco ais denunciam a ganância, a violência, a exploração, a embriaguez e a idolatria (Hc 2:6-19). No meio deles, Deus promete que a terra se encherá do conhecimento da sua glória (Hc 2:14): a última palavra não é do opressor.'
 },
 interp:{q:'O que Deus responde a quem acha que a promessa está demorando?',
  ops:['Se tardar, espera-o, porque certamente virá','Se tardar, esquece-a, porque Deus mudou de plano','Se tardar, apressa-a com muitos sacrifícios e votos'],
  com:'A visão tem tempo determinado e não mentirá (Hc 2:3). Hebreus aplica isso à vinda de Cristo (Hb 10:37-38).', refs:'Hc 2:3; Hb 10:37-38'},
 aplicar:'Escolha uma promessa de Deus, escreva num papel e coloque onde você a leia todos os dias (Hc 2:2).'
},

'hc-03': {
 beats:[
  [1, [{nar:'Parou e mediu a terra; olhou e separou as nações; e os montes perpétuos foram esmiuçados, os outeiros eternos se encurvaram; os caminhos eternos lhe pertencem.', ref:'Hc 3:6'},
       {nar:'Tu saíste para salvamento do teu povo, para salvamento do teu ungido.', ref:'Hc 3:13'}]],
  [2, [{who:'Habacuque', t:'Ouvindo-o eu, o meu ventre se comoveu; à sua voz tremeram os meus lábios; entrou a podridão nos meus ossos; mas descansarei no dia da angústia.', ref:'Hc 3:16'}]]
 ],
 hot:[1, {n:'r-hc3-ungido', x:130, y:280, label:'Para salvamento do teu ungido'},
  {tipo:'teo', t:'Para salvamento do teu ungido', p:['"Ungido" traduz a palavra hebraica que dá "Messias". Aqui ela fala do rei da linhagem de Davi: Deus sai para salvar o seu povo e o seu ungido juntos (Hc 3:13). O destino do povo estava ligado ao rei que Deus escolheu.','Em Jesus, o Ungido, essa ligação chega à plenitude. André disse: achamos o Messias, que, traduzido, é o Cristo (Jo 1:41). Deus não salva o seu povo à parte do seu Ungido, mas nele e por meio dele.'], src:'Sl 2:2; Hc 3:13; Jo 1:41; At 4:26-27.'}],
 mais:{
  aviva:'O título fala de "Sigionote", provavelmente uma indicação musical, e o capítulo termina com uma instrução ao regente (Hc 3:1,19). A oração de Habacuque foi feita para ser cantada pelo povo: a fé em tempos difíceis também se aprende cantando.',
  teofania:'Temã e Parã ficam ao sul, na região de Edom e do Sinai (Dt 33:2). Habacuque lembra que o Deus que marchou com Israel no deserto é o mesmo que virá agora; a memória das obras antigas alimenta a esperança.',
  figueira:'As cervas pisam com segurança em penhascos onde outros animais caem. Habacuque não pede que Deus tire os montes, mas que lhe dê pés firmes para andar sobre eles (Hc 3:19; Sl 18:33).'
 },
 interp:{q:'O que Habacuque pede em Hc 3:2?',
  ops:['Que Deus avive a sua obra e, na ira, se lembre da misericórdia','Que Deus destrua logo a Babilônia e poupe todas as cidades de Judá do castigo','Que Deus lhe mostre o dia exato em que os inimigos chegarão à cidade'],
  com:'Ele não pede que o juízo seja cancelado, mas que a misericórdia não seja esquecida (Hc 3:2).', refs:'Hc 3:2'},
 aplicar:'Faça a sua própria lista de "ainda que" e termine com "todavia, eu me alegrarei no Senhor" (Hc 3:17-18).'
},

/* ===================== ECLESIASTES ===================== */
'ec-01': {
 beats:[
  [1, [{who:'O Pregador', t:'Amontoei também para mim prata e ouro, e tesouros dos reis e das províncias; provi-me de cantores e de cantoras, e das delícias dos filhos dos homens.', ref:'Ec 2:8'}]],
  [2, [{who:'O Pregador', t:'Então, vi eu que a sabedoria é mais excelente do que a estultícia, quanto a luz é mais excelente do que as trevas.', ref:'Ec 2:13'},
       {nar:'Porque ao homem que é bom diante dele dá Deus sabedoria, e conhecimento, e alegria.', ref:'Ec 2:26'}]]
 ],
 hot:[0, {n:'r-ec1-pregador', x:130, y:280, label:'Quem é o Pregador?'},
  {tipo:'hist', t:'Quem é o Pregador?', p:['"Pregador" traduz Coélet, alguém que reúne uma assembleia para ensinar (Ec 1:1,12). Ele se apresenta como filho de Davi, rei em Jerusalém, com sabedoria maior que a de todos antes dele, o que a tradição sempre ligou a Salomão (1Rs 4:29-34).','O livro olha a vida "debaixo do sol", isto é, como ela parece quando não se levantam os olhos para Deus. Por esse caminho tudo vira sopro, e o leitor é conduzido à conclusão: teme a Deus (Ec 12:13). Jesus disse de si mesmo: eis aqui está quem é maior do que Salomão (Mt 12:42).'], src:'1Rs 4:29-34; Ec 1:1,12; 12:9-13; Mt 12:42.'}],
 mais:{
  vaidade:'A palavra hebraica hevel aparece dezenas de vezes no livro. É também o nome de Abel (Gn 4:2), cuja vida passou como um sopro. Paulo ecoa a ideia ao dizer que a criação ficou sujeita à vaidade, esperando a libertação dos filhos de Deus (Rm 8:20-21).',
  experiencia:'O Pregador testou o prazer, as obras, a riqueza e a sabedoria, e nada encheu o coração. Agostinho resumiu essa busca numa oração famosa: fizeste-nos para ti, e inquieto está o nosso coração enquanto não repousa em ti.',
  presente:'O mesmo pão e a mesma alegria que são vaidade quando buscados como fim tornam-se bênção quando recebidos "da mão de Deus" (Ec 2:24-25). Paulo diz que Deus nos dá abundantemente todas as coisas para delas gozarmos (1Tm 6:17).'
 },
 interp:{q:'Por que o Pregador olha a vida "debaixo do sol"?',
  ops:['Para mostrar como tudo fica vazio quando se vive sem levantar os olhos para Deus','Para ensinar que o sol era adorado em Israel e que isso explicava as injustiças da terra','Para mostrar que a vida ao ar livre é melhor do que a vida nos palácios de Jerusalém'],
  com:'"Debaixo do sol" é a vida vista só a partir da terra. Por esse caminho tudo é sopro; o livro nos leva a temer a Deus (Ec 12:13).', refs:'Ec 1:3,14; 12:13'},
 aplicar:'Liste três coisas que você busca para se sentir completo e agradeça a Deus por elas como presentes, não como deuses (Ec 2:24).'
},

'ec-02': {
 beats:[
  [0, [{nar:'Tempo de matar e tempo de curar; tempo de derribar e tempo de edificar.', ref:'Ec 3:3'},
       {nar:'Tempo de amar e tempo de aborrecer; tempo de guerra e tempo de paz.', ref:'Ec 3:8'}]],
  [1, [{who:'O Pregador', t:'Já tenho entendido que não há coisa melhor para eles do que alegrar-se e fazer bem na sua vida; e também que todo homem coma e beba e goze do bem de todo o seu trabalho; isso é um dom de Deus.', ref:'Ec 3:12-13'}]],
  [2, [{nar:'Quem sabe que o fôlego dos filhos dos homens sobe para cima e que o fôlego dos animais desce para baixo da terra?', ref:'Ec 3:21'}]]
 ],
 hot:[1, {n:'r-ec3-plenitude', x:130, y:280, label:'A plenitude dos tempos'},
  {tipo:'teo', t:'A plenitude dos tempos', p:['Se tudo tem o seu tempo determinado (Ec 3:1), a maior obra de Deus também teve a sua hora. Paulo escreve: vindo a plenitude dos tempos, Deus enviou seu Filho, nascido de mulher (Gl 4:4). Belém não foi acaso; aconteceu no tempo que Deus marcou.','Na vida de Jesus, o Evangelho de João repete que a sua hora ainda não tinha chegado (Jo 2:4; 7:30), até que ele mesmo disse: é chegada a hora (Jo 12:23). O Senhor que governou o tempo da cruz governa também os nossos tempos (Sl 31:15).'], src:'Sl 31:15; Ec 3:1,11; Jo 2:4; 12:23; Gl 4:4.'}],
 mais:{
  tempos:'Os pares vão dos extremos (nascer e morrer) para o meio da vida. Não são ordens para fazer cada coisa, mas a constatação de que a vida tem estações que não controlamos. A sabedoria é discernir a hora, como os filhos de Issacar, que entendiam os tempos (1Cr 12:32).',
  eternidade2:'Somos limitados ao tempo, mas fomos feitos com fome do eterno. Paulo diz que Deus determinou os tempos e os limites dos povos para que buscassem ao Senhor (At 17:26-27).',
  juizo2:'Ec 3:21 é uma pergunta honesta de quem olha só "debaixo do sol". O próprio livro responde depois: o espírito volta a Deus, que o deu (Ec 12:7). E Jesus trouxe à luz a vida e a imortalidade pelo evangelho (2Tm 1:10).'
 },
 interp:{q:'Como Ec 3 se liga ao nascimento de Jesus?',
  com:'Deus tem tempo para tudo. "Vindo a plenitude dos tempos, Deus enviou seu Filho, nascido de mulher" (Gl 4:4): Belém aconteceu na hora marcada por Deus.', refs:'Ec 3:1,11; Gl 4:4'},
 aplicar:'Diga em oração em que "tempo" da vida você está agora e entregue-o ao Senhor (Sl 31:15).'
},

'ec-03': {
 beats:[
  [0, [{who:'O Pregador', t:'Depois, voltei-me e atentei para todas as opressões que se fazem debaixo do sol; e eis que vi as lágrimas dos oprimidos, e eles não têm consolador.', ref:'Ec 4:1'}]],
  [1, [{nar:'Melhor é que não votes do que votes e não pagues.', ref:'Ec 5:5'}]],
  [2, [{who:'O Pregador', t:'Doce é o sono do trabalhador, quer coma pouco quer muito; mas a fartura do rico não o deixa dormir.', ref:'Ec 5:12'}]]
 ],
 hot:[0, {n:'r-ec4-consolador', x:130, y:280, label:'Não têm consolador'},
  {tipo:'teo', t:'Não têm consolador', p:['O Pregador vê as lágrimas dos oprimidos e repete duas vezes: não têm consolador (Ec 4:1). Debaixo do sol, a força está do lado dos opressores, e ninguém enxuga essas lágrimas.','O Novo Testamento responde com uma pessoa. Simeão esperava a consolação de Israel e a viu no menino Jesus (Lc 2:25-30). Jesus prometeu outro Consolador, o Espírito Santo (Jo 14:16), e no fim Deus enxugará de seus olhos toda lágrima (Ap 21:4).'], src:'Ec 4:1; Lc 2:25-30; Jo 14:16; 2Co 1:3-4; Ap 21:4.'}],
 mais:{
  dois:'O texto começa com o homem que trabalha sem fim e não tem filho nem irmão (Ec 4:8). A resposta não é só trabalhar menos, mas viver em comunhão. Na igreja levamos as cargas uns dos outros (Gl 6:2).',
  templo2:'O Pregador adverte contra o "sacrifício de tolos": ir à Casa de Deus falando muito e ouvindo pouco (Ec 5:1). Jesus diz algo parecido sobre as vãs repetições, pois o Pai sabe do que precisamos antes de pedirmos (Mt 6:7-8).',
  dinheiro:'Ec 5:19 traz o contraponto: poder gozar dos bens que Deus deu é dom de Deus. O problema não é ter, mas amar o dinheiro; Paulo diz que o amor ao dinheiro é raiz de toda espécie de males (1Tm 6:10).'
 },
 interp:{q:'Quem consola os oprimidos que "não têm consolador" (Ec 4:1)?',
  ops:['Deus, que em Cristo e pelo Espírito consola os seus','Ninguém: o Pregador ensina que Deus não vê a dor deles','O rei, que era obrigado por lei a cuidar de todos'],
  com:'Jesus prometeu outro Consolador (Jo 14:16), e Deus enxugará toda lágrima (Ap 21:4).', refs:'Ec 4:1; Jo 14:16; Ap 21:4'},
 aplicar:'Visite ou escreva para alguém que está sozinho nesta semana (Ec 4:10).'
},

'ec-04': {
 beats:[
  [0, [{who:'O Pregador', t:'Melhor é a mágoa do que o riso, porque com a tristeza do rosto se faz melhor o coração.', ref:'Ec 7:3'},
       {nar:'No dia da prosperidade goza do bem, mas no dia da adversidade considera; porque também Deus fez a este em oposição àquele.', ref:'Ec 7:14'}]],
  [1, [{nar:'Também não apliques o teu coração a todas as palavras que se disserem, para que não venhas a ouvir o teu servo amaldiçoar-te. Porque o teu coração também já confessou que muitas vezes tu amaldiçoaste a outros.', ref:'Ec 7:21-22'}]],
  [2, [{who:'O Pregador', t:'Nenhum homem há que tenha domínio sobre o espírito, para o reter; nem tem ele poder sobre o dia da morte.', ref:'Ec 8:8'}]]
 ],
 hot:[0, {n:'r-ec7-adversidade', x:130, y:280, label:'No dia da adversidade, considera'},
  {tipo:'teo', t:'No dia da adversidade, considera', p:['O Pregador não manda fingir que o dia mau é bom. Manda considerar: o mesmo Deus que fez o dia da prosperidade também governa o da adversidade (Ec 7:14). Nenhum dos dois escapa da sua mão.','Paulo vai além: todas as coisas contribuem juntamente para o bem daqueles que amam a Deus (Rm 8:28). O dia mais escuro da história, a cruz, foi o dia em que Deus realizou a nossa salvação.'], src:'Ec 7:13-14; Rm 8:28; At 2:23.'}],
 mais:{
  luto2:'O dia do funeral ensina o que o dia da festa esconde: a vida é curta. Moisés ora: ensina-nos a contar os nossos dias, de tal maneira que alcancemos coração sábio (Sl 90:12).',
  justo2:'Ec 7:20 é a base do que Paulo diz em Romanos: não há um justo, nem um sequer (Rm 3:10). Por isso precisamos de uma justiça que não vem de nós, mas de Deus, pela fé em Jesus Cristo (Rm 3:22).',
  temor3:'Ec 8:11 explica por que o pecado avança: como a sentença não se executa logo, o coração se enche de ousadia para fazer o mal. Pedro lembra que a demora é paciência de Deus, que quer que todos venham ao arrependimento (2Pe 3:9).'
 },
 interp:{q:'Como Ec 7:20 aponta para o evangelho?',
  ops:['Mostra que todos pecam e precisam da justiça que vem de Deus','Mostra que alguns homens são justos e não precisam de um Salvador','Mostra que o pecado é pequeno e pode ser vencido com esforço'],
  com:'Não há homem justo que nunca peque (Ec 7:20). Paulo conclui que todos pecaram e são justificados gratuitamente pela graça em Cristo (Rm 3:23-24).', refs:'Ec 7:20; Rm 3:23-24'},
 aplicar:'No próximo dia difícil, pare e "considere": escreva onde você viu a mão de Deus nele (Ec 7:14).'
},

'ec-05': {
 beats:[
  [0, [{who:'O Pregador', t:'Em todo tempo sejam alvas as tuas vestes, e nunca falte o óleo sobre a tua cabeça.', ref:'Ec 9:8'}]],
  [1, [{nar:'Voltei-me e vi debaixo do sol que não é dos ligeiros a carreira, nem dos valentes a peleja, nem tampouco dos sábios o pão; mas que o tempo e a sorte pertencem a todos.', ref:'Ec 9:11'}]],
  [2, [{who:'O Pregador', t:'Se estiver embotado o ferro, e não se afiar o corte, então, se deve pôr mais força; mas a sabedoria é excelente para dirigir.', ref:'Ec 10:10'}]]
 ],
 hot:[2, {n:'r-ec10-ferro', x:130, y:280, label:'Afiar o ferro'},
  {tipo:'teo', t:'Afiar o ferro', p:['Quem corta lenha com o machado cego gasta força à toa; o sábio para e afia o ferro (Ec 10:10). A sabedoria poupa esforço inútil e dirige bem o trabalho.','Tiago ensina onde buscar essa sabedoria: se algum de vós tem falta de sabedoria, peça-a a Deus (Tg 1:5). E Paulo diz que Cristo Jesus foi feito por Deus para nós sabedoria (1Co 1:30): a verdadeira sabedoria tem nome e rosto.'], src:'Ec 10:10; 1Co 1:30; Tg 1:5.'}],
 mais:{
  alegria2:'Vestes brancas e óleo eram sinais de festa num clima quente (Ec 9:8). O convite não é ao descuido, mas a viver agradecido o dia que Deus dá, sabendo que ele já se agradou de nós (Ec 9:7).',
  cidade2:'Muitos cristãos viram nesta parábola uma figura de Cristo: pobre, sábio, livrou a muitos e foi desprezado (Is 53:3; 2Co 8:9). O texto não diz isso diretamente, mas a imagem combina com o Salvador que nasceu numa manjedoura.',
  mosca:'Ec 10 também fala da língua: as palavras do sábio são cheias de graça, mas os lábios do tolo o devoram (Ec 10:12). Tiago lembra que um pequeno fogo incendeia um grande bosque (Tg 3:5).'
 },
 interp:{q:'O que significa "o tempo e a sorte pertencem a todos" (Ec 9:11)?',
  ops:['Que força e talento não garantem o resultado; a vida não está sob o nosso controle','Que tudo acontece por acaso e que Deus não governa os acontecimentos da vida','Que os mais fortes e inteligentes sempre vencem, cedo ou tarde na vida'],
  com:'Debaixo do sol, os resultados escapam ao nosso controle. Por isso confiamos no Senhor, que governa o que não vemos (Pv 16:9,33).', refs:'Ec 9:11; Pv 16:9,33'},
 aplicar:'Faça hoje, com todas as forças, uma tarefa que você vem adiando (Ec 9:10).'
},

'ec-06': {
 beats:[
  [0, [{who:'O Pregador', t:'Quem observa o vento nunca semeará, e o que olha para as nuvens nunca segará.', ref:'Ec 11:4'}]],
  [1, [{nar:'Antes que se escureçam o sol, e a luz, e a lua, e as estrelas, e tornem a vir as nuvens depois da chuva.', ref:'Ec 12:2'}]],
  [2, [{nar:'Porque Deus há de trazer a juízo toda obra e até tudo o que está encoberto, quer seja bom, quer seja mau.', ref:'Ec 12:14'}]]
 ],
 hot:[2, {n:'r-ec12-juizo', x:130, y:280, label:'Tudo o que está encoberto'},
  {tipo:'teo', t:'Tudo o que está encoberto', p:['O livro termina lembrando que nada fica escondido: Deus trará a juízo toda obra, até o que está encoberto (Ec 12:14). O que parecia sopro passageiro tem peso diante de Deus.','Paulo diz quem será o juiz: Deus há de julgar os segredos dos homens, por Jesus Cristo (Rm 2:16). Para quem está em Cristo, essa notícia não é terror: nenhuma condenação há para os que estão em Cristo Jesus (Rm 8:1). O Juiz é o mesmo que morreu por nós.'], src:'Ec 12:13-14; Rm 2:16; 8:1; 2Co 5:10.'}],
 mais:{
  pao3:'Quem espera condições perfeitas nunca semeia (Ec 11:4). Paulo aplica o princípio à generosidade: o que semeia pouco, pouco também ceifará (2Co 9:6). Nós semeamos, e Deus dá o crescimento (1Co 3:6).',
  velhice:'As imagens descrevem o corpo envelhecendo: os guardas da casa (as mãos) tremem, as moedoras (os dentes) cessam, os que olham pelas janelas (os olhos) se escurecem (Ec 12:3). A cadeia de prata e o copo de ouro (Ec 12:6) falam da vida que se rompe.',
  pastor2:'A sabedoria do livro vem de "um só Pastor" (Ec 12:11). Jesus se apresenta como o bom Pastor (Jo 10:11) e como alguém maior do que Salomão (Mt 12:42): nele estão escondidos todos os tesouros da sabedoria (Cl 2:3).'
 },
 interp:{q:'Quem será o juiz de "tudo o que está encoberto" (Ec 12:14)?',
  ops:['Deus, por meio de Jesus Cristo','Os anciãos de Israel, reunidos no templo','O próprio Pregador, no fim da vida'],
  com:'Paulo diz que Deus julgará os segredos dos homens por Jesus Cristo (Rm 2:16). Para os que estão nele, não há condenação (Rm 8:1).', refs:'Ec 12:14; Rm 2:16; 8:1'},
 aplicar:'Se você é jovem, separe um tempo diário com o seu Criador; se não é, ore pelo nome de um jovem que você conhece (Ec 12:1).'
},

/* ===================== CANTARES ===================== */
'ct-01': {
 beats:[
  [0, [{who:'A esposa', t:'Eu sou morena, porém agradável, ó filhas de Jerusalém, como as tendas de Quedar, como as cortinas de Salomão.', ref:'Ct 1:5'}]],
  [1, [{who:'A esposa', t:'Qual a macieira entre as árvores do bosque, tal é o meu amado entre os filhos; desejo muito a sua sombra e debaixo dela me assento; e o seu fruto é doce ao meu paladar.', ref:'Ct 2:3'}]],
  [2, [{who:'O amado', t:'Pomba minha, que andas pelas fendas das penhas, no oculto das ladeiras, mostra-me a tua face, faze-me ouvir a tua voz.', ref:'Ct 2:14'}]]
 ],
 hot:[1, {n:'r-ct2-macieira', x:130, y:280, label:'Debaixo da sua sombra'},
  {tipo:'teo', t:'Debaixo da sua sombra', p:['A esposa compara o amado a uma macieira no meio do bosque: dá sombra para descansar e fruto doce para comer (Ct 2:3). O amor verdadeiro protege e alimenta.','Os cristãos sempre ouviram aqui um eco do cuidado de Cristo. Quem habita no esconderijo do Altíssimo descansa à sombra do Onipotente (Sl 91:1), e Jesus disse: eu sou o pão da vida (Jo 6:35). Paulo ensina que o amor do marido e da mulher aponta para o amor de Cristo pela igreja (Ef 5:31-32).'], src:'Sl 91:1; Ct 2:3; Jo 6:35; Ef 5:25-32.'}],
 mais:{
  cantico:'Os judeus leem Cantares na Páscoa, lembrando o amor de Deus por Israel. Muitos cristãos, como Bernardo de Claraval, leram o livro também como figura de Cristo e da igreja, seguindo Paulo em Ef 5:32. As duas leituras se completam: o amor no casamento aponta para um amor maior.',
  estandarte:'O estandarte era a bandeira que mostrava a quem um grupo pertencia. A esposa se sabe coberta e marcada pelo amor do amado (Ct 2:4), assim como nada nos pode separar do amor de Deus que está em Cristo Jesus (Rm 8:39).',
  raposas:'Antes das raposas, o amado chama a pomba escondida nas fendas das rochas a mostrar o rosto e a voz (Ct 2:14). O amor deseja comunhão aberta, e Cristo também quer ouvir a voz dos seus em oração.'
 },
 interp:{q:'Como os cristãos leem Cantares à luz de Ef 5:31-32?',
  ops:['O amor no casamento aponta para o amor de Cristo pela igreja','O amor no casamento não tem valor para quem deseja servir a Deus','Cantares fala só da natureza e não tem relação com Cristo nem com a igreja'],
  com:'Paulo diz que o casamento é um grande mistério, referindo-se a Cristo e à igreja (Ef 5:32). Cantares celebra o amor no casamento e nos faz pensar no amor maior de Cristo.', refs:'Ct 1:1; Ef 5:25-32'},
 aplicar:'Escreva uma frase de gratidão pelo amor de Cristo usando a imagem da sombra da macieira (Ct 2:3).'
},

'ct-02': {
 beats:[
  [0, [{who:'A esposa', t:'Levantar-me-ei, pois, e rodearei a cidade; pelas ruas e pelas praças buscarei aquele a quem ama a minha alma.', ref:'Ct 3:2'}]],
  [1, [{nar:'Eis que é a liteira de Salomão; sessenta valentes estão ao redor dela, dos valentes de Israel; todos armados de espadas, destros na guerra.', ref:'Ct 3:7-8'}]],
  [2, [{who:'O amado', t:'És fonte dos jardins, poço das águas vivas, que correm do Líbano!', ref:'Ct 4:15'}]]
 ],
 hot:[2, {n:'r-ct4-fonte', x:130, y:280, label:'Poço de águas vivas'},
  {tipo:'teo', t:'Poço de águas vivas', p:['Numa terra seca, uma fonte que corre do Líbano era sinal de vida e frescor (Ct 4:15). O amado vê na esposa um jardim regado, cheio de vida.','Jesus usou a mesma imagem para o que ele dá: a água que eu lhe der se fará nele uma fonte de água que salte para a vida eterna (Jo 4:14). Depois explicou que falava do Espírito Santo, rios de água viva que correm de quem crê (Jo 7:38-39).'], src:'Ct 4:12-15; Jr 2:13; Jo 4:14; 7:37-39.'}],
 mais:{
  busca:'Buscar nas ruas, perguntar aos guardas e não desistir: a esposa ilustra a busca perseverante (Ct 3:2-3). Deus promete: buscar-me-eis e me achareis quando me buscardes de todo o vosso coração (Jr 29:13).',
  cortejo:'A coroa "no dia do seu desposório" lembra que o casamento era festa pública e alegre (Ct 3:11). Jesus se comparou ao noivo que está com os seus (Mc 2:19) e contou a parábola das bodas do filho do rei (Mt 22:2).',
  jardim2:'Um jardim fechado e uma fonte selada (Ct 4:12) falam de pureza guardada para o cônjuge. Paulo usa ideia parecida ao falar da igreja apresentada a Cristo como virgem pura (2Co 11:2).'
 },
 interp:{q:'O que a "fonte de águas vivas" lembra no Novo Testamento?',
  ops:['A água viva que Jesus dá: o Espírito Santo','A água que Jesus transformou em vinho em Caná da Galileia','A água do Jordão, onde João batizava o povo'],
  com:'Jesus prometeu água que se torna fonte que salta para a vida eterna (Jo 4:14) e falou do Espírito como rios de água viva (Jo 7:38-39).', refs:'Ct 4:15; Jo 4:14; 7:38-39'},
 aplicar:'Ore por casais que você conhece, pedindo pureza e alegria no casamento deles (Ct 4:12).'
},

'ct-03': {
 beats:[
  [0, [{who:'A esposa', t:'Já despi a minha túnica; como a tornarei a vestir? Já lavei os meus pés; como os tornarei a sujar?', ref:'Ct 5:3'}]],
  [1, [{who:'A esposa', t:'As suas faces são como um canteiro de bálsamo, como colinas de ervas aromáticas; os seus lábios são lírios que gotejam mirra preciosa.', ref:'Ct 5:13'}]],
  [2, [{who:'O amado', t:'Porém uma só é a minha pomba, a minha imaculada.', ref:'Ct 6:9'}]]
 ],
 hot:[1, {n:'r-ct5-amigo', x:130, y:280, label:'Tal é o meu amigo'},
  {tipo:'teo', t:'Tal é o meu amigo', p:['A esposa termina a descrição dizendo: tal é o meu amado, e tal o meu amigo (Ct 5:16). No amor maduro, os cônjuges são também amigos.','Abraão foi chamado amigo de Deus (Tg 2:23). Jesus disse aos discípulos: já vos não chamarei servos, mas tenho-vos chamado amigos (Jo 15:15). E mostrou o tamanho dessa amizade: ninguém tem maior amor do que este, de dar alguém a sua vida pelos seus amigos (Jo 15:13).'], src:'Ct 5:16; Jo 15:13-15; Tg 2:23.'}],
 mais:{
  porta2:'As desculpas são pequenas: a túnica já tirada, os pés já lavados (Ct 5:3). Quantas vezes adiamos a comunhão por comodidade! Jesus diz: eis que estou à porta e bato (Ap 3:20).',
  dezmil:'As filhas de Jerusalém começam perguntando o que o amado tem de especial e terminam querendo buscá-lo junto com ela (Ct 5:9; 6:1). Quem fala com amor de Cristo desperta nos outros o desejo de conhecê-lo, como Filipe disse a Natanael: vem e vê (Jo 1:46).',
  lirios:'Depois da crise, o amado não acusa; ele elogia (Ct 6:4-9). Assim é a restauração em Cristo: Pedro, depois de negar, ouve três vezes "apascenta as minhas ovelhas" (Jo 21:15-17).'
 },
 interp:{q:'Por que a esposa demorou a abrir a porta (Ct 5:3)?',
  ops:['Por comodidade: já estava deitada e com os pés lavados','Por medo: achava que eram os guardas que rondavam a cidade à noite','Por raiva: queria castigar o amado por ter chegado tão tarde'],
  com:'Pequenas desculpas atrasaram o encontro. Cristo também bate à porta e espera ser recebido (Ap 3:20).', refs:'Ct 5:2-6; Ap 3:20'},
 aplicar:'Identifique uma desculpa de comodidade que tem atrasado o seu tempo com Deus e troque-a por um encontro diário (Ct 5:3).'
},

'ct-04': {
 beats:[
  [0, [{who:'O amado', t:'Quão formosa e quão aprazível és, ó amor em delícias!', ref:'Ct 7:6'}]],
  [1, [{who:'A esposa', t:'A sua mão esquerda esteja debaixo da minha cabeça, e a sua mão direita me abrace.', ref:'Ct 8:3'}]],
  [2, [{who:'A esposa', t:'Vem depressa, amado meu, e faze-te semelhante ao gamo ou ao filho do veado sobre os montes dos aromas.', ref:'Ct 8:14'}], 'fim']
 ],
 hot:[2, {n:'r-ct8-vem', x:130, y:280, label:'Vem depressa, amado meu'},
  {tipo:'teo', t:'Vem depressa, amado meu', p:['Cantares termina com um pedido cheio de saudade: vem depressa, amado meu (Ct 8:14). O livro não se fecha com a posse, mas com o desejo de estar junto.','A Bíblia inteira termina do mesmo jeito. O Espírito e a esposa dizem: Vem! E o Senhor responde: certamente cedo venho. Amém. Ora, vem, Senhor Jesus! (Ap 22:17,20). Vivemos entre a primeira vinda, em Belém, e a volta do Noivo para as bodas do Cordeiro (Ap 19:7).'], src:'Ct 8:14; Ap 19:7; 22:17,20.'}],
 mais:{
  afeicao:'O refrão mudou: de "o meu amado é meu, e eu sou dele" (Ct 2:16) para "eu sou do meu amado, e ele me tem afeição" (Ct 7:10). O amor amadurecido se apoia menos no que possui e mais em pertencer ao outro.',
  encostada:'Ela sobe do deserto apoiada no amado (Ct 8:5). A vida cristã também é uma caminhada pelo deserto, mas não sozinha: quem se apoia em Cristo chega. Ele disse: sem mim nada podereis fazer (Jo 15:5).',
  selo:'Um selo era a marca pessoal de posse e garantia. Deus nos selou com o Espírito Santo da promessa (Ef 1:13). As muitas águas da morte não apagaram o amor de Cristo: ele passou por elas na cruz e ressuscitou.'
 },
 interp:{q:'Como o fim de Cantares (Ct 8:14) combina com o fim da Bíblia?',
  ops:['Os dois terminam com um pedido para que o amado venha depressa','Os dois terminam com uma lista das bênçãos de quem guarda a lei','Os dois terminam com uma despedida, sem esperança de reencontro'],
  com:'A esposa diz: vem depressa, amado meu (Ct 8:14). A igreja diz: ora, vem, Senhor Jesus (Ap 22:20).', refs:'Ct 8:14; Ap 22:17,20'},
 aplicar:'Termine as suas orações desta semana com "Ora, vem, Senhor Jesus" (Ap 22:20).'
}
};

/* aplica o reforço aos estudos já carregados */
(function(){
  const R = window.REFORCO, C = window.CAPS || [];
  for(const c of C){ const r = R[c.id]; if(!r) continue;
    for(const [si, falas, onde] of (r.beats || [])){ const bs = c.scenes[si].beats;
      let at = onde === 'fim' ? bs.findIndex(b => b.explore) : bs.findIndex(b => b.game === 'lacuna') + 1;
      if(at <= 0) at = bs.findIndex(b => b.explore); if(at < 0) at = bs.length;
      bs.splice(at, 0, ...falas); }
    if(r.hot){ const [si, h, nota] = r.hot, sc = c.scenes[si];
      (sc.hot ||= []).push(h); c.notes[h.n] = nota;
      const ex = sc.beats.find(b => b.explore); if(ex){ ex.minHot = sc.hot.length; ex.explore = 'Toque nos pontos para ler os registros.'; } }
    for(const k in (r.mais || {})) if(c.notes[k]) c.notes[k].p.push(r.mais[k]);
    if(c.estudo){ if(r.interp) c.estudo.interpretar.push(r.interp); if(r.aplicar) (c.estudo.aplicar ||= []).push(r.aplicar); }
  }
})();
