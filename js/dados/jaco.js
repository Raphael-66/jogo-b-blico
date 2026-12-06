/* Era dos patriarcas — Jacó, a partir de Gênesis 28. Mesmas regras dos outros capítulos. */
window.CAPS = window.CAPS || [];

/* ============ 14. Betel ============ */
CAPS.push({era:'patriarcas', eraName:'Os patriarcas', id:'betel', num:14, title:'A escada em Betel', ref:'Gn 28',
 scenes:[
  {place:'Berseba', ref:'Gn 28:1-9', bg:'tendas', cue:'jaco', flags:{gente:[{id:'isaque', nm:'Isaque', k:'old', r:'laD'}, {id:'jaco', nm:'Jacó', r:'laE', b:false}]}, hot:[{n:'padan', x:290, y:250, label:'Padã-Arã'}, {n:'bencao-abraao', x:120, y:300, label:'A bênção de Abraão', tipo:'teo'}], beats:[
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
  {place:'Betel, de manhã', ref:'Gn 28:16-22', bg:'betel', cue:'jaco', flags:{familia:false, altar:false, gente:[{id:'jaco', nm:'Jacó', r:'laE', b:false}]}, hot:[{n:'coluna', x:120, y:300, label:'A coluna'}, {n:'luz', x:290, y:250, label:'Luz'}], beats:[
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

/* Pessoas da história de Jacó */
const J_JACO = {id:'jaco', nm:'Jacó', r:'laE'}, J_RAQ = {id:'raquel', nm:'Raquel', k:'woman', r:'laD'}, J_LIA = {id:'lia', nm:'Lia', k:'woman', r:'laB'},
      J_LABAO = {id:'labao', nm:'Labão', k:'old', r:'laC'}, J_ESAU = {id:'esau', nm:'Esaú', r:'laA'};

/* ============ 15. Labão ============ */
CAPS.push({era:'patriarcas', eraName:'Os patriarcas', id:'labao', num:15, title:'Jacó na casa de Labão', ref:'Gn 29–31',
 scenes:[
  {place:'O poço no campo', ref:'Gn 29:1-14', bg:'deserto', cue:'jaco', flags:{agar:false, gente:[J_JACO]}, hot:[{n:'pedra', x:290, y:300, label:'A pedra do poço'}], beats:[
    {nar:'Jacó seguiu o seu caminho e chegou à terra dos filhos do oriente. Viu no campo um poço, e junto dele três rebanhos de ovelhas; uma grande pedra estava sobre a boca do poço.', kid:'Jacó chegou a um poço no campo, tampado com uma pedra grande, onde os pastores davam água às ovelhas.', ref:'Gn 29:1-3'},
    {set:{gente:[J_JACO, J_RAQ]}, nar:'Enquanto falava com os pastores, chegou Raquel com as ovelhas de seu pai, porque ela era pastora.', ref:'Gn 29:9'},
    {nar:'Quando Jacó viu Raquel, filha de Labão, irmão de sua mãe, chegou-se, revolveu a pedra da boca do poço e deu de beber às ovelhas de Labão. E Jacó beijou Raquel, levantou a voz e chorou.', kid:'Jacó tirou a pedra do poço, deu água às ovelhas de Raquel, e chorou de alegria por encontrar a família.', ref:'Gn 29:10-11'},
    {set:{gente:[J_JACO, J_RAQ, J_LABAO]}, nar:'Quando Labão ouviu as novas de Jacó, filho de sua irmã, correu ao seu encontro, abraçou-o, beijou-o e o levou à sua casa.', kid:'Labão correu, abraçou Jacó e o levou para casa.', ref:'Gn 29:13'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Sete anos e mais sete', ref:'Gn 29:15-30', bg:'tendas', cue:'jaco', flags:{gente:[J_LABAO, J_JACO]}, hot:[{n:'sete-anos', x:120, y:300, label:'Sete anos'}, {n:'primogenita', x:290, y:250, label:'A mais velha'}], beats:[
    {nar:'Labão tinha duas filhas: a mais velha se chamava Lia, e a mais moça, Raquel. Lia tinha olhos tenros, e Raquel era formosa de semblante e de bela aparência.', kid:'Labão tinha duas filhas: Lia, a mais velha, e Raquel, a mais nova e muito bonita.', ref:'Gn 29:16-17'},
    {who:'Jacó', t:'Sete anos te servirei por Raquel, tua filha mais moça.', ref:'Gn 29:18'},
    {nar:'Assim serviu Jacó sete anos por Raquel, e lhe pareceram como poucos dias, pelo muito que a amava.', ref:'Gn 29:20'},
    {game:'texto', q:'Como os sete anos de trabalho pareceram a Jacó?', ops:['Como poucos dias, pelo muito que amava Raquel','Muito longos e pesados','Como uma prova de Labão','Como um castigo por enganar Esaú'], ref:'Gn 29:20', tip:'O versículo fala do amor de Jacó.'},
    {nar:'Mas, à noite, Labão tomou Lia, sua filha, e a trouxe a Jacó. E, pela manhã, eis que era Lia.', kid:'Na noite do casamento, Labão enganou Jacó e deu Lia em vez de Raquel.', ref:'Gn 29:23-25'},
    {who:'Jacó', t:'Que é isto que me fizeste? Não te servi por Raquel? Por que me enganaste?', ref:'Gn 29:25'},
    {who:'Labão', t:'Não se faz assim no nosso lugar, que a mais moça se dê antes da primogênita. Cumpre a semana desta, e te daremos também a outra, pelo serviço de outros sete anos.', kid:'Aqui não se casa a mais nova antes da mais velha. Trabalhe mais sete anos e terá Raquel também.', ref:'Gn 29:26-27'},
    {nar:'Jacó assim fez, e Labão lhe deu também Raquel por mulher. E Jacó amou mais a Raquel do que a Lia, e serviu a Labão outros sete anos.', kid:'Jacó casou também com Raquel e trabalhou mais sete anos.', ref:'Gn 29:28-30'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'Os filhos de Jacó', ref:'Gn 29:31 – 30:24', bg:'tendas', cue:'jaco', flags:{gente:[J_LIA, J_JACO, J_RAQ]}, hot:[{n:'lia-juda', x:120, y:250, label:'Lia e Judá', tipo:'teo'}, {n:'doze', x:290, y:300, label:'Os filhos'}], beats:[
    {nar:'Vendo o Senhor que Lia era desprezada, abriu a sua madre; Raquel, porém, era estéril.', ref:'Gn 29:31'},
    {nar:'Lia teve quatro filhos: Rúben, Simeão, Levi e Judá. Quando nasceu Judá, ela disse:', ref:'Gn 29:32-35'},
    {who:'Lia', t:'Esta vez louvarei ao Senhor.', ref:'Gn 29:35'},
    {nar:'Depois nasceram outros filhos, por meio de Bila, serva de Raquel, de Zilpa, serva de Lia, e da própria Lia. Por fim, Deus se lembrou de Raquel, ouviu-a e abriu a sua madre: ela teve um filho e chamou-lhe José.', kid:'Nasceram muitos filhos. Por fim, Deus ouviu Raquel, e ela teve um filho: José.', ref:'Gn 30:1-24'},
    {game:'classificar', prompt:'De qual mãe nasceu cada filho?', cats:['Lia','Raquel','Bila','Zilpa'], ref:'Gn 29:32 – 30:24', done:'Doze filhos de quatro mães: deles vêm as doze tribos de Israel.', items:[
      {t:'Rúben, o primogênito', c:'Lia', ref:'Gn 29:32', tip:'O primeiro filho veio de Lia.'},
      {t:'Judá', c:'Lia', ref:'Gn 29:35', tip:'Quando ele nasceu, a mãe louvou ao Senhor.'},
      {t:'Dã', c:'Bila', ref:'Gn 30:5-6', tip:'Nasceu da serva de Raquel.'},
      {t:'Gade', c:'Zilpa', ref:'Gn 30:10-11', tip:'Nasceu da serva de Lia.'},
      {t:'José', c:'Raquel', ref:'Gn 30:22-24', tip:'Deus se lembrou da mãe dele.'}]},
    {explore:'Toque nos pontos para ler a nota e o registro.', minHot:2}
  ]},
  {place:'A volta para Canaã', ref:'Gn 31', bg:'campoAberto', cue:'jaco', flags:{gente:[J_JACO, J_LABAO]}, hot:[{n:'idolos-labao', x:110, y:250, label:'Os ídolos'}, {n:'mispa', x:300, y:300, label:'Mispá'}, {n:'vinte-anos', x:200, y:210, label:'Deus foi comigo', tipo:'teo'}], beats:[
    {who:'O Senhor', t:'Torna à terra de teus pais e à tua parentela, e eu serei contigo.', ref:'Gn 31:3'},
    {nar:'Jacó levantou-se, pôs os filhos e as mulheres sobre os camelos e partiu para a terra de Canaã. Raquel furtou os ídolos do pai. Labão os perseguiu e os alcançou nos montes de Gileade.', kid:'Jacó partiu com a família para Canaã. Labão foi atrás deles.', ref:'Gn 31:17-23'},
    {nar:'Mas Deus veio a Labão em sonho de noite e lhe disse: Guarda-te, que não fales a Jacó nem bem nem mal.', ref:'Gn 31:24'},
    {who:'Jacó', t:'Vinte anos estive contigo. Se o Deus de meu pai, o Deus de Abraão e o Temor de Isaque, não fora comigo, certamente me despedirias agora vazio. Deus viu a minha aflição e o trabalho das minhas mãos.', kid:'Trabalhei vinte anos para você. Se Deus não estivesse comigo, você me mandaria embora sem nada.', ref:'Gn 31:41-42'},
    {nar:'Fizeram aliança e levantaram um montão de pedras como testemunho, e o chamaram também Mispá, porque Labão disse: Atente o Senhor entre mim e ti, quando nos apartarmos um do outro.', kid:'Jacó e Labão fizeram as pazes e levantaram um monte de pedras como lembrança do acordo.', ref:'Gn 31:44-49'},
    {nar:'De madrugada, Labão beijou os seus filhos e as suas filhas, abençoou-os e voltou para o seu lugar.', ref:'Gn 31:55'},
    {explore:'Toque nos pontos para ler os registros e a nota.', minHot:3},
    {game:'quem', ref:'Gn 29:18 – 31:3', ops:['Jacó','Labão','Lia','O Senhor'], done:'Jacó trabalha, Labão engana, Lia louva, e o Senhor manda voltar.', items:[
      {t:'Sete anos te servirei por Raquel.', who:'Jacó', ref:'Gn 29:18'},
      {t:'Não se faz assim no nosso lugar.', who:'Labão', ref:'Gn 29:26'},
      {t:'Esta vez louvarei ao Senhor.', who:'Lia', ref:'Gn 29:35'},
      {t:'Torna à terra de teus pais, e eu serei contigo.', who:'O Senhor', ref:'Gn 31:3'}]},
    {game:'texto', q:'Quanto tempo Jacó ficou com Labão?', ops:['Vinte anos','Sete anos','Quatorze dias','Quarenta anos'], ref:'Gn 31:41', tip:'Catorze anos pelas filhas e mais seis pelo rebanho.'},
    {game:'versiculo', v:'Esta vez louvarei ao Senhor', ref:'Gn 29:35'}
  ]},
  {place:'', ref:'', bg:'campoAberto', cue:'tapete', flags:{gente:[J_JACO]}, hot:[], beats:[{end:true}]}
 ],
 notes:{
  pedra:{tipo:'hist', t:'A pedra do poço', p:['A pedra era grande, e os pastores esperavam juntar todos os rebanhos para removê-la (Gn 29:2-3,8). Jacó a removeu sozinho quando viu Raquel (Gn 29:10).','Como o servo de Abraão (Gn 24) e, depois, Moisés (Êx 2:15-21), Jacó encontra a futura esposa junto a um poço.'], kid:'A pedra era tão pesada que os pastores esperavam juntos para tirá-la. Jacó tirou sozinho.', src:'Gn 24:11-20; 29:2-10; Êx 2:15-21.'},
  'sete-anos':{tipo:'hist', t:'Sete anos de serviço', p:['Jacó não tinha bens para dar pela noiva, como o servo de Abraão tinha dado (Gn 24:53). Ele ofereceu o próprio trabalho: sete anos (Gn 29:18).','No total, Jacó serviu catorze anos pelas duas filhas e seis pelo rebanho (Gn 31:41).'], kid:'Jacó não tinha presentes para dar, então trabalhou sete anos para casar com Raquel.', src:'Gn 24:53; 29:18-20; 31:41.'},
  primogenita:{tipo:'hist', t:'Quem engana é enganado', p:['Jacó tinha enganado o pai fingindo ser o primogênito (Gn 27:19). Agora Labão o engana com a primogênita, na escuridão da noite, e se justifica com o costume do lugar (Gn 29:25-26).','O texto não comenta; deixa o leitor ver a semelhança.'], kid:'Jacó tinha enganado o pai, e agora foi enganado pelo tio.', src:'Gn 27:19; 29:23-26.'},
  'lia-juda':{tipo:'teo', t:'O Senhor viu Lia', p:['Lia era a menos amada, e o Senhor viu (Gn 29:31). Os nomes dos filhos contam a esperança dela; no quarto, ela já não fala do marido: Esta vez louvarei ao Senhor, e o chamou Judá (Gn 29:35).','De Judá, filho da esposa desprezada, viria o cetro (Gn 49:10), o rei Davi (Rt 4:22) e Cristo, chamado o Leão da tribo de Judá (Mt 1:2-3; Ap 5:5).'], kid:'Lia era menos amada, mas Deus a viu. De Judá, o filho dela, nasceria o rei Davi e, depois, Jesus.', src:'Gn 29:31-35; 49:10; Mt 1:2-3; Ap 5:5.'},
  doze:{tipo:'hist', t:'Os filhos de Jacó', p:['Em Padã-Arã nasceram onze filhos e uma filha, Diná (Gn 29:32 – 30:24). O décimo segundo filho, Benjamim, nasce depois, na volta a Canaã (Gn 35:16-18).','Os doze filhos de Jacó são os pais das doze tribos de Israel (Gn 49:28).'], kid:'Jacó teve doze filhos. Deles vieram as doze tribos de Israel.', src:'Gn 29:32 – 30:24; 35:16-26; 49:28.'},
  'idolos-labao':{tipo:'hist', t:'Os ídolos de Labão', p:['Raquel furtou os ídolos do pai e os escondeu na sela do camelo (Gn 31:19,34). A casa de Labão servia a outros deuses, como a família de Tera do outro lado do rio (Js 24:2).','Mais tarde, em Betel, Jacó manda a família tirar os deuses estranhos (Gn 35:2-4).'], kid:'Raquel levou escondidos os ídolos do pai. Depois Jacó mandou jogar todos fora.', src:'Gn 31:19,30-35; 35:2-4; Js 24:2.'},
  mispa:{tipo:'hist', t:'Mispá', p:['O montão de pedras serviu de testemunho e de limite: nem Jacó nem Labão passariam dele para fazer mal ao outro (Gn 31:51-52). Mispá quer dizer torre de vigia.','Depois, Mispá de Gileade aparece de novo na história de Jefté (Jz 11:29).'], kid:'O monte de pedras marcava o acordo de paz entre Jacó e Labão.', src:'Gn 31:44-53; Jz 11:29.'},
  'vinte-anos':{tipo:'teo', t:'Deus foi comigo', p:['Em Betel, Deus tinha prometido: estou contigo e te guardarei por onde quer que fores (Gn 28:15). Vinte anos depois, Jacó reconhece: se o Deus de meu pai não fora comigo, me despedirias vazio (Gn 31:42).','Deus cumpre o que diz. Mesmo enganado por Labão, Jacó foi guardado e enriquecido.'], kid:'Deus prometeu estar com Jacó, e cumpriu durante os vinte anos.', src:'Gn 28:15; 31:3,5,42.'}
 },
 endTitle:'Deus foi comigo',
 endText:'Jacó encontrou Raquel junto ao poço, foi enganado por Labão e serviu vinte anos. Nasceram os filhos que seriam as tribos de Israel. Deus viu Lia, a desprezada, e dela veio Judá. E, como prometera em Betel, Deus esteve com Jacó.',
 events:[['Jacó encontra Raquel junto ao poço','Gn 29:9-11'],['Jacó serve sete anos por Raquel','Gn 29:20'],['Labão dá Lia a Jacó em vez de Raquel','Gn 29:23-25'],['Lia tem Judá e louva ao Senhor','Gn 29:35'],['Raquel tem José','Gn 30:22-24'],['Jacó e Labão fazem aliança em Mispá','Gn 31:44-49']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Jacó gerou a Judá e a seus irmãos.','Mt 1:2'],['Eis que o Leão da tribo de Judá venceu.','Ap 5:5']]},
 promessa:{t:'De Lia, a desprezada, nasce Judá, de quem virá o Rei', ref:'Gn 29:35; 49:10'},
 versiculo:{v:'Esta vez louvarei ao Senhor', ref:'Gn 29:35'},
 conversa:['Como Labão enganou Jacó, e o que isso lembra? (Gn 27:19; 29:25)','O que o Senhor viu em Lia, e o que ela disse quando Judá nasceu? (Gn 29:31,35)','Como Deus cumpriu a promessa de Betel nesses vinte anos? (Gn 28:15; 31:42)'],
 read:'Leiam Gênesis 29:15-35 e Mateus 1:1-3. Perguntem: por que é importante que Jesus venha da tribo de Judá?'});

/* ============ 16. Peniel ============ */
CAPS.push({era:'patriarcas', eraName:'Os patriarcas', id:'peniel', num:16, title:'Peniel: Jacó vira Israel', ref:'Gn 32–33',
 scenes:[
  {place:'Maanaim', ref:'Gn 32:1-12', bg:'campoAberto', cue:'luto', flags:{gente:[J_JACO]}, hot:[{n:'maanaim', x:120, y:250, label:'Maanaim'}, {n:'oracao-jaco', x:290, y:300, label:'A oração', tipo:'teo'}], beats:[
    {nar:'Jacó seguiu o seu caminho, e encontraram-no os anjos de Deus. Quando os viu, disse: Este é o exército de Deus; e chamou aquele lugar Maanaim.', kid:'No caminho, Jacó viu os anjos de Deus e chamou o lugar de Maanaim.', ref:'Gn 32:1-2'},
    {nar:'Os mensageiros voltaram dizendo: Fomos a teu irmão Esaú, e ele vem ao teu encontro com quatrocentos homens. Jacó temeu muito e se angustiou, e repartiu o povo e os rebanhos em dois bandos.', kid:'Jacó soube que Esaú vinha com quatrocentos homens e ficou com muito medo.', ref:'Gn 32:6-7'},
    {who:'Jacó', t:'Deus de meu pai Abraão e Deus de meu pai Isaque, menor sou eu do que todas as beneficências e toda a fidelidade que fizeste ao teu servo; porque com o meu cajado passei este Jordão, e agora me tornei em dois bandos. Livra-me da mão de meu irmão Esaú, porque eu o temo.', kid:'Deus, eu não mereço tudo o que fizeste por mim. Saí só com um cajado, e agora tenho tudo isso. Livra-me de Esaú, porque tenho medo.', ref:'Gn 32:9-11'},
    {who:'Jacó', t:'E tu disseste: Certamente te farei bem, e farei a tua descendência como a areia do mar, que pela multidão não se pode contar.', kid:'Tu prometeste me fazer bem e me dar muitos descendentes.', ref:'Gn 32:12'},
    {game:'texto', q:'Na oração, Jacó se lembra de quê?', ops:['Do que Deus tinha prometido','Do quanto ele tinha trabalhado','De como enganou Esaú','Dos ídolos de Labão'], ref:'Gn 32:12', tip:'Ele termina com: e tu disseste...'},
    {explore:'Toque nos pontos para ler o registro e a nota.', minHot:2}
  ]},
  {place:'O presente para Esaú', ref:'Gn 32:13-23', bg:'campoAberto', cue:'jaco', flags:{gente:[J_JACO]}, hot:[{n:'jaboque', x:290, y:250, label:'O vau de Jaboque'}], beats:[
    {nar:'Jacó separou um presente para Esaú: duzentas cabras e vinte bodes, duzentas ovelhas e vinte carneiros, trinta camelas com as suas crias, quarenta vacas e dez touros, vinte jumentas e dez jumentinhos.', kid:'Jacó separou muitos animais de presente para Esaú: cabras, ovelhas, camelas, vacas e jumentas.', ref:'Gn 32:13-15'},
    {game:'objetos', prompt:'Que animais Jacó mandou de presente a Esaú? Marque só os que o texto cita.', ref:'Gn 32:14-15', done:'Cabras e bodes, ovelhas e carneiros, camelas, vacas e touros, jumentas e jumentinhos.', items:[{t:'Cabras', ok:true},{t:'Ovelhas', ok:true},{t:'Camelas', ok:true},{t:'Vacas', ok:true},{t:'Jumentas', ok:true},{t:'Cavalos', ok:false},{t:'Porcos', ok:false}]},
    {nar:'Naquela noite, Jacó tomou as suas duas mulheres, as duas servas e os seus onze filhos, e passou o vau de Jaboque; fez passar também tudo o que tinha.', kid:'De noite, Jacó atravessou o rio Jaboque com toda a família e tudo o que tinha.', ref:'Gn 32:22-23'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Peniel, de noite', ref:'Gn 32:24-32', bg:'ceu', cue:'alianca', hot:[{n:'israel', x:120, y:300, label:'Israel', tipo:'teo'}, {n:'face', x:290, y:250, label:'Face a face', tipo:'teo'}, {n:'coxa-jaco', x:200, y:210, label:'A coxa'}], beats:[
    {nar:'Jacó ficou só; e lutou com ele um homem, até que a alva subia.', ref:'Gn 32:24'},
    {nar:'Vendo que não prevalecia contra ele, tocou a juntura da sua coxa, e a coxa de Jacó se deslocou, enquanto lutava com ele.', kid:'O homem tocou a coxa de Jacó, e ela saiu do lugar.', ref:'Gn 32:25'},
    {who:'O homem', t:'Deixa-me ir, porque já a alva subiu.', ref:'Gn 32:26'},
    {who:'Jacó', t:'“Não te deixarei ir, se me não abençoares.” (ARC)', ref:'Gn 32:26'},
    {who:'O homem', t:'Qual é o teu nome?', ref:'Gn 32:27'},
    {who:'Jacó', t:'Jacó.', ref:'Gn 32:27'},
    {who:'O homem', t:'Não te chamarás mais Jacó, mas Israel; pois como príncipe lutaste com Deus e com os homens, e prevaleceste.', ref:'Gn 32:28'},
    {nar:'E abençoou-o ali. Jacó chamou o nome daquele lugar Peniel, porque disse: Tenho visto Deus face a face, e a minha alma foi salva. O sol nasceu, e ele manquejava da sua coxa.', kid:'O homem abençoou Jacó. Jacó chamou o lugar de Peniel, porque viu Deus face a face. Depois saiu mancando.', ref:'Gn 32:29-31'},
    {game:'texto', q:'Que nome novo Jacó recebeu?', ops:['Israel','Abraão','Edom','Betel'], ref:'Gn 32:28', tip:'É o nome que o povo inteiro vai levar.'},
    {explore:'Toque nos pontos para ler as notas e o registro.', minHot:3}
  ]},
  {place:'O encontro com Esaú', ref:'Gn 33', bg:'campoAberto', cue:'jaco', flags:{gente:[{...J_JACO, bow:20}, J_ESAU]}, hot:[{n:'el-elohe', x:290, y:250, label:'O altar em Siquém'}], beats:[
    {nar:'Jacó levantou os olhos e viu Esaú vindo com quatrocentos homens. Passou adiante deles e inclinou-se à terra sete vezes, até chegar ao seu irmão.', kid:'Esaú chegou, e Jacó se curvou até o chão sete vezes diante dele.', ref:'Gn 33:1-3'},
    {set:{gente:[{...J_JACO, x:180}, {...J_ESAU, x:214, flip:true}]}, nar:'Então Esaú correu ao seu encontro, abraçou-o, lançou-se sobre o seu pescoço e beijou-o; e choraram.', ref:'Gn 33:4'},
    {game:'texto', q:'O que Esaú fez ao ver Jacó?', ops:['Correu, abraçou-o e beijou-o, e choraram','Atacou com os quatrocentos homens','Pediu de volta a bênção','Foi embora sem falar nada'], ref:'Gn 33:4', tip:'Jacó esperava o pior, mas aconteceu o contrário.'},
    {who:'Esaú', t:'Eu tenho bastante, meu irmão; seja para ti o que tens.', ref:'Gn 33:9'},
    {who:'Jacó', t:'Não, se agora tenho achado graça aos teus olhos, toma o meu presente da minha mão, porque vi o teu rosto como se tivesse visto o rosto de Deus, e tomaste contentamento em mim.', kid:'Por favor, aceite o meu presente. Ver o seu rosto de paz foi como ver o rosto de Deus.', ref:'Gn 33:10'},
    {nar:'Jacó chegou em paz à cidade de Siquém, na terra de Canaã. Comprou uma parte do campo e levantou ali um altar, e chamou-o: Deus, o Deus de Israel.', kid:'Jacó chegou em paz a Siquém, em Canaã, e fez ali um altar a Deus.', ref:'Gn 33:18-20'},
    {game:'map', map:'canaa', at:'campina', to:'siquem', route:['campina'], note:'el-elohe', prompt:'Depois de passar o Jordão, Jacó chegou em paz a qual cidade de Canaã?', tip:'É onde o Senhor tinha aparecido a Abrão pela primeira vez em Canaã.', ok:'Jacó chegou em paz a Siquém e levantou ali um altar.', wrong:'Não é ali: o texto diz Siquém.', ref:'Gn 33:18'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'quem', ref:'Gn 32:26 – 33:10', ops:['Jacó','O homem','Esaú','Labão'], done:'Jacó luta e pede a bênção, o homem lhe dá um nome novo, e Esaú o recebe em paz.', items:[
      {t:'Não te deixarei ir, se me não abençoares.', who:'Jacó', ref:'Gn 32:26'},
      {t:'Não te chamarás mais Jacó, mas Israel.', who:'O homem', ref:'Gn 32:28'},
      {t:'Eu tenho bastante, meu irmão.', who:'Esaú', ref:'Gn 33:9'}]},
    {game:'versiculo', v:'Não te deixarei ir, se me não abençoares', ref:'Gn 32:26'}
  ]},
  {place:'', ref:'', bg:'campoAberto', cue:'tapete', flags:{gente:[J_JACO]}, hot:[], beats:[{end:true}]}
 ],
 notes:{
  maanaim:{tipo:'hist', t:'Maanaim', p:['Maanaim quer dizer dois exércitos ou dois acampamentos (Gn 32:2). Jacó, com medo, divide a sua gente em dois bandos (Gn 32:7). Ficava a leste do Jordão; séculos depois, Davi se refugiou ali (2Sm 17:24).'], kid:'Maanaim quer dizer dois acampamentos. Ficava do outro lado do rio Jordão.', src:'Gn 32:2,7,10; 2Sm 17:24.'},
  'oracao-jaco':{tipo:'teo', t:'A oração de Jacó', p:['Nesta oração, Jacó se apresenta como menor do que toda a fidelidade de Deus (Gn 32:10) e se apoia na promessa: tu disseste (Gn 32:9,12).','Orar com a promessa de Deus na boca é o mesmo caminho dos salmos (Sl 119:49) e da oração cristã.'], kid:'Jacó orou lembrando a Deus o que Deus tinha prometido. Podemos orar assim também.', src:'Gn 28:13-15; 32:9-12; Sl 119:49.'},
  jaboque:{tipo:'hist', t:'O vau de Jaboque', p:['O Jaboque é um rio que desce dos montes de Gileade e deságua no Jordão pelo leste. Um vau é o ponto raso onde se atravessa a pé (Gn 32:22). Mais tarde, o Jaboque serviu de fronteira dos amonitas (Dt 3:16).'], kid:'Jaboque é um rio. Jacó atravessou com a família onde a água era rasa.', src:'Gn 32:22; Dt 3:16.'},
  israel:{tipo:'teo', t:'Israel', p:['Jacó, o que segurava o calcanhar, recebe o nome Israel (Gn 32:28). Daí em diante, o povo inteiro se chama Israel, e os seus filhos, os filhos de Israel.','O profeta Oseias resume a cena: no ventre pegou do calcanhar de seu irmão, e na sua força lutou com Deus; lutou com o anjo e prevaleceu; chorou e lhe suplicou (Os 12:3-4). A vitória de Jacó foi agarrar-se a Deus pedindo bênção.'], kid:'Jacó ganhou o nome Israel. Por isso o povo de Deus se chama Israel.', src:'Gn 32:24-30; 35:10; Os 12:3-4.'},
  face:{tipo:'teo', t:'Face a face', p:['Jacó diz que viu Deus face a face e foi preservado (Gn 32:30). O texto chama o lutador de homem (Gn 32:24), e Oseias, de anjo (Os 12:4); o próprio Jacó entende que esteve diante de Deus.','O NT diz que ninguém jamais viu a Deus; o Filho unigênito, que está no seio do Pai, é quem o revelou (Jo 1:18). Por isso muitos intérpretes viram nessas aparições o Filho antes da encarnação. O texto afirma o encontro; a identificação é uma leitura teológica.'], kid:'Jacó sentiu que tinha estado diante de Deus. Quem nos mostra Deus é Jesus (Jo 1:18).', src:'Gn 32:24,30; Os 12:3-5; Jo 1:18.'},
  'coxa-jaco':{tipo:'hist', t:'Mancando', p:['Jacó saiu da luta mancando (Gn 32:31). O texto diz que, por isso, os filhos de Israel não comem o nervo da coxa até hoje (Gn 32:32).','Abençoado e ferido ao mesmo tempo: Jacó leva no corpo a lembrança de que venceu se agarrando a Deus.'], kid:'Jacó ficou mancando para sempre, lembrando aquela noite com Deus.', src:'Gn 32:31-32.'},
  'el-elohe':{tipo:'hist', t:'O altar em Siquém', p:['Jacó comprou parte do campo em Siquém e levantou um altar chamado El-Elohe-Israel: Deus, o Deus de Israel (Gn 33:19-20). Com o nome novo, ele chama o Senhor de meu Deus.','Nesse mesmo campo, séculos depois, foram enterrados os ossos de José (Js 24:32).'], kid:'Em Siquém, Jacó fez um altar e chamou Deus de Deus de Israel.', src:'Gn 12:6-7; 33:18-20; Js 24:32.'}
 },
 endTitle:'Jacó vira Israel',
 endText:'Com medo de Esaú, Jacó orou lembrando a promessa. À noite, lutou com um homem até o amanhecer, não o soltou sem bênção e recebeu o nome Israel. Depois, Esaú o recebeu com um abraço, e Jacó chegou em paz a Canaã.',
 events:[['Jacó sabe que Esaú vem com quatrocentos homens','Gn 32:6'],['Jacó ora lembrando a promessa de Deus','Gn 32:9-12'],['Jacó manda um presente a Esaú','Gn 32:13-20'],['Jacó luta até o amanhecer e recebe o nome Israel','Gn 32:24-28'],['Esaú corre e abraça Jacó','Gn 33:4'],['Jacó levanta um altar em Siquém','Gn 33:18-20']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ninguém jamais viu a Deus; o Filho unigênito é quem o revelou.','Jo 1:18'],['Se trazes a tua oferta e te lembras de que teu irmão tem alguma coisa contra ti, vai reconciliar-te primeiro.','Mt 5:23-24']]},
 promessa:{t:'Jacó recebe o nome Israel: a família da promessa vira o povo de Israel', ref:'Gn 32:28'},
 versiculo:{v:'Não te deixarei ir, se me não abençoares', ref:'Gn 32:26'},
 conversa:['O que Jacó fez quando teve medo de Esaú? (Gn 32:9-12)','Por que Jacó não soltou o homem? (Gn 32:26)','Como Esaú recebeu Jacó, e o que isso nos ensina sobre o perdão? (Gn 33:4)'],
 read:'Leiam Gênesis 32:22-32 e Oseias 12:3-4. Perguntem: o que significa se agarrar a Deus em oração?'});

/* ============ 17. De volta a Betel ============ */
CAPS.push({era:'patriarcas', eraName:'Os patriarcas', id:'betel2', num:17, title:'De volta a Betel', ref:'Gn 34–36',
 scenes:[
  {place:'Siquém', ref:'Gn 35:1-4', bg:'siquem', cue:'luto', flags:{familia:false, gente:[J_JACO]}, hot:[{n:'dina', x:290, y:250, label:'Antes: Diná'}, {n:'deuses', x:120, y:300, label:'Os deuses estranhos'}], beats:[
    {who:'Deus', t:'Levanta-te, sobe a Betel e habita ali; e faze ali um altar ao Deus que te apareceu quando fugias da face de Esaú, teu irmão.', kid:'Vá a Betel e faça ali um altar ao Deus que apareceu a você quando fugia de Esaú.', ref:'Gn 35:1'},
    {who:'Jacó', t:'Tirai os deuses estranhos que há no meio de vós, purificai-vos e mudai as vossas vestes. Levantemo-nos e subamos a Betel; ali farei um altar ao Deus que me respondeu no dia da minha angústia e que foi comigo no caminho que tenho andado.', kid:'Joguem fora os ídolos, lavem-se e troquem de roupa. Vamos a Betel adorar o Deus que me respondeu quando eu estava aflito.', ref:'Gn 35:2-3'},
    {game:'objetos', prompt:'O que Jacó mandou a família fazer antes de subir a Betel? Marque só o que o texto cita.', ref:'Gn 35:2', done:'Tirar os deuses estranhos, purificar-se e mudar as vestes.', items:[{t:'Tirar os deuses estranhos', ok:true},{t:'Purificar-se', ok:true},{t:'Mudar as vestes', ok:true},{t:'Jejuar sete dias', ok:false},{t:'Vender os rebanhos', ok:false}]},
    {nar:'Deram a Jacó todos os deuses estranhos que tinham nas mãos e os pendentes das orelhas, e Jacó os escondeu debaixo do carvalho que está junto a Siquém.', kid:'Eles entregaram os ídolos, e Jacó os enterrou debaixo de uma árvore.', ref:'Gn 35:4'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'Betel', ref:'Gn 35:5-15', bg:'betel', cue:'jaco', flags:{familia:false, altar:true, gente:[J_JACO]}, hot:[{n:'nome-israel', x:200, y:220, label:'O nome confirmado', tipo:'teo'}], beats:[
    {nar:'Jacó chegou a Betel, ele e todo o povo que estava com ele, e edificou ali um altar, e chamou ao lugar El-Betel, porque ali Deus se lhe tinha revelado quando fugia de seu irmão.', kid:'Jacó chegou a Betel e fez um altar ao Deus que tinha aparecido a ele ali.', ref:'Gn 35:6-7'},
    {who:'Deus', t:'O teu nome é Jacó; não te chamarás mais Jacó, mas Israel será o teu nome. Eu sou o Deus Todo-Poderoso: frutifica e multiplica-te; uma nação e multidão de nações sairão de ti, e reis procederão dos teus lombos. E a terra que dei a Abraão e a Isaque a darei a ti e à tua descendência.', kid:'Seu nome é Israel. Eu sou o Deus Todo-Poderoso. De você sairão nações e reis, e esta terra será sua.', ref:'Gn 35:10-12'},
    {nar:'Jacó levantou uma coluna de pedra no lugar onde Deus tinha falado com ele, derramou sobre ela uma libação e azeite, e chamou ao lugar Betel.', kid:'Jacó levantou uma pedra como monumento no lugar onde Deus falou com ele.', ref:'Gn 35:14-15'},
    {game:'texto', q:'O que Deus prometeu que sairia de Jacó?', ops:['Uma nação, multidão de nações e reis','Só uma grande família em Harã','Riquezas maiores que as de Labão','Um templo em Betel'], ref:'Gn 35:11', tip:'É a mesma promessa feita a Abraão em Gn 17:6.'},
    {explore:'Toque no ponto para ler a nota.', minHot:1}
  ]},
  {place:'O caminho de Efrata', ref:'Gn 35:16-21', bg:'estrada', cue:'luto', flags:{familia:false, gente:[J_JACO, J_RAQ]}, hot:[{n:'efrata', x:120, y:250, label:'Efrata, que é Belém', tipo:'teo'}, {n:'benjamim', x:290, y:300, label:'Benjamim'}], beats:[
    {nar:'Partiram de Betel. Faltando ainda um pequeno espaço para chegar a Efrata, Raquel teve um parto difícil.', ref:'Gn 35:16'},
    {nar:'Ao sair-lhe a alma, porque morreu, chamou o filho Benoni; mas seu pai o chamou Benjamim.', ref:'Gn 35:18'},
    {nar:'Assim morreu Raquel e foi sepultada no caminho de Efrata, que é Belém. E Jacó pôs uma coluna sobre a sua sepultura.', kid:'Raquel morreu e foi sepultada no caminho de Belém.', ref:'Gn 35:19-20'},
    {game:'texto', q:'Onde Raquel foi sepultada?', ops:['No caminho de Efrata, que é Belém','Na cova de Macpela','Em Harã, com Labão','Em Betel, junto ao altar'], ref:'Gn 35:19', tip:'O texto dá dois nomes para o mesmo lugar.'},
    {explore:'Toque nos pontos para ler a nota e o registro.', minHot:2}
  ]},
  {place:'Manre, junto a Hebrom', ref:'Gn 35:22-29', bg:'tendas', cue:'luto', flags:{gente:[J_ESAU, J_JACO]}, hot:[{n:'isaque-morre', x:200, y:220, label:'Isaque'}, {n:'edom-reis', x:290, y:300, label:'Gênesis 36'}], beats:[
    {nar:'Eram doze os filhos de Jacó. De Lia: Rúben, o primogênito, Simeão, Levi, Judá, Issacar e Zebulom. De Raquel: José e Benjamim. De Bila: Dã e Naftali. De Zilpa: Gade e Aser.', kid:'Jacó tinha doze filhos, de quatro mães. Deles vieram as doze tribos de Israel.', ref:'Gn 35:22-26'},
    {game:'classificar', prompt:'Os doze filhos: de qual mãe era cada um?', cats:['Lia','Raquel','Bila','Zilpa'], ref:'Gn 35:23-26', done:'Doze filhos, as doze tribos de Israel.', items:[
      {t:'Levi', c:'Lia', ref:'Gn 35:23', tip:'É da mãe que teve seis filhos.'},
      {t:'Benjamim', c:'Raquel', ref:'Gn 35:24', tip:'O último filho, nascido no caminho de Belém.'},
      {t:'Naftali', c:'Bila', ref:'Gn 35:25', tip:'Serva de Raquel.'},
      {t:'Aser', c:'Zilpa', ref:'Gn 35:26', tip:'Serva de Lia.'},
      {t:'Zebulom', c:'Lia', ref:'Gn 35:23', tip:'É da mãe que teve seis filhos.'}]},
    {nar:'Jacó veio a Isaque, seu pai, a Manre, que é Hebrom, onde peregrinaram Abraão e Isaque. Isaque viveu cento e oitenta anos, morreu velho e farto de dias, e Esaú e Jacó, seus filhos, o sepultaram.', kid:'Jacó voltou para perto do pai, Isaque. Isaque morreu com 180 anos, e Esaú e Jacó o sepultaram juntos.', ref:'Gn 35:27-29'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2},
    {game:'quem', ref:'Gn 35:1-11', ops:['Deus','Jacó','Raquel','Esaú'], done:'Deus chama e confirma; Jacó purifica a casa e obedece.', items:[
      {t:'Sobe a Betel e faze ali um altar.', who:'Deus', ref:'Gn 35:1'},
      {t:'Tirai os deuses estranhos que há no meio de vós.', who:'Jacó', ref:'Gn 35:2'},
      {t:'Eu sou o Deus Todo-Poderoso: frutifica e multiplica-te.', who:'Deus', ref:'Gn 35:11'}]},
    {game:'versiculo', v:'ao Deus que me respondeu no dia da minha angústia', ref:'Gn 35:3'}
  ]},
  {place:'', ref:'', bg:'tendas', cue:'tapete', flags:{gente:[J_JACO]}, hot:[], beats:[{end:true}]}
 ],
 notes:{
  dina:{tipo:'hist', estudo:true, t:'Antes: Diná, em Siquém', p:['Gênesis 34 conta que Siquém, filho do príncipe da cidade, violentou Diná, filha de Jacó. Simeão e Levi enganaram os homens da cidade e os mataram, e Jacó os repreendeu (Gn 34:1-31).','O texto conta sem aprovar a violência de ninguém. No fim da vida, Jacó volta a condenar a ira de Simeão e Levi (Gn 49:5-7). O jogo deixa esse capítulo para a leitura dos adultos.'], src:'Gn 34; 49:5-7.'},
  deuses:{tipo:'hist', t:'Os deuses estranhos', p:['Havia ídolos na casa de Jacó: os de Labão, que Raquel tinha furtado (Gn 31:19), e outros (Gn 35:2). Antes de adorar em Betel, a casa se purifica e entrega os ídolos (Gn 35:2-4).','Josué fará o mesmo chamado em Siquém, séculos depois: deitai fora os deuses a que serviram vossos pais e servi ao Senhor (Js 24:14-15,23).'], kid:'Antes de ir adorar a Deus, a família de Jacó jogou fora todos os ídolos.', src:'Gn 31:19; 35:2-4; Js 24:14-15,23.'},
  'nome-israel':{tipo:'teo', t:'O nome confirmado', p:['Em Betel, Deus confirma o nome Israel e repete as promessas de Abraão: nação, multidão de nações, reis e a terra (Gn 35:10-12; 17:6-8).','A promessa dos reis aponta para frente: o cetro não se arredará de Judá (Gn 49:10), e Deus dará a Davi um reino para sempre (2Sm 7:12-16).'], kid:'Deus repetiu a Jacó: de você virão reis. Um desses reis seria Davi, e o Rei para sempre é Jesus.', src:'Gn 17:6-8; 35:10-12; 49:10; 2Sm 7:12-16.'},
  efrata:{tipo:'teo', t:'Efrata, que é Belém', p:['Raquel morreu e foi sepultada no caminho de Efrata, que é Belém (Gn 35:19). É a primeira vez que a Bíblia cita Belém.','O profeta Miqueias anunciou: E tu, Belém Efrata, de ti me sairá o que será Senhor em Israel (Mq 5:2). E Mateus lembra Raquel chorando por seus filhos quando Herodes mata os meninos de Belém (Mt 2:16-18; Jr 31:15). O lugar do luto de Jacó é o lugar onde nasceria Cristo.'], kid:'Raquel foi sepultada perto de Belém, a cidade onde, muitos anos depois, Jesus iria nascer (Mq 5:2).', src:'Gn 35:19; Mq 5:2; Mt 2:1-6,16-18; Jr 31:15.'},
  benjamim:{tipo:'hist', t:'Benjamim', p:['Raquel, morrendo, chamou o filho Benoni, filho da minha dor; Jacó o chamou Benjamim, filho da mão direita (Gn 35:18). Foi o único filho de Jacó nascido em Canaã.','Da tribo de Benjamim vieram o rei Saul (1Sm 9:1-2) e o apóstolo Paulo (Fp 3:5).'], kid:'Benjamim foi o filho mais novo de Jacó. Do povo dele vieram o rei Saul e o apóstolo Paulo.', src:'Gn 35:16-18; 1Sm 9:1-2; Fp 3:5.'},
  'isaque-morre':{tipo:'hist', t:'Isaque morre', p:['Isaque viveu 180 anos (Gn 35:28). Esaú e Jacó, que tinham se separado em briga, sepultam juntos o pai, como Isaque e Ismael tinham sepultado Abraão (Gn 25:9; 35:29).'], kid:'Os dois irmãos, Esaú e Jacó, sepultaram o pai juntos.', src:'Gn 25:9; 35:27-29.'},
  'edom-reis':{tipo:'hist', t:'Gênesis 36: Esaú, que é Edom', p:['Gênesis 36 lista os descendentes de Esaú, que é Edom, e os reis que reinaram em Edom antes que houvesse rei sobre os filhos de Israel (Gn 36:1,31).','Edom teve reis primeiro; mas a promessa dos reis seguia por Jacó (Gn 35:11).'], kid:'Gênesis 36 conta a família de Esaú, o povo de Edom.', src:'Gn 36:1-43; 35:11.'}
 },
 endTitle:'De volta a Betel',
 endText:'Jacó purificou a sua casa e voltou a Betel, onde Deus confirmou o nome Israel e as promessas de Abraão, com reis. No caminho de Belém, Raquel morreu ao dar à luz Benjamim. Os doze filhos de Israel estavam completos.',
 events:[['Deus manda Jacó subir a Betel','Gn 35:1'],['A casa de Jacó entrega os deuses estranhos','Gn 35:2-4'],['Deus confirma o nome Israel e promete reis','Gn 35:10-12'],['Raquel morre no caminho de Efrata, que é Belém','Gn 35:16-19'],['Os doze filhos de Jacó','Gn 35:22-26'],['Isaque morre, e Esaú e Jacó o sepultam','Gn 35:28-29']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E tu, Belém, terra de Judá, de ti sairá o Guia que há de apascentar o meu povo Israel.','Mt 2:6'],['Raquel chora os seus filhos e não quer ser consolada.','Mt 2:18']]},
 promessa:{t:'Reis procederão de ti; e Raquel é sepultada no caminho de Belém', ref:'Gn 35:11,19; Mq 5:2'},
 versiculo:{v:'ao Deus que me respondeu no dia da minha angústia', ref:'Gn 35:3'},
 conversa:['O que a família de Jacó precisou fazer antes de ir adorar em Betel? (Gn 35:2-4)','Que promessa Deus repetiu a Jacó em Betel? (Gn 35:11-12)','Por que é especial que Raquel tenha sido sepultada perto de Belém? (Gn 35:19; Mq 5:2)'],
 read:'Leiam Gênesis 35:1-20 e Miqueias 5:2. Perguntem: o que Deus estava preparando em Belém?'});
