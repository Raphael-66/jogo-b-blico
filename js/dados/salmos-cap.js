/* Salmos por blocos, lote 1: Sl 1 – 21. */
window.CAPS = window.CAPS || [];
(function(){
const REINO = {era:'reino', eraName:'O reino: Samuel, Saul e Davi'};
const DAVI = {id:'davi', nm:'Davi', r:'laE'}, DAVIV = {id:'davi', nm:'Davi', k:'old', r:'laE'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:110},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:170},{id:'povo',nm:'Israelita',r:'laA',x:230},{id:'povo',nm:'Israelita',k:'old',r:'laD',x:290}];

/* ===================== Sl 1–2 ===================== */
CAPS.push({...REINO, id:'sl-01', title:'Salmos 1–2: os dois caminhos e o Rei ungido', ref:'Sl 1–2',
 scenes:[
  {place:'Bem-aventurado o varão', ref:'Sl 1:1-3', bg:'jordao', cue:'alianca', flags:{gente:[{id:'justo',nm:'O justo',r:'laC',x:200}]},
   hot:[{n:'arvore',x:300,y:240,label:'A árvore junto às águas'}], beats:[
    {nar:'Bem-aventurado o varão que não anda segundo o conselho dos ímpios, nem se detém no caminho dos pecadores, nem se assenta na roda dos escarnecedores.', ref:'Sl 1:1'},
    {nar:'Antes, tem o seu prazer na lei do Senhor, e na sua lei medita de dia e de noite. Pois será como a árvore plantada junto a ribeiros de águas, a qual dá o seu fruto na estação própria.', ref:'Sl 1:2-3'},
    {game:'lacuna', w:'árvore', ops:['palha','pedra']},
    {game:'texto', q:'Com o que o justo é comparado?', ops:['Com uma árvore plantada junto a ribeiros de águas','Com um leão forte','Com uma torre alta'], ref:'Sl 1:3', tip:'Raízes perto da água.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como a moinha', ref:'Sl 1:4-6', bg:'eira', cue:'campo', flags:{gente:[{id:'impio',nm:'O ímpio',r:'laD',x:200}]},
   hot:[{n:'moinha',x:300,y:240,label:'Dois caminhos'}], beats:[
    {nar:'Não são assim os ímpios; mas são como a moinha que o vento espalha. Porque o Senhor conhece o caminho dos justos; porém o caminho dos ímpios perecerá.', ref:'Sl 1:4,6'},
    {game:'lacuna', w:'caminho', ops:['tesouro','reino']},
    {game:'classificar', prompt:'É o caminho do justo ou do ímpio?', cats:['O justo','O ímpio'], ref:'Sl 1', done:'Só há dois caminhos: um que o Senhor conhece e outro que perece.', items:[
      {t:'Tem prazer na lei do Senhor', c:'O justo', ref:'Sl 1:2'},
      {t:'Medita de dia e de noite', c:'O justo', ref:'Sl 1:2'},
      {t:'Dá fruto na estação própria', c:'O justo', ref:'Sl 1:3'},
      {t:'É como a moinha que o vento espalha', c:'O ímpio', ref:'Sl 1:4'},
      {t:'Não subsiste no juízo', c:'O ímpio', ref:'Sl 1:5'},
      {t:'O seu caminho perecerá', c:'O ímpio', ref:'Sl 1:6'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Tu és meu Filho', ref:'Sl 2', bg:'palacio', cue:'alianca', flags:{gente:[{id:'rei',nm:'O Rei ungido',r:'laB',x:200,s:1.08}]},
   hot:[{n:'ungido',x:300,y:240,label:'O Ungido do Senhor'}], beats:[
    {nar:'Por que se amotinam as nações, e os povos imaginam coisas vãs? Os reis da terra se levantam contra o Senhor e contra o seu ungido. Aquele que habita nos céus se rirá.', ref:'Sl 2:1-2,4'},
    {who:'O Senhor', t:'Eu, porém, ungi o meu Rei sobre o meu santo monte Sião. Tu és meu Filho; eu hoje te gerei.', ref:'Sl 2:6-7'},
    {game:'lacuna', w:'Filho', ops:['servo','profeta']},
    {nar:'Beijai o Filho, para que se não ire. Bem-aventurados todos aqueles que nele confiam.', ref:'Sl 2:12'},
    {game:'ordem', prompt:'Ponha os versos na ordem do Salmo 2.', items:['Por que se amotinam as nações?','Contra o Senhor e contra o seu ungido','Aquele que habita nos céus se rirá','Ungi o meu Rei sobre Sião','Tu és meu Filho','Bem-aventurados os que nele confiam'], ref:'Sl 2', done:'O Saltério começa com dois portões: o caminho da Palavra e o Rei que Deus ungiu. Os dois terminam em "bem-aventurado".'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Porque o Senhor conhece o caminho dos justos; porém o caminho dos ímpios perecerá', ref:'Sl 1:6'}
  ]}
 ],
 notes:{
  arvore:{tipo:'teo', t:'A árvore junto às águas', p:['O Salmo 1 abre o livro com uma bênção: feliz quem não segue o conselho, o caminho e a roda dos maus, mas tem prazer na lei do Senhor (Sl 1:1-2). Os três verbos (andar, deter-se, assentar-se) mostram como o mal vai prendendo aos poucos.','Meditar de dia e de noite é como uma árvore que põe raízes no ribeiro: dá fruto no tempo certo e não murcha (Sl 1:3). Jeremias usa a mesma imagem (Jr 17:7-8).'], src:'Js 1:8; Sl 1:1-3; Jr 17:5-8.'},
  moinha:{tipo:'hist', t:'Dois caminhos', p:['Na eira, o trigo era jogado ao ar; o grão pesado caía, e a moinha (a palha leve) era levada pelo vento. Assim é o ímpio: sem peso, sem raiz, não fica de pé no juízo (Sl 1:4-5).','"O Senhor conhece o caminho dos justos" (Sl 1:6) não é só saber: é cuidar, guiar. Jesus termina o Sermão do Monte com dois caminhos e duas casas (Mt 7:13-27).'], src:'Sl 1:4-6; Mt 3:12; 7:13-14,24-27.'},
  ungido:{tipo:'teo', t:'O Ungido do Senhor', p:['O Salmo 2 era cantado na coroação dos reis de Davi. As nações se rebelam, mas Deus ri: ele mesmo pôs o seu Rei em Sião e o chama de Filho (Sl 2:1-7).','Os apóstolos leram este salmo como profecia de Jesus: os reis se juntaram contra o Ungido (At 4:25-28); "Tu és meu Filho" se cumpriu na ressurreição (At 13:33; Hb 1:5). "Ungido" em hebraico é Messias; em grego, Cristo.'], src:'Sl 2; Mt 3:17; At 4:25-28; 13:33; Hb 1:5; Ap 19:15.'}
 },
 endTitle:'Dois portões', endText:'O livro dos Salmos começa com dois salmos que são como portões de entrada. O Salmo 1 diz: feliz quem não segue o conselho dos maus, mas tem prazer na lei do Senhor e medita nela dia e noite; ele é como uma árvore plantada junto à água, que dá fruto no tempo certo. Os ímpios são como palha levada pelo vento. O Salmo 2 mostra as nações se revoltando contra Deus e o seu Ungido, e Deus rindo delas, porque ele mesmo pôs o seu Rei em Sião e disse: tu és meu Filho. Feliz quem confia nele.',
 events:[['Não anda no conselho dos ímpios','Sl 1:1'],['Prazer na lei do Senhor','Sl 1:2'],['Árvore junto às águas','Sl 1:3'],['Como a moinha','Sl 1:4'],['Ungi o meu Rei sobre Sião','Sl 2:6'],['Tu és meu Filho','Sl 2:7']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Este é o meu Filho amado, em quem me comprazo.','Mt 3:17'],['Os reis da terra se levantaram... contra o Senhor e contra o seu Ungido.','At 4:26'],['Estreita é a porta, e apertado, o caminho que leva à vida.','Mt 7:14']]},
 promessa:{t:'Bem-aventurados todos os que confiam no Filho', ref:'Sl 2:12'},
 versiculo:{v:'Porque o Senhor conhece o caminho dos justos; porém o caminho dos ímpios perecerá', ref:'Sl 1:6'},
 conversa:['Com o que o justo é comparado? (Sl 1:3)','Como são os ímpios? (Sl 1:4)','O que Deus disse ao seu Rei? (Sl 2:7)'],
 read:'Leiam o Salmo 1 e Mateus 7:24-27. Perguntem: em que caminho eu estou andando?',
 estudo:{
  leitura:'Josué 1:8; Salmos 1–2; Jeremias 17:5-8; Mateus 3:17; 7:13-27; Atos 4:24-30; 13:32-33; Hebreus 1:5',
  interpretar:[
   {q:'Por que o justo é como uma árvore?',
    ops:['Tem raízes na Palavra, dá fruto e não murcha','Nasce sozinho, cresce depressa e nunca é podado','Dá sombra aos reis, não aos pobres da terra'],
    com:'Será como a árvore plantada junto a ribeiros de águas... e as suas folhas não cairão (Sl 1:3).', refs:'Sl 1:2-3'},
   {q:'Quem é o "Ungido" e "Filho" do Salmo 2?',
    com:'Primeiro, o rei da casa de Davi; plenamente, Jesus, o Cristo, como os apóstolos ensinaram (At 4:25-28; 13:33).', refs:'Sl 2:2,7; At 4:25-28; 13:33'},
   {q:'Como os dois salmos terminam?',
    ops:['Com bênção para quem segue a Palavra e confia no Filho','Com uma lista dos reis que obedeceram a Deus em Israel','Com um pedido de vingança contra todos os povos da terra'],
    com:'Bem-aventurado o varão (Sl 1:1)... Bem-aventurados todos aqueles que nele confiam (Sl 2:12).', refs:'Sl 1:1; 2:12'}
  ],
  comparar:{t:'Tu és meu Filho', passagens:[
    {ref:'Sl 2:7', t:'Tu és meu Filho; eu hoje te gerei.'},
    {ref:'Mt 3:17', t:'Este é o meu Filho amado, em quem me comprazo.'},
    {ref:'At 13:33', t:'Deus a cumpriu... ressuscitando a Jesus... Tu és meu Filho.'}],
   q:'O que essas passagens mostram?',
   com:'A voz do Salmo 2 se ouviu no batismo de Jesus e se cumpriu na sua ressurreição.'},
  cristo:'O Salmo 1 descreve o homem perfeitamente justo, que tem prazer na lei de Deus dia e noite. Só Jesus viveu assim (Jo 8:29). O Salmo 2 apresenta o Rei ungido, o Filho, contra quem as nações se revoltam. Jesus é esse Filho: na cruz os poderosos se juntaram contra ele, mas Deus o ressuscitou e o pôs como Rei (At 4:27; 13:33). Feliz quem nele confia.',
  aplicar:['Escolha um versículo para "meditar de dia e de noite" esta semana.','Pergunte: há algum "conselho dos ímpios" que eu tenho seguido?']
 }});

/* ===================== Sl 3–7 ===================== */
CAPS.push({...REINO, id:'sl-02', title:'Salmos 3–7: salmos da fuga de Absalão', ref:'Sl 3–7',
 scenes:[
  {place:'Fugindo de Absalão', ref:'Sl 3', bg:'deserto', cue:'luto', flags:{gente:[{...DAVIV, x:200}]},
   hot:[{n:'absalao',x:300,y:240,label:'Quando fugia de seu filho'}], beats:[
    {nar:'Salmo de Davi, quando fugia de diante da face de Absalão, seu filho. Senhor, como se têm multiplicado os meus adversários!', ref:'Sl 3:1'},
    {who:'Davi', t:'Porém tu, Senhor, és um escudo para mim, a minha glória e o que exalta a minha cabeça.', ref:'Sl 3:3'},
    {game:'lacuna', w:'escudo', ops:['peso','muro']},
    {who:'Davi', t:'Eu me deitei e dormi; acordei, porque o Senhor me sustentou.', ref:'Sl 3:5'},
    {game:'texto', q:'Como Davi conseguiu dormir fugindo do filho?', ops:['Porque o Senhor era o seu escudo e o sustentava','Porque tinha muitos soldados','Porque não estava com medo de nada'], ref:'Sl 3:3-5', tip:'Dormir é um ato de confiança.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Em paz me deitarei', ref:'Sl 4–5', bg:'tendas', cue:'sonho', flags:{noite:true, gente:[{...DAVIV, x:200}]},
   hot:[{n:'manha',x:300,y:240,label:'Noite e manhã'}], beats:[
    {who:'Davi', t:'Em paz também me deitarei e dormirei, porque só tu, Senhor, me fazes habitar em segurança.', ref:'Sl 4:8'},
    {game:'lacuna', w:'paz', ops:['medo','pressa']},
    {who:'Davi', t:'Pela manhã ouvirás a minha voz, ó Senhor; pela manhã apresentarei a ti a minha oração e vigiarei.', ref:'Sl 5:3'},
    {game:'texto', q:'Quando Davi apresentava a sua oração em Salmo 5?', ops:['Pela manhã','Só no sábado','Só em perigo'], ref:'Sl 5:3', tip:'O dia começava com Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Faço nadar a minha cama', ref:'Sl 6–7', bg:'luto', cue:'luto', flags:{gente:[{...DAVIV, x:200, ex:'chora'}]},
   hot:[{n:'lagrimas',x:300,y:240,label:'O Senhor ouviu o meu choro'}], beats:[
    {who:'Davi', t:'Já estou cansado do meu gemido; toda noite faço nadar a minha cama; molho o meu leito com as minhas lágrimas.', ref:'Sl 6:6'},
    {who:'Davi', t:'O Senhor já ouviu a minha súplica; o Senhor aceitará a minha oração.', ref:'Sl 6:9'},
    {game:'lacuna', w:'súplica', ops:['espada','canção']},
    {game:'ordem', prompt:'Ponha em ordem a caminhada destes salmos.', items:['Como se multiplicaram os adversários!','Tu és o meu escudo','Eu me deitei e dormi','Em paz me deitarei','Pela manhã ouvirás a minha voz','O Senhor ouviu a minha súplica'], ref:'Sl 3–6', done:'Fugindo do próprio filho, Davi orou de noite e de manhã. As lágrimas não sumiram, mas ele sabia que Deus o ouvia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Em paz também me deitarei e dormirei, porque só tu, Senhor, me fazes habitar em segurança', ref:'Sl 4:8'}
  ]}
 ],
 notes:{
  absalao:{tipo:'hist', t:'Quando fugia de seu filho', p:['O título liga o Salmo 3 à revolta de Absalão: Davi saiu de Jerusalém chorando, descalço, subindo o monte das Oliveiras, enquanto Simei o amaldiçoava (2Sm 15:30; 16:5-8). Muitos diziam: não há salvação para ele em Deus (Sl 3:2).','No meio disso, Davi chama Deus de escudo e conta que dormiu e acordou sustentado (Sl 3:3-5). "Selá" (Sl 3:2,4,8) é provavelmente uma pausa musical para pensar.'], src:'2Sm 15:13-30; 16:5-14; Sl 3.'},
  manha:{tipo:'teo', t:'Noite e manhã', p:['O Salmo 4 é uma oração para a noite: há mais alegria no coração do que na colheita farta, e o sono vem em paz porque Deus guarda (Sl 4:7-8).','O Salmo 5 é uma oração da manhã: apresentar o pedido e ficar vigiando a resposta (Sl 5:3). Jesus também orava de madrugada (Mc 1:35).'], src:'Sl 4; 5; Mc 1:35; Fp 4:6-7.'},
  lagrimas:{tipo:'teo', t:'O Senhor ouviu o meu choro', p:['O Salmo 6 é o primeiro dos sete salmos penitenciais da igreja antiga. Davi está esgotado, chora a noite toda e pede: não me repreendas na tua ira (Sl 6:1-7).','De repente, a oração vira certeza: o Senhor ouviu a voz do meu choro (Sl 6:8-9). O Salmo 7 pede que Deus, o juiz justo, defenda o inocente caluniado (Sl 7:8-11).'], src:'Sl 6; 7; 2Co 7:10; Hb 5:7.'}
 },
 endTitle:'Escudo de noite e de manhã', endText:'Estes salmos nasceram num tempo terrível: Davi fugia de Jerusalém porque o próprio filho, Absalão, queria tomar o trono. Muitos diziam que Deus não o salvaria. Mas Davi orou: tu, Senhor, és o meu escudo; eu me deitei, dormi e acordei, porque o Senhor me sustentou. Em outro salmo, disse: em paz me deitarei e dormirei, porque só tu me fazes viver seguro. De manhã, apresentava a sua oração e esperava. Houve noites de muitas lágrimas, mas ele terminava com certeza: o Senhor ouviu a minha súplica.',
 events:[['Fugindo de Absalão','Sl 3:1'],['Tu és o meu escudo','Sl 3:3'],['Deitei, dormi e acordei','Sl 3:5'],['Em paz me deitarei','Sl 4:8'],['Pela manhã ouvirás','Sl 5:3'],['O Senhor ouviu a minha súplica','Sl 6:9']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['De madrugada, ainda escuro, levantou-se e saiu, e foi para um lugar deserto, e ali orava.','Mc 1:35'],['Não estejais inquietos por coisa alguma... e a paz de Deus guardará o vosso coração.','Fp 4:6-7'],['Ele estava na popa, dormindo sobre uma almofada.','Mc 4:38']]},
 promessa:{t:'Só o Senhor faz habitar em segurança', ref:'Sl 4:8'},
 versiculo:{v:'Em paz também me deitarei e dormirei, porque só tu, Senhor, me fazes habitar em segurança', ref:'Sl 4:8'},
 conversa:['De quem Davi fugia no Salmo 3?','Como Davi chamou Deus? (Sl 3:3)','Quando Davi apresentava a sua oração? (Sl 5:3)'],
 read:'Leiam o Salmo 4:8 antes de dormir e o Salmo 5:3 ao acordar. Perguntem: Deus é o meu escudo quando tenho medo?',
 estudo:{
  leitura:'2 Samuel 15:13-30; 16:5-14; Salmos 3–7; Marcos 1:35; 4:35-41; Filipenses 4:6-7',
  interpretar:[
   {q:'Em que situação Davi escreveu o Salmo 3?',
    ops:['Fugindo do próprio filho, Absalão','Lutando contra o gigante Golias','Cuidando das ovelhas em Belém'],
    com:'Salmo de Davi, quando fugia de diante da face de Absalão, seu filho (Sl 3:título).', refs:'Sl 3:1-2; 2Sm 15:13-14'},
   {q:'O que o sono tranquilo de Davi mostra?',
    com:'Confiança: mesmo cercado de inimigos, ele descansou porque Deus o sustentava (Sl 3:5; 4:8).', refs:'Sl 3:5-6; 4:8'},
   {q:'Como o Salmo 6 muda no fim?',
    ops:['Do choro para a certeza de que Deus ouviu','Da alegria para o medo de morrer cedo','Da confissão para um pedido de vingança'],
    com:'O Senhor já ouviu a minha súplica; o Senhor aceitará a minha oração (Sl 6:9).', refs:'Sl 6:6-10'}
  ],
  comparar:{t:'dormir em paz', passagens:[
    {ref:'Sl 3:5', t:'Eu me deitei e dormi; acordei, porque o Senhor me sustentou.'},
    {ref:'Sl 4:8', t:'Em paz também me deitarei e dormirei.'},
    {ref:'Mc 4:38', t:'Ele estava na popa, dormindo sobre uma almofada.'}],
   q:'O que essas passagens mostram?',
   com:'Davi dormiu na fuga, Jesus dormiu na tempestade: descanso nasce de confiança no Pai.'},
  cristo:'Davi fugiu de Jerusalém subindo o monte das Oliveiras, traído pelo filho e por um amigo (2Sm 15:30-31). Mil anos depois, Jesus, o Filho de Davi, subiu o mesmo monte, traído por Judas, e orou ao Pai (Lc 22:39-48). Ele conheceu as lágrimas e foi ouvido (Hb 5:7). Por isso podemos dormir em paz: ele é o nosso escudo.',
  aplicar:['Ore o Salmo 4:8 hoje antes de dormir.','Comece amanhã com uma oração curta, como no Salmo 5:3.']
 }});

/* ===================== Sl 8–10 ===================== */
CAPS.push({...REINO, id:'sl-03', title:'Salmos 8–10: que é o homem, para que dele te lembres?', ref:'Sl 8–10',
 scenes:[
  {place:'Quão admirável é o teu nome', ref:'Sl 8:1-2', bg:'campo', cue:'alianca', flags:{gente:[{...DAVI, x:170},{id:'crianca',nm:'Criança',r:'laC',s:.6,b:false,x:240}]},
   hot:[{n:'criancas',x:300,y:240,label:'Da boca das crianças'}], beats:[
    {who:'Davi', t:'Ó Senhor, Senhor nosso, quão admirável é o teu nome em toda a terra, pois puseste a tua glória sobre os céus!', ref:'Sl 8:1'},
    {game:'lacuna', w:'admirável', ops:['escondido','pequeno']},
    {who:'Davi', t:'Da boca das crianças e dos que mamam tu suscitaste força, por causa dos teus adversários.', ref:'Sl 8:2'},
    {game:'texto', q:'De quem Deus tira força, segundo o Salmo 8:2?', ops:['Das crianças e dos bebês','Dos reis','Dos soldados'], ref:'Sl 8:2', tip:'Jesus citou este verso no templo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A lua e as estrelas', ref:'Sl 8:3-9', bg:'ceu', cue:'sonho', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'homem2',x:300,y:240,label:'Pouco menor do que os anjos'}], beats:[
    {who:'Davi', t:'Quando vejo os teus céus, obra dos teus dedos, a lua e as estrelas que preparaste; que é o homem mortal para que te lembres dele?', ref:'Sl 8:3-4'},
    {game:'lacuna', w:'estrelas', ops:['montanhas','cidades']},
    {nar:'Contudo, pouco menor o fizeste do que os anjos e de glória e de honra o coroaste. Fazes com que ele tenha domínio sobre as obras das tuas mãos.', ref:'Sl 8:5-6'},
    {game:'texto', q:'O que Deus deu ao homem, segundo o Salmo 8?', ops:['Glória, honra e domínio sobre a criação','Nada, porque o homem é pequeno','Asas como os anjos'], ref:'Sl 8:5-6', tip:'Pequeno e, mesmo assim, coroado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Alto refúgio para o oprimido', ref:'Sl 9–10', bg:'portas', cue:'alianca', flags:{gente:[{id:'oprimido',nm:'Oprimido',k:'old',r:'laD',x:200,ex:'chora'}]},
   hot:[{n:'refugio',x:300,y:240,label:'Por que estás ao longe?'}], beats:[
    {nar:'O Senhor será também um alto refúgio para o oprimido; um alto refúgio em tempos de angústia. Em ti confiarão os que conhecem o teu nome.', ref:'Sl 9:9-10'},
    {game:'lacuna', w:'refúgio', ops:['juiz','castigo']},
    {nar:'Por que estás ao longe, Senhor? Por que te escondes nos tempos de angústia? Tu, Senhor, ouviste os desejos dos mansos.', ref:'Sl 10:1,17'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Quão admirável é o teu nome','Da boca das crianças','Quando vejo os teus céus','Que é o homem?','De glória e de honra o coroaste','Alto refúgio para o oprimido'], ref:'Sl 8–9', done:'Diante do céu enorme, o homem parece nada. Mas Deus se lembra dele, o coroa de honra e é refúgio do oprimido.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ó Senhor, Senhor nosso, quão admirável é o teu nome em toda a terra', ref:'Sl 8:1'}
  ]}
 ],
 notes:{
  criancas:{tipo:'teo', t:'Da boca das crianças', p:['O Salmo 8 começa e termina igual: quão admirável é o teu nome em toda a terra (Sl 8:1,9). Entre as duas frases, Deus usa o que é fraco, crianças e bebês, para calar os inimigos (Sl 8:2).','Quando as crianças gritaram "Hosana ao Filho de Davi" no templo, os chefes se indignaram, e Jesus citou este verso (Mt 21:15-16).'], src:'Sl 8:1-2,9; Mt 21:15-16; 1Co 1:27.'},
  homem2:{tipo:'teo', t:'Pouco menor do que os anjos', p:['Olhando o céu de noite, Davi se sente pequeno: que é o homem? (Sl 8:3-4). Mas Deus o fez pouco menor que os anjos, o coroou de glória e lhe deu domínio sobre ovelhas, bois, aves e peixes (Sl 8:5-8), como em Gênesis 1:26-28.','Hebreus 2:6-9 aplica o salmo a Jesus: ainda não vemos tudo sujeito ao homem, mas vemos Jesus, feito por pouco menor que os anjos, coroado de glória por ter sofrido a morte por todos.'], src:'Gn 1:26-28; Sl 8:3-8; Jó 7:17; Hb 2:6-9; 1Co 15:27.'},
  refugio:{tipo:'teo', t:'Por que estás ao longe?', p:['Os Salmos 9 e 10 formam, no hebraico, um só poema acróstico (cada parte começa com uma letra do alfabeto). O Salmo 9 louva Deus como refúgio do oprimido (Sl 9:9).','O Salmo 10 pergunta: por que estás longe? e descreve o ímpio que diz no coração "Deus se esqueceu" (Sl 10:1,11). Termina confiante: tu ouviste os desejos dos mansos e farás justiça ao órfão (Sl 10:17-18).'], src:'Sl 9; 10; 46:1; Lc 18:7-8.'}
 },
 endTitle:'Que é o homem?', endText:'Davi olhou o céu de noite e exclamou: ó Senhor, nosso Senhor, como o teu nome é admirável em toda a terra! Até da boca das crianças tu tiras força. Quando vejo o céu, obra dos teus dedos, a lua e as estrelas, pergunto: que é o homem, para que te lembres dele? Mesmo assim, tu o fizeste pouco menor que os anjos, o coroaste de glória e honra e lhe deste domínio sobre a criação. Os salmos seguintes dizem que o Senhor é refúgio para o oprimido; e, mesmo quando parece longe, ele ouve os desejos dos humildes.',
 events:[['Quão admirável é o teu nome','Sl 8:1'],['Da boca das crianças','Sl 8:2'],['A lua e as estrelas','Sl 8:3'],['Que é o homem?','Sl 8:4'],['Alto refúgio para o oprimido','Sl 9:9'],['Por que estás ao longe?','Sl 10:1']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Da boca dos meninos e das criancinhas de peito tiraste o perfeito louvor.','Mt 21:16'],['Vemos, porém, coroado de glória e de honra aquele Jesus.','Hb 2:9'],['Deus escolheu as coisas fracas deste mundo.','1Co 1:27']]},
 promessa:{t:'O Senhor é alto refúgio para o oprimido', ref:'Sl 9:9'},
 versiculo:{v:'Ó Senhor, Senhor nosso, quão admirável é o teu nome em toda a terra', ref:'Sl 8:1'},
 conversa:['Como o Salmo 8 começa e termina? (Sl 8:1,9)','O que Davi perguntou olhando o céu? (Sl 8:4)','O que o Senhor é para o oprimido? (Sl 9:9)'],
 read:'Leiam o Salmo 8 olhando o céu de noite, se puderem, e Hebreus 2:6-9. Perguntem: por que Deus se lembra de mim?',
 estudo:{
  leitura:'Gênesis 1:26-28; Salmos 8–10; Mateus 21:14-16; 1 Coríntios 1:26-29; Hebreus 2:5-9',
  interpretar:[
   {q:'O que Davi sentiu ao olhar o céu?',
    ops:['Admiração por Deus e espanto de Deus se lembrar do homem','Medo do escuro e saudade do tempo em que era apenas pastor em Belém','Orgulho por ser rei e senhor de tudo o que via ao seu redor'],
    com:'Quando vejo os teus céus... que é o homem mortal para que te lembres dele? (Sl 8:3-4).', refs:'Sl 8:3-4'},
   {q:'Como Hebreus aplica o Salmo 8 a Jesus?',
    com:'Jesus se fez homem, um pouco menor que os anjos, sofreu a morte e foi coroado de glória: nele o homem recupera o domínio perdido (Hb 2:6-9).', refs:'Sl 8:5-6; Hb 2:6-9'},
   {q:'O que o Salmo 10 mostra sobre a oração?',
    ops:['Que podemos perguntar "por quê?" e continuar confiando','Que perguntar "por quê?" a Deus é sempre um pecado','Que só devemos orar quando não temos nenhuma dúvida'],
    com:'Por que estás ao longe, Senhor?... Tu, Senhor, ouviste os desejos dos mansos (Sl 10:1,17).', refs:'Sl 10:1,17-18'}
  ],
  comparar:{t:'que é o homem?', passagens:[
    {ref:'Sl 8:4', t:'Que é o homem mortal para que te lembres dele?'},
    {ref:'Jó 7:17', t:'Que é o homem, para que tanto o estimes?'},
    {ref:'Hb 2:9', t:'Vemos, porém, coroado de glória e de honra aquele Jesus.'}],
   q:'O que essas passagens mostram?',
   com:'Davi se admira, Jó se cansa da pergunta, Hebreus responde com Jesus.'},
  cristo:'Davi perguntou: que é o homem, para que te lembres dele? A resposta mais completa é Jesus. Ele se fez homem, um pouco menor que os anjos, sofreu a morte por todos e foi coroado de glória e honra (Hb 2:9). No templo, as crianças o louvaram, e ele disse que era o louvor perfeito do Salmo 8 (Mt 21:16).',
  aplicar:['Olhe o céu esta noite e ore o Salmo 8.','Leve uma criança a louvar a Deus com você hoje.']
 }});

/* ===================== Sl 11–15 ===================== */
CAPS.push({...REINO, id:'sl-04', title:'Salmos 11–15: no Senhor confio; quem habitará no teu tabernáculo?', ref:'Sl 11–15',
 scenes:[
  {place:'No Senhor confio', ref:'Sl 11–12', bg:'campo', cue:'alianca', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'fundamentos',x:300,y:240,label:'Foge para o monte?'}], beats:[
    {who:'Davi', t:'No Senhor confio; como dizeis, pois, à minha alma: foge para a tua montanha como pássaro?', ref:'Sl 11:1'},
    {game:'lacuna', w:'confio', ops:['luto','fujo']},
    {nar:'As palavras do Senhor são palavras puras, como prata refinada em fornalha de barro, purificada sete vezes.', ref:'Sl 12:6'},
    {game:'texto', q:'Com o que o Salmo 12 compara as palavras do Senhor?', ops:['Com prata refinada sete vezes','Com vento','Com areia'], ref:'Sl 12:6', tip:'Sem nenhuma impureza.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Até quando?', ref:'Sl 13–14', bg:'luto', cue:'luto', flags:{gente:[{...DAVI, x:200, ex:'chora'}]},
   hot:[{n:'ateqd',x:300,y:240,label:'Quatro vezes "até quando"'}], beats:[
    {who:'Davi', t:'Até quando te esquecerás de mim, Senhor? Para sempre? Até quando esconderás de mim o teu rosto?', ref:'Sl 13:1'},
    {who:'Davi', t:'Mas eu confio na tua benignidade; na tua salvação o meu coração se alegrará.', ref:'Sl 13:5'},
    {game:'lacuna', w:'benignidade', ops:['espada','riqueza']},
    {nar:'Disse o néscio no seu coração: não há Deus.', ref:'Sl 14:1'},
    {game:'texto', q:'Como o Salmo 13 termina?', ops:['Com confiança e alegria na salvação','Com desespero','Com silêncio'], ref:'Sl 13:5-6', tip:'Começa perguntando "até quando".'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Quem habitará no teu tabernáculo?', ref:'Sl 15', bg:'tabernaculo', cue:'alianca', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'tabernaculo',x:300,y:240,label:'O retrato de quem se aproxima'}], beats:[
    {who:'Davi', t:'Senhor, quem habitará no teu tabernáculo? Quem morará no teu santo monte?', ref:'Sl 15:1'},
    {nar:'Aquele que anda em sinceridade, e pratica a justiça, e fala verazmente segundo o seu coração. Quem faz isto nunca será abalado.', ref:'Sl 15:2,5'},
    {game:'lacuna', w:'sinceridade', ops:['riqueza','pressa']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['No Senhor confio','Palavras puras como prata','Até quando te esquecerás de mim?','Mas eu confio na tua benignidade','Quem habitará no teu tabernáculo?','Quem faz isto nunca será abalado'], ref:'Sl 11–15', done:'Confiar no Senhor quando tudo treme, esperar quando ele parece longe e andar em sinceridade diante dele.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Mas eu confio na tua benignidade; na tua salvação o meu coração se alegrará', ref:'Sl 13:5'}
  ]}
 ],
 notes:{
  fundamentos:{tipo:'teo', t:'Foge para o monte?', p:['Conselheiros diziam a Davi: foge como pássaro, os ímpios já armaram o arco; se os fundamentos forem destruídos, que poderá fazer o justo? (Sl 11:1-3).','Davi responde: o Senhor está no seu santo templo, o seu trono está nos céus, e os seus olhos veem (Sl 11:4). O Salmo 12 contrasta as palavras falsas dos homens com as palavras puras de Deus (Sl 12:2,6).'], src:'Sl 11; 12; 2Sm 15:14; Pv 30:5.'},
  ateqd:{tipo:'teo', t:'Quatro vezes "até quando"', p:['O Salmo 13 tem só seis versículos, mas faz uma viagem: quatro vezes "até quando?" (Sl 13:1-2), depois um pedido (Sl 13:3-4) e por fim confiança e canto (Sl 13:5-6).','O Salmo 14 descreve o "néscio", que vive como se Deus não existisse (Sl 14:1). Paulo cita esse salmo para mostrar que todos pecaram (Rm 3:10-12).'], src:'Sl 13; 14; 53; Rm 3:10-12.'},
  tabernaculo:{tipo:'teo', t:'O retrato de quem se aproxima', p:['O Salmo 15 pergunta quem pode morar na presença de Deus e responde com uma lista: andar em sinceridade, praticar justiça, falar a verdade, não caluniar, cumprir a palavra mesmo com prejuízo, não explorar com juros nem aceitar suborno (Sl 15:2-5).','A lista mostra como deve viver quem se aproxima de Deus. Mas ninguém a cumpre sozinho com perfeição. Só Jesus a viveu inteira, e por ele temos acesso à presença de Deus (Hb 10:19-22).'], src:'Sl 15; 24:3-6; Is 33:14-16; Hb 10:19-22.'}
 },
 endTitle:'Confiar e andar em sinceridade', endText:'Quando diziam a Davi: foge como um pássaro para o monte!, ele respondia: no Senhor confio; o Senhor está no seu templo e vê tudo. As palavras dos homens podem ser falsas, mas as palavras do Senhor são puras como prata refinada sete vezes. Em dias difíceis, Davi perguntou: até quando te esquecerás de mim, Senhor? Mas terminou: eu confio na tua bondade, e o meu coração se alegrará na tua salvação. E perguntou também: quem pode morar na tua casa? Quem anda em sinceridade, pratica a justiça e fala a verdade de coração.',
 events:[['No Senhor confio','Sl 11:1'],['Palavras puras como prata','Sl 12:6'],['Até quando?','Sl 13:1'],['Confio na tua benignidade','Sl 13:5'],['Disse o néscio','Sl 14:1'],['Quem habitará no teu tabernáculo?','Sl 15:1']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não há um justo, nem um sequer.','Rm 3:10'],['Tendo ousadia para entrar no Santuário, pelo sangue de Jesus.','Hb 10:19'],['Seja, porém, o vosso falar: Sim, sim; Não, não.','Mt 5:37']]},
 promessa:{t:'Quem confia na benignidade de Deus se alegrará', ref:'Sl 13:5'},
 versiculo:{v:'Mas eu confio na tua benignidade; na tua salvação o meu coração se alegrará', ref:'Sl 13:5'},
 conversa:['O que diziam a Davi no Salmo 11:1?','Que pergunta Davi repetiu no Salmo 13?','Quem habita no tabernáculo de Deus? (Sl 15:2)'],
 read:'Leiam o Salmo 13 inteiro e Hebreus 10:19-22. Perguntem: como passo do "até quando" para o "eu confio"?',
 estudo:{
  leitura:'Salmos 11–15; 24:3-6; Isaías 33:14-16; Romanos 3:10-12; Hebreus 10:19-22',
  interpretar:[
   {q:'Por que Davi não fugiu como pássaro?',
    ops:['Porque confiava no Senhor, que está no seu templo e vê tudo','Porque tinha soldados suficientes para vencer todos os seus inimigos','Porque os montes estavam cercados e já não havia caminho aberto'],
    com:'No Senhor confio... O Senhor está no seu santo templo... os seus olhos contemplam (Sl 11:1,4).', refs:'Sl 11:1-4'},
   {q:'Que caminho o Salmo 13 percorre?',
    com:'Da queixa ("até quando?") ao pedido e à confiança alegre na benignidade de Deus (Sl 13:1-6).', refs:'Sl 13'},
   {q:'Quem pode morar na presença de Deus, segundo o Salmo 15?',
    ops:['Quem anda em sinceridade, pratica a justiça e fala a verdade','Quem nunca cometeu pecado, é rico e vem de uma família de levitas','Quem jejua duas vezes por semana e leva os maiores sacrifícios'],
    com:'Aquele que anda em sinceridade, e pratica a justiça, e fala verazmente (Sl 15:2).', refs:'Sl 15:1-5'}
  ],
  comparar:{t:'subir ao monte do Senhor', passagens:[
    {ref:'Sl 15:1-2', t:'Quem morará no teu santo monte? Aquele que anda em sinceridade.'},
    {ref:'Sl 24:3-4', t:'Quem subirá ao monte do Senhor? Aquele que é limpo de mãos e puro de coração.'},
    {ref:'Hb 10:19', t:'Tendo ousadia para entrar no Santuário, pelo sangue de Jesus.'}],
   q:'O que essas passagens mostram?',
   com:'O Antigo Testamento mostra o padrão; Jesus é quem o cumpre e abre o caminho.'},
  cristo:'O Salmo 15 descreve quem pode morar na presença de Deus: sincero, justo, verdadeiro em tudo. Só Jesus viveu assim sem falhar. E ele, o justo, nos leva para dentro: pelo seu sangue temos ousadia para entrar no Santuário (Hb 10:19). O "até quando?" do Salmo 13 também foi respondido nele: Deus não se esqueceu de nós.',
  aplicar:['Ore o Salmo 13 numa situação em que você se sente esquecido.','Escolha um item do Salmo 15 para praticar hoje (falar a verdade, cumprir a palavra).']
 }});

/* ===================== Sl 16–17 ===================== */
CAPS.push({...REINO, id:'sl-05', title:'Salmos 16–17: tu me farás ver a vereda da vida', ref:'Sl 16–17',
 scenes:[
  {place:'Tu és o meu Senhor', ref:'Sl 16:1-6', bg:'campina', cue:'alianca', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'heranca',x:300,y:240,label:'As linhas caíram em lugares deliciosos'}], beats:[
    {who:'Davi', t:'Guarda-me, ó Deus, porque em ti confio. A minha alma disse ao Senhor: tu és o meu Senhor; não tenho outro bem além de ti.', ref:'Sl 16:1-2'},
    {game:'lacuna', w:'bem', ops:['rei','medo']},
    {who:'Davi', t:'O Senhor é a porção da minha herança e o meu cálice. As linhas caem-me em lugares deliciosos; sim, coube-me uma formosa herança.', ref:'Sl 16:5-6'},
    {game:'texto', q:'Quem é a herança de Davi no Salmo 16?', ops:['O próprio Senhor','Um campo grande','O trono de Israel'], ref:'Sl 16:5', tip:'Como os levitas, cuja herança era Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não deixarás a minha alma no inferno', ref:'Sl 16:7-11', bg:'ceu', cue:'alianca', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'ressurreicao',x:300,y:240,label:'Pedro cita este salmo'}], beats:[
    {who:'Davi', t:'Tenho posto o Senhor continuamente diante de mim; por isso que ele está à minha mão direita, nunca vacilarei.', ref:'Sl 16:8'},
    {who:'Davi', t:'Pois não deixarás a minha alma no inferno, nem permitirás que o teu Santo veja corrupção. Far-me-ás ver a vereda da vida; na tua presença há abundância de alegrias.', ref:'Sl 16:10-11'},
    {game:'lacuna', w:'vida', ops:['guerra','noite']},
    {game:'texto', q:'Quem é o "Santo" que não veria corrupção?', ops:['Jesus, que ressuscitou, como Pedro explicou','O próprio Davi, que nunca morreu','Um anjo'], ref:'Sl 16:10; At 2:29-31', tip:'Davi morreu e foi sepultado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como à menina do olho', ref:'Sl 17', bg:'caverna', cue:'sonho', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'menina',x:300,y:240,label:'Debaixo das asas'}], beats:[
    {who:'Davi', t:'Guarda-me como à menina do olho, esconde-me debaixo da sombra das tuas asas.', ref:'Sl 17:8'},
    {game:'lacuna', w:'asas', ops:['pedras','águas']},
    {who:'Davi', t:'Quanto a mim, contemplarei a tua face na justiça; eu me satisfarei da tua semelhança quando acordar.', ref:'Sl 17:15'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Guarda-me, ó Deus','Não tenho outro bem além de ti','O Senhor é a minha herança','Tenho posto o Senhor diante de mim','Não deixarás a minha alma no inferno','Guarda-me como à menina do olho'], ref:'Sl 16–17', done:'Davi tinha Deus como o seu maior bem e esperava vê-lo face a face. Pedro mostrou que estes versos falam da ressurreição de Jesus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Far-me-ás ver a vereda da vida; na tua presença há abundância de alegrias', ref:'Sl 16:11'}
  ]}
 ],
 notes:{
  heranca:{tipo:'teo', t:'As linhas caíram em lugares deliciosos', p:['Na divisão de Canaã, as terras eram medidas com cordas ("linhas") e sorteadas (Js 14:1-2). Os levitas não receberam terra: o Senhor era a sua herança (Nm 18:20; Dt 10:9).','Davi diz o mesmo de si: o Senhor é a porção da minha herança e o meu cálice (Sl 16:5). Ter Deus é ter "uma formosa herança" (Sl 16:6). É a primeira frase do salmo: não tenho outro bem além de ti (Sl 16:2).'], src:'Nm 18:20; Dt 10:9; Js 14:1-2; Sl 16:1-6; 73:25-26.'},
  ressurreicao:{tipo:'teo', t:'Pedro cita este salmo', p:['No dia de Pentecostes, Pedro citou Salmo 16:8-11 e explicou: Davi morreu, foi sepultado, e o seu túmulo está entre nós; mas, sendo profeta, falou da ressurreição de Cristo, cuja carne não viu corrupção (At 2:25-31).','Paulo fez o mesmo em Antioquia (At 13:35-37). O salmo de confiança de Davi se tornou uma das grandes profecias da ressurreição.'], src:'Sl 16:8-11; At 2:24-32; 13:34-37.'},
  menina:{tipo:'teo', t:'Debaixo das asas', p:['"Menina do olho" é a pupila, a parte mais protegida do corpo (Dt 32:10; Zc 2:8). "Sombra das tuas asas" lembra uma ave protegendo os filhotes e talvez as asas dos querubins sobre a arca (Sl 17:8; Rt 2:12).','O salmo termina com esperança além desta vida: quando acordar, me satisfarei da tua semelhança (Sl 17:15).'], src:'Dt 32:10-11; Rt 2:12; Sl 17; 91:4; Mt 23:37; 1Jo 3:2.'}
 },
 endTitle:'A vereda da vida', endText:'Davi orou: guarda-me, ó Deus, porque em ti me refugio; tu és o meu Senhor, e não tenho bem nenhum fora de ti. O Senhor é a minha herança; a parte que me coube é maravilhosa. Ponho o Senhor sempre diante de mim; com ele ao meu lado, não serei abalado. Tu não deixarás a minha alma na morte, nem permitirás que o teu Santo veja corrupção; tu me mostrarás o caminho da vida, e na tua presença há plenitude de alegria. Pedro explicou que essas palavras falam da ressurreição de Jesus. E Davi pediu: guarda-me como a menina dos teus olhos, esconde-me à sombra das tuas asas.',
 events:[['Guarda-me, ó Deus','Sl 16:1'],['Não tenho outro bem','Sl 16:2'],['A minha herança','Sl 16:5'],['O Senhor diante de mim','Sl 16:8'],['A vereda da vida','Sl 16:11'],['A menina do olho','Sl 17:8']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não deixarás a minha alma no Hades, nem permitirás que o teu Santo veja a corrupção.','At 2:27'],['Ao qual Deus ressuscitou, soltas as ânsias da morte.','At 2:24'],['Seremos semelhantes a ele; porque assim como é o veremos.','1Jo 3:2']]},
 promessa:{t:'Na presença de Deus há abundância de alegrias', ref:'Sl 16:11'},
 versiculo:{v:'Far-me-ás ver a vereda da vida; na tua presença há abundância de alegrias', ref:'Sl 16:11'},
 conversa:['Quem era a herança de Davi? (Sl 16:5)','Quem é o Santo que não viu corrupção? (At 2:31)','Como Davi pediu para ser guardado? (Sl 17:8)'],
 read:'Leiam o Salmo 16:8-11 e Atos 2:24-32. Perguntem: Deus é o meu maior bem?',
 estudo:{
  leitura:'Números 18:20; Salmos 16–17; 73:25-26; Atos 2:22-36; 13:32-37; 1 João 3:1-3',
  interpretar:[
   {q:'O que significa "o Senhor é a porção da minha herança"?',
    ops:['Que Deus mesmo é o maior tesouro de Davi','Que Davi recebeu de herança as terras de Saul em Gibeá','Que Davi dava a Deus metade de tudo o que ganhava'],
    com:'O Senhor é a porção da minha herança e o meu cálice (Sl 16:5).', refs:'Sl 16:2,5-6; Nm 18:20'},
   {q:'Como Pedro usou o Salmo 16?',
    com:'Mostrou que Davi morreu e foi sepultado, então falava profeticamente da ressurreição de Jesus (At 2:29-31).', refs:'Sl 16:10; At 2:25-31'},
   {q:'Que esperança aparece no fim do Salmo 17?',
    ops:['Ver a face de Deus e ser satisfeito com a sua semelhança','Ver os inimigos vencidos e tomar para si todos os seus bens','Ver o templo pronto e morar nele junto com os sacerdotes'],
    com:'Eu me satisfarei da tua semelhança quando acordar (Sl 17:15).', refs:'Sl 17:15; 1Jo 3:2'}
  ],
  comparar:{t:'o Santo não viu corrupção', passagens:[
    {ref:'Sl 16:10', t:'Nem permitirás que o teu Santo veja corrupção.'},
    {ref:'At 2:31', t:'Falou da ressurreição de Cristo, que a sua alma não foi deixada no Hades.'},
    {ref:'At 13:37', t:'Aquele a quem Deus ressuscitou nenhuma corrupção viu.'}],
   q:'O que essas passagens mostram?',
   com:'Pedro e Paulo pregaram a ressurreição de Jesus a partir deste salmo.'},
  cristo:'Davi cantou: não deixarás a minha alma na morte, nem permitirás que o teu Santo veja corrupção. Davi morreu e o seu corpo se desfez, mas Jesus, o Santo de Deus, ressuscitou ao terceiro dia sem ver corrupção (At 2:31). Por isso ele nos mostra a vereda da vida, e na sua presença há plenitude de alegria para sempre.',
  aplicar:['Diga a Deus hoje: não tenho outro bem além de ti.','Coloque o Senhor "diante de você" pensando nele antes de cada tarefa importante.']
 }});

/* ===================== Sl 18 ===================== */
CAPS.push({...REINO, id:'sl-06', title:'Salmo 18: o Senhor é o meu rochedo', ref:'Sl 18',
 scenes:[
  {place:'Eu te amarei, ó Senhor', ref:'Sl 18:1-6', bg:'caverna', cue:'alianca', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'rochedo',x:300,y:240,label:'Livrado da mão de Saul'}], beats:[
    {who:'Davi', t:'Eu te amarei, ó Senhor, fortaleza minha. O Senhor é o meu rochedo, e o meu lugar forte, e o meu libertador.', ref:'Sl 18:1-2'},
    {game:'lacuna', w:'rochedo', ops:['rei','tesouro']},
    {who:'Davi', t:'Na angústia, invoquei ao Senhor e clamei ao meu Deus; desde o seu templo ouviu a minha voz.', ref:'Sl 18:6'},
    {game:'texto', q:'Quando Davi cantou o Salmo 18?', ops:['Quando Deus o livrou de todos os inimigos e de Saul','Quando pecou com Bate-Seba','Quando era criança'], ref:'Sl 18:título; 2Sm 22:1', tip:'O título conta.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Tirou-me de muitas águas', ref:'Sl 18:7-19', bg:'redemoinho', cue:'alianca', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'teofania',x:300,y:240,label:'Deus desce na tempestade'}], beats:[
    {nar:'Então, a terra se abalou e tremeu. Ele baixou os céus e desceu; voou sobre as asas do vento. Trovejou o Senhor nos céus.', ref:'Sl 18:7,9-10,13'},
    {who:'Davi', t:'Enviou desde o alto e me tomou; tirou-me das muitas águas. Trouxe-me para um lugar espaçoso; livrou-me, porque tinha prazer em mim.', ref:'Sl 18:16,19'},
    {game:'lacuna', w:'águas', ops:['casas','cavernas']},
    {game:'texto', q:'Por que Deus livrou Davi, segundo o Salmo 18:19?', ops:['Porque tinha prazer nele','Porque Davi pagou','Porque Davi era forte'], ref:'Sl 18:19', tip:'O amor de Deus vem antes.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Com o meu Deus salto uma muralha', ref:'Sl 18:20-50', bg:'portas', cue:'campo', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'muralha',x:300,y:240,label:'Pés de cerva'}], beats:[
    {who:'Davi', t:'Porque contigo entrei pelo meio de um esquadrão, com o meu Deus saltei uma muralha. O caminho de Deus é perfeito.', ref:'Sl 18:29-30'},
    {game:'lacuna', w:'muralha', ops:['ponte','escada']},
    {nar:'Grande livramento dá ao seu rei e usa de benignidade com o seu ungido, com Davi e com a sua semente para sempre.', ref:'Sl 18:50'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Eu te amarei, ó Senhor','O Senhor é o meu rochedo','Na angústia, invoquei','Ele baixou os céus e desceu','Tirou-me das muitas águas','Com o meu Deus saltei uma muralha'], ref:'Sl 18', done:'Davi olhou para trás e viu: em cada perigo, Deus foi o seu rochedo. E a promessa ia além dele, para a sua semente para sempre.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor é o meu rochedo, e o meu lugar forte, e o meu libertador', ref:'Sl 18:2'}
  ]}
 ],
 notes:{
  rochedo:{tipo:'hist', t:'Livrado da mão de Saul', p:['O título diz que Davi cantou este salmo "no dia em que o Senhor o livrou da mão de todos os seus inimigos e da mão de Saul". O mesmo cântico aparece em 2 Samuel 22, perto do fim da vida de Davi.','Davi usa nomes de lugares que conheceu fugindo: rochedo, lugar forte, escudo, alto refúgio (Sl 18:2). Ele se escondeu em rochas e fortalezas no deserto, mas sabia que o verdadeiro refúgio era Deus (1Sm 23:14,25).'], src:'1Sm 23:14,25-28; 2Sm 22; Sl 18:1-6.'},
  teofania:{tipo:'teo', t:'Deus desce na tempestade', p:['Davi descreve o livramento como uma aparição de Deus: terremoto, fumaça, fogo, trevas, querubins, raios e trovões, como no Sinai e no mar Vermelho (Sl 18:7-15; Êx 15; 19:16-18).','No meio disso, a frase mais terna: livrou-me, porque tinha prazer em mim (Sl 18:19). O Deus da tempestade é o Deus que ama.'], src:'Êx 15:8-10; 19:16-18; Sl 18:7-19; Mt 3:17.'},
  muralha:{tipo:'teo', t:'Pés de cerva', p:['Deus deu a Davi pés como de cervas, para ficar firme nas alturas, e mãos treinadas para a guerra (Sl 18:33-34). Com Deus, ele saltava muralhas (Sl 18:29).','O salmo termina olhando para frente: benignidade ao seu ungido, a Davi e à sua descendência para sempre (Sl 18:50). Paulo cita o verso 49 para mostrar que as nações louvariam a Deus por Cristo (Rm 15:9).'], src:'Sl 18:29-50; Hc 3:19; Rm 15:8-9.'}
 },
 endTitle:'O meu rochedo', endText:'Quando Deus livrou Davi de todos os inimigos e de Saul, Davi cantou: eu te amo, ó Senhor, minha força. O Senhor é a minha rocha, a minha fortaleza e o meu libertador. Na angústia, clamei a Deus, e do seu templo ele ouviu a minha voz. Então a terra tremeu, ele desceu dos céus nas asas do vento, me tirou das águas profundas e me levou para um lugar espaçoso, porque tinha prazer em mim. Com o meu Deus, salto muralhas. O caminho de Deus é perfeito, e ele mostra bondade ao seu ungido, a Davi e à sua descendência para sempre.',
 events:[['Eu te amarei, ó Senhor','Sl 18:1'],['O meu rochedo','Sl 18:2'],['Na angústia, invoquei','Sl 18:6'],['Ele baixou os céus','Sl 18:9'],['Tirou-me das muitas águas','Sl 18:16'],['Saltei uma muralha','Sl 18:29']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E a pedra era Cristo.','1Co 10:4'],['Por isso, eu te louvarei entre os gentios.','Rm 15:9'],['Se Deus é por nós, quem será contra nós?','Rm 8:31']]},
 promessa:{t:'O Senhor é rochedo e libertador dos que nele confiam', ref:'Sl 18:2'},
 versiculo:{v:'O Senhor é o meu rochedo, e o meu lugar forte, e o meu libertador', ref:'Sl 18:2'},
 conversa:['Quando Davi cantou o Salmo 18? (título)','Por que Deus livrou Davi? (Sl 18:19)','O que Davi fazia com o seu Deus? (Sl 18:29)'],
 read:'Leiam o Salmo 18:1-6,16-19 e 1 Coríntios 10:4. Perguntem: de quais "muitas águas" Deus já me tirou?',
 estudo:{
  leitura:'1 Samuel 23:14-28; 2 Samuel 22; Salmo 18; Habacuque 3:17-19; Romanos 15:8-9; 1 Coríntios 10:1-4',
  interpretar:[
   {q:'Por que Davi chama Deus de rochedo e lugar forte?',
    ops:['Porque viveu escondido em rochas e fortalezas e viu que Deus era o seu verdadeiro refúgio','Porque o templo foi construído sobre uma grande rocha, e Davi gostava de orar ali todos os dias','Porque Deus é duro e distante como uma pedra, e Davi nunca sabia se ele o tinha ouvido'],
    com:'O Senhor é o meu rochedo, e o meu lugar forte, e o meu libertador (Sl 18:2).', refs:'Sl 18:1-2; 1Sm 23:14'},
   {q:'O que Salmo 18:19 revela sobre o motivo de Deus?',
    com:'Que Deus livrou Davi porque tinha prazer nele: o amor de Deus é a raiz do livramento (Sl 18:19).', refs:'Sl 18:16-19'},
   {q:'Como o salmo termina?',
    ops:['Olhando para a descendência de Davi para sempre','Olhando para a queda final da casa de Davi','Lembrando o dia em que Davi venceu o gigante'],
    com:'Usa de benignidade com o seu ungido, com Davi e com a sua semente para sempre (Sl 18:50).', refs:'Sl 18:49-50; Rm 15:9'}
  ],
  comparar:{t:'a rocha', passagens:[
    {ref:'Sl 18:2', t:'O Senhor é o meu rochedo.'},
    {ref:'Mt 7:24', t:'Comparo-o ao homem prudente, que edificou a sua casa sobre a rocha.'},
    {ref:'1Co 10:4', t:'E a pedra era Cristo.'}],
   q:'O que essas passagens mostram?',
   com:'A rocha de Davi é a mesma rocha onde Jesus manda construir a vida: ele mesmo.'},
  cristo:'Davi chamou Deus de rochedo, e Paulo diz que a rocha que acompanhava Israel no deserto era Cristo (1Co 10:4). O salmo termina com a benignidade ao ungido de Deus e à descendência de Davi para sempre (Sl 18:50): essa descendência é Jesus. Nele, Deus nos tira das muitas águas e nos leva a um lugar espaçoso, porque tem prazer em nós.',
  aplicar:['Escreva os "nomes" de Deus do Salmo 18:2 e ore com cada um.','Lembre uma "muralha" que você venceu com Deus e agradeça.']
 }});

/* ===================== Sl 19–21 ===================== */
CAPS.push({...REINO, id:'sl-07', title:'Salmos 19–21: o rei se alegra na tua força', ref:'Sl 19–21',
 scenes:[
  {place:'Os céus manifestam a glória', ref:'Sl 19:1-6', bg:'ceu', cue:'sonho', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'ceus',x:300,y:240,label:'Um discurso sem palavras'}], beats:[
    {nar:'Os céus manifestam a glória de Deus e o firmamento anuncia a obra das suas mãos. Um dia faz declaração a outro dia, e uma noite mostra sabedoria a outra noite.', ref:'Sl 19:1-2'},
    {game:'lacuna', w:'glória', ops:['tristeza','fúria']},
    {game:'texto', q:'O que os céus fazem, segundo o Salmo 19?', ops:['Manifestam a glória de Deus','Escondem Deus','Mostram que não há Deus'], ref:'Sl 19:1', tip:'Sem palavras, falam a todos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A lei do Senhor é perfeita', ref:'Sl 19:7-14', bg:'santuario', cue:'alianca', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'lei',x:300,y:240,label:'Mais doce que o mel'}], beats:[
    {nar:'A lei do Senhor é perfeita e refrigera a alma; o testemunho do Senhor é fiel e dá sabedoria aos símplices. Mais desejáveis são do que o ouro, e mais doces do que o mel.', ref:'Sl 19:7,10'},
    {game:'lacuna', w:'mel', ops:['sal','vinho']},
    {who:'Davi', t:'Sejam agradáveis as palavras da minha boca e a meditação do meu coração perante a tua face, Senhor, rocha minha e libertador meu!', ref:'Sl 19:14'},
    {game:'texto', q:'Quais são os dois "livros" de Deus no Salmo 19?', ops:['A criação e a Palavra','O sol e a lua','A lei e os reis'], ref:'Sl 19:1,7', tip:'Os céus falam; a lei fala ainda mais claro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Uns confiam em carros', ref:'Sl 20–21', bg:'campo', cue:'campo', flags:{gente:[{id:'rei',nm:'O rei',r:'laB',x:170},...POVO.slice(1,3)]},
   hot:[{n:'carros',x:300,y:240,label:'Um salmo antes da batalha'}], beats:[
    {nar:'O Senhor te ouça no dia da angústia. Uns confiam em carros, e outros, em cavalos, mas nós faremos menção do nome do Senhor, nosso Deus.', ref:'Sl 20:1,7'},
    {game:'lacuna', w:'cavalos', ops:['amigos','palácios']},
    {nar:'O rei se alegra em tua força, Senhor; e na tua salvação, quão grandemente se regozija! Vida te pediu, e lha deste, longura de dias para sempre.', ref:'Sl 21:1,4'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Os céus manifestam a glória','Um dia faz declaração a outro','A lei do Senhor é perfeita','Mais doces do que o mel','Uns confiam em carros','O rei se alegra em tua força'], ref:'Sl 19–21', done:'Deus fala pela criação e pela Palavra; o povo confia no seu nome e o rei se alegra na sua força.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Os céus manifestam a glória de Deus e o firmamento anuncia a obra das suas mãos', ref:'Sl 19:1'}
  ]}
 ],
 notes:{
  ceus:{tipo:'teo', t:'Um discurso sem palavras', p:['O céu "fala" sem voz, dia após dia, e a sua mensagem chega aos confins da terra (Sl 19:1-4). O sol sai como um noivo e corre de uma ponta à outra do céu (Sl 19:4-6).','Paulo diz que, pela criação, os atributos invisíveis de Deus se veem claramente (Rm 1:20), e usa este salmo para falar do Evangelho chegando a toda a terra (Rm 10:18).'], src:'Sl 19:1-6; Rm 1:19-20; 10:18.'},
  lei:{tipo:'teo', t:'Mais doce que o mel', p:['Na segunda parte, Davi passa da criação para a Palavra, que é ainda mais clara. Seis nomes (lei, testemunho, preceitos, mandamento, temor, juízos) e seis efeitos: restaura a alma, dá sabedoria, alegra o coração, ilumina os olhos (Sl 19:7-9).','A Palavra também mostra os erros escondidos, e Davi pede perdão e proteção (Sl 19:12-13). Termina pedindo que as palavras e pensamentos agradem a Deus (Sl 19:14).'], src:'Sl 19:7-14; 119:103; Jo 17:17; 2Tm 3:16.'},
  carros:{tipo:'hist', t:'Um salmo antes da batalha', p:['O Salmo 20 era cantado pelo povo pelo rei antes da guerra: que o Senhor te responda, envie socorro do santuário e aceite as tuas ofertas (Sl 20:1-4). O Salmo 21 é a ação de graças depois da vitória (Sl 21:1-7).','Carros e cavalos eram as armas mais poderosas da época, e Israel quase não os tinha. O povo confiava no nome do Senhor (Sl 20:7; Dt 17:16).'], src:'Dt 17:16; 20:1; Sl 20; 21; Pv 21:31.'}
 },
 endTitle:'Dois livros e um nome', endText:'O Salmo 19 diz que Deus fala de duas maneiras. Os céus mostram a glória de Deus: sem palavras, o dia fala ao dia e a noite à noite, e o sol corre de um lado a outro do céu. E a Palavra de Deus fala ainda mais claro: a lei do Senhor é perfeita e restaura a alma; é mais preciosa que o ouro e mais doce que o mel. Davi pediu que as suas palavras e pensamentos agradassem a Deus. No Salmo 20, o povo ora pelo rei antes da batalha: uns confiam em carros, outros em cavalos, mas nós confiamos no nome do Senhor. No Salmo 21, o rei se alegra na força de Deus.',
 events:[['Os céus manifestam a glória','Sl 19:1'],['O sol como um noivo','Sl 19:5'],['A lei do Senhor é perfeita','Sl 19:7'],['Mais doces que o mel','Sl 19:10'],['Uns confiam em carros','Sl 20:7'],['O rei se alegra em tua força','Sl 21:1']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['As suas coisas invisíveis... se entendem e claramente se veem pelas coisas que estão criadas.','Rm 1:20'],['Santifica-os na verdade; a tua palavra é a verdade.','Jo 17:17'],['Toda Escritura divinamente inspirada é proveitosa.','2Tm 3:16']]},
 promessa:{t:'A lei do Senhor restaura a alma', ref:'Sl 19:7'},
 versiculo:{v:'Os céus manifestam a glória de Deus e o firmamento anuncia a obra das suas mãos', ref:'Sl 19:1'},
 conversa:['O que os céus manifestam? (Sl 19:1)','Com o que a Palavra é comparada? (Sl 19:10)','Em que o povo confiava? (Sl 20:7)'],
 read:'Leiam o Salmo 19 e Romanos 1:20. Perguntem: onde vejo Deus na criação hoje? E na Palavra?',
 estudo:{
  leitura:'Deuteronômio 17:16; Salmos 19–21; 119:97-105; João 17:17; Romanos 1:19-20; 10:17-18; 2 Timóteo 3:14-17',
  interpretar:[
   {q:'Como os céus "falam" se não têm voz?',
    ops:['Mostrando a glória e o poder de Deus a todos, dia e noite','Dando sinais que só os sábios e os astrólogos conseguem entender','Guiando os viajantes pelo deserto, de um poço para o outro'],
    com:'Sem linguagem, sem fala, ouvem-se as suas vozes em toda a extensão da terra (Sl 19:3-4).', refs:'Sl 19:1-4; Rm 1:20'},
   {q:'O que a Palavra faz que a criação não faz?',
    com:'Fala claramente: restaura a alma, dá sabedoria, alegra o coração e mostra os pecados escondidos (Sl 19:7-13).', refs:'Sl 19:7-13'},
   {q:'Qual é a confiança do povo no Salmo 20?',
    ops:['O nome do Senhor, e não carros e cavalos','Os cavalos do rei, e não os soldados a pé','A sabedoria do rei, e não a dos sacerdotes'],
    com:'Uns confiam em carros, e outros, em cavalos, mas nós faremos menção do nome do Senhor (Sl 20:7).', refs:'Sl 20:7-8'}
  ],
  comparar:{t:'a Palavra preciosa', passagens:[
    {ref:'Sl 19:10', t:'Mais desejáveis são do que o ouro... e mais doces do que o mel.'},
    {ref:'Sl 119:103', t:'Oh! Quão doces são as tuas palavras ao meu paladar!'},
    {ref:'Mt 4:4', t:'Nem só de pão viverá o homem, mas de toda palavra que sai da boca de Deus.'}],
   q:'O que essas passagens mostram?',
   com:'A Palavra de Deus é alimento e tesouro: Davi, o Salmo 119 e Jesus dizem o mesmo.'},
  cristo:'Os céus mostram a glória de Deus, e a Palavra a mostra mais claramente. Mas a glória de Deus apareceu de modo pleno em Jesus, a Palavra que se fez carne (Jo 1:14). Ele é o Rei que confiou no nome do Senhor e venceu, e a quem Deus deu vida para todo o sempre (Sl 21:4; Ap 1:18).',
  aplicar:['Olhe o céu hoje e louve a Deus com o Salmo 19:1.','Ore o Salmo 19:14 antes de falar com alguém difícil.']
 }});

})();
