/* Era 3 — Os juízes, um módulo para cada: Otniel (com o ciclo), Eúde e Sangar, Abimeleque (o "anti-juiz")
   e os juízes menores (Tola, Jair, Ibsã, Elom, Abdom). Débora, Gideão, Jefté e Sansão têm os seus em terra.js/terra2.js.
   Base: o texto (ARC de perto); Matthew Henry (domínio público) nas citações; Block (NAC) em paráfrase. */
window.CAPS = window.CAPS || [];
(function(){
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:120},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:280}];
const ERA = {era:'terra', eraName:'A terra e os juízes'};
const OTNIEL = {id:'otniel', nm:'Otniel', r:'laC'}, EUDE = {id:'eude', nm:'Eúde', r:'laE'};
const JOTAO = {id:'jotao', nm:'Jotão', r:'laB'}, ABIMELEQUE = {id:'abimeleque', nm:'Abimeleque', r:'laA'};

/* ===================== Otniel e o ciclo (Jz 2:6 – 3:11) ===================== */
CAPS.push({...ERA, id:'otniel', title:'O ciclo dos juízes e Otniel', ref:'Jz 2:6 – 3:11',
 scenes:[
  {place:'Outra geração', ref:'Jz 2:7-19', bg:'tendas', cue:'luto', flags:{gente:POVO},
   hot:[{n:'ciclo',x:200,y:250,label:'O ciclo'}], beats:[
    {nar:'Depois que morreu toda aquela geração, outra geração se levantou depois deles, que não conhecia o Senhor, nem a obra que fizera a Israel.', ref:'Jz 2:10'},
    {game:'lacuna', w:'geração', ops:['cidade','família']},
    {nar:'Fizeram o que parecia mal aos olhos do Senhor e serviram aos baalins; e o Senhor os entregou na mão dos inimigos.', ref:'Jz 2:11,14'},
    {nar:'E levantou o Senhor juízes, que os livraram da mão dos que os despojaram. Mas, falecendo o juiz, tornavam a corromper-se.', ref:'Jz 2:16,19'},
    {game:'ordem', prompt:'Ponha o ciclo dos juízes em ordem.', items:['O povo esquece o Senhor e serve aos ídolos','O Senhor os entrega aos inimigos','O povo clama ao Senhor','O Senhor levanta um juiz que os livra','Morre o juiz, e o povo volta a se corromper'], ref:'Jz 2:11-19', done:'O ciclo se repete por todo o livro, e cada volta fica pior.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Para provar Israel', ref:'Jz 2:20 – 3:6', bg:'campoAberto', cue:'sonho', flags:{gente:POVO},
   hot:[{n:'nacoes-provar',x:200,y:250,label:'As nações que ficaram'}], beats:[
    {nar:'O Senhor deixou ficar algumas nações, para por elas provar a Israel, se haviam de guardar o caminho do Senhor, como seus pais o guardaram, ou não.', ref:'Jz 2:22-23'},
    {game:'lacuna', w:'provar', ops:['enriquecer','vigiar']},
    {nar:'Os filhos de Israel habitaram no meio dos cananeus, tomaram as suas filhas por mulheres, deram as suas filhas aos filhos deles e serviram a seus deuses.', ref:'Jz 3:5-6'},
    {game:'texto', q:'O que Israel fez com as nações que ficaram na terra?', ops:['Casou com elas e serviu aos seus deuses','Expulsou todas de uma vez','Fez delas seus servos fiéis ao Senhor'], ref:'Jz 3:5-6', tip:'O perigo estava na convivência, não só na guerra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Otniel, o primeiro juiz', ref:'Jz 3:7-11', bg:'hebrom', cue:'abraao', flags:{gente:[{...OTNIEL, x:200}]},
   hot:[{n:'otniel-modelo',x:290,y:270,label:'O juiz modelo'}], beats:[
    {nar:'O Senhor vendeu Israel na mão de Cusã-Risataim, rei da Mesopotâmia, e os filhos de Israel o serviram oito anos.', ref:'Jz 3:7-8'},
    {nar:'E os filhos de Israel clamaram ao Senhor, e o Senhor levantou aos filhos de Israel um libertador, que os libertou: Otniel, filho de Quenaz, irmão de Calebe, mais novo do que ele.', ref:'Jz 3:9'},
    {game:'lacuna', w:'libertador', ops:['profeta','rei']},
    {nar:'E veio sobre ele o Espírito do Senhor, e julgou a Israel, e saiu à peleja; e a sua mão prevaleceu. Então, a terra sossegou quarenta anos.', ref:'Jz 3:10-11'},
    {game:'texto', q:'O que deu força a Otniel?', ops:['O Espírito do Senhor veio sobre ele','Ele era o mais rico de Judá','Ele tinha carros de ferro'], ref:'Jz 3:10', tip:'Está no versículo 10.'},
    {game:'ordem', prompt:'Ponha a história de Otniel em ordem.', items:['Israel serve aos baalins','Cusã-Risataim oprime oito anos','O povo clama ao Senhor','O Senhor levanta Otniel','A terra sossega quarenta anos'], ref:'Jz 3:7-11', done:'A história de Otniel é o ciclo inteiro, limpo e curto: o modelo que os outros juízes vão repetir, cada vez pior.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E levantou o Senhor juízes, que os livraram da mão dos que os despojaram', ref:'Jz 2:16'}
  ]}
 ],
 notes:{
  ciclo:{tipo:'teo', t:'O ciclo', p:['Juízes repete um ciclo: pecado, opressão, clamor, livramento, e de novo pecado (Jz 2:11-19). O problema não estava nos inimigos de fora, mas no coração de dentro: cada um fazia o que parecia reto aos seus olhos (Jz 21:25).','Cada juiz livrava por um tempo e morria. O livro deixa uma pergunta: quem será o libertador que não morre e muda o coração do povo? A resposta é Cristo.','Daniel Block (Judges, Ruth, NAC) lembra que os "juízes" eram mais líderes e libertadores das tribos do que juízes de tribunal. Para ele, o tema do livro é a "cananização" de Israel: a cada volta do ciclo, o povo fica mais parecido com os cananeus. Mas a graça de Deus brilha mais forte quanto mais escuro fica o coração humano.'], src:'Jz 2:7-19; 17:6; 21:25; D. I. Block, Judges, Ruth (NAC, 1999).'},
  'nacoes-provar':{tipo:'teo', t:'As nações que ficaram', p:['Deus deixou algumas nações na terra para provar Israel e para ensinar a guerra às gerações que não a conheciam (Jz 3:1-4). O perigo maior não foi a espada delas, mas a amizade: casamentos e deuses estranhos (Jz 3:6).','Matthew Henry comenta que a amizade do mundo é mais perigosa que a sua inimizade, porque esta só pode matar o corpo, mas aquela destrói muitas almas. Tiago diz o mesmo: a amizade do mundo é inimizade contra Deus (Tg 4:4).'], src:'Jz 2:20 – 3:6; Dt 7:3-4; 2Co 6:14; Tg 4:4; Matthew Henry, Comentário sobre Juízes 3.'},
  'otniel-modelo':{tipo:'hist', t:'O juiz modelo', p:['Otniel já aparece em Josué: tomou Quiriate-Sefer (Debir), perto de Hebrom, e recebeu Acsa, filha de Calebe, por mulher (Js 15:15-17). É da geração fiel de Calebe.','A sua história é curta e não tem nenhuma falha registrada: o povo clama, Deus levanta, o Espírito vem, a terra descansa. Muitos intérpretes a leem como o modelo do juiz, com que os outros serão comparados. Cusã-Risataim quer dizer algo como "Cusã da dupla maldade", um nome de zombaria.'], src:'Js 15:13-19; Jz 1:11-15; 3:7-11.'}
 },
 endTitle:'O primeiro libertador', endText:'Uma geração esqueceu o Senhor, e começou o ciclo: pecado, opressão, clamor e livramento. As nações que ficaram provaram Israel, e o povo se misturou com elas. Quando clamaram, o Senhor levantou Otniel, o Espírito veio sobre ele, e a terra sossegou quarenta anos.',
 events:[['Outra geração, que não conhecia o Senhor','Jz 2:10'],['O Senhor levanta juízes','Jz 2:16'],['As nações deixadas para provar Israel','Jz 2:22'],['Cusã-Risataim oprime Israel','Jz 3:8'],['O Espírito vem sobre Otniel','Jz 3:10'],['A terra sossega quarenta anos','Jz 3:11']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A amizade do mundo é inimizade contra Deus.','Tg 4:4'],['Nos levantou uma salvação poderosa na casa de Davi, seu servo.','Lc 1:69'],['Cristo, havendo ressuscitado dos mortos, já não morre.','Rm 6:9']]},
 promessa:{t:'O Senhor levanta um libertador quando o seu povo clama', ref:'Jz 3:9; Lc 1:68-69'},
 versiculo:{v:'E levantou o Senhor juízes, que os livraram da mão dos que os despojaram', ref:'Jz 2:16'},
 conversa:['Qual é o ciclo que se repete no livro de Juízes? (Jz 2:11-19)','Por que Deus deixou algumas nações na terra? (Jz 2:22; 3:1-4)','O que o Espírito do Senhor fez com Otniel? (Jz 3:10)'],
 read:'Leiam Juízes 2:10-19 e 3:7-11. Perguntem: como o ciclo aparece na história de Otniel, e como ele aparece na nossa vida?',
 estudo:{
  leitura:'Juízes 2:6 – 3:11; Josué 15:13-19; Salmo 78:1-8; Tiago 4:4',
  interpretar:[
   {q:'Segundo Juízes 2:10, qual foi o começo do problema?',
    ops:['Uma geração que não conhecia o Senhor nem as suas obras','Um rei que não quis ouvir o conselho dos anciãos do povo','Um inimigo mais forte do que os soldados da tribo de Judá'],
    com:'Outra geração se levantou, que não conhecia o Senhor, nem a obra que fizera a Israel (Jz 2:10). As pedras de memória de Gilgal deviam ter sido explicadas aos filhos (Js 4:6-7). Quando a fé não é passada adiante, a geração seguinte se perde.', refs:'Jz 2:7-10; Js 4:6-7; Sl 78:4-8'},
   {q:'O que estava errado em Israel "habitar no meio dos cananeus" (Jz 3:5-6)?',
    com:'Não era só morar perto: foi casar e servir aos deuses deles. Deus tinha avisado que isso desviaria o coração do povo (Dt 7:3-4). É o começo do que Block chama de "cananização" de Israel. Paulo aplica o princípio à igreja: não vos prendais a um jugo desigual com os infiéis (2Co 6:14).', refs:'Dt 7:3-4; Jz 3:5-6; 2Co 6:14-17'},
   {q:'Quem dava força a Otniel e aos outros juízes?',
    ops:['O Espírito do Senhor','O voto dos anciãos','A espada de Josué, guardada em Siló'],
    com:'E veio sobre ele o Espírito do Senhor (Jz 3:10). A mesma frase aparece com Gideão, Jefté e Sansão (Jz 6:34; 11:29; 14:6). O libertador vem de Deus. Matthew Henry aplica: vença primeiro o pecado em casa, o pior inimigo, e os de fora serão vencidos mais fácil; seja Cristo o nosso Juiz e Legislador, e ele nos salvará.', refs:'Jz 3:10; 6:34; 11:29; 14:6; Is 11:2; Lc 4:18'}
  ],
  comparar:{t:'o Espírito sobre o libertador', passagens:[
    {ref:'Jz 3:10', t:'E veio sobre ele o Espírito do Senhor, e julgou a Israel.'},
    {ref:'Is 11:2', t:'E repousará sobre ele o Espírito do Senhor.'},
    {ref:'Lc 4:18', t:'O Espírito do Senhor é sobre mim, pois que me ungiu.'}],
   q:'O que essas passagens mostram?',
   com:'O Espírito vinha sobre os juízes por um tempo. Isaías prometeu um Rei sobre quem o Espírito repousaria, e Jesus disse que é ele. O libertador que os juízes anunciavam é Cristo.'},
  cristo:'Otniel é o juiz modelo: levantado por Deus, cheio do Espírito, trouxe descanso. Mas morreu, e o ciclo voltou. Cristo é o Libertador sobre quem o Espírito repousa para sempre (Is 11:2; Lc 4:18). Ele, havendo ressuscitado, já não morre (Rm 6:9), e o descanso que ele dá não acaba depois de quarenta anos (Mt 11:28).',
  aplicar:['Que história de Deus você está passando para a próxima geração, para que ela não "esqueça o Senhor"?','Em que área a "amizade do mundo" tem puxado você para longe de Deus?']
 }});

/* ===================== Eúde e Sangar (Jz 3:12-31) ===================== */
CAPS.push({...ERA, id:'eude', title:'Eúde e Sangar', ref:'Jz 3:12-31',
 scenes:[
  {place:'A cidade das palmeiras', ref:'Jz 3:12-15', bg:'jerico', cue:'luto', flags:{caidos:true, gente:[{...EUDE, x:200}]},
   hot:[{n:'canhoto',x:280,y:280,label:'Canhoto'}], beats:[
    {nar:'Os filhos de Israel tornaram a fazer o que parecia mal aos olhos do Senhor. Eglom, rei dos moabitas, ajuntou consigo os amonitas e os amalequitas, feriu Israel e tomou a cidade das palmeiras.', ref:'Jz 3:12-13'},
    {nar:'E os filhos de Israel serviram a Eglom, rei dos moabitas, dezoito anos.', ref:'Jz 3:14'},
    {nar:'Então, clamaram ao Senhor, e o Senhor lhes levantou um libertador: Eúde, filho de Gera, benjamita, homem canhoto.', ref:'Jz 3:15'},
    {game:'lacuna', w:'canhoto', ops:['gigante','velho']},
    {game:'texto', q:'Que cidade Eglom tomou?', ops:['A cidade das palmeiras','Siló','Belém'], ref:'Jz 3:13', tip:'Era o nome de Jericó (Dt 34:3).'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Uma palavra de Deus para ti', ref:'Jz 3:16-26', bg:'dagom', cue:'sonho', flags:{gente:[{...EUDE, x:150}]},
   hot:[{n:'espada-dois-fios',x:260,y:250,label:'A espada de dois fios'}], beats:[
    {nar:'Eúde fez uma espada de dois fios, do comprimento de um côvado, e a cingiu debaixo das suas vestes, à sua coxa direita. E levou o presente a Eglom.', ref:'Jz 3:16-17'},
    {who:'Eúde', t:'Tenho uma palavra de Deus para ti.', ref:'Jz 3:20'},
    {game:'lacuna', w:'palavra', ops:['espada','carta']},
    {nar:'Eúde estendeu a mão esquerda, tomou a espada e a meteu no ventre do rei. Depois saiu, fechou as portas da sala e escapou, enquanto os servos esperavam.', ref:'Jz 3:21-26'},
    {game:'texto', q:'Por que ninguém desconfiou de Eúde?', ops:['A espada estava do lado direito, e ele era canhoto','Ele estava desarmado','Ele era amigo de Eglom'], ref:'Jz 3:15-16', tip:'Os guardas procuravam armas do outro lado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Sangar e a aguilhada', ref:'Jz 3:27-31; 5:6', bg:'campoAberto', cue:'abraao', flags:{gente:[{...EUDE, x:150},{id:'sangar',nm:'Sangar',r:'laD',x:260}]},
   hot:[{n:'aguilhada',x:290,y:280,label:'Uma aguilhada de bois'}], beats:[
    {who:'Eúde', t:'Segui-me, porque o Senhor vos tem dado a vossos inimigos, os moabitas, nas vossas mãos.', ref:'Jz 3:28'},
    {nar:'Naquele tempo, feriram dos moabitas uns dez mil homens. Assim, foi subjugado Moabe, e a terra sossegou oitenta anos.', ref:'Jz 3:29-30'},
    {nar:'Depois dele, foi Sangar, filho de Anate, que feriu seiscentos homens dos filisteus com uma aguilhada de bois; e também ele libertou a Israel.', ref:'Jz 3:31'},
    {game:'lacuna', w:'aguilhada', ops:['espada','lança']},
    {game:'classificar', prompt:'De que juiz se fala?', cats:['Otniel','Eúde','Sangar'], ref:'Jz 3', done:'Três libertadores, três armas diferentes: o Espírito, uma espada escondida, uma aguilhada. A força era do Senhor.', items:[
      {t:'Irmão mais novo de Calebe', c:'Otniel', ref:'Jz 3:9'},
      {t:'Benjamita e canhoto', c:'Eúde', ref:'Jz 3:15'},
      {t:'Uma palavra de Deus para ti', c:'Eúde', ref:'Jz 3:20'},
      {t:'Seiscentos filisteus com uma aguilhada', c:'Sangar', ref:'Jz 3:31'},
      {t:'A terra sossegou quarenta anos', c:'Otniel', ref:'Jz 3:11'}]},
    {game:'ordem', prompt:'Ponha a história de Eúde em ordem.', items:['Eglom toma a cidade das palmeiras','Israel serve dezoito anos','Eúde leva o presente','Uma palavra de Deus para ti','Segui-me: Moabe é subjugado'], ref:'Jz 3:12-30', done:'Deus usou um canhoto de Benjamim, "filho da mão direita", para libertar o seu povo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Segui-me, porque o Senhor vos tem dado a vossos inimigos nas vossas mãos', ref:'Jz 3:28'}
  ]}
 ],
 notes:{
  canhoto:{tipo:'hist', t:'Canhoto', p:['Benjamim quer dizer "filho da mão direita", e Eúde, benjamita, era canhoto. A tribo ficou conhecida por isso: setecentos homens escolhidos, canhotos, atiravam com a funda numa pedra sem errar (Jz 20:16).','A cidade das palmeiras é Jericó (Dt 34:3). Jericó tinha sido destruída por Josué, mas Eglom fez ali a sua base, perto dos vaus do Jordão, de onde controlava a passagem para Moabe.'], src:'Dt 34:3; Jz 3:13-15; 20:16; 1Cr 12:2.'},
  'espada-dois-fios':{tipo:'teo', t:'A espada de dois fios', p:['Eúde disse: tenho uma palavra de Deus para ti, e a "palavra" veio em forma de juízo. A mesma palavra hebraica pode querer dizer "palavra" ou "coisa", e o texto brinca com isso.','O Novo Testamento chama a palavra de Deus de espada: viva, eficaz e mais penetrante do que qualquer espada de dois gumes (Hb 4:12). De Cristo saía uma aguda espada de dois fios (Ap 1:16). A Palavra que julga é também a que salva quem se arrepende.'], src:'Jz 3:16-22; Hb 4:12; Ef 6:17; Ap 1:16.'},
  aguilhada:{tipo:'teo', t:'Uma aguilhada de bois', p:['Sangar não tinha espada nem lança, só a vara de ponta que se usava para tocar os bois. Débora lembra que nos dias de Sangar as estradas estavam vazias, de tanto medo (Jz 5:6).','Matthew Henry comenta: uma aguilhada de bois, quando Deus quer, faz mais que a espada de Golias. Deus muitas vezes usa meios improváveis, para que a excelência do poder pareça ser dele (2Co 4:7).'], src:'Jz 3:31; 5:6; 1Sm 13:19-22; 2Co 4:7; Matthew Henry, Comentário sobre Juízes 3.'}
 },
 endTitle:'Uma palavra de Deus', endText:'Eglom, rei de Moabe, tomou a cidade das palmeiras e oprimiu Israel dezoito anos. Deus levantou Eúde, um canhoto de Benjamim, que levou ao rei "uma palavra de Deus". Moabe foi subjugado, a terra sossegou oitenta anos, e Sangar livrou Israel dos filisteus com uma aguilhada de bois.',
 events:[['Eglom toma a cidade das palmeiras','Jz 3:13'],['Dezoito anos de opressão','Jz 3:14'],['Eúde, o canhoto','Jz 3:15'],['Uma palavra de Deus para ti','Jz 3:20'],['A terra sossega oitenta anos','Jz 3:30'],['Sangar e a aguilhada','Jz 3:31']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A palavra de Deus é viva, e eficaz, e mais penetrante do que qualquer espada de dois gumes.','Hb 4:12'],['Deus escolheu as coisas fracas deste mundo para confundir as fortes.','1Co 1:27'],['Temos esse tesouro em vasos de barro, para que a excelência do poder seja de Deus.','2Co 4:7']]},
 promessa:{t:'O Senhor entrega o inimigo nas mãos do seu povo', ref:'Jz 3:28; Rm 16:20'},
 versiculo:{v:'Segui-me, porque o Senhor vos tem dado a vossos inimigos nas vossas mãos', ref:'Jz 3:28'},
 conversa:['O que Eúde disse a Eglom? (Jz 3:20)','Que detalhe sobre Eúde fez diferença na história? (Jz 3:15-16)','Com que arma Sangar livrou Israel? (Jz 3:31)'],
 read:'Leiam Juízes 3:12-31 e Hebreus 4:12. Perguntem: o que Deus pode fazer com o que parece pequeno ou estranho em nós?',
 estudo:{
  leitura:'Juízes 3:12-31; 5:6; 20:16; Hebreus 4:12-13; 1 Coríntios 1:26-31',
  interpretar:[
   {q:'Por que Deus deixou Moabe oprimir Israel dezoito anos?',
    ops:['Porque Israel tornou a fazer o que parecia mal aos olhos do Senhor','Porque Israel tinha se recusado a pagar o tributo prometido a Moabe','Porque Moabe era o povo mais forte e mais rico daquela região'],
    com:'Os filhos de Israel tornaram a fazer o que parecia mal... então, o Senhor esforçou a Eglom (Jz 3:12). A opressão era disciplina, e o objetivo era trazer o povo de volta. Quando clamaram, Deus respondeu (Jz 3:15). O Senhor corrige o que ama (Hb 12:6).', refs:'Jz 3:12-15; Hb 12:5-11'},
   {q:'Eúde era canhoto, Sangar tinha só uma aguilhada. O que isso mostra sobre os libertadores que Deus escolhe?',
    com:'Que Deus usa o que parece estranho, pequeno ou fraco. Um canhoto passou pela guarda porque a espada estava do lado "errado". Um lavrador venceu com uma ferramenta de campo. Não há muitos sábios segundo a carne, nem muitos poderosos... mas Deus escolheu as coisas fracas (1Co 1:26-27).', refs:'Jz 3:15-16,31; 1Co 1:26-31'},
   {q:'O que Eúde disse ao povo depois de voltar?',
    ops:['Segui-me, porque o Senhor vos tem dado os inimigos','Escondei-vos, porque os moabitas virão nos buscar','Esperai aqui, porque irei lutar sozinho com eles'],
    com:'Segui-me, porque o Senhor vos tem dado a vossos inimigos (Jz 3:28). Eúde não reivindicou a vitória: o Senhor tinha dado. É a mesma linguagem de Josué (Js 6:16). O povo seguiu o libertador e participou da vitória que Deus já tinha garantido.', refs:'Js 6:16; Jz 3:27-30; Rm 8:37'}
  ],
  comparar:{t:'a palavra como espada', passagens:[
    {ref:'Jz 3:20', t:'Tenho uma palavra de Deus para ti.'},
    {ref:'Hb 4:12', t:'A palavra de Deus é viva, e eficaz, e mais penetrante do que qualquer espada de dois gumes.'},
    {ref:'Ef 6:17', t:'Tomai também a espada do Espírito, que é a palavra de Deus.'}],
   q:'O que essas passagens mostram?',
   com:'Eúde levou uma espada de dois fios e a chamou de "palavra de Deus". Hebreus e Efésios mostram que a palavra de Deus é a espada do crente. Ela não fere o próximo: corta o pecado e liberta.'},
  cristo:'Eúde e Sangar livraram Israel por um tempo, com armas improváveis. Cristo é o Libertador que venceu com a arma mais improvável de todas, a cruz (Cl 2:15). Da sua boca sai a espada de dois fios, a palavra que julga e salva (Ap 1:16). E ele diz ao seu povo, como Eúde: segui-me (Mt 4:19), porque a vitória já foi dada.',
  aplicar:['O que em você parece "canhoto", estranho ou fraco demais para Deus usar? Leia 1 Coríntios 1:27.','Que "palavra de Deus" você precisa levar a sério esta semana, como espada contra um pecado?']
 }});

/* ===================== Abimeleque e a fábula de Jotão (Jz 8:29 – 9:57) ===================== */
CAPS.push({...ERA, id:'abimeleque', title:'Abimeleque e a fábula de Jotão', ref:'Jz 8:29 – 9:57',
 scenes:[
  {place:'Setenta sobre uma pedra', ref:'Jz 8:29 – 9:6', bg:'siquem', cue:'luto', flags:{gente:[{...ABIMELEQUE, x:200}]},
   hot:[{n:'meu-pai-rei',x:280,y:270,label:'"Meu pai é rei"'}], beats:[
    {nar:'Gideão teve setenta filhos, e a sua concubina, que estava em Siquém, lhe deu um filho, a quem chamou Abimeleque.', ref:'Jz 8:30-31'},
    {nar:'Morto Gideão, os filhos de Israel puseram a Baal-Berite por deus e não se lembraram do Senhor, seu Deus, que os livrara.', ref:'Jz 8:33-34'},
    {who:'Abimeleque', t:'Que vos parece melhor: que setenta homens, todos os filhos de Jerubaal, dominem sobre vós, ou que um homem domine sobre vós?', ref:'Jz 9:2'},
    {nar:'Abimeleque matou os seus irmãos, os filhos de Jerubaal, setenta homens, sobre uma pedra; mas Jotão, o filho menor, ficou, porque se escondeu.', ref:'Jz 9:5'},
    {game:'lacuna', w:'Jotão', ops:['Calebe','Eúde']},
    {game:'texto', q:'Gideão tinha dito: "o Senhor sobre vós dominará". O que Abimeleque quis?', ops:['Dominar sobre o povo como rei','Servir ao Senhor como juiz','Voltar para Ofra em paz'], ref:'Jz 8:23; 9:2', tip:'Compare com a fala do pai.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'As árvores procuram um rei', ref:'Jz 9:7-21', bg:'siquem', cue:'sonho', flags:{gente:[{...JOTAO, x:200}]},
   hot:[{n:'fabula',x:290,y:250,label:'O espinheiro'}], beats:[
    {who:'Jotão', t:'Ouvi-me, cidadãos de Siquém, e Deus vos ouvirá.', ref:'Jz 9:7'},
    {nar:'Do alto do monte Gerizim, Jotão contou: as árvores foram ungir um rei. A oliveira, a figueira e a videira não quiseram deixar o seu fruto para reinar.', ref:'Jz 9:8-13'},
    {who:'Jotão', t:'Então, todas as árvores disseram ao espinheiro: Vem tu e reina sobre nós.', ref:'Jz 9:14'},
    {game:'lacuna', w:'espinheiro', ops:['cedro','carvalho']},
    {game:'classificar', prompt:'Na fábula, quem recusou e quem aceitou reinar?', cats:['Recusou','Aceitou'], ref:'Jz 9:8-15', done:'As árvores boas preferiram dar fruto; só o espinheiro, que não dá sombra nem fruto, quis reinar.', items:[
      {t:'A oliveira', c:'Recusou', ref:'Jz 9:9'},
      {t:'A figueira', c:'Recusou', ref:'Jz 9:11'},
      {t:'A videira', c:'Recusou', ref:'Jz 9:13'},
      {t:'O espinheiro', c:'Aceitou', ref:'Jz 9:15'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Deus fez tornar o mal', ref:'Jz 9:22-57', bg:'siquem', cue:'luto', flags:{gente:[{...ABIMELEQUE, x:200}]},
   hot:[{n:'retribuicao',x:200,y:250,label:'O que semeou'}], beats:[
    {nar:'Havendo Abimeleque dominado três anos sobre Israel, Deus enviou um mau espírito entre Abimeleque e os cidadãos de Siquém, que se levantaram contra ele.', ref:'Jz 9:22-23'},
    {nar:'Abimeleque destruiu Siquém. Em Tebez, chegou à porta da torre para a queimar, mas uma mulher lançou um pedaço de mó sobre a sua cabeça e lhe quebrou o crânio.', ref:'Jz 9:45,50-53'},
    {nar:'Assim, Deus fez tornar sobre Abimeleque o mal que fizera a seu pai, matando a seus setenta irmãos.', ref:'Jz 9:56'},
    {game:'lacuna', w:'tornar', ops:['esquecer','esconder']},
    {game:'quem', ops:['Gideão','Abimeleque','Jotão'], ref:'Jz 8–9', done:'O pai recusou o trono, o filho matou para tê-lo, e o irmão menor falou a verdade do alto do monte.', items:[
      {t:'O Senhor sobre vós dominará.', who:'Gideão', ref:'Jz 8:23'},
      {t:'Que um homem domine sobre vós?', who:'Abimeleque', ref:'Jz 9:2'},
      {t:'Ouvi-me, cidadãos de Siquém.', who:'Jotão', ref:'Jz 9:7'},
      {t:'Vem tu e reina sobre nós.', who:'Jotão', ref:'Jz 9:14'}]},
    {game:'ordem', prompt:'Ponha a história de Abimeleque em ordem.', items:['Gideão morre','Israel serve a Baal-Berite','Setenta irmãos mortos sobre uma pedra','A fábula de Jotão no Gerizim','Três anos de domínio','A pedra de mó em Tebez'], ref:'Jz 8:32 – 9:53', done:'O rei espinheiro queimou e foi queimado: a palavra de Jotão se cumpriu (Jz 9:57).'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Assim, Deus fez tornar sobre Abimeleque o mal que fizera a seu pai', ref:'Jz 9:56'}
  ]}
 ],
 notes:{
  'meu-pai-rei':{tipo:'teo', t:'"Meu pai é rei"', p:['Abimeleque quer dizer "meu pai é rei". Gideão tinha recusado a coroa: o Senhor sobre vós dominará (Jz 8:23), mas deu ao filho um nome de rei e viveu como um, com muitas mulheres e um éfode que virou laço (Jz 8:27,30).','Abimeleque não foi levantado por Deus. Ele não aparece como juiz: é o "anti-juiz", que conquistou o poder com dinheiro do templo de Baal e com o sangue dos irmãos (Jz 9:4-5). Matthew Henry nota que ninguém consultou a Deus sobre ter rei, muito menos sobre quem seria.'], src:'Jz 8:22-35; 9:1-6; Matthew Henry, Comentário sobre Juízes 9.'},
  fabula:{tipo:'teo', t:'O espinheiro', p:['A fábula de Jotão é a mais antiga da Bíblia. As árvores úteis, oliveira, figueira e videira, preferiram servir dando fruto. O espinheiro, que não dá fruto nem sombra, aceitou reinar e ameaçou queimar até os cedros do Líbano (Jz 9:15).','Matthew Henry comenta que não havia necessidade de as árvores escolherem rei, pois todas são árvores do Senhor, plantadas por ele; nem de Israel pôr um rei sobre si, porque o Senhor era o seu Rei. Jesus ensinou que o maior entre vós será vosso servo (Mt 23:11).'], src:'Jz 9:7-21; 1Sm 8:7; Mt 20:25-28; 23:11; Matthew Henry, Comentário sobre Juízes 9.'},
  retribuicao:{tipo:'teo', t:'O que semeou', p:['O texto termina mostrando a mão de Deus: Deus fez tornar sobre Abimeleque o mal que fizera, e todo o mal dos homens de Siquém fez tornar sobre a sua cabeça (Jz 9:56-57). Matou os irmãos sobre uma pedra e morreu por uma pedra.','Paulo resume: não erreis, Deus não se deixa escarnecer; porque tudo o que o homem semear, isso também ceifará (Gl 6:7). O espinheiro que ameaçava com fogo terminou queimado, como Jotão tinha dito.'], src:'Jz 9:20,49,53-57; Pv 26:27; Gl 6:7-8.'}
 },
 endTitle:'O rei espinheiro', endText:'Depois de Gideão, Israel serviu a Baal-Berite, e Abimeleque matou setenta irmãos para reinar em Siquém. Do Gerizim, Jotão contou a fábula do espinheiro que quis ser rei. Três anos depois, Deus fez tornar sobre Abimeleque o mal que ele fizera: uma pedra de mó em Tebez acabou com ele.',
 events:[['Israel serve a Baal-Berite','Jz 8:33'],['Setenta irmãos sobre uma pedra','Jz 9:5'],['Abimeleque feito rei em Siquém','Jz 9:6'],['A fábula do espinheiro','Jz 9:14'],['Siquém contra Abimeleque','Jz 9:23'],['A pedra de mó em Tebez','Jz 9:53']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Tudo o que o homem semear, isso também ceifará.','Gl 6:7'],['Qualquer que entre vós quiser ser grande, que seja vosso serviçal.','Mt 20:26'],['O Filho do Homem não veio para ser servido, mas para servir e dar a sua vida em resgate de muitos.','Mt 20:28']]},
 promessa:{t:'O Senhor é o Rei do seu povo, e ele faz justiça', ref:'Jz 8:23; 9:56-57'},
 versiculo:{v:'Assim, Deus fez tornar sobre Abimeleque o mal que fizera a seu pai', ref:'Jz 9:56'},
 conversa:['O que Gideão disse sobre ser rei, e o que o filho dele fez? (Jz 8:23; 9:1-6)','Por que as árvores boas não quiseram reinar? (Jz 9:8-13)','Como Abimeleque morreu? (Jz 9:53-56)'],
 read:'Leiam Juízes 9:7-21 e Mateus 20:25-28. Perguntem: que tipo de líder Deus quer, e que tipo de rei Jesus é?',
 estudo:{
  leitura:'Juízes 8:22 – 9:57; 1 Samuel 8:4-7; Mateus 20:25-28; Gálatas 6:7-8',
  interpretar:[
   {q:'Por que Abimeleque não está na lista dos juízes que Deus levantou?',
    ops:['Porque ele tomou o poder por conta própria, com sangue e dinheiro de Baal','Porque governou por pouco tempo, e a lista só traz os que julgaram quarenta anos','Porque era estrangeiro, e só israelitas de pai e mãe podiam julgar o povo'],
    com:'Os juízes eram levantados pelo Senhor (Jz 2:16). Abimeleque se levantou sozinho: pegou setenta peças de prata do templo de Baal-Berite, contratou homens levianos e matou os irmãos (Jz 9:4-5). Ninguém consultou a Deus. É o contrário de tudo o que um libertador devia ser.', refs:'Jz 2:16; 9:1-6'},
   {q:'O que a fábula de Jotão ensina sobre liderança?',
    com:'Os que dão fruto, oliveira, figueira, videira, preferiram servir. Quem não tinha nada a oferecer, o espinheiro, quis o poder e ameaçou os outros com fogo (Jz 9:15). Jesus inverteu a lógica dos reis: quem quiser ser grande, seja servo (Mt 20:26-28).', refs:'Jz 9:8-15; Mt 20:25-28; 1Pe 5:2-3'},
   {q:'Segundo Juízes 9:56-57, quem fez justiça no fim da história?',
    ops:['Deus, que fez tornar o mal sobre Abimeleque e Siquém','Jotão, que voltou com um exército e queimou Siquém inteira','Os filisteus, que aproveitaram a divisão para invadir'],
    com:'Deus fez tornar sobre Abimeleque o mal que fizera a seu pai... e todo o mal dos homens de Siquém fez Deus tornar sobre a sua cabeça (Jz 9:56-57). A maldição de Jotão se cumpriu. Mesmo quando parece que o mal venceu, Deus é o Juiz.', refs:'Jz 9:20,56-57; Sl 7:15-16; Gl 6:7'}
  ],
  comparar:{t:'que rei?', passagens:[
    {ref:'Jz 8:23', t:'Sobre vós eu não dominarei... o Senhor sobre vós dominará.'},
    {ref:'Jz 9:14', t:'Todas as árvores disseram ao espinheiro: Vem tu e reina sobre nós.'},
    {ref:'Jo 19:2', t:'E os soldados, tecendo uma coroa de espinhos, lha puseram sobre a cabeça.'}],
   q:'O que essas passagens mostram?',
   com:'Abimeleque quis a coroa e foi um rei espinheiro, que feria os outros. Jesus, o Rei verdadeiro, recebeu uma coroa de espinhos e foi ferido pelos outros. O espinheiro tomou a vida dos irmãos; Cristo deu a sua vida por eles.'},
  cristo:'Abimeleque matou setenta irmãos para ser rei, e o seu reino de espinhos terminou em fogo e numa pedra. Cristo é o Rei que não tomou o trono pela força. Ele se esvaziou e serviu (Fp 2:7). Usou uma coroa de espinhos e deu a vida em resgate de muitos (Mt 20:28). O espinheiro feria os irmãos; Jesus foi ferido por eles e os chama de irmãos (Hb 2:11).',
  aplicar:['Onde você tem buscado posição ou controle em vez de servir? Leia Mateus 20:26-28.','A fábula fala de árvores que preferiram dar fruto. Que fruto Deus quer que você dê onde está agora?']
 }});

/* ===================== Os juízes menores (Jz 10:1-5; 12:8-15) ===================== */
CAPS.push({...ERA, id:'juizes-menores', title:'Os juízes menores: Tola, Jair, Ibsã, Elom e Abdom', ref:'Jz 10:1-5; 12:8-15',
 scenes:[
  {place:'Tola e Jair', ref:'Jz 10:1-5', bg:'tendas', cue:'sonho', flags:{gente:[{id:'tola',nm:'Tola',r:'laC',x:140},{id:'jair',nm:'Jair',k:'old',r:'laD',x:250}]},
   hot:[{n:'paz-quieta',x:200,y:250,label:'Anos quietos'}], beats:[
    {nar:'E, depois de Abimeleque, se levantou, para livrar a Israel, Tola, filho de Puá, homem de Issacar, que habitava em Samir, na montanha de Efraim. E julgou a Israel vinte e três anos.', ref:'Jz 10:1-2'},
    {nar:'Depois dele, se levantou Jair, gileadita, e julgou a Israel vinte e dois anos. Tinha trinta filhos, que cavalgavam sobre trinta jumentinhos, e tinham trinta cidades.', ref:'Jz 10:3-4'},
    {game:'lacuna', w:'jumentinhos', ops:['camelos','carros']},
    {game:'texto', q:'Depois de quem Tola se levantou para livrar Israel?', ops:['Depois de Abimeleque','Depois de Sansão','Depois de Josué'], ref:'Jz 10:1', tip:'Ele veio depois do rei espinheiro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ibsã de Belém', ref:'Jz 12:8-10', bg:'cevada', cue:'sonho', flags:{belem:true, gente:[{id:'ibsa',nm:'Ibsã',k:'old',r:'laA',x:160}]},
   hot:[{n:'ibsa-belem',x:300,y:290,label:'Qual Belém?'}], beats:[
    {nar:'Depois de Jefté, julgou a Israel Ibsã, de Belém. Tinha trinta filhos e trinta filhas; as filhas casou fora, e de fora trouxe trinta mulheres para os filhos.', ref:'Jz 12:8-9'},
    {nar:'E julgou a Israel sete anos. Então, faleceu Ibsã e foi sepultado em Belém.', ref:'Jz 12:9-10'},
    {game:'lacuna', w:'Belém', ops:['Siló','Gaza']},
    {game:'texto', q:'Quantos anos Ibsã julgou Israel?', ops:['Sete anos','Vinte e três anos','Quarenta anos'], ref:'Jz 12:9', tip:'Foi o período mais curto dos três.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Elom e Abdom', ref:'Jz 12:11-15', bg:'campoAberto', cue:'alianca', flags:{gente:[{id:'elom',nm:'Elom',r:'laE',x:140},{id:'abdom',nm:'Abdom',k:'old',r:'laB',x:250}]},
   hot:[{n:'jumentinho-rei',x:290,y:280,label:'Setenta jumentinhos'}], beats:[
    {nar:'Depois dele, julgou a Israel Elom, zebulonita, dez anos. E faleceu Elom e foi sepultado em Aijalom, na terra de Zebulom.', ref:'Jz 12:11-12'},
    {nar:'Depois dele, julgou a Israel Abdom, filho de Hilel, piratonita. Tinha quarenta filhos e trinta netos, que cavalgavam sobre setenta jumentinhos. E julgou a Israel oito anos.', ref:'Jz 12:13-14'},
    {game:'lacuna', w:'netos', ops:['servos','soldados']},
    {game:'classificar', prompt:'De que juiz se fala?', cats:['Tola','Jair','Ibsã','Elom','Abdom'], ref:'Jz 10; 12', done:'Cinco nomes quase esquecidos, mais de setenta anos de governo: Deus também age nos tempos quietos.', items:[
      {t:'Homem de Issacar, morava em Samir', c:'Tola', ref:'Jz 10:1'},
      {t:'Trinta filhos em trinta jumentinhos', c:'Jair', ref:'Jz 10:4'},
      {t:'Sepultado em Belém', c:'Ibsã', ref:'Jz 12:10'},
      {t:'Zebulonita, sepultado em Aijalom', c:'Elom', ref:'Jz 12:12'},
      {t:'Filhos e netos em setenta jumentinhos', c:'Abdom', ref:'Jz 12:14'}]},
    {game:'ordem', prompt:'Ponha os juízes na ordem do livro.', items:['Tola','Jair','Jefté','Ibsã','Elom','Abdom'], ref:'Jz 10:1 – 12:15', done:'Jefté fica no meio: dois juízes antes dele, três depois.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Depois de Abimeleque, se levantou, para livrar a Israel, Tola', ref:'Jz 10:1'}
  ]}
 ],
 notes:{
  'paz-quieta':{tipo:'teo', t:'Anos quietos', p:['Tola e Jair juntos julgaram 45 anos, e o texto não conta nenhuma batalha. Tola "se levantou para livrar Israel" depois do caos de Abimeleque (Jz 10:1): às vezes livrar é pôr ordem e cuidar.','Matthew Henry comenta que governos quietos e pacíficos, os melhores para viver, são os piores para escrever, porque dão pouca história. E acrescenta que a vida mais feliz é a que tem menos acontecimentos notáveis. Paulo pede orações pelos governantes, para que tenhamos uma vida quieta e sossegada (1Tm 2:2).'], src:'Jz 10:1-5; 1Tm 2:1-2; Matthew Henry, Comentário sobre Juízes 10 e 12.'},
  'ibsa-belem':{tipo:'hist', t:'Qual Belém?', p:['Havia duas Beléns: a de Judá, terra de Rute e de Davi, e uma pequena em Zebulom, no norte (Js 19:15). O texto não diz qual era a de Ibsã. Matthew Henry pensava que era a de Judá; outros preferem a de Zebulom, porque os juízes vizinhos, Elom e Abdom, eram do norte.','Os casamentos "de fora" dos filhos e das filhas de Ibsã mostram alianças com outros clãs. Alguns intérpretes veem nisso um juiz que fortalecia a própria casa, como um pequeno rei.'], src:'Js 19:15; Jz 12:8-10; Rt 1:1; 1Sm 17:12.'},
  'jumentinho-rei':{tipo:'teo', t:'Setenta jumentinhos', p:['Cavalgar jumentos brancos era sinal de nobreza (Jz 5:10). Os trinta filhos de Jair e os setenta filhos e netos de Abdom, cada um no seu jumentinho, parecem uma pequena corte. O povo vai se acostumando com casas que vivem como reis, e logo pedirá um rei (1Sm 8:5).','Séculos depois, o Rei verdadeiro entrou em Jerusalém num jumentinho, como Zacarias tinha anunciado: eis que o teu rei virá a ti, justo e salvo, pobre, e montado sobre um jumento (Zc 9:9; Mt 21:5). Ele não veio para ser servido, mas para servir.'], src:'Jz 5:10; 10:4; 12:14; 1Sm 8:5; Zc 9:9; Mt 21:1-11.'}
 },
 endTitle:'Os tempos quietos', endText:'Depois de Abimeleque, Tola e Jair julgaram Israel 45 anos sem nenhuma guerra registrada. Depois de Jefté vieram Ibsã de Belém, Elom de Zebulom e Abdom, com filhos e netos em setenta jumentinhos. São nomes quase esquecidos, mas Deus também governa nos tempos quietos.',
 events:[['Tola, de Issacar, julga 23 anos','Jz 10:1-2'],['Jair e os trinta jumentinhos','Jz 10:3-4'],['Ibsã de Belém julga sete anos','Jz 12:8-9'],['Elom, zebulonita, julga dez anos','Jz 12:11'],['Abdom e os setenta jumentinhos','Jz 12:13-14'],['Abdom é sepultado em Piratom','Jz 12:15']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Para que tenhamos uma vida quieta e sossegada, em toda a piedade e honestidade.','1Tm 2:2'],['Eis que o teu Rei aí te vem, manso e assentado sobre uma jumenta.','Mt 21:5'],['Quem é fiel no mínimo também é fiel no muito.','Lc 16:10']]},
 promessa:{t:'Deus não deixa o seu povo sem quem o guie, nem nos tempos quietos', ref:'Jz 10:1; 1Tm 2:2'},
 versiculo:{v:'Depois de Abimeleque, se levantou, para livrar a Israel, Tola', ref:'Jz 10:1'},
 conversa:['Quais são os cinco juízes menores? (Jz 10:1-5; 12:8-15)','O que os jumentinhos dos filhos de Jair e de Abdom mostravam? (Jz 10:4; 12:14; 5:10)','Por que Deus registrou juízes de quem quase nada se sabe? (Lc 16:10)'],
 read:'Leiam Juízes 10:1-5 e 12:8-15, e depois Mateus 21:1-9. Perguntem: qual a diferença entre os jumentinhos dos filhos dos juízes e o jumentinho de Jesus?',
 estudo:{
  leitura:'Juízes 10:1-5; 12:8-15; Juízes 5:10; Zacarias 9:9; Mateus 21:1-11; 1 Timóteo 2:1-2',
  interpretar:[
   {q:'Tola e Jair julgaram 45 anos e nenhuma guerra foi registrada. O que isso ensina?',
    ops:['Que Deus também age por meio de tempos quietos e de líderes fiéis no dia a dia','Que Deus se esqueceu do seu povo durante esses anos e por isso nada foi escrito','Que só os juízes que venceram grandes batalhas foram usados por Deus em Israel'],
    com:'Tola se levantou "para livrar Israel" logo depois do caos de Abimeleque (Jz 10:1). Pôr ordem e manter a paz também é livramento. Paulo pede uma vida quieta e sossegada (1Tm 2:2). Quem é fiel no mínimo também é fiel no muito (Lc 16:10).', refs:'Jz 10:1-5; Lc 16:10; 1Tm 2:1-2'},
   {q:'O que os trinta e setenta jumentinhos podem indicar sobre o rumo de Israel?',
    com:'Jumentos brancos eram montaria de nobres (Jz 5:10). Casas de juízes com dezenas de filhos montados parecem pequenas cortes. Pouco a pouco o povo se acostuma com famílias que vivem como reis, e logo pedirá: constitui-nos um rei, como o têm todas as nações (1Sm 8:5). O livro de Juízes vai preparando essa pergunta.', refs:'Jz 5:10; 8:30; 10:4; 12:9,14; 1Sm 8:5'},
   {q:'Como Jesus entrou em Jerusalém, segundo Mateus 21:5?',
    ops:['Manso, montado num jumentinho','Triunfante, num cavalo branco de guerra','Escondido, no meio de uma caravana'],
    com:'Eis que o teu Rei aí te vem, manso e assentado sobre uma jumenta e sobre um jumentinho (Mt 21:5; Zc 9:9). Os filhos dos juízes andavam de jumentinho como sinal de honra. Jesus montou num jumentinho emprestado como sinal de mansidão, a caminho da cruz.', refs:'Zc 9:9; Mt 21:1-11'}
  ],
  comparar:{t:'o jumentinho do Rei', passagens:[
    {ref:'Jz 12:14', t:'Quarenta filhos e trinta netos, que cavalgavam sobre setenta jumentinhos.'},
    {ref:'Zc 9:9', t:'Eis que o teu rei virá a ti, justo e salvo, pobre, e montado sobre um jumento.'},
    {ref:'Mt 21:5', t:'Eis que o teu Rei aí te vem, manso e assentado sobre uma jumenta.'}],
   q:'O que essas passagens mostram?',
   com:'Os jumentinhos dos juízes mostravam honra e poder de família. O jumentinho de Jesus mostra o Rei manso e pobre, que vem salvar. A mesma montaria, dois sentidos opostos.'},
  cristo:'Os juízes menores serviram em tempos quietos e foram quase esquecidos. Alguns começaram a viver como pequenos reis, com dezenas de filhos em jumentinhos. Cristo é o Rei que veio manso, montado num jumentinho emprestado (Mt 21:5). Não veio para ser servido, mas para servir e dar a sua vida (Mt 20:28). Ele não esquece os fiéis dos tempos quietos (Hb 6:10).',
  aplicar:['Sua vida está num "tempo quieto"? Como você pode ser fiel no mínimo, como Tola e Jair?','Há alguma área em que você tem buscado honra, como os jumentinhos da família, em vez da mansidão de Jesus?']
 }});
})();
