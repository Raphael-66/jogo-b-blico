/* Ezequiel por blocos, lote 1: Ez 1 – 18. */
window.CAPS = window.CAPS || [];
(function(){
const EXILIO = {era:'exilio', eraName:'O exílio na Babilônia'};
const EZE = {id:'ezequiel', nm:'Ezequiel', r:'laB'};
const EXIL = [{id:'exilado',nm:'Exilado',r:'laC',x:110},{id:'exilado',nm:'Exilada',k:'woman',r:'laE',x:170},{id:'exilado',nm:'Exilado',r:'laA',x:230},{id:'exilado',nm:'Exilado',k:'old',r:'laD',x:290}];

/* ===================== Ez 1 ===================== */
CAPS.push({...EXILIO, id:'ez-01', title:'Ezequiel 1: a visão da glória junto ao rio Quebar', ref:'Ez 1',
 scenes:[
  {place:'Junto ao rio Quebar', ref:'Ez 1:1-3', bg:'jordao', cue:'sonho', flags:{gente:[{...EZE, x:200},...EXIL.slice(0,2)]},
   hot:[{n:'quebar',x:300,y:240,label:'Um sacerdote no exílio'}], beats:[
    {nar:'Aconteceu, no trigésimo ano, no quarto mês, estando eu no meio dos cativos, junto ao rio Quebar, que se abriram os céus, e eu vi visões de Deus. Ali esteve sobre ele a mão do Senhor.', ref:'Ez 1:1,3'},
    {game:'lacuna', w:'Quebar', ops:['Jordão','Nilo']},
    {game:'texto', q:'Onde Ezequiel estava quando teve a visão?', ops:['No meio dos cativos, junto ao rio Quebar, na Babilônia','No templo de Jerusalém','No Egito'], ref:'Ez 1:1', tip:'Longe do templo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Rodas dentro de rodas', ref:'Ez 1:4-21', bg:'redemoinho', cue:'sonho', flags:{gloria:true},
   hot:[{n:'rodas',x:300,y:240,label:'Os quatro seres viventes'}], beats:[
    {nar:'E olhei, e eis que um vento tempestuoso vinha do norte, uma grande nuvem, com um fogo a revolver-se, e um resplendor ao redor dela. E do meio dela saía a semelhança de quatro animais.', ref:'Ez 1:4-5'},
    {game:'lacuna', w:'resplendor', ops:['silêncio','muro']},
    {nar:'O aspecto das rodas e a obra delas era como uma roda no meio de outra roda. E os animais corriam e voltavam à semelhança dos relâmpagos.', ref:'Ez 1:16,14'},
    {game:'texto', q:'Para onde as rodas se moviam?', ops:['Para todos os lados, sem virar, aonde o espírito ia','Só para frente','Não se moviam'], ref:'Ez 1:17,20', tip:'Deus não está preso a um lugar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A semelhança da glória do Senhor', ref:'Ez 1:22-28', bg:'ceu', cue:'sonho', flags:{gloria:true, gente:[{...EZE, x:200}]},
   hot:[{n:'arco',x:300,y:240,label:'Como o arco nas nuvens'}], beats:[
    {nar:'Como o aspecto do arco que aparece na nuvem no dia da chuva, assim era o aspecto do resplendor em redor. Este era o aspecto da semelhança da glória do Senhor.', ref:'Ez 1:28'},
    {who:'Ezequiel', t:'E, vendo isso, caí sobre o meu rosto e ouvi a voz de quem falava.', ref:'Ez 1:28'},
    {game:'lacuna', w:'rosto', ops:['cavalo','barco']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['No meio dos cativos, junto ao Quebar','Os céus se abriram','Um vento do norte, nuvem e fogo','Quatro seres viventes','Rodas dentro de rodas','Como o arco nas nuvens, a glória do Senhor'], ref:'Ez 1', done:'Longe do templo, na terra do exílio, Ezequiel viu a glória do Senhor em movimento, como luz e arco-íris. Deus não ficou preso em Jerusalém: estava com o seu povo cativo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Este era o aspecto da semelhança da glória do Senhor', ref:'Ez 1:28'}
  ]}
 ],
 notes:{
  quebar:{tipo:'hist', t:'Um sacerdote no exílio', p:['Ezequiel era sacerdote, filho de Buzi, levado à Babilônia com o rei Joaquim em 597 a.C. Morava em Tel-Abibe, junto ao canal Quebar, perto de Nipur (Ez 1:1-3; 3:15).','No "trigésimo ano", provavelmente a sua idade (a idade em que um sacerdote começava a servir, Nm 4:3), no quinto ano do exílio (593 a.C.), ele recebeu o chamado. Não podia servir no templo, mas Deus o encontrou na Babilônia.'], src:'Nm 4:3; 2Rs 24:10-16; Ez 1:1-3; 3:15.'},
  rodas:{tipo:'teo', t:'Os quatro seres viventes', p:['Ezequiel descreve com cuidado: uma tempestade com fogo e brilho, quatro seres com quatro rostos (homem, leão, boi e águia) e asas, e rodas cheias de olhos que se moviam em qualquer direção sem virar (Ez 1:4-21). Mais tarde ele os chama de querubins (Ez 10:20).','Ele usa muito as palavras "semelhança" e "aspecto": aquilo era maior do que a linguagem. As rodas mostram que o trono de Deus é móvel; ele estava presente até na Babilônia. O Apocalipse descreve seres parecidos (Ap 4:6-8).'], src:'Êx 25:18-22; Ez 1:4-21; 10:1-22; Ap 4:6-8.'},
  arco:{tipo:'teo', t:'Como o arco nas nuvens', p:['Acima dos seres havia um firmamento como cristal, e sobre ele algo como um trono de safira, envolto em brilho como fogo (Ez 1:22-27). Ezequiel não descreve Deus diretamente; diz apenas "a semelhança da glória do Senhor", como luz e como o arco-íris na chuva (Ez 1:28).','O arco lembra a aliança com Noé (Gn 9:13): mesmo no juízo, há misericórdia. Diante da glória, Ezequiel caiu com o rosto em terra (Ez 1:28), como Isaías e João (Is 6:5; Ap 1:17).'], src:'Gn 9:12-16; Êx 24:10; Is 6:1-5; Ez 1:22-28; Ap 4:3.'}
 },
 endTitle:'A glória no exílio', endText:'No quinto ano do exílio do rei Joaquim, Ezequiel, sacerdote, estava entre os exilados junto ao rio Quebar, na Babilônia, quando os céus se abriram e ele teve visões de Deus. Ele viu um vento forte vindo do norte, uma grande nuvem com fogo e um brilho ao redor. No meio havia quatro seres vivos, cada um com quatro rostos e asas, que se moviam como relâmpagos. Ao lado deles havia rodas, como uma roda dentro de outra, que andavam para qualquer lado sem virar. Acima deles havia algo como um trono, e um brilho como o arco-íris nas nuvens num dia de chuva. Esta era a aparência da glória do Senhor. Quando Ezequiel viu, caiu com o rosto no chão e ouviu uma voz que falava.',
 events:[['Junto ao rio Quebar','Ez 1:1'],['Os céus se abriram','Ez 1:1'],['A nuvem e o fogo','Ez 1:4'],['Os quatro seres viventes','Ez 1:5'],['Roda dentro de roda','Ez 1:16'],['A glória como arco-íris','Ez 1:28']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Em redor do trono, um arco celeste, semelhante, na aparência, à esmeralda.','Ap 4:3'],['Vimos a sua glória, como a glória do Unigênito do Pai.','Jo 1:14'],['Eis que eu estou convosco todos os dias.','Mt 28:20']]},
 promessa:{t:'A glória de Deus está com o seu povo até no exílio', ref:'Ez 1:28'},
 versiculo:{v:'Este era o aspecto da semelhança da glória do Senhor', ref:'Ez 1:28'},
 conversa:['Onde Ezequiel estava? (Ez 1:1)','Como eram as rodas? (Ez 1:16)','Com o que a glória do Senhor se parecia? (Ez 1:28)'],
 read:'Leiam Ezequiel 1:1-3,26-28 e Apocalipse 4:1-3. Perguntem: o que significa que Deus estava com o seu povo até na Babilônia?',
 estudo:{
  leitura:'Gênesis 9:12-16; Êxodo 24:9-11; Isaías 6:1-5; Ezequiel 1; João 1:14; Apocalipse 4',
  interpretar:[
   {q:'Por que é importante que Ezequiel viu a glória na Babilônia?',
    ops:['Porque mostra que Deus não estava preso ao templo; estava com os exilados','Porque mostra que Deus tinha mudado de povo e agora habitava entre os babilônios','Porque mostra que o templo tinha sido reconstruído ali, junto ao rio Quebar'],
    com:'Estando eu no meio dos cativos, junto ao rio Quebar... eu vi visões de Deus (Ez 1:1).', refs:'Ez 1:1-3'},
   {q:'Por que Ezequiel usa tanto "semelhança" e "aspecto"?',
    com:'Porque a glória de Deus é maior que qualquer descrição; ele só consegue dizer como "se parecia" (Ez 1:26-28).', refs:'Ez 1:26-28'},
   {q:'O que Ezequiel fez ao ver a glória?',
    ops:['Caiu com o rosto em terra','Fugiu para longe do rio','Escreveu tudo num rolo'],
    com:'E, vendo isso, caí sobre o meu rosto (Ez 1:28).', refs:'Ez 1:28'}
  ],
  comparar:{t:'o arco ao redor do trono', passagens:[
    {ref:'Gn 9:13', t:'O meu arco tenho posto na nuvem.'},
    {ref:'Ez 1:28', t:'Como o aspecto do arco que aparece na nuvem no dia da chuva.'},
    {ref:'Ap 4:3', t:'Em redor do trono, um arco celeste.'}],
   q:'O que essas passagens mostram?',
   com:'O trono de Deus é cercado pelo sinal da sua aliança e misericórdia.'},
  cristo:'Ezequiel viu, no exílio, a semelhança da glória do Senhor e caiu com o rosto em terra. João diz que vimos a glória de Deus no Filho, que se fez carne e habitou entre nós (Jo 1:14). Em Jesus, Deus veio estar com o seu povo onde ele estava, como no Quebar, e prometeu: estou convosco todos os dias (Mt 28:20).',
  aplicar:['Adore a Deus pela sua glória, mesmo num lugar "de exílio" na sua vida.','Leia Apocalipse 4 e compare com Ezequiel 1.']
 }});

/* ===================== Ez 2–3 ===================== */
CAPS.push({...EXILIO, id:'ez-02', title:'Ezequiel 2–3: o rolo e o atalaia', ref:'Ez 2–3',
 scenes:[
  {place:'Filho do homem, põe-te em pé', ref:'Ez 2', bg:'ceu', cue:'alianca', flags:{gloria:true, gente:[{...EZE, x:200}]},
   hot:[{n:'filhohomem',x:300,y:240,label:'Ouçam ou deixem de ouvir'}], beats:[
    {nar:'Filho do homem, põe-te em pé, e falarei contigo. Então, entrou em mim o Espírito e me pôs em pé. Eu te envio aos filhos de Israel, às nações rebeldes. Quer ouçam quer deixem de ouvir, hão de saber que esteve no meio deles um profeta.', ref:'Ez 2:1-3,5'},
    {game:'lacuna', w:'Espírito', ops:['vento','anjo']},
    {game:'texto', q:'Como Ezequiel foi chamado por Deus?', ops:['Filho do homem','Rei de Israel','Sumo sacerdote'], ref:'Ez 2:1', tip:'O título aparece mais de 90 vezes.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Come este rolo', ref:'Ez 2:8 – 3:11', bg:'tendas', cue:'sonho', flags:{gente:[{...EZE, x:200}]},
   hot:[{n:'rolo2',x:300,y:240,label:'Lamentações e ais'}], beats:[
    {nar:'E vi, e eis que uma mão se estendia para mim, e eis que nela havia um rolo de livro, escrito por dentro e por fora; e nele se achavam escritas lamentações, e suspiros, e ais.', ref:'Ez 2:9-10'},
    {who:'Ezequiel', t:'Então, o comi, e era na minha boca doce como o mel.', ref:'Ez 3:3'},
    {game:'lacuna', w:'mel', ops:['fel','sal']},
    {game:'texto', q:'Como era o gosto do rolo?', ops:['Doce como mel','Amargo','Sem gosto'], ref:'Ez 3:3', tip:'Mesmo com palavras duras.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Te dei por atalaia', ref:'Ez 3:12-27', bg:'portas', cue:'alianca', flags:{gente:[{...EZE, x:200},...EXIL.slice(1,3)]},
   hot:[{n:'atalaia2',x:300,y:240,label:'O sangue da mão do atalaia'}], beats:[
    {nar:'Filho do homem, eu te dei por atalaia sobre a casa de Israel; e tu da minha boca ouvirás a palavra e os avisarás da minha parte.', ref:'Ez 3:17'},
    {game:'lacuna', w:'atalaia', ops:['soldado','pastor']},
    {nar:'Mas, se avisares o ímpio, e ele não se converter da sua impiedade, ele morrerá na sua maldade, mas tu livraste a tua alma.', ref:'Ez 3:19'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Filho do homem, põe-te em pé','O Espírito entrou em mim','Eu te envio a um povo rebelde','Come este rolo','Era doce como o mel','Eu te dei por atalaia'], ref:'Ez 2–3', done:'Deus chamou Ezequiel, encheu-o do Espírito, fez-o comer a palavra e o pôs como atalaia: a sua tarefa era avisar fielmente, ouvissem ou não.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eu te dei por atalaia sobre a casa de Israel', ref:'Ez 3:17'}
  ]}
 ],
 notes:{
  filhohomem:{tipo:'teo', t:'Ouçam ou deixem de ouvir', p:['Deus chama Ezequiel de "filho do homem" (ser humano, mortal) mais de 90 vezes, lembrando a sua fraqueza diante da glória (Ez 2:1). O Espírito entrou nele e o colocou de pé (Ez 2:2).','Ele foi enviado a um povo de rosto duro e coração obstinado (Ez 2:3-4). O sucesso não seria medido por quantos ouvissem: quer ouçam, quer não, saberão que houve um profeta entre eles (Ez 2:5,7). Jesus usou "Filho do Homem" como o seu título favorito (Mc 2:10; Dn 7:13).'], src:'Ez 2:1-7; Dn 7:13-14; Mc 2:10; 8:31.'},
  rolo2:{tipo:'teo', t:'Lamentações e ais', p:['Deus deu a Ezequiel um rolo escrito dos dois lados com lamentos, gemidos e ais, e mandou comê-lo (Ez 2:8 – 3:1). A mensagem precisava entrar nele antes de sair dele.','Na boca era doce como mel (Ez 3:3; Sl 119:103), mesmo sendo uma mensagem dura. João viveu algo parecido: um livrinho doce na boca e amargo no ventre (Ap 10:9-10).'], src:'Sl 19:10; 119:103; Jr 15:16; Ez 2:8 – 3:11; Ap 10:8-11.'},
  atalaia2:{tipo:'teo', t:'O sangue da mão do atalaia', p:['O atalaia ficava no muro e tocava a trombeta quando via perigo. Ezequiel seria atalaia de Israel: ouvir de Deus e avisar o povo (Ez 3:17).','Se ele não avisasse, seria responsável; se avisasse e o ímpio não se convertesse, o ímpio morreria, mas Ezequiel teria livrado a própria alma (Ez 3:18-21). Deus também o deixou mudo, falando só quando Deus mandava (Ez 3:26-27).'], src:'Ez 3:12-27; 33:1-9; At 20:26-27; Hb 13:17.'}
 },
 endTitle:'O atalaia', endText:'A voz disse: filho do homem, fique de pé, que vou falar com você. O Espírito entrou em Ezequiel e o pôs de pé. Deus disse: eu o envio aos filhos de Israel, um povo rebelde e de coração duro; quer ouçam, quer não, saberão que houve um profeta entre eles; não tenha medo deles. Uma mão se estendeu com um rolo escrito por dentro e por fora, com lamentos, gemidos e ais. Deus disse: coma este rolo e vá falar à casa de Israel. Ezequiel comeu, e era doce como mel na sua boca. Depois de sete dias entre os exilados, Deus disse: filho do homem, eu o coloquei como sentinela sobre a casa de Israel; você ouvirá a palavra da minha boca e os avisará da minha parte.',
 events:[['Filho do homem, põe-te em pé','Ez 2:1'],['O Espírito entrou em mim','Ez 2:2'],['A um povo rebelde','Ez 2:3'],['O rolo escrito por dentro e por fora','Ez 2:10'],['Doce como o mel','Ez 3:3'],['Te dei por atalaia','Ez 3:17']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O Filho do Homem tem sobre a terra autoridade para perdoar pecados.','Mc 2:10'],['Tomei o livrinho... e era doce como o mel na minha boca.','Ap 10:10'],['Estou limpo do sangue de todos, porque nunca deixei de vos anunciar todo o conselho de Deus.','At 20:26-27']]},
 promessa:{t:'O Espírito põe de pé quem Deus chama', ref:'Ez 2:2'},
 versiculo:{v:'Eu te dei por atalaia sobre a casa de Israel', ref:'Ez 3:17'},
 conversa:['Como Deus chamava Ezequiel? (Ez 2:1)','Que gosto tinha o rolo? (Ez 3:3)','Qual era a tarefa do atalaia? (Ez 3:17)'],
 read:'Leiam Ezequiel 3:16-21 e Atos 20:26-27. Perguntem: a quem Deus me chama a avisar com amor?',
 estudo:{
  leitura:'Salmo 119:103; Ezequiel 2–3; 33:1-9; Daniel 7:13-14; Atos 20:25-31; Apocalipse 10:8-11',
  interpretar:[
   {q:'Como seria medido o sucesso de Ezequiel?',
    ops:['Pela fidelidade em falar, quer ouvissem quer não','Pelo número de pessoas que mudassem de vida com ele','Pela rapidez com que o povo voltasse para Jerusalém'],
    com:'Quer ouçam quer deixem de ouvir, hão de saber que esteve no meio deles um profeta (Ez 2:5).', refs:'Ez 2:5-7'},
   {q:'Por que Ezequiel precisou comer o rolo?',
    com:'Porque a palavra de Deus precisava entrar nele e ser assimilada antes de ser anunciada (Ez 3:1-4).', refs:'Ez 2:8 – 3:4'},
   {q:'Qual era a responsabilidade do atalaia?',
    ops:['Avisar o povo do perigo em nome de Deus','Lutar na frente de todos os outros soldados','Abrir e fechar as portas da cidade todo dia'],
    com:'Da minha boca ouvirás a palavra e os avisarás da minha parte (Ez 3:17).', refs:'Ez 3:17-21'}
  ],
  comparar:{t:'comer a palavra', passagens:[
    {ref:'Jr 15:16', t:'Achando-se as tuas palavras, logo as comi.'},
    {ref:'Ez 3:3', t:'Então, o comi, e era na minha boca doce como o mel.'},
    {ref:'Ap 10:10', t:'Era doce como o mel na minha boca.'}],
   q:'O que essas passagens mostram?',
   com:'Os mensageiros de Deus precisam primeiro se alimentar da Palavra que anunciam.'},
  cristo:'Deus chamou Ezequiel de "filho do homem" e o fez atalaia de Israel. Jesus tomou para si o título "Filho do Homem" (Mc 2:10) e foi o atalaia perfeito: avisou com lágrimas e entregou a vida pelo povo. Ele é a Palavra que se fez carne (Jo 1:14), e a sua palavra é doce para quem crê.',
  aplicar:['Leia um trecho da Bíblia hoje e "coma" as palavras antes de falar delas.','Avise com amor alguém que está num caminho perigoso.']
 }});

/* ===================== Ez 4–7 ===================== */
CAPS.push({...EXILIO, id:'ez-03', title:'Ezequiel 4–7: os sinais do cerco', ref:'Ez 4–7',
 scenes:[
  {place:'Um tijolo e uma cidade', ref:'Ez 4', bg:'tendas', cue:'luto', flags:{gente:[{...EZE, x:200}]},
   hot:[{n:'tijolo',x:300,y:240,label:'Deitado sobre o lado'}], beats:[
    {nar:'Tu, pois, ó filho do homem, toma um tijolo, e pô-lo-ás diante de ti, e grava nele a cidade de Jerusalém. E põe contra ela cerco. Isto servirá de sinal à casa de Israel.', ref:'Ez 4:1-3'},
    {game:'lacuna', w:'tijolo', ops:['espelho','vaso']},
    {game:'texto', q:'O que Ezequiel desenhou no tijolo?', ops:['A cidade de Jerusalém cercada','O templo novo','Um mapa do Egito'], ref:'Ez 4:1-2', tip:'Uma maquete do cerco.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O cabelo dividido', ref:'Ez 5', bg:'campo', cue:'luto', flags:{gente:[{...EZE, x:200}]},
   hot:[{n:'cabelo',x:300,y:240,label:'Um terço, um terço, um terço'}], beats:[
    {nar:'Toma uma faca afiada, uma navalha de barbeiro, e fá-la passar pela tua cabeça e pela tua barba. Uma terça parte queimarás no fogo, outra ferirás com espada, e outra espalharás ao vento.', ref:'Ez 5:1-2'},
    {game:'lacuna', w:'navalha', ops:['coroa','lança']},
    {nar:'Tomarás dali uns poucos e os atarás nas abas da tua veste.', ref:'Ez 5:3'},
    {game:'texto', q:'O que os poucos fios amarrados na veste representavam?', ops:['Um pequeno remanescente guardado por Deus','Os reis','Os babilônios'], ref:'Ez 5:3', tip:'Até no juízo, Deus guarda alguns.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Sabereis que eu sou o Senhor', ref:'Ez 6–7', bg:'deserto', cue:'luto', flags:{gente:EXIL.slice(0,3)},
   hot:[{n:'saberao',x:300,y:240,label:'O refrão de Ezequiel'}], beats:[
    {nar:'E os que dentre vós escaparem se lembrarão de mim entre as nações, porque me quebrantei por causa do seu coração infiel. E saberão que eu sou o Senhor.', ref:'Ez 6:9-10'},
    {game:'lacuna', w:'Senhor', ops:['rei','juiz']},
    {nar:'Vem o fim, o fim vem sobre os quatro cantos da terra.', ref:'Ez 7:2'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Toma um tijolo e grava Jerusalém','Põe contra ela cerco','A navalha na cabeça e na barba','Um terço no fogo, um na espada, um ao vento','Uns poucos atados nas abas da veste','Vem o fim; sabereis que eu sou o Senhor'], ref:'Ez 4–7', done:'Ezequiel encenou o cerco de Jerusalém com sinais vivos. O juízo viria, mas Deus guardaria um remanescente, e todos saberiam que ele é o Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Me quebrantei por causa do seu coração infiel', ref:'Ez 6:9'}
  ]}
 ],
 notes:{
  tijolo:{tipo:'hist', t:'Deitado sobre o lado', p:['Ezequiel fez uma maquete: desenhou Jerusalém num tijolo de barro e montou rampas, acampamentos e aríetes ao redor, com uma placa de ferro entre ele e a cidade (Ez 4:1-3).','Depois ficou deitado sobre o lado esquerdo 390 dias e sobre o direito 40, representando os anos de pecado de Israel e Judá, e comeu pão racionado, mostrando a fome do cerco (Ez 4:4-17). Os exilados viam a pregação com os olhos.'], src:'Ez 4; Jr 19:1-11; 2Rs 25:1-3.'},
  cabelo:{tipo:'hist', t:'Um terço, um terço, um terço', p:['Raspar a cabeça e a barba era sinal de luto e humilhação (Is 7:20). Ezequiel dividiu o cabelo em três partes: uma queimada, outra cortada com a espada, outra espalhada ao vento, mostrando morte pela fome e peste, pela espada e pelo exílio (Ez 5:1-2,12).','Mas alguns fios foram amarrados na roupa dele: um pequeno remanescente guardado por Deus (Ez 5:3). Jerusalém foi posta no centro das nações e se rebelou mais do que elas (Ez 5:5-6).'], src:'Is 7:20; Ez 5; Jr 15:2.'},
  saberao:{tipo:'teo', t:'O refrão de Ezequiel', p:['"E sabereis que eu sou o Senhor" aparece mais de 60 vezes em Ezequiel (Ez 6:7,10,13,14; 7:4,9,27). O objetivo final do juízo e da salvação é que o povo e as nações conheçam a Deus.','Deus diz: eu me quebrantei por causa do coração infiel deles (Ez 6:9). O juízo não é frieza; é a dor de um Deus traído. O capítulo 7 anuncia: vem o fim (Ez 7:2-6).'], src:'Ez 6:9-10; 7; 36:23; 39:28; Os 11:8.'}
 },
 endTitle:'Os sinais do cerco', endText:'Deus mandou Ezequiel pegar um tijolo, desenhar nele a cidade de Jerusalém e montar um cerco ao redor, com rampas, acampamentos e aríetes; isso seria um sinal para Israel. Depois ele ficou deitado de lado por muitos dias e comeu pão racionado, mostrando a fome do cerco. Em seguida, raspou a cabeça e a barba com uma navalha e dividiu o cabelo em três partes: uma queimou no fogo, outra cortou com a espada, outra espalhou ao vento. Mas guardou alguns fios amarrados na sua roupa. Deus disse: os que escaparem se lembrarão de mim entre as nações, porque eu sofri com o coração infiel deles; e saberão que eu sou o Senhor. O fim está chegando.',
 events:[['O tijolo e Jerusalém','Ez 4:1'],['Deitado sobre o lado','Ez 4:4'],['O pão racionado','Ez 4:9'],['A navalha','Ez 5:1'],['Os fios nas abas da veste','Ez 5:3'],['Sabereis que eu sou o Senhor','Ez 6:10']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Vendo a cidade, chorou sobre ela.','Lc 19:41'],['Ficou um resto, segundo a eleição da graça.','Rm 11:5'],['Esta é a vida eterna: que te conheçam a ti só por único Deus verdadeiro.','Jo 17:3']]},
 promessa:{t:'Deus guarda um remanescente mesmo no juízo', ref:'Ez 5:3'},
 versiculo:{v:'Me quebrantei por causa do seu coração infiel', ref:'Ez 6:9'},
 conversa:['O que Ezequiel desenhou no tijolo? (Ez 4:1)','O que ele fez com o cabelo? (Ez 5:1-2)','Qual é o refrão de Ezequiel? (Ez 6:10)'],
 read:'Leiam Ezequiel 5:1-4 e 6:8-10. Perguntem: como Deus guarda os seus mesmo no meio da disciplina?',
 estudo:{
  leitura:'Jeremias 19:1-11; Ezequiel 4–7; Oseias 11:8-9; Lucas 19:41-44; Romanos 11:1-5',
  interpretar:[
   {q:'Por que Ezequiel pregava com sinais encenados?',
    ops:['Para que o povo rebelde visse a mensagem com os olhos','Porque não sabia falar bem a língua dos exilados na Babilônia','Porque os babilônios tinham proibido os profetas de escrever'],
    com:'Isto servirá de sinal à casa de Israel (Ez 4:3).', refs:'Ez 3:26-27; 4:1-3'},
   {q:'O que os fios amarrados na veste significavam?',
    com:'Que, mesmo no juízo, Deus guardaria um pequeno remanescente (Ez 5:3).', refs:'Ez 5:3-4'},
   {q:'O que o refrão "sabereis que eu sou o Senhor" mostra?',
    ops:['Que o objetivo de Deus é ser conhecido','Que Deus é um segredo só dos profetas','Que o povo já conhecia bem ao Senhor'],
    com:'E saberão que eu sou o Senhor (Ez 6:10).', refs:'Ez 6:7-14'}
  ],
  comparar:{t:'Deus sofre com o pecado', passagens:[
    {ref:'Os 11:8', t:'O meu coração está comovido dentro de mim.'},
    {ref:'Ez 6:9', t:'Me quebrantei por causa do seu coração infiel.'},
    {ref:'Lc 19:41', t:'Vendo a cidade, chorou sobre ela.'}],
   q:'O que essas passagens mostram?',
   com:'O Deus que julga é o mesmo que chora pelo povo infiel.'},
  cristo:'Ezequiel encenou o cerco de Jerusalém e mostrou que Deus sofria com o coração infiel do povo. Jesus chorou sobre Jerusalém e anunciou outro cerco (Lc 19:41-44). E, como os fios guardados na veste do profeta, ele guarda os seus: nenhum se perderá (Jo 10:28).',
  aplicar:['Pense em como o seu pecado entristece o coração de Deus, e volte para ele.','Agradeça porque Deus guarda os seus mesmo nos tempos difíceis.']
 }});

/* ===================== Ez 8–11 ===================== */
CAPS.push({...EXILIO, id:'ez-04', title:'Ezequiel 8–11: a glória deixa o templo', ref:'Ez 8–11',
 scenes:[
  {place:'Abominações no templo', ref:'Ez 8', bg:'templo', cue:'luto', flags:{gente:[{...EZE, x:150},{id:'anciao',nm:'Ancião idólatra',k:'old',r:'laD',x:230}]},
   hot:[{n:'abominacoes',x:300,y:240,label:'O buraco na parede'}], beats:[
    {nar:'O Espírito me levantou entre a terra e o céu e me trouxe a Jerusalém em visões de Deus. Filho do homem, vês o que eles estão fazendo? As grandes abominações que a casa de Israel faz aqui, para que me afaste do meu santuário?', ref:'Ez 8:3,6'},
    {game:'lacuna', w:'santuário', ops:['palácio','campo']},
    {game:'texto', q:'O que Ezequiel viu no templo em visão?', ops:['Idolatria e abominações dentro da casa de Deus','Sacerdotes fiéis','O templo vazio'], ref:'Ez 8:6-16', tip:'Até adoração ao sol.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O sinal na testa', ref:'Ez 9', bg:'portas', cue:'luto', flags:{gente:EXIL.slice(0,3)},
   hot:[{n:'sinal',x:300,y:240,label:'Os que suspiram e gemem'}], beats:[
    {nar:'Passa pelo meio da cidade, pelo meio de Jerusalém, e marca com um sinal as testas dos homens que suspiram e que gemem por causa de todas as abominações que se cometem no meio dela.', ref:'Ez 9:4'},
    {game:'lacuna', w:'testas', ops:['casas','portas']},
    {game:'texto', q:'Quem recebeu o sinal na testa?', ops:['Os que gemiam pelas abominações','Os sacerdotes idólatras','Os soldados'], ref:'Ez 9:4', tip:'Deus conhece os seus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A glória se levanta', ref:'Ez 10–11', bg:'ceu', cue:'luto', flags:{gloria:true, gente:[{...EZE, x:200}]},
   hot:[{n:'gloriasai',x:300,y:240,label:'Até o monte das Oliveiras'}], beats:[
    {nar:'Então, saiu a glória do Senhor da entrada da casa e parou sobre os querubins. E a glória do Senhor se alçou desde o meio da cidade e se pôs sobre o monte que está ao oriente da cidade.', ref:'Ez 10:18; 11:23'},
    {game:'lacuna', w:'glória', ops:['nuvem','arca']},
    {who:'Ezequiel', t:'E lhes darei um mesmo coração, e um espírito novo porei dentro deles; e tirarei da sua carne o coração de pedra e lhes darei um coração de carne.', ref:'Ez 11:19'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['O Espírito leva Ezequiel a Jerusalém','Abominações no santuário','O sinal nas testas dos que gemem','A glória sai da entrada da casa','A glória para sobre o monte ao oriente','Um coração de carne no lugar do de pedra'], ref:'Ez 8–11', done:'Em visão, Ezequiel viu a idolatria dentro do templo, os fiéis marcados por Deus e a glória saindo do santuário. Mas Deus prometeu um coração novo aos exilados.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Tirarei da sua carne o coração de pedra e lhes darei um coração de carne', ref:'Ez 11:19'}
  ]}
 ],
 notes:{
  abominacoes:{tipo:'hist', t:'O buraco na parede', p:['Em 592 a.C., sentado em casa com os anciãos, Ezequiel foi levado em visão ao templo de Jerusalém (Ez 8:1-3). Viu uma imagem de ciúmes na entrada, setenta anciãos queimando incenso a figuras de animais, mulheres chorando por Tamuz e homens de costas para o templo adorando o sol (Ez 8:5-16).','Eles diziam: o Senhor não nos vê, o Senhor abandonou a terra (Ez 8:12). Por causa disso, Deus se afastaria do seu santuário (Ez 8:6).'], src:'Dt 4:15-19; 2Rs 21:3-7; Ez 8.'},
  sinal:{tipo:'teo', t:'Os que suspiram e gemem', p:['Antes do juízo, um homem vestido de linho passou pela cidade marcando a testa dos que gemiam pelas abominações (Ez 9:3-4). A marca era a letra hebraica "tav", que na escrita antiga tinha a forma de um X ou de uma cruz.','O juízo começaria pelo santuário (Ez 9:6), mas os marcados seriam poupados, como as casas com sangue na Páscoa (Êx 12:13). O Apocalipse fala dos servos de Deus selados na testa (Ap 7:3; 9:4).'], src:'Êx 12:13; Ez 9; 1Pe 4:17; Ap 7:3; 9:4.'},
  gloriasai:{tipo:'teo', t:'Até o monte das Oliveiras', p:['Passo a passo, a glória do Senhor deixou o templo: do lugar santíssimo para a entrada, depois para a porta oriental e, por fim, para o monte a leste da cidade, o monte das Oliveiras (Ez 9:3; 10:4,18-19; 11:22-23). Deus não abandonou de repente; saiu devagar.','No meio do juízo veio a promessa aos exilados: eu mesmo serei para eles um pequeno santuário; darei um coração novo e um espírito novo, tirando o coração de pedra (Ez 11:16-20). Séculos depois, Jesus subiu ao céu a partir do monte das Oliveiras (At 1:9-12).'], src:'Ez 10; 11:16-25; 43:1-5; Zc 14:4; At 1:9-12.'}
 },
 endTitle:'A glória sai', endText:'Enquanto Ezequiel estava sentado em casa com os anciãos de Judá, o Espírito o levou em visão até o templo de Jerusalém. Lá ele viu imagens de ídolos, setenta anciãos queimando incenso diante de figuras de animais, mulheres chorando por um deus pagão e homens de costas para o templo adorando o sol. Deus disse: veja as abominações que me afastam do meu santuário. Depois, um homem vestido de linho passou pela cidade marcando a testa dos que gemiam por causa dessas abominações, e eles foram poupados. Então a glória do Senhor saiu da entrada do templo, parou sobre os querubins e subiu até o monte a leste da cidade. Mas Deus prometeu aos exilados: darei a eles um coração novo e um espírito novo; tirarei o coração de pedra e darei um coração de carne.',
 events:[['Levado em visão a Jerusalém','Ez 8:3'],['As abominações no templo','Ez 8:6'],['O sinal nas testas','Ez 9:4'],['A glória sai da casa','Ez 10:18'],['Um coração de carne','Ez 11:19'],['Sobre o monte ao oriente','Ez 11:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Até que hajamos assinalado na testa os servos do nosso Deus.','Ap 7:3'],['Foi elevado às alturas, e uma nuvem o recebeu.','At 1:9'],['Se alguém está em Cristo, nova criatura é.','2Co 5:17']]},
 promessa:{t:'Deus dá um coração de carne no lugar do coração de pedra', ref:'Ez 11:19'},
 versiculo:{v:'Tirarei da sua carne o coração de pedra e lhes darei um coração de carne', ref:'Ez 11:19'},
 conversa:['O que Ezequiel viu no templo? (Ez 8:6)','Quem recebeu o sinal na testa? (Ez 9:4)','Para onde foi a glória do Senhor? (Ez 11:23)'],
 read:'Leiam Ezequiel 11:16-20 e 2 Coríntios 5:17. Perguntem: Deus já trocou o meu coração de pedra?',
 estudo:{
  leitura:'Êxodo 12:12-13; 40:34-35; Ezequiel 8–11; Atos 1:9-12; 2 Coríntios 5:17; Apocalipse 7:1-3',
  interpretar:[
   {q:'Por que a glória de Deus deixou o templo?',
    ops:['Por causa da idolatria praticada dentro dele','Por causa dos exércitos que cercavam a cidade','Por causa da idade e do estado do prédio'],
    com:'As grandes abominações... para que me afaste do meu santuário (Ez 8:6).', refs:'Ez 8:6; 10:18'},
   {q:'O que o sinal na testa mostra?',
    com:'Que Deus conhece e guarda os que sofrem pelo pecado ao seu redor, mesmo no meio do juízo (Ez 9:4-6).', refs:'Ez 9:3-6'},
   {q:'Que promessa os exilados receberam?',
    ops:['Um coração novo e um espírito novo','Um templo novo e um rei novo','Terras e casas na Babilônia'],
    com:'Um espírito novo porei dentro deles... e lhes darei um coração de carne (Ez 11:19).', refs:'Ez 11:16-20'}
  ],
  comparar:{t:'a glória que vai e volta', passagens:[
    {ref:'Ez 11:23', t:'A glória do Senhor se alçou... e se pôs sobre o monte ao oriente.'},
    {ref:'Ez 43:2', t:'E eis que a glória do Deus de Israel vinha do caminho do oriente.'},
    {ref:'Jo 1:14', t:'O Verbo se fez carne e habitou entre nós, e vimos a sua glória.'}],
   q:'O que essas passagens mostram?',
   com:'A glória que saiu do templo voltou, e se mostrou plenamente em Jesus.'},
  cristo:'A glória de Deus deixou o templo e parou sobre o monte das Oliveiras. Séculos depois, Jesus, a glória de Deus em carne (Jo 1:14), chorou sobre Jerusalém a partir desse monte e, depois da ressurreição, subiu ao céu dali (At 1:12). E ele cumpre a promessa de Ez 11:19: pelo Espírito, troca o coração de pedra por um coração de carne.',
  aplicar:['Peça a Deus que tire qualquer "ídolo escondido" do seu coração.','Agradeça pelo coração novo que Deus dá em Cristo.']
 }});

/* ===================== Ez 12–14 ===================== */
CAPS.push({...EXILIO, id:'ez-05', title:'Ezequiel 12–14: os falsos profetas e os ídolos no coração', ref:'Ez 12–14',
 scenes:[
  {place:'A bagagem do exílio', ref:'Ez 12', bg:'tendas', cue:'luto', flags:{gente:[{...EZE, x:200}]},
   hot:[{n:'bagagem',x:300,y:240,label:'Um buraco na parede'}], beats:[
    {nar:'Filho do homem, prepara a tua bagagem de cativo e parte de dia, à vista deles. À vista deles, faze uma abertura na parede e sai por ela. Porque eu te dei por maravilha à casa de Israel.', ref:'Ez 12:3,5-6'},
    {game:'lacuna', w:'bagagem', ops:['coroa','espada']},
    {game:'texto', q:'O que Ezequiel encenou com a bagagem?', ops:['A fuga e o exílio do rei e do povo de Jerusalém','Uma viagem de férias','Uma mudança para o Egito'], ref:'Ez 12:10-11', tip:'Um sinal para Zedequias.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Paz, não havendo paz', ref:'Ez 13', bg:'portas', cue:'luto', flags:{gente:[{id:'profeta',nm:'Falso profeta',r:'laD',x:200}]},
   hot:[{n:'reboco',x:300,y:240,label:'O muro caiado'}], beats:[
    {nar:'Ai dos profetas loucos, que seguem o seu próprio espírito e nada viram! Porque andam enganando o meu povo, dizendo: Paz, não havendo paz; e um edifica a parede, e outros a rebocam de cal não adubada.', ref:'Ez 13:3,10'},
    {game:'lacuna', w:'cal', ops:['ouro','sangue']},
    {game:'texto', q:'Com o que os falsos profetas são comparados?', ops:['Com quem reboca de cal um muro que vai cair','Com pedreiros fiéis','Com pastores'], ref:'Ez 13:10-11', tip:'Por fora bonito, por dentro fraco.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Noé, Daniel e Jó', ref:'Ez 14', bg:'tendas', cue:'luto', flags:{gente:[{...EZE, x:170},{id:'anciao',nm:'Ancião',k:'old',r:'laD',x:240}]},
   hot:[{n:'idolos2',x:300,y:240,label:'Ídolos levantados no coração'}], beats:[
    {nar:'Filho do homem, estes homens levantaram os seus ídolos no seu coração e o tropeço da sua maldade puseram diante da sua face. Convertei-vos e desviai-vos dos vossos ídolos.', ref:'Ez 14:3,6'},
    {game:'lacuna', w:'coração', ops:['quintal','templo']},
    {nar:'Ainda que estivessem no meio dela estes três homens, Noé, Daniel e Jó, eles, pela sua justiça, livrariam apenas a sua alma.', ref:'Ez 14:14'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Prepara a tua bagagem de cativo','Sai pela abertura na parede','Ai dos profetas que dizem paz','A parede rebocada de cal','Ídolos levantados no coração','Noé, Daniel e Jó livrariam só a si'], ref:'Ez 12–14', done:'Ezequiel encenou o exílio, denunciou os profetas que rebocavam um muro podre com mensagens de paz, e mostrou que o problema mais fundo eram os ídolos no coração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Convertei-vos e desviai-vos dos vossos ídolos', ref:'Ez 14:6'}
  ]}
 ],
 notes:{
  bagagem:{tipo:'hist', t:'Um buraco na parede', p:['Ezequiel arrumou uma trouxa de exilado, abriu um buraco na parede de casa e saiu ao anoitecer com o rosto coberto, para que os vizinhos vissem (Ez 12:3-7).','O sinal era para "o príncipe em Jerusalém": Zedequias fugiria de noite por uma abertura, seria capturado e levado à Babilônia, mas não a veria (Ez 12:10-13). Isso se cumpriu: ele foi cegado antes de chegar (2Rs 25:4-7).'], src:'2Rs 25:4-7; Jr 39:4-7; Ez 12.'},
  reboco:{tipo:'teo', t:'O muro caiado', p:['Os falsos profetas seguiam o próprio espírito e diziam "paz" quando não havia paz (Ez 13:3,10). Eram como quem pinta de cal um muro fraco: parece firme, mas cai na primeira tempestade (Ez 13:10-14).','Havia também profetisas que faziam amuletos e enganavam o povo por punhados de cevada (Ez 13:17-19). Jesus chamou os fariseus de sepulcros caiados (Mt 23:27).'], src:'Jr 6:14; 23:16-17; Ez 13; Mt 23:27; At 23:3.'},
  idolos2:{tipo:'teo', t:'Ídolos levantados no coração', p:['Alguns anciãos vieram consultar Ezequiel, mas tinham ídolos no coração (Ez 14:1-3). A idolatria não é só estátua; é tudo o que ocupa o lugar de Deus dentro de nós (Cl 3:5).','Noé, Daniel e Jó eram conhecidos pela justiça. Mesmo que estivessem na cidade, livrariam só a si mesmos (Ez 14:14,20). Ninguém pode ser salvo pela fé de outra pessoa.'], src:'Gn 6:9; Jó 1:1; Dn 6:22; Ez 14; Cl 3:5; 1Jo 5:21.'}
 },
 endTitle:'Ídolos no coração', endText:'Deus mandou Ezequiel arrumar uma bagagem de exilado, abrir um buraco na parede e sair por ele à noite, com o rosto coberto, diante de todos. Isso era um sinal: o rei de Jerusalém fugiria assim, seria preso e levado para a Babilônia, mas não a veria. Deus disse também: ai dos falsos profetas, que seguem o próprio espírito e não viram nada! Eles enganam o meu povo dizendo: paz, quando não há paz. São como quem pinta com cal um muro fraco; quando vier a tempestade, o muro cairá. Alguns anciãos vieram consultar Ezequiel, mas Deus disse: estes homens levantaram ídolos no coração; voltem-se e deixem os seus ídolos. Mesmo que Noé, Daniel e Jó estivessem na cidade, salvariam apenas a si mesmos.',
 events:[['A bagagem de cativo','Ez 12:3'],['A abertura na parede','Ez 12:5'],['Paz, não havendo paz','Ez 13:10'],['O muro de cal','Ez 13:11'],['Ídolos no coração','Ez 14:3'],['Noé, Daniel e Jó','Ez 14:14']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Sois semelhantes aos sepulcros caiados.','Mt 23:27'],['Filhinhos, guardai-vos dos ídolos.','1Jo 5:21'],['Mortificai... a avareza, que é idolatria.','Cl 3:5']]},
 promessa:{t:'Deus chama a deixar os ídolos e voltar para ele', ref:'Ez 14:6'},
 versiculo:{v:'Convertei-vos e desviai-vos dos vossos ídolos', ref:'Ez 14:6'},
 conversa:['O que a bagagem de Ezequiel representava? (Ez 12:11)','O que os falsos profetas diziam? (Ez 13:10)','Onde os anciãos tinham ídolos? (Ez 14:3)'],
 read:'Leiam Ezequiel 14:1-6 e 1 João 5:21. Perguntem: há algum ídolo levantado no meu coração?',
 estudo:{
  leitura:'2 Reis 25:4-7; Ezequiel 12–14; Mateus 23:25-28; Colossenses 3:5; 1 João 5:21',
  interpretar:[
   {q:'Para quem era o sinal da bagagem?',
    ops:['Para o rei Zedequias e o povo de Jerusalém','Para os mercadores que iam da Babilônia para o Egito','Para os exilados que queriam fugir da Babilônia'],
    com:'Esta sentença se refere ao príncipe em Jerusalém (Ez 12:10).', refs:'Ez 12:10-13'},
   {q:'Por que os falsos profetas eram perigosos?',
    com:'Porque davam falsa segurança, dizendo paz, como quem pinta de cal um muro prestes a cair (Ez 13:10-14).', refs:'Ez 13:1-16'},
   {q:'O que significa ter "ídolos no coração"?',
    ops:['Pôr outra coisa no lugar de Deus por dentro','Guardar pequenas imagens escondidas na roupa','Sonhar com os deuses de outros povos à noite'],
    com:'Estes homens levantaram os seus ídolos no seu coração (Ez 14:3).', refs:'Ez 14:1-8'}
  ],
  comparar:{t:'ídolos', passagens:[
    {ref:'Ez 14:3', t:'Levantaram os seus ídolos no seu coração.'},
    {ref:'Cl 3:5', t:'A avareza, que é idolatria.'},
    {ref:'1Jo 5:21', t:'Filhinhos, guardai-vos dos ídolos.'}],
   q:'O que essas passagens mostram?',
   com:'A idolatria começa no coração, e o povo de Deus precisa sempre vigiar contra ela.'},
  cristo:'Ezequiel denunciou os profetas que rebocavam um muro podre e os ídolos escondidos no coração. Jesus também denunciou a religião de fachada: sepulcros caiados (Mt 23:27). Mas ele faz o que nenhum profeta fez: purifica o coração por dentro. E, ao contrário de Noé, Daniel e Jó, que só livrariam a si, Jesus salva muitos pela sua justiça (Rm 5:19).',
  aplicar:['Peça a Deus que mostre um ídolo escondido no seu coração.','Desconfie de mensagens que só dizem "paz" sem chamar ao arrependimento.']
 }});

/* ===================== Ez 15–17 ===================== */
CAPS.push({...EXILIO, id:'ez-06', title:'Ezequiel 15–17: a videira, a esposa infiel e as águias', ref:'Ez 15–17',
 scenes:[
  {place:'A madeira da videira', ref:'Ez 15', bg:'campo', cue:'luto', flags:{gente:[{...EZE, x:200}]},
   hot:[{n:'videira2',x:300,y:240,label:'Serve para quê?'}], beats:[
    {nar:'Filho do homem, que mais é o pau da videira do que todo outro pau? Toma-se dele madeira para fazer alguma obra? Eis que é lançado no fogo para ser consumido.', ref:'Ez 15:2-4'},
    {game:'lacuna', w:'videira', ops:['oliveira','cedro']},
    {game:'texto', q:'Para que serve uma videira que não dá fruto?', ops:['Para nada, só para o fogo','Para fazer móveis','Para construir casas'], ref:'Ez 15:3-4', tip:'Sem fruto, não tem uso.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Vive no teu sangue', ref:'Ez 16', bg:'deserto', cue:'alianca', flags:{gente:[{id:'menina',nm:'Menina abandonada',k:'woman',r:'laE',s:.7,b:false,x:200}]},
   hot:[{n:'abandonada',x:300,y:240,label:'A menina no campo'}], beats:[
    {nar:'E, passando eu por junto de ti, vi-te sujar-te no teu sangue e disse-te: Ainda que estás no teu sangue, vive. Estendi sobre ti a aba do meu manto e cobri a tua nudez; e fiz concerto contigo, e tu ficaste sendo minha.', ref:'Ez 16:6,8'},
    {game:'lacuna', w:'vive', ops:['morre','foge']},
    {nar:'Contudo, eu me lembrarei do meu concerto contigo nos dias da tua mocidade e estabelecerei contigo um concerto eterno.', ref:'Ez 16:60'},
    {game:'texto', q:'O que Deus fez com a menina abandonada no campo?', ops:['Disse vive, cuidou dela e fez aliança','Deixou-a lá','Vendeu-a'], ref:'Ez 16:6-8', tip:'Uma história do amor de Deus por Jerusalém.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O ramo plantado no monte alto', ref:'Ez 17', bg:'ceu', cue:'sonho', flags:{gloria:true},
   hot:[{n:'aguias',x:300,y:240,label:'As duas águias e o cedro'}], beats:[
    {nar:'Assim diz o Senhor Jeová: Também eu tomarei do mais alto do cedro e o plantarei; do principal dos seus ramos cortarei o mais tenro e o plantarei sobre um monte alto e sublime. E produzirá ramos, e dará fruto, e se fará um cedro excelente; e habitarão debaixo dele todas as aves.', ref:'Ez 17:22-23'},
    {game:'lacuna', w:'cedro', ops:['espinho','cardo']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Que mais é o pau da videira?','Lançado no fogo','A menina abandonada no seu sangue','Vive! Fiz concerto contigo','Estabelecerei um concerto eterno','O ramo tenro plantado no monte alto'], ref:'Ez 15–17', done:'Jerusalém virou videira sem fruto e esposa infiel, apesar do amor de Deus que a salvou da morte. Mas Deus lembraria a sua aliança e plantaria um ramo tenro que se tornaria um cedro para todas as aves.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ainda que estás no teu sangue, vive', ref:'Ez 16:6'}
  ]}
 ],
 notes:{
  videira2:{tipo:'teo', t:'Serve para quê?', p:['Israel era chamado de videira de Deus (Sl 80:8; Is 5:1-7). Mas a madeira da videira não serve para fazer nada: nem cabo de ferramenta, nem estaca. O seu único valor está no fruto (Ez 15:2-3).','Sem fruto, ela só serve para o fogo; e já estava queimada nas pontas (Ez 15:4-7). Jesus usou a mesma imagem: quem não permanece em mim é lançado fora como a vara e queimado (Jo 15:6).'], src:'Sl 80:8-16; Is 5:1-7; Ez 15; Jo 15:1-6.'},
  abandonada:{tipo:'teo', t:'A menina no campo', p:['Ezequiel 16 conta a história de Jerusalém como uma alegoria: uma menina recém-nascida abandonada no campo, ainda no sangue do parto. Deus passou, disse "vive", cuidou dela, a vestiu, fez aliança e a tornou rainha (Ez 16:1-14).','Mas ela confiou na sua beleza e se prostituiu com os ídolos e as nações (Ez 16:15-34). O juízo viria, mas o capítulo termina com graça: eu me lembrarei da minha aliança e farei uma aliança eterna, e te perdoarei (Ez 16:60-63).'], src:'Os 2; Ez 16; Ef 2:1-5; 5:25-27.'},
  aguias:{tipo:'hist', t:'As duas águias e o cedro', p:['Em Ez 17, uma grande águia (Nabucodonosor) leva o topo do cedro (o rei Joaquim) para a Babilônia e planta uma videira baixa (Zedequias). A videira se volta para outra águia (o Egito), quebrando o juramento, e seria arrancada (Ez 17:1-21).','No fim, Deus mesmo tomaria um ramo tenro do alto do cedro e o plantaria num monte alto; ele cresceria e todas as aves morariam à sua sombra (Ez 17:22-24). É uma promessa do Messias da casa de Davi. Jesus usou a imagem do grão de mostarda que vira árvore onde as aves se aninham (Mt 13:31-32).'], src:'2Rs 24:10-20; Is 11:1; 53:2; Ez 17; Mt 13:31-32.'}
 },
 endTitle:'Vive!', endText:'Deus perguntou: a madeira da videira serve para quê? Ninguém faz nada com ela; sem fruto, só serve para o fogo. Assim será Jerusalém. Depois Deus contou a história de Jerusalém: no dia em que você nasceu, ninguém teve pena de você; foi jogada no campo. Eu passei e vi você se debatendo no seu sangue e disse: viva! Cuidei de você, a vesti, fiz uma aliança com você, e você se tornou minha. Mas você confiou na sua beleza e foi infiel. Mesmo assim, eu me lembrarei da minha aliança e farei com você uma aliança eterna. E Deus disse ainda: eu mesmo tomarei um ramo tenro do alto do cedro e o plantarei num monte alto; ele dará fruto e se tornará um cedro magnífico, e todas as aves morarão à sua sombra.',
 events:[['O pau da videira','Ez 15:2'],['Lançado ao fogo','Ez 15:4'],['A menina no seu sangue','Ez 16:6'],['Vive!','Ez 16:6'],['Um concerto eterno','Ez 16:60'],['O ramo tenro no monte alto','Ez 17:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Se alguém não estiver em mim, será lançado fora, como a vara, e secará.','Jo 15:6'],['Estando nós ainda mortos em nossas ofensas, nos vivificou juntamente com Cristo.','Ef 2:5'],['Faz-se árvore, de sorte que vêm as aves do céu e se aninham nos seus ramos.','Mt 13:32']]},
 promessa:{t:'Deus se lembrará da sua aliança eterna', ref:'Ez 16:60'},
 versiculo:{v:'Ainda que estás no teu sangue, vive', ref:'Ez 16:6'},
 conversa:['Para que serve a madeira da videira sem fruto? (Ez 15:4)','O que Deus disse à menina abandonada? (Ez 16:6)','O que aconteceria com o ramo tenro? (Ez 17:23)'],
 read:'Leiam Ezequiel 16:4-8 e Efésios 2:1-5. Perguntem: como Deus me disse "vive" quando eu estava perdido?',
 estudo:{
  leitura:'Isaías 5:1-7; Ezequiel 15–17; Oseias 2:14-20; João 15:1-8; Efésios 2:1-10; Mateus 13:31-32',
  interpretar:[
   {q:'O que a videira sem fruto ensina?',
    ops:['Que o povo de Deus sem fruto perde a utilidade','Que as videiras não crescem na terra de Judá','Que Deus prefere o fruto à própria árvore'],
    com:'Toma-se dele madeira para fazer alguma obra? Eis que é lançado no fogo (Ez 15:3-4).', refs:'Ez 15:1-8'},
   {q:'O que a história da menina abandonada mostra sobre Deus?',
    com:'Que ele salvou Jerusalém por pura graça, quando ela estava perdida, e fez com ela uma aliança de amor (Ez 16:4-14).', refs:'Ez 16:4-14'},
   {q:'O que o ramo tenro plantado no monte alto anuncia?',
    ops:['O Messias da casa de Davi, que se tornaria refúgio para todos','O rei da Babilônia, que plantaria jardins nos montes altos da terra de Israel','O novo templo, que seria feito de cedro, no monte mais alto do Líbano'],
    com:'E se fará um cedro excelente; e habitarão debaixo dele todas as aves (Ez 17:23).', refs:'Ez 17:22-24'}
  ],
  comparar:{t:'vive!', passagens:[
    {ref:'Ez 16:6', t:'Ainda que estás no teu sangue, vive.'},
    {ref:'Ez 37:5', t:'Farei entrar em vós o espírito, e vivereis.'},
    {ref:'Ef 2:5', t:'Estando nós ainda mortos em nossas ofensas, nos vivificou juntamente com Cristo.'}],
   q:'O que essas passagens mostram?',
   com:'Deus dá vida a quem está perdido e morto, por graça.'},
  cristo:'Deus encontrou Jerusalém abandonada e disse: vive! Em Cristo, ele faz o mesmo conosco: estando mortos nos pecados, nos deu vida (Ef 2:5). Jesus é o ramo tenro de Davi, que cresceu como raiz de terra seca (Is 53:2) e se tornou árvore onde as nações encontram abrigo (Mt 13:32). E ele é a videira verdadeira: quem permanece nele dá fruto (Jo 15:5).',
  aplicar:['Agradeça a Deus por ter dito "vive" sobre a sua vida.','Peça a Deus um fruto que você ainda não tem dado.']
 }});

/* ===================== Ez 18 ===================== */
CAPS.push({...EXILIO, id:'ez-07', title:'Ezequiel 18: a alma que pecar, essa morrerá', ref:'Ez 18',
 scenes:[
  {place:'As uvas verdes', ref:'Ez 18:1-4', bg:'tendas', cue:'luto', flags:{gente:EXIL.slice(0,3)},
   hot:[{n:'uvas',x:300,y:240,label:'Um ditado popular'}], beats:[
    {nar:'Que tendes vós, vós que dizeis este provérbio acerca da terra de Israel, dizendo: Os pais comeram uvas verdes, e os dentes dos filhos se embotaram? Eis que todas as almas são minhas; a alma que pecar, essa morrerá.', ref:'Ez 18:2,4'},
    {game:'lacuna', w:'uvas', ops:['pães','figos']},
    {game:'texto', q:'O que o ditado das uvas verdes dizia?', ops:['Que os filhos sofriam pelo pecado dos pais','Que as uvas eram ruins','Que os pais eram justos'], ref:'Ez 18:2', tip:'Uma desculpa para não se arrepender.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pai, filho e neto', ref:'Ez 18:5-20', bg:'portas', cue:'alianca', flags:{gente:[{id:'pai',nm:'Pai justo',k:'old',r:'laA',x:140},{id:'filho',nm:'Filho violento',r:'laD',x:200},{id:'neto',nm:'Neto justo',r:'laC',x:260}]},
   hot:[{n:'geracoes',x:300,y:240,label:'Cada um responde por si'}], beats:[
    {nar:'O filho não levará a maldade do pai, nem o pai levará a maldade do filho; a justiça do justo ficará sobre ele, e a impiedade do ímpio cairá sobre ele.', ref:'Ez 18:20'},
    {game:'lacuna', w:'justiça', ops:['riqueza','força']},
    {game:'texto', q:'O que Ezequiel ensina sobre a responsabilidade?', ops:['Cada um responde pelo próprio pecado','Os filhos pagam pelos pais','Ninguém é responsável'], ref:'Ez 18:20', tip:'Pai, filho e neto.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Convertei-vos e vivei', ref:'Ez 18:21-32', bg:'campina', cue:'alianca', flags:{gente:EXIL},
   hot:[{n:'convertei',x:300,y:240,label:'Não tenho prazer na morte'}], beats:[
    {who:'Ezequiel', t:'Desejaria eu, de qualquer maneira, a morte do ímpio? diz o Senhor Jeová; não desejo, antes, que se converta dos seus caminhos e viva?', ref:'Ez 18:23'},
    {game:'lacuna', w:'viva', ops:['caia','fuja']},
    {nar:'Lançai de vós todas as vossas transgressões e criai em vós um coração novo e um espírito novo; pois por que razão morreríeis, ó casa de Israel? Convertei-vos, pois, e vivei.', ref:'Ez 18:31-32'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Os pais comeram uvas verdes','Todas as almas são minhas','A alma que pecar, essa morrerá','O filho não levará a maldade do pai','Não desejo a morte do ímpio','Convertei-vos e vivei'], ref:'Ez 18', done:'Os exilados culpavam os pais. Deus responde: cada um responde por si, e o caminho está aberto para todos. Deus não tem prazer na morte de ninguém: convertei-vos e vivei.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Convertei-vos, pois, e vivei', ref:'Ez 18:32'}
  ]}
 ],
 notes:{
  uvas:{tipo:'hist', t:'Um ditado popular', p:['Os exilados repetiam um provérbio: os pais comeram uvas verdes, e os dentes dos filhos ficaram ásperos (Ez 18:2; Jr 31:29). Era uma forma de dizer: sofremos pelo pecado dos nossos pais, não pelo nosso.','Deus proíbe o ditado: todas as almas são minhas; a alma que pecar, essa morrerá (Ez 18:3-4). Ninguém podia usar o passado da família como desculpa para não se arrepender.'], src:'Êx 20:5; Dt 24:16; Jr 31:29-30; Ez 18:1-4.'},
  geracoes:{tipo:'teo', t:'Cada um responde por si', p:['Ezequiel apresenta três gerações: um pai justo, que vive; o seu filho violento, que morre pelos próprios pecados; e o neto, que vê o mal do pai e não o imita, e vive (Ez 18:5-18).','O filho não carrega a culpa do pai, nem o pai a do filho (Ez 18:20). A família influencia, mas não determina: cada pessoa responde diante de Deus.'], src:'Dt 24:16; 2Rs 14:6; Ez 18:5-20; Rm 14:12.'},
  convertei:{tipo:'teo', t:'Não tenho prazer na morte', p:['A boa notícia é que o caminho está aberto: se o ímpio se converter, os seus pecados não serão lembrados, e ele viverá (Ez 18:21-22). E o justo que abandona a justiça morre (Ez 18:24).','Deus pergunta: tenho eu prazer na morte do ímpio? Não! Quero que ele se converta e viva (Ez 18:23,32). O apelo final é emocionante: por que morreríeis, casa de Israel? Convertei-vos e vivei (Ez 18:31-32). Pedro diz que Deus não quer que ninguém pereça (2Pe 3:9).'], src:'Ez 18:21-32; 33:11; 1Tm 2:4; 2Pe 3:9.'}
 },
 endTitle:'Convertei-vos e vivei', endText:'Os exilados repetiam um ditado: os pais comeram uvas verdes, e os dentes dos filhos ficaram ásperos. Ou seja: sofremos por culpa dos nossos pais. Deus disse: vocês não vão mais repetir esse ditado. Todas as vidas são minhas, a do pai e a do filho; quem pecar é que morrerá. Se um homem é justo, viverá. Se o seu filho for violento, morrerá pelos próprios pecados. Se o neto vir os pecados do pai e não os imitar, viverá. O filho não paga pela culpa do pai, nem o pai pela do filho. E se o ímpio se arrepender, viverá, e nenhum dos seus pecados será lembrado. Será que eu tenho prazer na morte do ímpio? Não; quero que ele se converta e viva. Livrem-se dos seus pecados e criem um coração novo. Por que vocês morreriam? Convertam-se e vivam!',
 events:[['As uvas verdes','Ez 18:2'],['Todas as almas são minhas','Ez 18:4'],['O pai justo vive','Ez 18:9'],['O filho não leva a maldade do pai','Ez 18:20'],['Não desejo a morte do ímpio','Ez 18:23'],['Convertei-vos e vivei','Ez 18:32']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O Senhor... não querendo que alguns se percam, senão que todos venham a arrepender-se.','2Pe 3:9'],['Cada um de nós dará conta de si mesmo a Deus.','Rm 14:12'],['Arrependei-vos, e cada um de vós seja batizado em nome de Jesus Cristo.','At 2:38']]},
 promessa:{t:'Quem se converte vive', ref:'Ez 18:21'},
 versiculo:{v:'Convertei-vos, pois, e vivei', ref:'Ez 18:32'},
 conversa:['O que o ditado das uvas verdes dizia? (Ez 18:2)','Quem responde pelo pecado? (Ez 18:20)','O que Deus deseja para o ímpio? (Ez 18:23)'],
 read:'Leiam Ezequiel 18:20-23,30-32 e 2 Pedro 3:9. Perguntem: eu tenho culpado outros em vez de me arrepender?',
 estudo:{
  leitura:'Deuteronômio 24:16; Jeremias 31:29-30; Ezequiel 18; 33:10-20; Romanos 14:10-12; 2 Pedro 3:9',
  interpretar:[
   {q:'Por que Deus proibiu o ditado das uvas verdes?',
    ops:['Porque servia de desculpa para não se arrepender','Porque era um ditado dos babilônios, inimigos do povo','Porque Deus castiga mesmo os filhos no lugar dos pais'],
    com:'Não tereis mais ocasião de usar este provérbio em Israel... a alma que pecar, essa morrerá (Ez 18:3-4).', refs:'Ez 18:1-4'},
   {q:'O que as três gerações de Ez 18 ensinam?',
    com:'Que cada pessoa responde por si: um pai justo pode ter um filho mau, e o neto pode escolher o bem (Ez 18:5-20).', refs:'Ez 18:5-20'},
   {q:'Qual é o desejo de Deus em relação ao ímpio?',
    ops:['Que se converta e viva','Que sofra e pague tudo','Que fuja para longe do povo'],
    com:'Não desejo, antes, que se converta dos seus caminhos e viva? (Ez 18:23).', refs:'Ez 18:21-32'}
  ],
  comparar:{t:'Deus não quer a morte', passagens:[
    {ref:'Ez 18:32', t:'Não tenho prazer na morte do que morre... Convertei-vos, pois, e vivei.'},
    {ref:'1Tm 2:4', t:'Que quer que todos os homens se salvem.'},
    {ref:'2Pe 3:9', t:'Não querendo que alguns se percam, senão que todos venham a arrepender-se.'}],
   q:'O que essas passagens mostram?',
   com:'O desejo de Deus, do Antigo ao Novo Testamento, é a salvação dos pecadores.'},
  cristo:'Ezequiel diz que a alma que pecar morrerá, e que Deus não tem prazer nessa morte. Em Jesus, essas duas verdades se encontram: o Justo morreu pelos injustos (1Pe 3:18), levando a morte que merecíamos, para que quem se converte viva. O apelo "convertei-vos e vivei" ecoa na pregação de Pedro: arrependei-vos (At 2:38).',
  aplicar:['Pare de culpar o passado e assuma diante de Deus um pecado seu.','Ouça hoje o apelo de Deus: converta-se e viva.']
 }});

})();
