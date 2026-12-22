/* Jeremias por blocos, lote 1: Jr 1 – 10. */
window.CAPS = window.CAPS || [];
(function(){
const JUDA = {era:'juda', eraName:'Judá sozinho: de Ezequias à queda de Jerusalém'};
const JER = {id:'jeremias', nm:'Jeremias', r:'laA'};
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judia',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',r:'laA',x:230},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:290}];

/* ===================== Jr 1 ===================== */
CAPS.push({...JUDA, id:'jr-01', title:'Jeremias 1: antes que te formasse no ventre', ref:'Jr 1',
 scenes:[
  {place:'Anatote', ref:'Jr 1:1-8', bg:'campo', cue:'sonho', flags:{gente:[{...JER, x:200}]},
   hot:[{n:'chamado',x:300,y:240,label:'Um jovem de família sacerdotal'}], beats:[
    {nar:'Palavras de Jeremias, filho de Hilquias, dos sacerdotes que estavam em Anatote. Antes que te formasse no ventre, te conheci, e, antes que saísses da madre, te santifiquei; às nações te dei por profeta.', ref:'Jr 1:1,5'},
    {who:'Jeremias', t:'Ah! Senhor Jeová! Eis que não sei falar; porque sou uma criança.', ref:'Jr 1:6'},
    {game:'lacuna', w:'criança', ops:['rei','soldado']},
    {game:'texto', q:'Quando Deus conheceu e separou Jeremias?', ops:['Antes que ele fosse formado no ventre','Quando ele ficou adulto','Depois de um milagre'], ref:'Jr 1:5', tip:'Deus o conhecia antes de nascer.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'As palavras na tua boca', ref:'Jr 1:9-10', bg:'ceu', cue:'alianca', flags:{gloria:true, gente:[{...JER, x:200}]},
   hot:[{n:'boca',x:300,y:240,label:'Arrancar e plantar'}], beats:[
    {nar:'E estendeu o Senhor a mão, e tocou-me na boca; e disse-me o Senhor: Eis que ponho as minhas palavras na tua boca. Olha, ponho-te neste dia sobre as nações e sobre os reinos, para arrancares, e para derribares, e para edificares e para plantares.', ref:'Jr 1:9-10'},
    {game:'lacuna', w:'boca', ops:['mão','cabeça']},
    {game:'texto', q:'O que Deus pôs na boca de Jeremias?', ops:['As suas palavras','Uma brasa','Mel'], ref:'Jr 1:9', tip:'A mensagem vinha de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A vara de amendoeira', ref:'Jr 1:11-19', bg:'campina', cue:'alianca', flags:{gente:[{...JER, x:200}]},
   hot:[{n:'amendoeira',x:300,y:240,label:'A árvore que vigia'}], beats:[
    {nar:'Que é que vês, Jeremias? E eu disse: Vejo uma vara de amendoeira. Disse-me o Senhor: Viste bem, porque eu velo sobre a minha palavra para a cumprir.', ref:'Jr 1:11-12'},
    {game:'lacuna', w:'amendoeira', ops:['figueira','oliveira']},
    {nar:'E pelejarão contra ti, mas não prevalecerão contra ti; porque eu sou contigo, diz o Senhor, para te livrar.', ref:'Jr 1:19'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Antes que te formasse no ventre, te conheci','Às nações te dei por profeta','Não sei falar, sou uma criança','Ponho as minhas palavras na tua boca','Vejo uma vara de amendoeira','Eu sou contigo para te livrar'], ref:'Jr 1', done:'Deus chamou o jovem Jeremias antes do seu nascimento, pôs as suas palavras na boca dele e prometeu estar com ele. A palavra de Deus sempre se cumpre.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Antes que te formasse no ventre, te conheci', ref:'Jr 1:5'}
  ]}
 ],
 notes:{
  chamado:{tipo:'hist', t:'Um jovem de família sacerdotal', p:['Jeremias era de uma família de sacerdotes de Anatote, uma aldeia a cerca de 5 km de Jerusalém (Jr 1:1). Foi chamado no 13º ano do rei Josias (627 a.C.) e profetizou por cerca de 40 anos, até depois da queda de Jerusalém em 586 a.C. (Jr 1:2-3).','Deus o conhecia e o separou antes do nascimento (Jr 1:5). Jeremias se achava jovem demais, mas Deus respondeu: não digas que és criança, porque irás a todos a quem eu te enviar (Jr 1:6-7).'], src:'2Rs 22–25; Jr 1:1-8; Sl 139:13-16; Gl 1:15.'},
  boca:{tipo:'teo', t:'Arrancar e plantar', p:['Deus tocou a boca de Jeremias e pôs nela as suas palavras (Jr 1:9), como tinha prometido a Moisés sobre o profeta futuro (Dt 18:18).','A missão teria seis verbos: quatro de destruição (arrancar, derribar, destruir, arruinar) e dois de construção (edificar, plantar) (Jr 1:10). Primeiro o juízo, depois a restauração.'], src:'Dt 18:18; Is 6:7; Jr 1:9-10; 31:28.'},
  amendoeira:{tipo:'hist', t:'A árvore que vigia', p:['Em hebraico, amendoeira é "shaqed", e vigiar é "shoqed": um jogo de palavras (Jr 1:11-12). A amendoeira é a primeira árvore a florir, como se ficasse acordada no fim do inverno. Assim Deus vigia a sua palavra para cumpri-la.','A segunda visão, uma panela fervendo vinda do norte, anunciava o ataque da Babilônia (Jr 1:13-16). Jeremias seria uma cidade forte, uma coluna de ferro: lutariam contra ele, mas não venceriam (Jr 1:18-19).'], src:'Nm 17:8; Jr 1:11-19; Is 55:10-11.'}
 },
 endTitle:'Antes do ventre', endText:'Jeremias era filho de um sacerdote de Anatote, e a palavra do Senhor veio a ele no tempo do rei Josias. Deus lhe disse: antes de formar você no ventre, eu o conheci; antes de você nascer, eu o separei e o nomeei profeta para as nações. Jeremias respondeu: ah, Senhor Deus, eu não sei falar, sou muito jovem. Mas Deus disse: não diga que é jovem; você irá aonde eu mandar e falará o que eu ordenar; não tenha medo, porque estou com você. Então o Senhor tocou a sua boca: coloquei as minhas palavras na sua boca. Deus lhe mostrou um ramo de amendoeira: eu estou vigiando para cumprir a minha palavra. Lutarão contra você, mas não vencerão, porque estou com você.',
 events:[['Jeremias de Anatote','Jr 1:1'],['Antes do ventre te conheci','Jr 1:5'],['Sou uma criança','Jr 1:6'],['As palavras na tua boca','Jr 1:9'],['A vara de amendoeira','Jr 1:11'],['Eu sou contigo','Jr 1:19']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Aprouve a Deus, que desde o ventre de minha mãe me separou.','Gl 1:15'],['Ninguém despreze a tua mocidade.','1Tm 4:12'],['Não deixes de falar, porque eu sou contigo.','At 18:9-10']]},
 promessa:{t:'Deus vela sobre a sua palavra para a cumprir', ref:'Jr 1:12'},
 versiculo:{v:'Antes que te formasse no ventre, te conheci', ref:'Jr 1:5'},
 conversa:['Quando Deus conheceu Jeremias? (Jr 1:5)','Qual foi a desculpa de Jeremias? (Jr 1:6)','O que a vara de amendoeira ensina? (Jr 1:12)'],
 read:'Leiam Jeremias 1:4-10 e 1 Timóteo 4:12. Perguntem: para que Deus pode me usar, mesmo sendo jovem ou fraco?',
 estudo:{
  leitura:'2 Reis 22:1-2; Salmo 139:13-16; Jeremias 1; Atos 18:9-10; Gálatas 1:15-16; 1 Timóteo 4:12',
  interpretar:[
   {q:'O que Jr 1:5 ensina sobre a vida antes do nascimento?',
    ops:['Que Deus já conhece e tem planos para a pessoa no ventre','Que a alma de Jeremias já tinha vivido antes em outro corpo na terra','Que Deus só passa a conhecer a pessoa no dia em que ela nasce'],
    com:'Antes que te formasse no ventre, te conheci (Jr 1:5).', refs:'Jr 1:5; Sl 139:13-16'},
   {q:'Como Deus respondeu à desculpa de Jeremias?',
    com:'Disse que ele iria aonde fosse mandado, tocou a sua boca e prometeu estar com ele (Jr 1:7-9).', refs:'Jr 1:6-9'},
   {q:'O que a vara de amendoeira significa?',
    ops:['Que Deus vigia para cumprir a sua palavra','Que Jeremias devia plantar amendoeiras em Judá','Que Deus castigaria o povo com uma vara'],
    com:'Eu velo sobre a minha palavra para a cumprir (Jr 1:12).', refs:'Jr 1:11-12'}
  ],
  comparar:{t:'chamados por Deus', passagens:[
    {ref:'Êx 4:10', t:'Ah! Senhor! Eu não sou homem eloquente.'},
    {ref:'Jr 1:6', t:'Eis que não sei falar; porque sou uma criança.'},
    {ref:'2Co 12:9', t:'O meu poder se aperfeiçoa na fraqueza.'}],
   q:'O que essas passagens mostram?',
   com:'Deus chama pessoas que se sentem fracas e as capacita com a sua presença.'},
  cristo:'Deus conheceu Jeremias antes do ventre e pôs as suas palavras na boca dele. Jesus é o Profeta maior: as palavras que ele falou eram do Pai (Jo 12:49), e ele mesmo é a Palavra feita carne (Jo 1:14). Como Jeremias, Jesus foi rejeitado pelo seu povo, mas ninguém prevaleceu contra ele.',
  aplicar:['Agradeça a Deus porque ele conhecia você antes de você nascer.','Diante de uma tarefa difícil, lembre: "eu sou contigo".']
 }});

/* ===================== Jr 2 ===================== */
CAPS.push({...JUDA, id:'jr-02', title:'Jeremias 2: a fonte das águas vivas e as cisternas rotas', ref:'Jr 2',
 scenes:[
  {place:'O amor do teu noivado', ref:'Jr 2:1-8', bg:'deserto', cue:'alianca', flags:{gente:[{...JER, x:200}]},
   hot:[{n:'noivado',x:300,y:240,label:'Quando me seguias no deserto'}], beats:[
    {nar:'Lembro-me de ti, da beneficência da tua mocidade, e do amor dos teus desposórios, quando andavas após mim no deserto.', ref:'Jr 2:2'},
    {game:'lacuna', w:'deserto', ops:['palácio','mar']},
    {nar:'Que injustiça acharam vossos pais em mim, para se afastarem de mim, indo após a vaidade e tornando-se levianos?', ref:'Jr 2:5'},
    {game:'texto', q:'De que Deus se lembra em Jr 2:2?', ops:['Do amor do povo no começo, no deserto','Das riquezas de Salomão','Das guerras de Davi'], ref:'Jr 2:2', tip:'Como um noivado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Dois males', ref:'Jr 2:9-19', bg:'campo', cue:'luto', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'cisternas',x:300,y:240,label:'Fonte ou cisterna'}], beats:[
    {who:'Jeremias', t:'Porque o meu povo fez duas maldades: a mim me deixaram, o manancial de águas vivas, e cavaram cisternas, cisternas rotas, que não retêm as águas.', ref:'Jr 2:13'},
    {game:'lacuna', w:'cisternas', ops:['torres','casas']},
    {game:'texto', q:'Quais foram os dois males do povo?', ops:['Deixar a fonte viva e cavar cisternas rotas','Plantar e colher','Orar e jejuar'], ref:'Jr 2:13', tip:'Trocaram o que sacia pelo que vaza.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como a jumenta do deserto', ref:'Jr 2:20-37', bg:'tendas', cue:'luto', flags:{gente:POVO.slice(1,4)},
   hot:[{n:'vide',x:300,y:240,label:'A vide nobre que degenerou'}], beats:[
    {nar:'Eu mesmo te plantei como vide excelente, uma semente inteiramente fiel; como, pois, te tornaste para mim uma planta degenerada? Ainda que te laves com salitre, a tua iniquidade está gravada diante de mim.', ref:'Jr 2:21-22'},
    {game:'lacuna', w:'vide', ops:['cedro','palmeira']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['O amor dos teus desposórios no deserto','Que injustiça acharam em mim?','Deixaram o manancial de águas vivas','Cavaram cisternas rotas','Te plantei como vide excelente','Ainda que te laves com salitre'], ref:'Jr 2', done:'Deus lembra o amor do começo e acusa o povo de trocar a fonte de águas vivas por cisternas rachadas. Nenhum sabão humano lava essa culpa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'A mim me deixaram, o manancial de águas vivas, e cavaram cisternas rotas', ref:'Jr 2:13'}
  ]}
 ],
 notes:{
  noivado:{tipo:'teo', t:'Quando me seguias no deserto', p:['Deus fala como um marido traído que lembra o começo do casamento: no deserto, Israel o seguia com amor, e ele o protegia (Jr 2:2-3).','Mas o povo se afastou sem motivo: que mal encontraram em mim? (Jr 2:5). Até os sacerdotes e profetas deixaram de buscar o Senhor (Jr 2:8). Jesus diria à igreja de Éfeso: deixaste o teu primeiro amor (Ap 2:4).'], src:'Êx 19:4-6; Os 2:14-15; Jr 2:1-8; Ap 2:4-5.'},
  cisternas:{tipo:'hist', t:'Fonte ou cisterna', p:['Em Israel, a água de fonte corrente era a melhor. A cisterna era um buraco cavado na rocha para guardar água da chuva; se rachava, a água escapava (Jr 2:13).','Trocar Deus por ídolos e alianças com o Egito e a Assíria era como deixar uma fonte e cavar um buraco rachado (Jr 2:13,18). Os povos pagãos nem mudavam de deuses; Israel trocou a sua Glória (Jr 2:11).'], src:'Sl 36:9; Jr 2:9-19; 17:13; Jo 4:10-14.'},
  vide:{tipo:'teo', t:'A vide nobre que degenerou', p:['Deus plantou Israel como uma videira da melhor semente, mas ela virou uma planta selvagem (Jr 2:21; Is 5:2). Nenhuma lavagem humana tira a mancha: ainda que te laves com salitre e muito sabão (Jr 2:22).','O povo corria atrás de ídolos como uma jumenta selvagem no cio e dizia à madeira: tu és meu pai (Jr 2:24,27). Mas na hora da angústia clamava: levanta-te e salva-nos (Jr 2:27).'], src:'Is 5:1-7; Jr 2:20-37; Jo 15:1-5; 1Jo 1:7.'}
 },
 endTitle:'A fonte e as cisternas', endText:'Deus mandou Jeremias dizer a Jerusalém: eu me lembro do amor da sua juventude, de quando você era como uma noiva e me seguia pelo deserto. Que mal os seus pais acharam em mim para se afastarem e correrem atrás de ídolos inúteis? Nem os sacerdotes perguntavam: onde está o Senhor? Nenhuma nação troca os seus deuses, que nem são deuses; mas o meu povo trocou a sua Glória por algo sem valor. O meu povo fez dois males: abandonou a mim, a fonte de água viva, e cavou cisternas rachadas, que não seguram água. Eu o plantei como videira da melhor semente; como virou uma planta selvagem? Mesmo que você se lave com muito sabão, a mancha da sua culpa continua diante de mim.',
 events:[['O amor do noivado','Jr 2:2'],['Que injustiça acharam em mim?','Jr 2:5'],['Trocaram a sua Glória','Jr 2:11'],['O manancial de águas vivas','Jr 2:13'],['A vide excelente','Jr 2:21'],['Lavar com salitre','Jr 2:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Aquele que beber da água que eu lhe der nunca terá sede.','Jo 4:14'],['Tenho, porém, contra ti que deixaste a tua primeira caridade.','Ap 2:4'],['O sangue de Jesus Cristo... nos purifica de todo pecado.','1Jo 1:7']]},
 promessa:{t:'O Senhor é o manancial de águas vivas', ref:'Jr 2:13'},
 versiculo:{v:'A mim me deixaram, o manancial de águas vivas, e cavaram cisternas rotas', ref:'Jr 2:13'},
 conversa:['De que Deus se lembra em Jr 2:2?','Quais são os dois males do povo? (Jr 2:13)','O que acontece com uma cisterna rota?'],
 read:'Leiam Jeremias 2:13 e João 4:10-14. Perguntem: que "cisternas rachadas" eu tenho cavado no lugar de Deus?',
 estudo:{
  leitura:'Jeremias 2; Salmo 36:7-9; João 4:7-15; 7:37-38; Apocalipse 2:1-7',
  interpretar:[
   {q:'Com que imagem Deus lembra o começo da relação com Israel?',
    ops:['Um noivado, quando o povo o seguia no deserto','Uma guerra, quando o povo venceu o Egito com espadas','Um contrato, quando o povo aceitou pagar o dízimo'],
    com:'Lembro-me... do amor dos teus desposórios, quando andavas após mim no deserto (Jr 2:2).', refs:'Jr 2:1-3'},
   {q:'O que significam a fonte e as cisternas rotas?',
    com:'Deus é a fonte de vida que sacia; os ídolos e as falsas seguranças são buracos rachados que deixam a alma vazia (Jr 2:13).', refs:'Jr 2:13'},
   {q:'Por que o salitre e o sabão não resolviam?',
    ops:['Porque nenhum esforço humano lava a culpa do pecado','Porque eram caros demais, e o povo pobre não podia comprá-los','Porque só limpavam as roupas dos sacerdotes, e não as do povo'],
    com:'Ainda que te laves com salitre... a tua iniquidade está gravada diante de mim (Jr 2:22).', refs:'Jr 2:22'}
  ],
  comparar:{t:'água viva', passagens:[
    {ref:'Jr 2:13', t:'O manancial de águas vivas.'},
    {ref:'Jo 4:10', t:'Ele te daria água viva.'},
    {ref:'Jo 7:38', t:'Rios de água viva correrão do seu ventre.'}],
   q:'O que essas passagens mostram?',
   com:'A fonte de águas vivas que Israel abandonou se ofereceu em pessoa em Jesus.'},
  cristo:'Jeremias diz que o povo deixou Deus, a fonte de águas vivas, e cavou cisternas rachadas. Jesus disse à samaritana, que tinha tentado se saciar de muitas formas: se você soubesse quem eu sou, me pediria e eu lhe daria água viva (Jo 4:10). E o sangue dele faz o que salitre e sabão não fazem: lava a culpa (1Jo 1:7).',
  aplicar:['Identifique uma "cisterna rota" em que você busca satisfação e volte à fonte.','Lembre e agradeça pelo começo da sua caminhada com Deus.']
 }});

/* ===================== Jr 3–4 ===================== */
CAPS.push({...JUDA, id:'jr-03', title:'Jeremias 3–4: voltai, ó filhos rebeldes', ref:'Jr 3–4',
 scenes:[
  {place:'Volta, ó rebelde Israel', ref:'Jr 3:1-15', bg:'portas', cue:'alianca', flags:{gente:[{...JER, x:200},...POVO.slice(0,2)]},
   hot:[{n:'volta',x:300,y:240,label:'Pastores segundo o meu coração'}], beats:[
    {who:'Jeremias', t:'Volta, ó rebelde Israel, diz o Senhor, e não farei cair a minha ira sobre vós; porque misericordioso sou. Tão somente reconhece a tua iniquidade.', ref:'Jr 3:12-13'},
    {game:'lacuna', w:'misericordioso', ops:['cansado','distante']},
    {nar:'E vos darei pastores segundo o meu coração, os quais vos apascentarão com ciência e com inteligência.', ref:'Jr 3:15'},
    {game:'texto', q:'O que Deus pedia ao povo para voltar?', ops:['Que reconhecesse a sua iniquidade','Que pagasse uma multa','Que fosse ao Egito'], ref:'Jr 3:13', tip:'Confissão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Lavrai para vós o campo novo', ref:'Jr 3:22 – 4:4', bg:'campo', cue:'campo', flags:{gente:POVO},
   hot:[{n:'campo3',x:300,y:240,label:'Circuncidar o coração'}], beats:[
    {nar:'Voltai, ó filhos rebeldes, eu curarei as vossas rebeliões. Eis-nos aqui, vimos a ti; porque tu és o Senhor, nosso Deus.', ref:'Jr 3:22'},
    {game:'lacuna', w:'rebeliões', ops:['casas','colheitas']},
    {nar:'Lavrai para vós o campo novo e não semeeis entre espinhos. Circuncidai-vos ao Senhor e tirai os prepúcios do vosso coração.', ref:'Jr 4:3-4'},
    {game:'texto', q:'O que significa "lavrar o campo novo"?', ops:['Preparar o coração duro para receber a palavra','Mudar de fazenda','Plantar trigo'], ref:'Jr 4:3', tip:'Não semear entre espinhos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ai das minhas entranhas', ref:'Jr 4:5-31', bg:'luto', cue:'luto', flags:{gente:[{...JER, x:200, ex:'chora'}]},
   hot:[{n:'dor',x:300,y:240,label:'A terra sem forma e vazia'}], beats:[
    {who:'Jeremias', t:'Ah! Entranhas minhas, entranhas minhas! Estou com dores no meu coração! O meu coração se agita em mim, não posso calar-me.', ref:'Jr 4:19'},
    {game:'lacuna', w:'coração', ops:['campo','muro']},
    {nar:'Observei a terra, e eis que estava assolada e vazia; e os céus, e não tinham a sua luz.', ref:'Jr 4:23'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Volta, ó rebelde Israel','Misericordioso sou; reconhece a tua iniquidade','Pastores segundo o meu coração','Voltai, filhos rebeldes, eu curarei','Lavrai o campo novo','Ah! Entranhas minhas!'], ref:'Jr 3–4', done:'Deus chama o povo de volta com misericórdia, pede corações arados e circuncidados. Jeremias sente no corpo a dor do juízo que vinha do norte.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Voltai, ó filhos rebeldes, eu curarei as vossas rebeliões', ref:'Jr 3:22'}
  ]}
 ],
 notes:{
  volta:{tipo:'teo', t:'Pastores segundo o meu coração', p:['No tempo de Josias, Deus mostrou a Jeremias que Judá tinha visto a queda de Israel (o reino do norte, em 722 a.C.) e mesmo assim fez pior, voltando só "fingidamente" (Jr 3:6-10).','Ainda assim, o convite é cheio de graça: volta, porque eu sou misericordioso; só reconhece a tua culpa (Jr 3:12-13). Deus prometeu pastores segundo o seu coração (Jr 3:15), e um dia Jerusalém seria chamada trono do Senhor (Jr 3:17).'], src:'2Rs 22–23; Jr 3:1-18; Ez 34:23; Jo 10:11.'},
  campo3:{tipo:'teo', t:'Circuncidar o coração', p:['O campo não arado fica duro e cheio de espinhos; a semente não brota (Jr 4:3). Jesus contou a parábola do semeador sobre a semente entre espinhos (Mt 13:7,22).','A circuncisão do corpo era sinal da aliança, mas Deus queria o coração circuncidado: entregue e sensível a ele (Jr 4:4; Dt 10:16; 30:6). Paulo diz que a verdadeira circuncisão é a do coração, pelo Espírito (Rm 2:29).'], src:'Dt 10:16; 30:6; Jr 4:1-4; Os 10:12; Mt 13:7,22; Rm 2:28-29.'},
  dor:{tipo:'teo', t:'A terra sem forma e vazia', p:['Jeremias é chamado "o profeta chorão". Ele sente o juízo que anuncia: dói o meu coração, não consigo ficar calado (Jr 4:19).','Ele vê a terra "sem forma e vazia" e os céus sem luz, as mesmas palavras de Gênesis 1:2 (Jr 4:23). O juízo é como desfazer a criação. Mesmo assim, Deus diz: não farei de todo consumação (Jr 4:27).'], src:'Gn 1:2; Jr 4:5-31; 9:1; Lc 19:41-44.'}
 },
 endTitle:'Voltai', endText:'Deus disse a Jeremias: você viu o que Israel fez? Judá viu e fez pior. Mesmo assim, vá e proclame: volte, Israel rebelde, e eu não mostrarei a minha ira, porque sou misericordioso; apenas reconheça a sua culpa. Eu darei a vocês pastores segundo o meu coração. Voltem, filhos rebeldes, e eu curarei a sua infidelidade. E o povo responderia: aqui estamos, viemos a ti, porque tu és o Senhor, nosso Deus. Deus também disse: arem a terra dura e não semeiem entre espinhos; circuncidem o coração. Mas o juízo viria do norte, e Jeremias gritou: ai, que dor no meu coração, não consigo me calar! Ele viu a terra devastada e vazia, e os céus sem luz.',
 events:[['Judá viu e fez pior','Jr 3:8'],['Volta, ó rebelde','Jr 3:12'],['Pastores segundo o meu coração','Jr 3:15'],['Eu curarei as vossas rebeliões','Jr 3:22'],['Lavrai o campo novo','Jr 4:3'],['Entranhas minhas!','Jr 4:19']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu sou o bom Pastor.','Jo 10:11'],['A circuncisão é a do coração, no espírito.','Rm 2:29'],['Vendo a cidade, chorou sobre ela.','Lc 19:41']]},
 promessa:{t:'Deus cura as rebeliões dos que voltam', ref:'Jr 3:22'},
 versiculo:{v:'Voltai, ó filhos rebeldes, eu curarei as vossas rebeliões', ref:'Jr 3:22'},
 conversa:['O que Deus pede ao povo rebelde? (Jr 3:13)','O que é lavrar o campo novo? (Jr 4:3)','Como Jeremias se sentia com o juízo? (Jr 4:19)'],
 read:'Leiam Jeremias 3:12-15,22 e Lucas 15:17-24. Perguntem: como Deus recebe quem volta para ele?',
 estudo:{
  leitura:'Deuteronômio 30:1-6; Jeremias 3–4; Oseias 10:12; Lucas 15:11-24; Romanos 2:28-29',
  interpretar:[
   {q:'Qual é a condição para voltar a Deus em Jr 3:13?',
    ops:['Reconhecer a própria iniquidade','Oferecer o melhor animal','Voltar a pé até o templo'],
    com:'Tão somente reconhece a tua iniquidade (Jr 3:13).', refs:'Jr 3:12-14'},
   {q:'O que é circuncidar o coração?',
    com:'Entregar o coração a Deus de verdade, tirando a dureza, e não ficar só no sinal externo (Jr 4:4; Rm 2:29).', refs:'Jr 4:3-4; Dt 30:6'},
   {q:'Por que Jeremias usa as palavras "sem forma e vazia"?',
    ops:['Para mostrar que o juízo seria como desfazer a criação','Para lembrar que a terra sempre foi vazia antes de Israel chegar','Para dizer que Deus começaria outro mundo em outro lugar'],
    com:'Observei a terra, e eis que estava assolada e vazia (Jr 4:23; Gn 1:2).', refs:'Jr 4:23-27'}
  ],
  comparar:{t:'voltar', passagens:[
    {ref:'Jr 3:22', t:'Voltai, ó filhos rebeldes, eu curarei as vossas rebeliões.'},
    {ref:'Os 14:4', t:'Sararei a sua perversão, eu voluntariamente os amarei.'},
    {ref:'Lc 15:20', t:'Viu-o seu pai, e se moveu de íntima compaixão.'}],
   q:'O que essas passagens mostram?',
   com:'Deus sempre recebe com compaixão quem volta arrependido.'},
  cristo:'Deus prometeu pastores segundo o seu coração e chamou os filhos rebeldes a voltar. Jesus é o bom Pastor (Jo 10:11) e contou a parábola do filho pródigo, em que o pai corre para abraçar o filho que volta (Lc 15:20). E, como Jeremias, Jesus chorou sobre Jerusalém (Lc 19:41).',
  aplicar:['Volte a Deus hoje em alguma área em que você se afastou.','Peça a Deus um coração "arado", sensível à sua Palavra.']
 }});

/* ===================== Jr 5–6 ===================== */
CAPS.push({...JUDA, id:'jr-04', title:'Jeremias 5–6: perguntai pelas veredas antigas', ref:'Jr 5–6',
 scenes:[
  {place:'Procurai um homem', ref:'Jr 5:1-9', bg:'portas', cue:'luto', flags:{aberto:true, gente:POVO},
   hot:[{n:'umhomem',x:300,y:240,label:'Como Abraão por Sodoma'}], beats:[
    {nar:'Dai voltas às ruas de Jerusalém, e vede agora, e informai-vos, e buscai pelas suas praças a ver se achais alguém, ou se há um homem que pratique a justiça ou busque a verdade; e eu lhe perdoarei.', ref:'Jr 5:1'},
    {game:'lacuna', w:'verdade', ops:['riqueza','guerra']},
    {game:'texto', q:'O que Deus faria se achasse um justo em Jerusalém?', ops:['Perdoaria a cidade','Mudaria de cidade','Faria dele rei'], ref:'Jr 5:1', tip:'Lembra Abraão e Sodoma.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Paz, paz, quando não há paz', ref:'Jr 5:30 – 6:15', bg:'templo', cue:'luto', flags:{gente:[{id:'profeta',nm:'Falso profeta',r:'laD',x:170},{id:'sacerdote',nm:'Sacerdote',k:'old',r:'laB',x:230}]},
   hot:[{n:'falsapaz',x:300,y:240,label:'Curar superficialmente'}], beats:[
    {nar:'Os profetas profetizam falsamente, e os sacerdotes dominam pelas mãos deles, e o meu povo assim o deseja.', ref:'Jr 5:31'},
    {who:'Jeremias', t:'E curam superficialmente a ferida da filha do meu povo, dizendo: Paz, paz; quando não há paz.', ref:'Jr 6:14'},
    {game:'lacuna', w:'paz', ops:['guerra','festa']},
    {game:'texto', q:'O que os falsos profetas diziam?', ops:['Paz, paz, quando não havia paz','Arrependei-vos','O juízo vem'], ref:'Jr 6:14', tip:'Um curativo por cima de uma ferida grave.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Nas encruzilhadas', ref:'Jr 6:16-30', bg:'estrada', cue:'alianca', flags:{gente:[{...JER, x:200}]},
   hot:[{n:'veredas',x:300,y:240,label:'Descanso para a alma'}], beats:[
    {who:'Jeremias', t:'Ponde-vos nos caminhos, e vede, e perguntai pelas veredas antigas, qual é o bom caminho, e andai por ele; e achareis descanso para a vossa alma. Mas eles disseram: Não andaremos.', ref:'Jr 6:16'},
    {game:'lacuna', w:'antigas', ops:['largas','novas']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Buscai um homem que pratique a justiça','Os profetas profetizam falsamente','E o meu povo assim o deseja','Paz, paz, quando não há paz','Perguntai pelas veredas antigas','Achareis descanso; mas disseram: não andaremos'], ref:'Jr 5–6', done:'Não havia um justo sequer em Jerusalém, os profetas prometiam uma paz falsa, e o povo recusou o bom caminho que dava descanso à alma.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Perguntai pelas veredas antigas, qual é o bom caminho, e andai por ele', ref:'Jr 6:16'}
  ]}
 ],
 notes:{
  umhomem:{tipo:'teo', t:'Como Abraão por Sodoma', p:['Deus desafia: percorram Jerusalém e vejam se acham um só homem que pratique a justiça e busque a verdade, e eu perdoarei a cidade (Jr 5:1). É como Abraão, que pediu por Sodoma se houvesse dez justos (Gn 18:32).','Ninguém foi achado: nem pobres nem grandes. Eram como cavalos bem alimentados correndo atrás da mulher do próximo (Jr 5:4-8). Paulo diria: não há um justo, nem um sequer (Rm 3:10).'], src:'Gn 18:22-33; Jr 5:1-9; Ez 22:30; Rm 3:10-12.'},
  falsapaz:{tipo:'hist', t:'Curar superficialmente', p:['O pior era que o povo gostava das mentiras: os profetas mentiam, os sacerdotes governavam por conta própria, e o povo queria assim (Jr 5:30-31).','Os falsos profetas faziam um curativo leve sobre uma ferida grave, dizendo "paz, paz" (Jr 6:14; 8:11). Eles nem sabiam mais ter vergonha (Jr 6:15). Paulo avisa que haveria tempos em que as pessoas buscariam mestres que agradam os ouvidos (2Tm 4:3).'], src:'Jr 5:30 – 6:15; 8:11; Ez 13:10; 1Ts 5:3; 2Tm 4:3-4.'},
  veredas:{tipo:'teo', t:'Descanso para a alma', p:['Como um viajante numa encruzilhada, o povo devia perguntar pelos caminhos antigos, o caminho bom de Deus revelado aos pais, e andar nele para achar descanso (Jr 6:16).','A resposta foi seca: não andaremos (Jr 6:16). Jesus usou as mesmas palavras ao convidar: tomai o meu jugo... e achareis descanso para a vossa alma (Mt 11:29).'], src:'Dt 5:32-33; Jr 6:16-21; Mt 11:28-30; Jo 14:6.'}
 },
 endTitle:'As veredas antigas', endText:'Deus disse: percorram as ruas de Jerusalém e procurem nas praças se há uma pessoa que pratique a justiça e busque a verdade, e eu perdoarei a cidade. Mas não havia ninguém: pobres e ricos tinham quebrado o jugo. Os profetas profetizam mentiras, os sacerdotes governam como querem, e o meu povo gosta disso. Eles tratam a ferida do meu povo de qualquer jeito, dizendo: paz, paz, quando não há paz. Nem sentem vergonha. Assim diz o Senhor: parem nas encruzilhadas e olhem; perguntem pelos caminhos antigos, qual é o bom caminho, e andem nele; e vocês encontrarão descanso para a alma. Mas eles disseram: não andaremos nele.',
 events:[['Buscai um homem justo','Jr 5:1'],['Cavalos bem alimentados','Jr 5:8'],['O povo assim o deseja','Jr 5:31'],['Paz, paz, quando não há paz','Jr 6:14'],['As veredas antigas','Jr 6:16'],['Não andaremos','Jr 6:16']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não há um justo, nem um sequer.','Rm 3:10'],['Achareis descanso para a vossa alma.','Mt 11:29'],['Amontoarão para si doutores conforme as suas próprias concupiscências.','2Tm 4:3']]},
 promessa:{t:'No bom caminho há descanso para a alma', ref:'Jr 6:16'},
 versiculo:{v:'Perguntai pelas veredas antigas, qual é o bom caminho, e andai por ele', ref:'Jr 6:16'},
 conversa:['O que Deus procurava em Jerusalém? (Jr 5:1)','O que os falsos profetas diziam? (Jr 6:14)','Onde achar descanso para a alma? (Jr 6:16)'],
 read:'Leiam Jeremias 6:13-16 e Mateus 11:28-30. Perguntem: estou ouvindo mensagens de "paz" que não tratam o pecado?',
 estudo:{
  leitura:'Gênesis 18:22-33; Jeremias 5–6; Ezequiel 22:30; Mateus 11:28-30; Romanos 3:10-12; 2 Timóteo 4:1-4',
  interpretar:[
   {q:'O que mostra que não havia um justo em Jerusalém?',
    ops:['Ninguém foi achado, nem pobres nem grandes','Todos tinham fugido para as montanhas de Judá','Os justos se esconderam por medo do rei'],
    com:'Buscai... se há um homem que pratique a justiça (Jr 5:1); pobres e grandes quebraram o jugo (Jr 5:4-5).', refs:'Jr 5:1-5'},
   {q:'Qual era o erro dos falsos profetas?',
    com:'Prometiam paz sem arrependimento, tratando de leve uma ferida grave (Jr 6:14).', refs:'Jr 6:13-15'},
   {q:'O que são as "veredas antigas"?',
    ops:['O caminho bom de Deus, revelado aos pais','As estradas de pedra que ligavam as cidades','Os costumes dos cananeus que viviam ali'],
    com:'Perguntai pelas veredas antigas, qual é o bom caminho, e andai por ele (Jr 6:16).', refs:'Jr 6:16-19'}
  ],
  comparar:{t:'descanso para a alma', passagens:[
    {ref:'Jr 6:16', t:'Achareis descanso para a vossa alma.'},
    {ref:'Mt 11:29', t:'Aprendei de mim... e encontrareis descanso para a vossa alma.'},
    {ref:'Jo 14:6', t:'Eu sou o caminho.'}],
   q:'O que essas passagens mostram?',
   com:'O bom caminho que dá descanso, anunciado por Jeremias, é Jesus.'},
  cristo:'Jeremias mandou perguntar pelo bom caminho para achar descanso, e o povo disse: não andaremos. Jesus usou as mesmas palavras: vinde a mim, e achareis descanso para a vossa alma (Mt 11:29). Ele é o caminho (Jo 14:6). E ele não oferece uma paz falsa: tratou a ferida do pecado na raiz, pela cruz.',
  aplicar:['Separe um tempo para "parar na encruzilhada" e perguntar a Deus pelo caminho dele.','Desconfie de mensagens que prometem paz sem arrependimento.']
 }});

/* ===================== Jr 7 ===================== */
CAPS.push({...JUDA, id:'jr-05', title:'Jeremias 7: o sermão à porta do templo', ref:'Jr 7',
 scenes:[
  {place:'A porta da Casa do Senhor', ref:'Jr 7:1-7', bg:'templo', cue:'luto', flags:{gente:[{...JER, x:150},...POVO.slice(1,3)]},
   hot:[{n:'templo3',x:300,y:240,label:'Palavras de mentira'}], beats:[
    {nar:'Põe-te à porta da Casa do Senhor e proclama ali esta palavra. Não vos fieis em palavras falsas, dizendo: Templo do Senhor, templo do Senhor, templo do Senhor é este.', ref:'Jr 7:2,4'},
    {game:'lacuna', w:'Templo', ops:['Palácio','Mercado']},
    {who:'Jeremias', t:'Se deveras melhorardes os vossos caminhos e as vossas obras, se não oprimirdes o estrangeiro, e o órfão, e a viúva, eu vos farei habitar neste lugar.', ref:'Jr 7:5-7'},
    {game:'texto', q:'Em que o povo confiava falsamente?', ops:['No templo, como se ele os protegesse automaticamente','Em Deus de verdade','Nos profetas fiéis'], ref:'Jr 7:4', tip:'Templo do Senhor, templo do Senhor...'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Covil de salteadores', ref:'Jr 7:8-15', bg:'santuario', cue:'luto', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'covil',x:300,y:240,label:'Ide a Siló'}], beats:[
    {nar:'Furtareis, matareis, adulterareis e jurareis falsamente, e então vireis e vos poreis diante de mim nesta casa, e direis: Somos livres? É, pois, esta casa um covil de salteadores?', ref:'Jr 7:9-11'},
    {game:'lacuna', w:'salteadores', ops:['pastores','cantores']},
    {nar:'Ide agora ao meu lugar que estava em Siló, onde, ao princípio, fiz habitar o meu nome, e vede o que lhe fiz.', ref:'Jr 7:12'},
    {game:'texto', q:'Por que Deus manda lembrar Siló?', ops:['Porque o santuário de Siló foi destruído pelo pecado do povo','Porque era a capital','Porque lá havia ouro'], ref:'Jr 7:12-14', tip:'Ter o lugar santo não protege quem não se arrepende.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Dai ouvidos à minha voz', ref:'Jr 7:21-34', bg:'luto', cue:'luto', flags:{gente:[{...JER, x:200}]},
   hot:[{n:'obedecer',x:300,y:240,label:'O vale do filho de Hinom'}], beats:[
    {who:'Jeremias', t:'Mas isto lhes ordenei, dizendo: Dai ouvidos à minha voz, e eu serei o vosso Deus, e vós sereis o meu povo; e andai em todo o caminho que eu vos mando.', ref:'Jr 7:23'},
    {game:'lacuna', w:'voz', ops:['mão','casa']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Põe-te à porta da Casa do Senhor','Templo do Senhor, templo do Senhor','Se não oprimirdes o órfão e a viúva','Esta casa é covil de salteadores?','Ide a Siló e vede','Dai ouvidos à minha voz'], ref:'Jr 7', done:'Jeremias pregou na porta do templo: o prédio não salva quem vive no pecado. Deus quer obediência, justiça e um povo que ouça a sua voz.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Dai ouvidos à minha voz, e eu serei o vosso Deus, e vós sereis o meu povo', ref:'Jr 7:23'}
  ]}
 ],
 notes:{
  templo3:{tipo:'hist', t:'Palavras de mentira', p:['Jeremias pregou na entrada do templo, provavelmente no começo do reinado de Jeoaquim (609 a.C.); Jeremias 26 conta a reação: quiseram matá-lo (Jr 26:1-9).','O povo repetia "templo do Senhor" três vezes, como um amuleto (Jr 7:4). Achavam que, tendo o templo, estavam seguros, fosse como fosse a vida. Deus pede mudança real: justiça, cuidado do estrangeiro, do órfão e da viúva, e abandono dos ídolos (Jr 7:5-7).'], src:'Jr 7:1-7; 26:1-19; Mq 3:11.'},
  covil:{tipo:'teo', t:'Ide a Siló', p:['Eles roubavam, matavam, adulteravam e adoravam Baal, e depois iam ao templo dizer: estamos salvos (Jr 7:9-10). Assim faziam da casa de Deus um esconderijo de bandidos (Jr 7:11). Jesus citou este verso ao expulsar os vendedores do templo (Mt 21:13).','Siló foi o primeiro lugar do tabernáculo em Canaã (Js 18:1), e foi destruído no tempo de Eli (1Sm 4; Sl 78:60). O mesmo aconteceria com o templo de Jerusalém (Jr 7:14), o que se cumpriu em 586 a.C.'], src:'Js 18:1; 1Sm 4; Sl 78:60; Jr 7:8-15; Mt 21:12-13.'},
  obedecer:{tipo:'teo', t:'O vale do filho de Hinom', p:['Deus diz que, ao tirar o povo do Egito, a ordem principal não era sobre sacrifícios, mas: ouçam a minha voz (Jr 7:22-23; 1Sm 15:22).','No vale do filho de Hinom, perto de Jerusalém, havia o altar de Tofete, onde filhos eram queimados (Jr 7:31). Esse vale (Ge-Hinom) deu origem à palavra "geena", usada por Jesus para o inferno (Mt 10:28).'], src:'1Sm 15:22; 2Rs 23:10; Jr 7:21-34; 19:4-6; Mt 10:28.'}
 },
 endTitle:'O sermão do templo', endText:'Deus mandou Jeremias ficar na porta do templo e dizer ao povo: não confiem em palavras mentirosas, repetindo: este é o templo do Senhor, o templo do Senhor, o templo do Senhor. Se vocês mudarem de verdade, praticarem a justiça, não oprimirem o estrangeiro, o órfão e a viúva e não seguirem outros deuses, eu os deixarei morar nesta terra. Vocês roubam, matam, adulteram, mentem, adoram Baal, e depois vêm aqui e dizem: estamos salvos! Será que esta casa virou um covil de ladrões? Vão a Siló, onde coloquei o meu nome no princípio, e vejam o que fiz com ela. O que eu ordenei foi: ouçam a minha voz, e eu serei o seu Deus, e vocês serão o meu povo.',
 events:[['À porta da Casa do Senhor','Jr 7:2'],['Templo do Senhor','Jr 7:4'],['O órfão e a viúva','Jr 7:6'],['Covil de salteadores','Jr 7:11'],['Ide a Siló','Jr 7:12'],['Dai ouvidos à minha voz','Jr 7:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Vós a tendes convertido em covil de ladrões.','Mt 21:13'],['Derribai este templo, e em três dias o levantarei.','Jo 2:19'],['As minhas ovelhas ouvem a minha voz.','Jo 10:27']]},
 promessa:{t:'Quem ouve a voz de Deus é o seu povo', ref:'Jr 7:23'},
 versiculo:{v:'Dai ouvidos à minha voz, e eu serei o vosso Deus, e vós sereis o meu povo', ref:'Jr 7:23'},
 conversa:['O que o povo repetia sobre o templo? (Jr 7:4)','Por que Deus manda lembrar Siló? (Jr 7:12)','Qual é a ordem principal de Deus? (Jr 7:23)'],
 read:'Leiam Jeremias 7:1-11 e Mateus 21:12-13. Perguntem: eu confio em "ir à igreja" ou em Deus de verdade?',
 estudo:{
  leitura:'1 Samuel 4:1-11; Salmo 78:56-61; Jeremias 7; 26:1-16; Mateus 21:12-13; João 2:13-22',
  interpretar:[
   {q:'Qual era a falsa segurança do povo?',
    ops:['Achar que o templo os protegeria, mesmo vivendo em pecado','Achar que o Egito mandaria soldados a tempo de salvar a cidade','Achar que o rei venceria porque tinha muros altos e fortes'],
    com:'Não vos fieis em palavras falsas, dizendo: Templo do Senhor... (Jr 7:4).', refs:'Jr 7:4-10'},
   {q:'O que a lembrança de Siló ensinava?',
    com:'Que Deus já tinha deixado destruir um santuário por causa do pecado, e podia fazer o mesmo com o templo (Jr 7:12-14).', refs:'Jr 7:12-15; Sl 78:60'},
   {q:'Como Jesus usou Jr 7:11?',
    ops:['Ao expulsar os vendedores do templo','Ao curar um cego','Ao contar uma parábola sobre ovelhas'],
    com:'Vós a tendes convertido em covil de ladrões (Mt 21:13).', refs:'Jr 7:11; Mt 21:12-13'}
  ],
  comparar:{t:'o templo', passagens:[
    {ref:'Jr 7:11', t:'É, pois, esta casa um covil de salteadores?'},
    {ref:'Mt 21:13', t:'Vós a tendes convertido em covil de ladrões.'},
    {ref:'Jo 2:19,21', t:'Derribai este templo... Mas ele falava do templo do seu corpo.'}],
   q:'O que essas passagens mostram?',
   com:'Jesus repetiu o sermão de Jeremias e se apresentou como o verdadeiro templo.'},
  cristo:'Jeremias pregou na porta do templo contra a falsa segurança, e quase foi morto. Seis séculos depois, Jesus purificou o templo citando Jeremias: covil de ladrões (Mt 21:13). Ele mesmo é o verdadeiro templo, destruído e levantado em três dias (Jo 2:19-21). O que salva não é um prédio, mas ouvir a voz do Pastor (Jo 10:27).',
  aplicar:['Examine se há algo na sua religiosidade que é só "fachada".','Pratique esta semana o que Jr 7:6 pede: cuide de um estrangeiro, órfão ou viúva.']
 }});

/* ===================== Jr 8–10 ===================== */
CAPS.push({...JUDA, id:'jr-06', title:'Jeremias 8–10: não há bálsamo em Gileade?', ref:'Jr 8–10',
 scenes:[
  {place:'Passou a sega', ref:'Jr 8:18-22', bg:'campo', cue:'luto', flags:{gente:[{...JER, x:200, ex:'chora'}]},
   hot:[{n:'balsamo',x:300,y:240,label:'O remédio de Gileade'}], beats:[
    {nar:'Passou a sega, findou o verão, e nós não estamos salvos.', ref:'Jr 8:20'},
    {who:'Jeremias', t:'Porventura, não há ungüento em Gileade? Ou não há lá médico? Por que, pois, não se realizou a cura da filha do meu povo?', ref:'Jr 8:22'},
    {game:'lacuna', w:'Gileade', ops:['Moabe','Egito']},
    {game:'texto', q:'O que o povo lamentava em Jr 8:20?', ops:['A colheita passou e não estamos salvos','A colheita foi farta','O verão começou'], ref:'Jr 8:20', tip:'Tempo perdido.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Quem me dera que a minha cabeça fosse águas', ref:'Jr 9:1-24', bg:'luto', cue:'luto', flags:{gente:[{...JER, x:200}]},
   hot:[{n:'gloriar',x:300,y:240,label:'De que se gloriar'}], beats:[
    {who:'Jeremias', t:'Oxalá a minha cabeça se tornasse em águas, e os meus olhos, numa fonte de lágrimas! Então, choraria de dia e de noite.', ref:'Jr 9:1'},
    {game:'lacuna', w:'lágrimas', ops:['risos','canções']},
    {nar:'Não se glorie o sábio na sua sabedoria, nem o forte na sua força, nem o rico nas suas riquezas. Mas o que se gloriar glorie-se nisto: em me entender e me conhecer, que eu sou o Senhor, que faço beneficência, juízo e justiça na terra.', ref:'Jr 9:23-24'},
    {game:'texto', q:'Em que vale a pena se gloriar, segundo Jr 9:24?', ops:['Em conhecer o Senhor','Na sabedoria humana','Nas riquezas'], ref:'Jr 9:23-24', tip:'Paulo cita este verso.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como espantalho em pepinal', ref:'Jr 10', bg:'tendas', cue:'alianca', flags:{gente:[{id:'artifice',nm:'Artífice',r:'laD',x:200}]},
   hot:[{n:'espantalho',x:300,y:240,label:'O Deus verdadeiro'}], beats:[
    {nar:'Os costumes dos povos são vaidade; corta-se do bosque um madeiro, enfeitam-no com prata e com ouro. São como um espantalho em pepinal e não podem falar.', ref:'Jr 10:3-5'},
    {game:'lacuna', w:'espantalho', ops:['leão','rei']},
    {who:'Jeremias', t:'Mas o Senhor Deus é a verdade; ele mesmo é o Deus vivo e o Rei eterno. Ele fez a terra pelo seu poder.', ref:'Jr 10:10,12'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Passou a sega, findou o verão','Não há bálsamo em Gileade?','Oxalá os meus olhos fossem fonte de lágrimas','Não se glorie o sábio na sua sabedoria','Glorie-se em me conhecer','O Senhor é o Deus vivo e Rei eterno'], ref:'Jr 8–10', done:'Jeremias chora porque o povo ferido não buscava o remédio de Deus. Ele ensina que só vale gloriar-se em conhecer o Senhor, o Deus vivo, diante de quem os ídolos são espantalhos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O que se gloriar glorie-se nisto: em me entender e me conhecer, que eu sou o Senhor', ref:'Jr 9:24'}
  ]}
 ],
 notes:{
  balsamo:{tipo:'hist', t:'O remédio de Gileade', p:['Gileade, a leste do Jordão, era famosa por um bálsamo, uma resina usada como remédio e perfume (Gn 37:25). Os mercadores que compraram José levavam esse bálsamo.','Jeremias pergunta: não há bálsamo em Gileade? Não há médico? Por que o meu povo não sara? (Jr 8:22). O remédio existia, mas o povo não queria ser curado. O tempo da colheita tinha passado (Jr 8:20).'], src:'Gn 37:25; Jr 8:4-22; 46:11; Mt 9:12.'},
  gloriar:{tipo:'teo', t:'De que se gloriar', p:['Jeremias queria ter lágrimas suficientes para chorar dia e noite pelo seu povo (Jr 9:1). Por isso ele é lembrado como o profeta chorão.','No meio do lamento, Deus diz em que vale se orgulhar: não na sabedoria, força ou riqueza, mas em conhecer o Senhor, que pratica amor, juízo e justiça (Jr 9:23-24). Paulo cita: quem se gloria, glorie-se no Senhor (1Co 1:31; 2Co 10:17).'], src:'Jr 9:1-24; 1Co 1:26-31; 2Co 10:17; Fp 3:7-10.'},
  espantalho:{tipo:'teo', t:'O Deus verdadeiro', p:['Jeremias ridiculariza os ídolos: madeira cortada, enfeitada e pregada para não cair, que não fala nem anda, como um espantalho numa horta (Jr 10:3-5).','Em contraste: o Senhor é o Deus verdadeiro, vivo e Rei eterno, que fez a terra com poder e estendeu os céus com sabedoria (Jr 10:10-13). Jr 10:11 está escrito em aramaico, a língua internacional da época, como recado direto às nações.'], src:'Sl 115:4-8; Is 44:9-20; Jr 10; 1Ts 1:9.'}
 },
 endTitle:'O bálsamo de Gileade', endText:'O povo dizia: a colheita passou, o verão acabou, e não fomos salvos. Jeremias sentia a dor do seu povo como se fosse sua: não há bálsamo em Gileade? Não há médico lá? Por que a ferida do meu povo não sara? Quem dera a minha cabeça fosse água e os meus olhos, uma fonte de lágrimas, para eu chorar dia e noite pelo meu povo. Deus disse: que o sábio não se orgulhe da sua sabedoria, nem o forte da sua força, nem o rico da sua riqueza; quem quiser se orgulhar, orgulhe-se de me conhecer e de saber que eu sou o Senhor, que age com amor, justiça e retidão. Os ídolos são madeira enfeitada, espantalhos numa horta que não falam; mas o Senhor é o Deus verdadeiro, o Deus vivo e o Rei eterno.',
 events:[['Passou a sega','Jr 8:20'],['Não há bálsamo em Gileade?','Jr 8:22'],['Fonte de lágrimas','Jr 9:1'],['Não se glorie o sábio','Jr 9:23'],['Glorie-se em me conhecer','Jr 9:24'],['O Deus vivo e Rei eterno','Jr 10:10']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não necessitam de médico os sãos, mas, sim, os doentes.','Mt 9:12'],['Aquele que se gloria glorie-se no Senhor.','1Co 1:31'],['Vos convertestes dos ídolos a Deus, para servir ao Deus vivo e verdadeiro.','1Ts 1:9']]},
 promessa:{t:'O Senhor é o Deus vivo e o Rei eterno', ref:'Jr 10:10'},
 versiculo:{v:'O que se gloriar glorie-se nisto: em me entender e me conhecer, que eu sou o Senhor', ref:'Jr 9:24'},
 conversa:['O que é o bálsamo de Gileade? (Jr 8:22)','Em que vale a pena se gloriar? (Jr 9:24)','Com que Jeremias compara os ídolos? (Jr 10:5)'],
 read:'Leiam Jeremias 9:23-24 e 1 Coríntios 1:26-31. Perguntem: do que eu mais me orgulho?',
 estudo:{
  leitura:'Gênesis 37:25; Jeremias 8–10; Mateus 9:10-13; 1 Coríntios 1:26-31; Filipenses 3:7-10; 1 Tessalonicenses 1:9-10',
  interpretar:[
   {q:'Por que o povo não sarava, se havia bálsamo em Gileade?',
    ops:['Porque não buscava o remédio de Deus','Porque o bálsamo era caro demais','Porque Gileade tinha sido destruída'],
    com:'Por que, pois, não se realizou a cura da filha do meu povo? (Jr 8:22).', refs:'Jr 8:18-22'},
   {q:'Em que não devemos nos gloriar, e em que sim?',
    com:'Não na sabedoria, força ou riqueza, mas em conhecer o Senhor, que faz beneficência, juízo e justiça (Jr 9:23-24).', refs:'Jr 9:23-24'},
   {q:'Por que os ídolos são como espantalhos?',
    ops:['Porque são feitos por homens e não falam nem andam','Porque afastam os inimigos que vêm roubar os campos','Porque dão medo às crianças e aos animais'],
    com:'São como um espantalho em pepinal e não podem falar (Jr 10:5).', refs:'Jr 10:1-16'}
  ],
  comparar:{t:'gloriar-se no Senhor', passagens:[
    {ref:'Jr 9:24', t:'O que se gloriar glorie-se nisto: em me entender e me conhecer.'},
    {ref:'1Co 1:31', t:'Aquele que se gloria glorie-se no Senhor.'},
    {ref:'Fp 3:8', t:'Tenho também por perda todas as coisas, pela excelência do conhecimento de Cristo Jesus.'}],
   q:'O que essas passagens mostram?',
   com:'Conhecer a Deus em Cristo vale mais que qualquer conquista humana.'},
  cristo:'Jeremias perguntou: não há médico? Por que o meu povo não sara? Jesus disse: os sãos não precisam de médico, mas os doentes; eu vim chamar pecadores (Mt 9:12-13). Ele é o bálsamo de Gileade. E, como Jeremias, Jesus chorou pelo seu povo (Lc 19:41). Conhecê-lo é a única glória que vale (Fp 3:8).',
  aplicar:['Leve a Jesus uma ferida que você ainda não deixou que ele curasse.','Troque um motivo de orgulho humano por gratidão por conhecer a Deus.']
 }});

})();
