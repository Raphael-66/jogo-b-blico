/* Ester capítulo por capítulo, lote 2: a noite sem sono, a forca de Hamã e Purim (Et 6 – 10). */
window.CAPS = window.CAPS || [];
(function(){
const RET = {era:'retorno', eraName:'O retorno e a espera'};
const REI = {id:'assuero', nm:'Assuero', r:'laB', s:1.08}, EST = {id:'ester', nm:'Ester', k:'woman', r:'laE'}, MAR = {id:'mardoqueu', nm:'Mardoqueu', k:'old', r:'laA'}, HAMA = {id:'hama', nm:'Hamã', r:'laD'};
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judeu',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',r:'laA',x:230},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:290}];

/* ===================== Et 6 ===================== */
CAPS.push({...RET, id:'et-06', title:'Ester 6: a noite sem sono do rei', ref:'Et 6',
 scenes:[
  {place:'Naquela mesma noite', ref:'Et 6:1-3', bg:'palacio', cue:'sonho', flags:{gente:[{...REI, x:170},{id:'leitor',nm:'Leitor',r:'laA',x:240}]},
   hot:[{n:'insonia',x:300,y:240,label:'O livro das memórias'}], beats:[
    {nar:'Naquela mesma noite, fugiu ao rei o sono; então, mandou trazer o livro das memórias das crônicas, e se leram diante do rei. E achou-se escrito que Mardoqueu tinha denunciado Bigtã e Teres.', ref:'Et 6:1-2'},
    {game:'lacuna', w:'sono', ops:['vinho','reino']},
    {who:'Assuero', t:'Que honra e galardão se deu por isso a Mardoqueu?', ref:'Et 6:3'},
    {game:'texto', q:'O que o rei descobriu na noite sem sono?', ops:['Que Mardoqueu salvara a sua vida e não fora recompensado','Que Ester era judia','Que Hamã era traidor'], ref:'Et 6:2-3', tip:'O registro esquecido do capítulo 2.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O homem de cuja honra o rei se agrada', ref:'Et 6:4-11', bg:'portas', cue:'alianca', flags:{aberto:true, gente:[{...MAR, x:170},{...HAMA, x:240}]},
   hot:[{n:'honra',x:300,y:240,label:'O cavalo do rei'}], beats:[
    {who:'Assuero', t:'Que se fará ao homem de cuja honra o rei se agrada?', ref:'Et 6:6'},
    {nar:'Hamã disse consigo: de quem se agradará o rei para lhe fazer honra mais do que a mim? E pediu as vestes reais, o cavalo do rei e um príncipe para conduzi-lo pela praça da cidade.', ref:'Et 6:6-9'},
    {who:'Assuero', t:'Apressa-te, toma as vestes e o cavalo, como disseste, e faze assim para com o judeu Mardoqueu.', ref:'Et 6:10'},
    {game:'lacuna', w:'Mardoqueu', ops:['Hamã','Ester']},
    {game:'texto', q:'Quem Hamã pensou que o rei queria honrar?', ops:['Ele mesmo','Mardoqueu','Ester'], ref:'Et 6:6', tip:'O orgulho só vê a si mesmo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Certamente cairás', ref:'Et 6:12-14', bg:'luto', cue:'luto', flags:{gente:[{...HAMA, x:160, ex:'chora'},{id:'zeres',nm:'Zeres',k:'woman',r:'laD',x:240}]},
   hot:[{n:'zeres',x:300,y:240,label:'A semente dos judeus'}], beats:[
    {nar:'Hamã conduziu Mardoqueu pela praça, apregoando: assim se fará ao homem de cuja honra o rei se agrada! Depois, voltou para casa, angustiado e com a cabeça coberta.', ref:'Et 6:11-12'},
    {who:'Zeres', t:'Se Mardoqueu, perante quem já começaste a cair, é da semente dos judeus, não prevalecerás contra ele; antes, certamente cairás perante ele.', ref:'Et 6:13'},
    {game:'lacuna', w:'cairás', ops:['vencerás','fugirás']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['O rei não consegue dormir','Leem as crônicas','Acham o favor de Mardoqueu','Hamã chega para pedir a forca','Hamã pensa que será honrado','Hamã conduz Mardoqueu pela praça'], ref:'Et 6', done:'Uma noite sem sono, um livro esquecido e um orgulhoso enganado: Deus virou a história sem aparecer.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Naquela mesma noite, fugiu ao rei o sono', ref:'Et 6:1'}
  ]}
 ],
 notes:{
  insonia:{tipo:'teo', t:'O livro das memórias', p:['Na noite entre os dois banquetes de Ester, e antes de Hamã pedir a forca, o rei não dormiu (Et 6:1). Mandou ler as crônicas e, entre tantos registros, leram justo o de Mardoqueu (Et 6:2).','Nenhum milagre visível, nenhuma voz do céu: só uma insônia e uma página. É assim que o livro de Ester mostra Deus: guardião de Israel, que não dormita nem dorme (Sl 121:4).'], src:'Et 2:21-23; 6:1-3; Sl 121:3-4; 127:2.'},
  honra:{tipo:'teo', t:'O cavalo do rei', p:['Hamã chegou cedo para pedir a morte de Mardoqueu, e o rei perguntou primeiro como honrar alguém (Et 6:4-6). Hamã descreveu a honra que desejava para si: vestes reais, cavalo do rei, desfile pela praça (Et 6:7-9).','Teve de fazer tudo isso para Mardoqueu, apregoando pela cidade (Et 6:10-11). Jesus ensinou: quem se exalta será humilhado, e quem se humilha será exaltado (Lc 14:11).'], src:'Et 6:4-11; Pv 16:18; 29:23; Lc 14:7-11.'},
  zeres:{tipo:'teo', t:'A semente dos judeus', p:['Até Zeres e os sábios de Hamã perceberam: contra a descendência dos judeus ele não prevaleceria (Et 6:13). Era um eco da promessa a Abraão: amaldiçoarei os que te amaldiçoarem (Gn 12:3).','Antes que Hamã pudesse reagir, os eunucos chegaram apressados para levá-lo ao banquete de Ester (Et 6:14).'], src:'Gn 12:3; Nm 24:9; Et 6:12-14.'}
 },
 endTitle:'A noite em que tudo virou', endText:'Naquela noite, o rei não conseguiu dormir e mandou ler o livro das crônicas. Leram que Mardoqueu tinha salvado a vida do rei. O rei perguntou: que recompensa ele recebeu? Nenhuma. De manhã, Hamã chegou para pedir a forca para Mardoqueu, mas o rei perguntou primeiro: o que se deve fazer ao homem que o rei quer honrar? Hamã, pensando que era ele, sugeriu roupas reais, o cavalo do rei e um desfile pela cidade. O rei disse: faça isso a Mardoqueu. Hamã teve de conduzir Mardoqueu pela praça, e voltou para casa envergonhado.',
 events:[['O sono fugiu ao rei','Et 6:1'],['As crônicas lidas','Et 6:2'],['Nenhuma recompensa','Et 6:3'],['O homem que o rei quer honrar','Et 6:6'],['Mardoqueu no cavalo do rei','Et 6:11'],['Certamente cairás','Et 6:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Qualquer que a si mesmo se exaltar será humilhado.','Lc 14:11'],['Humilhai-vos perante o Senhor, e ele vos exaltará.','Tg 4:10'],['O Pai, que vê em secreto, te recompensará.','Mt 6:4']]},
 promessa:{t:'Deus não dormita nem dorme', ref:'Sl 121:4; Et 6:1'},
 versiculo:{v:'Naquela mesma noite, fugiu ao rei o sono', ref:'Et 6:1'},
 conversa:['O que o rei mandou ler quando não dormiu? (Et 6:1)','Quem Hamã pensou que seria honrado? (Et 6:6)','O que Zeres disse a Hamã? (Et 6:13)'],
 read:'Leiam Ester 6:1-11 e Salmo 121:3-4. Perguntem: Deus tem cuidado de mim até quando eu durmo?',
 estudo:{
  leitura:'Ester 6; Salmo 121; Provérbios 16:18; 29:23; Mateus 6:1-4; Lucas 14:7-11; Tiago 4:6-10',
  interpretar:[
   {q:'Por que a noite sem sono é tão importante?',
    ops:['Levou o rei a descobrir o favor de Mardoqueu bem na hora certa','Fez o rei decidir castigar Mardoqueu antes que o sol nascesse','Deixou o rei cansado, e ele não foi ao banquete de Ester'],
    com:'Naquela mesma noite, fugiu ao rei o sono... e achou-se escrito (Et 6:1-2).', refs:'Et 6:1-3'},
   {q:'O que a cena da honra ensina sobre o orgulho?',
    com:'Hamã só pensava em si e teve de honrar o homem que queria matar: quem se exalta é humilhado (Et 6:6-11; Lc 14:11).', refs:'Et 6:6-12; Lc 14:11'},
   {q:'O que Zeres percebeu?',
    ops:['Que ninguém prevalece contra a descendência dos judeus','Que Hamã venceria se fosse mais paciente com os judeus','Que Mardoqueu tinha enganado o rei com uma mentira'],
    com:'Não prevalecerás contra ele; antes, certamente cairás perante ele (Et 6:13).', refs:'Et 6:13; Gn 12:3'}
  ],
  comparar:{t:'humilhado e exaltado', passagens:[
    {ref:'Et 6:11', t:'Assim se fará ao homem de cuja honra o rei se agrada!'},
    {ref:'1Sm 2:7', t:'O Senhor empobrece e enriquece; abaixa e também exalta.'},
    {ref:'Lc 1:52', t:'Depôs dos tronos os poderosos e elevou os humildes.'}],
   q:'O que essas passagens mostram?',
   com:'Ana, Maria e a história de Ester cantam a mesma verdade: Deus abaixa o orgulhoso e levanta o humilde.'},
  cristo:'Mardoqueu, ameaçado de morte, foi vestido de honra pelo rei. Jesus foi humilhado até a cruz, e por isso Deus o exaltou soberanamente e lhe deu o nome que está acima de todo nome (Fp 2:8-9). E o Pai, que vê em secreto, também recompensará os seus (Mt 6:4).',
  aplicar:['Agradeça a Deus porque ele cuida de você até quando você dorme.','Faça hoje algo bom em segredo, sem buscar reconhecimento.']
 }});

/* ===================== Et 7 ===================== */
CAPS.push({...RET, id:'et-07', title:'Ester 7: Hamã na forca', ref:'Et 7',
 scenes:[
  {place:'Dê-se-me a minha vida', ref:'Et 7:1-4', bg:'palacio', cue:'sonho', flags:{trono:false, gente:[{...REI, x:140},{...EST, x:200},{...HAMA, x:260}]},
   hot:[{n:'pedido',x:300,y:240,label:'Ester revela quem é'}], beats:[
    {nar:'No segundo dia do banquete, o rei perguntou outra vez: qual é a tua petição, rainha Ester? Então, respondeu a rainha Ester:', ref:'Et 7:1-3'},
    {who:'Ester', t:'Se, ó rei, achei graça aos teus olhos, e se bem parecer ao rei, dê-se-me a minha vida como minha petição, e o meu povo como meu requerimento. Porque estamos vendidos, eu e o meu povo, para nos destruírem.', ref:'Et 7:3-4'},
    {game:'lacuna', w:'povo', ops:['ouro','reino']},
    {game:'texto', q:'O que Ester pediu ao rei?', ops:['A sua vida e a vida do seu povo','Metade do reino','A morte de Mardoqueu'], ref:'Et 7:3', tip:'Ela se identificou com o povo condenado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Este mau Hamã', ref:'Et 7:5-8', bg:'palacio', cue:'luto', flags:{trono:false, gente:[{...REI, x:140},{...EST, x:200},{...HAMA, x:260, ex:'teme'}]},
   hot:[{n:'acusacao',x:300,y:240,label:'O jardim do palácio'}], beats:[
    {who:'Assuero', t:'Quem é esse e onde está esse, cujo coração o instigou a fazer assim?', ref:'Et 7:5'},
    {who:'Ester', t:'O homem, o opressor e o inimigo é este mau Hamã.', ref:'Et 7:6'},
    {game:'lacuna', w:'Hamã', ops:['Mardoqueu','Memucã']},
    {nar:'Então, Hamã se perturbou perante o rei e a rainha. O rei, no seu furor, levantou-se do banquete e foi para o jardim do palácio.', ref:'Et 7:6-7'},
    {game:'texto', q:'Quem Ester apontou como inimigo?', ops:['Hamã, que estava ali no banquete','O rei','Os persas'], ref:'Et 7:6', tip:'O convidado de honra era o acusado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Na forca que preparara', ref:'Et 7:9-10', bg:'portas', cue:'alianca', flags:{gente:[{id:'harbona',nm:'Harbona',r:'laC',x:200}]},
   hot:[{n:'forca2',x:300,y:240,label:'A cova que ele cavou'}], beats:[
    {who:'Harbona', t:'Eis que também a forca de cinquenta côvados de altura que Hamã fizera para Mardoqueu, que falara para bem do rei, está junto à casa de Hamã.', ref:'Et 7:9'},
    {nar:'Então, disse o rei: enforcai-o nela. Assim, enforcaram Hamã na forca que ele tinha preparado para Mardoqueu. Então, o furor do rei se aplacou.', ref:'Et 7:9-10'},
    {game:'lacuna', w:'forca', ops:['prisão','cova']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['O segundo banquete','Qual é a tua petição?','Dê-se-me a minha vida e o meu povo','Este mau Hamã','O rei sai para o jardim','Hamã na forca que preparou'], ref:'Et 7', done:'Ester falou por si e pelo seu povo; o inimigo caiu na armadilha que tinha preparado para o justo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Enforcaram Hamã na forca que ele tinha preparado para Mardoqueu', ref:'Et 7:10'}
  ]}
 ],
 notes:{
  pedido:{tipo:'teo', t:'Ester revela quem é', p:['Ester tinha escondido que era judia (Et 2:10). Agora, diante do rei e de Hamã, revelou: eu e o meu povo estamos vendidos (Et 7:3-4). Ela se colocou junto com os condenados.','"Vendidos" lembra os dez mil talentos que Hamã ofereceu (Et 3:9). Ester disse que se calaria se fosse só servidão, mas era morte (Et 7:4).'], src:'Et 2:10; 3:9; 7:1-4; Hb 2:11-14.'},
  acusacao:{tipo:'hist', t:'O jardim do palácio', p:['O rei saiu furioso para o jardim, talvez para pensar, já que ele mesmo tinha assinado o decreto (Et 7:7). Hamã ficou implorando à rainha e caiu sobre o divã onde ela estava reclinada, como era costume nos banquetes persas (Et 7:7-8).','Quando o rei voltou e viu a cena, entendeu o pior. Cobriram o rosto de Hamã, sinal de condenação (Et 7:8).'], src:'Et 1:6; 7:5-8.'},
  forca2:{tipo:'teo', t:'A cova que ele cavou', p:['Harbona, um dos eunucos, lembrou que a forca estava pronta, e que Mardoqueu "falara para bem do rei" (Et 7:9). Hamã morreu na forca feita para Mardoqueu (Et 7:10).','É a justiça que os salmos descrevem: abriu uma cova e caiu nela; a sua maldade recai sobre a sua cabeça (Sl 7:15-16; Pv 26:27). Deus não precisou aparecer para fazer justiça.'], src:'Et 7:9-10; Sl 7:14-16; 9:15-16; Pv 26:27.'}
 },
 endTitle:'A armadilha virou', endText:'No segundo banquete, o rei perguntou outra vez a Ester o que ela queria. Ester respondeu: se achei graça diante de ti, salva a minha vida e a do meu povo, porque fomos vendidos para ser destruídos. O rei perguntou: quem fez isso? Ester apontou: o inimigo é este mau Hamã. O rei, furioso, saiu para o jardim. O eunuco Harbona contou que Hamã tinha feito uma forca para Mardoqueu, que salvara o rei. O rei mandou: enforquem-no nela. Hamã morreu na forca que tinha preparado para Mardoqueu.',
 events:[['O segundo banquete','Et 7:1'],['A minha vida e o meu povo','Et 7:3'],['Estamos vendidos','Et 7:4'],['Este mau Hamã','Et 7:6'],['O rei no jardim','Et 7:7'],['Hamã na forca','Et 7:10']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não te deixes vencer do mal, mas vence o mal com o bem.','Rm 12:21'],['Minha é a vingança; eu recompensarei, diz o Senhor.','Rm 12:19'],['Não se envergonha de lhes chamar irmãos.','Hb 2:11']]},
 promessa:{t:'O mal do ímpio recai sobre a sua própria cabeça', ref:'Sl 7:16; Et 7:10'},
 versiculo:{v:'Enforcaram Hamã na forca que ele tinha preparado para Mardoqueu', ref:'Et 7:10'},
 conversa:['O que Ester pediu? (Et 7:3)','Quem Ester apontou como inimigo? (Et 7:6)','O que aconteceu com Hamã? (Et 7:10)'],
 read:'Leiam Ester 7:3-6 e Romanos 12:19-21. Perguntem: confio que Deus faz justiça no tempo dele?',
 estudo:{
  leitura:'Ester 7; Salmo 7:9-17; 9:15-16; Provérbios 26:27; Romanos 12:17-21; Hebreus 2:10-15',
  interpretar:[
   {q:'O que mostra a coragem de Ester no banquete?',
    ops:['Revelou que era judia e se colocou junto com o seu povo condenado','Fugiu do palácio na mesma noite para avisar todo o povo judeu','Pediu a vida só para si e deixou o resto nas mãos do rei'],
    com:'Dê-se-me a minha vida como minha petição, e o meu povo como meu requerimento (Et 7:3).', refs:'Et 7:3-4'},
   {q:'Por que a morte de Hamã é chamada de justiça "invertida"?',
    com:'Ele morreu exatamente na forca que preparou para o justo; a armadilha voltou sobre ele (Et 7:10; Sl 7:15-16).', refs:'Et 7:9-10; Sl 7:15-16'},
   {q:'Quem lembrou o rei da forca?',
    ops:['Harbona, um dos eunucos','Zeres, a mulher de Hamã','O próprio Mardoqueu'],
    com:'Disse Harbona... a forca... está junto à casa de Hamã (Et 7:9).', refs:'Et 7:9'}
  ],
  comparar:{t:'a cova que cavou', passagens:[
    {ref:'Sl 7:15', t:'Cavou um poço e o fez fundo, e caiu na cova que fez.'},
    {ref:'Pv 26:27', t:'O que faz a cova cairá nela.'},
    {ref:'Et 7:10', t:'Enforcaram Hamã na forca que ele tinha preparado para Mardoqueu.'}],
   q:'O que essas passagens mostram?',
   com:'A Bíblia repete: o mal planejado contra o justo acaba voltando sobre quem o planejou.'},
  cristo:'Ester se identificou com o seu povo condenado e intercedeu diante do rei. Jesus se fez nosso irmão, tomou a nossa carne e intercede por nós (Hb 2:11-14; 7:25). Na cruz, o inimigo achou que venceria, mas ali mesmo foi derrotado: Jesus despojou os principados e potestades e triunfou sobre eles (Cl 2:15).',
  aplicar:['Ore por alguém que está sendo injustiçado e confie a justiça a Deus.','Peça coragem para assumir publicamente que você pertence ao povo de Deus.']
 }});

/* ===================== Et 8 ===================== */
CAPS.push({...RET, id:'et-08', title:'Ester 8: o decreto contrário', ref:'Et 8',
 scenes:[
  {place:'Aos pés do rei', ref:'Et 8:1-6', bg:'palacio', cue:'luto', flags:{gente:[{...REI, x:160},{...EST, x:240, ex:'chora'}]},
   hot:[{n:'anel',x:300,y:240,label:'O anel passa a Mardoqueu'}], beats:[
    {nar:'Naquele mesmo dia, o rei deu à rainha Ester a casa de Hamã, e tirou o seu anel, que tomara a Hamã, e o deu a Mardoqueu.', ref:'Et 8:1-2'},
    {nar:'Falou mais Ester perante o rei, e se lhe lançou aos pés, e chorou, e lhe suplicou que revogasse a maldade de Hamã.', ref:'Et 8:3'},
    {who:'Ester', t:'Como poderei ver o mal que sobrevirá ao meu povo? E como poderei ver a destruição da minha parentela?', ref:'Et 8:6'},
    {game:'lacuna', w:'povo', ops:['palácio','rei']},
    {game:'texto', q:'Por que Ester voltou a suplicar, se Hamã já tinha morrido?', ops:['O decreto de morte contra os judeus ainda valia','Queria mais riquezas','Queria a casa de Hamã'], ref:'Et 8:3-6', tip:'Hamã caiu, mas a lei continuava.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Uma lei que não se revoga', ref:'Et 8:7-14', bg:'palacio', cue:'alianca', flags:{gente:[{...MAR, x:160},{id:'escrivao',nm:'Escrivão',r:'laA',x:230}]},
   hot:[{n:'decreto2',x:300,y:240,label:'Cavalos ligeiros'}], beats:[
    {who:'Assuero', t:'Escrevei, pois, aos judeus, como bem parecer aos vossos olhos, em nome do rei, e selai-o com o anel do rei; porque a escritura que se escreve em nome do rei e se sela com o anel do rei não se pode revogar.', ref:'Et 8:8'},
    {game:'lacuna', w:'revogar', ops:['ler','copiar']},
    {nar:'Mardoqueu escreveu que o rei permitia aos judeus, em todas as cidades, que se ajuntassem e se dispusessem para defender a sua vida, no dia treze de adar. E os correios saíram apressados em cavalos ligeiros.', ref:'Et 8:9-14'},
    {game:'texto', q:'Como o problema da lei que não se revogava foi resolvido?', ops:['Com um novo decreto que permitia aos judeus se defender','Apagando a lei antiga','Mudando a data do calendário'], ref:'Et 8:8-11', tip:'Uma lei nova contra a velha.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Luz, alegria e honra', ref:'Et 8:15-17', bg:'portas', cue:'alianca', flags:{aberto:true, gente:[{...MAR, x:200},...POVO.slice(0,2).concat(POVO.slice(3))]},
   hot:[{n:'luz',x:300,y:240,label:'Muitos se fizeram judeus'}], beats:[
    {nar:'Então, Mardoqueu saiu da presença do rei com veste real azul e branca, com uma grande coroa de ouro; e a cidade de Susã exultou e se alegrou.', ref:'Et 8:15'},
    {nar:'E para os judeus houve luz, e alegria, e gozo, e honra.', ref:'Et 8:16'},
    {game:'lacuna', w:'luz', ops:['noite','guerra']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Ester recebe a casa de Hamã','Mardoqueu recebe o anel','Ester chora aos pés do rei','A lei não pode ser revogada','O novo decreto é enviado','Luz, alegria e honra'], ref:'Et 8', done:'A lei de morte não podia ser apagada, mas um novo decreto deu vida. A cidade confusa agora exultava.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E para os judeus houve luz, e alegria, e gozo, e honra', ref:'Et 8:16'}
  ]}
 ],
 notes:{
  anel:{tipo:'hist', t:'O anel passa a Mardoqueu', p:['O anel de selar dava autoridade para escrever leis em nome do rei. Antes estava com Hamã (Et 3:10); agora passou a Mardoqueu (Et 8:2). Ester revelou o parentesco, e Mardoqueu foi recebido diante do rei (Et 8:1).','Mas Hamã morto não anulava o decreto. Ester voltou ao rei, prostrou-se chorando e suplicou de novo, e o cetro foi estendido mais uma vez (Et 8:3-4).'], src:'Gn 41:42; Et 3:10; 8:1-4.'},
  decreto2:{tipo:'teo', t:'Cavalos ligeiros', p:['A lei persa não podia ser revogada (Et 1:19; 8:8). A solução foi um segundo decreto: os judeus podiam se reunir e se defender de quem os atacasse naquele dia (Et 8:11).','O novo decreto saiu no dia 23 do terceiro mês, em todas as línguas do império, e foi levado com pressa em cavalos de raça (Et 8:9-14). Havia oito meses até o dia marcado.'], src:'Et 1:19; 8:7-14; Dn 6:8-15.'},
  luz:{tipo:'teo', t:'Muitos se fizeram judeus', p:['Mardoqueu saiu com vestes reais azul e branca e coroa de ouro (Et 8:15), o contrário do pano de saco de Ester 4:1. Susã, que estava confusa (Et 3:15), agora exultava.','Muitos dos povos da terra se fizeram judeus, porque o temor dos judeus caiu sobre eles (Et 8:17). Pessoas de outras nações se uniram ao povo de Deus, um sinal da bênção a todas as famílias da terra (Gn 12:3).'], src:'Gn 12:3; Et 3:15; 4:1; 8:15-17; Is 56:6-7.'}
 },
 endTitle:'Um decreto de vida', endText:'Naquele dia, o rei deu a Ester a casa de Hamã e entregou a Mardoqueu o seu anel. Mas o decreto contra os judeus continuava valendo. Ester se jogou aos pés do rei, chorando: como poderei ver a destruição do meu povo? O rei explicou que uma lei selada com o anel não podia ser cancelada, mas mandou escrever outra. Mardoqueu escreveu que os judeus podiam se reunir e se defender no dia marcado, e mensageiros saíram em cavalos rápidos. Mardoqueu saiu com roupas reais e coroa, Susã se alegrou, e para os judeus houve luz, alegria e honra.',
 events:[['A casa de Hamã a Ester','Et 8:1'],['O anel a Mardoqueu','Et 8:2'],['Ester chora aos pés do rei','Et 8:3'],['A lei não se revoga','Et 8:8'],['O novo decreto','Et 8:11'],['Luz, alegria e honra','Et 8:16']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A lei do Espírito de vida, em Cristo Jesus, me livrou da lei do pecado e da morte.','Rm 8:2'],['Portanto, agora, nenhuma condenação há para os que estão em Cristo Jesus.','Rm 8:1'],['Eu sou a luz do mundo.','Jo 8:12']]},
 promessa:{t:'Deus transforma a sentença de morte em luz e alegria', ref:'Et 8:16'},
 versiculo:{v:'E para os judeus houve luz, e alegria, e gozo, e honra', ref:'Et 8:16'},
 conversa:['O que o rei deu a Mardoqueu? (Et 8:2)','Por que a primeira lei não podia ser apagada? (Et 8:8)','O que houve para os judeus? (Et 8:16)'],
 read:'Leiam Ester 8:8-11,16 e Romanos 8:1-2. Perguntem: que "decreto de vida" Jesus escreveu sobre a minha condenação?',
 estudo:{
  leitura:'Ester 8; Daniel 6:8-15; Isaías 56:6-7; Romanos 8:1-4; Colossenses 2:13-15',
  interpretar:[
   {q:'Por que a morte de Hamã não resolveu tudo?',
    ops:['O decreto de morte ainda estava em vigor','Os filhos de Hamã tomaram o lugar dele no palácio','O rei tinha se arrependido da sua morte'],
    com:'Suplicou que revogasse a maldade de Hamã... e o intento que ele tinha intentado contra os judeus (Et 8:3).', refs:'Et 8:3-6'},
   {q:'Como se resolveu uma lei que não podia ser revogada?',
    com:'Com um novo decreto, selado com o mesmo anel, que dava aos judeus o direito de defender a vida (Et 8:8-11).', refs:'Et 8:7-14'},
   {q:'Que sinal mostra a vitória já antes do dia 13 de adar?',
    ops:['Luz, alegria, honra, e muitos se unindo aos judeus','Tristeza, jejum, cinza, e muitos fugindo da cidade de Susã','Silêncio, medo, e muitos escondendo que eram judeus'],
    com:'E para os judeus houve luz, e alegria, e gozo, e honra... muitos se fizeram judeus (Et 8:16-17).', refs:'Et 8:15-17'}
  ],
  comparar:{t:'a lei de vida', passagens:[
    {ref:'Et 8:8', t:'A escritura... selada com o anel do rei não se pode revogar.'},
    {ref:'Rm 8:2', t:'A lei do Espírito de vida, em Cristo Jesus, me livrou da lei do pecado e da morte.'},
    {ref:'Cl 2:14', t:'Riscando a cédula que era contra nós... cravando-a na cruz.'}],
   q:'O que essas passagens mostram?',
   com:'Como em Susã, a sentença contra nós foi vencida por uma lei maior: a vida que Jesus dá.'},
  cristo:'O decreto de morte contra os judeus não podia ser apagado, mas um novo decreto deu vida e alegria. Contra nós também havia uma sentença justa por causa do pecado. Jesus não a ignorou: cravou-a na cruz (Cl 2:14) e escreveu a lei do Espírito de vida, que nos livra da lei do pecado e da morte (Rm 8:2). Agora não há nenhuma condenação para os que estão nele (Rm 8:1).',
  aplicar:['Leia Romanos 8:1 em voz alta e agradeça a Deus pela sentença vencida.','Leve "luz e alegria" a alguém esta semana com uma palavra do Evangelho.']
 }});

/* ===================== Et 9–10 ===================== */
CAPS.push({...RET, id:'et-09', title:'Ester 9–10: Purim', ref:'Et 9–10',
 scenes:[
  {place:'Sucedeu o contrário', ref:'Et 9:1-16', bg:'portas', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'contrario',x:300,y:240,label:'Não tocaram nos despojos'}], beats:[
    {nar:'No dia treze de adar, quando os inimigos dos judeus esperavam assenhorear-se deles, sucedeu o contrário, porque os judeus foram os que se assenhorearam dos que os aborreciam.', ref:'Et 9:1'},
    {game:'lacuna', w:'contrário', ops:['esperado','pior']},
    {nar:'Os judeus se ajuntaram nas suas cidades para defender a sua vida contra os que procuravam o seu mal. Porém nos despojos não estenderam a sua mão.', ref:'Et 9:2,16'},
    {game:'texto', q:'O que aconteceu no dia marcado para a destruição?', ops:['Sucedeu o contrário: os judeus se defenderam e venceram','Os judeus foram destruídos','Ninguém fez nada'], ref:'Et 9:1', tip:'A grande virada do livro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'De tristeza em alegria', ref:'Et 9:17-32', bg:'tendas', cue:'alianca', flags:{gente:POVO.map(p => ({...p, ex:'ri'}))},
   hot:[{n:'purim',x:300,y:240,label:'Porções e presentes'}], beats:[
    {nar:'Mardoqueu escreveu aos judeus que celebrassem os dias catorze e quinze de adar, como dias em que tiveram repouso dos seus inimigos, e o mês que se lhes mudou de tristeza em alegria e de luto em dia de festa.', ref:'Et 9:20-22'},
    {game:'lacuna', w:'alegria', ops:['luto','silêncio']},
    {nar:'Por isso, àqueles dias chamam Purim, do nome Pur. Eram dias de banquetes e de alegria, de mandar porções uns aos outros e dádivas aos pobres.', ref:'Et 9:22,26'},
    {game:'texto', q:'De onde vem o nome Purim?', ops:['Do Pur, a sorte que Hamã lançou','De um rei persa','Da cidade de Susã'], ref:'Et 9:24-26', tip:'A sorte do inimigo virou festa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Procurando o bem do seu povo', ref:'Et 10', bg:'palacio', cue:'alianca', flags:{gente:[{...REI, x:160},{...MAR, x:240}]},
   hot:[{n:'mardoqueu2',x:300,y:240,label:'O segundo depois do rei'}], beats:[
    {nar:'Porque o judeu Mardoqueu foi o segundo depois do rei Assuero, e grande para com os judeus, e agradável para com a multidão de seus irmãos, procurando o bem do seu povo e falando paz a toda a sua descendência.', ref:'Et 10:3'},
    {game:'lacuna', w:'paz', ops:['guerra','ouro']},
    {game:'ordem', prompt:'Ponha em ordem a história de Ester.', items:['Vasti recusa vir','Ester se torna rainha','Hamã lança o Pur','Para tal tempo como este','A noite sem sono do rei','Purim: de tristeza em alegria'], ref:'Et 1–10', done:'Sem citar o nome de Deus, Ester mostra a sua mão em cada detalhe: a sorte do inimigo virou festa do povo de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O mês que se lhes mudou de tristeza em alegria e de luto em dia de festa', ref:'Et 9:22'}
  ]}
 ],
 notes:{
  contrario:{tipo:'teo', t:'Não tocaram nos despojos', p:['"Sucedeu o contrário" (Et 9:1) é a frase-chave do livro: Mardoqueu no lugar de Hamã, festa no lugar de luto, o dia da morte transformado em dia de vitória.','Os judeus lutaram para defender a vida contra quem os atacou (Et 9:2,16). Três vezes o texto repete que não pegaram os despojos (Et 9:10,15,16), embora o decreto permitisse (Et 8:11). Não lutaram por riqueza, mas pela vida.'], src:'Êx 17:14-16; 1Sm 15:19; Et 8:11; 9:1-16.'},
  purim:{tipo:'hist', t:'Porções e presentes', p:['Purim é celebrado até hoje pelos judeus em 14 e 15 de adar (fevereiro/março). Lê-se o rolo de Ester, e a cada menção de Hamã o povo faz barulho para apagar o seu nome.','Mardoqueu e Ester mandaram cartas firmando a festa para todas as gerações (Et 9:20-32). Ela inclui banquetes, porções enviadas a amigos e presentes aos pobres (Et 9:22): a alegria da salvação se transforma em generosidade.'], src:'Et 9:17-32; Ne 8:10-12; Jo 5:1.'},
  mardoqueu2:{tipo:'teo', t:'O segundo depois do rei', p:['O livro termina com Mardoqueu como segundo no reino, como José no Egito e Daniel na Babilônia (Et 10:3; Gn 41:40; Dn 6:3). O seu poder era usado para o bem do povo.','"Procurando o bem do seu povo e falando paz a toda a sua descendência" (Et 10:3) descreve um líder justo. O Antigo Testamento esperava um Rei que faria isso de modo perfeito.'], src:'Gn 41:40-44; Et 10; Dn 6:1-3; Is 9:6-7.'}
 },
 endTitle:'De tristeza em alegria', endText:'No dia 13 de adar, quando os inimigos esperavam destruir os judeus, aconteceu o contrário: os judeus se reuniram nas suas cidades, defenderam a vida e venceram os que os atacaram. Não pegaram os bens de ninguém. Mardoqueu escreveu que todos celebrassem os dias 14 e 15 de adar, o mês que tinha mudado de tristeza em alegria e de luto em festa. A festa recebeu o nome de Purim, por causa do Pur, a sorte que Hamã tinha lançado. Era dia de banquete, de mandar porções aos amigos e presentes aos pobres. Mardoqueu ficou como o segundo no reino e procurou o bem do seu povo.',
 events:[['Sucedeu o contrário','Et 9:1'],['Defenderam a sua vida','Et 9:2'],['Não tocaram nos despojos','Et 9:16'],['De tristeza em alegria','Et 9:22'],['O nome Purim','Et 9:26'],['Falando paz ao seu povo','Et 10:3']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A vossa tristeza se converterá em alegria.','Jo 16:20'],['Sabemos que todas as coisas contribuem juntamente para o bem.','Rm 8:28'],['E por meio dele reconciliasse consigo mesmo todas as coisas, havendo feito a paz.','Cl 1:20']]},
 promessa:{t:'Deus muda a tristeza em alegria e o luto em festa', ref:'Et 9:22'},
 versiculo:{v:'O mês que se lhes mudou de tristeza em alegria e de luto em dia de festa', ref:'Et 9:22'},
 conversa:['O que aconteceu no dia 13 de adar? (Et 9:1)','De onde vem o nome Purim? (Et 9:26)','Como Mardoqueu usou o seu poder? (Et 10:3)'],
 read:'Leiam Ester 9:20-22 e João 16:20-22. Perguntem: que tristeza Deus já transformou em alegria na minha vida?',
 estudo:{
  leitura:'Ester 9–10; Salmo 30:11-12; Isaías 61:1-3; João 16:20-22; Romanos 8:28-39',
  interpretar:[
   {q:'O que significa "sucedeu o contrário"?',
    ops:['Deus virou a situação: o dia da destruição virou dia de vitória','Os judeus mudaram de ideia: em vez de lutar, fugiram para Jerusalém','O rei trocou as datas do calendário para confundir os inimigos'],
    com:'Sucedeu o contrário, porque os judeus foram os que se assenhorearam dos que os aborreciam (Et 9:1).', refs:'Et 9:1'},
   {q:'Por que o texto repete que não tomaram despojos?',
    com:'Para mostrar que se defenderam pela vida, não por ganância, ao contrário de Saul com Amaleque (Et 9:10,15-16; 1Sm 15:19).', refs:'Et 9:10,15-16; 1Sm 15:19'},
   {q:'Como se celebra Purim?',
    ops:['Com banquetes, porções aos amigos e presentes aos pobres','Com jejum, cinzas e a leitura da lei no templo','Com sete dias em tendas feitas de ramos de árvores'],
    com:'Dias de banquetes e de alegria, e de mandarem porções... e dádivas aos pobres (Et 9:22).', refs:'Et 9:19-22'}
  ],
  comparar:{t:'a tristeza que vira alegria', passagens:[
    {ref:'Et 9:22', t:'Se lhes mudou de tristeza em alegria e de luto em dia de festa.'},
    {ref:'Sl 30:11', t:'Tornaste o meu pranto em folguedo.'},
    {ref:'Jo 16:20', t:'A vossa tristeza se converterá em alegria.'}],
   q:'O que essas passagens mostram?',
   com:'Deus é especialista em virar o luto em festa, e Jesus promete isso aos seus.'},
  cristo:'Em Ester, o dia marcado para a morte virou dia de vida, e a sorte do inimigo virou festa. Na cruz aconteceu a maior inversão: o que parecia a vitória do mal foi a derrota dele, e a morte de Jesus virou vida para o seu povo (Cl 2:15; 1Co 15:54-57). Jesus disse: a vossa tristeza se converterá em alegria (Jo 16:20). Como Mardoqueu, ele procura o bem do seu povo e fala paz (Ef 2:17).',
  aplicar:['Celebre algo que Deus virou na sua vida mandando um presente ou uma comida a alguém.','Doe algo aos pobres esta semana, como parte da alegria da salvação.']
 }});

})();
