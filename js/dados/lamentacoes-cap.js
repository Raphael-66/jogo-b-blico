/* Lamentações: Lm 1 – 5. */
window.CAPS = window.CAPS || [];
(function(){
const EXILIO = {era:'exilio', eraName:'O exílio na Babilônia'};
const SIAO = {id:'siao', nm:'Sião', k:'woman', r:'laE'};
const POETA = {id:'jeremias', nm:'O poeta', r:'laA'};
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judia',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',r:'laA',x:230},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:290}];

/* ===================== Lm 1 ===================== */
CAPS.push({...EXILIO, id:'lm-01', title:'Lamentações 1: como se assenta solitária a cidade', ref:'Lm 1',
 scenes:[
  {place:'A cidade viúva', ref:'Lm 1:1-7', bg:'portas', cue:'luto', flags:{noite:true, gente:[{...SIAO, x:200, ex:'chora'}]},
   hot:[{n:'viuva',x:300,y:240,label:'Um poema em ordem alfabética'}], beats:[
    {nar:'Como se assenta solitária aquela cidade, antes tão populosa! Tornou-se como viúva, a que era grande entre as nações! Continuamente chora de noite, e as suas lágrimas estão nas suas faces.', ref:'Lm 1:1-2'},
    {game:'lacuna', w:'viúva', ops:['rainha','noiva']},
    {game:'texto', q:'Com quem Jerusalém é comparada?', ops:['Com uma viúva solitária','Com uma rainha alegre','Com uma fortaleza'], ref:'Lm 1:1', tip:'A cidade antes cheia de gente.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não vos comove isto?', ref:'Lm 1:8-17', bg:'estrada', cue:'luto', flags:{gente:[{...SIAO, x:200, ex:'chora'},...POVO.slice(2,4)]},
   hot:[{n:'passantes',x:300,y:240,label:'Ninguém que console'}], beats:[
    {nar:'Não vos comove isso, a todos vós que passais pelo caminho? Atendei e vede se há dor igual à minha dor, que veio sobre mim.', ref:'Lm 1:12'},
    {game:'lacuna', w:'dor', ops:['festa','riqueza']},
    {nar:'Por estas coisas choro eu; os meus olhos se desfazem em águas; porque se afastou de mim o consolador que devia restaurar a minha alma.', ref:'Lm 1:16'},
    {game:'texto', q:'O que Sião pergunta aos que passam?', ops:['Se há dor igual à sua','Se querem comprar algo','Onde fica o Egito'], ref:'Lm 1:12', tip:'Ninguém a consolava.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Justo é o Senhor', ref:'Lm 1:18-22', bg:'luto', cue:'luto', flags:{gente:[{...SIAO, x:200}]},
   hot:[{n:'confissao',x:300,y:240,label:'Eu me rebelei'}], beats:[
    {nar:'Justo é o Senhor, pois me rebelei contra o seu mandamento. Olha, Senhor, porque estou angustiada.', ref:'Lm 1:18,20'},
    {game:'lacuna', w:'Justo', ops:['Cruel','Distante']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Como se assenta solitária a cidade!','Tornou-se como viúva','Chora de noite, sem consolador','Não vos comove isto, vós que passais?','Há dor igual à minha dor?','Justo é o Senhor; eu me rebelei'], ref:'Lm 1', done:'Lamentações abre com Jerusalém como viúva chorando de noite, sem consolo. No meio da dor, ela confessa: o Senhor é justo, eu me rebelei.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Atendei e vede se há dor igual à minha dor', ref:'Lm 1:12'}
  ]}
 ],
 notes:{
  viuva:{tipo:'hist', t:'Um poema em ordem alfabética', p:['Lamentações é um conjunto de cinco poemas de luto pela queda de Jerusalém em 586 a.C. A tradição o atribui a Jeremias, que tinha escrito lamentações (2Cr 35:25). Os judeus o leem no jejum do dia 9 de Av, lembrando a destruição do templo.','Os capítulos 1, 2 e 4 são acrósticos: cada verso começa com uma letra do alfabeto hebraico (22 letras). É como chorar "de A a Z", organizando a dor diante de Deus.'], src:'2Cr 35:25; Jr 9:1; Lm 1:1-7.'},
  passantes:{tipo:'teo', t:'Ninguém que console', p:['A frase "não há quem a console" se repete cinco vezes no capítulo 1 (Lm 1:2,9,16,17,21). Os aliados abandonaram Jerusalém, e os inimigos zombavam (Lm 1:2,7).','"Não vos comove isso, a todos vós que passais pelo caminho?" (Lm 1:12). A igreja sempre ouviu nesse verso também a voz de Cristo na cruz, diante dos que passavam e zombavam (Mt 27:39).'], src:'Lm 1:8-17; Is 53:3-4; Mt 27:39-44.'},
  confissao:{tipo:'teo', t:'Eu me rebelei', p:['A dor não leva Sião a culpar Deus: justo é o Senhor, porque eu me rebelei contra a sua palavra (Lm 1:18). A queda foi consequência do pecado, como Moisés e os profetas tinham avisado (Dt 28:15-68).','O capítulo termina com oração: olha, Senhor (Lm 1:20). Lamentar diante de Deus é uma forma de fé; o choro é levado a ele, não guardado longe dele.'], src:'Dt 28:15,49-52; Ne 9:33; Lm 1:18-22; Dn 9:7.'}
 },
 endTitle:'A cidade viúva', endText:'Como está sozinha a cidade que antes era cheia de gente! Ela, que era grande entre as nações, ficou como uma viúva; a princesa entre as províncias virou escrava. Ela chora a noite toda, e as lágrimas descem pelo seu rosto; entre todos os que a amavam, não há quem a console. Judá foi para o exílio, e os caminhos de Sião estão de luto. Jerusalém pergunta: vocês que passam pelo caminho, isso não os comove? Olhem e vejam se existe dor como a minha dor. Por isso eu choro, e os meus olhos se desfazem em lágrimas, porque está longe de mim quem poderia me consolar. Mas ela confessa: o Senhor é justo, porque eu me rebelei contra a sua palavra. Olha, Senhor, a minha angústia.',
 events:[['A cidade solitária','Lm 1:1'],['Como viúva','Lm 1:1'],['Chora de noite','Lm 1:2'],['Não vos comove isto?','Lm 1:12'],['Os olhos em águas','Lm 1:16'],['Justo é o Senhor','Lm 1:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Os que passavam blasfemavam dele, meneando a cabeça.','Mt 27:39'],['Bem-aventurados os que choram, porque eles serão consolados.','Mt 5:4'],['O Deus de toda consolação, que nos consola em toda a nossa tribulação.','2Co 1:3-4']]},
 promessa:{t:'Os que choram serão consolados', ref:'Mt 5:4'},
 versiculo:{v:'Atendei e vede se há dor igual à minha dor', ref:'Lm 1:12'},
 conversa:['Com quem Jerusalém é comparada? (Lm 1:1)','O que ela pergunta aos que passam? (Lm 1:12)','O que ela confessa? (Lm 1:18)'],
 read:'Leiam Lamentações 1:12-18 e Mateus 5:4. Perguntem: como posso levar a minha dor a Deus em vez de escondê-la?',
 estudo:{
  leitura:'Deuteronômio 28:47-52; 2 Crônicas 35:25; Lamentações 1; Mateus 5:4; 27:39-44; 2 Coríntios 1:3-5',
  interpretar:[
   {q:'Por que Lamentações foi escrito em forma de acróstico?',
    ops:['Para organizar e expressar a dor completa diante de Deus','Para que as crianças aprendessem as letras do alfabeto hebraico','Para esconder dos babilônios uma mensagem secreta do povo'],
    com:'Os capítulos 1, 2 e 4 seguem as 22 letras do alfabeto hebraico, como um luto "de A a Z".', refs:'Lm 1; 2; 4'},
   {q:'O que a repetição "não há quem a console" mostra?',
    com:'O abandono total de Jerusalém: aliados e amigos a deixaram, e só restava Deus (Lm 1:2,9,16,17,21).', refs:'Lm 1:2,9,16-17,21'},
   {q:'Como Sião explica a sua desgraça?',
    ops:['Reconhece que o Senhor é justo e que ela se rebelou','Diz que a culpa foi só dos reis e que ela era inocente','Diz que os deuses da Babilônia foram mais fortes que ela'],
    com:'Justo é o Senhor, pois me rebelei contra o seu mandamento (Lm 1:18).', refs:'Lm 1:18-22'}
  ],
  comparar:{t:'a dor sem igual', passagens:[
    {ref:'Lm 1:12', t:'Atendei e vede se há dor igual à minha dor.'},
    {ref:'Is 53:3', t:'Homem de dores e experimentado nos trabalhos.'},
    {ref:'Mt 27:46', t:'Deus meu, Deus meu, por que me desamparaste?'}],
   q:'O que essas passagens mostram?',
   com:'A dor de Jerusalém aponta para a dor maior de Cristo, que sofreu pelo pecado do seu povo.'},
  cristo:'Jerusalém chorou como viúva, sem consolador, e perguntou aos que passavam se havia dor como a sua. Na cruz, os que passavam zombavam de Jesus (Mt 27:39), e ele sofreu a dor maior: levar o pecado do povo e clamar: por que me desamparaste? Por isso ele é o Consolador que Jerusalém não encontrou (Mt 5:4; 2Co 1:3-4).',
  aplicar:['Escreva uma oração honesta a Deus sobre uma dor que você carrega.','Console alguém que está chorando "sem consolador".']
 }});

/* ===================== Lm 2 ===================== */
CAPS.push({...EXILIO, id:'lm-02', title:'Lamentações 2: o Senhor se tornou como inimigo', ref:'Lm 2',
 scenes:[
  {place:'A ira do Senhor', ref:'Lm 2:1-9', bg:'templo', cue:'luto', flags:{noite:true},
   hot:[{n:'ira',x:300,y:240,label:'O escabelo dos seus pés'}], beats:[
    {nar:'Como cobriu o Senhor de nuvens na sua ira a filha de Sião! Derribou do céu à terra a glória de Israel e não se lembrou do escabelo de seus pés no dia da sua ira. Tornou-se o Senhor como inimigo.', ref:'Lm 2:1,5'},
    {game:'lacuna', w:'inimigo', ops:['amigo','pastor']},
    {nar:'Rejeitou o Senhor o seu altar, detestou o seu santuário.', ref:'Lm 2:7'},
    {game:'texto', q:'Como o poeta descreve o Senhor no juízo?', ops:['Como um inimigo contra Jerusalém','Como alguém ausente','Como um aliado da Babilônia'], ref:'Lm 2:5', tip:'O juízo veio de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os meninos desfalecem', ref:'Lm 2:10-17', bg:'luto', cue:'luto', flags:{gente:[{...POETA, x:200, ex:'chora'}]},
   hot:[{n:'profetas2',x:300,y:240,label:'Visões vãs'}], beats:[
    {nar:'Já se consumiram os meus olhos com lágrimas, porque desfalecem os meninos e as crianças de peito pelas ruas da cidade. Os teus profetas viram para ti vaidade e loucura, e não manifestaram a tua maldade, para impedirem o teu cativeiro.', ref:'Lm 2:11,14'},
    {game:'lacuna', w:'profetas', ops:['soldados','reis']},
    {game:'texto', q:'Qual foi a culpa dos falsos profetas?', ops:['Não mostraram o pecado do povo para evitar o cativeiro','Profetizaram a verdade','Fugiram para o Egito'], ref:'Lm 2:14', tip:'Prometiam paz.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Derrama o teu coração', ref:'Lm 2:18-22', bg:'portas', cue:'alianca', flags:{noite:true, gente:[{...SIAO, x:200, ex:'chora'}]},
   hot:[{n:'derrama',x:300,y:240,label:'Levanta as tuas mãos'}], beats:[
    {nar:'Levanta-te, clama de noite no princípio das vigias; derrama o teu coração como águas diante da face do Senhor; levanta a ele as tuas mãos.', ref:'Lm 2:19'},
    {game:'lacuna', w:'coração', ops:['tesouro','vinho']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Cobriu o Senhor de nuvens a filha de Sião','Derribou do céu a glória de Israel','Tornou-se o Senhor como inimigo','Desfalecem os meninos nas ruas','Os profetas viram vaidade','Derrama o teu coração diante do Senhor'], ref:'Lm 2', done:'O segundo lamento reconhece que o juízo veio do próprio Senhor e denuncia os falsos profetas. Mas termina com um convite: clama de noite e derrama o coração diante de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Derrama o teu coração como águas diante da face do Senhor', ref:'Lm 2:19'}
  ]}
 ],
 notes:{
  ira:{tipo:'teo', t:'O escabelo dos seus pés', p:['O segundo poema descreve a destruição como obra direta de Deus: ele cobriu Sião de nuvens, derrubou a sua glória e não se lembrou do "escabelo dos seus pés", o templo e a arca (Lm 2:1; Sl 132:7).','"Tornou-se o Senhor como inimigo" (Lm 2:5). Não é que Deus tenha se tornado mau; é o justo juízo contra o pecado anunciado na aliança (Lv 26:17; Dt 28:63). O altar e o santuário foram rejeitados (Lm 2:7).'], src:'Lv 26:14-39; Dt 28:63; Sl 132:7; Lm 2:1-9.'},
  profetas2:{tipo:'hist', t:'Visões vãs', p:['A fome do cerco foi terrível: crianças desmaiavam nas ruas pedindo pão no colo das mães (Lm 2:11-12,19). O poeta chora até sentir as entranhas se revolverem (Lm 2:11).','Uma das causas: os profetas viram visões falsas e não denunciaram o pecado, que poderia ter evitado o exílio (Lm 2:14). Era o que Jeremias tinha dito: paz, paz, quando não há paz (Jr 6:14; 23:16-17).'], src:'Jr 6:14; 14:13-16; 23:16-17; Lm 2:10-17.'},
  derrama:{tipo:'teo', t:'Levanta as tuas mãos', p:['Diante de tanta dor, o poeta não manda calar, mas orar: levanta-te de noite, derrama o coração como água diante do Senhor, levanta as mãos a ele pela vida das crianças (Lm 2:18-19).','O Salmo 62:8 diz o mesmo: derramai perante ele o vosso coração; Deus é o nosso refúgio. A oração honesta, até de protesto, é feita diante de Deus (Lm 2:20-22).'], src:'1Sm 1:15; Sl 62:8; 142:2; Lm 2:18-22; Fp 4:6-7.'}
 },
 endTitle:'Derrama o teu coração', endText:'Como o Senhor cobriu de nuvens a filha de Sião na sua ira! Ele derrubou do céu à terra a glória de Israel e não se lembrou do apoio dos seus pés, o templo, no dia da sua ira. O Senhor agiu como um inimigo: destruiu os palácios e as fortalezas, rejeitou o seu altar e abandonou o seu santuário. Os meus olhos se gastam de tanto chorar, porque crianças e bebês desmaiam nas ruas da cidade. Os seus profetas tiveram visões falsas e não denunciaram o seu pecado para evitar o seu cativeiro. Levante-se e clame durante a noite; derrame o seu coração como água diante do Senhor; levante as mãos para ele pela vida dos seus filhos.',
 events:[['Coberta de nuvens','Lm 2:1'],['A glória derrubada','Lm 2:1'],['Como inimigo','Lm 2:5'],['Os meninos desfalecem','Lm 2:11'],['Os profetas viram vaidade','Lm 2:14'],['Derrama o teu coração','Lm 2:19']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Orai sem cessar.','1Ts 5:17'],['Lançando sobre ele toda a vossa ansiedade.','1Pe 5:7'],['O Espírito ajuda as nossas fraquezas... intercede por nós com gemidos inexprimíveis.','Rm 8:26']]},
 promessa:{t:'Deus recebe o coração derramado diante dele', ref:'Lm 2:19'},
 versiculo:{v:'Derrama o teu coração como águas diante da face do Senhor', ref:'Lm 2:19'},
 conversa:['De quem veio o juízo, segundo Lm 2:5?','Qual foi o erro dos profetas? (Lm 2:14)','O que o poeta manda fazer de noite? (Lm 2:19)'],
 read:'Leiam Lamentações 2:18-19 e Salmo 62:8. Perguntem: o que eu preciso derramar diante de Deus hoje?',
 estudo:{
  leitura:'Levítico 26:14-33; Salmo 62:5-8; Lamentações 2; Jeremias 23:16-22; Romanos 8:26-27; 1 Pedro 5:6-7',
  interpretar:[
   {q:'O que quer dizer "tornou-se o Senhor como inimigo"?',
    ops:['Que o juízo vinha do próprio Deus, como consequência do pecado','Que Deus tinha passado a odiar o seu povo e não o ouviria nunca mais','Que os babilônios agiam sozinhos, sem que Deus soubesse do que faziam'],
    com:'Tornou-se o Senhor como inimigo; devorou Israel (Lm 2:5).', refs:'Lm 2:1-9; Dt 28:63'},
   {q:'Por que os falsos profetas foram culpados?',
    com:'Porque não denunciaram o pecado do povo, que poderia ter evitado o cativeiro (Lm 2:14).', refs:'Lm 2:14; Jr 23:16-17'},
   {q:'Qual é a resposta certa diante de tanta dor?',
    ops:['Derramar o coração diante do Senhor em oração','Guardar silêncio e não falar com ninguém sobre o assunto','Esquecer o que aconteceu e procurar viver em outra terra'],
    com:'Derrama o teu coração como águas diante da face do Senhor (Lm 2:19).', refs:'Lm 2:18-19'}
  ],
  comparar:{t:'derramar o coração', passagens:[
    {ref:'1Sm 1:15', t:'Tenho derramado a minha alma perante o Senhor.'},
    {ref:'Sl 62:8', t:'Derramai perante ele o vosso coração.'},
    {ref:'Lm 2:19', t:'Derrama o teu coração como águas diante da face do Senhor.'}],
   q:'O que essas passagens mostram?',
   com:'Deus convida o seu povo a trazer a ele toda a dor, sem esconder nada.'},
  cristo:'Lamentações descreve o dia da ira do Senhor sobre Jerusalém. Na cruz, Jesus suportou o dia da ira no lugar do seu povo; ali Deus não poupou o seu próprio Filho (Rm 8:32). No Getsêmani, Jesus derramou o coração diante do Pai com grande clamor e lágrimas (Hb 5:7). Por isso podemos derramar o nosso diante de Deus, sabendo que ele ouve.',
  aplicar:['Separe um tempo esta noite para "derramar o coração" diante de Deus.','Ore pelas crianças que sofrem com fome e guerra no mundo.']
 }});

/* ===================== Lm 3 ===================== */
CAPS.push({...EXILIO, id:'lm-03', title:'Lamentações 3: as misericórdias do Senhor se renovam cada manhã', ref:'Lm 3',
 scenes:[
  {place:'Eu sou o homem que viu a aflição', ref:'Lm 3:1-20', bg:'luto', cue:'luto', flags:{noite:true, gente:[{...POETA, x:200, ex:'chora'}]},
   hot:[{n:'homem',x:300,y:240,label:'Absinto e fel'}], beats:[
    {nar:'Eu sou o homem que viu a aflição pela vara do seu furor. Ele me guiou e me fez andar em trevas e não na luz. A minha alma, lembrando-se disso, se abate dentro de mim.', ref:'Lm 3:1-2,20'},
    {game:'lacuna', w:'trevas', ops:['festas','jardins']},
    {game:'texto', q:'Como o poeta se sentia no começo de Lm 3?', ops:['Em trevas, abatido pela aflição','Alegre e cheio de força','Indiferente'], ref:'Lm 3:1-2,20', tip:'O fundo do poço.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Novas são cada manhã', ref:'Lm 3:21-33', bg:'campina', cue:'sonho', flags:{gloria:true, gente:[{...POETA, x:200}]},
   hot:[{n:'manha',x:300,y:240,label:'Grande é a tua fidelidade'}], beats:[
    {nar:'Disto me recordarei na minha mente; por isso, esperarei. As misericórdias do Senhor são a causa de não sermos consumidos, porque as suas misericórdias não têm fim; novas são cada manhã; grande é a tua fidelidade.', ref:'Lm 3:21-23'},
    {game:'lacuna', w:'manhã', ops:['noite','semana']},
    {nar:'A minha porção é o Senhor, diz a minha alma; portanto, esperarei nele. Bom é o Senhor para os que se atêm a ele, para a alma que o busca.', ref:'Lm 3:24-25'},
    {game:'texto', q:'Por que o povo não foi consumido?', ops:['Por causa das misericórdias do Senhor, que não têm fim','Por causa da força do exército','Por acaso'], ref:'Lm 3:22', tip:'Novas cada manhã.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Esquadrinhemos os nossos caminhos', ref:'Lm 3:34-66', bg:'caverna', cue:'alianca', flags:{gente:[{...POETA, x:200}]},
   hot:[{n:'cova',x:300,y:240,label:'Desde a cova mais profunda'}], beats:[
    {nar:'Esquadrinhemos os nossos caminhos, e experimentemo-los, e voltemos para o Senhor. Invoquei o teu nome, Senhor, desde a mais profunda cova. Tu te aproximaste no dia em que te invoquei; disseste: Não temas.', ref:'Lm 3:40,55,57'},
    {game:'lacuna', w:'cova', ops:['torre','casa']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Eu sou o homem que viu a aflição','Me fez andar em trevas','Disto me recordarei; por isso, esperarei','As misericórdias se renovam cada manhã','Esquadrinhemos os nossos caminhos','Invoquei-te da cova; disseste: não temas'], ref:'Lm 3', done:'No centro de Lamentações, no ponto mais escuro, brilha a esperança: as misericórdias de Deus não acabam, se renovam cada manhã. Do fundo da cova, o poeta clama, e Deus diz: não temas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'As suas misericórdias não têm fim; novas são cada manhã; grande é a tua fidelidade', ref:'Lm 3:22-23'}
  ]}
 ],
 notes:{
  homem:{tipo:'teo', t:'Absinto e fel', p:['O capítulo 3 é o centro do livro e o mais longo: um acróstico triplo, com três versos para cada letra (66 versos). Fala um "homem" que representa o povo e que sofreu na carne a vara de Deus (Lm 3:1).','Ele descreve trevas, cercos, correntes, ossos quebrados e oração que parece não passar (Lm 3:1-18). A alma está abatida ao lembrar da aflição, do absinto e do fel (Lm 3:19-20).'], src:'Jó 19:6-12; Sl 88; Lm 3:1-20; Jr 20:7-18.'},
  manha:{tipo:'teo', t:'Grande é a tua fidelidade', p:['De repente, a virada: "disto me recordarei e por isso terei esperança" (Lm 3:21). O que ele lembra é o caráter de Deus: as misericórdias (hesed, amor fiel da aliança) não acabam e se renovam cada manhã (Lm 3:22-23).','"A minha porção é o Senhor" (Lm 3:24): mesmo sem terra, templo ou rei, Deus continuava sendo a herança do povo. Deus não aflige por prazer (Lm 3:33). O hino "Grande é o Senhor, tua fidelidade" nasceu deste texto.'], src:'Êx 34:6-7; Nm 18:20; Sl 16:5; 73:26; Lm 3:21-33.'},
  cova:{tipo:'teo', t:'Desde a cova mais profunda', p:['Depois da esperança vem a resposta prática: examinemos os nossos caminhos e voltemos ao Senhor; levantemos o coração e as mãos a Deus nos céus (Lm 3:40-41).','O poeta lembra que clamou do fundo da cova, e Deus se aproximou e disse: não temas (Lm 3:55-57). Lembra a cisterna de Jeremias (Jr 38:6). Deus defende a causa do seu servo e redime a sua vida (Lm 3:58).'], src:'Sl 130:1-6; Jr 38:6-13; Lm 3:40-66; 2Co 13:5.'}
 },
 endTitle:'Novas cada manhã', endText:'Eu sou o homem que viu a aflição causada pela vara da ira de Deus. Ele me levou para a escuridão, não para a luz; cercou-me de amargura; mesmo quando clamo, parece fechar os ouvidos à minha oração. A minha alma se lembra disso e se abate dentro de mim. Mas há algo de que eu me lembro e que me dá esperança: o amor do Senhor é a razão de não sermos destruídos, porque as suas misericórdias não têm fim; elas se renovam a cada manhã; grande é a tua fidelidade! A minha porção é o Senhor, diz a minha alma; por isso esperarei nele. O Senhor é bom para os que esperam nele. Examinemos os nossos caminhos e voltemos para o Senhor. Do fundo da cova eu chamei pelo teu nome, e tu te aproximaste e disseste: não tenha medo.',
 events:[['O homem que viu a aflição','Lm 3:1'],['Andar em trevas','Lm 3:2'],['Disto me recordarei','Lm 3:21'],['Novas cada manhã','Lm 3:23'],['A minha porção é o Senhor','Lm 3:24'],['Da cova mais profunda','Lm 3:55']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Fiel é Deus, pelo qual fostes chamados para a comunhão de seu Filho.','1Co 1:9'],['Pelas entranhas da misericórdia do nosso Deus... nos visitou o Oriente do alto.','Lc 1:78'],['O homem interior, contudo, se renova de dia em dia.','2Co 4:16']]},
 promessa:{t:'As misericórdias do Senhor se renovam cada manhã', ref:'Lm 3:22-23'},
 versiculo:{v:'As suas misericórdias não têm fim; novas são cada manhã; grande é a tua fidelidade', ref:'Lm 3:22-23'},
 conversa:['Como o poeta se sentia no começo de Lm 3?','De que ele se lembrou para ter esperança? (Lm 3:21-23)','O que Deus disse quando ele clamou da cova? (Lm 3:57)'],
 read:'Leiam Lamentações 3:19-26 e 2 Coríntios 4:16-18. Perguntem: de que eu preciso me lembrar sobre Deus quando tudo parece escuro?',
 estudo:{
  leitura:'Êxodo 34:6-7; Salmo 73:21-26; 130; Lamentações 3; 2 Coríntios 4:7-18',
  interpretar:[
   {q:'O que muda no poeta em Lm 3:21?',
    ops:['Ele decide lembrar o caráter de Deus e passa a ter esperança','Ele recebe a notícia de que o cerco acabou e passa a cantar','Ele decide não pensar mais em Deus e se sente aliviado'],
    com:'Disto me recordarei na minha mente; por isso, esperarei (Lm 3:21).', refs:'Lm 3:19-24'},
   {q:'O que significa "a minha porção é o Senhor"?',
    com:'Que, mesmo tendo perdido tudo, Deus continuava sendo a sua herança e o seu tesouro (Lm 3:24; Sl 73:26).', refs:'Lm 3:24; Sl 16:5; 73:26'},
   {q:'Qual é a resposta prática em Lm 3:40?',
    ops:['Examinar os caminhos e voltar para o Senhor','Reconstruir os muros e se preparar para a guerra','Esperar sem fazer nada até o tempo passar'],
    com:'Esquadrinhemos os nossos caminhos... e voltemos para o Senhor (Lm 3:40).', refs:'Lm 3:39-42'}
  ],
  comparar:{t:'a misericórdia que não acaba', passagens:[
    {ref:'Êx 34:6', t:'Senhor, Deus misericordioso e piedoso, tardio em irar-se e grande em beneficência.'},
    {ref:'Lm 3:22-23', t:'As suas misericórdias não têm fim; novas são cada manhã.'},
    {ref:'Sl 136:1', t:'A sua benignidade é para sempre.'}],
   q:'O que essas passagens mostram?',
   com:'Em toda a Bíblia, a misericórdia fiel de Deus é a base da esperança do seu povo.'},
  cristo:'No meio de Lamentações, no ponto mais escuro, brilha: as misericórdias do Senhor não têm fim. Em Cristo vemos essa misericórdia em pessoa: Zacarias cantou que, pelas entranhas da misericórdia de Deus, nos visitou o Oriente do alto (Lc 1:78). Jesus desceu à "cova" da morte e ressuscitou, e por isso cada manhã há misericórdia nova para quem está nele.',
  aplicar:['Comece cada manhã desta semana lendo Lamentações 3:22-23.','Escreva três coisas que lembram você da fidelidade de Deus.']
 }});

/* ===================== Lm 4 ===================== */
CAPS.push({...EXILIO, id:'lm-04', title:'Lamentações 4: como se escureceu o ouro', ref:'Lm 4',
 scenes:[
  {place:'O ouro escurecido', ref:'Lm 4:1-10', bg:'portas', cue:'luto', flags:{gente:POVO},
   hot:[{n:'ouro',x:300,y:240,label:'Vasos de barro'}], beats:[
    {nar:'Como se escureceu o ouro! Como se mudou o ouro fino e bom! Os preciosos filhos de Sião, avaliados a puro ouro, como são agora reputados por vasos de barro, obra das mãos do oleiro!', ref:'Lm 4:1-2'},
    {game:'lacuna', w:'ouro', ops:['ferro','pão']},
    {nar:'Os que se alimentavam de iguarias desfalecem nas ruas; os que se criavam em carmesim abraçam monturos.', ref:'Lm 4:5'},
    {game:'texto', q:'Como os filhos de Sião eram vistos depois da queda?', ops:['Como vasos de barro, antes valiam ouro','Como reis','Como heróis'], ref:'Lm 4:2', tip:'A glória perdida.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pelos pecados dos profetas', ref:'Lm 4:11-16', bg:'templo', cue:'luto', flags:{gente:[{id:'sacerdote',nm:'Sacerdote',k:'old',r:'laB',x:170},{id:'profeta',nm:'Falso profeta',r:'laD',x:230}]},
   hot:[{n:'lideres',x:300,y:240,label:'Ninguém acreditava'}], beats:[
    {nar:'Não creram os reis da terra, nem todos os moradores do mundo, que entrasse o adversário pelas portas de Jerusalém. Foi por causa dos pecados dos seus profetas e das maldades dos seus sacerdotes.', ref:'Lm 4:12-13'},
    {game:'lacuna', w:'sacerdotes', ops:['soldados','pastores']},
    {game:'texto', q:'A quem o poeta culpa em Lm 4:13?', ops:['Aos profetas e sacerdotes','Aos estrangeiros','Às crianças'], ref:'Lm 4:13', tip:'Os líderes espirituais falharam.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O ungido do Senhor preso', ref:'Lm 4:17-22', bg:'deserto', cue:'luto', flags:{gente:[{id:'zedequias',nm:'Zedequias',r:'laB',x:200}]},
   hot:[{n:'ungido2',x:300,y:240,label:'O fôlego das nossas narinas'}], beats:[
    {nar:'O fôlego da nossa vida, o ungido do Senhor, foi preso nas suas covas; dele dizíamos: Debaixo da sua sombra viveremos entre as nações. O castigo da tua maldade está consumado, ó filha de Sião; ele nunca mais te levará para o cativeiro.', ref:'Lm 4:20,22'},
    {game:'lacuna', w:'ungido', ops:['exército','profeta']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Como se escureceu o ouro!','Os filhos de Sião como vasos de barro','O adversário entrou pelas portas','Pelos pecados dos profetas e sacerdotes','O ungido do Senhor foi preso','O castigo da tua maldade está consumado'], ref:'Lm 4', done:'O ouro escureceu, os líderes falharam e até o rei ungido foi preso. Mas o poema termina com uma palavra de esperança: o castigo de Sião chegou ao fim.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O castigo da tua maldade está consumado, ó filha de Sião', ref:'Lm 4:22'}
  ]}
 ],
 notes:{
  ouro:{tipo:'hist', t:'Vasos de barro', p:['O quarto poema compara o antes e o depois: os filhos de Sião valiam ouro e agora eram tratados como potes de barro (Lm 4:1-2). Os que comiam iguarias agora reviravam o lixo (Lm 4:5).','A fome do cerco foi tão terrível que até mães compassivas cozinharam os próprios filhos, cumprindo a maldição da aliança (Lm 4:10; Dt 28:53-57). O castigo pareceu maior que o de Sodoma, que caiu num instante (Lm 4:6).'], src:'Dt 28:53-57; 2Rs 25:3; Lm 4:1-10.'},
  lideres:{tipo:'teo', t:'Ninguém acreditava', p:['Ninguém achava que Jerusalém, a cidade de Deus, pudesse cair (Lm 4:12). Mas ela caiu pelos pecados dos profetas e sacerdotes, que derramaram sangue inocente (Lm 4:13).','Eles andavam como cegos, contaminados, e as pessoas gritavam para que se afastassem, como leprosos (Lm 4:14-15). Os líderes espirituais que deviam guiar o povo foram os primeiros responsáveis.'], src:'Jr 5:30-31; 23:11; Lm 4:11-16; Mt 23:13-36.'},
  ungido2:{tipo:'hist', t:'O fôlego das nossas narinas', p:['O povo esperou socorro do Egito, que não veio (Lm 4:17). O rei Zedequias, chamado "o ungido do Senhor" e "fôlego das nossas narinas", foi capturado na fuga (Lm 4:19-20; 2Rs 25:4-7).','Edom se alegrou com a queda, mas também beberia o cálice (Lm 4:21). E o poema termina com esperança: o castigo de Sião está completo, ele não a levará mais ao exílio (Lm 4:22).'], src:'2Rs 25:4-7; Sl 137:7; Is 40:2; Lm 4:17-22; Ob 1:10-15.'}
 },
 endTitle:'O castigo consumado', endText:'Como o ouro perdeu o brilho! Como o ouro puro mudou! Os filhos de Sião, que valiam ouro, agora são tratados como potes de barro, feitos por um oleiro. Os que comiam do melhor estão desmaiados nas ruas; os que vestiam púrpura reviram o lixo. Os reis da terra não acreditavam que um inimigo entraria pelas portas de Jerusalém. Mas isso aconteceu por causa dos pecados dos seus profetas e das maldades dos seus sacerdotes. O nosso fôlego, o ungido do Senhor, foi apanhado nas armadilhas deles; nós dizíamos que viveríamos à sua sombra entre as nações. Mas o seu castigo terminou, filha de Sião; ele não a levará mais para o exílio.',
 events:[['O ouro escurecido','Lm 4:1'],['Vasos de barro','Lm 4:2'],['O adversário entrou','Lm 4:12'],['Pelos pecados dos profetas','Lm 4:13'],['O ungido do Senhor preso','Lm 4:20'],['O castigo consumado','Lm 4:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Temos, porém, este tesouro em vasos de barro.','2Co 4:7'],['Está consumado.','Jo 19:30'],['Agora, nenhuma condenação há para os que estão em Cristo Jesus.','Rm 8:1']]},
 promessa:{t:'O castigo de Sião chegou ao fim', ref:'Lm 4:22'},
 versiculo:{v:'O castigo da tua maldade está consumado, ó filha de Sião', ref:'Lm 4:22'},
 conversa:['Com o que os filhos de Sião são comparados? (Lm 4:2)','Por culpa de quem a cidade caiu? (Lm 4:13)','Como termina o capítulo? (Lm 4:22)'],
 read:'Leiam Lamentações 4:20-22 e João 19:28-30. Perguntem: o que significa que o castigo foi "consumado"?',
 estudo:{
  leitura:'Deuteronômio 28:47-57; 2 Reis 25:1-7; Lamentações 4; Isaías 40:1-2; João 19:28-30; Romanos 8:1',
  interpretar:[
   {q:'O que a imagem do ouro escurecido representa?',
    ops:['A glória perdida do povo de Deus','O ouro do templo que ficou sujo','A riqueza dos babilônios vencedores'],
    com:'Como se escureceu o ouro!... os preciosos filhos de Sião... reputados por vasos de barro (Lm 4:1-2).', refs:'Lm 4:1-5'},
   {q:'Por que os profetas e sacerdotes são culpados?',
    com:'Porque, em vez de guiar o povo a Deus, pecaram e derramaram sangue inocente (Lm 4:13).', refs:'Lm 4:13-16'},
   {q:'Que esperança aparece no fim de Lm 4?',
    ops:['O castigo de Sião está consumado e não haverá mais exílio','O rei fugiu a tempo e voltará para reconstruir os muros da cidade','O povo de Edom virá em socorro e trará comida a Sião'],
    com:'O castigo da tua maldade está consumado, ó filha de Sião (Lm 4:22).', refs:'Lm 4:22; Is 40:2'}
  ],
  comparar:{t:'consumado', passagens:[
    {ref:'Is 40:2', t:'A sua iniquidade está expiada.'},
    {ref:'Lm 4:22', t:'O castigo da tua maldade está consumado.'},
    {ref:'Jo 19:30', t:'Está consumado.'}],
   q:'O que essas passagens mostram?',
   com:'O fim do castigo de Sião aponta para a obra completa de Cristo na cruz.'},
  cristo:'Lamentações chora o "ungido do Senhor" preso e termina dizendo: o castigo está consumado. Jesus, o verdadeiro Ungido, foi preso e levado à morte. Na cruz ele disse: está consumado (Jo 19:30). Por isso, para quem está nele, já não há condenação (Rm 8:1). E temos um tesouro em vasos de barro (2Co 4:7).',
  aplicar:['Agradeça a Jesus porque o castigo pelo seu pecado foi consumado na cruz.','Ore pelos líderes espirituais da sua igreja.']
 }});

/* ===================== Lm 5 ===================== */
CAPS.push({...EXILIO, id:'lm-05', title:'Lamentações 5: converte-nos, Senhor, a ti', ref:'Lm 5',
 scenes:[
  {place:'Lembra-te, Senhor', ref:'Lm 5:1-10', bg:'deserto', cue:'luto', flags:{gente:POVO},
   hot:[{n:'lembra',x:300,y:240,label:'Órfãos sem pai'}], beats:[
    {nar:'Lembra-te, Senhor, do que nos tem sucedido; considera e olha para o nosso opróbrio. Órfãos somos sem pai; nossas mães são como viúvas.', ref:'Lm 5:1,3'},
    {game:'lacuna', w:'Lembra-te', ops:['Esquece-te','Afasta-te']},
    {game:'texto', q:'O que o povo pede a Deus em Lm 5:1?', ops:['Que se lembre e olhe para a sua vergonha','Que os deixe em paz','Que destrua o mundo'], ref:'Lm 5:1', tip:'Uma oração coletiva.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ai de nós, porque pecamos', ref:'Lm 5:11-18', bg:'luto', cue:'luto', flags:{gente:POVO.slice(1,4)},
   hot:[{n:'coroa',x:300,y:240,label:'Caiu a coroa da nossa cabeça'}], beats:[
    {nar:'Cessou o gozo de nosso coração; converteu-se em lamentação a nossa dança. Caiu a coroa da nossa cabeça; ai de nós, porque pecamos!', ref:'Lm 5:15-16'},
    {game:'lacuna', w:'coroa', ops:['casa','espada']},
    {nar:'Pelo monte de Sião, que está assolado, andam as raposas.', ref:'Lm 5:18'},
    {game:'texto', q:'O que o povo confessa em Lm 5:16?', ops:['Ai de nós, porque pecamos','Que eram inocentes','Que Deus errou'], ref:'Lm 5:16', tip:'Confissão honesta.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Tu, Senhor, permaneces eternamente', ref:'Lm 5:19-22', bg:'ceu', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'trono2',x:300,y:240,label:'Renova os nossos dias'}], beats:[
    {nar:'Tu, Senhor, permaneces eternamente, e o teu trono, de geração em geração. Converte-nos, Senhor, a ti, e seremos convertidos; renova os nossos dias como dantes.', ref:'Lm 5:19,21'},
    {game:'lacuna', w:'Converte-nos', ops:['Esquece-nos','Deixa-nos']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Lembra-te, Senhor, do que nos sucedeu','Órfãos somos sem pai','Converteu-se em lamentação a nossa dança','Ai de nós, porque pecamos!','Tu, Senhor, permaneces eternamente','Converte-nos a ti e seremos convertidos'], ref:'Lm 5', done:'O último lamento é uma oração do povo: lembra-te, Senhor. Eles confessam o pecado, olham para o trono eterno de Deus e pedem: converte-nos a ti, renova os nossos dias.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Converte-nos, Senhor, a ti, e seremos convertidos; renova os nossos dias como dantes', ref:'Lm 5:21'}
  ]}
 ],
 notes:{
  lembra:{tipo:'hist', t:'Órfãos sem pai', p:['O quinto poema não é acróstico, mas tem 22 versos, o número das letras hebraicas. É uma oração do povo inteiro, falando em "nós" (Lm 5:1).','Descreve a vida depois da queda: a herança passou a estrangeiros, a água e a lenha eram pagas, os jovens moíam no moinho, os anciãos já não se sentavam nas portas (Lm 5:2-14). Eram como órfãos e viúvas (Lm 5:3).'], src:'Dt 28:31-33; Lm 5:1-14; Ne 9:36-37.'},
  coroa:{tipo:'teo', t:'Caiu a coroa da nossa cabeça', p:['A alegria acabou, a dança virou luto, caiu a coroa (Lm 5:15-16). Não havia mais rei em Jerusalém.','A confissão é clara: ai de nós, porque pecamos (Lm 5:16). E o monte Sião, onde estava o templo, virou lugar de raposas (Lm 5:18). Jesus usou a mesma imagem: as raposas têm covis, mas o Filho do Homem não tem onde reclinar a cabeça (Mt 8:20).'], src:'Sl 30:11; Lm 5:15-18; Mt 8:20.'},
  trono2:{tipo:'teo', t:'Renova os nossos dias', p:['Tudo caiu, menos uma coisa: tu, Senhor, permaneces para sempre, e o teu trono dura de geração em geração (Lm 5:19). O trono de Jerusalém caiu; o de Deus não.','Por isso o povo pede: converte-nos a ti, e seremos convertidos; renova os nossos dias (Lm 5:21). A volta depende da graça de Deus, que converte o coração. O livro termina com uma pergunta aberta (Lm 5:22), deixando a resposta para Deus.'], src:'Sl 80:3,7,19; 102:12; Lm 5:19-22; Jr 31:18; Hb 1:8.'}
 },
 endTitle:'Converte-nos a ti', endText:'Lembra-te, Senhor, do que nos aconteceu; olha e vê a nossa vergonha. A nossa herança passou para estrangeiros, e as nossas casas para outros. Somos órfãos sem pai, e as nossas mães são como viúvas. Temos que pagar pela água que bebemos e pela lenha que usamos. A alegria do nosso coração acabou, e a nossa dança virou luto. A coroa caiu da nossa cabeça; ai de nós, porque pecamos! Por isso o nosso coração está fraco, porque o monte Sião está deserto, e as raposas andam por ele. Mas tu, Senhor, reinas para sempre; o teu trono permanece de geração em geração. Faze-nos voltar para ti, Senhor, e voltaremos; renova os nossos dias como antigamente.',
 events:[['Lembra-te, Senhor','Lm 5:1'],['Órfãos sem pai','Lm 5:3'],['A dança em lamentação','Lm 5:15'],['Ai de nós, porque pecamos','Lm 5:16'],['O trono eterno','Lm 5:19'],['Converte-nos a ti','Lm 5:21']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O teu trono, ó Deus, é para todo o sempre.','Hb 1:8'],['Ninguém pode vir a mim, se o Pai, que me enviou, o não trouxer.','Jo 6:44'],['Não vos deixarei órfãos; voltarei para vós.','Jo 14:18']]},
 promessa:{t:'O trono do Senhor permanece para sempre', ref:'Lm 5:19'},
 versiculo:{v:'Converte-nos, Senhor, a ti, e seremos convertidos; renova os nossos dias como dantes', ref:'Lm 5:21'},
 conversa:['O que o povo pede em Lm 5:1?','O que eles confessam? (Lm 5:16)','O que permanece para sempre? (Lm 5:19)'],
 read:'Leiam Lamentações 5:15-22 e João 14:18. Perguntem: em que área eu preciso pedir que Deus me converta e renove?',
 estudo:{
  leitura:'Salmo 80; 102:12-17; Jeremias 31:18-20; Lamentações 5; João 6:44; 14:18; Hebreus 1:8-12',
  interpretar:[
   {q:'O que a oração de Lm 5 tem de diferente?',
    ops:['É uma oração do povo inteiro, em "nós"','É uma oração só dos sacerdotes, em "eu"','É uma oração feita por um rei, em segredo'],
    com:'Lembra-te, Senhor, do que nos tem sucedido (Lm 5:1).', refs:'Lm 5:1-18'},
   {q:'Qual é a única coisa que não caiu?',
    com:'O trono do Senhor, que permanece eternamente, de geração em geração (Lm 5:19).', refs:'Lm 5:19'},
   {q:'O que significa "converte-nos, e seremos convertidos"?',
    ops:['Que a volta a Deus depende da graça dele, que muda o coração','Que Deus se converte ao povo depois que o povo muda sozinho de vida','Que o povo prometia voltar só se Deus voltasse antes a encher o templo'],
    com:'Converte-nos, Senhor, a ti, e seremos convertidos (Lm 5:21).', refs:'Lm 5:21; Jr 31:18'}
  ],
  comparar:{t:'faze-nos voltar', passagens:[
    {ref:'Sl 80:3', t:'Faze-nos voltar, ó Deus, e faze resplandecer o teu rosto.'},
    {ref:'Lm 5:21', t:'Converte-nos, Senhor, a ti, e seremos convertidos.'},
    {ref:'Jo 6:44', t:'Ninguém pode vir a mim, se o Pai, que me enviou, o não trouxer.'}],
   q:'O que essas passagens mostram?',
   com:'Voltar para Deus é sempre obra da graça dele em nós.'},
  cristo:'Lamentações termina com órfãos sem pai, a coroa caída e o monte de Sião cheio de raposas, mas com o trono de Deus firme para sempre. Jesus disse: não vos deixarei órfãos (Jo 14:18). Ele, que não tinha onde reclinar a cabeça enquanto as raposas tinham covis (Mt 8:20), é o Rei cujo trono é eterno (Hb 1:8). E é ele quem nos traz de volta ao Pai.',
  aplicar:['Ore com Lamentações 5:21 por você e pela sua família.','Lembre-se nesta semana: tudo pode cair, mas o trono de Deus permanece.']
 }});

})();
