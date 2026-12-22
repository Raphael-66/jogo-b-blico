/* Deuteronômio capítulo por capítulo, lote 2: Dt 6 – 11. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, ARAO = {id:'arao', nm:'Arão', r:'laE'};
const PAI = {id:'pai', nm:'Pai', r:'laD'}, FILHO = {id:'filho', nm:'Filho', s:.7, b:false, r:'laC'};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200},{id:'hebreus',nm:'Hebreia',k:'woman',r:'laE',x:260}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Dt 6 ===================== */
CAPS.push({...ERA, id:'dt-06', title:'Deuteronômio 6: ouve, Israel', ref:'Dt 6',
 scenes:[
  {place:'O Senhor é o único Senhor', ref:'Dt 6:4-5', bg:'arraial', cue:'alianca', flags:{gente:[{...MOI, x:200}]},
   hot:[{n:'shema',x:300,y:240,label:'Ouve'}], beats:[
    {who:'Moisés', t:'Ouve, Israel, o Senhor, nosso Deus, é o único Senhor. Amarás, pois, o Senhor, teu Deus, de todo o teu coração, e de toda a tua alma, e de todo o teu poder.', ref:'Dt 6:4-5'},
    {game:'lacuna', w:'único', ops:['primeiro','maior']},
    {game:'texto', q:'Com o que Israel devia amar a Deus?', ops:['Todo o coração, toda a alma e todo o poder','Só com as ofertas','Só no sábado'], ref:'Dt 6:5', tip:'Inteiro, sem reservas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Na tua casa e no caminho', ref:'Dt 6:6-9', bg:'tendas', cue:'sonho', flags:{gente:[{...PAI, x:150},{...FILHO, x:220},{id:'mae',nm:'Mãe',k:'woman',r:'laE',x:290}]},
   hot:[{n:'casa',x:300,y:250,label:'Nos umbrais'}], beats:[
    {who:'Moisés', t:'E estas palavras que hoje te ordeno estarão no teu coração; e as intimarás a teus filhos e delas falarás assentado em tua casa, e andando pelo caminho, e deitando-te, e levantando-te.', ref:'Dt 6:6-7'},
    {game:'lacuna', w:'filhos', ops:['vizinhos','reis']},
    {game:'classificar', prompt:'Onde a palavra devia estar?', cats:['Lugar que Moisés cita','Não citado'], ref:'Dt 6:6-9', done:'A palavra devia ocupar a vida toda: coração, casa, caminho, de manhã à noite.', items:[
      {t:'No coração', c:'Lugar que Moisés cita', ref:'Dt 6:6'},
      {t:'Andando pelo caminho', c:'Lugar que Moisés cita', ref:'Dt 6:7'},
      {t:'Nos umbrais da casa', c:'Lugar que Moisés cita', ref:'Dt 6:9'},
      {t:'Só no tabernáculo', c:'Não citado', ref:'Dt 6:7'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Quando teu filho te perguntar', ref:'Dt 6:10-25', bg:'tendas', cue:'alianca', flags:{gente:[{...PAI, x:170},{...FILHO, x:240}]},
   hot:[{n:'filho',x:300,y:240,label:'Que testemunhos são estes?'}], beats:[
    {who:'Moisés', t:'Guarda-te, que te não esqueças do Senhor, que te tirou da terra do Egito. O Senhor, teu Deus, temerás, e a ele servirás.', ref:'Dt 6:12-13'},
    {game:'lacuna', w:'servirás', ops:['venderás','esquecerás']},
    {nar:'Quando teu filho te perguntar: que testemunhos são estes? Então, dirás a teu filho: éramos servos de Faraó no Egito; porém o Senhor nos tirou com mão forte.', ref:'Dt 6:20-21'},
    {game:'ordem', prompt:'Ponha a resposta ao filho em ordem.', items:['Éramos servos de Faraó','O Senhor nos tirou com mão forte','Deus fez sinais grandes no Egito','Ele nos trouxe para nos dar a terra','Ele nos mandou guardar estes estatutos','Para o nosso bem, todos os dias'], ref:'Dt 6:20-25', done:'A lei se explica pela história da salvação: primeiro o que Deus fez, depois o que ele pede.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ouve, Israel, o Senhor, nosso Deus, é o único Senhor', ref:'Dt 6:4'}
  ]}
 ],
 notes:{
  shema:{tipo:'teo', t:'Ouve', p:['"Ouve" em hebraico é shemá: o nome dessa confissão, que os judeus recitam de manhã e à noite. Ela afirma que o Senhor é um só e pede amor inteiro: coração, alma e força (Dt 6:4-5).','Henry diz que é melhor ter uma fonte do que mil cisternas, um Deus todo-suficiente do que mil amigos insuficientes. Jesus chamou este de o primeiro e grande mandamento (Mc 12:29-30).'], src:'Dt 6:4-5; Mc 12:28-34; 1Co 8:6; Matthew Henry, Comentário sobre Deuteronômio 6.'},
  casa:{tipo:'hist', t:'Nos umbrais', p:['As palavras deviam estar no coração e na conversa de todo dia: em casa, no caminho, ao deitar e ao levantar (Dt 6:6-7). Henry vê aqui os meios para manter viva a religião no coração e na casa.','Os judeus passaram a usar filactérios (caixinhas com textos no braço e na testa) e a mezuzá (o texto num estojo no batente da porta), cumprindo literalmente Dt 6:8-9. Jesus criticou quem os alargava para se exibir (Mt 23:5).'], src:'Dt 6:6-9; 11:18-20; Mt 23:5; Ef 6:4; Matthew Henry, Comentário sobre Deuteronômio 6.'},
  filho:{tipo:'teo', t:'Que testemunhos são estes?', p:['Na terra boa, com casas que não construíram e vinhas que não plantaram, o perigo seria esquecer (Dt 6:10-12). Jesus respondeu ao diabo citando este capítulo: ao Senhor teu Deus adorarás e só a ele servirás (Dt 6:13; Mt 4:10); e não tentarás o Senhor (Dt 6:16; Mt 4:7).','Quando o filho perguntasse o porquê da lei, o pai devia contar a história: éramos servos, e o Senhor nos tirou (Dt 6:20-21). A fé se ensina contando o que Deus fez.'], src:'Dt 6:10-25; Mt 4:7,10; Sl 78:1-7.'}
 },
 endTitle:'Ouve, Israel', endText:'Moisés deu a confissão central de Israel: o Senhor nosso Deus é o único Senhor; amarás o Senhor teu Deus de todo o coração, alma e força. Essas palavras deviam estar no coração, nas conversas com os filhos, em casa e no caminho, nas mãos e nos umbrais. Na fartura, não deviam esquecer quem os tirou do Egito. E quando o filho perguntasse, o pai contaria a história da salvação.',
 events:[['Ouve, Israel','Dt 6:4'],['De todo o teu coração','Dt 6:5'],['Ensina a teus filhos','Dt 6:7'],['Nos umbrais da casa','Dt 6:9'],['Não te esqueças do Senhor','Dt 6:12'],['Quando teu filho perguntar','Dt 6:20']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O primeiro de todos os mandamentos é: Ouve, Israel, o Senhor, nosso Deus, é o único Senhor.','Mc 12:29'],['Ao Senhor, teu Deus, adorarás e só a ele servirás.','Mt 4:10'],['Criai-os na doutrina e admoestação do Senhor.','Ef 6:4']]},
 promessa:{t:'Quem guarda a palavra de Deus vive bem, ele e seus filhos', ref:'Dt 6:2-3,24'},
 versiculo:{v:'Ouve, Israel, o Senhor, nosso Deus, é o único Senhor', ref:'Dt 6:4'},
 conversa:['O que diz o Shemá? (Dt 6:4-5)','Onde a palavra devia estar? (Dt 6:6-9)','O que o pai devia responder ao filho? (Dt 6:20-21)'],
 read:'Leiam Deuteronômio 6:4-9 juntos, em voz alta. Perguntem: como falar de Deus em casa e no caminho esta semana?',
 estudo:{
  leitura:'Deuteronômio 6; Salmo 78:1-7; Mateus 4:1-11; Marcos 12:28-34; Efésios 6:1-4',
  interpretar:[
   {q:'O que significa "o Senhor é o único Senhor"?',
    ops:['Só ele é Deus e merece todo o amor','Que ele é o primeiro de muitos deuses','Que ele só cuida de Israel'],
    com:'Num mundo de muitos deuses, Israel confessa um só (Dt 6:4). Por isso o amor também é inteiro, sem dividir o coração (Dt 6:5).', refs:'Dt 6:4-5; Is 45:5; 1Co 8:4-6'},
   {q:'Onde se aprende a fé, segundo Dt 6?',
    com:'Em casa, no caminho, ao deitar e ao levantar (Dt 6:7). A família é a primeira escola da fé; os pais contam e vivem a palavra.', refs:'Dt 6:6-9,20-25; 2Tm 1:5; 3:15'},
   {q:'Como Jesus usou Deuteronômio 6?',
    ops:['Respondeu à tentação e resumiu a lei com ele','Mostrou que aquela lei já não tinha valor algum','Leu o capítulo inteiro na sinagoga de Nazaré'],
    com:'Contra o diabo, citou Dt 6:13 e 6:16 (Mt 4:7,10); e chamou Dt 6:4-5 de primeiro mandamento (Mc 12:29-30).', refs:'Mt 4:7,10; Mc 12:29-30'}
  ],
  comparar:{t:'o primeiro mandamento', passagens:[
    {ref:'Dt 6:5', t:'Amarás, pois, o Senhor, teu Deus, de todo o teu coração.'},
    {ref:'Mc 12:30', t:'Amarás, pois, ao Senhor, teu Deus, de todo o teu coração.'},
    {ref:'1Jo 4:19', t:'Nós o amamos a ele porque ele nos amou primeiro.'}],
   q:'O que essas passagens mostram?',
   com:'O mandamento de amar a Deus atravessa a Bíblia; e o amor nasce da resposta ao amor dele.'},
  cristo:'Jesus chamou o Shemá de primeiro mandamento e o viveu perfeitamente: amou o Pai de todo o coração até a cruz. No deserto, quando foi tentado, respondeu com Deuteronômio 6. Nele, que nos amou primeiro, aprendemos a amar a Deus (1Jo 4:19).',
  aplicar:['Escolha um momento fixo do dia (refeição, caminho) para falar de Deus com a família.','Conte a alguém, como o pai em Dt 6:21, o que Deus fez por você.']
 }});

/* ===================== Dt 7 ===================== */
CAPS.push({...ERA, id:'dt-07', title:'Deuteronômio 7: um povo santo, escolhido por amor', ref:'Dt 7',
 scenes:[
  {place:'Não farás concerto com eles', ref:'Dt 7:1-6', bg:'arraial', cue:'luto', flags:{gente:[{...MOI, x:180}]},
   hot:[{n:'santo',x:300,y:240,label:'Povo santo'}], beats:[
    {who:'Moisés', t:'Porque povo santo és ao Senhor, teu Deus; o Senhor, teu Deus, te escolheu, para que lhe fosses o seu povo próprio, de todos os povos que sobre a terra há.', ref:'Dt 7:6'},
    {game:'lacuna', w:'santo', ops:['grande','rico']},
    {game:'texto', q:'Por que Israel não devia se misturar com os cultos de Canaã?', ops:['Porque era povo santo, separado para Deus','Porque os cananeus eram poucos','Porque não tinham a mesma língua'], ref:'Dt 7:4-6', tip:'O perigo era desviar o coração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Porque o Senhor vos amava', ref:'Dt 7:7-11', bg:'tendas', cue:'sonho', flags:{gente:HEB.map((h,i) => ({...h, x:130 + i*70}))},
   hot:[{n:'amor',x:300,y:240,label:'O menor de todos'}], beats:[
    {who:'Moisés', t:'O Senhor não tomou prazer em vós, nem vos escolheu, porque a vossa multidão era mais do que a de todos os outros povos, pois vós éreis menos em número do que todos os povos; mas porque o Senhor vos amava.', ref:'Dt 7:7-8'},
    {game:'lacuna', w:'amava', ops:['temia','pagava']},
    {nar:'Saberás, pois, que o Senhor, teu Deus, é Deus, o Deus fiel, que guarda o concerto e a misericórdia até mil gerações aos que o amam e guardam os seus mandamentos.', ref:'Dt 7:9'},
    {game:'texto', q:'Por que Deus escolheu Israel?', ops:['Porque os amava e guardou o juramento aos pais','Porque eram muitos','Porque eram melhores'], ref:'Dt 7:7-8', tip:'Eram o menor de todos os povos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pouco a pouco', ref:'Dt 7:12-26', bg:'jordao', cue:'alianca', flags:{gente:[{...MOI, x:150},...HEB.slice(0,2).map((h,i) => ({...h, x:240 + i*60}))]},
   hot:[{n:'pouco',x:300,y:240,label:'Não de uma vez'}], beats:[
    {who:'Moisés', t:'E o Senhor, teu Deus, lançará fora estas nações de diante de ti, pouco a pouco; não poderás destruí-las de pronto, para que as feras do campo se não multipliquem contra ti.', ref:'Dt 7:22'},
    {game:'lacuna', w:'pouco', ops:['logo','nunca']},
    {game:'ordem', prompt:'Ponha o ensino do capítulo em ordem.', items:['Não façais aliança com os povos','Derrubai os seus altares','Sois povo santo, escolhido','Escolhidos por amor, não por número','Deus é fiel por mil gerações','Ele vencerá pouco a pouco'], ref:'Dt 7', done:'A santidade nasce da escolha amorosa de Deus, e a vitória vem no ritmo dele.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor, teu Deus, é Deus, o Deus fiel, que guarda o concerto e a misericórdia', ref:'Dt 7:9'}
  ]}
 ],
 notes:{
  santo:{tipo:'teo', t:'Povo santo', p:['Deus mandou destruir os altares e imagens de Canaã e proibiu casamentos com os seus povos, não por raça, mas porque desviariam o coração para outros deuses (Dt 7:3-5). Raabe e Rute, estrangeiras que se voltaram ao Senhor, foram recebidas.','Henry observa que tudo o que nos leva a uma armadilha nos traz debaixo de maldição. "Povo santo" quer dizer separado para Deus (Dt 7:6); Pedro aplica o título à igreja (1Pe 2:9).'], src:'Dt 7:1-6; Js 2; Rt 1:16; 2Co 6:14-18; 1Pe 2:9; Matthew Henry, Comentário sobre Deuteronômio 7.'},
  amor:{tipo:'teo', t:'O menor de todos', p:['Deus não escolheu Israel por ser grande, mas porque o amou e quis guardar o juramento feito aos pais (Dt 7:7-8). A razão do amor está em quem ama.','Ele é o Deus fiel, que guarda a aliança e a misericórdia por mil gerações aos que o amam (Dt 7:9). Paulo diz o mesmo da igreja: Deus escolheu as coisas fracas do mundo (1Co 1:26-29).'], src:'Dt 7:7-11; 10:15; 1Co 1:26-29; Ef 1:4-5.'},
  pouco:{tipo:'teo', t:'Não de uma vez', p:['Deus expulsaria os povos pouco a pouco, para a terra não ficar deserta e cheia de feras (Dt 7:22; Êx 23:29-30). A conquista teria um ritmo, o de Deus.','Henry aplica à vida cristã: a obra da santificação avança aos poucos, mas no fim haverá vitória completa.'], src:'Êx 23:29-30; Dt 7:17-26; Fp 1:6; Matthew Henry, Comentário sobre Deuteronômio 7.'}
 },
 endTitle:'Escolhidos por amor', endText:'Moisés mandou não fazer aliança com os povos de Canaã nem com os seus deuses, porque Israel era povo santo, separado para Deus. E explicou o motivo: Deus não os escolheu por serem muitos, pois eram o menor de todos os povos, mas porque os amava e guardava o juramento feito aos pais. Ele é o Deus fiel por mil gerações, e expulsaria as nações pouco a pouco.',
 events:[['Não farás aliança','Dt 7:2'],['Derrubai os altares','Dt 7:5'],['Povo santo','Dt 7:6'],['Porque o Senhor vos amava','Dt 7:8'],['O Deus fiel por mil gerações','Dt 7:9'],['Pouco a pouco','Dt 7:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Mas vós sois a geração eleita, o sacerdócio real, a nação santa.','1Pe 2:9'],['Deus escolheu as coisas loucas deste mundo para confundir as sábias.','1Co 1:27'],['Aquele que em vós começou a boa obra a aperfeiçoará.','Fp 1:6']]},
 promessa:{t:'Deus guarda a aliança e a misericórdia por mil gerações', ref:'Dt 7:9'},
 versiculo:{v:'O Senhor, teu Deus, é Deus, o Deus fiel, que guarda o concerto e a misericórdia', ref:'Dt 7:9'},
 conversa:['O que significa "povo santo"? (Dt 7:6)','Por que Deus escolheu Israel? (Dt 7:7-8)','Por que a vitória seria pouco a pouco? (Dt 7:22)'],
 read:'Leiam Deuteronômio 7:6-9 e 1 Pedro 2:9-10. Perguntem: o que significa ser escolhido por amor?',
 estudo:{
  leitura:'Deuteronômio 7; 1 Coríntios 1:26-31; Efésios 1:3-6; 1 Pedro 2:9-10',
  interpretar:[
   {q:'Por que o casamento com os cananeus era proibido?',
    ops:['Porque desviaria o coração para outros deuses','Porque os cananeus eram pobres e não tinham terras','Porque os casamentos deviam ser só dentro da família'],
    com:'Fariam desviar teus filhos de mim (Dt 7:4). A questão era a fé; estrangeiras convertidas, como Rute, foram acolhidas.', refs:'Dt 7:3-4; Rt 1:16; 2Co 6:14'},
   {q:'O que Dt 7:7-8 ensina sobre a escolha de Deus?',
    com:'Que ela não se baseia no valor do escolhido, mas no amor e na fidelidade de quem escolhe. Ninguém pode se orgulhar (1Co 1:29).', refs:'Dt 7:7-8; 1Co 1:26-31'},
   {q:'Que consolo há em "pouco a pouco"?',
    ops:['A vitória é certa, mesmo que gradual','A vitória depende de ter bastante paciência','A demora prova que Deus se cansou'],
    com:'Deus tinha razões para o ritmo (Dt 7:22). Assim também na santificação: a obra começada será completada (Fp 1:6).', refs:'Dt 7:22; Fp 1:6'}
  ],
  comparar:{t:'escolhidos', passagens:[
    {ref:'Dt 7:7-8', t:'Não... porque a vossa multidão era mais... mas porque o Senhor vos amava.'},
    {ref:'Ef 1:4', t:'Como também nos elegeu nele antes da fundação do mundo.'},
    {ref:'1Pe 2:9', t:'Vós sois a geração eleita, o sacerdócio real, a nação santa.'}],
   q:'O que essas passagens mostram?',
   com:'A escolha de Israel por amor se estende à igreja em Cristo: eleitos por graça, para ser santos.'},
  cristo:'Deus escolheu Israel por puro amor e o chamou povo santo. Em Cristo, ele nos escolheu antes da fundação do mundo (Ef 1:4) e nos fez nação santa (1Pe 2:9). A obra que começou em nós, ele mesmo vai completar, pouco a pouco, até o dia de Cristo (Fp 1:6).',
  aplicar:['Agradeça a Deus por ter amado você antes de qualquer mérito.','Que "altar" (hábito, ídolo) precisa ser derrubado na sua vida?']
 }});

/* ===================== Dt 8 ===================== */
CAPS.push({...ERA, id:'dt-08', title:'Deuteronômio 8: não só de pão viverá o homem', ref:'Dt 8',
 scenes:[
  {place:'Te humilhou e te deu maná', ref:'Dt 8:1-6', bg:'arraial', cue:'sonho', flags:{mana:true, gente:HEB.map((h,i) => ({...h, x:130 + i*70}))},
   hot:[{n:'pao',x:300,y:290,label:'Toda palavra'}], beats:[
    {who:'Moisés', t:'E te humilhou, e te deixou ter fome, e te sustentou com o maná, para te dar a entender que o homem não viverá só de pão, mas que de tudo o que sai da boca do Senhor viverá o homem.', ref:'Dt 8:3'},
    {game:'lacuna', w:'pão', ops:['água','ouro']},
    {nar:'Nunca se envelheceu a tua veste sobre ti, nem se inchou o teu pé estes quarenta anos.', ref:'Dt 8:4'},
    {game:'texto', q:'Para que Deus deixou o povo ter fome e deu o maná?', ops:['Para ensinar que se vive da palavra de Deus','Para castigar sem propósito','Para testar Moisés'], ref:'Dt 8:3', tip:'Pão vindo da boca do Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Uma boa terra', ref:'Dt 8:7-10', bg:'campina', cue:'abraao', flags:{gente:HEB.slice(0,2).map((h,i) => ({...h, x:170 + i*80}))},
   hot:[{n:'terra',x:300,y:260,label:'Trigo, cevada e vides'}], beats:[
    {who:'Moisés', t:'Porque o Senhor, teu Deus, te mete numa boa terra, terra de ribeiros de águas, de fontes e de abismos que saem dos vales e das montanhas; terra de trigo e cevada, e de vides, e figueiras, e romeiras; terra de oliveiras, de azeite e mel.', ref:'Dt 8:7-8'},
    {game:'lacuna', w:'trigo', ops:['sal','areia']},
    {nar:'Quando, pois, tiveres comido e fores farto, louvarás ao Senhor, teu Deus, pela boa terra que te deu.', ref:'Dt 8:10'},
    {game:'classificar', prompt:'O que havia na boa terra?', cats:['Citado em Dt 8','Não citado'], ref:'Dt 8:7-9', done:'Sete frutos da terra, água e até metais: uma terra muito diferente do deserto.', items:[
      {t:'Trigo e cevada', c:'Citado em Dt 8', ref:'Dt 8:8'},
      {t:'Oliveiras, azeite e mel', c:'Citado em Dt 8', ref:'Dt 8:8'},
      {t:'Pedras de ferro e montes de cobre', c:'Citado em Dt 8', ref:'Dt 8:9'},
      {t:'Rios de ouro', c:'Não citado', ref:'Dt 8:7-9'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ele é o que te dá força', ref:'Dt 8:11-20', bg:'campina', cue:'alianca', flags:{gente:[{...MOI, x:180}]},
   hot:[{n:'forca',x:300,y:240,label:'A minha força?'}], beats:[
    {who:'Moisés', t:'E não digas no teu coração: a minha força e a fortaleza da minha mão me adquiriram este poder. Antes, te lembrarás do Senhor, teu Deus, que ele é o que te dá força para adquirires poder.', ref:'Dt 8:17-18'},
    {game:'lacuna', w:'força', ops:['terra','sorte']},
    {game:'ordem', prompt:'Ponha o perigo da fartura em ordem.', items:['Comer e ficar farto','Edificar boas casas','Multiplicar o gado e a prata','O coração se eleva','Esquecer o Senhor','Dizer: a minha força me deu isto'], ref:'Dt 8:12-17', done:'A fartura sem gratidão leva ao orgulho, e o orgulho ao esquecimento de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O homem não viverá só de pão, mas de tudo o que sai da boca do Senhor', ref:'Dt 8:3'}
  ]}
 ],
 notes:{
  pao:{tipo:'teo', t:'Toda palavra', p:['Deus conduziu o povo quarenta anos no deserto para o humilhar e provar o que havia no coração (Dt 8:2). O maná ensinava a depender da palavra de Deus dia a dia (Dt 8:3).','Nem as roupas se gastaram nem os pés incharam (Dt 8:4). Como um pai corrige o filho, assim Deus corrigia o povo (Dt 8:5). Jesus, com fome no deserto, respondeu ao diabo com este versículo (Mt 4:4).'], src:'Êx 16; Dt 8:1-6; Mt 4:4; Hb 12:5-11.'},
  terra:{tipo:'hist', t:'Trigo, cevada e vides', p:['Os sete produtos de Dt 8:8, trigo, cevada, vinha, figo, romã, azeite e mel (de tâmaras), são até hoje chamados de "sete espécies" da terra de Israel.','A terra tinha fontes e ribeiros, ao contrário do Egito, que dependia do Nilo, e minas de ferro e cobre na Arabá (Dt 8:7-9). Em Timna e Feinan há minas antigas de cobre.'], src:'Dt 8:7-10; 11:10-12.'},
  forca:{tipo:'teo', t:'A minha força?', p:['O perigo da terra boa seria esquecer Deus na fartura e dizer: foi a minha força que me deu isso (Dt 8:12-17).','Moisés corrige: é ele que te dá força para adquirir riqueza (Dt 8:18). Paulo pergunta: que tens tu que não tenhas recebido? (1Co 4:7). Jesus contou a parábola do rico que só pensava em celeiros (Lc 12:16-21).'], src:'Dt 8:11-20; Pv 30:8-9; Lc 12:16-21; 1Co 4:7; 1Tm 6:17.'}
 },
 endTitle:'Não só de pão', endText:'Moisés lembrou que Deus conduziu o povo quarenta anos no deserto para o humilhar e provar, deixando-o ter fome e dando o maná, para ensinar que o homem não vive só de pão, mas de toda palavra que sai da boca do Senhor. Agora ia levá-los a uma boa terra, de trigo, vinhas e azeite. Na fartura, deviam louvar a Deus e nunca dizer: foi a minha força que me deu isto.',
 events:[['Quarenta anos para provar o coração','Dt 8:2'],['Não só de pão','Dt 8:3'],['A veste não envelheceu','Dt 8:4'],['Uma boa terra','Dt 8:7'],['Louvarás ao Senhor','Dt 8:10'],['Ele te dá força','Dt 8:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Nem só de pão viverá o homem, mas de toda a palavra que sai da boca de Deus.','Mt 4:4'],['E que tens tu que não tenhas recebido?','1Co 4:7'],['Manda aos ricos deste mundo que não sejam altivos.','1Tm 6:17']]},
 promessa:{t:'Deus sustenta com o pão e com a sua palavra', ref:'Dt 8:3-4; Mt 4:4'},
 versiculo:{v:'O homem não viverá só de pão, mas de tudo o que sai da boca do Senhor', ref:'Dt 8:3'},
 conversa:['O que o maná ensinava? (Dt 8:3)','O que havia na boa terra? (Dt 8:8-9)','Qual o perigo da fartura? (Dt 8:17)'],
 read:'Leiam Deuteronômio 8:2-3,17-18 e Mateus 4:1-4. Perguntem: do que eu tenho vivido?',
 estudo:{
  leitura:'Deuteronômio 8; Mateus 4:1-4; Lucas 12:15-21; 1 Coríntios 4:7; 1 Timóteo 6:6-10,17-19',
  interpretar:[
   {q:'Por que Deus deixou o povo passar fome?',
    ops:['Para humilhar, provar e ensinar a viver da palavra','Para castigar os que tinham saído do Egito com ouro','Para que as crianças crescessem fortes no deserto'],
    com:'Para te humilhar, para te tentar, para saber o que estava no teu coração (Dt 8:2-3).', refs:'Dt 8:2-3; Hb 12:10-11'},
   {q:'Como Jesus usou Dt 8:3?',
    com:'Com fome, depois de quarenta dias no deserto, respondeu ao diabo: nem só de pão viverá o homem (Mt 4:4). Onde Israel murmurou, Jesus confiou.', refs:'Mt 4:1-4'},
   {q:'O que é perigoso na prosperidade?',
    ops:['Esquecer que Deus dá a força e achar que tudo veio de nós','Ter mais gado do que é possível alimentar e perder parte dele na seca','Dar aos pobres mais do que se deve e acabar sem nada para a família'],
    com:'A minha força me adquiriu este poder (Dt 8:17). O antídoto é lembrar e louvar (Dt 8:10,18).', refs:'Dt 8:10-18; 1Tm 6:17'}
  ],
  comparar:{t:'o pão', passagens:[
    {ref:'Dt 8:3', t:'O homem não viverá só de pão.'},
    {ref:'Mt 4:4', t:'Nem só de pão viverá o homem, mas de toda a palavra que sai da boca de Deus.'},
    {ref:'Jo 6:35', t:'Eu sou o pão da vida.'}],
   q:'O que essas passagens mostram?',
   com:'O maná ensinava a depender de Deus; Jesus venceu a tentação com essa palavra e se ofereceu como o pão da vida.'},
  cristo:'Israel foi provado quarenta anos e murmurou. Jesus foi provado quarenta dias e venceu citando Deuteronômio 8:3 (Mt 4:4). Ele é o Filho fiel onde Israel falhou, e é o próprio pão do céu que dá vida ao mundo (Jo 6:33-35).',
  aplicar:['Antes de comer hoje, agradeça e leia um versículo: viva da palavra.','Em que você tem dito "foi a minha força"? Devolva a glória a Deus.']
 }});

/* ===================== Dt 9:1 – 10:11 ===================== */
CAPS.push({...ERA, id:'dt-09', title:'Deuteronômio 9–10: não por causa da tua justiça', ref:'Dt 9:1 – 10:11',
 scenes:[
  {place:'Povo obstinado', ref:'Dt 9:1-6', bg:'jordao', cue:'luto', flags:{gente:[{...MOI, x:150},...HEB.slice(0,2).map((h,i) => ({...h, x:240 + i*60}))]},
   hot:[{n:'justica',x:300,y:240,label:'Não pela tua justiça'}], beats:[
    {who:'Moisés', t:'Não por causa da tua justiça, nem pela retidão do teu coração, entras a possuir a sua terra, mas, pela impiedade destas nações, o Senhor, teu Deus, as lança fora de diante de ti; porque povo obstinado és.', ref:'Dt 9:5-6'},
    {game:'lacuna', w:'justiça', ops:['força','idade']},
    {game:'texto', q:'Por que Israel ia receber a terra?', ops:['Pela promessa aos pais e pelo juízo sobre a impiedade das nações','Porque Israel era justo','Porque Israel era forte'], ref:'Dt 9:4-5', tip:'Não por mérito próprio.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O bezerro e as tábuas quebradas', ref:'Dt 9:7-21', bg:'sinai', cue:'luto', flags:{bezerro:true, quebradas:true, gente:[{...MOI, x:120},{...ARAO, x:220}]},
   hot:[{n:'bezerro',x:220,y:260,label:'Quebrei-as'}], beats:[
    {who:'Moisés', t:'Olhei, e eis que havíeis pecado contra o Senhor, vosso Deus; vos tínheis feito um bezerro de fundição. Então, peguei das duas tábuas, e as arrojei das minhas mãos, e as quebrei aos vossos olhos.', ref:'Dt 9:16-17'},
    {game:'lacuna', w:'bezerro', ops:['altar','muro']},
    {nar:'E me prostrei perante o Senhor, como antes, quarenta dias e quarenta noites; pão não comi e água não bebi, por causa de todo o vosso pecado.', ref:'Dt 9:18'},
    {game:'texto', q:'O que Moisés fez depois de quebrar as tábuas?', ops:['Prostrou-se quarenta dias e quarenta noites, intercedendo','Voltou ao Egito','Fez outro bezerro'], ref:'Dt 9:18-19', tip:'Ele orou por Israel e por Arão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Lavra duas tábuas', ref:'Dt 10:1-11', bg:'sinai', cue:'alianca', flags:{tabuas:true, gente:[{...MOI, x:200}]},
   hot:[{n:'arca',x:300,y:250,label:'Na arca'}], beats:[
    {who:'O Senhor', t:'Lavra duas tábuas de pedra, como as primeiras, e sobe a mim a este monte, e faze uma arca de madeira. E naquelas tábuas escreverei as palavras que estavam nas primeiras, que quebraste, e as porás na arca.', ref:'Dt 10:1-2'},
    {game:'lacuna', w:'arca', ops:['tenda','cova']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Moisés recebe as tábuas no monte','O povo faz o bezerro','Moisés quebra as tábuas','Quarenta dias de intercessão','Deus manda lavrar novas tábuas','As tábuas vão para a arca'], ref:'Dt 9–10', done:'O povo quebrou a aliança; Deus, pela intercessão de Moisés, a renovou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não por causa da tua justiça, nem pela retidão do teu coração', ref:'Dt 9:5'}
  ]}
 ],
 notes:{
  justica:{tipo:'teo', t:'Não pela tua justiça', p:['Moisés repete três vezes: não é por causa da tua justiça (Dt 9:4-6). Israel receberia a terra por dois motivos: a impiedade dos cananeus e a promessa aos patriarcas.','Henry diz que é pela maldade daquelas nações que Deus as expulsa. Os cananeus não foram julgados por serem estrangeiros, mas pela maldade acumulada (Gn 15:16; Lv 18:24-25).'], src:'Gn 15:16; Lv 18:24-28; Dt 9:1-6; Tt 3:5; Matthew Henry, Comentário sobre Deuteronômio 9.'},
  bezerro:{tipo:'hist', t:'Quebrei-as', p:['Moisés lembra o bezerro de ouro com detalhes: as tábuas quebradas diante do povo, o bezerro queimado, moído e lançado no ribeiro (Dt 9:16-21). Também lembra Taberá, Massá, Quibrote-Hataavá e Cades: povo rebelde desde o primeiro dia (Dt 9:22-24).','Moisés intercedeu quarenta dias e quarenta noites, até por Arão (Dt 9:18-20,25-29). Henry exorta a atribuir toda a vitória, toda a glória e todo o louvor a quem é o único que salva.'], src:'Êx 32–34; Dt 9:7-29; Sl 106:19-23; Matthew Henry, Comentário sobre Deuteronômio 9.'},
  arca:{tipo:'teo', t:'Na arca', p:['Deus mandou lavrar novas tábuas e fazer uma arca para guardá-las (Dt 10:1-5). A lei ficou dentro da arca, debaixo do propiciatório, onde se aspergia o sangue da expiação.','A aliança quebrada foi renovada pela graça. Deus também separou a tribo de Levi para levar a arca e abençoar em seu nome (Dt 10:8-9).'], src:'Êx 25:16-22; 34:1-4; Dt 10:1-11; Hb 9:4-5.'}
 },
 endTitle:'Não pela tua justiça', endText:'Moisés advertiu: Israel entraria na terra não por ser justo, mas pela maldade das nações e pela promessa aos pais; era um povo obstinado. Lembrou o bezerro de ouro, as tábuas quebradas e os quarenta dias em que se prostrou intercedendo pelo povo e por Arão. Deus ouviu, mandou lavrar novas tábuas e escreveu de novo as mesmas palavras, que foram guardadas na arca.',
 events:[['Não por tua justiça','Dt 9:5'],['Povo obstinado','Dt 9:6'],['O bezerro de fundição','Dt 9:16'],['As tábuas quebradas','Dt 9:17'],['Quarenta dias de intercessão','Dt 9:18'],['Novas tábuas na arca','Dt 10:5']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não pelas obras de justiça que houvéssemos feito, mas, segundo a sua misericórdia, nos salvou.','Tt 3:5'],['Porque pela graça sois salvos, por meio da fé; e isso não vem de vós.','Ef 2:8'],['Vivendo sempre para interceder por eles.','Hb 7:25']]},
 promessa:{t:'Deus renova a aliança quebrada por meio de um intercessor', ref:'Dt 9:18-19; 10:1-2'},
 versiculo:{v:'Não por causa da tua justiça, nem pela retidão do teu coração', ref:'Dt 9:5'},
 conversa:['Por que Israel recebeu a terra? (Dt 9:4-5)','O que Moisés fez com as tábuas? (Dt 9:17)','Onde as novas tábuas foram guardadas? (Dt 10:5)'],
 read:'Leiam Deuteronômio 9:4-6,18-19 e Tito 3:4-7. Perguntem: eu acho que mereço o que Deus me deu?',
 estudo:{
  leitura:'Êxodo 32; Deuteronômio 9:1 – 10:11; Salmo 106:19-23; Tito 3:3-7; Hebreus 7:25',
  interpretar:[
   {q:'Por que Moisés insiste que não era pela justiça de Israel?',
    ops:['Para impedir o orgulho e mostrar a graça de Deus','Para que o povo deixasse de guardar os mandamentos','Para mostrar que os cananeus eram um povo inocente'],
    com:'Não digas no teu coração: por causa da minha justiça (Dt 9:4). A terra era presente da graça.', refs:'Dt 9:4-6; Ef 2:8-9'},
   {q:'Por que a intercessão de Moisés foi tão importante?',
    com:'Deus disse que destruiria o povo e Arão (Dt 9:14,20). Moisés se prostrou quarenta dias, apelando à honra de Deus e à promessa aos pais (Dt 9:25-29), e foi ouvido (Dt 10:10).', refs:'Dt 9:13-29; 10:10'},
   {q:'O que significa guardar as novas tábuas na arca?',
    ops:['A aliança renovada ficou no centro, sob o propiciatório','As tábuas ficaram escondidas para que ninguém as lesse','A aliança anterior foi esquecida e trocada por outra'],
    com:'As tábuas ficaram na arca, debaixo do lugar onde se aspergia o sangue (Dt 10:5; Êx 25:21-22). A lei e a expiação, juntas.', refs:'Dt 10:1-5; Êx 25:16-22'}
  ],
  comparar:{t:'não por mérito', passagens:[
    {ref:'Dt 9:5', t:'Não por causa da tua justiça, nem pela retidão do teu coração.'},
    {ref:'Tt 3:5', t:'Não pelas obras de justiça que houvéssemos feito, mas, segundo a sua misericórdia, nos salvou.'},
    {ref:'Ef 2:8-9', t:'Não vem das obras, para que ninguém se glorie.'}],
   q:'O que essas passagens mostram?',
   com:'Israel recebeu a terra pela graça, não por mérito; assim também a salvação em Cristo.'},
  cristo:'Israel quebrou a aliança, e Moisés intercedeu quarenta dias até Deus renovar as tábuas. Jesus é o intercessor perfeito: não só orou, mas deu a vida para que a aliança fosse renovada de vez, e vive sempre para interceder por nós (Hb 7:25). Somos salvos não por justiça nossa, mas por misericórdia (Tt 3:5).',
  aplicar:['Agradeça hoje por algo que você recebeu sem merecer.','Ore por alguém que caiu, como Moisés orou por Arão.']
 }});

/* ===================== Dt 10:12-22 ===================== */
CAPS.push({...ERA, id:'dt-10', title:'Deuteronômio 10: que é que o Senhor pede de ti?', ref:'Dt 10:12-22',
 scenes:[
  {place:'Que pede o Senhor?', ref:'Dt 10:12-13', bg:'arraial', cue:'alianca', flags:{gente:[{...MOI, x:200}]},
   hot:[{n:'pede',x:300,y:240,label:'Cinco verbos'}], beats:[
    {who:'Moisés', t:'Agora, pois, ó Israel, que é que o Senhor, teu Deus, pede de ti, senão que temas o Senhor, teu Deus, e que andes em todos os seus caminhos, e o ames, e sirvas ao Senhor, teu Deus, com todo o teu coração e com toda a tua alma?', ref:'Dt 10:12'},
    {game:'lacuna', w:'temas', ops:['vendas','esqueças']},
    {game:'classificar', prompt:'O que o Senhor pede?', cats:['Pedido em Dt 10:12-13','Não pedido'], ref:'Dt 10:12-13', done:'Temer, andar, amar, servir e guardar: uma vida inteira voltada para Deus.', items:[
      {t:'Temer ao Senhor', c:'Pedido em Dt 10:12-13', ref:'Dt 10:12'},
      {t:'Andar nos seus caminhos', c:'Pedido em Dt 10:12-13', ref:'Dt 10:12'},
      {t:'Amá-lo e servi-lo de todo o coração', c:'Pedido em Dt 10:12-13', ref:'Dt 10:12'},
      {t:'Ganhar muitas guerras', c:'Não pedido', ref:'Dt 10:12-13'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Circuncidai o coração', ref:'Dt 10:14-17', bg:'arraial', cue:'sonho', flags:{gente:HEB.map((h,i) => ({...h, x:130 + i*70}))},
   hot:[{n:'coracao',x:300,y:240,label:'Não endureçais'}], beats:[
    {who:'Moisés', t:'Circuncidai, pois, o prepúcio do vosso coração e não mais endureçais a vossa cerviz. Pois o Senhor, vosso Deus, é o Deus dos deuses e o Senhor dos senhores, o Deus grande, poderoso e terrível, que não faz acepção de pessoas, nem aceita recompensas.', ref:'Dt 10:16-17'},
    {game:'lacuna', w:'coração', ops:['corpo','campo']},
    {game:'texto', q:'Que circuncisão Moisés pede aqui?', ops:['A do coração','A dos animais','A das árvores'], ref:'Dt 10:16', tip:'O sinal exterior apontava para dentro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Amai o estrangeiro', ref:'Dt 10:18-22', bg:'tendas', cue:'abraao', flags:{gente:[{id:'viuva',nm:'Viúva',k:'woman',r:'laC',x:130},{id:'orfao',nm:'Órfão',s:.7,b:false,r:'laD',x:190},{id:'estrangeiro',nm:'Estrangeiro',r:'laE',x:260}]},
   hot:[{n:'estrangeiro',x:300,y:250,label:'Porque fostes estrangeiros'}], beats:[
    {who:'Moisés', t:'Que faz justiça ao órfão e à viúva e ama o estrangeiro, dando-lhe pão e veste. Pelo que amareis o estrangeiro, pois fostes estrangeiros na terra do Egito.', ref:'Dt 10:18-19'},
    {game:'lacuna', w:'estrangeiro', ops:['rei','rico']},
    {nar:'Com setenta almas teus pais desceram ao Egito; e, agora, o Senhor, teu Deus, te pôs como as estrelas dos céus em multidão.', ref:'Dt 10:22'},
    {game:'ordem', prompt:'Ponha o argumento em ordem.', items:['Deus é Senhor dos céus e da terra','Mesmo assim, amou os vossos pais','Ele faz justiça ao órfão e à viúva','Ele ama o estrangeiro','Amai também o estrangeiro','Porque fostes estrangeiros no Egito'], ref:'Dt 10:14-19', done:'O Deus grandioso se inclina para os fracos; o seu povo deve fazer o mesmo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Que é que o Senhor, teu Deus, pede de ti, senão que temas o Senhor, teu Deus', ref:'Dt 10:12'}
  ]}
 ],
 notes:{
  pede:{tipo:'teo', t:'Cinco verbos', p:['Depois de contar a graça de Deus, Moisés pergunta: que pede de ti o Senhor? Temer, andar, amar, servir e guardar (Dt 10:12-13). Henry resume: devemos temer ao Senhor nosso Deus; e há verdadeira honra e prazer na obediência.','Miqueias fará pergunta parecida: que pede o Senhor de ti, senão que pratiques a justiça, ames a benignidade e andes humildemente com o teu Deus? (Mq 6:8).'], src:'Dt 10:12-13; Mq 6:8; Mt 22:37-40; Matthew Henry, Comentário sobre Deuteronômio 10.'},
  coracao:{tipo:'teo', t:'Não endureçais', p:['A circuncisão era o sinal da aliança na carne (Gn 17:10-11). Moisés pede a circuncisão do coração: tirar a dureza e o orgulho (Dt 10:16).','Mais adiante, Deus promete fazer isso ele mesmo (Dt 30:6). Paulo diz que a verdadeira circuncisão é a do coração, no espírito (Rm 2:29).'], src:'Gn 17:10-14; Dt 10:16; 30:6; Jr 4:4; Rm 2:28-29; Cl 2:11.'},
  estrangeiro:{tipo:'teo', t:'Porque fostes estrangeiros', p:['O Deus dos deuses, que não aceita suborno, faz justiça ao órfão e à viúva e ama o estrangeiro (Dt 10:17-18). Por isso Israel devia amar o estrangeiro, lembrando que também foi estrangeiro no Egito (Dt 10:19).','De setenta pessoas, Deus fez uma multidão como as estrelas, cumprindo a promessa a Abraão (Dt 10:22; Gn 15:5). Tiago diz que a religião pura é visitar órfãos e viúvas (Tg 1:27).'], src:'Gn 15:5; Êx 22:21-24; Dt 10:17-22; Tg 1:27.'}
 },
 endTitle:'O que Deus pede', endText:'Moisés resumiu: o que o Senhor pede é que o temas, andes nos seus caminhos, o ames e sirvas de todo o coração, e guardes os seus mandamentos, para o teu bem. Pediu que circuncidassem o coração e não endurecessem mais. O Deus dos deuses, que não aceita suborno, faz justiça ao órfão e à viúva e ama o estrangeiro; por isso Israel devia amar o estrangeiro, porque também foi estrangeiro no Egito.',
 events:[['Que pede o Senhor de ti?','Dt 10:12'],['Para o teu bem','Dt 10:13'],['Circuncidai o coração','Dt 10:16'],['Deus dos deuses','Dt 10:17'],['Amai o estrangeiro','Dt 10:19'],['Como as estrelas dos céus','Dt 10:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A circuncisão é a do coração, no espírito, não na letra.','Rm 2:29'],['A religião pura e imaculada para com Deus... é esta: visitar os órfãos e as viúvas.','Tg 1:27'],['Fui estrangeiro, e hospedastes-me.','Mt 25:35']]},
 promessa:{t:'Deus cuida do órfão, da viúva e do estrangeiro', ref:'Dt 10:18; Sl 146:9'},
 versiculo:{v:'Que é que o Senhor, teu Deus, pede de ti, senão que temas o Senhor, teu Deus', ref:'Dt 10:12'},
 conversa:['O que o Senhor pede? (Dt 10:12-13)','O que é circuncidar o coração? (Dt 10:16)','Por que Israel devia amar o estrangeiro? (Dt 10:19)'],
 read:'Leiam Deuteronômio 10:12-22 e Miqueias 6:8. Perguntem: quem é o "estrangeiro" perto de mim?',
 estudo:{
  leitura:'Deuteronômio 10:12-22; Miqueias 6:6-8; Romanos 2:28-29; Tiago 1:27; Mateus 25:31-40',
  interpretar:[
   {q:'O que Deus pede é um peso?',
    ops:['Não: é para o teu bem','Sim: é um fardo pesado','É só para os sacerdotes'],
    com:'Para guardares os mandamentos do Senhor... para o teu bem (Dt 10:13). Os mandamentos de Deus não são pesados (1Jo 5:3).', refs:'Dt 10:13; 1Jo 5:3'},
   {q:'O que significa circuncidar o coração?',
    com:'Tirar a dureza, o orgulho e a rebeldia, deixando o coração sensível a Deus (Dt 10:16). O sinal exterior não bastava sem o coração mudado (Rm 2:29).', refs:'Dt 10:16; 30:6; Rm 2:28-29'},
   {q:'Por que lembrar que "fostes estrangeiros"?',
    ops:['Para tratar os fracos como Deus os tratou','Para que Israel nunca mais recebesse estranhos','Para que o povo sentisse vergonha dos pais'],
    com:'Quem foi acolhido por Deus quando era fraco deve acolher os fracos (Dt 10:18-19).', refs:'Dt 10:18-19; Êx 23:9; Ef 2:12-13'}
  ],
  comparar:{t:'o que Deus pede', passagens:[
    {ref:'Dt 10:12', t:'Que temas o Senhor... e o ames, e sirvas ao Senhor... com todo o teu coração.'},
    {ref:'Mq 6:8', t:'Que pratiques a justiça, e ames a benignidade, e andes humildemente com o teu Deus.'},
    {ref:'Tg 1:27', t:'Visitar os órfãos e as viúvas nas suas tribulações.'}],
   q:'O que essas passagens mostram?',
   com:'Deus pede um coração inteiro para ele que se derrama em cuidado pelos fracos.'},
  cristo:'O Deus dos deuses se inclina para o órfão, a viúva e o estrangeiro. Em Jesus ele se fez estrangeiro conosco: nasceu num estábulo e fugiu para o Egito. Ele circuncida o coração pelo Espírito (Cl 2:11) e diz que o que fazemos ao estrangeiro fazemos a ele (Mt 25:35-40).',
  aplicar:['Escolha um gesto concreto para um estrangeiro, órfão ou viúva esta semana.','Peça a Deus que tire alguma dureza do seu coração.']
 }});

/* ===================== Dt 11 ===================== */
CAPS.push({...ERA, id:'dt-11', title:'Deuteronômio 11: a terra que bebe a chuva do céu', ref:'Dt 11',
 scenes:[
  {place:'Não como o Egito', ref:'Dt 11:8-12', bg:'campina', cue:'abraao', flags:{gente:[{...MOI, x:180}]},
   hot:[{n:'chuva',x:300,y:240,label:'Os olhos do Senhor'}], beats:[
    {who:'Moisés', t:'Porque a terra que entras a possuir não é como a terra do Egito, donde saíste, em que semeavas a tua semente e a regavas com o teu pé. Mas a terra de montes e de vales, da chuva dos céus beberá as águas; terra de que o Senhor, teu Deus, tem cuidado.', ref:'Dt 11:10-12'},
    {game:'lacuna', w:'chuva', ops:['areia','neve']},
    {game:'texto', q:'Como a terra prometida era regada?', ops:['Pela chuva do céu, cuidada por Deus','Pelo Nilo','Por canais cavados a pé'], ref:'Dt 11:11-12', tip:'A terra dependia do céu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A chuva a seu tempo', ref:'Dt 11:13-21', bg:'tendas', cue:'sonho', flags:{gente:[{id:'pai',nm:'Pai',r:'laD',x:160},{id:'filho',nm:'Filho',s:.7,b:false,r:'laC',x:230}]},
   hot:[{n:'temporas',x:300,y:240,label:'A temporã e a serôdia'}], beats:[
    {who:'Moisés', t:'Então, darei a chuva da vossa terra a seu tempo, a temporã e a serôdia, para que recolhais o vosso grão, e o vosso mosto, e o vosso azeite.', ref:'Dt 11:14'},
    {game:'lacuna', w:'temporã', ops:['tardia','salgada']},
    {nar:'Ponde, pois, estas minhas palavras no vosso coração e na vossa alma, e ensinai-as a vossos filhos, para que se multipliquem os vossos dias sobre a terra.', ref:'Dt 11:18-21'},
    {game:'texto', q:'O que poderia fechar os céus?', ops:['Servir a outros deuses','Plantar demais','Ter muitos filhos'], ref:'Dt 11:16-17', tip:'A chuva estava ligada à fidelidade.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A bênção e a maldição', ref:'Dt 11:26-32', bg:'siquem', cue:'alianca', flags:{gente:[{...MOI, x:200}]},
   hot:[{n:'escolha',x:300,y:240,label:'Gerizim e Ebal'}], beats:[
    {who:'Moisés', t:'Eis que, hoje, eu ponho diante de vós a bênção e a maldição: a bênção, quando ouvirdes os mandamentos do Senhor; porém a maldição, se não ouvirdes.', ref:'Dt 11:26-28'},
    {game:'lacuna', w:'bênção', ops:['guerra','festa']},
    {game:'ordem', prompt:'Ponha o capítulo em ordem.', items:['Lembrai-vos do que Deus fez no Egito e no deserto','A terra não é como o Egito','Deus dá a chuva a seu tempo','Ensinai as palavras aos filhos','Ponho diante de vós a bênção e a maldição','Gerizim para a bênção, Ebal para a maldição'], ref:'Dt 11', done:'Na terra nova, a vida inteira dependeria de ouvir a Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Terra de que o Senhor, teu Deus, tem cuidado', ref:'Dt 11:12'}
  ]}
 ],
 notes:{
  chuva:{tipo:'hist', t:'Os olhos do Senhor', p:['No Egito, a água vinha do Nilo, e o agricultor a levava aos canteiros com o pé, abrindo e fechando valas (Dt 11:10). Em Canaã, terra de montes e vales, tudo dependia da chuva (Dt 11:11).','Era uma terra de que o Senhor cuida: os seus olhos estão sobre ela do princípio ao fim do ano (Dt 11:12). Israel aprenderia a olhar para o céu.'], src:'Dt 11:10-12; 1Rs 17:1; 18:41-45.'},
  temporas:{tipo:'hist', t:'A temporã e a serôdia', p:['A chuva temporã (outono, outubro–novembro) amolecia a terra para semear; a serôdia (primavera, março–abril) fazia o grão encher antes da colheita (Dt 11:14).','Se o povo se voltasse a outros deuses, como Baal, tido pelos cananeus como deus da chuva, o Senhor fecharia os céus (Dt 11:16-17), como fez nos dias de Elias (1Rs 17:1). Henry diz que o amor se manifesta na obediência, e só é aceitável a obediência que nasce do amor.'], src:'Dt 11:13-17; 1Rs 17:1; Jl 2:23; Tg 5:7; Matthew Henry, Comentário sobre Deuteronômio 11.'},
  escolha:{tipo:'teo', t:'Gerizim e Ebal', p:['Moisés põe diante do povo a bênção e a maldição (Dt 11:26-28). Quando entrassem, a bênção seria proclamada no monte Gerizim e a maldição no monte Ebal, perto de Siquém (Dt 11:29; Js 8:30-35).','Henry lembra que o pecado tende a encurtar os dias dos homens e os dias de prosperidade de um povo. A escolha era real, e as consequências também.'], src:'Dt 11:26-32; 27:11-26; Js 8:30-35; Matthew Henry, Comentário sobre Deuteronômio 11.'}
 },
 endTitle:'A terra que bebe a chuva', endText:'Moisés lembrou o que Deus fez no Egito e no deserto. A terra prometida não era como o Egito, regado pelo Nilo: era terra de montes e vales que bebe a chuva do céu, e os olhos do Senhor estavam sobre ela o ano inteiro. Se o povo amasse a Deus, ele daria a chuva a seu tempo; se servisse a outros deuses, os céus se fechariam. E pôs diante deles a bênção e a maldição.',
 events:[['Lembrai-vos do que Deus fez','Dt 11:2-7'],['Não como o Egito','Dt 11:10'],['Bebe a chuva dos céus','Dt 11:11'],['A temporã e a serôdia','Dt 11:14'],['Ensinai-as a vossos filhos','Dt 11:19'],['A bênção e a maldição','Dt 11:26']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eis que o lavrador espera o precioso fruto da terra, aguardando-o com paciência, até que receba a chuva temporã e serôdia.','Tg 5:7'],['Elias... orou outra vez, e o céu deu chuva.','Tg 5:17-18'],['Vosso Pai celestial... faz que o seu sol se levante sobre maus e bons e a chuva desça.','Mt 5:45']]},
 promessa:{t:'Os olhos do Senhor cuidam da terra do seu povo', ref:'Dt 11:12'},
 versiculo:{v:'Terra de que o Senhor, teu Deus, tem cuidado', ref:'Dt 11:12'},
 conversa:['Como o Egito era regado? (Dt 11:10)','O que são a chuva temporã e a serôdia? (Dt 11:14)','O que Moisés pôs diante do povo? (Dt 11:26)'],
 read:'Leiam Deuteronômio 11:10-17 e Tiago 5:7-8,17-18. Perguntem: em que eu dependo de Deus como a terra depende da chuva?',
 estudo:{
  leitura:'Deuteronômio 11; 1 Reis 17:1; 18:41-45; Joel 2:21-27; Tiago 5:7-18',
  interpretar:[
   {q:'Por que a dependência da chuva era uma lição?',
    ops:['Ensinava a confiar em Deus todos os anos','Ensinava a guardar água em cisternas no verão','Mostrava que o Egito era melhor do que Canaã'],
    com:'No Egito, o rio parecia garantir tudo; em Canaã, era preciso olhar para o céu (Dt 11:10-12).', refs:'Dt 11:10-12; Sl 65:9-13'},
   {q:'Por que a idolatria ligava-se à seca?',
    com:'Os cananeus adoravam Baal como deus da chuva. Ao fechar os céus, o Senhor mostrava que ele, e não Baal, dá a chuva (Dt 11:16-17; 1Rs 17:1; 18:38-45).', refs:'Dt 11:16-17; 1Rs 17–18'},
   {q:'Onde a bênção e a maldição seriam proclamadas?',
    ops:['Nos montes Gerizim e Ebal','Nos montes Sinai e Horebe','Nos montes Nebo e Carmelo'],
    com:'Bênção sobre o monte Gerizim, maldição sobre o monte Ebal (Dt 11:29), o que Josué fez (Js 8:33-34).', refs:'Dt 11:29-30; Js 8:30-35'}
  ],
  comparar:{t:'a chuva', passagens:[
    {ref:'Dt 11:14', t:'Darei a chuva da vossa terra a seu tempo, a temporã e a serôdia.'},
    {ref:'Jl 2:23', t:'Ele vos dará a chuva temporã com justiça.'},
    {ref:'Tg 5:7', t:'Aguardando-o com paciência, até que receba a chuva temporã e serôdia.'}],
   q:'O que essas passagens mostram?',
   com:'A chuva era promessa de Deus para a terra; Tiago a usa para a paciência do crente esperando a vinda do Senhor.'},
  cristo:'Os olhos do Senhor estavam sobre a terra e ele mandava a chuva a seu tempo. Jesus prometeu rios de água viva aos que creem nele (Jo 7:37-39), e Joel viu o derramamento do Espírito como chuva (Jl 2:23,28). Esperamos a sua vinda como o lavrador espera a chuva (Tg 5:7-8).',
  aplicar:['Em que área você precisa "olhar para o céu" esta semana?','Agradeça por uma provisão de Deus que veio "a seu tempo".']
 }});

})();
