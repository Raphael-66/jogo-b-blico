/* Salmos por blocos, lote 5: Sl 85 – 103. */
window.CAPS = window.CAPS || [];
(function(){
const REINO = {era:'reino', eraName:'O reino: Samuel, Saul e Davi'}, SALOMAO = {era:'salomao', eraName:'Salomão: sabedoria e templo'}, EXILIO = {era:'exilio', eraName:'O exílio na Babilônia'}, RET = {era:'retorno', eraName:'O retorno e a espera'}, DESERTO = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};
const DAVI = {id:'davi', nm:'Davi', r:'laE'}, DAVIV = {id:'davi', nm:'Davi', k:'old', r:'laE'}, CORA = {id:'cora', nm:'Filho de Corá', r:'laA'}, MOISES = {id:'moises', nm:'Moisés', k:'old', r:'laA'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:110},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:170},{id:'povo',nm:'Israelita',r:'laA',x:230},{id:'povo',nm:'Israelita',k:'old',r:'laD',x:290}];

/* ===================== Sl 85 ===================== */
CAPS.push({...RET, id:'sl-29', title:'Salmo 85: restaura-nos, ó Deus da nossa salvação', ref:'Sl 85',
 scenes:[
  {place:'Fizeste voltar o cativeiro', ref:'Sl 85:1-3', bg:'estrada', cue:'alianca', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'volta',x:300,y:240,label:'De volta à terra'}], beats:[
    {nar:'Abençoaste, Senhor, a tua terra; fizeste voltar o cativeiro de Jacó. Perdoaste a iniquidade do teu povo; cobriste todos os seus pecados.', ref:'Sl 85:1-2'},
    {game:'lacuna', w:'cativeiro', ops:['exército','muro']},
    {game:'texto', q:'O que Deus já tinha feito, segundo o início do Salmo 85?', ops:['Trouxe o povo do cativeiro e perdoou os pecados','Construiu o templo','Mandou um rei'], ref:'Sl 85:1-2', tip:'Graça já recebida.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não tornarás a vivificar-nos?', ref:'Sl 85:4-9', bg:'campina', cue:'sonho', flags:{gente:[{...CORA, x:200}]},
   hot:[{n:'reavivar',x:300,y:240,label:'Um pedido de avivamento'}], beats:[
    {who:'Os filhos de Corá', t:'Torna-te para nós, ó Deus da nossa salvação. Não tornarás a vivificar-nos, para que o teu povo se alegre em ti?', ref:'Sl 85:4,6'},
    {game:'lacuna', w:'vivificar-nos', ops:['castigar-nos','esquecer-nos']},
    {who:'Os filhos de Corá', t:'Escutarei o que Deus, o Senhor, disser; porque falará de paz ao seu povo e aos seus santos.', ref:'Sl 85:8'},
    {game:'texto', q:'O que o povo pede no Salmo 85:6?', ops:['Que Deus lhe dê vida de novo para se alegrar nele','Mais terras','Vingança'], ref:'Sl 85:6', tip:'Avivamento.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A justiça e a paz se beijaram', ref:'Sl 85:10-13', bg:'campina', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'beijo',x:300,y:240,label:'Onde se encontram'}], beats:[
    {nar:'A misericórdia e a verdade se encontraram; a justiça e a paz se beijaram. A verdade brotará da terra, e a justiça olhará desde os céus.', ref:'Sl 85:10-11'},
    {game:'lacuna', w:'paz', ops:['guerra','pressa']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Fizeste voltar o cativeiro','Perdoaste a iniquidade','Torna-te para nós, ó Deus','Não tornarás a vivificar-nos?','Escutarei o que Deus disser','A justiça e a paz se beijaram'], ref:'Sl 85', done:'O povo já tinha voltado, mas precisava de vida nova. E o salmo termina com um encontro: misericórdia e verdade, justiça e paz.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'A misericórdia e a verdade se encontraram; a justiça e a paz se beijaram', ref:'Sl 85:10'}
  ]}
 ],
 notes:{
  volta:{tipo:'hist', t:'De volta à terra', p:['O Salmo 85 parece cantado depois da volta do exílio: Deus trouxe o povo de volta e perdoou (Sl 85:1-3). Mas a vida em Judá era difícil, com pobreza, oposição e desânimo (Ed 4; Ag 1:6).','Por isso o salmo passa da gratidão ao pedido: restaura-nos de novo (Sl 85:4). Voltar à terra não bastava; precisavam de vida nova com Deus.'], src:'Ed 1–4; Ag 1:5-11; Sl 85:1-4; 126.'},
  reavivar:{tipo:'teo', t:'Um pedido de avivamento', p:['"Não tornarás a vivificar-nos?" (Sl 85:6) é um pedido de avivamento: que Deus dê vida nova ao seu povo, para que a alegria seja nele.','O salmista decide escutar o que Deus vai dizer, confiando que ele fala de paz aos que o temem (Sl 85:8-9). A salvação está perto, para que a glória habite na terra (Sl 85:9).'], src:'Sl 85:4-9; Hc 3:2; At 3:19.'},
  beijo:{tipo:'teo', t:'Onde se encontram', p:['Os versos 10 e 11 são uma imagem bonita: misericórdia e verdade se encontram, justiça e paz se beijam; a verdade brota da terra e a justiça olha do céu (Sl 85:10-11).','Como Deus pode ser justo e, ao mesmo tempo, dar paz a pecadores? A cruz é o lugar onde isso acontece: ali Deus é justo e justificador (Rm 3:26). A "verdade que brota da terra" lembra o Verbo que se fez carne.'], src:'Sl 85:10-13; Jo 1:14,17; Rm 3:21-26; Ef 2:14-17.'}
 },
 endTitle:'A justiça e a paz se beijaram', endText:'O Salmo 85 foi cantado depois da volta do exílio. O povo agradece: Senhor, abençoaste a tua terra, trouxeste de volta os cativos de Jacó, perdoaste a culpa do teu povo. Mas pede mais: restaura-nos de novo, ó Deus da nossa salvação. Não vais nos dar vida outra vez, para que o teu povo se alegre em ti? O salmista decide: vou ouvir o que Deus, o Senhor, vai dizer, porque ele fala de paz ao seu povo. E termina com uma imagem bonita: a misericórdia e a verdade se encontraram; a justiça e a paz se beijaram.',
 events:[['Abençoaste a tua terra','Sl 85:1'],['Perdoaste a iniquidade','Sl 85:2'],['Torna-te para nós','Sl 85:4'],['Não tornarás a vivificar-nos?','Sl 85:6'],['Escutarei o que Deus disser','Sl 85:8'],['A justiça e a paz se beijaram','Sl 85:10']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A graça e a verdade vieram por Jesus Cristo.','Jo 1:17'],['Para que ele seja justo e justificador daquele que tem fé em Jesus.','Rm 3:26'],['Porque ele é a nossa paz.','Ef 2:14']]},
 promessa:{t:'Deus fala de paz ao seu povo', ref:'Sl 85:8'},
 versiculo:{v:'A misericórdia e a verdade se encontraram; a justiça e a paz se beijaram', ref:'Sl 85:10'},
 conversa:['O que Deus tinha feito no início do salmo? (Sl 85:1-2)','O que o povo pede em Sl 85:6?','O que se beijou em Sl 85:10?'],
 read:'Leiam o Salmo 85 e Romanos 3:21-26. Perguntem: onde a justiça e a paz se encontram?',
 estudo:{
  leitura:'Esdras 1–4; Ageu 1; Salmos 85; 126; Habacuque 3:2; João 1:14-17; Romanos 3:21-26; Efésios 2:13-18',
  interpretar:[
   {q:'Por que o povo pedia restauração, se já tinha voltado?',
    ops:['Porque precisava de vida nova com Deus, não só de voltar à terra','Porque ainda queria voltar para a Babilônia, onde a vida era melhor','Porque a terra tinha sido dada a outros povos durante os setenta anos'],
    com:'Torna-te para nós, ó Deus da nossa salvação... não tornarás a vivificar-nos? (Sl 85:4,6).', refs:'Sl 85:4-7'},
   {q:'O que o salmista decide fazer em Sl 85:8?',
    com:'Escutar o que Deus diz, confiando que ele fala de paz ao seu povo (Sl 85:8).', refs:'Sl 85:8-9'},
   {q:'Onde a misericórdia e a verdade, a justiça e a paz se encontram plenamente?',
    ops:['Na cruz de Jesus','Na lei de Moisés','No palácio do rei'],
    com:'Para que ele seja justo e justificador daquele que tem fé em Jesus (Rm 3:26).', refs:'Sl 85:10; Rm 3:26'}
  ],
  comparar:{t:'justiça e paz', passagens:[
    {ref:'Sl 85:10', t:'A justiça e a paz se beijaram.'},
    {ref:'Is 32:17', t:'O efeito da justiça será paz.'},
    {ref:'Rm 5:1', t:'Sendo, pois, justificados pela fé, temos paz com Deus.'}],
   q:'O que essas passagens mostram?',
   com:'A paz com Deus nasce da justiça que ele mesmo providencia em Cristo.'},
  cristo:'O salmo pede vida nova e termina com justiça e paz se beijando. Em Jesus, a graça e a verdade vieram juntas (Jo 1:17). Na cruz, Deus foi justo ao castigar o pecado e deu paz a quem crê (Rm 3:26; 5:1). Jesus é a nossa paz (Ef 2:14), a verdade que brotou da terra quando o Verbo se fez carne.',
  aplicar:['Ore pedindo avivamento para a sua igreja: vivifica-nos de novo.','Separe alguns minutos para apenas ouvir a Palavra de Deus, como em Sl 85:8.']
 }});

/* ===================== Sl 86 ===================== */
CAPS.push({...REINO, id:'sl-30', title:'Salmo 86: ensina-me, Senhor, o teu caminho', ref:'Sl 86',
 scenes:[
  {place:'Pronto a perdoar', ref:'Sl 86:1-7', bg:'tendas', cue:'sonho', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'pronto',x:300,y:240,label:'Pobre e necessitado'}], beats:[
    {who:'Davi', t:'Inclina, Senhor, os teus ouvidos e ouve-me, porque estou necessitado e aflito.', ref:'Sl 86:1'},
    {who:'Davi', t:'Pois tu, Senhor, és bom, e pronto a perdoar, e abundante em benignidade para com todos os que te invocam.', ref:'Sl 86:5'},
    {game:'lacuna', w:'perdoar', ops:['julgar','esquecer']},
    {game:'texto', q:'Como Davi descreve Deus em Salmo 86:5?', ops:['Bom, pronto a perdoar e cheio de benignidade','Severo e distante','Cansado'], ref:'Sl 86:5', tip:'Por isso ele ora.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Une o meu coração', ref:'Sl 86:8-13', bg:'santuario', cue:'alianca', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'une',x:300,y:240,label:'Um coração inteiro'}], beats:[
    {who:'Davi', t:'Ensina-me, Senhor, o teu caminho, e andarei na tua verdade; une o meu coração ao temor do teu nome.', ref:'Sl 86:11'},
    {game:'lacuna', w:'coração', ops:['povo','exército']},
    {nar:'Todas as nações que fizeste virão e se prostrarão perante a tua face, Senhor, e glorificarão o teu nome.', ref:'Sl 86:9'},
    {game:'texto', q:'O que significa "une o meu coração"?', ops:['Que o coração não fique dividido entre Deus e outras coisas','Que Davi queria casar','Que Davi estava doente'], ref:'Sl 86:11', tip:'Um coração inteiro para Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Cheio de compaixão', ref:'Sl 86:14-17', bg:'deserto', cue:'alianca', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'compaixao',x:300,y:240,label:'O nome revelado a Moisés'}], beats:[
    {who:'Davi', t:'Mas tu, Senhor, és um Deus cheio de compaixão, e piedoso, sofredor, e grande em benignidade e em verdade.', ref:'Sl 86:15'},
    {game:'lacuna', w:'compaixão', ops:['ira','silêncio']},
    {who:'Davi', t:'Mostra-me um sinal para bem, para que o vejam aqueles que me aborrecem e se confundam, porque tu, Senhor, me ajudaste e me consolaste.', ref:'Sl 86:17'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Inclina os teus ouvidos','Estou necessitado e aflito','Tu és bom e pronto a perdoar','As nações virão e se prostrarão','Ensina-me o teu caminho','Une o meu coração ao temor do teu nome'], ref:'Sl 86', done:'Pobre e aflito, Davi se apoiou no caráter de Deus: bom, pronto a perdoar, cheio de compaixão. E pediu um coração inteiro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ensina-me, Senhor, o teu caminho, e andarei na tua verdade', ref:'Sl 86:11'}
  ]}
 ],
 notes:{
  pronto:{tipo:'teo', t:'Pobre e necessitado', p:['O Salmo 86 é a única "oração de Davi" no terceiro livro dos Salmos. Ele se apresenta como pobre e necessitado, servo e filho da serva de Deus (Sl 86:1,16).','A base da oração não é o mérito de Davi, mas quem Deus é: bom, pronto a perdoar, abundante em benignidade (Sl 86:5). Por isso ele clama no dia da angústia, certo de resposta (Sl 86:7).'], src:'Sl 86:1-7; Êx 34:6; Lc 18:13-14.'},
  une:{tipo:'teo', t:'Um coração inteiro', p:['"Une o meu coração ao temor do teu nome" (Sl 86:11) é pedir um coração não dividido. Jesus disse que ninguém pode servir a dois senhores (Mt 6:24), e Tiago fala do homem de "ânimo dobre" (Tg 1:8).','Davi também vê longe: todas as nações virão adorar a Deus (Sl 86:9), como o Apocalipse mostra (Ap 15:4).'], src:'Sl 86:8-13; Mt 6:24; Tg 1:8; 4:8; Ap 15:4.'},
  compaixao:{tipo:'teo', t:'O nome revelado a Moisés', p:['O verso 15 repete o nome que Deus revelou a Moisés no Sinai: misericordioso, piedoso, tardio em irar-se, grande em benignidade e verdade (Êx 34:6). Davi ora usando o que Deus disse de si mesmo.','Ele pede um sinal de bondade que até os inimigos vejam (Sl 86:17). O maior sinal da compaixão de Deus é Jesus (Jo 3:16).'], src:'Êx 34:6-7; Ne 9:17; Sl 86:14-17; 103:8; Jo 3:16.'}
 },
 endTitle:'Um coração inteiro', endText:'Davi orou: inclina os teus ouvidos, Senhor, e responde-me, porque sou pobre e necessitado. Tu, Senhor, és bom e pronto a perdoar, cheio de amor para todos os que te chamam. Não há deus como tu; todas as nações que fizeste virão adorar diante de ti. E pediu: ensina-me o teu caminho, Senhor, para que eu ande na tua verdade; dá-me um coração inteiro, que tema o teu nome. Lembrou o nome que Deus revelou a Moisés: tu és um Deus compassivo e misericordioso, paciente e cheio de amor e fidelidade.',
 events:[['Inclina os teus ouvidos','Sl 86:1'],['Pronto a perdoar','Sl 86:5'],['As nações virão','Sl 86:9'],['Ensina-me o teu caminho','Sl 86:11'],['Une o meu coração','Sl 86:11'],['Cheio de compaixão','Sl 86:15']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ninguém pode servir a dois senhores.','Mt 6:24'],['Todas as nações virão e se prostrarão diante de ti.','Ap 15:4'],['Eu sou o caminho, e a verdade, e a vida.','Jo 14:6']]},
 promessa:{t:'O Senhor é pronto a perdoar a todos que o invocam', ref:'Sl 86:5'},
 versiculo:{v:'Ensina-me, Senhor, o teu caminho, e andarei na tua verdade', ref:'Sl 86:11'},
 conversa:['Como Davi se apresenta a Deus? (Sl 86:1)','Como Deus é descrito em Sl 86:5?','O que Davi pede em Sl 86:11?'],
 read:'Leiam o Salmo 86:11 e Mateus 6:24. Perguntem: o meu coração está dividido?',
 estudo:{
  leitura:'Êxodo 34:5-7; Salmo 86; Mateus 6:19-24; João 14:6; Tiago 1:5-8; 4:8; Apocalipse 15:3-4',
  interpretar:[
   {q:'Em que Davi se apoia para orar?',
    ops:['No caráter de Deus: bom e pronto a perdoar','Na sua coroa: é o rei escolhido de Israel','Nas suas vitórias e na sua coragem'],
    com:'Pois tu, Senhor, és bom, e pronto a perdoar (Sl 86:5).', refs:'Sl 86:5-7,15'},
   {q:'O que é um coração "unido" ao temor de Deus?',
    com:'Um coração inteiro, não dividido entre Deus e outros senhores (Sl 86:11; Mt 6:24).', refs:'Sl 86:11; Mt 6:24; Tg 1:8'},
   {q:'Que esperança Davi tem para as nações?',
    ops:['Que todas virão adorar a Deus','Que todas servirão ao trono de Davi','Que serão esquecidas por Deus'],
    com:'Todas as nações que fizeste virão e se prostrarão perante a tua face (Sl 86:9).', refs:'Sl 86:9; Ap 15:4'}
  ],
  comparar:{t:'o nome de Deus', passagens:[
    {ref:'Êx 34:6', t:'Senhor, Senhor, Deus misericordioso e piedoso, tardio em irar-se.'},
    {ref:'Sl 86:15', t:'Tu, Senhor, és um Deus cheio de compaixão, e piedoso.'},
    {ref:'Jo 1:14', t:'Cheio de graça e de verdade.'}],
   q:'O que essas passagens mostram?',
   com:'O nome que Deus revelou a Moisés foi orado por Davi e visto em Jesus.'},
  cristo:'Davi pediu: ensina-me o teu caminho e andarei na tua verdade. Jesus disse: eu sou o caminho e a verdade (Jo 14:6). Nele vemos o Deus cheio de compaixão, pronto a perdoar, de quem Davi falou (Jo 1:14). E ele dá o coração inteiro que Davi pediu, pelo Espírito (Ez 36:26).',
  aplicar:['Ore o Salmo 86:11 todos os dias desta semana.','Identifique algo que divide o seu coração e entregue a Deus.']
 }});

/* ===================== Sl 87–88 ===================== */
CAPS.push({...SALOMAO, id:'sl-31', title:'Salmos 87–88: os filhos de Corá, Sião e a noite escura', ref:'Sl 87–88',
 scenes:[
  {place:'Coisas gloriosas se dizem de ti', ref:'Sl 87', bg:'portas', cue:'alianca', flags:{aberto:true, gente:[{id:'egipcio',nm:'Egípcio',r:'laD',x:140},{id:'babilonio',nm:'Babilônio',r:'laB',x:200},{id:'etiope',nm:'Etíope',r:'laA',x:260}]},
   hot:[{n:'nascidos',x:300,y:240,label:'Este nasceu ali'}], beats:[
    {who:'Os filhos de Corá', t:'Coisas gloriosas se dizem de ti, ó cidade de Deus.', ref:'Sl 87:3'},
    {game:'lacuna', w:'gloriosas', ops:['tristes','secretas']},
    {nar:'Farei menção de Raabe e de Babilônia entre os que me conhecem; eis que da Filístia, e de Tiro, e da Etiópia se dirá: este nasceu ali. O Senhor, ao fazer descrição dos povos, dirá: este nasceu ali.', ref:'Sl 87:4,6'},
    {game:'texto', q:'Quem é registrado como "nascido em Sião" no Salmo 87?', ops:['Pessoas do Egito, Babilônia, Filístia, Tiro e Etiópia','Só os israelitas','Só os sacerdotes'], ref:'Sl 87:4-6', tip:'Um registro surpreendente.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'De dia e de noite tenho clamado', ref:'Sl 88:1-12', bg:'caverna', cue:'luto', flags:{gente:[{id:'hema',nm:'Hemã',k:'old',r:'laA',x:200,ex:'chora'}]},
   hot:[{n:'escuro',x:300,y:240,label:'O salmo mais escuro'}], beats:[
    {who:'Hemã', t:'Senhor, Deus da minha salvação, diante de ti tenho clamado de dia e de noite. Chegue a minha oração perante a tua face.', ref:'Sl 88:1-2'},
    {game:'lacuna', w:'salvação', ops:['tristeza','vingança']},
    {nar:'A minha alma está cheia de angústias, e a minha vida se aproxima da sepultura. Puseste-me no fundo da cova, em trevas e nas profundezas.', ref:'Sl 88:3,6'},
    {game:'texto', q:'Como Hemã chama Deus mesmo no meio da escuridão?', ops:['Deus da minha salvação','Deus distante','Deus cruel'], ref:'Sl 88:1', tip:'A fé aparece na primeira linha.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os meus conhecidos estão em trevas', ref:'Sl 88:13-18', bg:'luto', cue:'luto', flags:{gente:[{id:'hema',nm:'Hemã',k:'old',r:'laA',x:200}]},
   hot:[{n:'trevas',x:300,y:240,label:'Um salmo sem final feliz'}], beats:[
    {who:'Hemã', t:'Eu, porém, Senhor, clamo a ti, e de madrugada a minha oração te sai ao encontro.', ref:'Sl 88:13'},
    {game:'lacuna', w:'madrugada', ops:['tarde','festa']},
    {who:'Hemã', t:'Afastaste para longe de mim amigos e companheiros; os meus conhecidos estão em trevas.', ref:'Sl 88:18'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Coisas gloriosas se dizem de ti','Este nasceu ali','Deus da minha salvação','Clamo de dia e de noite','Puseste-me no fundo da cova','De madrugada a minha oração te sai ao encontro'], ref:'Sl 87–88', done:'Sião acolhe as nações; e mesmo na noite mais escura, Hemã continua orando ao Deus da sua salvação.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Coisas gloriosas se dizem de ti, ó cidade de Deus', ref:'Sl 87:3'}
  ]}
 ],
 notes:{
  nascidos:{tipo:'teo', t:'Este nasceu ali', p:['O Salmo 87 é curto e surpreendente: Deus registra como "nascidos em Sião" pessoas de Raabe (Egito), Babilônia, Filístia, Tiro e Etiópia, os antigos inimigos de Israel (Sl 87:4-6).','É a promessa de que as nações seriam adotadas no povo de Deus. Paulo diz que a Jerusalém de cima é a mãe de todos nós (Gl 4:26), e Hebreus fala da cidade do Deus vivo (Hb 12:22-23).'], src:'Is 2:2-3; 19:23-25; Sl 87; Gl 4:26; Ef 2:19; Hb 12:22-23.'},
  escuro:{tipo:'hist', t:'O salmo mais escuro', p:['O Salmo 88 é de Hemã, ezraíta, sábio e chefe dos cantores no tempo de Davi (1Rs 4:31; 1Cr 15:19). Ele sofre desde a juventude e se sente perto da morte, abandonado e no escuro (Sl 88:3-9,15).','É o único salmo que termina sem uma palavra de alívio: a última palavra é "trevas" (Sl 88:18). Mas a primeira frase é fé: Senhor, Deus da minha salvação (Sl 88:1).'], src:'1Rs 4:31; 1Cr 6:33; 15:19; Sl 88.'},
  trevas:{tipo:'teo', t:'Um salmo sem final feliz', p:['Deus colocou na Bíblia um salmo em que a dor não se resolve. Isso ensina que a fé pode continuar orando mesmo quando não sente resposta: de madrugada a minha oração te sai ao encontro (Sl 88:13).','Quem está em sofrimento profundo não está sozinho nem fora da Bíblia. E pode procurar ajuda: Deus usa pessoas e cuidados para socorrer os seus. Jesus também conheceu a noite: a minha alma está cheia de tristeza até à morte (Mt 26:38).'], src:'Sl 88:13-18; Mt 26:36-39; Hb 4:15-16; 5:7.'}
 },
 endTitle:'A cidade e a noite', endText:'O Salmo 87 fala de Sião, a cidade de Deus: coisas gloriosas são ditas de ti. Deus registra até pessoas do Egito, da Babilônia, da Filístia, de Tiro e da Etiópia como nascidas ali; as nações entram no povo de Deus. O Salmo 88 é o mais escuro da Bíblia. Hemã, um dos cantores, ora: Senhor, Deus da minha salvação, clamo a ti de dia e de noite. A minha alma está cheia de angústia; sinto-me no fundo de uma cova. Mesmo assim, de madrugada eu oro a ti. O salmo termina sem alívio: os meus amigos se afastaram, e a minha companhia são as trevas. Mas, do início ao fim, ele continua falando com Deus.',
 events:[['Coisas gloriosas','Sl 87:3'],['Este nasceu ali','Sl 87:4'],['Deus da minha salvação','Sl 88:1'],['No fundo da cova','Sl 88:6'],['De madrugada te busco','Sl 88:13'],['Os conhecidos em trevas','Sl 88:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A Jerusalém que é de cima é livre; a qual é mãe de todos nós.','Gl 4:26'],['Já não sois estrangeiros, nem forasteiros, mas concidadãos dos santos.','Ef 2:19'],['A minha alma está cheia de tristeza até à morte.','Mt 26:38']]},
 promessa:{t:'O Senhor registra as nações como cidadãs de Sião', ref:'Sl 87:6'},
 versiculo:{v:'Coisas gloriosas se dizem de ti, ó cidade de Deus', ref:'Sl 87:3'},
 conversa:['Quem é registrado como nascido em Sião? (Sl 87:4)','Como Hemã chama Deus? (Sl 88:1)','Como termina o Salmo 88?'],
 read:'Leiam o Salmo 87 e Efésios 2:19. Perguntem: como eu, de fora, fui incluído no povo de Deus?',
 estudo:{
  leitura:'Isaías 19:23-25; Salmos 87–88; Mateus 26:36-39; Gálatas 4:26; Efésios 2:11-22; Hebreus 12:22-24',
  interpretar:[
   {q:'O que é surpreendente no Salmo 87?',
    ops:['Antigos inimigos de Israel são registrados como nascidos em Sião','Os filhos de Corá são expulsos de Sião por terem se rebelado','As cidades de Judá são deixadas de lado e trocadas por Sião'],
    com:'Da Filístia, e de Tiro, e da Etiópia se dirá: este nasceu ali (Sl 87:4).', refs:'Sl 87:4-6'},
   {q:'Por que um salmo tão escuro como o 88 está na Bíblia?',
    com:'Para mostrar que a fé pode continuar orando mesmo sem alívio imediato; Deus aceita essa oração (Sl 88:1,13).', refs:'Sl 88:1-2,13'},
   {q:'Onde aparece fé no Salmo 88?',
    ops:['Em chamar Deus de "Deus da minha salvação" e continuar orando','Na certeza, dita no último verso, de que toda a dor já tinha passado','Na lembrança das festas e dos amigos que voltaram para o consolar'],
    com:'Senhor, Deus da minha salvação... de madrugada a minha oração te sai ao encontro (Sl 88:1,13).', refs:'Sl 88:1,9,13'}
  ],
  comparar:{t:'cidadãos de Sião', passagens:[
    {ref:'Sl 87:5', t:'E de Sião se dirá: Este e aquele nasceram ali.'},
    {ref:'Ef 2:19', t:'Já não sois estrangeiros... mas concidadãos dos santos.'},
    {ref:'Ap 7:9', t:'Uma multidão... de todas as nações.'}],
   q:'O que essas passagens mostram?',
   com:'O registro de Sião anunciava que as nações seriam incluídas no povo de Deus por Cristo.'},
  cristo:'O Salmo 87 anuncia que pessoas de todas as nações seriam registradas como cidadãs de Sião. Em Cristo, nós, que éramos de fora, somos concidadãos dos santos (Ef 2:19). E o Salmo 88 mostra uma noite sem resposta; Jesus entrou nessa noite no Getsêmani e na cruz (Mt 26:38; 27:46), para que, unidos a ele, nunca fiquemos sozinhos nas trevas.',
  aplicar:['Agradeça a Deus porque, em Jesus, você foi incluído no povo dele.','Se você ou alguém próximo vive uma noite escura, continue orando e procure ajuda.']
 }});

/* ===================== Sl 89 ===================== */
CAPS.push({...EXILIO, id:'sl-32', title:'Salmo 89: a aliança com Davi parece quebrada', ref:'Sl 89',
 scenes:[
  {place:'Cantarei as benignidades', ref:'Sl 89:1-18', bg:'ceu', cue:'alianca', flags:{gente:[{id:'eta',nm:'Etã',k:'old',r:'laA',x:200}]},
   hot:[{n:'eta',x:300,y:240,label:'Etã, o ezraíta'}], beats:[
    {who:'Etã', t:'As benignidades do Senhor cantarei perpetuamente; com a minha boca manifestarei a tua fidelidade de geração em geração.', ref:'Sl 89:1'},
    {game:'lacuna', w:'fidelidade', ops:['ira','riqueza']},
    {nar:'Justiça e juízo são a base do teu trono; misericórdia e verdade irão adiante do teu rosto.', ref:'Sl 89:14'},
    {game:'texto', q:'Como o Salmo 89 começa?', ops:['Cantando a benignidade e a fidelidade de Deus','Com uma queixa','Com uma guerra'], ref:'Sl 89:1-2', tip:'Antes da pergunta, o louvor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Jurei ao meu servo Davi', ref:'Sl 89:19-37', bg:'palacio', cue:'alianca', flags:{gente:[{...DAVI, x:200}]},
   hot:[{n:'juramento2',x:300,y:240,label:'Como o sol e a lua'}], beats:[
    {who:'O Senhor', t:'Fiz um concerto com o meu escolhido; jurei ao meu servo Davi: a tua semente estabelecerei para sempre e edificarei o teu trono de geração em geração.', ref:'Sl 89:3-4'},
    {game:'lacuna', w:'semente', ops:['casa','espada']},
    {who:'O Senhor', t:'Não quebrarei o meu concerto, não alterarei o que saiu dos meus lábios.', ref:'Sl 89:34'},
    {game:'texto', q:'O que Deus jurou a Davi?', ops:['Que a sua descendência e o seu trono durariam para sempre','Que nunca teria guerras','Que seria rico'], ref:'Sl 89:3-4,35-37', tip:'Lembra 2 Samuel 7.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Onde estão as tuas benignidades?', ref:'Sl 89:38-52', bg:'luto', cue:'luto', flags:{gente:[{id:'eta',nm:'Etã',k:'old',r:'laA',x:200,ex:'chora'}]},
   hot:[{n:'coroa',x:300,y:240,label:'A coroa na terra'}], beats:[
    {who:'Etã', t:'Mas tu rejeitaste e aborreceste; tu te indignaste contra o teu ungido. Abominaste o concerto do teu servo; profanaste a sua coroa, lançando-a por terra.', ref:'Sl 89:38-39'},
    {who:'Etã', t:'Senhor, onde estão as tuas antigas benignidades, que juraste a Davi pela tua verdade?', ref:'Sl 89:49'},
    {game:'lacuna', w:'Davi', ops:['Moisés','Saul']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Cantarei as benignidades do Senhor','Jurei ao meu servo Davi','A tua semente estabelecerei para sempre','Não quebrarei o meu concerto','Profanaste a sua coroa','Onde estão as tuas antigas benignidades?'], ref:'Sl 89', done:'A promessa era eterna, mas a coroa estava no chão. O salmo segura as duas coisas e termina bendizendo: Amém e Amém.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não quebrarei o meu concerto, não alterarei o que saiu dos meus lábios', ref:'Sl 89:34'}
  ]}
 ],
 notes:{
  eta:{tipo:'hist', t:'Etã, o ezraíta', p:['O Salmo 89 tem o nome de Etã, ezraíta, sábio conhecido no tempo de Salomão (1Rs 4:31). O conteúdo, porém, fala da coroa de Davi lançada por terra e do rei humilhado, o que se encaixa no fim do reino de Judá e no exílio (Sl 89:38-45; 2Rs 25:5-7).','O salmo começa com louvor à fidelidade e ao poder de Deus, Criador do céu e da terra, que domina o mar (Sl 89:1-18).'], src:'1Rs 4:31; 2Rs 25:1-7; Sl 89:1-18.'},
  juramento2:{tipo:'teo', t:'Como o sol e a lua', p:['O centro do salmo repete a aliança de 2 Samuel 7: Deus escolheu Davi, o ungiu com óleo santo e prometeu que a sua descendência e o seu trono durariam como o sol e a lua (Sl 89:19-37).','Mesmo se os filhos de Davi desobedecessem, Deus os castigaria, mas não quebraria a aliança (Sl 89:30-34).'], src:'2Sm 7:12-16; Sl 89:19-37; Is 55:3; Jr 33:20-21.'},
  coroa:{tipo:'teo', t:'A coroa na terra', p:['De repente, o tom muda: tu rejeitaste o teu ungido, quebraste os seus muros, lançaste a sua coroa por terra (Sl 89:38-45). Com o exílio, não havia mais rei da casa de Davi no trono.','O salmista não nega a promessa nem a realidade; leva as duas a Deus: onde estão as tuas antigas benignidades que juraste a Davi? (Sl 89:49). E termina o terceiro livro dos Salmos com: bendito seja o Senhor para sempre. Amém e Amém (Sl 89:52).'], src:'2Rs 25:5-7; Sl 89:38-52; Lc 1:32-33,68-70; At 13:34.'}
 },
 endTitle:'Amém e Amém', endText:'O Salmo 89 começa cantando: cantarei para sempre a bondade do Senhor e anunciarei a sua fidelidade de geração em geração. Ele lembra a aliança: Deus jurou a Davi que a sua descendência e o seu trono durariam para sempre, como o sol e a lua; não quebrarei a minha aliança, nem mudarei o que eu disse. Mas depois vem a pergunta dolorosa, talvez no tempo do exílio: tu rejeitaste o teu ungido, jogaste a sua coroa no chão. Senhor, onde está a bondade que juraste a Davi? Mesmo sem resposta, o salmo termina: bendito seja o Senhor para sempre. Amém e amém.',
 events:[['Cantarei as benignidades','Sl 89:1'],['Jurei ao meu servo Davi','Sl 89:3'],['Como o sol e a lua','Sl 89:36'],['Não quebrarei o meu concerto','Sl 89:34'],['A coroa por terra','Sl 89:39'],['Onde estão as tuas benignidades?','Sl 89:49']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O Senhor Deus lhe dará o trono de Davi, seu pai.','Lc 1:32'],['Vos darei as santas e fiéis bênçãos de Davi.','At 13:34'],['Porque todas quantas promessas há de Deus são nele sim.','2Co 1:20']]},
 promessa:{t:'Deus não quebra a aliança que jurou', ref:'Sl 89:34'},
 versiculo:{v:'Não quebrarei o meu concerto, não alterarei o que saiu dos meus lábios', ref:'Sl 89:34'},
 conversa:['O que o salmista canta no início? (Sl 89:1)','O que Deus jurou a Davi? (Sl 89:3-4)','Que pergunta o salmista faz em Sl 89:49?'],
 read:'Leiam o Salmo 89:34-37,49 e Lucas 1:30-33. Perguntem: como Deus cumpriu a promessa a Davi?',
 estudo:{
  leitura:'2 Samuel 7:12-16; 2 Reis 25:1-7; Salmo 89; Lucas 1:30-33,68-73; Atos 13:32-37; 2 Coríntios 1:20',
  interpretar:[
   {q:'Qual era a promessa de Deus a Davi?',
    ops:['Descendência e trono para sempre','Riqueza e vida sem fim','Paz com os vizinhos por mil anos'],
    com:'A tua semente estabelecerei para sempre e edificarei o teu trono de geração em geração (Sl 89:4).', refs:'Sl 89:3-4,28-37'},
   {q:'Qual era o problema do salmista?',
    com:'A promessa era eterna, mas a coroa de Davi estava no chão, provavelmente pelo exílio (Sl 89:38-45,49).', refs:'Sl 89:38-51'},
   {q:'Como a promessa foi cumprida?',
    ops:['Em Jesus, Filho de Davi, cujo reino não tem fim','Em Salomão, que reinou até a velhice sobre todas as nações','Em Zorobabel, que voltou do exílio e foi coroado rei'],
    com:'Dar-lhe-á o trono de Davi, seu pai... e o seu Reino não terá fim (Lc 1:32-33).', refs:'Lc 1:32-33; At 13:34'}
  ],
  comparar:{t:'o trono de Davi', passagens:[
    {ref:'Sl 89:36', t:'A sua semente durará para sempre, e o seu trono, como o sol perante mim.'},
    {ref:'Lc 1:32-33', t:'Dar-lhe-á o trono de Davi, seu pai... e o seu Reino não terá fim.'},
    {ref:'Ap 22:16', t:'Eu sou a Raiz e a Geração de Davi.'}],
   q:'O que essas passagens mostram?',
   com:'A promessa que parecia quebrada no exílio foi cumprida em Jesus.'},
  cristo:'O salmista perguntou onde estava a bondade jurada a Davi, com a coroa no chão. A resposta veio séculos depois, quando o anjo disse a Maria: Deus dará ao teu filho o trono de Davi, seu pai, e o seu Reino não terá fim (Lc 1:32-33). Jesus também foi humilhado, coroado de espinhos; mas ressuscitou e reina. Nele, todas as promessas de Deus são sim (2Co 1:20).',
  aplicar:['Quando uma promessa de Deus parecer demorar, leve a pergunta a ele e termine com "amém".','Agradeça porque Deus cumpriu em Jesus a promessa feita a Davi.']
 }});

/* ===================== Sl 90–91 ===================== */
CAPS.push({...DESERTO, id:'sl-33', title:'Salmos 90–91: Moisés ora, ensina-nos a contar os nossos dias', ref:'Sl 90–91',
 scenes:[
  {place:'De eternidade a eternidade', ref:'Sl 90:1-6', bg:'deserto', cue:'sonho', flags:{gente:[{...MOISES, x:200}]},
   hot:[{n:'moises2',x:300,y:240,label:'O salmo mais antigo'}], beats:[
    {who:'Moisés', t:'Senhor, tu tens sido o nosso refúgio, de geração em geração. Antes que os montes nascessem, ou que tu formasses a terra e o mundo, sim, de eternidade a eternidade, tu és Deus.', ref:'Sl 90:1-2'},
    {game:'lacuna', w:'eternidade', ops:['manhã','geração']},
    {who:'Moisés', t:'Porque mil anos são aos teus olhos como o dia de ontem que passou, e como a vigília da noite.', ref:'Sl 90:4'},
    {game:'texto', q:'Quem escreveu o Salmo 90?', ops:['Moisés, homem de Deus','Davi','Salomão'], ref:'Sl 90:1', tip:'O salmo mais antigo do livro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ensina-nos a contar os nossos dias', ref:'Sl 90:7-17', bg:'deserto', cue:'luto', flags:{gente:[{...MOISES, x:160},...POVO.slice(1,3)]},
   hot:[{n:'contar',x:300,y:240,label:'Quarenta anos no deserto'}], beats:[
    {who:'Moisés', t:'Ensina-nos a contar os nossos dias, de tal maneira que alcancemos coração sábio.', ref:'Sl 90:12'},
    {game:'lacuna', w:'dias', ops:['moedas','estrelas']},
    {who:'Moisés', t:'E seja sobre nós a graça do Senhor, nosso Deus; e confirma sobre nós a obra das nossas mãos.', ref:'Sl 90:17'},
    {game:'texto', q:'Para que contar os nossos dias?', ops:['Para alcançar um coração sábio','Para ter medo','Para saber o dia da morte'], ref:'Sl 90:12', tip:'A vida é curta e preciosa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'À sombra do Onipotente', ref:'Sl 91', bg:'tendas', cue:'alianca', flags:{noite:true, gente:[{id:'israelita',nm:'Israelita',r:'laC',x:200}]},
   hot:[{n:'esconderijo',x:300,y:240,label:'O salmo que Satanás citou'}], beats:[
    {nar:'Aquele que habita no esconderijo do Altíssimo, à sombra do Onipotente descansará. Direi do Senhor: ele é o meu Deus, o meu refúgio, a minha fortaleza, e nele confiarei.', ref:'Sl 91:1-2'},
    {game:'lacuna', w:'sombra', ops:['casa','frente']},
    {nar:'Porque aos seus anjos dará ordem a teu respeito, para te guardarem em todos os teus caminhos.', ref:'Sl 91:11'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Tu tens sido o nosso refúgio','De eternidade a eternidade, tu és Deus','Mil anos são como o dia de ontem','Ensina-nos a contar os nossos dias','Confirma a obra das nossas mãos','À sombra do Onipotente descansará'], ref:'Sl 90–91', done:'Diante do Deus eterno, a vida é curta; por isso pedimos sabedoria e nos escondemos à sombra do Onipotente.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ensina-nos a contar os nossos dias, de tal maneira que alcancemos coração sábio', ref:'Sl 90:12'}
  ]}
 ],
 notes:{
  moises2:{tipo:'hist', t:'O salmo mais antigo', p:['O Salmo 90 é a "oração de Moisés, homem de Deus" (título), provavelmente o salmo mais antigo da Bíblia. Ele viu uma geração inteira morrer no deserto por causa da incredulidade (Nm 14:29-35).','Moisés compara a eternidade de Deus com a brevidade humana: Deus é Deus antes dos montes; o homem volta ao pó e passa como a erva que de manhã floresce e de tarde seca (Sl 90:2-6).'], src:'Nm 14:26-35; Dt 33:1; Sl 90:1-6; 2Pe 3:8.'},
  contar:{tipo:'teo', t:'Quarenta anos no deserto', p:['"Ensina-nos a contar os nossos dias" (Sl 90:12) não é para fazer conta, mas para viver com sabedoria sabendo que o tempo é curto.','O salmo termina pedindo que Deus nos sacie de manhã com a sua benignidade e confirme a obra das nossas mãos (Sl 90:14,17): que o trabalho de uma vida curta tenha valor eterno.'], src:'Sl 90:7-17; Ef 5:15-16; Tg 4:13-15; 1Co 15:58.'},
  esconderijo:{tipo:'teo', t:'O salmo que Satanás citou', p:['O Salmo 91 promete proteção a quem habita no esconderijo do Altíssimo: debaixo das suas asas, sem medo do terror da noite nem da flecha do dia (Sl 91:1-6).','Satanás citou os versos 11-12 para tentar Jesus a se jogar do templo (Mt 4:5-7). Jesus respondeu: não tentarás o Senhor teu Deus. A promessa é para quem confia, não para quem testa Deus.'], src:'Sl 91; Mt 4:5-7; Lc 10:19; Hb 1:14.'}
 },
 endTitle:'Contar os dias', endText:'O Salmo 90 é uma oração de Moisés, talvez no fim dos quarenta anos no deserto: Senhor, tu tens sido o nosso refúgio de geração em geração; antes de os montes nascerem, de eternidade a eternidade, tu és Deus. Para ti, mil anos são como um dia que passou. A nossa vida é curta como a erva que floresce de manhã e seca à tarde. Por isso, ensina-nos a contar os nossos dias, para que tenhamos um coração sábio; e confirma a obra das nossas mãos. O Salmo 91 diz: quem mora no abrigo do Altíssimo descansará à sombra do Todo-Poderoso; ele mandará os seus anjos guardarem você em todos os seus caminhos.',
 events:[['Oração de Moisés','Sl 90:1'],['De eternidade a eternidade','Sl 90:2'],['Mil anos como um dia','Sl 90:4'],['Ensina-nos a contar os dias','Sl 90:12'],['A sombra do Onipotente','Sl 91:1'],['Aos seus anjos dará ordem','Sl 91:11']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Um dia para o Senhor é como mil anos, e mil anos, como um dia.','2Pe 3:8'],['Remindo o tempo, porquanto os dias são maus.','Ef 5:16'],['Também está escrito: Não tentarás o Senhor, teu Deus.','Mt 4:7']]},
 promessa:{t:'Quem habita no esconderijo do Altíssimo descansará', ref:'Sl 91:1'},
 versiculo:{v:'Ensina-nos a contar os nossos dias, de tal maneira que alcancemos coração sábio', ref:'Sl 90:12'},
 conversa:['Quem escreveu o Salmo 90?','O que Moisés pediu em Sl 90:12?','Quem citou o Salmo 91 para tentar Jesus? (Mt 4:6)'],
 read:'Leiam o Salmo 90:1-12 e Efésios 5:15-16. Perguntem: como estou usando os meus dias?',
 estudo:{
  leitura:'Números 14:26-35; Salmos 90–91; Mateus 4:1-11; Efésios 5:15-17; Tiago 4:13-15; 2 Pedro 3:8-9',
  interpretar:[
   {q:'Que contraste aparece no Salmo 90?',
    ops:['A eternidade de Deus e a brevidade da vida humana','A força dos jovens e a fraqueza dos mais velhos','A riqueza dos reis e a pobreza do povo'],
    com:'De eternidade a eternidade, tu és Deus... são como a erva que cresce de madrugada (Sl 90:2,5).', refs:'Sl 90:1-6'},
   {q:'O que significa pedir "ensina-nos a contar os nossos dias"?',
    com:'Pedir sabedoria para viver bem o tempo curto que temos, diante de Deus (Sl 90:12; Ef 5:15-16).', refs:'Sl 90:12'},
   {q:'Como Jesus respondeu quando Satanás usou o Salmo 91?',
    ops:['Disse que não se deve tentar a Deus','Disse que aquele salmo não era de Deus','Pulou do templo e os anjos o seguraram'],
    com:'Também está escrito: Não tentarás o Senhor, teu Deus (Mt 4:7).', refs:'Sl 91:11-12; Mt 4:5-7'}
  ],
  comparar:{t:'o refúgio', passagens:[
    {ref:'Sl 90:1', t:'Senhor, tu tens sido o nosso refúgio, de geração em geração.'},
    {ref:'Sl 91:2', t:'Ele é o meu Deus, o meu refúgio, a minha fortaleza.'},
    {ref:'Jo 15:4', t:'Estai em mim, e eu, em vós.'}],
   q:'O que essas passagens mostram?',
   com:'Morar em Deus é o refúgio de todas as gerações, e Jesus nos chama a permanecer nele.'},
  cristo:'Moisés viu uma geração morrer no deserto e orou ao Deus eterno. Jesus, o Deus eterno feito homem, viveu dias contados e os usou perfeitamente: acabei a obra que me deste a fazer (Jo 17:4). Quando o tentador usou o Salmo 91, Jesus não testou a Deus; ficou à sombra do Onipotente pela obediência. Nele temos refúgio de geração em geração.',
  aplicar:['Ore o Salmo 90:12 no começo desta semana.','Pergunte: o que eu faria diferente hoje se lembrasse que os dias são curtos?']
 }});

/* ===================== Sl 92–100 ===================== */
CAPS.push({...RET, id:'sl-34', title:'Salmos 92–100: o Senhor reina', ref:'Sl 92–100',
 scenes:[
  {place:'Bom é louvar ao Senhor', ref:'Sl 92–94', bg:'campina', cue:'alianca', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'palmeira',x:300,y:240,label:'Um salmo para o sábado'}], beats:[
    {nar:'Bom é louvar ao Senhor e cantar louvores ao teu nome, ó Altíssimo; anunciar de manhã a tua benignidade e, todas as noites, a tua fidelidade.', ref:'Sl 92:1-2'},
    {game:'lacuna', w:'fidelidade', ops:['tristeza','espada']},
    {nar:'O justo florescerá como a palmeira; crescerá como o cedro no Líbano. Na velhice ainda darão frutos.', ref:'Sl 92:12,14'},
    {game:'texto', q:'Com o que o justo é comparado no Salmo 92?', ops:['Com a palmeira e o cedro','Com a erva que seca','Com a palha'], ref:'Sl 92:12', tip:'Frutos até na velhice.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Vinde, adoremos', ref:'Sl 95–97', bg:'santuario', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'hoje',x:300,y:240,label:'Hoje, se ouvirdes'}], beats:[
    {nar:'Ó, vinde, adoremos e prostremo-nos; ajoelhemos diante do Senhor que nos criou. Porque ele é o nosso Deus, e nós, povo do seu pasto e ovelhas da sua mão.', ref:'Sl 95:6-7'},
    {game:'lacuna', w:'adoremos', ops:['fujamos','durmamos']},
    {nar:'Hoje, se ouvirdes a sua voz, não endureçais o vosso coração, como em Meribá. Cantai ao Senhor um cântico novo; cantai ao Senhor, toda a terra.', ref:'Sl 95:7-8; 96:1'},
    {game:'texto', q:'Que aviso o Salmo 95 dá?', ops:['Não endurecer o coração quando ouvir a voz de Deus','Não cantar alto','Não ir ao templo'], ref:'Sl 95:7-8; Hb 3:7-8', tip:'Hebreus repete este aviso.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Entrai pelas portas com louvor', ref:'Sl 98–100', bg:'portas', cue:'alianca', flags:{aberto:true, gloria:true, gente:POVO},
   hot:[{n:'salmo100',x:300,y:240,label:'Um salmo de ação de graças'}], beats:[
    {nar:'Celebrai com júbilo ao Senhor, todos os moradores da terra. Servi ao Senhor com alegria e apresentai-vos a ele com canto. Sabei que o Senhor é Deus; foi ele quem nos fez, e não nós a nós mesmos.', ref:'Sl 100:1-3'},
    {game:'lacuna', w:'alegria', ops:['medo','pressa']},
    {nar:'Entrai pelas portas dele com louvor e em seus átrios, com hinos; louvai-o e bendizei o seu nome. Porque o Senhor é bom, e eterna, a sua misericórdia.', ref:'Sl 100:4-5'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Bom é louvar ao Senhor','O justo florescerá como a palmeira','O Senhor reina','Vinde, adoremos','Cantai um cântico novo','Entrai pelas portas com louvor'], ref:'Sl 92–100', done:'Estes salmos repetem: o Senhor reina. Por isso, toda a terra é chamada a adorar com alegria.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Servi ao Senhor com alegria e apresentai-vos a ele com canto', ref:'Sl 100:2'}
  ]}
 ],
 notes:{
  palmeira:{tipo:'hist', t:'Um salmo para o sábado', p:['O Salmo 92 tem o título "salmo e cântico para o dia de sábado". Louvar de manhã e à noite marca o ritmo do dia com Deus (Sl 92:1-2).','A palmeira e o cedro são árvores firmes e duradouras. O justo, plantado na casa do Senhor, dá fruto mesmo na velhice (Sl 92:12-15). O Salmo 94 pede que o Juiz da terra faça justiça.'], src:'Sl 92; 93; 94; Jr 17:7-8.'},
  hoje:{tipo:'teo', t:'Hoje, se ouvirdes', p:['Os Salmos 93 e 95–99 repetem: o Senhor reina (Sl 93:1; 96:10; 97:1; 99:1). Ele é o grande Rei acima de todos os deuses (Sl 95:3).','O Salmo 95 chama para adorar de joelhos e avisa: hoje, se ouvirdes a sua voz, não endureçais o coração, como os pais em Meribá e Massá (Sl 95:7-11; Êx 17:7). Hebreus 3–4 usa esse aviso para os cristãos.'], src:'Êx 17:1-7; Sl 93; 95–99; Hb 3:7 – 4:11.'},
  salmo100:{tipo:'teo', t:'Um salmo de ação de graças', p:['O Salmo 100 tem o título "salmo de louvor" ou "de ação de graças". Ele convida toda a terra a servir a Deus com alegria, porque ele nos fez e somos suas ovelhas (Sl 100:1-3).','"Entrai pelas portas com louvor" (Sl 100:4) era a entrada no templo. O motivo final: o Senhor é bom, a sua misericórdia é eterna e a sua fidelidade dura de geração em geração (Sl 100:5).'], src:'Sl 100; Jo 10:9-16; Hb 13:15.'}
 },
 endTitle:'O Senhor reina', endText:'Estes salmos repetem uma verdade: o Senhor reina. O Salmo 92, para o sábado, diz: é bom louvar ao Senhor, anunciar de manhã o seu amor e de noite a sua fidelidade; o justo florescerá como a palmeira e dará fruto até na velhice. O Salmo 95 convida: venham, vamos adorar e nos ajoelhar diante do Senhor que nos fez; somos o povo do seu pasto. E avisa: hoje, se ouvirem a sua voz, não endureçam o coração. O Salmo 96 chama toda a terra a cantar um cântico novo. E o Salmo 100 diz: sirvam ao Senhor com alegria; entrem pelas suas portas com louvor, porque o Senhor é bom e o seu amor dura para sempre.',
 events:[['Bom é louvar ao Senhor','Sl 92:1'],['Como a palmeira','Sl 92:12'],['O Senhor reina','Sl 93:1'],['Vinde, adoremos','Sl 95:6'],['Hoje, se ouvirdes','Sl 95:7'],['Entrai com louvor','Sl 100:4']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Hoje, se ouvirdes a sua voz, não endureçais o vosso coração.','Hb 3:7-8'],['Eu sou a porta das ovelhas.','Jo 10:7'],['Reinou o Senhor, nosso Deus, o Todo-Poderoso.','Ap 19:6']]},
 promessa:{t:'O Senhor é bom, e eterna a sua misericórdia', ref:'Sl 100:5'},
 versiculo:{v:'Servi ao Senhor com alegria e apresentai-vos a ele com canto', ref:'Sl 100:2'},
 conversa:['Como florescerá o justo? (Sl 92:12)','O que o Salmo 95 avisa? (Sl 95:7-8)','Como devemos entrar nas portas de Deus? (Sl 100:4)'],
 read:'Leiam o Salmo 100 e Hebreus 3:7-15. Perguntem: estou ouvindo a voz de Deus hoje com o coração aberto?',
 estudo:{
  leitura:'Êxodo 17:1-7; Salmos 92–100; João 10:7-16; Hebreus 3:7 – 4:11; Apocalipse 19:6-7',
  interpretar:[
   {q:'Qual é a frase que se repete nestes salmos?',
    ops:['O Senhor reina','O Senhor esqueceu','O rei venceu'],
    com:'O Senhor reina; está vestido de majestade (Sl 93:1; 96:10; 97:1; 99:1).', refs:'Sl 93:1; 96:10; 97:1; 99:1'},
   {q:'Que aviso o Salmo 95 dá e como Hebreus o usa?',
    com:'Não endurecer o coração ao ouvir a voz de Deus, como Israel no deserto; Hebreus aplica isso aos cristãos "hoje" (Sl 95:7-11; Hb 3:7-15).', refs:'Sl 95:7-11; Hb 3:7-15'},
   {q:'Por que servir ao Senhor com alegria, segundo o Salmo 100?',
    ops:['Porque ele nos fez, somos suas ovelhas, e ele é bom','Porque os levitas eram bons cantores, e as festas duravam muitos dias','Porque quem canta mais alto recebe mais bênçãos na colheita'],
    com:'Foi ele quem nos fez... somos povo seu e ovelhas do seu pasto... o Senhor é bom (Sl 100:3,5).', refs:'Sl 100'}
  ],
  comparar:{t:'o Senhor reina', passagens:[
    {ref:'Sl 93:1', t:'O Senhor reina; está vestido de majestade.'},
    {ref:'Sl 96:10', t:'Dizei entre as nações: O Senhor reina.'},
    {ref:'Ap 19:6', t:'Aleluia! Pois já o Senhor, nosso Deus, o Todo-Poderoso, reina.'}],
   q:'O que essas passagens mostram?',
   com:'O grito "o Senhor reina" atravessa os salmos e ecoa no fim da Bíblia.'},
  cristo:'Estes salmos proclamam: o Senhor reina, e convidam toda a terra a adorá-lo. Jesus anunciou que o Reino de Deus tinha chegado (Mc 1:15), e no fim o céu gritará: o Senhor, nosso Deus, reina (Ap 19:6). Ele é a porta das ovelhas (Jo 10:7); por ele entramos com louvor nos átrios de Deus.',
  aplicar:['Cante ou leia o Salmo 100 em voz alta com a família.','Louve a Deus de manhã e à noite esta semana, como no Salmo 92:2.']
 }});

/* ===================== Sl 101–103 ===================== */
CAPS.push({...REINO, id:'sl-35', title:'Salmos 101–103: bendize, ó minha alma, ao Senhor', ref:'Sl 101–103',
 scenes:[
  {place:'Com um coração sincero', ref:'Sl 101–102', bg:'palacio', cue:'sonho', flags:{trono:false, gente:[{...DAVI, x:200}]},
   hot:[{n:'casa2',x:300,y:240,label:'Tu és o mesmo'}], beats:[
    {who:'Davi', t:'Andarei em minha casa com um coração sincero. Não porei coisa má diante dos meus olhos.', ref:'Sl 101:2-3'},
    {game:'lacuna', w:'sincero', ops:['dividido','cansado']},
    {nar:'Os céus perecerão, mas tu permanecerás; todos eles, como uma veste, envelhecerão. Mas tu és o mesmo, e os teus anos nunca terão fim.', ref:'Sl 102:26-27'},
    {game:'texto', q:'Como Davi quer viver dentro de casa?', ops:['Com um coração sincero','Como quiser','Escondido'], ref:'Sl 101:2', tip:'Onde ninguém vê.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não te esqueças de nenhum benefício', ref:'Sl 103:1-7', bg:'campina', cue:'alianca', flags:{gente:[{...DAVIV, x:200, ex:'ri'}]},
   hot:[{n:'beneficios',x:300,y:240,label:'Uma lista de benefícios'}], beats:[
    {who:'Davi', t:'Bendize, ó minha alma, ao Senhor, e tudo o que há em mim bendiga o seu santo nome. Bendize, ó minha alma, ao Senhor, e não te esqueças de nenhum de seus benefícios.', ref:'Sl 103:1-2'},
    {game:'lacuna', w:'benefícios', ops:['inimigos','pecados']},
    {nar:'É ele que perdoa todas as tuas iniquidades e sara todas as tuas enfermidades; quem redime a tua vida da perdição e te coroa de benignidade e de misericórdia.', ref:'Sl 103:3-4'},
    {game:'texto', q:'Qual é o primeiro benefício da lista em Salmo 103:3?', ops:['O perdão de todas as iniquidades','Riqueza','Um palácio'], ref:'Sl 103:3', tip:'O maior de todos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como um pai se compadece', ref:'Sl 103:8-22', bg:'tendas', cue:'alianca', flags:{gente:[{...DAVIV, x:170},{id:'filho',nm:'Filho',r:'laC',s:.7,b:false,x:240}]},
   hot:[{n:'pai',x:300,y:240,label:'Do Oriente ao Ocidente'}], beats:[
    {who:'Davi', t:'Quanto está longe o Oriente do Ocidente, assim afasta de nós as nossas transgressões. Como um pai se compadece de seus filhos, assim o Senhor se compadece daqueles que o temem.', ref:'Sl 103:12-13'},
    {game:'lacuna', w:'pai', ops:['juiz','rei']},
    {nar:'Pois ele conhece a nossa estrutura; lembra-se de que somos pó. Mas a misericórdia do Senhor é de eternidade a eternidade sobre aqueles que o temem.', ref:'Sl 103:14,17'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Andarei com um coração sincero','Tu és o mesmo','Bendize, ó minha alma, ao Senhor','Ele perdoa todas as tuas iniquidades','Afasta de nós as transgressões','Como um pai se compadece dos filhos'], ref:'Sl 101–103', done:'O Deus que não muda perdoa, sara, coroa de misericórdia e trata os seus como um pai. Bendize, ó minha alma.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Bendize, ó minha alma, ao Senhor, e não te esqueças de nenhum de seus benefícios', ref:'Sl 103:2'}
  ]}
 ],
 notes:{
  casa2:{tipo:'teo', t:'Tu és o mesmo', p:['O Salmo 101 é o compromisso de um rei: viver com integridade dentro de casa, não pôr coisa má diante dos olhos e escolher bem as companhias (Sl 101:2-7). A fé verdadeira começa onde ninguém vê.','O Salmo 102 é a oração de um aflito que se sente como pássaro solitário (Sl 102:6-7), mas confia no Deus que não muda. Hebreus 1:10-12 aplica os versos 25-27 ao Filho.'], src:'Sl 101; 102; Hb 1:10-12; 13:8.'},
  beneficios:{tipo:'teo', t:'Uma lista de benefícios', p:['Davi fala com a própria alma: bendize ao Senhor, e não esqueças nenhum benefício (Sl 103:1-2). Depois faz a lista: perdoa, sara, redime, coroa, farta de bens, renova a juventude como a da águia (Sl 103:3-5).','O perdão vem em primeiro lugar. Lembrar o que Deus fez é um remédio contra a ingratidão e a tristeza.'], src:'Sl 103:1-7; Is 40:31; Lc 17:15-18.'},
  pai:{tipo:'teo', t:'Do Oriente ao Ocidente', p:['Deus não nos trata segundo os nossos pecados (Sl 103:10). Ele afasta as transgressões tão longe quanto o Oriente do Ocidente, uma distância que nunca se encontra (Sl 103:12).','Ele se compadece como um pai, porque sabe que somos pó (Sl 103:13-14). Jesus ensinou a orar "Pai nosso" e contou a parábola do pai que corre ao encontro do filho (Lc 15:20).'], src:'Sl 103:8-22; Mq 7:19; Lc 15:11-24; Rm 8:15.'}
 },
 endTitle:'Bendize, ó minha alma', endText:'No Salmo 101, Davi decide: vou viver com integridade dentro da minha casa e não vou pôr nada mau diante dos meus olhos. No Salmo 102, um aflito se sente sozinho como um pássaro no telhado, mas confia: os céus vão envelhecer como roupa, mas tu és sempre o mesmo. E no Salmo 103, Davi fala com a própria alma: bendize, ó minha alma, ao Senhor, e não te esqueças de nenhum dos seus benefícios. Ele perdoa todos os teus pecados, cura as tuas doenças, livra a tua vida da cova e te coroa de amor e misericórdia. Ele afasta de nós os nossos pecados como o oriente está longe do ocidente. Como um pai tem compaixão dos filhos, assim o Senhor tem compaixão dos que o temem.',
 events:[['Com um coração sincero','Sl 101:2'],['Tu és o mesmo','Sl 102:27'],['Bendize, ó minha alma','Sl 103:1'],['Perdoa todas as iniquidades','Sl 103:3'],['Do Oriente ao Ocidente','Sl 103:12'],['Como um pai','Sl 103:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Jesus Cristo é o mesmo, ontem, e hoje, e eternamente.','Hb 13:8'],['Quando ainda estava longe, viu-o seu pai, e se moveu de íntima compaixão.','Lc 15:20'],['Recebestes o espírito de adoção de filhos, pelo qual clamamos: Aba, Pai.','Rm 8:15']]},
 promessa:{t:'O Senhor se compadece como um pai', ref:'Sl 103:13'},
 versiculo:{v:'Bendize, ó minha alma, ao Senhor, e não te esqueças de nenhum de seus benefícios', ref:'Sl 103:2'},
 conversa:['Como Davi quer viver em casa? (Sl 101:2)','Qual é o primeiro benefício do Salmo 103?','Quão longe Deus afasta os nossos pecados? (Sl 103:12)'],
 read:'Leiam o Salmo 103 e Lucas 15:11-24. Perguntem: quais benefícios de Deus eu tenho esquecido?',
 estudo:{
  leitura:'Salmos 101–103; Miqueias 7:18-19; Lucas 15:11-24; Romanos 8:14-17; Hebreus 1:10-12; 13:8',
  interpretar:[
   {q:'O que o Salmo 101 ensina sobre a vida em casa?',
    ops:['Que a integridade começa onde ninguém vê','Que o rei não precisa cuidar da sua casa','Que em casa podemos fazer o que quisermos'],
    com:'Andarei em minha casa com um coração sincero (Sl 101:2).', refs:'Sl 101:2-7'},
   {q:'Por que Davi fala com a própria alma no Salmo 103?',
    com:'Para não esquecer os benefícios de Deus e despertar o louvor (Sl 103:1-5).', refs:'Sl 103:1-5'},
   {q:'Como Deus trata os nossos pecados, segundo o Salmo 103?',
    ops:['Afasta-os como o Oriente do Ocidente','Guarda-os num livro até o dia do juízo','Cobra-os aos poucos durante a vida'],
    com:'Quanto está longe o Oriente do Ocidente, assim afasta de nós as nossas transgressões (Sl 103:12).', refs:'Sl 103:8-14'}
  ],
  comparar:{t:'o Pai que perdoa', passagens:[
    {ref:'Sl 103:13', t:'Como um pai se compadece de seus filhos.'},
    {ref:'Mq 7:19', t:'Lançarás todos os seus pecados nas profundezas do mar.'},
    {ref:'Lc 15:20', t:'Viu-o seu pai, e se moveu de íntima compaixão, e, correndo, lançou-se-lhe ao pescoço.'}],
   q:'O que essas passagens mostram?',
   com:'O Deus do Salmo 103 é o Pai que Jesus mostrou na parábola do filho pródigo.'},
  cristo:'O Salmo 102 diz: tu és o mesmo, e os teus anos não terão fim; Hebreus aplica isso a Jesus (Hb 1:10-12; 13:8). O Salmo 103 fala do Pai compassivo que afasta os nossos pecados; Jesus nos revelou esse Pai e, pela cruz, nos deu o perdão completo. Nele, recebemos o espírito de adoção e clamamos: Aba, Pai (Rm 8:15).',
  aplicar:['Escreva cinco benefícios de Deus na sua vida e agradeça por cada um.','Leia o Salmo 103 em voz alta antes de dormir.']
 }});

})();
