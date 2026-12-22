/* Salmos por blocos, lote 4: Sl 69 – 84. */
window.CAPS = window.CAPS || [];
(function(){
const REINO = {era:'reino', eraName:'O reino: Samuel, Saul e Davi'}, SALOMAO = {era:'salomao', eraName:'Salomão: sabedoria e templo'}, REIS = {era:'reis', eraName:'O reino dividido: Israel e Judá'}, EXILIO = {era:'exilio', eraName:'O exílio na Babilônia'};
const DAVI = {id:'davi', nm:'Davi', r:'laE'}, DAVIV = {id:'davi', nm:'Davi', k:'old', r:'laE'}, ASAFE = {id:'asafe', nm:'Asafe', r:'laC'}, CORA = {id:'cora', nm:'Filho de Corá', r:'laA'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:110},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:170},{id:'povo',nm:'Israelita',r:'laA',x:230},{id:'povo',nm:'Israelita',k:'old',r:'laD',x:290}];

/* ===================== Sl 69–71 ===================== */
CAPS.push({...REINO, id:'sl-22', title:'Salmos 69–71: não me desampares na velhice', ref:'Sl 69–71',
 scenes:[
  {place:'As águas entraram até à alma', ref:'Sl 69:1-12', bg:'jordao', cue:'luto', flags:{gente:[{...DAVI, x:200, ex:'chora'}]},
   hot:[{n:'zelo',x:300,y:240,label:'O zelo da tua casa'}], beats:[
    {who:'Davi', t:'Livra-me, ó Deus, pois as águas entraram até à minha alma. Atolei-me em profundo lamaçal, onde se não pode estar em pé.', ref:'Sl 69:1-2'},
    {game:'lacuna', w:'águas', ops:['pedras','flechas']},
    {who:'Davi', t:'Pois o zelo da tua casa me devorou, e as afrontas dos que te afrontam caíram sobre mim.', ref:'Sl 69:9'},
    {game:'texto', q:'Quando os discípulos lembraram do Salmo 69:9?', ops:['Quando Jesus expulsou os vendilhões do templo','Quando Jesus nasceu','No Pentecostes'], ref:'Sl 69:9; Jo 2:17', tip:'O zelo da casa de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Deram-me vinagre', ref:'Sl 69:13-36', bg:'luto', cue:'luto', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'vinagre',x:300,y:240,label:'Fel e vinagre'}], beats:[
    {who:'Davi', t:'Deram-me fel por mantimento e, na minha sede, me deram a beber vinagre.', ref:'Sl 69:21'},
    {game:'lacuna', w:'vinagre', ops:['água','vinho']},
    {who:'Davi', t:'Louvarei o nome de Deus com um cântico e engrandecê-lo-ei com ação de graças.', ref:'Sl 69:30'},
    {game:'texto', q:'Que detalhe do Salmo 69 aconteceu na cruz?', ops:['Deram vinagre a Jesus na sua sede','Quebraram as suas pernas','Deram-lhe ouro'], ref:'Sl 69:21; Jo 19:28-29', tip:'Tenho sede.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Até que tenha anunciado', ref:'Sl 70–71', bg:'tendas', cue:'alianca', flags:{gente:[{...DAVIV, x:170},{id:'neto',nm:'Neto',r:'laC',s:.7,b:false,x:240}]},
   hot:[{n:'velhice',x:300,y:240,label:'Desde a mocidade'}], beats:[
    {who:'Davi', t:'Não me rejeites no tempo da velhice; não me desampares quando se for acabando a minha força.', ref:'Sl 71:9'},
    {game:'lacuna', w:'velhice', ops:['festa','guerra']},
    {who:'Davi', t:'Ensinaste-me, ó Deus, desde a minha mocidade... Agora, também, quando estou velho e de cabelos brancos, não me desampares, ó Deus, até que tenha anunciado a tua força a esta geração.', ref:'Sl 71:17-18'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['As águas entraram até à minha alma','O zelo da tua casa me devorou','Na minha sede me deram vinagre','Apressa-te em me livrar','Não me rejeites na velhice','Até que tenha anunciado a tua força'], ref:'Sl 69–71', done:'Do lamaçal ao louvor, da juventude aos cabelos brancos: o mesmo Deus, e o desejo de contar à próxima geração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não me desampares, ó Deus, até que tenha anunciado a tua força a esta geração', ref:'Sl 71:18'}
  ]}
 ],
 notes:{
  zelo:{tipo:'teo', t:'O zelo da tua casa', p:['O Salmo 69 é o salmo mais citado no Novo Testamento depois do 22 e do 110. Davi sofre como quem afunda em águas e lama (Sl 69:1-2), odiado sem causa (Sl 69:4) e afrontado por causa de Deus (Sl 69:7-9).','Quando Jesus expulsou os vendilhões do templo, os discípulos lembraram: o zelo da tua casa me devorará (Jo 2:17). Jesus também citou "odiaram-me sem causa" (Jo 15:25; Sl 69:4).'], src:'Sl 69:1-12; Jo 2:13-17; 15:25; Rm 15:3.'},
  vinagre:{tipo:'teo', t:'Fel e vinagre', p:['Na cruz, ofereceram a Jesus vinho com fel, e depois, quando disse "tenho sede", deram-lhe vinagre numa esponja (Mt 27:34,48; Jo 19:28-29). João diz que foi "para que a Escritura se cumprisse".','O salmo termina com louvor e com a promessa de que Deus salvará Sião e o seu povo habitará nela (Sl 69:30-36).'], src:'Sl 69:13-36; Mt 27:34,48; Jo 19:28-30; At 1:20.'},
  velhice:{tipo:'teo', t:'Desde a mocidade', p:['O Salmo 70 é um pedido urgente: apressa-te, ó Deus, em me livrar (Sl 70:1). O Salmo 71 é a oração de alguém idoso, que confia em Deus desde o ventre da mãe (Sl 71:5-6).','O pedido mais bonito: não me abandones na velhice até que eu conte a tua força à próxima geração (Sl 71:18). A fé passa de avós para netos.'], src:'Sl 70; 71; 2Tm 1:5; Tt 2:2-5.'}
 },
 endTitle:'Até a próxima geração', endText:'No Salmo 69, Davi se sente afundando: as águas chegaram até o pescoço, estou atolado na lama. Ele sofre por amor a Deus: o zelo pela tua casa me consome. E diz: na minha sede me deram vinagre. Os discípulos lembraram dessas palavras quando Jesus purificou o templo e quando, na cruz, lhe deram vinagre. Mas o salmo termina em louvor. No Salmo 71, já velho, o salmista ora: não me rejeites na velhice, não me abandones quando as forças acabarem; tu me ensinaste desde a juventude; não me deixes até que eu anuncie o teu poder à próxima geração.',
 events:[['As águas até à alma','Sl 69:1'],['O zelo da tua casa','Sl 69:9'],['Deram-me vinagre','Sl 69:21'],['Apressa-te','Sl 70:1'],['Não me rejeites na velhice','Sl 71:9'],['À próxima geração','Sl 71:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O zelo da tua casa me devorará.','Jo 2:17'],['Tenho sede... encheram uma esponja de vinagre.','Jo 19:28-29'],['Trago à memória a fé não fingida que em ti há, a qual habitou primeiro em tua avó Loide.','2Tm 1:5']]},
 promessa:{t:'Deus não desampara os seus na velhice', ref:'Sl 71:9,18'},
 versiculo:{v:'Não me desampares, ó Deus, até que tenha anunciado a tua força a esta geração', ref:'Sl 71:18'},
 conversa:['O que devorou o salmista? (Sl 69:9)','O que deram ao salmista na sua sede? (Sl 69:21)','O que o idoso pede no Salmo 71:18?'],
 read:'Leiam o Salmo 71:17-18 e 2 Timóteo 1:5. Perguntem: para quem eu posso contar as obras de Deus?',
 estudo:{
  leitura:'Salmos 69–71; João 2:13-17; 15:25; 19:28-30; Romanos 15:3; 2 Timóteo 1:3-5',
  interpretar:[
   {q:'Por que o Salmo 69 é ligado a Jesus?',
    ops:['Porque o zelo pela casa de Deus e o vinagre na sede se cumpriram nele','Porque Davi escreveu este salmo na própria noite em que Jesus nasceu','Porque os discípulos o cantaram na entrada de Jerusalém'],
    com:'O zelo da tua casa me devorou... na minha sede me deram a beber vinagre (Sl 69:9,21; Jo 2:17; 19:28-29).', refs:'Sl 69:9,21'},
   {q:'O que o Salmo 71 mostra sobre a fé na velhice?',
    com:'Que Deus é fiel desde o nascimento até os cabelos brancos e que os idosos têm a missão de anunciar a sua força aos mais novos (Sl 71:5-6,17-18).', refs:'Sl 71:5-9,17-18'},
   {q:'Qual é o pedido do Salmo 70?',
    ops:['Que Deus se apresse em livrar','Que Deus espere um pouco mais','Que Deus lhe dê uma vida mais longa'],
    com:'Apressa-te, ó Deus, em me livrar (Sl 70:1).', refs:'Sl 70:1,5'}
  ],
  comparar:{t:'fel e vinagre', passagens:[
    {ref:'Sl 69:21', t:'Na minha sede, me deram a beber vinagre.'},
    {ref:'Mt 27:34', t:'Deram-lhe a beber vinho misturado com fel.'},
    {ref:'Jo 19:30', t:'E, quando Jesus tomou o vinagre, disse: Está consumado.'}],
   q:'O que essas passagens mostram?',
   com:'O sofrimento do salmista apontava para a cruz, onde Jesus completou a obra.'},
  cristo:'O Salmo 69 descreve um justo odiado sem causa, consumido pelo zelo da casa de Deus e que recebeu vinagre na sede. Jesus viveu tudo isso: purificou o templo (Jo 2:17) e, na cruz, tomou o vinagre e disse: está consumado (Jo 19:30). Por causa dele, também na velhice Deus não nos desampara.',
  aplicar:['Converse com um avô ou idoso sobre o que Deus fez na vida dele.','Conte a uma criança algo que Deus fez por você.']
 }});

/* ===================== Sl 72 ===================== */
CAPS.push({...SALOMAO, id:'sl-23', title:'Salmo 72: o reino do Filho do rei', ref:'Sl 72',
 scenes:[
  {place:'Dá ao rei os teus juízos', ref:'Sl 72:1-7', bg:'palacio', cue:'alianca', flags:{gente:[{id:'salomao',nm:'Salomão',r:'laB',x:200}]},
   hot:[{n:'reijusto',x:300,y:240,label:'Uma oração por Salomão'}], beats:[
    {nar:'Ó Deus, dá ao rei os teus juízos e a tua justiça ao filho do rei. Ele julgará o teu povo com justiça e os teus pobres com juízo.', ref:'Sl 72:1-2'},
    {game:'lacuna', w:'justiça', ops:['riqueza','espada']},
    {nar:'Ele descerá como a chuva sobre a erva ceifada, como os chuveiros que umedecem a terra.', ref:'Sl 72:6'},
    {game:'texto', q:'Como o rei justo é descrito no Salmo 72:6?', ops:['Como chuva sobre a erva ceifada','Como fogo','Como uma tempestade'], ref:'Sl 72:6', tip:'Alguém que faz bem à terra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'De mar a mar', ref:'Sl 72:8-14', bg:'caravana', cue:'campo', flags:{gente:[{id:'reiestrangeiro',nm:'Rei estrangeiro',r:'laA',x:170},{id:'reiestrangeiro',nm:'Rei estrangeiro',r:'laD',x:240}]},
   hot:[{n:'reis',x:300,y:240,label:'Társis, Sabá e Sebá'}], beats:[
    {nar:'Dominará de mar a mar e desde o rio até às extremidades da terra. Todos os reis se prostrarão perante ele; todas as nações o servirão.', ref:'Sl 72:8,11'},
    {game:'lacuna', w:'nações', ops:['cidades','famílias']},
    {nar:'Porque ele livrará ao necessitado quando clamar, como também ao aflito e ao que não tem quem o ajude.', ref:'Sl 72:12'},
    {game:'texto', q:'Quem o rei do Salmo 72 livra?', ops:['O necessitado, o aflito e quem não tem ajuda','Só os ricos','Só os soldados'], ref:'Sl 72:12-14', tip:'O poder dele serve aos fracos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Encha-se a terra da sua glória', ref:'Sl 72:15-20', bg:'campina', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'gloria2',x:300,y:240,label:'Aqui acabam as orações de Davi'}], beats:[
    {nar:'O seu nome permanecerá eternamente; o seu nome se irá propagando de pais a filhos enquanto o sol durar, e os homens serão abençoados nele; todas as nações lhe chamarão bem-aventurado.', ref:'Sl 72:17'},
    {game:'lacuna', w:'nome', ops:['palácio','exército']},
    {nar:'E bendito seja para sempre o seu nome glorioso; e encha-se toda a terra da sua glória. Amém e Amém! Aqui acabam as orações de Davi, filho de Jessé.', ref:'Sl 72:19-20'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Dá ao rei os teus juízos','Julgará os pobres com justiça','Como chuva sobre a erva ceifada','Dominará de mar a mar','Livrará o necessitado','Encha-se a terra da sua glória'], ref:'Sl 72', done:'Davi orou pelo filho, mas o retrato ficou grande demais para Salomão: um rei justo, eterno, adorado pelas nações.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Encha-se toda a terra da sua glória. Amém e Amém!', ref:'Sl 72:19'}
  ]}
 ],
 notes:{
  reijusto:{tipo:'hist', t:'Uma oração por Salomão', p:['O título diz "de Salomão" ou "para Salomão", e o fim diz: aqui acabam as orações de Davi (Sl 72:20). Pode ser a oração de Davi pelo filho que ia reinar (1Rs 1:30; 1Cr 29:19).','O rei ideal recebe de Deus a justiça e a usa para os pobres e oprimidos (Sl 72:1-4). Salomão pediu exatamente isso: sabedoria para julgar o povo (1Rs 3:9).'], src:'1Rs 1:30; 3:9; 1Cr 29:19; Sl 72:1-7,20.'},
  reis:{tipo:'hist', t:'Társis, Sabá e Sebá', p:['O salmo fala de reis de Társis (no oeste, junto ao mar), de Sabá (Arábia) e de Sebá (África) trazendo presentes (Sl 72:10). A rainha de Sabá visitou Salomão com ouro e especiarias (1Rs 10:1-10).','Mas o domínio "de mar a mar" e "enquanto durar o sol" (Sl 72:5,8) vai além de qualquer rei humano. Isaías 60 e Mateus 2 mostram as nações trazendo ouro e incenso ao Rei verdadeiro.'], src:'1Rs 10:1-10; Sl 72:8-14; Is 60:3-6; Mt 2:1-11.'},
  gloria2:{tipo:'teo', t:'Aqui acabam as orações de Davi', p:['O verso 17 ecoa a promessa a Abraão: nele serão benditos todos os homens (Gn 12:3; 22:18). O salmo fecha o segundo livro dos Salmos com uma doxologia: encha-se toda a terra da sua glória (Sl 72:18-19).','"Aqui acabam as orações de Davi" (Sl 72:20) marca o fim de uma coleção. O último pedido de Davi foi pelo reino justo e universal do Filho do rei.'], src:'Gn 12:3; 22:18; Nm 14:21; Sl 72:15-20; Hc 2:14; Gl 3:8.'}
 },
 endTitle:'O Rei que todos esperavam', endText:'O Salmo 72 é uma oração pelo rei, talvez de Davi por Salomão: ó Deus, dá ao rei a tua justiça, para que ele julgue o teu povo com retidão e defenda os pobres. Ele será como chuva sobre a grama cortada. Reinará de mar a mar; reis de terras distantes trarão presentes, e todas as nações o servirão. Ele livra o necessitado que clama, o aflito e quem não tem quem o ajude. O seu nome durará para sempre, e nele todas as nações serão abençoadas. Bendito seja o seu nome glorioso; que toda a terra se encha da sua glória. Aqui terminam as orações de Davi.',
 events:[['Dá ao rei os teus juízos','Sl 72:1'],['Como chuva','Sl 72:6'],['De mar a mar','Sl 72:8'],['Todos os reis se prostrarão','Sl 72:11'],['Livrará o necessitado','Sl 72:12'],['Encha-se a terra da sua glória','Sl 72:19']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E, prostrando-se, o adoraram; e... ofertaram-lhe dádivas: ouro, incenso e mirra.','Mt 2:11'],['O Espírito do Senhor é sobre mim, pois que me ungiu para evangelizar os pobres.','Lc 4:18'],['O reino do mundo veio a ser de nosso Senhor e do seu Cristo, e ele reinará para todo o sempre.','Ap 11:15']]},
 promessa:{t:'Nele serão benditas todas as nações', ref:'Sl 72:17'},
 versiculo:{v:'Encha-se toda a terra da sua glória. Amém e Amém!', ref:'Sl 72:19'},
 conversa:['O que Davi pede para o rei? (Sl 72:1)','Quem o rei livra? (Sl 72:12)','O que deve encher a terra? (Sl 72:19)'],
 read:'Leiam o Salmo 72:8-14 e Mateus 2:1-11. Perguntem: quem é o Rei verdadeiro deste salmo?',
 estudo:{
  leitura:'Gênesis 12:3; 1 Reis 3:5-14; 10:1-10; Salmo 72; Isaías 11:1-5; 60:1-6; Mateus 2:1-11; Lucas 4:16-21',
  interpretar:[
   {q:'Qual é a principal marca do rei no Salmo 72?',
    ops:['Justiça e cuidado com os pobres','Riqueza e um exército sem igual','Idade e experiência na guerra'],
    com:'Julgará os aflitos do povo, salvará os filhos do necessitado (Sl 72:4).', refs:'Sl 72:1-4,12-14'},
   {q:'Por que o salmo vai além de Salomão?',
    com:'Porque fala de um reino eterno, enquanto durar o sol, sobre todas as nações; Salomão morreu e o reino se dividiu (Sl 72:5,8,17).', refs:'Sl 72:5,8,17'},
   {q:'Como o Salmo 72:17 se liga a Abraão?',
    ops:['Repete a promessa de bênção a todas as nações','Conta de novo a viagem de Abraão até a terra de Canaã','Mostra que Abraão foi rei antes de Davi e Salomão'],
    com:'Os homens serão abençoados nele; todas as nações lhe chamarão bem-aventurado (Sl 72:17; Gn 12:3).', refs:'Sl 72:17; Gn 12:3'}
  ],
  comparar:{t:'os reis trazem presentes', passagens:[
    {ref:'Sl 72:10', t:'Os reis de Társis e das ilhas trarão presentes.'},
    {ref:'Is 60:6', t:'Trarão ouro e incenso e publicarão os louvores do Senhor.'},
    {ref:'Mt 2:11', t:'Ofertaram-lhe dádivas: ouro, incenso e mirra.'}],
   q:'O que essas passagens mostram?',
   com:'Os magos foram os primeiros das nações a fazer o que o Salmo 72 anunciou.'},
  cristo:'Davi orou por um rei justo, defensor dos pobres, com reino eterno sobre todas as nações. Salomão foi só uma sombra. Jesus é o Filho do Rei: os magos trouxeram-lhe ouro e incenso (Mt 2:11), ele veio anunciar boas novas aos pobres (Lc 4:18), e um dia o reino do mundo será dele para sempre (Ap 11:15). Nele todas as nações são abençoadas (Gl 3:8).',
  aplicar:['Ore pelos governantes do seu país, pedindo justiça para os pobres.','Ajude esta semana alguém "que não tem quem o ajude".']
 }});

/* ===================== Sl 73 ===================== */
CAPS.push({...SALOMAO, id:'sl-24', title:'Salmo 73: Asafe, quando entrei no santuário de Deus', ref:'Sl 73',
 scenes:[
  {place:'Os pés quase se desviaram', ref:'Sl 73:1-14', bg:'campo', cue:'luto', flags:{gente:[{...ASAFE, x:160},{id:'rico',nm:'O soberbo',r:'laB',x:240}]},
   hot:[{n:'inveja',x:300,y:240,label:'A inveja de Asafe'}], beats:[
    {who:'Asafe', t:'Quanto a mim, os meus pés quase que se desviaram; pouco faltou para que escorregassem os meus passos. Pois eu tinha inveja dos soberbos, ao ver a prosperidade dos ímpios.', ref:'Sl 73:2-3'},
    {game:'lacuna', w:'inveja', ops:['pena','medo']},
    {who:'Asafe', t:'Na verdade que em vão tenho purificado o meu coração.', ref:'Sl 73:13'},
    {game:'texto', q:'Por que os pés de Asafe quase escorregaram?', ops:['Teve inveja da prosperidade dos ímpios','Estava doente','Foi atacado'], ref:'Sl 73:2-3', tip:'Olhar para os outros.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Até que entrei no santuário', ref:'Sl 73:15-22', bg:'santuario', cue:'sonho', flags:{candelabro:true, gente:[{...ASAFE, x:200}]},
   hot:[{n:'santuario2',x:300,y:240,label:'A virada do salmo'}], beats:[
    {who:'Asafe', t:'Quando pensava em compreender isto, fiquei sobremodo perturbado; até que entrei no santuário de Deus; então, entendi eu o fim deles.', ref:'Sl 73:16-17'},
    {game:'lacuna', w:'santuário', ops:['palácio','mercado']},
    {nar:'Certamente, tu os puseste em lugares escorregadios. Como caem na desolação, quase num momento!', ref:'Sl 73:18-19'},
    {game:'texto', q:'Onde Asafe entendeu a verdade?', ops:['No santuário de Deus','Na casa dos ricos','Sozinho, pensando muito'], ref:'Sl 73:17', tip:'Na presença de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Quem tenho eu no céu senão a ti?', ref:'Sl 73:23-28', bg:'ceu', cue:'alianca', flags:{gente:[{...ASAFE, x:200}]},
   hot:[{n:'porcao',x:300,y:240,label:'A minha porção para sempre'}], beats:[
    {who:'Asafe', t:'Quem tenho eu no céu senão a ti? E na terra não há quem eu deseje além de ti. A minha carne e o meu coração desfalecem; mas Deus é a fortaleza do meu coração e a minha porção para sempre.', ref:'Sl 73:25-26'},
    {game:'lacuna', w:'porção', ops:['espada','casa']},
    {who:'Asafe', t:'Mas, para mim, bom é aproximar-me de Deus; pus a minha confiança no Senhor Deus.', ref:'Sl 73:28'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Deus é bom para os limpos de coração','Os meus pés quase se desviaram','Tive inveja dos soberbos','Até que entrei no santuário','Quem tenho eu no céu senão a ti?','Bom é aproximar-me de Deus'], ref:'Sl 73', done:'A inveja quase derrubou Asafe; a presença de Deus o levantou. Ele trocou o que os ímpios tinham pelo próprio Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Quem tenho eu no céu senão a ti?', ref:'Sl 73:25'}
  ]}
 ],
 notes:{
  inveja:{tipo:'hist', t:'A inveja de Asafe', p:['Asafe era um dos chefes dos cantores no tempo de Davi e Salomão (1Cr 16:5; 25:1). Doze salmos têm o seu nome (Sl 50; 73–83).','Ele confessa que quase caiu: viu os soberbos saudáveis, ricos, sem problemas e zombando de Deus, e pensou que de nada adiantava manter o coração puro (Sl 73:3-13). É a mesma pergunta de Jó 21.'], src:'1Cr 16:5,7; 25:1-2; Jó 21:7-15; Sl 73:1-14.'},
  santuario2:{tipo:'teo', t:'A virada do salmo', p:['Asafe não resolveu a dúvida pensando sozinho: isso só o deixou mais perturbado (Sl 73:16). A virada aconteceu no santuário, na presença de Deus, onde ele viu o fim dos ímpios (Sl 73:17-20).','Ele também reconhece a própria tolice: eu era como animal diante de ti (Sl 73:21-22). A adoração mudou o seu olhar.'], src:'Sl 73:15-22; 1Co 10:12; Hb 10:19-25.'},
  porcao:{tipo:'teo', t:'A minha porção para sempre', p:['O final é um dos pontos mais altos da Bíblia: tu me guiarás com o teu conselho e depois me receberás em glória (Sl 73:24). Quem tenho eu no céu senão a ti? (Sl 73:25).','Mesmo que o corpo e o coração falhem, Deus é a fortaleza e a herança para sempre (Sl 73:26). A resposta à inveja não é ter o que os outros têm, mas ter Deus.'], src:'Sl 16:5; 73:23-28; Fp 3:7-8; 4:11-13.'}
 },
 endTitle:'Bom é aproximar-me de Deus', endText:'Asafe, chefe dos cantores do templo, confessou: os meus pés quase escorregaram, porque tive inveja dos orgulhosos ao ver como os maus prosperam. Eles parecem não ter problemas, são ricos e zombam de Deus. Pensei: foi à toa que mantive o meu coração puro. Tentei entender e fiquei perturbado, até que entrei no santuário de Deus; então entendi o fim deles. Disse a Deus: tu me seguras pela mão direita, me guias com o teu conselho e depois me receberás na glória. Quem tenho eu no céu senão a ti? Na terra não desejo nada além de ti. Para mim, bom é estar perto de Deus.',
 events:[['Deus é bom para Israel','Sl 73:1'],['Os pés quase se desviaram','Sl 73:2'],['Inveja dos soberbos','Sl 73:3'],['Até que entrei no santuário','Sl 73:17'],['Quem tenho eu no céu?','Sl 73:25'],['Bom é aproximar-me de Deus','Sl 73:28']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Aprendi a contentar-me com o que tenho.','Fp 4:11'],['Chegai-vos a Deus, e ele se chegará a vós.','Tg 4:8'],['Considero tudo como perda, pela excelência do conhecimento de Cristo Jesus.','Fp 3:8']]},
 promessa:{t:'Deus é a porção do seu povo para sempre', ref:'Sl 73:26'},
 versiculo:{v:'Quem tenho eu no céu senão a ti?', ref:'Sl 73:25'},
 conversa:['De quem Asafe teve inveja? (Sl 73:3)','Onde Asafe entendeu a verdade? (Sl 73:17)','O que Asafe disse em Sl 73:25?'],
 read:'Leiam o Salmo 73 e Filipenses 4:11-13. Perguntem: de quem eu tenho inveja? O que muda quando entro na presença de Deus?',
 estudo:{
  leitura:'Jó 21:7-15; Salmos 37; 73; Filipenses 3:7-14; 4:10-13; Tiago 4:1-8; Hebreus 10:19-25',
  interpretar:[
   {q:'Qual foi a crise de Asafe?',
    ops:['Inveja dos ímpios prósperos e dúvida se valia a pena ser fiel','Medo dos babilônios que cercavam a cidade e queriam queimar o templo','Tristeza pela morte de Davi e dúvida sobre quem seria o novo rei'],
    com:'Eu tinha inveja dos soberbos... em vão tenho purificado o meu coração (Sl 73:3,13).', refs:'Sl 73:2-14'},
   {q:'O que mudou quando Asafe entrou no santuário?',
    com:'Viu o fim dos ímpios e lembrou que Deus estava com ele, o guiava e o receberia em glória (Sl 73:17-24).', refs:'Sl 73:16-24'},
   {q:'Qual foi a conclusão de Asafe?',
    ops:['Deus é a sua porção, e estar perto dele é o bem maior','Os ímpios são mais felizes, e não vale a pena ser fiel a Deus','A riqueza é a melhor prova de que alguém agrada a Deus'],
    com:'Deus é a fortaleza do meu coração e a minha porção para sempre... bom é aproximar-me de Deus (Sl 73:26,28).', refs:'Sl 73:25-28'}
  ],
  comparar:{t:'a porção', passagens:[
    {ref:'Sl 16:5', t:'O Senhor é a porção da minha herança.'},
    {ref:'Sl 73:26', t:'Deus é a fortaleza do meu coração e a minha porção para sempre.'},
    {ref:'Lm 3:24', t:'A minha porção é o Senhor, diz a minha alma; portanto, esperarei nele.'}],
   q:'O que essas passagens mostram?',
   com:'Davi, Asafe e Jeremias descobriram que ter Deus é ter tudo.'},
  cristo:'Asafe só entendeu a vida quando entrou no santuário. Pelo sangue de Jesus, temos entrada livre no santuário de Deus a qualquer hora (Hb 10:19-22). E Jesus é a resposta à inveja: quem o tem possui um tesouro maior que tudo (Fp 3:8). Ele nos segura pela mão e nos receberá na glória (Jo 10:28; 14:3).',
  aplicar:['Quando sentir inveja, pare e ore o Salmo 73:25.','Vá à igreja esta semana com o coração aberto para "entrar no santuário".']
 }});

/* ===================== Sl 74; 79 ===================== */
CAPS.push({...EXILIO, id:'sl-25', title:'Salmos 74 e 79: os inimigos queimaram o teu santuário', ref:'Sl 74; 79',
 scenes:[
  {place:'Lançaram fogo ao santuário', ref:'Sl 74:1-11', bg:'templo', cue:'luto', flags:{fogo:true, gente:POVO.map(p => ({...p, ex:'chora'}))},
   hot:[{n:'ruinas',x:300,y:240,label:'Machados no templo'}], beats:[
    {nar:'Ó Deus, por que nos rejeitaste para sempre? Os teus inimigos bramam no meio dos teus lugares santos. Lançaram fogo ao teu santuário; profanaram, derribando-a até ao chão, a morada do teu nome.', ref:'Sl 74:1,4,7'},
    {game:'lacuna', w:'fogo', ops:['flores','água']},
    {nar:'Já não vemos os nossos sinais, já não há profeta, nem entre nós há quem saiba até quando isto durará.', ref:'Sl 74:9'},
    {game:'texto', q:'O que aconteceu com o templo nestes salmos?', ops:['Foi queimado e destruído pelos inimigos','Foi reformado','Foi ampliado'], ref:'Sl 74:3-8; 2Rs 25:9', tip:'O ano de 586 a.C.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Deus é o meu Rei desde a antiguidade', ref:'Sl 74:12-23', bg:'redemoinho', cue:'alianca', flags:{},
   hot:[{n:'reiantigo',x:300,y:240,label:'Atende ao teu concerto'}], beats:[
    {nar:'Todavia, Deus é o meu Rei desde a antiguidade, operando a salvação no meio da terra. Tu dividiste o mar pela tua força. Teu é o dia, e tua é a noite.', ref:'Sl 74:12-13,16'},
    {game:'lacuna', w:'Rei', ops:['inimigo','servo']},
    {nar:'Atende ao teu concerto. Levanta-te, ó Deus, pleiteia a tua própria causa.', ref:'Sl 74:20,22'},
    {game:'texto', q:'Em que o salmista se apoia no meio das ruínas?', ops:['No poder de Deus como Rei e na sua aliança','Na força do exército','Em ninguém'], ref:'Sl 74:12,20', tip:'Todavia...'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pela glória do teu nome', ref:'Sl 79', bg:'luto', cue:'luto', flags:{gente:[{...ASAFE, x:200, ex:'chora'}]},
   hot:[{n:'perdao3',x:300,y:240,label:'Ovelhas do teu pasto'}], beats:[
    {who:'Asafe', t:'Ó Deus, as nações entraram na tua herança; contaminaram o teu santo templo; reduziram Jerusalém a montões de pedras.', ref:'Sl 79:1'},
    {who:'Asafe', t:'Ajuda-nos, ó Deus da nossa salvação, pela glória do teu nome; e livra-nos e perdoa os nossos pecados por amor do teu nome.', ref:'Sl 79:9'},
    {game:'lacuna', w:'perdoa', ops:['esquece','castiga']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Por que nos rejeitaste?','Lançaram fogo ao teu santuário','Já não há profeta','Todavia, Deus é o meu Rei','Atende ao teu concerto','Perdoa os nossos pecados por amor do teu nome'], ref:'Sl 74; 79', done:'No meio das ruínas, os salmistas lembraram que Deus é Rei desde sempre e pediram perdão pela honra do seu nome.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ajuda-nos, ó Deus da nossa salvação, pela glória do teu nome', ref:'Sl 79:9'}
  ]}
 ],
 notes:{
  ruinas:{tipo:'hist', t:'Machados no templo', p:['Estes salmos, com o nome de Asafe (provavelmente os seus descendentes, cantores do templo), descrevem a destruição de Jerusalém pelos babilônios em 586 a.C.: machados quebrando os entalhes, fogo no santuário, sinagogas queimadas (Sl 74:4-8; 2Rs 25:8-10).','"Já não há profeta" (Sl 74:9): Jeremias estava preso ou no Egito, Ezequiel na Babilônia. O povo se sentia sem direção.'], src:'2Rs 25:8-17; 2Cr 36:17-19; Sl 74:1-11; Lm 2:6-9.'},
  reiantigo:{tipo:'teo', t:'Atende ao teu concerto', p:['A palavra "todavia" muda o salmo: Deus é Rei desde a antiguidade (Sl 74:12). O salmista lembra que Deus dividiu o mar, venceu monstros, abriu fontes, fez o dia e a noite e as estações (Sl 74:13-17).','Se Deus fez tudo isso, pode restaurar o seu povo. O pedido final se apoia na aliança: atende ao teu concerto (Sl 74:20).'], src:'Êx 14:21; Sl 74:12-23; 89:9-11; Is 51:9-11.'},
  perdao3:{tipo:'teo', t:'Ovelhas do teu pasto', p:['O Salmo 79 chora os mortos sem sepultura e a zombaria dos vizinhos (Sl 79:2-4). Mas o pedido mais forte é de perdão: perdoa os nossos pecados por amor do teu nome (Sl 79:9).','O povo não pede por merecer, mas pela honra do nome de Deus. E termina com promessa de louvor: nós, ovelhas do teu pasto, te louvaremos (Sl 79:13).'], src:'Sl 79; Dn 9:18-19; Ez 36:22-23.'}
 },
 endTitle:'Todavia, Deus é Rei', endText:'Estes salmos choram a destruição de Jerusalém pelos babilônios: os inimigos entraram no templo, quebraram tudo com machados e puseram fogo no santuário; a cidade virou um monte de pedras. Já não há sinais nem profeta, e ninguém sabe até quando isso vai durar. Mas o salmista diz: todavia, Deus é o meu Rei desde os tempos antigos; ele dividiu o mar e fez o dia e a noite. Lembra-te da tua aliança! No Salmo 79, Asafe pede: ajuda-nos, ó Deus da nossa salvação, pela glória do teu nome; livra-nos e perdoa os nossos pecados. Nós, ovelhas do teu pasto, te louvaremos para sempre.',
 events:[['Por que nos rejeitaste?','Sl 74:1'],['Fogo no santuário','Sl 74:7'],['Já não há profeta','Sl 74:9'],['Deus é o meu Rei','Sl 74:12'],['As nações entraram','Sl 79:1'],['Perdoa os nossos pecados','Sl 79:9']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Destruí este templo, e em três dias o levantarei.','Jo 2:19'],['Quando chegou perto e viu a cidade, chorou sobre ela.','Lc 19:41'],['Pai nosso... santificado seja o teu nome.','Mt 6:9']]},
 promessa:{t:'Deus perdoa por amor do seu nome', ref:'Sl 79:9'},
 versiculo:{v:'Ajuda-nos, ó Deus da nossa salvação, pela glória do teu nome', ref:'Sl 79:9'},
 conversa:['O que os inimigos fizeram com o santuário? (Sl 74:7)','Que palavra muda o Salmo 74? (Sl 74:12)','Por que o povo pede perdão "por amor do teu nome"? (Sl 79:9)'],
 read:'Leiam o Salmo 79:8-13 e Lucas 19:41-44. Perguntem: como orar quando tudo parece destruído?',
 estudo:{
  leitura:'2 Reis 25:8-17; Salmos 74; 79; Lamentações 2; Daniel 9:16-19; Lucas 19:41-44; João 2:18-22',
  interpretar:[
   {q:'Que fato histórico estes salmos lamentam?',
    ops:['A destruição de Jerusalém e do templo pelos babilônios','A derrota de Saul e dos seus filhos no monte Gilboa para os filisteus','A saída de Davi da cidade por causa da revolta do seu filho Absalão'],
    com:'Lançaram fogo ao teu santuário (Sl 74:7); reduziram Jerusalém a montões de pedras (Sl 79:1).', refs:'Sl 74:3-8; 79:1; 2Rs 25:9'},
   {q:'Por que lembrar a criação e o mar Vermelho no meio da tragédia?',
    com:'Porque o Deus que fez tudo e abriu o mar continua sendo Rei e pode restaurar o seu povo (Sl 74:12-17).', refs:'Sl 74:12-17'},
   {q:'Em que se baseia o pedido de perdão do Salmo 79?',
    ops:['Na glória do nome de Deus','Nas boas obras do povo','No tamanho do castigo'],
    com:'Pela glória do teu nome... perdoa os nossos pecados por amor do teu nome (Sl 79:9).', refs:'Sl 79:8-9; Dn 9:19'}
  ],
  comparar:{t:'por amor do teu nome', passagens:[
    {ref:'Sl 79:9', t:'Perdoa os nossos pecados por amor do teu nome.'},
    {ref:'Dn 9:19', t:'Ó Senhor, ouve; ó Senhor, perdoa... por amor de ti mesmo.'},
    {ref:'1Jo 2:12', t:'Os vossos pecados são perdoados por amor do seu nome.'}],
   q:'O que essas passagens mostram?',
   com:'O perdão sempre se apoiou no nome de Deus, e em Cristo ele foi dado de vez.'},
  cristo:'Os salmistas viram o templo de pedra queimado. Jesus chorou sobre Jerusalém antes de outra destruição (Lc 19:41) e disse que ele mesmo era o templo: destruí este templo, e em três dias o levantarei (Jo 2:19-21). O perdão pedido "por amor do teu nome" nos é dado em Jesus: os vossos pecados são perdoados por amor do seu nome (1Jo 2:12).',
  aplicar:['Ore por igrejas perseguidas ou destruídas pelo mundo.','Quando algo desabar na sua vida, diga com o salmista: todavia, Deus é o meu Rei.']
 }});

/* ===================== Sl 75–78 ===================== */
CAPS.push({...SALOMAO, id:'sl-26', title:'Salmos 75–78: Asafe, a história de Israel contada aos filhos', ref:'Sl 75–78',
 scenes:[
  {place:'Lembrar-me-ei das obras do Senhor', ref:'Sl 75–77', bg:'tendas', cue:'sonho', flags:{noite:true, gente:[{...ASAFE, x:200}]},
   hot:[{n:'lembrar',x:300,y:240,label:'O teu caminho é no mar'}], beats:[
    {who:'Asafe', t:'No dia da minha angústia, busquei ao Senhor. Lembrar-me-ei, pois, das obras do Senhor; certamente que me lembrarei das tuas maravilhas da antiguidade.', ref:'Sl 77:2,11'},
    {game:'lacuna', w:'obras', ops:['dívidas','guerras']},
    {who:'Asafe', t:'O teu caminho é no mar, e as tuas veredas, nas águas grandes, e as tuas pegadas não se conhecem. Guiaste o teu povo como a um rebanho, pela mão de Moisés e de Arão.', ref:'Sl 77:19-20'},
    {game:'texto', q:'O que tirou Asafe da angústia no Salmo 77?', ops:['Lembrar as obras antigas de Deus','Dormir mais','Esquecer o passado'], ref:'Sl 77:10-12', tip:'Memória que vira esperança.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Contando à geração futura', ref:'Sl 78:1-8', bg:'tendas', cue:'alianca', flags:{gente:[{...ASAFE, k:'old', x:160},{id:'menino',nm:'Menino',r:'laC',s:.7,b:false,x:220},{id:'menina',nm:'Menina',k:'woman',r:'laE',s:.7,b:false,x:270}]},
   hot:[{n:'geracoes',x:300,y:240,label:'Quatro gerações'}], beats:[
    {nar:'Não os encobriremos aos seus filhos, mostrando à geração futura os louvores do Senhor, assim como a sua força e as maravilhas que fez.', ref:'Sl 78:4'},
    {game:'lacuna', w:'futura', ops:['passada','vizinha']},
    {nar:'Para que pusessem em Deus a sua esperança e se não esquecessem das obras de Deus, mas guardassem os seus mandamentos.', ref:'Sl 78:7'},
    {game:'texto', q:'Por que contar as obras de Deus aos filhos?', ops:['Para que pusessem a esperança em Deus e guardassem os seus mandamentos','Para ficarem famosos','Para assustá-los'], ref:'Sl 78:5-7', tip:'A fé passa de geração em geração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Dos apriscos das ovelhas', ref:'Sl 78:9-72', bg:'campina', cue:'alianca', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'davi3',x:300,y:240,label:'De pastor de ovelhas a pastor de Israel'}], beats:[
    {nar:'O salmo conta como Israel esqueceu as maravilhas do Egito e do deserto, e como Deus, cheio de compaixão, perdoava e muitas vezes desviava a sua ira.', ref:'Sl 78:11-12,38'},
    {nar:'Também escolheu a Davi, seu servo, e o tirou dos apriscos das ovelhas; e os apascentou, segundo a integridade do seu coração, e os guiou com a perícia de suas mãos.', ref:'Sl 78:70,72'},
    {game:'lacuna', w:'ovelhas', ops:['espadas','cidades']},
    {game:'ordem', prompt:'Ponha em ordem a história contada no Salmo 78.', items:['Maravilhas no Egito','Dividiu o mar','Água da rocha no deserto','O povo esqueceu e se rebelou','Deus, compassivo, perdoou','Escolheu Davi dos apriscos'], ref:'Sl 78', done:'A história de Israel é a de um povo que esquecia e de um Deus que lembrava. No fim, Deus deu um pastor segundo o seu coração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Lembrar-me-ei, pois, das obras do Senhor', ref:'Sl 77:11'}
  ]}
 ],
 notes:{
  lembrar:{tipo:'teo', t:'O teu caminho é no mar', p:['Os Salmos 75 e 76 louvam Deus como juiz que abate um e exalta outro (Sl 75:7) e como o Deus conhecido em Judá (Sl 76:1). O Salmo 77 começa na angústia: Deus se esqueceu de ter misericórdia? (Sl 77:7-9).','A virada vem pela memória: lembrarei das obras do Senhor (Sl 77:11). Ele lembra o mar Vermelho, onde o caminho de Deus passou pelas águas, mesmo sem pegadas visíveis (Sl 77:16-20).'], src:'Êx 14; Sl 75; 76; 77; Lm 3:21-23.'},
  geracoes:{tipo:'teo', t:'Quatro gerações', p:['O Salmo 78 é uma aula de história em forma de canção. O objetivo: o que ouvimos dos pais, contaremos aos filhos, para que eles contem aos seus filhos (Sl 78:3-6). São quatro gerações em poucos versos.','Moisés mandou o mesmo: ensinarás aos teus filhos (Dt 6:6-7). Contar a história não é só informar, é levar a confiar em Deus e obedecer (Sl 78:7).'], src:'Dt 6:6-9; 11:18-21; Sl 78:1-8; 2Tm 3:14-15.'},
  davi3:{tipo:'teo', t:'De pastor de ovelhas a pastor de Israel', p:['O salmo conta as rebeliões do povo: no deserto, em Siló, contra o maná e a água da rocha (Sl 78:17-41). Mas Deus, sendo misericordioso, perdoava e não destruía (Sl 78:38-39).','No fim, Deus rejeitou a tenda de Siló e escolheu Judá, o monte Sião e Davi, tirado de trás das ovelhas para pastorear o seu povo com coração íntegro (Sl 78:67-72).'], src:'1Sm 16:11-13; 2Sm 7:8; Sl 78:9-72; Ez 34:23.'}
 },
 endTitle:'Contar aos filhos', endText:'Asafe, num dia de angústia, perguntou se Deus tinha se esquecido de ter misericórdia. Então decidiu: vou me lembrar das obras do Senhor e das suas maravilhas antigas. Lembrou do mar Vermelho: o teu caminho passou pelo mar, e guiaste o teu povo como um rebanho pela mão de Moisés e Arão. No Salmo 78, ele conta a história de Israel para que os pais contem aos filhos, e os filhos aos netos, para que ponham a esperança em Deus. O povo esqueceu e se rebelou muitas vezes, mas Deus, cheio de compaixão, perdoou. E escolheu Davi, que cuidava de ovelhas, para ser o pastor do seu povo.',
 events:[['Deus é o juiz','Sl 75:7'],['No dia da angústia','Sl 77:2'],['Lembrar-me-ei das obras','Sl 77:11'],['O teu caminho é no mar','Sl 77:19'],['Contar à geração futura','Sl 78:4'],['Escolheu Davi dos apriscos','Sl 78:70']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Fazei isto em memória de mim.','Lc 22:19'],['Desde a tua meninice sabes as sagradas letras.','2Tm 3:15'],['Abrirei em parábolas a minha boca.','Mt 13:35']]},
 promessa:{t:'Deus, compassivo, perdoa e não destrói', ref:'Sl 78:38'},
 versiculo:{v:'Lembrar-me-ei, pois, das obras do Senhor', ref:'Sl 77:11'},
 conversa:['O que Asafe decidiu lembrar? (Sl 77:11)','Por que contar a história aos filhos? (Sl 78:7)','De onde Deus tirou Davi? (Sl 78:70)'],
 read:'Leiam o Salmo 78:1-8 e Deuteronômio 6:6-7. Perguntem: que história de Deus vou contar à próxima geração?',
 estudo:{
  leitura:'Deuteronômio 6:4-9; Salmos 75–78; Lamentações 3:19-26; Mateus 13:34-35; Lucas 22:19; 2 Timóteo 3:14-17',
  interpretar:[
   {q:'Como Asafe saiu da angústia no Salmo 77?',
    ops:['Lembrando as obras antigas de Deus','Esquecendo o passado e dormindo a noite','Contando a sua dor aos sacerdotes'],
    com:'Lembrar-me-ei, pois, das obras do Senhor (Sl 77:11).', refs:'Sl 77:7-15'},
   {q:'Qual é o objetivo do Salmo 78?',
    com:'Passar a história de Deus de geração em geração, para que os filhos confiem nele e não repitam os erros dos pais (Sl 78:4-8).', refs:'Sl 78:1-8'},
   {q:'Como termina a história do Salmo 78?',
    ops:['Com Deus escolhendo Davi para pastorear o seu povo','Com Deus deixando Israel para morar entre os filisteus','Com Efraim recebendo o templo e o trono para sempre'],
    com:'Também escolheu a Davi... e o tirou dos apriscos das ovelhas (Sl 78:70).', refs:'Sl 78:67-72'}
  ],
  comparar:{t:'contar aos filhos', passagens:[
    {ref:'Dt 6:7', t:'E as intimarás a teus filhos.'},
    {ref:'Sl 78:4', t:'Mostrando à geração futura os louvores do Senhor.'},
    {ref:'2Tm 3:15', t:'Desde a tua meninice sabes as sagradas letras.'}],
   q:'O que essas passagens mostram?',
   com:'A fé é passada em casa, dos pais aos filhos, como fez a família de Timóteo.'},
  cristo:'O Salmo 78 conta a história de um povo que esquecia e de um Deus que perdoava, e termina com Davi, o pastor. Jesus é o Filho de Davi e o bom Pastor (Jo 10:11). Mateus diz que Jesus falava em parábolas para cumprir o início deste salmo (Mt 13:35; Sl 78:2). E na ceia ele nos deu um memorial: fazei isto em memória de mim (Lc 22:19).',
  aplicar:['Conte à sua família uma história de como Deus ajudou vocês.','Quando estiver angustiado, escreva três obras de Deus que você lembra.']
 }});

/* ===================== Sl 80 ===================== */
CAPS.push({...REIS, id:'sl-27', title:'Salmo 80: ó Pastor de Israel, faze resplandecer o teu rosto', ref:'Sl 80',
 scenes:[
  {place:'Pastor de Israel', ref:'Sl 80:1-7', bg:'campina', cue:'luto', flags:{gente:[{...ASAFE, x:200}]},
   hot:[{n:'pastorisrael',x:300,y:240,label:'Efraim, Benjamim e Manassés'}], beats:[
    {who:'Asafe', t:'Tu que és pastor de Israel, dá ouvidos; tu que guias a José como a um rebanho; tu que te assentas entre os querubins, resplandece.', ref:'Sl 80:1'},
    {game:'lacuna', w:'pastor', ops:['juiz','rei']},
    {who:'Asafe', t:'Faze-nos voltar, ó Deus, e faze resplandecer o teu rosto, e seremos salvos.', ref:'Sl 80:3'},
    {game:'texto', q:'Qual é o refrão do Salmo 80?', ops:['Faze-nos voltar e resplandecer o teu rosto, e seremos salvos','Batei palmas','O Senhor é bom'], ref:'Sl 80:3,7,19', tip:'Repete três vezes.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Uma vinha do Egito', ref:'Sl 80:8-16', bg:'escol', cue:'luto', flags:{gente:[{...ASAFE, x:200}]},
   hot:[{n:'vinha',x:300,y:240,label:'A vinha derrubada'}], beats:[
    {nar:'Trouxeste uma vinha do Egito; lançaste fora as nações e a plantaste. Ela estendeu os seus ramos até ao mar. Por que derribaste os seus valados, de modo que todos os que passam por ela a vindimam?', ref:'Sl 80:8,11-12'},
    {game:'lacuna', w:'vinha', ops:['torre','cidade']},
    {game:'texto', q:'Com o que Israel é comparado no Salmo 80?', ops:['Com uma vinha trazida do Egito','Com um leão','Com uma estrela'], ref:'Sl 80:8', tip:'Plantada por Deus em Canaã.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O filho do homem da tua destra', ref:'Sl 80:17-19', bg:'ceu', cue:'alianca', flags:{gente:[{...ASAFE, x:200}]},
   hot:[{n:'destra',x:300,y:240,label:'Uma esperança dentro da oração'}], beats:[
    {who:'Asafe', t:'Seja a tua mão sobre o homem da tua destra, sobre o filho do homem que fortificaste para ti.', ref:'Sl 80:17'},
    {game:'lacuna', w:'destra', ops:['casa','vinha']},
    {who:'Asafe', t:'Faze-nos voltar, Senhor, Deus dos Exércitos; faze resplandecer o teu rosto, e seremos salvos.', ref:'Sl 80:19'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Tu que és pastor de Israel, dá ouvidos','Faze resplandecer o teu rosto','Trouxeste uma vinha do Egito','Por que derribaste os seus valados?','Seja a tua mão sobre o homem da tua destra','Faze-nos voltar, e seremos salvos'], ref:'Sl 80', done:'A vinha estava derrubada, mas o povo ainda clamava ao Pastor e esperava o homem da destra de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Faze-nos voltar, ó Deus, e faze resplandecer o teu rosto, e seremos salvos', ref:'Sl 80:3'}
  ]}
 ],
 notes:{
  pastorisrael:{tipo:'hist', t:'Efraim, Benjamim e Manassés', p:['O Salmo 80 cita José, Efraim, Benjamim e Manassés (Sl 80:1-2), tribos do norte. Muitos o ligam à queda de Samaria para a Assíria em 722 a.C. (2Rs 17), quando o reino de Israel foi levado cativo.','O refrão pede três vezes que Deus faça o povo voltar e brilhe o seu rosto sobre eles, como na bênção de Arão (Sl 80:3,7,19; Nm 6:25).'], src:'Nm 6:24-26; 2Rs 17:5-23; Sl 80:1-7.'},
  vinha:{tipo:'teo', t:'A vinha derrubada', p:['Israel é a vinha que Deus tirou do Egito, plantou em Canaã e fez crescer até o mar e o rio (Sl 80:8-11). Agora os muros estão derrubados, e javalis e passantes a destroem (Sl 80:12-13).','Isaías usa a mesma imagem: a vinha do Senhor deu uvas bravas (Is 5:1-7). Jesus disse: eu sou a videira verdadeira (Jo 15:1).'], src:'Is 5:1-7; Sl 80:8-16; Mt 21:33-43; Jo 15:1-5.'},
  destra:{tipo:'teo', t:'Uma esperança dentro da oração', p:['No meio do lamento aparece uma esperança: o "homem da tua destra", o "filho do homem" fortalecido por Deus (Sl 80:17). Pode ser o rei, mas aponta para alguém maior.','Jesus se chamou Filho do Homem e está assentado à direita (destra) de Deus (Mc 14:62; Hb 1:3). É por ele que o rosto de Deus brilha sobre nós e somos salvos (2Co 4:6).'], src:'Sl 80:17-19; 110:1; Dn 7:13-14; Mc 14:62; 2Co 4:6.'}
 },
 endTitle:'Faze resplandecer o teu rosto', endText:'Asafe ora pelas tribos do norte, talvez quando a Assíria destruiu Samaria: Pastor de Israel, que guias José como um rebanho, escuta! Faze-nos voltar, ó Deus; faze brilhar o teu rosto, e seremos salvos. Ele lembra: tu trouxeste uma videira do Egito, expulsaste as nações e a plantaste; ela cresceu até o mar. Por que derrubaste os seus muros, deixando todos a saquearem? E faz um pedido de esperança: que a tua mão esteja sobre o homem da tua direita, o filho do homem que fortaleceste. Jesus, o Filho do Homem, está à direita de Deus e é a videira verdadeira.',
 events:[['Tu que és pastor de Israel','Sl 80:1'],['Faze resplandecer o teu rosto','Sl 80:3'],['Uma vinha do Egito','Sl 80:8'],['Os valados derribados','Sl 80:12'],['O homem da tua destra','Sl 80:17'],['E seremos salvos','Sl 80:19']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu sou a videira verdadeira, e meu Pai é o lavrador.','Jo 15:1'],['Vereis o Filho do Homem assentado à direita do poder.','Mc 14:62'],['Deus... resplandeceu em nossos corações, para iluminação do conhecimento da glória de Deus, na face de Jesus Cristo.','2Co 4:6']]},
 promessa:{t:'Quando Deus faz brilhar o seu rosto, o povo é salvo', ref:'Sl 80:3'},
 versiculo:{v:'Faze-nos voltar, ó Deus, e faze resplandecer o teu rosto, e seremos salvos', ref:'Sl 80:3'},
 conversa:['Como Asafe chama Deus? (Sl 80:1)','Com o que Israel é comparado? (Sl 80:8)','Quem é o "filho do homem" da destra? (Sl 80:17; Mc 14:62)'],
 read:'Leiam o Salmo 80 e João 15:1-5. Perguntem: como permaneço ligado à videira verdadeira?',
 estudo:{
  leitura:'Números 6:24-26; 2 Reis 17:5-23; Salmo 80; Isaías 5:1-7; João 15:1-8; 2 Coríntios 4:6',
  interpretar:[
   {q:'O que significa "faze resplandecer o teu rosto"?',
    ops:['Pedir o favor e a presença de Deus, como na bênção de Arão','Pedir que o sol volte a brilhar depois de muitos dias de chuva','Pedir para ver a Deus com os olhos, como viu Moisés'],
    com:'O Senhor faça resplandecer o seu rosto sobre ti (Nm 6:25; Sl 80:3).', refs:'Nm 6:25; Sl 80:3,7,19'},
   {q:'O que a imagem da vinha ensina?',
    com:'Que Israel foi plantado e cuidado por Deus; sem a proteção dele, a vinha é destruída (Sl 80:8-16).', refs:'Sl 80:8-16; Is 5:1-7'},
   {q:'Quem é o "homem da tua destra"?',
    ops:['Aponta para Jesus, o Filho do Homem à direita de Deus','Aponta para Arão, o sumo sacerdote que ficava ao lado de Moisés','Aponta para Golias, o homem que se levantou contra Israel'],
    com:'Seja a tua mão sobre o homem da tua destra, sobre o filho do homem (Sl 80:17; Mc 14:62).', refs:'Sl 80:17; Mc 14:62'}
  ],
  comparar:{t:'a vinha', passagens:[
    {ref:'Sl 80:8', t:'Trouxeste uma vinha do Egito.'},
    {ref:'Is 5:7', t:'A vinha do Senhor dos Exércitos é a casa de Israel.'},
    {ref:'Jo 15:5', t:'Eu sou a videira, vós, as varas.'}],
   q:'O que essas passagens mostram?',
   com:'Israel era a vinha; Jesus é a videira verdadeira, e nós vivemos ligados a ele.'},
  cristo:'O povo pediu: faze resplandecer o teu rosto, e seremos salvos; e esperou o homem da destra de Deus. Jesus é esse Filho do Homem, assentado à direita de Deus (Mc 14:62). Nele, o rosto de Deus brilha sobre nós (2Co 4:6). E ele é a videira verdadeira: quem permanece nele dá muito fruto (Jo 15:5).',
  aplicar:['Ore o refrão do Salmo 80 pela sua família ou igreja.','Pense em como você pode "permanecer na videira" esta semana (oração, Palavra, igreja).']
 }});

/* ===================== Sl 81–84 ===================== */
CAPS.push({...SALOMAO, id:'sl-28', title:'Salmos 81–84: quão amáveis são os teus tabernáculos', ref:'Sl 81–84',
 scenes:[
  {place:'Abre bem a tua boca', ref:'Sl 81–83', bg:'santuario', cue:'alianca', flags:{gente:[{...ASAFE, x:200}]},
   hot:[{n:'boca',x:300,y:240,label:'Deus no meio dos juízes'}], beats:[
    {who:'O Senhor', t:'Eu sou o Senhor, teu Deus, que te tirei da terra do Egito; abre bem a tua boca, e ta encherei.', ref:'Sl 81:10'},
    {game:'lacuna', w:'boca', ops:['porta','mão']},
    {nar:'Deus está na congregação dos poderosos; julga no meio dos deuses. Fazei justiça ao pobre e ao órfão.', ref:'Sl 82:1,3'},
    {game:'texto', q:'O que Deus promete em Salmo 81:10?', ops:['Encher a boca de quem a abrir para ele','Fechar a boca dos inimigos','Dar ouro'], ref:'Sl 81:10', tip:'Como filhotes esperando alimento.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Até o pardal encontrou casa', ref:'Sl 84:1-7', bg:'templo', cue:'alianca', flags:{gente:[{...CORA, x:200}]},
   hot:[{n:'pardal',x:300,y:240,label:'Pelo vale de Baca'}], beats:[
    {who:'Os filhos de Corá', t:'Quão amáveis são os teus tabernáculos, Senhor dos Exércitos! A minha alma está desejosa e desfalece pelos átrios do Senhor.', ref:'Sl 84:1-2'},
    {game:'lacuna', w:'amáveis', ops:['distantes','pesados']},
    {who:'Os filhos de Corá', t:'Até o pardal encontrou casa, e a andorinha, ninho para si, onde ponha seus filhos, até mesmo nos teus altares, Senhor dos Exércitos.', ref:'Sl 84:3'},
    {game:'texto', q:'Que animais o salmista inveja no Salmo 84?', ops:['O pardal e a andorinha que fazem ninho perto do altar','O leão e o urso','As ovelhas'], ref:'Sl 84:3', tip:'Eles moram perto de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um dia nos teus átrios', ref:'Sl 84:8-12', bg:'portas', cue:'alianca', flags:{aberto:true, gloria:true, gente:[{id:'porteiro',nm:'Porteiro',r:'laA',x:200}]},
   hot:[{n:'umdia',x:300,y:240,label:'Porteiro na casa de Deus'}], beats:[
    {who:'Os filhos de Corá', t:'Porque vale mais um dia nos teus átrios do que, em outra parte, mil. Preferiria estar à porta da Casa do meu Deus, a habitar nas tendas da impiedade.', ref:'Sl 84:10'},
    {game:'lacuna', w:'mil', ops:['dez','cem']},
    {nar:'Porque o Senhor Deus é um sol e escudo; o Senhor dará graça e glória; não negará bem algum aos que andam na retidão.', ref:'Sl 84:11'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Eu sou o Senhor, teu Deus','Abre bem a tua boca, e ta encherei','Fazei justiça ao pobre e ao órfão','Quão amáveis são os teus tabernáculos','Até o pardal encontrou casa','Vale mais um dia nos teus átrios'], ref:'Sl 81–84', done:'Deus quer encher o seu povo de bem; e quem o conhece prefere ser porteiro na casa dele a morar em qualquer outro lugar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Porque vale mais um dia nos teus átrios do que, em outra parte, mil', ref:'Sl 84:10'}
  ]}
 ],
 notes:{
  boca:{tipo:'teo', t:'Deus no meio dos juízes', p:['O Salmo 81 era cantado nas festas: Deus lembra que tirou o povo do Egito e promete encher a boca aberta, como um pai alimenta o filho (Sl 81:10). Mas o povo não quis ouvir (Sl 81:11-13).','No Salmo 82, Deus julga os juízes injustos, chamados "deuses" pelo poder que tinham, e manda defender o pobre e o órfão (Sl 82:1-4,6). Jesus citou este salmo em João 10:34-36. O Salmo 83 pede socorro contra a aliança dos inimigos.'], src:'Sl 81; 82; 83; Jo 10:34-36.'},
  pardal:{tipo:'teo', t:'Pelo vale de Baca', p:['Os filhos de Corá, porteiros do templo, cantam a saudade da casa de Deus (Sl 84:1-2; 1Cr 26:1). Até os passarinhos que fazem ninho no templo parecem felizes (Sl 84:3).','Os peregrinos que sobem a Jerusalém passam pelo vale de Baca (talvez "vale do choro" ou de árvores secas) e o transformam em fontes; vão de força em força (Sl 84:5-7).'], src:'1Cr 9:19; 26:1-19; Sl 84:1-7; Mt 10:29-31.'},
  umdia:{tipo:'teo', t:'Porteiro na casa de Deus', p:['"Vale mais um dia nos teus átrios do que mil em outra parte" (Sl 84:10). Os filhos de Corá eram porteiros; o salmista prefere esse serviço humilde perto de Deus a viver nas tendas dos ímpios.','O Senhor é sol (luz, calor, vida) e escudo (proteção), e não nega bem algum aos que andam na retidão (Sl 84:11).'], src:'Sl 27:4; 84:8-12; Jo 14:2-3; Ap 21:3.'}
 },
 endTitle:'Um dia nos teus átrios', endText:'No Salmo 81, Deus diz ao povo: eu sou o Senhor, teu Deus, que te tirei do Egito; abre bem a tua boca, e eu a encherei. No Salmo 82, Deus julga os juízes e manda defender o pobre e o órfão. No Salmo 84, os filhos de Corá cantam a saudade da casa de Deus: como são amáveis as tuas moradas, Senhor dos Exércitos! A minha alma deseja os teus átrios. Até o pardal e a andorinha encontraram ninho perto do teu altar. Vale mais um dia na tua casa do que mil em outro lugar; prefiro ser porteiro na casa do meu Deus a morar nas tendas dos ímpios. O Senhor é sol e escudo.',
 events:[['Eu sou o Senhor, teu Deus','Sl 81:10'],['Abre bem a tua boca','Sl 81:10'],['Deus julga os juízes','Sl 82:1'],['Quão amáveis','Sl 84:1'],['Até o pardal encontrou casa','Sl 84:3'],['Um dia nos teus átrios','Sl 84:10']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Na casa de meu Pai há muitas moradas.','Jo 14:2'],['Não se vendem dois passarinhos por um ceitil? E nenhum deles cairá em terra sem a vontade de vosso Pai.','Mt 10:29'],['Eis aqui o tabernáculo de Deus com os homens.','Ap 21:3']]},
 promessa:{t:'O Senhor não negará bem algum aos que andam na retidão', ref:'Sl 84:11'},
 versiculo:{v:'Porque vale mais um dia nos teus átrios do que, em outra parte, mil', ref:'Sl 84:10'},
 conversa:['O que Deus promete em Sl 81:10?','Quem encontrou casa no templo? (Sl 84:3)','Quanto vale um dia nos átrios de Deus? (Sl 84:10)'],
 read:'Leiam o Salmo 84 e João 14:1-3. Perguntem: eu sinto saudade da presença de Deus?',
 estudo:{
  leitura:'1 Crônicas 26:1-19; Salmos 81–84; Mateus 10:29-31; João 10:34-36; 14:1-3; Apocalipse 21:1-4',
  interpretar:[
   {q:'O que Deus queria fazer pelo povo no Salmo 81?',
    ops:['Enchê-lo de bem, se o povo o ouvisse','Fazê-lo voltar ao Egito, se não obedecesse','Deixá-lo viver sem lei nem sacerdotes'],
    com:'Abre bem a tua boca, e ta encherei. Mas o meu povo não quis ouvir a minha voz (Sl 81:10-11).', refs:'Sl 81:10-16'},
   {q:'Por que o salmista inveja o pardal e a andorinha?',
    com:'Porque eles moram perto do altar de Deus, e ele deseja estar sempre na presença do Senhor (Sl 84:2-4).', refs:'Sl 84:1-4'},
   {q:'O que significa preferir "estar à porta" da casa de Deus?',
    ops:['Que o serviço mais humilde perto de Deus vale mais que tudo longe dele','Que é melhor visitar a casa de Deus depressa e voltar logo para a própria casa','Que os porteiros do templo ganhavam mais que os outros levitas'],
    com:'Preferiria estar à porta da Casa do meu Deus, a habitar nas tendas da impiedade (Sl 84:10).', refs:'Sl 84:10-12'}
  ],
  comparar:{t:'a casa de Deus', passagens:[
    {ref:'Sl 84:10', t:'Vale mais um dia nos teus átrios do que, em outra parte, mil.'},
    {ref:'Sl 27:4', t:'Que possa morar na Casa do Senhor todos os dias da minha vida.'},
    {ref:'Jo 14:2', t:'Na casa de meu Pai há muitas moradas.'}],
   q:'O que essas passagens mostram?',
   com:'O desejo de morar com Deus atravessa os salmos e é respondido por Jesus.'},
  cristo:'O salmista suspirava pelos átrios de Deus e preferia ser porteiro na sua casa. Jesus é o caminho para essa casa: na casa de meu Pai há muitas moradas; vou preparar-vos lugar (Jo 14:2). Ele cuida até dos pardais (Mt 10:29), e no fim o tabernáculo de Deus estará com os homens para sempre (Ap 21:3).',
  aplicar:['Agradeça a Deus pelo privilégio de estar na igreja e sirva em algo simples nela.','Ore o Salmo 81:10: abra a sua "boca" para pedir a Deus o que você precisa.']
 }});

})();
