/* Era dos patriarcas — José no Egito e Israel no Egito (Gênesis 39 a 50). Fecha Gênesis.
   Mesmas regras: texto seguindo a ARC de perto, só fala quem o texto diz que falou,
   Deus nunca é desenhado, notas com fonte bíblica e versão curta para crianças. */
window.CAPS = window.CAPS || [];
const JS_G = {id:'jose', nm:'José', k:'egy', b:false}, JS_P = {id:'jose', nm:'José', r:'laD', b:false}, JS_FARAO = {id:'farao', nm:'Faraó', k:'farao'},
      JS_POT = {id:'potifar', nm:'Potifar', k:'egy'}, JS_COP = {id:'copeiro', nm:'O copeiro', k:'egy'}, JS_PAD = {id:'padeiro', nm:'O padeiro', k:'egy', flip:true},
      JS_JACO = {id:'jaco', nm:'Jacó', k:'jaco'}, JS_RUB = {id:'ruben', nm:'Rúben', r:'laA'}, JS_JUDA = {id:'juda', nm:'Judá', r:'laB'},
      JS_SIM = {id:'simeao', nm:'Simeão', r:'laC'}, JS_BEN = {id:'benjamim', nm:'Benjamim', r:'laD', b:false, s:.88}, JS_IR = {id:'irmaos', nm:'Irmão', r:'laE'};
const bow = (p, g = 20) => ({...p, bow: g, flip: true});

