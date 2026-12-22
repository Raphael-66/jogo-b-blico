/* Ezequiel por blocos, lote 3: Ez 38 – 48. */
window.CAPS = window.CAPS || [];
(function(){
const EXILIO = {era:'exilio', eraName:'O exílio na Babilônia'};
const EZE = {id:'ezequiel', nm:'Ezequiel', r:'laB'};
const GUIA = {id:'guia', nm:'O homem de bronze', r:'laA'};
const EXIL = [{id:'exilado',nm:'Exilado',r:'laC',x:110},{id:'exilado',nm:'Exilada',k:'woman',r:'laE',x:170},{id:'exilado',nm:'Exilado',r:'laA',x:230},{id:'exilado',nm:'Exilado',k:'old',r:'laD',x:290}];

/* ===================== Ez 38–39 ===================== */
CAPS.push({...EXILIO, id:'ez-15', title:'Ezequiel 38–39: Gogue e Magogue', ref:'Ez 38–39',
 scenes:[
  {place:'Gogue da terra de Magogue', ref:'Ez 38:1-16', bg:'deserto', cue:'luto', flags:{gente:[{id:'gogue',nm:'Gogue',r:'laD',x:200}]},
   hot:[{n:'gogue',x:300,y:240,label:'Os inimigos dos últimos dias'}], beats:[
    {nar:'Filho do homem, dirige o teu rosto contra Gogue, terra de Magogue. Subirás contra o meu povo de Israel, como uma nuvem, para cobrir a terra; nos últimos dias, sucederá que hei de trazer-te contra a minha terra, para que as nações me conheçam.', ref:'Ez 38:2,16'},
    {game:'lacuna', w:'Gogue', ops:['Ciro','Davi']},
    {game:'texto', q:'Quando Gogue subiria contra Israel?', ops:['Nos últimos dias','No tempo de Moisés','Antes do exílio'], ref:'Ez 38:16', tip:'Um ataque final contra o povo restaurado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Serei santificado aos olhos das nações', ref:'Ez 38:17-23', bg:'redemoinho', cue:'luto', flags:{gloria:true},
   hot:[{n:'santificado',x:300,y:240,label:'Deus luta pelo seu povo'}], beats:[
    {who:'Ezequiel', t:'Assim eu me engrandecerei, e me santificarei, e me darei a conhecer aos olhos de muitas nações; e saberão que eu sou o Senhor.', ref:'Ez 38:23'},
    {game:'lacuna', w:'nações', ops:['cidades','famílias']},
    {game:'texto', q:'Qual é o objetivo de Deus ao vencer Gogue?', ops:['Ser conhecido e santificado diante das nações','Ganhar terras','Mostrar a força de Israel'], ref:'Ez 38:23', tip:'Saberão que eu sou o Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Derramarei o meu Espírito', ref:'Ez 39:21-29', bg:'ceu', cue:'alianca', flags:{gloria:true, gente:EXIL},
   hot:[{n:'naoesconderei',x:300,y:240,label:'Não esconderei mais o rosto'}], beats:[
    {nar:'E não esconderei mais deles o meu rosto, pois derramarei o meu Espírito sobre a casa de Israel, diz o Senhor Jeová.', ref:'Ez 39:29'},
    {game:'lacuna', w:'rosto', ops:['tesouro','exército']},
    {nar:'Então, saberão que eu sou o Senhor, seu Deus, vendo que eu os fiz ir em cativeiro entre as nações e os ajuntei para voltarem à sua terra.', ref:'Ez 39:28'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Dirige o teu rosto contra Gogue','Subirás como uma nuvem contra Israel','Nos últimos dias te trarei','Me darei a conhecer às nações','Os ajuntei para voltarem à sua terra','Derramarei o meu Espírito'], ref:'Ez 38–39', done:'Depois da restauração, Ezequiel vê um último ataque de inimigos, Gogue e Magogue. Deus mesmo luta pelo seu povo, vence, e promete não esconder mais o rosto, derramando o seu Espírito.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não esconderei mais deles o meu rosto, pois derramarei o meu Espírito', ref:'Ez 39:29'}
  ]}
 ],
 notes:{
  gogue:{tipo:'teo', t:'Os inimigos dos últimos dias', p:['Gogue, príncipe de Magogue, Meseque e Tubal, lidera uma coalizão de povos do extremo norte, sul e leste contra Israel restaurado, nos "últimos dias" (Ez 38:1-16). São nomes de povos distantes, ligados à lista de Gênesis 10.','O texto usa linguagem simbólica para mostrar que, mesmo depois da restauração, haveria inimigos. Mas quem traz Gogue é o próprio Deus, para mostrar a sua glória (Ez 38:16). O Apocalipse usa os nomes Gogue e Magogue para a última revolta contra Deus (Ap 20:7-10).'], src:'Gn 10:2; Ez 38:1-16; Ap 20:7-10.'},
  santificado:{tipo:'teo', t:'Deus luta pelo seu povo', p:['Quando Gogue atacar, Deus mesmo agirá com terremoto, chuva de pedras, fogo e enxofre (Ez 38:19-22). Israel não precisaria lutar.','O objetivo final é o mesmo de todo o livro: Deus se mostrará grande e santo diante das nações, e elas saberão que ele é o Senhor (Ez 38:23; 39:7). A vitória seria tão grande que levariam sete meses para enterrar os mortos (Ez 39:12).'], src:'Êx 14:13-14; 2Cr 20:15-17; Ez 38:17 – 39:20.'},
  naoesconderei:{tipo:'teo', t:'Não esconderei mais o rosto', p:['Ezequiel 39 termina explicando o exílio: Deus escondeu o rosto por causa do pecado, mas agora traria o povo de volta, terá compaixão e será zeloso pelo seu santo nome (Ez 39:23-25).','"Não esconderei mais o meu rosto, porque derramarei o meu Espírito" (Ez 39:29). A presença de Deus seria permanente pelo Espírito. Pentecostes foi o começo desse derramamento (At 2:17).'], src:'Dt 31:17-18; Is 59:2; Ez 39:21-29; Jl 2:28; At 2:16-18.'}
 },
 endTitle:'Gogue e Magogue', endText:'Deus disse a Ezequiel: profetize contra Gogue, da terra de Magogue. Nos últimos dias, depois que o meu povo voltar e viver em segurança, você subirá contra Israel com muitos povos, como uma nuvem que cobre a terra. Eu mesmo trarei você contra a minha terra, para que as nações me conheçam quando eu mostrar a minha santidade por meio de você. Naquele dia, eu lutarei com terremoto, chuva de pedras, fogo e enxofre. Assim mostrarei a minha grandeza e a minha santidade diante de muitas nações, e elas saberão que eu sou o Senhor. Então o meu povo saberá que eu os levei para o exílio e os trouxe de volta à sua terra. E não esconderei mais o meu rosto deles, porque derramarei o meu Espírito sobre a casa de Israel.',
 events:[['Contra Gogue, terra de Magogue','Ez 38:2'],['Como uma nuvem','Ez 38:16'],['Nos últimos dias','Ez 38:16'],['Saberão que eu sou o Senhor','Ez 38:23'],['Os ajuntei para a sua terra','Ez 39:28'],['Derramarei o meu Espírito','Ez 39:29']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Satanás será solto da sua prisão e sairá a enganar as nações... Gogue e Magogue.','Ap 20:7-8'],['Derramarei do meu Espírito sobre toda a carne.','At 2:17'],['As portas do inferno não prevalecerão contra ela.','Mt 16:18']]},
 promessa:{t:'Deus não esconderá mais o rosto do seu povo', ref:'Ez 39:29'},
 versiculo:{v:'Não esconderei mais deles o meu rosto, pois derramarei o meu Espírito', ref:'Ez 39:29'},
 conversa:['Quem subiria contra Israel nos últimos dias? (Ez 38:2,16)','Quem lutaria por Israel? (Ez 38:19-22)','O que Deus derramaria sobre o povo? (Ez 39:29)'],
 read:'Leiam Ezequiel 39:25-29 e Apocalipse 20:7-10. Perguntem: por que posso ter confiança mesmo diante dos inimigos de Deus?',
 estudo:{
  leitura:'Gênesis 10:1-3; Ezequiel 38–39; Joel 2:28-32; Atos 2:14-21; Apocalipse 20:7-10',
  interpretar:[
   {q:'Quem é Gogue em Ezequiel 38?',
    ops:['O líder de uma coalizão de nações contra o povo de Deus nos últimos dias','O profeta que substituiria Ezequiel e guiaria o povo de volta para a terra de Israel','O rei da Pérsia que deu aos judeus a permissão de reconstruir o templo de Jerusalém'],
    com:'Dirige o teu rosto contra Gogue, terra de Magogue (Ez 38:2).', refs:'Ez 38:1-16'},
   {q:'Por que Deus permite o ataque de Gogue?',
    com:'Para mostrar a sua grandeza e santidade diante das nações, vencendo ele mesmo os inimigos (Ez 38:16,23).', refs:'Ez 38:16-23'},
   {q:'Qual é a última promessa de Ez 39?',
    ops:['Deus não esconderá mais o rosto e derramará o seu Espírito','Deus dará a Israel as riquezas de todas as nações da terra','Deus destruirá também os que voltaram do cativeiro'],
    com:'Não esconderei mais deles o meu rosto, pois derramarei o meu Espírito (Ez 39:29).', refs:'Ez 39:25-29'}
  ],
  comparar:{t:'Gogue e Magogue', passagens:[
    {ref:'Ez 38:16', t:'Nos últimos dias, sucederá que hei de trazer-te contra a minha terra.'},
    {ref:'Ap 20:8', t:'Sairá a enganar as nações... Gogue e Magogue.'},
    {ref:'Ap 20:9', t:'E de Deus desceu fogo do céu, e os devorou.'}],
   q:'O que essas passagens mostram?',
   com:'A última revolta contra Deus será vencida pelo próprio Deus.'},
  cristo:'Ezequiel viu os inimigos de Deus subindo contra o seu povo e Deus vencendo sozinho. O Apocalipse usa as mesmas imagens para a última batalha, vencida por Deus (Ap 20:7-10). Cristo já venceu na cruz e na ressurreição (Cl 2:15), e as portas do inferno não prevalecerão contra a sua igreja (Mt 16:18). E ele derramou o Espírito prometido (At 2:33).',
  aplicar:['Diante de medos sobre o futuro, lembre que Deus luta pelo seu povo.','Agradeça pelo Espírito Santo, que mostra que Deus não esconde mais o rosto.']
 }});

/* ===================== Ez 40–42 ===================== */
CAPS.push({...EXILIO, id:'ez-16', title:'Ezequiel 40–42: a visão do novo templo', ref:'Ez 40–42',
 scenes:[
  {place:'Num monte muito alto', ref:'Ez 40:1-4', bg:'ceu', cue:'sonho', flags:{gloria:true, gente:[{...EZE, x:160},{...GUIA, x:230}]},
   hot:[{n:'monte2',x:300,y:240,label:'O vigésimo quinto ano'}], beats:[
    {nar:'No ano vigésimo quinto do nosso cativeiro, em visões de Deus me levou à terra de Israel e me pôs sobre um monte muito alto. E eis um homem cujo aspecto era como o aspecto do bronze, com um cordel de linho na sua mão e uma cana de medir.', ref:'Ez 40:1-3'},
    {game:'lacuna', w:'bronze', ops:['palha','barro']},
    {nar:'E o homem me disse: Filho do homem, vê com os teus olhos, e ouve com os teus ouvidos, e põe no teu coração tudo quanto eu te fizer ver.', ref:'Ez 40:4'},
    {game:'texto', q:'O que o homem de bronze levava?', ops:['Uma cana de medir e um cordel','Uma espada','Uma harpa'], ref:'Ez 40:3', tip:'Ele ia medir o templo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Medindo o templo', ref:'Ez 40:5 – 41:26', bg:'templo', cue:'alianca', flags:{gente:[{...GUIA, x:200}]},
   hot:[{n:'medidas',x:300,y:240,label:'Portas, átrios e o lugar santíssimo'}], beats:[
    {nar:'E mediu o comprimento do lugar santíssimo, vinte côvados, e a largura, vinte côvados; e me disse: Este é o lugar santíssimo.', ref:'Ez 41:4'},
    {game:'lacuna', w:'santíssimo', ops:['grande','escuro']},
    {game:'texto', q:'Que parte do templo foi medida como um quadrado perfeito?', ops:['O lugar santíssimo','A cozinha','O muro de fora'], ref:'Ez 41:4', tip:'Vinte por vinte.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Separar o santo do profano', ref:'Ez 42', bg:'portas', cue:'alianca', flags:{gente:[{...EZE, x:170},{...GUIA, x:240}]},
   hot:[{n:'muro2',x:300,y:240,label:'Um muro ao redor'}], beats:[
    {nar:'Pelos quatro lados o mediu; tinha um muro em redor, de quinhentas canas de comprimento e de quinhentas de largura, para fazer separação entre o santo e o profano.', ref:'Ez 42:20'},
    {game:'lacuna', w:'profano', ops:['antigo','alto']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['No vigésimo quinto ano do cativeiro','Sobre um monte muito alto','Um homem como bronze com a cana de medir','Vê, ouve e põe no teu coração','Este é o lugar santíssimo','Um muro para separar o santo do profano'], ref:'Ez 40–42', done:'Catorze anos depois da queda, Ezequiel viu um novo templo, medido com cuidado. A santidade de Deus estava no centro, e um muro separava o santo do comum.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Vê com os teus olhos, e ouve com os teus ouvidos, e põe no teu coração', ref:'Ez 40:4'}
  ]}
 ],
 notes:{
  monte2:{tipo:'hist', t:'O vigésimo quinto ano', p:['Em 573 a.C., 25 anos depois do exílio e 14 depois da queda de Jerusalém, Ezequiel teve a última grande visão (Ez 40:1). O templo de Salomão estava em ruínas.','Ele foi levado a um monte muito alto e recebido por um homem que brilhava como bronze, com uma corda de linho e uma cana de medir (Ez 40:2-3). Devia ver, ouvir e contar tudo à casa de Israel (Ez 40:4).'], src:'Ez 40:1-4; Zc 2:1-2; Ap 11:1; 21:10,15.'},
  medidas:{tipo:'hist', t:'Portas, átrios e o lugar santíssimo', p:['O guia mede portas, átrios, câmaras, o altar e o santuário com precisão (Ez 40:5 – 41:26). Tudo é simétrico e ordenado, com enfeites de querubins e palmeiras (Ez 41:18-20).','O lugar santíssimo é um quadrado de 20 por 20 côvados (Ez 41:4), como o de Salomão (1Rs 6:20). Ezequiel, que era sacerdote, não entra nele, apenas o guia. As medidas mostram que Deus planeja o seu lugar de morada com cuidado.'], src:'1Rs 6:16-20; Ez 40:5 – 41:26; Hb 9:1-8.'},
  muro2:{tipo:'teo', t:'Um muro ao redor', p:['As câmaras dos sacerdotes serviam para comer as ofertas santas e trocar as vestes (Ez 42:13-14). Tudo ensinava a separar o santo do comum.','O muro de 500 canas em cada lado (um quadrado enorme) fazia separação entre o santo e o profano (Ez 42:20). Os sacerdotes antes não faziam essa diferença (Ez 22:26). A visão mostra um povo que aprendeu a honrar a santidade de Deus.'], src:'Lv 10:10; Ez 22:26; 42; 44:23.'}
 },
 endTitle:'O novo templo', endText:'No vigésimo quinto ano do exílio, catorze anos depois da queda de Jerusalém, a mão do Senhor veio sobre Ezequiel, e em visões ele foi levado à terra de Israel e colocado sobre um monte muito alto. Ali havia um homem que brilhava como bronze, com uma corda de linho e uma vara de medir na mão. Ele disse: filho do homem, olhe com atenção, ouça bem e guarde no coração tudo o que vou mostrar, e conte tudo ao povo de Israel. O homem mediu as portas, os pátios, as salas e o altar. Depois mediu o santuário e disse: este é o lugar santíssimo; ele era um quadrado de vinte por vinte. Por fim, mediu o muro ao redor, com quinhentas varas de cada lado, para separar o que é santo do que é comum.',
 events:[['O vigésimo quinto ano','Ez 40:1'],['Um monte muito alto','Ez 40:2'],['O homem como bronze','Ez 40:3'],['Vê, ouve e põe no coração','Ez 40:4'],['O lugar santíssimo','Ez 41:4'],['O santo e o profano','Ez 42:20']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Levou-me em espírito a um grande e alto monte e mostrou-me a grande cidade, a santa Jerusalém.','Ap 21:10'],['Não sabeis vós que sois o templo de Deus?','1Co 3:16'],['Derribai este templo, e em três dias o levantarei.','Jo 2:19']]},
 promessa:{t:'Deus prepara um lugar santo para habitar com o seu povo', ref:'Ez 40:4'},
 versiculo:{v:'Vê com os teus olhos, e ouve com os teus ouvidos, e põe no teu coração', ref:'Ez 40:4'},
 conversa:['Quando Ezequiel teve a visão do templo? (Ez 40:1)','O que o homem de bronze levava? (Ez 40:3)','Para que servia o muro? (Ez 42:20)'],
 read:'Leiam Ezequiel 40:1-4 e Apocalipse 21:10-16. Perguntem: o que a visão do templo diz sobre o desejo de Deus de morar com o seu povo?',
 estudo:{
  leitura:'1 Reis 6:14-22; Ezequiel 40–42; João 2:18-22; 1 Coríntios 3:16-17; Apocalipse 21:9-27',
  interpretar:[
   {q:'Quando e onde Ezequiel viu o novo templo?',
    ops:['No 25º ano do exílio, em visão, num monte alto','No 1º ano do exílio, acordado, junto ao rio Quebar','No dia em que voltou a Jerusalém, com os seus próprios olhos'],
    com:'No ano vigésimo quinto do nosso cativeiro... me pôs sobre um monte muito alto (Ez 40:1-2).', refs:'Ez 40:1-2'},
   {q:'Por que tantas medidas detalhadas?',
    com:'Para mostrar que Deus planeja com cuidado o lugar da sua morada e que a sua santidade está no centro (Ez 40–42).', refs:'Ez 40:5 – 42:20'},
   {q:'Qual era a função do muro ao redor?',
    ops:['Separar o santo do profano','Proteger a cidade dos inimigos','Dar sombra aos sacerdotes'],
    com:'Para fazer separação entre o santo e o profano (Ez 42:20).', refs:'Ez 42:20; 22:26'}
  ],
  comparar:{t:'a visão medida', passagens:[
    {ref:'Ez 40:3', t:'Um homem... com um cordel de linho na sua mão e uma cana de medir.'},
    {ref:'Zc 2:1', t:'Eis um homem que tinha na mão um cordel de medir.'},
    {ref:'Ap 21:15', t:'Tinha uma cana de ouro para medir a cidade.'}],
   q:'O que essas passagens mostram?',
   com:'Deus mede e prepara o lugar onde vai habitar com o seu povo, até a nova Jerusalém.'},
  cristo:'Ezequiel viu um templo novo e perfeito, com a santidade de Deus no centro. Jesus disse que ele mesmo é o templo: derribai este templo, e em três dias o levantarei (Jo 2:19-21). Por ele, o seu povo se torna templo do Espírito (1Co 3:16), e no fim a cidade inteira será a morada de Deus, com o Cordeiro no centro (Ap 21:22).',
  aplicar:['Separe um tempo esta semana para "ver, ouvir e guardar no coração" a Palavra.','Pense no que precisa ser separado como santo na sua vida.']
 }});

/* ===================== Ez 43–44 ===================== */
CAPS.push({...EXILIO, id:'ez-17', title:'Ezequiel 43–44: a glória volta à casa', ref:'Ez 43–44',
 scenes:[
  {place:'Pelo caminho do oriente', ref:'Ez 43:1-5', bg:'templo', cue:'sonho', flags:{gloria:true, gente:[{...EZE, x:200}]},
   hot:[{n:'volta',x:300,y:240,label:'A glória que tinha saído'}], beats:[
    {nar:'E eis que a glória do Deus de Israel vinha do caminho do oriente; e a sua voz era como a voz de muitas águas, e a terra resplandeceu por causa da sua glória. E a glória do Senhor entrou no templo.', ref:'Ez 43:2,4'},
    {game:'lacuna', w:'oriente', ops:['ocidente','mar']},
    {nar:'E levantou-me o Espírito e me levou ao átrio interior; e eis que a glória do Senhor encheu o templo.', ref:'Ez 43:5'},
    {game:'texto', q:'Por onde a glória voltou ao templo?', ops:['Pelo caminho do oriente','Pelo norte','Pelo mar'], ref:'Ez 43:2', tip:'Por onde tinha saído.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O lugar do meu trono', ref:'Ez 43:6-12', bg:'santuario', cue:'alianca', flags:{gloria:true, gente:[{...EZE, x:200}]},
   hot:[{n:'trono3',x:300,y:240,label:'Habitarei para sempre'}], beats:[
    {nar:'Filho do homem, este é o lugar do meu trono, e o lugar das plantas dos meus pés, onde habitarei no meio dos filhos de Israel para sempre.', ref:'Ez 43:7'},
    {game:'lacuna', w:'trono', ops:['campo','palácio']},
    {game:'texto', q:'O que Deus diz sobre o templo da visão?', ops:['É o lugar do seu trono, onde habitará para sempre','É só um prédio','Será destruído logo'], ref:'Ez 43:7', tip:'Uma presença permanente.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A porta fechada', ref:'Ez 44', bg:'portas', cue:'alianca', flags:{gente:[{id:'sacerdote',nm:'Sacerdote filho de Zadoque',r:'laA',x:200}]},
   hot:[{n:'porta3',x:300,y:240,label:'Os filhos de Zadoque'}], beats:[
    {nar:'Esta porta estará fechada, não se abrirá; ninguém entrará por ela, porque o Senhor, Deus de Israel, entrou por ela. Mas os sacerdotes levitas, filhos de Zadoque, que guardaram a guarda do meu santuário, se chegarão a mim para me servirem.', ref:'Ez 44:2,15'},
    {game:'lacuna', w:'porta', ops:['janela','mesa']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['A glória vem do caminho do oriente','A voz como de muitas águas','A glória do Senhor enche o templo','Este é o lugar do meu trono','A porta oriental fica fechada','Os filhos de Zadoque servirão'], ref:'Ez 43–44', done:'A glória que tinha saído do templo em Ezequiel 10–11 voltou pelo mesmo caminho e encheu a casa. Deus prometeu habitar ali para sempre, com sacerdotes fiéis servindo diante dele.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Este é o lugar do meu trono, onde habitarei no meio dos filhos de Israel para sempre', ref:'Ez 43:7'}
  ]}
 ],
 notes:{
  volta:{tipo:'teo', t:'A glória que tinha saído', p:['Em Ezequiel 10–11, a glória do Senhor saiu do templo pela porta oriental e parou no monte a leste. Agora, na visão do novo templo, ela volta pelo mesmo caminho do oriente (Ez 43:1-4).','A voz é como a de muitas águas, e a terra brilha com a glória (Ez 43:2). Ezequiel cai de rosto, como na primeira visão (Ez 43:3; 1:28). O livro que começou com a glória saindo termina com a glória voltando.'], src:'Ez 1:24,28; 10:18-19; 11:22-23; 43:1-5; Ap 1:15.'},
  trono3:{tipo:'teo', t:'Habitarei para sempre', p:['Deus diz: este é o lugar do meu trono e o lugar das plantas dos meus pés; aqui habitarei para sempre (Ez 43:7). O povo não devia mais profanar o nome de Deus com ídolos (Ez 43:7-9).','Ezequiel devia mostrar a casa ao povo para que se envergonhasse dos pecados e guardasse as suas leis (Ez 43:10-11). A lei da casa é a santidade completa (Ez 43:12).'], src:'Êx 25:8; 1Rs 8:27; Ez 43:6-12; Jo 1:14; Ap 21:3.'},
  porta3:{tipo:'hist', t:'Os filhos de Zadoque', p:['A porta oriental ficaria fechada, porque por ela o Senhor tinha entrado (Ez 44:1-2). Ninguém mais deveria usar o caminho reservado a Deus.','Os levitas que tinham servido aos ídolos perderiam o privilégio de servir no altar; só os sacerdotes filhos de Zadoque, que foram fiéis, se aproximariam de Deus (Ez 44:10-16). Zadoque foi o sacerdote fiel no tempo de Davi e Salomão (1Rs 1:32-39; 2:35).'], src:'1Sm 2:35; 1Rs 2:35; Ez 44; Hb 10:19-22; 1Pe 2:9.'}
 },
 endTitle:'A glória volta', endText:'O homem levou Ezequiel até a porta que dá para o oriente. E a glória do Deus de Israel vinha do oriente; a sua voz era como o som de muitas águas, e a terra brilhava com a sua glória. A visão era como a que ele tinha visto junto ao rio Quebar, e Ezequiel caiu com o rosto no chão. A glória do Senhor entrou no templo pela porta do oriente, e o Espírito levou Ezequiel ao pátio interno, e a glória do Senhor encheu o templo. Deus disse: filho do homem, este é o lugar do meu trono e o lugar onde ponho os pés; aqui vou morar no meio do povo de Israel para sempre. A porta do oriente ficaria fechada, porque o Senhor tinha entrado por ela. E os sacerdotes fiéis, filhos de Zadoque, serviriam diante dele.',
 events:[['A glória vem do oriente','Ez 43:2'],['A voz de muitas águas','Ez 43:2'],['A glória enche o templo','Ez 43:5'],['O lugar do meu trono','Ez 43:7'],['A porta fechada','Ez 44:2'],['Os filhos de Zadoque','Ez 44:15']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A sua voz, como a voz de muitas águas.','Ap 1:15'],['Eis aqui o tabernáculo de Deus com os homens, pois com eles habitará.','Ap 21:3'],['Vós sois... o sacerdócio real.','1Pe 2:9']]},
 promessa:{t:'Deus habitará no meio do seu povo para sempre', ref:'Ez 43:7'},
 versiculo:{v:'Este é o lugar do meu trono, onde habitarei no meio dos filhos de Israel para sempre', ref:'Ez 43:7'},
 conversa:['Por onde a glória voltou? (Ez 43:2)','O que Deus disse sobre o templo? (Ez 43:7)','Por que a porta oriental ficou fechada? (Ez 44:2)'],
 read:'Leiam Ezequiel 43:1-7 e Apocalipse 21:1-3. Perguntem: o que significa que Deus quer habitar com o seu povo para sempre?',
 estudo:{
  leitura:'Ezequiel 10:18-19; 11:22-23; 43–44; João 1:14; Apocalipse 1:12-16; 21:1-3',
  interpretar:[
   {q:'Como a volta da glória se liga a Ez 10–11?',
    ops:['Ela volta pelo mesmo caminho do oriente por onde tinha saído','Ela volta por outro caminho, o do norte, porque o oriente ficou impuro','Ela não volta mais, e o templo da visão fica vazio para sempre'],
    com:'A glória do Deus de Israel vinha do caminho do oriente (Ez 43:2; compare Ez 11:23).', refs:'Ez 11:22-23; 43:1-5'},
   {q:'O que Deus promete em Ez 43:7?',
    com:'Que aquele lugar seria o seu trono e que ele habitaria no meio do povo para sempre (Ez 43:7).', refs:'Ez 43:6-9'},
   {q:'Por que só os filhos de Zadoque serviriam no altar?',
    ops:['Porque foram fiéis quando outros se desviaram','Porque eram os mais ricos entre os levitas','Porque eram os únicos que voltaram do exílio'],
    com:'Os filhos de Zadoque, que guardaram a guarda do meu santuário (Ez 44:15).', refs:'Ez 44:10-16'}
  ],
  comparar:{t:'Deus habitando com o seu povo', passagens:[
    {ref:'Êx 25:8', t:'E me farão um santuário, e habitarei no meio deles.'},
    {ref:'Ez 43:7', t:'Onde habitarei no meio dos filhos de Israel para sempre.'},
    {ref:'Ap 21:3', t:'Eis aqui o tabernáculo de Deus com os homens.'}],
   q:'O que essas passagens mostram?',
   com:'Do tabernáculo à nova Jerusalém, o desejo de Deus é habitar com o seu povo.'},
  cristo:'A glória que saiu do templo voltou na visão de Ezequiel. E voltou de verdade quando o Verbo se fez carne e habitou entre nós, e vimos a sua glória (Jo 1:14). Jesus, cuja voz é como a de muitas águas (Ap 1:15), faz do seu povo um sacerdócio santo (1Pe 2:9), e no fim Deus habitará com os homens para sempre (Ap 21:3).',
  aplicar:['Agradeça porque, em Jesus, a glória de Deus veio morar entre nós.','Peça a Deus fidelidade como a dos filhos de Zadoque.']
 }});

/* ===================== Ez 45–46 ===================== */
CAPS.push({...EXILIO, id:'ez-18', title:'Ezequiel 45–46: o príncipe e as ofertas', ref:'Ez 45–46',
 scenes:[
  {place:'A porção santa', ref:'Ez 45:1-8', bg:'campina', cue:'alianca', flags:{gente:[{id:'principe',nm:'O príncipe',r:'laB',x:200}]},
   hot:[{n:'porcao',x:300,y:240,label:'A terra repartida com justiça'}], beats:[
    {nar:'Quando repartirdes a terra em herança, oferecereis uma oferta alçada ao Senhor, uma porção santa da terra. E os meus príncipes nunca mais oprimirão o meu povo.', ref:'Ez 45:1,8'},
    {game:'lacuna', w:'oprimirão', ops:['ajudarão','visitarão']},
    {game:'texto', q:'O que Deus promete sobre os príncipes?', ops:['Que nunca mais oprimiriam o povo','Que seriam mais ricos','Que fariam guerras'], ref:'Ez 45:8', tip:'O contrário dos maus pastores.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Balanças justas', ref:'Ez 45:9-25', bg:'portas', cue:'alianca', flags:{gente:[{id:'comerciante',nm:'Comerciante',r:'laD',x:170},{id:'principe',nm:'O príncipe',r:'laB',x:240}]},
   hot:[{n:'balancas',x:300,y:240,label:'A Páscoa no novo templo'}], beats:[
    {nar:'Basta-vos, ó príncipes de Israel; afastai a violência e a destruição e praticai juízo e justiça. Tereis balanças justas, e efa justo, e bato justo.', ref:'Ez 45:9-10'},
    {game:'lacuna', w:'balanças', ops:['espadas','coroas']},
    {nar:'No primeiro mês, aos catorze dias do mês, tereis a Páscoa, uma festa de sete dias.', ref:'Ez 45:21'},
    {game:'texto', q:'O que Deus exigia dos príncipes em Ez 45:9-10?', ops:['Justiça e balanças honestas','Mais impostos','Templos de ouro'], ref:'Ez 45:9-10', tip:'Nada de enganar no peso.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O príncipe no meio do povo', ref:'Ez 46', bg:'templo', cue:'alianca', flags:{gente:[{id:'principe',nm:'O príncipe',r:'laB',x:200},...EXIL.slice(0,2)]},
   hot:[{n:'principe2',x:300,y:240,label:'Entrando e saindo com o povo'}], beats:[
    {nar:'E o príncipe entrará no meio deles, quando eles entrarem, e sairá, quando eles saírem. E o príncipe não tomará nada da herança do povo, para os oprimir.', ref:'Ez 46:10,18'},
    {game:'lacuna', w:'príncipe', ops:['soldado','escravo']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Uma porção santa da terra','Os príncipes nunca mais oprimirão','Afastai a violência; praticai a justiça','Balanças justas','A Páscoa no primeiro mês','O príncipe entra e sai no meio do povo'], ref:'Ez 45–46', done:'Na visão da restauração, a terra seria repartida com justiça, o comércio seria honesto, as festas seriam guardadas e o príncipe andaria no meio do povo, sem oprimi-lo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Afastai a violência e a destruição e praticai juízo e justiça', ref:'Ez 45:9'}
  ]}
 ],
 notes:{
  porcao:{tipo:'teo', t:'A terra repartida com justiça', p:['No centro da terra restaurada haveria uma porção santa para o templo, os sacerdotes e os levitas, e uma porção para o príncipe (Ez 45:1-8).','Com terra própria, o príncipe não precisaria tomar a terra do povo: os meus príncipes nunca mais oprimirão o meu povo (Ez 45:8). É o oposto de reis como Acabe, que tomou a vinha de Nabote (1Rs 21).'], src:'Nm 34–35; 1Rs 21; Ez 34:1-10; 45:1-8.'},
  balancas:{tipo:'teo', t:'A Páscoa no novo templo', p:['Deus diz aos príncipes: basta! Afastem a violência e pratiquem a justiça; parem de expulsar o povo das suas terras (Ez 45:9). Pesos e medidas seriam honestos (Ez 45:10-12; Pv 11:1).','O príncipe proveria as ofertas para as festas, inclusive a Páscoa no dia 14 do primeiro mês, para fazer expiação pela casa de Israel (Ez 45:17,21-25).'], src:'Êx 12:1-14; Lv 19:35-36; Pv 11:1; Ez 45:9-25; Mq 6:10-11.'},
  principe2:{tipo:'teo', t:'Entrando e saindo com o povo', p:['O príncipe da visão é um líder diferente: adora junto com o povo, entrando e saindo com eles nas festas (Ez 46:9-10). Ele não é sacerdote; prostra-se à porta e oferece as ofertas (Ez 46:2).','Ele não pode tomar a herança do povo; só dar da sua própria herança (Ez 46:16-18). É o retrato do pastor da casa de Davi prometido em Ez 34:24 e 37:25.'], src:'Ez 34:23-24; 37:24-25; 46; Mc 10:42-45.'}
 },
 endTitle:'Um príncipe justo', endText:'Quando a terra fosse repartida, uma porção santa seria separada para o Senhor, para o templo e para os sacerdotes, e outra para o príncipe; assim os meus príncipes nunca mais oprimirão o meu povo. Deus disse: chega, príncipes de Israel! Afastem a violência e a opressão e pratiquem o direito e a justiça; usem balanças e medidas honestas. O príncipe daria as ofertas para as festas e para os sábados, e a Páscoa seria celebrada no dia catorze do primeiro mês, por sete dias. Nas festas, o príncipe entraria no meio do povo quando eles entrassem e sairia quando eles saíssem. E ele não tomaria nada da herança do povo; daria só do que era seu.',
 events:[['A porção santa','Ez 45:1'],['Nunca mais oprimirão','Ez 45:8'],['Praticai juízo e justiça','Ez 45:9'],['Balanças justas','Ez 45:10'],['A Páscoa','Ez 45:21'],['O príncipe no meio do povo','Ez 46:10']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O Filho do Homem não veio para ser servido, mas para servir.','Mc 10:45'],['Cristo, nossa páscoa, foi sacrificado por nós.','1Co 5:7'],['Eu estou no meio de vós como quem serve.','Lc 22:27']]},
 promessa:{t:'Os príncipes nunca mais oprimirão o povo de Deus', ref:'Ez 45:8'},
 versiculo:{v:'Afastai a violência e a destruição e praticai juízo e justiça', ref:'Ez 45:9'},
 conversa:['O que os príncipes não fariam mais? (Ez 45:8)','O que Deus exigia no comércio? (Ez 45:10)','Onde o príncipe andaria nas festas? (Ez 46:10)'],
 read:'Leiam Ezequiel 45:8-10 e Marcos 10:42-45. Perguntem: como Jesus mostra um jeito novo de liderar?',
 estudo:{
  leitura:'1 Reis 21:1-19; Ezequiel 45–46; Miqueias 6:8-11; Marcos 10:42-45; Lucas 22:24-27; 1 Coríntios 5:7-8',
  interpretar:[
   {q:'Por que o príncipe recebeu uma porção própria de terra?',
    ops:['Para não precisar tomar a terra do povo','Para plantar as uvas e o trigo do templo','Para construir ali um segundo santuário'],
    com:'E os meus príncipes nunca mais oprimirão o meu povo (Ez 45:8).', refs:'Ez 45:7-8; 46:18'},
   {q:'O que Deus exigia dos líderes em Ez 45:9-10?',
    com:'Parar a violência, praticar a justiça e usar balanças e medidas honestas (Ez 45:9-10).', refs:'Ez 45:9-12'},
   {q:'Como o príncipe se comportaria nas festas?',
    ops:['Entrando e saindo no meio do povo','Ficando sentado num trono mais alto','Entrando antes de todos e sozinho'],
    com:'O príncipe entrará no meio deles, quando eles entrarem (Ez 46:10).', refs:'Ez 46:9-10'}
  ],
  comparar:{t:'o líder que serve', passagens:[
    {ref:'Ez 46:10', t:'O príncipe entrará no meio deles.'},
    {ref:'Mc 10:45', t:'O Filho do Homem não veio para ser servido, mas para servir.'},
    {ref:'Lc 22:27', t:'Eu estou no meio de vós como quem serve.'}],
   q:'O que essas passagens mostram?',
   com:'O príncipe justo de Ezequiel aponta para Jesus, o Rei que serve no meio do seu povo.'},
  cristo:'Ezequiel viu um príncipe que não oprimiria o povo, mas andaria no meio dele. Jesus é esse Rei: disse que estava no meio dos discípulos como quem serve (Lc 22:27) e deu a sua vida em resgate de muitos (Mc 10:45). A Páscoa que o príncipe oferecia aponta para Cristo, a nossa Páscoa (1Co 5:7).',
  aplicar:['Seja honesto em algo pequeno esta semana: troco, horário, palavra.','Se você lidera, sirva alguém do seu grupo de forma concreta.']
 }});

/* ===================== Ez 47 ===================== */
CAPS.push({...EXILIO, id:'ez-19', title:'Ezequiel 47: o rio que sai do templo', ref:'Ez 47',
 scenes:[
  {place:'Águas debaixo do umbral', ref:'Ez 47:1-5', bg:'templo', cue:'sonho', flags:{gente:[{...EZE, x:160},{...GUIA, x:230}]},
   hot:[{n:'rio2',x:300,y:240,label:'Até os tornozelos, joelhos, lombos'}], beats:[
    {nar:'Depois disso, me fez voltar à entrada da casa, e eis que saíam umas águas por debaixo do umbral da casa, para o oriente. E mediu mil côvados e me fez passar pelas águas: águas que me davam pelos artelhos; e depois pelos joelhos; e depois pelos lombos; era um rio que eu não podia atravessar.', ref:'Ez 47:1,3-5'},
    {game:'lacuna', w:'rio', ops:['muro','monte']},
    {game:'texto', q:'O que acontecia com as águas à medida que se afastavam do templo?', ops:['Ficavam cada vez mais fundas','Secavam','Ficavam iguais'], ref:'Ez 47:3-5', tip:'Até não dar mais pé.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Tudo viverá aonde o rio chegar', ref:'Ez 47:6-10', bg:'jordao', cue:'alianca', flags:{gente:[{id:'pescador',nm:'Pescador',r:'laC',x:200}]},
   hot:[{n:'marmorto',x:300,y:240,label:'O mar Morto curado'}], beats:[
    {nar:'E será que toda criatura vivente que passar por onde quer que entrarem esses dois ribeiros viverá; e haverá muitíssimo peixe, porque lá chegarão essas águas e serão saudáveis; e viverá tudo por onde quer que entrar este ribeiro.', ref:'Ez 47:9'},
    {game:'lacuna', w:'peixe', ops:['areia','sal']},
    {nar:'Estarão em pé junto dele pescadores, desde En-Gedi até En-Eglaim.', ref:'Ez 47:10'},
    {game:'texto', q:'O que o rio fazia com o mar Morto?', ops:['Curava as águas e enchia de peixes','Secava o mar','Fazia o mar ficar mais salgado'], ref:'Ez 47:8-9', tip:'Vida onde havia morte.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Folhas para remédio', ref:'Ez 47:12-23', bg:'campo', cue:'alianca', flags:{gloria:true, gente:EXIL},
   hot:[{n:'arvores',x:300,y:240,label:'O estrangeiro também herdará'}], beats:[
    {nar:'E junto ao rio, à sua margem, crescerá toda sorte de árvore que dá fruto para se comer; não cairá a sua folha, nem perecerá o seu fruto; nos seus meses produzirá novos frutos, porque as suas águas saem do santuário; e o seu fruto servirá de alimento, e a sua folha, de remédio.', ref:'Ez 47:12'},
    {game:'lacuna', w:'remédio', ops:['enfeite','telhado']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Águas saíam por debaixo do umbral','Até os tornozelos','Até os joelhos e os lombos','Um rio que não se podia atravessar','Tudo viverá por onde o rio entrar','A folha servirá de remédio'], ref:'Ez 47', done:'Do templo de Deus saía um rio que crescia sempre e levava vida até ao mar Morto. Árvores davam fruto todo mês e folhas para cura. Onde chega o rio de Deus, tudo vive.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E viverá tudo por onde quer que entrar este ribeiro', ref:'Ez 47:9'}
  ]}
 ],
 notes:{
  rio2:{tipo:'teo', t:'Até os tornozelos, joelhos, lombos', p:['Da entrada do templo saía um fio de água para o oriente (Ez 47:1). O guia mediu a cada mil côvados: a água chegava aos tornozelos, depois aos joelhos, à cintura, e então virou um rio que só se atravessava nadando (Ez 47:3-5).','Rios não crescem assim sem afluentes; este cresce porque nasce de Deus. Lembra o rio que saía do Éden para regar o jardim (Gn 2:10) e o Salmo 46:4: há um rio cujas correntes alegram a cidade de Deus.'], src:'Gn 2:10-14; Sl 46:4; Ez 47:1-5; Jl 3:18; Zc 14:8.'},
  marmorto:{tipo:'hist', t:'O mar Morto curado', p:['O rio descia pelo deserto da Judeia até o mar Morto, tão salgado que nada vive nele (Ez 47:8). Ali as águas seriam curadas, e haveria peixe como no Mediterrâneo (Ez 47:8-10).','Pescadores estenderiam redes de En-Gedi a En-Eglaim, nas margens do mar (Ez 47:10). Só os pântanos ficariam salgados, para dar sal (Ez 47:11). Onde o rio chega, tudo vive (Ez 47:9).'], src:'Ez 47:6-11; Jo 21:6-11; Mt 4:19.'},
  arvores:{tipo:'teo', t:'O estrangeiro também herdará', p:['Nas margens cresceriam árvores frutíferas que nunca perdem as folhas e dão fruto novo todo mês, porque a água vem do santuário; o fruto alimenta e as folhas curam (Ez 47:12).','O Apocalipse retoma a imagem: o rio da água da vida sai do trono de Deus e do Cordeiro, e a árvore da vida dá fruto todo mês, e as suas folhas servem para a cura das nações (Ap 22:1-2). Ezequiel também manda dar herança aos estrangeiros que moram entre o povo (Ez 47:22-23).'], src:'Sl 1:3; Ez 47:12-23; Jo 7:37-39; Ap 22:1-2.'}
 },
 endTitle:'O rio da vida', endText:'O homem levou Ezequiel de volta à entrada do templo, e ele viu água saindo debaixo da soleira, correndo para o oriente. O homem mediu mil côvados e o fez atravessar: a água chegava aos tornozelos. Mediu mais mil: chegava aos joelhos. Mais mil: chegava à cintura. Mais mil: era um rio que não se podia atravessar a pé, só nadando. Ele explicou: esta água desce pelo deserto até o mar Morto, e as suas águas serão curadas; aonde o rio chegar, tudo viverá, e haverá muitos peixes. Pescadores lançarão redes em suas margens. Dos dois lados do rio crescerão árvores frutíferas; as folhas não murcharão e todo mês darão frutos novos, porque a água vem do santuário. O fruto servirá de alimento, e as folhas, de remédio.',
 events:[['Águas debaixo do umbral','Ez 47:1'],['Até os tornozelos','Ez 47:3'],['Um rio que não se atravessa','Ez 47:5'],['O mar Morto curado','Ez 47:8'],['Tudo viverá','Ez 47:9'],['Folhas para remédio','Ez 47:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Quem crê em mim... rios de água viva correrão do seu ventre.','Jo 7:38'],['Mostrou-me o rio puro da água da vida, claro como cristal, que procedia do trono de Deus e do Cordeiro.','Ap 22:1'],['As folhas da árvore são para a saúde das nações.','Ap 22:2']]},
 promessa:{t:'Onde chega o rio de Deus, tudo vive', ref:'Ez 47:9'},
 versiculo:{v:'E viverá tudo por onde quer que entrar este ribeiro', ref:'Ez 47:9'},
 conversa:['De onde saía o rio? (Ez 47:1)','O que acontecia com a profundidade? (Ez 47:3-5)','Para que serviam as folhas das árvores? (Ez 47:12)'],
 read:'Leiam Ezequiel 47:1-12 e João 7:37-39. Perguntem: em que lugares "mortos" eu preciso do rio de Deus?',
 estudo:{
  leitura:'Gênesis 2:8-14; Salmo 46:4-5; Ezequiel 47; Zacarias 14:8; João 7:37-39; Apocalipse 22:1-5',
  interpretar:[
   {q:'De onde vinha o rio da visão?',
    ops:['Do templo, a casa de Deus','Do palácio, a casa do rei','De uma fonte junto ao mar Morto'],
    com:'Saíam umas águas por debaixo do umbral da casa (Ez 47:1).', refs:'Ez 47:1-2'},
   {q:'O que o rio fazia com o mar Morto?',
    com:'Curava as suas águas e enchia o mar de vida e de peixes (Ez 47:8-10).', refs:'Ez 47:6-11'},
   {q:'Como Jesus usou a imagem do rio?',
    ops:['Disse que de quem crê nele correriam rios de água viva, falando do Espírito','Disse que quem bebesse da água do Jordão ficaria curado de todas as suas doenças','Disse que o rio secaria quando o templo fosse destruído pelos exércitos romanos'],
    com:'Rios de água viva correrão do seu ventre. E isso disse ele do Espírito (Jo 7:38-39).', refs:'Jo 7:37-39'}
  ],
  comparar:{t:'o rio de Deus', passagens:[
    {ref:'Ez 47:9', t:'E viverá tudo por onde quer que entrar este ribeiro.'},
    {ref:'Jo 7:38', t:'Rios de água viva correrão do seu ventre.'},
    {ref:'Ap 22:1', t:'O rio puro da água da vida... que procedia do trono de Deus e do Cordeiro.'}],
   q:'O que essas passagens mostram?',
   com:'O rio de vida que sai da presença de Deus é dado por Jesus pelo Espírito e correrá na nova criação.'},
  cristo:'Ezequiel viu um rio saindo do templo e dando vida até ao mar Morto. Jesus, de pé na festa, clamou: quem crê em mim, rios de água viva correrão do seu interior, falando do Espírito (Jo 7:37-39). Ele é o templo de onde sai a vida, e no fim o rio da água da vida correrá do trono de Deus e do Cordeiro (Ap 22:1).',
  aplicar:['Peça ao Espírito Santo que leve vida a uma área "morta" da sua vida.','Leve uma palavra de cura a alguém, como as folhas do rio.']
 }});

/* ===================== Ez 48 ===================== */
CAPS.push({...EXILIO, id:'ez-20', title:'Ezequiel 48: o Senhor está ali', ref:'Ez 48',
 scenes:[
  {place:'As doze tribos', ref:'Ez 48:1-29', bg:'campina', cue:'alianca', flags:{gente:EXIL},
   hot:[{n:'tribos',x:300,y:240,label:'Faixas iguais de terra'}], beats:[
    {nar:'Estes, pois, são os nomes das tribos: desde a extremidade do norte, Dã, uma porção. Esta é a terra que sorteareis em herança às tribos de Israel; e estas são as suas porções, diz o Senhor Jeová.', ref:'Ez 48:1,29'},
    {game:'lacuna', w:'tribos', ops:['nações','cidades']},
    {game:'texto', q:'Como a terra seria repartida?', ops:['Entre as doze tribos, em porções','Só para o rei','Para os babilônios'], ref:'Ez 48:1-29', tip:'Todas as tribos reunidas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Doze portas', ref:'Ez 48:30-34', bg:'portas', cue:'alianca', flags:{aberto:true, gente:EXIL.slice(0,3)},
   hot:[{n:'portas2',x:300,y:240,label:'Um nome em cada porta'}], beats:[
    {nar:'E estas são as saídas da cidade: e as portas da cidade, segundo os nomes das tribos de Israel; três portas ao norte, a porta de Rúben, uma; a porta de Judá, outra; a porta de Levi, outra.', ref:'Ez 48:30-31'},
    {game:'lacuna', w:'portas', ops:['torres','casas']},
    {game:'texto', q:'Com que nomes eram chamadas as portas da cidade?', ops:['Com os nomes das tribos de Israel','Com nomes de reis','Com nomes de deuses'], ref:'Ez 48:31', tip:'Três de cada lado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Jeová-Samá', ref:'Ez 48:35', bg:'ceu', cue:'sonho', flags:{gloria:true, gente:EXIL},
   hot:[{n:'sama',x:300,y:240,label:'O nome da cidade'}], beats:[
    {nar:'Dezoito mil côvados em redor; e o nome da cidade desde aquele dia será: O Senhor Está Ali.', ref:'Ez 48:35'},
    {game:'lacuna', w:'Ali', ops:['Longe','Calado']},
    {who:'Ezequiel', t:'O Senhor está ali.', ref:'Ez 48:35'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Os nomes das tribos desde o norte','Dã, uma porção','A herança das tribos de Israel','As portas segundo os nomes das tribos','Três portas de cada lado','O nome da cidade: O Senhor Está Ali'], ref:'Ez 48', done:'Ezequiel termina com a terra repartida entre todas as tribos e uma cidade de doze portas. O nome dela resume toda a esperança: O Senhor está ali. O livro que começou com a glória longe termina com Deus presente para sempre.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O nome da cidade desde aquele dia será: O Senhor Está Ali', ref:'Ez 48:35'}
  ]}
 ],
 notes:{
  tribos:{tipo:'hist', t:'Faixas iguais de terra', p:['O livro termina com a terra repartida em faixas para as doze tribos, de norte a sul, com a porção santa no centro (Ez 48:1-29). Todas as tribos, até as do norte, levadas pela Assíria em 722 a.C., aparecem reunidas.','A ordem é diferente da de Josué: os filhos das servas ficam mais longe, e Judá e Benjamim cercam a porção santa (Ez 48:7-8,22-23). É uma imagem da unidade do povo de Deus restaurado ao redor da presença de Deus.'], src:'Js 13–19; Ez 37:15-22; 48:1-29.'},
  portas2:{tipo:'hist', t:'Um nome em cada porta', p:['A cidade teria doze portas, três de cada lado, cada uma com o nome de uma tribo (Ez 48:30-34). Todo o povo teria acesso.','O Apocalipse descreve a nova Jerusalém com doze portas com os nomes das doze tribos e doze fundamentos com os nomes dos doze apóstolos (Ap 21:12-14).'], src:'Ez 48:30-34; Ap 21:10-14.'},
  sama:{tipo:'teo', t:'O nome da cidade', p:['O livro de Ezequiel começou com a glória de Deus aparecendo longe, junto ao rio Quebar, e depois saindo do templo. Termina com o nome da cidade: Yahweh Shammah, "O Senhor está ali" (Ez 48:35).','É o resumo de toda a esperança bíblica: Deus presente com o seu povo, para sempre. Jesus é Emanuel, Deus conosco (Mt 1:23), e no fim: eis o tabernáculo de Deus com os homens, ele habitará com eles (Ap 21:3).'], src:'Êx 33:14-16; Ez 1:28; 10:18; 48:35; Mt 1:23; Ap 21:3; 22:3-4.'}
 },
 endTitle:'O Senhor está ali', endText:'O livro de Ezequiel termina com a terra repartida entre as doze tribos de Israel, de Dã, no extremo norte, até Gade, no sul, com a porção santa do Senhor no centro. Todas as tribos estavam reunidas de novo. A cidade teria doze portas, três de cada lado, cada uma com o nome de uma tribo: as portas de Rúben, de Judá, de Levi e as outras. Toda a volta da cidade mediria dezoito mil côvados. E o nome da cidade, desde aquele dia, seria: O Senhor Está Ali.',
 events:[['Desde o norte, Dã','Ez 48:1'],['A porção santa no centro','Ez 48:8'],['A herança das tribos','Ez 48:29'],['As doze portas','Ez 48:31'],['Dezoito mil côvados','Ez 48:35'],['O Senhor Está Ali','Ez 48:35']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Chamarão o seu nome Emanuel, que traduzido é: Deus conosco.','Mt 1:23'],['Tinha doze portas... e nomes escritos sobre elas, que são os nomes das doze tribos.','Ap 21:12'],['Eis aqui o tabernáculo de Deus com os homens, pois com eles habitará.','Ap 21:3']]},
 promessa:{t:'O Senhor estará com o seu povo para sempre', ref:'Ez 48:35'},
 versiculo:{v:'O nome da cidade desde aquele dia será: O Senhor Está Ali', ref:'Ez 48:35'},
 conversa:['Entre quem a terra foi repartida? (Ez 48:1-29)','Quantas portas a cidade teria? (Ez 48:31-34)','Qual é o nome da cidade? (Ez 48:35)'],
 read:'Leiam Ezequiel 48:30-35 e Apocalipse 21:1-4,10-14. Perguntem: o que significa para mim que "o Senhor está ali"?',
 estudo:{
  leitura:'Êxodo 33:12-16; Ezequiel 1:1-3; 48; Mateus 1:21-23; 28:20; Apocalipse 21:1-14; 22:3-5',
  interpretar:[
   {q:'O que a divisão da terra entre as doze tribos mostra?',
    ops:['O povo de Deus inteiro reunido de novo','Que cada tribo viveria separada e com um rei próprio','Que Judá recebeu mais terra que as outras tribos'],
    com:'Esta é a terra que sorteareis em herança às tribos de Israel (Ez 48:29).', refs:'Ez 48:1-29'},
   {q:'Como o fim de Ezequiel se liga ao começo do livro?',
    com:'O livro começa com a glória de Deus vista longe, no exílio, e termina com a cidade chamada "O Senhor está ali" (Ez 1:1-3; 48:35).', refs:'Ez 1:1-3,28; 48:35'},
   {q:'Onde o Apocalipse retoma Ez 48?',
    ops:['Na nova Jerusalém de doze portas com os nomes das tribos','Nas cartas às sete igrejas que ficavam na província da Ásia','Na visão dos quatro cavaleiros que saem pela terra'],
    com:'Tinha doze portas... os nomes das doze tribos dos filhos de Israel (Ap 21:12).', refs:'Ap 21:10-14'}
  ],
  comparar:{t:'Deus conosco', passagens:[
    {ref:'Ez 48:35', t:'O Senhor Está Ali.'},
    {ref:'Mt 1:23', t:'Emanuel, que traduzido é: Deus conosco.'},
    {ref:'Ap 21:3', t:'Eis aqui o tabernáculo de Deus com os homens.'}],
   q:'O que essas passagens mostram?',
   com:'A promessa da presença de Deus atravessa a Bíblia e se cumpre em Jesus e na nova criação.'},
  cristo:'Ezequiel termina com a cidade chamada "O Senhor está ali". Em Jesus, essa promessa começou a se cumprir: ele é Emanuel, Deus conosco (Mt 1:23), e prometeu estar com os seus todos os dias (Mt 28:20). No fim, a nova Jerusalém terá doze portas, e o próprio Deus e o Cordeiro estarão no meio dela (Ap 21:3,22).',
  aplicar:['Agradeça a Deus porque, em Cristo, ele está com você hoje.','Leia Apocalipse 21:1-4 e imagine a cidade onde "o Senhor está ali".']
 }});

})();
