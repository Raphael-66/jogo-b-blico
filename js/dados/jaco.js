/* Era dos patriarcas — Jacó, a partir de Gênesis 28. Mesmas regras dos outros capítulos. */
window.CAPS = window.CAPS || [];

/* ============ 14. Betel ============ */
CAPS.push({era:'patriarcas', eraName:'Os patriarcas', id:'betel', num:14, title:'A escada em Betel', ref:'Gn 28',
 scenes:[
  {place:'Berseba', ref:'Gn 28:1-9', bg:'tendas', cue:'abraao', flags:{gente:[{id:'isaque', nm:'Isaque', k:'old', r:'laD'}, {id:'jaco', nm:'Jacó', r:'laE', b:false}]}, hot:[{n:'padan', x:290, y:250, label:'Padã-Arã'}, {n:'bencao-abraao', x:120, y:300, label:'A bênção de Abraão', tipo:'teo'}], beats:[
    {nar:'Isaque chamou Jacó, abençoou-o e ordenou-lhe:', ref:'Gn 28:1'},
    {who:'Isaque', t:'Não tomes mulher das filhas de Canaã. Levanta-te, vai a Padã-Arã, à casa de Betuel, pai de tua mãe, e toma de lá uma mulher das filhas de Labão. O Deus Todo-Poderoso te abençoe e te dê a bênção de Abraão, a ti e à tua descendência.', kid:'Vá a Padã-Arã e case com uma das filhas de Labão. Que Deus dê a você a bênção de Abraão.', ref:'Gn 28:1-4'},
    {nar:'Assim Isaque enviou Jacó, e ele foi a Padã-Arã, a Labão, irmão de Rebeca, mãe de Jacó e de Esaú.', ref:'Gn 28:5'},
    {explore:'Toque nos pontos para ler o registro e a nota.', minHot:2}
  ]},
  {place:'Um certo lugar, de noite', ref:'Gn 28:10-15', bg:'ceu', cue:'sonho', flags:{dormindo:true}, hot:[{n:'escada', x:120, y:250, label:'A escada', tipo:'teo'}, {n:'contigo', x:300, y:300, label:'Estou contigo', tipo:'teo'}], beats:[
    {nar:'Jacó partiu de Berseba e foi em direção a Harã. Chegou a um lugar e passou ali a noite, porque o sol já se tinha posto. Tomou uma das pedras do lugar, pôs por sua cabeceira e deitou-se.', kid:'No caminho para Harã, Jacó dormiu ao ar livre, com uma pedra como travesseiro.', ref:'Gn 28:10-11'},
    {set:{escada:true}, nar:'E sonhou: eis uma escada posta na terra, cujo topo tocava nos céus; e os anjos de Deus subiam e desciam por ela.', kid:'Jacó sonhou com uma escada que ia da terra até o céu, e os anjos de Deus subiam e desciam por ela.', ref:'Gn 28:12'},
    {game:'texto', q:'Quem subia e descia pela escada?', ops:['Os anjos de Deus','Abraão e Isaque','As estrelas do céu','Os pastores de Labão'], ref:'Gn 28:12', tip:'Jesus repete esta frase em João 1:51.'},
    {nar:'E eis que o Senhor estava em cima dela e disse:', ref:'Gn 28:13'},
    {who:'O Senhor', t:'Eu sou o Senhor, o Deus de Abraão, teu pai, e o Deus de Isaque. Esta terra em que estás deitado, a darei a ti e à tua descendência. A tua descendência será como o pó da terra, e em ti e na tua descendência serão benditas todas as famílias da terra.', kid:'Eu sou o Deus de Abraão e de Isaque. Vou dar esta terra a você e aos seus filhos, e por meio de vocês todas as famílias da terra serão abençoadas.', ref:'Gn 28:13-14'},
    {who:'O Senhor', t:'E eis que estou contigo, e te guardarei por onde quer que fores, e te farei voltar a esta terra; porque não te deixarei, até que te haja feito o que te tenho dito.', kid:'Eu estou com você e vou protegê-lo aonde você for. Não vou abandonar você.', ref:'Gn 28:15'},
    {explore:'Toque nos pontos para ler as notas.', minHot:2}
  ]},
  {place:'Betel, de manhã', ref:'Gn 28:16-22', bg:'betel', cue:'abraao', flags:{familia:false, altar:false, gente:[{id:'jaco', nm:'Jacó', r:'laE', b:false}]}, hot:[{n:'coluna', x:120, y:300, label:'A coluna'}, {n:'luz', x:290, y:250, label:'Luz'}], beats:[
    {nar:'Jacó acordou do seu sono e disse:', ref:'Gn 28:16'},
    {who:'Jacó', t:'Na verdade o Senhor está neste lugar, e eu não o sabia. Quão temível é este lugar! Este não é outro lugar senão a casa de Deus, e esta é a porta dos céus.', kid:'O Senhor está neste lugar, e eu não sabia! Aqui é a casa de Deus e a porta do céu.', ref:'Gn 28:16-17'},
    {nar:'Jacó levantou-se de madrugada, tomou a pedra que tinha posto por cabeceira, levantou-a como coluna e derramou azeite sobre ela. E chamou o nome daquele lugar Betel; antes, a cidade se chamava Luz.', kid:'Jacó levantou a pedra como um monumento, derramou azeite sobre ela e chamou o lugar de Betel, casa de Deus.', ref:'Gn 28:18-19'},
    {game:'map', map:'canaa', at:'neguebe', to:'betel', route:['neguebe'], note:'luz', prompt:'Jacó chamou o lugar de Betel. Onde fica?', tip:'É o mesmo lugar perto de onde Abrão fez um altar, ao lado de Ai.', ok:'Betel, casa de Deus, ao norte de Jerusalém.', wrong:'Não é ali: o lugar se chamou Betel.', ref:'Gn 28:19'},
    {nar:'Jacó fez um voto: se Deus fosse com ele, o guardasse no caminho, lhe desse pão para comer e vestes para vestir, e ele voltasse em paz à casa de seu pai, o Senhor seria o seu Deus, aquela pedra seria casa de Deus, e de tudo o que Deus lhe desse ele daria o dízimo.', kid:'Jacó prometeu: se Deus cuidar de mim e me trouxer de volta em paz, o Senhor será o meu Deus, e darei a Deus a décima parte de tudo.', ref:'Gn 28:20-22'},
    {game:'objetos', prompt:'O que Jacó pediu a Deus no seu voto? Marque só o que o texto cita.', ref:'Gn 28:20-21', done:'Que Deus fosse com ele e o guardasse, pão para comer, vestes para vestir e voltar em paz.', items:[{t:'Que Deus fosse com ele', ok:true},{t:'Pão para comer', ok:true},{t:'Vestes para vestir', ok:true},{t:'Voltar em paz à casa do pai', ok:true},{t:'Muitas riquezas', ok:false},{t:'Vencer Esaú', ok:false}]},
    {explore:'Toque nos pontos para ler os registros.', minHot:2},
    {game:'quem', ref:'Gn 28:1-17', ops:['Isaque','O Senhor','Jacó','Esaú'], done:'Isaque abençoa, o Senhor promete, e Jacó acorda maravilhado.', items:[
      {t:'O Deus Todo-Poderoso te abençoe e te dê a bênção de Abraão.', who:'Isaque', ref:'Gn 28:3-4'},
      {t:'Eis que estou contigo, e te guardarei por onde quer que fores.', who:'O Senhor', ref:'Gn 28:15'},
      {t:'Na verdade o Senhor está neste lugar, e eu não o sabia.', who:'Jacó', ref:'Gn 28:16'}]},
    {game:'versiculo', v:'E eis que estou contigo, e te guardarei por onde quer que fores', ref:'Gn 28:15'}
  ]},
  {place:'', ref:'', bg:'betel', cue:'tapete', flags:{familia:false, altar:false}, hot:[], beats:[{end:true}]}
 ],
 notes:{
  padan:{tipo:'hist', t:'Padã-Arã', p:['Padã-Arã é a região de Harã, na Mesopotâmia, onde morava a família de Naor e Betuel (Gn 25:20; 28:2). Jacó faz, sozinho e fugindo, o caminho que Abraão tinha feito no sentido contrário (Gn 12:4-5).'], kid:'Jacó foi para Harã, a terra de onde Abraão tinha saído muito tempo antes.', src:'Gn 12:4-5; 25:20; 28:2,10.'},
  'bencao-abraao':{tipo:'teo', t:'A bênção de Abraão', p:['Isaque passa a Jacó, agora de boa vontade, a bênção de Abraão: a descendência e a terra (Gn 28:3-4). Em Betel, o próprio Senhor confirma as mesmas promessas a Jacó, inclusive a bênção para todas as famílias da terra (Gn 28:13-14).','Paulo diz que a bênção de Abraão chega aos gentios em Cristo Jesus (Gl 3:14).'], kid:'A promessa de Deus a Abraão passou para Isaque e agora para Jacó, e chega a nós por meio de Jesus (Gl 3:14).', src:'Gn 12:3; 28:3-4,13-14; Gl 3:14.'},
  escada:{tipo:'teo', t:'A escada e o Filho do homem', p:['Jacó vê uma escada entre a terra e o céu, com os anjos de Deus subindo e descendo (Gn 28:12).','Jesus usa essa imagem sobre si mesmo: Vereis o céu aberto, e os anjos de Deus subindo e descendo sobre o Filho do homem (Jo 1:51). O caminho entre a terra e o céu que Jacó viu em sonho é o próprio Cristo.'], kid:'Jesus disse que ele mesmo é como essa escada: o caminho entre o céu e a terra (Jo 1:51).', src:'Gn 28:12; Jo 1:47-51; 14:6.'},
  contigo:{tipo:'teo', t:'Estou contigo', p:['Jacó sai de casa sozinho, depois de enganar o pai e o irmão. A primeira palavra de Deus a ele não é de cobrança, mas de promessa: estou contigo, te guardarei e não te deixarei (Gn 28:15).','A mesma promessa da presença de Deus aparece a Josué (Js 1:5), e Jesus a faz aos discípulos: estou convosco todos os dias (Mt 28:20; Hb 13:5).'], kid:'Deus prometeu a Jacó: eu estou com você. Jesus fez a mesma promessa a nós (Mt 28:20).', src:'Gn 28:15; Js 1:5; Mt 28:20; Hb 13:5.'},
  coluna:{tipo:'hist', t:'A pedra como coluna', p:['Jacó levanta a pedra como coluna e derrama azeite sobre ela, marcando o lugar onde Deus lhe apareceu (Gn 28:18). Ao voltar, anos depois, ele fará o mesmo em Betel (Gn 35:14-15).'], kid:'A pedra virou um monumento para lembrar o encontro com Deus.', src:'Gn 28:18-22; 35:14-15.'},
  luz:{tipo:'hist', t:'Luz, que virou Betel', p:['A cidade se chamava Luz, e Jacó deu ao lugar o nome de Betel, casa de Deus (Gn 28:19). Era perto dali que Abrão tinha armado a tenda e levantado um altar (Gn 12:8; 13:3-4).','Betel voltará muitas vezes na história de Israel (Gn 35:1-15; Jz 20:18; 1Rs 12:29).'], kid:'Betel quer dizer casa de Deus. Abraão já tinha orado ali perto.', src:'Gn 12:8; 28:19; 35:1-15.'}
 },
 endTitle:'A casa de Deus e a porta dos céus',
 endText:'Jacó saiu de casa fugindo e sozinho. Em Betel, Deus lhe apareceu em sonho, confirmou a ele as promessas de Abraão e prometeu: estou contigo. Jacó acordou dizendo que o Senhor estava naquele lugar.',
 events:[['Isaque abençoa Jacó e o envia a Padã-Arã','Gn 28:1-5'],['Jacó dorme com uma pedra por cabeceira','Gn 28:11'],['Jacó sonha com uma escada até o céu','Gn 28:12'],['O Senhor promete: estou contigo','Gn 28:13-15'],['Jacó levanta a pedra como coluna e chama o lugar de Betel','Gn 28:18-19'],['Jacó faz um voto ao Senhor','Gn 28:20-22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Vereis o céu aberto, e os anjos de Deus subindo e descendo sobre o Filho do homem.','Jo 1:51'],['Não te deixarei, nem te desampararei.','Hb 13:5']]},
 promessa:{t:'Em ti e na tua descendência serão benditas todas as famílias da terra', ref:'Gn 28:14'},
 versiculo:{v:'E eis que estou contigo, e te guardarei por onde quer que fores', ref:'Gn 28:15'},
 conversa:['Por que Jacó estava viajando sozinho? (Gn 27:41-45; 28:5)','O que Deus prometeu a Jacó no sonho? (Gn 28:13-15)','Jesus disse que é como a escada de Jacó. O que isso quer dizer? (Jo 1:51)'],
 read:'Leiam Gênesis 28:10-22 e João 1:47-51. Perguntem: o que significa Jesus ser o caminho entre o céu e a terra?'});
