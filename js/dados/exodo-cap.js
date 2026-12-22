/* Era 2 — Êxodo capítulo por capítulo (os módulos que estavam "em produção").
   Cada módulo aprofunda um trecho; os estudos de visão geral (exodo.js) continuam antes deles.
   Base: o texto (ARC de perto); Mackintosh (Notas sobre Êxodo) e Matthew Henry (domínio público) nas citações.
   Lote 1: Êx 1 – 4:17. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, FARAO = {id:'farao', nm:'Faraó', k:'farao', flip:true};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Êx 1 ===================== */
CAPS.push({...ERA, id:'ex-01', title:'Êxodo 1: quanto mais os afligiam, mais se multiplicavam', ref:'Êx 1',
 scenes:[
  {place:'Os nomes dos filhos de Israel', ref:'Êx 1:1-7', bg:'egito', cue:'abraao', flags:{gente:HEB},
   hot:[{n:'setenta-almas',x:290,y:260,label:'Setenta almas'}], beats:[
    {nar:'Estes, pois, são os nomes dos filhos de Israel, que entraram no Egito com Jacó; cada um entrou com sua casa.', ref:'Êx 1:1'},
    {nar:'Todas as almas, pois, que procederam dos lombos de Jacó, foram setenta almas; José, porém, estava no Egito.', ref:'Êx 1:5'},
    {nar:'E os filhos de Israel frutificaram, e aumentaram muito, e multiplicaram-se, e foram fortalecidos grandemente; de maneira que a terra se encheu deles.', ref:'Êx 1:7'},
    {game:'lacuna', w:'multiplicaram-se', ops:['dispersaram-se','esqueceram-se']},
    {game:'texto', q:'Quantas almas da casa de Jacó entraram no Egito?', ops:['Setenta','Doze','Trezentas'], ref:'Êx 1:5; Gn 46:27', tip:'O mesmo número de Gênesis 46.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um novo rei, que não conhecera a José', ref:'Êx 1:8-14', bg:'olaria', cue:'luto', flags:{gente:[...HEB,{id:'feitor',nm:'Feitor',k:'egy',flip:true,x:290}]},
   hot:[{n:'pitom-ramesses',x:110,y:260,label:'Pitom e Ramessés'}], beats:[
    {nar:'Depois, levantou-se um novo rei sobre o Egito, que não conhecera a José.', ref:'Êx 1:8'},
    {who:'Faraó', t:'Eis que o povo dos filhos de Israel é muito e mais poderoso do que nós. Eia, usemos sabiamente para com ele, para que não se multiplique.', ref:'Êx 1:9-10'},
    {nar:'Puseram sobre eles maiorais de tributos, para os afligirem com suas cargas; porque edificaram a Faraó cidades de tesouros, Pitom e Ramessés.', ref:'Êx 1:11'},
    {nar:'Mas quanto mais o afligiam, tanto mais se multiplicava e tanto mais crescia; de maneira que se enfadavam por causa dos filhos de Israel.', ref:'Êx 1:12'},
    {game:'lacuna', w:'afligiam', ops:['ajudavam','esqueciam']},
    {game:'texto', q:'O que aconteceu quanto mais os egípcios afligiam Israel?', ops:['Israel se multiplicava ainda mais','Israel diminuía','Israel fugia para Canaã'], ref:'Êx 1:12', tip:'O plano de Faraó deu o resultado oposto.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'As parteiras temeram a Deus', ref:'Êx 1:15-22', bg:'egito', cue:'sonho', flags:{gente:[{...FARAO, flip:false, x:120},{id:'sifra',nm:'Sifrá',k:'woman',r:'laE',flip:true,x:230},{id:'pua',nm:'Puá',k:'woman',r:'laB',flip:true,x:290}]},
   hot:[{n:'temor-deus',x:200,y:240,label:'Temeram a Deus'}], beats:[
    {nar:'O rei do Egito falou às parteiras das hebreias, das quais o nome de uma era Sifrá, e o nome da outra, Puá: se for filho, matai-o; mas, se for filha, então, viva.', ref:'Êx 1:15-16'},
    {nar:'As parteiras, porém, temeram a Deus e não fizeram como o rei do Egito lhes dissera; antes, conservavam os meninos com vida.', ref:'Êx 1:17'},
    {game:'lacuna', w:'temeram', ops:['obedeceram','esqueceram']},
    {nar:'Portanto, Deus fez bem às parteiras. E o povo se aumentou e se fortaleceu muito. E aconteceu que, como as parteiras temeram a Deus, ele estabeleceu-lhes casas.', ref:'Êx 1:20-21'},
    {who:'Faraó', t:'A todos os filhos que nascerem lançareis no rio, mas a todas as filhas guardareis com vida.', ref:'Êx 1:22'},
    {game:'quem', ops:['Faraó','As parteiras'], ref:'Êx 1', done:'Faraó manda matar; as parteiras temem a Deus. O temor de Deus venceu o medo do rei.', items:[
      {t:'Usemos sabiamente para com ele, para que não se multiplique.', who:'Faraó', ref:'Êx 1:10'},
      {t:'As mulheres hebreias são vivas e já têm dado à luz antes que a parteira venha.', who:'As parteiras', ref:'Êx 1:19'},
      {t:'A todos os filhos que nascerem lançareis no rio.', who:'Faraó', ref:'Êx 1:22'}]},
    {game:'ordem', prompt:'Ponha o capítulo 1 em ordem.', items:['Setenta almas entram no Egito','O povo se multiplica','Um rei que não conhecera a José','Trabalho forçado em Pitom e Ramessés','As parteiras temem a Deus','Os meninos lançados no rio'], ref:'Êx 1', done:'Cada plano de Faraó contra o povo de Deus terminou em mais vida.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Mas quanto mais o afligiam, tanto mais se multiplicava e tanto mais crescia', ref:'Êx 1:12'}
  ]}
 ],
 notes:{
  'setenta-almas':{tipo:'teo', t:'Setenta almas', p:['Êxodo começa com "e estes são os nomes", ligando-se a Gênesis 46: setenta pessoas desceram ao Egito (Gn 46:27). Quatrocentos anos depois, a família virou um povo, como Deus disse a Jacó: ali te farei uma grande nação (Gn 46:3).','As palavras de Êxodo 1:7, frutificaram e se multiplicaram e a terra se encheu deles, repetem a bênção da criação (Gn 1:28) e a promessa a Abraão (Gn 15:5). Deus estava cumprindo o que prometeu, mesmo no Egito.'], src:'Gn 1:28; 15:5,13-14; 46:3,27; Êx 1:1-7; At 7:17.'},
  'pitom-ramesses':{tipo:'hist', t:'Pitom e Ramessés', p:['Pitom e Ramessés eram cidades-armazém no delta oriental do Nilo, região de Gósen. Ramessés costuma ser identificada com Pi-Ramessés (Qantir), capital do faraó Ramsés II no século 13 a.C. Os tijolos de barro e palha eram o material comum dessas obras.','O texto não diz o nome do faraó. O nome Ramessés pode ser o nome antigo ou o nome posterior da cidade, e a data do êxodo é discutida pelos estudiosos (século 15 ou 13 a.C.).'], src:'Gn 47:11; Êx 1:11; 12:37; 1Rs 6:1.'},
  'temor-deus':{tipo:'teo', t:'Temeram a Deus', p:['Sifrá e Puá desobedeceram ao rei porque temeram a Deus (Êx 1:17). É o primeiro ato de resistência fiel no livro, e veio de duas mulheres de quem só sabemos os nomes. Pedro diria depois: mais importa obedecer a Deus do que aos homens (At 5:29).','Matthew Henry observa que não há visão mais odiosa para o homem mau do que a prosperidade do justo. E Mackintosh resume o capítulo: o conselho de Deus permanecerá, e ele fará toda a sua vontade (Is 46:10).'], src:'Êx 1:15-21; Is 46:10; At 5:29; Matthew Henry, Comentário sobre Êxodo 1; C. H. Mackintosh, Notas sobre Êxodo 1.'}
 },
 endTitle:'Quanto mais os afligiam', endText:'A família de setenta almas virou um povo numeroso no Egito. Um novo rei, que não conhecera a José, escravizou Israel, mas quanto mais os afligia, mais se multiplicavam. As parteiras temeram a Deus e salvaram os meninos, e Faraó mandou lançar no rio todos os filhos que nascessem.',
 events:[['Setenta almas no Egito','Êx 1:5'],['A terra se encheu deles','Êx 1:7'],['Um rei que não conhecera a José','Êx 1:8'],['Pitom e Ramessés','Êx 1:11'],['As parteiras temeram a Deus','Êx 1:17'],['Lançai no rio todo filho','Êx 1:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Aproximando-se, porém, o tempo da promessa que Deus tinha feito a Abraão, o povo cresceu e se multiplicou no Egito.','At 7:17'],['Mais importa obedecer a Deus do que aos homens.','At 5:29'],['Edificarei a minha igreja, e as portas do inferno não prevalecerão contra ela.','Mt 16:18']]},
 promessa:{t:'Nenhum plano contra o povo de Deus prevalece', ref:'Êx 1:12; Gn 15:13-14'},
 versiculo:{v:'Mas quanto mais o afligiam, tanto mais se multiplicava e tanto mais crescia', ref:'Êx 1:12'},
 conversa:['O que aconteceu com os setenta de Jacó no Egito? (Êx 1:5-7)','Por que o novo rei teve medo de Israel? (Êx 1:8-10)','Por que as parteiras não obedeceram a Faraó? (Êx 1:17)'],
 read:'Leiam Êxodo 1 e Atos 5:27-32. Perguntem: quando é certo dizer não a uma ordem humana?',
 estudo:{
  leitura:'Gênesis 15:13-14; 46:1-7,27; Êxodo 1; Atos 7:17-19; Atos 5:27-32',
  interpretar:[
   {q:'Êxodo 1:7 diz que os filhos de Israel frutificaram e se multiplicaram. Que palavras de Gênesis isso lembra?',
    ops:['A bênção da criação e a promessa a Abraão','A sentença de Babel e a dispersão dos povos','A aliança do arco e a promessa a Noé'],
    com:'Frutificai e multiplicai-vos (Gn 1:28); multiplicarei a tua semente (Gn 22:17). Êxodo começa mostrando que Deus estava cumprindo a promessa, mesmo num país estrangeiro e em tempo de silêncio.', refs:'Gn 1:28; 15:5; 22:17; Êx 1:7'},
   {q:'Por que Faraó teve medo de um povo de escravos?',
    com:'Porque o povo crescia, e ele temia que se juntasse aos inimigos e saísse da terra (Êx 1:10). O mundo sempre teme o que não controla. Mas o seu plano fez o contrário: quanto mais os afligiam, mais cresciam (Êx 1:12). Ninguém consegue parar o que Deus abençoou.', refs:'Êx 1:8-12; Sl 105:24-25'},
   {q:'O que levou as parteiras a desobedecerem ao rei?',
    ops:['O temor de Deus','O ódio aos egípcios','O dinheiro dos hebreus'],
    com:'As parteiras, porém, temeram a Deus (Êx 1:17). O temor de Deus é maior do que o medo dos homens. E Deus as honrou: fez bem às parteiras e estabeleceu-lhes casas (Êx 1:20-21).', refs:'Êx 1:17-21; Pv 29:25; At 5:29'}
  ],
  comparar:{t:'o rei que mata meninos', passagens:[
    {ref:'Êx 1:22', t:'A todos os filhos que nascerem lançareis no rio.'},
    {ref:'Mt 2:16', t:'Herodes mandou matar todos os meninos que havia em Belém.'},
    {ref:'Ap 12:4', t:'O dragão parou diante da mulher, para que, dando ela à luz, lhe tragasse o filho.'}],
   q:'O que essas passagens mostram?',
   com:'Faraó no Egito e Herodes em Belém tentaram matar os meninos, e nos dois casos o libertador escapou. Apocalipse mostra o dragão por trás dessas tentativas. Mas Deus guarda o seu plano.'},
  cristo:'Faraó tentou destruir o povo, mas o povo crescia. Herodes tentou matar o menino de Belém, mas Deus o guardou no Egito (Mt 2:13-15). Cristo é o Filho que Deus chamou do Egito (Os 11:1). Nenhum poder pôde parar a promessa feita a Abraão, que se cumpriu nele (Gl 3:16).',
  aplicar:['Em que situação você precisa escolher entre o medo de alguém e o temor de Deus?','Lembre uma "aflição" que fez você crescer. Agradeça a Deus por isso.']
 }});

/* ===================== Êx 2:1-10 ===================== */
CAPS.push({...ERA, id:'ex-02', title:'Êxodo 2: o menino salvo das águas', ref:'Êx 2:1-10',
 scenes:[
  {place:'Pela fé foi escondido', ref:'Êx 2:1-2; Hb 11:23', bg:'nilo', cue:'sonho', flags:{gente:[{id:'joquebede',nm:'Joquebede',k:'woman',r:'laB',x:150}]},
   hot:[{n:'pela-fe-escondido',x:280,y:260,label:'Não temeram o mandamento'}], beats:[
    {nar:'E foi-se um varão da casa de Levi e casou com uma filha de Levi. E a mulher concebeu, e teve um filho, e, vendo que ele era formoso, escondeu-o três meses.', ref:'Êx 2:1-2'},
    {game:'lacuna', w:'formoso', ops:['forte','doente']},
    {nar:'Hebreus explica: pela fé, Moisés, já nascido, foi escondido três meses por seus pais, porque viram que era um menino formoso; e não temeram o mandamento do rei.', ref:'Hb 11:23'},
    {game:'texto', q:'Segundo Hebreus 11:23, por que os pais esconderam Moisés?', ops:['Pela fé, sem temer o mandamento do rei','Porque o rei permitiu','Porque Moisés era o primogênito'], ref:'Hb 11:23', tip:'A palavra-chave de Hebreus 11.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A arca de juncos', ref:'Êx 2:3-6', bg:'nilo', cue:'sonho', flags:{cesto:true, gente:[{id:'miria',nm:'A irmã',k:'woman',r:'laD',x:110}]},
   hot:[{n:'arca-juncos',x:290,y:300,label:'A mesma palavra de Noé'}], beats:[
    {nar:'Não podendo, porém, mais escondê-lo, tomou uma arca de juncos, e a betumou com betume e pez; e, pondo nela o menino, a pôs nos juncos à borda do rio.', ref:'Êx 2:3'},
    {game:'lacuna', w:'juncos', ops:['pedras','ouro']},
    {nar:'E sua irmã se pôs de longe, para saber o que lhe havia de acontecer.', ref:'Êx 2:4'},
    {nar:'A filha de Faraó desceu a lavar-se no rio, viu a arca no meio dos juncos e mandou a sua criada que a tomasse. E, abrindo-a, viu o menino, e eis que o menino chorava; e moveu-se de compaixão dele.', ref:'Êx 2:5-6'},
    {game:'texto', q:'O que moveu a filha de Faraó à compaixão?', ops:['O menino chorava','O menino sorria','A arca era de ouro'], ref:'Êx 2:6', tip:'Um detalhe pequeno, na hora certa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Das águas o tirei', ref:'Êx 2:7-10', bg:'nilo', cue:'alianca', flags:{cesto:true, gente:[{id:'miria',nm:'A irmã',k:'woman',r:'laD',x:110},{id:'filha',nm:'Filha de Faraó',k:'woman',r:'laE',x:230}]},
   hot:[{n:'nome-moises',x:150,y:240,label:'Moisés'}], beats:[
    {who:'A irmã do menino', t:'Irei eu a chamar uma ama das hebreias, que crie este menino para ti?', ref:'Êx 2:7'},
    {nar:'A moça foi e chamou a mãe do menino. E a filha de Faraó lhe disse: Leva este menino e cria-mo; eu te darei teu salário.', ref:'Êx 2:8-9'},
    {who:'A filha de Faraó', t:'Das águas o tenho tirado.', ref:'Êx 2:10'},
    {game:'lacuna', w:'águas', ops:['montes','tendas']},
    {game:'quem', ops:['A irmã do menino','A filha de Faraó'], ref:'Êx 2', done:'Uma menina hebreia e uma princesa egípcia: Deus usou as duas para guardar o libertador.', items:[
      {t:'Irei eu a chamar uma ama das hebreias?', who:'A irmã do menino', ref:'Êx 2:7'},
      {t:'Leva este menino e cria-mo; eu te darei teu salário.', who:'A filha de Faraó', ref:'Êx 2:9'},
      {t:'Das águas o tenho tirado.', who:'A filha de Faraó', ref:'Êx 2:10'}]},
    {game:'ordem', prompt:'Ponha a história do menino em ordem.', items:['Escondido três meses','Posto na arca de juncos','A irmã observa de longe','A filha de Faraó vê o menino chorando','A própria mãe é chamada para criá-lo','Chamado Moisés'], ref:'Êx 2:1-10', done:'A mãe entregou o filho ao rio, e Deus o devolveu aos seus braços, com salário.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E chamou o seu nome Moisés e disse: Porque das águas o tenho tirado', ref:'Êx 2:10'}
  ]}
 ],
 notes:{
  'pela-fe-escondido':{tipo:'teo', t:'Não temeram o mandamento', p:['Os pais de Moisés se chamavam Anrão e Joquebede (Êx 6:20). Hebreus os põe na lista da fé: esconderam o filho e não temeram o mandamento do rei (Hb 11:23).','Matthew Henry escreve: o dever é nosso, os acontecimentos são de Deus. A fé na promessa leva a usar os meios certos, e a fé em Deus põe acima do medo dos homens. Mackintosh vê ali a fé que olhou a morte de frente: Satanás podia agir e a natureza podia chorar, mas o Vivificador dos mortos estava atrás da nuvem escura.'], src:'Êx 2:1-2; 6:20; Hb 11:23; Matthew Henry, Comentário sobre Êxodo 2; C. H. Mackintosh, Notas sobre Êxodo 2.'},
  'arca-juncos':{tipo:'teo', t:'A mesma palavra de Noé', p:['A palavra hebraica para a "arca" de Moisés (tevá) só aparece em mais um lugar da Bíblia: a arca de Noé (Gn 6:14). As duas eram betumadas e salvaram da morte nas águas quem estava dentro.','A mãe obedeceu ao pé da letra a ordem de Faraó: lançou o menino no rio (Êx 1:22), mas dentro de uma arca. O rio que devia matar foi o caminho da salvação. Paulo diria: Deus escolheu as coisas fracas deste mundo (1Co 1:27).'], src:'Gn 6:14; 7:23; Êx 1:22; 2:3; 1Pe 3:20-21.'},
  'nome-moises':{tipo:'hist', t:'Moisés', p:['O nome Moisés (Moshe) soa em hebraico como "tirar" (mashá): das águas o tirei (Êx 2:10). Também se parece com a palavra egípcia "mose", "filho", presente em nomes como Tutmés e Ramsés.','Estêvão conta que Moisés foi instruído em toda a ciência dos egípcios e era poderoso em suas palavras e obras (At 7:22). Matthew Henry vê Moisés aqui como figura de Cristo, que também na infância precisou fugir, e para o Egito, e foi guardado enquanto muitos inocentes eram mortos (Mt 2:13-16).'], src:'Êx 2:10; At 7:20-22; Mt 2:13-16; Matthew Henry, Comentário sobre Êxodo 2.'}
 },
 endTitle:'Das águas o tirei', endText:'Os pais de Moisés, pela fé, o esconderam três meses. A mãe o pôs numa arca de juncos no rio, e a irmã ficou observando. A filha de Faraó viu o menino chorando e teve compaixão; a própria mãe foi chamada para criá-lo. A princesa o chamou Moisés: das águas o tirei.',
 events:[['Escondido três meses','Êx 2:2'],['A arca de juncos','Êx 2:3'],['A irmã observa de longe','Êx 2:4'],['O menino chorava','Êx 2:6'],['A mãe cria o filho com salário','Êx 2:9'],['Das águas o tirei','Êx 2:10']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Pela fé, Moisés, já nascido, foi escondido três meses por seus pais... e não temeram o mandamento do rei.','Hb 11:23'],['Moisés foi instruído em toda a ciência dos egípcios.','At 7:22'],['Toma o menino e sua mãe, e foge para o Egito.','Mt 2:13']]},
 promessa:{t:'Deus guarda o libertador no meio do perigo', ref:'Êx 2:1-10; Sl 27:10'},
 versiculo:{v:'E chamou o seu nome Moisés e disse: Porque das águas o tenho tirado', ref:'Êx 2:10'},
 conversa:['Por que os pais de Moisés o esconderam? (Hb 11:23)','Quem ficou de longe observando a arca? (Êx 2:4)','Quem criou Moisés quando ele era bebê? (Êx 2:8-9)'],
 read:'Leiam Êxodo 2:1-10 e Hebreus 11:23. Perguntem: o que significa confiar em Deus quando não se pode mais "esconder" o problema?',
 estudo:{
  leitura:'Êxodo 1:22 – 2:10; 6:20; Gênesis 6:14; Atos 7:17-22; Hebreus 11:23; Mateus 2:13-15',
  interpretar:[
   {q:'A palavra "arca" (tevá) em Êxodo 2:3 aparece em que outro lugar da Bíblia?',
    ops:['Na arca de Noé','Na arca da aliança','No cesto de Paulo em Damasco'],
    com:'A palavra só aparece na arca de Noé (Gn 6:14) e na arca de Moisés. Nas duas, Deus salva das águas da morte. A arca da aliança é outra palavra hebraica (aron).', refs:'Gn 6:14; Êx 2:3; 25:10'},
   {q:'O que a atitude dos pais de Moisés ensina sobre a fé?',
    com:'Eles fizeram tudo o que podiam (esconderam, construíram a arca, puseram a irmã para vigiar) e confiaram o resto a Deus. Henry resume: o dever é nosso, os acontecimentos são de Deus. A fé não é preguiça; é obedecer e confiar.', refs:'Êx 2:2-4; Hb 11:23; Tg 2:17'},
   {q:'Como Deus recompensou a mãe de Moisés?',
    ops:['Ela pôde criar o próprio filho, e ainda recebeu salário','Ela ganhou uma casa em Gósen, longe do filho','Ela foi feita princesa na corte de Faraó'],
    com:'Leva este menino e cria-mo; eu te darei teu salário (Êx 2:9). A mãe entregou o filho ao rio e Deus o devolveu aos seus braços. Foi ela quem ensinou ao menino quem ele era: um hebreu, do povo de Deus (Hb 11:24-25).', refs:'Êx 2:7-10; Hb 11:24-26'}
  ],
  comparar:{t:'salvos das águas', passagens:[
    {ref:'Gn 7:23', t:'Ficou somente Noé, e os que com ele estavam na arca.'},
    {ref:'Êx 2:10', t:'Das águas o tenho tirado.'},
    {ref:'1Pe 3:20-21', t:'Na arca poucas almas se salvaram pela água; que também, como uma verdadeira figura, agora vos salva, o batismo.'}],
   q:'O que essas passagens mostram?',
   com:'Noé e Moisés foram salvos dentro de uma arca, no meio das águas que traziam morte. Pedro liga isso ao batismo: passar pela morte e sair vivo, em Cristo.'},
  cristo:'Moisés escapou do decreto de um rei que matava meninos. Jesus também: Herodes mandou matar os meninos de Belém, e Deus guardou o seu Filho no Egito (Mt 2:13-16). Moisés foi tirado das águas para tirar o povo da escravidão. Cristo passou pelas águas da morte para nos tirar do pecado e nos trazer à vida (Rm 6:4).',
  aplicar:['Que situação você já "não pode mais esconder" e precisa entregar a Deus, fazendo a sua parte e confiando o resto?','A irmã de Moisés ficou de longe, atenta. Por quem você pode "vigiar" e orar esta semana?']
 }});

/* ===================== Êx 2:11-25 ===================== */
CAPS.push({...ERA, id:'ex-03', title:'Êxodo 2: Moisés foge para Midiã', ref:'Êx 2:11-25',
 scenes:[
  {place:'Foi ter com seus irmãos', ref:'Êx 2:11-15', bg:'olaria', cue:'luto', flags:{gente:[{...MOI, k:'egy', x:150},{id:'hebreus',nm:'Hebreu',r:'laC',x:250}]},
   hot:[{n:'antes-do-tempo',x:300,y:270,label:'Antes do tempo'}], beats:[
    {nar:'Sendo Moisés já grande, saiu a seus irmãos e atentou nas suas cargas; e viu que um varão egípcio feria a um varão hebreu, de seus irmãos.', ref:'Êx 2:11'},
    {nar:'E olhou a uma e a outra banda, e, vendo que ninguém ali havia, feriu o egípcio e escondeu-o na areia.', ref:'Êx 2:12'},
    {game:'lacuna', w:'areia', ops:['água','casa']},
    {who:'O hebreu', t:'Quem te tem posto a ti por maioral e juiz sobre nós? Pensas matar-me, como mataste o egípcio?', ref:'Êx 2:14'},
    {nar:'Ouvindo, pois, Faraó este caso, procurou matar a Moisés; mas Moisés fugiu de diante da face de Faraó, e habitou na terra de Midiã.', ref:'Êx 2:15'},
    {game:'texto', q:'Como o hebreu reagiu quando Moisés tentou separar a briga no dia seguinte?', ops:['Rejeitou Moisés como juiz','Agradeceu a Moisés','Chamou Moisés de libertador'], ref:'Êx 2:14', tip:'Estêvão diz que eles não entenderam (At 7:25).'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Junto ao poço de Midiã', ref:'Êx 2:15-22', bg:'deserto', cue:'sonho', flags:{poco:true, gente:[{...MOI, x:150},{id:'zipora',nm:'Zípora',k:'woman',r:'laE',x:250}]},
   hot:[{n:'gerson',x:110,y:270,label:'Peregrino em terra estranha'}], beats:[
    {nar:'Moisés assentou-se junto a um poço. O sacerdote de Midiã tinha sete filhas, que vieram tirar água; vieram, porém, os pastores e lançaram-nas dali; Moisés, porém, levantou-se, e defendeu-as, e abeberou o rebanho delas.', ref:'Êx 2:15-17'},
    {nar:'Reuel, o pai delas, chamou Moisés para comer pão. E Moisés consentiu em morar com aquele homem; e ele deu a Moisés sua filha Zípora.', ref:'Êx 2:18-21'},
    {nar:'E ela teve um filho, e ele chamou o seu nome Gérson, porque disse: Peregrino fui em terra estranha.', ref:'Êx 2:22'},
    {game:'lacuna', w:'Peregrino', ops:['Rei','Guerreiro']},
    {game:'texto', q:'O que Moisés fez junto ao poço?', ops:['Defendeu as filhas de Reuel e deu água ao rebanho','Fugiu dos pastores','Pediu emprego a Reuel'], ref:'Êx 2:17', tip:'Ele continuava defendendo o fraco.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Deus ouviu o seu gemido', ref:'Êx 2:23-25', bg:'olaria', cue:'alianca', flags:{gente:HEB},
   hot:[{n:'quatro-verbos',x:200,y:240,label:'Ouviu, lembrou, atentou, conheceu'}], beats:[
    {nar:'E aconteceu, depois de muitos destes dias, morrendo o rei do Egito, que os filhos de Israel suspiraram por causa da servidão e clamaram; e o seu clamor subiu a Deus por causa de sua servidão.', ref:'Êx 2:23'},
    {nar:'E ouviu Deus o seu gemido, e lembrou-se Deus do seu concerto com Abraão, com Isaque e com Jacó; e atentou Deus para os filhos de Israel e conheceu-os Deus.', ref:'Êx 2:24-25'},
    {game:'lacuna', w:'gemido', ops:['cântico','pedido']},
    {game:'classificar', prompt:'Moisés ou Deus?', cats:['Moisés','Deus'], ref:'Êx 2:11-25', done:'Moisés agiu pela própria força e fugiu; Deus ouviu, lembrou, atentou e conheceu, e agiria na hora dele.', items:[
      {t:'Olhou a uma e a outra banda e feriu o egípcio', c:'Moisés', ref:'Êx 2:12'},
      {t:'Fugiu de diante da face de Faraó', c:'Moisés', ref:'Êx 2:15'},
      {t:'Ouviu o gemido do povo', c:'Deus', ref:'Êx 2:24'},
      {t:'Lembrou-se do concerto com Abraão', c:'Deus', ref:'Êx 2:24'}]},
    {game:'ordem', prompt:'Ponha a história em ordem.', items:['Moisés vê o egípcio ferindo o hebreu','Moisés mata o egípcio','O hebreu rejeita Moisés','Moisés foge para Midiã','Moisés defende as filhas de Reuel','Deus ouve o gemido do povo'], ref:'Êx 2:11-25', done:'Quarenta anos de deserto começaram com uma fuga, mas Deus não tinha esquecido.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E ouviu Deus o seu gemido, e lembrou-se Deus do seu concerto', ref:'Êx 2:24'}
  ]}
 ],
 notes:{
  'antes-do-tempo':{tipo:'teo', t:'Antes do tempo', p:['Estêvão conta que Moisés, com quarenta anos, cuidava que seus irmãos entenderiam que Deus lhes havia de dar a liberdade pela sua mão; mas eles não entenderam (At 7:23-25). Moisés tinha o desejo certo, mas usou a própria força e escolheu a própria hora.','Mackintosh escreve que Moisés evidentemente correu antes do tempo, e que, quando alguém faz isso, o fracasso é o resultado. Hebreus, porém, mostra o lado da fé: recusou ser chamado filho da filha de Faraó, escolhendo antes ser maltratado com o povo de Deus (Hb 11:24-25).'], src:'Êx 2:11-15; At 7:23-29; Hb 11:24-27; C. H. Mackintosh, Notas sobre Êxodo 2.'},
  gerson:{tipo:'teo', t:'Peregrino em terra estranha', p:['Moisés passou quarenta anos como pastor em Midiã (At 7:30). O príncipe do Egito aprendeu ali a cuidar de ovelhas, a paciência e o deserto, que seriam a sua vida por mais quarenta anos.','Matthew Henry nota que Moisés, criado na corte e no estudo, estava pronto a ajudar as filhas de Reuel a dar água ao rebanho. O nome Gérson lembra que ele se sentia estrangeiro. Pedro chama os cristãos de estrangeiros e peregrinos neste mundo (1Pe 2:11).'], src:'Êx 2:16-22; 18:3; At 7:29-30; Hb 11:13; 1Pe 2:11; Matthew Henry, Comentário sobre Êxodo 2.'},
  'quatro-verbos':{tipo:'teo', t:'Ouviu, lembrou, atentou, conheceu', p:['O capítulo termina com quatro verbos de Deus: ouviu o gemido, lembrou-se do concerto, atentou para os filhos de Israel e os conheceu (Êx 2:24-25). Enquanto Moisés estava longe e o povo gemia, Deus não estava ausente.','"Lembrar", na Bíblia, não é recuperar algo esquecido, mas agir por causa de uma promessa, como em Gênesis 8:1 (Deus se lembrou de Noé). O próximo capítulo começa a resposta: tenho visto atentamente a aflição do meu povo (Êx 3:7).'], src:'Gn 8:1; 15:13-14; Êx 2:23-25; 3:7-9; Sl 105:8-10.'}
 },
 endTitle:'Deus ouviu', endText:'Moisés, já grande, saiu a ver os seus irmãos, matou um egípcio e foi rejeitado pelo próprio povo. Fugiu para Midiã, defendeu as filhas de Reuel junto ao poço, casou-se com Zípora e chamou o filho de Gérson: peregrino fui em terra estranha. No Egito, o povo gemia, e Deus ouviu, lembrou-se do concerto, atentou e conheceu.',
 events:[['Moisés vê as cargas dos irmãos','Êx 2:11'],['Mata o egípcio','Êx 2:12'],['Quem te pôs por juiz?','Êx 2:14'],['A fuga para Midiã','Êx 2:15'],['Gérson: peregrino em terra estranha','Êx 2:22'],['Deus ouviu o seu gemido','Êx 2:24']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ele cuidava que seus irmãos entenderiam que Deus lhes havia de dar a liberdade pela sua mão; mas eles não entenderam.','At 7:25'],['Escolhendo antes ser maltratado com o povo de Deus do que por um pouco de tempo ter o gozo do pecado.','Hb 11:25'],['Veio para o que era seu, e os seus não o receberam.','Jo 1:11']]},
 promessa:{t:'Deus ouve o gemido do seu povo e se lembra do concerto', ref:'Êx 2:24-25'},
 versiculo:{v:'E ouviu Deus o seu gemido, e lembrou-se Deus do seu concerto', ref:'Êx 2:24'},
 conversa:['O que Moisés fez quando viu o egípcio ferindo o hebreu? (Êx 2:11-12)','Por que Moisés chamou o filho de Gérson? (Êx 2:22)','Quais são os quatro verbos de Deus no fim do capítulo? (Êx 2:24-25)'],
 read:'Leiam Êxodo 2:11-25 e Atos 7:23-30. Perguntem: o que acontece quando tentamos fazer a obra de Deus do nosso jeito e na nossa hora?',
 estudo:{
  leitura:'Êxodo 2:11-25; Atos 7:23-30; Hebreus 11:24-27; Salmo 105:8-10',
  interpretar:[
   {q:'Segundo Atos 7:25, o que Moisés pensava quando matou o egípcio?',
    ops:['Que os irmãos entenderiam que Deus os libertaria por meio dele','Que Faraó lhe daria razão ao saber da crueldade dos feitores','Que ninguém ficaria sabendo do que ele tinha feito ali'],
    com:'Ele cuidava que seus irmãos entenderiam que Deus lhes havia de dar a liberdade pela sua mão; mas eles não entenderam (At 7:25). Moisés tinha o chamado, mas agiu antes do tempo e pela própria força. Deus ainda o preparou quarenta anos no deserto.', refs:'Êx 2:11-15; At 7:23-30'},
   {q:'O que Moisés aprendeu nos quarenta anos em Midiã?',
    com:'Aprendeu a ser pastor, a esperar e a depender de Deus no deserto, o mesmo deserto por onde guiaria Israel. O homem poderoso em palavras e obras (At 7:22) voltaria dizendo: quem sou eu? (Êx 3:11). O deserto foi a escola de Deus para ele.', refs:'Êx 2:16-22; 3:1,11; At 7:22,30'},
   {q:'O que significa Deus "lembrar-se" do concerto (Êx 2:24)?',
    ops:['Que ele vai agir por causa da promessa que fez','Que ele tinha esquecido o povo por alguns séculos','Que ele mudou a promessa que tinha feito aos pais'],
    com:'Lembrar, na Bíblia, é agir com base numa promessa (Gn 8:1; Lc 1:72). Deus tinha dito a Abraão que o povo seria afligido quatrocentos anos e depois sairia com grande fazenda (Gn 15:13-14). Agora chegava a hora.', refs:'Gn 15:13-14; Êx 2:24-25; Lc 1:72-73'}
  ],
  comparar:{t:'o libertador rejeitado', passagens:[
    {ref:'Êx 2:14', t:'Quem te tem posto a ti por maioral e juiz sobre nós?'},
    {ref:'At 7:35', t:'A este Moisés, ao qual haviam negado, a este enviou Deus como príncipe e libertador.'},
    {ref:'Jo 1:11', t:'Veio para o que era seu, e os seus não o receberam.'}],
   q:'O que essas passagens mostram?',
   com:'Moisés foi rejeitado pelos irmãos da primeira vez e voltou como libertador. Estêvão usa essa história para falar de Jesus: rejeitado pelos seus, mas enviado por Deus como Príncipe e Salvador.'},
  cristo:'Moisés deixou o palácio e foi ter com os irmãos, mas eles não o entenderam e o rejeitaram (At 7:25,35). Cristo deixou a glória e veio para os seus, e os seus não o receberam (Jo 1:11). Mas Deus o fez Príncipe e Salvador (At 5:31). E assim como Deus ouviu o gemido de Israel, Cristo ouve o clamor dos que sofrem (Hb 4:15).',
  aplicar:['Em que você tem querido resolver as coisas "com as próprias mãos" e na sua hora? Leia Salmo 37:7 e espere no Senhor.','Seu "deserto de Midiã" pode ser escola de Deus. O que você está aprendendo no tempo de espera?']
 }});

/* ===================== Êx 3 ===================== */
CAPS.push({...ERA, id:'ex-04', title:'Êxodo 3: a sarça ardente, EU SOU O QUE SOU', ref:'Êx 3',
 scenes:[
  {place:'Ao lado ocidental do deserto', ref:'Êx 3:1-6', bg:'sarca', cue:'alianca', flags:{gente:[{...MOI, x:150}]},
   hot:[{n:'sarca-nao-consumia',x:280,y:250,label:'Não se consumia'}], beats:[
    {nar:'E apascentava Moisés o rebanho de Jetro, seu sogro, sacerdote em Midiã; e levou o rebanho atrás do deserto e veio ao monte de Deus, a Horebe.', ref:'Êx 3:1'},
    {nar:'E apareceu-lhe o Anjo do Senhor em uma chama de fogo, do meio duma sarça; e olhou, e eis que a sarça ardia no fogo, e a sarça não se consumia.', ref:'Êx 3:2'},
    {game:'lacuna', w:'consumia', ops:['movia','apagava']},
    {who:'O Senhor', t:'Moisés, Moisés!', ref:'Êx 3:4'},
    {who:'Moisés', t:'Eis-me aqui.', ref:'Êx 3:4'},
    {who:'O Senhor', t:'Não te chegues para cá; tira os teus sapatos de teus pés; porque o lugar em que tu estás é terra santa.', ref:'Êx 3:5'},
    {game:'texto', q:'Por que Moisés devia tirar os sapatos?', ops:['Porque o lugar era terra santa, pela presença de Deus','Porque a areia estava quente','Porque ia entrar numa casa'], ref:'Êx 3:5', tip:'O que tornava o chão santo?'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Desci para livrá-lo', ref:'Êx 3:6-12', bg:'sarca', cue:'sonho', flags:{gente:[{...MOI, x:150}]},
   hot:[{n:'desci',x:280,y:260,label:'Tenho visto, ouvido, conhecido'}], beats:[
    {who:'O Senhor', t:'Eu sou o Deus de teu pai, o Deus de Abraão, o Deus de Isaque e o Deus de Jacó.', ref:'Êx 3:6'},
    {nar:'E Moisés encobriu o seu rosto, porque temeu olhar para Deus.', ref:'Êx 3:6'},
    {who:'O Senhor', t:'Tenho visto atentamente a aflição do meu povo, que está no Egito, e tenho ouvido o seu clamor; porque conheci as suas dores. Portanto, desci para livrá-lo.', ref:'Êx 3:7-8'},
    {game:'lacuna', w:'desci', ops:['esqueci','fugi']},
    {who:'Moisés', t:'Quem sou eu, que vá a Faraó e tire do Egito os filhos de Israel?', ref:'Êx 3:11'},
    {who:'O Senhor', t:'Certamente eu serei contigo.', ref:'Êx 3:12'},
    {game:'texto', q:'Qual foi a resposta de Deus a "quem sou eu?"', ops:['Certamente eu serei contigo','Tu és o mais forte de Israel','Vai, e eu te esperarei aqui'], ref:'Êx 3:11-12', tip:'Deus não falou de Moisés, falou de si mesmo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'EU SOU O QUE SOU', ref:'Êx 3:13-22', bg:'sarca', cue:'alianca', flags:{gente:[{...MOI, x:150}]},
   hot:[{n:'eu-sou',x:280,y:250,label:'O nome'}], beats:[
    {who:'Moisés', t:'Eis que, quando vier aos filhos de Israel e lhes disser: O Deus de vossos pais me enviou a vós; e eles me disserem: Qual é o seu nome? Que lhes direi?', ref:'Êx 3:13'},
    {who:'O Senhor', t:'EU SOU O QUE SOU. Assim dirás aos filhos de Israel: EU SOU me enviou a vós.', ref:'Êx 3:14'},
    {game:'lacuna', w:'SOU', ops:['FUI','SEREI']},
    {who:'O Senhor', t:'Este é meu nome eternamente, e este é meu memorial de geração em geração.', ref:'Êx 3:15'},
    {nar:'Deus avisou: o rei do Egito não vos deixará ir, senão por uma mão forte. Mas eu estenderei a minha mão e ferirei o Egito, e depois vos deixará ir; e não saireis vazios.', ref:'Êx 3:19-21'},
    {game:'quem', ops:['O Senhor','Moisés'], ref:'Êx 3', done:'Moisés pergunta "quem sou eu?"; Deus responde com quem ele é: EU SOU.', items:[
      {t:'Eis-me aqui.', who:'Moisés', ref:'Êx 3:4'},
      {t:'Tira os teus sapatos de teus pés.', who:'O Senhor', ref:'Êx 3:5'},
      {t:'Quem sou eu, que vá a Faraó?', who:'Moisés', ref:'Êx 3:11'},
      {t:'EU SOU O QUE SOU.', who:'O Senhor', ref:'Êx 3:14'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'EU SOU O QUE SOU. Assim dirás: EU SOU me enviou a vós', ref:'Êx 3:14'}
  ]}
 ],
 notes:{
  'sarca-nao-consumia':{tipo:'teo', t:'Não se consumia', p:['Moisés estava trabalhando, cuidando das ovelhas, quando Deus apareceu. Matthew Henry observa que Satanás gosta de nos achar ociosos, mas Deus se agrada de nos achar ocupados. E vê na sarça que arde sem se consumir uma imagem do povo no Egito: queimando nos fornos de tijolo, mas não destruído.','Mackintosh fala do "lado de trás do deserto" como o lugar sagrado onde a natureza é posta no pó e só Deus é exaltado. Ali Moisés aprendeu que a santidade vem da presença de Deus: o chão era santo porque Deus estava ali.'], src:'Êx 3:1-5; Is 43:2; 2Co 4:8-9; Matthew Henry, Comentário sobre Êxodo 3; C. H. Mackintosh, Notas sobre Êxodo 3.'},
  desci:{tipo:'teo', t:'Tenho visto, ouvido, conhecido', p:['Deus responde ao fim do capítulo 2 com os mesmos verbos: tenho visto, tenho ouvido, conheci as suas dores, desci para livrá-lo (Êx 3:7-8). Deus não só sabe do sofrimento, ele o sente e desce.','A terra prometida é descrita como terra que mana leite e mel (Êx 3:8), uma terra boa e larga. Deus não livra apenas "de" algo, mas "para" algo: tira do Egito para levar à terra da promessa.'], src:'Êx 2:23-25; 3:7-10; Is 63:9; Jo 1:14.'},
  'eu-sou':{tipo:'teo', t:'O nome', p:['EU SOU O QUE SOU (em hebraico, ehyeh asher ehyeh) explica o nome de Deus, YHWH, que as nossas Bíblias traduzem como "o Senhor". Matthew Henry diz que o nome mostra que Deus existe por si mesmo e não depende de nada; e que é fiel a todas as suas promessas, imutável na palavra e na natureza.','Moisés perguntou "quem sou eu?", e Deus respondeu dizendo quem ele é. Jesus usou as mesmas palavras: antes que Abraão existisse, EU SOU (Jo 8:58). E os judeus pegaram pedras para atirar nele, porque entenderam o que ele dizia.'], src:'Êx 3:13-15; 6:2-3; Jo 8:58; 18:5-6; Ap 1:8; Matthew Henry, Comentário sobre Êxodo 3.'}
 },
 endTitle:'EU SOU me enviou', endText:'Pastoreando as ovelhas no Horebe, Moisés viu uma sarça que ardia e não se consumia. Deus o chamou pelo nome, mandou tirar as sandálias e disse: tenho visto a aflição do meu povo, desci para livrá-lo. A "quem sou eu?" Deus respondeu: eu serei contigo. E revelou o seu nome: EU SOU O QUE SOU.',
 events:[['A sarça que não se consumia','Êx 3:2'],['Moisés, Moisés! Eis-me aqui','Êx 3:4'],['Terra santa','Êx 3:5'],['Desci para livrá-lo','Êx 3:8'],['Quem sou eu?','Êx 3:11'],['EU SOU O QUE SOU','Êx 3:14']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Antes que Abraão existisse, eu sou.','Jo 8:58'],['Eu sou o Deus de Abraão, e o Deus de Isaque, e o Deus de Jacó. Ora, Deus não é Deus de mortos, mas de vivos.','Mt 22:32'],['O nosso Deus é um fogo consumidor.','Hb 12:29']]},
 promessa:{t:'Certamente eu serei contigo', ref:'Êx 3:12; Mt 28:20'},
 versiculo:{v:'EU SOU O QUE SOU. Assim dirás: EU SOU me enviou a vós', ref:'Êx 3:14'},
 conversa:['O que havia de estranho na sarça? (Êx 3:2)','O que Deus disse que tinha visto e ouvido? (Êx 3:7-8)','Qual nome Deus revelou a Moisés? (Êx 3:14)'],
 read:'Leiam Êxodo 3:1-15 e João 8:56-59. Perguntem: o que significa Jesus dizer "EU SOU"?',
 estudo:{
  leitura:'Êxodo 3; 6:2-8; Mateus 22:31-32; João 8:56-59; Atos 7:30-35',
  interpretar:[
   {q:'Por que a terra onde Moisés estava era santa?',
    ops:['Por causa da presença de Deus ali','Por causa de um templo antigo naquele monte','Por causa dos sacrifícios feitos por Jetro'],
    com:'O lugar em que tu estás é terra santa (Êx 3:5). Não havia templo; havia Deus. A santidade vem da presença de Deus. Moisés tirou as sandálias e cobriu o rosto: reverência diante do Deus santo (Êx 3:6).', refs:'Êx 3:5-6; Js 5:15; Is 6:1-5'},
   {q:'Moisés perguntou "quem sou eu?". Por que a resposta de Deus foi "eu serei contigo"?',
    com:'Porque a questão não era quem Moisés era, mas quem estaria com ele. Henry diz que todas as objeções são respondidas em "certamente eu serei contigo; isso basta". A força do enviado é a presença de quem envia (Mt 28:20).', refs:'Êx 3:11-12; Js 1:5; Mt 28:18-20'},
   {q:'O que Jesus quis dizer em João 8:58: "antes que Abraão existisse, eu sou"?',
    ops:['Que ele é o EU SOU, o Deus eterno da sarça','Que ele era mais velho que Abraão por alguns anos','Que ele conhecia Abraão de livros'],
    com:'Jesus não disse "eu era", mas "eu sou", usando o nome de Êxodo 3:14. Os judeus entenderam e pegaram pedras para o apedrejar (Jo 8:59). Quando foram prendê-lo, ele disse "sou eu", e recuaram e caíram por terra (Jo 18:5-6).', refs:'Êx 3:14; Jo 8:56-59; 18:5-6'}
  ],
  comparar:{t:'EU SOU', passagens:[
    {ref:'Êx 3:14', t:'EU SOU O QUE SOU.'},
    {ref:'Jo 8:58', t:'Antes que Abraão existisse, eu sou.'},
    {ref:'Ap 1:8', t:'Eu sou o Alfa e o Ômega, o Princípio e o Fim, diz o Senhor, que é, e que era, e que há de vir.'}],
   q:'O que essas passagens mostram?',
   com:'O Deus da sarça é eterno e fiel. Jesus se apresenta com o mesmo nome, e Apocalipse fecha a Bíblia com ele. O Deus que desceu para livrar Israel desceu em Cristo para nos livrar.'},
  cristo:'Na sarça, o Anjo do Senhor falou como o próprio Deus: EU SOU. Jesus disse a mesma coisa: antes que Abraão existisse, EU SOU (Jo 8:58). O Deus que viu a aflição e desceu para livrar (Êx 3:8) desceu de vez em Cristo, que se fez carne e habitou entre nós (Jo 1:14). E a promessa a Moisés é a promessa de Jesus aos seus: eis que estou convosco todos os dias (Mt 28:20).',
  aplicar:['Que tarefa faz você dizer "quem sou eu?". Escreva Êxodo 3:12 e leve com você esta semana.','Moisés tirou as sandálias. Como você pode mostrar reverência a Deus no seu tempo de oração?']
 }});

/* ===================== Êx 4:1-17 ===================== */
CAPS.push({...ERA, id:'ex-05', title:'Êxodo 4: os sinais e as desculpas de Moisés', ref:'Êx 4:1-17',
 scenes:[
  {place:'Que é isso na tua mão?', ref:'Êx 4:1-5', bg:'sarca', cue:'sonho', flags:{gente:[{...MOI, x:150}]},
   hot:[{n:'vara-mao',x:280,y:280,label:'A vara'}], beats:[
    {who:'Moisés', t:'Mas eis que me não crerão, nem ouvirão a minha voz, porque dirão: O Senhor não te apareceu.', ref:'Êx 4:1'},
    {who:'O Senhor', t:'Que é isso na tua mão?', ref:'Êx 4:2'},
    {who:'Moisés', t:'Uma vara.', ref:'Êx 4:2'},
    {nar:'Deus disse: Lança-a na terra. Ele a lançou, e tornou-se em cobra; e Moisés fugia dela. Então Deus disse: Estende a tua mão e pega-lhe pela cauda. E tornou-se em vara na sua mão.', ref:'Êx 4:3-4'},
    {game:'lacuna', w:'cobra', ops:['árvore','pedra']},
    {game:'texto', q:'O que Deus perguntou a Moisés?', ops:['Que é isso na tua mão?','Por que estás triste?','Onde está teu irmão?'], ref:'Êx 4:2', tip:'Deus começou com o que Moisés já tinha.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A mão leprosa e a água em sangue', ref:'Êx 4:6-9', bg:'sarca', cue:'alianca', flags:{gente:[{...MOI, x:150}]},
   hot:[{n:'tres-sinais',x:280,y:260,label:'Três sinais'}], beats:[
    {nar:'Deus disse: Mete agora a tua mão no teu seio. E, tirando-a, eis que a sua mão estava leprosa, branca como a neve. Tornou a metê-la, e ela se tornou como a outra carne.', ref:'Êx 4:6-7'},
    {game:'lacuna', w:'leprosa', ops:['dourada','ferida']},
    {nar:'E, se ainda não crerem, tomarás das águas do rio e as derramarás na terra seca; e as águas se tornarão em sangue sobre a terra seca.', ref:'Êx 4:9'},
    {game:'classificar', prompt:'Que sinal Deus deu?', cats:['A vara','A mão','A água'], ref:'Êx 4:2-9', done:'Três sinais para mostrar que o Deus de Abraão, Isaque e Jacó tinha aparecido.', items:[
      {t:'Tornou-se em cobra, e depois em vara', c:'A vara', ref:'Êx 4:3-4'},
      {t:'Branca como a neve, e depois curada', c:'A mão', ref:'Êx 4:6-7'},
      {t:'Derramada na terra seca, virou sangue', c:'A água', ref:'Êx 4:9'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Quem fez a boca do homem?', ref:'Êx 4:10-17', bg:'sarca', cue:'luto', flags:{gente:[{...MOI, x:150}]},
   hot:[{n:'boca',x:280,y:260,label:'Eu serei com a tua boca'}], beats:[
    {who:'Moisés', t:'Ah! Senhor! Eu não sou homem eloquente, nem de ontem nem de anteontem, nem ainda desde que tens falado ao teu servo; porque sou pesado de boca e pesado de língua.', ref:'Êx 4:10'},
    {who:'O Senhor', t:'Quem fez a boca do homem? Ou quem fez o mudo, ou o surdo, ou o que vê, ou o cego? Não sou eu, o Senhor? Vai, pois, agora, e eu serei com a tua boca e te ensinarei o que hás de falar.', ref:'Êx 4:11-12'},
    {game:'lacuna', w:'boca', ops:['casa','vara']},
    {who:'Moisés', t:'Ah! Senhor! Envia pela mão daquele a quem tu hás de enviar.', ref:'Êx 4:13'},
    {nar:'Então, se acendeu a ira do Senhor contra Moisés, e disse: Não é Arão, o levita, teu irmão? Eu sei que ele falará muito bem. Ele falará por ti ao povo. Toma, pois, esta vara na tua mão, com que farás os sinais.', ref:'Êx 4:14-17'},
    {game:'ordem', prompt:'Ponha as desculpas de Moisés em ordem.', items:['Quem sou eu?','Qual é o seu nome?','Eles não me crerão','Não sou eloquente','Envia outro'], ref:'Êx 3:11 – 4:13', done:'Cinco desculpas, cinco respostas. Deus é paciente, mas não desiste de quem chamou.'},
    {game:'quem', ops:['O Senhor','Moisés'], ref:'Êx 4', done:'Moisés olha para as suas limitações; Deus aponta para si mesmo.', items:[
      {t:'Eis que me não crerão.', who:'Moisés', ref:'Êx 4:1'},
      {t:'Que é isso na tua mão?', who:'O Senhor', ref:'Êx 4:2'},
      {t:'Sou pesado de boca e pesado de língua.', who:'Moisés', ref:'Êx 4:10'},
      {t:'Quem fez a boca do homem?', who:'O Senhor', ref:'Êx 4:11'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Vai, pois, agora, e eu serei com a tua boca e te ensinarei o que hás de falar', ref:'Êx 4:12'}
  ]}
 ],
 notes:{
  'vara-mao':{tipo:'teo', t:'A vara', p:['A vara era o cajado comum de pastor, a ferramenta do trabalho diário de Moisés. Deus começou com o que ele já tinha na mão. Daqui em diante ela é chamada "a vara de Deus" (Êx 4:20).','Matthew Henry nota que a serpente era símbolo do poder de Faraó, e que, pela mão de Moisés, esse poder seria apanhado e dominado. Deus disse para pegar a cobra pela cauda, o jeito mais perigoso: obedecer exigia fé.'], src:'Êx 4:2-5,17,20; 7:10-12; 17:9; Matthew Henry, Comentário sobre Êxodo 4.'},
  'tres-sinais':{tipo:'hist', t:'Três sinais', p:['Os três sinais falavam a linguagem do Egito: a serpente era símbolo da coroa de Faraó; a lepra era a doença mais temida; o Nilo era a fonte de vida do país. Deus mostrou poder sobre cada um.','Os sinais não eram para Moisés se exibir, mas para que o povo cresse que o Senhor, o Deus de seus pais, tinha aparecido (Êx 4:5). E o povo creu: inclinaram-se e adoraram (Êx 4:31).'], src:'Êx 4:1-9,29-31; 7:14-21; Mc 16:20.'},
  boca:{tipo:'teo', t:'Eu serei com a tua boca', p:['Matthew Henry escreve que não devemos julgar os homens pela facilidade de falar: muita sabedoria e valor podem estar numa língua lenta. E que até Arão, que falava bem, não falaria a propósito sem a ajuda constante de Deus: sem a graça divina, os melhores dons falham.','A ira de Deus se acendeu quando Moisés disse "envia outro" (Êx 4:13-14). A humildade verdadeira obedece; a falsa humildade se recusa. Paulo disse: a nossa capacidade vem de Deus (2Co 3:5).'], src:'Êx 4:10-17; Jr 1:6-9; 1Co 2:1-5; 2Co 3:5; Matthew Henry, Comentário sobre Êxodo 4.'}
 },
 endTitle:'Eu serei com a tua boca', endText:'Moisés disse que o povo não creria, e Deus deu três sinais: a vara virou cobra, a mão ficou leprosa e foi curada, e a água do rio viraria sangue. Moisés disse que não era eloquente, e Deus respondeu: quem fez a boca do homem? Quando pediu que Deus mandasse outro, Deus deu Arão como porta-voz e mandou levar a vara.',
 events:[['Eles não me crerão','Êx 4:1'],['Que é isso na tua mão?','Êx 4:2'],['A vara vira cobra','Êx 4:3'],['A mão leprosa','Êx 4:6'],['Quem fez a boca do homem?','Êx 4:11'],['Arão falará por ti','Êx 4:16']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não estejais cuidadosos de como ou do que haveis de falar, porque naquela mesma hora vos será ministrado o que haveis de dizer.','Mt 10:19'],['A minha palavra e a minha pregação não consistiram em palavras persuasivas de sabedoria humana, mas em demonstração do Espírito e de poder.','1Co 2:4'],['A nossa capacidade vem de Deus.','2Co 3:5']]},
 promessa:{t:'Deus estará com a boca de quem ele envia', ref:'Êx 4:12; Mt 10:19-20'},
 versiculo:{v:'Vai, pois, agora, e eu serei com a tua boca e te ensinarei o que hás de falar', ref:'Êx 4:12'},
 conversa:['O que Deus perguntou sobre a mão de Moisés? (Êx 4:2)','Quais foram os três sinais? (Êx 4:3-9)','O que Deus respondeu quando Moisés disse que não era eloquente? (Êx 4:11-12)'],
 read:'Leiam Êxodo 4:1-17 e 1 Coríntios 1:26 – 2:5. Perguntem: que desculpas eu dou a Deus, e o que ele responde?',
 estudo:{
  leitura:'Êxodo 3:11 – 4:17; Jeremias 1:4-9; Mateus 10:16-20; 1 Coríntios 1:26 – 2:5; 2 Coríntios 3:4-6',
  interpretar:[
   {q:'Por que Deus perguntou "que é isso na tua mão?"',
    ops:['Para mostrar que usaria o que Moisés já tinha','Para mandar Moisés jogar fora a sua arma','Para saber se Moisés ainda era pastor'],
    com:'Deus começou com o cajado de pastor, a coisa mais comum da vida de Moisés. Daqui em diante seria "a vara de Deus" (Êx 4:20). Deus usa o que entregamos a ele: cinco pães e dois peixes (Jo 6:9), uma aguilhada (Jz 3:31), uma funda (1Sm 17:40).', refs:'Êx 4:2,17,20; Jo 6:9'},
   {q:'Qual a diferença entre a humildade de "quem sou eu?" e o pedido "envia outro"?',
    com:'"Quem sou eu?" pode ser humildade sincera, e Deus respondeu com paciência (Êx 3:12). Mas "envia pela mão daquele a quem tu hás de enviar" foi recusa, e a ira de Deus se acendeu (Êx 4:13-14). Henry diz que havia em Moisés covardia e incredulidade. A humildade verdadeira diz: eis-me aqui, envia-me (Is 6:8).', refs:'Êx 3:11-12; 4:10-14; Is 6:8'},
   {q:'O que Deus respondeu à objeção "sou pesado de boca"?',
    ops:['Quem fez a boca do homem? Eu serei com a tua boca','Tens razão, e por isso mandarei outro no teu lugar','Pratica durante quarenta dias e a tua língua se soltará'],
    com:'Quem fez a boca do homem?... Não sou eu, o Senhor? Vai, pois, agora, e eu serei com a tua boca (Êx 4:11-12). O Criador da boca é capaz de usá-la. Paulo também não pregou com palavras persuasivas, mas em demonstração do Espírito (1Co 2:4).', refs:'Êx 4:10-12; 1Co 2:1-5; 2Co 12:9'}
  ],
  comparar:{t:'eu porei as minhas palavras', passagens:[
    {ref:'Êx 4:12', t:'Eu serei com a tua boca e te ensinarei o que hás de falar.'},
    {ref:'Jr 1:9', t:'Eis que ponho as minhas palavras na tua boca.'},
    {ref:'Mt 10:20', t:'Porque não sois vós quem falará, mas o Espírito de vosso Pai é que fala em vós.'}],
   q:'O que essas passagens mostram?',
   com:'Moisés, Jeremias e os discípulos se sentiam incapazes de falar. Deus prometeu a mesma coisa: ele mesmo poria as palavras. O mensageiro não precisa ser eloquente; precisa ser fiel.'},
  cristo:'Moisés era pesado de boca e precisou de Arão para falar. Cristo é a própria Palavra de Deus (Jo 1:1). Nunca homem algum falou como este homem (Jo 7:46). E ele promete aos seus o Espírito, que lhes dará o que dizer (Mt 10:19-20). Os sinais de Moisés apontavam para quem tem poder sobre a serpente, a doença e a morte.',
  aplicar:['Que desculpa você tem dado a Deus? Escreva-a e, ao lado, o que Deus responde em Êxodo 4:11-12.','"Que é isso na tua mão?" Que dom, ferramenta ou oportunidade você já tem e pode entregar a Deus?']
 }});

})();
