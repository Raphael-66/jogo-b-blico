/* Era dos patriarcas — Abraão.
   Regras: texto bíblico seguindo a ARC de perto (só citações curtas, marcadas); fala só quando o texto
   nomeia quem fala; registros históricos e teologia ficam à parte, com fonte. */
window.CAPS = window.CAPS || [];
const _EP = {era:'patriarcas', eraName:'Os patriarcas'};

/* ============ 1. Ur e Harã ============ */
CAPS.push({..._EP, id:'ur', num:1, title:'Ur dos Caldeus', ref:'Gn 11:27-32',
 scenes:[
  {place:'Ur dos Caldeus', ref:'Gn 11:27-28', bg:'ur', cue:'egito', flags:{familia:true}, hot:[
     {n:'ur', x:90, y:250, label:'Ur'}, {n:'idolos', x:200, y:300, label:'Outros deuses'}, {n:'deus-ur', x:320, y:230, label:'O Deus da glória', tipo:'teo'}],
   beats:[
    {nar:'Estas são as gerações de Tera: Tera gerou Abrão, Naor e Harã; e Harã gerou Ló.', ref:'Gn 11:27'},
    {nar:'Harã morreu antes de seu pai Tera, na terra em que nascera, em Ur dos caldeus.', ref:'Gn 11:28'},
    {explore:'Toque nos pontos para ler o que a Escritura e a história dizem sobre este lugar.', minHot:3},
    {nar:'Abrão e Naor tomaram mulheres: a mulher de Abrão se chamava Sarai, e a de Naor, Milca, filha de Harã.', ref:'Gn 11:29'},
    {nar:'Sarai era estéril, e não tinha filho.', ref:'Gn 11:30'},
    {game:'arvore', ref:'Gn 11:27-29', done:'Esta é a família de Tera, como o texto a apresenta.', edges:[['tera','abrao'],['tera','naor'],['tera','hara'],['hara','lo'],['hara','milca']], nodes:[
      {id:'tera', x:200, y:130, ans:'Tera', fixed:true},
      {id:'abrao', x:100, y:210, ans:'Abrão', q:'Tera gerou três filhos. Qual deles o texto nomeia primeiro?', ref:'Gn 11:27', ops:['Abrão','Isaque','Ló'], tip:'É o homem que Deus vai chamar.'},
      {id:'naor', x:200, y:210, ans:'Naor', q:'Qual é o segundo filho de Tera?', ref:'Gn 11:27', ops:['Labão','Naor','Ismael'], tip:'O nome dele volta no casamento de Isaque (Gn 24:10).'},
      {id:'hara', x:300, y:210, ans:'Harã', q:'E o terceiro filho, que morreu ainda em Ur?', ref:'Gn 11:27-28', ops:['Eliézer','Esaú','Harã'], tip:'Tem o mesmo som do nome da cidade onde Tera vai morar.'},
      {id:'lo', x:195, y:300, ans:'Ló', q:'Harã gerou um filho que acompanhará Abrão. Quem?', ref:'Gn 11:27', ops:['Ló','Naor','Jacó'], tip:'Ele vai escolher a campina do Jordão.'},
      {id:'milca', x:300, y:300, ans:'Milca', q:'Naor se casou com uma filha de Harã. Como ela se chamava?', ref:'Gn 11:29', ops:['Rebeca','Milca','Sarai'], tip:'Sarai é a mulher de Abrão.'}]},
    {game:'texto', q:'O que o texto diz sobre Sarai?', ops:['Era estéril e não tinha filho','Tinha um filho pequeno em Ur','Era filha de Naor','Não quis sair de Ur'], ref:'Gn 11:30', tip:'O versículo é curto: fala de filhos.'}
   ]},
  {place:'A estrada para Harã', ref:'Gn 11:31', bg:'estrada', cue:'campo', hot:[], beats:[
    {nar:'Tera tomou a Abrão, seu filho, e a Ló, filho de Harã, seu neto, e a Sarai, sua nora, mulher de Abrão, e saiu com eles de Ur dos caldeus, para ir à terra de Canaã.', kid:'Tera saiu de Ur com Abrão, Sarai e Ló, para ir à terra de Canaã.', ref:'Gn 11:31'},
    {game:'map', map:'crescente', at:'ur', to:'hara', route:['ur'], note:'hara',
     prompt:'Siga a família de Tera: onde eles chegaram e ficaram, em vez de seguir até Canaã?', tip:'Fica ao norte, no alto do rio Balique, bem longe de Canaã.',
     ok:'Chegaram até Harã e habitaram ali.', wrong:'Não era esse o lugar: o texto diz que chegaram a Harã.', ref:'Gn 11:31'}
  ]},
  {place:'Harã', ref:'Gn 11:32', bg:'hara', cue:'campo', flags:{tera:true}, hot:[{n:'cronologia', x:200, y:300, label:'Idades'}], beats:[
    {nar:'Os dias de Tera foram duzentos e cinco anos; e morreu Tera em Harã.', ref:'Gn 11:32'},
    {explore:'Toque no ponto para ler uma pergunta de estudo sobre as idades.', minHot:0},
    {game:'versiculo', v:'O Deus da glória apareceu a nosso pai Abraão, estando na Mesopotâmia', ref:'At 7:2'}
  ]},
  {place:'', ref:'', bg:'hara', cue:'tapete', hot:[], beats:[{end:true}]}
 ],
 notes:{
  ur:{tipo:'hist', t:'Ur dos Caldeus', p:['Ur foi uma das cidades-estados mais ricas já desenterradas no vale da Mesopotâmia. Segundo o comentário Beacon, o deus-lua era adorado ali, e um dos reis mais famosos da cidade foi Ur-Namu.','A cidade foi destruída em cerca de 2100 a.C., e logo depois houve grande migração para o oeste. A Escritura registra apenas que a família de Tera nasceu ali (Gn 11:28).'], kid:'Ur era uma cidade rica perto de grandes rios. O povo de lá adorava um deus falso, o deus-lua.', src:'Comentário Bíblico Beacon, Pentateuco, Abraão (nota sobre Gn 11:28); Gn 11:28.'},
  idolos:{tipo:'hist', t:'Outros deuses', p:['Josué 24:2 diz que Tera e seus filhos, do outro lado do rio, serviam a outros deuses. Abrão não saiu de uma família que já conhecia o Senhor: o chamado vem a um adorador de ídolos.'], kid:'A família de Abrão adorava outros deuses. Mesmo assim, Deus chamou Abrão (Js 24:2).', src:'Js 24:2; Beacon, nota sobre Gn 11:28.'},
  'deus-ur':{tipo:'teo', t:'O Deus da glória apareceu primeiro', p:['Estêvão diz que o Deus da glória apareceu a Abraão, nosso pai, quando estava na Mesopotâmia, antes de habitar em Harã, e lhe mandou sair da terra e da parentela (At 7:2-3). Então o chamado começa em Ur; Gênesis 12 o repete a Abrão, já em Harã.','Em Gênesis 15:7 o próprio Senhor se apresenta como quem o tirou de Ur dos caldeus. A iniciativa é de Deus, não de Abrão. Esse é o primeiro traço da graça nesta história, o mesmo que Paulo ensina: Deus chama quem não o procurava (Rm 4:3-5).'], kid:'Abrão não procurou a Deus primeiro. Foi Deus quem apareceu a ele e o chamou (At 7:2).', src:'At 7:2-4; Gn 15:7; Js 24:2; Ne 9:7; Rm 4:3-5; Ef 1:4.'},
  hara:{tipo:'hist', t:'Harã', p:['Harã ficava no norte da Mesopotâmia, na rota entre o rio Eufrates e o Mediterrâneo. Tera parou ali, no caminho para Canaã, e ali morreu (Gn 11:31-32).','O texto não explica por que Tera parou. Diz só que partiram para ir à terra de Canaã e que habitaram em Harã.'], kid:'Harã ficava no caminho para Canaã. Tera parou ali e não foi adiante.', src:'Gn 11:31-32; mapa do Crescente Fértil (arte do jogo, posições aproximadas).'},
  cronologia:{tipo:'hist', estudo:true, t:'Uma pergunta de estudo: as idades', p:['Gn 11:26 diz que Tera viveu 70 anos e gerou Abrão, Naor e Harã. Gn 12:4 diz que Abrão tinha 75 anos ao sair de Harã. Somando, Tera teria 145 anos quando Abrão saiu, mas Gn 11:32 dá 205 anos a Tera ao morrer.','Estêvão diz que Abrão passou a Canaã depois da morte do pai (At 7:4). Leitores veem aqui que 70 anos é a idade em que Tera começou a gerar filhos, e que Abrão, nomeado primeiro por ser o mais importante, não necessariamente nasceu primeiro. Anote como pergunta para a sua revisão nos comentários da biblioteca.'], src:'Gn 11:26,32; 12:4; At 7:4. Esta nota é pergunta de estudo, não afirmação do texto.'}
 },
 endTitle:'Chamado em meio aos ídolos',
 endText:'Você viu de onde Abrão veio: Ur dos caldeus, uma família que servia a outros deuses, uma mulher estéril e um pai que parou em Harã. O texto não diz uma só virtude de Abrão. O que ele conta é que Deus tomou a iniciativa.',
 events:[['Tera gera Abrão, Naor e Harã','Gn 11:27'],['Harã morre em Ur dos caldeus','Gn 11:28'],['Abrão toma Sarai, estéril','Gn 11:29,30'],['Tera sai de Ur com Abrão, Ló e Sarai','Gn 11:31'],['Chegam a Harã e ali habitam','Gn 11:31'],['Tera morre em Harã','Gn 11:32']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O Deus da glória apareceu a Abraão ainda na Mesopotâmia.','At 7:2'],['Abraão, o pai dos que creem, foi justificado pela fé, não pelas obras.','Rm 4:1-5']]},
 promessa:{t:'Antes de Abrão: a semente da mulher ferirá a cabeça da serpente', ref:'Gn 3:15'},
 versiculo:{v:'O Deus da glória apareceu a nosso pai Abraão, estando na Mesopotâmia', ref:'At 7:2'},
 conversa:['Que deuses a família de Tera servia antes do chamado? (Js 24:2)','Quem tomou a iniciativa: Abrão ou Deus? (At 7:2)','Por que a esterilidade de Sarai importa para a promessa de Gn 3:15?'],
 read:'Leiam em família Gênesis 11:27-32 e Atos 7:2-4. Depois conversem: o que o texto diz de Abrão antes do chamado?'});

/* ============ 2. O chamado ============ */
CAPS.push({..._EP, id:'chamado', num:2, title:'O chamado de Abrão', ref:'Gn 12:1-9',
 scenes:[
  {place:'Harã', ref:'Gn 12:1-3', bg:'hara', cue:'abraao', flags:{gloria:true}, hot:[
     {n:'tres-promessas', x:200, y:260, label:'Três promessas'}, {n:'bencao-nacoes', x:320, y:300, label:'Todas as famílias', tipo:'teo'}], beats:[
    {who:'O Senhor', t:'Sai da tua terra, da tua parentela e da casa de teu pai, para a terra que eu te mostrarei.', ref:'Gn 12:1'},
    {who:'O Senhor', t:'Farei de ti uma grande nação, te abençoarei, engrandecerei o teu nome, e tu serás uma bênção.', ref:'Gn 12:2'},
    {who:'O Senhor', t:'Abençoarei os que te abençoarem e amaldiçoarei os que te amaldiçoarem; e em ti serão benditas todas as famílias da terra (ARC).', kid:'Deus disse: por meio de você, todas as famílias da terra serão abençoadas.', ref:'Gn 12:3'},
    {explore:'Toque nos pontos: o que Deus promete, e a quem?', minHot:2}
   ]},
  {place:'A saída de Harã', ref:'Gn 12:4-5', bg:'estrada', cue:'campo', flags:{familia:false, partida:true}, hot:[{n:'setentacinco', x:200, y:270, label:'Setenta e cinco anos'}], beats:[
    {nar:'Abrão partiu, como o Senhor lhe dissera, e Ló foi com ele. Abrão tinha setenta e cinco anos quando saiu de Harã.', kid:'Abrão partiu, como o Senhor mandou. Ló foi com ele. Abrão tinha 75 anos.', ref:'Gn 12:4'},
    {game:'texto', q:'Deus mandou sair. Como Abrão partiu?', ops:['Como o Senhor lhe dissera','Depois de receber a bênção de Tera','Quando a fome chegou a Harã','Porque Ló insistiu com ele'], ref:'Gn 12:4', tip:'O versículo liga a partida à palavra de Deus.'},
    {nar:'Levou Sarai, sua mulher, e Ló, filho de seu irmão, com todos os bens que haviam ajuntado e as almas que lhes acresceram em Harã; saíram para ir à terra de Canaã, e chegaram a ela.', kid:'Abrão levou Sarai, Ló e tudo o que tinham, e chegaram à terra de Canaã.', ref:'Gn 12:5'},
    {explore:'Toque no ponto para ler sobre a idade de Abrão.', minHot:1},
    {game:'map', map:'crescente', at:'hara', to:'siquem', route:['hara'], note:'siquem',
     prompt:'Abrão chegou a Canaã e passou pela terra até um lugar. Onde ele parou primeiro?', tip:'É o lugar do carvalho de Moré, no centro da terra, entre dois montes.',
     ok:'Abrão passou pela terra até o lugar de Siquém, até o carvalho de Moré.', wrong:'Esse não foi o primeiro lugar: o texto cita Siquém.', ref:'Gn 12:6'}
  ]},
  {place:'Siquém', ref:'Gn 12:6-7', bg:'siquem', cue:'dota', flags:{cananeus:true}, hot:[{n:'cananeus', x:310, y:240, label:'Os cananeus'}, {n:'semente', x:130, y:300, label:'A tua semente', tipo:'teo'}], beats:[
    {nar:'Os cananeus estavam então na terra.', ref:'Gn 12:6'},
    {set:{gloria:true}, nar:'O Senhor apareceu a Abrão.', ref:'Gn 12:7'},
    {who:'O Senhor', t:'À tua semente darei esta terra.', ref:'Gn 12:7'},
    {set:{altar:true}, nar:'Abrão edificou ali um altar ao Senhor, que lhe aparecera.', ref:'Gn 12:7'},
    {explore:'Toque nos pontos: quem já estava na terra, e o que Deus promete a quem.', minHot:2},
    {game:'altar', prompt:'Abrão edificou ali um altar ao Senhor. Toque nas pedras para levantá-lo.', done:'O altar está de pé. Foi o primeiro registrado em Canaã.', ref:'Gn 12:7'}
  ]},
  {place:'Entre Betel e Ai', ref:'Gn 12:8-9', bg:'betel', cue:'campo', flags:{altar:true}, hot:[{n:'betel-ai', x:200, y:260, label:'Betel e Ai'}], beats:[
    {nar:'Dali passou a um monte do lado oriental de Betel e armou a sua tenda, tendo Betel ao ocidente e Ai ao oriente. Ali edificou um altar ao Senhor e invocou o nome do Senhor.', kid:'Perto de Betel, Abrão armou a sua tenda, fez um altar e orou ao Senhor.', ref:'Gn 12:8'},
    {nar:'Depois Abrão seguiu caminhando, sempre para o sul.', ref:'Gn 12:9'},
    {explore:'Toque no ponto para ler sobre Betel e Ai.', minHot:1},
    {game:'classificar', prompt:'O que o Senhor prometeu aqui: uma descendência, uma bênção ou uma terra?', cats:['Descendência','Bênção','Terra'], ref:'Gn 12:1-7', done:'Três promessas: descendência, bênção e terra. Elas seguem por toda a Bíblia.', items:[
      {t:'Farei de ti uma grande nação', c:'Descendência', ref:'Gn 12:2', tip:'Uma nação vem de filhos e netos.'},
      {t:'Te abençoarei e engrandecerei o teu nome', c:'Bênção', ref:'Gn 12:2', tip:'Fala de abençoar.'},
      {t:'Em ti serão benditas todas as famílias da terra', c:'Bênção', ref:'Gn 12:3', tip:'Fala de bênção para outros povos.'},
      {t:'Para a terra que eu te mostrarei', c:'Terra', ref:'Gn 12:1', tip:'Fala de um lugar.'},
      {t:'À tua semente darei esta terra', c:'Terra', ref:'Gn 12:7', tip:'O que será dado é um lugar.'}]},
    {game:'versiculo', v:'em ti serão benditas todas as famílias da terra', ref:'Gn 12:3'}
  ]},
  {place:'', ref:'', bg:'betel', cue:'tapete', hot:[], beats:[{end:true}]}
 ],
 notes:{
  'tres-promessas':{tipo:'hist', t:'Ordem e promessa', p:['O texto junta uma ordem (sair) e promessas: uma grande nação, bênção, um nome engrandecido, e Abrão como canal de bênção. O Beacon observa que a influência de Abrão seria mundial, e que o destino das pessoas dependeria de como o tratassem (Gn 12:3).','A estrutura da passagem: ordem e promessa (1-3), obediência (4-6) e aparição de Deus com promessa, seguida de adoração (7-9).'], kid:'Deus mandou Abrão sair e prometeu três coisas: muitos filhos, uma terra e bênção para o mundo.', src:'Beacon, Pentateuco, Abraão (Gn 12:1-9); Gn 12:1-3.'},
  'bencao-nacoes':{tipo:'teo', t:'Todas as famílias da terra', p:['Gálatas 3:8 diz que a Escritura, prevendo que Deus justificaria os gentios pela fé, anunciou primeiro a Abraão o evangelho: Em ti serão benditas todas as nações. A promessa de Gn 12:3 já era evangelho.','Gálatas 3:16 explica que as promessas foram feitas a Abraão e à sua semente, e que a semente, no singular, é Cristo. Essa é a linha da aliança da graça: o que Deus promete a Abrão chega a todas as famílias por meio de Cristo.'], kid:'Essa promessa já era a boa notícia de Jesus: por meio dele, gente de todos os povos é abençoada (Gl 3:8).', src:'Gl 3:8,14,16,29; Gn 12:3.'},
  setentacinco:{tipo:'hist', t:'Setenta e cinco anos', p:['Abrão tinha 75 anos ao sair de Harã (Gn 12:4). Hb 11:8 diz que ele saiu sem saber para onde ia, e que obedeceu pela fé.','Ele não foi sozinho: levou Sarai, Ló e um grupo grande de servos (Gn 12:5). O Beacon fala de uma casa numerosa, não de um viajante solitário.'], kid:'Abrão tinha 75 anos e saiu sem saber para onde ia, confiando em Deus (Hb 11:8).', src:'Gn 12:4-5; Hb 11:8; Beacon (Gn 12:4-5).'},
  siquem:{tipo:'hist', t:'Siquém', p:['Siquém ficava entre os montes Ebal, ao norte, e Gerizim, ao sul, e por ali passavam duas rotas comerciais, uma de leste a oeste e outra de norte a sul. O carvalho de Moré é a tradução correta, segundo o Beacon. Hoje uma cidade próxima chama-se Nablus.','Mais tarde Jacó comprou terra ali (Gn 33:18-19) e Josué reuniu o povo no mesmo lugar (Js 24:1).'], kid:'Siquém ficava entre dois montes, onde passavam caminhos importantes.', src:'Beacon (Gn 12:6); Gn 33:18-19; Js 24:1.'},
  cananeus:{tipo:'hist', t:'Os cananeus já estavam ali', p:['Quando Abrão chegou à terra prometida, outros já a habitavam. O Beacon nota que parecia que a promessa tinha sido anulada por esse fato; por isso o Senhor aparece e reforça: à tua semente darei esta terra (Gn 12:7).'], kid:'Quando Abrão chegou, outros povos já moravam na terra. Mas Deus disse: esta terra será dos seus filhos.', src:'Gn 12:6-7; Beacon.'},
  semente:{tipo:'teo', t:'À tua semente', p:['A promessa da terra é feita à semente de Abrão, não a ele. Abrão vive na terra como peregrino (Hb 11:9-10), e espera a cidade que tem fundamentos, cujo arquiteto e construtor é Deus.','O Novo Testamento diz que a semente é Cristo (Gl 3:16). Por isso a terra aponta além de Canaã, para a herança que Cristo dá aos que são dele.'], kid:'Abrão morou na terra como um viajante. Ele esperava algo ainda maior que Deus daria (Hb 11:9-10).', src:'Gn 12:7; Hb 11:9-10,13-16; Gl 3:16.'},
  'betel-ai':{tipo:'hist', t:'Betel e Ai', p:['Betel quer dizer casa de Deus. O nome Ai quer dizer as ruínas. Segundo o Beacon, trabalhos arqueológicos mostraram que o lugar já estava abandonado havia pelo menos 500 anos quando Abrão chegou.','Neste monte Abrão levanta seu segundo altar. Ele invoca o nome do Senhor: a adoração marca cada parada da sua viagem (Gn 12:7,8).'], kid:'Betel quer dizer casa de Deus. Ali Abrão fez outro altar e orou.', src:'Gn 12:8; Beacon (Gn 12:8).'}
 },
 endTitle:'Sair sem saber',
 endText:'Deus falou, e Abrão obedeceu, com setenta e cinco anos, rumo a uma terra que não conhecia. Cada parada tem um altar. A promessa já é maior que Canaã: alcança todas as famílias da terra.',
 events:[['Deus manda Abrão sair e promete bênção','Gn 12:1-3'],['Abrão parte de Harã, com 75 anos','Gn 12:4'],['Abrão chega a Siquém, ao carvalho de Moré','Gn 12:6'],['O Senhor promete a terra à sua semente','Gn 12:7'],['Abrão edifica o altar em Siquém','Gn 12:7'],['Abrão arma a tenda entre Betel e Ai e levanta outro altar','Gn 12:8'],['Abrão segue para o sul','Gn 12:9']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Pela fé Abraão obedeceu e saiu sem saber para onde ia.','Hb 11:8'],['O evangelho foi anunciado primeiro a Abraão: em ti serão benditas todas as nações.','Gl 3:8'],['As promessas foram feitas a Abraão e à sua semente, que é Cristo.','Gl 3:16']]},
 promessa:{t:'Em ti serão benditas todas as famílias da terra', ref:'Gn 12:3'},
 versiculo:{v:'em ti serão benditas todas as famílias da terra', ref:'Gn 12:3'},
 conversa:['O que Abrão deixou para trás quando saiu? (Gn 12:1)','O que ele fazia em cada lugar onde parava? (Gn 12:7-8)','Por que Paulo diz que Gn 12:3 já era evangelho? (Gl 3:8)'],
 read:'Leiam Gênesis 12:1-9 e Gálatas 3:6-9. Perguntem: por que Paulo chama a promessa a Abrão de evangelho?'});

/* ============ 3. Egito ============ */
CAPS.push({..._EP, id:'egito-abrao', num:3, title:'Abrão no Egito', ref:'Gn 12:10 – 13:4',
 scenes:[
  {place:'O Sul de Canaã', ref:'Gn 12:10', bg:'neguebe', cue:'campo', hot:[{n:'fome', x:200, y:270, label:'A fome'}], beats:[
    {nar:'Havia fome na terra, e Abrão desceu ao Egito para ali peregrinar, porque a fome era grande na terra.', ref:'Gn 12:10'},
    {explore:'Toque no ponto: o que o texto diz sobre a fome?', minHot:1}
  ]},
  {place:'Perto do Egito', ref:'Gn 12:11-13', bg:'nilo', cue:'egito', flags:{palacio:false, farao:false}, hot:[], beats:[
    {nar:'Quando estava para entrar no Egito, Abrão disse a Sarai, sua mulher, que ela era formosa à vista, e que os egípcios, ao vê-la, diriam: esta é a mulher dele, e o matariam, deixando-a viva.', kid:'Abrão teve medo: Sarai era muito bonita, e ele achou que os egípcios o matariam para ficar com ela.', ref:'Gn 12:11-12'},
    {who:'Abrão', t:'Peço-te que digas que és minha irmã, para que me vá bem por tua causa, e que a minha alma viva por amor de ti.', ref:'Gn 12:13'}
  ]},
  {place:'A casa de Faraó', ref:'Gn 12:14-16', bg:'nilo', cue:'egito', flags:{palacio:true, farao:false}, hot:[], beats:[
    {nar:'Quando Abrão entrou no Egito, os egípcios viram que a mulher era muito formosa. Os príncipes de Faraó a viram e a louvaram diante dele, e a mulher foi levada à casa de Faraó.', kid:'Os egípcios viram que Sarai era muito bonita, e ela foi levada para a casa de Faraó.', ref:'Gn 12:14-15'},
    {nar:'Ele fez bem a Abrão por causa dela: Abrão teve ovelhas, vacas, jumentos, servos, servas, jumentas e camelos.', ref:'Gn 12:16'}
  ]},
  {place:'A casa de Faraó', ref:'Gn 12:17-20', bg:'nilo', cue:'venda', flags:{palacio:true, farao:true}, hot:[{n:'pragas', x:300, y:210, label:'As pragas'}, {n:'irma', x:140, y:260, label:'Minha irmã?'}, {n:'preservou', x:210, y:310, label:'Quem guardou Sarai', tipo:'teo'}], beats:[
    {nar:'O Senhor feriu Faraó e a sua casa com grandes pragas, por causa de Sarai, mulher de Abrão.', ref:'Gn 12:17'},
    {who:'Faraó', t:'Que é isto que me fizeste? Por que não me disseste que era a tua mulher? Por que disseste: é minha irmã, e eu a tomei por mulher? Eis aqui a tua mulher; toma-a e vai-te.', kid:'Por que você me disse que ela era sua irmã? Ela é a sua mulher! Tome-a e vá embora.', ref:'Gn 12:18-19'},
    {nar:'E Faraó deu ordem a seus homens a respeito dele, e o acompanharam, a ele, a sua mulher e a tudo que tinha.', ref:'Gn 12:20'},
    {explore:'Toque nos pontos: o que aconteceu, e quem guardou Sarai?', minHot:3},
    {game:'texto', q:'Quem feriu Faraó e a sua casa com grandes pragas?', ops:['O Senhor','Abrão','Os príncipes de Faraó','Ló'], ref:'Gn 12:17', tip:'Não foi nenhum homem.'},
    {game:'quem', ref:'Gn 12:1-19', ops:['O Senhor','Abrão','Faraó','Sarai'], done:'Cada fala no seu dono. Repare: Sarai não tem nenhuma fala nesta história.', items:[
      {t:'Peço-te que digas que és minha irmã.', who:'Abrão', ref:'Gn 12:13'},
      {t:'Que é isto que me fizeste? Por que não me disseste que era a tua mulher?', who:'Faraó', ref:'Gn 12:18'},
      {t:'Sai da tua terra, da tua parentela e da casa de teu pai.', who:'O Senhor', ref:'Gn 12:1'}]}
  ]},
  {place:'De volta ao altar', ref:'Gn 13:1-4', bg:'betel', cue:'campo', flags:{altar:true}, hot:[], beats:[
    {nar:'Abrão subiu do Egito para o Sul, ele, sua mulher, tudo que tinha, e Ló com ele. Abrão era muito rico em gado, em prata e em ouro.', kid:'Abrão saiu do Egito com Sarai, Ló e tudo o que tinha. Ele era muito rico.', ref:'Gn 13:1-2'},
    {nar:'Voltou por suas jornadas, desde o Sul até Betel, ao lugar onde antes estivera a sua tenda, entre Betel e Ai, ao lugar do altar que antes fizera. E ali Abrão invocou o nome do Senhor.', kid:'Abrão voltou ao altar perto de Betel e ali orou de novo ao Senhor.', ref:'Gn 13:3-4'},
    {game:'map', map:'canaa', at:'neguebe', to:'betel', route:['neguebe'], note:'volta',
     prompt:'Abrão voltou por suas jornadas do Sul, até o lugar do altar. Para onde ele subiu?', tip:'Fica ao norte de Jerusalém, entre dois lugares: um deles é Ai.',
     ok:'Abrão voltou a Betel, ao lugar do altar, e ali invocou o nome do Senhor.', wrong:'Não é lá: o texto diz que ele voltou ao lugar do altar entre Betel e Ai.', ref:'Gn 13:3-4'},
    {game:'versiculo', v:'Creu Abraão em Deus, e isso lhe foi imputado como justiça', ref:'Rm 4:3'}
  ]},
  {place:'', ref:'', bg:'betel', cue:'tapete', hot:[], beats:[{end:true}]}
 ],
 notes:{
  fome:{tipo:'hist', t:'Fome e Egito', p:['O delta do Nilo, bem irrigado, atraía quem sofria com seca em Canaã. Segundo o Beacon, a fome levou Abrão e sua gente em busca de alimento para o gado e para as famílias que o serviam (Gn 12:10).','Mais tarde a fome levará também a família de Jacó ao Egito (Gn 42:1-2; 46:1-4).'], kid:'Faltou comida em Canaã, e o Egito tinha o rio Nilo e comida.', src:'Gn 12:10; Beacon (Gn 12:10); Gn 42:1-2.'},
  irma:{tipo:'hist', t:'Irmã e esposa', p:['Mais adiante o texto explica que Sarai era realmente meia-irmã de Abrão: filha do pai dele, não da mãe (Gn 20:12). O Beacon lembra que, nos costumes da região, a mulher podia ser irmã e esposa ao mesmo tempo.','Isso não desculpa o plano. O texto não elogia Abrão nesta cena; só relata o que ele pediu e o que aconteceu. A meia-verdade esconde que Sarai era sua esposa (Gn 12:18-19).'], kid:'Sarai era meia-irmã de Abrão, mas ele escondeu que ela era sua esposa. Foi uma meia-verdade.', src:'Gn 12:13; 20:12-13; Beacon (Gn 20).'},
  pragas:{tipo:'hist', t:'As grandes pragas', p:['O Senhor feriu Faraó e a sua casa por causa de Sarai (Gn 12:17). O texto não diz quais eram as pragas, nem como Faraó soube a causa; diz só que ele chamou Abrão e o mandou embora.','Salmo 105:14-15 lembra esse tipo de cena: o Senhor não consentiu que alguém oprimisse os seus, e repreendeu reis por amor deles.'], kid:'Deus castigou Faraó para proteger Sarai.', src:'Gn 12:17-20; Sl 105:14-15.'},
  preservou:{tipo:'teo', t:'A promessa não depende de Abrão', p:['Abrão tinha acabado de receber a promessa de que dele viria uma grande nação (Gn 12:2), e agora arrisca a mulher por medo. Quem guarda Sarai e a promessa é o Senhor: ele fere Faraó, e não Abrão.','A aliança é obra de Deus, que cumpre o que prometeu mesmo quando o homem tropeça. Paulo diz o mesmo de Abraão: ele creu em Deus, e isso lhe foi imputado como justiça (Rm 4:3). A justiça de Abrão vem de Deus, não do seu comportamento.','Muitos comentaristas também notam o paralelo com o Êxodo: pragas sobre Faraó (Gn 12:17; Êx 11:1), o povo mandado sair (Gn 12:19-20; Êx 12:31-32) e saída com riquezas (Gn 13:2; Êx 12:35-36). O paralelo é textual; o sentido (Israel é preservado por Deus no Egito) fica para você conferir na Escritura.'], kid:'Abrão errou por medo, mas Deus cuidou da promessa mesmo assim. A promessa depende de Deus.', src:'Gn 12:2,17-20; Rm 4:3; Êx 11:1; 12:31-36.'},
  volta:{tipo:'hist', t:'Voltar ao altar', p:['Abrão volta ao lugar do altar e invoca o nome do Senhor (Gn 13:4). O Beacon observa que a viagem ao Egito não foi bênção para ninguém: Abrão tinha sido chamado para ser uma bênção (Gn 12:2), e saiu humilhado.','Voltar ao altar é voltar ao que Deus tinha dado: o texto não detalha o arrependimento, só mostra o retorno e a adoração.'], kid:'Depois do erro, Abrão voltou ao altar e orou ao Senhor de novo.', src:'Gn 13:1-4; Beacon (Gn 12:10 – 13:4).'}
 },
 endTitle:'A fé que tropeça e o Deus que guarda',
 endText:'Na primeira prova, Abrão desceu ao Egito e mentiu para se proteger. Mas quem preservou Sarai foi o Senhor. O capítulo termina no mesmo lugar do altar, onde Abrão invoca de novo o nome do Senhor.',
 events:[['Fome em Canaã','Gn 12:10'],['Abrão pede a Sarai que diga que é sua irmã','Gn 12:11-13'],['Sarai é levada à casa de Faraó','Gn 12:14-15'],['O Senhor fere Faraó com grandes pragas','Gn 12:17'],['Faraó devolve Sarai e manda Abrão embora','Gn 12:18-20'],['Abrão volta ao altar entre Betel e Ai','Gn 13:3-4']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Abraão creu em Deus, e isso lhe foi imputado como justiça.','Rm 4:3'],['Os que são da fé são abençoados com o fiel Abraão.','Gl 3:9']]},
 promessa:{t:'O Senhor guarda Sarai, por meio de quem virá a descendência prometida', ref:'Gn 12:17'},
 versiculo:{v:'Creu Abraão em Deus, e isso lhe foi imputado como justiça', ref:'Rm 4:3'},
 conversa:['Do que Abrão teve medo ao chegar ao Egito? (Gn 12:12)','Quem protegeu Sarai, e como? (Gn 12:17)','Se a promessa dependesse do comportamento de Abrão, o que teria acontecido?'],
 read:'Leiam Gênesis 12:10 – 13:4. Perguntem: quem aparece protegendo Sarai? E o que Abrão faz depois, ao voltar?'});

/* ============ 4. Abrão e Ló ============ */
CAPS.push({..._EP, id:'lo', num:4, title:'Abrão e Ló', ref:'Gn 13:5-18',
 scenes:[
  {place:'Entre Betel e Ai', ref:'Gn 13:5-7', bg:'campina', cue:'campo', flags:{pastores:true}, hot:[{n:'riquezas', x:200, y:250, label:'Muitos rebanhos'}], beats:[
    {nar:'Ló, que ia com Abrão, também tinha ovelhas, vacas e tendas. A terra não os podia sustentar para habitarem juntos, porque os bens deles eram muitos.', kid:'Abrão e Ló tinham tantos animais que a terra não dava para os dois morarem juntos.', ref:'Gn 13:5-6'},
    {nar:'Houve contenda entre os pastores do gado de Abrão e os pastores do gado de Ló. Os cananeus e os ferezeus habitavam então na terra.', kid:'Os pastores de Abrão e os pastores de Ló começaram a brigar.', ref:'Gn 13:7'},
    {explore:'Toque no ponto para ler sobre os rebanhos e a terra.', minHot:1}
  ]},
  {place:'A conversa', ref:'Gn 13:8-9', bg:'campina', cue:'hebrom', flags:{pastores:false}, hot:[], beats:[
    {who:'Abrão', t:'Não haja contenda entre mim e ti, nem entre os meus pastores e os teus, porque somos irmãos. Não está toda a terra diante de ti? Peço-te que te apartes de mim: se fores para a esquerda, eu irei para a direita; se fores para a direita, eu irei para a esquerda.', kid:'Não vamos brigar, porque somos família. Escolha um lado da terra, e eu fico com o outro.', ref:'Gn 13:8-9'}
  ]},
  {place:'A campina do Jordão', ref:'Gn 13:10-13', bg:'campina', cue:'luto', flags:{pastores:false}, hot:[{n:'campina-jordao', x:300, y:260, label:'A campina'}, {n:'sodoma', x:120, y:300, label:'Sodoma'}], beats:[
    {nar:'Ló levantou os olhos e viu toda a campina do Jordão, que era toda bem regada, antes de o Senhor destruir Sodoma e Gomorra, como o jardim do Senhor, como a terra do Egito.', kid:'Ló olhou e viu a campina do Jordão, cheia de água, como um jardim.', ref:'Gn 13:10'},
    {nar:'Ló escolheu para si toda a campina do Jordão e partiu para o oriente; assim se apartaram um do outro.', ref:'Gn 13:11'},
    {nar:'Abrão habitou na terra de Canaã; Ló habitou nas cidades da campina e armou as suas tendas até Sodoma.', ref:'Gn 13:12'},
    {nar:'Mas os homens de Sodoma eram maus e grandes pecadores contra o Senhor.', ref:'Gn 13:13'},
    {explore:'Toque nos pontos: o que Ló viu, e o que o texto diz sobre Sodoma?', minHot:2},
    {game:'texto', q:'O que o texto diz dos homens de Sodoma?', ops:['Eram maus e grandes pecadores contra o Senhor','Eram pastores pacíficos','Eram parentes de Abrão','Eram mercadores do Egito'], ref:'Gn 13:13', tip:'O narrador avisa o leitor antes de Ló chegar lá.'},
    {game:'map', map:'canaa', at:'betel', to:'campina', route:['betel'], note:'campina',
     prompt:'Ló levantou os olhos e viu uma terra bem regada. Para onde ele partiu?', tip:'É a planície do rio Jordão, a leste, não os montes.',
     ok:'Ló escolheu toda a campina do Jordão e partiu para o oriente.', wrong:'Não era para lá: o texto diz que Ló escolheu a campina do Jordão.', ref:'Gn 13:11'}
  ]},
  {place:'Olhar para os quatro lados', ref:'Gn 13:14-17', bg:'campina', cue:'sonho', flags:{pastores:false, gloria:true, lo:false}, hot:[{n:'para-sempre', x:200, y:250, label:'Para sempre', tipo:'teo'}], beats:[
    {nar:'Depois que Ló se apartou dele, o Senhor disse a Abrão:', ref:'Gn 13:14'},
    {who:'O Senhor', t:'Levanta os teus olhos e olha, desde o lugar onde estás, para o norte, para o sul, para o oriente e para o ocidente.', kid:'Olhe para o norte, para o sul, para o leste e para o oeste.', ref:'Gn 13:14'},
    {game:'direcoes', prompt:'Olhe, como o Senhor mandou, para o norte, o sul, o oriente e o ocidente.', done:'Abrão olhou para os quatro lados.', ref:'Gn 13:14'},
    {who:'O Senhor', t:'Toda a terra que vês, a ti a darei, e à tua semente, para sempre. Farei a tua semente como o pó da terra. Levanta-te, percorre essa terra, no seu comprimento e na sua largura, porque a ti a darei.', kid:'Toda a terra que você vê eu darei a você e aos seus filhos, para sempre. Eles serão tantos como o pó da terra.', ref:'Gn 13:15-17'},
    {explore:'Toque no ponto: o que significa para sempre?', minHot:1},
    {game:'classificar', prompt:'Compare: isto foi o que Ló viu, ou o que o Senhor disse a Abrão?', cats:['O que Ló viu','O que o Senhor disse'], ref:'Gn 13:10-17', done:'Ló escolheu pelo que viu. Abrão recebeu o que o Senhor prometeu.', items:[
      {t:'Toda a campina do Jordão, toda bem regada', c:'O que Ló viu', ref:'Gn 13:10', tip:'Está no versículo em que Ló levanta os olhos.'},
      {t:'Como o jardim do Senhor, como a terra do Egito', c:'O que Ló viu', ref:'Gn 13:10', tip:'É uma comparação do narrador sobre o que Ló viu.'},
      {t:'Toda a terra que vês, a ti a darei', c:'O que o Senhor disse', ref:'Gn 13:15', tip:'É uma promessa.'},
      {t:'Farei a tua semente como o pó da terra', c:'O que o Senhor disse', ref:'Gn 13:16', tip:'Fala de descendência.'},
      {t:'Percorre essa terra no seu comprimento e na sua largura', c:'O que o Senhor disse', ref:'Gn 13:17', tip:'É uma ordem.'}]}
  ]},
  {place:'Manre, junto a Hebrom', ref:'Gn 13:18', bg:'manre', cue:'hebrom', flags:{altar:true, lo:false, sarai:false}, hot:[], beats:[
    {nar:'Então Abrão armou as suas tendas e foi habitar nos carvalhais de Manre, que ficam junto a Hebrom. Ali edificou um altar ao Senhor.', kid:'Abrão foi morar perto de Hebrom e ali fez um altar ao Senhor.', ref:'Gn 13:18'},
    {game:'map', map:'canaa', at:'betel', to:'hebrom', route:['betel'], note:'manre',
     prompt:'Abrão foi habitar nos carvalhais de Manre. Que cidade fica ali perto?', tip:'Fica ao sul de Jerusalém, nos montes de Judá.',
     ok:'Abrão habitou em Manre, junto a Hebrom.', wrong:'Não é essa a cidade: o texto diz que Manre fica junto a Hebrom.', ref:'Gn 13:18'},
    {game:'versiculo', v:'Porque toda esta terra que vês te hei de dar a ti e à tua semente, para sempre', ref:'Gn 13:15'}
  ]},
  {place:'', ref:'', bg:'manre', cue:'tapete', hot:[], beats:[{end:true}]}
 ],
 notes:{
  riquezas:{tipo:'hist', t:'Muitos rebanhos', p:['Os altiplanos de Canaã não tinham pasto e água suficientes durante todo o ano para dois grandes rebanhos, e os cananeus e ferezeus já ocupavam a terra (Gn 13:6-7). O Beacon descreve essa cena como uma das decisões cruciais no círculo da família de Abrão.'], kid:'Não havia pasto e água para tantos animais. Por isso os pastores brigavam.', src:'Gn 13:5-7; Beacon (Gn 13:5-18).'},
  'campina-jordao':{tipo:'hist', t:'A campina do Jordão', p:['O texto compara a campina do Jordão com o jardim do Senhor e com a terra do Egito (Gn 13:10): terra bem regada. Ló escolheu pelo que viu, e não por promessa.','O Beacon chama esta cena de a escolha que conduziu para baixo: Ló desce da região montanhosa para as cidades da campina e acaba armando tendas até Sodoma (Gn 13:12).'], kid:'Ló escolheu a terra mais bonita, que ele podia ver, e não pensou no que Deus queria.', src:'Gn 13:10-12; Beacon (Gn 13:5-18).'},
  sodoma:{tipo:'hist', t:'Os homens de Sodoma', p:['O narrador avisa o leitor: os homens de Sodoma eram maus e grandes pecadores contra o Senhor (Gn 13:13). Ló não sabia disso ao escolher; o leitor sabe.','O fim de Sodoma vem em Gênesis 18–19.'], kid:'A Bíblia avisa: as pessoas de Sodoma eram muito más.', src:'Gn 13:13; 18:20-21; 19:24-25.'},
  'para-sempre':{tipo:'teo', t:'Para sempre', p:['A promessa da terra vem agora com a expressão para sempre (Gn 13:15), e a semente será como o pó da terra (Gn 13:16). Abrão ainda não tem filhos, e Sarai é estéril (Gn 11:30), então a promessa só se cumpre se Deus a cumprir.','Gálatas 3:16 e Romanos 4:13 leem a mesma promessa: a promessa a Abraão e à sua semente tem Cristo por centro, e a herança é de todos os que creem. A herança da terra amplia-se para a herança do mundo (Rm 4:13).'], kid:'Abrão ainda não tinha filhos, mas Deus prometeu a terra para sempre. Só Deus podia cumprir isso.', src:'Gn 13:15-16; Rm 4:13; Gl 3:16,29.'},
  campina:{tipo:'hist', t:'A escolha de Ló', p:['Abrão deu a escolha a Ló, embora fosse o mais velho e o chamado fosse a ele. Ló levantou os olhos e viu o que lhe agradava.','Em Hebreus, quem confia nas promessas vive como peregrino (Hb 11:9-10). Ló escolheu o que podia ver; Abrão esperou o que Deus daria.'], kid:'Ló escolheu pelo que via. Abrão esperou o que Deus tinha prometido.', src:'Gn 13:8-11; Hb 11:9-10.'},
  manre:{tipo:'hist', t:'Manre e Hebrom', p:['Hebrom fica nos montes de Judá, ao sul de Jerusalém, e ali Abrão armou as suas tendas nos carvalhais de Manre. Ali edificou outro altar ao Senhor (Gn 13:18). Mais tarde Abraão será sepultado perto dali, na cova de Macpela (Gn 23).'], kid:'Abrão foi morar perto de Hebrom e ali fez mais um altar.', src:'Gn 13:18; 23:17-20; mapa do jogo (posição aproximada).'}
 },
 endTitle:'Quem escolhe pelo que vê',
 endText:'Ló escolheu a terra bem regada e acabou em Sodoma. Abrão deixou a escolha com Ló e depois recebeu do Senhor a promessa para sempre. A fé de Abrão olha para o que Deus prometeu, não só para o que se vê.',
 events:[['Contenda entre os pastores','Gn 13:7'],['Abrão dá a escolha a Ló','Gn 13:8-9'],['Ló escolhe a campina do Jordão','Gn 13:10-11'],['Ló arma as tendas até Sodoma','Gn 13:12'],['O Senhor manda Abrão olhar os quatro lados','Gn 13:14-15'],['Abrão habita em Manre, junto a Hebrom','Gn 13:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Abraão habitou na terra da promessa em tendas, esperando a cidade de fundamentos.','Hb 11:9-10'],['A promessa de ser herdeiro do mundo não foi feita pela lei, mas pela justiça da fé.','Rm 4:13']]},
 promessa:{t:'Toda a terra que vês, a ti e à tua semente, para sempre', ref:'Gn 13:15'},
 versiculo:{v:'Porque toda esta terra que vês te hei de dar a ti e à tua semente, para sempre', ref:'Gn 13:15'},
 conversa:['Por que Abrão deixou Ló escolher primeiro? (Gn 13:8-9)','O que Ló viu, e o que ele não sabia? (Gn 13:10,13)','O que Deus prometeu a Abrão depois que Ló se foi? (Gn 13:14-17)'],
 read:'Leiam Gênesis 13:5-18. Perguntem: o que cada um viu ao levantar os olhos, e o que o Senhor disse a Abrão depois?'});
