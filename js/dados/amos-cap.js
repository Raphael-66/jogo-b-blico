/* Amós por blocos: Am 1 – 9. */
window.CAPS = window.CAPS || [];
(function(){
const REIS = {era:'reis', eraName:'O reino dividido: Israel e Judá'};
const AMOS = {id:'amos', nm:'Amós', r:'laC'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:110},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:170},{id:'povo',nm:'Israelita',k:'old',r:'laD',x:230},{id:'povo',nm:'Israelita',r:'laA',x:290}];
const RICOS = [{id:'rico',nm:'Rico de Samaria',r:'laD',x:150},{id:'rica',nm:'Rica de Samaria',k:'woman',r:'laE',x:250}];

/* ===================== Am 1–2 ===================== */
CAPS.push({...REIS, id:'am-01', title:'Amós 1–2: por três transgressões e por quatro', ref:'Am 1–2',
 scenes:[
  {place:'O Senhor bramará de Sião', ref:'Am 1:1-2', bg:'campo', cue:'luto', flags:{gente:[{...AMOS, x:200}]},
   hot:[{n:'tecoa',x:300,y:240,label:'Um pastor de Tecoa'}], beats:[
    {nar:'As palavras de Amós, que estava entre os pastores de Tecoa, o que ele viu a respeito de Israel, nos dias de Uzias, rei de Judá, e nos dias de Jeroboão, filho de Joás, rei de Israel, dois anos antes do terremoto.', ref:'Am 1:1'},
    {game:'lacuna', w:'pastores', ops:['reis','sacerdotes']},
    {who:'Amós', t:'O Senhor bramará de Sião e de Jerusalém fará ouvir a sua voz.', ref:'Am 1:2'},
    {game:'texto', q:'Qual era a profissão de Amós?', ops:['Pastor em Tecoa','Sacerdote em Betel','Escriba do rei'], ref:'Am 1:1', tip:'Um homem do campo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O cerco das nações', ref:'Am 1:3 – 2:5', bg:'portas', cue:'luto', flags:{gente:[{id:'nacoes',nm:'Nações vizinhas',r:'laD',x:200}]},
   hot:[{n:'tres',x:300,y:240,label:'Por três e por quatro'}], beats:[
    {nar:'Assim diz o Senhor: Por três transgressões de Damasco e por quatro, não retirarei o castigo, porque trilharam a Gileade com trilhos de ferro.', ref:'Am 1:3'},
    {game:'lacuna', w:'Damasco', ops:['Babilônia','Nínive']},
    {game:'texto', q:'Qual era o primeiro povo julgado por Amós?', ops:['Damasco (Síria)','Israel','Egito'], ref:'Am 1:3', tip:'Ele começa pelos vizinhos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'E Israel também', ref:'Am 2:6-16', bg:'palacio', cue:'luto', flags:{gente:RICOS},
   hot:[{n:'israel3',x:300,y:240,label:'Vendem o justo por dinheiro'}], beats:[
    {nar:'Assim diz o Senhor: Por três transgressões de Israel e por quatro, não retirarei o castigo, porque vendem o justo por dinheiro e o necessitado, por um par de sapatos.', ref:'Am 2:6'},
    {game:'lacuna', w:'sapatos', ops:['camelos','casas']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Amós, pastor de Tecoa','O Senhor bramará de Sião','Por três transgressões de Damasco','Juízo sobre as nações vizinhas','Por três transgressões de Israel','Vendem o justo por dinheiro'], ref:'Am 1–2', done:'Amós começou condenando os vizinhos de Israel, e o povo devia concordar. Então ele virou o dedo para o próprio Israel: vendem o pobre por um par de sandálias. O juízo de Deus começa pela sua casa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Vendem o justo por dinheiro e o necessitado, por um par de sapatos', ref:'Am 2:6'}
  ]}
 ],
 notes:{
  tecoa:{tipo:'hist', t:'Um pastor de Tecoa', p:['Amós era de Tecoa, uma vila de Judá ao sul de Belém, onde criava gado e cuidava de sicômoros (Am 1:1; 7:14). Deus o mandou profetizar ao reino do norte, Israel, por volta de 760 a.C.','Era o tempo de Jeroboão II: Israel estava rico, com fronteiras grandes (2Rs 14:25), mas os pobres eram esmagados. Um terremoto lembrado por séculos aconteceu dois anos depois (Am 1:1; Zc 14:5).'], src:'2Rs 14:23-29; Am 1:1; 7:14-15; Zc 14:5.'},
  tres:{tipo:'hist', t:'Por três e por quatro', p:['A fórmula "por três transgressões e por quatro" significa: a medida está cheia e transbordou (Am 1:3). Amós passa por Damasco, Gaza, Tiro, Edom, Amom e Moabe (Am 1:3 – 2:3).','Os crimes eram de guerra e crueldade: trilhar Gileade com ferro, vender povos inteiros como escravos, perseguir o irmão com espada, rasgar grávidas, queimar os ossos de um rei (Am 1:3 – 2:1). Deus julga até nações que não tinham a lei de Moisés.'], src:'Am 1:3 – 2:3; Rm 2:14-15.'},
  israel3:{tipo:'teo', t:'Vendem o justo por dinheiro', p:['Depois de Judá (Am 2:4-5), Amós chega ao alvo: Israel. O povo devia estar aplaudindo o juízo dos vizinhos quando ouviu o próprio nome (Am 2:6).','Os pecados de Israel: vender o pobre por dívidas pequenas, pisar a cabeça dos fracos, imoralidade e festas em templos com roupas tomadas como penhor (Am 2:6-8). Isso depois de tudo o que Deus fez: tirou do Egito, guiou no deserto, deu profetas (Am 2:9-11). Quanto mais luz, maior a responsabilidade (Am 3:2).'], src:'Êx 22:26-27; Dt 24:12-13; Am 2:4-16; Lc 12:48.'}
 },
 endTitle:'Por três e por quatro', endText:'Amós era um pastor de Tecoa, e Deus o mandou falar a Israel nos dias do rei Jeroboão. Ele disse: o Senhor ruge de Sião. Assim diz o Senhor: por três crimes de Damasco, e até por quatro, não vou desistir do castigo, porque foram cruéis com Gileade. E Amós passou pelos vizinhos: Gaza, Tiro, Edom, Amom, Moabe e até Judá. Então chegou a Israel: por três crimes de Israel, e até por quatro, não vou desistir do castigo, porque vendem o justo por prata e o necessitado por um par de sandálias. Pisam a cabeça dos pobres no pó e tiram o direito dos humildes. Fui eu que os tirei do Egito, guiei vocês quarenta anos no deserto e levantei profetas entre os seus filhos.',
 events:[['Amós, pastor de Tecoa','Am 1:1'],['O Senhor brama de Sião','Am 1:2'],['Juízo sobre Damasco','Am 1:3'],['Juízo sobre os vizinhos','Am 1:6-2:3'],['Juízo sobre Judá','Am 2:4'],['Vendem o pobre por sapatos','Am 2:6']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A qualquer que muito for dado, muito se lhe pedirá.','Lc 12:48'],['É já tempo que comece o julgamento pela casa de Deus.','1Pe 4:17'],['Não escolheu Deus aos pobres deste mundo para serem ricos na fé?','Tg 2:5']]},
 promessa:{t:'Deus vê e defende o pobre', ref:'Am 2:6-7'},
 versiculo:{v:'Vendem o justo por dinheiro e o necessitado, por um par de sapatos', ref:'Am 2:6'},
 conversa:['Qual era a profissão de Amós? (Am 1:1)','Por quais povos Amós começou? (Am 1:3)','Por que Israel seria julgado? (Am 2:6)'],
 read:'Leiam Amós 2:6-11. Perguntem: eu fico feliz quando Deus aponta o pecado dos outros, mas aceito quando ele aponta o meu?',
 estudo:{
  leitura:'2 Reis 14:23-29; Amós 1–2; Lucas 12:47-48; Tiago 2:1-9; 1 Pedro 4:17',
  interpretar:[
   {q:'Por que Amós começou falando das nações vizinhas?',
    ops:['Para fechar o cerco até chegar ao próprio Israel','Para mostrar que Israel era o único povo sem culpa alguma','Para que as nações viessem ouvi-lo em Betel naquele ano'],
    com:'Depois das nações e de Judá, ele chega: por três transgressões de Israel e por quatro (Am 2:6).', refs:'Am 1:3 – 2:6'},
   {q:'Quais eram os pecados principais de Israel?',
    com:'Injustiça contra os pobres, corrupção, imoralidade e religião hipócrita (Am 2:6-8).', refs:'Am 2:6-8'},
   {q:'Por que a culpa de Israel era maior?',
    ops:['Porque Deus o tinha tirado do Egito e dado profetas e a lei','Porque tinha mais terras, mais ouro e mais soldados que todos os vizinhos','Porque os profetas nunca tinham sido enviados às tribos do norte'],
    com:'Eu vos fiz subir da terra do Egito... e dentre vossos filhos suscitei profetas (Am 2:10-11).', refs:'Am 2:9-12'}
  ],
  comparar:{t:'o juízo começa em casa', passagens:[
    {ref:'Am 2:6', t:'Por três transgressões de Israel e por quatro.'},
    {ref:'Am 3:2', t:'De todas as famílias da terra a vós somente conheci.'},
    {ref:'1Pe 4:17', t:'É já tempo que comece o julgamento pela casa de Deus.'}],
   q:'O que essas passagens mostram?',
   com:'O privilégio de conhecer a Deus traz responsabilidade maior.'},
  cristo:'Israel vendia o pobre por um par de sandálias. Jesus, ao contrário, se fez pobre por nós (2Co 8:9) e foi vendido por trinta moedas de prata (Mt 26:15). Ele levou o castigo que o povo merecia e anunciou boas-novas aos pobres (Lc 4:18). Nele, o juízo e a misericórdia se encontram.',
  aplicar:['Peça a Deus que mostre primeiro o seu pecado, antes do dos outros.','Faça algo concreto por alguém pobre ou explorado.']
 }});

/* ===================== Am 3–4 ===================== */
CAPS.push({...REIS, id:'am-02', title:'Amós 3–4: prepara-te para te encontrares com o teu Deus', ref:'Am 3–4',
 scenes:[
  {place:'Andarão dois juntos?', ref:'Am 3:1-8', bg:'campo', cue:'luto', flags:{gente:[{...AMOS, x:200}]},
   hot:[{n:'leao3',x:300,y:240,label:'O leão rugiu'}], beats:[
    {nar:'De todas as famílias da terra a vós somente conheci; portanto, todas as vossas injustiças visitarei sobre vós. Andarão dois juntos, se não estiverem de acordo?', ref:'Am 3:2-3'},
    {game:'lacuna', w:'juntos', ops:['sozinhos','longe']},
    {who:'Amós', t:'Bramou o leão, quem não temerá? Falou o Senhor Jeová, quem não profetizará?', ref:'Am 3:8'},
    {game:'texto', q:'Por que Amós não podia ficar calado?', ops:['Porque o Senhor falou, como um leão que ruge','Porque queria fama','Porque o rei mandou'], ref:'Am 3:8', tip:'A palavra o obrigava.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Vacas de Basã', ref:'Am 4:1-5', bg:'palacio', cue:'luto', flags:{gente:RICOS},
   hot:[{n:'basa',x:300,y:240,label:'Mulheres que oprimem'}], beats:[
    {nar:'Ouvi esta palavra, vós, vacas de Basã, que estais no monte de Samaria, que oprimis os pobres, que quebrantais os necessitados, que dizeis a vossos senhores: Dai cá, e bebamos.', ref:'Am 4:1'},
    {game:'lacuna', w:'pobres', ops:['reis','soldados']},
    {game:'texto', q:'Quem Amós chamou de "vacas de Basã"?', ops:['As mulheres ricas de Samaria que oprimiam os pobres','Os animais do rei','Os sacerdotes'], ref:'Am 4:1', tip:'Gordas às custas dos outros.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Contudo, não vos convertestes', ref:'Am 4:6-13', bg:'deserto', cue:'luto', flags:{gente:POVO},
   hot:[{n:'naovoltaram',x:300,y:240,label:'Cinco avisos'}], beats:[
    {nar:'Também vos dei limpeza de dentes em todas as vossas cidades e falta de pão em todos os vossos lugares; contudo, não vos convertestes a mim, disse o Senhor.', ref:'Am 4:6'},
    {who:'Amós', t:'Portanto, assim te farei, ó Israel! E, porque isso te farei, prepara-te, ó Israel, para te encontrares com o teu Deus.', ref:'Am 4:12'},
    {game:'lacuna', w:'Deus', ops:['inimigo','rei']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['A vós somente conheci','Andarão dois juntos sem acordo?','Bramou o leão, quem não temerá?','Vacas de Basã que oprimem os pobres','Contudo, não vos convertestes a mim','Prepara-te para te encontrares com o teu Deus'], ref:'Am 3–4', done:'Deus tinha escolhido Israel e por isso o julgaria. Mandou fome, seca, pragas e doenças, e cinco vezes repetiu: contudo, não voltastes para mim. Por fim: prepara-te para encontrar o teu Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Prepara-te, ó Israel, para te encontrares com o teu Deus', ref:'Am 4:12'}
  ]}
 ],
 notes:{
  leao3:{tipo:'teo', t:'O leão rugiu', p:['"De todas as famílias da terra a vós somente conheci" (Am 3:2). A escolha de Israel não era imunidade, era responsabilidade. Por isso Deus castigaria as suas injustiças.','Amós faz sete perguntas de causa e efeito: dois andam juntos sem combinar? O leão ruge sem presa? (Am 3:3-6). A última: o leão rugiu, quem não temerá? Deus falou, quem não profetizará? (Am 3:8). O profeta fala porque Deus falou primeiro (Am 3:7).'], src:'Am 3:1-8; Jr 20:9; 1Co 9:16.'},
  basa:{tipo:'hist', t:'Mulheres que oprimem', p:['Basã, a leste do Jordão, era famosa pelo gado gordo e bem cuidado (Dt 32:14; Sl 22:12). Amós chama assim as mulheres ricas de Samaria, que exigiam bebida dos maridos enquanto os pobres eram esmagados (Am 4:1).','As escavações de Samaria encontraram muitas peças de marfim, lembrando as "casas de marfim" (Am 3:15). Elas seriam levadas com ganchos (Am 4:2-3). Enquanto isso, iam a Betel e Gilgal oferecer sacrifícios para se exibir (Am 4:4-5).'], src:'Dt 32:14; 1Rs 22:39; Am 3:15 – 4:5.'},
  naovoltaram:{tipo:'teo', t:'Cinco avisos', p:['Deus enviou fome ("dentes limpos"), seca, pragas nas plantações, doenças e guerra, e destruiu cidades como Sodoma (Am 4:6-11). Cinco vezes se repete: "contudo, não vos convertestes a mim".','Cada desastre era um chamado. Como o povo não ouviu, vem a palavra final: prepara-te para te encontrares com o teu Deus (Am 4:12). O encontro será com o Criador dos montes e do vento, cujo nome é Senhor dos Exércitos (Am 4:13).'], src:'Lv 26:14-39; Dt 28; Am 4:6-13; Hb 9:27.'}
 },
 endTitle:'Prepara-te', endText:'Deus disse a Israel: de todas as famílias da terra, só vocês eu escolhi; por isso eu os castigarei por todos os seus pecados. Será que duas pessoas andam juntas sem estarem de acordo? O leão rugiu; quem não terá medo? O Senhor falou; quem não profetizará? Ouçam isto, vacas de Basã, mulheres ricas de Samaria, que oprimem os pobres, esmagam os necessitados e dizem aos maridos: tragam bebida! Eu lhes mandei fome em todas as cidades, e mesmo assim vocês não voltaram para mim. Mandei seca, pragas, doenças e guerra, e mesmo assim vocês não voltaram para mim. Por isso, Israel, prepare-se para encontrar o seu Deus.',
 events:[['A vós somente conheci','Am 3:2'],['Andarão dois juntos?','Am 3:3'],['Bramou o leão','Am 3:8'],['Vacas de Basã','Am 4:1'],['Contudo, não voltastes','Am 4:6'],['Prepara-te para encontrar o teu Deus','Am 4:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Aos homens está ordenado morrerem uma vez, vindo, depois disso, o juízo.','Hb 9:27'],['Não sabes que a benignidade de Deus te leva ao arrependimento?','Rm 2:4'],['Hoje, se ouvirdes a sua voz, não endureçais o vosso coração.','Hb 3:15']]},
 promessa:{t:'Deus chama de volta mesmo pelos avisos duros', ref:'Am 4:6'},
 versiculo:{v:'Prepara-te, ó Israel, para te encontrares com o teu Deus', ref:'Am 4:12'},
 conversa:['Por que Amós tinha de profetizar? (Am 3:8)','Quem eram as "vacas de Basã"? (Am 4:1)','O que se repete cinco vezes em Amós 4?'],
 read:'Leiam Amós 4:6-12 e Hebreus 3:12-15. Perguntem: há algum aviso de Deus que eu tenho ignorado?',
 estudo:{
  leitura:'Levítico 26:14-20; Amós 3–4; Romanos 2:4-6; Hebreus 3:12-15; 9:27',
  interpretar:[
   {q:'Por que ser escolhido por Deus aumentava a responsabilidade de Israel?',
    ops:['Porque quem conhece mais a Deus responde por mais','Porque Deus ama menos quem ele escolhe primeiro','Porque os escolhidos nunca mais podem ser perdoados'],
    com:'A vós somente conheci; portanto, todas as vossas injustiças visitarei sobre vós (Am 3:2).', refs:'Am 3:1-2'},
   {q:'Por que as mulheres de Samaria são chamadas de "vacas de Basã"?',
    com:'Porque viviam no luxo, como gado gordo, às custas da opressão dos pobres (Am 4:1).', refs:'Am 4:1-3'},
   {q:'Qual era o propósito das pragas de Am 4:6-11?',
    ops:['Chamar o povo a voltar para Deus','Castigar o povo sem lhe dar chance de voltar','Fazer o povo sair da terra em busca de comida'],
    com:'Contudo, não vos convertestes a mim, disse o Senhor (Am 4:6).', refs:'Am 4:6-11'}
  ],
  comparar:{t:'os avisos de Deus', passagens:[
    {ref:'Am 4:6', t:'Contudo, não vos convertestes a mim.'},
    {ref:'Ap 9:20', t:'E os outros homens... nem ainda assim se arrependeram.'},
    {ref:'Rm 2:4', t:'A benignidade de Deus te leva ao arrependimento.'}],
   q:'O que essas passagens mostram?',
   com:'Deus avisa muitas vezes antes do juízo final, e o perigo é endurecer o coração.'},
  cristo:'Amós disse: prepara-te para te encontrares com o teu Deus. Para quem não se arrepende, esse encontro é terrível. Mas em Jesus, Deus veio nos encontrar primeiro, como Emanuel, Deus conosco (Mt 1:23). Quem está nele pode se preparar com alegria para o encontro final, porque Cristo já levou o juízo.',
  aplicar:['Pense num aviso que Deus tem dado a você e responda hoje.','Examine se o seu conforto custa a opressão de alguém.']
 }});

/* ===================== Am 5 ===================== */
CAPS.push({...REIS, id:'am-03', title:'Amós 5: corra o juízo como as águas', ref:'Am 5',
 scenes:[
  {place:'Buscai-me e vivei', ref:'Am 5:1-9', bg:'campo', cue:'luto', flags:{gente:[{...AMOS, x:200}]},
   hot:[{n:'buscai',x:300,y:240,label:'Não busqueis a Betel'}], beats:[
    {who:'Amós', t:'Porque assim diz o Senhor à casa de Israel: Buscai-me e vivei. Mas não busqueis a Betel, nem venhais a Gilgal.', ref:'Am 5:4-5'},
    {game:'lacuna', w:'vivei', ops:['fugi','dormi']},
    {nar:'Procurai o que faz o Sete-estrelo e o Órion, e torna a sombra da morte em manhã, e muda o dia em noite; o Senhor é o seu nome.', ref:'Am 5:8'},
    {game:'texto', q:'Onde o povo devia buscar vida?', ops:['No próprio Senhor','Em Betel','Em Gilgal'], ref:'Am 5:4-5', tip:'Não num lugar, mas em Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Aborrecem o que repreende na porta', ref:'Am 5:10-17', bg:'portas', cue:'luto', flags:{gente:RICOS},
   hot:[{n:'porta2',x:300,y:240,label:'O tribunal na porta'}], beats:[
    {nar:'Buscai o bem e não o mal, para que vivais; e assim o Senhor, o Deus dos Exércitos, estará convosco. Aborrecei o mal, e amai o bem, e estabelecei o juízo na porta.', ref:'Am 5:14-15'},
    {game:'lacuna', w:'bem', ops:['ouro','poder']},
    {game:'texto', q:'Onde o juízo (justiça) devia ser estabelecido?', ops:['Na porta da cidade, onde eram os julgamentos','No palácio','No mercado'], ref:'Am 5:15', tip:'Era o tribunal da cidade.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Aborreço as vossas festas', ref:'Am 5:18-27', bg:'templo', cue:'luto', flags:{gente:POVO},
   hot:[{n:'aguas',x:300,y:240,label:'Como ribeiro impetuoso'}], beats:[
    {nar:'Aborreço, desprezo as vossas festas, e as vossas assembleias solenes não me dão nenhum prazer. Afasta de mim o estrépito dos teus cânticos.', ref:'Am 5:21,23'},
    {who:'Amós', t:'Corra, porém, o juízo como as águas, e a justiça, como ribeiro impetuoso.', ref:'Am 5:24'},
    {game:'lacuna', w:'justiça', ops:['música','festa']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Buscai-me e vivei','Não busqueis a Betel','Buscai o bem e não o mal','Estabelecei o juízo na porta','Aborreço as vossas festas','Corra o juízo como as águas'], ref:'Am 5', done:'Deus chamou Israel a buscá-lo, não aos santuários. O povo fazia festas e cânticos, mas oprimia os pobres no tribunal. Deus disse: odeio as suas festas; quero justiça correndo como um rio que não seca.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Corra, porém, o juízo como as águas, e a justiça, como ribeiro impetuoso', ref:'Am 5:24'}
  ]}
 ],
 notes:{
  buscai:{tipo:'teo', t:'Não busqueis a Betel', p:['Betel e Gilgal eram santuários famosos, ligados a Jacó e a Josué (Gn 28:19; Js 4:19-20). Mas tinham virado centros de culto misturado com idolatria (1Rs 12:28-29; Os 4:15).','Deus diz: buscai-me e vivei (Am 5:4,6). A vida não está no lugar religioso, mas no próprio Deus, o Criador das estrelas, que transforma a sombra da morte em manhã (Am 5:8).'], src:'Gn 28:19; 1Rs 12:28-33; Am 5:1-9; Jo 4:21-24.'},
  porta2:{tipo:'hist', t:'O tribunal na porta', p:['Nas cidades antigas, os anciãos julgavam os casos na porta da cidade (Dt 21:19; Rt 4:1-11). Em Israel, quem falava a verdade ali era odiado, juízes aceitavam suborno e os pobres eram afastados (Am 5:10,12).','Por isso as casas de pedra lavrada que construíram não seriam habitadas (Am 5:11). O chamado: odeie o mal, ame o bem, ponha a justiça de volta na porta; talvez o Senhor tenha piedade do restante (Am 5:15).'], src:'Dt 16:18-20; Rt 4:1-11; Am 5:10-17.'},
  aguas:{tipo:'teo', t:'Como ribeiro impetuoso', p:['O povo esperava o "dia do Senhor" como dia de vitória. Amós avisa: será trevas, como quem foge de um leão e encontra um urso (Am 5:18-20).','Deus rejeita festas, ofertas e cânticos feitos sem justiça (Am 5:21-23). O que ele quer é justiça correndo como um rio que não seca no verão (Am 5:24). Martin Luther King citou este verso. Estêvão citou Am 5:25-27 sobre a idolatria de Israel (At 7:42-43).'], src:'Is 1:11-17; Am 5:18-27; Mq 6:6-8; At 7:42-43.'}
 },
 endTitle:'Corra a justiça', endText:'Assim diz o Senhor a Israel: busquem-me e vivam. Não busquem Betel, não vão a Gilgal. Busquem o Senhor e vivam; ele fez as estrelas e transforma a escuridão em manhã. Vocês odeiam quem defende a justiça no tribunal da cidade; cobram impostos dos pobres e aceitam suborno. Busquem o bem, e não o mal, para que vivam, e o Senhor estará com vocês. Odeiem o mal, amem o bem e façam justiça no tribunal. Ai de vocês que desejam o dia do Senhor! Será escuridão, não luz. Eu odeio e desprezo as suas festas; não suporto as suas reuniões. Afastem de mim o barulho das suas canções. Em vez disso, corra a justiça como as águas, e a retidão como um rio que nunca seca.',
 events:[['Buscai-me e vivei','Am 5:4'],['Não busqueis a Betel','Am 5:5'],['Buscai o bem','Am 5:14'],['Juízo na porta','Am 5:15'],['Aborreço as vossas festas','Am 5:21'],['Corra o juízo como as águas','Am 5:24']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ai de vós... que dizimais a hortelã... e desprezais o mais importante da lei: o juízo, a misericórdia e a fé.','Mt 23:23'],['A religião pura... é esta: visitar os órfãos e as viúvas nas suas tribulações.','Tg 1:27'],['Os verdadeiros adoradores adorarão o Pai em espírito e em verdade.','Jo 4:23']]},
 promessa:{t:'Quem busca o Senhor vive', ref:'Am 5:4'},
 versiculo:{v:'Corra, porém, o juízo como as águas, e a justiça, como ribeiro impetuoso', ref:'Am 5:24'},
 conversa:['O que Deus disse: buscai-me e...? (Am 5:4)','Onde devia haver justiça? (Am 5:15)','O que devia correr como as águas? (Am 5:24)'],
 read:'Leiam Amós 5:21-24 e Tiago 1:27. Perguntem: a minha adoração tem sido acompanhada de justiça?',
 estudo:{
  leitura:'Isaías 1:11-17; Amós 5; Miqueias 6:6-8; Mateus 23:23; Tiago 1:26-27',
  interpretar:[
   {q:'Por que Deus disse para não buscar Betel?',
    ops:['Porque a vida está no Senhor, não num santuário religioso corrompido','Porque Betel ficava longe demais, e a viagem era perigosa para os mais velhos','Porque Betel já tinha sido destruída, e não havia mais altar naquele lugar'],
    com:'Buscai-me e vivei. Mas não busqueis a Betel (Am 5:4-5).', refs:'Am 5:4-6'},
   {q:'Por que Deus rejeitou as festas de Israel?',
    com:'Porque o culto acontecia junto com injustiça e opressão dos pobres (Am 5:12,21-24).', refs:'Am 5:21-24'},
   {q:'O que significa a justiça correr "como ribeiro impetuoso"?',
    ops:['Justiça constante, que não seca, como um rio perene','Justiça rápida e violenta, que derruba tudo, como uma enchente','Justiça que aparece só na estação das chuvas e depois desaparece'],
    com:'Corra, porém, o juízo como as águas, e a justiça, como ribeiro impetuoso (Am 5:24).', refs:'Am 5:24'}
  ],
  comparar:{t:'culto e justiça', passagens:[
    {ref:'Is 1:13,17', t:'Não continueis a trazer ofertas vãs... aprendei a fazer bem.'},
    {ref:'Am 5:24', t:'Corra o juízo como as águas.'},
    {ref:'Mq 6:8', t:'Que pratiques a justiça, e ames a beneficência, e andes humildemente.'}],
   q:'O que essas passagens mostram?',
   com:'Os profetas são unânimes: Deus não aceita culto separado da justiça.'},
  cristo:'Israel cantava nas festas, mas oprimia o pobre. Jesus purificou o templo dizendo que ele tinha virado covil de ladrões (Mt 21:13) e cobrou dos fariseus o mais importante da lei: justiça, misericórdia e fé (Mt 23:23). Ele é o Justo que cumpriu toda justiça e dá ao seu povo um coração que adora em espírito e em verdade.',
  aplicar:['Pergunte-se se há alguma injustiça na sua vida que contradiz a sua adoração.','Pratique um ato de justiça concreto esta semana.']
 }});

/* ===================== Am 6 ===================== */
CAPS.push({...REIS, id:'am-04', title:'Amós 6: ai dos que andam à vontade em Sião', ref:'Am 6',
 scenes:[
  {place:'Camas de marfim', ref:'Am 6:1-6', bg:'palacio', cue:'luto', flags:{gente:RICOS},
   hot:[{n:'marfim',x:300,y:240,label:'O banquete dos despreocupados'}], beats:[
    {nar:'Ai dos que andam à vontade em Sião e dos que estão seguros no monte de Samaria! Dormem em camas de marfim, e se estendem sobre os seus leitos, e comem os cordeiros do rebanho.', ref:'Am 6:1,4'},
    {game:'lacuna', w:'marfim', ops:['palha','pedra']},
    {nar:'Bebem vinho em taças e se ungem com o mais excelente óleo, mas não se afligem pela quebra de José.', ref:'Am 6:6'},
    {game:'texto', q:'O que os ricos não sentiam?', ops:['Tristeza pela ruína do povo (José)','Fome','Frio'], ref:'Am 6:6', tip:'Indiferentes.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os primeiros no cativeiro', ref:'Am 6:7-11', bg:'estrada', cue:'luto', flags:{gente:RICOS},
   hot:[{n:'primeiros',x:300,y:240,label:'Acabou o banquete'}], beats:[
    {nar:'Portanto, agora, irão em cativeiro entre os primeiros que forem levados cativos, e cessarão os festins dos que se estendiam.', ref:'Am 6:7'},
    {game:'lacuna', w:'cativeiro', ops:['banquete','palácio']},
    {game:'texto', q:'O que aconteceria com os ricos despreocupados?', ops:['Seriam os primeiros a ir para o cativeiro','Ficariam mais ricos','Seriam reis'], ref:'Am 6:7', tip:'Os primeiros da mesa, os primeiros da fila.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Cavalos sobre a rocha', ref:'Am 6:12-14', bg:'campo', cue:'luto', flags:{gente:[{...AMOS, x:200}]},
   hot:[{n:'absinto',x:300,y:240,label:'Justiça em veneno'}], beats:[
    {who:'Amós', t:'Poderão correr cavalos sobre os rochedos? Ou lavrar-se-á ali com bois? Mas vós haveis tornado o juízo em fel, e o fruto da justiça, em alosna.', ref:'Am 6:12'},
    {game:'lacuna', w:'fel', ops:['mel','vinho']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Ai dos que andam à vontade em Sião','Dormem em camas de marfim','Bebem vinho em taças','Não se afligem pela quebra de José','Irão entre os primeiros cativos','Tornaram o juízo em fel'], ref:'Am 6', done:'Amós denuncia os ricos de Samaria e Jerusalém, que festejavam em camas de marfim sem se importar com a ruína do povo. Eles seriam os primeiros a ir para o cativeiro. Tinham transformado a justiça em veneno.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ai dos que andam à vontade em Sião', ref:'Am 6:1'}
  ]}
 ],
 notes:{
  marfim:{tipo:'hist', t:'O banquete dos despreocupados', p:['Amós descreve um banquete de luxo, talvez ligado a festas religiosas pagãs (marzeah): camas com incrustações de marfim, cordeiros escolhidos, música improvisada como a de Davi, vinho em tigelas e os melhores perfumes (Am 6:4-6). Placas de marfim do século 8 a.C. foram achadas em Samaria.','O pecado não era só o luxo, mas a indiferença: não se afligiam com a ruína de José, ou seja, do próprio povo (Am 6:6).'], src:'1Rs 22:39; Am 3:15; 6:1-6; Lc 16:19-25.'},
  primeiros:{tipo:'hist', t:'Acabou o banquete', p:['Os que se achavam os primeiros da nação (Am 6:1) seriam os primeiros a ir para o cativeiro (Am 6:7). A ironia é intencional.','Deus jura pela sua própria vida que detesta o orgulho de Jacó e os seus palácios (Am 6:8). Uma nação viria oprimir Israel de norte a sul (Am 6:14). A Assíria levou Israel cativo em 722 a.C. (2Rs 17:6).'], src:'Am 6:7-11,14; 2Rs 17:5-6.'},
  absinto:{tipo:'teo', t:'Justiça em veneno', p:['Amós usa imagens absurdas: cavalos não correm em rochedos, ninguém ara pedra com bois (Am 6:12). Do mesmo jeito, é absurdo transformar a justiça em veneno amargo (fel e absinto), mas foi o que Israel fez.','Eles se gabavam de vitórias pequenas, como tomar Lo-Debar ("coisa nenhuma") e Carnaim ("chifres"), dizendo: pela nossa força conquistamos (Am 6:13). Confiavam em si mesmos, não em Deus.'], src:'Am 5:7; 6:12-14; Lc 12:16-21.'}
 },
 endTitle:'À vontade em Sião', endText:'Amós disse: ai de vocês que vivem despreocupados em Sião e se sentem seguros no monte de Samaria, vocês que se acham os primeiros entre as nações! Vocês dormem em camas de marfim e se espreguiçam nos seus sofás; comem os melhores cordeiros e bezerros; tocam harpa e inventam músicas como Davi; bebem vinho em tigelas e usam os perfumes mais caros, mas não se entristecem com a ruína de José. Por isso, vocês estarão entre os primeiros a ir para o cativeiro, e o banquete dos preguiçosos vai acabar. Será que cavalos correm sobre rochas? Será que alguém ara o rochedo com bois? Mas vocês transformaram a justiça em veneno e o fruto da retidão em amargura.',
 events:[['Ai dos que andam à vontade','Am 6:1'],['Camas de marfim','Am 6:4'],['Vinho em taças','Am 6:6'],['Não se afligem pela quebra de José','Am 6:6'],['Os primeiros cativos','Am 6:7'],['Juízo em fel','Am 6:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Havia um homem rico... e vivia todos os dias regalada e esplendidamente.','Lc 16:19'],['Ai de vós, ricos! Porque já tendes a vossa consolação.','Lc 6:24'],['Chorai com os que choram.','Rm 12:15']]},
 promessa:{t:'Deus vê a indiferença e defende o povo ferido', ref:'Am 6:6'},
 versiculo:{v:'Ai dos que andam à vontade em Sião', ref:'Am 6:1'},
 conversa:['Em que os ricos dormiam? (Am 6:4)','Com o que eles não se afligiam? (Am 6:6)','Quem seria levado primeiro? (Am 6:7)'],
 read:'Leiam Amós 6:1-7 e Lucas 16:19-25. Perguntem: o meu conforto tem me deixado indiferente à dor dos outros?',
 estudo:{
  leitura:'Amós 6; Lucas 12:16-21; 16:19-31; Romanos 12:15; 1 Timóteo 6:17-19',
  interpretar:[
   {q:'Qual era o principal pecado dos ricos em Amós 6?',
    ops:['A indiferença à ruína do povo enquanto viviam no luxo','O costume de ouvir música nas festas em vez de trabalhar com as mãos','A recusa de pagar ao rei os impostos cobrados sobre o vinho e o azeite'],
    com:'Mas não se afligem pela quebra de José (Am 6:6).', refs:'Am 6:1-6'},
   {q:'Que ironia há em Am 6:7?',
    com:'Os que se achavam os primeiros da nação seriam os primeiros a ir para o cativeiro (Am 6:1,7).', refs:'Am 6:1,7'},
   {q:'O que as imagens de cavalos na rocha mostram?',
    ops:['Que transformar a justiça em veneno é tão absurdo quanto arar pedra','Que os cavalos de Israel eram fracos e não serviam para a guerra na montanha','Que os lavradores precisavam de ferramentas melhores para plantar trigo'],
    com:'Mas vós haveis tornado o juízo em fel (Am 6:12).', refs:'Am 6:12'}
  ],
  comparar:{t:'o rico indiferente', passagens:[
    {ref:'Am 6:4,6', t:'Dormem em camas de marfim... mas não se afligem pela quebra de José.'},
    {ref:'Lc 16:19-20', t:'Havia um homem rico... e havia também um mendigo, chamado Lázaro.'},
    {ref:'1Tm 6:17-18', t:'Manda aos ricos... que façam bem, e enriqueçam em boas obras.'}],
   q:'O que essas passagens mostram?',
   com:'A riqueza não é o pecado; a indiferença ao próximo é.'},
  cristo:'Os ricos de Samaria não se afligiam com a ruína do povo. Jesus, sendo rico, se fez pobre por amor (2Co 8:9) e chorou por Jerusalém (Lc 19:41). Ele se compadecia das multidões (Mt 9:36). Na parábola do rico e Lázaro, ele mostrou o perigo de viver no luxo sem ver o pobre na porta (Lc 16:19-31).',
  aplicar:['Ore por um grupo de pessoas sofrendo que você costuma esquecer.','Use parte do seu conforto para aliviar a dor de alguém.']
 }});

/* ===================== Am 7 ===================== */
CAPS.push({...REIS, id:'am-05', title:'Amós 7: o prumo e o sacerdote de Betel', ref:'Am 7',
 scenes:[
  {place:'Senhor, perdoa', ref:'Am 7:1-6', bg:'campo', cue:'alianca', flags:{gente:[{...AMOS, x:200}]},
   hot:[{n:'intercessao',x:300,y:240,label:'O profeta intercede'}], beats:[
    {who:'Amós', t:'Senhor Jeová, perdoa, rogo-te; como se levantará Jacó? Pois ele é pequeno.', ref:'Am 7:2'},
    {game:'lacuna', w:'pequeno', ops:['forte','rico']},
    {nar:'Então, o Senhor se arrependeu disso. Não acontecerá, disse o Senhor.', ref:'Am 7:3'},
    {game:'texto', q:'O que Amós fez ao ver as visões de juízo?', ops:['Intercedeu pedindo perdão para Jacó','Ficou feliz','Fugiu'], ref:'Am 7:2', tip:'O profeta ama o povo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O prumo', ref:'Am 7:7-9', bg:'portas', cue:'luto', flags:{gloria:true},
   hot:[{n:'prumo',x:300,y:240,label:'A medida de Deus'}], beats:[
    {nar:'Eis que o Senhor estava sobre um muro levantado a prumo; e tinha um prumo na mão. Eis que eu porei o prumo no meio do meu povo Israel; nunca mais passarei por ele.', ref:'Am 7:7-8'},
    {game:'lacuna', w:'prumo', ops:['martelo','arado']},
    {game:'texto', q:'O que o prumo mostrava?', ops:['Que Israel estava torto diante da medida de Deus','Que o muro era bonito','Que Israel era reto'], ref:'Am 7:8', tip:'Um fio com peso para medir se a parede está reta.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Eu não sou profeta', ref:'Am 7:10-17', bg:'templo', cue:'luto', flags:{gente:[{...AMOS, x:170},{id:'amazias',nm:'Amazias',k:'old',r:'laD',x:230}]},
   hot:[{n:'amazias',x:300,y:240,label:'Vai-te, ó vidente'}], beats:[
    {nar:'Depois, Amazias disse a Amós: Vai-te, ó vidente, e foge para a terra de Judá. Mas em Betel daqui por diante não profetizes mais, porque é o santuário do rei.', ref:'Am 7:12-13'},
    {who:'Amós', t:'Eu não sou profeta, nem filho de profeta, mas boieiro e cultivador de sicômoros. Mas o Senhor me tirou de após o gado e o Senhor me disse: Vai e profetiza ao meu povo Israel.', ref:'Am 7:14-15'},
    {game:'lacuna', w:'gado', ops:['templo','palácio']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Senhor, perdoa: Jacó é pequeno','O Senhor se arrependeu','O Senhor com um prumo na mão','Amazias: vai-te, ó vidente','Eu não sou profeta, mas boieiro','O Senhor me tirou de após o gado'], ref:'Am 7', done:'Amós intercedeu e Deus suspendeu dois juízos. Mas o prumo mostrou que Israel estava torto. O sacerdote Amazias mandou Amós embora, e o pastor respondeu: não escolhi ser profeta; foi o Senhor quem me chamou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor me tirou de após o gado e o Senhor me disse: Vai e profetiza', ref:'Am 7:15'}
  ]}
 ],
 notes:{
  intercessao:{tipo:'teo', t:'O profeta intercede', p:['Deus mostrou a Amós duas visões de juízo: gafanhotos devorando a colheita e um fogo que consumia o abismo (Am 7:1,4). Nas duas, Amós clamou: perdoa, Senhor! Como Jacó vai sobreviver, se é tão pequeno? (Am 7:2,5).','E o Senhor se arrependeu: isso não acontecerá (Am 7:3,6). O profeta que anunciava o juízo também orava pelo povo, como Moisés (Êx 32:11-14).'], src:'Êx 32:11-14; Am 7:1-6; Tg 5:16.'},
  prumo:{tipo:'teo', t:'A medida de Deus', p:['O prumo é um fio com um peso, usado para ver se uma parede está reta. O Senhor estava junto a um muro construído a prumo, isto é, Israel tinha sido feito reto pela aliança (Am 7:7).','Agora Deus mede o povo com o seu prumo, e ele está torto (Am 7:8). Desta vez Amós não intercede. Os altos de Isaque e a casa de Jeroboão seriam destruídos (Am 7:9).'], src:'2Rs 21:13; Is 28:17; Am 7:7-9.'},
  amazias:{tipo:'hist', t:'Vai-te, ó vidente', p:['Amazias era o sacerdote do santuário real de Betel. Acusou Amós de conspirar contra Jeroboão e mandou que fosse ganhar a vida profetizando em Judá (Am 7:10-13). Betel tinha virado capela do rei, não casa de Deus.','Amós responde que não era profeta de profissão nem de escola de profetas: era boiadeiro e cultivava sicômoros. Foi o Senhor que o chamou (Am 7:14-15). E anuncia o juízo sobre o próprio Amazias (Am 7:16-17).'], src:'1Rs 12:28-33; Am 7:10-17; At 4:18-20; 5:29.'}
 },
 endTitle:'O prumo', endText:'O Senhor mostrou a Amós uma nuvem de gafanhotos devorando a colheita, e Amós clamou: Senhor, perdoa! Como Jacó vai sobreviver? Ele é tão pequeno! E o Senhor desistiu: isso não vai acontecer. Depois mostrou um fogo, e Amós clamou de novo, e o Senhor desistiu outra vez. Então Amós viu o Senhor junto a um muro reto, com um prumo na mão. O Senhor disse: vou colocar um prumo no meio do meu povo Israel; não vou mais deixar passar. Amazias, sacerdote de Betel, disse a Amós: vá embora, vidente! Fuja para Judá e profetize lá; aqui é o santuário do rei. Amós respondeu: eu não sou profeta nem filho de profeta; sou boiadeiro e cuido de sicômoros. Mas o Senhor me tirou de trás do rebanho e me disse: vá e profetize ao meu povo Israel.',
 events:[['Visão dos gafanhotos','Am 7:1'],['Senhor, perdoa','Am 7:2'],['O Senhor se arrependeu','Am 7:3'],['O prumo','Am 7:8'],['Amazias expulsa Amós','Am 7:12'],['O Senhor me tirou de após o gado','Am 7:15']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Mais importa obedecer a Deus do que aos homens.','At 5:29'],['A oração feita por um justo pode muito em seus efeitos.','Tg 5:16'],['Deus escolheu as coisas loucas deste mundo para confundir as sábias.','1Co 1:27']]},
 promessa:{t:'Deus ouve quem intercede pelo povo', ref:'Am 7:3'},
 versiculo:{v:'O Senhor me tirou de após o gado e o Senhor me disse: Vai e profetiza', ref:'Am 7:15'},
 conversa:['O que Amós pediu nas duas primeiras visões? (Am 7:2)','O que o Senhor tinha na mão? (Am 7:7)','Quem mandou Amós embora de Betel? (Am 7:12)'],
 read:'Leiam Amós 7:1-9,14-15. Perguntem: eu oro pelas pessoas que estão sob o juízo de Deus? E obedeço ao chamado de Deus mesmo quando me mandam calar?',
 estudo:{
  leitura:'Êxodo 32:11-14; Amós 7; Atos 4:13-20; 5:27-29; 1 Coríntios 1:26-29',
  interpretar:[
   {q:'O que as duas primeiras visões mostram sobre Amós?',
    ops:['Que ele amava o povo e intercedia, mesmo anunciando juízo','Que ele não se importava com o povo e queria o juízo o quanto antes','Que ele tinha medo do rei e por isso pediu a Deus outra missão'],
    com:'Senhor Jeová, perdoa, rogo-te; como se levantará Jacó? (Am 7:2).', refs:'Am 7:1-6'},
   {q:'O que representa o prumo?',
    com:'A medida reta de Deus pela qual Israel foi avaliado e achado torto (Am 7:7-8).', refs:'Am 7:7-9'},
   {q:'Qual foi a defesa de Amós diante de Amazias?',
    ops:['Que foi o Senhor quem o chamou, não uma escolha profissional','Que o rei de Judá o tinha mandado a Betel com uma carta e uma ordem','Que ele era filho de profeta e tinha estudado desde menino para isso'],
    com:'O Senhor me tirou de após o gado e o Senhor me disse: Vai e profetiza (Am 7:15).', refs:'Am 7:14-15'}
  ],
  comparar:{t:'chamados por Deus', passagens:[
    {ref:'Am 7:15', t:'O Senhor me tirou de após o gado.'},
    {ref:'At 4:13', t:'Sabendo que eram homens sem letras e indoutos, se maravilharam.'},
    {ref:'1Co 1:27', t:'Deus escolheu as coisas loucas deste mundo para confundir as sábias.'}],
   q:'O que essas passagens mostram?',
   com:'Deus chama gente simples e lhe dá coragem para falar.'},
  cristo:'Amós intercedeu pelo povo pequeno e foi rejeitado pelo sacerdote de Betel. Jesus intercede por nós continuamente (Hb 7:25) e também foi rejeitado pelos líderes religiosos. Ele é o prumo perfeito: o único reto diante de Deus, e por meio dele os tortos são endireitados.',
  aplicar:['Interceda hoje por sua cidade ou nação.','Obedeça a algo que Deus pediu a você, mesmo que alguém tente calá-lo.']
 }});

/* ===================== Am 8 ===================== */
CAPS.push({...REIS, id:'am-06', title:'Amós 8: fome de ouvir as palavras do Senhor', ref:'Am 8',
 scenes:[
  {place:'Um cesto de frutos de verão', ref:'Am 8:1-3', bg:'campo', cue:'luto', flags:{gente:[{...AMOS, x:200}]},
   hot:[{n:'cesto',x:300,y:240,label:'Verão e fim'}], beats:[
    {nar:'Assim me fez ver o Senhor Jeová: eis aqui um cesto de frutos do verão. E disse: Que vês, Amós? E eu disse: Um cesto de frutos do verão. Então, o Senhor me disse: Chegou o fim sobre o meu povo Israel.', ref:'Am 8:1-2'},
    {game:'lacuna', w:'verão', ops:['inverno','trigo']},
    {game:'texto', q:'O que o cesto de frutos maduros significava?', ops:['Que tinha chegado o fim para Israel','Uma boa colheita','Uma festa'], ref:'Am 8:2', tip:'Fruta madura demais.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Balanças enganosas', ref:'Am 8:4-10', bg:'portas', cue:'luto', flags:{gente:RICOS},
   hot:[{n:'balancas',x:300,y:240,label:'Quando passará o sábado?'}], beats:[
    {nar:'Ouvi isto, vós que anelais o abatimento do necessitado, dizendo: Quando passará a lua nova, para vendermos o grão, e o sábado, para abrirmos os celeiros, diminuindo o efa, e aumentando o siclo, e procedendo dolosamente com balanças enganosas?', ref:'Am 8:4-5'},
    {game:'lacuna', w:'sábado', ops:['inverno','reino']},
    {game:'texto', q:'Por que os comerciantes queriam que o sábado acabasse?', ops:['Para voltar a vender e enganar no peso','Para descansar mais','Para ir ao templo'], ref:'Am 8:5', tip:'O coração estava no lucro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A fome da Palavra', ref:'Am 8:11-14', bg:'deserto', cue:'luto', flags:{gente:POVO},
   hot:[{n:'fome',x:300,y:240,label:'Correrão por toda parte'}], beats:[
    {who:'Amós', t:'Eis que vêm dias, diz o Senhor Jeová, em que enviarei fome sobre a terra; não fome de pão, nem sede de água, mas de ouvir as palavras do Senhor.', ref:'Am 8:11'},
    {game:'lacuna', w:'palavras', ops:['canções','notícias']},
    {nar:'E irão errantes de um mar até outro mar e do Norte até ao Oriente; correrão por toda parte, buscando a palavra do Senhor, e não a acharão.', ref:'Am 8:12'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Um cesto de frutos do verão','Chegou o fim sobre Israel','Quando passará o sábado?','Balanças enganosas','Fome de ouvir as palavras do Senhor','Buscarão a palavra e não a acharão'], ref:'Am 8', done:'O cesto de frutas maduras anunciava o fim. Os comerciantes contavam as horas para o sábado acabar e voltar a roubar no peso. Por isso viria o pior juízo: fome de ouvir a palavra de Deus, que eles tinham desprezado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não fome de pão, nem sede de água, mas de ouvir as palavras do Senhor', ref:'Am 8:11'}
  ]}
 ],
 notes:{
  cesto:{tipo:'hist', t:'Verão e fim', p:['Em hebraico há um jogo de palavras: "qayits" (frutos de verão) e "qets" (fim) soam parecido (Am 8:1-2). O cesto de frutas maduras, que logo apodrecem, era um sinal de que Israel estava maduro para o juízo.','Os cânticos do templo virariam lamentos, e haveria muitos cadáveres (Am 8:3). O tempo da paciência tinha chegado ao fim.'], src:'Jr 1:11-12; Am 8:1-3.'},
  balancas:{tipo:'hist', t:'Quando passará o sábado?', p:['Os comerciantes guardavam a lua nova e o sábado só por fora, contando as horas para reabrir as vendas (Am 8:5). Diminuíam o efa (a medida do grão), aumentavam o siclo (o peso do preço) e usavam balanças falsas.','Ainda vendiam o refugo do trigo e compravam pobres por um par de sandálias (Am 8:6). A lei condenava pesos falsos (Dt 25:13-16; Pv 11:1). Deus jurou não esquecer essas obras (Am 8:7).'], src:'Lv 19:35-36; Dt 25:13-16; Pv 11:1; Am 8:4-10.'},
  fome:{tipo:'teo', t:'Correrão por toda parte', p:['O pior juízo não é a falta de pão, mas a falta da palavra de Deus (Am 8:11). Israel tinha mandado os profetas se calarem (Am 2:12; 7:12-13); agora Deus mesmo ficaria em silêncio.','O povo correria de mar a mar procurando uma palavra do Senhor, e não acharia (Am 8:12). Como nos dias de Samuel, quando a palavra era rara (1Sm 3:1). Jesus disse: nem só de pão viverá o homem, mas de toda palavra que sai da boca de Deus (Mt 4:4; Dt 8:3).'], src:'Dt 8:3; 1Sm 3:1; Am 8:11-14; Mt 4:4.'}
 },
 endTitle:'Fome da Palavra', endText:'O Senhor mostrou a Amós um cesto de frutas maduras e perguntou: o que você está vendo, Amós? Ele respondeu: um cesto de frutas maduras. E o Senhor disse: chegou o fim para o meu povo Israel. Ouçam, vocês que pisam os necessitados e exterminam os pobres da terra, dizendo: quando vai passar a lua nova e o sábado, para voltarmos a vender trigo, diminuindo a medida, aumentando o preço e enganando com balanças falsas? O Senhor jurou: nunca me esquecerei do que eles fizeram. Vêm dias, diz o Senhor, em que enviarei fome à terra: não fome de pão nem sede de água, mas fome de ouvir as palavras do Senhor. As pessoas vão andar de um mar a outro, do norte ao leste, procurando a palavra do Senhor, e não a encontrarão.',
 events:[['Um cesto de frutos do verão','Am 8:1'],['Chegou o fim','Am 8:2'],['Quando passará o sábado?','Am 8:5'],['Balanças enganosas','Am 8:5'],['Fome da palavra do Senhor','Am 8:11'],['Buscarão e não acharão','Am 8:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Nem só de pão viverá o homem, mas de toda a palavra que sai da boca de Deus.','Mt 4:4'],['Senhor, para quem iremos nós? Tu tens as palavras da vida eterna.','Jo 6:68'],['Bem-aventurados os que têm fome e sede de justiça.','Mt 5:6']]},
 promessa:{t:'A palavra de Deus é mais necessária que o pão', ref:'Am 8:11'},
 versiculo:{v:'Não fome de pão, nem sede de água, mas de ouvir as palavras do Senhor', ref:'Am 8:11'},
 conversa:['O que havia no cesto que Amós viu? (Am 8:1)','Por que os comerciantes queriam o fim do sábado? (Am 8:5)','De que seria a fome que viria? (Am 8:11)'],
 read:'Leiam Amós 8:11-12 e Mateus 4:4. Perguntem: eu valorizo a Palavra de Deus enquanto ela está ao meu alcance?',
 estudo:{
  leitura:'Deuteronômio 8:1-3; 25:13-16; 1 Samuel 3:1; Amós 8; Mateus 4:1-4; João 6:66-69',
  interpretar:[
   {q:'Que jogo de palavras há na visão do cesto?',
    ops:['Frutos de verão (qayits) e fim (qets) soam parecido','Figos (teenim) e fome (raav) são escritos com as mesmas letras','Cesto (kelub) e rei (melek) têm quase o mesmo som em hebraico'],
    com:'Um cesto de frutos do verão... Chegou o fim sobre o meu povo Israel (Am 8:1-2).', refs:'Am 8:1-2'},
   {q:'Como os comerciantes mostravam o seu coração?',
    com:'Guardavam o sábado por fora, mas contavam as horas para voltar a enganar no peso e explorar os pobres (Am 8:4-6).', refs:'Am 8:4-6'},
   {q:'Por que a fome da palavra é o pior juízo?',
    ops:['Porque sem a palavra de Deus não há vida nem direção','Porque sem pregadores as festas ficam menos bonitas','Porque a falta de pão nunca faz mal de verdade ao povo'],
    com:'Não fome de pão, nem sede de água, mas de ouvir as palavras do Senhor (Am 8:11).', refs:'Am 8:11-12; Dt 8:3'}
  ],
  comparar:{t:'viver da palavra', passagens:[
    {ref:'Dt 8:3', t:'O homem não viverá só de pão, mas de tudo o que sai da boca do Senhor.'},
    {ref:'Am 8:11', t:'Fome... de ouvir as palavras do Senhor.'},
    {ref:'Jo 6:68', t:'Tu tens as palavras da vida eterna.'}],
   q:'O que essas passagens mostram?',
   com:'A palavra de Deus é o alimento verdadeiro, e Jesus é quem a tem e a é.'},
  cristo:'Amós anunciou uma fome da palavra do Senhor. Depois de Malaquias, Israel ficou séculos sem nova profecia. Então veio Jesus, a Palavra que se fez carne (Jo 1:14). Pedro disse: para quem iremos? Tu tens as palavras da vida eterna (Jo 6:68). Quem tem fome dele é saciado.',
  aplicar:['Separe tempo diário para "comer" a Palavra de Deus.','Seja honesto no trabalho e nos negócios: Deus vê as balanças.']
 }});

/* ===================== Am 9 ===================== */
CAPS.push({...REIS, id:'am-07', title:'Amós 9: levantarei o tabernáculo de Davi', ref:'Am 9',
 scenes:[
  {place:'O Senhor junto ao altar', ref:'Am 9:1-4', bg:'templo', cue:'luto', flags:{gloria:true},
   hot:[{n:'altar3',x:300,y:240,label:'Ninguém escapa'}], beats:[
    {nar:'Vi o Senhor, que estava em pé junto ao altar. Ainda que cavem até ao inferno, a minha mão os tirará dali; e, se subirem ao céu, dali os farei descer.', ref:'Am 9:1-2'},
    {game:'lacuna', w:'altar', ops:['trono','monte']},
    {game:'texto', q:'Alguém poderia se esconder do juízo de Deus?', ops:['Não, nem no fundo da terra nem no céu','Sim, no mar','Sim, no Carmelo'], ref:'Am 9:2-3', tip:'Compare com Salmo 139.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como se sacode grão na peneira', ref:'Am 9:5-10', bg:'campo', cue:'luto', flags:{gente:POVO},
   hot:[{n:'peneira',x:300,y:240,label:'Nem um grão cairá'}], beats:[
    {nar:'Porque eis que darei ordens e sacudirei a casa de Israel em todas as nações, assim como se sacode grão no crivo, sem que caia sobre a terra um só grão.', ref:'Am 9:9'},
    {game:'lacuna', w:'crivo', ops:['forno','poço']},
    {game:'texto', q:'O que a imagem da peneira ensina?', ops:['Deus julga, mas preserva cada grão fiel','Todos seriam perdidos','Ninguém seria julgado'], ref:'Am 9:8-9', tip:'Não destruirei de todo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A tenda de Davi', ref:'Am 9:11-15', bg:'campina', cue:'alianca', flags:{gloria:true, gente:POVO},
   hot:[{n:'tenda',x:300,y:240,label:'Tiago citou em Jerusalém'}], beats:[
    {who:'Amós', t:'Naquele dia, tornarei a levantar o tabernáculo de Davi, que está caído, e repararei as suas brechas, e tornarei a levantar as suas ruínas, e as edificarei como nos dias da antiguidade.', ref:'Am 9:11'},
    {game:'lacuna', w:'Davi', ops:['Saul','Acabe']},
    {nar:'E os plantarei na sua terra, e não serão mais arrancados da sua terra que lhes dei, diz o Senhor, teu Deus.', ref:'Am 9:15'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['O Senhor em pé junto ao altar','Ninguém escapará','Sacudirei Israel como grão no crivo','Não cairá um só grão','Levantarei o tabernáculo de Davi','Não serão mais arrancados da sua terra'], ref:'Am 9', done:'Amós termina com juízo e esperança. Ninguém escapa de Deus, mas ele peneira o povo sem perder um grão fiel. Depois, levanta de novo a tenda caída de Davi e planta o seu povo para sempre.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Tornarei a levantar o tabernáculo de Davi, que está caído', ref:'Am 9:11'}
  ]}
 ],
 notes:{
  altar3:{tipo:'teo', t:'Ninguém escapa', p:['A última visão: o Senhor de pé junto ao altar, provavelmente o de Betel, mandando ferir os capitéis até o templo desabar (Am 9:1). O lugar do culto falso vira lugar do juízo.','Ninguém escaparia: nem no Sheol, nem no céu, nem no topo do Carmelo, nem no fundo do mar (Am 9:2-3). O Salmo 139 usa as mesmas imagens como consolo: não há lugar onde Deus não esteja (Sl 139:7-10).'], src:'Sl 139:7-12; Am 9:1-6; Hb 4:13.'},
  peneira:{tipo:'teo', t:'Nem um grão cairá', p:['Deus pergunta: vocês não são para mim como os etíopes? Fui eu que tirei Israel do Egito, mas também os filisteus de Caftor e os sírios de Quir (Am 9:7). Israel não podia contar com a escolha como garantia automática.','Mas Deus não destruiria a casa de Jacó por completo (Am 9:8). Ele peneiraria o povo entre as nações, e nem um grão verdadeiro cairia no chão (Am 9:9). Os pecadores que diziam "o mal não nos alcançará" seriam os que cairiam (Am 9:10).'], src:'Am 9:7-10; Lc 22:31-32; Rm 11:1-5.'},
  tenda:{tipo:'teo', t:'Tiago citou em Jerusalém', p:['O livro mais duro termina com a promessa mais bonita: Deus levantará a tenda caída de Davi, a dinastia que estava em ruínas, e ela possuirá "todas as nações que são chamadas pelo meu nome" (Am 9:11-12).','No concílio de Jerusalém, Tiago citou Am 9:11-12 para mostrar que a entrada dos gentios na igreja cumpria esta profecia (At 15:13-18). Depois vem a fartura: o lavrador alcança o que ceifa, os montes destilam vinho, e o povo é plantado para nunca mais ser arrancado (Am 9:13-15).'], src:'2Sm 7:12-16; Am 9:11-15; At 15:13-18; Lc 1:32-33.'}
 },
 endTitle:'A tenda de Davi', endText:'Amós viu o Senhor de pé junto ao altar, dizendo: ainda que cavem até as profundezas, a minha mão os tirará de lá; ainda que subam ao céu, de lá os farei descer. Mas não destruirei totalmente a casa de Jacó. Vou sacudir Israel entre as nações como se sacode o trigo na peneira, e nenhum grão verdadeiro cairá no chão. Naquele dia, levantarei a tenda caída de Davi; consertarei as suas brechas, reconstruirei as suas ruínas e a farei como era antes, para que o meu povo possua o restante de Edom e todas as nações que levam o meu nome. Vêm dias em que o que ara alcançará o que colhe, e os montes destilarão vinho. Plantarei o meu povo na sua terra, e eles nunca mais serão arrancados da terra que eu lhes dei, diz o Senhor, o seu Deus.',
 events:[['O Senhor junto ao altar','Am 9:1'],['Ninguém escapará','Am 9:2'],['Grão no crivo','Am 9:9'],['O tabernáculo de Davi','Am 9:11'],['Todas as nações chamadas pelo nome','Am 9:12'],['Nunca mais arrancados','Am 9:15']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Depois disto, voltarei e reedificarei o tabernáculo de Davi, que está caído.','At 15:16'],['O Senhor Deus lhe dará o trono de Davi, seu pai.','Lc 1:32'],['Simão, Simão, eis que Satanás vos pediu para vos cirandar como trigo. Mas eu roguei por ti.','Lc 22:31-32']]},
 promessa:{t:'Deus levantará a tenda caída de Davi', ref:'Am 9:11'},
 versiculo:{v:'Tornarei a levantar o tabernáculo de Davi, que está caído', ref:'Am 9:11'},
 conversa:['Onde Amós viu o Senhor? (Am 9:1)','O que acontece com os grãos na peneira? (Am 9:9)','O que Deus promete levantar? (Am 9:11)'],
 read:'Leiam Amós 9:11-15 e Atos 15:13-18. Perguntem: como a promessa da tenda de Davi alcançou também a mim?',
 estudo:{
  leitura:'2 Samuel 7:12-16; Salmo 139:7-12; Amós 9; Lucas 1:30-33; Atos 15:12-18',
  interpretar:[
   {q:'O que a visão de Am 9:1-4 ensina?',
    ops:['Que ninguém pode se esconder de Deus','Que só os reis serão julgados por Deus','Que no fundo do mar há segurança'],
    com:'Ainda que cavem até ao inferno, a minha mão os tirará dali (Am 9:2).', refs:'Am 9:1-4'},
   {q:'O que significa a imagem da peneira?',
    com:'Que Deus julgaria e espalharia Israel, mas preservaria cada grão fiel (Am 9:8-9).', refs:'Am 9:8-10'},
   {q:'Como Tiago usou Am 9:11-12?',
    ops:['Para mostrar que os gentios entrando na igreja cumpriam a profecia','Para mostrar que os gentios precisavam primeiro ser circuncidados na lei','Para mostrar que a igreja devia voltar a oferecer sacrifícios em Jerusalém'],
    com:'Reedificarei o tabernáculo de Davi... para que o resto dos homens busque ao Senhor (At 15:16-17).', refs:'At 15:13-18'}
  ],
  comparar:{t:'a casa de Davi', passagens:[
    {ref:'2Sm 7:16', t:'O teu trono será firme para sempre.'},
    {ref:'Am 9:11', t:'Tornarei a levantar o tabernáculo de Davi, que está caído.'},
    {ref:'Lc 1:32', t:'O Senhor Deus lhe dará o trono de Davi, seu pai.'}],
   q:'O que essas passagens mostram?',
   com:'A promessa a Davi parecia caída, mas Deus a levantou em Jesus.'},
  cristo:'A tenda de Davi estava caída, mas Deus prometeu levantá-la. Jesus é o Filho de Davi que recebeu o trono do seu pai (Lc 1:32). Com a sua ressurreição, a casa de Davi se levantou, e as nações passaram a ser chamadas pelo nome do Senhor (At 15:16-17). Ele planta o seu povo para nunca mais ser arrancado (Jo 10:28).',
  aplicar:['Agradeça a Deus porque, em Cristo, você faz parte das "nações chamadas pelo seu nome".','Confie que Deus preserva você, como o grão na peneira.']
 }});

})();
