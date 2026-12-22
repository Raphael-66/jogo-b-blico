/* Êxodo capítulo por capítulo, lote 9: Êx 33:12 – 40. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, ARAO = {id:'arao', nm:'Arão', r:'laE'};
const BEZ = {id:'bezalel', nm:'Bezalel', r:'laD'}, AOL = {id:'aoliabe', nm:'Aoliabe', r:'laB'};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Êx 33:12-23 ===================== */
CAPS.push({...ERA, id:'ex-41', title:'Êxodo 33: mostra-me a tua glória', ref:'Êx 33:12-23',
 scenes:[
  {place:'Irá a minha presença contigo', ref:'Êx 33:12-17', bg:'tendas', cue:'alianca', flags:{gente:[{...MOI, x:200}]},
   hot:[{n:'presenca',x:300,y:240,label:'Se a tua presença não for'}], beats:[
    {who:'Moisés', t:'Rogo-te que agora me faças saber o teu caminho, e conhecer-te-ei, para que ache graça aos teus olhos; e atenta que esta nação é o teu povo.', ref:'Êx 33:13'},
    {who:'O Senhor', t:'Irá a minha presença contigo para te fazer descansar.', ref:'Êx 33:14'},
    {game:'lacuna', w:'presença', ops:['espada','riqueza']},
    {who:'Moisés', t:'Se a tua presença não for comigo, não nos faças subir daqui.', ref:'Êx 33:15'},
    {who:'O Senhor', t:'Farei também isto, que tens dito; porquanto achaste graça aos meus olhos; e te conheço por nome.', ref:'Êx 33:17'},
    {game:'texto', q:'O que Moisés disse que preferia a ir sem a presença de Deus?', ops:['Não subir daqui','Voltar ao Egito','Ir com um exército'], ref:'Êx 33:15', tip:'Melhor o deserto com Deus que Canaã sem ele.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Rogo-te que me mostres a tua glória', ref:'Êx 33:18-20', bg:'sinai', cue:'sonho', flags:{nuvem:true, gente:[{...MOI, x:200}]},
   hot:[{n:'bondade',x:300,y:250,label:'Toda a minha bondade'}], beats:[
    {who:'Moisés', t:'Rogo-te que me mostres a tua glória.', ref:'Êx 33:18'},
    {who:'O Senhor', t:'Eu farei passar toda a minha bondade por diante de ti e apregoarei o nome do Senhor diante de ti; e terei misericórdia de quem eu tiver misericórdia.', ref:'Êx 33:19'},
    {game:'lacuna', w:'bondade', ops:['força','ira']},
    {who:'O Senhor', t:'Não poderás ver a minha face, porquanto homem nenhum verá a minha face e viverá.', ref:'Êx 33:20'},
    {game:'texto', q:'Quando Moisés pediu para ver a glória, o que Deus prometeu fazer passar?', ops:['Toda a sua bondade','Um exército de anjos','Um fogo devorador'], ref:'Êx 33:19', tip:'A glória de Deus é a sua bondade.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A fenda da penha', ref:'Êx 33:21-23', bg:'sinai', cue:'alianca', flags:{nuvem:true, gente:[{...MOI, x:150}]},
   hot:[{n:'fenda',x:260,y:280,label:'Na fenda da penha'}], beats:[
    {who:'O Senhor', t:'Eis aqui um lugar junto a mim; aqui te porás sobre a penha. E acontecerá que, quando a minha glória passar, te porei numa fenda da penha e te cobrirei com a minha mão, até que eu haja passado.', ref:'Êx 33:21-22'},
    {game:'lacuna', w:'fenda', ops:['tenda','sombra']},
    {game:'ordem', prompt:'Ponha a conversa em ordem.', items:['Faze-me saber o teu caminho','Irá a minha presença contigo','Se a tua presença não for, não nos faças subir','Mostra-me a tua glória','Farei passar toda a minha bondade','Te porei numa fenda da penha'], ref:'Êx 33:13-22', done:'Moisés pediu mais e mais de Deus, e Deus deu, até onde um homem pode ver e viver.'},
    {game:'quem', ops:['Moisés','O Senhor'], ref:'Êx 33:12-23', done:'Moisés pediu presença e glória; o Senhor deu presença, bondade e abrigo na rocha.', items:[
      {t:'Se a tua presença não for comigo, não nos faças subir.', who:'Moisés', ref:'Êx 33:15'},
      {t:'Te conheço por nome.', who:'O Senhor', ref:'Êx 33:17'},
      {t:'Rogo-te que me mostres a tua glória.', who:'Moisés', ref:'Êx 33:18'},
      {t:'Te cobrirei com a minha mão.', who:'O Senhor', ref:'Êx 33:22'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Irá a minha presença contigo para te fazer descansar', ref:'Êx 33:14'}
  ]}
 ],
 notes:{
  presenca:{tipo:'teo', t:'Se a tua presença não for', p:['Moisés não aceitou uma terra sem Deus. Pediu: faze-me saber o teu caminho... e atenta que esta nação é o teu povo (Êx 33:13). Deus respondeu: irá a minha presença contigo para te fazer descansar (Êx 33:14).','Moisés insistiu: se a tua presença não for comigo, não nos faças subir daqui (Êx 33:15). O que distinguia Israel dos outros povos não era a terra nem as leis, mas Deus no meio deles (Êx 33:16). Henry nota que a direção de Deus é uma das melhores provas do seu favor.'], src:'Êx 33:12-17; Sl 27:4; Mt 1:23; 28:20; Matthew Henry, Comentário sobre Êxodo 33.'},
  bondade:{tipo:'teo', t:'Toda a minha bondade', p:['Moisés pediu: mostra-me a tua glória (Êx 33:18). Deus respondeu falando da sua bondade e do seu nome: terei misericórdia de quem eu tiver misericórdia (Êx 33:19). A glória de Deus é, antes de tudo, a sua bondade.','Mas nenhum homem veria a sua face e viveria (Êx 33:20). Deus é santo demais para olhos pecadores. Paulo cita o versículo 19 para mostrar que a salvação depende da misericórdia de Deus, não da vontade humana (Rm 9:15-16).'], src:'Êx 33:18-20; Jo 1:18; Rm 9:15-16; 1Tm 6:16.'},
  fenda:{tipo:'teo', t:'Na fenda da penha', p:['Deus pôs Moisés numa fenda da rocha e o cobriu com a mão enquanto a sua glória passava; Moisés viu só "as costas", o rastro da glória (Êx 33:21-23). Escondido na rocha, Moisés pôde ficar perto do Deus santo.','Matthew Henry escreve que a rocha em Horebe era figura de Cristo, a Rocha de refúgio, salvação e força; e que a fenda pode ser emblema de Cristo ferido, crucificado e morto. Felizes os que estão sobre essa Rocha. João diz: ninguém jamais viu a Deus; o Filho unigênito... esse o fez conhecer (Jo 1:18).'], src:'Êx 17:6; 33:21-23; Sl 18:2; Is 32:2; Jo 1:14,18; 2Co 4:6; Matthew Henry, Comentário sobre Êxodo 33.'}
 },
 endTitle:'Mostra-me a tua glória', endText:'Moisés pediu a Deus que mostrasse o seu caminho e lembrasse que Israel era o seu povo. Deus prometeu: irá a minha presença contigo. Moisés pediu mais: mostra-me a tua glória. Deus disse que faria passar toda a sua bondade diante dele, mas que ninguém veria a sua face e viveria. Pôs Moisés numa fenda da rocha e o cobriu com a mão enquanto a sua glória passava.',
 events:[['Faze-me saber o teu caminho','Êx 33:13'],['Irá a minha presença contigo','Êx 33:14'],['Te conheço por nome','Êx 33:17'],['Mostra-me a tua glória','Êx 33:18'],['Toda a minha bondade','Êx 33:19'],['Na fenda da penha','Êx 33:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ninguém jamais viu a Deus; o Filho unigênito, que está no seio do Pai, este o fez conhecer.','Jo 1:18'],['E vimos a sua glória, como a glória do unigênito do Pai, cheio de graça e de verdade.','Jo 1:14'],['Para iluminação do conhecimento da glória de Deus, na face de Jesus Cristo.','2Co 4:6']]},
 promessa:{t:'A presença de Deus vai com o seu povo e dá descanso', ref:'Êx 33:14; Mt 11:28; 28:20'},
 versiculo:{v:'Irá a minha presença contigo para te fazer descansar', ref:'Êx 33:14'},
 conversa:['O que Deus prometeu a Moisés em Êxodo 33:14?','Quando Moisés pediu para ver a glória, o que Deus prometeu? (Êx 33:19)','Onde Deus pôs Moisés quando a sua glória passou? (Êx 33:22)'],
 read:'Leiam Êxodo 33:12-23 e João 1:14-18. Perguntem: onde vemos a glória de Deus hoje?',
 estudo:{
  leitura:'Êxodo 33:12-23; Salmo 27:4-8; João 1:14-18; Romanos 9:14-16; 2 Coríntios 3:18 – 4:6',
  interpretar:[
   {q:'Por que Moisés não quis ir para Canaã sem a presença de Deus?',
    ops:['Porque o maior tesouro de Israel era Deus no meio deles','Porque ele não conhecia o caminho para sair do deserto','Porque ele tinha medo de governar o povo sozinho em Canaã'],
    com:'Em que se conhecerá que achamos graça aos teus olhos? Acaso não é em andares conosco? (Êx 33:16). Sem Deus, Israel seria um povo como qualquer outro. O que importa não é chegar, mas chegar com ele.', refs:'Êx 33:14-16; Sl 73:25'},
   {q:'Por que Deus respondeu ao pedido de "glória" mostrando a sua "bondade"?',
    com:'Porque a glória de Deus é, no centro, a sua bondade, a sua misericórdia e o seu nome (Êx 33:19; 34:6-7). Deus quis ser conhecido não pelo terror, mas pela graça.', refs:'Êx 33:19; 34:6-7; Sl 145:8-9'},
   {q:'Por que ninguém pode ver a face de Deus e viver?',
    ops:['Porque a santidade de Deus é grande demais para o homem pecador','Porque Deus não quer que o homem saiba que ele existe','Porque Deus tem um rosto terrível que ele prefere esconder'],
    com:'Homem nenhum verá a minha face e viverá (Êx 33:20). Mas o Filho, que está no seio do Pai, o fez conhecer (Jo 1:18). Vemos a glória de Deus na face de Jesus Cristo (2Co 4:6).', refs:'Êx 33:20; Jo 1:18; 1Tm 6:16; 2Co 4:6'}
  ],
  comparar:{t:'ver a glória', passagens:[
    {ref:'Êx 33:18', t:'Rogo-te que me mostres a tua glória.'},
    {ref:'Jo 1:14', t:'E vimos a sua glória, como a glória do unigênito do Pai, cheio de graça e de verdade.'},
    {ref:'Ap 22:4', t:'E verão o seu rosto.'}],
   q:'O que essas passagens mostram?',
   com:'Moisés viu só o rastro da glória. Em Jesus, a glória de Deus se mostrou cheia de graça. E no fim, os servos de Deus verão o seu rosto.'},
  cristo:'Moisés pediu para ver a glória de Deus e só pôde vê-la escondido numa fenda da rocha. Em Jesus, a glória de Deus se fez carne: vimos a sua glória, cheia de graça e de verdade (Jo 1:14). Ele é a Rocha ferida, onde nos escondemos (1Co 10:4). E a promessa "irá a minha presença contigo" se cumpre nele: eis que estou convosco todos os dias (Mt 28:20).',
  aplicar:['Você prefere a presença de Deus a qualquer bênção que ele possa dar? Ore como Moisés: se a tua presença não for comigo, não me faças subir.','Leia João 1:14-18 e agradeça porque, em Jesus, podemos ver a glória de Deus.']
 }});

/* ===================== Êx 34 ===================== */
CAPS.push({...ERA, id:'ex-42', title:'Êxodo 34: misericordioso e piedoso', ref:'Êx 34',
 scenes:[
  {place:'Duas tábuas como as primeiras', ref:'Êx 34:1-5', bg:'sinai', cue:'alianca', flags:{tabuas:true, gente:[{...MOI, x:200}]},
   hot:[{n:'novas-tabuas',x:300,y:250,label:'As mesmas palavras'}], beats:[
    {who:'O Senhor', t:'Alisa duas tábuas de pedra, como as primeiras; e eu escreverei nas tábuas as mesmas palavras que estavam nas primeiras tábuas, que tu quebraste.', ref:'Êx 34:1'},
    {game:'lacuna', w:'tábuas', ops:['tendas','varas']},
    {nar:'Moisés levantou-se pela manhã de madrugada e subiu ao monte Sinai, como o Senhor lhe tinha ordenado. E o Senhor desceu numa nuvem e se pôs ali junto a ele.', ref:'Êx 34:4-5'},
    {game:'texto', q:'O que Deus escreveria nas novas tábuas?', ops:['As mesmas palavras das primeiras','Uma lei mais leve','Só os castigos'], ref:'Êx 34:1', tip:'A aliança foi renovada, não mudada.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor, o Senhor', ref:'Êx 34:6-9', bg:'sinai', cue:'sonho', flags:{nuvem:true, gente:[{...MOI, x:200}]},
   hot:[{n:'nome',x:300,y:240,label:'Misericordioso e piedoso'}], beats:[
    {nar:'Passando, pois, o Senhor perante a sua face, clamou: Jeová, o Senhor, Deus misericordioso e piedoso, tardio em iras e grande em beneficência e verdade;', ref:'Êx 34:6'},
    {game:'lacuna', w:'misericordioso', ops:['distante','zangado']},
    {nar:'que guarda a beneficência em milhares; que perdoa a iniquidade, e a transgressão, e o pecado; que ao culpado não tem por inocente.', ref:'Êx 34:7'},
    {who:'Moisés', t:'Se, agora, tenho achado graça aos teus olhos, Senhor, vá agora o Senhor no meio de nós; perdoa a nossa iniquidade e o nosso pecado e toma-nos pela tua herança.', ref:'Êx 34:9'},
    {game:'classificar', prompt:'O que o nome do Senhor revela?', cats:['Misericórdia','Justiça'], ref:'Êx 34:6-7', done:'Deus é cheio de misericórdia e perdão, mas não chama o culpado de inocente. Na cruz, as duas coisas se encontram.', items:[
      {t:'Misericordioso e piedoso', c:'Misericórdia', ref:'Êx 34:6'},
      {t:'Tardio em iras', c:'Misericórdia', ref:'Êx 34:6'},
      {t:'Perdoa a iniquidade e o pecado', c:'Misericórdia', ref:'Êx 34:7'},
      {t:'Ao culpado não tem por inocente', c:'Justiça', ref:'Êx 34:7'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O rosto que resplandecia', ref:'Êx 34:10-35', bg:'sinai', cue:'alianca', flags:{tabuas:true, gente:[{...MOI, x:150},{...ARAO, x:230},{id:'hebreus',nm:'Hebreu',x:290}]},
   hot:[{n:'rosto',x:150,y:220,label:'A pele do seu rosto resplandecia'}], beats:[
    {who:'O Senhor', t:'Eis que eu faço um concerto. Porque te não inclinarás diante de outro deus; pois o nome do Senhor é Zeloso; Deus zeloso é ele.', ref:'Êx 34:10,14'},
    {nar:'E esteve ali com o Senhor quarenta dias e quarenta noites; não comeu pão, nem bebeu água, e escreveu nas tábuas as palavras do concerto, os dez mandamentos.', ref:'Êx 34:28'},
    {nar:'Quando Moisés desceu do monte, não sabia que a pele do seu rosto resplandecia, depois que falara com ele. E Arão e o povo tiveram medo de chegar-se a ele; e Moisés pôs um véu sobre o seu rosto.', ref:'Êx 34:29-33'},
    {game:'lacuna', w:'resplandecia', ops:['sangrava','envelhecia']},
    {game:'ordem', prompt:'Ponha o capítulo em ordem.', items:['Alisa duas tábuas novas','O Senhor desce numa nuvem','Misericordioso e piedoso','Moisés se inclina e intercede','Quarenta dias no monte','O rosto resplandece'], ref:'Êx 34', done:'Do perdão à aliança renovada, e um rosto que refletia a glória.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Deus misericordioso e piedoso, tardio em iras e grande em beneficência e verdade', ref:'Êx 34:6'}
  ]}
 ],
 notes:{
  'novas-tabuas':{tipo:'teo', t:'As mesmas palavras', p:['Moisés tinha quebrado as primeiras tábuas (Êx 32:19). Deus mandou fazer outras e escreveu nelas as mesmas palavras (Êx 34:1). A lei não mudou; o que mudou foi que a aliança foi renovada depois do perdão.','Matthew Henry diz que Deus, quando fez o homem à sua imagem, escreveu a lei no seu coração; o pecado a borrou; e as tábuas de pedra mostram a restauração dessa lei. Na nova aliança, a lei é escrita no coração (Jr 31:33).'], src:'Êx 32:19; 34:1-4,28; Dt 10:1-5; Jr 31:31-33; Matthew Henry, Comentário sobre Êxodo 34.'},
  nome:{tipo:'teo', t:'Misericordioso e piedoso', p:['Esta é a resposta ao pedido "mostra-me a tua glória": o Senhor passou e proclamou o seu nome (Êx 34:6-7). Misericordioso, piedoso, tardio em iras, grande em beneficência e verdade, que perdoa, mas que não chama o culpado de inocente.','Henry escreve que muitas palavras são reunidas aqui para nos convencer da bondade de Deus, e mostrar quanto a sua bondade é a sua glória e a sua delícia. E conclui: não tenhamos pensamentos duros sobre Deus, nem coração duro para com os irmãos. Este texto é o mais citado do Antigo Testamento dentro do próprio Antigo Testamento (Nm 14:18; Sl 86:15; 103:8; Jl 2:13; Jn 4:2).'], src:'Êx 34:5-9; Nm 14:18; Ne 9:17; Sl 86:15; 103:8; Jl 2:13; Jn 4:2; Matthew Henry, Comentário sobre Êxodo 34.'},
  rosto:{tipo:'teo', t:'A pele do seu rosto resplandecia', p:['Depois de quarenta dias com Deus, o rosto de Moisés brilhava, e ele não sabia (Êx 34:29). O povo teve medo de se aproximar, e Moisés passou a cobrir o rosto com um véu, tirando-o quando falava com o Senhor (Êx 34:30-35).','Paulo explica: aquela glória era passageira. Mas nós todos, com cara descoberta, refletindo como um espelho a glória do Senhor, somos transformados de glória em glória na mesma imagem (2Co 3:7-18). Na transfiguração, o rosto de Jesus resplandeceu como o sol (Mt 17:2).'], src:'Êx 34:29-35; Mt 17:1-3; 2Co 3:7-18.'}
 },
 endTitle:'Misericordioso e piedoso', endText:'Deus mandou Moisés alisar duas tábuas novas e subir ao monte. O Senhor desceu numa nuvem e proclamou o seu nome: misericordioso e piedoso, tardio em iras, grande em beneficência e verdade, que perdoa o pecado, mas não chama o culpado de inocente. Moisés se inclinou e intercedeu. Deus renovou a aliança, e Moisés ficou quarenta dias no monte. Quando desceu, o seu rosto resplandecia.',
 events:[['Duas tábuas novas','Êx 34:1'],['O Senhor desce na nuvem','Êx 34:5'],['Misericordioso e piedoso','Êx 34:6'],['Perdoa a nossa iniquidade','Êx 34:9'],['Quarenta dias no monte','Êx 34:28'],['O rosto resplandecia','Êx 34:29']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Mas Deus, que é riquíssimo em misericórdia, pelo seu muito amor com que nos amou.','Ef 2:4'],['Mas todos nós, com cara descoberta, refletindo, como um espelho, a glória do Senhor, somos transformados de glória em glória.','2Co 3:18'],['Cheio de graça e de verdade.','Jo 1:14']]},
 promessa:{t:'Deus perdoa a iniquidade, a transgressão e o pecado', ref:'Êx 34:6-7; 1Jo 1:9'},
 versiculo:{v:'Deus misericordioso e piedoso, tardio em iras e grande em beneficência e verdade', ref:'Êx 34:6'},
 conversa:['O que Deus escreveu nas tábuas novas? (Êx 34:1)','Como o Senhor descreveu o seu nome? (Êx 34:6-7)','O que aconteceu com o rosto de Moisés? (Êx 34:29)'],
 read:'Leiam Êxodo 34:1-9 e o Salmo 103:8-14. Perguntem: como Deus é descrito, e o que isso muda em nós?',
 estudo:{
  leitura:'Êxodo 34; Salmo 103:8-14; Jonas 4:2; João 1:14-17; 2 Coríntios 3:7-18',
  interpretar:[
   {q:'Por que Deus descreveu o seu nome logo depois do pecado do bezerro?',
    ops:['Para mostrar que a sua glória é a misericórdia que perdoa','Para mostrar que o pecado do bezerro não tinha importância','Para mostrar que Moisés tinha direito a um novo nome'],
    com:'Depois do maior pecado do povo, Deus se apresentou como misericordioso e piedoso, que perdoa a iniquidade (Êx 34:6-7). A glória de Deus brilha mais forte justamente no perdão.', refs:'Êx 32 – 34:7; Sl 103:8-12'},
   {q:'Como Deus pode perdoar e, ao mesmo tempo, "não ter o culpado por inocente"?',
    com:'No Antigo Testamento, isso fica como um mistério. A cruz o resolve: Deus pune o pecado em Cristo e perdoa o pecador que crê. Assim ele é justo e justificador (Rm 3:25-26).', refs:'Êx 34:7; Rm 3:25-26; 2Co 5:21'},
   {q:'O que o rosto resplandecente de Moisés mostrava?',
    ops:['Que ele tinha estado na presença de Deus','Que ele tinha ficado muito tempo ao sol','Que ele tinha se tornado igual a um anjo'],
    com:'A pele do seu rosto resplandecia, depois que falara com ele (Êx 34:29). Estar com Deus transforma. Paulo diz que, contemplando a glória do Senhor, somos transformados de glória em glória (2Co 3:18).', refs:'Êx 34:29-35; 2Co 3:18'}
  ],
  comparar:{t:'o nome do Senhor', passagens:[
    {ref:'Êx 34:6', t:'Deus misericordioso e piedoso, tardio em iras e grande em beneficência e verdade.'},
    {ref:'Sl 103:8', t:'Misericordioso e piedoso é o Senhor; longânimo e grande em benignidade.'},
    {ref:'Jo 1:14', t:'Cheio de graça e de verdade.'}],
   q:'O que essas passagens mostram?',
   com:'Davi cantou o nome que Deus revelou a Moisés. João viu esse mesmo nome em Jesus: "cheio de graça e de verdade" ecoa "grande em beneficência e verdade".'},
  cristo:'Quando Moisés pediu para ver a glória, Deus proclamou o seu nome: misericordioso, piedoso, grande em beneficência e verdade. João diz que em Jesus vimos essa glória, cheia de graça e de verdade (Jo 1:14). Na cruz, Deus perdoa sem chamar o culpado de inocente, porque Cristo levou a culpa (2Co 5:21). E contemplando-o, somos transformados de glória em glória (2Co 3:18).',
  aplicar:['Que pensamento "duro" sobre Deus você precisa trocar por Êxodo 34:6?','Como você pode refletir esse caráter de Deus, misericordioso e tardio em irar-se, com quem o ofendeu?']
 }});

/* ===================== Êx 35–36 ===================== */
CAPS.push({...ERA, id:'ex-43', title:'Êxodo 35–36: mais do que bastante', ref:'Êx 35–36',
 scenes:[
  {place:'Cujo coração é voluntariamente disposto', ref:'Êx 35:4-19', bg:'tendas', cue:'alianca', flags:{gente:[{...MOI, x:130},...HEB.map((h,i) => ({...h, x:210 + i*60}))]},
   hot:[{n:'voluntario',x:300,y:240,label:'Uma oferta voluntária'}], beats:[
    {who:'Moisés', t:'Tomai do que vós tendes, uma oferta para o Senhor; cada um, cujo coração é voluntariamente disposto, a trará por oferta alçada ao Senhor: ouro, e prata, e cobre.', ref:'Êx 35:5'},
    {game:'lacuna', w:'voluntariamente', ops:['obrigatoriamente','raramente']},
    {nar:'E todo sábio de coração entre vós venha e faça tudo o que o Senhor ordenou: o tabernáculo, a arca, a mesa, o castiçal, o altar e as vestes santas.', ref:'Êx 35:10-19'},
    {game:'texto', q:'Quem devia trazer oferta para o tabernáculo?', ops:['Cada um cujo coração estivesse disposto','Só os ricos','Só os levitas'], ref:'Êx 35:5', tip:'Não era imposto: era de coração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Homens e mulheres trouxeram', ref:'Êx 35:20-35', bg:'tendas', cue:'abraao', flags:{gente:[{id:'mulher',nm:'Mulher',k:'woman',r:'laE',x:120},{id:'mulher',nm:'Mulher',k:'woman',r:'laB',x:180},{id:'hebreus',nm:'Hebreu',x:240},{...BEZ, x:300}]},
   hot:[{n:'mulheres',x:150,y:240,label:'Mulheres sábias de coração'}], beats:[
    {nar:'E veio todo homem a quem o seu coração moveu, e todo aquele cujo espírito voluntariamente o excitou, e trouxeram a oferta alçada ao Senhor.', ref:'Êx 35:21'},
    {nar:'Vieram homens e mulheres, todos dispostos de coração, e trouxeram braceletes, pendentes, anéis e colares, todo objeto de ouro.', ref:'Êx 35:22'},
    {game:'lacuna', w:'coração', ops:['bolso','medo']},
    {nar:'E todas as mulheres sábias de coração fiavam com as suas mãos e traziam o fiado: azul celeste, púrpura, carmesim e linho fino.', ref:'Êx 35:25'},
    {game:'classificar', prompt:'O que cada um ofereceu?', cats:['Bens','Trabalho','Dom de Deus'], ref:'Êx 35:21-35', done:'Uns deram ouro, outros as mãos, e Deus deu a sabedoria. Todos juntos, de coração disposto.', items:[
      {t:'Braceletes e anéis de ouro', c:'Bens', ref:'Êx 35:22'},
      {t:'Pedras de ônix para o éfode', c:'Bens', ref:'Êx 35:27'},
      {t:'Mulheres fiavam o linho', c:'Trabalho', ref:'Êx 35:25'},
      {t:'Bezalel cheio do Espírito de Deus', c:'Dom de Deus', ref:'Êx 35:31'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O povo foi proibido de trazer mais', ref:'Êx 36:1-7', bg:'tabernaculo', cue:'alianca', flags:{prata:true, gente:[{...BEZ, x:130},{...AOL, x:190},{...MOI, x:290}]},
   hot:[{n:'basta',x:220,y:240,label:'Muito mais do que basta'}], beats:[
    {nar:'O povo continuava a trazer ofertas voluntárias cada manhã. Então, os sábios que faziam a obra vieram dizer a Moisés:', ref:'Êx 36:3-4'},
    {who:'Os artesãos', t:'O povo traz muito mais do que basta para o serviço da obra que o Senhor ordenou se fizesse.', ref:'Êx 36:5'},
    {game:'lacuna', w:'basta', ops:['falta','sobra']},
    {nar:'Moisés mandou apregoar pelo arraial: Nenhum homem nem mulher faça mais obra alguma para a oferta alçada do santuário. Assim, o povo foi proibido de trazer mais.', ref:'Êx 36:6'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Moisés pede ofertas voluntárias','Homens e mulheres trazem ouro','As mulheres fiam o linho','Bezalel e Aoliabe começam a obra','O povo traz mais do que basta','Moisés proíbe trazer mais'], ref:'Êx 35–36', done:'Um povo que tinha dado ouro para um ídolo agora dava com alegria para a casa de Deus, até sobrar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O povo traz muito mais do que basta para o serviço da obra', ref:'Êx 36:5'}
  ]}
 ],
 notes:{
  voluntario:{tipo:'teo', t:'Uma oferta voluntária', p:['Moisés começou lembrando o sábado (Êx 35:1-3), e depois pediu: cada um cujo coração é voluntariamente disposto traga (Êx 35:5). Matthew Henry observa que não era um imposto, mas uma contribuição voluntária: Deus não torna o seu jugo pesado, ama o que dá com alegria e se agrada mais da oferta voluntária.','A lista incluía ouro, prata, cobre, fios coloridos, peles, madeira, azeite, especiarias e pedras (Êx 35:5-9). E todo sábio de coração era chamado a trabalhar (Êx 35:10). Henry nota que a obra avança quando uns ajudam com a bolsa, outros com as mãos, e todos com o coração disposto.'], src:'Êx 25:2; 35:1-19; Sl 110:3; 2Co 8:12; 9:7; Matthew Henry, Comentário sobre Êxodo 35.'},
  mulheres:{tipo:'hist', t:'Mulheres sábias de coração', p:['As mulheres trouxeram as suas joias (Êx 35:22) e, sábias de coração, fiaram com as próprias mãos os fios azul, púrpura e carmesim, o linho fino e até os pelos de cabras (Êx 35:25-26). Outras deram os seus espelhos de cobre para a pia (Êx 38:8).','Henry diz que Deus olha mais para o coração de quem dá do que para o valor da oferta. Muitas das ofertas eram enfeites: o mesmo ouro que antes enfeitava o corpo, e que antes tinha ido para o bezerro, agora ia para a casa de Deus (Êx 32:2-3).'], src:'Êx 32:2-3; 35:20-29; 38:8; Pv 31:19; Mc 12:41-44; Matthew Henry, Comentário sobre Êxodo 35.'},
  basta:{tipo:'teo', t:'Muito mais do que basta', p:['O povo trazia ofertas toda manhã, e os artesãos vieram a Moisés: o povo traz muito mais do que basta (Êx 36:5). Moisés teve de mandar parar (Êx 36:6). É uma das poucas vezes na Bíblia em que alguém foi proibido de dar.','O mesmo povo que deu ouro para o bezerro agora deu com alegria para a casa de Deus. Os artesãos também foram honestos: não guardaram o que sobrava, mas avisaram Moisés. Paulo cita os macedônios, que deram além das suas forças, pedindo a graça de participar (2Co 8:1-5).'], src:'Êx 36:1-7; 1Cr 29:9,14; 2Co 8:1-5; 9:7.'}
 },
 endTitle:'Mais do que bastante', endText:'Moisés pediu ofertas de quem tivesse o coração disposto, e chamou os sábios de coração para trabalhar. Homens e mulheres trouxeram joias de ouro, prata, fios e peles; as mulheres fiaram o linho com as próprias mãos. Bezalel e Aoliabe começaram a obra. O povo trazia tanto, toda manhã, que os artesãos disseram: é muito mais do que basta. E Moisés mandou parar.',
 events:[['O sábado lembrado','Êx 35:2'],['Ofertas de coração disposto','Êx 35:5'],['Homens e mulheres trazem ouro','Êx 35:22'],['As mulheres fiam o linho','Êx 35:25'],['Mais do que basta','Êx 36:5'],['Proibidos de trazer mais','Êx 36:6']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Cada um contribua segundo propôs no seu coração, não com tristeza ou por necessidade; porque Deus ama ao que dá com alegria.','2Co 9:7'],['Deram voluntariamente, segundo o seu poder, e ainda acima do seu poder.','2Co 8:3'],['Esta pobre viúva deitou mais do que todos.','Mc 12:43']]},
 promessa:{t:'Deus se agrada de quem dá com o coração disposto', ref:'Êx 35:5; 2Co 9:7'},
 versiculo:{v:'O povo traz muito mais do que basta para o serviço da obra', ref:'Êx 36:5'},
 conversa:['Quem devia trazer ofertas para o tabernáculo? (Êx 35:5)','O que as mulheres fizeram com as próprias mãos? (Êx 35:25)','Por que Moisés mandou o povo parar de trazer ofertas? (Êx 36:5-6)'],
 read:'Leiam Êxodo 35:20-29; 36:3-7 e 2 Coríntios 9:6-8. Perguntem: o que faz alguém dar com alegria?',
 estudo:{
  leitura:'Êxodo 35–36; 1 Crônicas 29:9-14; Marcos 12:41-44; 2 Coríntios 8:1-9; 9:6-8',
  interpretar:[
   {q:'Por que Deus pediu ofertas "voluntárias"?',
    ops:['Porque ele se agrada do que é dado de coração, não à força','Porque ele ainda não sabia quanto a obra ia custar ao povo','Porque os levitas já tinham dado quase tudo o que faltava'],
    com:'Cada um, cujo coração é voluntariamente disposto (Êx 35:5). Deus ama ao que dá com alegria (2Co 9:7). Uma oferta à força seria só um imposto; uma oferta de coração é adoração.', refs:'Êx 35:5,21,29; 2Co 9:7'},
   {q:'O que é marcante no fato de o povo dar ouro de novo?',
    com:'Pouco antes, deram ouro para o bezerro (Êx 32:2-3). Agora, perdoados, deram para a casa de Deus, e tanto que foi preciso mandar parar (Êx 36:5-6). O perdão transforma a idolatria em generosidade.', refs:'Êx 32:2-3; 35:22; 36:5-7; Lc 7:47'},
   {q:'Como o trabalho foi repartido?',
    ops:['Uns deram bens, outros trabalho, e Deus deu a sabedoria','Uns mandavam, outros obedeciam, e Moisés pagava a todos','Os homens faziam tudo, e as mulheres só olhavam'],
    com:'Homens e mulheres deram joias, as mulheres fiaram, os sábios de coração trabalharam, e Deus encheu Bezalel e Aoliabe do seu Espírito (Êx 35:20-35). A casa de Deus foi obra de todo o povo.', refs:'Êx 35:20-35; 1Co 12:4-7; Ef 4:16'}
  ],
  comparar:{t:'dar com alegria', passagens:[
    {ref:'Êx 36:5', t:'O povo traz muito mais do que basta.'},
    {ref:'1Cr 29:14', t:'Tudo vem de ti, e da tua mão to damos.'},
    {ref:'2Co 9:7', t:'Deus ama ao que dá com alegria.'}],
   q:'O que essas passagens mostram?',
   com:'No deserto, nos dias de Davi e na igreja, o povo de Deus deu com alegria. E reconheceu: tudo vem de Deus, e só devolvemos o que é dele.'},
  cristo:'O povo deu mais do que bastava para a casa onde Deus habitaria. Cristo deu muito mais: sendo rico, por amor de vós se fez pobre, para que pela sua pobreza enriquecêsseis (2Co 8:9). Ele é a casa verdadeira de Deus entre nós (Jo 1:14; 2:21), e a sua graça faz de nós doadores alegres (2Co 9:8).',
  aplicar:['O que você pode oferecer a Deus de coração disposto: bens, tempo ou habilidade?','Como a lembrança do que Cristo deu por você pode mudar a sua forma de dar?']
 }});

/* ===================== Êx 37–39 ===================== */
CAPS.push({...ERA, id:'ex-44', title:'Êxodo 37–39: a construção do tabernáculo', ref:'Êx 37–39',
 scenes:[
  {place:'Fez também Bezalel a arca', ref:'Êx 37:1-29', bg:'santuario', cue:'alianca', flags:{arca:true, arcaX:110, mesa:true, mesaX:220, candelabro:true, candX:320, gente:[{...BEZ, x:170}]},
   hot:[{n:'mobilia',x:300,y:240,label:'Peça por peça'}], beats:[
    {nar:'Fez também Bezalel a arca de madeira de cetim, e cobriu-a de ouro puro por dentro e por fora. Fez também o propiciatório de ouro puro, e os dois querubins.', ref:'Êx 37:1-2,6-7'},
    {game:'lacuna', w:'Bezalel', ops:['Arão','Josué']},
    {nar:'Fez também a mesa, o castiçal de ouro puro de obra batida, e o altar do incenso, e o azeite santo da unção.', ref:'Êx 37:10,17,25,29'},
    {game:'texto', q:'Quem fez a arca, segundo Êxodo 37?', ops:['Bezalel','Moisés','Arão'], ref:'Êx 37:1', tip:'O artesão cheio do Espírito de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os espelhos das mulheres', ref:'Êx 38', bg:'tabernaculo', cue:'sonho', flags:{fogo:true, prata:true, gente:[{id:'mulher',nm:'Mulher',k:'woman',r:'laE',x:130},{...BEZ, x:200},{...AOL, x:270}]},
   hot:[{n:'espelhos',x:120,y:300,label:'A pia feita de espelhos'},{n:'contas',x:300,y:230,label:'A conta do tabernáculo'}], beats:[
    {nar:'Fez também a pia de cobre, e a sua base de cobre, dos espelhos das mulheres que se ajuntavam à porta da tenda da congregação.', ref:'Êx 38:8'},
    {game:'lacuna', w:'espelhos', ops:['vasos','escudos']},
    {nar:'Esta é a conta do tabernáculo, feita pelo serviço dos levitas, por mão de Itamar, filho de Arão: o ouro, a prata do resgate e o cobre da oferta.', ref:'Êx 38:21-29'},
    {game:'texto', q:'De onde veio o cobre da pia?', ops:['Dos espelhos das mulheres','Das armas dos egípcios','Do bezerro de ouro'], ref:'Êx 38:8', tip:'Elas abriram mão da própria vaidade.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'Como o Senhor ordenara', ref:'Êx 39:32-43', bg:'tabernaculo', cue:'alianca', flags:{gente:[{...MOI, x:120},{...BEZ, x:200},{...AOL, x:260},{id:'hebreus',nm:'Hebreu',x:320}]},
   hot:[{n:'abencoou',x:200,y:240,label:'Moisés os abençoou'}], beats:[
    {nar:'Assim se acabou toda a obra do tabernáculo da tenda da congregação; e os filhos de Israel fizeram conforme tudo o que o Senhor ordenara a Moisés; assim o fizeram.', ref:'Êx 39:32'},
    {game:'lacuna', w:'ordenara', ops:['sonhara','pedira']},
    {nar:'Viu, pois, Moisés toda a obra, e eis que a tinham feito como o Senhor ordenara; então, Moisés os abençoou.', ref:'Êx 39:43'},
    {game:'classificar', prompt:'Onde ficou cada peça?', cats:['Lugar santíssimo','Lugar santo','Pátio'], ref:'Êx 37–38; 40', done:'Do altar no pátio até a arca atrás do véu: tudo no lugar que Deus mostrou.', items:[
      {t:'A arca e o propiciatório', c:'Lugar santíssimo', ref:'Êx 37:1-9'},
      {t:'A mesa e o castiçal', c:'Lugar santo', ref:'Êx 37:10-24'},
      {t:'O altar do incenso', c:'Lugar santo', ref:'Êx 37:25-28'},
      {t:'O altar do holocausto', c:'Pátio', ref:'Êx 38:1-7'},
      {t:'A pia de cobre', c:'Pátio', ref:'Êx 38:8'}]},
    {game:'ordem', prompt:'Ponha a obra em ordem, como o texto conta.', items:['A arca e o propiciatório','A mesa e o castiçal','O altar do incenso','O altar do holocausto e a pia','O pátio','As vestes sacerdotais','Moisés vê e abençoa'], ref:'Êx 37–39', done:'Peça por peça, tudo foi feito como Deus ordenou, e o trabalho terminou em bênção.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Viu, pois, Moisés toda a obra; então, Moisés os abençoou', ref:'Êx 39:43'}
  ]}
 ],
 notes:{
  mobilia:{tipo:'hist', t:'Peça por peça', p:['Os capítulos 36 a 39 repetem quase palavra por palavra as instruções dos capítulos 25 a 31, agora como obra feita: "fez também... fez também" (Êx 37). A repetição não é descuido: mostra que tudo foi feito exatamente como Deus mandou.','Bezalel fez pessoalmente a arca, o propiciatório e os querubins (Êx 37:1-9), as peças mais santas. O que foi ordenado no monte agora existia no deserto.'], src:'Êx 25:10-40; 36:8 – 37:29; Hb 8:5.'},
  espelhos:{tipo:'hist', t:'A pia feita de espelhos', p:['A pia de cobre foi feita com os espelhos das mulheres que serviam à porta da tenda (Êx 38:8). Os espelhos antigos eram discos de cobre ou bronze polido, objetos caros e de vaidade.','Aquelas mulheres deram o que usavam para olhar para si mesmas, para fazer a pia onde os sacerdotes se purificavam. Ana, a profetisa, que não se afastava do templo, é da mesma linhagem de mulheres que serviam a Deus (Lc 2:36-37).'], src:'Êx 38:8; 1Sm 2:22; Lc 2:36-38; Tg 1:23-25.'},
  contas:{tipo:'hist', t:'A conta do tabernáculo', p:['O capítulo 38 presta contas de tudo: cerca de uma tonelada de ouro, mais de três toneladas de prata, vinda do meio siclo do resgate de 603.550 homens, e mais de duas toneladas de cobre (Êx 38:24-29). Itamar, filho de Arão, fez a contagem com os levitas (Êx 38:21).','Prestar contas do que foi dado é parte da honestidade na obra de Deus. Paulo também cuidou disso com as ofertas das igrejas: procurando o que é honesto, não só diante do Senhor, mas também diante dos homens (2Co 8:20-21).'], src:'Êx 30:11-16; 38:21-31; 2Co 8:18-21.'},
  abencoou:{tipo:'teo', t:'Moisés os abençoou', p:['Sete vezes no capítulo 39 aparece "como o Senhor ordenara a Moisés". E no fim: viu, pois, Moisés toda a obra... e os abençoou (Êx 39:43). Ecoa a criação: viu Deus tudo quanto tinha feito... e abençoou (Gn 1:31; 2:3).','Henry diz que os talentos foram dados para ser usados, não enterrados. A obra feita com fidelidade termina em bênção.'], src:'Gn 1:31; 2:1-3; Êx 39:1-43; Mt 25:21; Matthew Henry, Comentário sobre Êxodo 40.'}
 },
 endTitle:'Como o Senhor ordenara', endText:'Bezalel fez a arca, o propiciatório, os querubins, a mesa, o castiçal e o altar do incenso, tudo de ouro. Fez o altar do holocausto e a pia de cobre, com os espelhos das mulheres que serviam à porta da tenda. O ouro, a prata e o cobre foram contados. Fizeram as vestes santas. Moisés viu toda a obra feita como o Senhor ordenara e abençoou o povo.',
 events:[['A arca e o propiciatório','Êx 37:1-9'],['A mesa e o castiçal','Êx 37:10-24'],['A pia dos espelhos','Êx 38:8'],['A conta do tabernáculo','Êx 38:21'],['As vestes santas','Êx 39:1'],['Moisés os abençoou','Êx 39:43']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Bem está, servo bom e fiel. Sobre o pouco foste fiel, sobre muito te colocarei.','Mt 25:21'],['No qual todo o edifício, bem ajustado, cresce para templo santo no Senhor.','Ef 2:21'],['Procurando o que é honesto, não só diante do Senhor, mas também diante dos homens.','2Co 8:21']]},
 promessa:{t:'A obra feita como Deus manda termina em bênção', ref:'Êx 39:43; Mt 25:21'},
 versiculo:{v:'Viu, pois, Moisés toda a obra; então, Moisés os abençoou', ref:'Êx 39:43'},
 conversa:['Quem fez a arca? (Êx 37:1)','De que foi feita a pia de cobre? (Êx 38:8)','O que Moisés fez quando viu a obra pronta? (Êx 39:43)'],
 read:'Leiam Êxodo 39:32-43 e Efésios 2:19-22. Perguntem: como Deus está construindo a sua casa hoje?',
 estudo:{
  leitura:'Êxodo 37–39; Gênesis 1:31 – 2:3; Mateus 25:14-23; 2 Coríntios 8:18-21; Efésios 2:19-22',
  interpretar:[
   {q:'Por que Êxodo repete as instruções quase palavra por palavra?',
    ops:['Para mostrar que tudo foi feito exatamente como Deus ordenou','Para mostrar que Moisés precisou corrigir o primeiro projeto','Para que os povos vizinhos pudessem copiar o tabernáculo'],
    com:'Os capítulos 25–31 dizem "farás"; os capítulos 36–39 dizem "fez". A repetição mostra obediência completa: assim o fizeram (Êx 39:32). Depois do bezerro, o povo fez tudo do jeito de Deus.', refs:'Êx 25:9,40; 39:32,42-43'},
   {q:'O que a pia feita de espelhos ensina?',
    com:'Aquelas mulheres deram objetos de vaidade para fazer a pia da purificação (Êx 38:8). Deixaram de olhar para si mesmas para que os sacerdotes se purificassem diante de Deus. Servir a Deus muitas vezes começa por abrir mão do que alimenta o nosso ego.', refs:'Êx 38:8; Fp 2:3-4'},
   {q:'Com o que se parece "viu Moisés toda a obra... e os abençoou"?',
    ops:['Com Deus vendo a criação e abençoando o sétimo dia','Com Noé vendo a arca pronta e fechando a porta por dentro','Com Jacó vendo os rebanhos e abençoando os seus filhos'],
    com:'Viu Deus tudo quanto tinha feito... e abençoou (Gn 1:31; 2:3). O tabernáculo era como uma nova criação: um lugar onde Deus voltaria a morar com o homem, como no Éden.', refs:'Gn 1:31; 2:1-3; Êx 39:43'}
  ],
  comparar:{t:'a obra concluída', passagens:[
    {ref:'Gn 2:2', t:'E havendo Deus acabado no dia sétimo a sua obra, que tinha feito.'},
    {ref:'Êx 39:32', t:'Assim se acabou toda a obra do tabernáculo.'},
    {ref:'Jo 19:30', t:'Está consumado.'}],
   q:'O que essas passagens mostram?',
   com:'Deus acabou a criação; Israel acabou o tabernáculo; Cristo acabou a obra da salvação na cruz. Cada "acabou" abre espaço para Deus morar com o seu povo.'},
  cristo:'O tabernáculo foi construído peça por peça, exatamente como Deus mostrou, e terminou em bênção. Jesus fez perfeitamente toda a vontade do Pai e, na cruz, disse: está consumado (Jo 19:30). Agora ele edifica um templo vivo, a igreja, bem ajustado, para morada de Deus no Espírito (Ef 2:21-22).',
  aplicar:['Em que tarefa que Deus lhe deu você precisa ser fiel "como o Senhor ordenou", mesmo nos detalhes?','O que você precisa largar, como os espelhos, para servir melhor a Deus e aos outros?']
 }});

/* ===================== Êx 40 ===================== */
CAPS.push({...ERA, id:'ex-45', title:'Êxodo 40: a glória enche o tabernáculo', ref:'Êx 40',
 scenes:[
  {place:'No primeiro dia do mês', ref:'Êx 40:1-16', bg:'tabernaculo', cue:'alianca', flags:{gente:[{...MOI, x:130},{...ARAO, x:200},...HEB.map((h,i) => ({...h, x:260 + i*55}))]},
   hot:[{n:'primeiro-dia',x:300,y:240,label:'Um ano depois da saída'}], beats:[
    {who:'O Senhor', t:'No primeiro mês, no primeiro dia do mês, levantarás o tabernáculo da tenda da congregação.', ref:'Êx 40:2'},
    {game:'lacuna', w:'primeiro', ops:['último','sétimo']},
    {nar:'E fez Moisés conforme tudo o que o Senhor lhe ordenou; assim o fez.', ref:'Êx 40:16'},
    {game:'texto', q:'Quando o tabernáculo foi levantado?', ops:['No primeiro dia do primeiro mês do segundo ano','No dia da saída do Egito','No dia do bezerro de ouro'], ref:'Êx 40:2,17', tip:'Quase um ano depois da Páscoa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Assim Moisés acabou a obra', ref:'Êx 40:17-33', bg:'tabernaculo', cue:'sonho', flags:{fogo:true, gente:[{...MOI, x:200}]},
   hot:[{n:'montagem',x:300,y:260,label:'Peça por peça no lugar'}], beats:[
    {nar:'Moisés levantou o tabernáculo: pôs as bases, as tábuas e as cortinas; meteu o Testemunho na arca e pôs o propiciatório por cima; pôs a mesa, o castiçal e o altar de ouro; e o altar do holocausto e a pia no pátio.', ref:'Êx 40:18-30'},
    {nar:'E levantou o pátio ao redor do tabernáculo e do altar, e pendurou a coberta da porta do pátio. Assim Moisés acabou a obra.', ref:'Êx 40:33'},
    {game:'lacuna', w:'acabou', ops:['começou','esqueceu']},
    {game:'ordem', prompt:'Ponha a montagem em ordem.', items:['As bases e as tábuas','O Testemunho dentro da arca','O véu diante da arca','A mesa, o castiçal e o altar de ouro','O altar do holocausto e a pia','O pátio ao redor'], ref:'Êx 40:18-33', done:'De dentro para fora, do lugar da presença até o pátio.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A glória do Senhor encheu o tabernáculo', ref:'Êx 40:34-38', bg:'tabernaculo', cue:'alianca', flags:{gloria:true, gente:[...HEB.map((h,i) => ({...h, x:120 + i*60})),{...MOI, x:290}]},
   hot:[{n:'gloria',x:200,y:210,label:'A nuvem e a glória'},{n:'jornadas',x:320,y:300,label:'Em todas as suas jornadas'}], beats:[
    {set:{gloria:true}, nar:'Então, a nuvem cobriu a tenda da congregação, e a glória do Senhor encheu o tabernáculo; de maneira que Moisés não podia entrar na tenda da congregação.', ref:'Êx 40:34-35'},
    {game:'lacuna', w:'glória', ops:['fumaça','poeira']},
    {nar:'Quando a nuvem se levantava de sobre o tabernáculo, os filhos de Israel caminhavam em todas as suas jornadas. Porquanto a nuvem do Senhor estava de dia sobre o tabernáculo, e o fogo estava de noite sobre ele, perante os olhos de toda a casa de Israel.', ref:'Êx 40:36-38'},
    {game:'classificar', prompt:'O livro de Êxodo começa e termina como?', cats:['No começo','No fim'], ref:'Êx 1; 40', done:'Êxodo começa com Israel escravo construindo cidades para Faraó, e termina com Israel livre e Deus morando no meio dele.', items:[
      {t:'Israel constrói cidades para Faraó', c:'No começo', ref:'Êx 1:11'},
      {t:'Os filhos de Israel gemiam pela servidão', c:'No começo', ref:'Êx 2:23'},
      {t:'Israel constrói a casa de Deus', c:'No fim', ref:'Êx 39:32'},
      {t:'A glória do Senhor enche o tabernáculo', c:'No fim', ref:'Êx 40:34'}]},
    {game:'quem', ops:['O Senhor','Moisés'], ref:'Êx 40', done:'O Senhor deu a ordem, Moisés obedeceu em tudo, e o Senhor encheu a casa com a sua glória.', items:[
      {t:'Levantarás o tabernáculo da tenda da congregação.', who:'O Senhor', ref:'Êx 40:2'},
      {t:'Fez conforme tudo o que lhe foi ordenado.', who:'Moisés', ref:'Êx 40:16'},
      {t:'Acabou a obra.', who:'Moisés', ref:'Êx 40:33'}]},
    {explore:'Toque nos pontos para ler os registros.', minHot:2},
    {game:'versiculo', v:'A nuvem cobriu a tenda da congregação, e a glória do Senhor encheu o tabernáculo', ref:'Êx 40:34'}
  ]}
 ],
 notes:{
  'primeiro-dia':{tipo:'hist', t:'Um ano depois da saída', p:['O tabernáculo foi levantado no primeiro dia do primeiro mês do segundo ano (Êx 40:17), quase um ano depois da Páscoa no Egito e cerca de nove meses depois da chegada ao Sinai (Êx 19:1).','Henry diz que, quando começa um novo ano, devemos pensar em servir a Deus mais e melhor do que no ano anterior. E Moisés não deixou os altares novos guardados: logo ofereceu sobre eles (Êx 40:29). Henry comenta que os talentos foram dados para ser usados, não para ser enterrados.'], src:'Êx 12:2; 19:1; 40:1-17,29; Nm 1:1; 9:1-5; Matthew Henry, Comentário sobre Êxodo 40.'},
  montagem:{tipo:'teo', t:'Peça por peça no lugar', p:['Moisés montou tudo de dentro para fora: primeiro a estrutura, depois a arca com o Testemunho, o véu, a mesa, o castiçal, o altar de ouro, o altar do holocausto, a pia e, por fim, o pátio (Êx 40:18-33). Oito vezes o texto repete: como o Senhor ordenara a Moisés.','"Assim Moisés acabou a obra" (Êx 40:33) lembra "assim os céus, a terra e todo o seu exército foram acabados" (Gn 2:1). O tabernáculo é um pequeno mundo restaurado, onde Deus volta a habitar com o homem.'], src:'Gn 2:1-2; Êx 40:16-33; Hb 3:2-6.'},
  gloria:{tipo:'teo', t:'A nuvem e a glória', p:['A nuvem cobriu a tenda e a glória do Senhor encheu o tabernáculo, tanto que nem Moisés podia entrar (Êx 40:34-35). O Deus que desceu no Sinai agora morava no meio do arraial. Henry diz que era uma nuvem que o sol não espalha.','Henry acrescenta: Deus de fato habitava entre eles, mas numa nuvem; bendito seja Deus pelo evangelho de Cristo, no qual todos, com cara descoberta, contemplamos como num espelho, não numa nuvem, a glória do Senhor (2Co 3:18). Isso aconteceria de novo no templo de Salomão (1Rs 8:10-11), e de forma plena em Jesus: o Verbo se fez carne e habitou entre nós, e vimos a sua glória (Jo 1:14).'], src:'Êx 40:34-35; 1Rs 8:10-11; Ez 43:4-5; Jo 1:14; 2Co 3:18; Matthew Henry, Comentário sobre Êxodo 40.'},
  jornadas:{tipo:'teo', t:'Em todas as suas jornadas', p:['O livro termina em movimento: quando a nuvem se levantava, o povo caminhava; quando ficava, o povo ficava (Êx 40:36-37). De dia nuvem, de noite fogo, diante de toda a casa de Israel, em todas as suas jornadas (Êx 40:38).','Êxodo começou com Israel escravo, construindo cidades para Faraó (Êx 1:11). Termina com Israel livre, tendo construído uma casa para Deus, e Deus no meio deles, guiando cada passo. A salvação levou à presença. E a história continua: em Números, o povo segue a nuvem até a terra prometida.'], src:'Êx 1:11; 13:21-22; 40:36-38; Nm 9:15-23; Sl 23:1-4; Ap 21:3.'}
 },
 endTitle:'A glória encheu o tabernáculo', endText:'No primeiro dia do primeiro mês, Moisés levantou o tabernáculo e pôs cada peça no lugar, como o Senhor ordenara: a arca com o Testemunho, o véu, a mesa, o castiçal, os altares, a pia e o pátio. Assim Moisés acabou a obra. Então a nuvem cobriu a tenda, e a glória do Senhor encheu o tabernáculo. Dali em diante, a nuvem de dia e o fogo de noite guiaram Israel em todas as suas jornadas.',
 events:[['No primeiro dia do mês','Êx 40:2'],['Moisés fez tudo como ordenado','Êx 40:16'],['O Testemunho na arca','Êx 40:20'],['Assim Moisés acabou a obra','Êx 40:33'],['A glória enche o tabernáculo','Êx 40:34'],['A nuvem guia as jornadas','Êx 40:36-38']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E o Verbo se fez carne e habitou entre nós, e vimos a sua glória.','Jo 1:14'],['Ou não sabeis que o nosso corpo é o templo do Espírito Santo, que habita em vós?','1Co 6:19'],['Eis aqui o tabernáculo de Deus com os homens, pois com eles habitará.','Ap 21:3']]},
 promessa:{t:'Deus habita com o seu povo e o guia em todas as jornadas', ref:'Êx 40:34-38; Ap 21:3'},
 versiculo:{v:'A nuvem cobriu a tenda da congregação, e a glória do Senhor encheu o tabernáculo', ref:'Êx 40:34'},
 conversa:['Quando o tabernáculo foi levantado? (Êx 40:2,17)','O que aconteceu quando Moisés acabou a obra? (Êx 40:34)','Como a nuvem guiava o povo? (Êx 40:36-38)'],
 read:'Leiam Êxodo 40:34-38 e João 1:14. Perguntem: onde a glória de Deus habita hoje?',
 estudo:{
  leitura:'Êxodo 40; 1 Reis 8:10-11; João 1:14; 1 Coríntios 3:16; 6:19-20; Apocalipse 21:1-4',
  interpretar:[
   {q:'Qual é o grande final do livro de Êxodo?',
    ops:['Deus vem habitar no meio do seu povo','Israel entra enfim na terra de Canaã','Moisés morre e Josué toma o seu lugar'],
    com:'A glória do Senhor encheu o tabernáculo (Êx 40:34). O livro começa com Israel escravo e termina com Deus morando entre eles. O alvo da salvação é a presença de Deus.', refs:'Êx 1:11-14; 29:45-46; 40:34-38'},
   {q:'Por que Moisés não podia entrar na tenda?',
    com:'Porque a nuvem e a glória a enchiam (Êx 40:35). A presença de Deus era tão santa e tão forte que nem Moisés podia entrar. Seria preciso um sacerdote e um sacrifício, como Levítico explicará logo depois (Lv 1:1; 16).', refs:'Êx 40:35; Lv 1:1; 16:2; Hb 10:19-22'},
   {q:'O que a nuvem sobre o tabernáculo fazia nas jornadas?',
    ops:['Mostrava quando o povo devia caminhar e quando devia parar','Fazia chover todas as tardes para dar água ao povo','Escondia o povo dos inimigos que vinham do Egito'],
    com:'Quando a nuvem se levantava, caminhavam; se não se levantava, não caminhavam (Êx 40:36-37). Deus guiava cada passo. Hoje o Espírito guia os filhos de Deus (Rm 8:14).', refs:'Êx 40:36-38; Nm 9:15-23; Rm 8:14'}
  ],
  comparar:{t:'a glória que habita', passagens:[
    {ref:'Êx 40:34', t:'A glória do Senhor encheu o tabernáculo.'},
    {ref:'Jo 1:14', t:'O Verbo se fez carne e habitou entre nós, e vimos a sua glória.'},
    {ref:'Ap 21:3', t:'Eis aqui o tabernáculo de Deus com os homens.'}],
   q:'O que essas passagens mostram?',
   com:'A glória encheu a tenda no deserto, se fez carne em Jesus, e um dia encherá a nova criação. Êxodo aponta para o fim de toda a história: Deus com o seu povo para sempre.'},
  cristo:'Êxodo termina com a glória de Deus enchendo o tabernáculo. João abre o seu evangelho dizendo: o Verbo se fez carne e habitou (armou tenda) entre nós, e vimos a sua glória (Jo 1:14). Jesus é o verdadeiro tabernáculo, onde Deus mora com os homens. Pelo seu Espírito, a igreja é agora o templo de Deus (1Co 3:16), e no fim ouviremos: eis aqui o tabernáculo de Deus com os homens (Ap 21:3).',
  aplicar:['Do Egito à glória: que "escravidão" Deus já tirou da sua vida, e como ele tem habitado com você?','Você tem seguido a "nuvem", a direção de Deus, ou tem caminhado na sua própria hora?']
 }});

})();
