/* Jeremias por blocos, lote 5: Jr 40 – 52. */
window.CAPS = window.CAPS || [];
(function(){
const EXILIO = {era:'exilio', eraName:'O exílio na Babilônia'};
const JER = {id:'jeremias', nm:'Jeremias', r:'laA'};
const BAR = {id:'baruque', nm:'Baruque', r:'laC'};
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judia',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',r:'laA',x:230},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:290}];

/* ===================== Jr 40–44 ===================== */
CAPS.push({...EXILIO, id:'jr-26', title:'Jeremias 40–44: Gedalias e a fuga para o Egito', ref:'Jr 40–44',
 scenes:[
  {place:'Em Mispá com Gedalias', ref:'Jr 40:1 – 41:3', bg:'mispe', cue:'luto', flags:{gente:[{id:'gedalias',nm:'Gedalias',r:'laB',x:170},{...JER, x:240}]},
   hot:[{n:'gedalias',x:300,y:240,label:'Um governador assassinado'}], beats:[
    {nar:'Nebuzaradã soltou Jeremias das cadeias e disse: Toda a terra está diante de ti; para onde parecer bom aos teus olhos ir, para ali vai. E foi Jeremias a Gedalias, a Mispá, e habitou com ele no meio do povo.', ref:'Jr 40:1,4,6'},
    {game:'lacuna', w:'Mispá', ops:['Babilônia','Tiro']},
    {nar:'Mas Ismael, filho de Netanias, levantou-se e feriu à espada a Gedalias, a quem o rei de Babilônia havia posto sobre a terra.', ref:'Jr 41:2'},
    {game:'texto', q:'O que aconteceu com Gedalias?', ops:['Foi assassinado por Ismael','Virou rei de Babilônia','Fugiu para o Egito'], ref:'Jr 41:2', tip:'A paz durou pouco.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ficai nesta terra', ref:'Jr 42', bg:'tendas', cue:'alianca', flags:{gente:[{id:'joana',nm:'Joanã',r:'laC',x:160},{...JER, x:230}]},
   hot:[{n:'naoegito',x:300,y:240,label:'Não temais o rei de Babilônia'}], beats:[
    {nar:'Todo o povo disse a Jeremias: Ora por nós ao Senhor, teu Deus, para que nos ensine o caminho por onde havemos de andar. Seja ela boa ou seja má, à voz do Senhor obedeceremos.', ref:'Jr 42:2-3,6'},
    {who:'Jeremias', t:'Se ficardes quietos nesta terra, então, vos edificarei e não vos derribarei. Não temais o rei de Babilônia; porque eu sou convosco. Ó resto de Judá, não entreis no Egito.', ref:'Jr 42:10-11,19'},
    {game:'lacuna', w:'Egito', ops:['templo','campo']},
    {game:'texto', q:'Qual foi a resposta de Deus ao remanescente?', ops:['Ficar na terra e não ir ao Egito','Fugir logo para o Egito','Voltar a lutar contra a Babilônia'], ref:'Jr 42:10,19', tip:'Eu sou convosco.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Em Tafnes, no Egito', ref:'Jr 43–44', bg:'egito', cue:'luto', flags:{gente:[{...JER, x:170},{id:'mulher',nm:'Mulher de Judá',k:'woman',r:'laE',x:240}]},
   hot:[{n:'rainha',x:300,y:240,label:'A rainha dos céus'}], beats:[
    {nar:'Disseram a Jeremias: Tu dizes mentiras; não te enviou o Senhor. E foram à terra do Egito, porque não obedeceram à voz do Senhor; e vieram até Tafnes, levando também o profeta Jeremias e Baruque.', ref:'Jr 43:2,7,6'},
    {game:'lacuna', w:'mentiras', ops:['verdades','cânticos']},
    {nar:'Quanto à palavra que nos anunciaste em nome do Senhor, não obedeceremos a ti; antes, queimaremos incenso à rainha dos céus.', ref:'Jr 44:16-17'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Jeremias solto vai a Gedalias em Mispá','Ismael mata Gedalias','O povo pede: ora por nós, obedeceremos','Ficai nesta terra; não entreis no Egito','Tu dizes mentiras; e foram ao Egito','Queimaremos incenso à rainha dos céus'], ref:'Jr 40–44', done:'Depois da queda, o remanescente pediu orientação a Deus, prometeu obedecer e depois recusou a resposta. Foram ao Egito, levando Jeremias, e lá voltaram à idolatria.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não temais o rei de Babilônia; porque eu sou convosco', ref:'Jr 42:11'}
  ]}
 ],
 notes:{
  gedalias:{tipo:'hist', t:'Um governador assassinado', p:['Jeremias foi achado acorrentado entre os cativos em Ramá e solto por Nebuzaradã, que o deixou escolher: ir à Babilônia com honra ou ficar (Jr 40:1-5). Ele ficou com Gedalias, governador posto pela Babilônia em Mispá (Jr 40:6).','Gedalias aconselhou o povo a servir à Babilônia e cuidar das colheitas (Jr 40:9-12). Mas Ismael, de família real, o matou à traição num banquete (Jr 41:1-3). O povo, com medo da vingança babilônica, quis fugir (Jr 41:16-18).'], src:'2Rs 25:22-26; Jr 40:1 – 41:18.'},
  naoegito:{tipo:'teo', t:'Não temais o rei de Babilônia', p:['Joanã e o povo pediram a Jeremias que orasse e prometeram: obedeceremos, seja bom ou mau (Jr 42:1-6). Dez dias depois veio a resposta (Jr 42:7).','Deus disse: fiquem, e eu os edificarei; não temam o rei da Babilônia, porque estou com vocês; não vão ao Egito, onde a espada e a fome os alcançarão (Jr 42:10-17). Voltar ao Egito era desfazer o êxodo (Dt 17:16).'], src:'Dt 17:16; Jr 42; Is 30:1-3.'},
  rainha:{tipo:'hist', t:'A rainha dos céus', p:['Os líderes acusaram Jeremias de mentir e levaram todo o remanescente ao Egito, até Tafnes, levando também Jeremias e Baruque (Jr 43:1-7). Lá Jeremias escondeu pedras na entrada do palácio do Faraó, anunciando que Nabucodonosor viria até ali (Jr 43:8-13).','No Egito, o povo voltou a queimar incenso à "rainha dos céus", uma deusa da fertilidade, dizendo que tinham fartura quando a adoravam (Jr 44:15-19). É a última mensagem de Jeremias registrada (Jr 44:24-30).'], src:'Jr 7:18; 43:1-13; 44.'}
 },
 endTitle:'De volta ao Egito', endText:'Depois da queda de Jerusalém, Nebuzaradã encontrou Jeremias acorrentado entre os cativos e o soltou, deixando-o escolher para onde ir. Jeremias ficou em Mispá com Gedalias, o governador. Mas Ismael matou Gedalias à traição, e o povo ficou com medo da Babilônia. Eles pediram a Jeremias: ore por nós ao Senhor, e obedeceremos, seja bom ou ruim. Dez dias depois veio a resposta: fiquem nesta terra, e eu os edificarei; não tenham medo do rei da Babilônia, porque estou com vocês; não vão ao Egito. Mas eles disseram: você está mentindo. E foram para o Egito, levando Jeremias e Baruque. Lá, voltaram a queimar incenso à rainha dos céus e disseram a Jeremias: não vamos ouvir você.',
 events:[['Jeremias solto','Jr 40:4'],['Com Gedalias em Mispá','Jr 40:6'],['Ismael mata Gedalias','Jr 41:2'],['Ora por nós, obedeceremos','Jr 42:6'],['Não entreis no Egito','Jr 42:19'],['A rainha dos céus','Jr 44:17']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Por que me chamais Senhor, Senhor, e não fazeis o que eu digo?','Lc 6:46'],['Filhinhos, guardai-vos dos ídolos.','1Jo 5:21'],['Sede cumpridores da palavra e não somente ouvintes.','Tg 1:22']]},
 promessa:{t:'Deus está com o seu povo, mesmo no meio do medo', ref:'Jr 42:11'},
 versiculo:{v:'Não temais o rei de Babilônia; porque eu sou convosco', ref:'Jr 42:11'},
 conversa:['Quem matou Gedalias? (Jr 41:2)','O que o povo prometeu a Jeremias? (Jr 42:6)','O que fizeram depois da resposta de Deus? (Jr 43:7)'],
 read:'Leiam Jeremias 42:1-6 e 43:1-7 e Tiago 1:22. Perguntem: eu peço a direção de Deus já decidido a fazer o que eu quero?',
 estudo:{
  leitura:'Deuteronômio 17:16; 2 Reis 25:22-26; Jeremias 40–44; Lucas 6:46-49; Tiago 1:22-25',
  interpretar:[
   {q:'Por que o povo queria fugir para o Egito?',
    ops:['Por medo da vingança da Babilônia após a morte de Gedalias','Por causa de uma ordem que o Senhor deu a Jeremias em sonho','Por falta de comida em Judá depois de uma longa seca'],
    com:'Por causa dos caldeus, porque os temiam (Jr 41:18).', refs:'Jr 41:16-18'},
   {q:'Qual foi o erro do povo em Jr 42–43?',
    com:'Pediram a direção de Deus prometendo obedecer, mas rejeitaram a resposta porque não era o que queriam (Jr 42:5-6; 43:2).', refs:'Jr 42:1-22; 43:1-7'},
   {q:'O que o povo fez no Egito?',
    ops:['Voltou a adorar a rainha dos céus','Construiu um templo ao Senhor em Mênfis','Arrependeu-se e queimou os ídolos'],
    com:'Queimaremos incenso à rainha dos céus (Jr 44:17).', refs:'Jr 44:15-19'}
  ],
  comparar:{t:'ouvir e não fazer', passagens:[
    {ref:'Jr 42:6', t:'Seja ela boa ou seja má, à voz do Senhor obedeceremos.'},
    {ref:'Lc 6:46', t:'Por que me chamais Senhor, Senhor, e não fazeis o que eu digo?'},
    {ref:'Tg 1:22', t:'Sede cumpridores da palavra e não somente ouvintes.'}],
   q:'O que essas passagens mostram?',
   com:'Deus quer obediência, não só promessas de obediência.'},
  cristo:'O remanescente pediu direção, prometeu obedecer e fugiu para o Egito. Jesus fez o caminho contrário: quando menino foi levado ao Egito para ser protegido, e depois voltou, para que se cumprisse: do Egito chamei o meu Filho (Mt 2:15). Ele obedeceu ao Pai em tudo, até a morte (Fp 2:8), e nos chama a ser praticantes da palavra (Lc 6:46-49).',
  aplicar:['Antes de pedir direção a Deus, decida obedecer à resposta.','Pense num medo que tem levado você a "fugir para o Egito" e entregue-o a Deus.']
 }});

/* ===================== Jr 45 ===================== */
CAPS.push({...EXILIO, id:'jr-27', title:'Jeremias 45: a palavra a Baruque', ref:'Jr 45',
 scenes:[
  {place:'Ai de mim agora!', ref:'Jr 45:1-3', bg:'tendas', cue:'luto', flags:{gente:[{...BAR, x:200, ex:'chora'}]},
   hot:[{n:'baruque',x:300,y:240,label:'O escriba cansado'}], beats:[
    {nar:'A palavra que falou Jeremias, o profeta, a Baruque, quando este escrevia aquelas palavras num livro, da boca de Jeremias.', ref:'Jr 45:1'},
    {who:'Baruque', t:'Ai de mim agora! Porque me acrescentou o Senhor tristeza à minha dor; estou cansado do meu gemido e não acho descanso.', ref:'Jr 45:3'},
    {game:'lacuna', w:'descanso', ops:['trabalho','ouro']},
    {game:'texto', q:'Como Baruque se sentia?', ops:['Cansado, triste e sem descanso','Rico e feliz','Indiferente'], ref:'Jr 45:3', tip:'O peso de servir.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O que edifiquei, eu derribo', ref:'Jr 45:4', bg:'campo', cue:'luto', flags:{gente:[{...JER, x:170},{...BAR, x:240}]},
   hot:[{n:'derribo',x:300,y:240,label:'Deus também sofre'}], beats:[
    {nar:'Assim lhe dirás: Assim diz o Senhor: Eis que o que edifiquei eu derribo e o que plantei eu arranco, e isso em toda esta terra.', ref:'Jr 45:4'},
    {game:'lacuna', w:'plantei', ops:['vendi','escondi']},
    {game:'texto', q:'O que Deus estava fazendo com a terra?', ops:['Derrubando o que edificou e arrancando o que plantou','Construindo palácios','Fazendo chover'], ref:'Jr 45:4', tip:'Ecoa o chamado de Jeremias.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A tua vida por despojo', ref:'Jr 45:5', bg:'estrada', cue:'alianca', flags:{gente:[{...BAR, x:200}]},
   hot:[{n:'grandezas',x:300,y:240,label:'Não busques grandezas'}], beats:[
    {who:'Jeremias', t:'E procuras tu grandezas para ti mesmo? Não as busques; porque eis que trarei mal sobre toda a carne, diz o Senhor; porém te darei a tua alma por despojo, em todos os lugares para onde fores.', ref:'Jr 45:5'},
    {game:'lacuna', w:'grandezas', ops:['amigos','descanso']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Baruque escrevia da boca de Jeremias','Ai de mim agora!','Estou cansado e não acho descanso','O que edifiquei eu derribo','Procuras tu grandezas? Não as busques','Te darei a tua vida por despojo'], ref:'Jr 45', done:'Baruque, cansado e talvez frustrado nos sonhos, recebeu uma palavra pessoal: não busque grandezas num tempo de ruína; Deus guardaria a sua vida onde quer que fosse.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E procuras tu grandezas para ti mesmo? Não as busques', ref:'Jr 45:5'}
  ]}
 ],
 notes:{
  baruque:{tipo:'hist', t:'O escriba cansado', p:['Este pequeno capítulo volta ao quarto ano de Jeoaquim (605 a.C.), quando Baruque escreveu o rolo (Jr 45:1; 36:1-4). Ele era de família importante; o seu irmão Seraías era camareiro do rei (Jr 51:59).','Baruque desabafou: ai de mim, o Senhor juntou tristeza à minha dor; estou cansado de gemer (Jr 45:3). Servir ao lado de Jeremias custava caro.'], src:'Jr 32:12; 36:1-32; 45:1-3; 51:59.'},
  derribo:{tipo:'teo', t:'Deus também sofre', p:['A resposta de Deus começa com a sua própria dor: o que eu construí, eu mesmo estou derrubando; o que plantei, estou arrancando (Jr 45:4).','São as palavras do chamado de Jeremias (Jr 1:10). Deus não destrói com prazer; ele também perde o que plantou com amor.'], src:'Jr 1:10; 12:7; 45:4; Os 11:8.'},
  grandezas:{tipo:'teo', t:'Não busques grandezas', p:['Talvez Baruque esperasse uma carreira na corte. Deus pergunta: você busca grandes coisas para si? Não busque (Jr 45:5).','A promessa é humilde e preciosa: num tempo em que tudo cairia, Deus guardaria a vida de Baruque onde ele fosse (Jr 45:5). Jesus disse: buscai primeiro o Reino de Deus (Mt 6:33).'], src:'Jr 45:5; Mt 6:33; 16:25-26; Fp 2:3-4.'}
 },
 endTitle:'Não busques grandezas', endText:'No quarto ano de Jeoaquim, enquanto Baruque escrevia num livro as palavras que Jeremias ditava, Jeremias lhe trouxe uma palavra de Deus. Baruque tinha dito: ai de mim! O Senhor acrescentou tristeza à minha dor; estou cansado de gemer e não encontro descanso. Deus respondeu: o que eu construí, eu mesmo estou derrubando; o que plantei, estou arrancando, em toda esta terra. E você procura grandes coisas para si mesmo? Não procure. Eu vou trazer desgraça sobre toda a humanidade, mas a você darei a sua vida como prêmio, aonde quer que você vá.',
 events:[['Baruque escrevia','Jr 45:1'],['Ai de mim agora','Jr 45:3'],['Não acho descanso','Jr 45:3'],['O que edifiquei eu derribo','Jr 45:4'],['Não busques grandezas','Jr 45:5'],['A tua vida por despojo','Jr 45:5']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Buscai primeiro o Reino de Deus, e a sua justiça.','Mt 6:33'],['Quem quiser salvar a sua vida perdê-la-á.','Mt 16:25'],['Nada façais por contenda ou por vanglória.','Fp 2:3']]},
 promessa:{t:'Deus guarda a vida do seu servo aonde quer que vá', ref:'Jr 45:5'},
 versiculo:{v:'E procuras tu grandezas para ti mesmo? Não as busques', ref:'Jr 45:5'},
 conversa:['Quem era Baruque? (Jr 45:1)','Como ele se sentia? (Jr 45:3)','O que Deus prometeu a ele? (Jr 45:5)'],
 read:'Leiam Jeremias 45 e Mateus 6:31-33. Perguntem: que "grandezas" eu tenho buscado para mim?',
 estudo:{
  leitura:'Jeremias 36:1-8; 45; Mateus 6:25-34; 16:24-26; Filipenses 2:3-8',
  interpretar:[
   {q:'Por que Baruque estava desanimado?',
    ops:['O peso do serviço e da mensagem difícil o deixou sem descanso','A morte do seu irmão na guerra o deixou sem vontade de escrever','O rei lhe tomou a casa e proibiu que ele morasse em Jerusalém'],
    com:'Estou cansado do meu gemido e não acho descanso (Jr 45:3).', refs:'Jr 45:1-3'},
   {q:'O que Jr 45:4 revela sobre Deus?',
    com:'Que ele mesmo sofre ao derrubar o que construiu e arrancar o que plantou com amor (Jr 45:4).', refs:'Jr 45:4; 1:10'},
   {q:'O que significa "não busques grandezas"?',
    ops:['Não buscar fama e sucesso pessoal num tempo de juízo, mas confiar em Deus','Não aceitar nenhum trabalho importante, porque Deus só usa quem é pobre e desconhecido','Não pedir nada a Deus em oração, porque ele já resolveu tudo e não quer ouvir'],
    com:'E procuras tu grandezas para ti mesmo? Não as busques (Jr 45:5).', refs:'Jr 45:5'}
  ],
  comparar:{t:'grandezas', passagens:[
    {ref:'Jr 45:5', t:'Procuras tu grandezas para ti mesmo? Não as busques.'},
    {ref:'Mt 20:26', t:'Qualquer que, entre vós, quiser ser grande, que seja vosso serviçal.'},
    {ref:'Fp 2:7', t:'Aniquilou-se a si mesmo, tomando a forma de servo.'}],
   q:'O que essas passagens mostram?',
   com:'No Reino de Deus, a grandeza está em servir, como Cristo serviu.'},
  cristo:'Baruque queria grandezas, e Deus lhe disse: não busque. Jesus ensinou que quem quer ser grande deve ser servo (Mt 20:26), e ele mesmo, sendo Deus, tomou a forma de servo (Fp 2:7). Ele promete guardar a vida dos seus: quem perder a vida por causa dele a achará (Mt 16:25).',
  aplicar:['Troque uma ambição egoísta por um serviço escondido esta semana.','Se você está cansado de servir, leve isso a Deus com honestidade, como Baruque.']
 }});

/* ===================== Jr 46–49 ===================== */
CAPS.push({...EXILIO, id:'jr-28', title:'Jeremias 46–49: as nações em redor', ref:'Jr 46–49',
 scenes:[
  {place:'Junto ao rio Eufrates, em Carquemis', ref:'Jr 46', bg:'jordao', cue:'luto', flags:{gente:[{id:'egipcio',nm:'Soldado egípcio',r:'laB',x:200}]},
   hot:[{n:'carquemis',x:300,y:240,label:'A batalha de Carquemis'}], beats:[
    {nar:'Palavra contra o exército de Faraó-Neco, rei do Egito, que estava junto ao rio Eufrates, em Carquemis, o qual feriu Nabucodonosor, rei de Babilônia. Este dia é o dia do Senhor Jeová dos Exércitos.', ref:'Jr 46:2,10'},
    {game:'lacuna', w:'Carquemis', ops:['Siquém','Betel']},
    {nar:'Mas tu não temas, servo meu, Jacó, porque eis que te livrarei de longe. Porque eu sou contigo.', ref:'Jr 46:27-28'},
    {game:'texto', q:'O que Deus diz a Jacó no meio do juízo das nações?', ops:['Não temas, eu sou contigo','Fuja para o Egito','Lute sozinho'], ref:'Jr 46:27-28', tip:'Mesmo no juízo, uma promessa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Moabe e Amom', ref:'Jr 47–49:6', bg:'deserto', cue:'luto', flags:{gente:[{id:'moabita',nm:'Moabita',r:'laD',x:200}]},
   hot:[{n:'moabe2',x:300,y:240,label:'Vinho sobre as fezes'}], beats:[
    {nar:'Moabe esteve descansado desde a sua mocidade e repousou nas suas fezes e não foi mudado de vasilha em vasilha. Contudo, nos últimos dias, farei voltar os cativos de Moabe, diz o Senhor.', ref:'Jr 48:11,47'},
    {game:'lacuna', w:'vasilha', ops:['casa','barca']},
    {game:'texto', q:'O que Deus promete a Moabe no fim do oráculo?', ops:['Que fará voltar os seus cativos','Que nunca terá esperança','Que será rei de Israel'], ref:'Jr 48:47', tip:'Juízo com esperança.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Edom, Damasco e Elão', ref:'Jr 49:7-39', bg:'portas', cue:'alianca', flags:{gente:[{...JER, x:200}]},
   hot:[{n:'elao',x:300,y:240,label:'O meu trono em Elão'}], beats:[
    {nar:'E porei o meu trono em Elão. Acontecerá, porém, nos últimos dias, que farei voltar os cativos de Elão, diz o Senhor.', ref:'Jr 49:38-39'},
    {game:'lacuna', w:'trono', ops:['exército','muro']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Contra o Egito, em Carquemis','Este é o dia do Senhor','Não temas, servo meu, Jacó','Moabe repousou nas suas fezes','Farei voltar os cativos de Moabe','Porei o meu trono em Elão'], ref:'Jr 46–49', done:'Jeremias foi profeta "às nações" (Jr 1:5): Egito, Filístia, Moabe, Amom, Edom, Damasco, Quedar e Elão. Deus julga todas, mas para várias delas promete restauração nos últimos dias.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não temas, servo meu, Jacó, porque eu sou contigo', ref:'Jr 46:28'}
  ]}
 ],
 notes:{
  carquemis:{tipo:'hist', t:'A batalha de Carquemis', p:['Em 605 a.C., na cidade de Carquemis, junto ao Eufrates, Nabucodonosor derrotou o Faraó Neco. Foi uma das batalhas decisivas do mundo antigo: a Babilônia passou a dominar a região (Jr 46:2).','Jeremias descreve o Egito subindo como o Nilo na cheia e caindo junto ao rio (Jr 46:7-12). No meio do juízo, uma palavra a Israel: não temas, servo meu Jacó, eu sou contigo (Jr 46:27-28; Is 41:8-10).'], src:'2Rs 23:29; 24:7; Jr 1:5,10; 46.'},
  moabe2:{tipo:'hist', t:'Vinho sobre as fezes', p:['Moabe é comparado a vinho que nunca foi trocado de vasilha: ficou parado sobre a borra, com o mesmo cheiro e gosto (Jr 48:11). É a imagem de um povo acomodado, que nunca passou por prova e por isso nunca mudou.','O seu orgulho seria quebrado (Jr 48:29). Mas o oráculo termina com esperança: nos últimos dias, farei voltar os cativos de Moabe (Jr 48:47). O mesmo é dito de Amom e Elão (Jr 49:6,39).'], src:'Sf 1:12; Jr 48; 49:1-6; Rt 1:4,16.'},
  elao:{tipo:'teo', t:'O meu trono em Elão', p:['Os oráculos alcançam a Filístia (Jr 47), Edom (Jr 49:7-22), Damasco (Jr 49:23-27), as tribos árabes de Quedar (Jr 49:28-33) e Elão, no atual Irã (Jr 49:34-39).','Deus diz: porei o meu trono em Elão (Jr 49:38): ele é rei sobre todas as nações. E promete restaurar Elão nos últimos dias (Jr 49:39). Em Pentecostes, havia elamitas ouvindo o evangelho em Jerusalém (At 2:9).'], src:'Jr 47; 49:7-39; At 2:9-11; Ap 7:9.'}
 },
 endTitle:'Profeta às nações', endText:'Jeremias recebeu mensagens contra as nações vizinhas. Contra o Egito, cujo exército foi derrotado por Nabucodonosor em Carquemis, junto ao Eufrates: este é o dia do Senhor. Mas a Israel Deus disse: não tenha medo, meu servo Jacó, porque eu estou com você e o salvarei de longe. Contra os filisteus, contra Moabe, que vivia tranquilo como vinho que nunca foi mudado de vasilha e por isso não mudou, e contra Amom. Contra Edom, Damasco, as tribos de Quedar e Elão. Deus disse: porei o meu trono em Elão. E, para várias dessas nações, terminou com uma promessa: nos últimos dias, farei voltar os seus cativos.',
 events:[['O Egito em Carquemis','Jr 46:2'],['O dia do Senhor','Jr 46:10'],['Não temas, servo meu, Jacó','Jr 46:27'],['Moabe sobre as fezes','Jr 48:11'],['Os cativos de Moabe voltarão','Jr 48:47'],['O meu trono em Elão','Jr 49:38']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Partos e medos, elamitas... todos os temos ouvido em nossas próprias línguas falar das grandezas de Deus.','At 2:9-11'],['Uma multidão... de todas as nações, e tribos, e povos.','Ap 7:9'],['Ide, ensinai todas as nações.','Mt 28:19']]},
 promessa:{t:'Nos últimos dias Deus restaurará até as nações', ref:'Jr 48:47'},
 versiculo:{v:'Não temas, servo meu, Jacó, porque eu sou contigo', ref:'Jr 46:28'},
 conversa:['Onde o Egito foi derrotado? (Jr 46:2)','Com que imagem Moabe é descrito? (Jr 48:11)','Onde Deus diz que porá o seu trono? (Jr 49:38)'],
 read:'Leiam Jeremias 48:11,47 e Atos 2:5-11. Perguntem: como Deus alcança até os povos que foram inimigos?',
 estudo:{
  leitura:'Jeremias 1:4-10; 46–49; Sofonias 1:12; Atos 2:5-11; Apocalipse 7:9-10',
  interpretar:[
   {q:'Por que Jeremias fala contra tantas nações?',
    ops:['Porque foi chamado profeta às nações e Deus governa todas','Porque cada uma delas tinha maltratado Jeremias quando ele era jovem','Porque o rei de Judá lhe pagava para falar mal dos seus inimigos'],
    com:'Às nações te dei por profeta (Jr 1:5).', refs:'Jr 1:5,10; 46:1'},
   {q:'O que significa Moabe "não mudado de vasilha em vasilha"?',
    com:'Que Moabe ficou acomodado e orgulhoso, sem provas que o mudassem, como vinho parado na borra (Jr 48:11).', refs:'Jr 48:11-13,29'},
   {q:'Como terminam vários oráculos contra as nações?',
    ops:['Com promessa de restauração nos últimos dias','Com a coroação de um rei estrangeiro em Jerusalém','Com o fim de todas elas, sem nenhuma esperança'],
    com:'Nos últimos dias, farei voltar os cativos de Moabe (Jr 48:47; 49:6,39).', refs:'Jr 48:47; 49:6,39'}
  ],
  comparar:{t:'as nações', passagens:[
    {ref:'Jr 49:39', t:'Farei voltar os cativos de Elão.'},
    {ref:'At 2:9', t:'Partos e medos, elamitas.'},
    {ref:'Ap 7:9', t:'Uma multidão... de todas as nações.'}],
   q:'O que essas passagens mostram?',
   com:'A restauração prometida às nações começou em Pentecostes e se completará na glória.'},
  cristo:'Jeremias julgou as nações, mas anunciou que nos últimos dias Deus restauraria Moabe, Amom e Elão. Em Pentecostes, elamitas e gente de muitos povos ouviram as grandezas de Deus (At 2:9-11). Jesus mandou fazer discípulos de todas as nações (Mt 28:19), e no fim haverá uma multidão de todos os povos diante do Cordeiro (Ap 7:9).',
  aplicar:['Ore por um povo que hoje vive onde estavam Moabe, Edom ou Elão.','Peça a Deus que o livre de uma fé acomodada, "parada na borra".']
 }});

/* ===================== Jr 50–51 ===================== */
CAPS.push({...EXILIO, id:'jr-29', title:'Jeremias 50–51: a queda da Babilônia', ref:'Jr 50–51',
 scenes:[
  {place:'Tomada é Babilônia', ref:'Jr 50:1-20', bg:'palacio', cue:'luto', flags:{gente:[{id:'babilonio',nm:'Babilônio',r:'laD',x:200}]},
   hot:[{n:'bel2',x:300,y:240,label:'Bel confundido, Merodaque quebrado'}], beats:[
    {nar:'Anunciai entre as nações e fazei ouvir: Tomada é Babilônia, confundido está Bel, Merodaque está quebrado.', ref:'Jr 50:2'},
    {game:'lacuna', w:'Babilônia', ops:['Moabe','Tiro']},
    {nar:'Naqueles dias e naquele tempo, virão os filhos de Israel, eles e os filhos de Judá juntamente; andando e chorando, virão e buscarão ao Senhor, seu Deus.', ref:'Jr 50:4'},
    {game:'texto', q:'O que os filhos de Israel e Judá fariam quando a Babilônia caísse?', ops:['Voltariam chorando e buscando ao Senhor','Ficariam na Babilônia','Fariam guerra entre si'], ref:'Jr 50:4-5', tip:'Uma aliança eterna.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O seu Redentor é forte', ref:'Jr 50:33-46', bg:'ceu', cue:'alianca', flags:{gloria:true, gente:EXILE()},
   hot:[{n:'redentor',x:300,y:240,label:'O Senhor dos Exércitos é o seu nome'}], beats:[
    {who:'Jeremias', t:'Mas o seu Redentor é forte, o Senhor dos Exércitos é o seu nome; certamente defenderá em juízo a causa deles.', ref:'Jr 50:34'},
    {game:'lacuna', w:'Redentor', ops:['inimigo','servo']},
    {game:'texto', q:'Quem é o Redentor forte de Israel?', ops:['O Senhor dos Exércitos','O rei da Pérsia','Um anjo'], ref:'Jr 50:34', tip:'Ele defende a causa do seu povo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O livro no Eufrates', ref:'Jr 51:59-64', bg:'jordao', cue:'luto', flags:{gente:[{id:'seraias',nm:'Seraías',r:'laC',x:200}]},
   hot:[{n:'pedra3',x:300,y:240,label:'Assim será afundada Babilônia'}], beats:[
    {nar:'Jeremias escreveu num livro todo o mal que havia de vir sobre Babilônia. E disse a Seraías: Quando acabares de ler este livro, atar-lhe-ás uma pedra e lançá-lo-ás no meio do Eufrates. E dirás: Assim será afundada Babilônia e não se levantará.', ref:'Jr 51:60,63-64'},
    {game:'lacuna', w:'pedra', ops:['flor','corda']},
    {nar:'Até aqui as palavras de Jeremias.', ref:'Jr 51:64'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Tomada é Babilônia, Bel confundido','Israel e Judá voltam buscando ao Senhor','O seu Redentor é forte','Jeremias escreve contra Babilônia','Seraías lê o livro e o amarra a uma pedra','Assim será afundada Babilônia'], ref:'Jr 50–51', done:'A Babilônia, instrumento de Deus para disciplinar Judá, também seria julgada pelo seu orgulho. O Redentor forte defenderia o seu povo e o traria de volta. O livro afundado no Eufrates selou a profecia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O seu Redentor é forte, o Senhor dos Exércitos é o seu nome', ref:'Jr 50:34'}
  ]}
 ],
 notes:{
  bel2:{tipo:'hist', t:'Bel confundido, Merodaque quebrado', p:['Os dois últimos oráculos, os mais longos, são contra a própria Babilônia (Jr 50–51). Bel e Merodaque (Marduque) eram os seus deuses principais (Jr 50:2).','Um povo do norte, os medos e persas, a derrubaria (Jr 50:3,9; 51:11,28). Isso aconteceu em 539 a.C. Ao mesmo tempo, Israel e Judá voltariam juntos, chorando e buscando a Deus, para uma aliança eterna que não se esquece (Jr 50:4-5).'], src:'Is 46:1; Jr 50:1-20; 51:11,28; Dn 5:30-31.'},
  redentor:{tipo:'teo', t:'O Senhor dos Exércitos é o seu nome', p:['Os opressores de Israel não queriam soltá-lo, mas o seu Redentor é forte (Jr 50:33-34). "Redentor" (go\'el) era o parente que resgatava o familiar escravo ou pobre (Lv 25:48; Rt 4:4).','Deus buscaria a iniquidade de Israel e não a acharia, porque perdoaria o remanescente (Jr 50:20). Ele mesmo pleitearia a causa do seu povo (Jr 50:34; 51:36).'], src:'Lv 25:47-49; Rt 4:1-10; Jó 19:25; Jr 50:20,33-34.'},
  pedra3:{tipo:'hist', t:'Assim será afundada Babilônia', p:['No quarto ano de Zedequias (594 a.C.), Seraías, irmão de Baruque, foi à Babilônia com o rei. Jeremias lhe deu um livro com as profecias contra a Babilônia (Jr 51:59-60).','Depois de lê-lo lá, Seraías devia amarrar uma pedra e jogá-lo no Eufrates, dizendo: assim afundará a Babilônia (Jr 51:61-64). O Apocalipse usa a mesma imagem: um anjo lança uma pedra no mar, e assim será lançada a grande Babilônia (Ap 18:21).'], src:'Jr 51:59-64; Ap 18:21.'}
 },
 endTitle:'A queda da Babilônia', endText:'Jeremias anunciou às nações: a Babilônia foi tomada, Bel está envergonhado, Marduque está quebrado. Um povo do norte viria contra ela. Naqueles dias, o povo de Israel e o de Judá voltariam juntos, chorando e buscando o Senhor, seu Deus, para se unirem a ele numa aliança eterna. Os opressores não querem soltar o meu povo, mas o seu Redentor é forte; o Senhor dos Exércitos é o seu nome, e ele defenderá a causa deles. Jeremias escreveu num livro todas as desgraças que viriam sobre a Babilônia e o entregou a Seraías, que ia para lá. Quando terminar de ler, amarre uma pedra ao livro e jogue-o no Eufrates, dizendo: assim afundará a Babilônia e não se levantará mais.',
 events:[['Tomada é Babilônia','Jr 50:2'],['Israel e Judá voltam juntos','Jr 50:4'],['Uma aliança eterna','Jr 50:5'],['O Redentor é forte','Jr 50:34'],['O livro dado a Seraías','Jr 51:61'],['Afundada como a pedra','Jr 51:64']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Com igual ímpeto será lançada Babilônia, aquela grande cidade.','Ap 18:21'],['Sai dela, povo meu.','Ap 18:4'],['Eu sei que o meu Redentor vive.','Jó 19:25']]},
 promessa:{t:'O Redentor forte defende a causa do seu povo', ref:'Jr 50:34'},
 versiculo:{v:'O seu Redentor é forte, o Senhor dos Exércitos é o seu nome', ref:'Jr 50:34'},
 conversa:['Quais deuses da Babilônia seriam envergonhados? (Jr 50:2)','Quem é o Redentor forte? (Jr 50:34)','O que Seraías fez com o livro? (Jr 51:63)'],
 read:'Leiam Jeremias 50:33-34 e Apocalipse 18:1-4,21. Perguntem: de que "Babilônia" Deus me chama a sair?',
 estudo:{
  leitura:'Rute 4:1-10; Isaías 47; Jeremias 50–51; Daniel 5:25-31; Apocalipse 18',
  interpretar:[
   {q:'Por que a Babilônia seria julgada, se foi instrumento de Deus?',
    ops:['Por causa do seu orgulho e crueldade','Por ter vencido Judá depressa demais','Porque libertou o povo cedo demais'],
    com:'Porque contra o Senhor se houve arrogantemente (Jr 50:29).', refs:'Jr 50:29-32; 51:24'},
   {q:'O que significa Deus ser o "Redentor forte"?',
    com:'Que ele é o parente que paga o resgate e defende a causa do seu povo contra os opressores (Jr 50:33-34).', refs:'Jr 50:33-34; Lv 25:48'},
   {q:'O que o livro afundado no Eufrates simbolizava?',
    ops:['Que a Babilônia afundaria e não se levantaria','Que os judeus voltariam para casa de barco pelo rio','Que as palavras de Jeremias seriam esquecidas'],
    com:'Assim será afundada Babilônia e não se levantará (Jr 51:64).', refs:'Jr 51:59-64'}
  ],
  comparar:{t:'Babilônia afundada', passagens:[
    {ref:'Jr 51:64', t:'Assim será afundada Babilônia e não se levantará.'},
    {ref:'Ap 18:21', t:'Com igual ímpeto será lançada Babilônia.'},
    {ref:'Ap 18:4', t:'Sai dela, povo meu.'}],
   q:'O que essas passagens mostram?',
   com:'A queda da Babilônia de Jeremias prefigura a queda final de todo sistema que se opõe a Deus.'},
  cristo:'Jeremias anuncia que o Redentor forte de Israel defenderia o seu povo contra a Babilônia. Jesus é o nosso Redentor: pagou o resgate com a própria vida (Mc 10:45; 1Pe 1:18-19) e nos libertou do domínio do pecado. O Apocalipse usa a imagem de Jeremias para a queda final da Babilônia, e o Cordeiro vence (Ap 17:14; 18:21).',
  aplicar:['Agradeça a Jesus, o seu Redentor, por ter pago o seu resgate.','Identifique um valor do "mundo babilônico" de que você precisa sair.']
 }});

/* ===================== Jr 52 ===================== */
CAPS.push({...EXILIO, id:'jr-30', title:'Jeremias 52: o fim de Jerusalém, segundo Jeremias', ref:'Jr 52',
 scenes:[
  {place:'O templo queimado', ref:'Jr 52:1-16', bg:'templo', cue:'luto', flags:{noite:true},
   hot:[{n:'temploqueimado',x:300,y:240,label:'O décimo dia do quinto mês'}], beats:[
    {nar:'No quinto mês, aos dez do mês, veio Nebuzaradã, capitão da guarda, a Jerusalém. E queimou a Casa do Senhor, e a casa do rei, e todas as casas de Jerusalém.', ref:'Jr 52:12-13'},
    {game:'lacuna', w:'queimou', ops:['enfeitou','guardou']},
    {nar:'E todo o exército dos caldeus, que estava com o capitão da guarda, derribou todos os muros de Jerusalém em redor.', ref:'Jr 52:14'},
    {game:'texto', q:'O que Nebuzaradã fez com a Casa do Senhor?', ops:['Queimou-a','Reconstruiu','Fechou as portas'], ref:'Jr 52:13', tip:'O fim do primeiro templo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'As colunas de bronze', ref:'Jr 52:17-30', bg:'caravana', cue:'luto', flags:{gente:POVO},
   hot:[{n:'bronze',x:300,y:240,label:'Jaquim e Boaz levados'}], beats:[
    {nar:'Também as colunas de bronze que estavam na Casa do Senhor, e as bases, e o mar de bronze, os caldeus os quebraram e levaram todo o bronze para Babilônia.', ref:'Jr 52:17'},
    {game:'lacuna', w:'bronze', ops:['ouro','pedra']},
    {game:'texto', q:'O que aconteceu com as colunas e o mar de bronze?', ops:['Foram quebrados e levados para a Babilônia','Ficaram no templo','Foram enterrados'], ref:'Jr 52:17', tip:'As colunas de Salomão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Joaquim sai da prisão', ref:'Jr 52:31-34', bg:'palacio', cue:'alianca', flags:{gente:[{id:'joaquim',nm:'Joaquim',r:'laB',x:170},{id:'evilmerodaque',nm:'Evil-Merodaque',r:'laD',x:240}]},
   hot:[{n:'mesa',x:300,y:240,label:'Uma luz no fim'}], beats:[
    {nar:'No ano trigésimo sétimo do cativeiro de Joaquim, rei de Judá, Evil-Merodaque, rei de Babilônia, levantou a cabeça de Joaquim e o tirou da casa do cárcere. E lhe falou benignamente, e pôs o seu trono acima dos tronos dos reis, e comeu pão sempre na sua presença.', ref:'Jr 52:31-33'},
    {game:'lacuna', w:'benignamente', ops:['duramente','calado']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Zedequias se rebela contra Babilônia','A cidade é cercada','Nebuzaradã queima a Casa do Senhor','As colunas de bronze levadas','Joaquim tirado da prisão','Comia pão na presença do rei'], ref:'Jr 52', done:'O livro termina com o templo queimado e o povo levado. Mas a última cena é uma luz: o rei Joaquim, da linhagem de Davi, sai da prisão e senta à mesa do rei. A promessa a Davi continuava viva.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E lhe falou benignamente, e pôs o seu trono acima dos tronos dos reis', ref:'Jr 52:32'}
  ]}
 ],
 notes:{
  temploqueimado:{tipo:'hist', t:'O décimo dia do quinto mês', p:['O capítulo 52 é um apêndice histórico, quase igual a 2 Reis 24:18 – 25:30, que mostra que tudo o que Jeremias anunciou aconteceu (Jr 51:64; 52:1).','Um mês depois da brecha no muro, em agosto de 586 a.C., Nebuzaradã queimou o templo de Salomão, o palácio e as casas, e derrubou os muros (Jr 52:12-14). Os judeus lembram essa data com jejum até hoje (Zc 7:3-5).'], src:'2Rs 25:8-12; Jr 52:1-16; Zc 7:3-5; 8:19.'},
  bronze:{tipo:'hist', t:'Jaquim e Boaz levados', p:['As grandes colunas de bronze de Salomão, Jaquim e Boaz, o mar de bronze e as bases foram quebrados e levados como metal (Jr 52:17-23; 1Rs 7:15-26). Jeremias tinha avisado que elas iriam para a Babilônia (Jr 27:19-22).','O texto lista também os números de cativos levados em três deportações: 4.600 pessoas (Jr 52:28-30).'], src:'1Rs 7:13-26; Jr 27:19-22; 52:17-30.'},
  mesa:{tipo:'teo', t:'Uma luz no fim', p:['Joaquim (Jeconias), levado em 597 a.C., ficou 37 anos preso. Em 561 a.C., o novo rei Evil-Merodaque o soltou, falou com bondade, deu-lhe lugar de honra e comida à sua mesa pelo resto da vida (Jr 52:31-34). Tabletes babilônicos registram rações de óleo para "Yaukin, rei de Judá".','Jeremias tinha dito que nenhum descendente de Joaquim se sentaria no trono de Davi (Jr 22:30). Mesmo assim, a linhagem não foi apagada: Mateus lista Jeconias na genealogia de Jesus (Mt 1:12). A mesa do rei pagão é uma pequena luz de esperança.'], src:'2Rs 25:27-30; Jr 22:24-30; 52:31-34; Mt 1:11-12,16.'}
 },
 endTitle:'Uma luz no fim', endText:'O livro de Jeremias termina contando o fim de Jerusalém. Zedequias se rebelou contra a Babilônia, a cidade foi cercada e, quando a fome apertou, abriram uma brecha no muro. Um mês depois, Nebuzaradã, capitão da guarda, queimou o templo do Senhor, o palácio do rei e todas as casas de Jerusalém, e derrubou os muros. Os babilônios quebraram as grandes colunas de bronze e o mar de bronze do templo e levaram todo o metal. Muitos foram levados para o exílio. Mas o livro termina com uma luz: no 37º ano do cativeiro de Joaquim, rei de Judá, o novo rei da Babilônia o tirou da prisão, falou com bondade com ele, deu-lhe um lugar de honra e o fez comer à sua mesa todos os dias da sua vida.',
 events:[['Zedequias se rebela','Jr 52:3'],['O cerco e a fome','Jr 52:4-6'],['A Casa do Senhor queimada','Jr 52:13'],['As colunas de bronze levadas','Jr 52:17'],['Joaquim sai da prisão','Jr 52:31'],['À mesa do rei','Jr 52:33']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Jeconias gerou a Salatiel.','Mt 1:12'],['Derribai este templo, e em três dias o levantarei.','Jo 2:19'],['Bem-aventurados os que são chamados à ceia das bodas do Cordeiro.','Ap 19:9']]},
 promessa:{t:'A linhagem de Davi não foi apagada', ref:'Jr 52:31-34'},
 versiculo:{v:'E lhe falou benignamente, e pôs o seu trono acima dos tronos dos reis', ref:'Jr 52:32'},
 conversa:['O que aconteceu com a Casa do Senhor? (Jr 52:13)','O que foi feito das colunas de bronze? (Jr 52:17)','Como o livro termina? (Jr 52:31-34)'],
 read:'Leiam Jeremias 52:31-34 e Mateus 1:11-16. Perguntem: como Deus manteve viva a promessa a Davi mesmo no exílio?',
 estudo:{
  leitura:'1 Reis 7:13-22; 2 Reis 25; Jeremias 22:24-30; 52; Mateus 1:1-17; Apocalipse 19:6-9',
  interpretar:[
   {q:'Por que Jeremias termina com um relato histórico?',
    ops:['Para mostrar que tudo o que ele profetizou se cumpriu','Para corrigir os erros dos capítulos anteriores do livro','Para elogiar a força do exército do rei da Babilônia'],
    com:'Até aqui as palavras de Jeremias (Jr 51:64), seguidas do relato da queda (Jr 52).', refs:'Jr 51:64; 52:1-30'},
   {q:'O que a perda das colunas de bronze significava?',
    com:'Que a glória do templo de Salomão tinha acabado, como Jeremias tinha avisado (Jr 27:19-22; 52:17-23).', refs:'Jr 27:19-22; 52:17-23'},
   {q:'Por que a libertação de Joaquim é uma luz de esperança?',
    ops:['Porque mostra que a linhagem de Davi continuava viva','Porque mostra que os exilados não queriam mais voltar para casa','Porque mostra que a Babilônia tinha se convertido ao Senhor'],
    com:'Levantou a cabeça de Joaquim... e comeu pão sempre na sua presença (Jr 52:31-33).', refs:'Jr 52:31-34; Mt 1:12'}
  ],
  comparar:{t:'da prisão à mesa', passagens:[
    {ref:'2Sm 9:13', t:'Mefibosete... comia sempre à mesa do rei.'},
    {ref:'Jr 52:33', t:'Comeu pão sempre na sua presença.'},
    {ref:'Lc 14:15', t:'Bem-aventurado o que comer pão no Reino de Deus.'}],
   q:'O que essas passagens mostram?',
   com:'Deus leva os indignos da prisão à mesa do Rei, por pura graça.'},
  cristo:'Jeremias termina com o templo queimado e com o filho de Davi saindo da prisão para a mesa do rei. Da linhagem de Jeconias veio Jesus (Mt 1:12,16). Ele é o templo que foi destruído e levantado em três dias (Jo 2:19), e o Rei que convida pecadores presos à sua mesa nas bodas do Cordeiro (Ap 19:9).',
  aplicar:['Agradeça a Deus por ter mantido a promessa a Davi até Jesus.','Lembre: mesmo no fim mais escuro, Deus deixa uma luz de esperança.']
 }});

function EXILE(){ return [{id:'exilado',nm:'Exilado',r:'laC',x:110},{id:'exilado',nm:'Exilada',k:'woman',r:'laE',x:170},{id:'exilado',nm:'Exilado',r:'laA',x:230},{id:'exilado',nm:'Exilado',k:'old',r:'laD',x:290}]; }

})();
