/* Êxodo capítulo por capítulo, lote 2: Êx 4:18 – 8. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, ARAO = {id:'arao', nm:'Arão', r:'laC'}, FARAO = {id:'farao', nm:'Faraó', k:'farao', flip:true};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Êx 4:18-31 ===================== */
CAPS.push({...ERA, id:'ex-06', title:'Êxodo 4: a volta ao Egito', ref:'Êx 4:18-31',
 scenes:[
  {place:'Israel é meu filho', ref:'Êx 4:18-23', bg:'estrada', cue:'sonho', flags:{gente:[{...MOI, x:150},{id:'zipora',nm:'Zípora',k:'woman',r:'laE',x:230}]},
   hot:[{n:'meu-primogenito',x:290,y:260,label:'Meu filho, meu primogênito'}], beats:[
    {nar:'Moisés pediu licença a Jetro, seu sogro, para voltar aos seus irmãos no Egito. E Jetro disse: Vai em paz.', ref:'Êx 4:18'},
    {nar:'Moisés tomou sua mulher e seus filhos, e os levou sobre um jumento, e tornou-se à terra do Egito; e tomou a vara de Deus na sua mão.', ref:'Êx 4:20'},
    {game:'lacuna', w:'vara', ops:['espada','coroa']},
    {who:'O Senhor', t:'Assim dirás a Faraó: Assim diz o Senhor: Israel é meu filho, meu primogênito. Deixa ir o meu filho, para que me sirva.', ref:'Êx 4:22-23'},
    {game:'texto', q:'Como Deus chamou Israel na mensagem a Faraó?', ops:['Meu filho, meu primogênito','Meu servo cansado','O menor dos povos'], ref:'Êx 4:22', tip:'É uma palavra de família.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um esposo sanguinário', ref:'Êx 4:24-26', bg:'deserto', cue:'luto', flags:{poco:false, agar:false, gente:[{...MOI, x:150},{id:'zipora',nm:'Zípora',k:'woman',r:'laE',x:230}]},
   hot:[{n:'circuncisao',x:290,y:260,label:'A aliança em casa'}], beats:[
    {nar:'E aconteceu no caminho, numa estalagem, que o Senhor o encontrou e o quis matar.', ref:'Êx 4:24'},
    {nar:'Então, Zípora tomou uma pedra aguda, e circuncidou o prepúcio de seu filho, e lançou-o a seus pés. E desviou-se dele.', ref:'Êx 4:25-26'},
    {game:'lacuna', w:'circuncidou', ops:['abençoou','batizou']},
    {game:'texto', q:'O que faltava na casa de Moisés?', ops:['A circuncisão do filho, sinal da aliança','Dinheiro para a viagem','Um jumento mais forte'], ref:'Êx 4:24-26; Gn 17:10-14', tip:'O sinal que Deus deu a Abraão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O povo creu e adorou', ref:'Êx 4:27-31', bg:'sarca', cue:'alianca', flags:{gente:[{...MOI, x:150},{...ARAO, x:230}]},
   hot:[{n:'adoraram',x:280,y:250,label:'Inclinaram-se e adoraram'}], beats:[
    {nar:'O Senhor disse a Arão: Vai ao encontro de Moisés ao deserto. E ele foi, e encontrou-o no monte de Deus, e beijou-o.', ref:'Êx 4:27'},
    {nar:'Arão falou todas as palavras que o Senhor falara a Moisés, e fez os sinais perante os olhos do povo.', ref:'Êx 4:30'},
    {nar:'E o povo creu; e ouviram que o Senhor visitava aos filhos de Israel e que via a sua aflição; e inclinaram-se e adoraram.', ref:'Êx 4:31'},
    {game:'lacuna', w:'creu', ops:['fugiu','riu']},
    {game:'ordem', prompt:'Ponha a volta de Moisés em ordem.', items:['Jetro diz: Vai em paz','Moisés toma a vara de Deus','O filho é circuncidado no caminho','Arão encontra Moisés no monte de Deus','O povo crê e adora'], ref:'Êx 4:18-31', done:'Deus preparou o mensageiro, a casa dele e o povo que ia ouvir.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E o povo creu; e inclinaram-se e adoraram', ref:'Êx 4:31'}
  ]}
 ],
 notes:{
  'meu-primogenito':{tipo:'teo', t:'Meu filho, meu primogênito', p:['Deus chama Israel de "meu filho, meu primogênito" (Êx 4:22). A luta com Faraó era entre dois pais: Faraó escravizava o filho de Deus. Por isso o último juízo seria sobre o primogênito de Faraó (Êx 4:23; 12:29).','Matthew Henry comenta: é o meu filho que me serve, por isso deve ser poupado. Oséias retoma: do Egito chamei o meu filho (Os 11:1), e Mateus aplica a Jesus, o Filho que voltou do Egito (Mt 2:15).'], src:'Êx 4:22-23; 12:29; Os 11:1; Mt 2:15; Rm 8:29; Matthew Henry, Comentário sobre Êxodo 4.'},
  circuncisao:{tipo:'teo', t:'A aliança em casa', p:['O episódio é curto e difícil. Deus "o quis matar", provavelmente Moisés, porque o filho não tinha sido circuncidado, o sinal da aliança com Abraão (Gn 17:14). Zípora fez a circuncisão, e o Senhor o deixou.','A lição é séria: quem ia anunciar a aliança a Israel precisava viver a aliança na própria casa. Paulo diria que o líder deve governar bem a sua casa (1Tm 3:4-5).'], src:'Gn 17:9-14; Êx 4:24-26; Js 5:2-9; 1Tm 3:4-5.'},
  adoraram:{tipo:'teo', t:'Inclinaram-se e adoraram', p:['Moisés tinha dito: eles não me crerão (Êx 4:1). Mas o povo creu (Êx 4:31). Deus já tinha dito: ouvirão a tua voz (Êx 3:18). Matthew Henry diz que o objeção foi respondida melhor do que Moisés esperava.','O povo adorou ao saber que o Senhor via a sua aflição. Henry conclui: se Israel recebeu assim a notícia do livramento, como devemos nós receber as boas-novas da redenção, abraçá-las com fé e adorar o Redentor!'], src:'Êx 3:18; 4:1,29-31; Lc 2:10-11; Matthew Henry, Comentário sobre Êxodo 4.'}
 },
 endTitle:'O povo creu', endText:'Moisés se despediu de Jetro e voltou ao Egito com a vara de Deus. Deus mandou dizer a Faraó: Israel é meu filho, meu primogênito. No caminho, o filho de Moisés foi circuncidado. Arão encontrou Moisés no monte de Deus, os dois falaram ao povo, e o povo creu e adorou.',
 events:[['Jetro: Vai em paz','Êx 4:18'],['A vara de Deus na mão','Êx 4:20'],['Israel é meu primogênito','Êx 4:22'],['A circuncisão no caminho','Êx 4:25'],['Arão encontra Moisés','Êx 4:27'],['O povo creu e adorou','Êx 4:31']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Do Egito chamei o meu Filho.','Mt 2:15'],['Aos que foram chamados segundo o seu propósito... para que ele seja o primogênito entre muitos irmãos.','Rm 8:28-29'],['Eis que vos trago novas de grande alegria.','Lc 2:10']]},
 promessa:{t:'Deus chama o seu povo de filho e o resgata', ref:'Êx 4:22-23; Gl 4:4-7'},
 versiculo:{v:'E o povo creu; e inclinaram-se e adoraram', ref:'Êx 4:31'},
 conversa:['Como Deus chamou Israel na mensagem a Faraó? (Êx 4:22)','O que aconteceu na estalagem do caminho? (Êx 4:24-26)','Como o povo reagiu à mensagem de Moisés e Arão? (Êx 4:31)'],
 read:'Leiam Êxodo 4:18-31 e Gálatas 4:4-7. Perguntem: o que significa ser chamado "filho" por Deus?',
 estudo:{
  leitura:'Êxodo 4:18-31; Gênesis 17:9-14; Oséias 11:1; Mateus 2:13-15; Gálatas 4:4-7',
  interpretar:[
   {q:'Por que Deus chamou Israel de "meu filho, meu primogênito"?',
    ops:['Para mostrar o amor e o direito de Pai sobre o povo escravizado','Para dizer que Israel era o povo mais antigo e mais numeroso da terra','Para lembrar que Moisés era o filho mais velho de Anrão e Joquebede'],
    com:'Israel não era apenas escravo de Faraó; era filho de Deus. Deixa ir o meu filho, para que me sirva (Êx 4:23). A palavra "servir" é a mesma para escravidão e para culto: o povo deixaria de servir Faraó para servir a Deus.', refs:'Êx 4:22-23; Os 11:1; Rm 8:15'},
   {q:'O que o episódio da circuncisão no caminho ensina?',
    com:'Que Deus leva a sério a sua aliança, também na casa do líder. Moisés ia anunciar a libertação do povo da aliança, mas o seu filho não tinha o sinal da aliança. Antes de falar a Faraó, a casa de Moisés precisava estar em ordem diante de Deus.', refs:'Gn 17:9-14; Êx 4:24-26; 1Tm 3:4-5'},
   {q:'Moisés disse que o povo não creria (Êx 4:1). O que aconteceu?',
    ops:['O povo creu e adorou','O povo expulsou Moisés','O povo pediu mais sinais'],
    com:'E o povo creu; e... inclinaram-se e adoraram (Êx 4:31). O medo de Moisés não se cumpriu; a palavra de Deus sim: ouvirão a tua voz (Êx 3:18). Muitas vezes o que tememos é maior na nossa cabeça do que na realidade.', refs:'Êx 3:18; 4:1,31'}
  ],
  comparar:{t:'o filho', passagens:[
    {ref:'Êx 4:22', t:'Israel é meu filho, meu primogênito.'},
    {ref:'Os 11:1', t:'Quando Israel era menino, eu o amei; e do Egito chamei a meu filho.'},
    {ref:'Mt 2:15', t:'Do Egito chamei o meu Filho.'}],
   q:'O que essas passagens mostram?',
   com:'Israel, o filho de Deus, foi tirado do Egito. Oséias lembra isso, e Mateus vê o cumprimento em Jesus, que também voltou do Egito. Jesus é o verdadeiro Filho, e nele somos adotados como filhos (Gl 4:5).'},
  cristo:'Deus chamou Israel de "meu filho, meu primogênito" e exigiu a sua libertação. Jesus é o Filho amado, o primogênito entre muitos irmãos (Rm 8:29), que também foi chamado do Egito (Mt 2:15). Para nos libertar, Deus não poupou o seu próprio Filho (Rm 8:32). Por ele recebemos a adoção de filhos (Gl 4:4-7).',
  aplicar:['Deus chamou um povo escravo de "meu filho". O que muda em você saber que é filho de Deus em Cristo?','O povo creu e adorou ao saber que Deus via a sua aflição. Que aflição sua você pode entregar hoje, adorando?']
 }});

/* ===================== Êx 5:1 – 6:1 ===================== */
CAPS.push({...ERA, id:'ex-07', title:'Êxodo 5: mais palha, mais trabalho', ref:'Êx 5:1 – 6:1',
 scenes:[
  {place:'Quem é o Senhor?', ref:'Êx 5:1-9', bg:'egito', cue:'luto', flags:{gente:[{...MOI, x:110},{...ARAO, x:170},{...FARAO, x:290}]},
   hot:[{n:'quem-e-o-senhor',x:230,y:240,label:'Não conheço o Senhor'}], beats:[
    {who:'Moisés e Arão', t:'Assim diz o Senhor, Deus de Israel: Deixa ir o meu povo, para que me celebre uma festa no deserto.', ref:'Êx 5:1'},
    {who:'Faraó', t:'Quem é o Senhor, cuja voz eu ouvirei, para deixar ir Israel? Não conheço o Senhor, nem tampouco deixarei ir Israel.', ref:'Êx 5:2'},
    {game:'lacuna', w:'conheço', ops:['temo','amo']},
    {nar:'Naquele mesmo dia, Faraó mandou aos exatores: Daqui em diante não torneis a dar palha ao povo para fazer tijolos; vão eles e colham palha para si. E a mesma conta dos tijolos lhes imporeis.', ref:'Êx 5:6-8'},
    {game:'texto', q:'Qual foi a resposta de Faraó ao pedido de Moisés?', ops:['Aumentou o trabalho e tirou a palha','Deixou o povo ir por três dias','Pediu um sinal'], ref:'Êx 5:6-9', tip:'Ele quis esmagar a esperança com trabalho.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Restolho por palha', ref:'Êx 5:10-21', bg:'olaria', cue:'luto', flags:{gente:[...HEB,{id:'feitor',nm:'Exator',k:'egy',flip:true,x:290}]},
   hot:[{n:'tijolos',x:110,y:270,label:'Tijolos sem palha'}], beats:[
    {nar:'O povo se espalhou por toda a terra do Egito, a colher restolho em lugar de palha. E os oficiais dos filhos de Israel foram açoitados.', ref:'Êx 5:12-14'},
    {nar:'Os oficiais foram a Faraó, e ele disse: Vós sois ociosos; vós sois ociosos; por isso dizeis: Vamos, sacrifiquemos ao Senhor.', ref:'Êx 5:15-17'},
    {game:'lacuna', w:'ociosos', ops:['corajosos','sábios']},
    {who:'Os oficiais', t:'O Senhor atente sobre vós e julgue isso, porquanto fizestes o nosso cheiro repelente diante de Faraó.', ref:'Êx 5:21'},
    {game:'texto', q:'A quem os oficiais culparam pelo sofrimento?', ops:['A Moisés e Arão','A Faraó','A si mesmos'], ref:'Êx 5:20-21', tip:'Eles estavam no caminho quando saíram de Faraó.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Por que me enviaste?', ref:'Êx 5:22 – 6:1', bg:'egito', cue:'sonho', flags:{gente:[{...MOI, x:200}]},
   hot:[{n:'por-que',x:290,y:250,label:'Moisés leva a queixa a Deus'}], beats:[
    {who:'Moisés', t:'Senhor! Por que fizeste mal a este povo? Por que me enviaste? Porque, desde que entrei a Faraó para falar em teu nome, ele maltratou a este povo; e de nenhuma sorte livraste o teu povo.', ref:'Êx 5:22-23'},
    {who:'O Senhor', t:'Agora verás o que hei de fazer a Faraó; porque por uma mão poderosa os deixará ir.', ref:'Êx 6:1'},
    {game:'lacuna', w:'poderosa', ops:['vazia','fraca']},
    {game:'quem', ops:['Faraó','Moisés','O Senhor','Os oficiais'], ref:'Êx 5 – 6:1', done:'Faraó desafia, os oficiais acusam, Moisés se queixa a Deus, e Deus responde: agora verás.', items:[
      {t:'Quem é o Senhor, cuja voz eu ouvirei?', who:'Faraó', ref:'Êx 5:2'},
      {t:'Fizestes o nosso cheiro repelente diante de Faraó.', who:'Os oficiais', ref:'Êx 5:21'},
      {t:'Por que me enviaste?', who:'Moisés', ref:'Êx 5:22'},
      {t:'Agora verás o que hei de fazer a Faraó.', who:'O Senhor', ref:'Êx 6:1'}]},
    {game:'ordem', prompt:'Ponha o capítulo em ordem.', items:['Deixa ir o meu povo','Quem é o Senhor?','Não deis mais palha','Os oficiais são açoitados','Os oficiais culpam Moisés','Moisés leva a queixa a Deus'], ref:'Êx 5', done:'A primeira tentativa piorou tudo. Mas a última palavra foi de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Agora verás o que hei de fazer a Faraó', ref:'Êx 6:1'}
  ]}
 ],
 notes:{
  'quem-e-o-senhor':{tipo:'teo', t:'Não conheço o Senhor', p:['Faraó, que se considerava filho dos deuses, perguntou com desprezo: quem é o Senhor? Não conheço o Senhor (Êx 5:2). O resto do livro responde. Dez vezes Deus dirá: para que saibas que eu sou o Senhor (Êx 7:5,17; 8:10,22; 9:14,29).','Matthew Henry chama o pedido de Moisés de piedosamente ousado e a resposta de Faraó de impiamente ousada. E observa que, de todos os pecadores, nenhum é tão obstinado e tão difícil de convencer a deixar o pecado quanto os perseguidores.'], src:'Êx 5:1-2; 7:5,17; 9:14; 14:4,18; Matthew Henry, Comentário sobre Êxodo 5.'},
  tijolos:{tipo:'hist', t:'Tijolos sem palha', p:['No Egito, tijolos de barro do Nilo eram misturados com palha picada, que dava liga e resistência. Pinturas do túmulo de Rekhmire (Tebas, século 15 a.C.) mostram escravos estrangeiros fazendo tijolos, sob a vara dos capatazes.','Os "oficiais" eram israelitas postos sobre os seus irmãos pelos exatores egípcios (Êx 5:14). Ficavam no meio: apanhavam dos egípcios e eram odiados pelo próprio povo.'], src:'Êx 1:14; 5:6-19.'},
  'por-que':{tipo:'teo', t:'Moisés leva a queixa a Deus', p:['O primeiro passo de obediência piorou tudo. Moisés não escondeu a frustração; levou-a a Deus: por que me enviaste? (Êx 5:22). Os salmos estão cheios de orações assim (Sl 13:1; 22:1).','Matthew Henry escreve que as decepções no nosso trabalho não devem nos afastar de Deus, mas devemos pensar por que elas vêm. E Deus respondeu com uma promessa: agora verás (Êx 6:1). A noite fica mais escura antes do amanhecer.'], src:'Êx 5:22 – 6:1; Sl 13; 22:1; Lm 3:22-26; Matthew Henry, Comentário sobre Êxodo 5.'}
 },
 endTitle:'Agora verás', endText:'Moisés e Arão disseram a Faraó: deixa ir o meu povo. Faraó respondeu: quem é o Senhor? Não o conheço. Tirou a palha e manteve a conta dos tijolos. Os oficiais foram açoitados e culparam Moisés. Moisés levou a queixa a Deus, e Deus disse: agora verás o que hei de fazer a Faraó.',
 events:[['Deixa ir o meu povo','Êx 5:1'],['Quem é o Senhor?','Êx 5:2'],['Sem palha, a mesma conta','Êx 5:7-8'],['Sois ociosos','Êx 5:17'],['Por que me enviaste?','Êx 5:22'],['Agora verás','Êx 6:1']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.','Mt 11:28'],['Não sejamos inconstantes no fazer o bem, porque a seu tempo ceifaremos.','Gl 6:9'],['Para que se dobre todo joelho... e toda língua confesse que Jesus Cristo é o Senhor.','Fp 2:10-11']]},
 promessa:{t:'Deus age com mão poderosa quando tudo parece pior', ref:'Êx 6:1; Sl 30:5'},
 versiculo:{v:'Agora verás o que hei de fazer a Faraó', ref:'Êx 6:1'},
 conversa:['O que Faraó perguntou sobre o Senhor? (Êx 5:2)','O que Faraó fez depois do pedido de Moisés? (Êx 5:6-9)','O que Moisés fez quando tudo piorou? (Êx 5:22-23)'],
 read:'Leiam Êxodo 5:1 – 6:1 e o Salmo 13. Perguntem: o que fazer quando obedecer a Deus parece piorar as coisas?',
 estudo:{
  leitura:'Êxodo 5:1 – 6:1; Salmo 13; Lamentações 3:19-26; Filipenses 2:9-11',
  interpretar:[
   {q:'Faraó disse: não conheço o Senhor (Êx 5:2). Como o livro responde a isso?',
    ops:['Com os sinais e juízos, para que Faraó e o Egito soubessem que ele é o Senhor','Com uma longa conversa em que Moisés convence Faraó pela sabedoria e pela paciência','Com a conversão de Faraó, que no fim passa a adorar o Senhor junto com Israel'],
    com:'Várias vezes Deus diz: para que saibas que eu sou o Senhor (Êx 7:17; 8:10,22; 9:14,29). Faraó aprenderia quem é o Senhor, por bem ou por mal. Paulo diz que todo joelho se dobrará e toda língua confessará que Jesus Cristo é o Senhor (Fp 2:10-11).', refs:'Êx 5:2; 7:5,17; 14:4,18; Fp 2:10-11'},
   {q:'Por que obedecer a Deus pareceu piorar a situação?',
    com:'Porque Faraó reagiu para manter o controle. A esperança de liberdade fez a opressão aumentar. Deus permitiu isso para mostrar o tamanho do poder de Faraó e, depois, o tamanho do seu próprio poder. A noite mais escura veio antes do livramento.', refs:'Êx 5:6-21; 6:1; Sl 30:5'},
   {q:'O que Moisés fez com a sua frustração?',
    ops:['Levou-a a Deus em oração','Desistiu e voltou para Midiã','Brigou com os oficiais'],
    com:'Moisés tornou ao Senhor e disse: por que me enviaste? (Êx 5:22). Ele não fugiu de Deus; correu para Deus. As queixas honestas, levadas a Deus, fazem parte da fé, como nos Salmos. E Deus respondeu: agora verás.', refs:'Êx 5:22-23; Sl 13:1-6; 62:8'}
  ],
  comparar:{t:'quando piora', passagens:[
    {ref:'Êx 5:23', t:'De nenhuma sorte livraste o teu povo.'},
    {ref:'Sl 13:1', t:'Até quando te esquecerás de mim, Senhor? Para sempre?'},
    {ref:'Lm 3:22-23', t:'As misericórdias do Senhor são a causa de não sermos consumidos; novas são cada manhã.'}],
   q:'O que essas passagens mostram?',
   com:'Moisés, Davi e Jeremias levaram a Deus perguntas duras. Nenhum deles fingiu que estava tudo bem. Mas todos terminam olhando para a fidelidade de Deus.'},
  cristo:'Faraó perguntou: quem é o Senhor? A resposta veio em juízo sobre o Egito e em salvação para Israel. Em Cristo, Deus respondeu de vez: todo joelho se dobrará, e toda língua confessará que Jesus Cristo é o Senhor (Fp 2:10-11). Jesus também viu a sua obra parecer fracasso na cruz. Mas a sexta-feira escura foi o caminho para a manhã da ressurreição.',
  aplicar:['Você obedeceu a Deus e as coisas pioraram? Leve isso a ele como Moisés: com honestidade, em oração.','Há alguém "no meio", como os oficiais, sofrendo dos dois lados? Como você pode ajudar essa pessoa?']
 }});

/* ===================== Êx 6:2-30 ===================== */
CAPS.push({...ERA, id:'ex-08', title:'Êxodo 6: eu sou o Senhor, as promessas', ref:'Êx 6:2-30',
 scenes:[
  {place:'Eu sou o Senhor', ref:'Êx 6:2-5', bg:'egito', cue:'alianca', flags:{gente:[{...MOI, x:200}]},
   hot:[{n:'nome-senhor',x:290,y:250,label:'Deus Todo-poderoso e o Senhor'}], beats:[
    {who:'O Senhor', t:'Eu sou o Senhor. E eu apareci a Abraão, a Isaque e a Jacó, como o Deus Todo-poderoso; mas pelo meu nome, o Senhor, não lhes fui perfeitamente conhecido.', ref:'Êx 6:2-3'},
    {game:'lacuna', w:'Todo-poderoso', ops:['Desconhecido','Distante']},
    {who:'O Senhor', t:'Também tenho ouvido o gemido dos filhos de Israel, aos quais os egípcios fazem servir, e me lembrei do meu concerto.', ref:'Êx 6:5'},
    {game:'texto', q:'Com que nome Deus tinha aparecido aos patriarcas?', ops:['Deus Todo-poderoso','O Juiz de Israel','O Rei do Egito'], ref:'Êx 6:3; Gn 17:1', tip:'Em hebraico, El Shaddai.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Eu vos tirarei, livrarei, resgatarei, tomarei', ref:'Êx 6:6-9', bg:'olaria', cue:'abraao', flags:{gente:[...HEB,{...MOI, x:290}]},
   hot:[{n:'sete-eus',x:110,y:260,label:'Os sete "eu farei"'}], beats:[
    {who:'O Senhor', t:'Eu vos tirarei de debaixo das cargas dos egípcios, e vos livrarei da sua servidão, e vos resgatarei com braço estendido e com juízos grandes.', ref:'Êx 6:6'},
    {game:'lacuna', w:'resgatarei', ops:['esquecerei','venderei']},
    {who:'O Senhor', t:'E eu vos tomarei por meu povo, e serei vosso Deus; e sabereis que eu sou o Senhor, vosso Deus. E eu vos levarei à terra.', ref:'Êx 6:7-8'},
    {nar:'Moisés falou assim aos filhos de Israel, mas eles não ouviram a Moisés, por causa da ânsia do espírito e da dura servidão.', ref:'Êx 6:9'},
    {game:'classificar', prompt:'O que Deus prometeu fazer?', cats:['Tirar do Egito','Ter um povo','Dar a terra'], ref:'Êx 6:6-8', done:'Libertação, relação e herança: a salvação inteira está em Êxodo 6.', items:[
      {t:'Tirarei de debaixo das cargas', c:'Tirar do Egito', ref:'Êx 6:6'},
      {t:'Resgatarei com braço estendido', c:'Tirar do Egito', ref:'Êx 6:6'},
      {t:'Vos tomarei por meu povo', c:'Ter um povo', ref:'Êx 6:7'},
      {t:'Serei vosso Deus', c:'Ter um povo', ref:'Êx 6:7'},
      {t:'Vos levarei à terra', c:'Dar a terra', ref:'Êx 6:8'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os cabeças das casas', ref:'Êx 6:10-30', bg:'egito', cue:'sonho', flags:{gente:[{...MOI, x:150},{...ARAO, x:230}]},
   hot:[{n:'genealogia',x:290,y:260,label:'Por que uma lista de nomes?'}], beats:[
    {who:'Moisés', t:'Eis que os filhos de Israel me não têm ouvido; como, pois, me ouvirá Faraó? Também eu sou incircunciso de lábios.', ref:'Êx 6:12'},
    {nar:'Então o texto para e conta a família: Rúben, Simeão e Levi; e de Levi, Coate; e de Coate, Anrão, que tomou Joquebede por mulher, e ela lhe teve Arão e Moisés.', ref:'Êx 6:14-20'},
    {game:'lacuna', w:'Joquebede', ops:['Zípora','Miriã']},
    {nar:'Estes são Arão e Moisés, aos quais o Senhor disse: Tirai os filhos de Israel da terra do Egito, segundo os seus exércitos.', ref:'Êx 6:26'},
    {game:'ordem', prompt:'Ponha a família de Moisés em ordem, de pai para filho.', items:['Jacó','Levi','Coate','Anrão e Joquebede','Arão e Moisés'], ref:'Êx 6:16-20', done:'O libertador tinha nome, tribo e família: Deus age na história real.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E eu vos tomarei por meu povo, e serei vosso Deus', ref:'Êx 6:7'}
  ]}
 ],
 notes:{
  'nome-senhor':{tipo:'teo', t:'Deus Todo-poderoso e o Senhor', p:['Os patriarcas conheciam o nome "o Senhor" (Gn 15:7; 28:13), mas Deus se revelou a eles sobretudo como El Shaddai, o Deus Todo-poderoso, que promete (Gn 17:1). Agora Israel conheceria o que o nome "o Senhor" significa: o Deus que cumpre as promessas e salva.','Matthew Henry explica: os patriarcas conheciam este nome, mas não conheciam a Deus por aquilo que o nome significa, a execução das promessas. Eu sou o Senhor é o mesmo que EU SOU O QUE SOU, a fonte do ser e da bênção.'], src:'Gn 17:1; 28:13; Êx 3:14-15; 6:2-8; Matthew Henry, Comentário sobre Êxodo 6.'},
  'sete-eus':{tipo:'teo', t:'Os sete "eu farei"', p:['Em Êxodo 6:6-8 Deus repete "eu": tirarei, livrarei, resgatarei, tomarei, serei, levarei, darei. É Deus quem faz tudo. Henry diz que é linha sobre linha para assegurar que sairiam em triunfo.','E o alvo não é só sair: eu vos tomarei por meu povo, e serei vosso Deus (Êx 6:7). Henry comenta: mais do que isso não precisamos pedir, nem podemos ter, para sermos felizes. Na tradição judaica, as quatro taças da Páscoa lembram estes verbos.'], src:'Êx 6:6-8; Lv 26:12; Jr 31:33; Ap 21:3; Matthew Henry, Comentário sobre Êxodo 6.'},
  genealogia:{tipo:'hist', t:'Por que uma lista de nomes?', p:['No meio da história, o texto para e lista as famílias de Rúben, Simeão e Levi, até chegar a Arão e Moisés (Êx 6:14-27). A lista mostra que os libertadores eram de uma família real, com pais, avós e tribo: a salvação acontece na história, não num mito.','Henry observa que o povo não ouviu por causa da ânsia do espírito (Êx 6:9), e que, ao dar lugar ao descontentamento, nos privamos do conforto da palavra e da providência de Deus.'], src:'Êx 6:9,14-27; Nm 26:57-59; Lc 3:23-38; Matthew Henry, Comentário sobre Êxodo 6.'}
 },
 endTitle:'Serei vosso Deus', endText:'Deus respondeu ao desânimo de Moisés: eu sou o Senhor. Prometeu tirar, livrar, resgatar, tomar o povo para si e levá-lo à terra. O povo, esmagado pela servidão, não ouviu. Moisés disse que era incircunciso de lábios, e o texto mostra a família de onde Deus tirou Arão e Moisés.',
 events:[['Eu sou o Senhor','Êx 6:2'],['Lembrei-me do meu concerto','Êx 6:5'],['Tirarei, livrarei, resgatarei','Êx 6:6'],['Serei vosso Deus','Êx 6:7'],['Não ouviram, por causa da ânsia','Êx 6:9'],['Estes são Arão e Moisés','Êx 6:26']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Habitarei neles, e entre eles andarei; e eu serei o seu Deus, e eles serão o meu povo.','2Co 6:16'],['Nele temos a redenção pelo seu sangue.','Ef 1:7'],['Eis aqui o tabernáculo de Deus com os homens... e eles serão o seu povo.','Ap 21:3']]},
 promessa:{t:'Eu vos tomarei por meu povo, e serei vosso Deus', ref:'Êx 6:7; Ap 21:3'},
 versiculo:{v:'E eu vos tomarei por meu povo, e serei vosso Deus', ref:'Êx 6:7'},
 conversa:['Como Deus tinha aparecido a Abraão, Isaque e Jacó? (Êx 6:3)','Quais são as promessas de Êxodo 6:6-8?','Por que o povo não ouviu Moisés? (Êx 6:9)'],
 read:'Leiam Êxodo 6:2-9 e Apocalipse 21:3. Perguntem: qual é o alvo final da salvação?',
 estudo:{
  leitura:'Gênesis 17:1-8; Êxodo 6; Levítico 26:12; 2 Coríntios 6:16-18; Apocalipse 21:1-4',
  interpretar:[
   {q:'Qual é o alvo das promessas de Êxodo 6:6-8?',
    ops:['Que Deus seja o Deus deles e eles sejam o seu povo','Que Israel se torne o povo mais rico de toda a terra','Que Moisés governe o Egito no lugar de Faraó'],
    com:'Eu vos tomarei por meu povo, e serei vosso Deus (Êx 6:7). A libertação tinha um alvo: a comunhão com Deus. Essa frase atravessa a Bíblia até o fim: eles serão o seu povo, e o mesmo Deus estará com eles (Ap 21:3).', refs:'Êx 6:7; Lv 26:12; Jr 31:33; Ap 21:3'},
   {q:'Por que o povo não ouviu a mensagem de Moisés (Êx 6:9)?',
    com:'Por causa da ânsia do espírito e da dura servidão. O sofrimento tinha esmagado a esperança. Deus não desistiu deles por isso: continuou agindo, e eles creriam depois de ver (Êx 14:31). Às vezes quem sofre não consegue ouvir boas notícias, e precisa ver o amor de Deus em ação.', refs:'Êx 6:9; 14:31; Is 42:3'},
   {q:'O que significa Deus resgatar "com braço estendido"?',
    ops:['Com o seu próprio poder, visível e forte','Com a ajuda dos exércitos vizinhos de Israel','Com a força dos braços do próprio Moisés'],
    com:'O braço estendido é imagem de poder em ação (Dt 4:34; 5:15). Deus mesmo faria a obra, à vista de todos. Isaías pergunta: a quem se manifestou o braço do Senhor? E responde falando do Servo que sofre (Is 53:1).', refs:'Êx 6:6; Dt 4:34; Is 53:1'}
  ],
  comparar:{t:'serei vosso Deus', passagens:[
    {ref:'Êx 6:7', t:'Eu vos tomarei por meu povo, e serei vosso Deus.'},
    {ref:'Jr 31:33', t:'Porei a minha lei no seu interior... e eu serei o seu Deus, e eles serão o meu povo.'},
    {ref:'Ap 21:3', t:'Eles serão o seu povo, e o mesmo Deus estará com eles.'}],
   q:'O que essas passagens mostram?',
   com:'A promessa de Êxodo 6 é renovada na nova aliança e se cumpre no fim da história. Do Egito ao novo céu e nova terra, o alvo de Deus é o mesmo: ter um povo para si e morar com ele.'},
  cristo:'Deus prometeu tirar, livrar, resgatar e tomar um povo para si. Em Cristo, essas palavras se cumprem: ele nos livrou da potestade das trevas (Cl 1:13), nos resgatou com o seu sangue (Ef 1:7) e fez de nós o seu povo (1Pe 2:9-10). O braço do Senhor se manifestou no Servo que sofreu por nós (Is 53:1-5).',
  aplicar:['Leia em voz alta Êxodo 6:6-8 trocando "vos" por "me". O que Deus fez por você em Cristo?','Há alguém tão esmagado pela dor que não consegue ouvir boas notícias? Como você pode mostrar o amor de Deus em ação a essa pessoa?']
 }});

/* ===================== Êx 7 ===================== */
CAPS.push({...ERA, id:'ex-09', title:'Êxodo 7: a vara de Arão e a água em sangue', ref:'Êx 7',
 scenes:[
  {place:'Eu te tenho posto por Deus sobre Faraó', ref:'Êx 7:1-7', bg:'egito', cue:'alianca', flags:{gente:[{...MOI, x:150},{...ARAO, x:230}]},
   hot:[{n:'endurecer',x:290,y:250,label:'O coração endurecido'}], beats:[
    {who:'O Senhor', t:'Eis que te tenho posto por Deus sobre Faraó, e Arão, teu irmão, será o teu profeta.', ref:'Êx 7:1'},
    {who:'O Senhor', t:'Eu, porém, endurecerei o coração de Faraó e multiplicarei na terra do Egito os meus sinais e as minhas maravilhas.', ref:'Êx 7:3'},
    {game:'lacuna', w:'endurecerei', ops:['amolecerei','esquecerei']},
    {nar:'E fez Moisés e Arão como o Senhor lhes ordenara; assim fizeram. E Moisés era da idade de oitenta anos, e Arão, de oitenta e três anos.', ref:'Êx 7:6-7'},
    {game:'texto', q:'Que idade tinha Moisés quando falou a Faraó?', ops:['Oitenta anos','Quarenta anos','Cento e vinte anos'], ref:'Êx 7:7', tip:'Quarenta no Egito, quarenta em Midiã...'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A vara engoliu as varas', ref:'Êx 7:8-13', bg:'egito', cue:'sonho', flags:{gente:[{...ARAO, x:130},{...FARAO, x:290},{id:'mago',nm:'Mago',k:'egy',flip:true,x:230}]},
   hot:[{n:'magos',x:200,y:240,label:'Janes e Jambres'}], beats:[
    {nar:'Arão lançou a sua vara diante de Faraó e diante dos seus servos, e tornou-se em serpente.', ref:'Êx 7:10'},
    {nar:'Faraó chamou os sábios e encantadores, e os magos do Egito também fizeram o mesmo com os seus encantamentos: cada um lançou a sua vara, e tornaram-se em serpentes.', ref:'Êx 7:11-12'},
    {nar:'Mas a vara de Arão tragou as varas deles.', ref:'Êx 7:12'},
    {game:'lacuna', w:'tragou', ops:['quebrou','seguiu']},
    {game:'texto', q:'O que a vara de Arão fez com as varas dos magos?', ops:['Tragou as varas deles','Fugiu delas','Ficou igual a elas'], ref:'Êx 7:12', tip:'Mostrou quem era mais forte.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O rio se tornou em sangue', ref:'Êx 7:14-25', bg:'nilo', cue:'luto', flags:{sangue:true, gente:[{...MOI, x:120},{...ARAO, x:180}]},
   hot:[{n:'nilo-sangue',x:300,y:300,label:'O deus Nilo'}], beats:[
    {who:'O Senhor', t:'Nisto saberás que eu sou o Senhor: eis que eu, com esta vara que tenho em minha mão, ferirei as águas que estão no rio, e tornar-se-ão em sangue.', ref:'Êx 7:17'},
    {set:{sangue:true}, nar:'Arão levantou a vara e feriu as águas do rio diante de Faraó, e todas as águas do rio se tornaram em sangue. Os peixes morreram, e o rio cheirou mal.', ref:'Êx 7:20-21'},
    {game:'lacuna', w:'sangue', ops:['vinho','leite']},
    {nar:'Mas os magos fizeram também o mesmo; e o coração de Faraó se endureceu, e não os ouviu. Faraó virou-se e foi para sua casa.', ref:'Êx 7:22-23'},
    {game:'quem', ops:['O Senhor','Faraó'], ref:'Êx 7', done:'Deus diz "para que saibas"; Faraó vira as costas e vai para casa.', items:[
      {t:'Te tenho posto por Deus sobre Faraó.', who:'O Senhor', ref:'Êx 7:1'},
      {t:'Fazei por vós algum milagre.', who:'Faraó', ref:'Êx 7:9'},
      {t:'Nisto saberás que eu sou o Senhor.', who:'O Senhor', ref:'Êx 7:17'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Nisto saberás que eu sou o Senhor', ref:'Êx 7:17'}
  ]}
 ],
 notes:{
  endurecer:{tipo:'teo', t:'O coração endurecido', p:['O texto diz das duas formas: Faraó endureceu o seu coração (Êx 8:15,32) e o Senhor endureceu o coração de Faraó (Êx 7:3; 9:12). Faraó escolheu resistir, e Deus confirmou a escolha dele, usando-a para mostrar a sua glória.','Paulo cita Faraó: para isto mesmo te levantei, para em ti mostrar o meu poder (Rm 9:17). Hebreus avisa: não endureçais o vosso coração (Hb 3:15). Quem resiste à luz vai ficando mais duro.'], src:'Êx 4:21; 7:3,13; 8:15,32; 9:12,34; Rm 9:17-18; Hb 3:7-15.'},
  magos:{tipo:'hist', t:'Janes e Jambres', p:['Os magos do Egito imitaram os primeiros sinais com "encantamentos" (Êx 7:11,22). A tradição judaica guardou os nomes de dois deles, Janes e Jambres, que Paulo cita: como Janes e Jambres resistiram a Moisés, assim também estes resistem à verdade (2Tm 3:8).','A vara de Arão engoliu as varas deles (Êx 7:12): o poder de Deus é maior. Matthew Henry observa que a serpente era própria para causar espanto e terror em Faraó. E os magos logo chegariam ao limite (Êx 8:18-19).'], src:'Êx 7:8-13,22; 8:18-19; 2Tm 3:8-9; Matthew Henry, Comentário sobre Êxodo 7.'},
  'nilo-sangue':{tipo:'teo', t:'O deus Nilo', p:['O Nilo era a vida do Egito e era adorado, ligado ao deus Hapi, da cheia. A primeira praga feriu o centro da vida e da religião egípcia. Deus disse: sobre todos os deuses do Egito farei juízos (Êx 12:12).','Matthew Henry vê justiça na praga: eles tinham manchado o rio com o sangue dos filhos dos hebreus, e agora Deus tornou o rio todo em sangue. E acrescenta que a criatura que idolatramos, Deus justamente a tira de nós ou a torna amarga.'], src:'Êx 1:22; 7:14-25; 12:12; Nm 33:4; Ap 16:4-6; Matthew Henry, Comentário sobre Êxodo 7.'}
 },
 endTitle:'Para que saibas', endText:'Moisés, com oitenta anos, e Arão foram a Faraó como Deus mandou. A vara de Arão virou serpente e engoliu as varas dos magos. Depois, Arão feriu o Nilo, e as águas se tornaram em sangue. Os magos imitaram, Faraó endureceu o coração e foi para casa.',
 events:[['Por Deus sobre Faraó','Êx 7:1'],['Moisés com oitenta anos','Êx 7:7'],['A vara vira serpente','Êx 7:10'],['A vara de Arão traga as outras','Êx 7:12'],['O Nilo em sangue','Êx 7:20'],['Faraó vai para casa','Êx 7:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Para isto mesmo te levantei, para em ti mostrar o meu poder.','Rm 9:17'],['Como Janes e Jambres resistiram a Moisés, assim também estes resistem à verdade.','2Tm 3:8'],['Se ouvirdes hoje a sua voz, não endureçais o vosso coração.','Hb 3:15']]},
 promessa:{t:'O Senhor mostra que só ele é Deus', ref:'Êx 7:5,17; 12:12'},
 versiculo:{v:'Nisto saberás que eu sou o Senhor', ref:'Êx 7:17'},
 conversa:['Que idade tinham Moisés e Arão quando falaram a Faraó? (Êx 7:7)','O que aconteceu com as varas dos magos? (Êx 7:12)','Por que a primeira praga foi no rio? (Êx 7:17-21; 1:22)'],
 read:'Leiam Êxodo 7 e Hebreus 3:7-15. Perguntem: como um coração vai ficando duro?',
 estudo:{
  leitura:'Êxodo 7; Romanos 9:14-18; 2 Timóteo 3:8-9; Hebreus 3:7-15; Apocalipse 16:4-6',
  interpretar:[
   {q:'Quem endureceu o coração de Faraó?',
    ops:['Faraó endureceu o seu coração, e Deus confirmou o juízo','Moisés endureceu Faraó de propósito, com palavras duras','Os magos enfeitiçaram Faraó, e ele não teve escolha'],
    com:'O texto diz que Faraó endureceu o seu coração (Êx 8:15,32) e que o Senhor o endureceu (Êx 9:12). As duas coisas são verdade: Faraó resistiu de propósito, e Deus entregou Faraó à sua própria escolha. Hebreus avisa: não endureçais o vosso coração.', refs:'Êx 7:3,13; 8:15; 9:12; Rm 9:17-18; Hb 3:15'},
   {q:'Por que a primeira praga atingiu o Nilo?',
    com:'Porque o Nilo era a fonte de vida do Egito e era tratado como divino. E foi no Nilo que Faraó mandou lançar os meninos hebreus (Êx 1:22). Deus feriu o deus deles e mostrou que é o Senhor da criação.', refs:'Êx 1:22; 7:17-21; 12:12'},
   {q:'Por que os magos conseguiram imitar os primeiros sinais?',
    ops:['Por encantamentos, permitidos por Deus até um limite','Por serem enviados por Deus, como Moisés e Arão','Por terem aprendido os sinais com o próprio Moisés'],
    com:'Fizeram o mesmo com os seus encantamentos (Êx 7:11,22), mas a vara de Arão engoliu as deles, e logo não conseguiriam mais (Êx 8:18). O mal pode imitar, mas não pode vencer o poder de Deus.', refs:'Êx 7:11-12,22; 8:18-19; 2Ts 2:9'}
  ],
  comparar:{t:'águas em sangue', passagens:[
    {ref:'Êx 7:20', t:'Todas as águas do rio se tornaram em sangue.'},
    {ref:'Ap 16:4-5', t:'Os rios e as fontes das águas se tornaram em sangue. Justo és tu, ó Senhor.'},
    {ref:'Jo 2:9', t:'A água feita vinho.'}],
   q:'O que essas passagens mostram?',
   com:'O primeiro sinal de Moisés transformou água em sangue, um juízo. O primeiro sinal de Jesus transformou água em vinho, uma bênção. A lei mostra o juízo; a graça de Cristo traz alegria.'},
  cristo:'Moisés foi posto "por Deus" sobre Faraó, e o seu primeiro sinal transformou água em sangue, um juízo. O primeiro sinal de Jesus transformou água em vinho numa festa de casamento (Jo 2:1-11), e ele derramou o seu próprio sangue para nos salvar. A vara de Arão venceu as dos magos; Cristo, na cruz, venceu os principados e potestades (Cl 2:15).',
  aplicar:['Há uma área em que você tem resistido a Deus e sente o coração ficando mais duro? Leia Hebreus 3:15 e responda a ele hoje.','O que você trata como "Nilo", a fonte da sua segurança no lugar de Deus?']
 }});

/* ===================== Êx 8 ===================== */
CAPS.push({...ERA, id:'ex-10', title:'Êxodo 8: rãs, piolhos e moscas', ref:'Êx 8',
 scenes:[
  {place:'As rãs', ref:'Êx 8:1-15', bg:'nilo', cue:'sonho', flags:{ras:true, gente:[{...ARAO, x:130},{...FARAO, x:290}]},
   hot:[{n:'ras',x:200,y:300,label:'Amanhã'}], beats:[
    {who:'O Senhor', t:'Deixa ir o meu povo, para que me sirva. E, se recusares deixá-lo ir, eis que ferirei com rãs todos os teus termos.', ref:'Êx 8:1-2'},
    {nar:'Arão estendeu a sua mão sobre as águas do Egito, e subiram rãs e cobriram a terra do Egito: nas casas, nas camas, nos fornos e nas amassadeiras.', ref:'Êx 8:3,6'},
    {who:'Faraó', t:'Rogai ao Senhor que tire as rãs de mim e do meu povo; depois, deixarei ir o povo.', ref:'Êx 8:8'},
    {nar:'Moisés perguntou quando devia orar, e Faraó respondeu: Amanhã.', ref:'Êx 8:9-10'},
    {game:'lacuna', w:'Amanhã', ops:['Agora','Nunca']},
    {nar:'As rãs morreram, e fizeram montões delas, e a terra cheirou mal. Vendo Faraó que havia descanso, agravou o seu coração.', ref:'Êx 8:13-15'},
    {game:'texto', q:'O que Faraó fez quando as rãs morreram?', ops:['Agravou o coração e não deixou o povo ir','Deixou o povo ir no mesmo dia','Agradeceu a Deus'], ref:'Êx 8:15', tip:'"Vendo que havia descanso"...'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O dedo de Deus', ref:'Êx 8:16-19', bg:'egito', cue:'luto', flags:{gente:[{...ARAO, x:130},{id:'mago',nm:'Mago',k:'egy',flip:true,x:240},{id:'mago',nm:'Mago',k:'egy',flip:true,x:290}]},
   hot:[{n:'dedo-deus',x:200,y:240,label:'Isto é o dedo de Deus'}], beats:[
    {nar:'Arão estendeu a sua vara e feriu o pó da terra, e houve piolhos nos homens e no gado; todo o pó da terra se tornou em piolhos.', ref:'Êx 8:17'},
    {nar:'E os magos fizeram também assim com os seus encantamentos para produzir piolhos, mas não puderam.', ref:'Êx 8:18'},
    {who:'Os magos', t:'Isto é o dedo de Deus.', ref:'Êx 8:19'},
    {game:'lacuna', w:'dedo', ops:['olho','vento']},
    {game:'texto', q:'O que os magos confessaram?', ops:['Isto é o dedo de Deus','Isto é truque de Moisés','Isto é obra dos deuses do Egito'], ref:'Êx 8:19', tip:'Eles chegaram ao limite.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Gósen separada', ref:'Êx 8:20-32', bg:'egito', cue:'abraao', flags:{gente:[{...MOI, x:130},{...FARAO, x:290}]},
   hot:[{n:'gosen',x:200,y:250,label:'Separarei a terra de Gósen'}], beats:[
    {who:'O Senhor', t:'E naquele dia eu separarei a terra de Gósen, em que meu povo habita, que nela não haja enxames de moscas, para que saibas que eu sou o Senhor no meio desta terra.', ref:'Êx 8:22'},
    {game:'lacuna', w:'Gósen', ops:['Mênfis','Tebas']},
    {who:'Faraó', t:'Ide e sacrificai ao vosso Deus nesta terra.', ref:'Êx 8:25'},
    {who:'Moisés', t:'Caminho de três dias iremos ao deserto, para que sacrifiquemos ao Senhor, nosso Deus, como ele nos disser.', ref:'Êx 8:27'},
    {nar:'O Senhor tirou as moscas, e não ficou uma só. Mas agravou Faraó ainda esta vez o seu coração e não deixou ir o povo.', ref:'Êx 8:31-32'},
    {game:'classificar', prompt:'Que praga foi esta?', cats:['Sangue','Rãs','Piolhos','Moscas'], ref:'Êx 7–8', done:'Quatro pragas, e a cada uma Faraó endurece mais. Mas os magos já confessaram o dedo de Deus.', items:[
      {t:'Os peixes morreram e o rio cheirou mal', c:'Sangue', ref:'Êx 7:21'},
      {t:'Nas camas, nos fornos e nas amassadeiras', c:'Rãs', ref:'Êx 8:3'},
      {t:'Do pó da terra', c:'Piolhos', ref:'Êx 8:17'},
      {t:'Não houve em Gósen', c:'Moscas', ref:'Êx 8:22'}]},
    {game:'quem', ops:['Faraó','Moisés','Os magos'], ref:'Êx 8', done:'Faraó negocia, os magos confessam, Moisés não aceita meia obediência.', items:[
      {t:'Rogai ao Senhor que tire as rãs.', who:'Faraó', ref:'Êx 8:8'},
      {t:'Isto é o dedo de Deus.', who:'Os magos', ref:'Êx 8:19'},
      {t:'Sacrificai ao vosso Deus nesta terra.', who:'Faraó', ref:'Êx 8:25'},
      {t:'Caminho de três dias iremos ao deserto.', who:'Moisés', ref:'Êx 8:27'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Para que saibas que eu sou o Senhor no meio desta terra', ref:'Êx 8:22'}
  ]}
 ],
 notes:{
  ras:{tipo:'teo', t:'Amanhã', p:['Moisés deixou Faraó escolher a hora da oração, e Faraó disse: amanhã (Êx 8:9-10). Preferiu mais uma noite com as rãs do que se humilhar logo. A rã era ligada à deusa egípcia Heket, da fertilidade, mas virou praga.','Quando as rãs morreram, Faraó agravou o coração (Êx 8:15). Matthew Henry observa que, enquanto o ar não muda, o que derrete ao sol congela de novo à sombra: o arrependimento só por causa do aperto passa com o alívio.'], src:'Êx 8:1-15; Ec 8:11; Sl 78:34-37; Matthew Henry, Comentário sobre Êxodo 8.'},
  'dedo-deus':{tipo:'teo', t:'Isto é o dedo de Deus', p:['Os piolhos vieram do pó da terra. Henry diz que de qualquer parte da criação Deus pode tirar um açoite: até o pó obedece a ele. Os magos tentaram e não puderam, e confessaram: isto é o dedo de Deus (Êx 8:19). Henry acrescenta que, cedo ou tarde, Deus faz até os seus inimigos reconhecerem o seu poder.','Jesus usou a mesma expressão: se eu expulso os demônios pelo dedo de Deus, certamente a vós é chegado o Reino de Deus (Lc 11:20). As tábuas da lei também foram escritas pelo dedo de Deus (Êx 31:18).'], src:'Êx 8:16-19; 31:18; Sl 8:3; Lc 11:20; Matthew Henry, Comentário sobre Êxodo 8.'},
  gosen:{tipo:'teo', t:'Separarei a terra de Gósen', p:['A partir da quarta praga, Deus separa Gósen, onde Israel morava: ali não houve moscas (Êx 8:22-23). A palavra quer dizer "fazer distinção" e "redenção": Deus fez diferença entre o seu povo e o Egito.','Faraó começou a negociar: sacrificai nesta terra (Êx 8:25); depois, não vades muito longe (Êx 8:28). Moisés não aceitou meia obediência: três dias de caminho, como ele nos disser (Êx 8:27). O mundo sempre oferece um culto "sem sair do Egito".'], src:'Gn 47:4-6; Êx 8:22-28; 9:4,26; 11:7; 2Co 6:17.'}
 },
 endTitle:'O dedo de Deus', endText:'As rãs cobriram o Egito, até as camas e os fornos; Faraó pediu oração para "amanhã", e, quando as rãs morreram, endureceu de novo. O pó virou piolhos, e os magos confessaram: isto é o dedo de Deus. As moscas encheram o Egito, mas não Gósen. Faraó tentou negociar, e Moisés não aceitou meia obediência.',
 events:[['As rãs sobem do rio','Êx 8:6'],['Amanhã','Êx 8:10'],['O pó vira piolhos','Êx 8:17'],['Isto é o dedo de Deus','Êx 8:19'],['Gósen separada das moscas','Êx 8:22'],['Sacrificai nesta terra','Êx 8:25']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Se eu expulso os demônios pelo dedo de Deus, certamente a vós é chegado o Reino de Deus.','Lc 11:20'],['Eis aqui agora o tempo aceitável, eis aqui agora o dia da salvação.','2Co 6:2'],['Saí do meio deles, e apartai-vos, diz o Senhor.','2Co 6:17']]},
 promessa:{t:'Deus faz distinção entre o seu povo e o mundo', ref:'Êx 8:22-23; Ml 3:18'},
 versiculo:{v:'Para que saibas que eu sou o Senhor no meio desta terra', ref:'Êx 8:22'},
 conversa:['Quando Faraó pediu que Moisés orasse? (Êx 8:9-10)','O que os magos disseram quando não conseguiram imitar os piolhos? (Êx 8:19)','O que Deus fez com a terra de Gósen? (Êx 8:22)'],
 read:'Leiam Êxodo 8 e Lucas 11:14-20. Perguntem: por que deixar para amanhã o que Deus pede hoje?',
 estudo:{
  leitura:'Êxodo 8; Salmo 78:43-51; Lucas 11:14-20; 2 Coríntios 6:1-2,14-18',
  interpretar:[
   {q:'Por que Faraó disse "amanhã" (Êx 8:10)?',
    ops:['Porque não queria se humilhar logo, mesmo sofrendo','Porque precisava consultar antes os magos do Egito','Porque achava que o dia seguinte era sagrado'],
    com:'Faraó preferiu mais uma noite com as rãs a se humilhar já. É o retrato de quem adia a resposta a Deus. Paulo diz: eis aqui agora o tempo aceitável, eis aqui agora o dia da salvação (2Co 6:2).', refs:'Êx 8:9-10; Pv 27:1; 2Co 6:2; Hb 3:15'},
   {q:'O que significou a confissão dos magos, "isto é o dedo de Deus"?',
    com:'Que até os inimigos reconheceram que aquilo não era magia, mas poder divino. Os piolhos vieram do pó, e os magos não puderam imitar. Jesus usou a mesma expressão para mostrar que o Reino de Deus tinha chegado (Lc 11:20).', refs:'Êx 8:18-19; Lc 11:20'},
   {q:'Por que Moisés não aceitou sacrificar "nesta terra" (Êx 8:25-27)?',
    ops:['Porque Deus mandou ir três dias ao deserto, e meia obediência não serve','Porque os egípcios queriam sacrificar junto com eles, e Moisés não gostava deles','Porque não havia animais em Gósen, e a terra ficara seca depois das rãs'],
    com:'Deus tinha mandado ir ao deserto (Êx 3:18). Faraó ofereceu um culto sem sair do Egito, depois um "não vades muito longe". Moisés respondeu: como ele nos disser (Êx 8:27). Servir a Deus é obedecer do jeito dele, não do jeito do mundo.', refs:'Êx 3:18; 8:25-28; 2Co 6:17'}
  ],
  comparar:{t:'o dedo de Deus', passagens:[
    {ref:'Êx 8:19', t:'Isto é o dedo de Deus.'},
    {ref:'Êx 31:18', t:'Tábuas de pedra, escritas pelo dedo de Deus.'},
    {ref:'Lc 11:20', t:'Se eu expulso os demônios pelo dedo de Deus, certamente a vós é chegado o Reino de Deus.'}],
   q:'O que essas passagens mostram?',
   com:'O dedo de Deus julgou o Egito, escreveu a lei e, em Jesus, expulsou demônios. É o mesmo poder: Deus agindo diretamente na história. Em Cristo, o Reino de Deus chegou.'},
  cristo:'Os magos chegaram ao limite e confessaram: isto é o dedo de Deus. Jesus expulsou os demônios pelo dedo de Deus e disse: a vós é chegado o Reino de Deus (Lc 11:20). Deus separou Gósen do Egito; em Cristo, ele separa para si um povo, comprado com o seu sangue (Tt 2:14). E Cristo não aceita meia obediência: quem quiser vir após mim, tome a sua cruz e siga-me (Mc 8:34).',
  aplicar:['Há algo que você tem deixado para "amanhã" com Deus? Faça hoje.','Que "culto sem sair do Egito" o mundo tem oferecido a você? Como seria obedecer do jeito de Deus?']
 }});

})();
