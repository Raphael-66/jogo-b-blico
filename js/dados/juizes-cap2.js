/* Juízes capítulo por capítulo, lote 2: Jz 6:25 – 11:28. */
window.CAPS = window.CAPS || [];
(function(){
const GID = {id:'gideao', nm:'Gideão', r:'laC'}, JOAS = {id:'joas', nm:'Joás', k:'old', r:'laD'};
const JEF = {id:'jefte', nm:'Jefté', r:'laA'}, JOTAO = {id:'jotao', nm:'Jotão', r:'laE'}, ABI = {id:'abimeleque', nm:'Abimeleque', r:'laB'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:120},{id:'povo',nm:'Israelita',r:'laA',x:200},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:270}];
const ERA = {era:'terra', eraName:'A terra e os juízes'};

/* ===================== Jz 6:25-40 ===================== */
CAPS.push({...ERA, id:'jz-07', title:'Juízes 6:25-40: o altar de Baal e o velo de lã', ref:'Jz 6:25-40',
 scenes:[
  {place:'De noite, na casa do pai', ref:'Jz 6:25-27', bg:'siquem', cue:'sonho', flags:{altar:true, gente:[{...GID, x:170},{id:'servo',nm:'Servo',r:'laA',x:240}]},
   hot:[{n:'baal',x:300,y:240,label:'Derriba o altar de Baal'}], beats:[
    {who:'O Senhor', t:'Toma o boi de teu pai e derriba o altar de Baal, que é de teu pai, e corta o bosque que está ao pé dele; e edifica ao Senhor, teu Deus, um altar.', ref:'Jz 6:25-26'},
    {game:'lacuna', w:'Baal', ops:['Dagom','Moloque']},
    {nar:'Então, Gideão tomou dez homens dos seus servos e fez como o Senhor lhe dissera; mas, temendo a casa de seu pai e os homens daquela cidade, o fez de noite.', ref:'Jz 6:27'},
    {game:'texto', q:'Por onde Deus mandou Gideão começar?', ops:['Pelo altar de Baal na casa do próprio pai','Pelo arraial de Midiã','Pela capital de Canaã'], ref:'Jz 6:25', tip:'A limpeza começa em casa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Contenda Baal por si mesmo', ref:'Jz 6:28-35', bg:'siquem', cue:'luto', flags:{gente:[{...JOAS, x:150},...POVO.slice(0,2).map((h,i) => ({...h, x:240 + i*50}))]},
   hot:[{n:'jerubaal',x:300,y:240,label:'Jerubaal'}], beats:[
    {who:'Os homens', t:'Tira fora a teu filho, para que morra; pois derribou o altar de Baal.', ref:'Jz 6:30'},
    {who:'Joás', t:'Contendereis vós por Baal? Se é deus, por si mesmo contenda, pois derribaram o seu altar.', ref:'Jz 6:31'},
    {game:'lacuna', w:'contenda', ops:['dorme','fuja']},
    {nar:'Então, o Espírito do Senhor revestiu a Gideão, o qual tocou a buzina, e os abiezritas se ajuntaram após ele.', ref:'Jz 6:34'},
    {game:'texto', q:'O que aconteceu antes de Gideão tocar a buzina?', ops:['O Espírito do Senhor o revestiu','Ele ganhou uma espada nova','O povo o fez rei'], ref:'Jz 6:34', tip:'A força veio de cima.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O velo na eira', ref:'Jz 6:36-40', bg:'eira', cue:'alianca', flags:{velo:true, gente:[{...GID, x:200}]},
   hot:[{n:'velo',x:300,y:240,label:'Só esta vez'}], beats:[
    {who:'Gideão', t:'Eis que eu porei um velo de lã na eira; se o orvalho estiver somente no velo, e secura sobre toda a terra, então, conhecerei que hás de livrar a Israel por minha mão.', ref:'Jz 6:37'},
    {game:'lacuna', w:'velo', ops:['manto','escudo']},
    {nar:'E assim sucedeu. Gideão pediu outra vez: que só no velo haja secura e em toda a terra haja orvalho. E Deus assim fez naquela noite.', ref:'Jz 6:38-40'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Gideão derruba o altar de Baal de noite','Os homens da cidade querem matá-lo','Joás: se Baal é deus, contenda por si','O Espírito do Senhor reveste Gideão','O velo molhado e a terra seca','O velo seco e a terra molhada'], ref:'Jz 6:25-40', done:'Primeiro o altar em casa, depois o Espírito, e Deus paciente com a fé fraca de Gideão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Então, o Espírito do Senhor revestiu a Gideão', ref:'Jz 6:34'}
  ]}
 ],
 notes:{
  baal:{tipo:'teo', t:'Derriba o altar de Baal', p:['Antes de lutar contra Midiã, Gideão tinha de derrubar o altar de Baal e o poste-ídolo (a Aserá) da casa do próprio pai (Jz 6:25-26). Henry diz que era preciso que ele fizesse paz com Deus antes de fazer guerra contra Midiã.','Gideão obedeceu, mas de noite, com medo (Jz 6:27). Deus aceita a obediência de quem treme, desde que obedeça.'], src:'Êx 34:13; Dt 7:5; Jz 6:25-27; Matthew Henry, Comentário sobre Juízes 6.'},
  jerubaal:{tipo:'hist', t:'Jerubaal', p:['Os homens de Ofra queriam matar Gideão por causa de Baal: o povo de Israel defendia o ídolo contra o Deus de Israel (Jz 6:28-30). Joás, dono do altar, mudou de lado: se Baal é deus, que se defenda (Jz 6:31).','Gideão ganhou o apelido de Jerubaal, "contenda Baal" (Jz 6:32). Baal, deus cananeu da tempestade e da fertilidade, não pôde defender nem o próprio altar.'], src:'Jz 6:28-32; 1Rs 18:21-27; 1Sm 12:11.'},
  velo:{tipo:'teo', t:'Só esta vez', p:['Deus já tinha prometido e dado um sinal com fogo (Jz 6:16,21). Mesmo assim Gideão pediu o velo duas vezes (Jz 6:36-40). Não é modelo para decidir coisas pela sorte: é retrato da paciência de Deus com uma fé fraca.','Deus respondeu as duas vezes, sem repreender. Gideão já tinha a palavra; o velo foi uma concessão de bondade, não um método.'], src:'Jz 6:16-21,36-40; Mt 12:38-39; Mc 9:24.'}
 },
 endTitle:'O velo de lã', endText:'Deus mandou Gideão derrubar o altar de Baal da casa do próprio pai e erguer um altar ao Senhor. Ele obedeceu de noite, com medo. Os homens da cidade quiseram matá-lo, mas Joás respondeu: se Baal é deus, que se defenda. Então o Espírito do Senhor revestiu Gideão, e ele chamou o povo. Ainda inseguro, pediu o sinal do velo duas vezes, e Deus pacientemente respondeu.',
 events:[['Derriba o altar de Baal','Jz 6:25'],['Gideão obedece de noite','Jz 6:27'],['Joás: contenda Baal por si','Jz 6:31'],['O Espírito reveste Gideão','Jz 6:34'],['O velo molhado','Jz 6:38'],['O velo seco','Jz 6:40']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Filhinhos, guardai-vos dos ídolos.','1Jo 5:21'],['Mas recebereis a virtude do Espírito Santo, que há de vir sobre vós.','At 1:8'],['Ajuda a minha incredulidade.','Mc 9:24']]},
 promessa:{t:'Deus reveste com o seu Espírito quem ele chama', ref:'Jz 6:34'},
 versiculo:{v:'Então, o Espírito do Senhor revestiu a Gideão', ref:'Jz 6:34'},
 conversa:['Que altar Gideão derrubou? (Jz 6:25)','O que Joás disse aos homens? (Jz 6:31)','Quantas vezes Gideão pediu o sinal do velo? (Jz 6:36-40)'],
 read:'Leiam Juízes 6:25-40 e Marcos 9:24. Perguntem: que "altar" precisa cair na minha casa antes da próxima batalha?',
 estudo:{
  leitura:'Êxodo 34:12-14; Juízes 6:25-40; 1 Reis 18:21-39; Marcos 9:23-24; Atos 1:8',
  interpretar:[
   {q:'Por que derrubar o altar antes de lutar contra Midiã?',
    ops:['Porque a raiz da opressão era a idolatria do povo','Porque as pedras do altar serviriam para fazer armas','Porque os midianitas adoravam naquele mesmo altar'],
    com:'A opressão veio porque fizeram o mal aos olhos do Senhor (Jz 6:1). A reforma começa na própria casa (Jz 6:25).', refs:'Jz 6:1,10,25-26'},
   {q:'O que a resposta de Joás revela?',
    com:'Que um ídolo não se defende. Se Baal é deus, contenda por si (Jz 6:31). Elias faria o mesmo desafio no Carmelo (1Rs 18:27).', refs:'Jz 6:31; 1Rs 18:27'},
   {q:'O velo é um modelo para buscar a vontade de Deus?',
    ops:['Não: Deus já tinha falado; o velo mostra a paciência dele com a fé fraca','Sim: todo cristão deve pedir um sinal antes de decidir qualquer coisa','Sim: Deus só fala com clareza por meio de sinais como o orvalho e a lã'],
    com:'Gideão sabia o que Deus dissera: como disseste (Jz 6:36-37). O sinal foi bondade de Deus, não regra.', refs:'Jz 6:14-16,36-40'}
  ],
  comparar:{t:'o Espírito reveste', passagens:[
    {ref:'Jz 6:34', t:'O Espírito do Senhor revestiu a Gideão.'},
    {ref:'Lc 24:49', t:'Ficai, porém, na cidade de Jerusalém, até que do alto sejais revestidos de poder.'},
    {ref:'At 1:8', t:'Recebereis a virtude do Espírito Santo.'}],
   q:'O que essas passagens mostram?',
   com:'A força para a missão de Deus vem do Espírito que reveste, ontem e hoje.'},
  cristo:'Gideão precisou de sinais para crer e do Espírito para agir. Jesus, revestido do Espírito no batismo, venceu os ídolos e o próprio diabo (Lc 4:1-13). Ele é paciente com a nossa fé fraca e promete o Espírito para que sejamos suas testemunhas (At 1:8).',
  aplicar:['Que ídolo dentro de casa precisa ser derrubado esta semana?','Peça ao Pai que o revista do Espírito para uma tarefa concreta.']
 }});

/* ===================== Jz 7:1-8 ===================== */
CAPS.push({...ERA, id:'jz-08', title:'Juízes 7:1-8: os trezentos, o povo é demais', ref:'Jz 7:1-8',
 scenes:[
  {place:'Junto à fonte de Harode', ref:'Jz 7:1-2', bg:'tabor', cue:'sonho', flags:{gente:[{...GID, x:140},...POVO.slice(0,2).map((h,i) => ({...h, x:210 + i*50}))]},
   hot:[{n:'demais',x:300,y:240,label:'A minha mão me livrou?'}], beats:[
    {nar:'Então, Jerubaal, que é Gideão, se levantou de madrugada, e todo o povo que com ele havia, e se acamparam junto à fonte de Harode.', ref:'Jz 7:1'},
    {who:'O Senhor', t:'Muito é o povo que está contigo, para eu dar os midianitas em sua mão; a fim de que Israel se não glorie contra mim, dizendo: A minha mão me livrou.', ref:'Jz 7:2'},
    {game:'lacuna', w:'glorie', ops:['canse','perca']},
    {game:'texto', q:'Por que Deus achou o exército grande demais?', ops:['Para Israel não se gloriar como se tivesse vencido sozinho','Porque faltava comida','Porque Midiã era pequeno'], ref:'Jz 7:2', tip:'A glória é de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Quem for medroso volte', ref:'Jz 7:3', bg:'tabor', cue:'luto', flags:{gente:POVO},
   hot:[{n:'medo',x:300,y:240,label:'Vinte e dois mil voltaram'}], beats:[
    {who:'O Senhor', t:'Apregoa aos ouvidos do povo, dizendo: Quem for medroso e tímido volte e retire-se apressadamente das montanhas de Gileade.', ref:'Jz 7:3'},
    {game:'lacuna', w:'medroso', ops:['velho','cansado']},
    {nar:'Então, voltaram do povo vinte e dois mil, e dez mil ficaram.', ref:'Jz 7:3'},
    {game:'texto', q:'Quantos ficaram depois da primeira prova?', ops:['Dez mil','Trezentos','Trinta e dois mil'], ref:'Jz 7:3', tip:'Vinte e dois mil voltaram.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os que lamberam a água', ref:'Jz 7:4-8', bg:'tabor', cue:'alianca', flags:{gente:[{...GID, x:160},{id:'povo',nm:'Um dos trezentos',r:'laA',x:240}]},
   hot:[{n:'trezentos',x:300,y:240,label:'Com estes trezentos'}], beats:[
    {nar:'E foi o número dos que lamberam, levando a mão à boca, trezentos homens; e todo o resto do povo se abaixou de joelhos a beber as águas.', ref:'Jz 7:6'},
    {who:'O Senhor', t:'Com estes trezentos homens que lamberam a água vos livrarei e darei os midianitas na tua mão.', ref:'Jz 7:7'},
    {game:'lacuna', w:'trezentos', ops:['mil','setenta']},
    {game:'ordem', prompt:'Ponha a redução do exército em ordem.', items:['Trinta e dois mil se ajuntam','O Senhor: o povo é demais','Os medrosos voltam: ficam dez mil','A prova da água','Ficam trezentos'], ref:'Jz 7:1-8', done:'Deus tirou noventa e nove de cada cem para que ninguém duvidasse de quem venceu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'A fim de que Israel se não glorie contra mim, dizendo: A minha mão me livrou', ref:'Jz 7:2'}
  ]}
 ],
 notes:{
  demais:{tipo:'teo', t:'A minha mão me livrou?', p:['Gideão tinha trinta e dois mil homens contra um exército "como gafanhotos" (Jz 7:3,12). E Deus disse: é gente demais (Jz 7:2).','O perigo não era perder, era ganhar e roubar a glória. Henry diz que Deus providencia que o louvor da vitória seja todo dele. Paulo diria: para que nenhuma carne se glorie perante ele (1Co 1:29).'], src:'Dt 8:17-18; Jz 7:2; 1Co 1:27-31; Matthew Henry, Comentário sobre Juízes 7.'},
  medo:{tipo:'hist', t:'Vinte e dois mil voltaram', p:['A lei já mandava que o medroso voltasse para casa, para não desanimar os irmãos (Dt 20:8). Mais de dois terços foram embora (Jz 7:3).','Harode quer dizer "tremor". Junto à fonte do tremor, Deus separou os que tremiam. Gideão, que também tinha medo, ficou: o medo não desqualifica quem obedece.'], src:'Dt 20:8; Jz 7:3,10.'},
  trezentos:{tipo:'teo', t:'Com estes trezentos', p:['A prova da água não media coragem nem técnica; o texto só diz que trezentos lamberam levando a mão à boca (Jz 7:5-6). O critério foi de Deus, para escolher um grupo pequeno.','Trezentos contra cerca de cento e trinta e cinco mil (Jz 8:10): a vitória não poderia ser explicada por força humana. Não por força, nem por violência, mas pelo meu Espírito (Zc 4:6).'], src:'Jz 7:4-8; 8:10; 1Sm 14:6; Zc 4:6.'}
 },
 endTitle:'Os trezentos', endText:'Gideão acampou junto à fonte de Harode com trinta e dois mil homens. Deus disse: é gente demais, para que Israel não diga que se livrou sozinho. Os medrosos voltaram, e ficaram dez mil. Na prova da água, só trezentos lamberam levando a mão à boca. Deus disse: com estes trezentos vos livrarei.',
 events:[['Junto à fonte de Harode','Jz 7:1'],['O povo é demais','Jz 7:2'],['Os medrosos voltam','Jz 7:3'],['Ficam dez mil','Jz 7:3'],['A prova da água','Jz 7:5'],['Com estes trezentos','Jz 7:7']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Para que nenhuma carne se glorie perante ele.','1Co 1:29'],['Aquele que se gloria glorie-se no Senhor.','1Co 1:31'],['Não temas, ó pequeno rebanho.','Lc 12:32']]},
 promessa:{t:'Deus salva com poucos, para que a glória seja dele', ref:'Jz 7:2,7'},
 versiculo:{v:'A fim de que Israel se não glorie contra mim, dizendo: A minha mão me livrou', ref:'Jz 7:2'},
 conversa:['Por que Deus reduziu o exército? (Jz 7:2)','Quantos voltaram com medo? (Jz 7:3)','Com quantos Deus prometeu livrar? (Jz 7:7)'],
 read:'Leiam Juízes 7:1-8 e 1 Coríntios 1:26-31. Perguntem: onde eu tenho dito "a minha mão me livrou"?',
 estudo:{
  leitura:'Deuteronômio 8:17-18; 20:8; Juízes 7:1-8; 1 Samuel 14:6; 1 Coríntios 1:26-31',
  interpretar:[
   {q:'Qual era o perigo de vencer com trinta e dois mil?',
    ops:['Israel atribuir a vitória a si mesmo','Faltar comida e água para tantos soldados','Os midianitas fugirem antes da batalha'],
    com:'A fim de que Israel se não glorie contra mim (Jz 7:2). O orgulho é inimigo pior que Midiã.', refs:'Jz 7:2; Dt 8:17'},
   {q:'O que a prova da água significa?',
    com:'O texto não diz que os trezentos eram melhores soldados. Era o critério de Deus para deixar um grupo pequeno, e assim a vitória seria claramente dele (Jz 7:4-7).', refs:'Jz 7:4-7'},
   {q:'O que Jônatas disse que ecoa esta história?',
    ops:['Para o Senhor nenhum impedimento há de livrar com muitos ou com poucos','Melhor é obedecer do que sacrificar, e atender é melhor do que a gordura','Os que com lágrimas semeiam com alegria colherão os seus frutos'],
    com:'Para o Senhor nenhum impedimento há de livrar com muitos ou com poucos (1Sm 14:6).', refs:'1Sm 14:6; Jz 7:7'}
  ],
  comparar:{t:'a glória é de Deus', passagens:[
    {ref:'Jz 7:2', t:'A fim de que Israel se não glorie contra mim.'},
    {ref:'Sl 115:1', t:'Não a nós, Senhor, não a nós, mas ao teu nome dá glória.'},
    {ref:'2Co 4:7', t:'Temos, porém, esse tesouro em vasos de barro, para que a excelência do poder seja de Deus.'}],
   q:'O que essas passagens mostram?',
   com:'Deus usa o pequeno e o frágil para que ninguém confunda a glória dele com a nossa.'},
  cristo:'Deus tirou de Gideão quase todos os homens, para que a vitória fosse claramente dele. Na cruz, Jesus ficou sozinho, abandonado por todos, e ali venceu (Mc 14:50; Cl 2:15). A salvação é obra dele inteira, para que quem se gloria se glorie no Senhor (1Co 1:30-31).',
  aplicar:['Que recurso (dinheiro, talento, contatos) você tem usado como motivo de orgulho?','Agradeça por algo que Deus fez quando você tinha "trezentos" em vez de "trinta mil".']
 }});

/* ===================== Jz 7:9-25 ===================== */
CAPS.push({...ERA, id:'jz-09', title:'Juízes 7:9-25: cântaros e tochas, espada do Senhor e de Gideão', ref:'Jz 7:9-25',
 scenes:[
  {place:'O sonho no arraial', ref:'Jz 7:9-15', bg:'eira', cue:'sonho', flags:{noite:true, gente:[{...GID, x:140},{id:'pura',nm:'Pura',r:'laA',x:200},{id:'midianita',nm:'Midianita',r:'laD',x:280}]},
   hot:[{n:'sonho',x:300,y:240,label:'Um pão de cevada'}], beats:[
    {who:'O Senhor', t:'Levanta-te e desce ao arraial, porque o tenho dado na tua mão. E, se ainda temes descer, desce tu e teu moço Pura.', ref:'Jz 7:9-10'},
    {who:'O midianita', t:'Eis que tive um sonho: um pão de cevada torrado rodava pelo arraial dos midianitas e chegou até à tenda e a feriu, e caiu. Não é isto outra coisa, senão a espada de Gideão.', ref:'Jz 7:13-14'},
    {game:'lacuna', w:'cevada', ops:['trigo','mel']},
    {nar:'Ouvindo, pois, Gideão a narração do sonho e a sua explicação, adorou; e voltou ao arraial de Israel.', ref:'Jz 7:15'},
    {game:'texto', q:'O que Gideão fez ao ouvir o sonho?', ops:['Adorou a Deus','Fugiu','Pediu outro sinal'], ref:'Jz 7:15', tip:'Antes da batalha, adoração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Cântaros quebrados', ref:'Jz 7:16-22', bg:'eira', cue:'abraao', flags:{noite:true, tochas:true, gente:[{...GID, x:200}]},
   hot:[{n:'cantaros',x:300,y:240,label:'Luz em vasos de barro'}], beats:[
    {nar:'Gideão deu a cada um trombetas e cântaros vazios, com tochas acesas dentro. Tocaram as trombetas, quebraram os cântaros e clamaram:', ref:'Jz 7:16,20'},
    {who:'O povo', t:'Espada do Senhor e de Gideão!', ref:'Jz 7:20'},
    {game:'lacuna', w:'Espada', ops:['Coroa','Glória']},
    {nar:'E ficou-se cada um no seu lugar ao redor do arraial; e o Senhor tornou a espada de um contra o outro, e isto em todo o arraial.', ref:'Jz 7:21-22'},
    {game:'texto', q:'Quem fez os midianitas se matarem entre si?', ops:['O Senhor','Os trezentos com espadas','Os efraimitas'], ref:'Jz 7:22', tip:'Os trezentos ficaram parados no seu lugar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Orebe e Zeebe', ref:'Jz 7:23-25', bg:'jordao', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'orebe',x:300,y:240,label:'Os vaus do Jordão'}], beats:[
    {nar:'Gideão chamou Efraim para tomar os vaus do Jordão; e prenderam os dois príncipes dos midianitas, Orebe e Zeebe.', ref:'Jz 7:24-25'},
    {game:'lacuna', w:'Efraim', ops:['Judá','Dã']},
    {game:'ordem', prompt:'Ponha a noite da vitória em ordem.', items:['Gideão desce com Pura ao arraial','O sonho do pão de cevada','Gideão adora','Trombetas, cântaros e tochas','Espada do Senhor e de Gideão!','Os midianitas fogem e se ferem'], ref:'Jz 7:9-22', done:'Deus encorajou o medroso, e a vitória veio com barro quebrado e luz.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Espada do Senhor e de Gideão!', ref:'Jz 7:20'}
  ]}
 ],
 notes:{
  sonho:{tipo:'teo', t:'Um pão de cevada', p:['Deus conhecia o medo de Gideão e ofereceu ajuda antes que ele pedisse: se ainda temes, desce com Pura (Jz 7:10). No arraial, ele ouviu um soldado inimigo contar um sonho e o outro explicá-lo (Jz 7:13-14).','O pão de cevada era comida de pobre: Israel, humilde e pequeno. Até os midianitas sabiam que Deus estava com Gideão. A primeira resposta de Gideão foi adorar (Jz 7:15).'], src:'Jz 7:9-15; Rt 2:17; Jo 6:9.'},
  cantaros:{tipo:'teo', t:'Luz em vasos de barro', p:['Trezentos homens, três grupos, trombetas numa mão e cântaros com tochas na outra (Jz 7:16-20). Na troca da guarda, o barulho e as luzes de todos os lados fizeram o inimigo pensar que era um exército enorme.','Eles não atacaram: ficaram cada um no seu lugar, e o Senhor fez o resto (Jz 7:21-22). Henry vê aqui uma figura do evangelho: luz saindo de vasos de barro; e diz que o evangelho é uma espada não na mão, mas na boca.'], src:'Jz 7:16-22; 2Co 4:6-7; Ef 6:17; Matthew Henry, Comentário sobre Juízes 7.'},
  orebe:{tipo:'hist', t:'Os vaus do Jordão', p:['Gideão chamou Naftali, Aser, Manassés e Efraim para perseguir os fugitivos; Efraim tomou os vaus do Jordão e matou os príncipes Orebe ("corvo") e Zeebe ("lobo") (Jz 7:23-25).','Séculos depois, Isaías lembraria "o dia dos midianitas" como modelo do livramento que viria com um menino (Is 9:4-6).'], src:'Jz 7:23-25; Sl 83:11; Is 9:4; 10:26.'}
 },
 endTitle:'Espada do Senhor e de Gideão', endText:'Deus sabia que Gideão ainda tinha medo e o mandou ouvir o arraial inimigo. Um midianita contou um sonho de um pão de cevada derrubando a tenda, e o outro disse: é a espada de Gideão. Gideão adorou. À noite, os trezentos tocaram as trombetas, quebraram os cântaros, mostraram as tochas e gritaram: espada do Senhor e de Gideão! Ficaram parados, e o Senhor fez os midianitas se ferirem entre si.',
 events:[['Desce ao arraial','Jz 7:9'],['O sonho do pão de cevada','Jz 7:13'],['Gideão adora','Jz 7:15'],['Trombetas, cântaros e tochas','Jz 7:16'],['Espada do Senhor e de Gideão!','Jz 7:20'],['Orebe e Zeebe','Jz 7:25']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Temos, porém, esse tesouro em vasos de barro.','2Co 4:7'],['A espada do Espírito, que é a palavra de Deus.','Ef 6:17'],['Assim resplandeça a vossa luz diante dos homens.','Mt 5:16']]},
 promessa:{t:'Deus encoraja o medroso e vence por ele', ref:'Jz 7:9-15'},
 versiculo:{v:'Espada do Senhor e de Gideão!', ref:'Jz 7:20'},
 conversa:['Que sonho o midianita teve? (Jz 7:13)','O que havia dentro dos cântaros? (Jz 7:16)','O que os trezentos gritaram? (Jz 7:20)'],
 read:'Leiam Juízes 7:9-22 e 2 Coríntios 4:6-7. Perguntem: que "cântaro" Deus precisa quebrar em mim para a luz aparecer?',
 estudo:{
  leitura:'Juízes 7:9-25; Isaías 9:2-6; 2 Coríntios 4:6-10; Efésios 6:17',
  interpretar:[
   {q:'Por que Deus mandou Gideão ouvir o sonho?',
    ops:['Para fortalecer a fé de um homem com medo','Para que ele aprendesse a interpretar sonhos','Para saber quantos soldados havia no arraial'],
    com:'Se ainda temes descer... e ouvirás o que dizem; e então tuas mãos se esforçarão (Jz 7:10-11).', refs:'Jz 7:9-11'},
   {q:'Por que a vitória com cântaros e tochas é tão estranha?',
    com:'Os trezentos nem atacaram: ficaram no lugar, e o Senhor virou a espada dos inimigos uns contra os outros (Jz 7:21-22). Nenhuma estratégia humana explica.', refs:'Jz 7:16-22'},
   {q:'O que os cântaros quebrados ilustram para o cristão?',
    ops:['A luz de Deus brilhando através de vasos frágeis','O pecado que quebra a vida e apaga toda a luz','A força humana que se impõe pelo barulho'],
    com:'Temos esse tesouro em vasos de barro, para que a excelência do poder seja de Deus (2Co 4:7).', refs:'2Co 4:6-7'}
  ],
  comparar:{t:'o dia dos midianitas', passagens:[
    {ref:'Jz 7:22', t:'O Senhor tornou a espada de um contra o outro.'},
    {ref:'Is 9:4', t:'Tu quebraste o jugo... como no dia dos midianitas.'},
    {ref:'Is 9:6', t:'Porque um menino nos nasceu, um filho se nos deu.'}],
   q:'O que essas passagens mostram?',
   com:'Isaías usou a vitória de Gideão para anunciar uma vitória maior, trazida por um menino.'},
  cristo:'A vitória de Gideão veio quando os cântaros se quebraram e a luz apareceu. Isaías lembrou "o dia dos midianitas" ao anunciar o Menino que quebraria o jugo (Is 9:4-6). Em Cristo, o corpo foi quebrado e dele brilhou a luz que vence as trevas; e ele põe essa luz em vasos de barro como nós (2Co 4:6-7).',
  aplicar:['Em que fraqueza sua Deus pode mostrar a luz dele esta semana?','Use a "espada na boca": compartilhe hoje uma palavra de Deus com alguém.']
 }});

/* ===================== Jz 8 ===================== */
CAPS.push({...ERA, id:'jz-10', title:'Juízes 8: Sucote, Penuel e o éfode de Gideão', ref:'Jz 8',
 scenes:[
  {place:'Cansados, mas perseguindo', ref:'Jz 8:1-21', bg:'estrada', cue:'abraao', flags:{gente:[{...GID, x:140},...POVO.slice(0,2).map((h,i) => ({...h, x:210 + i*50}))]},
   hot:[{n:'sucote',x:300,y:240,label:'Pão para os cansados'}], beats:[
    {who:'Os efraimitas', t:'Que é isto que nos fizeste, que nos não chamaste quando foste pelejar contra os midianitas?', ref:'Jz 8:1'},
    {who:'Gideão', t:'Não são, porventura, os rabiscos de Efraim melhores do que a vindima de Abiezer?', ref:'Jz 8:2'},
    {game:'lacuna', w:'rabiscos', ops:['muros','carros']},
    {nar:'E chegou Gideão ao Jordão, e passou com os trezentos homens que com ele estavam, cansados, mas ainda perseguindo. Os homens de Sucote e de Penuel lhes negaram pão.', ref:'Jz 8:4-8'},
    {game:'texto', q:'Como Gideão acalmou os efraimitas?', ops:['Com uma resposta branda que honrou o que eles fizeram','Ameaçando-os','Dando-lhes ouro'], ref:'Jz 8:2-3', tip:'A resposta branda desvia o furor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor sobre vós dominará', ref:'Jz 8:22-23', bg:'siquem', cue:'alianca', flags:{gente:[{...GID, x:150},...POVO.slice(0,2).map((h,i) => ({...h, x:230 + i*50}))]},
   hot:[{n:'rei',x:300,y:240,label:'Domina sobre nós'}], beats:[
    {who:'Os homens', t:'Domina sobre nós, tanto tu como teu filho e o filho de teu filho; porquanto nos livraste da mão dos midianitas.', ref:'Jz 8:22'},
    {who:'Gideão', t:'Sobre vós eu não dominarei, nem tampouco meu filho sobre vós dominará; o Senhor sobre vós dominará.', ref:'Jz 8:23'},
    {game:'lacuna', w:'dominará', ops:['julgará','fugirá']},
    {game:'texto', q:'Por que Gideão recusou ser rei?', ops:['Porque o Senhor era o rei de Israel','Porque estava cansado','Porque não tinha filhos'], ref:'Jz 8:23', tip:'Quem livrou foi o Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O éfode em Ofra', ref:'Jz 8:24-35', bg:'siquem', cue:'luto', flags:{altar:true, gente:POVO},
   hot:[{n:'efode',x:300,y:240,label:'Por tropeço'}], beats:[
    {nar:'E fez Gideão dele um éfode e pô-lo na sua cidade, em Ofra; e todo o Israel se prostituiu ali após ele; e foi por tropeço a Gideão e à sua casa.', ref:'Jz 8:27'},
    {game:'lacuna', w:'tropeço', ops:['bênção','memória']},
    {nar:'E sucedeu que, como Gideão faleceu, os filhos de Israel tornaram a se prostituir após os baalins; e não se lembraram do Senhor, seu Deus, que os livrara da mão de todos os seus inimigos.', ref:'Jz 8:33-34'},
    {game:'ordem', prompt:'Ponha o fim da vida de Gideão em ordem.', items:['Gideão acalma Efraim','Sucote e Penuel negam pão','Zeba e Zalmuna são presos','Gideão recusa a coroa','Faz um éfode com o ouro','Israel volta aos baalins'], ref:'Jz 8', done:'Gideão começou derrubando um ídolo e terminou deixando outro. A vitória não garantiu a fidelidade.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor sobre vós dominará', ref:'Jz 8:23'}
  ]}
 ],
 notes:{
  sucote:{tipo:'teo', t:'Pão para os cansados', p:['Efraim reclamou por não ter sido chamado. Gideão respondeu com humildade, elogiando o feito deles (Jz 8:1-3): a resposta branda desvia o furor (Pv 15:1).','Já Sucote e Penuel, cidades de Israel, negaram pão aos trezentos "cansados, mas ainda perseguindo" (Jz 8:4-8), com medo de que Midiã voltasse. Gideão voltou e os castigou duramente (Jz 8:13-17). Quem fica neutro diante da obra de Deus não fica de fora das consequências.'], src:'Jz 8:1-17; Pv 15:1; Mt 25:40.'},
  rei:{tipo:'teo', t:'Domina sobre nós', p:['O povo quis fazer de Gideão o primeiro rei de uma dinastia (Jz 8:22). Henry nota que Gideão recusou o governo que o povo lhe ofereceu. A resposta é a melhor frase do livro: o Senhor sobre vós dominará (Jz 8:23).','Ainda assim, ele deu ao filho de uma concubina o nome Abimeleque, "meu pai é rei" (Jz 8:31). O nome preparou a tragédia do capítulo 9.'], src:'1Sm 8:7; Jz 8:22-23,31; Matthew Henry, Comentário sobre Juízes 8.'},
  efode:{tipo:'teo', t:'Por tropeço', p:['Com o ouro dos despojos, Gideão fez um éfode e o pôs em Ofra, longe do tabernáculo de Siló (Jz 8:24-27). Talvez quisesse consultar a Deus, mas o objeto virou culto: Israel se prostituiu ali.','Henry observa que esse éfode provavelmente tinha um terafim ligado a ele, como de costume. Morto Gideão, o povo esqueceu o Senhor e não foi grato à casa dele (Jz 8:33-35). Uma vitória espiritual não protege contra a queda seguinte.'], src:'Êx 28:6-30; Jz 8:24-35; 1Co 10:12; Matthew Henry, Comentário sobre Juízes 8.'}
 },
 endTitle:'O Senhor sobre vós dominará', endText:'Gideão acalmou os efraimitas com uma resposta humilde. Cansados, mas ainda perseguindo, os trezentos ficaram sem pão em Sucote e Penuel; Gideão prendeu os reis de Midiã e depois castigou as duas cidades. O povo quis fazê-lo rei, e ele respondeu: o Senhor sobre vós dominará. Mas, com o ouro dos despojos, fez um éfode que virou ídolo. Morto Gideão, Israel esqueceu o Senhor.',
 events:[['Efraim reclama','Jz 8:1'],['Os rabiscos de Efraim','Jz 8:2'],['Cansados, mas perseguindo','Jz 8:4'],['Zeba e Zalmuna presos','Jz 8:12'],['O Senhor sobre vós dominará','Jz 8:23'],['O éfode, por tropeço','Jz 8:27']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Aquele, pois, que cuida estar em pé, olhe não caia.','1Co 10:12'],['E não nos cansemos de fazer o bem.','Gl 6:9'],['O meu Reino não é deste mundo.','Jo 18:36']]},
 promessa:{t:'O Senhor é o rei do seu povo', ref:'Jz 8:23'},
 versiculo:{v:'O Senhor sobre vós dominará', ref:'Jz 8:23'},
 conversa:['Como Gideão acalmou Efraim? (Jz 8:2)','O que Gideão respondeu ao ser chamado a ser rei? (Jz 8:23)','O que o éfode virou? (Jz 8:27)'],
 read:'Leiam Juízes 8:22-35 e 1 Coríntios 10:12. Perguntem: depois de uma vitória, onde eu fico mais vulnerável?',
 estudo:{
  leitura:'Juízes 8; Provérbios 15:1; 1 Samuel 8:4-7; 1 Coríntios 10:12; Gálatas 6:9',
  interpretar:[
   {q:'O que a resposta de Gideão a Efraim ensina?',
    ops:['Que a humildade apaga a briga entre irmãos','Que o líder deve sempre castigar quem reclama','Que Efraim era a tribo mais fiel de Israel'],
    com:'Então, a sua ira se abrandou para com ele (Jz 8:3). A resposta branda desvia o furor (Pv 15:1).', refs:'Jz 8:1-3; Pv 15:1'},
   {q:'Por que "o Senhor sobre vós dominará" é tão importante?',
    com:'Porque reconhece que o rei de Israel era Deus (Jz 8:23). Mais tarde, pedir rei seria rejeitar a Deus (1Sm 8:7).', refs:'Jz 8:23; 1Sm 8:7'},
   {q:'Qual foi o erro de Gideão no fim?',
    ops:['Fazer um éfode que virou objeto de idolatria','Aceitar a coroa e reinar sobre todo o povo','Perder a última batalha contra os reis de Midiã'],
    com:'Todo o Israel se prostituiu ali após ele; e foi por tropeço a Gideão (Jz 8:27).', refs:'Jz 8:24-27'}
  ],
  comparar:{t:'depois da vitória', passagens:[
    {ref:'Jz 8:27', t:'E foi por tropeço a Gideão e à sua casa.'},
    {ref:'1Rs 19:4', t:'Basta; toma agora, ó Senhor, a minha alma.'},
    {ref:'1Co 10:12', t:'Aquele, pois, que cuida estar em pé, olhe não caia.'}],
   q:'O que essas passagens mostram?',
   com:'Os momentos depois de grandes vitórias pedem vigilância redobrada.'},
  cristo:'Gideão recusou a coroa, mas deixou um ídolo, e o povo esqueceu o Senhor. Jesus também recusou ser feito rei à força (Jo 6:15), porque o seu Reino não é deste mundo; mas ele não falhou no fim: terminou a obra na cruz e reina para sempre (Jo 19:30; Ap 11:15).',
  aplicar:['Continue "cansado, mas ainda perseguindo" na tarefa que Deus lhe deu.','Há algum "éfode" (algo bom que virou centro) na sua vida espiritual?']
 }});

/* ===================== Jz 9 ===================== */
CAPS.push({...ERA, id:'jz-11', title:'Juízes 9: Abimeleque e a fábula das árvores', ref:'Jz 9',
 scenes:[
  {place:'Setenta irmãos sobre uma pedra', ref:'Jz 9:1-6', bg:'siquem', cue:'luto', flags:{gente:[{...ABI, x:180},...POVO.slice(0,2).map((h,i) => ({...h, x:250 + i*50}))]},
   hot:[{n:'abimeleque',x:300,y:240,label:'Meu pai é rei'}], beats:[
    {nar:'Abimeleque, filho de Jerubaal, foi a Siquém, aos irmãos de sua mãe. Com setenta peças de prata do templo de Baal-Berite, alugou homens ociosos e levianos, e matou seus irmãos, setenta homens, sobre uma pedra.', ref:'Jz 9:1-5'},
    {game:'lacuna', w:'setenta', ops:['doze','sete']},
    {nar:'Escapou somente Jotão, o filho menor, porque se escondeu. E os cidadãos de Siquém fizeram rei a Abimeleque.', ref:'Jz 9:5-6'},
    {game:'texto', q:'Com que dinheiro Abimeleque pagou os assassinos?', ops:['Com prata do templo de Baal-Berite','Com o ouro de Gideão','Com tributos de Midiã'], ref:'Jz 9:4', tip:'Um reino comprado com o dinheiro de um ídolo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'No cume do Gerizim', ref:'Jz 9:7-21', bg:'siquem', cue:'sonho', flags:{gente:[{...JOTAO, x:200}]},
   hot:[{n:'fabula',x:300,y:240,label:'O espinheiro'}], beats:[
    {who:'Jotão', t:'Ouvi-me, cidadãos de Siquém, e Deus vos ouvirá. Foram uma vez as árvores a ungir para si um rei. A oliveira, a figueira e a videira recusaram. Então, disseram todas as árvores ao espinheiro: vem tu, e reina sobre nós.', ref:'Jz 9:7-14'},
    {who:'Jotão', t:'E disse o espinheiro: vinde e confiai-vos debaixo da minha sombra; mas, se não, saia fogo do espinheiro que consuma os cedros do Líbano.', ref:'Jz 9:15'},
    {game:'lacuna', w:'espinheiro', ops:['cedro','carvalho']},
    {game:'classificar', prompt:'Quem recusou e quem aceitou reinar?', cats:['Recusou','Aceitou'], ref:'Jz 9:8-15', done:'As árvores boas recusaram largar o seu fruto; só o espinheiro, que nada dá, quis reinar.', items:[
      {t:'A oliveira, por causa do seu óleo', c:'Recusou', ref:'Jz 9:9'},
      {t:'A figueira, por causa da sua doçura', c:'Recusou', ref:'Jz 9:11'},
      {t:'A videira, por causa do seu vinho', c:'Recusou', ref:'Jz 9:13'},
      {t:'O espinheiro', c:'Aceitou', ref:'Jz 9:15'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A pedra de moinho', ref:'Jz 9:22-57', bg:'gibeom', cue:'luto', flags:{fumaca:true, gente:[{...ABI, x:200}]},
   hot:[{n:'mo',x:300,y:240,label:'Deus fez tornar o mal'}], beats:[
    {nar:'Deus mandou um mau espírito entre Abimeleque e os cidadãos de Siquém. Abimeleque destruiu Siquém e queimou a torre; mas em Tebes uma mulher lançou um pedaço de uma mó sobre a cabeça de Abimeleque e quebrou-lhe o casco.', ref:'Jz 9:23,45-53'},
    {nar:'Assim, Deus fez tornar sobre Abimeleque o mal que tinha feito a seu pai, matando a seus setenta irmãos.', ref:'Jz 9:56'},
    {game:'lacuna', w:'tornar', ops:['esquecer','perdoar']},
    {game:'ordem', prompt:'Ponha a história de Abimeleque em ordem.', items:['Abimeleque mata setenta irmãos','Siquém o faz rei','Jotão conta a fábula no Gerizim','Um mau espírito entre ele e Siquém','Abimeleque queima a torre de Siquém','A mó em Tebes'], ref:'Jz 9', done:'Cumpriu-se a maldição de Jotão: o fogo saiu do espinheiro e queimou Siquém, e depois o espinheiro também caiu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Assim, Deus fez tornar sobre Abimeleque o mal que tinha feito', ref:'Jz 9:56'}
  ]}
 ],
 notes:{
  abimeleque:{tipo:'hist', t:'Meu pai é rei', p:['Abimeleque era filho de Gideão com uma concubina de Siquém (Jz 8:31). Usou o parentesco materno para convencer a cidade e foi pago com prata do templo de Baal-Berite, "o senhor da aliança" (Jz 9:1-4).','Siquém, onde Josué renovara a aliança com o Senhor (Js 24), agora financiava um assassino com o dinheiro de um ídolo. Escavações em Tell Balata mostram um grande templo-fortaleza da época, que muitos ligam à "torre de Siquém".'], src:'Js 24:1,25-26; Jz 8:31; 9:1-6,46.'},
  fabula:{tipo:'teo', t:'O espinheiro', p:['Jotão subiu ao Gerizim, o monte da bênção (Dt 11:29), e contou a primeira fábula da Bíblia: as árvores úteis recusaram reinar; só o espinheiro, que não dá fruto nem sombra, aceitou (Jz 9:8-15).','Henry diz que Jotão compara Abimeleque ao espinheiro, planta inútil cujo fim é ser queimada, e que governar envolve muito trabalho e cuidado. Quem só quer o poder é o menos apto para ele.'], src:'Dt 11:29; Jz 9:7-21; 2Rs 14:9; Matthew Henry, Comentário sobre Juízes 9.'},
  mo:{tipo:'teo', t:'Deus fez tornar o mal', p:['Três anos depois, Deus enviou discórdia entre Abimeleque e Siquém (Jz 9:22-23). Abimeleque arrasou a cidade e queimou mil pessoas na torre (Jz 9:45-49): o fogo saiu do espinheiro, como Jotão dissera.','Em Tebes, uma mulher atirou um pedaço de mó do alto da torre e o feriu de morte (Jz 9:53). O texto conclui: Deus fez tornar o mal sobre Abimeleque e sobre Siquém, e veio a maldição de Jotão (Jz 9:56-57).'], src:'Jz 9:22-57; 2Sm 11:21; Gl 6:7.'}
 },
 endTitle:'O espinheiro', endText:'Abimeleque, filho de Gideão, quis o que o pai recusou. Pagou homens com prata de um templo de Baal e matou setenta irmãos sobre uma pedra; só Jotão escapou. Do alto do Gerizim, Jotão contou a fábula: as árvores boas recusaram reinar, e só o espinheiro aceitou, ameaçando com fogo. Três anos depois, Deus trouxe discórdia; Abimeleque queimou Siquém e morreu atingido por uma pedra de moinho lançada por uma mulher.',
 events:[['Setenta irmãos mortos','Jz 9:5'],['Siquém faz rei a Abimeleque','Jz 9:6'],['A fábula de Jotão','Jz 9:8'],['O espinheiro aceita','Jz 9:15'],['A torre de Siquém queimada','Jz 9:49'],['A mó em Tebes','Jz 9:53']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Qualquer que entre vós quiser ser grande, será vosso serviçal.','Mc 10:43'],['Por seus frutos os conhecereis.','Mt 7:16'],['Tudo o que o homem semear, isso também ceifará.','Gl 6:7']]},
 promessa:{t:'Deus não deixa o mal sem resposta', ref:'Jz 9:56-57'},
 versiculo:{v:'Assim, Deus fez tornar sobre Abimeleque o mal que tinha feito', ref:'Jz 9:56'},
 conversa:['Quantos irmãos Abimeleque matou? (Jz 9:5)','Que árvore aceitou reinar? (Jz 9:15)','Como Abimeleque morreu? (Jz 9:53)'],
 read:'Leiam Juízes 9:7-21,56 e Mateus 7:15-20. Perguntem: eu quero liderar para dar fruto ou para ter poder?',
 estudo:{
  leitura:'Juízes 8:29 – 9:57; Mateus 7:15-20; 20:25-28; Gálatas 6:7-8',
  interpretar:[
   {q:'O que a fábula de Jotão diz sobre Abimeleque?',
    ops:['Que ele era um espinheiro inútil que só traria fogo','Que ele era uma videira boa que todos rejeitaram','Que ele era o cedro mais alto e forte do Líbano'],
    com:'As árvores frutíferas recusaram; só o espinheiro aceitou, e ameaçou com fogo (Jz 9:8-15).', refs:'Jz 9:8-15'},
   {q:'Como a fábula se cumpriu?',
    com:'Saiu fogo do espinheiro: Abimeleque queimou Siquém (Jz 9:49). Depois saiu fogo de Siquém contra ele: morreu em Tebes (Jz 9:53).', refs:'Jz 9:20,49,53-57'},
   {q:'O que o fim de Abimeleque mostra sobre Deus?',
    ops:['Que Deus faz o mal voltar sobre quem o pratica','Que Deus se esquece dos crimes depois de três anos','Que Deus castiga também quem não fez nada de mal'],
    com:'Deus fez tornar sobre Abimeleque o mal que fizera (Jz 9:56).', refs:'Jz 9:23-24,56-57'}
  ],
  comparar:{t:'liderança', passagens:[
    {ref:'Jz 9:15', t:'Vinde e confiai-vos debaixo da minha sombra.'},
    {ref:'Mt 20:26', t:'Qualquer que, entre vós, quiser ser grande, que seja vosso serviçal.'},
    {ref:'Jo 10:11', t:'Eu sou o bom Pastor; o bom Pastor dá a sua vida pelas ovelhas.'}],
   q:'O que essas passagens mostram?',
   com:'O espinheiro promete sombra e traz fogo; o Bom Pastor dá a própria vida.'},
  cristo:'Abimeleque matou os irmãos para reinar e prometeu uma sombra que não existia. Jesus é o oposto: o Rei que deu a vida pelos irmãos (Hb 2:11-12) e que realmente abriga debaixo das suas asas (Mt 23:37). Ele é a videira que dá fruto, não o espinheiro que queima (Jo 15:5).',
  aplicar:['Avalie uma área de liderança sua: você serve ou quer ser servido?','Ore por líderes da igreja e do país, para que sejam árvores de fruto.']
 }});

/* ===================== Jz 10:6 – 11:28 ===================== */
CAPS.push({...ERA, id:'jz-12', title:'Juízes 10:6 – 11:28: Israel clama; Jefté, o filho rejeitado', ref:'Jz 10:6 – 11:28',
 scenes:[
  {place:'Deixamos o nosso Deus', ref:'Jz 10:6-16', bg:'mispe', cue:'luto', flags:{gente:POVO},
   hot:[{n:'arrependimento',x:300,y:240,label:'Tiraram os deuses alheios'}], beats:[
    {nar:'Os filhos de Israel serviram aos baalins, a Astarote e aos deuses de sete povos; e deixaram ao Senhor e não o serviram. Os filisteus e os amonitas os oprimiram dezoito anos.', ref:'Jz 10:6-8'},
    {who:'Os filhos de Israel', t:'Pecamos; faze-nos conforme tudo quanto te parecer bem aos teus olhos; tão somente te rogamos que nos livres neste dia.', ref:'Jz 10:15'},
    {game:'lacuna', w:'Pecamos', ops:['Lutamos','Vencemos']},
    {nar:'E tiraram os deuses alheios do meio de si e serviram ao Senhor; então, se angustiou a sua alma por causa da desgraça de Israel.', ref:'Jz 10:16'},
    {game:'texto', q:'O que mostrou que o arrependimento era real?', ops:['Tiraram os deuses alheios e serviram ao Senhor','Choraram muito','Ofereceram muitos sacrifícios'], ref:'Jz 10:16', tip:'Não só palavras: mudança.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O filho expulso', ref:'Jz 11:1-11', bg:'tendas', cue:'sonho', flags:{gente:[{...JEF, x:150},{id:'anciao',nm:'Ancião de Gileade',k:'old',r:'laD',x:240}]},
   hot:[{n:'jefte',x:300,y:240,label:'Não herdarás'}], beats:[
    {nar:'Era, então, Jefté, o gileadita, valente e valoroso, porém filho de uma prostituta. Seus irmãos o expulsaram, dizendo: não herdarás em casa de nosso pai. Então, Jefté fugiu e habitou na terra de Tobe.', ref:'Jz 11:1-3'},
    {game:'lacuna', w:'expulsaram', ops:['abençoaram','coroaram']},
    {who:'Os anciãos de Gileade', t:'Vem e sê nosso chefe, para que combatamos contra os filhos de Amom.', ref:'Jz 11:6'},
    {who:'Jefté', t:'Porventura, não me aborrecestes a mim e não me expulsastes da casa de meu pai? Por que, pois, agora viestes a mim, quando estais em aperto?', ref:'Jz 11:7'},
    {game:'texto', q:'Quem os anciãos chamaram para livrá-los?', ops:['O irmão que eles mesmos tinham expulsado','Um rei estrangeiro','Um sacerdote de Siló'], ref:'Jz 11:1-7', tip:'A pedra rejeitada.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor, que é juiz', ref:'Jz 11:12-28', bg:'mispe', cue:'alianca', flags:{gente:[{...JEF, x:200}]},
   hot:[{n:'juiz',x:300,y:240,label:'Trezentos anos'}], beats:[
    {nar:'Jefté enviou mensageiros ao rei de Amom e contou a história: Israel não tomou a terra de Amom; o Senhor deu a terra dos amorreus a Israel, e há trezentos anos Israel habita nela.', ref:'Jz 11:12-26'},
    {who:'Jefté', t:'O Senhor, que é juiz, julgue hoje entre os filhos de Israel e os filhos de Amom.', ref:'Jz 11:27'},
    {game:'lacuna', w:'juiz', ops:['rei','pai']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Israel serve a muitos deuses','Amom oprime Gileade','Israel confessa e tira os ídolos','Os irmãos expulsam Jefté','Os anciãos chamam Jefté','Jefté apela ao Senhor, o Juiz'], ref:'Jz 10:6 – 11:28', done:'O Senhor ouviu o arrependimento e levantou como libertador justamente o rejeitado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor, que é juiz, julgue hoje', ref:'Jz 11:27'}
  ]}
 ],
 notes:{
  arrependimento:{tipo:'teo', t:'Tiraram os deuses alheios', p:['O texto lista sete grupos de deuses que Israel adorou (Jz 10:6): a idolatria chegou ao auge. Deus respondeu com dureza: clamai aos deuses que escolhestes (Jz 10:14).','Desta vez houve mais que choro: tiraram os deuses e serviram ao Senhor (Jz 10:16). Henry diz que o arrependimento verdadeiro não é só pelo pecado, mas é deixar o pecado; e que nunca se busca em vão a misericórdia de Deus. E a alma do Senhor se angustiou pela miséria deles.'], src:'Jz 10:6-16; Is 63:9; Os 11:8; Matthew Henry, Comentário sobre Juízes 10.'},
  jefte:{tipo:'hist', t:'Não herdarás', p:['Jefté era filho de Gileade com uma prostituta. Os irmãos legítimos o expulsaram para não dividir a herança (Jz 11:1-2). Em Tobe, ao norte, juntou um bando de homens sem posses (Jz 11:3).','Henry lembra que ninguém deve ser culpado pela sua origem. Quando Amom atacou, os anciãos que o rejeitaram foram buscá-lo. Jefté fez o acordo diante do Senhor, em Mispa (Jz 11:9-11).'], src:'Jz 11:1-11; Sl 118:22; Hb 11:32; Matthew Henry, Comentário sobre Juízes 11.'},
  juiz:{tipo:'hist', t:'Trezentos anos', p:['Antes da guerra, Jefté tentou a diplomacia e mostrou que conhecia a história de Números 20–22: Israel pediu passagem, foi atacado por Seom e recebeu a terra do Senhor (Jz 11:14-23).','Ele disse que Israel morava ali havia trezentos anos (Jz 11:26), dado usado no debate sobre a data do Êxodo. E deixou a causa com o Senhor, o verdadeiro Juiz (Jz 11:27).'], src:'Nm 20:14-21; 21:21-35; Jz 11:12-28; 1Rs 6:1.'}
 },
 endTitle:'O filho rejeitado', endText:'Israel serviu a deuses de sete povos e foi oprimido por Amom e pelos filisteus. Quando clamaram, Deus respondeu: clamai aos deuses que escolhestes. Então confessaram, tiraram os ídolos e serviram ao Senhor, e a alma de Deus se angustiou pela miséria deles. Os anciãos de Gileade foram buscar Jefté, o valente que os irmãos tinham expulsado. Antes da guerra, ele contou ao rei de Amom a história de Israel e deixou a causa com o Senhor, que é juiz.',
 events:[['Sete povos, muitos deuses','Jz 10:6'],['Pecamos; livra-nos','Jz 10:15'],['Tiraram os deuses alheios','Jz 10:16'],['Jefté expulso','Jz 11:2'],['Vem e sê nosso chefe','Jz 11:6'],['O Senhor, que é juiz','Jz 11:27']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A pedra que os edificadores rejeitaram, essa foi posta por cabeça de esquina.','Mt 21:42'],['Veio para o que era seu, e os seus não o receberam.','Jo 1:11'],['Porque a tristeza segundo Deus opera arrependimento para a salvação.','2Co 7:10']]},
 promessa:{t:'Deus se compadece de quem deixa os ídolos e volta para ele', ref:'Jz 10:16'},
 versiculo:{v:'O Senhor, que é juiz, julgue hoje', ref:'Jz 11:27'},
 conversa:['O que Israel tirou do meio de si? (Jz 10:16)','Por que Jefté foi expulso? (Jz 11:2)','A quem Jefté entregou a causa? (Jz 11:27)'],
 read:'Leiam Juízes 10:10-16 e 11:1-11. Perguntem: há alguém que eu rejeitei e que Deus pode estar levantando?',
 estudo:{
  leitura:'Números 21:21-35; Juízes 10:6 – 11:28; Salmo 118:22-23; Isaías 63:9; Mateus 21:42',
  interpretar:[
   {q:'O que diferencia este arrependimento do choro de Boquim?',
    ops:['Desta vez tiraram os ídolos e serviram ao Senhor','Desta vez choraram mais alto e por mais tempo','Desta vez pediram um rei como o das nações'],
    com:'E tiraram os deuses alheios do meio de si e serviram ao Senhor (Jz 10:16). Arrependimento é mudar de senhor.', refs:'Jz 2:4-5; 10:16'},
   {q:'O que significa "se angustiou a sua alma"?',
    com:'Deus não é frio diante do sofrimento do seu povo, mesmo quando é consequência do pecado deles. Em toda a angústia deles ele foi angustiado (Is 63:9).', refs:'Jz 10:16; Is 63:9'},
   {q:'Que padrão bíblico aparece na história de Jefté?',
    ops:['O rejeitado pelos irmãos se torna o libertador','O filho mais velho recebe sempre a melhor parte','O homem rico é escolhido para salvar os pobres'],
    com:'Como José, rejeitado pelos irmãos e depois o salvador deles (Gn 45:5-7), e como Cristo, a pedra rejeitada (Mt 21:42).', refs:'Gn 37; 45:5-7; Jz 11:1-11; Mt 21:42'}
  ],
  comparar:{t:'o rejeitado que salva', passagens:[
    {ref:'Jz 11:7', t:'Não me expulsastes da casa de meu pai? Por que agora viestes a mim?'},
    {ref:'Sl 118:22', t:'A pedra que os edificadores rejeitaram tornou-se cabeça de esquina.'},
    {ref:'Jo 1:11-12', t:'Os seus não o receberam. Mas a todos quantos o receberam deu-lhes o poder de serem feitos filhos de Deus.'}],
   q:'O que essas passagens mostram?',
   com:'Deus costuma salvar pelo rejeitado, e em Cristo isso chega ao auge.'},
  cristo:'Jefté foi expulso pelos irmãos e depois chamado para salvá-los. Jesus veio para os seus, e os seus não o receberam; foi rejeitado e crucificado, e é exatamente por ele que somos salvos (Jo 1:11-12; At 4:11-12). E, diferente de Jefté, ele recebe de volta todos os que o rejeitaram e se arrependem.',
  aplicar:['Que "deus alheio" você precisa tirar do meio da sua casa, e não só lamentar?','Procure alguém que foi rejeitado e mostre a graça de Cristo a essa pessoa.']
 }});

})();