/* ============ 19. José no Egito ============ */
CAPS.push({era:'patriarcas', eraName:'Os patriarcas', id:'jose-egito', num:19, title:'José no Egito', ref:'Gn 39–41',
 scenes:[
  {place:'A casa de Potifar', ref:'Gn 39:1-6', bg:'egito', cue:'jose', flags:{gente:[JS_POT, JS_P]}, hot:[{n:'senhor-com-jose', x:200, y:220, label:'O Senhor era com José', tipo:'teo'}, {n:'mordomo', x:300, y:300, label:'Sobre a casa'}], beats:[
    {nar:'José foi levado ao Egito, e Potifar, oficial de Faraó, capitão da guarda, o comprou da mão dos ismaelitas.', ref:'Gn 39:1'},
    {nar:'E o Senhor estava com José, e ele foi homem próspero; e estava na casa de seu senhor egípcio.', ref:'Gn 39:2'},
    {game:'lacuna', w:'próspero', ops:['pobre', 'escravo']},
    {nar:'Potifar viu que o Senhor estava com ele e que tudo o que ele fazia o Senhor prosperava. Por isso o pôs sobre a sua casa e entregou na sua mão tudo o que tinha; e o Senhor abençoou a casa do egípcio por amor de José.', kid:'Potifar viu que Deus abençoava tudo o que José fazia, e o colocou para cuidar de toda a sua casa.', ref:'Gn 39:3-5'},
    {explore:'Toque nos pontos para ler a nota e o registro.', minHot:2}
  ]},
  {place:'A recusa de José', ref:'Gn 39:7-20', bg:'egito', cue:'luto', flags:{gente:[JS_P]}, hot:[{n:'pureza', x:200, y:220, label:'Pecar contra Deus', tipo:'teo'}], beats:[
    {nar:'José era formoso de porte e de semblante. A mulher do seu senhor pôs os olhos em José e insistia com ele, dia após dia, para que se deitasse com ela; mas ele recusou.', kid:'A mulher de Potifar quis que José fizesse uma coisa errada com ela, todos os dias. Mas José recusou.', ref:'Gn 39:6-10'},
    {who:'José', t:'Eis que o meu senhor me confiou tudo o que tem; nada me vedou, senão a ti, porque és sua mulher. Como, pois, faria eu tamanha maldade e pecaria contra Deus?', kid:'Meu senhor confiou tudo a mim. Como eu faria esse mal e pecaria contra Deus?', ref:'Gn 39:8-9'},
    {game:'texto', q:'Por que José recusou?', ops:['Porque seria pecar contra Deus','Porque tinha medo de ser preso','Porque queria voltar para Canaã','Porque Potifar estava olhando'], ref:'Gn 39:9', tip:'Leia o fim da fala de José.'},
    {nar:'Um dia ela o pegou pela veste; e ele deixou a veste na mão dela, fugiu e saiu para fora. Então ela o acusou falsamente, e Potifar o pôs no cárcere, onde estavam os presos do rei.', kid:'José fugiu e deixou a capa para trás. A mulher mentiu sobre ele, e José foi parar na prisão.', ref:'Gn 39:12-20'},
    {explore:'Toque no ponto para ler a nota.', minHot:1}
  ]},
  {place:'O cárcere', ref:'Gn 39:21 – 40:23', bg:'prisao', cue:'jose', flags:{gente:[JS_COP, JS_P, JS_PAD]}, hot:[{n:'carcere', x:110, y:260, label:'O cárcere'}, {n:'interpretacoes', x:300, y:300, label:'De Deus', tipo:'teo'}], beats:[
    {nar:'Mas o Senhor estava com José e estendeu sobre ele a sua benignidade, e deu-lhe graça aos olhos do carcereiro-mor, que entregou na mão de José todos os presos.', kid:'Mesmo na prisão, Deus estava com José, e o chefe da prisão confiou nele.', ref:'Gn 39:21-23'},
    {nar:'O copeiro-mor e o padeiro-mor de Faraó foram presos ali, e cada um teve um sonho na mesma noite. De manhã estavam tristes, porque não havia quem os interpretasse.', kid:'Dois servos de Faraó, o copeiro e o padeiro, tiveram sonhos estranhos na prisão.', ref:'Gn 40:1-8'},
    {who:'José', t:'Não são de Deus as interpretações? Contai-mo, peço-vos.', ref:'Gn 40:8'},
    {nar:'O copeiro sonhou com uma videira de três ramos; José disse que em três dias Faraó o restituiria ao seu cargo. O padeiro sonhou com três cestos, e as aves comiam deles; José disse que em três dias ele morreria.', kid:'José explicou: o copeiro voltaria a servir Faraó, e o padeiro morreria. Em três dias, aconteceu.', ref:'Gn 40:9-22'},
    {game:'lacuna', w:'três', ops:['sete', 'doze']},
    {who:'José', t:'Lembra-te de mim, quando te for bem, e faze menção de mim a Faraó, e faze-me sair desta casa.', ref:'Gn 40:14'},
    {nar:'Assim aconteceu, como José tinha interpretado. O copeiro-mor, porém, não se lembrou de José, antes se esqueceu dele.', kid:'Tudo aconteceu como José disse. Mas o copeiro se esqueceu de José.', ref:'Gn 40:21-23'},
    {game:'texto', q:'O que José disse antes de interpretar os sonhos?', ops:['Não são de Deus as interpretações?','Eu sei tudo sobre sonhos','Os magos do Egito me ensinaram','Pagai-me e eu direi'], ref:'Gn 40:8', tip:'Ele deu o crédito a outro.'},
    {explore:'Toque nos pontos para ler o registro e a nota.', minHot:2}
  ]},
  {place:'Diante de Faraó', ref:'Gn 41:1-36', bg:'nilo', cue:'egito', flags:{palacio:true, farao:true, sarai:false, abrao:false, gente:[{...JS_G, x:170}]}, hot:[{n:'nilo-vacas', x:120, y:250, label:'As vacas do Nilo'}], beats:[
    {nar:'Dois anos depois, Faraó sonhou: sete vacas formosas e gordas subiam do rio, e depois sete vacas feias e magras as comiam. Sonhou de novo: sete espigas cheias e boas, e sete espigas miúdas que as devoravam.', kid:'Faraó sonhou com sete vacas gordas comidas por sete vacas magras, e com sete espigas cheias engolidas por sete espigas secas.', ref:'Gn 41:1-7'},
    {game:'objetos', prompt:'O que apareceu nos sonhos de Faraó? Marque só o que o texto cita.', ref:'Gn 41:1-7', done:'Sete vacas gordas, sete vacas magras, sete espigas cheias e sete espigas miúdas.', items:[{t:'Vacas gordas',ok:true},{t:'Vacas magras',ok:true},{t:'Espigas cheias',ok:true},{t:'Espigas miúdas',ok:true},{t:'Estrelas',ok:false},{t:'Cestos de pão',ok:false}]},
    {nar:'Nenhum dos magos e sábios do Egito pôde interpretar. Então o copeiro-mor falou a Faraó:', ref:'Gn 41:8-9'},
    {who:'O copeiro', t:'Dos meus delitos me lembro hoje. Estava conosco um moço hebreu, que nos interpretou os sonhos, e assim como ele disse, assim aconteceu.', kid:'Agora me lembrei: na prisão, um moço hebreu explicou os nossos sonhos, e tudo aconteceu como ele disse.', ref:'Gn 41:9-13'},
    {nar:'Então Faraó mandou chamar José, e o fizeram sair apressadamente da cova. Ele se barbeou, mudou as suas vestes e veio a Faraó.', kid:'Faraó mandou chamar José. Ele saiu da prisão, se arrumou e foi até o rei.', ref:'Gn 41:14'},
    {who:'José', t:'Isso não está em mim; Deus dará resposta de paz a Faraó.', ref:'Gn 41:16'},
    {game:'lacuna', w:'Deus', ops:['Faraó', 'José']},
    {who:'José', t:'O sonho de Faraó é um só: o que Deus há de fazer, notificou a Faraó. Virão sete anos de grande fartura em toda a terra do Egito, e depois deles sete anos de fome. Que Faraó escolha um homem entendido e sábio e o ponha sobre a terra do Egito, para guardar o trigo nos anos bons.', kid:'Deus mostrou o futuro: virão sete anos de muita comida e depois sete anos de fome. É preciso guardar comida nos anos bons.', ref:'Gn 41:25-36'},
    {game:'classificar', prompt:'O que cada parte do sonho queria dizer?', cats:['Fartura','Fome'], ref:'Gn 41:26-27', done:'As gordas e as cheias são sete anos de fartura; as magras e as miúdas, sete anos de fome.', items:[
      {t:'As sete vacas gordas', c:'Fartura', ref:'Gn 41:26', tip:'Gordas são anos bons.'},
      {t:'As sete espigas cheias', c:'Fartura', ref:'Gn 41:26', tip:'Cheias são anos bons.'},
      {t:'As sete vacas magras', c:'Fome', ref:'Gn 41:27', tip:'Magras são anos ruins.'},
      {t:'As sete espigas miúdas', c:'Fome', ref:'Gn 41:27', tip:'Miúdas são anos ruins.'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Governador do Egito', ref:'Gn 41:37-57', bg:'egito', cue:'jose', flags:{gente:[JS_FARAO, JS_G]}, hot:[{n:'anel', x:300, y:300, label:'O anel de Faraó'}, {n:'exaltacao', x:120, y:250, label:'Da cova ao trono', tipo:'teo'}, {n:'filhos-jose', x:200, y:210, label:'Manassés e Efraim'}], beats:[
    {who:'Faraó', t:'Acharíamos um homem como este, em quem haja o Espírito de Deus? Pois que Deus te fez saber tudo isto, ninguém há tão entendido e sábio como tu. Eis que te tenho posto sobre toda a terra do Egito.', kid:'O Espírito de Deus está neste homem! José, eu coloco você como chefe de todo o Egito.', ref:'Gn 41:38-41'},
    {nar:'Faraó tirou o anel da sua mão e o pôs na mão de José, vestiu-o de vestes de linho fino e pôs um colar de ouro no seu pescoço. José tinha trinta anos quando se apresentou diante de Faraó.', kid:'Faraó deu a José o seu anel, roupas finas e um colar de ouro. José tinha 30 anos.', ref:'Gn 41:42-46'},
    {game:'lacuna', w:'trinta', ops:['dezessete', 'vinte']},
    {nar:'Nasceram a José dois filhos. Ao primeiro chamou Manassés, porque disse: Deus me fez esquecer de todo o meu trabalho. Ao segundo chamou Efraim, porque disse: Deus me fez crescer na terra da minha aflição.', kid:'José teve dois filhos, Manassés e Efraim, e deu os nomes agradecendo a Deus.', ref:'Gn 41:50-52'},
    {game:'lacuna', w:'Manassés', ops:['Efraim', 'Rúben']},
    {nar:'Vieram os sete anos de fartura e depois os sete de fome; e de todas as terras vinham ao Egito para comprar de José, porque a fome prevaleceu em toda a terra.', kid:'A fome chegou a todas as terras, e o povo vinha ao Egito comprar comida de José.', ref:'Gn 41:53-57'},
    {explore:'Toque nos pontos para ler os registros e a nota.', minHot:3},
    {game:'quem', ref:'Gn 39:9 – 41:38', ops:['José','Faraó','O copeiro','Potifar'], done:'José dá o crédito a Deus, o copeiro finalmente se lembra, e Faraó reconhece o Espírito de Deus nele.', items:[
      {t:'Como faria eu tamanha maldade e pecaria contra Deus?', who:'José', ref:'Gn 39:9'},
      {t:'Dos meus delitos me lembro hoje.', who:'O copeiro', ref:'Gn 41:9'},
      {t:'Isso não está em mim; Deus dará resposta de paz.', who:'José', ref:'Gn 41:16'},
      {t:'Acharíamos um homem como este, em quem haja o Espírito de Deus?', who:'Faraó', ref:'Gn 41:38'}]},
    {game:'versiculo', v:'E o Senhor estava com José, e foi varão próspero', ref:'Gn 39:2'}
  ]},
  {place:'', ref:'', bg:'egito', cue:'tapete', flags:{gente:[JS_G]}, hot:[], beats:[{end:true}]}
 ],
 notes:{
  'senhor-com-jose':{tipo:'teo', t:'O Senhor estava com José', p:['O texto repete quatro vezes que o Senhor estava com José: na casa de Potifar (Gn 39:2-3) e no cárcere (Gn 39:21,23). A presença de Deus não tirou José do sofrimento, mas o acompanhou dentro dele.','Estêvão resume: Deus era com ele e o livrou de todas as suas tribulações (At 7:9-10). É a mesma promessa feita a Jacó em Betel: estou contigo (Gn 28:15).'], kid:'Deus estava com José na casa de Potifar e até na prisão. Deus não o abandonou.', src:'Gn 28:15; 39:2-3,21,23; At 7:9-10.'},
  mordomo:{tipo:'hist', t:'Sobre toda a casa', p:['Potifar confiou tudo a José, a ponto de não saber de nada do que havia em casa, a não ser o pão que comia (Gn 39:6). O escravo hebreu virou o administrador da casa.'], kid:'Potifar confiava tanto em José que deixou tudo com ele.', src:'Gn 39:4-6.'},
  pureza:{tipo:'teo', t:'Pecar contra Deus', p:['José não fala primeiro do risco ou do castigo. Ele diz: como faria eu tamanha maldade e pecaria contra Deus? (Gn 39:9). Ele entende que o pecado é, antes de tudo, contra Deus, como Davi dirá: contra ti, contra ti somente pequei (Sl 51:4).','José fugiu (Gn 39:12), e Paulo dá o mesmo conselho: fugi da prostituição (1Co 6:18). Fazer o certo levou José à prisão: a obediência nem sempre é recompensada na hora.'], kid:'José disse não ao pecado porque amava a Deus, mesmo sabendo que isso podia trazer problemas.', src:'Gn 39:9-12; Sl 51:4; 1Co 6:18.'},
  carcere:{tipo:'hist', t:'O cárcere dos presos do rei', p:['José foi posto onde estavam os presos do rei (Gn 39:20). Ali conheceu dois oficiais de Faraó: o copeiro-mor, que servia o vinho ao rei, e o padeiro-mor (Gn 40:1-3). O Salmo 105 lembra: apertaram-lhe os pés com grilhões (Sl 105:17-18).','O copeiro esqueceu José por dois anos inteiros (Gn 40:23; 41:1).'], kid:'Na prisão, José conheceu dois servos de Faraó. Um deles prometeu ajudar, mas se esqueceu dele por dois anos.', src:'Gn 39:20; 40:1-23; 41:1; Sl 105:17-19.'},
  interpretacoes:{tipo:'teo', t:'As interpretações são de Deus', p:['Diante dos presos e depois diante de Faraó, José diz a mesma coisa: as interpretações são de Deus (Gn 40:8); isso não está em mim (Gn 41:16).','Daniel fará o mesmo séculos depois, diante de Nabucodonosor: há um Deus nos céus, o qual revela os segredos (Dn 2:27-28).'], kid:'José sempre dizia: quem explica os sonhos é Deus, não eu.', src:'Gn 40:8; 41:16,25; Dn 2:27-28.'},
  'nilo-vacas':{tipo:'hist', t:'As vacas que subiam do rio', p:['No sonho, as vacas sobem do rio (Gn 41:2). A vida do Egito dependia das cheias do Nilo: um rio cheio trazia fartura, e um rio baixo trazia fome.','A fome atingiu também Canaã, e por isso a família de Jacó descerá ao Egito (Gn 41:57; 42:1-2).'], kid:'O Egito dependia do rio Nilo. Quando o rio enchia, havia comida; quando secava, vinha a fome.', src:'Gn 41:1-4,57; 42:1-2.'},
  anel:{tipo:'hist', t:'O anel de Faraó', p:['O anel de sinete era usado para selar ordens com a autoridade do rei. Dar o anel era dar o poder de governar em nome do rei (Gn 41:42). O mesmo acontece com Mordecai na Pérsia (Et 8:2).','Faraó também deu a José um nome egípcio e uma esposa egípcia (Gn 41:45).'], kid:'O anel do rei dava a José o poder de mandar em nome de Faraó.', src:'Gn 41:41-45; Et 8:2.'},
  exaltacao:{tipo:'teo', t:'Da cova ao trono', p:['José desceu à cova, foi vendido, foi para o cárcere e, no tempo de Deus, foi posto sobre toda a terra do Egito (Gn 41:41). O Salmo 105 diz que a palavra do Senhor o provou até que chegou o seu tempo (Sl 105:19-21).','A Escritura mostra muitas vezes esse caminho de humilhação e depois exaltação, que culmina em Cristo: humilhou-se, até à morte, e por isso Deus o exaltou soberanamente (Fp 2:8-9). É um paralelo de padrão; o texto de Gênesis não chama José de figura de Cristo.'], kid:'José passou pela cova e pela prisão antes de ser exaltado. Jesus também passou pela cruz antes de ser exaltado (Fp 2:8-9).', src:'Gn 41:39-44; Sl 105:17-22; Fp 2:8-9.'},
  'filhos-jose':{tipo:'hist', t:'Manassés e Efraim', p:['Os nomes contam a história: Manassés, porque Deus o fez esquecer o seu trabalho; Efraim, porque Deus o fez crescer na terra da aflição (Gn 41:51-52).','Mais tarde, Jacó adotará os dois como seus, e eles virarão duas tribos de Israel (Gn 48:5).'], kid:'Os nomes dos filhos de José agradecem a Deus pelo que ele fez.', src:'Gn 41:50-52; 48:5.'}
 },
 endTitle:'Deus estava com José',
 endText:'Escravo na casa de Potifar, preso por fazer o certo e esquecido pelo copeiro, José sempre deu o crédito a Deus. No tempo de Deus, saiu da cova para governar o Egito, e preparou o pão para os anos de fome.',
 events:[['Potifar põe José sobre a sua casa','Gn 39:4'],['José recusa pecar contra Deus e é preso','Gn 39:9-20'],['José interpreta os sonhos do copeiro e do padeiro','Gn 40:8-22'],['Faraó sonha com vacas e espigas','Gn 41:1-7'],['José diz: isso não está em mim; Deus dará a resposta','Gn 41:16'],['Faraó põe José sobre toda a terra do Egito','Gn 41:41']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Deus era com ele e o livrou de todas as suas tribulações, e lhe deu graça diante de Faraó.','At 7:9-10'],['Humilhou-se a si mesmo; por isso também Deus o exaltou soberanamente.','Fp 2:8-9']]},
 promessa:{t:'O Senhor estava com José: humilhado e depois exaltado, para salvar muitos', ref:'Gn 39:2; 41:41'},
 versiculo:{v:'E o Senhor estava com José, e foi varão próspero', ref:'Gn 39:2'},
 conversa:['Por que José disse não à mulher de Potifar? (Gn 39:9)','Quando José foi esquecido na prisão, Deus o esqueceu? (Gn 39:21; 40:23)','A quem José deu o crédito pelos sonhos? (Gn 40:8; 41:16)'],
 read:'Leiam Gênesis 39 e Salmo 105:16-22. Perguntem: como Deus esteve com José nos lugares mais difíceis?'});

/* ============ 20. Os irmãos ============ */
CAPS.push({era:'patriarcas', eraName:'Os patriarcas', id:'irmaos', num:20, title:'José e seus irmãos', ref:'Gn 42–45',
 scenes:[
  {place:'Canaã, na fome', ref:'Gn 42:1-5', bg:'tendas', cue:'luto', flags:{gente:[JS_JACO, JS_RUB, JS_JUDA, JS_BEN]}, hot:[], beats:[
    {who:'Jacó', t:'Por que estais olhando uns para os outros? Eis que tenho ouvido que há trigo no Egito; descei para lá e comprai-nos dali, para que vivamos e não morramos.', kid:'Ouvi que há comida no Egito. Desçam lá e comprem, para não morrermos de fome.', ref:'Gn 42:1-2'},
    {game:'lacuna', w:'trigo', ops:['ouro', 'água']},
    {nar:'Desceram os dez irmãos de José para comprar trigo no Egito. Benjamim, irmão de José, Jacó não enviou, porque dizia: Para que não lhe suceda algum desastre.', kid:'Dez irmãos foram ao Egito. Benjamim ficou com o pai.', ref:'Gn 42:3-4'},
    {game:'map', map:'crescente', at:'neguebe', to:'egito', route:['neguebe'], note:'fome-canaa', prompt:'Para onde os irmãos desceram para comprar trigo?', tip:'É a terra do rio Nilo, a sudoeste de Canaã.', ok:'Desceram ao Egito, onde José tinha guardado o trigo.', wrong:'Não é ali: o texto diz que desceram ao Egito.', ref:'Gn 42:3'}
  ]},
  {place:'Diante do governador', ref:'Gn 42:6-38', bg:'egito', cue:'jose', flags:{gente:[{...JS_G, x:66}, {...bow(JS_RUB), x:150}, {...bow(JS_JUDA), x:208}, {...bow(JS_SIM), x:266}, {...bow(JS_IR), x:324}]}, hot:[{n:'sonhos-cumpridos', x:200, y:220, label:'Os sonhos cumpridos', tipo:'teo'}, {n:'culpados', x:300, y:300, label:'Somos culpados'}], beats:[
    {nar:'José era o governador da terra, o que vendia a todo o povo. Os irmãos de José chegaram e se inclinaram diante dele com o rosto em terra.', kid:'Os irmãos chegaram diante de José e se curvaram até o chão, sem saber quem ele era.', ref:'Gn 42:6'},
    {game:'lacuna', w:'inclinaram', ops:['sentaram', 'esconderam']},
    {nar:'José viu os seus irmãos e os conheceu, mas eles não o conheceram. E José se lembrou dos sonhos que tinha tido a respeito deles.', kid:'José reconheceu os irmãos, mas eles não o reconheceram. E José se lembrou dos sonhos.', ref:'Gn 42:8-9'},
    {who:'José', t:'Vós sois espias; viestes para ver a nudez da terra.', ref:'Gn 42:9'},
    {who:'Os irmãos', t:'Teus servos somos doze irmãos, filhos de um homem da terra de Canaã; o mais novo está hoje com nosso pai, e um já não existe.', kid:'Somos doze irmãos, filhos de um homem de Canaã. O mais novo ficou com o nosso pai, e um não existe mais.', ref:'Gn 42:13'},
    {game:'lacuna', w:'doze', ops:['dez', 'onze']},
    {who:'Os irmãos', t:'Na verdade, somos culpados acerca de nosso irmão, pois vimos a angústia da sua alma, quando nos rogava, e não o ouvimos; por isso vem sobre nós esta angústia.', kid:'Estamos sofrendo por causa do que fizemos com o nosso irmão. Ele implorou, e não ouvimos.', ref:'Gn 42:21'},
    {who:'Rúben', t:'Não vos dizia eu: Não pequeis contra o moço? Mas não ouvistes.', ref:'Gn 42:22'},
    {nar:'Eles não sabiam que José os entendia, porque falava com eles por intérprete. E José apartou-se deles e chorou. Depois prendeu Simeão e mandou os outros de volta com trigo.', kid:'José entendia tudo o que diziam. Ele se afastou e chorou. Depois prendeu Simeão e mandou os outros para casa com comida.', ref:'Gn 42:23-25'},
    {game:'lacuna', w:'intérprete', ops:['sinais', 'carta']},
    {explore:'Toque nos pontos para ler a nota e o registro.', minHot:2}
  ]},
  {place:'A segunda viagem', ref:'Gn 43 – 44:13', bg:'egito', cue:'jose', flags:{gente:[JS_G, JS_JUDA, JS_BEN, JS_SIM], sacos:true}, hot:[{n:'fiador', x:120, y:250, label:'Judá, o fiador', tipo:'teo'}, {n:'copo', x:300, y:300, label:'O copo de prata'}], beats:[
    {who:'Judá', t:'Envia o moço comigo, e levantar-nos-emos e iremos, para que vivamos e não morramos. Eu serei fiador por ele; da minha mão o requererás.', kid:'Mande Benjamim comigo. Eu me responsabilizo por ele.', ref:'Gn 43:8-9'},
    {nar:'Quando José viu Benjamim, filho de sua mãe, apressou-se, porque as suas entranhas se comoveram por causa do seu irmão; entrou na câmara e chorou ali.', kid:'José viu Benjamim, seu irmão mais novo, e foi chorar escondido.', ref:'Gn 43:29-30'},
    {nar:'José mandou encher os sacos de trigo e pôr o seu copo de prata na boca do saco do mais novo. Depois mandou o mordomo alcançá-los e procurar o copo.', kid:'José mandou esconder o seu copo de prata no saco de Benjamim, e depois mandou procurar.', ref:'Gn 44:1-12'},
    {game:'lacuna', w:'copo', ops:['anel', 'manto']},
    {set:{copo:true}, nar:'O mordomo buscou, começando do maior e acabando no mais novo, e achou o copo no saco de Benjamim. Então eles rasgaram as suas vestes e voltaram à cidade.', kid:'O copo foi achado no saco de Benjamim, e todos voltaram desesperados.', ref:'Gn 44:12-13'},
    {game:'achar', x:132, y:416, r:40, prompt:'Onde estava o copo de prata? Toque nele.', done:'No saco de Benjamim, o mais novo.', ref:'Gn 44:12'},
    {explore:'Toque nos pontos para ler a nota e o registro.', minHot:2}
  ]},
  {place:'Eu sou José', ref:'Gn 44:14 – 45:15', bg:'egito', cue:'jose', flags:{gente:[JS_JUDA, JS_G, JS_BEN, JS_RUB]}, hot:[{n:'deus-enviou', x:200, y:210, label:'Deus me enviou', tipo:'teo'}], beats:[
    {who:'Judá', t:'Agora, pois, fique o teu servo em lugar deste moço por escravo de meu senhor, e que suba o moço com os seus irmãos. Porque como subirei eu a meu pai, se o moço não for comigo?', kid:'Deixe que eu fique como escravo no lugar de Benjamim. Não posso voltar para o meu pai sem ele.', ref:'Gn 44:33-34'},
    {game:'texto', q:'O que Judá ofereceu ao governador?', ops:['Ficar como escravo em lugar de Benjamim','Devolver o dobro do dinheiro','Deixar Simeão de novo','Fugir com Benjamim de noite'], ref:'Gn 44:33', tip:'É o mesmo Judá que, anos antes, propôs vender José.'},
    {set:{ex:{jose:'chora'}}, nar:'Então José não se pôde conter. Levantou a voz com choro, e disse aos seus irmãos:', ref:'Gn 45:1-3'},
    {who:'José', t:'Eu sou José; vive ainda meu pai?', ref:'Gn 45:3'},
    {nar:'Os irmãos não lhe puderam responder, porque estavam pasmados diante da sua face.', ref:'Gn 45:3'},
    {who:'José', t:'Eu sou José, vosso irmão, a quem vendestes para o Egito. Agora, pois, não vos entristeçais, nem vos pese aos vossos olhos por me haverdes vendido para cá; porque, para conservação da vida, Deus me enviou adiante de vós.', kid:'Eu sou José, o irmão que vocês venderam. Não fiquem tristes: Deus me mandou na frente para salvar vidas.', ref:'Gn 45:4-5'},
    {who:'José', t:'Assim, não fostes vós que me enviastes para cá, senão Deus.', ref:'Gn 45:8'},
    {nar:'E lançou-se ao pescoço de Benjamim, seu irmão, e chorou; e beijou todos os seus irmãos e chorou sobre eles. Depois os seus irmãos falaram com ele.', kid:'José abraçou Benjamim e todos os irmãos, chorando. E eles conversaram com ele.', ref:'Gn 45:14-15'},
    {game:'ordem', prompt:'Ponha em ordem o que aconteceu com os irmãos no Egito.', items:['Os irmãos se inclinam diante do governador','Simeão fica preso no Egito','O copo de prata é achado no saco de Benjamim','Judá se oferece como escravo no lugar de Benjamim','José diz: Eu sou José'], ref:'Gn 42:6 – 45:3', done:'O que os irmãos fizeram para o mal, Deus usou para conservar a vida.'},
    {explore:'Toque no ponto para ler a nota.', minHot:1}
  ]},
  {place:'Ainda vive José', ref:'Gn 45:16-28', bg:'tendas', cue:'abraao', flags:{gente:[JS_JACO, JS_JUDA, JS_BEN]}, hot:[{n:'carros', x:290, y:300, label:'Os carros'}], beats:[
    {nar:'Os irmãos subiram do Egito e contaram a Jacó: José ainda vive, e ele também é regente em toda a terra do Egito. O coração de Jacó desmaiou, porque não os acreditava.', kid:'Os irmãos voltaram e disseram: José está vivo e governa o Egito! Jacó não conseguiu acreditar.', ref:'Gn 45:25-26'},
    {nar:'Mas, vendo os carros que José tinha enviado para levá-lo, reviveu o espírito de Jacó, seu pai.', ref:'Gn 45:27'},
    {who:'Jacó', t:'Basta; ainda vive meu filho José; eu irei e o verei antes que morra.', ref:'Gn 45:28'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'quem', ref:'Gn 42:22 – 45:28', ops:['José','Judá','Rúben','Jacó'], done:'Rúben lembra, Judá se oferece, José se revela, e Jacó revive.', items:[
      {t:'Não vos dizia eu: Não pequeis contra o moço?', who:'Rúben', ref:'Gn 42:22'},
      {t:'Eu serei fiador por ele.', who:'Judá', ref:'Gn 43:9'},
      {t:'Eu sou José; vive ainda meu pai?', who:'José', ref:'Gn 45:3'},
      {t:'Basta; ainda vive meu filho José.', who:'Jacó', ref:'Gn 45:28'}]},
    {game:'versiculo', v:'Assim, não fostes vós que me enviastes para cá, senão Deus', ref:'Gn 45:8'}
  ]},
  {place:'', ref:'', bg:'tendas', cue:'tapete', flags:{gente:[JS_JACO]}, hot:[], beats:[{end:true}]}
 ],
 notes:{
  'fome-canaa':{tipo:'hist', t:'A fome em Canaã', p:['A fome atingiu toda a terra (Gn 41:57), e Canaã também (Gn 42:5). Como nos tempos de Abraão (Gn 12:10) e de Isaque (Gn 26:1), a família da promessa olha para o Egito por causa da fome.'], kid:'Faltou comida em Canaã, e a única comida estava no Egito.', src:'Gn 12:10; 26:1; 41:57; 42:1-5.'},
  'sonhos-cumpridos':{tipo:'teo', t:'Os sonhos se cumprem', p:['Os irmãos se inclinam com o rosto em terra (Gn 42:6), e o texto diz que José se lembrou dos sonhos (Gn 42:9). O feixe e as estrelas de Gn 37:7-9 se cumprem, mais de vinte anos depois.','Os irmãos tinham dito: veremos que será dos seus sonhos (Gn 37:20). O que Deus mostrou aconteceu justamente pelo caminho que eles escolheram para impedir.'], kid:'Os irmãos se curvaram diante de José, exatamente como no sonho dos feixes de trigo (Gn 37:7).', src:'Gn 37:5-11,20; 42:6-9.'},
  culpados:{tipo:'hist', t:'Somos culpados', p:['Mais de vinte anos depois, os irmãos ainda lembram da angústia de José na cova (Gn 42:21). O texto de Gn 37 não registrou o choro de José; aqui, a consciência dos irmãos revela o que eles ouviram e ignoraram.','Rúben lembra que tinha avisado (Gn 42:22; 37:21-22).'], kid:'Os irmãos nunca esqueceram o que fizeram com José. Eles sabiam que tinham errado.', src:'Gn 37:21-24; 42:21-22.'},
  fiador:{tipo:'teo', t:'Judá, o fiador', p:['Judá, que tinha proposto vender José (Gn 37:26-27), agora se torna fiador de Benjamim (Gn 43:9) e se oferece para ficar escravo em lugar dele (Gn 44:33). O homem mudou.','Hebreus chama Jesus de fiador de uma melhor aliança (Hb 7:22), e Pedro diz que Cristo padeceu, o justo pelos injustos (1Pe 3:18). Da tribo de Judá viria aquele que daria a vida no lugar dos seus.'], kid:'Judá se ofereceu para ser escravo no lugar de Benjamim. Jesus, da família de Judá, se ofereceu no nosso lugar.', src:'Gn 37:26-27; 43:9; 44:18-34; Hb 7:22; 1Pe 3:18.'},
  copo:{tipo:'hist', t:'O copo de prata', p:['José mandou esconder o seu copo no saco de Benjamim (Gn 44:2). Era uma prova: os irmãos abandonariam o filho preferido de Raquel, como tinham feito com José, ou ficariam com ele?','Eles rasgaram as vestes e voltaram todos juntos (Gn 44:13). Desta vez, nenhum irmão foi deixado para trás.'], kid:'O copo escondido era um teste: os irmãos iam abandonar Benjamim? Desta vez, ficaram todos juntos.', src:'Gn 44:1-17.'},
  'deus-enviou':{tipo:'teo', t:'Não fostes vós, senão Deus', p:['José não nega o pecado dos irmãos: a quem vendestes (Gn 45:4). Mas mostra a mão de Deus acima dele: para conservação da vida, Deus me enviou adiante de vós (Gn 45:5,7-8). É o mesmo ensino de Gn 50:20.','Paulo afirma que todas as coisas contribuem juntamente para o bem daqueles que amam a Deus (Rm 8:28). E o perdão de José antecipa o mandamento: perdoando-vos uns aos outros, como Cristo vos perdoou (Cl 3:13).'], kid:'José perdoou os irmãos e disse: foi Deus quem me mandou na frente, para salvar vidas.', src:'Gn 45:4-8; 50:20; Rm 8:28; Cl 3:13.'},
  carros:{tipo:'hist', t:'Os carros do Egito', p:['Faraó mandou carros para trazer as crianças, as mulheres e o pai (Gn 45:19-21). Quando Jacó viu os carros, creu e reviveu (Gn 45:27).','A família toda iria morar no Egito, em Gósen, como Deus tinha anunciado a Abraão (Gn 15:13).'], kid:'Jacó só acreditou quando viu as carroças que José mandou para buscá-lo.', src:'Gn 15:13; 45:17-28.'}
 },
 endTitle:'Eu sou José',
 endText:'Os irmãos se curvaram diante de José, como no sonho. José os provou, e Judá, que antes o tinha vendido, se ofereceu no lugar de Benjamim. Então José se revelou, perdoou e disse: não fostes vós que me enviastes, senão Deus.',
 events:[['Jacó envia dez filhos ao Egito','Gn 42:1-3'],['Os irmãos se inclinam diante de José','Gn 42:6'],['Os irmãos dizem: somos culpados acerca de nosso irmão','Gn 42:21'],['Judá se torna fiador de Benjamim','Gn 43:9'],['O copo é achado no saco de Benjamim','Gn 44:12'],['José diz: eu sou José','Gn 45:3-4']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Na segunda vez, José foi conhecido por seus irmãos.','At 7:13'],['Jesus foi feito fiador de uma melhor aliança.','Hb 7:22'],['Todas as coisas contribuem juntamente para o bem daqueles que amam a Deus.','Rm 8:28']]},
 promessa:{t:'Para conservação da vida, Deus enviou José adiante: a família da promessa é salva da fome', ref:'Gn 45:5-7'},
 versiculo:{v:'Assim, não fostes vós que me enviastes para cá, senão Deus', ref:'Gn 45:8'},
 conversa:['Por que os irmãos disseram que eram culpados? (Gn 42:21)','Como Judá mudou desde Gênesis 37? (Gn 37:26-27; 44:33)','O que José disse sobre a mão de Deus em tudo o que aconteceu? (Gn 45:5-8)'],
 read:'Leiam Gênesis 44:18 – 45:15. Perguntem: o que o perdão de José nos ensina sobre o perdão de Deus?'});

/* ============ 21. Israel no Egito ============ */
CAPS.push({era:'patriarcas', eraName:'Os patriarcas', id:'israel-egito', num:21, title:'Israel no Egito', ref:'Gn 46–50',
 scenes:[
  {place:'Berseba', ref:'Gn 46:1-7', bg:'ceu', cue:'alianca', hot:[{n:'descerei', x:200, y:220, label:'Eu descerei contigo', tipo:'teo'}, {n:'setenta', x:300, y:300, label:'Setenta almas'}], beats:[
    {nar:'Israel partiu com tudo o que tinha, veio a Berseba e ofereceu sacrifícios ao Deus de seu pai Isaque. E Deus falou a Israel em visões de noite:', kid:'No caminho, Jacó parou em Berseba e adorou a Deus. De noite, Deus falou com ele.', ref:'Gn 46:1-2'},
    {who:'Deus', t:'Eu sou Deus, o Deus de teu pai; não temas descer ao Egito, porque eu te farei ali uma grande nação. Eu descerei contigo ao Egito e certamente te farei tornar a subir; e José porá a sua mão sobre os teus olhos.', kid:'Não tenha medo de ir ao Egito. Lá farei de você uma grande nação. Eu vou com você, e vou trazer o seu povo de volta.', ref:'Gn 46:3-4'},
    {game:'texto', q:'O que Deus prometeu a Jacó antes de ele descer ao Egito?', ops:['Eu descerei contigo e te farei tornar a subir','Ficarás para sempre no Egito','Não desças, fica em Canaã','Faraó será o teu Deus'], ref:'Gn 46:4', tip:'É uma promessa de presença e de volta.'},
    {nar:'Todas as almas da casa de Jacó que vieram ao Egito foram setenta.', ref:'Gn 46:27'},
    {explore:'Toque nos pontos para ler a nota e o registro.', minHot:1}
  ]},
  {place:'Gósen', ref:'Gn 46:28 – 47:12', bg:'tendas', cue:'jose', flags:{gente:[JS_JACO, JS_G]}, hot:[{n:'gosen', x:290, y:300, label:'Gósen'}, {n:'abencoa-farao', x:120, y:250, label:'Jacó abençoa Faraó'}], beats:[
    {nar:'José aprontou o seu carro e subiu ao encontro de Israel, seu pai, a Gósen. Apresentou-se a ele, lançou-se ao seu pescoço e chorou sobre o seu pescoço longo tempo.', kid:'José correu ao encontro do pai, abraçou-o e chorou muito tempo.', ref:'Gn 46:29'},
    {who:'Israel', t:'Morra eu agora, pois já tenho visto o teu rosto, que ainda vives.', ref:'Gn 46:30'},
    {nar:'José apresentou o pai a Faraó, e Jacó abençoou Faraó. Disse Jacó: Os dias dos anos das minhas peregrinações são cento e trinta anos; poucos e maus foram os dias dos anos da minha vida.', kid:'Jacó, com 130 anos, abençoou Faraó.', ref:'Gn 47:7-10'},
    {game:'lacuna', w:'cento e trinta', ops:['cento e vinte', 'noventa']},
    {nar:'Assim habitou Israel na terra do Egito, na terra de Gósen; e nela tomaram possessão, e frutificaram e multiplicaram-se muito.', kid:'A família de Israel morou em Gósen e cresceu muito.', ref:'Gn 47:27'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'As bênçãos de Jacó', ref:'Gn 48–49', bg:'tendas', cue:'abraao', flags:{gente:[JS_G, JS_JACO, JS_JUDA]}, hot:[{n:'efraim', x:120, y:250, label:'As mãos cruzadas'}, {n:'cetro', x:200, y:210, label:'O cetro de Judá', tipo:'teo'}], beats:[
    {nar:'Jacó abençoou os filhos de José. Estendeu a mão direita sobre Efraim, o menor, e a esquerda sobre Manassés, o primogênito, cruzando as mãos. E disse: o menor será maior do que ele.', kid:'Jacó abençoou os filhos de José com as mãos cruzadas, pondo a mão direita sobre o mais novo.', ref:'Gn 48:13-19'},
    {game:'lacuna', w:'Efraim', ops:['Manassés', 'Judá']},
    {nar:'Depois Jacó chamou os seus filhos e os abençoou, a cada um segundo a sua bênção. A Judá disse:', ref:'Gn 49:1,28'},
    {who:'Jacó', t:'Judá, a ti te louvarão os teus irmãos. O cetro não se arredará de Judá, nem o legislador dentre seus pés, até que venha Siló; e a ele se congregarão os povos.', kid:'Judá, seus irmãos o louvarão. O cetro de rei não sairá da sua família, até que venha aquele a quem os povos vão obedecer.', ref:'Gn 49:8-10'},
    {game:'lacuna', w:'cetro', ops:['anel', 'manto']},
    {explore:'Toque nos pontos para ler o registro e a nota.', minHot:2}
  ]},
  {place:'Macpela', ref:'Gn 49:29 – 50:14', bg:'tendas', cue:'luto', flags:{gente:[JS_G, JS_RUB, JS_JUDA, JS_BEN]}, hot:[{n:'macpela-jaco', x:290, y:300, label:'A cova de Macpela'}], beats:[
    {who:'Jacó', t:'Eu me congrego ao meu povo; sepultai-me com meus pais, na cova que está no campo de Macpela, em frente de Manre, na terra de Canaã. Ali sepultaram Abraão e Sara, Isaque e Rebeca, e ali sepultei Lia.', kid:'Vou morrer. Enterrem-me na caverna de Macpela, em Canaã, junto com Abraão, Isaque e a minha família.', ref:'Gn 49:29-31'},
    {game:'lacuna', w:'Macpela', ops:['Betel', 'Gósen']},
    {nar:'Jacó recolheu os seus pés na cama, expirou e foi congregado ao seu povo. Os seus filhos o levaram à terra de Canaã e o sepultaram na cova do campo de Macpela.', kid:'Jacó morreu, e os filhos o levaram para ser sepultado em Canaã.', ref:'Gn 49:33; 50:13'},
    {game:'map', map:'canaa', at:'neguebe', to:'hebrom', route:['neguebe'], note:'macpela-jaco', prompt:'A cova de Macpela fica em frente de Manre. Que cidade é essa?', tip:'É onde Abraão armou as tendas nos carvalhais de Manre.', ok:'Hebrom: ali estão Abraão, Sara, Isaque, Rebeca, Lia e agora Jacó.', wrong:'Não é ali: Manre é Hebrom (Gn 23:19).', ref:'Gn 50:13'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O fim de Gênesis', ref:'Gn 50:15-26', bg:'egito', cue:'jose', flags:{gente:[{...JS_G, x:70}, {...bow(JS_RUB), x:170}, {...bow(JS_JUDA), x:236}, {...bow(JS_IR), x:302}]}, hot:[{n:'perdao', x:120, y:250, label:'Estou eu em lugar de Deus?', tipo:'teo'}, {n:'ossos', x:290, y:300, label:'Os ossos de José'}], beats:[
    {nar:'Vendo os irmãos de José que seu pai estava morto, temeram que José se vingasse. Vieram, prostraram-se diante dele e disseram: Eis-nos aqui por teus servos.', kid:'Depois que Jacó morreu, os irmãos tiveram medo de que José se vingasse, e se curvaram diante dele.', ref:'Gn 50:15-18'},
    {who:'José', t:'Não temais; porventura estou eu em lugar de Deus? Vós bem intentastes mal contra mim, porém Deus o tornou em bem, para fazer como se vê neste dia, para conservar em vida a um povo grande. Agora, pois, não temais; eu vos sustentarei a vós e a vossos meninos.', kid:'Não tenham medo. Vocês quiseram me fazer mal, mas Deus usou isso para o bem e para salvar muita gente. Eu vou cuidar de vocês.', ref:'Gn 50:19-21'},
    {game:'texto', q:'Que pergunta José fez aos irmãos com medo?', ops:['Porventura estou eu em lugar de Deus?','Por que me vendestes?','Onde está o meu pai?','Quem vos mandou aqui?'], ref:'Gn 50:19', tip:'Ele deixa o julgamento com Deus.'},
    {who:'José', t:'Eu morro; mas Deus certamente vos visitará e vos fará subir desta terra à terra que jurou a Abraão, a Isaque e a Jacó. Certamente vos visitará Deus, e fareis transportar os meus ossos daqui.', kid:'Eu vou morrer, mas Deus vai levar vocês de volta para a terra prometida. Levem os meus ossos quando forem.', ref:'Gn 50:24-25'},
    {game:'lacuna', w:'visitará', ops:['esquecerá', 'castigará']},
    {nar:'E morreu José da idade de cento e dez anos; e o embalsamaram e o puseram num caixão no Egito.', ref:'Gn 50:26'},
    {explore:'Toque nos pontos para ler a nota e o registro.', minHot:2},
    {game:'quem', ref:'Gn 46:3 – 50:24', ops:['Deus','Israel','José','Faraó'], done:'Deus promete descer junto, Israel vê o filho, e José perdoa e espera a volta.', items:[
      {t:'Não temas descer ao Egito.', who:'Deus', ref:'Gn 46:3'},
      {t:'Morra eu agora, pois já tenho visto o teu rosto.', who:'Israel', ref:'Gn 46:30'},
      {t:'Porventura estou eu em lugar de Deus?', who:'José', ref:'Gn 50:19'},
      {t:'Deus certamente vos visitará.', who:'José', ref:'Gn 50:24'}]},
    {game:'versiculo', v:'O cetro não se arredará de Judá', ref:'Gn 49:10'}
  ]},
  {place:'', ref:'', bg:'egito', cue:'tapete', flags:{gente:[JS_G]}, hot:[], beats:[{end:true}]}
 ],
 notes:{
  descerei:{tipo:'teo', t:'Eu descerei contigo', p:['Abraão tinha sido avisado de que a sua descendência seria peregrina numa terra estranha (Gn 15:13). Agora Deus diz a Jacó: não temas descer, eu descerei contigo e te farei tornar a subir (Gn 46:3-4).','A promessa olha para o Êxodo: Deus fará uma grande nação no Egito e a trará de volta. É o próximo capítulo da história.'], kid:'Deus prometeu ir junto com Jacó para o Egito e, um dia, trazer o povo de volta.', src:'Gn 15:13-14; 46:3-4; Êx 3:7-8.'},
  setenta:{tipo:'hist', estudo:true, t:'Setenta almas', p:['Gênesis 46:27 e Êxodo 1:5 contam setenta pessoas da casa de Jacó no Egito. Estêvão fala em setenta e cinco (At 7:14), seguindo a contagem da tradução grega antiga, que inclui outros descendentes de José.','Pergunta de estudo: como as duas contagens se relacionam? Confira nos comentários da sua biblioteca.'], src:'Gn 46:8-27; Êx 1:5; At 7:14.'},
  gosen:{tipo:'hist', t:'A terra de Gósen', p:['Gósen ficava no delta oriental do Nilo, a melhor região para pastores (Gn 47:6). Ali Israel frutificou e se multiplicou muito (Gn 47:27).','No Êxodo, Deus separa a terra de Gósen nas pragas (Êx 8:22; 9:26).'], kid:'Gósen era uma terra boa para os rebanhos, no Egito. Ali o povo cresceu muito.', src:'Gn 45:10; 47:1-6,27; Êx 8:22; 9:26.'},
  'abencoa-farao':{tipo:'hist', t:'Jacó abençoa Faraó', p:['O velho pastor abençoa o rei mais poderoso da terra (Gn 47:7,10). É a promessa de Gn 12:3 em pequena escala: por meio da família de Abraão, as nações recebem bênção.','Jacó chama a sua vida de peregrinação: poucos e maus foram os dias (Gn 47:9).'], kid:'O pastor Jacó abençoou o rei do Egito. Por meio da família de Abraão, Deus abençoa os povos.', src:'Gn 12:3; 47:7-10.'},
  efraim:{tipo:'hist', t:'As mãos cruzadas', p:['José pôs Manassés, o primogênito, à direita de Jacó, mas Jacó cruzou as mãos e pôs a direita sobre Efraim, o menor (Gn 48:13-19). De novo o menor vem antes do maior: Isaque e Ismael, Jacó e Esaú, Efraim e Manassés.','Hebreus lembra esta cena como um ato de fé de Jacó (Hb 11:21).'], kid:'Jacó cruzou as mãos e deu a bênção maior ao neto mais novo. Deus muitas vezes escolhe o menor.', src:'Gn 48:13-20; Hb 11:21.'},
  cetro:{tipo:'teo', t:'O cetro de Judá', p:['Jacó anuncia que o cetro não se arredará de Judá até que venha Siló, e a ele se congregarão os povos (Gn 49:10). Desde muito cedo, judeus e cristãos leram este versículo como promessa do Messias.','Dessa tribo veio o rei Davi (1Sm 16:1,13; Rt 4:22), e o NT chama Jesus de o Leão da tribo de Judá (Ap 5:5). O sentido exato de Siló é debatido; a esperança de um rei de Judá a quem os povos obedecem está clara no texto.'], kid:'Jacó anunciou que da família de Judá viriam reis. Dela vieram o rei Davi e Jesus, o Rei dos reis.', src:'Gn 49:8-12; Rt 4:22; Mt 1:1-3; Ap 5:5.'},
  'macpela-jaco':{tipo:'hist', t:'Sepultado em Macpela', p:['Jacó pediu para ser sepultado com os pais (Gn 49:29-32), e os filhos o levaram a Canaã (Gn 50:12-13). Mesmo morando no Egito, a família sabia que a sua terra era a da promessa.'], kid:'Jacó quis ser sepultado em Canaã, porque sabia que a terra prometida era ali.', src:'Gn 23:17-20; 49:29-32; 50:12-13.'},
  perdao:{tipo:'teo', t:'Estou eu em lugar de Deus?', p:['José se recusa a vingar-se: porventura estou eu em lugar de Deus? (Gn 50:19). Ele deixa o juízo com Deus e retribui o mal com bem: eu vos sustentarei (Gn 50:21).','Paulo ensina o mesmo: não vos vingueis a vós mesmos; dai lugar à ira de Deus; vence o mal com o bem (Rm 12:19-21).'], kid:'José não se vingou. Ele deixou o julgamento com Deus e cuidou dos irmãos.', src:'Gn 50:15-21; Rm 12:17-21.'},
  ossos:{tipo:'hist', t:'Os ossos de José', p:['José morreu crendo que Deus levaria Israel de volta, e pediu que levassem os seus ossos (Gn 50:24-25). Moisés cumpriu o pedido na saída do Egito (Êx 13:19), e os ossos foram enterrados em Siquém (Js 24:32).','Hebreus cita este pedido como um ato de fé (Hb 11:22). Gênesis termina com um caixão no Egito e uma promessa de saída.'], kid:'José pediu que levassem os seus ossos quando o povo saísse do Egito. Ele confiava na promessa de Deus.', src:'Gn 50:24-26; Êx 13:19; Js 24:32; Hb 11:22.'}
 },
 endTitle:'Deus certamente vos visitará',
 endText:'Deus desceu com Jacó ao Egito, e ali a família cresceu. Jacó anunciou que o cetro viria de Judá. José perdoou os irmãos e, ao morrer, pediu que levassem os seus ossos, porque Deus os faria subir à terra prometida. Gênesis termina esperando o Êxodo.',
 events:[['Deus diz a Jacó: não temas descer ao Egito','Gn 46:3-4'],['José e Jacó se reencontram em Gósen','Gn 46:29-30'],['Jacó abençoa Faraó','Gn 47:7-10'],['Jacó anuncia o cetro de Judá','Gn 49:10'],['Jacó é sepultado em Macpela','Gn 50:13'],['José diz: Deus o tornou em bem','Gn 50:19-20']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Pela fé, Jacó, próximo da morte, abençoou cada um dos filhos de José.','Hb 11:21'],['Pela fé, José, próximo da morte, fez menção da saída dos filhos de Israel e deu ordem acerca de seus ossos.','Hb 11:22'],['Eis aqui o Leão da tribo de Judá.','Ap 5:5']]},
 promessa:{t:'O cetro não se arredará de Judá: dele virá o Rei a quem os povos obedecerão', ref:'Gn 49:10'},
 versiculo:{v:'O cetro não se arredará de Judá', ref:'Gn 49:10'},
 conversa:['O que Deus prometeu a Jacó antes de ele descer ao Egito? (Gn 46:3-4)','O que Jacó disse sobre Judá, e por que isso importa para a história de Jesus? (Gn 49:10; Ap 5:5)','Por que José pediu que levassem os seus ossos? (Gn 50:24-25; Hb 11:22)'],
 read:'Leiam Gênesis 50:15-26 e Hebreus 11:21-22. Perguntem: como a família de Jacó continuou esperando a promessa, mesmo morando no Egito?'});
