/* Era dos patriarcas — José vendido (Gênesis 37). Portado da primeira versão do jogo. */
window.CAPS = window.CAPS || [];
CAPS.push({era:'patriarcas', eraName:'Os patriarcas', id:'jose-37', num:18, title:'José vendido por seus irmãos', ref:'Gn 37',
 scenes:[
 {place:'Hebrom, terra de Canaã', ref:'Gn 37:1-4', bg:'hebrom', cue:'hebrom', flags:{tunic:false}, hot:[{n:'hebrom', x:80, y:262, label:'Hebrom'},{n:'periodo', x:300, y:292, label:'A época'},{n:'tunica', x:176, y:320, label:'A túnica', when:'tunic'}], beats:[
   {nar:'Jacó morava na terra de Canaã, onde seu pai, Isaque, tinha vivido como estrangeiro.', ref:'Gn 37:1'},
   {nar:'José tinha dezessete anos. Ele cuidava do rebanho com seus irmãos, os filhos de Bila e de Zilpa, mulheres de seu pai. E José levava ao pai más notícias sobre eles.', kid:'José tinha 17 anos e cuidava das ovelhas com os irmãos. Ele contava ao pai as coisas erradas que eles faziam.', ref:'Gn 37:2'},
   {game:'lacuna', w:'dezessete', ops:['doze', 'trinta']},
   {explore:'Toque nos pontos para ler os registros históricos.', minHot:2},
   {set:{tunic:true}, nar:'Israel amava José mais do que a todos os outros filhos, porque ele era o filho da sua velhice. E fez para ele uma túnica de várias cores.', kid:'Israel amava José mais do que os outros filhos e fez para ele uma túnica de várias cores.', ref:'Gn 37:3'},
   {game:'lacuna', w:'túnica', ops:['espada', 'casa']},
   {explore:'Toque na túnica para ler o registro.'},
   {nar:'Os irmãos viram que o pai o amava mais do que a todos eles. Por isso o odiavam e não podiam falar com ele pacificamente.', kid:'Os irmãos viram isso e passaram a odiar José.', ref:'Gn 37:4'}
 ]},
 {place:'O primeiro sonho', ref:'Gn 37:5-8', bg:'sonho', cue:'sonho', beats:[
   {nar:'José teve um sonho e o contou aos irmãos. Por isso, eles o odiaram ainda mais.', ref:'Gn 37:5'},
   {who:'José', t:'Ouçam o sonho que eu tive: estávamos amarrando feixes no campo. O meu feixe se levantou e ficou em pé, e os feixes de vocês ficaram ao redor e se curvaram diante do meu.', kid:'Sonhei que os feixes de trigo de vocês se curvavam diante do meu feixe.', ref:'Gn 37:6-7'},
   {game:'sheaves'},
   {who:'Os irmãos', t:'Você vai reinar sobre nós? Vai nos governar?', ref:'Gn 37:8'},
   {game:'lacuna', w:'reinar', ops:['morar', 'trabalhar']},
   {nar:'E o odiaram ainda mais, por causa dos seus sonhos e das suas palavras.', ref:'Gn 37:8'}
 ]},
 {place:'O segundo sonho', ref:'Gn 37:9-11', bg:'sonho', cue:'sonho', beats:[
   {nar:'José teve ainda outro sonho e também o contou aos irmãos.', ref:'Gn 37:9'},
   {who:'José', t:'Tive outro sonho: o sol, a lua e onze estrelas se curvavam diante de mim.', ref:'Gn 37:9'},
   {game:'stars'},
   {nar:'Quando ele contou o sonho também ao pai, o pai o repreendeu:', ref:'Gn 37:10'},
   {who:'Jacó', t:'Que sonho é esse que você teve? Será que eu, sua mãe e seus irmãos viremos a nos curvar até o chão diante de você?', kid:'Que sonho é esse? Eu, sua mãe e seus irmãos vamos nos curvar diante de você?', ref:'Gn 37:10'},
   {nar:'Os irmãos tinham inveja dele. O pai, porém, guardava o assunto no coração.', ref:'Gn 37:11'},
   {game:'quem', ops:['José','Os irmãos','Jacó','Rúben'], items:[{t:'Você vai reinar sobre nós? Vai nos governar?', who:'Os irmãos', ref:'Gn 37:8'},{t:'Tive outro sonho: o sol, a lua e onze estrelas se curvavam diante de mim.', who:'José', ref:'Gn 37:9'},{t:'Que sonho é esse que você teve?', who:'Jacó', ref:'Gn 37:10'}], ref:'Gn 37:8-10', done:'Você ligou cada fala a quem a disse. O pai, porém, guardava o assunto no coração.'},
 ]},
 {place:'De Hebrom a Dotã', ref:'Gn 37:12-17', bg:'campo', cue:'campo', beats:[
   {nar:'Os irmãos de José foram apascentar o rebanho do pai em Siquém.', ref:'Gn 37:12'},
   {who:'Israel', t:'Não apascentam os teus irmãos em Siquém? Vem, e enviar-te-ei a eles.', ref:'Gn 37:13'},
   {who:'José', t:'Eis-me aqui.', ref:'Gn 37:13'},
   {who:'Israel', t:'Ora, vai, vê como estão teus irmãos e como está o rebanho, e traze-me resposta.', ref:'Gn 37:14'},
   {game:'map', map:'canaa', at:'hebrom', to:'siquem', route:['hebrom'], note:'siquem', prompt:'Israel enviou José do vale de Hebrom. Para onde ele foi primeiro?', tip:'É o lugar entre os montes Ebal e Gerizim, ao norte.', ok:'Assim o enviou do vale de Hebrom, e veio a Siquém.', wrong:'Não era esse o lugar: Israel falou de Siquém.', ref:'Gn 37:14'},
   {set:{man:true}, nar:'Um homem encontrou José andando sem rumo pelo campo e lhe perguntou:', ref:'Gn 37:15'},
   {who:'Um homem', t:'O que você está procurando?', ref:'Gn 37:15'},
   {who:'José', t:'Procuro meus irmãos. Diga-me, por favor, onde eles estão apascentando o rebanho.', ref:'Gn 37:16'},
   {who:'Um homem', t:'Eles foram embora daqui. Eu os ouvi dizer: “Vamos para Dotã”.', ref:'Gn 37:17'},
   {set:{man:false}, game:'map', map:'canaa', at:'siquem', to:'dota', route:['hebrom','siquem'], note:'dota', prompt:'O homem disse para onde os irmãos foram. Toque nesse lugar.', tip:'Fica um pouco ao norte de Siquém.', ok:'José foi atrás de seus irmãos e os achou em Dotã.', wrong:'Não foi para lá: o homem disse Dotã.', ref:'Gn 37:17'}
 ]},
 {place:'Dotã', ref:'Gn 37:18-24', bg:'dota', cue:'dota', flags:{jose:true}, hot:[{n:'cisterna', x:210, y:320, label:'A cova', when:'cloth'}], beats:[
   {nar:'Eles o viram de longe e, antes que chegasse perto, planejaram matá-lo.', ref:'Gn 37:18'},
   {who:'Os irmãos', t:'Eis lá vem o sonhador-mor! Vamos matá-lo e lançá-lo numa destas covas, e diremos que uma besta-fera o comeu. E veremos o que será dos seus sonhos.', kid:'Lá vem o sonhador! Vamos matá-lo e dizer que um animal o comeu.', ref:'Gn 37:19-20'},
   {nar:'Quando Rúben ouviu isso, tentou livrá-lo das mãos deles:', ref:'Gn 37:21'},
   {who:'Rúben', t:'Não vamos tirar a vida dele. Não derramem sangue. Lancem-no nesta cova que está no deserto, e não lancem mão nele.', kid:'Não matem o rapaz. Joguem-no nesta cova, mas não toquem nele.', ref:'Gn 37:21-22'},
   {game:'lacuna', w:'sangue', ops:['lágrimas', 'água']},
   {nar:'Rúben disse isso para livrá-lo deles e devolvê-lo ao pai.', ref:'Gn 37:22'},
   {set:{jose:false, cloth:true}, nar:'Quando José chegou, tiraram dele a túnica de várias cores que ele vestia, o tomaram e o lançaram na cova. A cova estava vazia; não havia água nela.', kid:'Tiraram a túnica de José e o jogaram numa cova vazia, sem água.', ref:'Gn 37:23-24'},
   {explore:'Toque na cova para ler o registro.'},
   {game:'lacuna', w:'vazia', ops:['cheia', 'fechada']}
 ]},
 {place:'Dotã, junto à estrada', ref:'Gn 37:25-28', bg:'caravana', cue:'venda', flags:{jose:false, caravan:true}, hot:[{n:'dota', x:60, y:290, label:'Dotã', when:'caravan'},{n:'caravana', x:258, y:318, label:'A carga', when:'caravan'},{n:'ismaelitas', x:196, y:282, label:'Os mercadores', when:'caravan'}], beats:[
   {nar:'Depois, sentaram-se para comer. Olhando, viram uma caravana de ismaelitas que vinha de Gileade. Seus camelos levavam especiarias, bálsamo e mirra para o Egito.', kid:'Os irmãos viram uma caravana de mercadores indo para o Egito.', ref:'Gn 37:25'},
   {explore:'Toque nos pontos para ler os registros.', minHot:1},
   {who:'Judá', t:'Que vantagem teremos em matar o nosso irmão e esconder o sangue dele? Vamos vendê-lo aos ismaelitas e não levantar a mão contra ele, pois ele é nosso irmão, nossa própria carne.', kid:'Não vamos matar o nosso irmão. Vamos vendê-lo aos mercadores.', ref:'Gn 37:26-27'},
   {nar:'E os irmãos concordaram.', ref:'Gn 37:27'},
   {set:{jose:true}, nar:'Quando os mercadores midianitas passaram, José foi tirado da cova e vendido aos ismaelitas por vinte moedas de prata. E eles levaram José ao Egito.', kid:'Venderam José por vinte moedas de prata, e ele foi levado para o Egito.', ref:'Gn 37:28'},
   {game:'lacuna', w:'vinte', ops:['trinta', 'dez']},
   {set:{jose:false, bros:false, caravan:false, gone:true}, hotAdd:[{n:'siclos', x:120, y:300, label:'Vinte moedas'},{n:'vendeu', x:280, y:300, label:'Quem vendeu?'}], explore:'Toque nos pontos para ler os registros.', minHot:1}
 ]},
 {place:'A cova vazia', ref:'Gn 37:29-30', bg:'cisternaVazia', cue:'luto', beats:[
   {nar:'Quando Rúben voltou à cova, José não estava nela. Ele rasgou as próprias roupas.', ref:'Gn 37:29'},
   {nar:'Voltou aos irmãos e disse:', ref:'Gn 37:30'},
   {who:'Rúben', t:'O menino não está; e eu, aonde irei?', ref:'Gn 37:30'}
 ]},
 {place:'Hebrom, na casa de Jacó', ref:'Gn 37:31-35', bg:'luto', cue:'luto', flags:{cloth:true, bros:true}, hot:[{n:'cabrito', x:190, y:320, label:'O cabrito'}], beats:[
   {nar:'“Então, tomaram a túnica de José, e mataram um cabrito, e tingiram a túnica no sangue.” (ARC)', ref:'Gn 37:31'},
   {nar:'Mandaram levar a túnica de várias cores ao pai, com este recado:', ref:'Gn 37:32'},
   {who:'Os irmãos', t:'“Temos achado esta túnica; conhece agora se esta será ou não a túnica de teu filho.” (ARC)', ref:'Gn 37:32'},
   {who:'Jacó', t:'É a túnica de meu filho! Uma besta-fera o comeu; certamente José foi despedaçado.', ref:'Gn 37:33'},
   {game:'lacuna', w:'besta-fera', ops:['leão', 'ladrão']},
   {explore:'Toque no ponto para ler o registro.'},
   {set:{ex:{jaco:'chora'}}, nar:'Jacó rasgou as suas roupas, vestiu pano de saco e chorou por seu filho durante muitos dias. Todos os seus filhos e filhas vieram consolá-lo, mas ele recusou ser consolado.', kid:'Jacó chorou muitos dias pelo filho e não quis ser consolado.', ref:'Gn 37:34-35'},
   {who:'Jacó', t:'Com choro hei de descer ao meu filho até à sepultura.', ref:'Gn 37:35'},
   {nar:'E o pai de José chorava por ele.', ref:'Gn 37:35'},
   {game:'quem', ref:'Gn 37:19-33', ops:['Rúben','Judá','Jacó','Os irmãos'], done:'Rúben quis devolver José ao pai, Judá propôs vendê-lo, e Jacó chorou o filho.', items:[
     {t:'Eis lá vem o sonhador-mor!', who:'Os irmãos', ref:'Gn 37:19'},
     {t:'Não derramem sangue. Lancem-no nesta cova.', who:'Rúben', ref:'Gn 37:22'},
     {t:'Vamos vendê-lo aos ismaelitas.', who:'Judá', ref:'Gn 37:27'},
     {t:'É a túnica de meu filho! Uma besta-fera o comeu.', who:'Jacó', ref:'Gn 37:33'}]}
 ]},
 {place:'Egito', ref:'Gn 37:36', bg:'egito', cue:'jose', hot:[{n:'potifar', x:270, y:290, label:'Potifar'},{n:'proposito', x:140, y:250, label:'Deus o enviou'},{n:'deus-com-ele', x:200, y:200, label:'Deus era com ele'}], beats:[
   {nar:'“E os midianitas venderam-no no Egito a Potifar, eunuco de Faraó, capitão da guarda.” (ARC)', ref:'Gn 37:36'},
   {explore:'Toque nos pontos para ler o registro e as notas de teologia.', minHot:3},
   {game:'versiculo', v:'Vós bem intentastes mal contra mim, porém Deus o tornou em bem', ref:'Gn 50:20'}
 ]},
 {place:'', ref:'', bg:'egito', cue:'tapete', beats:[{end:true}]}
 ],
 notes:{
  periodo:{tipo:'hist', t:'A época dos patriarcas', p:['Gênesis não dá datas de calendário, mas dá idades e gerações. Êxodo 12:40 diz que Israel peregrinou 430 anos no Egito, e 1 Reis 6:1 liga o Êxodo à construção do templo de Salomão, 480 anos depois.','Somando essas medidas do próprio texto, chega-se a José por volta dos séculos 19 a 17 antes de Cristo. A conta exata é debatida entre estudiosos.'], kid:'José viveu quase dois mil anos antes de Jesus.', src:'Êx 12:40-41; 1Rs 6:1; Gn 47:9. A data é estimativa a partir do texto.', estudo:false},
  hebrom:{tipo:'hist', t:'Hebrom, ou Manre', p:['Abraão armou as tendas nos carvalhais de Manre, junto a Hebrom, e ali edificou um altar (Gn 13:18). Ali comprou a cova de Macpela, onde foram sepultados Sara, Abraão, Isaque e Jacó (Gn 23:19; 25:9; 49:29-31).','Jacó morava nessa mesma região quando enviou José (Gn 35:27; 37:14).'], kid:'Hebrom é o lugar onde Abraão morou e onde a família foi enterrada.', src:'Gn 13:18; 23:19; 35:27; 37:14; 49:29-31.'},
  tunica:{tipo:'hist', t:'A túnica de José', p:['As traduções variam entre túnica de várias cores e túnica longa, de mangas compridas. Fora da história de José, a mesma expressão só aparece em 2 Samuel 13:18-19, como veste das filhas virgens do rei.','Era roupa de honra, e o texto liga a túnica ao amor maior de Israel por José (Gn 37:3-4).'], kid:'A túnica era uma roupa especial, sinal de que o pai amava José mais que os outros.', src:'Gn 37:3-4; 2Sm 13:18-19.'},
  siquem:{tipo:'hist', t:'Siquém', p:['Siquém fica entre os montes Ebal e Gerizim. Ali o Senhor apareceu a Abrão (Gn 12:6-7), e Jacó comprou um pedaço de campo (Gn 33:18-19).','Os ossos de José foram enterrados justamente nesse campo, séculos depois (Js 24:32).'], kid:'Siquém é o mesmo lugar onde Deus apareceu a Abrão.', src:'Gn 12:6-7; 33:18-19; Js 24:32.'},
  dota:{tipo:'hist', t:'Dotã', p:['Dotã ficava ao norte de Siquém, junto à rota das caravanas; por isso a caravana que ia de Gileade ao Egito passou ali (Gn 37:25). Séculos depois, o profeta Eliseu morou em Dotã (2Rs 6:13).'], kid:'Dotã ficava perto do caminho das caravanas de mercadores.', src:'Gn 37:17,25; 2Rs 6:13.'},
  cisterna:{tipo:'hist', t:'A cova', p:['A cova é uma cisterna, um buraco cavado na rocha para guardar água da chuva. O texto diz que estava vazia, sem água (Gn 37:24). Vazia, servia de prisão.','O profeta Jeremias também foi lançado numa cova sem água, só com lama (Jr 38:6).'], kid:'A cova era um buraco na rocha para guardar água. Estava vazia, e virou uma prisão.', src:'Gn 37:24; Jr 38:6.'},
  caravana:{tipo:'hist', t:'A carga da caravana', p:['Os camelos levavam especiarias, bálsamo e mirra para o Egito (Gn 37:25). O bálsamo de Gileade era conhecido como remédio (Jr 8:22). Anos depois, Jacó manda os mesmos produtos de presente a José no Egito, sem saber quem ele era (Gn 43:11).'], kid:'Os camelos levavam perfumes e remédios para vender no Egito.', src:'Gn 37:25; 43:11; Jr 8:22.'},
  ismaelitas:{tipo:'hist', t:'Ismaelitas e midianitas', p:['O texto chama os mercadores de ismaelitas (Gn 37:25,27,28; 39:1) e de midianitas (Gn 37:28,36). Em Juízes 8:24, os midianitas também são chamados de ismaelitas: os dois nomes podiam se referir ao mesmo grupo.','Ismael e Midiã eram ambos filhos de Abraão (Gn 16:15; 25:2).'], kid:'A Bíblia chama os mercadores de dois nomes: ismaelitas e midianitas.', src:'Gn 16:15; 25:2; 37:25-36; 39:1; Jz 8:24.'},
  siclos:{tipo:'hist', t:'Vinte moedas de prata', p:['As moedas são siclos de prata, um peso de metal. Na Lei, o valor fixado para um rapaz entre cinco e vinte anos era de vinte siclos de prata (Lv 27:5). José tinha dezessete anos (Gn 37:2).'], kid:'José foi vendido por vinte moedas de prata, o valor de um rapaz na Lei de Moisés.', src:'Gn 37:2,28; Lv 27:5.'},
  vendeu:{tipo:'hist', t:'Quem vendeu José?', p:['Gênesis 37:28 diz que José foi tirado da cova e vendido quando os midianitas passaram. Mais tarde, o próprio José diz aos irmãos que eles o venderam para o Egito (Gn 45:4).'], kid:'Anos depois, José disse aos irmãos: vocês me venderam (Gn 45:4).', src:'Gn 37:28; 45:4.'},
  cabrito:{tipo:'hist', t:'O cabrito e a roupa', p:['Anos antes, Jacó tinha enganado o próprio pai, Isaque, usando cabritos e as roupas de seu irmão Esaú (Gn 27:9,15-16). Agora, Jacó é enganado pelos filhos com o sangue de um cabrito e a roupa de José (Gn 37:31-33).'], kid:'Jacó tinha enganado o pai com roupas e um cabrito. Agora foi enganado do mesmo jeito.', src:'Gn 27:9,15-16; 37:31-33.'},
  potifar:{tipo:'hist', t:'Potifar', p:['O texto o chama de eunuco de Faraó, capitão da guarda (Gn 37:36). A palavra hebraica também era usada para oficiais da corte, e o próprio texto mostra que Potifar era casado (Gn 39:1,7). A história de José na casa dele continua em Gênesis 39.'], kid:'Potifar era um chefe importante da guarda de Faraó.', src:'Gn 37:36; 39:1,7.'},
  proposito:{tipo:'teo', t:'O mal que Deus tornou em bem', p:['Anos depois, o próprio José explica aos irmãos o que aconteceu naquele dia: foi Deus quem o enviou adiante deles, para conservar vidas (Gn 45:5-8). E diz ainda: vocês intentaram o mal, mas Deus o tornou em bem (Gn 50:20).','O pecado dos irmãos continua sendo pecado. Mas a Escritura mostra Deus governando até o mal dos homens para cumprir a promessa a Abraão: conservar em vida a família da qual viria a descendência prometida.'], kid:'Os irmãos fizeram o mal, mas Deus usou isso para salvar muita gente (Gn 50:20).', src:'Gn 45:5-8; 50:20; Sl 105:16-22.'},
  'deus-com-ele':{tipo:'teo', t:'Deus era com ele', p:['Estêvão resume a história: os patriarcas, movidos de inveja, venderam José para o Egito; mas Deus era com ele e o livrou de todas as suas tribulações (At 7:9-10).','Aquele que foi rejeitado pelos irmãos se tornou o meio de salvação deles. O próprio Estêvão conta isso como parte do padrão da história de Israel, que culmina em Cristo, rejeitado pelos seus (At 7:51-53).'], kid:'Os irmãos venderam José, mas Deus estava com ele o tempo todo (At 7:9).', src:'At 7:9-10,51-53; Gn 39:2,21.'}
 },
 endTitle:'José foi vendido ao Egito',
 endText:'Você percorreu os 36 versículos de Gênesis 37: dos sonhos em Hebrom até José ser vendido a Potifar, no Egito. A história continua: o que os irmãos fizeram por inveja, Deus usou para preservar a família da promessa.',
 events:[['Jacó faz uma túnica de várias cores para José','Gn 37:3'],['José conta seus sonhos aos irmãos e ao pai','Gn 37:5-10'],['Israel envia José a Siquém','Gn 37:13-14'],['Os irmãos lançam José numa cova vazia','Gn 37:24'],['José é vendido por vinte moedas de prata','Gn 37:28'],['Jacó reconhece a túnica e chora pelo filho','Gn 37:33-35']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Os patriarcas venderam José, mas Deus era com ele.','At 7:9-10'],['Vós intentastes o mal, mas Deus o tornou em bem.','Gn 50:20']]},
 promessa:{t:'Deus envia José adiante para conservar em vida a família da promessa', ref:'Gn 45:5; 50:20'},
 versiculo:{v:'Vós bem intentastes mal contra mim, porém Deus o tornou em bem', ref:'Gn 50:20'},
 conversa:['O que fez os irmãos odiarem José? (Gn 37:4,8,11)','Quem tentou salvar José, e quem propôs vendê-lo? (Gn 37:21-27)','Como Deus usou o mal dos irmãos para o bem? (Gn 50:20)'],
 read:'Leiam Gênesis 37 inteiro e depois Gênesis 45:4-8. Perguntem: o que José entendeu, anos depois, sobre o que aconteceu naquele dia?'});
