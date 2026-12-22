/* Isaías por blocos, lote 5: Is 49 – 55. */
window.CAPS = window.CAPS || [];
(function(){
const EXILIO = {era:'exilio', eraName:'O exílio na Babilônia'};
const ISA = {id:'isaias', nm:'Isaías', k:'old', r:'laA'};
const EXIL = [{id:'exilado',nm:'Exilado',r:'laC',x:110},{id:'exilado',nm:'Exilada',k:'woman',r:'laE',x:170},{id:'exilado',nm:'Exilado',r:'laA',x:230},{id:'exilado',nm:'Exilado',k:'old',r:'laD',x:290}];

/* ===================== Is 49 ===================== */
CAPS.push({...EXILIO, id:'is-26', title:'Isaías 49: luz para os gentios', ref:'Is 49',
 scenes:[
  {place:'Desde o ventre me chamou', ref:'Is 49:1-6', bg:'mar', cue:'sonho', flags:{gloria:true},
   hot:[{n:'servo2',x:300,y:240,label:'O segundo cântico do Servo'}], beats:[
    {nar:'Ouvi-me, ilhas. O Senhor me chamou desde o ventre; fez a minha boca como uma espada aguda.', ref:'Is 49:1-2'},
    {nar:'Pouco é que sejas o meu servo, para restaurares as tribos de Jacó; também te dei para luz dos gentios, para seres a minha salvação até à extremidade da terra.', ref:'Is 49:6'},
    {game:'lacuna', w:'luz', ops:['rei','muro']},
    {game:'texto', q:'Até onde chegaria a salvação levada pelo Servo?', ops:['Até à extremidade da terra','Só até Jerusalém','Só às tribos de Jacó'], ref:'Is 49:6', tip:'Pouco é só Israel.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'No tempo aceitável', ref:'Is 49:7-13', bg:'estrada', cue:'alianca', flags:{gente:EXIL},
   hot:[{n:'aceitavel',x:300,y:240,label:'Saí, presos'}], beats:[
    {nar:'No tempo aceitável, te ouvi e, no dia da salvação, te ajudei. Para dizeres aos presos: Saí; e aos que estão em trevas: Aparecei.', ref:'Is 49:8-9'},
    {game:'lacuna', w:'aceitável', ops:['perdido','escuro']},
    {game:'texto', q:'O que o Servo diria aos presos?', ops:['Saí','Ficai','Calai'], ref:'Is 49:9', tip:'Libertação.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Nas palmas das minhas mãos', ref:'Is 49:14-26', bg:'portas', cue:'alianca', flags:{gente:[{id:'siao',nm:'Sião',k:'woman',r:'laE',x:200,ex:'chora'}]},
   hot:[{n:'palmas',x:300,y:240,label:'Mais que uma mãe'}], beats:[
    {nar:'Mas Sião diz: Já me desamparou o Senhor; o Senhor se esqueceu de mim.', ref:'Is 49:14'},
    {who:'Isaías', t:'Pode uma mulher esquecer-se tanto do filho que cria, que se não compadeça dele? Mas, ainda que esta se esquecesse, eu, todavia, me não esquecerei de ti. Eis que, nas palmas das minhas mãos, eu te tenho gravado.', ref:'Is 49:15-16'},
    {game:'lacuna', w:'mãos', ops:['portas','pedras']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['O Senhor me chamou desde o ventre','Luz dos gentios até os confins da terra','No dia da salvação te ajudei','Dizer aos presos: Saí','Sião diz: o Senhor se esqueceu de mim','Nas palmas das minhas mãos eu te gravei'], ref:'Is 49', done:'O Servo levaria a salvação até os confins da terra. E a Sião que se sentia esquecida, Deus responde com um amor maior que o de mãe: o seu nome está gravado nas mãos dele.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eis que, nas palmas das minhas mãos, eu te tenho gravado', ref:'Is 49:16'}
  ]}
 ],
 notes:{
  servo2:{tipo:'teo', t:'O segundo cântico do Servo', p:['No segundo cântico, o próprio Servo fala: chamado desde o ventre, com a boca como espada afiada (Is 49:1-2). Ele é chamado "Israel" (Is 49:3), mas tem a missão de restaurar Israel (Is 49:5): é o Israel verdadeiro, o que Israel deveria ter sido.','Restaurar só Jacó seria pouco: ele seria luz das nações até os confins da terra (Is 49:6). Paulo e Barnabé citam este verso ao pregar aos gentios (At 13:47), e Simeão chama Jesus de luz para os gentios (Lc 2:32).'], src:'Is 49:1-6; Lc 2:32; At 13:46-47; Ap 1:16.'},
  aceitavel:{tipo:'teo', t:'Saí, presos', p:['Deus responde ao Servo no tempo aceitável e o faz aliança do povo (Is 49:8). A missão: dizer aos presos "saí" e conduzir o povo como pastor, junto a fontes de água (Is 49:9-10).','Paulo cita Is 49:8: eis agora o tempo aceitável, eis agora o dia da salvação (2Co 6:2). O dia da salvação começou com Jesus.'], src:'Is 49:7-13; 61:1-2; Lc 4:18-19; 2Co 6:1-2.'},
  palmas:{tipo:'teo', t:'Mais que uma mãe', p:['Sião se sentia abandonada (Is 49:14). Deus responde com a imagem mais forte do amor humano: uma mãe amamentando. Mesmo que ela esquecesse, Deus não esquece (Is 49:15).','Os nomes gravados nas palmas lembram um amor que não pode ser apagado (Is 49:16). Os cristãos sempre lembraram aqui das mãos de Jesus, marcadas pelos cravos (Jo 20:27).'], src:'Is 49:14-26; Sl 27:10; Jo 20:24-29.'}
 },
 endTitle:'Gravado nas mãos', endText:'O Servo fala: o Senhor me chamou desde o ventre da minha mãe e fez a minha boca como uma espada afiada. E Deus lhe diz: é pouco você ser meu servo só para restaurar as tribos de Jacó; eu o farei luz para as nações, para que a minha salvação chegue até os confins da terra. No tempo aceitável eu o ouvi; no dia da salvação eu o ajudei, para que você diga aos presos: saiam; e aos que estão nas trevas: apareçam. Mas Sião dizia: o Senhor me abandonou, o Senhor se esqueceu de mim. E Deus respondeu: uma mãe pode esquecer o bebê que amamenta? Mesmo que ela esqueça, eu não me esquecerei de você. Veja, gravei você nas palmas das minhas mãos.',
 events:[['Chamado desde o ventre','Is 49:1'],['Luz dos gentios','Is 49:6'],['O dia da salvação','Is 49:8'],['Saí, presos','Is 49:9'],['O Senhor se esqueceu de mim','Is 49:14'],['Nas palmas das minhas mãos','Is 49:16']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu te pus para luz dos gentios, para que sejas de salvação até os confins da terra.','At 13:47'],['Eis aqui agora o tempo aceitável, eis aqui agora o dia da salvação.','2Co 6:2'],['Põe aqui o teu dedo e vê as minhas mãos.','Jo 20:27']]},
 promessa:{t:'Deus não se esquece do seu povo', ref:'Is 49:15'},
 versiculo:{v:'Eis que, nas palmas das minhas mãos, eu te tenho gravado', ref:'Is 49:16'},
 conversa:['Até onde o Servo levaria a salvação? (Is 49:6)','O que Sião pensava? (Is 49:14)','Onde Deus gravou o seu povo? (Is 49:16)'],
 read:'Leiam Isaías 49:14-16 e João 20:24-29. Perguntem: quando me sinto esquecido, o que as mãos de Jesus me dizem?',
 estudo:{
  leitura:'Salmo 27:10; Isaías 49; Lucas 2:25-32; João 20:24-29; Atos 13:44-48; 2 Coríntios 6:1-2',
  interpretar:[
   {q:'Por que restaurar só Israel seria "pouco" para o Servo?',
    ops:['Porque a sua missão era levar salvação a todas as nações','Porque Israel já estava salvo e não precisava mais de restauração','Porque o Servo queria reinar sobre um território maior que o de Davi'],
    com:'Também te dei para luz dos gentios... até à extremidade da terra (Is 49:6).', refs:'Is 49:5-6; At 13:47'},
   {q:'Como Paulo usa Is 49:8?',
    com:'Diz que o "tempo aceitável" e o "dia da salvação" são agora, no tempo do evangelho (2Co 6:2).', refs:'Is 49:8; 2Co 6:1-2'},
   {q:'Como Deus responde à Sião que se sentia esquecida?',
    ops:['Com um amor maior que o de mãe e o nome gravado nas mãos','Com a promessa de que ela seria a cidade mais rica de toda a terra','Com uma repreensão dura por ter duvidado e um novo castigo'],
    com:'Ainda que esta se esquecesse, eu, todavia, me não esquecerei de ti (Is 49:15).', refs:'Is 49:14-16'}
  ],
  comparar:{t:'luz das nações', passagens:[
    {ref:'Is 49:6', t:'Para luz dos gentios.'},
    {ref:'Lc 2:32', t:'Luz para alumiar as nações.'},
    {ref:'Jo 8:12', t:'Eu sou a luz do mundo.'}],
   q:'O que essas passagens mostram?',
   com:'O Servo de Isaías, luz das nações, é Jesus, a luz do mundo.'},
  cristo:'O Servo de Isaías 49 é chamado desde o ventre para ser luz das nações. Simeão, segurando o bebê Jesus, chamou-o de luz para os gentios (Lc 2:32). E à Sião que se sentia esquecida, Deus diz: gravei você nas palmas das minhas mãos. Depois da ressurreição, Jesus mostrou a Tomé as mãos marcadas: o amor que não esquece (Jo 20:27).',
  aplicar:['Quando se sentir esquecido, leia Isaías 49:15-16.','Ore por alguém de outra nação para que conheça a luz de Cristo.']
 }});

/* ===================== Is 50–51 ===================== */
CAPS.push({...EXILIO, id:'is-27', title:'Isaías 50–51: o servo que dá as costas aos que o ferem', ref:'Is 50–51',
 scenes:[
  {place:'Língua de eruditos', ref:'Is 50:4-6', bg:'portas', cue:'luto', flags:{gente:[{id:'agressor',nm:'Agressor',r:'laD',x:240}]},
   hot:[{n:'servo3',x:300,y:240,label:'O terceiro cântico do Servo'}], beats:[
    {nar:'O Senhor Jeová me deu uma língua erudita, para que eu saiba dizer, a seu tempo, uma boa palavra ao que está cansado. Ele desperta-me todas as manhãs.', ref:'Is 50:4'},
    {nar:'As minhas costas dou aos que me ferem e a minha face, aos que me arrancam os cabelos; não escondo a minha face dos que me afrontam e me cospem.', ref:'Is 50:6'},
    {game:'lacuna', w:'costas', ops:['mãos','portas']},
    {game:'texto', q:'Como o Servo reagiu aos que o feriam?', ops:['Não se escondeu nem se rebelou','Fugiu','Revidou'], ref:'Is 50:5-6', tip:'Ofereceu as costas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pus o meu rosto como um seixo', ref:'Is 50:7-11', bg:'estrada', cue:'alianca', flags:{gente:[{id:'servo',nm:'O Servo',r:'laA',x:200}]},
   hot:[{n:'seixo',x:300,y:240,label:'Quem me condenará?'}], beats:[
    {nar:'Porque o Senhor Jeová me ajuda, pelo que me não confundo; por isso, pus o meu rosto como um seixo e sei que não serei envergonhado.', ref:'Is 50:7'},
    {game:'lacuna', w:'seixo', ops:['véu','vento']},
    {game:'texto', q:'Por que o Servo seguiu firme?', ops:['Porque o Senhor o ajudava','Porque era forte sozinho','Porque não sentia dor'], ref:'Is 50:7-9', tip:'Quem me condenará?'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Olhai para a rocha', ref:'Is 51', bg:'campina', cue:'alianca', flags:{gente:EXIL},
   hot:[{n:'rocha3',x:300,y:240,label:'Desperta, desperta'}], beats:[
    {who:'Isaías', t:'Olhai para a rocha de onde fostes cortados. Olhai para Abraão, vosso pai, e para Sara, que vos deu à luz; porque era ele só quando eu o chamei.', ref:'Is 51:1-2'},
    {game:'lacuna', w:'Abraão', ops:['Moisés','Davi']},
    {nar:'Assim voltarão os resgatados do Senhor e virão a Sião com júbilo; e a tristeza e o gemido fugirão.', ref:'Is 51:11'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Uma língua para animar o cansado','Desperta-me todas as manhãs','As minhas costas dou aos que me ferem','Pus o meu rosto como um seixo','Olhai para Abraão, vosso pai','Os resgatados voltarão a Sião'], ref:'Is 50–51', done:'O Servo ouve a Deus cada manhã, sofre sem revidar e segue firme. Ao povo, Deus lembra Abraão: o que começou com um homem ele multiplicou, e os resgatados voltarão com alegria.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'As minhas costas dou aos que me ferem', ref:'Is 50:6'}
  ]}
 ],
 notes:{
  servo3:{tipo:'teo', t:'O terceiro cântico do Servo', p:['No terceiro cântico, o Servo é um discípulo: Deus o desperta cada manhã para ouvir, e ele sabe dizer a palavra certa ao cansado (Is 50:4). Ele não foi rebelde (Is 50:5).','Ele oferece as costas aos que batem, o rosto aos que arrancam a barba e não esconde o rosto das cuspidas (Is 50:6). Os evangelhos contam exatamente isso na paixão de Jesus (Mt 26:67; 27:26,30).'], src:'Is 50:4-6; Mt 11:28; 26:67; 27:26-30; Jo 8:28-29.'},
  seixo:{tipo:'teo', t:'Quem me condenará?', p:['Mesmo humilhado, o Servo confia: o Senhor me ajuda, por isso firmei o rosto como pedra (Is 50:7). Lucas diz que Jesus "manifestou o firme propósito de ir a Jerusalém" (Lc 9:51).','"Quem contenderá comigo? Quem me condenará?" (Is 50:8-9). Paulo usa palavras semelhantes para os que estão em Cristo: quem intentará acusação contra os escolhidos de Deus? (Rm 8:33-34).'], src:'Is 50:7-11; Lc 9:51; Rm 8:31-34; Hb 12:2.'},
  rocha3:{tipo:'teo', t:'Desperta, desperta', p:['Os exilados se sentiam poucos e fracos. Deus manda olhar para Abraão e Sara: ele era um só quando Deus o chamou, e Deus o multiplicou (Is 51:1-2). Deus faria do deserto de Sião um Éden (Is 51:3).','O capítulo repete "desperta" três vezes (Is 51:9,17; 52:1) e promete que os resgatados voltarão cantando, e a tristeza fugirá (Is 51:11; 35:10).'], src:'Gn 12:1-3; Is 51; Gl 3:7-9,29.'}
 },
 endTitle:'O Servo que não se esconde', endText:'O Servo fala: o Senhor Deus me deu língua de discípulo, para que eu saiba animar com uma palavra quem está cansado; toda manhã ele me desperta para ouvir. Eu não fui rebelde nem fugi. Ofereci as costas aos que me batiam e o rosto aos que me arrancavam a barba; não escondi o rosto dos insultos e das cuspidas. Porque o Senhor Deus me ajuda, não fui envergonhado; por isso firmei o rosto como uma pedra. Quem me condenará? Deus diz ao povo: olhem para a rocha de onde foram cortados, olhem para Abraão e Sara: ele era um só quando eu o chamei, e eu o abençoei e multipliquei. Os resgatados do Senhor voltarão a Sião cantando, e a tristeza fugirá.',
 events:[['Língua de eruditos','Is 50:4'],['Desperta-me todas as manhãs','Is 50:4'],['As costas aos que me ferem','Is 50:6'],['O rosto como um seixo','Is 50:7'],['Olhai para Abraão','Is 51:2'],['Os resgatados voltarão','Is 51:11']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Então uns cuspiram-lhe no rosto e lhe davam punhadas.','Mt 26:67'],['Manifestou o firme propósito de ir a Jerusalém.','Lc 9:51'],['Quem os condenará? Pois é Cristo quem morreu.','Rm 8:34']]},
 promessa:{t:'Os resgatados voltarão, e a tristeza fugirá', ref:'Is 51:11'},
 versiculo:{v:'As minhas costas dou aos que me ferem', ref:'Is 50:6'},
 conversa:['O que Deus fazia com o Servo toda manhã? (Is 50:4)','O que o Servo ofereceu aos que o feriam? (Is 50:6)','Para quem o povo devia olhar? (Is 51:2)'],
 read:'Leiam Isaías 50:4-7 e Mateus 26:67-68; 27:27-30. Perguntem: o que Jesus suportou por mim?',
 estudo:{
  leitura:'Gênesis 12:1-3; Isaías 50–51; Mateus 26:59-68; 27:27-31; Lucas 9:51; Romanos 8:31-34',
  interpretar:[
   {q:'Como o Servo aprende, segundo Is 50:4?',
    ops:['Deus o desperta toda manhã para ouvir','Os anciãos lhe ensinam a lei à noite','Ele lê os livros dos sábios da Babilônia'],
    com:'Ele desperta-me todas as manhãs; desperta-me o ouvido para que ouça como aqueles que aprendem (Is 50:4).', refs:'Is 50:4-5'},
   {q:'Como Is 50:6 se cumpre em Jesus?',
    com:'Jesus foi açoitado, esbofeteado e cuspido sem se esconder nem revidar (Mt 26:67; 27:26-30).', refs:'Is 50:6; Mt 26:67; 27:26-30'},
   {q:'Por que olhar para Abraão anima os exilados?',
    ops:['Porque Deus fez de um só homem uma multidão','Porque Abraão também morou no exílio até morrer','Porque Abraão venceu os reis da Babilônia'],
    com:'Era ele só quando eu o chamei, e o abençoei e o multipliquei (Is 51:2).', refs:'Is 51:1-3'}
  ],
  comparar:{t:'o rosto firme', passagens:[
    {ref:'Is 50:7', t:'Pus o meu rosto como um seixo.'},
    {ref:'Lc 9:51', t:'Manifestou o firme propósito de ir a Jerusalém.'},
    {ref:'Hb 12:2', t:'O qual, pelo gozo que lhe estava proposto, suportou a cruz.'}],
   q:'O que essas passagens mostram?',
   com:'Jesus caminhou para a cruz com o rosto firme que Isaías anunciou.'},
  cristo:'O Servo de Isaías 50 oferece as costas aos que o ferem e não esconde o rosto das cuspidas. Na noite da paixão, cuspiram no rosto de Jesus e o esbofetearam, e ele não revidou (Mt 26:67; 1Pe 2:23). Ele firmou o rosto para ir a Jerusalém (Lc 9:51), confiando no Pai. Por isso, quem está nele pode dizer: quem me condenará? (Rm 8:34).',
  aplicar:['Separe um tempo cada manhã para ouvir Deus pela Palavra.','Use a sua língua esta semana para animar alguém cansado.']
 }});

/* ===================== Is 52:1-12 ===================== */
CAPS.push({...EXILIO, id:'is-28', title:'Isaías 52:1-12: quão formosos são os pés', ref:'Is 52:1-12',
 scenes:[
  {place:'Desperta, ó Sião', ref:'Is 52:1-6', bg:'portas', cue:'alianca', flags:{gente:[{id:'siao',nm:'Sião',k:'woman',r:'laE',x:200}]},
   hot:[{n:'desperta',x:300,y:240,label:'Sem dinheiro sereis resgatados'}], beats:[
    {who:'Isaías', t:'Desperta, desperta, veste-te da tua fortaleza, ó Sião; veste-te dos teus vestidos formosos, ó Jerusalém, cidade santa.', ref:'Is 52:1'},
    {game:'lacuna', w:'Sião', ops:['Moabe','Tiro']},
    {nar:'Por nada fostes vendidos; também sem dinheiro sereis resgatados.', ref:'Is 52:3'},
    {game:'texto', q:'Como Sião seria resgatada?', ops:['Sem dinheiro','Com muito ouro','Com um exército'], ref:'Is 52:3', tip:'Pela graça.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O mensageiro sobre os montes', ref:'Is 52:7-10', bg:'campina', cue:'alianca', flags:{gente:[{id:'mensageiro',nm:'Mensageiro',r:'laC',x:200},...EXIL.slice(0,2)]},
   hot:[{n:'pes',x:300,y:240,label:'O teu Deus reina'}], beats:[
    {who:'Isaías', t:'Quão suaves são sobre os montes os pés do que anuncia as boas-novas, que faz ouvir a paz, que anuncia o bem, que faz ouvir a salvação, que diz a Sião: O teu Deus reina!', ref:'Is 52:7'},
    {game:'lacuna', w:'reina', ops:['dorme','esquece']},
    {nar:'O Senhor desnudou o seu santo braço perante os olhos de todas as nações; e todos os confins da terra verão a salvação do nosso Deus.', ref:'Is 52:10'},
    {game:'texto', q:'Qual é a boa-nova anunciada a Sião?', ops:['O teu Deus reina!','Babilônia venceu','Ninguém volta'], ref:'Is 52:7', tip:'O mensageiro corre sobre os montes.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Retirai-vos daí', ref:'Is 52:11-12', bg:'caravana', cue:'alianca', flags:{gente:EXIL},
   hot:[{n:'retirai',x:300,y:240,label:'O Senhor irá adiante'}], beats:[
    {nar:'Retirai-vos, retirai-vos, saí daí, não toqueis coisa imunda. Porque não saireis apressadamente, porque o Senhor irá diante de vós, e o Deus de Israel será a vossa retaguarda.', ref:'Is 52:11-12'},
    {game:'lacuna', w:'retaguarda', ops:['bandeira','carga']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Desperta, desperta, ó Sião','Veste os teus vestidos formosos','Sem dinheiro sereis resgatados','Quão suaves são os pés do que anuncia','O teu Deus reina!','O Senhor irá diante de vós'], ref:'Is 52:1-12', done:'Sião é chamada a acordar: foi resgatada sem dinheiro, o mensageiro anuncia que Deus reina, e o Senhor vai à frente e atrás do seu povo na volta.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Quão suaves são sobre os montes os pés do que anuncia as boas-novas', ref:'Is 52:7'}
  ]}
 ],
 notes:{
  desperta:{tipo:'teo', t:'Sem dinheiro sereis resgatados', p:['Sião estava sentada no pó, com correntes no pescoço; agora é chamada a se levantar e vestir roupas de festa (Is 52:1-2).','Ela foi vendida "por nada" e seria resgatada "sem dinheiro" (Is 52:3). A salvação não seria comprada com prata; Pedro diz que fomos resgatados não com prata ou ouro, mas com o sangue de Cristo (1Pe 1:18-19).'], src:'Is 52:1-6; 55:1; 1Pe 1:18-19.'},
  pes:{tipo:'teo', t:'O teu Deus reina', p:['Um mensageiro corre pelas montanhas até Jerusalém com a notícia da vitória: o teu Deus reina! Os sentinelas gritam de alegria ao ver o Senhor voltando a Sião (Is 52:7-8). A palavra "boas-novas" está na raiz de "evangelho".','Paulo cita este verso sobre os pregadores do evangelho: quão formosos os pés dos que anunciam a paz (Rm 10:15). Jesus começou a pregar dizendo: o Reino de Deus está próximo (Mc 1:14-15).'], src:'Is 40:9; 52:7-10; Na 1:15; Mc 1:14-15; Rm 10:13-15.'},
  retirai:{tipo:'teo', t:'O Senhor irá adiante', p:['A volta da Babilônia é um novo êxodo, mas melhor: não sairiam às pressas como do Egito, e o Senhor iria à frente e atrás deles (Is 52:11-12; Êx 12:11; 13:21; 14:19).','Os que levavam os utensílios do templo deviam ser puros (Is 52:11; Ed 1:7). Paulo cita este verso para chamar a igreja à santidade (2Co 6:17).'], src:'Êx 12:11; 14:19-20; Ed 1:7-11; Is 52:11-12; 2Co 6:17.'}
 },
 endTitle:'O teu Deus reina', endText:'Acorde, acorde, Sião! Vista-se de força; vista as suas roupas de festa, Jerusalém, cidade santa. Sacuda o pó e solte as correntes do pescoço. Assim diz o Senhor: vocês foram vendidos por nada e, sem dinheiro, serão resgatados. Como são bonitos sobre os montes os pés do mensageiro que traz boas notícias, que anuncia a paz e a salvação e diz a Sião: o seu Deus reina! Os sentinelas gritam de alegria, porque veem o Senhor voltando a Sião. O Senhor mostrou o seu braço santo diante de todas as nações, e os confins da terra verão a salvação do nosso Deus. Saiam da Babilônia, sejam puros; vocês não sairão às pressas, porque o Senhor irá na frente e atrás de vocês.',
 events:[['Desperta, ó Sião','Is 52:1'],['Os vestidos formosos','Is 52:1'],['Sem dinheiro','Is 52:3'],['Os pés do mensageiro','Is 52:7'],['O teu Deus reina','Is 52:7'],['O Senhor adiante e atrás','Is 52:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Quão formosos os pés dos que anunciam a paz, dos que anunciam coisas boas!','Rm 10:15'],['O tempo está cumprido, e o Reino de Deus está próximo.','Mc 1:15'],['Saí do meio deles, e apartai-vos.','2Co 6:17']]},
 promessa:{t:'O Senhor irá diante do seu povo e será a sua retaguarda', ref:'Is 52:12'},
 versiculo:{v:'Quão suaves são sobre os montes os pés do que anuncia as boas-novas', ref:'Is 52:7'},
 conversa:['Como Sião seria resgatada? (Is 52:3)','Qual é a boa notícia do mensageiro? (Is 52:7)','Quem iria à frente e atrás do povo? (Is 52:12)'],
 read:'Leiam Isaías 52:7 e Romanos 10:13-15. Perguntem: a quem eu posso levar a boa-nova de que Deus reina?',
 estudo:{
  leitura:'Êxodo 12:11; 13:21-22; Isaías 52:1-12; Naum 1:15; Marcos 1:14-15; Romanos 10:13-17',
  interpretar:[
   {q:'O que significa ser resgatado "sem dinheiro"?',
    ops:['Que a salvação é dada por Deus, não comprada','Que o povo fugiria sem pagar as suas dívidas','Que Ciro receberia um grande pagamento por isso'],
    com:'Sem dinheiro sereis resgatados (Is 52:3).', refs:'Is 52:3; 1Pe 1:18-19'},
   {q:'Qual é a mensagem do mensageiro sobre os montes?',
    com:'Paz, bem e salvação: o teu Deus reina! (Is 52:7).', refs:'Is 52:7-10'},
   {q:'Como esta saída é melhor que a do Egito?',
    ops:['Não seria às pressas, e Deus iria à frente e atrás','Seria mais rápida, porque Ciro daria cavalos a todos eles','Seria em segredo, de noite, sem que o rei ficasse sabendo'],
    com:'Não saireis apressadamente... o Senhor irá diante de vós, e o Deus de Israel será a vossa retaguarda (Is 52:12).', refs:'Is 52:11-12; Êx 12:11'}
  ],
  comparar:{t:'os pés que anunciam', passagens:[
    {ref:'Is 52:7', t:'Quão suaves são sobre os montes os pés do que anuncia as boas-novas.'},
    {ref:'Na 1:15', t:'Eis sobre os montes os pés do que traz boas-novas.'},
    {ref:'Rm 10:15', t:'Quão formosos os pés dos que anunciam a paz.'}],
   q:'O que essas passagens mostram?',
   com:'A boa-nova da vitória de Deus é hoje anunciada por quem prega o evangelho.'},
  cristo:'Isaías anuncia um mensageiro que diz: o teu Deus reina! Jesus é ao mesmo tempo o mensageiro e a mensagem: ele chegou pregando que o Reino de Deus estava próximo (Mc 1:15). Nele, Deus mostrou o seu braço diante das nações, e fomos resgatados sem dinheiro, pelo seu sangue. Agora os pés formosos são os dos que levam esse evangelho (Rm 10:15).',
  aplicar:['Conte a alguém esta semana a boa-nova de que, em Jesus, Deus reina.','Agradeça porque Deus vai à sua frente e guarda a sua retaguarda.']
 }});

/* ===================== Is 52:13 – 53:12 ===================== */
CAPS.push({...EXILIO, id:'is-29', title:'Isaías 52:13 – 53:12: o Servo Sofredor', ref:'Is 52:13 – 53:12',
 scenes:[
  {place:'Desprezado e o mais rejeitado', ref:'Is 52:13 – 53:3', bg:'deserto', cue:'luto', flags:{gente:[{id:'servo',nm:'O Servo',r:'laA',x:200}]},
   hot:[{n:'raiz',x:300,y:240,label:'Raiz de uma terra seca'}], beats:[
    {nar:'Eis que o meu servo operará com prudência; será exaltado, e elevado, e mui sublime. Porque foi subindo como renovo perante ele e como raiz de uma terra seca.', ref:'Is 52:13; 53:2'},
    {who:'Isaías', t:'Era desprezado e o mais indigno entre os homens, homem de dores e experimentado nos trabalhos.', ref:'Is 53:3'},
    {game:'lacuna', w:'dores', ops:['festas','riquezas']},
    {game:'texto', q:'Como o Servo seria visto pelos homens?', ops:['Desprezado e rejeitado','Admirado por todos','Como um rei rico'], ref:'Is 53:3', tip:'Homem de dores.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ferido pelas nossas transgressões', ref:'Is 53:4-6', bg:'luto', cue:'luto', flags:{gente:EXIL.slice(0,3)},
   hot:[{n:'ferido',x:300,y:240,label:'Pelas suas pisaduras'}], beats:[
    {who:'Isaías', t:'Mas ele foi ferido pelas nossas transgressões e moído pelas nossas iniquidades; o castigo que nos traz a paz estava sobre ele, e, pelas suas pisaduras, fomos sarados.', ref:'Is 53:5'},
    {game:'lacuna', w:'transgressões', ops:['vitórias','orações']},
    {nar:'Todos nós andamos desgarrados como ovelhas; cada um se desviava pelo seu caminho, mas o Senhor fez cair sobre ele a iniquidade de nós todos.', ref:'Is 53:6'},
    {game:'texto', q:'Por quem o Servo foi ferido?', ops:['Pelas nossas transgressões','Pelos seus próprios pecados','Por acaso'], ref:'Is 53:5', tip:'Em nosso lugar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como um cordeiro', ref:'Is 53:7-12', bg:'ceu', cue:'alianca', flags:{gloria:true},
   hot:[{n:'cordeiro2',x:300,y:240,label:'Verá a luz e ficará satisfeito'}], beats:[
    {nar:'Ele foi oprimido, mas não abriu a boca; como um cordeiro, foi levado ao matadouro e, como a ovelha muda perante os seus tosquiadores, ele não abriu a boca.', ref:'Is 53:7'},
    {game:'lacuna', w:'cordeiro', ops:['leão','soldado']},
    {nar:'Ele verá o fruto do trabalho da sua alma e ficará satisfeito; com o seu conhecimento, o meu servo, o justo, justificará a muitos, porque as iniquidades deles levará sobre si.', ref:'Is 53:11'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['O meu servo será exaltado','Raiz de uma terra seca','Homem de dores','Ferido pelas nossas transgressões','Como um cordeiro levado ao matadouro','Justificará a muitos'], ref:'Is 52:13 – 53:12', done:'O Servo seria desprezado, ferido no lugar dos pecadores, levado como cordeiro ao matadouro, e depois exaltado, vendo o fruto do seu sofrimento: muitos justificados. Este é o coração do evangelho no Antigo Testamento.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ele foi ferido pelas nossas transgressões e moído pelas nossas iniquidades', ref:'Is 53:5'}
  ]}
 ],
 notes:{
  raiz:{tipo:'teo', t:'Raiz de uma terra seca', p:['O quarto cântico começa e termina com a exaltação do Servo (Is 52:13; 53:12). No meio, o sofrimento. Muitos se espantariam com o seu rosto desfigurado (Is 52:14).','Ele cresceu como broto em terra seca, sem beleza que atraísse; foi desprezado e rejeitado, homem de dores (Is 53:2-3). João diz: veio para o que era seu, e os seus não o receberam (Jo 1:11).'], src:'Is 52:13 – 53:3; Mc 9:12; Jo 1:10-11; 12:37-38.'},
  ferido:{tipo:'teo', t:'Pelas suas pisaduras', p:['Este é o centro do cântico: ele foi ferido pelas nossas transgressões, o castigo que nos traz paz caiu sobre ele (Is 53:4-5). É a substituição: o Servo no lugar dos culpados.','Todos se desviaram como ovelhas, e o Senhor fez cair sobre ele a culpa de todos (Is 53:6). Pedro cita: pelas suas feridas fostes sarados (1Pe 2:24-25).'], src:'Lv 16:21-22; Is 53:4-6; Rm 4:25; 2Co 5:21; 1Pe 2:24-25.'},
  cordeiro2:{tipo:'teo', t:'Verá a luz e ficará satisfeito', p:['O Servo não abriu a boca, como um cordeiro levado ao matadouro (Is 53:7). Jesus ficou em silêncio diante dos acusadores (Mt 26:63; 27:12-14). Foi sepultado com um rico (Is 53:9; Mt 27:57-60).','Depois de dar a vida como oferta pela culpa, ele verá descendência e prolongará os dias: uma promessa de ressurreição (Is 53:10-11). Filipe explicou este texto ao eunuco etíope anunciando-lhe Jesus (At 8:32-35).'], src:'Is 53:7-12; Mt 26:63; 27:57-60; Lc 22:37; Jo 1:29; At 8:32-35.'}
 },
 endTitle:'Ferido por nós', endText:'Deus diz: o meu servo agirá com sabedoria, será exaltado e muito elevado. Muitos se espantaram ao vê-lo, tão desfigurado estava. Ele cresceu como um broto em terra seca; não tinha beleza que chamasse atenção. Foi desprezado e rejeitado pelos homens, homem de dores, que conhecia o sofrimento. Ele carregou as nossas dores, e nós pensamos que Deus o castigava. Mas ele foi ferido pelas nossas transgressões e esmagado pelas nossas iniquidades; o castigo que nos traz a paz caiu sobre ele, e pelas suas feridas fomos curados. Todos nós nos desviamos como ovelhas, e o Senhor fez cair sobre ele a culpa de todos nós. Ele foi levado como cordeiro ao matadouro, sem abrir a boca. Mas verá o fruto do seu sofrimento e ficará satisfeito; o meu servo justo justificará a muitos.',
 events:[['O servo exaltado','Is 52:13'],['Raiz de terra seca','Is 53:2'],['Homem de dores','Is 53:3'],['Ferido pelas nossas transgressões','Is 53:5'],['Como um cordeiro','Is 53:7'],['Justificará a muitos','Is 53:11']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Levando ele mesmo em seu corpo os nossos pecados sobre o madeiro... pelas suas feridas fostes sarados.','1Pe 2:24'],['Eis o Cordeiro de Deus, que tira o pecado do mundo.','Jo 1:29'],['Começando nesta Escritura, lhe anunciou a Jesus.','At 8:35']]},
 promessa:{t:'Pelas suas pisaduras fomos sarados', ref:'Is 53:5'},
 versiculo:{v:'Ele foi ferido pelas nossas transgressões e moído pelas nossas iniquidades', ref:'Is 53:5'},
 conversa:['Como o Servo era visto pelos homens? (Is 53:3)','Por quem ele foi ferido? (Is 53:5)','Com que animal ele é comparado? (Is 53:7)'],
 read:'Leiam Isaías 53:4-7 e Atos 8:26-35. Perguntem: de quem fala o profeta, e o que isso significa para mim?',
 estudo:{
  leitura:'Levítico 16:20-22; Isaías 52:13 – 53:12; Marcos 15:1-20; Lucas 22:37; Atos 8:26-35; 1 Pedro 2:21-25',
  interpretar:[
   {q:'O que o Servo carregou, segundo Is 53:4-6?',
    ops:['As nossas dores, transgressões e iniquidades','As armas, os tributos e os pecados dos reis de Israel','As suas próprias culpas, dores e enfermidades antigas'],
    com:'Verdadeiramente, ele tomou sobre si as nossas enfermidades... foi ferido pelas nossas transgressões (Is 53:4-5).', refs:'Is 53:4-6'},
   {q:'O que significa que "o Senhor fez cair sobre ele a iniquidade de nós todos"?',
    com:'Que Deus pôs sobre o Servo a culpa do seu povo, para que ele sofresse no lugar deles (Is 53:6; 2Co 5:21).', refs:'Is 53:6,10-12; 2Co 5:21'},
   {q:'Como termina o cântico do Servo?',
    ops:['Com o Servo exaltado e muitos justificados','Com o Servo esquecido e o povo sem resposta alguma','Com o Servo voltando para a terra do Egito'],
    com:'O meu servo, o justo, justificará a muitos... dar-lhe-ei a parte de muitos (Is 53:11-12).', refs:'Is 53:10-12'}
  ],
  comparar:{t:'o Cordeiro', passagens:[
    {ref:'Êx 12:5-7', t:'O cordeiro... sem mácula... e tomarão do sangue.'},
    {ref:'Is 53:7', t:'Como um cordeiro, foi levado ao matadouro.'},
    {ref:'Jo 1:29', t:'Eis o Cordeiro de Deus, que tira o pecado do mundo.'}],
   q:'O que essas passagens mostram?',
   com:'O cordeiro da Páscoa e o Servo de Isaías apontam para Jesus, o Cordeiro de Deus.'},
  cristo:'Isaías 53 descreve, sete séculos antes, a paixão de Jesus: desprezado, ferido pelas nossas transgressões, calado como cordeiro diante dos acusadores, contado com os transgressores, sepultado com um rico, e depois exaltado. Jesus disse que Is 53:12 se cumpria nele (Lc 22:37), e Filipe, começando por este texto, anunciou Jesus ao etíope (At 8:35). Pelas suas feridas fomos curados.',
  aplicar:['Leia Isaías 53 inteiro em voz alta e agradeça a Jesus por cada frase.','Explique Isaías 53:5-6 a alguém com as suas palavras.']
 }});

/* ===================== Is 54 ===================== */
CAPS.push({...EXILIO, id:'is-30', title:'Isaías 54: alarga o lugar da tua tenda', ref:'Is 54',
 scenes:[
  {place:'Canta, ó estéril', ref:'Is 54:1-3', bg:'tendas', cue:'alianca', flags:{gente:[{id:'esteril',nm:'A estéril',k:'woman',r:'laE',x:200}]},
   hot:[{n:'tenda',x:300,y:240,label:'Estica as cordas'}], beats:[
    {who:'Isaías', t:'Canta alegremente, ó estéril, que não deste à luz. Amplia o lugar da tua tenda, e as cortinas das tuas habitações se estendam; alonga as tuas cordas e firma bem as tuas estacas.', ref:'Is 54:1-2'},
    {game:'lacuna', w:'tenda', ops:['torre','muralha']},
    {game:'texto', q:'Por que a estéril deve alargar a tenda?', ops:['Porque terá muitos filhos','Porque vai mudar de cidade','Porque a tenda rasgou'], ref:'Is 54:1-3', tip:'Depois do Servo sofredor, frutos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O teu Criador é o teu marido', ref:'Is 54:4-10', bg:'campina', cue:'alianca', flags:{gente:EXIL.slice(1,3)},
   hot:[{n:'marido',x:300,y:240,label:'Como nos dias de Noé'}], beats:[
    {nar:'Porque o teu Criador é o teu marido; o Senhor dos Exércitos é o seu nome. Por um pequeno momento, te deixei, mas com grandes misericórdias te recolherei.', ref:'Is 54:5,7'},
    {nar:'Porque os montes se retirarão, e os outeiros serão abalados; porém a minha benignidade não se desviará de ti, e o concerto da minha paz não mudará.', ref:'Is 54:10'},
    {game:'lacuna', w:'benignidade', ops:['montanha','espada']},
    {game:'texto', q:'O que não se desviará do povo, mesmo que os montes caiam?', ops:['A benignidade e a aliança de paz de Deus','A riqueza','O exército'], ref:'Is 54:10', tip:'Como a promessa a Noé.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pedras de safira', ref:'Is 54:11-17', bg:'portas', cue:'alianca', flags:{gloria:true, aberto:true, gente:EXIL},
   hot:[{n:'safira',x:300,y:240,label:'Ensinados do Senhor'}], beats:[
    {nar:'E todos os teus filhos serão ensinados do Senhor; e a paz de teus filhos será abundante. Toda ferramenta preparada contra ti não prosperará.', ref:'Is 54:13,17'},
    {game:'lacuna', w:'ensinados', ops:['vendidos','esquecidos']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Canta alegremente, ó estéril','Amplia o lugar da tua tenda','O teu Criador é o teu marido','Com grandes misericórdias te recolherei','Os montes se retirarão, a benignidade não','Os teus filhos serão ensinados do Senhor'], ref:'Is 54', done:'Depois do sofrimento do Servo, Sião, como uma mulher estéril, recebe uma multidão de filhos. Deus é o seu marido, e o seu amor é mais firme que os montes.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Os montes se retirarão, porém a minha benignidade não se desviará de ti', ref:'Is 54:10'}
  ]}
 ],
 notes:{
  tenda:{tipo:'teo', t:'Estica as cordas', p:['Logo depois do Servo sofredor (Is 53), Sião é chamada a cantar: a estéril terá mais filhos do que a casada (Is 54:1). O fruto do sofrimento do Servo é um povo numeroso (Is 53:10-11).','Ela deve alargar a tenda, esticar as cordas e firmar as estacas, como Sara e Abraão (Is 54:2-3). Paulo cita Is 54:1 para falar da igreja, filha da promessa (Gl 4:26-27). William Carey usou este texto para lançar as missões modernas.'], src:'Gn 11:30; 21:1-7; Is 53:10-11; 54:1-3; Gl 4:26-28.'},
  marido:{tipo:'teo', t:'Como nos dias de Noé', p:['Sião se sentia viúva e envergonhada. Deus diz: o teu Criador é o teu marido; o Senhor dos Exércitos é o seu nome (Is 54:4-5).','O abandono foi breve; a misericórdia é eterna (Is 54:7-8). Assim como jurou a Noé que não haveria outro dilúvio, jura que a sua bondade e a sua aliança de paz não se afastarão (Is 54:9-10).'], src:'Gn 9:11-17; Is 54:4-10; Os 2:19-20; Ef 5:25-27.'},
  safira:{tipo:'teo', t:'Ensinados do Senhor', p:['A cidade aflita seria reconstruída com pedras preciosas: safiras, rubis e carbúnculos (Is 54:11-12). O Apocalipse descreve a nova Jerusalém assim (Ap 21:18-21).','"Todos os teus filhos serão ensinados do Senhor" (Is 54:13): Jesus citou este verso ao dizer que quem aprende do Pai vem a ele (Jo 6:45). Nenhuma arma contra o povo prosperará (Is 54:17).'], src:'Is 54:11-17; Jo 6:44-45; Rm 8:31; Ap 21:18-21.'}
 },
 endTitle:'Mais firme que os montes', endText:'Cante de alegria, mulher estéril, que nunca teve filhos, porque os filhos da abandonada serão mais numerosos que os da casada. Aumente o espaço da sua tenda, estique as cortinas, alongue as cordas e firme as estacas, porque você vai se espalhar para a direita e para a esquerda. Não tenha medo, você não será envergonhada. O seu Criador é o seu marido; o Senhor dos Exércitos é o seu nome. Por um breve momento eu a deixei, mas com grande compaixão vou trazê-la de volta. Assim como jurei a Noé, juro agora: os montes podem sair do lugar e as colinas tremer, mas o meu amor não se afastará de você. Todos os seus filhos serão ensinados pelo Senhor, e nenhuma arma feita contra você prosperará.',
 events:[['Canta, ó estéril','Is 54:1'],['Amplia a tua tenda','Is 54:2'],['O teu Criador é o teu marido','Is 54:5'],['Com grandes misericórdias','Is 54:7'],['Os montes se retirarão','Is 54:10'],['Ensinados do Senhor','Is 54:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Alegra-te, estéril, que não dás à luz.','Gl 4:27'],['E serão todos ensinados por Deus.','Jo 6:45'],['Se Deus é por nós, quem será contra nós?','Rm 8:31']]},
 promessa:{t:'A benignidade de Deus não se desviará do seu povo', ref:'Is 54:10'},
 versiculo:{v:'Os montes se retirarão, porém a minha benignidade não se desviará de ti', ref:'Is 54:10'},
 conversa:['O que a estéril deve fazer com a tenda? (Is 54:2)','Quem é o marido de Sião? (Is 54:5)','O que é mais firme que os montes? (Is 54:10)'],
 read:'Leiam Isaías 54:1-10 e Gálatas 4:26-28. Perguntem: como Deus tem alargado a sua família por meio de Jesus?',
 estudo:{
  leitura:'Gênesis 9:8-17; Isaías 53:10-12; 54; João 6:44-45; Gálatas 4:21-31; Apocalipse 21:9-21',
  interpretar:[
   {q:'Por que Is 54 vem logo depois de Is 53?',
    ops:['Porque a família numerosa é o fruto do sofrimento do Servo','Porque a família numerosa mostra que o Servo não precisava ter sofrido','Porque Isaías mudou de assunto e passou a falar da rainha de Judá'],
    com:'Verá a sua posteridade (Is 53:10); canta alegremente, ó estéril (Is 54:1).', refs:'Is 53:10-11; 54:1'},
   {q:'O que significa "o teu Criador é o teu marido"?',
    com:'Que Deus se liga ao seu povo com amor fiel de aliança, como um marido, e o traz de volta com compaixão (Is 54:5-8).', refs:'Is 54:4-8'},
   {q:'O que Jesus disse citando Is 54:13?',
    ops:['Que os ensinados pelo Pai vêm a ele','Que todos seriam mestres antes de crer','Que só os que sabiam ler o seguiriam'],
    com:'Está escrito nos Profetas: E serão todos ensinados por Deus (Jo 6:45).', refs:'Is 54:13; Jo 6:45'}
  ],
  comparar:{t:'o amor que não se afasta', passagens:[
    {ref:'Is 54:10', t:'A minha benignidade não se desviará de ti.'},
    {ref:'Lm 3:22', t:'As misericórdias do Senhor são a causa de não sermos consumidos.'},
    {ref:'Rm 8:38-39', t:'Nada nos poderá separar do amor de Deus, que está em Cristo Jesus.'}],
   q:'O que essas passagens mostram?',
   com:'O amor fiel de Deus é mais firme que montes e se garante em Cristo.'},
  cristo:'Isaías 54 vem logo depois do Servo ferido: o fruto do seu sofrimento é uma família tão grande que a tenda precisa ser alargada. Pela cruz de Jesus, gente de todas as nações entra na família de Deus (Gl 4:26-28). Ele é o Noivo fiel, e nada pode nos separar do seu amor (Rm 8:39).',
  aplicar:['Ore para que a igreja "alargue a tenda" e alcance novas pessoas.','Quando algo parecer abalado, lembre: o amor de Deus é mais firme que os montes.']
 }});

/* ===================== Is 55 ===================== */
CAPS.push({...EXILIO, id:'is-31', title:'Isaías 55: ó vós todos os que tendes sede', ref:'Is 55',
 scenes:[
  {place:'Vinde às águas', ref:'Is 55:1-5', bg:'jordao', cue:'alianca', flags:{gente:EXIL},
   hot:[{n:'aguas3',x:300,y:240,label:'Comprai sem dinheiro'}], beats:[
    {who:'Isaías', t:'Ó vós todos os que tendes sede, vinde às águas, e vós que não tendes dinheiro, vinde, comprai e comei; sim, vinde e comprai, sem dinheiro e sem preço, vinho e leite.', ref:'Is 55:1'},
    {game:'lacuna', w:'sede', ops:['sono','pressa']},
    {nar:'Por que gastais o dinheiro naquilo que não é pão? Inclinai os vossos ouvidos e vinde a mim; ouvi, e a vossa alma viverá; e convosco farei um concerto perpétuo, dando-vos as firmes beneficências de Davi.', ref:'Is 55:2-3'},
    {game:'texto', q:'Como se "compra" o que Deus oferece?', ops:['Sem dinheiro e sem preço','Com muito ouro','Com sacrifícios caros'], ref:'Is 55:1', tip:'É de graça.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Buscai ao Senhor enquanto se pode achar', ref:'Is 55:6-9', bg:'ceu', cue:'alianca', flags:{gloria:true},
   hot:[{n:'buscai',x:300,y:240,label:'Pensamentos mais altos'}], beats:[
    {who:'Isaías', t:'Buscai ao Senhor enquanto se pode achar, invocai-o enquanto está perto. Deixe o ímpio o seu caminho, e converta-se ao Senhor, que se compadecerá dele.', ref:'Is 55:6-7'},
    {game:'lacuna', w:'perto', ops:['longe','dormindo']},
    {nar:'Porque os meus pensamentos não são os vossos pensamentos, nem os vossos caminhos, os meus caminhos, diz o Senhor.', ref:'Is 55:8'},
    {game:'texto', q:'Como são os pensamentos de Deus comparados aos nossos?', ops:['Mais altos, como o céu é mais alto que a terra','Iguais aos nossos','Menores'], ref:'Is 55:8-9', tip:'Inclusive no perdão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como a chuva', ref:'Is 55:10-13', bg:'campo', cue:'campo', flags:{gente:EXIL.slice(0,3)},
   hot:[{n:'chuva',x:300,y:240,label:'A palavra que não volta vazia'}], beats:[
    {nar:'Assim será a palavra que sair da minha boca: ela não voltará para mim vazia; antes, fará o que me apraz e prosperará naquilo para que a enviei.', ref:'Is 55:11'},
    {game:'lacuna', w:'vazia', ops:['cheia','rápida']},
    {nar:'Porque, com alegria, saireis e, em paz, sereis guiados; os montes e os outeiros romperão em cântico diante de vós.', ref:'Is 55:12'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Ó vós todos os que tendes sede, vinde','Comprai sem dinheiro e sem preço','As firmes beneficências de Davi','Buscai ao Senhor enquanto se pode achar','Os meus pensamentos não são os vossos','A minha palavra não voltará vazia'], ref:'Is 55', done:'Depois do Servo sofredor, o convite: venham, comam e bebam de graça. Busquem o Senhor, que perdoa muito, e confiem na sua palavra, que não volta vazia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Buscai ao Senhor enquanto se pode achar, invocai-o enquanto está perto', ref:'Is 55:6'}
  ]}
 ],
 notes:{
  aguas3:{tipo:'teo', t:'Comprai sem dinheiro', p:['Isaías 55 soa como um vendedor no mercado, mas o anúncio é surpreendente: venham comprar sem dinheiro e sem preço (Is 55:1). É a graça: o que o Servo pagou em Is 53 é oferecido de graça.','Deus pergunta por que gastar com o que não é pão (Is 55:2) e oferece as "firmes beneficências de Davi", a aliança eterna com o Rei prometido (Is 55:3). Paulo cita este verso sobre a ressurreição de Jesus (At 13:34).'], src:'2Sm 7:12-16; Is 55:1-5; Jo 4:13-14; 6:35; 7:37; At 13:34; Ap 22:17.'},
  buscai:{tipo:'teo', t:'Pensamentos mais altos', p:['O convite tem urgência: busquem o Senhor enquanto ele pode ser achado (Is 55:6). Quem deixa o mau caminho e volta encontra misericórdia e perdão abundante (Is 55:7).','"Os meus pensamentos não são os vossos" (Is 55:8-9) aparece aqui sobre o perdão: Deus perdoa de um jeito muito acima do que imaginamos.'], src:'Dt 4:29; Is 55:6-9; Lc 15:20-24; 2Co 6:2.'},
  chuva:{tipo:'teo', t:'A palavra que não volta vazia', p:['Como a chuva e a neve não voltam ao céu sem regar a terra e fazer brotar, a palavra de Deus não volta vazia: cumpre o que ele quer (Is 55:10-11).','Por isso, o povo sairia com alegria, e até as árvores bateriam palmas; no lugar do espinho cresceria o cipreste, como sinal eterno (Is 55:12-13). O espinho, sinal da maldição (Gn 3:18), dá lugar à bênção.'], src:'Gn 3:17-18; Is 40:8; 55:10-13; Hb 4:12; 1Pe 1:23-25.'}
 },
 endTitle:'Vinde às águas', endText:'Venham todos os que têm sede, venham às águas! Vocês que não têm dinheiro, venham, comprem e comam; comprem vinho e leite sem dinheiro e sem preço. Por que gastar dinheiro com o que não é pão e trabalho com o que não satisfaz? Ouçam-me, venham a mim, e vocês viverão; farei com vocês uma aliança eterna, o amor fiel prometido a Davi. Busquem o Senhor enquanto ele pode ser encontrado; chamem por ele enquanto está perto. Que o mau deixe o seu caminho e volte para o Senhor, que terá compaixão dele, porque perdoa com generosidade. Os meus pensamentos são mais altos que os seus. Como a chuva rega a terra, a minha palavra não voltará vazia. Vocês sairão com alegria e serão guiados em paz.',
 events:[['Vinde às águas','Is 55:1'],['Sem dinheiro e sem preço','Is 55:1'],['As beneficências de Davi','Is 55:3'],['Buscai ao Senhor','Is 55:6'],['Os meus pensamentos','Is 55:8'],['A palavra não volta vazia','Is 55:11']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Se alguém tem sede, que venha a mim e beba.','Jo 7:37'],['Quem quiser tome de graça da água da vida.','Ap 22:17'],['A palavra de Deus é viva, e eficaz.','Hb 4:12']]},
 promessa:{t:'A palavra de Deus não voltará vazia', ref:'Is 55:11'},
 versiculo:{v:'Buscai ao Senhor enquanto se pode achar, invocai-o enquanto está perto', ref:'Is 55:6'},
 conversa:['Quem é convidado em Is 55:1?','Quando devemos buscar o Senhor? (Is 55:6)','O que a palavra de Deus faz? (Is 55:11)'],
 read:'Leiam Isaías 55:1-7 e Apocalipse 22:17. Perguntem: em que tenho gastado o que não é pão?',
 estudo:{
  leitura:'Isaías 55; João 4:7-14; 6:35; 7:37-38; Atos 13:32-34; Hebreus 4:12; Apocalipse 22:17',
  interpretar:[
   {q:'O que significa comprar "sem dinheiro e sem preço"?',
    ops:['Receber de graça o que Deus oferece','Pegar no mercado o que os outros deixaram','Pagar depois, quando tiver condições'],
    com:'Vinde e comprai, sem dinheiro e sem preço (Is 55:1).', refs:'Is 55:1-2'},
   {q:'Em que contexto Deus diz que os seus pensamentos são mais altos?',
    com:'No perdão: Deus se compadece e perdoa abundantemente de um jeito muito acima do nosso (Is 55:7-9).', refs:'Is 55:6-9'},
   {q:'O que a imagem da chuva ensina sobre a palavra de Deus?',
    ops:['Que ela sempre produz o efeito que Deus quer','Que ela só dá fruto quando o tempo está bom','Que ela cai do céu e depois desaparece'],
    com:'Ela não voltará para mim vazia; antes, fará o que me apraz (Is 55:11).', refs:'Is 55:10-11'}
  ],
  comparar:{t:'água de graça', passagens:[
    {ref:'Is 55:1', t:'Ó vós todos os que tendes sede, vinde às águas.'},
    {ref:'Jo 7:37', t:'Se alguém tem sede, que venha a mim e beba.'},
    {ref:'Ap 22:17', t:'Quem quiser tome de graça da água da vida.'}],
   q:'O que essas passagens mostram?',
   com:'O convite de Isaías é repetido por Jesus e ecoa até a última página da Bíblia.'},
  cristo:'Isaías 55 convida: venham às águas, comprem sem dinheiro. Jesus repetiu o convite na festa: se alguém tem sede, venha a mim e beba (Jo 7:37). A aliança eterna com as "firmes beneficências de Davi" se cumpriu na ressurreição de Jesus, o Filho de Davi (At 13:34). E a Bíblia termina com o mesmo convite: quem quiser tome de graça da água da vida (Ap 22:17).',
  aplicar:['Responda hoje ao convite: venha a Jesus com a sua sede.','Compartilhe um versículo com alguém, confiando que a palavra não volta vazia.']
 }});

})();
