/* Provérbios por blocos, lote 1: Pv 1 – 15. */
window.CAPS = window.CAPS || [];
(function(){
const SALOMAO = {era:'salomao', eraName:'Salomão: sabedoria e templo'};
const PAI = {id:'pai', nm:'O pai', k:'old', r:'laB'}, FILHO = {id:'filho', nm:'O filho', r:'laC'}, SAB = {id:'sabedoria', nm:'A Sabedoria', k:'woman', r:'laE'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:110},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:170},{id:'povo',nm:'Israelita',r:'laA',x:230},{id:'povo',nm:'Israelita',k:'old',r:'laD',x:290}];

/* ===================== Pv 1 ===================== */
CAPS.push({...SALOMAO, id:'pv-01', title:'Provérbios 1: o temor do Senhor é o princípio da ciência', ref:'Pv 1',
 scenes:[
  {place:'Para conhecer a sabedoria', ref:'Pv 1:1-7', bg:'palacio', cue:'alianca', flags:{gente:[{id:'salomao',nm:'Salomão',r:'laB',x:200}]},
   hot:[{n:'proposito',x:300,y:240,label:'Para que serve o livro'}], beats:[
    {nar:'Provérbios de Salomão, filho de Davi, o rei de Israel. Para se conhecer a sabedoria e a instrução; para se entenderem as palavras da prudência.', ref:'Pv 1:1-2'},
    {who:'Salomão', t:'O temor do Senhor é o princípio da ciência; os loucos desprezam a sabedoria e a instrução.', ref:'Pv 1:7'},
    {game:'lacuna', w:'princípio', ops:['fim','peso']},
    {game:'texto', q:'Onde começa a verdadeira sabedoria, segundo Provérbios 1:7?', ops:['No temor do Senhor','Nos livros','Na idade'], ref:'Pv 1:7', tip:'O lema do livro inteiro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Filho meu, não consintas', ref:'Pv 1:8-19', bg:'estrada', cue:'luto', flags:{gente:[{...PAI, x:140},{...FILHO, x:200},{id:'tentador',nm:'Mau companheiro',r:'laD',x:270}]},
   hot:[{n:'companhia',x:300,y:240,label:'A turma que chama para o mal'}], beats:[
    {who:'O pai', t:'Filho meu, ouve a instrução de teu pai e não deixes a doutrina de tua mãe. Filho meu, se os pecadores, com blandícias, te quiserem tentar, não consintas.', ref:'Pv 1:8,10'},
    {game:'lacuna', w:'consintas', ops:['cantes','durmas']},
    {nar:'Eles dizem: vem conosco, armemos ciladas, acharemos toda sorte de riquezas. Mas armam ciladas contra o próprio sangue.', ref:'Pv 1:11-13,18'},
    {game:'texto', q:'O que o pai aconselha quando os pecadores chamam?', ops:['Não consentir, não ir com eles','Ir só uma vez','Fingir que vai'], ref:'Pv 1:10,15', tip:'Desvia o pé das veredas deles.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A Sabedoria clama nas ruas', ref:'Pv 1:20-33', bg:'portas', cue:'alianca', flags:{aberto:true, gente:[{...SAB, x:200},...POVO.slice(0,2)]},
   hot:[{n:'clama',x:300,y:240,label:'Uma voz na praça'}], beats:[
    {who:'A Sabedoria', t:'Até quando, ó néscios, amareis a necedade? Mas o que me der ouvidos habitará seguramente e estará descansado do temor do mal.', ref:'Pv 1:22,33'},
    {game:'lacuna', w:'ouvidos', ops:['ouro','costas']},
    {nar:'A suprema Sabedoria altissonantemente clama de fora; pelas ruas levanta a sua voz.', ref:'Pv 1:20'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Provérbios de Salomão','O temor do Senhor é o princípio','Ouve a instrução de teu pai','Se os pecadores te tentarem, não consintas','A Sabedoria clama pelas ruas','O que me der ouvidos habitará seguro'], ref:'Pv 1', done:'Provérbios abre com um lema e duas vozes: a dos maus companheiros e a da Sabedoria. Cada um escolhe qual ouvir.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O temor do Senhor é o princípio da ciência', ref:'Pv 1:7'}
  ]}
 ],
 notes:{
  proposito:{tipo:'hist', t:'Para que serve o livro', p:['Provérbios reúne ditos de Salomão, que falou três mil provérbios (1Rs 4:32), e também de outros sábios (Pv 22:17; 30:1; 31:1). Os versos iniciais dizem o objetivo: dar sabedoria, disciplina, justiça e prudência aos simples e aos jovens (Pv 1:2-5).','O lema é o verso 7: o temor do Senhor é o princípio do conhecimento. Temor não é pavor, mas reverência e confiança que colocam Deus em primeiro lugar.'], src:'1Rs 4:29-34; Pv 1:1-7; 9:10; Jó 28:28; Sl 111:10.'},
  companhia:{tipo:'teo', t:'A turma que chama para o mal', p:['O livro é escrito como conselhos de um pai ao filho, junto com a mãe (Pv 1:8-9). O primeiro conselho é sobre companhias: a turma que promete dinheiro fácil pela violência (Pv 1:10-14).','O pai mostra o fim: eles armam ciladas contra a própria vida (Pv 1:18-19). O que parece ganho vira perda.'], src:'Pv 1:8-19; 13:20; Sl 1:1; 1Co 15:33.'},
  clama:{tipo:'teo', t:'Uma voz na praça', p:['A Sabedoria é apresentada como uma mulher que grita nas ruas, praças e portas da cidade, onde todos passam (Pv 1:20-21). Ela não se esconde: chama todos.','Quem a despreza colhe o fruto das próprias escolhas; quem a ouve vive seguro (Pv 1:29-33). Jesus também chamou em voz alta: se alguém tem sede, venha a mim (Jo 7:37).'], src:'Pv 1:20-33; 8:1-4; Mt 11:28-30; Jo 7:37.'}
 },
 endTitle:'O princípio', endText:'Provérbios são ditos de Salomão, filho de Davi, para dar sabedoria e entendimento aos jovens e aos simples. O lema do livro é: o temor do Senhor é o princípio do conhecimento; os tolos desprezam a sabedoria. Um pai aconselha: meu filho, ouve o ensino do teu pai e não abandones a instrução da tua mãe. Se os pecadores quiserem te seduzir, não vá com eles: eles prometem riquezas fáceis, mas preparam armadilhas para a própria vida. E a Sabedoria grita nas ruas e nas praças: até quando vocês vão amar a tolice? Quem me ouvir viverá em segurança.',
 events:[['Provérbios de Salomão','Pv 1:1'],['O temor do Senhor','Pv 1:7'],['Ouve a instrução de teu pai','Pv 1:8'],['Não consintas','Pv 1:10'],['A Sabedoria clama','Pv 1:20'],['Habitará seguramente','Pv 1:33']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não vos enganeis: as más conversações corrompem os bons costumes.','1Co 15:33'],['Cristo, poder de Deus e sabedoria de Deus.','1Co 1:24'],['Vinde a mim, todos os que estais cansados e oprimidos.','Mt 11:28']]},
 promessa:{t:'Quem ouve a Sabedoria habita em segurança', ref:'Pv 1:33'},
 versiculo:{v:'O temor do Senhor é o princípio da ciência', ref:'Pv 1:7'},
 conversa:['Onde começa a sabedoria? (Pv 1:7)','O que o filho deve fazer quando os pecadores o chamam? (Pv 1:10)','Onde a Sabedoria clama? (Pv 1:20)'],
 read:'Leiam Provérbios 1:7-19 e 1 Coríntios 15:33. Perguntem: as minhas companhias me aproximam ou me afastam de Deus?',
 estudo:{
  leitura:'1 Reis 4:29-34; Provérbios 1; Salmo 1; 1 Coríntios 1:18-31; 15:33; Tiago 1:5',
  interpretar:[
   {q:'O que é "o temor do Senhor"?',
    ops:['Reverência e confiança que põem Deus em primeiro lugar','Medo de um Deus que castiga sem motivo algum','Conhecimento de todas as leis e de todos os ritos'],
    com:'O temor do Senhor é o princípio da ciência (Pv 1:7).', refs:'Pv 1:7; 9:10'},
   {q:'Por que o primeiro conselho do pai é sobre companhias?',
    com:'Porque a turma errada promete ganho fácil e leva o jovem para a violência e a ruína (Pv 1:10-19).', refs:'Pv 1:10-19'},
   {q:'O que acontece com quem ouve a Sabedoria?',
    ops:['Habita em segurança, sem temor do mal','Fica rico e nunca mais adoece na vida','Passa a governar os que não a ouviram'],
    com:'Mas o que me der ouvidos habitará seguramente (Pv 1:33).', refs:'Pv 1:20-33'}
  ],
  comparar:{t:'o princípio da sabedoria', passagens:[
    {ref:'Jó 28:28', t:'O temor do Senhor é a sabedoria.'},
    {ref:'Pv 1:7', t:'O temor do Senhor é o princípio da ciência.'},
    {ref:'Cl 2:3', t:'Em quem estão escondidos todos os tesouros da sabedoria e da ciência.'}],
   q:'O que essas passagens mostram?',
   com:'A sabedoria começa em Deus e está toda guardada em Cristo.'},
  cristo:'Em Provérbios, a Sabedoria clama nas ruas e chama os simples. Jesus fez isso: andou pelas cidades chamando todos para virem a ele (Mt 11:28). O Novo Testamento diz que Cristo é a sabedoria de Deus (1Co 1:24,30). Quem o ouve vive seguro, porque constrói sobre a rocha (Mt 7:24).',
  aplicar:['Pense em uma companhia que tem puxado você para o mal e tome uma decisão.','Leia um capítulo de Provérbios por dia este mês (são 31).']
 }});

/* ===================== Pv 2–3 ===================== */
CAPS.push({...SALOMAO, id:'pv-02', title:'Provérbios 2–3: confia no Senhor de todo o teu coração', ref:'Pv 2–3',
 scenes:[
  {place:'Como tesouros escondidos', ref:'Pv 2', bg:'caverna', cue:'sonho', flags:{gente:[{...FILHO, x:200}]},
   hot:[{n:'tesouro',x:300,y:240,label:'Cavar a sabedoria'}], beats:[
    {who:'O pai', t:'Se como a prata a buscares e como a tesouros escondidos a procurares, então, entenderás o temor do Senhor e acharás o conhecimento de Deus.', ref:'Pv 2:4-5'},
    {game:'lacuna', w:'tesouros', ops:['animais','inimigos']},
    {nar:'Porque o Senhor dá a sabedoria, e da sua boca vem o conhecimento e o entendimento.', ref:'Pv 2:6'},
    {game:'texto', q:'Como se deve buscar a sabedoria?', ops:['Como quem procura prata e tesouros escondidos','Sem esforço','Só quando der vontade'], ref:'Pv 2:4', tip:'E quem dá é o Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'De todo o teu coração', ref:'Pv 3:1-12', bg:'estrada', cue:'alianca', flags:{gente:[{...PAI, x:150},{...FILHO, x:220}]},
   hot:[{n:'confia',x:300,y:240,label:'Endireitar as veredas'}], beats:[
    {who:'O pai', t:'Confia no Senhor de todo o teu coração e não te estribes no teu próprio entendimento. Reconhece-o em todos os teus caminhos, e ele endireitará as tuas veredas.', ref:'Pv 3:5-6'},
    {game:'lacuna', w:'coração', ops:['bolso','exército']},
    {who:'O pai', t:'Honra ao Senhor com a tua fazenda e com as primícias de toda a tua renda.', ref:'Pv 3:9'},
    {game:'texto', q:'Em que o filho não deve se apoiar?', ops:['No próprio entendimento','Em Deus','No conselho do pai'], ref:'Pv 3:5', tip:'Confiança de coração inteiro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor repreende a quem ama', ref:'Pv 3:11-35', bg:'tendas', cue:'alianca', flags:{gente:[{...PAI, x:150},{...FILHO, x:220}]},
   hot:[{n:'correcao',x:300,y:240,label:'Como o pai ao filho'}], beats:[
    {who:'O pai', t:'Filho meu, não rejeites a correção do Senhor, nem te enojes da sua repreensão. Porque o Senhor repreende aquele a quem ama, assim como o pai, ao filho a quem quer bem.', ref:'Pv 3:11-12'},
    {game:'lacuna', w:'correção', ops:['comida','festa']},
    {nar:'Bem-aventurado o homem que acha sabedoria. É árvore de vida para os que dela pegam.', ref:'Pv 3:13,18'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Busca a sabedoria como tesouro','O Senhor dá a sabedoria','Confia no Senhor de todo o coração','Reconhece-o em todos os caminhos','Honra ao Senhor com as primícias','Não rejeites a correção do Senhor'], ref:'Pv 2–3', done:'A sabedoria se busca como tesouro, mas é presente de Deus. Quem confia nele de todo o coração e aceita a sua correção encontra a árvore da vida.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Confia no Senhor de todo o teu coração e não te estribes no teu próprio entendimento', ref:'Pv 3:5'}
  ]}
 ],
 notes:{
  tesouro:{tipo:'teo', t:'Cavar a sabedoria', p:['O pai usa a imagem de um minerador: ouvir, guardar, clamar, procurar como prata, buscar como tesouro escondido (Pv 2:1-4). Sabedoria exige esforço.','Mas o resultado vem de Deus: o Senhor dá a sabedoria (Pv 2:6). Ela protege do caminho dos maus e da mulher estranha (Pv 2:12-19). Jesus contou a parábola do tesouro escondido no campo (Mt 13:44).'], src:'Jó 28:1-11; Pv 2; Mt 13:44; Tg 1:5.'},
  confia:{tipo:'teo', t:'Endireitar as veredas', p:['Provérbios 3:5-6 é um dos textos mais conhecidos da Bíblia. Confiar "de todo o coração" é não dividir a confiança; "não se estribar no próprio entendimento" é não fazer da própria opinião a última palavra.','"Reconhecer" a Deus em todos os caminhos é incluí-lo em cada decisão, e ele endireita o caminho (Pv 3:6). Honrá-lo com as primícias é dar a ele o primeiro, não o que sobra (Pv 3:9-10).'], src:'Pv 3:1-10; Jr 17:7-8; Ml 3:10; Mt 6:33.'},
  correcao:{tipo:'teo', t:'Como o pai ao filho', p:['A correção de Deus é prova de amor, como a de um pai que quer bem ao filho (Pv 3:11-12). Hebreus 12:5-11 cita este texto para encorajar os cristãos em meio à disciplina.','A sabedoria é árvore de vida (Pv 3:18), uma ligação com o jardim do Éden (Gn 2:9). Deus fundou a terra com sabedoria (Pv 3:19).'], src:'Gn 2:9; Pv 3:11-35; Hb 12:5-11; Ap 2:7; 22:2.'}
 },
 endTitle:'De todo o coração', endText:'O pai ensina: se você procurar a sabedoria como quem procura prata e tesouros escondidos, vai entender o temor do Senhor e conhecer a Deus, porque o Senhor é quem dá a sabedoria. Confie no Senhor de todo o seu coração e não se apoie no seu próprio entendimento; reconheça-o em todos os seus caminhos, e ele endireitará as suas veredas. Honre o Senhor com os seus bens e com os primeiros frutos de tudo o que você ganhar. Filho, não despreze a correção do Senhor, porque ele corrige quem ama, como um pai corrige o filho de quem gosta. Feliz quem encontra a sabedoria: ela é árvore de vida.',
 events:[['Como tesouros escondidos','Pv 2:4'],['O Senhor dá a sabedoria','Pv 2:6'],['Confia de todo o coração','Pv 3:5'],['Ele endireitará as veredas','Pv 3:6'],['As primícias','Pv 3:9'],['A correção de quem ama','Pv 3:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O Reino dos céus é semelhante a um tesouro escondido num campo.','Mt 13:44'],['O Senhor corrige o que ama e açoita a qualquer que recebe por filho.','Hb 12:6'],['Buscai primeiro o Reino de Deus.','Mt 6:33']]},
 promessa:{t:'Quem reconhece o Senhor em todos os caminhos tem as veredas endireitadas', ref:'Pv 3:6'},
 versiculo:{v:'Confia no Senhor de todo o teu coração e não te estribes no teu próprio entendimento', ref:'Pv 3:5'},
 conversa:['Como devemos buscar a sabedoria? (Pv 2:4)','Em que não devemos nos apoiar? (Pv 3:5)','Por que Deus corrige? (Pv 3:12)'],
 read:'Leiam Provérbios 3:1-12 e Hebreus 12:5-11. Perguntem: em que área eu tenho confiado mais em mim do que em Deus?',
 estudo:{
  leitura:'Provérbios 2–3; Jeremias 17:5-8; Mateus 6:33; 13:44-46; Hebreus 12:5-11; Tiago 1:5',
  interpretar:[
   {q:'Quem dá a sabedoria, segundo Provérbios 2?',
    ops:['O Senhor','O rei','A experiência apenas'],
    com:'Porque o Senhor dá a sabedoria (Pv 2:6).', refs:'Pv 2:1-6'},
   {q:'O que significa confiar "de todo o coração"?',
    com:'Não dividir a confiança entre Deus e o próprio entendimento, e incluí-lo em todas as decisões (Pv 3:5-6).', refs:'Pv 3:5-6'},
   {q:'Como o filho deve ver a correção de Deus?',
    ops:['Como prova de amor de um pai','Como sinal de rejeição','Como castigo sem motivo'],
    com:'Porque o Senhor repreende aquele a quem ama, assim como o pai, ao filho (Pv 3:12).', refs:'Pv 3:11-12; Hb 12:5-11'}
  ],
  comparar:{t:'confiar em Deus', passagens:[
    {ref:'Pv 3:5', t:'Confia no Senhor de todo o teu coração.'},
    {ref:'Jr 17:7', t:'Bendito o varão que confia no Senhor.'},
    {ref:'Mt 6:33', t:'Buscai primeiro o Reino de Deus, e a sua justiça.'}],
   q:'O que essas passagens mostram?',
   com:'A Bíblia toda chama a pôr Deus em primeiro lugar, e promete o seu cuidado.'},
  cristo:'Provérbios diz que a sabedoria é um tesouro escondido e árvore de vida. Jesus é esse tesouro: nele estão escondidos todos os tesouros da sabedoria (Cl 2:3); quem o encontra vende tudo para tê-lo (Mt 13:44). Ele mesmo confiou no Pai de todo o coração, até a cruz, e por ele temos de novo acesso à árvore da vida (Ap 22:14).',
  aplicar:['Decore Provérbios 3:5-6 esta semana.','Separe para Deus a "primícia" de algo que você recebeu (tempo, dinheiro, talento).']
 }});

/* ===================== Pv 4–5 ===================== */
CAPS.push({...SALOMAO, id:'pv-03', title:'Provérbios 4–5: sobre tudo o que se deve guardar, guarda o teu coração', ref:'Pv 4–5',
 scenes:[
  {place:'Como a luz da aurora', ref:'Pv 4:1-19', bg:'estrada', cue:'alianca', flags:{gente:[{...PAI, x:150},{...FILHO, x:220}]},
   hot:[{n:'aurora',x:300,y:240,label:'Três gerações'}], beats:[
    {who:'O pai', t:'Mas a vereda dos justos é como a luz da aurora, que vai brilhando mais e mais até ser dia perfeito. O caminho dos ímpios é como a escuridão.', ref:'Pv 4:18-19'},
    {game:'lacuna', w:'aurora', ops:['tempestade','noite']},
    {nar:'O pai conta que também foi filho: o seu pai o ensinava e dizia: retenha o teu coração as minhas palavras; guarda os meus mandamentos e vive.', ref:'Pv 4:3-4'},
    {game:'texto', q:'Com o que se parece o caminho dos justos?', ops:['Com a luz da aurora que vai crescendo','Com a escuridão','Com um muro'], ref:'Pv 4:18', tip:'Cada vez mais claro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Guarda o teu coração', ref:'Pv 4:20-27', bg:'portas', cue:'alianca', flags:{gente:[{...FILHO, x:200}]},
   hot:[{n:'coracao2',x:300,y:240,label:'Boca, olhos e pés'}], beats:[
    {who:'O pai', t:'Sobre tudo o que se deve guardar, guarda o teu coração, porque dele procedem as saídas da vida.', ref:'Pv 4:23'},
    {game:'lacuna', w:'coração', ops:['tesouro','portão']},
    {nar:'Desvia de ti a malícia da boca. Os teus olhos olhem direitos. Pondera a vereda de teus pés, e todos os teus caminhos sejam bem ordenados.', ref:'Pv 4:24-26'},
    {game:'texto', q:'Por que guardar o coração acima de tudo?', ops:['Porque dele procedem as saídas da vida','Porque é frágil','Porque é pequeno'], ref:'Pv 4:23', tip:'É a fonte de tudo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A mulher da tua mocidade', ref:'Pv 5', bg:'jordao', cue:'alianca', flags:{gente:[{id:'esposo',nm:'Esposo',r:'laC',x:170},{id:'esposa',nm:'Esposa',k:'woman',r:'laE',x:230}]},
   hot:[{n:'fidelidade',x:300,y:240,label:'Bebe da tua cisterna'}], beats:[
    {nar:'O pai avisa: os lábios da mulher estranha destilam favos de mel, mas o seu fim é amargoso como o absinto. Alonga dela o teu caminho.', ref:'Pv 5:3-4,8'},
    {who:'O pai', t:'Bebe a água da tua cisterna. Seja bendito o teu manancial, e alegra-te com a mulher da tua mocidade.', ref:'Pv 5:15,18'},
    {game:'lacuna', w:'mocidade', ops:['vizinhança','juventude']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Ouvi, filhos, a instrução do pai','A vereda dos justos é como a aurora','Guarda o teu coração','Os teus olhos olhem direitos','Alonga o teu caminho da estranha','Alegra-te com a mulher da tua mocidade'], ref:'Pv 4–5', done:'O pai ensina a guardar o coração, a boca, os olhos e os pés, e a ser fiel no amor. O caminho do justo vai clareando como o dia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Sobre tudo o que se deve guardar, guarda o teu coração, porque dele procedem as saídas da vida', ref:'Pv 4:23'}
  ]}
 ],
 notes:{
  aurora:{tipo:'teo', t:'Três gerações', p:['O pai conta que aprendeu do próprio pai, que era Davi (Pv 4:3-4). A sabedoria passa de avô para pai e para filho.','O caminho do justo é como a aurora: começa fraco e vai brilhando mais e mais até o meio-dia (Pv 4:18). O dos ímpios é escuro, e eles nem sabem em que tropeçam (Pv 4:19).'], src:'1Cr 28:9; Pv 4:1-19; 2Tm 1:5.'},
  coracao2:{tipo:'teo', t:'Boca, olhos e pés', p:['Na Bíblia, o coração é o centro da pessoa: pensamentos, desejos e decisões. Dele saem as "saídas da vida", como fontes de um rio (Pv 4:23). Jesus disse que do coração procedem os maus pensamentos (Mt 15:19).','Guardar o coração inclui cuidar da boca (o que falo), dos olhos (o que vejo) e dos pés (para onde vou) (Pv 4:24-27).'], src:'Pv 4:20-27; Mt 12:34; 15:18-19; Fp 4:7-8.'},
  fidelidade:{tipo:'teo', t:'Bebe da tua cisterna', p:['O capítulo 5 avisa contra o adultério: parece doce como mel, mas termina amargo, com perda de honra, de bens e de vida (Pv 5:3-14).','O remédio é a alegria no próprio casamento: beber da própria cisterna, alegrar-se com a mulher da mocidade (Pv 5:15-19). E lembra: os caminhos do homem estão diante dos olhos do Senhor (Pv 5:21).'], src:'Êx 20:14; Pv 5; Mt 5:27-28; Hb 13:4.'}
 },
 endTitle:'Guarda o teu coração', endText:'O pai conta que também aprendeu com o seu pai e repete: o caminho dos justos é como a luz da aurora, que brilha cada vez mais até ser dia pleno; o caminho dos maus é escuro. Acima de tudo, guarde o seu coração, porque dele brotam as fontes da vida. Afaste da sua boca a mentira, olhe para frente e pense bem nos seus passos. Ele avisa também contra a mulher que leva ao adultério: as suas palavras parecem doces como mel, mas o fim é amargo. Seja fiel: alegre-se com a esposa da sua juventude. Os caminhos de cada um estão diante dos olhos do Senhor.',
 events:[['Ouvi a instrução do pai','Pv 4:1'],['O pai que também foi filho','Pv 4:3'],['Como a luz da aurora','Pv 4:18'],['Guarda o teu coração','Pv 4:23'],['Os olhos olhem direitos','Pv 4:25'],['A mulher da tua mocidade','Pv 5:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Do coração procedem os maus pensamentos.','Mt 15:19'],['A paz de Deus... guardará o vosso coração.','Fp 4:7'],['Venerado seja entre todos o matrimônio.','Hb 13:4']]},
 promessa:{t:'O caminho do justo brilha cada vez mais', ref:'Pv 4:18'},
 versiculo:{v:'Sobre tudo o que se deve guardar, guarda o teu coração, porque dele procedem as saídas da vida', ref:'Pv 4:23'},
 conversa:['Com o que se parece o caminho dos justos? (Pv 4:18)','Por que guardar o coração? (Pv 4:23)','Com quem o marido deve se alegrar? (Pv 5:18)'],
 read:'Leiam Provérbios 4:20-27 e Filipenses 4:6-8. Perguntem: o que tenho deixado entrar no meu coração pelos olhos e ouvidos?',
 estudo:{
  leitura:'Provérbios 4–5; Mateus 5:27-30; 15:18-20; Filipenses 4:6-8; Hebreus 13:4',
  interpretar:[
   {q:'De quem o pai aprendeu a sabedoria?',
    ops:['Do seu próprio pai','De um rei sábio do Egito','Dos sacerdotes do templo'],
    com:'Eu era filho de meu pai... e ele me ensinava (Pv 4:3-4).', refs:'Pv 4:1-4'},
   {q:'Por que o coração deve ser guardado acima de tudo?',
    com:'Porque dele brotam as saídas da vida: palavras, ações e caminhos (Pv 4:23; Mt 15:19).', refs:'Pv 4:23-27'},
   {q:'Qual é o remédio contra o adultério em Provérbios 5?',
    ops:['Alegrar-se e ser fiel no próprio casamento','Mudar de cidade e viver sozinho para sempre','Esconder da esposa os maus pensamentos'],
    com:'Bebe a água da tua cisterna... e alegra-te com a mulher da tua mocidade (Pv 5:15,18).', refs:'Pv 5:15-21'}
  ],
  comparar:{t:'o coração', passagens:[
    {ref:'Pv 4:23', t:'Guarda o teu coração, porque dele procedem as saídas da vida.'},
    {ref:'Mt 12:34', t:'Do que há em abundância no coração, disso fala a boca.'},
    {ref:'Fp 4:7', t:'A paz de Deus... guardará o vosso coração.'}],
   q:'O que essas passagens mostram?',
   com:'Nós guardamos o coração, e Deus mesmo o guarda com a sua paz em Cristo.'},
  cristo:'Provérbios manda guardar o coração, porque dele saem as fontes da vida. Jesus ensinou o mesmo: do coração saem os maus pensamentos (Mt 15:19). Mas ele faz mais que ensinar: dá um coração novo (Ez 36:26) e a paz de Deus que guarda o coração em Cristo Jesus (Fp 4:7). Ele é também o Noivo fiel da sua igreja (Ef 5:25).',
  aplicar:['Escolha uma coisa que você vai parar de ver ou ouvir para guardar o coração.','Ore pelos casamentos da sua família e da sua igreja.']
 }});

/* ===================== Pv 6–7 ===================== */
CAPS.push({...SALOMAO, id:'pv-04', title:'Provérbios 6–7: vai ter com a formiga; a mulher estranha', ref:'Pv 6–7',
 scenes:[
  {place:'Vai ter com a formiga', ref:'Pv 6:6-11', bg:'campo', cue:'campo', flags:{gente:[{id:'preguicoso',nm:'O preguiçoso',r:'laD',x:200}]},
   hot:[{n:'formiga',x:300,y:240,label:'Sem chefe e sem capataz'}], beats:[
    {who:'O pai', t:'Vai ter com a formiga, ó preguiçoso; olha para os seus caminhos e sê sábio. A qual, não tendo superior, nem oficial, nem dominador, prepara no verão o seu pão.', ref:'Pv 6:6-8'},
    {game:'lacuna', w:'formiga', ops:['águia','raposa']},
    {nar:'Um pouco de sono, um pouco tosquenejando, um pouco cruzando as mãos; assim sobrevirá a tua pobreza como um ladrão.', ref:'Pv 6:10-11'},
    {game:'texto', q:'O que o preguiçoso deve aprender com a formiga?', ops:['A trabalhar e se preparar sem precisar de chefe','A dormir mais','A ser pequeno'], ref:'Pv 6:6-8', tip:'Ela junta no verão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Seis coisas que o Senhor aborrece', ref:'Pv 6:16-19', bg:'portas', cue:'luto', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'sete',x:300,y:240,label:'E a sétima a sua alma abomina'}], beats:[
    {nar:'Estas seis coisas aborrece o Senhor, e a sétima a sua alma abomina: olhos altivos, e língua mentirosa, e mãos que derramam sangue inocente, e coração que maquina pensamentos viciosos, e pés que se apressam a correr para o mal, e testemunha falsa que profere mentiras, e o que semeia contendas entre irmãos.', ref:'Pv 6:16-19'},
    {game:'lacuna', w:'contendas', ops:['flores','sementes']},
    {game:'classificar', prompt:'Está na lista do que o Senhor aborrece?', cats:['Na lista','Fora da lista'], ref:'Pv 6:16-19', done:'A lista começa no olhar orgulhoso e termina em quem divide irmãos: Deus se importa com o coração e com a comunhão.', items:[
      {t:'Olhos altivos', c:'Na lista', ref:'Pv 6:17'},
      {t:'Língua mentirosa', c:'Na lista', ref:'Pv 6:17'},
      {t:'Semear contendas entre irmãos', c:'Na lista', ref:'Pv 6:19'},
      {t:'Trabalhar como a formiga', c:'Fora da lista', ref:'Pv 6:6'},
      {t:'Ouvir a instrução do pai', c:'Fora da lista', ref:'Pv 6:20'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como o boi ao matadouro', ref:'Pv 7', bg:'portas', cue:'luto', flags:{noite:true, gente:[{id:'jovem',nm:'Jovem sem juízo',r:'laC',x:200}]},
   hot:[{n:'janela',x:300,y:240,label:'Visto da janela'}], beats:[
    {who:'O pai', t:'Filho meu, guarda as minhas palavras. Guarda os meus mandamentos e vive; e a minha lei, como a menina dos teus olhos. Dize à sabedoria: tu és minha irmã.', ref:'Pv 7:1-2,4'},
    {game:'lacuna', w:'irmã', ops:['serva','inimiga']},
    {nar:'O pai conta que viu, da janela, um jovem sem juízo passando de noite perto da casa da mulher adúltera. Ela o seduziu com palavras doces, e ele a seguiu como o boi que vai ao matadouro.', ref:'Pv 7:6-10,21-22'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Vai ter com a formiga','Um pouco de sono, e vem a pobreza','Seis coisas que o Senhor aborrece','Guarda os meus mandamentos e vive','O jovem passa de noite perto da casa','Segue-a como o boi ao matadouro'], ref:'Pv 6–7', done:'Preguiça, orgulho, mentira, divisão e impureza parecem pequenos no começo, mas levam à ruína. A Palavra guardada protege.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Vai ter com a formiga, ó preguiçoso; olha para os seus caminhos e sê sábio', ref:'Pv 6:6'}
  ]}
 ],
 notes:{
  formiga:{tipo:'hist', t:'Sem chefe e sem capataz', p:['As formigas da Palestina guardam sementes no verão para o inverno. Sem ninguém mandar, trabalham na hora certa (Pv 6:6-8).','O preguiçoso adia: só mais um pouco de sono. A pobreza chega de repente, como um ladrão (Pv 6:9-11). Paulo também ensinou: quem não quer trabalhar, não coma (2Ts 3:10).'], src:'Pv 6:6-11; 24:30-34; 30:25; 2Ts 3:10-12.'},
  sete:{tipo:'teo', t:'E a sétima a sua alma abomina', p:['A forma "seis... e a sétima" é um jeito hebraico de dar ênfase ao último item (Pv 6:16). A lista passa pelo corpo: olhos, língua, mãos, coração, pés, e termina com a testemunha falsa e quem semeia discórdia (Pv 6:17-19).','O orgulho abre a lista; a divisão entre irmãos a fecha. Deus odeia o que destrói o próximo e a comunhão.'], src:'Pv 6:16-19; Jo 17:21; Ef 4:1-3; Tg 3:5-10.'},
  janela:{tipo:'teo', t:'Visto da janela', p:['O capítulo 7 é uma história contada pelo pai: um jovem "falto de juízo" passeia de noite onde não devia, e a mulher adúltera o convence com palavras e promessas (Pv 7:6-21).','Ele a segue "como o boi ao matadouro" (Pv 7:22). A proteção é guardar a Palavra como a menina dos olhos e chamar a Sabedoria de irmã (Pv 7:1-5).'], src:'Pv 7; Sl 119:9-11; 1Co 6:18; 2Tm 2:22.'}
 },
 endTitle:'Pequenas escolhas', endText:'O pai diz ao preguiçoso: vá observar a formiga e aprenda com ela; mesmo sem chefe, ela junta comida no verão. Um pouco de sono, um pouco de descanso, e a pobreza chega como um ladrão. Ele lista seis, sim, sete coisas que o Senhor odeia: olhos orgulhosos, língua mentirosa, mãos que matam inocentes, coração que planeja o mal, pés que correm para o mal, testemunha falsa e quem espalha brigas entre irmãos. E conta o que viu da janela: um jovem sem juízo andando de noite perto da casa de uma mulher adúltera; ela o seduziu, e ele foi atrás dela como o boi que vai para o matadouro. Guarde os meus mandamentos e viva.',
 events:[['Vai ter com a formiga','Pv 6:6'],['Um pouco de sono','Pv 6:10'],['Seis coisas que o Senhor aborrece','Pv 6:16'],['Guarda os meus mandamentos e vive','Pv 7:2'],['Visto da janela','Pv 7:6'],['Como o boi ao matadouro','Pv 7:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Se alguém não quiser trabalhar, não coma também.','2Ts 3:10'],['Fugi da prostituição.','1Co 6:18'],['Procurando guardar a unidade do Espírito pelo vínculo da paz.','Ef 4:3']]},
 promessa:{t:'Quem guarda os mandamentos vive', ref:'Pv 7:2'},
 versiculo:{v:'Vai ter com a formiga, ó preguiçoso; olha para os seus caminhos e sê sábio', ref:'Pv 6:6'},
 conversa:['O que a formiga ensina? (Pv 6:6-8)','Qual é a sétima coisa que o Senhor abomina? (Pv 6:19)','O que o pai viu da janela? (Pv 7:6-7)'],
 read:'Leiam Provérbios 6:6-11,16-19 e Efésios 4:1-3. Perguntem: em que "pequenas escolhas" eu preciso de sabedoria?',
 estudo:{
  leitura:'Provérbios 6–7; 24:30-34; 1 Coríntios 6:18-20; Efésios 4:1-3,25-32; 2 Tessalonicenses 3:6-13; 2 Timóteo 2:22',
  interpretar:[
   {q:'Por que a formiga é exemplo?',
    ops:['Trabalha e se prepara sem ninguém mandar','É forte e carrega sozinha todo o peso','Vive muito e nunca adoece no inverno'],
    com:'Não tendo superior... prepara no verão o seu pão (Pv 6:7-8).', refs:'Pv 6:6-11'},
   {q:'O que a lista de Provérbios 6:16-19 mostra?',
    com:'Que Deus odeia o orgulho, a mentira, a violência e a divisão entre irmãos, pecados do corpo e do coração (Pv 6:16-19).', refs:'Pv 6:16-19'},
   {q:'Qual foi o erro do jovem de Provérbios 7?',
    ops:['Andar onde não devia e ouvir palavras sedutoras','Sair de casa sem levar dinheiro nem amigos','Não acreditar na mulher que o chamou'],
    com:'Passava pela rua junto à sua esquina e seguia o caminho da sua casa (Pv 7:8).', refs:'Pv 7:6-23'}
  ],
  comparar:{t:'fugir do mal', passagens:[
    {ref:'Pv 7:25', t:'Não se desvie para os seus caminhos o teu coração.'},
    {ref:'1Co 6:18', t:'Fugi da prostituição.'},
    {ref:'2Tm 2:22', t:'Foge também dos desejos da mocidade.'}],
   q:'O que essas passagens mostram?',
   com:'Contra certas tentações, a sabedoria não é discutir, mas fugir.'},
  cristo:'Provérbios mostra pequenas escolhas que levam à ruína. Jesus enfrentou a tentação sem ceder, usando a Palavra guardada no coração (Mt 4:1-11). Ele também trabalhou: meu Pai trabalha até agora, e eu trabalho também (Jo 5:17). E orou pela unidade dos irmãos (Jo 17:21), o contrário de semear contendas.',
  aplicar:['Escolha uma tarefa que você vem adiando e faça hoje, como a formiga.','Se você tem semeado discórdia, procure fazer as pazes esta semana.']
 }});

/* ===================== Pv 8 ===================== */
CAPS.push({...SALOMAO, id:'pv-05', title:'Provérbios 8: a sabedoria que estava com Deus antes da criação', ref:'Pv 8',
 scenes:[
  {place:'Não clama a Sabedoria?', ref:'Pv 8:1-21', bg:'portas', cue:'alianca', flags:{aberto:true, gente:[{...SAB, x:200},...POVO.slice(1,3)]},
   hot:[{n:'clama2',x:300,y:240,label:'Melhor que rubins'}], beats:[
    {nar:'Não clama, porventura, a Sabedoria? E a inteligência não dá a sua voz? Junto às portas, à entrada da cidade, ela clama.', ref:'Pv 8:1,3'},
    {who:'A Sabedoria', t:'Porque melhor é a sabedoria do que os rubins. Eu amo os que me amam, e os que de madrugada me buscam me acharão.', ref:'Pv 8:11,17'},
    {game:'lacuna', w:'rubins', ops:['pedras','penas']},
    {game:'texto', q:'Quem encontra a Sabedoria, segundo Pv 8:17?', ops:['Os que a buscam de madrugada','Os ricos','Os reis apenas'], ref:'Pv 8:17', tip:'Buscar cedo, com prioridade.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Antes dos montes', ref:'Pv 8:22-29', bg:'ceu', cue:'sonho', flags:{gloria:true},
   hot:[{n:'antes',x:300,y:240,label:'Antes da criação'}], beats:[
    {who:'A Sabedoria', t:'O Senhor me possuiu no princípio de seus caminhos, desde então e antes de suas obras. Desde a eternidade fui ungida, desde o princípio, antes do começo da terra.', ref:'Pv 8:22-23'},
    {game:'lacuna', w:'eternidade', ops:['manhã','cidade']},
    {nar:'Quando ele preparava os céus, aí estava eu; quando compassava ao redor a face do abismo, quando punha ao mar o seu termo.', ref:'Pv 8:27,29'},
    {game:'texto', q:'Onde a Sabedoria estava quando Deus criou os céus?', ops:['Com ele, desde antes da criação','Em Jerusalém','Ainda não existia'], ref:'Pv 8:22-30', tip:'Desde a eternidade.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O que me achar achará a vida', ref:'Pv 8:30-36', bg:'campina', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'delicias',x:300,y:240,label:'As delícias com os filhos dos homens'}], beats:[
    {who:'A Sabedoria', t:'Então, eu estava com ele e era seu aluno; e era cada dia as suas delícias, folgando perante ele em todo o tempo; e achando as minhas delícias com os filhos dos homens.', ref:'Pv 8:30-31'},
    {game:'lacuna', w:'delícias', ops:['dores','lutas']},
    {who:'A Sabedoria', t:'Porque o que me achar achará a vida e alcançará favor do Senhor.', ref:'Pv 8:35'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Não clama a Sabedoria?','Melhor é a sabedoria do que os rubins','Os que de madrugada me buscam me acharão','O Senhor me possuiu no princípio','Quando ele preparava os céus, aí estava eu','O que me achar achará a vida'], ref:'Pv 8', done:'A Sabedoria estava com Deus antes da criação, alegrava-se com os homens e dá vida a quem a encontra. O Novo Testamento vê aqui um retrato de Cristo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Porque o que me achar achará a vida e alcançará favor do Senhor', ref:'Pv 8:35'}
  ]}
 ],
 notes:{
  clama2:{tipo:'teo', t:'Melhor que rubins', p:['A Sabedoria fala de novo em público, nas portas e encruzilhadas (Pv 8:1-3). Ela fala só a verdade, e as suas palavras são retas (Pv 8:6-9).','Ela vale mais que prata, ouro e rubis; por ela reinam os reis e os príncipes decretam justiça (Pv 8:10-16). Quem a busca cedo a encontra (Pv 8:17).'], src:'Pv 3:13-15; 8:1-21; Mt 6:33.'},
  antes:{tipo:'teo', t:'Antes da criação', p:['Na segunda parte, a Sabedoria conta que estava com Deus antes dos montes, dos abismos e das fontes, quando ele firmou os céus e pôs limite ao mar (Pv 8:22-29).','É uma linguagem poética que personifica a sabedoria de Deus. Os escritores do Novo Testamento usaram imagens parecidas para falar de Cristo: no princípio era o Verbo, e o Verbo estava com Deus; todas as coisas foram feitas por ele (Jo 1:1-3; Cl 1:15-17).'], src:'Gn 1:1; Pv 8:22-31; Jo 1:1-3; Cl 1:15-17; Hb 1:2-3.'},
  delicias:{tipo:'teo', t:'As delícias com os filhos dos homens', p:['A Sabedoria era a alegria de Deus a cada dia e se alegrava com os seres humanos (Pv 8:30-31). Ela não é fria: ama os homens.','O capítulo termina com um convite e um aviso: quem a acha, acha a vida; quem peca contra ela, faz mal à própria alma (Pv 8:35-36). Jesus disse: eu sou a vida (Jo 14:6).'], src:'Pv 8:30-36; Mt 3:17; Jo 1:4; 14:6; 1Co 1:30.'}
 },
 endTitle:'A Sabedoria que dá vida', endText:'A Sabedoria clama nas portas da cidade: ouçam, porque vou falar coisas excelentes. A sabedoria vale mais que rubis; nada se compara a ela. Eu amo os que me amam, e quem me busca cedo me encontra. Depois ela conta: o Senhor me possuiu no princípio, antes das suas obras; antes de existirem os montes, os abismos e as fontes, eu já estava lá. Quando ele firmou os céus e pôs limites ao mar, eu estava ao lado dele, e era a sua alegria a cada dia, e me alegrava com os seres humanos. Quem me encontra encontra a vida e recebe o favor do Senhor.',
 events:[['A Sabedoria clama','Pv 8:1'],['Melhor que os rubins','Pv 8:11'],['Os que de madrugada me buscam','Pv 8:17'],['Antes de suas obras','Pv 8:22'],['Quando ele preparava os céus','Pv 8:27'],['O que me achar achará a vida','Pv 8:35']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['No princípio, era o Verbo, e o Verbo estava com Deus.','Jo 1:1'],['O qual para nós foi feito por Deus sabedoria, e justiça, e santificação, e redenção.','1Co 1:30'],['Nele, foram criadas todas as coisas.','Cl 1:16']]},
 promessa:{t:'Quem acha a Sabedoria acha a vida', ref:'Pv 8:35'},
 versiculo:{v:'Porque o que me achar achará a vida e alcançará favor do Senhor', ref:'Pv 8:35'},
 conversa:['Onde a Sabedoria clama? (Pv 8:3)','Quem acha a Sabedoria? (Pv 8:17)','Onde ela estava quando Deus criou os céus? (Pv 8:27)'],
 read:'Leiam Provérbios 8:22-36 e João 1:1-4. Perguntem: como Jesus é a sabedoria de Deus para mim?',
 estudo:{
  leitura:'Gênesis 1:1-10; Provérbios 8; João 1:1-18; 1 Coríntios 1:24,30; Colossenses 1:15-20; 2:3; Hebreus 1:1-3',
  interpretar:[
   {q:'Por que a sabedoria é "melhor que rubins"?',
    ops:['Porque dá vida, justiça e o favor de Deus','Porque pode ser trocada por ouro e por terras','Porque é rara e só os reis a encontram'],
    com:'Porque melhor é a sabedoria do que os rubins (Pv 8:11).', refs:'Pv 8:10-21'},
   {q:'O que Provérbios 8:22-31 diz sobre a Sabedoria?',
    com:'Que ela estava com Deus antes da criação, ao seu lado quando ele fez o mundo, e se alegrava com os homens (Pv 8:22-31).', refs:'Pv 8:22-31'},
   {q:'Como o Novo Testamento liga isso a Jesus?',
    ops:['Mostra Cristo como o Verbo eterno, por quem tudo foi criado, e a sabedoria de Deus','Mostra Cristo como o maior aluno de Salomão, que estudou os provérbios desde a infância','Mostra que Jesus só recebeu a sabedoria de Deus no dia em que foi batizado por João'],
    com:'No princípio, era o Verbo... todas as coisas foram feitas por ele (Jo 1:1-3; 1Co 1:24).', refs:'Jo 1:1-3; 1Co 1:24,30; Cl 1:15-17'}
  ],
  comparar:{t:'antes da criação', passagens:[
    {ref:'Pv 8:23', t:'Desde a eternidade fui ungida, desde o princípio.'},
    {ref:'Jo 1:1-2', t:'No princípio, era o Verbo... Ele estava no princípio com Deus.'},
    {ref:'Cl 1:17', t:'Ele é antes de todas as coisas, e todas as coisas subsistem por ele.'}],
   q:'O que essas passagens mostram?',
   com:'A Sabedoria de Provérbios 8 prepara o caminho para entender o Verbo eterno, Jesus.'},
  cristo:'A Sabedoria de Provérbios 8 estava com Deus antes da criação e se alegrava com os homens. O Novo Testamento usa essa linguagem para falar de Jesus: no princípio era o Verbo, e todas as coisas foram feitas por ele (Jo 1:1-3); ele é a sabedoria de Deus (1Co 1:24). Quem o encontra encontra a vida (Jo 14:6; 1Jo 5:12).',
  aplicar:['Busque a Deus "de madrugada" esta semana, antes de outras coisas.','Leia João 1:1-18 e compare com Provérbios 8.']
 }});

/* ===================== Pv 9 ===================== */
CAPS.push({...SALOMAO, id:'pv-06', title:'Provérbios 9: a casa da sabedoria e a mulher louca', ref:'Pv 9',
 scenes:[
  {place:'Sete colunas', ref:'Pv 9:1-6', bg:'templo', cue:'alianca', flags:{gente:[{...SAB, x:200}]},
   hot:[{n:'banquete2',x:300,y:240,label:'Um banquete preparado'}], beats:[
    {nar:'A Sabedoria já edificou a sua casa, já lavrou as suas sete colunas. Já preparou as suas viandas, já misturou o seu vinho e já preparou a sua mesa.', ref:'Pv 9:1-2'},
    {game:'lacuna', w:'colunas', ops:['janelas','portas']},
    {who:'A Sabedoria', t:'Vinde, comei do meu pão e bebei do vinho que tenho misturado. Deixai os insensatos e vivei; e andai pelo caminho do entendimento.', ref:'Pv 9:5-6'},
    {game:'texto', q:'O que a Sabedoria preparou?', ops:['Uma casa e um banquete para os simples','Uma armadilha','Um exército'], ref:'Pv 9:1-5', tip:'E manda convidar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O princípio da sabedoria', ref:'Pv 9:7-12', bg:'tendas', cue:'alianca', flags:{gente:[{...PAI, x:150},{...FILHO, x:220}]},
   hot:[{n:'ensinavel',x:300,y:240,label:'O sábio e o escarnecedor'}], beats:[
    {nar:'Repreende o sábio, e amar-te-á. Dá instrução ao sábio, e ele se fará mais sábio.', ref:'Pv 9:8-9'},
    {who:'O pai', t:'O temor do Senhor é o princípio da sabedoria, e a ciência do Santo, a prudência.', ref:'Pv 9:10'},
    {game:'lacuna', w:'Santo', ops:['rei','mestre']},
    {game:'texto', q:'Como o sábio reage à correção?', ops:['Ama quem o repreende e fica mais sábio','Fica com raiva','Ignora'], ref:'Pv 9:8-9', tip:'O escarnecedor odeia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'As águas roubadas', ref:'Pv 9:13-18', bg:'portas', cue:'luto', flags:{noite:true, gente:[{id:'loucura',nm:'A mulher louca',k:'woman',r:'laD',x:200}]},
   hot:[{n:'louca',x:300,y:240,label:'Dois convites iguais'}], beats:[
    {nar:'A mulher louca é alvoroçadora, é simples e não sabe coisa alguma. Assenta-se à porta da sua casa e clama aos que passam: as águas roubadas são doces, e o pão comido às ocultas é suave.', ref:'Pv 9:13-14,17'},
    {game:'lacuna', w:'roubadas', ops:['limpas','frescas']},
    {nar:'E não sabe ele que ali estão os mortos.', ref:'Pv 9:18'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['A Sabedoria edificou a sua casa','Vinde, comei do meu pão','Repreende o sábio, e amar-te-á','O temor do Senhor é o princípio da sabedoria','A mulher louca clama aos que passam','As águas roubadas são doces'], ref:'Pv 9', done:'Duas mulheres, dois convites, duas mesas: uma dá vida, a outra esconde a morte. A primeira parte de Provérbios termina com esta escolha.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O temor do Senhor é o princípio da sabedoria', ref:'Pv 9:10'}
  ]}
 ],
 notes:{
  banquete2:{tipo:'teo', t:'Um banquete preparado', p:['A Sabedoria construiu uma casa firme de sete colunas (número de completude), preparou carne, vinho e mesa, e mandou as suas servas convidarem do alto da cidade (Pv 9:1-3).','O convite é para os simples, os que precisam aprender: vinde, comei, deixai a tolice e vivei (Pv 9:4-6). Jesus contou a parábola das bodas: tudo está pronto, vinde (Mt 22:4).'], src:'Pv 9:1-6; Is 55:1-3; Mt 22:1-10; Jo 6:35.'},
  ensinavel:{tipo:'teo', t:'O sábio e o escarnecedor', p:['A diferença entre o sábio e o escarnecedor aparece na correção: o escarnecedor odeia quem o corrige; o sábio ama e cresce (Pv 9:7-9).','O centro do capítulo repete o lema do livro: o temor do Senhor é o princípio da sabedoria (Pv 9:10; 1:7). Conhecer o Santo é o verdadeiro entendimento.'], src:'Pv 1:7; 9:7-12; 12:1; 15:31-32.'},
  louca:{tipo:'teo', t:'Dois convites iguais', p:['A mulher louca imita a Sabedoria: senta-se num lugar alto, chama os simples com as mesmas palavras (Pv 9:14-16; compare 9:3-4). Mas oferece água roubada e pão escondido: o prazer proibido.','O convidado não sabe que lá dentro estão os mortos (Pv 9:18). A primeira parte de Provérbios (capítulos 1–9) termina com essa escolha entre dois banquetes.'], src:'Pv 9:13-18; Dt 30:19; Mt 7:13-14.'}
 },
 endTitle:'Dois banquetes', endText:'A Sabedoria construiu a sua casa com sete colunas, preparou a carne e o vinho, arrumou a mesa e mandou as suas servas convidarem: venham, comam do meu pão e bebam do meu vinho; deixem a tolice e vivam. Repreenda o sábio, e ele vai amar você; ensine o sábio, e ele ficará mais sábio. O temor do Senhor é o princípio da sabedoria, e conhecer o Santo é entendimento. Mas a mulher louca também chama os que passam, com as mesmas palavras: águas roubadas são doces, e o pão comido escondido é gostoso. Quem entra não sabe que lá dentro estão os mortos.',
 events:[['A casa de sete colunas','Pv 9:1'],['A mesa preparada','Pv 9:2'],['Vinde, comei do meu pão','Pv 9:5'],['Repreende o sábio','Pv 9:8'],['O princípio da sabedoria','Pv 9:10'],['As águas roubadas','Pv 9:17']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu sou o pão da vida; aquele que vem a mim não terá fome.','Jo 6:35'],['Tudo já está preparado; vinde às bodas.','Mt 22:4'],['Larga é a porta, e espaçoso, o caminho que conduz à perdição.','Mt 7:13']]},
 promessa:{t:'Quem come do pão da Sabedoria vive', ref:'Pv 9:5-6'},
 versiculo:{v:'O temor do Senhor é o princípio da sabedoria', ref:'Pv 9:10'},
 conversa:['O que a Sabedoria preparou? (Pv 9:1-2)','Como o sábio reage à correção? (Pv 9:8)','O que a mulher louca oferece? (Pv 9:17)'],
 read:'Leiam Provérbios 9 e João 6:35. Perguntem: de qual mesa eu tenho comido?',
 estudo:{
  leitura:'Provérbios 9; Isaías 55:1-3; Mateus 7:13-14; 22:1-10; João 6:32-40',
  interpretar:[
   {q:'O que a casa e o banquete da Sabedoria representam?',
    ops:['A vida plena que a sabedoria de Deus oferece','O palácio de Salomão, onde os sábios se reuniam','A festa que os ricos ofereciam aos reis vizinhos'],
    com:'Vinde, comei do meu pão... deixai os insensatos e vivei (Pv 9:5-6).', refs:'Pv 9:1-6'},
   {q:'Como se reconhece o sábio?',
    com:'Pela forma como recebe a correção: ama quem o repreende e cresce em sabedoria (Pv 9:8-9).', refs:'Pv 9:7-9'},
   {q:'Qual é o engano da mulher louca?',
    ops:['Promete prazer escondido, mas leva à morte','Promete sabedoria, mas ensina coisas difíceis','Promete riqueza, mas cobra um preço alto'],
    com:'As águas roubadas são doces... e não sabe ele que ali estão os mortos (Pv 9:17-18).', refs:'Pv 9:13-18'}
  ],
  comparar:{t:'o convite', passagens:[
    {ref:'Pv 9:5', t:'Vinde, comei do meu pão.'},
    {ref:'Is 55:1', t:'Ó vós todos os que tendes sede, vinde às águas.'},
    {ref:'Jo 6:35', t:'Eu sou o pão da vida.'}],
   q:'O que essas passagens mostram?',
   com:'O convite da Sabedoria se torna o convite de Jesus, o pão da vida.'},
  cristo:'A Sabedoria preparou uma mesa e chamou: vinde, comei do meu pão. Jesus fez o mesmo convite: eu sou o pão da vida; quem vem a mim não terá fome (Jo 6:35). Ele contou a parábola das bodas, em que tudo está pronto (Mt 22:4), e deixou a sua mesa à igreja na ceia. A outra mesa promete doçura escondida, mas só Jesus dá vida.',
  aplicar:['Quando for corrigido, responda como o sábio: agradeça e aprenda.','Identifique uma "água roubada" que parece doce e recuse-a.']
 }});

/* ===================== Pv 10–12 ===================== */
CAPS.push({...SALOMAO, id:'pv-07', title:'Provérbios 10–12: os provérbios de Salomão, o justo e o ímpio', ref:'Pv 10–12',
 scenes:[
  {place:'O filho sábio alegra o pai', ref:'Pv 10', bg:'tendas', cue:'alianca', flags:{gente:[{...PAI, x:150},{...FILHO, x:220}]},
   hot:[{n:'paralelos',x:300,y:240,label:'Um verso, dois caminhos'}], beats:[
    {nar:'Provérbios de Salomão: o filho sábio alegra a seu pai, mas o filho louco é a tristeza de sua mãe.', ref:'Pv 10:1'},
    {game:'lacuna', w:'alegra', ops:['cansa','esquece']},
    {nar:'O ódio excita contendas, mas o amor cobre todas as transgressões. Na multidão de palavras não falta transgressão, mas o que modera os seus lábios é prudente.', ref:'Pv 10:12,19'},
    {game:'texto', q:'O que o amor faz, segundo Pv 10:12?', ops:['Cobre todas as transgressões','Aumenta as brigas','Esquece de amar'], ref:'Pv 10:12', tip:'Pedro cita este verso.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A alma generosa', ref:'Pv 11', bg:'campo', cue:'campo', flags:{gente:[{id:'generoso',nm:'O generoso',r:'laC',x:170},{id:'pobre',nm:'Pobre',k:'old',r:'laD',x:240}]},
   hot:[{n:'generoso',x:300,y:240,label:'Quem rega será regado'}], beats:[
    {nar:'Vindo a soberba, virá também a afronta; mas com os humildes está a sabedoria. A alma generosa engordará, e o que regar também será regado.', ref:'Pv 11:2,25'},
    {game:'lacuna', w:'generosa', ops:['avarenta','preguiçosa']},
    {game:'texto', q:'O que acontece com quem rega os outros?', ops:['Também será regado','Fica sem água','Perde tudo'], ref:'Pv 11:24-25', tip:'Dar não empobrece.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A boa palavra', ref:'Pv 12', bg:'portas', cue:'alianca', flags:{aberto:true, gente:POVO.slice(1,3)},
   hot:[{n:'palavra2',x:300,y:240,label:'Conselho e língua'}], beats:[
    {nar:'O caminho do insensato é reto aos seus olhos, mas o que dá ouvidos ao conselho é sábio. A ansiedade no coração do homem o abate, mas a boa palavra o alegra.', ref:'Pv 12:15,25'},
    {game:'lacuna', w:'conselho', ops:['dinheiro','sono']},
    {game:'classificar', prompt:'É atitude do sábio ou do tolo?', cats:['Sábio','Tolo'], ref:'Pv 10–12', done:'Cada provérbio põe lado a lado dois caminhos: o justo e o ímpio, o sábio e o tolo.', items:[
      {t:'Modera os seus lábios', c:'Sábio', ref:'Pv 10:19'},
      {t:'Ouve o conselho', c:'Sábio', ref:'Pv 12:15'},
      {t:'Rega os outros com generosidade', c:'Sábio', ref:'Pv 11:25'},
      {t:'Acha que o seu caminho é sempre reto', c:'Tolo', ref:'Pv 12:15'},
      {t:'Excita contendas com ódio', c:'Tolo', ref:'Pv 10:12'},
      {t:'Anda com soberba', c:'Tolo', ref:'Pv 11:2'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O ódio excita contendas, mas o amor cobre todas as transgressões', ref:'Pv 10:12'}
  ]}
 ],
 notes:{
  paralelos:{tipo:'hist', t:'Um verso, dois caminhos', p:['A partir do capítulo 10 começam os provérbios curtos de Salomão. Quase todos têm duas linhas que se contrapõem com "mas": o justo e o ímpio, o sábio e o tolo, o diligente e o preguiçoso.','Não são promessas automáticas, e sim princípios gerais de como Deus fez o mundo funcionar. É preciso sabedoria para aplicar o provérbio certo na hora certa (Pv 26:4-5).'], src:'Pv 10:1; 26:4-5; 1Rs 4:32.'},
  generoso:{tipo:'teo', t:'Quem rega será regado', p:['Provérbios 11 mostra que a generosidade não empobrece: uns espalham e ainda se aumentam; outros retêm mais do que é justo e empobrecem (Pv 11:24). O generoso será regado (Pv 11:25).','Também avisa contra a soberba: depois dela vem a vergonha; a sabedoria anda com os humildes (Pv 11:2). Jesus disse: mais bem-aventurada coisa é dar do que receber (At 20:35).'], src:'Pv 11:2,24-26; Lc 6:38; At 20:35; 2Co 9:6-8.'},
  palavra2:{tipo:'teo', t:'Conselho e língua', p:['O tolo acha que o seu caminho sempre está certo; o sábio ouve conselhos (Pv 12:15). A língua pode ferir como espada ou curar (Pv 12:18).','A ansiedade pesa o coração, mas uma boa palavra o alegra (Pv 12:25). Às vezes, uma frase de encorajamento muda o dia de alguém.'], src:'Pv 12:15-25; 15:1,23; Ef 4:29; Cl 4:6.'}
 },
 endTitle:'Dois caminhos em cada verso', endText:'Aqui começam os provérbios curtos de Salomão, quase sempre com duas linhas que se comparam. O filho sábio alegra o pai, mas o filho tolo entristece a mãe. O ódio provoca brigas, mas o amor cobre todas as ofensas. Quem fala demais acaba pecando; quem controla a língua é prudente. Depois do orgulho vem a vergonha, mas com os humildes está a sabedoria. Quem é generoso prospera, e quem dá água aos outros também receberá. O tolo acha que o seu caminho está sempre certo, mas o sábio ouve conselhos. A ansiedade pesa o coração, mas uma palavra boa o alegra.',
 events:[['O filho sábio alegra o pai','Pv 10:1'],['O amor cobre as transgressões','Pv 10:12'],['O que modera os lábios','Pv 10:19'],['Com os humildes está a sabedoria','Pv 11:2'],['A alma generosa','Pv 11:25'],['A boa palavra alegra','Pv 12:25']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Tende ardente caridade uns para com os outros, porque a caridade cobrirá a multidão de pecados.','1Pe 4:8'],['Mais bem-aventurada coisa é dar do que receber.','At 20:35'],['Não saia da vossa boca nenhuma palavra torpe, mas só a que for boa para edificação.','Ef 4:29']]},
 promessa:{t:'O que regar também será regado', ref:'Pv 11:25'},
 versiculo:{v:'O ódio excita contendas, mas o amor cobre todas as transgressões', ref:'Pv 10:12'},
 conversa:['O que o amor faz? (Pv 10:12)','O que acontece com o generoso? (Pv 11:25)','O que alegra o coração ansioso? (Pv 12:25)'],
 read:'Leiam Provérbios 10:12,19 e 12:18,25, e 1 Pedro 4:8. Perguntem: as minhas palavras têm curado ou ferido?',
 estudo:{
  leitura:'Provérbios 10–12; Lucas 6:38; Atos 20:35; Efésios 4:29-32; Tiago 3:1-12; 1 Pedro 4:8',
  interpretar:[
   {q:'Como os provérbios dos capítulos 10–12 são construídos?',
    ops:['Em duas linhas que comparam dois caminhos','Em longas histórias que terminam com uma lição','Em perguntas de um filho e respostas do pai'],
    com:'O filho sábio alegra a seu pai, mas o filho louco é a tristeza de sua mãe (Pv 10:1).', refs:'Pv 10:1-12'},
   {q:'O que o amor faz com as ofensas?',
    com:'Cobre, isto é, perdoa e não espalha, ao contrário do ódio que provoca brigas (Pv 10:12; 1Pe 4:8).', refs:'Pv 10:12; 17:9; 1Pe 4:8'},
   {q:'O que acontece com quem é generoso?',
    ops:['Também é abençoado e regado','Fica pobre e sem amigos','Recebe a honra dos reis'],
    com:'A alma generosa engordará, e o que regar também será regado (Pv 11:25).', refs:'Pv 11:24-25'}
  ],
  comparar:{t:'o amor que cobre', passagens:[
    {ref:'Pv 10:12', t:'O amor cobre todas as transgressões.'},
    {ref:'Pv 17:9', t:'O que encobre a transgressão busca a amizade.'},
    {ref:'1Pe 4:8', t:'A caridade cobrirá a multidão de pecados.'}],
   q:'O que essas passagens mostram?',
   com:'Provérbios e Pedro ensinam o amor que perdoa e não espalha as falhas do outro.'},
  cristo:'Os provérbios mostram dois caminhos, o do justo e o do ímpio. Só Jesus andou no caminho do justo sem nunca desviar. E ele fez mais que cobrir ofensas: cobriu os nossos pecados com o seu sangue (Rm 4:7; 1Pe 2:24). Ele foi o mais generoso de todos: sendo rico, se fez pobre por nós (2Co 8:9).',
  aplicar:['Diga hoje uma "boa palavra" para alguém ansioso.','Quando souber de uma falha de alguém, cubra-a com amor em vez de espalhar.']
 }});

/* ===================== Pv 13–15 ===================== */
CAPS.push({...SALOMAO, id:'pv-08', title:'Provérbios 13–15: a língua, o trabalho e o lar', ref:'Pv 13–15',
 scenes:[
  {place:'O que anda com os sábios', ref:'Pv 13', bg:'estrada', cue:'alianca', flags:{gente:[{id:'sabio',nm:'Sábio',k:'old',r:'laA',x:150},{...FILHO, x:220}]},
   hot:[{n:'amigos',x:300,y:240,label:'Diga-me com quem andas'}], beats:[
    {nar:'O que anda com os sábios ficará sábio, mas o companheiro dos tolos será afligido.', ref:'Pv 13:20'},
    {game:'lacuna', w:'sábios', ops:['ricos','fortes']},
    {nar:'A esperança demorada enfraquece o coração, mas o desejo chegado é árvore de vida.', ref:'Pv 13:12'},
    {game:'texto', q:'O que acontece com quem anda com os sábios?', ops:['Fica sábio','Fica rico','Fica cansado'], ref:'Pv 13:20', tip:'As companhias moldam.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A mulher sábia edifica', ref:'Pv 14', bg:'tendas', cue:'alianca', flags:{gente:[{id:'mulher',nm:'Mulher sábia',k:'woman',r:'laE',x:200}]},
   hot:[{n:'caminho3',x:300,y:240,label:'Há caminho que parece direito'}], beats:[
    {nar:'Toda mulher sábia edifica a sua casa, mas a tola a derriba com as suas mãos. Em todo trabalho há proveito, mas a palavra dos lábios só encaminha para a pobreza.', ref:'Pv 14:1,23'},
    {game:'lacuna', w:'edifica', ops:['vende','abandona']},
    {nar:'Há caminho que ao homem parece direito, mas o fim dele são os caminhos da morte.', ref:'Pv 14:12'},
    {game:'texto', q:'Qual é o perigo do caminho de Pv 14:12?', ops:['Parece certo, mas leva à morte','É muito difícil','É longo demais'], ref:'Pv 14:12', tip:'Aparência engana.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A resposta branda', ref:'Pv 15', bg:'portas', cue:'alianca', flags:{aberto:true, gente:[{id:'irado',nm:'Homem irado',r:'laD',x:160},{id:'manso',nm:'Homem manso',r:'laC',x:240}]},
   hot:[{n:'branda',x:300,y:240,label:'Os olhos do Senhor'}], beats:[
    {nar:'A resposta branda desvia o furor, mas a palavra dura suscita a ira. Os olhos do Senhor estão em todo lugar, contemplando os maus e os bons.', ref:'Pv 15:1,3'},
    {game:'lacuna', w:'branda', ops:['rápida','alta']},
    {nar:'Melhor é o pouco com o temor do Senhor do que um grande tesouro onde há inquietação.', ref:'Pv 15:16'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['O que anda com os sábios ficará sábio','A esperança demorada enfraquece o coração','A mulher sábia edifica a sua casa','Há caminho que parece direito','A resposta branda desvia o furor','Melhor é o pouco com o temor do Senhor'], ref:'Pv 13–15', done:'Companhias, casa, trabalho e palavras: Provérbios mostra que a sabedoria de Deus alcança o dia a dia mais comum.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'A resposta branda desvia o furor, mas a palavra dura suscita a ira', ref:'Pv 15:1'}
  ]}
 ],
 notes:{
  amigos:{tipo:'teo', t:'Diga-me com quem andas', p:['Provérbios 13:20 é direto: as companhias moldam quem somos. Andar com sábios faz crescer; andar com tolos traz prejuízo. Paulo repete: as más companhias corrompem os bons costumes (1Co 15:33).','O capítulo também fala da esperança que demora e cansa o coração, e da alegria do desejo realizado, árvore de vida (Pv 13:12).'], src:'Pv 13; 1Co 15:33; Hb 10:24-25.'},
  caminho3:{tipo:'teo', t:'Há caminho que parece direito', p:['A mulher sábia constrói a casa com paciência e cuidado; a tola a destrói com as próprias mãos (Pv 14:1). Trabalhar de verdade dá fruto; só falar leva à pobreza (Pv 14:23).','"Há caminho que ao homem parece direito, mas o fim dele são os caminhos da morte" aparece duas vezes (Pv 14:12; 16:25). O que parece certo aos nossos olhos precisa ser conferido com Deus.'], src:'Pv 14:1,12,23; 16:25; Jr 17:9; Jo 14:6.'},
  branda:{tipo:'teo', t:'Os olhos do Senhor', p:['"A resposta branda desvia o furor" (Pv 15:1) é um conselho prático: falar com calma acalma a briga; palavra dura acende a raiva. Gideão fez isso com os efraimitas (Jz 8:1-3).','Os olhos do Senhor veem tudo, os maus e os bons (Pv 15:3). Por isso é melhor ter pouco com o temor do Senhor do que muito com aflição (Pv 15:16-17).'], src:'Jz 8:1-3; Pv 15:1-17; Tg 1:19-20; 1Tm 6:6.'}
 },
 endTitle:'Sabedoria para o dia a dia', endText:'Estes provérbios falam do dia a dia. Quem anda com sábios fica sábio, mas quem anda com tolos sai prejudicado. A esperança que demora deixa o coração doente, mas o desejo realizado é árvore de vida. A mulher sábia constrói a sua casa, mas a tola a destrói com as próprias mãos. Todo trabalho traz proveito, mas só conversa leva à pobreza. Há caminho que parece certo, mas acaba na morte. A resposta calma acalma a raiva, mas a palavra dura faz a raiva crescer. Os olhos do Senhor estão em todo lugar. Melhor é ter pouco com o temor do Senhor do que um grande tesouro com preocupação.',
 events:[['Com os sábios','Pv 13:20'],['A esperança demorada','Pv 13:12'],['A mulher sábia edifica','Pv 14:1'],['Caminho que parece direito','Pv 14:12'],['A resposta branda','Pv 15:1'],['Melhor é o pouco','Pv 15:16']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['As más conversações corrompem os bons costumes.','1Co 15:33'],['Todo homem seja pronto para ouvir, tardio para falar, tardio para se irar.','Tg 1:19'],['Grande ganho é a piedade com contentamento.','1Tm 6:6']]},
 promessa:{t:'Quem anda com os sábios se torna sábio', ref:'Pv 13:20'},
 versiculo:{v:'A resposta branda desvia o furor, mas a palavra dura suscita a ira', ref:'Pv 15:1'},
 conversa:['O que acontece com quem anda com os sábios? (Pv 13:20)','O que a mulher sábia faz? (Pv 14:1)','O que a resposta branda faz? (Pv 15:1)'],
 read:'Leiam Provérbios 15:1-4 e Tiago 1:19-20. Perguntem: como eu respondo quando alguém está irado comigo?',
 estudo:{
  leitura:'Juízes 8:1-3; Provérbios 13–15; 1 Coríntios 15:33; 1 Timóteo 6:6-10; Tiago 1:19-20; 3:17-18',
  interpretar:[
   {q:'Por que as companhias são tão importantes?',
    ops:['Porque moldam o que nos tornamos','Porque são elas que pagam as nossas dívidas','Porque é pecado viver sozinho'],
    com:'O que anda com os sábios ficará sábio, mas o companheiro dos tolos será afligido (Pv 13:20).', refs:'Pv 13:20; 1Co 15:33'},
   {q:'O que Provérbios 14:12 ensina sobre as nossas escolhas?',
    com:'Que não basta parecer certo aos nossos olhos; é preciso conferir com Deus, porque o fim pode ser a morte (Pv 14:12).', refs:'Pv 14:12; 16:25'},
   {q:'Como acalmar uma discussão, segundo Provérbios 15:1?',
    ops:['Com uma resposta branda','Com um longo silêncio','Com um bom argumento'],
    com:'A resposta branda desvia o furor (Pv 15:1).', refs:'Pv 15:1,18'}
  ],
  comparar:{t:'palavras que acalmam', passagens:[
    {ref:'Pv 15:1', t:'A resposta branda desvia o furor.'},
    {ref:'Pv 25:15', t:'A língua branda quebranta os ossos.'},
    {ref:'Tg 1:19', t:'Tardio para falar, tardio para se irar.'}],
   q:'O que essas passagens mostram?',
   com:'A mansidão nas palavras tem força para mudar situações.'},
  cristo:'Provérbios diz que há caminho que parece certo e termina na morte. Jesus disse: eu sou o caminho, e a verdade, e a vida (Jo 14:6). Ele também foi manso: quando o injuriavam, não injuriava (1Pe 2:23). Quem anda com ele, o mais sábio de todos, se torna sábio.',
  aplicar:['Na próxima discussão, responda com calma antes de qualquer outra coisa.','Pense: quem são os "sábios" com quem estou andando?']
 }});

})();
