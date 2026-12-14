"use strict";
/* FICHAS DOS LUGARES (1): cidades de Canaã e da Transjordânia.
   Campos: b = na Bíblia, h = na história, hoje = onde fica hoje, alt = altitude, geo = geografia,
   tempo = linha do tempo [quando, o que aconteceu, referência], busca = nomes procurados nos estudos.
   Onde LUGARES (js/lugares.js) já traz b/h/src, a ficha usa o de lá e acrescenta o resto.
   Altitudes aproximadas; identificações discutidas são ditas como discutidas. */
window.LINFO = window.LINFO || {};
(function(){
const I = (k, o) => { window.LINFO[k] = Object.assign(window.LINFO[k] || {}, o); };

I('jerusalem', {busca:['Jerusalém','Salém','Sião','Jebus'], alt:'≈ 760 m', hoje:'Cidade de Jerusalém; a Cidade Velha, murada, guarda o monte do templo e a antiga Cidade de Davi, ao sul.',
  geo:'Num divisor de águas dos montes de Judá, cercada pelos vales do Cedrom e de Hinom. Fácil de defender, com a fonte de Giom ao pé do monte.',
  tempo:[['Abraão','Melquisedeque, rei de Salém, abençoa Abrão','Gn 14:18'],['Abraão','Isaque é oferecido no monte Moriá','Gn 22:2; 2Cr 3:1'],['Davi','Davi toma a fortaleza de Sião','2Sm 5:6-9'],['Salomão','O templo é dedicado e a glória enche a casa','1Rs 8:10-11'],['586 a.C.','Babilônia destrói a cidade e o templo','2Rs 25:8-10'],['Esdras e Neemias','O templo e os muros são reconstruídos','Ed 6:15; Ne 6:15'],['Jesus','Jesus morre e ressuscita junto à cidade','Lc 24:46-47']]});
I('belem', {busca:['Belém','Efrata'], alt:'≈ 775 m', hoje:'Cidade de Belém, na Cisjordânia, cerca de 8 km ao sul de Jerusalém.',
  geo:'Numa crista dos montes de Judá, entre campos de cevada e trigo, na beira do deserto de Judá a leste.',
  tempo:[['Jacó','Raquel morre e é sepultada no caminho de Efrata','Gn 35:19'],['Juízes','Rute colhe nos campos de Boaz','Rt 2'],['Samuel','Davi é ungido rei em Belém','1Sm 16:13'],['Miqueias','O profeta anuncia o governante que sairá de Belém','Mq 5:2'],['Jesus','Jesus nasce em Belém','Lc 2:4-7; Mt 2:1']]});
I('hebrom', {busca:['Hebrom','Manre','Macpela','Quiriate-Arba'], alt:'≈ 930 m', hoje:'Cidade de Hebrom (Al-Khalil), na Cisjordânia; o edifício de Herodes sobre a cova de Macpela ainda está de pé.',
  geo:'Um dos pontos mais altos dos montes de Judá, com fontes, vinhas e oliveiras; cruzamento do Caminho da Serra.',
  tempo:[['Abraão','Abrão habita junto aos carvalhais de Manre','Gn 13:18'],['Abraão','Compra da cova de Macpela para sepultar Sara','Gn 23'],['Josué','Calebe recebe Hebrom por herança','Js 14:13-14'],['Davi','Davi reina sete anos e meio em Hebrom','2Sm 5:5'],['Absalão','Absalão se proclama rei em Hebrom','2Sm 15:10']]});
I('berseba', {busca:['Berseba'], b:'Abraão cavou ali um poço e fez aliança com Abimeleque; Isaque também morou ali (Gn 21:31-33; 26:23-33). Elias passou por Berseba fugindo de Jezabel (1Rs 19:3). "De Dã até Berseba" quer dizer de norte a sul de Israel (Jz 20:1).',
  h:'Tel Sheva, junto à cidade moderna de Beersheba, no norte do Neguebe. As escavações mostram uma cidade fortificada do tempo dos reis, com um grande poço junto à porta.', src:'Gn 21:31-33; 26:23-33; 46:1; 1Rs 19:3; Jz 20:1.',
  alt:'≈ 280 m', hoje:'Tel Sheva, a leste da cidade de Beersheba, em Israel.', geo:'Na passagem entre as terras cultivadas e o deserto do Neguebe; poços em vez de fontes.',
  tempo:[['Abraão','Abraão planta uma tamargueira e invoca o Senhor','Gn 21:33'],['Isaque','Deus aparece a Isaque de noite','Gn 26:23-24'],['Jacó','Jacó oferece sacrifícios antes de descer ao Egito','Gn 46:1-4'],['Elias','Elias deixa o moço ali e segue para o deserto','1Rs 19:3']]});
I('gerar', {busca:['Gerar'], b:'Abraão e depois Isaque peregrinaram em Gerar, terra do rei Abimeleque; ali os dois disseram que a esposa era irmã (Gn 20; 26:1-11). Os servos de Isaque reabriram poços e brigaram com os pastores de Gerar (Gn 26:17-22).',
  h:'Provavelmente Tel Haror, junto ao uádi Gerar, a noroeste de Berseba. A identificação é discutida.', src:'Gn 20; 26:1-22; 2Cr 14:13-14.',
  alt:'≈ 150 m', hoje:'Provavelmente Tel Haror (Tel Gera), em Israel, entre Gaza e Berseba.', geo:'Terra de planície e pastagem na beira do Neguebe ocidental.',
  tempo:[['Abraão','Deus protege Sara na casa de Abimeleque','Gn 20:3-7'],['Isaque','Isaque semeia e colhe cem vezes mais','Gn 26:12'],['Isaque','Os poços Eseque, Sitna e Reobote','Gn 26:20-22']]});
I('siquem', {busca:['Siquém'], alt:'≈ 550 m', hoje:'Tell Balata, na periferia de Nablus, na Cisjordânia.', geo:'No vale estreito entre os montes Ebal e Gerizim, cruzamento de estradas no centro da terra, com muitas fontes.',
  tempo:[['Abraão','Primeiro altar de Abrão em Canaã','Gn 12:6-7'],['Jacó','Jacó compra um campo e levanta um altar','Gn 33:18-20'],['Josué','Renovação da aliança entre Ebal e Gerizim','Js 8:30-35; 24:1-25'],['Juízes','Abimeleque se faz rei em Siquém','Jz 9'],['Roboão','As dez tribos rejeitam Roboão','1Rs 12:1-16'],['Jesus','Jesus fala com a samaritana junto ao poço de Jacó','Jo 4:5-6']]});
I('betel', {busca:['Betel','Luz'], alt:'≈ 880 m', hoje:'Costuma ser identificada com Beitin, na Cisjordânia, cerca de 16 km ao norte de Jerusalém.', geo:'Na crista dos montes de Efraim, sobre o Caminho da Serra, perto da fronteira entre Benjamim e Efraim.',
  tempo:[['Abraão','Abrão arma a tenda entre Betel e Ai','Gn 12:8'],['Jacó','A escada e a promessa: casa de Deus','Gn 28:10-22'],['Jacó','Jacó volta e levanta um altar','Gn 35:1-15'],['Juízes','A arca fica em Betel por um tempo','Jz 20:26-27'],['Jeroboão','O bezerro de ouro é posto em Betel','1Rs 12:28-29'],['Josias','Josias derruba o altar de Betel','2Rs 23:15']]});
I('ai', {busca:['Ai'], alt:'≈ 850 m', hoje:'Discutida: et-Tell ou Khirbet el-Maqatir, perto de Beitin, na Cisjordânia.', geo:'A leste de Betel, na beira dos montes que descem para o vale do Jordão.',
  tempo:[['Abraão','Abrão acampa entre Betel e Ai','Gn 12:8'],['Josué','Derrota por causa do pecado de Acã','Js 7:2-5'],['Josué','Ai é tomada com uma emboscada','Js 8:1-29']]});
I('gibeao', {busca:['Gibeão','Gibeom'], b:'Os gibeonitas enganaram Josué e fizeram aliança com Israel; Deus deteve o sol quando Josué os defendeu (Js 9–10). Ali estavam o tabernáculo e o altar quando Salomão pediu sabedoria (1Rs 3:4-5; 2Cr 1:3).',
  h:'El-Jib, ao norte de Jerusalém. As escavações acharam um grande poço de pedra com escada em espiral e alças de jarros com o nome "Gibeão".', src:'Js 9–10; 2Sm 2:12-17; 21:1-9; 1Rs 3:4-5; 2Cr 1:3.',
  alt:'≈ 780 m', hoje:'El-Jib, na Cisjordânia, cerca de 9 km a noroeste de Jerusalém.', geo:'Numa colina do planalto de Benjamim, junto à subida de Bete-Horom.',
  tempo:[['Josué','A aliança enganosa com os gibeonitas','Js 9'],['Josué','Sol, detém-te sobre Gibeão','Js 10:12-13'],['Davi','O tanque de Gibeão: os homens de Abner e de Joabe','2Sm 2:12-17'],['Salomão','Salomão pede sabedoria em Gibeão','1Rs 3:4-15']]});
I('gibea', {busca:['Gibeá'], b:'Cidade de Benjamim onde aconteceu o crime contra a concubina do levita, que levou à guerra contra Benjamim (Jz 19–20). Depois foi a cidade de Saul, o primeiro rei (1Sm 10:26).',
  h:'Geralmente identificada com Tell el-Ful, ao norte de Jerusalém; a identificação é discutida.', src:'Jz 19–20; 1Sm 10:26; 11:4; Os 9:9.',
  alt:'≈ 840 m', hoje:'Provavelmente Tell el-Ful, no norte de Jerusalém.', geo:'Uma colina no planalto de Benjamim, à beira do Caminho da Serra.',
  tempo:[['Juízes','O crime de Gibeá e a guerra contra Benjamim','Jz 19–20'],['Saul','Saul volta para casa em Gibeá depois de ungido','1Sm 10:26'],['Oseias','O profeta lembra os dias de Gibeá','Os 9:9']]});
I('mispa', {busca:['Mispa','Mispá'], b:'Ali Israel se reuniu nos juízes e com Samuel; ali Saul foi escolhido rei por sorte (Jz 20:1; 1Sm 7:5-12; 10:17-24). Depois da queda de Jerusalém, Gedalias governou em Mispa (2Rs 25:23).',
  h:'Geralmente identificada com Tell en-Nasbeh, ao norte de Jerusalém. Havia outra Mispa em Gileade (Jz 11:29).', src:'Jz 20:1; 1Sm 7:5-12; 10:17-24; 2Rs 25:23; Jr 40.',
  alt:'≈ 780 m', hoje:'Provavelmente Tell en-Nasbeh, na Cisjordânia, a 12 km ao norte de Jerusalém.', geo:'Uma colina fortificada sobre o Caminho da Serra, no planalto de Benjamim.',
  tempo:[['Samuel','Ebenézer: até aqui nos ajudou o Senhor','1Sm 7:12'],['Saul','Saul é escolhido rei por sorte','1Sm 10:17-24'],['Exílio','Gedalias governa em Mispa','2Rs 25:23']]});
I('jerico', {busca:['Jericó'], alt:'≈ 250 m abaixo do nível do mar', hoje:'Tell es-Sultan, junto à cidade de Jericó, na Cisjordânia.', geo:'Um oásis com a grande fonte de Eliseu, no vale do Jordão, perto do mar Salgado: a cidade das palmeiras.',
  tempo:[['Josué','Raabe esconde os espias','Js 2'],['Josué','Os muros caem','Js 6:20'],['Acabe','Hiel reedifica Jericó e perde os filhos','1Rs 16:34; Js 6:26'],['Eliseu','Eliseu sara as águas','2Rs 2:19-22'],['Jesus','O cego Bartimeu e Zaqueu','Mc 10:46; Lc 19:1-10']]});
I('sodoma', {busca:['Sodoma','Gomorra'], b:'Ló escolheu morar ali; o Senhor destruiu Sodoma e Gomorra com fogo e enxofre por causa do pecado delas (Gn 13:10-13; 19:24-28). Jesus e os apóstolos lembram Sodoma como exemplo de juízo (Lc 17:28-32; 2Pe 2:6).',
  h:'A localização é discutida: há propostas ao sul do mar Salgado e ao norte, como Tall el-Hammam, na Jordânia.', src:'Gn 13:10-13; 14; 18–19; Lc 17:28-32; 2Pe 2:6; Jd 7.',
  alt:'abaixo do nível do mar', hoje:'Local incerto, perto do mar Morto (entre Israel e a Jordânia).', geo:'A campina do Jordão, quente e bem regada antes do juízo, no ponto mais baixo da terra.',
  tempo:[['Abraão','Ló escolhe a campina e arma as tendas até Sodoma','Gn 13:10-12'],['Abraão','Abrão resgata Ló dos reis','Gn 14:12-16'],['Abraão','Abraão intercede e Sodoma é destruída','Gn 18:22-33; 19:24-25']]});
I('peniel', {busca:['Peniel','Penuel'], b:'Ali Jacó lutou com um homem até o romper do dia e disse: vi Deus face a face (Gn 32:30). Gideão castigou os homens de Penuel, e Jeroboão a fortificou (Jz 8:17; 1Rs 12:25).',
  h:'Junto ao rio Jaboque, a leste do Jordão; geralmente ligada a Tulul edh-Dhahab, na Jordânia.', src:'Gn 32:22-32; Jz 8:8-17; 1Rs 12:25.',
  alt:'≈ 0 m (vale do Jaboque)', hoje:'Provavelmente Tulul edh-Dhahab, na Jordânia.', geo:'No vale do Jaboque, que corta as montanhas de Gileade e desce ao Jordão.',
  tempo:[['Jacó','Jacó luta e recebe o nome Israel','Gn 32:28-30'],['Gideão','Os homens de Penuel recusam pão','Jz 8:8-17'],['Jeroboão','Jeroboão edifica Penuel','1Rs 12:25']]});
I('dota', {alt:'≈ 350 m', hoje:'Tell Dothan, ao norte de Nablus, na Cisjordânia.', geo:'Numa planície com boas pastagens, por onde passava a estrada das caravanas de Gileade para o Egito.',
  tempo:[['José','José é vendido aos ismaelitas','Gn 37:17-28'],['Eliseu','O monte cheio de cavalos e carros de fogo','2Rs 6:13-17']]});
I('hazor', {busca:['Hazor'], b:'Jabim, rei de Hazor, liderou os reis do norte contra Josué, e Hazor foi queimada (Js 11:1-13). Outro Jabim oprimiu Israel no tempo de Débora (Jz 4:2). Salomão fortificou Hazor (1Rs 9:15).',
  h:'Tel Hazor, ao norte do mar da Galileia, a maior cidade cananeia de Canaã. As escavações acharam uma camada de destruição por fogo e um portão de seis câmaras do tempo dos reis.', src:'Js 11:1-13; Jz 4:2; 1Rs 9:15; 2Rs 15:29.',
  alt:'≈ 230 m', hoje:'Tel Hazor, parque nacional no norte de Israel.', geo:'Sobre o Caminho do Mar, dominando o vale do Hulé e a passagem para Damasco.',
  tempo:[['Josué','Hazor, cabeça dos reinos, é queimada','Js 11:10-11'],['Débora','Jabim, rei de Hazor, oprime Israel','Jz 4:2'],['Salomão','Salomão fortifica Hazor','1Rs 9:15'],['732 a.C.','Tiglate-Pileser toma Hazor','2Rs 15:29']]});
I('silo', {alt:'≈ 700 m', hoje:'Tel Shiloh (Khirbet Seilun), na Cisjordânia.', geo:'Num vale tranquilo dos montes de Efraim, a leste do Caminho da Serra.',
  tempo:[['Josué','O tabernáculo é armado em Siló','Js 18:1'],['Juízes','As filhas de Siló dançam nas vinhas','Jz 21:19-21'],['Samuel','Ana ora e Samuel é chamado','1Sm 1–3'],['Samuel','A arca sai de Siló e é tomada','1Sm 4'],['Jeremias','Siló é lembrada como aviso','Jr 7:12-14']]});
I('megido', {busca:['Megido','Armagedom'], b:'Josué venceu o rei de Megido; Salomão fortificou a cidade (Js 12:21; 1Rs 9:15). O rei Josias morreu em Megido lutando contra Faraó Neco (2Rs 23:29). Apocalipse fala do lugar chamado Armagedom, "monte de Megido" (Ap 16:16).',
  h:'Tel Megiddo, que guardava a passagem do Caminho do Mar para o vale de Jezreel. Tem mais de vinte camadas de cidades, estábulos ou armazéns e um túnel de água.', src:'Js 12:21; Jz 5:19; 1Rs 9:15; 2Rs 23:29; Ap 16:16.',
  alt:'≈ 160 m', hoje:'Tel Megiddo, parque nacional no norte de Israel.', geo:'Na saída do desfiladeiro do Carmelo para o vale de Jezreel: quem dominava Megido dominava a estrada.',
  tempo:[['Josué','O rei de Megido é derrotado','Js 12:21'],['Débora','A batalha junto às águas de Megido','Jz 5:19'],['Salomão','Salomão fortifica Megido','1Rs 9:15'],['609 a.C.','Josias morre em Megido','2Rs 23:29'],['Apocalipse','Armagedom','Ap 16:16']]});
I('harode', {busca:['Harode'], b:'Junto à fonte de Harode, Deus reduziu o exército de Gideão aos trezentos que lamberam a água (Jz 7:1-7).',
  h:'Ein Harod (Ain Jalud), ao pé do monte Gilboa, no vale de Jezreel.', src:'Jz 7:1-8; 1Sm 29:1.',
  alt:'≈ 0 m (pé do Gilboa)', hoje:'Ein Harod, parque Maayan Harod, em Israel.', geo:'Uma fonte forte que sai de uma gruta no pé norte do Gilboa e corre para o vale.',
  tempo:[['Gideão','Os trezentos que lamberam a água','Jz 7:5-7'],['Saul','Israel acampa junto à fonte de Jezreel','1Sm 29:1']]});
I('zora', {alt:'≈ 350 m', hoje:'Tel Tzora, perto de Beit Shemesh, em Israel.', geo:'Numa colina sobre o vale de Soreque, na fronteira entre Dã, Judá e a Filístia.',
  tempo:[['Juízes','O Anjo anuncia o nascimento de Sansão','Jz 13:2-5'],['Juízes','Sansão é sepultado entre Zorá e Estaol','Jz 16:31'],['Juízes','Os danitas partem de Zorá para o norte','Jz 18:2,11']]});
I('da', {busca:['Dã'], b:'Antes chamada Laís; a tribo de Dã a tomou e pôs ali um ídolo (Jz 18:27-31). Jeroboão pôs ali um dos bezerros de ouro (1Rs 12:29). "De Dã até Berseba" marca a terra de norte a sul (1Sm 3:20).',
  h:'Tel Dan, junto a uma das fontes do Jordão. Achou-se ali uma porta de barro do tempo dos patriarcas, um lugar de culto do tempo dos reis e uma inscrição aramaica que cita a "casa de Davi".', src:'Gn 14:14; Jz 18; 1Rs 12:29-30; 1Sm 3:20.',
  alt:'≈ 200 m', hoje:'Tel Dan, reserva natural no extremo norte de Israel.', geo:'Ao pé do monte Hermom, onde brota a maior fonte do Jordão, entre bosques e água fria.',
  tempo:[['Abraão','Abrão persegue os reis até Dã','Gn 14:14'],['Juízes','Os danitas tomam Laís e põem um ídolo','Jz 18:27-31'],['Jeroboão','O bezerro de ouro em Dã','1Rs 12:29']]});
I('laquis', {busca:['Laquis'], b:'Josué tomou Laquis (Js 10:31-32). Senaqueribe a cercou e tomou no tempo de Ezequias (2Rs 18:14,17). Foi uma das últimas cidades de Judá a resistir à Babilônia (Jr 34:7).',
  h:'Tel Lachish, a segunda cidade de Judá. Os relevos de Senaqueribe, hoje no Museu Britânico, mostram o cerco; as "cartas de Laquis" são de pouco antes de 586 a.C.', src:'Js 10:31-32; 2Rs 14:19; 18:14-17; Jr 34:7.',
  alt:'≈ 250 m', hoje:'Tel Lachish, parque nacional em Israel.', geo:'Uma grande colina na Sefelá, guardando a estrada que sobe da costa para Hebrom.',
  tempo:[['Josué','Josué toma Laquis','Js 10:31-32'],['701 a.C.','Senaqueribe cerca Laquis','2Rs 18:14'],['588 a.C.','Laquis resiste à Babilônia','Jr 34:7']]});
I('samaria', {busca:['Samaria'], b:'Onri comprou o monte e edificou Samaria, capital do reino do norte (1Rs 16:24). Acabe levantou ali um templo a Baal (1Rs 16:32). A Assíria a tomou em 722 a.C. (2Rs 17:5-6).',
  h:'Sebastia, na Cisjordânia. As escavações acharam o palácio dos reis de Israel e marfins entalhados, como os que Amós condena (Am 3:15; 6:4).', src:'1Rs 16:24-32; 2Rs 6:24 – 7:20; 17:5-6; Am 3:15; At 8:5.',
  alt:'≈ 430 m', hoje:'Sebastia, perto de Nablus, na Cisjordânia.', geo:'Um monte isolado com encostas íngremes e vista para o mar: fácil de defender.',
  tempo:[['Onri','Onri edifica Samaria','1Rs 16:24'],['Acabe','O templo de Baal em Samaria','1Rs 16:32'],['Eliseu','O cerco e a fome; quatro leprosos acham o arraial vazio','2Rs 6:24 – 7:16'],['722 a.C.','A Assíria toma Samaria','2Rs 17:5-6'],['Atos','Filipe prega em Samaria','At 8:5']]});
I('jezreel', {busca:['Jezreel'], b:'Acabe tinha um palácio em Jezreel, e ali estava a vinha de Nabote (1Rs 21:1). Jeú matou Jorão e Jezabel ali (2Rs 9).',
  h:'Tel Jezreel, no vale de Jezreel. Escavações acharam um recinto fortificado do tempo de Onri e Acabe.', src:'1Rs 18:45-46; 21; 2Rs 9:30-37; Os 1:4.',
  alt:'≈ 100 m', hoje:'Tel Jezreel, no norte de Israel.', geo:'Numa colina baixa no pé do Gilboa, olhando o vale mais fértil do país.',
  tempo:[['Elias','Elias corre diante de Acabe até Jezreel','1Rs 18:46'],['Acabe','A vinha de Nabote','1Rs 21'],['Jeú','Jeú e o fim de Jezabel','2Rs 9:30-37']]});
I('engedi', {busca:['En-Gedi'], b:'Davi se escondeu nos esconderijos de En-Gedi, e ali poupou Saul na caverna (1Sm 24). O Cântico fala das vinhas de En-Gedi (Ct 1:14).',
  h:'Um oásis com fontes e cascatas na margem oeste do mar Morto. Há ali uma sinagoga antiga com mosaicos.', src:'1Sm 23:29 – 24:22; 2Cr 20:2; Ct 1:14; Ez 47:10.',
  alt:'≈ −300 m', hoje:'Reserva natural de Ein Gedi, em Israel.', geo:'Cascatas no meio do deserto de Judá, com cabras-monteses e cavernas nas escarpas.',
  tempo:[['Davi','Davi poupa Saul na caverna','1Sm 24:3-7'],['Josafá','Os inimigos vêm por En-Gedi','2Cr 20:2'],['Ezequiel','Pescadores desde En-Gedi no rio que sai do templo','Ez 47:10']]});
I('gate', {busca:['Gate'], b:'Uma das cinco cidades dos filisteus, terra de Golias (1Sm 17:4). Davi fugiu para Gate e se fingiu de louco (1Sm 21:10-15); depois serviu Aquis, rei de Gate (1Sm 27).',
  h:'Tell es-Safi, na Sefelá. As escavações acharam inscrições com nomes parecidos com "Golias" e sinais do cerco de Hazael (2Rs 12:17).', src:'1Sm 5:8; 17:4; 21:10-15; 27; 2Rs 12:17.',
  alt:'≈ 200 m', hoje:'Tell es-Safi (Tel Tzafit), em Israel.', geo:'Na boca do vale de Elá, entre a planície filisteia e os montes de Judá.',
  tempo:[['Samuel','A arca é levada a Gate','1Sm 5:8'],['Davi','Golias de Gate','1Sm 17:4'],['Davi','Davi se finge de louco diante de Aquis','1Sm 21:13'],['Hazael','Hazael toma Gate','2Rs 12:17']]});
I('raba', {busca:['Rabá'], b:'Capital dos amonitas. Ali estava a cama de ferro de Ogue (Dt 3:11). No cerco de Rabá, Urias morreu por ordem de Davi (2Sm 11:1,14-17; 12:26-31).',
  h:'Amã, capital da Jordânia; a cidadela fica no alto da antiga Rabá. Mais tarde se chamou Filadélfia.', src:'Dt 3:11; 2Sm 11:1; 12:26-31; Am 1:14.',
  alt:'≈ 850 m', hoje:'A cidadela de Amã, na Jordânia.', geo:'Num planalto com fontes, nas cabeceiras do rio Jaboque.',
  tempo:[['Moisés','A cama de Ogue em Rabá','Dt 3:11'],['Davi','O cerco de Rabá e a morte de Urias','2Sm 11:1,17'],['Davi','Rabá é tomada','2Sm 12:29']]});
I('modin', {busca:['Modin'], b:'Não aparece no Antigo Testamento hebraico.', h:'Vila do sacerdote Matatias, onde começou a revolta dos macabeus contra Antíoco IV (1 Macabeus 2), por volta de 167 a.C. Fica perto da cidade moderna de Modi\'in.', src:'1 Macabeus 2 (livro histórico).',
  alt:'≈ 200 m', hoje:'Perto de Modi\'in, em Israel.', geo:'Nas colinas baixas entre a planície costeira e os montes de Judá.',
  tempo:[['167 a.C.','Matatias recusa sacrificar aos ídolos','1Mc 2 (história)'],['164 a.C.','A purificação do templo, lembrada na festa da Dedicação','Jo 10:22']]});
I('emaus', {busca:['Emaús'], b:'Jesus ressuscitado caminhou com dois discípulos para Emaús e foi reconhecido ao partir o pão (Lc 24:13-35).',
  h:'A localização é discutida: Emaús-Nicópolis, Abu Ghosh, Qubeibeh e Motza são propostas.', src:'Lc 24:13-35.',
  alt:'≈ 200–700 m (conforme o lugar)', hoje:'Local discutido, a oeste de Jerusalém.', geo:'Lucas diz que ficava a cerca de sessenta estádios (uns 11 km) de Jerusalém.',
  tempo:[['Jesus','Ardia em nós o nosso coração','Lc 24:32']]});
I('qumran', {busca:['Qumran','Qumrã'], b:'Não é citado na Bíblia.', h:'Ruínas junto ao mar Morto, perto das cavernas onde se acharam os Manuscritos do Mar Morto (1947–1956), com cópias de quase todos os livros do Antigo Testamento, mil anos mais antigas que as conhecidas antes.', src:'Manuscritos do Mar Morto, como o grande rolo de Isaías (1QIsa).',
  alt:'≈ −320 m', hoje:'Parque nacional de Qumran, na Cisjordânia.', geo:'Um terraço seco entre as escarpas do deserto de Judá e o mar Morto.',
  tempo:[['séc. 2 a.C. – 68 d.C.','Uma comunidade judaica copia e guarda as Escrituras','história'],['1947','Um pastor acha os primeiros rolos','história']]});
I('nazare', {busca:['Nazaré'], b:'Cidade de Maria e de José; ali o anjo anunciou o nascimento de Jesus, e ali ele cresceu (Lc 1:26-31; 2:39-51). Na sinagoga de Nazaré, Jesus leu Isaías 61 (Lc 4:16-30).',
  h:'Uma aldeia pequena no tempo de Jesus (Jo 1:46). Hoje é a maior cidade árabe de Israel.', src:'Mt 2:23; Lc 1:26; 2:39-51; 4:16-30; Jo 1:46.',
  alt:'≈ 350 m', hoje:'Nazaré, no norte de Israel.', geo:'Numa bacia nas colinas da Baixa Galileia, olhando para o vale de Jezreel ao sul.',
  tempo:[['Jesus','O anjo Gabriel visita Maria','Lc 1:26-31'],['Jesus','Jesus cresce em sabedoria','Lc 2:51-52'],['Jesus','Hoje se cumpriu esta Escritura','Lc 4:21']]});
I('cesareia', {busca:['Cesareia'], b:'Ali Pedro pregou a Cornélio, e o Espírito caiu sobre os gentios (At 10). Paulo ficou preso dois anos em Cesareia (At 23–26).',
  h:'Porto construído por Herodes, o Grande, com teatro, aqueduto e palácio. Uma pedra com o nome de Pôncio Pilatos foi achada no teatro.', src:'At 10; 21:8; 23–26.',
  alt:'≈ 0 m', hoje:'Parque nacional de Cesareia, na costa de Israel.', geo:'Na costa reta da planície de Sarom, onde Herodes fez um porto artificial.',
  tempo:[['Herodes','Herodes constrói o porto (22–10 a.C.)','história'],['Atos','Pedro na casa de Cornélio','At 10'],['Atos','Paulo diante de Félix, Festo e Agripa','At 24–26']]});
I('herodium', {busca:['Heródio'], b:'Não é citado na Bíblia, mas fica a poucos quilômetros de Belém, onde Herodes mandou matar os meninos (Mt 2:16).', h:'Palácio-fortaleza de Herodes, o Grande, num monte em forma de cone; o túmulo dele foi achado ali em 2007.', src:'Mt 2:16; Flávio Josefo, Antiguidades 15.',
  alt:'≈ 760 m', hoje:'Parque nacional de Herodium, na Cisjordânia.', geo:'Um monte em parte artificial, na beira do deserto de Judá.',
  tempo:[['c. 20 a.C.','Herodes constrói o palácio','história'],['4 a.C.','Herodes é sepultado ali','história']]});
I('dibom', {busca:['Dibom'], b:'Cidade de Moabe dada a Gade e Rúben (Nm 32:34; Js 13:9). Isaías chora sobre Dibom no juízo de Moabe (Is 15:2).',
  h:'Dhiban, na Jordânia, onde se achou em 1868 a Pedra Moabita (Estela de Mesa), em que o rei Mesa conta a revolta contra Israel (compare 2Rs 3:4-5).', src:'Nm 32:34; Is 15:2; 2Rs 3:4-5.',
  alt:'≈ 720 m', hoje:'Dhiban, na Jordânia.', geo:'No planalto de Moabe, ao norte do desfiladeiro do Arnom, junto à Estrada do Rei.',
  tempo:[['Moisés','Dibom é tomada dos amorreus','Nm 21:30'],['Jorão','Mesa, rei de Moabe, se revolta','2Rs 3:4-5'],['Isaías','O lamento sobre Dibom','Is 15:2']]});
I('gaza', {alt:'≈ 15 m', hoje:'Cidade de Gaza, na Faixa de Gaza.', geo:'Na costa, a última cidade antes do deserto que leva ao Egito, sobre o Caminho do Mar.',
  tempo:[['Josué','Gaza fica com os filisteus','Js 13:3'],['Sansão','Sansão leva as portas de Gaza e morre no templo de Dagom','Jz 16:3,21-30'],['Atos','O eunuco etíope no caminho de Gaza','At 8:26']]});
I('tiro', {busca:['Tiro'], b:'Hirão, rei de Tiro, mandou cedros e artífices para Davi e Salomão (2Sm 5:11; 1Rs 5). Os profetas anunciaram a queda da orgulhosa Tiro (Ez 26–28). Jesus esteve na região de Tiro (Mc 7:24).',
  h:'A grande cidade fenícia, numa ilha junto à costa; Alexandre, o Grande, a tomou em 332 a.C. construindo um aterro até a ilha.', src:'2Sm 5:11; 1Rs 5; Ez 26–28; Mc 7:24; At 21:3-7.',
  alt:'≈ 0 m', hoje:'Tiro (Sur), no sul do Líbano.', geo:'Uma ilha rochosa com dois portos; hoje está ligada à costa pelo aterro de Alexandre.',
  tempo:[['Davi','Hirão constrói a casa de Davi','2Sm 5:11'],['Salomão','Cedros para o templo','1Rs 5:1-10'],['Ezequiel','Profecia contra Tiro','Ez 26'],['332 a.C.','Alexandre toma Tiro','história'],['Jesus','A fé da mulher siro-fenícia','Mc 7:24-30']]});
I('sidom', {busca:['Sidom','Sídon'], b:'Sidom era o primogênito de Canaã (Gn 10:15). Jezabel era filha do rei dos sidônios (1Rs 16:31). Elias foi a Sarepta, de Sidom (1Rs 17:9).',
  h:'Saida, no Líbano, uma das cidades mais antigas da Fenícia, famosa pela púrpura e pelo vidro.', src:'Gn 10:15,19; 1Rs 16:31; 17:9; Mt 11:21-22; At 27:3.',
  alt:'≈ 0 m', hoje:'Saida, no sul do Líbano.', geo:'Porto na costa fenícia, protegido por uma pequena ilha.',
  tempo:[['Gênesis','Sidom, filho de Canaã','Gn 10:15'],['Acabe','Jezabel, filha do rei dos sidônios','1Rs 16:31'],['Jesus','Tiro e Sidom e as cidades da Galileia','Mt 11:21-22']]});
I('jope', {busca:['Jope'], b:'Os cedros para o templo chegavam por mar até Jope (2Cr 2:16). Jonas embarcou em Jope fugindo do Senhor (Jn 1:3). Pedro ressuscitou Dorcas e teve a visão do lençol em Jope (At 9:36 – 10:23).',
  h:'Jafa, hoje parte de Tel Aviv; um dos portos mais antigos do mundo.', src:'2Cr 2:16; Ed 3:7; Jn 1:3; At 9:36 – 10:23.',
  alt:'≈ 30 m', hoje:'Jafa (Yafo), em Tel Aviv-Yafo, Israel.', geo:'Um morro de arenito sobre um porto pequeno e rochoso, na costa de Sarom.',
  tempo:[['Salomão','Jangadas de cedro chegam a Jope','2Cr 2:16'],['Jonas','Jonas foge para Társis','Jn 1:3'],['Atos','Pedro ressuscita Dorcas','At 9:40'],['Atos','A visão do lençol','At 10:9-16']]});
I('asquelom', {busca:['Asquelom'], b:'Uma das cinco cidades dos filisteus (Js 13:3). Sansão matou ali trinta homens (Jz 14:19). Davi lamentou: não o publiqueis nas ruas de Asquelom (2Sm 1:20).',
  h:'Ashkelon, porto cananeu e filisteu; ali está a porta de barro em arco mais antiga conhecida (c. 1850 a.C.).', src:'Js 13:3; Jz 14:19; 1Sm 6:17; 2Sm 1:20; Am 1:8.',
  alt:'≈ 20 m', hoje:'Parque nacional de Ashkelon, em Israel.', geo:'Na costa, sobre dunas, com água doce de poços.',
  tempo:[['Sansão','Sansão desce a Asquelom','Jz 14:19'],['Davi','Não o publiqueis nas ruas de Asquelom','2Sm 1:20']]});
I('asdode', {busca:['Asdode','Azoto'], b:'Cidade filisteia; a arca foi posta no templo de Dagom em Asdode, e o ídolo caiu diante dela (1Sm 5:1-7). Filipe pregou em Azoto (At 8:40).',
  h:'Tel Ashdod, perto da cidade moderna; Sargão II da Assíria a tomou em 712 a.C. (Is 20:1).', src:'Js 13:3; 1Sm 5:1-7; Is 20:1; Ne 13:23-24; At 8:40.',
  alt:'≈ 30 m', hoje:'Tel Ashdod, em Israel.', geo:'Na planície costeira, um pouco para dentro do litoral.',
  tempo:[['Samuel','Dagom cai diante da arca','1Sm 5:3-4'],['712 a.C.','Sargão toma Asdode','Is 20:1'],['Atos','Filipe aparece em Azoto','At 8:40']]});
I('ecrom', {busca:['Ecrom'], b:'Cidade filisteia de onde a arca foi devolvida a Israel numa carroça (1Sm 5:10 – 6:16). Acazias mandou consultar Baal-Zebube, deus de Ecrom (2Rs 1:2).',
  h:'Tel Miqne; ali se achou uma inscrição real que cita o nome Ecrom e o rei Aquis.', src:'1Sm 5:10 – 6:16; 2Rs 1:2-6.',
  alt:'≈ 100 m', hoje:'Tel Miqne, em Israel.', geo:'Na fronteira entre a planície filisteia e a Sefelá, junto ao vale de Soreque.',
  tempo:[['Samuel','A arca volta de Ecrom para Bete-Semes','1Sm 6:12'],['Acazias','O deus de Ecrom','2Rs 1:2-3']]});
I('afeque', {busca:['Afeque'], b:'Em Afeque os filisteus acamparam antes de vencer Israel e tomar a arca (1Sm 4:1). Também se juntaram ali contra Saul (1Sm 29:1). Havia outras Afeques, como a da batalha de Acabe (1Rs 20:26).',
  h:'Tel Afeq (Antipátris), junto às fontes do rio Jarcom, sobre o Caminho do Mar.', src:'Js 12:18; 1Sm 4:1; 29:1; At 23:31.',
  alt:'≈ 30 m', hoje:'Tel Afeq, parque Yarkon, em Israel.', geo:'Onde o Caminho do Mar contornava as fontes e os pântanos do Jarcom.',
  tempo:[['Samuel','Os filisteus acampam em Afeque e tomam a arca','1Sm 4:1-11'],['Saul','Os filisteus se reúnem contra Saul','1Sm 29:1'],['Atos','Paulo passa por Antipátris','At 23:31']]});
I('betsemes', {busca:['Bete-Semes'], b:'A arca voltou dos filisteus para Bete-Semes, e os homens dali olharam dentro dela (1Sm 6:12-20). Joás de Israel venceu Amazias ali (2Rs 14:11).',
  h:'Tel Beit Shemesh, sobre o vale de Soreque. O nome quer dizer "casa do sol".', src:'Js 15:10; 1Sm 6:12-20; 2Rs 14:11.',
  alt:'≈ 250 m', hoje:'Tel Beit Shemesh, em Israel.', geo:'No vale de Soreque, na fronteira entre Judá e a Filístia.',
  tempo:[['Samuel','As vacas levam a arca a Bete-Semes','1Sm 6:12-13'],['Amazias','Batalha entre Judá e Israel','2Rs 14:11']]});
I('quiriate', {busca:['Quiriate-Jearim'], b:'Cidade dos gibeonitas (Js 9:17). A arca ficou ali vinte anos na casa de Abinadabe, até Davi levá-la a Jerusalém (1Sm 7:1-2; 2Sm 6:2-3).',
  h:'Deir el-Azar, perto de Abu Ghosh, a oeste de Jerusalém.', src:'Js 9:17; 1Sm 7:1-2; 1Cr 13:5-6.',
  alt:'≈ 720 m', hoje:'Perto de Abu Ghosh, em Israel.', geo:'Numa colina dos montes de Judá, sobre a estrada que desce para a costa.',
  tempo:[['Josué','Uma das cidades gibeonitas','Js 9:17'],['Samuel','A arca fica vinte anos ali','1Sm 7:1-2'],['Davi','Davi busca a arca','1Cr 13:5-6']]});
I('gilgal', {busca:['Gilgal'], b:'Primeiro acampamento depois de passar o Jordão: doze pedras levantadas, circuncisão e Páscoa (Js 4:19-20; 5:9-10). Saul foi confirmado rei ali e ali desobedeceu (1Sm 11:15; 13:8-14; 15).',
  h:'Perto de Jericó; o lugar exato é discutido.', src:'Js 4:19 – 5:12; 1Sm 7:16; 11:15; 13:8-14; 2Rs 2:1.',
  alt:'≈ −250 m', hoje:'Local incerto, perto de Jericó, na Cisjordânia.', geo:'Na planície do Jordão, entre o rio e Jericó.',
  tempo:[['Josué','As doze pedras do Jordão','Js 4:20'],['Josué','Circuncisão e Páscoa: cessa o maná','Js 5:9-12'],['Saul','Saul oferece o sacrifício sem esperar Samuel','1Sm 13:8-14'],['Elias','Elias e Eliseu saem de Gilgal','2Rs 2:1']]});
I('rama', {busca:['Ramá','Ramataim'], b:'A cidade de Samuel, onde ele nasceu, julgou e foi sepultado (1Sm 1:19; 7:17; 25:1). Jeremias fala de Raquel chorando em Ramá, citado por Mateus (Jr 31:15; Mt 2:18).',
  h:'Provavelmente er-Ram, ao norte de Jerusalém; a Ramataim de 1 Samuel 1 pode ser outro lugar.', src:'1Sm 1:1,19; 7:17; 25:1; Jr 31:15; 40:1; Mt 2:18.',
  alt:'≈ 800 m', hoje:'Provavelmente er-Ram, na Cisjordânia.', geo:'No planalto de Benjamim, perto da fronteira com Efraim.',
  tempo:[['Samuel','Samuel volta sempre para Ramá','1Sm 7:17'],['Samuel','Os anciãos pedem um rei em Ramá','1Sm 8:4-5'],['Jeremias','Raquel chora por seus filhos','Jr 31:15']]});
I('nobe', {busca:['Nobe'], b:'A cidade dos sacerdotes, onde Davi recebeu os pães da proposição e a espada de Golias; depois Saul mandou matar os sacerdotes (1Sm 21:1-9; 22:9-19). Jesus lembrou o pão de Davi (Mc 2:25-26).',
  h:'Perto do monte Scopus, ao norte de Jerusalém; o lugar exato é desconhecido.', src:'1Sm 21:1-9; 22:9-19; Is 10:32; Mc 2:25-26.',
  alt:'≈ 800 m', hoje:'Local incerto, no norte de Jerusalém.', geo:'Uma colina de onde se via Jerusalém (Is 10:32).',
  tempo:[['Davi','Davi come os pães da proposição','1Sm 21:6'],['Saul','Doegue mata os sacerdotes','1Sm 22:18-19']]});
I('anatote', {busca:['Anatote'], b:'Cidade dos sacerdotes em Benjamim; ali Salomão mandou Abiatar (1Rs 2:26). Terra de Jeremias, que comprou ali um campo como sinal de esperança (Jr 1:1; 32:6-15).',
  h:'Perto da vila de Anata, a nordeste de Jerusalém.', src:'Js 21:18; 1Rs 2:26; Jr 1:1; 32:6-15.',
  alt:'≈ 750 m', hoje:'Perto de Anata, na Cisjordânia.', geo:'Na beira do planalto, onde começa a descida para o deserto.',
  tempo:[['Salomão','Abiatar é mandado para Anatote','1Rs 2:26'],['Jeremias','Jeremias compra o campo','Jr 32:9']]});
I('betehorom', {busca:['Bete-Horom'], b:'Pela subida de Bete-Horom Josué perseguiu os reis, e Deus lançou pedras de granizo (Js 10:10-11). Salomão fortificou as duas Bete-Horons (1Rs 9:17; 2Cr 8:5).',
  h:'Beit Ur al-Fauqa e Beit Ur at-Tahta, na Cisjordânia: a de cima e a de baixo.', src:'Js 10:10-11; 16:3,5; 1Sm 13:18; 2Cr 8:5.',
  alt:'≈ 400–620 m', hoje:'Beit Ur, na Cisjordânia.', geo:'Uma estrada em degraus que liga o vale de Aijalom ao planalto de Gibeão: a porta de Jerusalém pelo oeste.',
  tempo:[['Josué','A grande perseguição e o granizo','Js 10:10-11'],['Salomão','Salomão fortifica Bete-Horom','2Cr 8:5']]});
I('adulao', {busca:['Adulão'], b:'Davi se escondeu na caverna de Adulão, e para lá foram os aflitos, endividados e amargurados (1Sm 22:1-2). Os três valentes vieram a ele ali (2Sm 23:13).',
  h:'Tell esh-Sheikh Madhkur, na Sefelá; a caverna exata não é conhecida.', src:'Gn 38:1; 1Sm 22:1-2; 2Sm 23:13; Mq 1:15.',
  alt:'≈ 350 m', hoje:'Perto do parque Adullam, em Israel.', geo:'Colinas de calcário cheias de cavernas, junto ao vale de Elá.',
  tempo:[['Judá','Judá se aparta para um adulamita','Gn 38:1'],['Davi','A caverna de Adulão','1Sm 22:1'],['Davi','A água de Belém','2Sm 23:13-17']]});
I('ziclague', {busca:['Ziclague'], b:'Aquis deu Ziclague a Davi; os amalequitas a queimaram e levaram as famílias, e Davi se fortaleceu no Senhor (1Sm 27:6; 30:1-6).',
  h:'Local discutido: Tel Sera, Tell esh-Sharia ou Khirbet al-Ra\'i.', src:'1Sm 27:6; 30; 2Sm 1:1.',
  alt:'≈ 200 m', hoje:'Local discutido, no noroeste do Neguebe, em Israel.', geo:'Na fronteira entre a Filístia e o Neguebe.',
  tempo:[['Davi','Aquis dá Ziclague a Davi','1Sm 27:6'],['Davi','Davi se esforça no Senhor','1Sm 30:6']]});
I('queila', {busca:['Queila'], b:'Davi livrou Queila dos filisteus, mas os moradores o entregariam a Saul, e ele saiu dali (1Sm 23:1-13).', h:'Khirbet Qila, na Sefelá.', src:'1Sm 23:1-13.',
  alt:'≈ 450 m', hoje:'Khirbet Qila, na Cisjordânia.', geo:'Uma cidade murada nas colinas da Sefelá.', tempo:[['Davi','Davi consulta ao Senhor e livra Queila','1Sm 23:2-5']]});
I('maom', {busca:['Maom'], b:'No deserto de Maom, Saul quase alcançou Davi (1Sm 23:24-28). Nabal, marido de Abigail, era de Maom (1Sm 25:2).', h:'Khirbet Ma\'in, ao sul de Hebrom.', src:'1Sm 23:24-28; 25:2.',
  alt:'≈ 880 m', hoje:'Perto de Khirbet Ma\'in, na Cisjordânia.', geo:'Na borda do deserto de Judá, terra de rebanhos.', tempo:[['Davi','Saul cerca Davi no deserto de Maom','1Sm 23:26'],['Davi','Nabal e Abigail','1Sm 25']]});
I('carmeloj', {busca:['Carmelo'], b:'Uma cidade de Judá, diferente do monte Carmelo; ali Nabal tosquiava as ovelhas (1Sm 25:2), e Saul levantou um monumento (1Sm 15:12).', h:'Khirbet el-Kirmil, ao sul de Hebrom.', src:'Js 15:55; 1Sm 15:12; 25:2.',
  alt:'≈ 800 m', hoje:'Khirbet el-Kirmil, na Cisjordânia.', geo:'Pastagens na borda do deserto de Judá.', tempo:[['Saul','Saul levanta um monumento','1Sm 15:12'],['Davi','A tosquia de Nabal','1Sm 25:2']]});
I('arade', {busca:['Arade'], b:'O rei de Arade lutou contra Israel no deserto (Nm 21:1-3).', h:'Tel Arad, onde se achou uma fortaleza de Judá com um pequeno santuário e cartas escritas em cacos (óstracos).', src:'Nm 21:1-3; 33:40; Js 12:14; Jz 1:16.',
  alt:'≈ 570 m', hoje:'Tel Arad, em Israel.', geo:'No Neguebe oriental, na estrada para Edom.', tempo:[['Moisés','O rei de Arade ataca Israel','Nm 21:1'],['Reis','Uma fortaleza guarda a fronteira de Judá','história']]});
I('timna', {busca:['Timna','Timnate'], b:'Ali Sansão viu a mulher filisteia e matou um leão no caminho (Jz 14:1-6).', h:'Tel Batash, no vale de Soreque.', src:'Gn 38:12; Jz 14:1-6.',
  alt:'≈ 120 m', hoje:'Tel Batash, em Israel.', geo:'No vale de Soreque, entre Bete-Semes e Ecrom.', tempo:[['Judá','Judá sobe a Timna para tosquiar','Gn 38:12'],['Sansão','O leão no caminho de Timna','Jz 14:5-6']]});
I('sucotec', {busca:['Sucote'], b:'Jacó fez ali uma casa e cabanas para o gado (Gn 33:17). Os homens de Sucote recusaram pão a Gideão (Jz 8:5-16). Hirão fundiu ali os objetos de bronze do templo (1Rs 7:46).',
  h:'Provavelmente Tell Deir Alla, no vale do Jordão; ali se achou um texto que cita Balaão, filho de Beor.', src:'Gn 33:17; Jz 8:5-16; 1Rs 7:46.',
  alt:'≈ −200 m', hoje:'Provavelmente Tell Deir Alla, na Jordânia.', geo:'No vale do Jordão, perto da foz do Jaboque, com argila boa para fundição.',
  tempo:[['Jacó','Jacó faz cabanas','Gn 33:17'],['Gideão','Os príncipes de Sucote','Jz 8:5-16'],['Salomão','Os bronzes do templo','1Rs 7:46']]});
I('maanaim', {busca:['Maanaim'], b:'Jacó viu ali os anjos de Deus (Gn 32:2). Isbosete reinou ali, e Davi se refugiou ali na revolta de Absalão (2Sm 2:8; 17:24-29).', h:'Em Gileade, perto do Jaboque; o lugar exato é discutido.', src:'Gn 32:1-2; 2Sm 2:8; 17:24-29; 19:32.',
  alt:'≈ 300 m', hoje:'Local discutido, na Jordânia.', geo:'Nas colinas de Gileade, perto do vale do Jaboque.', tempo:[['Jacó','Os dois acampamentos','Gn 32:2'],['Davi','Barzilai sustenta Davi','2Sm 17:27-29']]});
I('ramote', {busca:['Ramote'], b:'Cidade de refúgio em Gileade (Dt 4:43). Acabe morreu lutando por Ramote de Gileade (1Rs 22), e ali Jeú foi ungido rei (2Rs 9:1-6).', h:'Provavelmente Tell er-Rumeith, perto de Irbid, na Jordânia.', src:'Dt 4:43; 1Rs 22; 2Rs 8:28; 9:1-6.',
  alt:'≈ 500 m', hoje:'Provavelmente Tell er-Rumeith, na Jordânia.', geo:'No planalto de Gileade, junto à Estrada do Rei, na fronteira com a Síria.',
  tempo:[['Moisés','Cidade de refúgio','Dt 4:43'],['Acabe','A flecha à aventura','1Rs 22:34'],['Jeú','Jeú é ungido rei','2Rs 9:6']]});
I('jabes', {busca:['Jabes'], b:'Saul livrou Jabes dos amonitas (1Sm 11). Em gratidão, os homens de Jabes resgataram o corpo de Saul das muralhas de Bete-Seã (1Sm 31:11-13).', h:'Provavelmente Tell el-Maqlub, junto ao uádi Yabis, na Jordânia.', src:'Jz 21:8-14; 1Sm 11; 31:11-13; 2Sm 2:4-7.',
  alt:'≈ 0–200 m', hoje:'Provavelmente no uádi Yabis, na Jordânia.', geo:'Nas colinas de Gileade, de frente para Bete-Seã, do outro lado do Jordão.',
  tempo:[['Juízes','Moças de Jabes para Benjamim','Jz 21:12'],['Saul','Saul livra Jabes','1Sm 11:11'],['Saul','Os valentes resgatam o corpo de Saul','1Sm 31:12']]});
I('hesbom', {busca:['Hesbom'], b:'Capital de Seom, rei dos amorreus, vencido por Israel (Nm 21:25-30). O Cântico fala dos tanques de Hesbom (Ct 7:4).', h:'Tell Hesban, na Jordânia.', src:'Nm 21:25-30; Dt 2:24-36; Ct 7:4.',
  alt:'≈ 880 m', hoje:'Tell Hesban, na Jordânia.', geo:'No planalto de Moabe, sobre a Estrada do Rei.', tempo:[['Moisés','Israel vence Seom','Nm 21:25'],['Salomão','Os tanques de Hesbom','Ct 7:4']]});
I('medeba', {busca:['Medeba'], b:'Cidade do planalto dada a Rúben (Js 13:9,16). Os amonitas e sírios acamparam ali contra Davi (1Cr 19:7).', h:'Madaba, na Jordânia, famosa pelo mosaico do século 6 com o mapa mais antigo da Terra Santa.', src:'Nm 21:30; Js 13:9; 1Cr 19:7; Is 15:2.',
  alt:'≈ 780 m', hoje:'Madaba, na Jordânia.', geo:'No planalto de Moabe, perto do monte Nebo.', tempo:[['Moisés','Medeba é tomada','Nm 21:30'],['séc. 6 d.C.','O mapa-mosaico de Madaba','história']]});
I('quir', {busca:['Quir-Haresete','Quir-Haresete'], b:'Capital de Moabe; ali o rei Mesa ofereceu o filho sobre o muro, e Israel se retirou (2Rs 3:25-27).', h:'Kerak, na Jordânia, com um castelo dos cruzados sobre a cidade antiga.', src:'2Rs 3:25-27; Is 16:7,11.',
  alt:'≈ 950 m', hoje:'Kerak, na Jordânia.', geo:'Um monte cercado de vales fundos, junto à Estrada do Rei.', tempo:[['Jorão','O cerco de Quir-Haresete','2Rs 3:25']]});
I('bozra', {busca:['Bozra'], b:'Cidade principal de Edom (Gn 36:33). Isaías vê o Senhor vindo de Edom, com vestes tintas, de Bozra (Is 63:1).', h:'Buseira, na Jordânia.', src:'Gn 36:33; Is 34:6; 63:1; Am 1:12.',
  alt:'≈ 1.100 m', hoje:'Buseira, na Jordânia.', geo:'Nas montanhas de Edom, sobre a Estrada do Rei.', tempo:[['Gênesis','Jobabe, rei de Bozra','Gn 36:33'],['Isaías','Quem é este que vem de Edom?','Is 63:1']]});
I('sela', {busca:['Sela'], b:'Amazias tomou Sela, a fortaleza de Edom (2Rs 14:7). Obadias fala de Edom que mora nas fendas das rochas (Ob 3).', h:'Associada a Petra ou a Umm el-Biyara, junto a Petra. Mais tarde, Petra foi a capital dos nabateus, com fachadas cavadas na rocha.', src:'2Rs 14:7; Is 16:1; Ob 3.',
  alt:'≈ 900 m', hoje:'Petra, na Jordânia (patrimônio da humanidade).', geo:'Um vale fechado por paredões de arenito rosado, com uma entrada estreita.', tempo:[['Amazias','Amazias toma Sela','2Rs 14:7'],['Obadias','A soberba de Edom','Ob 3-4']]});
I('tisbe', {busca:['Tisbe','tisbita'], b:'Elias era chamado "o tisbita", dos moradores de Gileade (1Rs 17:1).', h:'Lugar desconhecido em Gileade; uma tradição o liga a Listib, na Jordânia.', src:'1Rs 17:1; 21:17; 2Rs 1:3.',
  alt:'≈ 600 m', hoje:'Local incerto, na Jordânia.', geo:'Nas colinas arborizadas de Gileade.', tempo:[['Elias','Elias, o tisbita, anuncia a seca','1Rs 17:1']]});
I('abelmeola', {busca:['Abel-Meolá'], b:'Terra de Eliseu, filho de Safate (1Rs 19:16). Os midianitas fugiram de Gideão até lá (Jz 7:22).', h:'No vale do Jordão; o lugar exato é discutido.', src:'Jz 7:22; 1Rs 4:12; 19:16.',
  alt:'≈ −250 m', hoje:'Local discutido, no vale do Jordão.', geo:'No vale do Jordão, terra de lavoura com bois.', tempo:[['Gideão','Fuga dos midianitas','Jz 7:22'],['Elias','Elias lança a capa sobre Eliseu','1Rs 19:19']]});
I('sarepta', {busca:['Sarepta'], b:'Elias foi sustentado por uma viúva em Sarepta e ressuscitou o filho dela (1Rs 17:8-24). Jesus lembrou essa viúva em Nazaré (Lc 4:25-26).', h:'Sarafand, no Líbano, onde se acharam fornos de cerâmica e de púrpura.', src:'1Rs 17:8-24; Ob 20; Lc 4:25-26.',
  alt:'≈ 10 m', hoje:'Sarafand, no sul do Líbano.', geo:'Na costa fenícia, entre Tiro e Sidom.', tempo:[['Elias','A farinha e o azeite','1Rs 17:14-16'],['Elias','O menino revive','1Rs 17:22'],['Jesus','A viúva de Sarepta','Lc 4:26']]});
I('sunem', {busca:['Suném','sunamita'], b:'Os filisteus acamparam em Suném antes da batalha do Gilboa (1Sm 28:4). A sunamita hospedou Eliseu, e ele ressuscitou o filho dela (2Rs 4:8-37).', h:'Sulam, no vale de Jezreel.', src:'1Sm 28:4; 1Rs 1:3; 2Rs 4:8-37.',
  alt:'≈ 150 m', hoje:'Sulam, no norte de Israel.', geo:'Na encosta do monte Moré, de frente para o Gilboa.', tempo:[['Saul','Os filisteus acampam em Suném','1Sm 28:4'],['Eliseu','O quarto do profeta','2Rs 4:10'],['Eliseu','O filho da sunamita revive','2Rs 4:35']]});
I('naim', {busca:['Naim'], b:'Jesus ressuscitou o filho único de uma viúva na porta de Naim (Lc 7:11-17).', h:'A vila de Nein, no norte de Israel.', src:'Lc 7:11-17.',
  alt:'≈ 200 m', hoje:'Nein, no norte de Israel.', geo:'Na encosta norte do monte Moré, a poucos quilômetros de Suném.', tempo:[['Jesus','Jovem, eu te digo: levanta-te','Lc 7:14']]});
I('endor', {busca:['En-Dor'], b:'Saul consultou uma necromante em En-Dor na noite antes da batalha do Gilboa (1Sm 28:7-25).', h:'Perto da vila de Indur, no norte de Israel.', src:'Js 17:11; 1Sm 28:7-25; Sl 83:10.',
  alt:'≈ 200 m', hoje:'Perto de Ein Dor, no norte de Israel.', geo:'Entre o monte Moré e o monte Tabor.', tempo:[['Saul','A noite de Saul em En-Dor','1Sm 28:8']]});
I('cafarnaum', {busca:['Cafarnaum'], b:'A cidade de Jesus na Galileia: ali chamou Pedro, André, Tiago, João e Mateus, curou o paralítico e o servo do centurião (Mt 4:13; 8:5-13; Mc 2:1-12).', h:'Ruínas de uma vila de pescadores; há uma sinagoga de pedra branca do século 4 sobre outra mais antiga, e a chamada casa de Pedro.', src:'Mt 4:13; 8:5-13; 11:23; Mc 1:21-34; 2:1-12; Jo 6:59.',
  alt:'≈ −200 m', hoje:'Kfar Nahum, parque arqueológico em Israel.', geo:'Na margem norte do mar da Galileia, junto à estrada para Damasco.', tempo:[['Jesus','Jesus vai morar em Cafarnaum','Mt 4:13'],['Jesus','O paralítico baixado pelo telhado','Mc 2:4'],['Jesus','Eu sou o pão da vida','Jo 6:35,59']]});
I('cana', {busca:['Caná'], b:'Jesus transformou água em vinho numa festa de casamento em Caná, o primeiro dos seus sinais (Jo 2:1-11).', h:'Discutida: Khirbet Qana ou Kafr Kanna, na Galileia.', src:'Jo 2:1-11; 4:46; 21:2.',
  alt:'≈ 300 m', hoje:'Local discutido, na Baixa Galileia.', geo:'Nas colinas da Galileia, ao norte de Nazaré.', tempo:[['Jesus','A água vira vinho','Jo 2:9-11'],['Jesus','A cura do filho do oficial','Jo 4:46-50']]});
I('betsaida', {busca:['Betsaida'], b:'Terra de Filipe, André e Pedro (Jo 1:44). Perto dali Jesus alimentou cinco mil e curou um cego (Lc 9:10-17; Mc 8:22-26).', h:'Discutida: et-Tell ou el-Araj, ao norte do mar da Galileia.', src:'Mt 11:21; Mc 8:22-26; Lc 9:10; Jo 1:44.',
  alt:'≈ −170 m', hoje:'Local discutido, no norte do mar da Galileia.', geo:'Junto à foz do Jordão no mar da Galileia.', tempo:[['Jesus','Os cinco pães e os dois peixes','Lc 9:10-17'],['Jesus','O cego de Betsaida','Mc 8:22-26']]});
I('cesfilipe', {busca:['Cesareia de Filipe'], b:'Ali Pedro confessou: tu és o Cristo, o Filho do Deus vivo (Mt 16:13-20).', h:'Banias, junto a uma das fontes do Jordão, ao pé do Hermom; havia ali uma gruta dedicada ao deus Pã.', src:'Mt 16:13-20; Mc 8:27-30.',
  alt:'≈ 350 m', hoje:'Banias, nas colinas de Golã.', geo:'Onde a fonte de Banias sai do pé do Hermom.', tempo:[['Jesus','Tu és o Cristo','Mt 16:16']]});
I('tiberiades', {busca:['Tiberíades'], b:'Cidade construída por Herodes Antipas; o mar da Galileia também era chamado mar de Tiberíades (Jo 6:1,23; 21:1).', h:'Tiberias, fundada por volta de 20 d.C.; mais tarde foi um grande centro de estudo judaico.', src:'Jo 6:1,23; 21:1.',
  alt:'≈ −200 m', hoje:'Tiberias, em Israel.', geo:'Na margem oeste do mar da Galileia, com fontes termais.', tempo:[['c. 20 d.C.','Herodes Antipas funda a cidade','história'],['Jesus','Barcos de Tiberíades','Jo 6:23']]});
I('magdala', {busca:['Magdala','Madalena'], b:'Provável terra de Maria Madalena, que seguiu Jesus e foi a primeira a vê-lo ressuscitado (Lc 8:2; Jo 20:11-18).', h:'Migdal, na margem do mar da Galileia; ali se achou uma sinagoga do tempo de Jesus.', src:'Mt 15:39; Lc 8:2; Jo 20:11-18.',
  alt:'≈ −200 m', hoje:'Magdala, junto a Migdal, em Israel.', geo:'Na margem oeste do mar da Galileia, com pesca e salga de peixe.', tempo:[['Jesus','Maria Madalena vê o Senhor','Jo 20:16-18']]});
I('betania', {busca:['Betânia'], b:'A casa de Marta, Maria e Lázaro; ali Jesus ressuscitou Lázaro e foi ungido (Jo 11; 12:1-8). Dali subiu ao céu (Lc 24:50-51).', h:'Al-Eizariya ("lugar de Lázaro"), na encosta leste do monte das Oliveiras.', src:'Jo 11; 12:1-8; Mc 11:1,11; Lc 24:50-51.',
  alt:'≈ 650 m', hoje:'Al-Eizariya, na Cisjordânia.', geo:'Na encosta leste do monte das Oliveiras, onde começa o deserto.', tempo:[['Jesus','Lázaro, vem para fora','Jo 11:43'],['Jesus','Maria unge os pés de Jesus','Jo 12:3'],['Jesus','Jesus sobe ao céu','Lc 24:50-51']]});
I('tirza', {busca:['Tirza'], b:'Foi capital de Israel antes de Samaria, nos dias de Baasa, Elá e Zinri (1Rs 15:33; 16:8-18).', h:'Tell el-Farah (Norte), na Cisjordânia.', src:'Js 12:24; 1Rs 14:17; 15:33; 16:8-23; Ct 6:4.',
  alt:'≈ 200 m', hoje:'Tell el-Farah, na Cisjordânia.', geo:'Na cabeceira de um vale que desce de Siquém para o Jordão.', tempo:[['Baasa','Capital do reino do norte','1Rs 15:33'],['Zinri','Zinri queima o palácio','1Rs 16:18']]});
I('taanaque', {busca:['Taanaque'], b:'Ali lutaram os reis de Canaã contra Débora e Baraque, junto às águas de Megido (Jz 5:19).', h:'Tel Taanach, no sul do vale de Jezreel.', src:'Js 12:21; 17:11; Jz 5:19; 1Rs 4:12.',
  alt:'≈ 180 m', hoje:'Tel Taanach, na Cisjordânia.', geo:'Na borda sul do vale de Jezreel, perto de Megido.', tempo:[['Débora','Os reis lutaram em Taanaque','Jz 5:19']]});
I('betesea', {busca:['Bete-Seã','Bete-Sã','Citópolis'], b:'Os filisteus penduraram o corpo de Saul no muro de Bete-Seã (1Sm 31:10-12).', h:'Beit She\'an: uma colina com camadas egípcias e cananeias, e ao lado a cidade romana de Citópolis, da Decápole.', src:'Js 17:11; 1Sm 31:10-12; 1Rs 4:12.',
  alt:'≈ −120 m', hoje:'Parque nacional de Beit She\'an, em Israel.', geo:'Onde o vale de Jezreel desce para o vale do Jordão.', tempo:[['Saul','O corpo de Saul no muro','1Sm 31:10'],['Roma','Citópolis, cidade da Decápole','história']]});
I('aroer', {busca:['Aroer'], b:'Cidade na beira do Arnom, fronteira sul de Rúben (Dt 2:36; Js 13:9).', h:'Ara\'ir, na Jordânia.', src:'Dt 2:36; Js 13:9,16; 2Rs 10:33.',
  alt:'≈ 700 m', hoje:'Ara\'ir, na Jordânia.', geo:'Na borda do grande desfiladeiro do Arnom.', tempo:[['Moisés','Desde Aroer, à borda do Arnom','Dt 2:36']]});
I('zoar', {busca:['Zoar','Zoar'], b:'A pequena cidade para onde Ló fugiu na destruição de Sodoma (Gn 19:20-23).', h:'No extremo sul do mar Morto; o lugar exato é discutido.', src:'Gn 13:10; 19:20-30; Dt 34:3; Is 15:5.',
  alt:'abaixo do nível do mar', hoje:'Perto de Safi, na Jordânia (discutido).', geo:'Na planície ao sul do mar Salgado.', tempo:[['Abraão','Ló foge para Zoar','Gn 19:22-23']]});
I('dor', {busca:['Dor'], b:'O rei de Dor estava entre os reis vencidos por Josué (Js 12:23).', h:'Tel Dor, porto na costa do Carmelo; mais tarde foi uma cidade fenícia e grega.', src:'Js 11:2; 12:23; 17:11; 1Rs 4:11.',
  alt:'≈ 10 m', hoje:'Tel Dor, em Israel.', geo:'Uma enseada rochosa ao sul do Carmelo.', tempo:[['Josué','O rei de Dor é vencido','Js 12:23']]});
I('aco', {busca:['Aco','Ptolemaida'], b:'Aser não expulsou os moradores de Aco (Jz 1:31). Paulo passou por Ptolemaida (At 21:7).', h:'Acre (Akko), porto no norte da baía de Haifa.', src:'Jz 1:31; At 21:7.',
  alt:'≈ 10 m', hoje:'Acre (Akko), em Israel.', geo:'Um promontório que protege a baía, no fim da planície de Aser.', tempo:[['Juízes','Aser não expulsa os de Aco','Jz 1:31'],['Atos','Paulo em Ptolemaida','At 21:7']]});
I('lida', {busca:['Lida','Lod'], b:'Pedro curou Eneias, paralítico havia oito anos, em Lida (At 9:32-35).', h:'Lod, perto do aeroporto de Tel Aviv.', src:'1Cr 8:12; Ne 11:35; At 9:32-35.',
  alt:'≈ 50 m', hoje:'Lod, em Israel.', geo:'Na planície, na estrada de Jope para Jerusalém.', tempo:[['Atos','Eneias, Jesus Cristo te dá saúde','At 9:34']]});
I('azeca', {busca:['Azeca'], b:'Até Azeca Josué perseguiu os reis (Js 10:10). Os filisteus acamparam entre Socó e Azeca contra Saul (1Sm 17:1).', h:'Tel Azekah, sobre o vale de Elá; uma das cartas de Laquis cita os sinais de fogo de Azeca.', src:'Js 10:10-11; 1Sm 17:1; Jr 34:7.',
  alt:'≈ 350 m', hoje:'Tel Azekah, em Israel.', geo:'Um monte alto que domina o vale de Elá.', tempo:[['Josué','O granizo até Azeca','Js 10:11'],['Saul','Os filisteus acampam junto a Azeca','1Sm 17:1']]});
I('soco', {busca:['Socó'], b:'Os filisteus se reuniram em Socó, de Judá, para lutar contra Saul (1Sm 17:1).', h:'Khirbet Abbad, no vale de Elá.', src:'Js 15:35; 1Sm 17:1; 2Cr 11:7.',
  alt:'≈ 350 m', hoje:'Khirbet Abbad, em Israel.', geo:'Na encosta sul do vale de Elá.', tempo:[['Saul','O acampamento filisteu','1Sm 17:1']]});
I('tecoa', {busca:['Tecoa'], b:'Joabe trouxe de Tecoa a mulher sábia (2Sm 14:2). Amós era pastor em Tecoa (Am 1:1).', h:'Khirbet Tuqu\', ao sul de Belém.', src:'2Sm 14:2; 2Cr 20:20; Am 1:1.',
  alt:'≈ 820 m', hoje:'Perto de Tuqu\', na Cisjordânia.', geo:'Na borda do deserto de Judá, terra de pastores e sicômoros.', tempo:[['Davi','A mulher de Tecoa','2Sm 14:2'],['Amós','O pastor de Tecoa','Am 1:1'],['Josafá','Crede no Senhor','2Cr 20:20']]});
I('zife', {busca:['Zife'], b:'Os zifeus denunciaram Davi a Saul duas vezes; Davi poupou Saul ali de noite (1Sm 23:19; 26). O Salmo 54 lembra isso.', h:'Tell Zif, ao sul de Hebrom.', src:'1Sm 23:14-24; 26; Sl 54 (título).',
  alt:'≈ 880 m', hoje:'Tell Zif, na Cisjordânia.', geo:'Na borda do deserto, com colinas e grutas.', tempo:[['Davi','Davi no deserto de Zife','1Sm 23:14'],['Davi','A lança e a bilha de Saul','1Sm 26:12']]});
I('cades', {alt:'≈ 450 m', hoje:'Provavelmente Ein el-Qudeirat (ou Ein Qadis), no nordeste do Sinai, Egito.', geo:'Um oásis com fontes, no encontro dos desertos de Zim e Parã.',
  tempo:[['Abraão','En-Mispate, que é Cades','Gn 14:7'],['Moisés','Os doze espias partem e voltam','Nm 13:26'],['Moisés','Miriã morre; a água da rocha','Nm 20:1-11']]});
I('eziom', {busca:['Eziom-Geber','Elate'], b:'Israel acampou ali no deserto (Nm 33:35). Salomão fez navios em Eziom-Geber para Ofir; os navios de Josafá se quebraram ali (1Rs 9:26; 22:48).', h:'No golfo de Ácaba, perto de Eilat e Aqaba; Tell el-Kheleifeh é uma das propostas.', src:'Nm 33:35; Dt 2:8; 1Rs 9:26-28; 22:48.',
  alt:'≈ 0 m', hoje:'Perto de Eilat (Israel) e Aqaba (Jordânia).', geo:'No fundo do golfo de Ácaba, saída para o mar Vermelho e a Arábia.', tempo:[['Moisés','Um acampamento no deserto','Nm 33:35'],['Salomão','Os navios para Ofir','1Rs 9:26'],['Josafá','Os navios se quebram','1Rs 22:48']]});
})();
