/* Malaquias por blocos: Ml 1 – 4. */
window.CAPS = window.CAPS || [];
(function(){
const RET = {era:'retorno', eraName:'O retorno e a espera'};
const MAL = {id:'malaquias', nm:'Malaquias', r:'laA'};
const SAC = [{id:'sacerdote',nm:'Sacerdote',k:'old',r:'laD',x:150},{id:'sacerdote',nm:'Sacerdote',r:'laE',x:250}];
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judia',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:230},{id:'povo',nm:'Judeu',r:'laA',x:290}];

/* ===================== Ml 1 ===================== */
CAPS.push({...RET, id:'ml-01', title:'Malaquias 1: eu vos amei, diz o Senhor', ref:'Ml 1',
 scenes:[
  {place:'Em que nos amaste?', ref:'Ml 1:1-5', bg:'templo', cue:'alianca', flags:{gente:[{...MAL, x:200}]},
   hot:[{n:'amei',x:300,y:240,label:'Jacó e Esaú'}], beats:[
    {who:'Malaquias', t:'Eu vos amei, diz o Senhor; mas vós dizeis: Em que nos amaste? Não foi Esaú irmão de Jacó? Todavia, amei a Jacó.', ref:'Ml 1:2'},
    {game:'lacuna', w:'amei', ops:['esqueci','deixei']},
    {game:'texto', q:'Como o povo respondeu ao amor de Deus?', ops:['Em que nos amaste?','Obrigado, Senhor','Ficou em silêncio'], ref:'Ml 1:2', tip:'Uma pergunta desconfiada.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pão imundo no altar', ref:'Ml 1:6-10', bg:'templo', cue:'luto', flags:{gente:SAC},
   hot:[{n:'cego',x:300,y:240,label:'Oferece-o ao teu governador'}], beats:[
    {nar:'O filho honra o pai, e o servo, ao seu senhor; e, se eu sou Pai, onde está a minha honra? Ofereceis sobre o meu altar pão imundo.', ref:'Ml 1:6-7'},
    {game:'lacuna', w:'honra', ops:['casa','festa']},
    {nar:'Quando trazeis animal cego para o sacrificardes, não faz mal! Ora, apresenta-o ao teu príncipe; terá ele agrado em ti?', ref:'Ml 1:8'},
    {game:'texto', q:'Que animais os sacerdotes ofereciam?', ops:['Cegos, coxos e doentes','Os melhores do rebanho','Nenhum'], ref:'Ml 1:8', tip:'O resto, não o primeiro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Grande entre as nações', ref:'Ml 1:11-14', bg:'ceu', cue:'alianca', flags:{gloria:true},
   hot:[{n:'nacoes3',x:300,y:240,label:'Do nascente ao poente'}], beats:[
    {nar:'Mas, desde o nascente do sol até ao poente, será grande entre as nações o meu nome; e, em todo lugar, se oferecerá ao meu nome incenso e uma oblação pura.', ref:'Ml 1:11'},
    {game:'lacuna', w:'nações', ops:['muralhas','prisões']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Eu vos amei, diz o Senhor','Em que nos amaste?','Se eu sou Pai, onde está a minha honra?','Ofereceis pão imundo','Animal cego? Oferece ao teu governador','O meu nome será grande entre as nações'], ref:'Ml 1', done:'Malaquias abre com o amor de Deus, mas o povo duvida: em que nos amaste? Os sacerdotes ofereciam animais doentes, que não ousariam dar ao governador. Deus responde que o seu nome seria grande entre as nações do nascente ao poente.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eu vos amei, diz o Senhor', ref:'Ml 1:2'}
  ]}
 ],
 notes:{
  amei:{tipo:'hist', t:'Jacó e Esaú', p:['Malaquias ("meu mensageiro") profetizou depois da reconstrução do templo, provavelmente no tempo de Neemias (cerca de 450–430 a.C.): o templo funcionava, mas a devoção esfriou (Ne 13).','O livro é um diálogo: Deus afirma, o povo pergunta "em quê?", e Deus responde. A primeira palavra é amor (Ml 1:2). A prova: a escolha de Jacó, enquanto Edom (Esaú) ficou em ruínas (Ml 1:2-5). Paulo cita este verso para mostrar que a eleição é pela graça (Rm 9:13).'], src:'Gn 25:23; Ne 13; Ob 1; Ml 1:1-5; Rm 9:10-16.'},
  cego:{tipo:'hist', t:'Oferece-o ao teu governador', p:['A lei proibia oferecer animais cegos, coxos ou doentes (Lv 22:20-22; Dt 15:21). Os sacerdotes aceitavam o que sobrava e ainda diziam: que canseira! (Ml 1:13).','Deus os desafia: ofereça isso ao governador persa; ele ficaria contente? (Ml 1:8). Seria melhor alguém fechar as portas do templo do que continuar com esse culto vazio (Ml 1:10).'], src:'Lv 22:17-25; Dt 15:21; Ml 1:6-14; Rm 12:1.'},
  nacoes3:{tipo:'teo', t:'Do nascente ao poente', p:['Enquanto os sacerdotes de Jerusalém desonravam o nome de Deus, ele anuncia: do nascente ao poente, o meu nome será grande entre as nações, e em todo lugar se oferecerá a ele incenso e oferta pura (Ml 1:11).','É uma visão de adoração mundial, fora de Jerusalém. Jesus disse à samaritana que viria a hora em que os verdadeiros adoradores adorariam o Pai em espírito e em verdade, não num só monte (Jo 4:21-24).'], src:'Sl 113:3; Ml 1:11,14; Jo 4:21-24; Ap 5:8-9.'}
 },
 endTitle:'Eu vos amei', endText:'A última mensagem do Senhor a Israel, por meio de Malaquias. Deus disse: eu amei vocês. Mas vocês perguntam: em que nos amaste? Esaú não era irmão de Jacó? Mesmo assim, eu amei Jacó. O filho honra o pai, e o servo, o seu senhor. Se eu sou Pai, onde está a honra que me é devida? Vocês, sacerdotes, desprezam o meu nome. Oferecem no meu altar comida impura. Quando trazem animais cegos, coxos ou doentes para sacrificar, isso não é errado? Experimentem oferecê-los ao governador! Ele ficaria satisfeito? Seria melhor que alguém fechasse as portas do templo. Mas, do nascer ao pôr do sol, o meu nome será grande entre as nações; em toda parte se oferecerá incenso e oferta pura ao meu nome, porque eu sou um grande Rei, diz o Senhor dos Exércitos.',
 events:[['Eu vos amei','Ml 1:2'],['Em que nos amaste?','Ml 1:2'],['Onde está a minha honra?','Ml 1:6'],['Pão imundo no altar','Ml 1:7'],['Animal cego ao governador?','Ml 1:8'],['Grande entre as nações','Ml 1:11']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Como está escrito: Amei Jacó e aborreci Esaú.','Rm 9:13'],['Apresenteis o vosso corpo em sacrifício vivo, santo e agradável a Deus.','Rm 12:1'],['Os verdadeiros adoradores adorarão o Pai em espírito e em verdade.','Jo 4:23']]},
 promessa:{t:'O nome de Deus será grande entre as nações', ref:'Ml 1:11'},
 versiculo:{v:'Eu vos amei, diz o Senhor', ref:'Ml 1:2'},
 conversa:['Qual é a primeira palavra de Deus em Malaquias? (Ml 1:2)','Que animais os sacerdotes ofereciam? (Ml 1:8)','Onde o nome de Deus seria grande? (Ml 1:11)'],
 read:'Leiam Malaquias 1:2,6-8 e Romanos 12:1. Perguntem: eu ofereço a Deus o meu melhor ou o que sobra?',
 estudo:{
  leitura:'Levítico 22:17-25; Neemias 13:4-14; Malaquias 1; Romanos 9:10-16; 12:1-2; João 4:19-24',
  interpretar:[
   {q:'Como Deus prova o seu amor em Ml 1:2-5?',
    ops:['Lembrando que escolheu Jacó pela graça','Prometendo riqueza a quem voltasse a crer','Mostrando que Jacó era melhor que Esaú'],
    com:'Não foi Esaú irmão de Jacó? Todavia, amei a Jacó (Ml 1:2).', refs:'Ml 1:2-5'},
   {q:'O que os sacrifícios defeituosos revelavam?',
    com:'Desprezo por Deus: davam a ele o que não dariam nem ao governador (Ml 1:6-8).', refs:'Ml 1:6-10'},
   {q:'O que Ml 1:11 anuncia?',
    ops:['Que o nome de Deus seria adorado entre todas as nações','Que só em Jerusalém o nome de Deus seria lembrado e adorado','Que as nações nunca ouviriam falar do Deus de Israel'],
    com:'Desde o nascente do sol até ao poente, será grande entre as nações o meu nome (Ml 1:11).', refs:'Ml 1:11'}
  ],
  comparar:{t:'o melhor para Deus', passagens:[
    {ref:'Ml 1:8', t:'Quando trazeis animal cego para o sacrificardes, não faz mal!'},
    {ref:'Rm 12:1', t:'Apresenteis o vosso corpo em sacrifício vivo, santo e agradável a Deus.'},
    {ref:'1Pe 1:19', t:'O precioso sangue de Cristo, como de um cordeiro imaculado e incontaminado.'}],
   q:'O que essas passagens mostram?',
   com:'Deus deu o seu melhor, o Cordeiro sem defeito, e pede de nós uma vida inteira entregue.'},
  cristo:'Os sacerdotes ofereciam animais com defeito. Deus, porém, ofereceu o Cordeiro sem mancha: Jesus (1Pe 1:19). E a promessa de que o seu nome seria grande do nascente ao poente se cumpre quando o evangelho alcança todas as nações, que agora adoram o Pai em espírito e em verdade por meio de Cristo (Jo 4:23).',
  aplicar:['Separe para Deus o primeiro e melhor do seu tempo esta semana.','Agradeça pelo amor que Deus mostrou a você ao escolhê-lo em Cristo.']
 }});

/* ===================== Ml 2 ===================== */
CAPS.push({...RET, id:'ml-02', title:'Malaquias 2: a aliança de Levi e a fidelidade no casamento', ref:'Ml 2',
 scenes:[
  {place:'A lei da verdade na boca', ref:'Ml 2:1-9', bg:'templo', cue:'luto', flags:{gente:SAC},
   hot:[{n:'levi',x:300,y:240,label:'O mensageiro do Senhor'}], beats:[
    {nar:'A lei da verdade esteve na sua boca, e a iniquidade não se achou nos seus lábios; andou comigo em paz e em retidão e da iniquidade apartou a muitos.', ref:'Ml 2:6'},
    {game:'lacuna', w:'verdade', ops:['guerra','riqueza']},
    {nar:'Porque os lábios do sacerdote guardarão a ciência, e da sua boca buscarão a lei, porque ele é o anjo do Senhor dos Exércitos.', ref:'Ml 2:7'},
    {game:'texto', q:'O que o povo devia buscar na boca do sacerdote?', ops:['A lei de Deus','Notícias','Profecias de riqueza'], ref:'Ml 2:7', tip:'Ele era mensageiro de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não temos todos um mesmo Pai?', ref:'Ml 2:10-16', bg:'tendas', cue:'luto', flags:{gente:[{id:'marido',nm:'Marido',r:'laD',x:150},{id:'esposa',nm:'Esposa',k:'woman',r:'laE',x:250, ex:'chora'}]},
   hot:[{n:'casamento',x:300,y:240,label:'A mulher da tua mocidade'}], beats:[
    {who:'Malaquias', t:'O Senhor foi testemunha entre ti e a mulher da tua mocidade, para com a qual tu foste desleal, sendo ela a tua companheira e a mulher do teu concerto.', ref:'Ml 2:14'},
    {game:'lacuna', w:'mocidade', ops:['velhice','cidade']},
    {nar:'Porque o Senhor, Deus de Israel, diz que aborrece o repúdio. Portanto, guardai-vos em vosso espírito e não sejais desleais.', ref:'Ml 2:16'},
    {game:'texto', q:'Quem foi testemunha do casamento?', ops:['O próprio Senhor','Só os parentes','Ninguém'], ref:'Ml 2:14', tip:'O casamento é uma aliança diante de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Onde está o Deus do juízo?', ref:'Ml 2:17', bg:'portas', cue:'luto', flags:{gente:POVO},
   hot:[{n:'cansado',x:300,y:240,label:'Enfadais o Senhor com palavras'}], beats:[
    {nar:'Enfadais ao Senhor com vossas palavras; e ainda dizeis: Em que o enfadamos? Nisto, que dizeis: Qualquer que faz o mal passa por bom aos olhos do Senhor; ou: Onde está o Deus do juízo?', ref:'Ml 2:17'},
    {game:'lacuna', w:'juízo', ops:['amor','templo']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['A lei da verdade esteve na sua boca','Os lábios do sacerdote guardarão a ciência','Não temos todos um mesmo Pai?','A mulher da tua mocidade','O Senhor aborrece o repúdio','Onde está o Deus do juízo?'], ref:'Ml 2', done:'Malaquias lembra a aliança com Levi: o sacerdote devia ter a verdade na boca e ensinar a lei, mas os sacerdotes desviaram o povo. Os homens eram infiéis às esposas da juventude, e Deus, testemunha do casamento, odeia o divórcio. E o povo cansava Deus dizendo que ele não fazia justiça.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Guardai-vos em vosso espírito e não sejais desleais', ref:'Ml 2:16'}
  ]}
 ],
 notes:{
  levi:{tipo:'teo', t:'O mensageiro do Senhor', p:['Deus lembra a aliança de vida e paz que fez com Levi (Nm 25:12-13; Dt 33:8-10). O sacerdote fiel tinha a lei da verdade na boca, andava com Deus em paz e afastava muitos do pecado (Ml 2:5-6).','O sacerdote era "o mensageiro do Senhor" (Ml 2:7), a mesma palavra do nome Malaquias. Mas os sacerdotes do tempo de Malaquias se desviaram, fizeram muitos tropeçar e favoreciam alguns na lei; por isso seriam desprezados (Ml 2:8-9).'], src:'Nm 25:10-13; Dt 33:8-10; Ml 2:1-9; Tg 3:1.'},
  casamento:{tipo:'hist', t:'A mulher da tua mocidade', p:['Muitos homens de Judá se casavam com mulheres que serviam outros deuses (Ml 2:11; Ne 13:23-27) e se divorciavam das esposas com quem tinham casado na juventude (Ml 2:14).','O Senhor foi testemunha da aliança do casamento (Ml 2:14). Ele fez marido e mulher um só, buscando uma descendência fiel (Ml 2:15). "Eu odeio o divórcio" (Ml 2:16). Jesus ensinou o mesmo: o que Deus uniu, não o separe o homem (Mt 19:4-6).'], src:'Gn 2:24; Ne 13:23-27; Ml 2:10-16; Mt 19:3-9; Ef 5:25-33.'},
  cansado:{tipo:'teo', t:'Enfadais o Senhor com palavras', p:['O povo cansava Deus com palavras cínicas: quem faz o mal é bom aos olhos de Deus; onde está o Deus da justiça? (Ml 2:17). Achavam que Deus tinha deixado de se importar.','A resposta vem logo no capítulo seguinte: o Senhor que vocês buscam virá de repente ao seu templo (Ml 3:1). Deus não esqueceu a justiça; ela viria em pessoa.'], src:'Sl 73:2-17; Ml 2:17 – 3:1; 2Pe 3:3-9.'}
 },
 endTitle:'Fidelidade', endText:'Deus falou aos sacerdotes: a minha aliança com Levi era de vida e paz. A lei verdadeira estava na boca dele, e nenhuma mentira se achava nos seus lábios; ele andou comigo em paz e retidão e afastou muitos do pecado. Os lábios do sacerdote devem guardar o conhecimento, e da boca dele o povo deve buscar a lei, porque ele é o mensageiro do Senhor dos Exércitos. Mas vocês se desviaram do caminho e fizeram muitos tropeçar. Não temos todos o mesmo Pai? Não fomos criados pelo mesmo Deus? Por que somos infiéis uns com os outros? O Senhor foi testemunha entre você e a mulher da sua juventude, com quem você foi infiel, embora ela fosse a sua companheira, a mulher da sua aliança. Eu odeio o divórcio, diz o Senhor. Cuidem de vocês mesmos e não sejam infiéis. Vocês cansam o Senhor dizendo: onde está o Deus da justiça?',
 events:[['A aliança com Levi','Ml 2:5'],['A lei da verdade na boca','Ml 2:6'],['O sacerdote, mensageiro do Senhor','Ml 2:7'],['Um mesmo Pai','Ml 2:10'],['A mulher da tua mocidade','Ml 2:14'],['Onde está o Deus do juízo?','Ml 2:17']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Portanto, o que Deus ajuntou não separe o homem.','Mt 19:6'],['Vós, maridos, amai vossa mulher, como também Cristo amou a igreja.','Ef 5:25'],['Vós sois o sacerdócio real.','1Pe 2:9']]},
 promessa:{t:'Deus é testemunha da aliança fiel', ref:'Ml 2:14'},
 versiculo:{v:'Guardai-vos em vosso espírito e não sejais desleais', ref:'Ml 2:16'},
 conversa:['O que devia estar na boca do sacerdote? (Ml 2:6-7)','Quem é testemunha do casamento? (Ml 2:14)','O que o povo perguntava sobre Deus? (Ml 2:17)'],
 read:'Leiam Malaquias 2:13-16 e Efésios 5:25-33. Perguntem: como posso ser fiel nas minhas alianças, em casa e com Deus?',
 estudo:{
  leitura:'Números 25:10-13; Neemias 13:23-31; Malaquias 2; Mateus 19:3-9; Efésios 5:22-33',
  interpretar:[
   {q:'Como era o sacerdote fiel segundo Ml 2:6-7?',
    ops:['Tinha a verdade na boca, andava com Deus e ensinava a lei','Tinha muitas terras, vivia longe do povo e guardava os segredos da lei','Falava pouco, jejuava todos os dias e recebia só as melhores ofertas'],
    com:'A lei da verdade esteve na sua boca... andou comigo em paz e em retidão (Ml 2:6).', refs:'Ml 2:5-7'},
   {q:'Por que Deus se importa com o casamento?',
    com:'Porque é uma aliança da qual ele é testemunha, e ele busca uma descendência fiel (Ml 2:14-15).', refs:'Ml 2:13-16'},
   {q:'Qual era o cinismo do povo em Ml 2:17?',
    ops:['Dizer que Deus não fazia justiça e aprovava o mal','Dizer que Deus amava só os sacerdotes do templo','Dizer que o templo era pequeno demais para tanta gente'],
    com:'Onde está o Deus do juízo? (Ml 2:17).', refs:'Ml 2:17'}
  ],
  comparar:{t:'a aliança do casamento', passagens:[
    {ref:'Gn 2:24', t:'E serão ambos uma carne.'},
    {ref:'Ml 2:14', t:'O Senhor foi testemunha entre ti e a mulher da tua mocidade.'},
    {ref:'Mt 19:6', t:'O que Deus ajuntou não separe o homem.'}],
   q:'O que essas passagens mostram?',
   com:'O casamento é uma aliança feita diante de Deus, desde a criação.'},
  cristo:'Os sacerdotes falharam em ter a verdade na boca. Jesus é o Mensageiro perfeito, cheio de graça e de verdade (Jo 1:14). O povo foi infiel nas suas alianças, mas Cristo é o Noivo fiel que ama a igreja e se entregou por ela (Ef 5:25). Nele, Deus mostra que não se esqueceu da justiça.',
  aplicar:['Ore pela fidelidade dos casamentos da sua família e igreja.','Fale a verdade com amor, como um "mensageiro" de Deus, nesta semana.']
 }});

/* ===================== Ml 3 ===================== */
CAPS.push({...RET, id:'ml-03', title:'Malaquias 3: eis que eu envio o meu anjo', ref:'Ml 3',
 scenes:[
  {place:'O mensageiro prepara o caminho', ref:'Ml 3:1-4', bg:'templo', cue:'alianca', flags:{gloria:true},
   hot:[{n:'mensageiro',x:300,y:240,label:'Fogo de ourives'}], beats:[
    {nar:'Eis que eu envio o meu anjo, que preparará o caminho diante de mim; e, de repente, virá ao seu templo o Senhor, a quem vós buscais, o anjo do concerto, a quem vós desejais.', ref:'Ml 3:1'},
    {game:'lacuna', w:'caminho', ops:['palácio','exército']},
    {nar:'Porque ele será como o fogo do ourives e como o sabão dos lavandeiros.', ref:'Ml 3:2'},
    {game:'texto', q:'O que o mensageiro faria?', ops:['Prepararia o caminho diante do Senhor','Construiria o templo','Seria rei'], ref:'Ml 3:1', tip:'Um precursor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Roubará o homem a Deus?', ref:'Ml 3:6-12', bg:'templo', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'dizimos',x:300,y:240,label:'As janelas do céu'}], beats:[
    {nar:'Porque eu, o Senhor, não mudo; por isso, vós, ó filhos de Jacó, não sois consumidos. Tornai vós para mim, e eu tornarei para vós.', ref:'Ml 3:6-7'},
    {who:'Malaquias', t:'Trazei todos os dízimos à casa do tesouro, para que haja mantimento na minha casa, e depois fazei prova de mim, diz o Senhor dos Exércitos, se eu não vos abrir as janelas do céu.', ref:'Ml 3:10'},
    {game:'lacuna', w:'janelas', ops:['portas','muralhas']},
    {game:'texto', q:'Por que os filhos de Jacó não foram consumidos?', ops:['Porque o Senhor não muda','Porque eram fortes','Porque eram ricos'], ref:'Ml 3:6', tip:'A fidelidade de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O memorial', ref:'Ml 3:16-18', bg:'tendas', cue:'alianca', flags:{gloria:true, gente:POVO.slice(0,3)},
   hot:[{n:'memorial',x:300,y:240,label:'A minha propriedade peculiar'}], beats:[
    {nar:'Então, aqueles que temem ao Senhor falam cada um com o seu companheiro; e o Senhor atenta e ouve; e há um memorial escrito diante dele, para os que temem ao Senhor e para os que se lembram do seu nome.', ref:'Ml 3:16'},
    {game:'lacuna', w:'memorial', ops:['tesouro','muro']},
    {nar:'E eles serão meus, diz o Senhor dos Exércitos, naquele dia que farei, serão para mim particular tesouro.', ref:'Ml 3:17'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Eis que eu envio o meu anjo','De repente virá ao seu templo o Senhor','Como o fogo do ourives','Eu, o Senhor, não mudo','Trazei todos os dízimos','Um memorial para os que temem ao Senhor'], ref:'Ml 3', done:'Ao povo que perguntava "onde está o Deus da justiça?", Deus responde: enviarei o meu mensageiro, e depois o próprio Senhor virá ao seu templo para purificar o povo como fogo. Ele não muda; chama o povo a voltar e a confiar. E guarda num memorial os nomes dos que o temem.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eis que eu envio o meu anjo, que preparará o caminho diante de mim', ref:'Ml 3:1'}
  ]}
 ],
 notes:{
  mensageiro:{tipo:'teo', t:'Fogo de ourives', p:['Respondendo a "onde está o Deus do juízo?" (Ml 2:17), Deus promete dois personagens: o "meu mensageiro", que prepara o caminho, e "o Senhor", o Anjo da aliança, que vem de repente ao seu templo (Ml 3:1).','Jesus disse que João Batista era esse mensageiro (Mt 11:10), e Marcos começa o evangelho com este verso (Mc 1:2). O Senhor que vem é como fogo que purifica a prata e sabão que limpa a roupa: refinaria os levitas para oferecerem em justiça (Ml 3:2-4).'], src:'Is 40:3; Ml 3:1-4; Mt 11:10; Mc 1:2; Lc 2:22-32.'},
  dizimos:{tipo:'teo', t:'As janelas do céu', p:['"Eu, o Senhor, não mudo; por isso vocês não foram destruídos" (Ml 3:6). A fidelidade de Deus é a razão de o povo ainda existir. E ele chama de novo: voltem para mim, e eu voltarei para vocês (Ml 3:7; Zc 1:3).','O povo roubava a Deus nos dízimos e ofertas (Ml 3:8), que sustentavam os levitas e os pobres (Dt 14:28-29; Ne 13:10-12). Deus convida a confiar: tragam tudo e vejam se eu não abro as janelas do céu (Ml 3:10). É o único lugar em que Deus diz "provai-me".'], src:'Nm 23:19; Dt 14:22-29; Ne 13:10-12; Ml 3:6-12; Tg 1:17; 2Co 9:6-8.'},
  memorial:{tipo:'teo', t:'A minha propriedade peculiar', p:['Alguns diziam: é inútil servir a Deus; os arrogantes prosperam (Ml 3:13-15). Mas os que temiam ao Senhor conversavam entre si, e Deus ouvia e mandava escrever um livro de memória com os seus nomes (Ml 3:16).','Eles seriam o tesouro particular de Deus naquele dia (Ml 3:17; Êx 19:5), e ele os pouparia como um pai poupa o filho que o serve. Então se veria de novo a diferença entre o justo e o ímpio (Ml 3:18).'], src:'Êx 19:5; Sl 56:8; Ml 3:13-18; Lc 10:20; Ap 20:12.'}
 },
 endTitle:'O mensageiro', endText:'Deus respondeu: vejam, eu enviarei o meu mensageiro, que preparará o caminho diante de mim. E, de repente, virá ao seu templo o Senhor que vocês buscam, o mensageiro da aliança que vocês desejam. Mas quem suportará o dia da sua vinda? Ele será como o fogo que refina a prata e como o sabão do lavandeiro. Eu, o Senhor, não mudo; por isso vocês, filhos de Jacó, não foram destruídos. Voltem para mim, e eu voltarei para vocês. Será que um homem pode roubar a Deus? Mas vocês me roubam nos dízimos e nas ofertas. Tragam todos os dízimos ao depósito do templo, para que haja alimento na minha casa, e ponham-me à prova, diz o Senhor dos Exércitos, e vejam se não abrirei as janelas do céu e não derramarei sobre vocês bênção sem medida. Então os que temiam ao Senhor conversaram uns com os outros, e o Senhor ouviu. Foi escrito diante dele um livro de memória sobre os que o temem e honram o seu nome. Eles serão meus, diz o Senhor; serão o meu tesouro especial.',
 events:[['Eis que eu envio o meu anjo','Ml 3:1'],['O Senhor virá ao seu templo','Ml 3:1'],['Como o fogo do ourives','Ml 3:2'],['Eu, o Senhor, não mudo','Ml 3:6'],['As janelas do céu','Ml 3:10'],['O memorial escrito','Ml 3:16']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque é este de quem está escrito: Eis que diante da tua face envio o meu anjo, que preparará diante de ti o teu caminho.','Mt 11:10'],['Jesus Cristo é o mesmo ontem, e hoje, e eternamente.','Hb 13:8'],['Alegrai-vos antes por estarem os vossos nomes escritos nos céus.','Lc 10:20']]},
 promessa:{t:'O Senhor virá de repente ao seu templo', ref:'Ml 3:1'},
 versiculo:{v:'Eis que eu envio o meu anjo, que preparará o caminho diante de mim', ref:'Ml 3:1'},
 conversa:['O que o mensageiro faria? (Ml 3:1)','Por que os filhos de Jacó não foram consumidos? (Ml 3:6)','O que foi escrito diante de Deus? (Ml 3:16)'],
 read:'Leiam Malaquias 3:1,6,16-17 e Marcos 1:1-4. Perguntem: quem preparou o caminho para Jesus, e como ele veio ao templo?',
 estudo:{
  leitura:'Isaías 40:3-5; Malaquias 3; Mateus 11:7-15; Marcos 1:1-8; Lucas 2:22-38; Hebreus 13:8',
  interpretar:[
   {q:'Quem é o mensageiro de Ml 3:1, segundo Jesus?',
    ops:['João Batista','Elias em pessoa','Malaquias'],
    com:'Porque é este de quem está escrito: Eis que diante da tua face envio o meu anjo (Mt 11:10).', refs:'Ml 3:1; Mt 11:10'},
   {q:'Por que o povo não tinha sido destruído?',
    com:'Porque o Senhor não muda: a sua fidelidade à aliança é a razão de o povo existir (Ml 3:6).', refs:'Ml 3:6-7'},
   {q:'O que o "memorial" de Ml 3:16 mostra?',
    ops:['Que Deus ouve e lembra dos que o temem, mesmo quando parecem esquecidos','Que Deus anota os pecados de todos para lembrá-los no juízo, mesmo os já perdoados','Que os sacerdotes guardavam no templo o nome de quem pagava o dízimo em dia'],
    com:'Há um memorial escrito diante dele, para os que temem ao Senhor (Ml 3:16).', refs:'Ml 3:13-18'}
  ],
  comparar:{t:'o mensageiro que prepara o caminho', passagens:[
    {ref:'Is 40:3', t:'Preparai o caminho do Senhor.'},
    {ref:'Ml 3:1', t:'Eis que eu envio o meu anjo, que preparará o caminho diante de mim.'},
    {ref:'Mc 1:2-4', t:'Eis que eu envio o meu anjo ante a tua face... apareceu João batizando no deserto.'}],
   q:'O que essas passagens mostram?',
   com:'Isaías e Malaquias anunciaram o precursor, e o evangelho começa com ele: João Batista.'},
  cristo:'Malaquias prometeu um mensageiro e depois a vinda repentina do Senhor ao seu templo. João Batista preparou o caminho (Mc 1:2-4), e Jesus, o Senhor, veio ao templo: foi apresentado ali ainda bebê (Lc 2:22-32) e depois o purificou (Jo 2:13-17). Ele é o Anjo da aliança, que não muda (Hb 13:8).',
  aplicar:['Agradeça porque Deus não muda e por isso você não foi consumido.','Pratique a generosidade com Deus e com os necessitados, confiando nele.']
 }});

/* ===================== Ml 4 ===================== */
CAPS.push({...RET, id:'ml-04', title:'Malaquias 4: o Sol da Justiça e o profeta Elias', ref:'Ml 4',
 scenes:[
  {place:'O dia que arde como forno', ref:'Ml 4:1', bg:'deserto', cue:'luto', flags:{},
   hot:[{n:'forno',x:300,y:240,label:'Nem raiz nem ramo'}], beats:[
    {nar:'Porque eis que aquele dia vem ardendo como forno; todos os soberbos e todos os que cometem impiedade serão como palha; e o dia que está para vir os abrasará, diz o Senhor dos Exércitos.', ref:'Ml 4:1'},
    {game:'lacuna', w:'forno', ops:['rio','jardim']},
    {game:'texto', q:'Como seriam os soberbos naquele dia?', ops:['Como palha no fogo','Como árvores firmes','Como estrelas'], ref:'Ml 4:1', tip:'Nada sobraria.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Nascerá o Sol da Justiça', ref:'Ml 4:2-3', bg:'campina', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'sol',x:300,y:240,label:'Salvação debaixo das asas'}], beats:[
    {who:'Malaquias', t:'Mas para vós que temeis o meu nome nascerá o Sol da Justiça e salvação trará debaixo das suas asas; e saireis e crescereis como os bezerros do cevadouro.', ref:'Ml 4:2'},
    {game:'lacuna', w:'Justiça', ops:['Guerra','Noite']},
    {game:'texto', q:'O que nasceria para os que temem a Deus?', ops:['O Sol da Justiça, trazendo cura','Uma tempestade','Um forno'], ref:'Ml 4:2', tip:'O mesmo dia, outro resultado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O profeta Elias', ref:'Ml 4:4-6', bg:'deserto', cue:'alianca', flags:{gloria:true, gente:[{id:'elias',nm:'Elias',k:'old',r:'laD',x:200}]},
   hot:[{n:'elias3',x:300,y:240,label:'Quatrocentos anos de silêncio'}], beats:[
    {nar:'Lembrai-vos da Lei de Moisés, meu servo, a qual lhe mandei em Horebe para todo o Israel, a saber, estatutos e juízos.', ref:'Ml 4:4'},
    {nar:'Eis que eu vos envio o profeta Elias, antes que venha o dia grande e terrível do Senhor; e converterá o coração dos pais aos filhos e o coração dos filhos a seus pais.', ref:'Ml 4:5-6'},
    {game:'lacuna', w:'Elias', ops:['Moisés','Davi']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Aquele dia vem ardendo como forno','Os soberbos serão como palha','Nascerá o Sol da Justiça','Salvação debaixo das suas asas','Lembrai-vos da Lei de Moisés','Eis que eu vos envio o profeta Elias'], ref:'Ml 4', done:'O Antigo Testamento termina com o dia do Senhor: fogo para os orgulhosos, mas, para os que temem a Deus, o nascer do Sol da Justiça com cura nas suas asas. Malaquias manda lembrar a lei de Moisés e esperar o profeta Elias, que voltaria os corações. Depois, quatrocentos anos de silêncio, até que um anjo anunciou: ele virá no espírito e poder de Elias.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Para vós que temeis o meu nome nascerá o Sol da Justiça', ref:'Ml 4:2'}
  ]}
 ],
 notes:{
  forno:{tipo:'teo', t:'Nem raiz nem ramo', p:['O dia do Senhor vem ardendo como forno; os orgulhosos e os que praticam o mal serão como palha, sem raiz nem ramo (Ml 4:1). É a resposta final aos que diziam que servir a Deus era inútil e que os arrogantes eram felizes (Ml 3:14-15).','João Batista usou imagens parecidas: o machado à raiz das árvores, a palha queimada em fogo que não se apaga (Mt 3:10-12).'], src:'Ml 3:13 – 4:1; Mt 3:10-12; 2Pe 3:7.'},
  sol:{tipo:'teo', t:'Salvação debaixo das asas', p:['O mesmo dia que queima os soberbos é amanhecer para os que temem a Deus: nascerá o Sol da Justiça, com cura nas suas asas (os seus raios) (Ml 4:2). Eles sairão saltando como bezerros soltos do curral.','Zacarias, pai de João Batista, cantou que, pela misericórdia de Deus, "o Oriente do alto nos visitou" (Lc 1:78), uma provável alusão a este verso. Jesus disse: eu sou a luz do mundo (Jo 8:12). Na sua volta, os justos resplandecerão como o sol (Mt 13:43).'], src:'Is 60:1-3; Ml 4:2-3; Lc 1:76-79; Jo 8:12; Ap 22:16.'},
  elias3:{tipo:'hist', t:'Quatrocentos anos de silêncio', p:['As últimas palavras do Antigo Testamento mandam lembrar a lei de Moisés (Ml 4:4) e esperar o profeta Elias antes do grande dia do Senhor, para voltar os corações dos pais aos filhos e dos filhos aos pais (Ml 4:5-6).','Depois de Malaquias, não houve novo profeta por cerca de 400 anos. Então o anjo Gabriel disse a Zacarias que o filho dele, João, iria adiante do Senhor "no espírito e poder de Elias, para converter o coração dos pais aos filhos" (Lc 1:17). Jesus confirmou: João é o Elias que havia de vir (Mt 11:14; 17:10-13). E no monte da transfiguração, Moisés e Elias apareceram com Jesus (Mt 17:3).'], src:'1Rs 17–2Rs 2; Ml 4:4-6; Lc 1:13-17; Mt 11:13-14; 17:1-13.'}
 },
 endTitle:'O Sol da Justiça', endText:'Malaquias anunciou: vem o dia ardente como um forno. Todos os arrogantes e os que fazem o mal serão como palha; aquele dia os queimará e não lhes deixará nem raiz nem galho. Mas para vocês que temem o meu nome, nascerá o Sol da Justiça, trazendo cura nos seus raios. Vocês sairão e saltarão como bezerros soltos do curral. Lembrem-se da lei do meu servo Moisés, que eu lhe dei no monte Horebe para todo o Israel. Vejam, eu enviarei a vocês o profeta Elias, antes que chegue o grande e terrível dia do Senhor. Ele fará voltar o coração dos pais para os filhos e o coração dos filhos para os pais. Com essas palavras termina o Antigo Testamento. Depois, um longo silêncio, até que um anjo apareceu no templo a um sacerdote chamado Zacarias e anunciou o nascimento de um menino que viria no espírito e no poder de Elias, para preparar o caminho do Senhor.',
 events:[['O dia que arde como forno','Ml 4:1'],['Os soberbos como palha','Ml 4:1'],['Nascerá o Sol da Justiça','Ml 4:2'],['Cura debaixo das suas asas','Ml 4:2'],['Lembrai-vos da Lei de Moisés','Ml 4:4'],['Eis que vos envio Elias','Ml 4:5']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E irá adiante dele no espírito e virtude de Elias, para converter o coração dos pais aos filhos.','Lc 1:17'],['E, se quereis dar crédito, é este o Elias que havia de vir.','Mt 11:14'],['Pelas entranhas da misericórdia do nosso Deus, com que o Oriente do alto nos visitou.','Lc 1:78']]},
 promessa:{t:'Nascerá o Sol da Justiça para os que temem a Deus', ref:'Ml 4:2'},
 versiculo:{v:'Para vós que temeis o meu nome nascerá o Sol da Justiça', ref:'Ml 4:2'},
 conversa:['Como seriam os soberbos no dia do Senhor? (Ml 4:1)','O que nasceria para os que temem a Deus? (Ml 4:2)','Que profeta Deus prometeu enviar? (Ml 4:5)'],
 read:'Leiam Malaquias 4:2-6 e Lucas 1:13-17,76-79. Perguntem: como o Antigo Testamento termina apontando para Jesus?',
 estudo:{
  leitura:'1 Reis 18:30-39; Malaquias 4; Lucas 1:11-17,67-79; Mateus 11:7-15; 17:1-13; João 8:12',
  interpretar:[
   {q:'O que o mesmo "dia" significa para soberbos e para os que temem a Deus?',
    ops:['Fogo de juízo para uns, nascer do sol e cura para outros','Descanso para uns, trabalho dobrado para outros na colheita','Uma festa para todos, sem diferença entre o justo e o soberbo'],
    com:'Aquele dia vem ardendo como forno... Mas para vós que temeis o meu nome nascerá o Sol da Justiça (Ml 4:1-2).', refs:'Ml 4:1-3'},
   {q:'Por que Malaquias manda lembrar a lei de Moisés?',
    com:'Porque, no silêncio que viria, o povo devia se firmar na palavra já dada por Deus até a chegada do precursor (Ml 4:4).', refs:'Ml 4:4'},
   {q:'Quem cumpriu o papel de Elias, segundo o Novo Testamento?',
    ops:['João Batista','Simão Pedro','O próprio Moisés'],
    com:'E irá adiante dele no espírito e virtude de Elias (Lc 1:17); é este o Elias que havia de vir (Mt 11:14).', refs:'Lc 1:17; Mt 11:14; 17:10-13'}
  ],
  comparar:{t:'do fim do AT ao começo do NT', passagens:[
    {ref:'Ml 4:5-6', t:'Eis que eu vos envio o profeta Elias... e converterá o coração dos pais aos filhos.'},
    {ref:'Lc 1:17', t:'Irá adiante dele no espírito e virtude de Elias, para converter o coração dos pais aos filhos.'},
    {ref:'Lc 1:78-79', t:'O Oriente do alto nos visitou, para alumiar os que estão assentados em trevas.'}],
   q:'O que essas passagens mostram?',
   com:'A última promessa do Antigo Testamento é a primeira a se cumprir no Novo: a Bíblia é uma só história.'},
  cristo:'O Antigo Testamento termina esperando: o Sol da Justiça vai nascer, e Elias virá antes. O evangelho de Lucas começa com o anjo anunciando João, no espírito de Elias (Lc 1:17), e Zacarias cantando que o "Oriente do alto" nos visitou (Lc 1:78). Pouco depois, em Belém, nasceu Jesus, a luz do mundo. Toda a história desde a Criação aponta para ele.',
  aplicar:['Leia Lucas 1–2 e veja como as promessas de Malaquias se cumprem.','Agradeça a Deus por cumprir cada promessa, de Gênesis a Belém, em Jesus.']
 }});

})();
