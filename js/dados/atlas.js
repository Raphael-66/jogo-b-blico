/* ATLAS BÍBLICO — as eras, dos patriarcas ao nascimento de Cristo.
   Cada era: o recorte do mapa (vista.w = mundo, vista.t = a terra, em [latN, lonO, latS, lonL]), os impérios e reinos
   (regioes, fronteiras aproximadas), as rotas, os lugares (m: 'w' mundo, 't' terra), a linha do tempo, os fatores
   históricos, Cristo nesta era e um desafio de mapa. Datas: cronologia bíblica tradicional, com nota onde há debate.
   Citações da Bíblia: ARC, curtas. Comentários de outros autores: paráfrase com crédito. */
window.ATLAS_ERAS = [

/* =============================== 1. Patriarcas =============================== */
{id:'patriarcas', n:'Os patriarcas: de Ur a Canaã', curto:'Patriarcas', quando:'c. 2100 – 1850 a.C.', ref:'Gn 11:27 – 50:26',
 vista:{w:[39.0,28.6,27.4,48.6], t:[33.45,34.25,30.95,36.25]},
 resumo:'Deus chama Abrão em Ur, no sul da Mesopotâmia, e o leva por Harã até Canaã, a terra que prometeu dar à sua descendência. Abraão, Isaque e Jacó vivem como peregrinos, em tendas, entre Siquém, Betel, Hebrom e Berseba. A fome leva Abrão ao Egito; mais tarde, por meio de José, toda a família de Jacó desce para lá.',
 nota:'As datas seguem a cronologia bíblica tradicional (1Rs 6:1; Êx 12:40). Muitos estudiosos propõem datas mais tardias para os patriarcas.',
 regioes:[
  {m:'w', n:'Suméria (Ur III)', cor:'#6C7A3A', lab:[32.6,45.0], tam:.95, pts:[[33.6,43.6],[33.4,45.4],[31.6,47.6],[30.2,48.3],[30.4,46.0],[31.8,44.2]]},
  {m:'w', n:'Egito (Médio Império)', cor:'#C07A2C', lab:[28.4,31.3], tam:.9, pts:[[31.6,29.8],[31.5,32.4],[30.7,32.5],[29.9,31.7],[27.0,31.7],[27.4,30.8],[29.9,30.8],[31.0,29.7]]}
 ],
 rotulos:{w:[['Mesopotâmia',[35.6,42.2],1.1],['Canaã',[31.0,36.0],1.0],['Arábia',[29.6,41.5],1.1]], t:[['Neguebe',[31.05,34.95],.9],['Gileade',[32.45,35.92],.9]]},
 rotas:[
  {m:'w', n:'Abrão: de Ur a Canaã e ao Egito', pts:['ur',[32.0,45.0],[34.4,40.9],'hara',[35.5,37.3],'damasco','siquem','betel',[31.0,34.8],[30.9,32.4],'menfis']},
  {m:'t', n:'Jacó: a fuga e a volta', cor:'#2F5F8A', pts:['berseba','hebrom','betel',[32.6,35.8],'peniel','siquem','betel','belem','hebrom']}
 ],
 lugares:[
  {k:'ur', m:'w', t:'Terra natal de Abrão. Dali Tera saiu com a família para ir a Canaã (Gn 11:28-31); Deus diz: eu sou o Senhor, que te tirei de Ur dos caldeus (Gn 15:7).', h:'Cidade suméria junto ao Eufrates, com o grande zigurate do deus-lua Nanna, erguido por volta de 2100 a.C. Ur era rica, letrada e idólatra; Josué lembra que os pais de Israel ali serviram a outros deuses (Js 24:2).', ref:'Gn 11:28-31; 15:7; Js 24:2; At 7:2-4.'},
  {k:'hara', m:'w', t:'Tera parou em Harã e morreu ali; Abrão partiu aos setenta e cinco anos (Gn 11:31 – 12:4). Mais tarde, Rebeca veio dessa região e Jacó serviu a Labão ali vinte anos (Gn 24:10; 31:41).', h:'Cidade de caravanas no norte da Mesopotâmia, outro centro do culto ao deus-lua. As cartas de Mari citam a cidade de Naor nos arredores, o nome do avô e do irmão de Abraão.', ref:'Gn 11:31 – 12:4; 24:10; 29:4; 31:41.'},
  {k:'mari', m:'w', n:'Mari', t:'Não aparece na Bíblia, mas ajuda a entender o mundo dos patriarcas.', h:'Cidade-reino junto ao Eufrates. Seus milhares de tabuinhas (século 18 a.C.) descrevem tribos pastoris amorreias, alianças com sacrifício de animais e nomes parecidos com os de Gênesis, como Naor e o grupo Binu-yamina.', ref:'A. Parrot, escavações de Mari (1933–1974).'},
  {k:'damasco', m:'w', t:'Eliézer, o servo da casa de Abrão, era de Damasco (Gn 15:2). Abrão perseguiu os reis invasores até Hobá, ao norte de Damasco (Gn 14:15).', h:'Oásis antigo ao pé do Antilíbano, encruzilhada de caravanas entre a Mesopotâmia, o Egito e a Arábia.', ref:'Gn 14:15; 15:2.'},
  {k:'menfis', m:'w', n:'Egito', t:'Na fome, Abrão desceu ao Egito, e Faraó tomou Sarai (Gn 12:10-20). Séculos depois, José governou o Egito e trouxe a família de Jacó para Gósen (Gn 41; 46).', h:'O Médio Império reunificou o Egito por volta de 2050 a.C. Uma pintura no túmulo de Khnumhotep II, em Beni Hasan (c. 1890 a.C.), mostra um grupo de semitas, com roupas coloridas e jumentos, chegando para negociar.', ref:'Gn 12:10-20; 41:41-57; 46:1-7.'},
  {k:'siquem', m:'t', t:'Primeira parada de Abrão em Canaã: ali Deus disse "à tua semente darei esta terra", e Abrão levantou um altar (Gn 12:6-7). Jacó comprou um campo ali (Gn 33:18-20).', h:'Cidade no passo entre os montes Ebal e Gerizim (Tell Balata), com muralhas e templo na Idade do Bronze Médio.', ref:'Gn 12:6-7; 33:18-20; Jo 4:5.'},
  {k:'betel', m:'t', t:'Abrão levantou um altar entre Betel e Ai (Gn 12:8). Ali Jacó, fugindo, viu a escada com anjos e ouviu a promessa; chamou o lugar Betel, casa de Deus (Gn 28:10-19).', h:'Identificada em geral com Beitin, ao norte de Jerusalém, nas colinas da rota que corria pelo alto da serra central.', ref:'Gn 12:8; 28:10-22; 35:1-15.'},
  {k:'hebrom', m:'t', lado:'l', t:'Abrão habitou junto aos carvalhos de Manre, em Hebrom (Gn 13:18). Ali comprou a caverna de Macpela, onde foram sepultados Sara, Abraão, Isaque, Rebeca, Lia e Jacó (Gn 23; 49:29-33).', h:'Cidade alta da serra de Judá. Herodes, o Grande, cercou o lugar tradicional de Macpela com um muro monumental que ainda está de pé.', ref:'Gn 13:18; 23:1-20; 35:27; 49:29-33.'},
  {k:'berseba', m:'t', t:'Abraão plantou ali uma tamargueira e invocou o Senhor, Deus eterno (Gn 21:33). Isaque e Jacó também viveram em Berseba; dali Jacó partiu para o Egito (Gn 46:1).', h:'Na borda norte do Neguebe, terra de poços: o nome lembra o juramento (ou os sete cordeiros) do pacto do poço (Gn 21:31).', ref:'Gn 21:31-33; 26:23-33; 28:10; 46:1.'},
  {k:'gerar', m:'t', lado:'l', t:'Abraão e depois Isaque peregrinaram em Gerar, entre os filisteus de Abimeleque, e disputaram poços (Gn 20; 26).', h:'Provavelmente Tel Haror, no Neguebe ocidental, num vale fértil para o gado.', ref:'Gn 20:1-18; 26:1-33.'},
  {k:'jerusalem', m:'t', n:'Moriá (Salém)', t:'Melquisedeque, rei de Salém, abençoou Abrão (Gn 14:18-20). Num dos montes de Moriá, Abraão levou Isaque para o sacrifício, e Deus proveu o carneiro (Gn 22:2,14). Ali Salomão construiu o templo (2Cr 3:1).', h:'Pequena cidade fortificada na Idade do Bronze, já citada em textos egípcios de execração (c. 1850 a.C.) como Rushalimum.', ref:'Gn 14:18-20; 22:1-14; 2Cr 3:1; Hb 7:1-3.'},
  {k:'sodoma', m:'t', t:'Ló escolheu a planície do Jordão e armou as tendas até Sodoma (Gn 13:10-12). Deus destruiu Sodoma e Gomorra com fogo e enxofre (Gn 19:24-28).', h:'O lugar exato é discutido: uns estudiosos apontam o sul do Mar Salgado (Bab edh-Dhra), outros o norte, perto de Jericó (Tall el-Hammam).', ref:'Gn 13:10-13; 19:24-29; Lc 17:28-32.'},
  {k:'peniel', m:'t', t:'Junto ao vau do Jaboque, Jacó lutou com o Anjo até o amanhecer e recebeu o nome Israel (Gn 32:22-30).', h:'O Jaboque (hoje rio Zarqa) corta Gileade e desce ao Jordão; Peniel ficava num de seus vaus.', ref:'Gn 32:22-32; Os 12:3-4.'},
  {k:'dota', m:'t', t:'Em Dotã, os irmãos lançaram José numa cova e o venderam aos ismaelitas que desciam ao Egito (Gn 37:17-28).', h:'Tell Dothan fica num vale por onde passava uma rota de caravanas de Gileade ao litoral e ao Egito.', ref:'Gn 37:12-36.'},
  {k:'belem', m:'t', n:'Belém (Efrata)', lado:'l', dy:8, t:'Raquel morreu no caminho de Efrata, que é Belém, ao dar à luz Benjamim (Gn 35:16-20).', h:'Aldeia na serra de Judá, ao sul de Jerusalém. Séculos depois seria a cidade de Davi e de Jesus.', ref:'Gn 35:16-20; Mq 5:2; Mt 2:6.'}
 ],
 tempo:[
  ['Em Ur','Tera sai com Abrão, Sarai e Ló rumo a Canaã e para em Harã','Gn 11:31'],
  ['Abrão com 75 anos','Parte de Harã com a promessa: em ti serão benditas todas as famílias da terra','Gn 12:1-4'],
  ['Em Canaã','Altares em Siquém e Betel; descida ao Egito na fome','Gn 12:6-20'],
  ['Abraão com 100 anos','Nasce Isaque, o filho da promessa','Gn 21:5'],
  ['Isaque com 60 anos','Nascem Esaú e Jacó','Gn 25:26'],
  ['Jacó em Harã','Vinte anos com Labão; volta e luta em Peniel','Gn 31:41; 32:24-30'],
  ['José com 17 anos','Vendido pelos irmãos em Dotã','Gn 37:2,28'],
  ['Jacó com 130 anos','Desce ao Egito com setenta pessoas','Gn 46:27; 47:9']
 ],
 fatores:[
  'O último império sumério, o de Ur III (c. 2112–2004 a.C.), dominava o sul da Mesopotâmia: cidades com zigurates, escrita cuneiforme, escolas e comércio pelo Golfo. Ur caiu diante dos elamitas por volta de 2004 a.C.',
  'Povos amorreus, muitos deles pastores, espalhavam-se pela Síria e pela Mesopotâmia. As tabuinhas de Mari mostram clãs que se moviam com os rebanhos entre as cidades, como Abraão e seus filhos.',
  'O Egito do Médio Império era celeiro do mundo. Em anos de seca, pastores de Canaã desciam ao delta do Nilo em busca de pão, como fizeram Abrão e os filhos de Jacó.',
  'Canaã era uma terra de pequenas cidades muradas nas planícies e de colinas pouco povoadas, onde havia espaço para pastores viverem em tendas, entre poços disputados.',
  'Contratos de terra, pactos com animais cortados e leis de herança da época ajudam a entender Gênesis 15, 23 e as disputas entre Sara e Agar; os paralelos são estudados e às vezes discutidos.'
 ],
 cristo:'Deus prometeu a Abraão: em ti serão benditas todas as famílias da terra (Gn 12:3). Paulo explica que a promessa foi feita "ao teu descendente, que é Cristo" (Gl 3:16). O mapa dos patriarcas é o começo de uma bênção que atravessaria o mundo inteiro; e em Moriá, onde Deus proveu o cordeiro, o Filho seria entregue.',
 ler:'Para ler: Gênesis 12:1-9; 22:1-14; 28:10-22; Hebreus 11:8-16.',
 desafio:[['ur','De que cidade Deus chamou Abrão?','w'],['hara','Onde Tera morreu antes de Abrão seguir para Canaã?','w'],['betel','Onde Jacó viu a escada que chegava ao céu?','t'],['hebrom','Onde ficava a caverna de Macpela, o sepulcro da família?','t']]
},

/* =============================== 2. Egito e Êxodo =============================== */
{id:'egito', n:'Israel no Egito e o Êxodo', curto:'Egito e Êxodo', quando:'c. 1876 – 1406 a.C.', ref:'Gn 46 – Dt 34',
 vista:{w:[32.75,28.7,27.4,37.0]},
 resumo:'A família de Jacó cresce em Gósen até virar um povo. Um novo faraó escraviza Israel; Deus levanta Moisés, envia as pragas e tira o povo na noite da Páscoa. Pelo mar, pelo deserto e pelo Sinai, onde recebem a lei, chegam a Cades. Por incredulidade, vagueiam quarenta anos, até as campinas de Moabe, diante de Jericó.',
 nota:'A data de c. 1446 a.C. para o Êxodo vem de 1 Reis 6:1. Muitos estudiosos preferem c. 1260 a.C., no reinado de Ramsés II. O lugar exato da travessia do mar e do monte Sinai é discutido.',
 regioes:[
  {m:'w', n:'Egito (Novo Império)', cor:'#C07A2C', lab:[28.3,30.9], tam:.9, pts:[[31.7,29.0],[31.4,32.4],[30.7,32.6],[29.9,32.3],[29.0,31.4],[27.4,31.4],[27.4,29.0]]}
 ],
 rotulos:{w:[['Deserto de Sur',[30.6,33.3],.85],['Deserto de Parã',[29.9,34.7],.85],['Edom',[30.6,35.85],.9],['Moabe',[31.45,36.3],.9],['Canaã',[32.2,35.6],1.0],['Gósen',[31.05,31.75],.85]]},
 rotas:[
  {m:'w', n:'A descida de José ao Egito', cor:'#2F5F8A', pts:['dota',[31.6,34.6],[31.1,33.6],[30.9,32.6],'pitom']},
  {m:'w', n:'O Êxodo (rota tradicional)', pts:['ramesses','sucote','mar','mara','elim','sinai',[29.6,34.6],'cades','hor',[29.75,35.2],[30.5,35.95],[31.45,35.95],'nebo']}
 ],
 lugares:[
  {k:'ramesses', m:'w', dy:-10, t:'Os israelitas edificaram para Faraó as cidades-armazéns de Pitom e Ramessés (Êx 1:11). Da terra de Ramessés partiram na noite da Páscoa (Êx 12:37; Nm 33:3).', h:'Pi-Ramessés, capital de Ramsés II, foi construída sobre Avaris (Tell el-Dab’a), antiga capital dos hicsos, governantes de origem semita no delta. Ali se acharam casas de estilo asiático da Idade do Bronze Médio.', ref:'Gn 47:11; Êx 1:11; 12:37; Nm 33:3-5.'},
  {k:'pitom', m:'w', lado:'l', t:'Uma das cidades-armazéns que Israel construiu sob trabalho forçado (Êx 1:11).', h:'Identificada com Tell er-Retaba ou Tell el-Maskhuta, no Uádi Tumilat, a porta leste do Egito, por onde vinham os pastores de Canaã.', ref:'Êx 1:11-14.'},
  {k:'om', m:'w', lado:'l', t:'Faraó deu a José por mulher Azenate, filha de Potífera, sacerdote de Om (Gn 41:45).', h:'Heliópolis, a "cidade do sol", centro do culto a Rá. O obelisco de Senusret I, do Médio Império, ainda está de pé ali.', ref:'Gn 41:45,50; 46:20.'},
  {k:'menfis', m:'w', rot:'Mênfis', lado:'l', t:'Nofe, nos profetas: a grande capital do Egito (Is 19:13; Jr 46:14).', h:'Capital do Egito unido por boa parte da história, junto às pirâmides de Gizé e Sacará, já com mais de mil anos no tempo de Moisés.', ref:'Is 19:13; Jr 46:14; Os 9:6.'},
  {k:'sucote', m:'', t:'A primeira parada depois de Ramessés: cerca de seiscentos mil homens a pé, além das crianças (Êx 12:37).', h:'Provavelmente a região de Tjeku, no leste do delta, com fortes que guardavam a fronteira.', ref:'Êx 12:37; 13:20; Nm 33:5.'},
  {k:'mar', m:'w', n:'Mar Vermelho', dy:10, t:'O Senhor fez o mar se retirar por um forte vento oriental, e os filhos de Israel passaram em seco; as águas voltaram sobre os carros de Faraó (Êx 14:21-28).', h:'O hebraico diz yam suf, "mar dos juncos". Propõem-se os lagos Amargos, o lago Timsah, o golfo de Suez e até o golfo de Ácaba. O ponto do mapa é aproximado.', ref:'Êx 14:21-31; 15:1-21; 1Co 10:1-2.'},
  {k:'mara', m:'w', lado:'l', t:'As águas eram amargas; Deus mostrou um lenho a Moisés, e as águas ficaram doces (Êx 15:23-25).', h:'A tradição aponta fontes salobras no litoral oeste do Sinai, como Ain Hawara.', ref:'Êx 15:22-26.'},
  {k:'elim', m:'w', lado:'l', t:'Doze fontes de água e setenta palmeiras: o povo acampou ali junto das águas (Êx 15:27).', h:'Associada ao oásis do Uádi Gharandel, no oeste do Sinai.', ref:'Êx 15:27; Nm 33:9.'},
  {k:'sinai', m:'w', t:'Ali Deus desceu sobre o monte em fogo, deu os dez mandamentos e fez aliança com Israel (Êx 19–24). O povo ficou quase um ano acampado ao pé do monte (Nm 10:11).', h:'A tradição, desde o século 4, aponta o Jebel Musa, no sul da península. Outras propostas ficam no norte do Sinai e na Arábia (compare Gl 4:25).', ref:'Êx 19:1-20; 24:1-18; Nm 10:11-12; Gl 4:25.'},
  {k:'cades', m:'w', lado:'r', t:'Daqui saíram os doze espias, e aqui o povo não creu (Nm 13–14). Miriã morreu em Cades, e ali Moisés feriu a rocha (Nm 20:1-13).', h:'Geralmente identificada com o oásis de Ain el-Qudeirat, o maior do norte do Sinai.', ref:'Nm 13:26; 14:1-35; 20:1-13; Dt 1:46.'},
  {k:'hor', m:'w', rot:'Hor', lado:'r', dy:8, t:'No monte Hor, junto à fronteira de Edom, Arão morreu e Eleazar recebeu as vestes sacerdotais (Nm 20:22-29).', h:'A tradição aponta o Jebel Harun, perto de Petra; outros preferem um monte próximo de Cades. Lugar discutido.', ref:'Nm 20:22-29; 33:37-39.'},
  {k:'midia', m:'w', t:'Moisés fugiu para Midiã, casou-se com Zípora e pastoreou o rebanho de Jetro; ali viu a sarça ardente em Horebe (Êx 2:15 – 3:6).', h:'Terra a leste do golfo de Ácaba, no noroeste da Arábia, de povos pastores e comerciantes.', ref:'Êx 2:15-22; 3:1-6; 18:1-27.'},
  {k:'nebo', m:'w', lado:'l', t:'Do cume do Pisga, no monte Nebo, Deus mostrou a Moisés toda a terra; ali Moisés morreu (Dt 34:1-5).', h:'Ras Siyagha, na Jordânia, de onde se vê o vale do Jordão, Jericó e, em dia claro, os montes de Jerusalém.', ref:'Nm 33:47-49; Dt 32:48-52; 34:1-8.'}
 ],
 tempo:[
  ['c. 1876 a.C.','Jacó e os seus descem ao Egito e habitam em Gósen','Gn 46:1-7; 47:11'],
  ['Depois de José','Um novo rei, que não conhecia José, escraviza Israel','Êx 1:8-14'],
  ['Moisés com 80 anos','A sarça ardente em Horebe: eu sou o que sou','Êx 3:1-14; 7:7'],
  ['c. 1446 a.C.','Pragas, Páscoa e saída, 430 anos depois da chegada','Êx 12:40-41'],
  ['Terceiro mês','A aliança e a lei no Sinai','Êx 19:1; 20:1-17'],
  ['Segundo ano','Em Cades, o povo não crê: quarenta anos no deserto','Nm 13–14'],
  ['Quadragésimo ano','Nas campinas de Moabe, Moisés vê a terra e morre','Dt 34:1-8']
 ],
 fatores:[
  'Os hicsos, governantes de origem semita, dominaram o delta do Nilo por cerca de um século (c. 1650–1550 a.C.), a partir de Avaris. Expulsos pelo Novo Império, deixaram nos egípcios uma desconfiança dos asiáticos que ajuda a ler Êxodo 1:8-10.',
  'O Novo Império (c. 1550–1070 a.C.) fez do Egito um império da Núbia até a Síria, com grandes obras de tijolo feitas por estrangeiros. O túmulo do vizir Rekhmire (c. 1450 a.C.) mostra cativos estrangeiros fazendo tijolos sob vara.',
  'O Egito vigiava a estrada costeira para Canaã com uma linha de fortes, o "Caminho de Hórus". Por isso Deus não levou o povo pelo caminho da terra dos filisteus, para não verem a guerra (Êx 13:17).',
  'Os deuses do Egito eram ligados ao Nilo, ao sol, aos animais e ao próprio faraó. As pragas foram juízo sobre todos os deuses do Egito (Êx 12:12).',
  'A Estela de Merneptá (c. 1208 a.C.) já cita "Israel" como um povo em Canaã: a mais antiga menção de Israel fora da Bíblia.'
 ],
 cristo:'Cristo, nossa Páscoa, foi sacrificado por nós (1Co 5:7). Como Israel, o menino Jesus desceu ao Egito e foi chamado de lá: do Egito chamei o meu Filho (Os 11:1; Mt 2:15). E, como Israel no deserto, foi provado quarenta dias, mas venceu com a Palavra (Mt 4:1-11). Ele é o pão do céu e a rocha que dá água (Jo 6:32-35; 1Co 10:4).',
 ler:'Para ler: Êxodo 12:1-14; 14:13-31; 19:1-6; Deuteronômio 8:1-6.',
 desafio:[['ramesses','De que cidade Israel partiu na noite da Páscoa?','w'],['sinai','Em que monte Deus deu a lei?','w'],['cades','De onde os espias foram enviados a Canaã?','w'],['nebo','De que monte Moisés viu a terra prometida?','w']]
},

/* =============================== 3. Conquista e juízes =============================== */
{id:'juizes', n:'A conquista e os juízes', curto:'Juízes', quando:'c. 1406 – 1050 a.C.', ref:'Josué; Juízes; Rute; 1Sm 1–8',
 vista:{w:[41.6,22.5,28.6,39.5], t:[33.45,34.15,30.85,36.35]},
 resumo:'Josué atravessa o Jordão, Jericó cai e a terra é repartida entre as tribos. Mas Israel não expulsa os povos da terra e cai no ciclo dos juízes: pecado, opressão, clamor e livramento. Débora, Gideão, Jefté e Sansão lutam contra cananeus, midianitas, amonitas e filisteus, até que o povo pede um rei a Samuel.',
 nota:'Pela cronologia de 1 Reis 6:1, a conquista começa por volta de 1406 a.C. Muitos estudiosos a situam por volta de 1230 a.C. Os territórios das tribos no mapa são aproximados.',
 regioes:[
  {m:'w', n:'Império Hitita (até c. 1180)', cor:'#8A5A8C', lab:[39.4,33.6], pts:[[41.6,30.5],[41.3,36.5],[38.5,38.8],[36.6,37.6],[36.5,34.0],[37.2,31.0],[38.8,30.0]]},
  {m:'w', n:'Egito', cor:'#C07A2C', lab:[29.3,30.4], pts:[[31.7,28.8],[31.4,32.4],[30.7,32.6],[29.9,32.3],[28.6,31.4],[28.6,28.8]]},
  {m:'t', n:'Filisteus', cor:'#B0663A', lab:[31.45,34.58], tam:.9, pts:[[31.95,34.70],[31.85,34.92],[31.55,34.85],[31.3,34.62],[31.2,34.2],[31.6,34.4]]}
 ],
 rotulos:{w:[['Povos do Mar',[37.0,26.8],1.0],['Canaã',[32.6,36.3],1.0],['Assíria',[36.6,38.4],.8]],
  t:[['Aser',[33.0,35.22],.85],['Naftali',[33.2,35.4],.85],['Zebulom',[32.8,35.2],.8],['Issacar',[32.66,35.55],.8],['Manassés',[32.38,35.02],.85],
     ['Manassés',[32.5,35.95],.8],['Efraim',[32.1,35.08],.85],['Benjamim',[31.74,35.33],.75],['Dã',[31.98,34.82],.8],['Judá',[31.42,35.1],.95],
     ['Simeão',[31.05,34.62],.8],['Gade',[32.08,35.8],.85],['Rúben',[31.62,35.82],.85],['Moabe',[31.2,35.92],.9],['Amom',[31.9,36.2],.85],['Edom',[30.95,35.7],.85]]},
 rotas:[
  {m:'w', n:'Povos do Mar (c. 1200–1175)', cor:'#B0663A', pts:[[38.4,25.4],[36.3,28.5],[35.6,32.5],[35.2,35.4],[33.4,35.0],[31.6,34.35],[31.35,32.4]]},
  {m:'t', n:'Campanhas de Josué', pts:['jerico','ai','gibeao','laquis','hebrom']},
  {m:'t', n:'A tribo de Dã migra para o norte', cor:'#2F5F8A', pts:['zora',[32.3,35.0],[32.9,35.3],'da']}
 ],
 lugares:[
  {k:'hattusa', m:'w', t:'Os heteus (hititas) aparecem entre os povos de Canaã (Js 1:4; 3:10), e Urias, o heteu, seria um dos valentes de Davi (2Sm 11:3).', h:'Hatusa, capital do império hitita na Anatólia central, foi abandonada e queimada por volta de 1180 a.C. Com ela caiu a potência que disputava a Síria com o Egito.', ref:'Js 1:4; 3:10; 2Sm 11:3.'},
  {k:'menfis', m:'w', n:'Egito', t:'Nos dias dos juízes, a Bíblia não cita o Egito como opressor: os inimigos eram os povos vizinhos.', h:'Ramsés III repeliu os Povos do Mar no delta (c. 1175 a.C.), mas depois o Egito perdeu o controle de Canaã. A Estela de Merneptá (c. 1208 a.C.) é a primeira menção de Israel fora da Bíblia.', ref:'Jz 2:11-15; Estela de Merneptá (Museu do Cairo).'},
  {k:'jerico', m:'t', dy:7, t:'Depois de atravessar o Jordão em seco, Israel rodeou Jericó por sete dias, e os muros caíram (Js 3–6). Raabe, que escondeu os espias, foi salva (Js 6:25).', h:'Uma das cidades mais antigas do mundo, num oásis abaixo do nível do mar. A data da destruição de suas muralhas é muito debatida entre arqueólogos (Garstang, Kenyon, Wood).', ref:'Js 2–6; Hb 11:30-31.'},
  {k:'ai', m:'t', dy:-7, t:'Israel foi derrotado em Ai por causa do pecado de Acã; depois a cidade foi tomada (Js 7–8).', h:'O nome quer dizer "ruína". Sua identificação é discutida: et-Tell, a mais citada, estava desabitada na época provável da conquista; outros propõem Khirbet el-Maqatir.', ref:'Js 7:1 – 8:29.'},
  {k:'gibeao', m:'t', lado:'l', dy:-8, t:'Os gibeonitas enganaram Josué e fizeram aliança. Quando cinco reis atacaram Gibeão, Josué orou, e o sol parou (Js 9–10).', h:'El-Jib, ao norte de Jerusalém, onde se achou um enorme poço cavado na rocha e alças de jarros com o nome Gibeão.', ref:'Js 9:3-27; 10:1-15; 2Sm 2:13.'},
  {k:'laquis', m:'t', lado:'l', t:'Josué tomou Laquis ao segundo dia, na campanha do sul (Js 10:31-32).', h:'Grande cidade na Sefelá, as colinas entre a serra de Judá e o litoral, guardando a estrada para o Egito.', ref:'Js 10:31-35.'},
  {k:'hebrom', m:'t', t:'Calebe, aos oitenta e cinco anos, pediu este monte e o conquistou (Js 14:6-15).', h:'Cidade dos anaquins, gigantes que haviam assustado os espias (Nm 13:22,33).', ref:'Nm 13:22; Js 14:6-15; 15:13-14.'},
  {k:'silo', m:'t', t:'Toda a congregação se reuniu em Siló e ali armou a tenda da congregação (Js 18:1). O tabernáculo ficou ali nos dias dos juízes; ali Ana orou e Samuel cresceu (1Sm 1–3).', h:'Khirbet Seilun, nas colinas de Efraim. As camadas do Ferro I mostram um centro religioso destruído por volta de 1050 a.C., talvez pelos filisteus (Jr 7:12).', ref:'Js 18:1-10; 1Sm 1–4; Jr 7:12.'},
  {k:'siquem', m:'t', t:'Josué reuniu as tribos em Siquém e renovou a aliança: eu e a minha casa serviremos ao Senhor (Js 24:15). Ali foram sepultados os ossos de José (Js 24:32).', h:'No alto do monte Ebal, perto de Siquém, há uma estrutura de pedra do Ferro I que alguns identificam com o altar de Josué (Js 8:30); a identificação é discutida.', ref:'Js 8:30-35; 24:1-32.'},
  {k:'megido', m:'t', lado:'l', t:'Os reis de Canaã pelejaram em Taanaque, junto às águas de Megido; dos céus pelejaram as estrelas contra Sísera (Jz 5:19-20).', h:'Fortaleza que guardava o passo da Via Maris para o vale de Jezreel; palco de batalhas desde Tutmés III (c. 1457 a.C.).', ref:'Js 17:11; Jz 1:27; 5:19.'},
  {k:'tabor', m:'t', lado:'l', dy:-7, t:'Baraque desceu do monte Tabor com dez mil homens, e o Senhor derrotou Sísera e os seus novecentos carros de ferro (Jz 4:6-15).', h:'Monte isolado e redondo na borda do vale de Jezreel, visível de longe.', ref:'Jz 4:6-16; Sl 89:12.'},
  {k:'harode', m:'t', lado:'r', t:'Gideão acampou junto à fonte de Harode; Deus reduziu o exército a trezentos, que lamberam a água (Jz 7:1-8).', h:'Fonte ao pé do monte Gilboa, no vale de Jezreel, caminho natural dos midianitas que vinham do leste com camelos.', ref:'Jz 6:33 – 7:25.'},
  {k:'hazor', m:'t', t:'Josué queimou Hazor, a cabeça de todos os reinos do norte (Js 11:10-13). Mais tarde, Jabim, rei de Hazor, oprimiu Israel (Jz 4:2).', h:'A maior cidade cananeia, com cerca de 80 hectares. Sua cidade alta foi destruída por um grande incêndio na Idade do Bronze Final.', ref:'Js 11:1-13; Jz 4:2; 1Rs 9:15.'},
  {k:'da', m:'t', t:'Os danitas, sem conseguir a herança no sul, tomaram Laís no norte e a chamaram Dã; ali puseram a imagem de Mica (Jz 18).', h:'Tel Dan, junto a uma das nascentes do Jordão. Tem uma porta de tijolos em arco da Idade do Bronze Médio.', ref:'Jz 18:1-31; 1Rs 12:29.'},
  {k:'zora', m:'t', lado:'l', dy:8, t:'Terra de Manoá; ali nasceu Sansão, nazireu de Deus desde o ventre (Jz 13:2-25).', h:'Na fronteira entre a serra e a planície filisteia, de frente para o vale de Soreque.', ref:'Jz 13:2-25; 16:31.'},
  {k:'gaza', m:'t', lado:'l', t:'Sansão arrancou as portas de Gaza; ali foi preso, cego, e derrubou o templo de Dagom (Jz 16).', h:'Uma das cinco cidades dos filisteus, na estrada costeira para o Egito.', ref:'Jz 16:1-3,21-30.'}
 ],
 tempo:[
  ['c. 1406 a.C.','Israel atravessa o Jordão; Jericó cai','Js 3–6'],
  ['Josué velho','A terra é repartida entre as tribos','Js 13–19'],
  ['Em Siquém','Escolhei hoje a quem sirvais','Js 24:15'],
  ['Juízes','Otniel, Eúde e Débora livram Israel','Jz 3–5'],
  ['Juízes','Gideão e os trezentos contra Midiã','Jz 6–8'],
  ['Juízes','Jefté contra Amom; Sansão contra os filisteus','Jz 11; 13–16'],
  ['Dias dos juízes','Rute, a moabita, em Belém','Rt 1:1'],
  ['c. 1050 a.C.','O povo pede um rei a Samuel','1Sm 8:4-7']
 ],
 fatores:[
  'As cartas de Amarna (c. 1350 a.C.) mostram Canaã como uma colcha de pequenas cidades-estado, vassalas do Egito, cujos reis brigavam entre si e pediam socorro ao faraó contra grupos chamados habiru.',
  'Por volta de 1200 a.C., o mundo da Idade do Bronze desabou: o império hitita caiu, cidades como Ugarite foram destruídas e o Egito perdeu o controle de Canaã. Ficou um vazio de poder em que tribos e pequenos povos se firmaram.',
  'Os Povos do Mar vieram do Egeu pelo mar e por terra. Ramsés III os enfrentou (relevos de Medinet Habu, c. 1175 a.C.), e um desses grupos, os peleset, se fixou no litoral de Canaã: os filisteus.',
  'Começava a Idade do Ferro. Os filisteus controlavam o trabalho do ferro, e Israel tinha de descer a eles até para amolar as ferramentas (1Sm 13:19-22).',
  'Na mesma época surgem centenas de pequenas aldeias novas nas colinas centrais, com casas de quatro cômodos e cisternas; muitos arqueólogos as ligam aos primeiros israelitas.'
 ],
 cristo:'Josué, cujo nome é o mesmo de Jesus, levou o povo à terra, mas não ao descanso final (Hb 4:8-9). Os juízes livravam por um tempo e morriam; e o livro termina dizendo que não havia rei em Israel (Jz 21:25). Em Belém, nos dias dos juízes, Rute e Boaz geraram o avô de Davi (Rt 4:17): Deus preparava o Rei que nos dá descanso e liberta para sempre.',
 ler:'Para ler: Josué 1:1-9; 24:14-28; Juízes 2:6-23; Rute 4:13-22.',
 desafio:[['jerico','Que cidade caiu depois de sete dias de marcha?','t'],['silo','Onde ficou a tenda da congregação nos dias dos juízes?','t'],['tabor','De que monte Baraque desceu contra Sísera?','t'],['zora','Onde nasceu Sansão?','t']]
},

/* =============================== 4. Reino unido =============================== */
{id:'reino', n:'O reino unido: Saul, Davi e Salomão', curto:'Reino unido', quando:'c. 1050 – 931 a.C.', ref:'1Sm 9 – 1Rs 11; Salmos',
 vista:{w:[37.0,30.8,14.6,47.2], t:[33.45,34.45,31.25,36.15]},
 resumo:'Saul, o primeiro rei, reina em Gibeá e morre no Gilboa. Davi, o pastor de Belém, vence Golias, reina sete anos em Hebrom e depois em Jerusalém, onde põe a arca. Deus promete a Davi um trono eterno. Salomão constrói o templo, faz alianças com Tiro e recebe a rainha de Sabá; mas o seu coração se desvia, e o reino será dividido.',
 nota:'As fronteiras do reino de Davi e Salomão incluem povos vassalos e são aproximadas (1Rs 4:21,24). O tamanho de Jerusalém nesse tempo é discutido entre arqueólogos.',
 regioes:[
  {m:'w', n:'Reino de Davi e Salomão', cor:'#2E6B4E', lab:[34.5,38.4], tam:.8, pts:[[36.0,38.3],[34.2,39.0],[33.0,37.6],[31.5,36.6],[30.0,35.6],[29.4,35.0],[29.6,34.8],[31.0,34.9],[31.8,34.8],[32.9,35.1],[33.6,35.6],[34.8,36.3],[35.6,37.0]]},
  {m:'w', n:'Egito', cor:'#C07A2C', lab:[27.0,32.2], pts:[[31.7,30.0],[31.4,32.4],[30.7,32.6],[29.9,32.3],[26.0,32.9],[24.0,33.1],[24.0,32.4],[29.0,30.6],[30.9,30.0]]},
  {m:'t', n:'Filisteus', cor:'#B0663A', lab:[31.48,34.6], tam:.85, pts:[[31.92,34.70],[31.82,34.88],[31.55,34.84],[31.25,34.5],[31.3,34.2],[31.6,34.4]]}
 ],
 rotulos:{w:[['Fenícia',[34.4,35.5],.85],['Arábia',[23.5,43.0],1.2],['Assíria (fraca)',[36.4,43.5],.85]], t:[['Moabe',[31.5,36.0],.9],['Amom',[32.15,36.05],.85],['Judá',[31.5,35.2],.9],['Israel',[32.4,35.25],.9]]},
 rotas:[
  {m:'w', n:'Rota do incenso (rainha de Sabá)', cor:'#B0663A', pts:['saba',[17.5,44.1],[21.4,42.0],[24.5,39.6],[26.6,37.9],[28.7,36.5],[30.3,35.45],'jerusalem']},
  {m:'w', n:'A frota de Salomão', cor:'#2F5F8A', pts:['eziom',[27.8,34.6],[24.0,36.6],[20.0,38.6],[16.0,40.6]]},
  {m:'t', n:'Os caminhos de Davi', pts:['belem','ela','gibea','engedi','hebrom','jerusalem']}
 ],
 lugares:[
  {k:'jerusalem', m:'wt', lado:'r', t:'Davi tomou a fortaleza de Sião dos jebuseus e a chamou cidade de Davi (2Sm 5:6-9); para lá levou a arca (2Sm 6). Salomão construiu o templo no monte Moriá (1Rs 6; 2Cr 3:1).', h:'A cidade de Davi ocupava a colina estreita a sudeste da atual cidade velha, acima da fonte de Giom. Ali há uma grande estrutura de pedra em degraus, que muitos datam do século 10 a.C. (a data é discutida).', ref:'2Sm 5:6-12; 6:12-19; 1Rs 6:1-38; Sl 122.'},
  {k:'tiro', m:'t', t:'Hirão, rei de Tiro, mandou cedros, carpinteiros e pedreiros para a casa de Davi e para o templo (2Sm 5:11; 1Rs 5).', h:'Cidade fenícia numa ilha junto à costa, potência do comércio marítimo. Os fenícios espalharam o alfabeto pelo Mediterrâneo.', ref:'2Sm 5:11; 1Rs 5:1-12; 9:26-28.'},
  {k:'damasco', m:'w', t:'Davi pôs guarnições na Síria de Damasco, e os sírios lhe ficaram por servos (2Sm 8:5-6).', h:'Capital dos arameus, que logo seriam o grande rival de Israel ao norte.', ref:'2Sm 8:5-6; 1Rs 11:23-25.'},
  {k:'tifsa', m:'w', t:'Salomão dominava de Tifsa até Gaza, sobre todos os reis aquém do rio (1Rs 4:24).', h:'Passagem do Eufrates no norte da Síria (Thapsacus), usada por exércitos e caravanas. Local exato discutido.', ref:'1Rs 4:21-24.'},
  {k:'eziom', m:'w', t:'Salomão fez navios em Eziom-Geber, junto a Elate, no mar Vermelho; com marinheiros de Hirão foram a Ofir buscar ouro (1Rs 9:26-28).', h:'Porto na ponta do golfo de Ácaba. Ofir é desconhecida: Arábia, África ou Índia.', ref:'1Rs 9:26-28; 10:22; 22:48.'},
  {k:'saba', m:'w', t:'A rainha de Sabá ouviu da fama de Salomão e veio prová-lo com perguntas difíceis, trazendo especiarias, ouro e pedras preciosas (1Rs 10:1-10).', h:'Reino do sudoeste da Arábia (atual Iêmen), rico pelo incenso e pela mirra, com capital em Marib e uma grande represa. Suas caravanas de camelos subiam até Gaza e Damasco.', ref:'1Rs 10:1-13; Mt 12:42.'},
  {k:'gibea', m:'t', lado:'l', t:'Cidade de Saul, de onde ele reinou sobre Israel (1Sm 10:26; 15:34).', h:'Tell el-Ful, ao norte de Jerusalém, onde se acharam restos de uma fortaleza do Ferro I.', ref:'1Sm 10:26; 11:4; 15:34.'},
  {k:'belem', m:'t', lado:'r', dy:12, t:'Ali Samuel ungiu Davi, o filho mais moço de Jessé, que apascentava as ovelhas (1Sm 16:1-13).', h:'Pequena cidade de Judá, nas colinas ao sul de Jerusalém, cercada de campos de trigo e pastos.', ref:'1Sm 16:1-13; 17:12-15; Mq 5:2.'},
  {k:'ela', m:'t', lado:'l', dy:14, t:'No vale de Elá, Davi venceu Golias com uma funda e uma pedra: eu vou a ti em nome do Senhor dos Exércitos (1Sm 17:45).', h:'Vale da Sefelá que ligava a planície filisteia à serra de Judá. Khirbet Qeiyafa, uma cidade fortificada acima do vale, foi datada por volta de 1000 a.C.', ref:'1Sm 17:1-54.'},
  {k:'gate', m:'t', lado:'l', dy:-14, t:'Cidade de Golias (1Sm 17:4). Fugindo de Saul, Davi se fingiu de louco diante de Aquis, rei de Gate (1Sm 21:10-15).', h:'Tell es-Safi, uma das maiores cidades filisteias do Ferro; ali se achou um caco com dois nomes parecidos com "Golias".', ref:'1Sm 17:4; 21:10-15; 27:1-7.'},
  {k:'engedi', m:'t', t:'Davi poupou a vida de Saul numa caverna junto de En-Gedi (1Sm 24).', h:'Oásis com fontes e cascatas na encosta do Mar Salgado, cercado de cavernas.', ref:'1Sm 23:29 – 24:22; Ct 1:14.'},
  {k:'hebrom', m:'t', lado:'l', t:'Davi foi ungido rei de Judá em Hebrom e reinou ali sete anos e meio (2Sm 2:1-4; 5:5).', h:'Cidade alta e antiga, ligada aos patriarcas e a Calebe.', ref:'2Sm 2:1-4,11; 5:1-5.'},
  {k:'gilboa', m:'t', t:'Saul e Jônatas morreram no monte Gilboa, na batalha contra os filisteus (1Sm 31). Davi lamentou: como caíram os valentes! (2Sm 1:19).', h:'Serra na borda sul do vale de Jezreel, acima de Bete-Seã, onde os filisteus penduraram o corpo de Saul.', ref:'1Sm 31:1-13; 2Sm 1:17-27.'},
  {k:'megido', m:'t', lado:'l', t:'Salomão fortificou Hazor, Megido e Gezer (1Rs 9:15).', h:'Nas três cidades se acharam portas com seis câmaras muito parecidas; a datação delas em Salomão é debatida.', ref:'1Rs 9:15-19.'},
  {k:'raba', m:'t', t:'Na guerra contra Amom, junto a Rabá, Davi pecou com Bate-Seba e mandou Urias à morte (2Sm 11–12).', h:'Capital dos amonitas, hoje Amã, capital da Jordânia.', ref:'2Sm 11:1 – 12:31.'}
 ],
 tempo:[
  ['c. 1050 a.C.','Saul é ungido rei','1Sm 10:1'],
  ['Juventude de Davi','Davi vence Golias no vale de Elá','1Sm 17'],
  ['c. 1010 a.C.','Saul morre no Gilboa; Davi reina em Hebrom','1Sm 31; 2Sm 2:4'],
  ['c. 1003 a.C.','Davi toma Jerusalém e leva a arca','2Sm 5–6'],
  ['Reinado de Davi','A promessa: o teu trono será firme para sempre','2Sm 7:12-16'],
  ['c. 966 a.C.','Salomão começa o templo, no 480º ano depois do Êxodo','1Rs 6:1'],
  ['Reinado de Salomão','A rainha de Sabá visita Jerusalém','1Rs 10:1-13'],
  ['931 a.C.','Morre Salomão; o reino se divide','1Rs 11:41 – 12:20']
 ],
 fatores:[
  'Entre 1100 e 900 a.C., os grandes impérios estavam fracos: o Egito, dividido, e a Assíria, em recuo; os hititas não existiam mais. Esse vazio permitiu a um reino pequeno dominar do Egito ao Eufrates.',
  'Os fenícios de Tiro e Sidom eram os grandes navegadores e artesãos da época. Seu alfabeto de 22 letras, o mesmo do hebraico antigo, tornou a escrita acessível a mais gente.',
  'As caravanas de camelos que traziam incenso e mirra do sul da Arábia passavam pela terra de Israel. Controlar as rotas significava riqueza, como a de Salomão.',
  'A Estela de Tel Dã (c. 840 a.C.), de um rei arameu, fala da "casa de Davi": a primeira menção de Davi fora da Bíblia.',
  'Nesse tempo nasceu boa parte dos Salmos e da literatura de sabedoria (Provérbios, Eclesiastes, Cantares).'
 ],
 cristo:'Deus prometeu a Davi um descendente cujo reino seria para sempre (2Sm 7:12-16). O anjo disse a Maria: o Senhor Deus lhe dará o trono de Davi, seu pai (Lc 1:32-33). Jesus é o Filho de Davi, nascido em Belém, a cidade de Davi (Lc 2:11), e é maior que Salomão, que a rainha de Sabá veio ouvir (Mt 12:42).',
 ler:'Para ler: 1 Samuel 16:1-13; 2 Samuel 7:1-17; 1 Reis 8:22-30; Salmo 23.',
 desafio:[['jerusalem','Que cidade Davi tomou dos jebuseus e fez capital?','t'],['ela','Em que vale Davi venceu Golias?','t'],['tiro','De onde vieram os cedros e os artesãos do templo?','t'],['saba','De que reino veio a rainha que visitou Salomão?','w']]
},

/* =============================== 5. Os dois reinos e a Assíria =============================== */
{id:'reinos', n:'Os dois reinos e a Assíria', curto:'Reis e Assíria', quando:'931 – 609 a.C.', ref:'1Rs 12 – 2Rs 23; Isaías; Amós; Oseias; Miqueias; Jonas; Naum',
 vista:{w:[38.4,30.8,29.4,47.6], t:[33.45,34.4,30.95,36.25]},
 resumo:'Depois de Salomão, dez tribos formam o reino de Israel, ao norte, com capital em Samaria; Judá fica com Jerusalém e a casa de Davi. O norte cai na idolatria de Baal, apesar de Elias e Eliseu. A Assíria cresce, destrói Samaria em 722 a.C. e deporta o povo. Judá é poupada no cerco de Senaqueribe, mas também se corrompe, até a reforma de Josias.',
 regioes:[
  {m:'w', n:'Império Assírio (c. 700 a.C.)', cor:'#9E3324', lab:[34.2,43.4], tam:1.0, pts:[[37.8,35.8],[38.0,44.6],[35.0,46.9],[32.2,47.8],[30.6,47.6],[31.3,45.0],[33.5,40.8],[33.0,38.0],[32.0,36.4],[32.6,35.0],[33.2,35.2],[35.5,35.8],[36.8,35.9]]},
  {m:'w', n:'Egito', cor:'#C07A2C', lab:[30.2,30.6], pts:[[31.7,30.0],[31.4,32.4],[30.7,32.6],[29.4,32.3],[29.4,30.0]]},
  {m:'t', n:'Israel (norte)', cor:'#2E6B4E', lab:[32.62,35.7], tam:.9, pts:[[33.35,35.15],[33.4,35.9],[32.6,36.2],[31.75,36.0],[31.45,35.95],[31.6,35.58],[31.92,35.5],[31.92,35.0],[32.15,34.76],[32.5,34.88],[32.9,35.05]]},
  {m:'t', n:'Judá', cor:'#3D7A9E', lab:[31.22,35.05], tam:.9, pts:[[31.9,34.9],[31.9,35.5],[31.6,35.48],[31.0,35.42],[30.95,34.8],[31.4,34.72],[31.75,34.8]]},
  {m:'t', n:'Filisteus', cor:'#B0663A', lab:[31.5,34.45], tam:.8, pts:[[31.98,34.72],[31.82,34.82],[31.42,34.72],[31.25,34.5],[31.3,34.2],[31.6,34.4]]}
 ],
 rotulos:{w:[['Arã (Damasco)',[34.4,37.6],.85],['Urartu',[38.0,44.0],.8],['Média',[35.2,47.2],.85],['Babilônia',[31.5,45.6],.85]], t:[['Moabe',[31.2,35.95],.9],['Amom',[32.0,36.15],.85],['Edom',[30.98,35.75],.85]]},
 rotas:[
  {m:'w', n:'Deportação de Israel (722 a.C.)', pts:['samaria',[33.0,36.0],[35.0,37.4],'goza','ninive',[35.6,46.8]]},
  {m:'w', n:'Senaqueribe contra Judá (701 a.C.)', cor:'#7A4E24', pts:['ninive',[36.6,40.0],[35.8,37.3],[34.0,36.0],[33.0,35.2],'laquis']}
 ],
 lugares:[
  {k:'samaria', m:'wt', lado:'l', t:'Onri comprou o monte de Samaria e edificou a cidade, capital do reino do norte (1Rs 16:24). Acabe fez ali um templo a Baal (1Rs 16:32). Caiu diante da Assíria depois de três anos de cerco (2Rs 17:5-6).', h:'Escavações acharam o palácio dos reis, marfins entalhados (compare Am 6:4) e cacos com registros de vinho e azeite.', ref:'1Rs 16:24-33; 2Rs 17:5-23; Am 6:1-4.'},
  {k:'ninive', m:'w', t:'Jonas foi enviado a Nínive, que se arrependeu (Jn 3). Senaqueribe, de volta de Judá, ficou em Nínive e ali foi morto pelos filhos (2Rs 19:36-37). Naum anunciou a sua queda (Na 3).', h:'Capital assíria às margens do Tigre, com o palácio de Senaqueribe e a biblioteca de Assurbanipal. Caiu em 612 a.C. diante de babilônios e medos.', ref:'Jn 1:1-2; 3:1-10; 2Rs 19:36-37; Na 1–3.'},
  {k:'damasco', m:'w', t:'Capital da Síria (Arã). Ben-Hadade e Hazael guerrearam contra Israel; Naamã veio de lá para ser curado (2Rs 5; 8:7-15).', h:'Tiglate-Pileser III tomou Damasco em 732 a.C. e deportou o seu povo (2Rs 16:9).', ref:'1Rs 20; 2Rs 5; 8:7-15; 16:9; Is 7:1-9.'},
  {k:'qarqar', m:'w', t:'Esta batalha não está na Bíblia, mas cita um rei de Israel.', h:'Em 853 a.C., uma coalizão de reis enfrentou Salmaneser III em Qarqar. A inscrição assíria diz que "Acabe, o israelita" levou 2.000 carros, o maior contingente.', ref:'Monólito de Kurkh (Museu Britânico).'},
  {k:'goza', m:'w', t:'O rei da Assíria levou Israel e o fez habitar em Hala, em Habor, junto ao rio de Gozã, e nas cidades dos medos (2Rs 17:6).', h:'Guzana (Tell Halaf), no rio Habur, no norte da Síria.', ref:'2Rs 17:6; 18:11; 1Cr 5:26.'},
  {k:'tiro', m:'t', t:'Acabe se casou com Jezabel, filha de Etbaal, rei dos sidônios, que trouxe o culto de Baal a Israel (1Rs 16:31).', h:'Tiro e Sidom eram as grandes cidades fenícias; seu deus principal era Melcarte, um Baal.', ref:'1Rs 16:31-33; Ez 26–28.'},
  {k:'da', m:'t', t:'Jeroboão pôs um bezerro de ouro em Dã e outro em Betel, para que o povo não subisse a Jerusalém (1Rs 12:28-30).', h:'Em Tel Dã se achou um grande recinto de culto do século 9 e a estela que cita a "casa de Davi".', ref:'1Rs 12:26-33; 2Rs 10:29.'},
  {k:'betel', m:'t', lado:'r', t:'O outro santuário dos bezerros de Jeroboão (1Rs 12:29). Amós profetizou ali contra o altar e foi expulso pelo sacerdote Amazias (Am 7:10-13).', h:'Cidade de fronteira do reino do norte, a poucos quilômetros de Jerusalém.', ref:'1Rs 12:29-33; 13:1-5; Am 7:10-13; 2Rs 23:15.'},
  {k:'carmelo', m:'t', t:'No monte Carmelo, Elias desafiou os profetas de Baal, e o fogo do Senhor caiu: o Senhor é que é Deus! (1Rs 18:39).', h:'Serra que avança sobre o Mediterrâneo; recebia chuva e orvalho, e era um lugar sagrado para os cananeus.', ref:'1Rs 18:19-40.'},
  {k:'jezreel', m:'t', t:'Ali ficava o palácio de Acabe e a vinha de Nabote, que Jezabel tomou com falso testemunho (1Rs 21). Ali Jezabel morreu (2Rs 9:30-37).', h:'Cidade real no vale fértil de Jezreel, que se escavou com uma fortaleza do século 9 a.C.', ref:'1Rs 21:1-29; 2Rs 9:30-37.'},
  {k:'jerusalem', m:'t', lado:'l', t:'Ezequias abriu um túnel para trazer as águas da fonte e orou quando Senaqueribe cercou a cidade; o anjo do Senhor feriu o exército assírio (2Rs 19:35; 20:20).', h:'O túnel de Ezequias, com 533 metros, ainda pode ser percorrido; a inscrição de Siloé conta o encontro das duas equipes de cavadores. O prisma de Senaqueribe diz que fechou Ezequias "como um pássaro na gaiola", mas não diz que tomou a cidade.', ref:'2Rs 18:13 – 19:37; 20:20; Is 36–37.'},
  {k:'laquis', m:'t', lado:'l', t:'Senaqueribe cercou Laquis e de lá mandou ameaças a Ezequias (2Rs 18:14,17).', h:'O cerco foi esculpido em relevos no palácio de Nínive, hoje no Museu Britânico. Em Laquis ainda se vê a rampa de cerco assíria.', ref:'2Rs 18:13-17; 2Cr 32:9; Mq 1:13.'},
  {k:'dibom', m:'t', t:'Mesa, rei de Moabe, pagava tributo a Israel e se revoltou depois da morte de Acabe (2Rs 3:4-5).', h:'Em Dibom se achou a Estela de Mesa (c. 840 a.C.), em que o rei celebra a libertação do domínio de "Onri, rei de Israel" e cita o nome do Senhor (YHWH).', ref:'2Rs 3:4-27.'},
  {k:'megido', m:'t', lado:'l', t:'O rei Josias morreu em Megido, ao enfrentar o faraó Neco (2Rs 23:29).', h:'Neco subia para ajudar os assírios contra a Babilônia, no Eufrates (609 a.C.).', ref:'2Rs 23:29-30; 2Cr 35:20-24.'}
 ],
 tempo:[
  ['931 a.C.','O reino se divide; Jeroboão põe bezerros em Dã e Betel','1Rs 12'],
  ['c. 880 a.C.','Onri edifica Samaria','1Rs 16:24'],
  ['c. 860 a.C.','Elias no monte Carmelo','1Rs 18'],
  ['853 a.C.','Acabe na batalha de Qarqar (inscrição assíria)',''],
  ['c. 760 a.C.','Amós e Oseias profetizam ao norte; Jonas vai a Nínive','Am 1:1; Jn 1:2'],
  ['722 a.C.','Samaria cai; Israel é levado para a Assíria','2Rs 17:6'],
  ['701 a.C.','Senaqueribe cerca Jerusalém; Ezequias ora','2Rs 18–19'],
  ['622 a.C.','Josias acha o livro da lei e reforma Judá','2Rs 22–23'],
  ['612 a.C.','Nínive cai, como Naum anunciou','Na 3']
 ],
 fatores:[
  'A Assíria inventou a guerra de conquista em grande escala: exército permanente, carros, cavalaria, máquinas de cerco e a deportação de povos inteiros para quebrar revoltas. Por isso Samaria foi repovoada com estrangeiros (2Rs 17:24), origem dos samaritanos.',
  'As inscrições assírias citam reis de Israel e Judá: Acabe, Jeú (que aparece curvado no Obelisco Negro de Salmaneser III), Menaém, Peca, Oseias, Ezequias e Manassés.',
  'O reino do norte ficava na grande estrada entre o Egito e a Mesopotâmia; era mais rico, mas também mais exposto aos impérios e aos cultos de Baal dos fenícios.',
  'Foi o tempo dos primeiros profetas escritores: Amós e Oseias ao norte; Isaías e Miqueias em Judá; Jonas e Naum sobre Nínive.',
  'Selos e impressões de selo com nomes como "Ezequias, filho de Acaz, rei de Judá" e o selo de um servo do rei Jeroboão confirmam nomes da época.'
 ],
 cristo:'No meio da ameaça assíria, Isaías anunciou: a virgem conceberá e dará à luz um filho, Emanuel (Is 7:14), e um menino nos nasceu… Príncipe da Paz (Is 9:6). Miqueias apontou Belém como o lugar do Governante (Mq 5:2). Os reinos caíram, mas a promessa ao filho de Davi ficou de pé, até Mateus mostrar que se cumpriu em Jesus (Mt 1:22-23; 2:5-6).',
 ler:'Para ler: 1 Reis 18:20-39; 2 Reis 17:6-18; 19:14-19; Isaías 9:1-7.',
 desafio:[['samaria','Qual era a capital do reino do norte?','w'],['ninive','Qual era a capital da Assíria, para onde Jonas foi enviado?','w'],['carmelo','Em que monte Elias desafiou os profetas de Baal?','t'],['laquis','Que cidade de Judá Senaqueribe cercou e mostrou nos relevos do seu palácio?','t']]
},

/* =============================== 6. Exílio na Babilônia =============================== */
{id:'exilio', n:'O exílio na Babilônia', curto:'Exílio', quando:'605 – 539 a.C.', ref:'2Rs 24–25; Jeremias; Lamentações; Ezequiel; Daniel; Obadias',
 vista:{w:[38.2,29.2,26.8,49.6]},
 resumo:'A Babilônia de Nabucodonosor vence o Egito em Carquêmis e domina Judá. Em três levas, leva os nobres, o rei e o povo; em 586 a.C. destrói Jerusalém e o templo. Jeremias chora e promete volta depois de setenta anos; Ezequiel vê a glória de Deus junto ao rio Quebar; Daniel serve na corte com fidelidade. Em 539 a.C., Babilônia cai diante de Ciro, o persa.',
 regioes:[
  {m:'w', n:'Império Babilônico (c. 560 a.C.)', cor:'#2F5F8A', lab:[35.6,42.8], tam:.9, pts:[[37.0,37.0],[37.2,43.5],[35.0,45.5],[32.0,47.5],[30.0,48.0],[29.5,47.0],[31.0,44.0],[32.5,40.0],[30.5,36.8],[29.4,35.2],[29.6,34.8],[31.2,34.25],[33.0,35.1],[35.5,35.8],[36.7,36.1]]},
  {m:'w', n:'Egito', cor:'#C07A2C', lab:[28.6,30.6], pts:[[31.7,29.2],[31.4,32.4],[30.7,32.6],[29.9,32.3],[27.0,31.6],[27.0,29.2]]},
  {m:'w', n:'Média', cor:'#7A4E9A', lab:[36.6,47.4], tam:.9, pts:[[38.2,45.0],[38.2,49.6],[33.5,49.6],[34.0,47.0],[35.5,45.5]]}
 ],
 rotulos:{w:[['Elão',[31.6,48.6],.8],['Arábia',[29.4,41.0],1.0],['Edom',[30.4,35.9],.8]]},
 rotas:[
  {m:'w', n:'Judá levada para a Babilônia', pts:['jerusalem','damasco','ribla',[35.9,38.4],[35.0,40.4],[34.4,40.9],[33.4,43.3],'babilonia']},
  {m:'w', n:'O remanescente foge para o Egito', cor:'#7A4E24', pts:['jerusalem',[31.3,34.3],[31.0,33.2],'tafnes']}
 ],
 lugares:[
  {k:'babilonia', m:'w', lado:'r', dy:-12, t:'Nabucodonosor levou para lá o rei, os nobres e os utensílios do templo (2Rs 24:10-16; Dn 1:1-2). Junto aos rios de Babilônia o povo chorou lembrando Sião (Sl 137:1). Ali Daniel foi fiel na corte e na cova dos leões (Dn 1–6).', h:'A maior cidade do mundo na época: muralhas duplas, a Porta de Ishtar com dragões e touros de tijolo esmaltado e o grande zigurate Etemenanki. Os jardins suspensos são citados por autores gregos; sua existência é discutida.', ref:'2Rs 24:10-16; 25:8-21; Sl 137; Dn 1:1-7; 4:29-30.'},
  {k:'carquemis', m:'w', t:'Ali Nabucodonosor derrotou o exército do faraó Neco, no quarto ano de Jeoaquim (Jr 46:2).', h:'A batalha de 605 a.C. decidiu quem dominaria a Síria e Canaã. A Crônica Babilônica a descreve.', ref:'Jr 46:1-12; 2Cr 35:20.'},
  {k:'ribla', m:'w', t:'Em Ribla, Nabucodonosor matou os filhos de Zedequias diante dele, cegou-o e o levou acorrentado (2Rs 25:6-7).', h:'Quartel-general babilônico no vale do Orontes, na Síria, ponto de comando das campanhas no oeste.', ref:'2Rs 23:33; 25:6-7,20-21; Jr 52:9-11.'},
  {k:'jerusalem', m:'w', t:'Em 586 a.C., o exército babilônico queimou a casa do Senhor, o palácio e as casas, e derrubou os muros (2Rs 25:8-10). Lamentações chora a cidade vazia.', h:'Escavações acharam camadas de cinzas, pontas de flecha babilônicas e bulas (selos de barro) de oficiais citados em Jeremias, como Gemarias, filho de Safã.', ref:'2Rs 25:1-21; Jr 36:10; 39:1-10; Lm 1:1.'},
  {k:'quebar', m:'w', rot:'Rio Quebar', lado:'l', dy:14, t:'Ezequiel estava entre os cativos junto ao rio Quebar quando os céus se abriram e ele viu visões de Deus (Ez 1:1-3).', h:'Um canal perto de Nipur, no sul da Mesopotâmia. Tabuinhas da família de banqueiros Murashu (século 5 a.C.) mostram judeus vivendo e trabalhando ali.', ref:'Ez 1:1-3; 3:15; Jr 29:4-7.'},
  {k:'tafnes', m:'w', lado:'r', t:'Depois do assassinato de Gedalias, o remanescente fugiu para o Egito e levou Jeremias à força para Tafnes (Jr 43:4-7).', h:'Fortaleza da fronteira leste do delta (Tell Defenneh), com tropas estrangeiras a serviço do faraó.', ref:'Jr 43:1-13; 44:1.'},
  {k:'tema', m:'w', t:'A Bíblia não cita Tema neste tempo, mas o que aconteceu ali ilumina Daniel 5.', h:'O último rei da Babilônia, Nabonido, passou cerca de dez anos no oásis de Tema, na Arábia, e deixou o filho Belsazar governando em Babilônia. Por isso Belsazar ofereceu a Daniel o terceiro lugar no reino (Dn 5:16,29).', ref:'Dn 5:1-30; Crônica de Nabonido.'},
  {k:'susa', m:'', t:'Daniel teve a visão do carneiro e do bode quando estava em Susã, a fortaleza, junto ao rio Ulai (Dn 8:2).', h:'Antiga capital do Elão; mais tarde seria a capital de inverno dos reis persas.', ref:'Dn 8:1-27.'}
 ],
 tempo:[
  ['605 a.C.','Carquêmis; primeira leva para a Babilônia, com Daniel','Dn 1:1-6; Jr 46:2'],
  ['597 a.C.','Joaquim e Ezequiel levados; Zedequias posto no trono','2Rs 24:10-17'],
  ['593 a.C.','Ezequiel vê a glória de Deus junto ao Quebar','Ez 1:1-3'],
  ['586 a.C.','Jerusalém e o templo destruídos','2Rs 25:8-10'],
  ['Depois de 586','Gedalias é morto; fuga para o Egito','Jr 41–43'],
  ['562 a.C.','Evil-Merodaque tira Joaquim da prisão','2Rs 25:27-30'],
  ['539 a.C.','Na noite do banquete de Belsazar, Babilônia cai','Dn 5:30-31']
 ],
 fatores:[
  'A Crônica Babilônica registra que Nabucodonosor tomou "a cidade de Judá" no segundo dia de adar do seu sétimo ano (597 a.C.) e pôs ali um rei da sua escolha, exatamente como 2 Reis 24:10-17.',
  'Tabuinhas de racionamento achadas em Babilônia citam azeite dado a "Iaukin, rei da terra de Judá" e aos seus filhos (compare 2Rs 25:29-30).',
  'As Cartas de Laquis (c. 588 a.C.), escritas em cacos, mostram um oficial vigiando os sinais de fogo das cidades de Judá enquanto o cerco se fechava (compare Jr 34:7).',
  'Longe do templo, os exilados se reuniram em torno da Lei, da oração e dos profetas. Muitos estudiosos veem aqui a origem das sinagogas; o povo nunca mais se voltou aos ídolos como antes.',
  'A Média, ao norte, e a Pérsia, a leste, cresciam. Ciro uniu as duas e marchou contra a Babilônia em 539 a.C.'
 ],
 cristo:'No exílio, Deus prometeu uma nova aliança: porei a minha lei no seu interior (Jr 31:31-34); um coração novo e um só pastor, o meu servo Davi (Ez 34:23; 36:26). Daniel viu "um como o filho do homem" receber um reino eterno (Dn 7:13-14). Jesus chamou a si mesmo o Filho do Homem e, na última ceia, disse: este cálice é o novo testamento no meu sangue (Lc 22:20).',
 ler:'Para ler: Jeremias 29:4-14; Lamentações 3:19-33; Ezequiel 37:1-14; Daniel 7:13-14.',
 desafio:[['babilonia','Para que cidade Nabucodonosor levou o povo de Judá?','w'],['quebar','Junto a que rio Ezequiel viu as visões de Deus?','w'],['ribla','Onde Zedequias foi cegado?','w'],['tema','Em que oásis da Arábia ficou o rei Nabonido, pai de Belsazar?','w']]
},

/* =============================== 7. A volta e a Pérsia =============================== */
{id:'persia', n:'A volta: o império persa', curto:'Restauração', quando:'539 – c. 430 a.C.', ref:'Esdras; Neemias; Ester; Ageu; Zacarias; Malaquias',
 vista:{w:[41.5,25.0,23.0,56.0]},
 resumo:'Ciro, rei da Pérsia, conquista a Babilônia e permite que os judeus voltem e reconstruam o templo. Zorobabel e Josué lideram a primeira volta; Ageu e Zacarias animam a obra, e o templo é concluído em 516 a.C. Em Susã, Deus livra o seu povo por meio de Ester. Esdras ensina a lei, Neemias reconstrói os muros, e Malaquias encerra os profetas do Antigo Testamento.',
 regioes:[
  {m:'w', n:'Império Persa (c. 500 a.C.)', cor:'#7A4E9A', lab:[37.6,50.5], tam:1.0, pts:[[41.8,26.0],[42.5,33.0],[42.2,40.0],[43.5,46.0],[42.5,53.0],[40.5,60.0],[37.0,63.0],[25.0,63.0],[26.0,57.0],[29.0,50.5],[30.0,48.0],[29.0,47.0],[31.0,42.0],[29.5,38.0],[28.0,35.0],[24.0,34.0],[22.0,33.0],[22.0,31.0],[27.0,28.0],[30.0,25.0],[34.0,25.0],[36.0,27.0],[38.0,26.0],[40.0,25.5]]}
 ],
 rotulos:{w:[['Grécia',[38.8,22.4],.95],['Arábia',[26.0,43.5],1.1],['Lídia',[39.4,29.2],.8],['Egito',[26.6,30.6],.9],['Judá (Yehud)',[31.2,36.2],.75]]},
 rotas:[
  {m:'w', n:'A volta de Babilônia a Jerusalém', cor:'#2E6B4E', pts:['babilonia',[33.4,43.3],[34.4,40.9],[35.9,38.6],[35.2,37.0],'damasco','jerusalem']},
  {m:'w', n:'A Estrada Real (Susã a Sardes)', cor:'#7A4E24', pts:['susa',[34.0,46.2],[36.19,44.01],[37.0,40.2],[38.4,36.0],[39.0,32.0],'sardes']}
 ],
 lugares:[
  {k:'babilonia', m:'w', lado:'r', dy:-12, t:'Ciro tomou a Babilônia e, no primeiro ano, mandou reconstruir a casa do Senhor em Jerusalém (Ed 1:1-4). Dali partiram Zorobabel e, depois, Esdras (Ed 2; 7).', h:'Os persas entraram quase sem luta em 539 a.C. O Cilindro de Ciro conta que ele devolveu aos povos deportados os seus deuses e as suas terras, a mesma política de Esdras 1.', ref:'Ed 1:1-11; 7:1-10; Is 44:28 – 45:1.'},
  {k:'susa', m:'w', lado:'r', dy:12, t:'Na fortaleza de Susã, Ester foi feita rainha de Assuero e salvou o seu povo (Et 2:17; 8–9). Ali Neemias servia de copeiro quando soube da ruína de Jerusalém (Ne 1:1 – 2:8).', h:'Capital de inverno dos reis persas. Escavações acharam o palácio de Dario I e Xerxes (o Assuero de Ester), com colunas e frisos de arqueiros em tijolo esmaltado.', ref:'Et 1:1-2; 2:17; Ne 1:1 – 2:8.'},
  {k:'persepolis', m:'w', lado:'l', t:'A Bíblia não cita Persépolis, mas ali estava o coração cerimonial do império de Ester e Neemias.', h:'Palácio-capital começado por Dario I. Os relevos da escadaria mostram povos de todo o império trazendo tributos ao rei.', ref:'Compare Et 1:1-4.'},
  {k:'ecbatana', m:'w', rot:'Acmetá', lado:'r', t:'Quando os inimigos puseram em dúvida a licença para construir, achou-se em Acmetá o rolo com o decreto de Ciro (Ed 6:1-5).', h:'Antiga capital dos medos (atual Hamadã), residência de verão dos reis persas, onde ficavam arquivos reais.', ref:'Ed 5:6 – 6:15.'},
  {k:'jerusalem', m:'w', lado:'l', dy:10, t:'O altar foi erguido e os fundamentos lançados; o templo ficou pronto no sexto ano de Dario (Ed 3; 6:15). Neemias reconstruiu os muros em cinquenta e dois dias (Ne 6:15).', h:'A Judá persa (Yehud) era uma pequena província. Moedas e selos com o nome Yehud mostram uma administração local sob o império.', ref:'Ed 3:1-13; 6:13-18; Ne 2:11-20; 6:15-16.'},
  {k:'samaria', m:'w', lado:'l', dy:-14, t:'Sambalate, o horonita, e outros inimigos zombaram e tentaram impedir a reconstrução dos muros (Ne 4:1-3; 6:1-14).', h:'Um papiro de Elefantina (c. 407 a.C.) cita os filhos de Sambalate, governador de Samaria.', ref:'Ed 4:1-24; Ne 2:10,19; 4:1-23.'},
  {k:'elefantina', m:'w', t:'A Bíblia fala de judeus espalhados até Patros, no alto Egito (Jr 44:1).', h:'Na ilha de Elefantina, no Nilo, havia uma guarnição de soldados judeus a serviço da Pérsia, com um templo próprio. Seus papiros (século 5 a.C.) incluem uma carta ao governador de Judá e instruções sobre a festa dos Pães Asmos.', ref:'Jr 44:1; Papiros de Elefantina.'},
  {k:'sardes', m:'w', t:'Mais tarde, uma das sete igrejas do Apocalipse (Ap 3:1-6).', h:'Antiga capital da Lídia, conquistada por Ciro em 546 a.C. Era o fim ocidental da Estrada Real, com postos de cavalos que levavam as ordens do rei em poucos dias (compare Et 8:10,14).', ref:'Et 3:13-15; 8:10-14; Ap 3:1-6.'}
 ],
 tempo:[
  ['539 a.C.','Ciro toma Babilônia','Dn 5:30-31'],
  ['538 a.C.','Decreto de Ciro; primeira volta com Zorobabel','Ed 1–2'],
  ['536 a.C.','Lançados os fundamentos do templo','Ed 3:8-13'],
  ['520 a.C.','Ageu e Zacarias animam a obra','Ed 5:1-2; Ag 1'],
  ['516 a.C.','O templo é concluído','Ed 6:15'],
  ['c. 479 a.C.','Ester é feita rainha de Assuero (Xerxes)','Et 2:16-17'],
  ['458 a.C.','Esdras volta para ensinar a lei','Ed 7:6-10'],
  ['445 a.C.','Neemias reconstrói os muros em 52 dias','Ne 2:1; 6:15'],
  ['c. 430 a.C.','Malaquias, o último profeta do Antigo Testamento','Ml 4:5-6']
 ],
 fatores:[
  'O império persa foi o maior que o mundo já tinha visto: cento e vinte e sete províncias, da Índia até a Etiópia (Et 1:1). Era dividido em satrapias, com governadores, tributos e correios a cavalo pela Estrada Real.',
  'A política de Ciro era devolver os povos deportados e reconstruir os seus templos, para ganhar a lealdade deles. Isaías tinha chamado Ciro pelo nome, como o pastor que diria de Jerusalém: tu serás edificada (Is 44:28).',
  'O aramaico era a língua oficial da administração persa. Por isso os documentos de Esdras 4:8 – 6:18 e partes de Daniel estão em aramaico.',
  'No reinado de Dario e de Xerxes (o Assuero de Ester), os persas guerrearam contra os gregos: Maratona (490 a.C.), Termópilas e Salamina (480 a.C.).',
  'Muitos judeus não voltaram: ficaram na Babilônia, na Pérsia e no Egito. Essa dispersão (diáspora) preparava a rede de sinagogas que os apóstolos encontrariam.'
 ],
 cristo:'Ageu prometeu que a glória da última casa seria maior que a da primeira (Ag 2:9); Zacarias viu o rei vindo, humilde, montado num jumento (Zc 9:9; Mt 21:5); Malaquias anunciou o mensageiro que prepararia o caminho do Senhor (Ml 3:1). Depois, quatrocentos anos de silêncio profético, até que João Batista apareceu, e o Senhor veio ao seu templo (Mc 1:2-4; Lc 2:27).',
 ler:'Para ler: Esdras 1:1-4; Ageu 2:1-9; Neemias 8:1-12; Ester 4:13-16; Malaquias 3:1-4.',
 desafio:[['susa','Em que cidade Ester foi rainha e Neemias serviu ao rei?','w'],['ecbatana','Onde foi achado o rolo com o decreto de Ciro (Ed 6:2)?','w'],['jerusalem','Que cidade teve os muros reconstruídos em 52 dias?','w'],['babilonia','Que cidade Ciro conquistou em 539 a.C.?','w']]
},

/* =============================== 8. Gregos e Macabeus =============================== */
{id:'gregos', n:'Gregos, Macabeus e os anos de silêncio', curto:'Gregos', quando:'332 – 63 a.C.', ref:'Daniel 8; 11 (profecia); Jo 10:22',
 vista:{w:[42.3,18.6,24.8,47.6], t:[32.45,34.45,31.3,35.75]},
 resumo:'Alexandre, o Grande, vence os persas e leva a língua e a cultura gregas até a Índia. Depois da sua morte, o império se divide: os Ptolomeus, no Egito, e os Selêucidas, na Síria, disputam a Judeia, como Daniel tinha visto. Antíoco IV profana o templo, e a família dos Macabeus se revolta. Até que Roma chega, em 63 a.C.',
 nota:'Nenhum livro do Antigo Testamento narra este período; ele é conhecido pelos livros dos Macabeus (fora do cânon protestante), por Josefo e por fontes gregas. Daniel 8 e 11 o descrevem como profecia.',
 regioes:[
  {m:'w', n:'Reino dos Ptolomeus', cor:'#C0892C', lab:[28.2,30.4], pts:[[31.6,25.0],[31.5,32.0],[33.5,35.3],[34.6,35.9],[34.6,36.4],[33.5,36.6],[31.0,36.0],[29.5,35.0],[27.5,34.0],[24.8,33.4],[24.8,32.6],[29.5,30.5],[30.5,25.0]]},
  {m:'w', n:'Reino Selêucida', cor:'#4F7A5A', lab:[38.6,40.0], tam:1.0, pts:[[38.5,27.5],[40.5,30.0],[40.8,37.5],[38.5,44.5],[38.0,50.0],[37.0,56.0],[30.0,56.0],[29.5,50.0],[30.0,47.5],[30.5,44.0],[33.0,39.0],[31.0,36.6],[33.0,36.0],[34.7,35.9],[36.5,35.5],[36.3,30.0],[37.5,27.5]]},
  {m:'w', n:'Macedônia', cor:'#8A5A8C', lab:[41.4,22.3], tam:.85, pts:[[42.3,19.8],[42.3,26.0],[40.8,26.2],[40.0,23.5],[39.4,22.0],[40.4,20.0]]}
 ],
 rotulos:{w:[['Grécia',[38.4,22.0],.9],['Arábia',[28.4,41.0],1.1]], t:[['Judeia',[31.62,35.0],.95],['Samaria',[32.2,35.1],.9],['Idumeia',[31.4,34.75],.8]]},
 rotas:[
  {m:'w', n:'As conquistas de Alexandre', pts:['pela',[40.2,27.3],'sardes','isso','tiro','gaza',[30.9,31.6],'alexandria',[30.1,31.2],[33.0,36.0],[36.0,38.4],[36.57,43.43],'babilonia']}
 ],
 lugares:[
  {k:'pela', m:'w', rot:'Pela', t:'Daniel viu um bode que vinha do ocidente, com um chifre notável entre os olhos, que feriu o carneiro (Dn 8:5-8,21).', h:'Capital da Macedônia, onde nasceu Alexandre (356 a.C.). Seu pai, Filipe II, unira a Grécia; Aristóteles foi seu professor.', ref:'Dn 8:5-8,20-22.'},
  {k:'sardes', m:'w', t:'Ainda não aparece na Bíblia neste período.', h:'Alexandre entrou em Sardes sem luta em 334 a.C., e a Ásia Menor passou para os gregos.', ref:'Arriano, Anábase 1.17.'},
  {k:'isso', m:'w', lado:'l', dy:-8, t:'Profecia: o bode derrubou o carneiro e o pisou (Dn 8:7).', h:'Em Isso (333 a.C.), Alexandre derrotou Dario III, rei da Pérsia, que fugiu deixando a família no acampamento.', ref:'Dn 8:6-7.'},
  {k:'tiro', m:'w', t:'Ezequiel e Zacarias profetizaram que Tiro seria lançada ao mar (Ez 26:3-5,12; Zc 9:3-4).', h:'Em 332 a.C., Alexandre construiu uma barragem até a ilha com as ruínas da cidade antiga e tomou Tiro depois de sete meses.', ref:'Ez 26:1-14; Zc 9:3-4.'},
  {k:'alexandria', m:'w', t:'Apolo, homem eloquente e poderoso nas Escrituras, era natural de Alexandria (At 18:24).', h:'Fundada por Alexandre em 331 a.C., tornou-se a maior cidade grega do mundo, com o farol e a biblioteca. Ali os judeus traduziram as Escrituras para o grego: a Septuaginta (século 3 a.C.).', ref:'At 18:24; Carta de Aristeias.'},
  {k:'antioquia', m:'w', t:'Ali os discípulos foram chamados cristãos pela primeira vez (At 11:26).', h:'Capital dos Selêucidas, fundada por Seleuco I em 300 a.C. Daqui reinava Antíoco IV Epífanes, o perseguidor dos judeus.', ref:'Dn 11:21-35; At 11:19-26.'},
  {k:'babilonia', m:'w', lado:'l', dy:16, t:'Profecia: estando forte o bode, aquele grande chifre foi quebrado, e subiram quatro em seu lugar (Dn 8:8).', h:'Alexandre morreu em Babilônia em 323 a.C., aos 32 anos. O império foi repartido entre os seus generais.', ref:'Dn 8:8,22; 11:3-4.'},
  {k:'jerusalem', m:'t', t:'Jesus esteve no templo na festa da Dedicação, no inverno, e disse: eu e o Pai somos um (Jo 10:22-30).', h:'Em 167 a.C., Antíoco IV pôs um altar pagão no templo, a "abominação desoladora" (Dn 11:31). Em 164 a.C., Judas Macabeu purificou e rededicou o templo: a festa da Dedicação (Hanucá).', ref:'Dn 11:31-32; Jo 10:22-30; 1 Macabeus 4:36-59.'},
  {k:'modin', m:'t', lado:'l', t:'Não aparece na Bíblia protestante.', h:'Aldeia de Matatias, o sacerdote que se recusou a sacrificar aos deuses gregos (167 a.C.) e começou a revolta dos Macabeus com os seus cinco filhos.', ref:'1 Macabeus 2:1-28.'},
  {k:'emaus', m:'t', lado:'l', dy:8, t:'No dia da ressurreição, Jesus caminhou com dois discípulos para uma aldeia chamada Emaús (Lc 24:13). A localização dessa aldeia é discutida.', h:'Na planície de Emaús, Judas Macabeu venceu o exército selêucida de Górgias (165 a.C.).', ref:'Lc 24:13-35; 1 Macabeus 3:38 – 4:25.'},
  {k:'qumran', m:'t', t:'A Bíblia não cita Qumran, mas ali se guardaram os manuscritos mais antigos das Escrituras hebraicas.', h:'Comunidade, provavelmente de essênios, junto ao Mar Salgado. Nas cavernas se acharam, desde 1947, os Manuscritos do Mar Morto, inclusive o grande rolo de Isaías (c. 125 a.C.), quase igual ao texto que temos hoje.', ref:'Manuscritos do Mar Morto (1QIsaᵃ).'},
  {k:'samaria', m:'t', t:'Os samaritanos adoravam no monte Gerizim (Jo 4:20).', h:'O sumo sacerdote-rei João Hircano destruiu o templo samaritano no Gerizim (c. 110 a.C.), aprofundando a inimizade entre judeus e samaritanos (Jo 4:9).', ref:'Jo 4:9,20; Josefo, Antiguidades 13.9.'}
 ],
 tempo:[
  ['333 a.C.','Alexandre vence Dario III em Isso','Dn 8:5-7'],
  ['332 a.C.','Cerco de Tiro; o Egito se rende','Zc 9:3-4'],
  ['323 a.C.','Alexandre morre em Babilônia; o império se divide','Dn 8:8; 11:4'],
  ['c. 250 a.C.','A Septuaginta é traduzida em Alexandria',''],
  ['198 a.C.','Os Selêucidas tomam a Judeia dos Ptolomeus','Dn 11:15-16'],
  ['167 a.C.','Antíoco IV profana o templo; revolta em Modin','Dn 11:31'],
  ['164 a.C.','Judas Macabeu purifica o templo: festa da Dedicação','Jo 10:22'],
  ['63 a.C.','O general romano Pompeu entra em Jerusalém','']
 ],
 fatores:[
  'Com Alexandre, o grego comum (coiné) virou a língua do mundo, do Egito à Índia. O Novo Testamento seria escrito nessa língua, que judeus e gentios entendiam.',
  'Em Alexandria, as Escrituras foram traduzidas para o grego: a Septuaginta. Muitas citações do Antigo Testamento no Novo seguem essa tradução.',
  'O helenismo trouxe ginásios, teatros, filosofia e deuses gregos. Muitos judeus se adaptaram; outros resistiram. Dessa tensão nasceram os partidos que aparecem nos Evangelhos: fariseus, saduceus e essênios.',
  'Daniel 11 descreve em detalhe as guerras entre os "reis do sul" (Ptolomeus) e os "reis do norte" (Selêucidas), com a Judeia no meio.',
  'Os Macabeus conquistaram a independência; seus descendentes, os hasmoneus, foram ao mesmo tempo reis e sumos sacerdotes (142–63 a.C.), até que brigas internas abriram a porta para Roma.'
 ],
 cristo:'Paulo escreve que, vinda a plenitude dos tempos, Deus enviou seu Filho (Gl 4:4). Nestes anos de silêncio, Deus preparava o mundo: uma língua comum, a Escritura em grego, sinagogas em toda parte e um povo que esperava o Messias. No templo rededicado pelos Macabeus, Jesus se apresentou como o Filho que o Pai santificou e enviou ao mundo (Jo 10:22-36).',
 ler:'Para ler: Daniel 8:1-27; 11:2-4; João 10:22-39; Gálatas 4:4-5.',
 desafio:[['alexandria','Em que cidade as Escrituras foram traduzidas para o grego?','w'],['babilonia','Em que cidade Alexandre morreu?','w'],['antioquia','Qual era a capital dos reis selêucidas?','w'],['modin','Onde começou a revolta dos Macabeus?','t']]
},

/* =============================== 9. Roma e Cristo =============================== */
{id:'roma', n:'Roma e a plenitude dos tempos', curto:'Roma e Cristo', quando:'63 a.C. – c. 4 a.C.', ref:'Mateus 1–2; Lucas 1–2; Gálatas 4:4',
 vista:{w:[46.0,9.0,23.6,50.4], t:[33.0,34.45,31.25,36.0]},
 resumo:'Roma domina o Mediterrâneo. Herodes, o Grande, reina na Judeia como rei aliado de Roma e reconstrói o templo. César Augusto manda alistar o mundo, e José sobe de Nazaré a Belém com Maria. Ali nasce Jesus, o Cristo. Magos do oriente vêm adorá-lo, e a família foge para o Egito, até voltar a Nazaré.',
 nota:'O nascimento de Jesus é datado entre c. 6 e 4 a.C., antes da morte de Herodes. A relação entre o recenseamento de Lucas 2:1-2 e o governo de Quirino é discutida pelos estudiosos.',
 regioes:[
  {m:'w', n:'Império Romano', cor:'#9E3324', lab:[38.6,30.6], tam:1.15, pts:[[46.0,8.0],[46.0,15.0],[45.0,22.0],[44.2,28.7],[41.2,29.2],[41.6,33.0],[40.6,38.0],[37.6,39.6],[36.2,38.4],[34.6,40.6],[33.0,38.2],[31.2,35.8],[29.6,34.9],[27.5,34.0],[24.0,33.6],[23.6,32.2],[29.0,29.0],[30.0,25.0],[29.0,20.0],[31.0,15.0],[33.0,11.0],[35.0,8.0]]},
  {m:'w', n:'Império Parta', cor:'#5A6E8A', lab:[34.6,47.0], pts:[[38.6,44.5],[40.0,50.0],[38.0,56.0],[33.0,56.0],[29.5,50.5],[30.0,47.5],[31.5,45.0],[34.5,41.0],[36.5,41.2],[37.6,42.6]]}
 ],
 rotulos:{w:[['Itália',[43.0,12.6],.95],['Grécia',[38.6,22.1],.9],['Egito',[27.0,30.4],.9],['Arábia',[27.5,41.0],1.1],['Judeia',[30.4,36.8],.75]],
  t:[['Galileia',[32.9,35.42],.9],['Samaria',[32.22,35.05],.85],['Judeia',[31.55,35.0],.9],['Pereia',[32.0,35.75],.85],['Decápolis',[32.6,35.85],.85],['Idumeia',[31.32,34.82],.8]]},
 rotas:[
  {m:'t', n:'De Nazaré a Belém', pts:['nazare',[32.45,35.5],[32.0,35.5],[31.85,35.42],'jerusalem','belem']},
  {m:'w', n:'Os magos do oriente (caminho provável)', cor:'#C0892C', pts:['babilonia',[33.4,43.3],[34.4,40.9],[35.0,38.7],'damasco','jerusalem']},
  {m:'w', n:'A fuga para o Egito', cor:'#2F5F8A', pts:['jerusalem','gaza',[31.0,33.2],[30.9,32.2],[30.4,31.6]]}
 ],
 lugares:[
  {k:'roma', m:'w', t:'Naqueles dias saiu um decreto da parte de César Augusto, para que todo o mundo se alistasse (Lc 2:1).', h:'Augusto, primeiro imperador (27 a.C. – 14 d.C.), pôs fim às guerras civis. A "paz romana", as estradas e os mares limpos de piratas facilitariam a viagem dos apóstolos.', ref:'Lc 2:1; 3:1; At 28:14-16.'},
  {k:'antioquia', m:'w', t:'Lucas cita Quirino, que governava a Síria, província com capital em Antioquia (Lc 2:2).', h:'Terceira maior cidade do império, sede do governador romano da Síria, responsável também pela Judeia.', ref:'Lc 2:2; At 11:26.'},
  {k:'babilonia', m:'w', n:'O oriente (Babilônia?)', rot:'Oriente', lado:'l', dy:24, t:'Uns magos vieram do oriente a Jerusalém, dizendo: onde está aquele que é nascido rei dos judeus? (Mt 2:1-2).', h:'Mateus não diz de onde vieram. Os magos eram sábios e astrólogos da Pérsia e da Babilônia, onde havia grandes comunidades judaicas desde o exílio, com as profecias de Balaão e de Daniel.', ref:'Nm 24:17; Dn 2:48; Mt 2:1-12.'},
  {k:'alexandria', m:'w', n:'Egito', lado:'l', t:'José tomou o menino e sua mãe de noite e foi para o Egito, para que se cumprisse: do Egito chamei o meu Filho (Mt 2:13-15).', h:'O Egito era província romana desde 30 a.C. e tinha grandes comunidades judaicas, sobretudo em Alexandria. Não se sabe em que cidade a família ficou.', ref:'Os 11:1; Mt 2:13-15,19-21.'},
  {k:'damasco', m:'w', t:'Mais tarde, a caminho de Damasco, Saulo encontraria o Cristo ressuscitado (At 9:3-6).', h:'Uma das cidades da Decápolis e das rotas de caravana que ligavam a Mesopotâmia à Judeia.', ref:'At 9:1-25; 2Co 11:32.'},
  {k:'jerusalem', m:'t', lado:'l', t:'Herodes e toda Jerusalém se perturbaram com a pergunta dos magos (Mt 2:3). Quarenta dias depois do nascimento, Simeão e Ana viram o menino no templo (Lc 2:22-38).', h:'Herodes começou a reconstrução do templo por volta de 20/19 a.C.; a obra ainda não estava acabada quando Jesus adulto falou dela (Jo 2:20). Parte do muro de contenção é o atual Muro Ocidental.', ref:'Mt 2:1-12; Lc 2:22-38; Jo 2:20.'},
  {k:'belem', m:'t', lado:'l', dy:8, t:'Ali Maria deu à luz o seu filho primogênito e o deitou numa manjedoura (Lc 2:6-7). Os pastores ouviram dos anjos: hoje vos nasceu, na cidade de Davi, o Salvador (Lc 2:11).', h:'Aldeia a cerca de 8 km de Jerusalém. A Igreja da Natividade foi construída no século 4 sobre uma gruta que a tradição já apontava como o lugar do nascimento.', ref:'Mq 5:2; Mt 2:1-6; Lc 2:1-20.'},
  {k:'nazare', m:'t', t:'O anjo Gabriel foi enviado a Nazaré, a uma virgem chamada Maria (Lc 1:26-27). Depois da volta do Egito, a família morou ali, e ele foi chamado Nazareno (Mt 2:23).', h:'Aldeia pequena e pouco conhecida na Galileia (compare Jo 1:46). Escavações mostram casas simples, cisternas e túmulos do século 1.', ref:'Lc 1:26-38; 2:39-40,51-52; Mt 2:22-23; Jo 1:46.'},
  {k:'herodium', m:'t', t:'A Bíblia não cita o Heródio, mas ele ficava à vista de Belém.', h:'Palácio-fortaleza de Herodes, num monte artificial a cerca de 5 km de Belém. Herodes foi sepultado ali (4 a.C.); seu túmulo foi achado em 2007.', ref:'Josefo, Guerra Judaica 1.33.9; compare Mt 2:16-19.'},
  {k:'cesareia', m:'t', t:'Mais tarde, ali Pedro pregou ao centurião Cornélio, e o Espírito desceu sobre os gentios (At 10).', h:'Porto construído por Herodes em honra de César Augusto, com um grande quebra-mar, teatro e templo a Roma. Uma pedra achada ali cita "Pôncio Pilatos, prefeito da Judeia".', ref:'At 10:1-48; 23:23-33.'},
  {k:'jerico', m:'t', t:'Mais tarde, Jesus passou por Jericó, curou o cego Bartimeu e foi à casa de Zaqueu (Lc 18:35 – 19:10).', h:'Herodes tinha ali palácios de inverno, piscinas e jardins de palmeiras e bálsamo. Morreu em Jericó, doente, em 4 a.C.', ref:'Lc 18:35 – 19:10; Josefo, Antiguidades 17.6.'}
 ],
 tempo:[
  ['63 a.C.','Pompeu toma Jerusalém; a Judeia fica sob Roma',''],
  ['37 a.C.','Herodes, o Grande, assume o trono da Judeia',''],
  ['27 a.C.','Otaviano recebe o título de Augusto','Lc 2:1'],
  ['c. 20 a.C.','Herodes começa a reconstruir o templo','Jo 2:20'],
  ['c. 6–5 a.C.','Gabriel anuncia a Zacarias e a Maria','Lc 1:5-38'],
  ['c. 6–4 a.C.','Jesus nasce em Belém, no alistamento de Augusto','Lc 2:1-7'],
  ['Pouco depois','Os magos adoram o menino; fuga para o Egito','Mt 2:1-15'],
  ['4 a.C.','Morre Herodes; a família volta e vai morar em Nazaré','Mt 2:19-23']
 ],
 fatores:[
  'A paz romana: um só império em volta do Mediterrâneo, com estradas pavimentadas, portos e moeda comum. Os apóstolos e as cartas viajariam por esses caminhos.',
  'Herodes, o Grande, idumeu de origem, era aliado de Roma, grande construtor (o templo, Cesareia, Massada, o Heródio) e muito desconfiado: Josefo conta que mandou matar a esposa e três filhos. A matança dos meninos de Belém combina com esse retrato (Mt 2:16).',
  'Os recenseamentos romanos serviam para cobrar impostos e eram motivo de revolta entre os judeus. Lucas liga o nascimento de Jesus a um desses alistamentos (Lc 2:1-5).',
  'A leste, o império parta era o grande rival de Roma; os partos chegaram a invadir Jerusalém em 40 a.C. Do oriente, onde viviam muitos judeus desde o exílio, vieram os magos.',
  'Havia grande expectativa pelo Messias: os Salmos de Salomão e os textos de Qumran falam de um rei ungido. Simeão esperava a consolação de Israel, e Ana falava dele a todos que esperavam a redenção (Lc 2:25,38).'
 ],
 cristo:'Vindo a plenitude dos tempos, Deus enviou seu Filho, nascido de mulher, nascido sob a lei (Gl 4:4). Tudo o que o mapa mostrou, de Ur a Roma, converge para uma manjedoura em Belém, a cidade de Davi (Mq 5:2; Lc 2:11). O descendente de Abraão, o Filho de Davi, a estrela de Jacó: o que os patriarcas, os reis e os profetas esperaram, chegou.',
 ler:'Para ler: Miqueias 5:2; Lucas 2:1-20; Mateus 2:1-23; Gálatas 4:4-7.',
 desafio:[['roma','De que cidade saiu o decreto de César Augusto?','w'],['belem','Em que cidade Jesus nasceu?','t'],['nazare','Em que cidade Jesus foi criado?','t'],['jerusalem','Em que cidade os magos perguntaram pelo rei dos judeus?','t']]
}
];
