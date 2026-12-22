/* Ezequiel por blocos, lote 2: Ez 19 – 37. */
window.CAPS = window.CAPS || [];
(function(){
const EXILIO = {era:'exilio', eraName:'O exílio na Babilônia'};
const EZE = {id:'ezequiel', nm:'Ezequiel', r:'laB'};
const EXIL = [{id:'exilado',nm:'Exilado',r:'laC',x:110},{id:'exilado',nm:'Exilada',k:'woman',r:'laE',x:170},{id:'exilado',nm:'Exilado',r:'laA',x:230},{id:'exilado',nm:'Exilado',k:'old',r:'laD',x:290}];

/* ===================== Ez 19–21 ===================== */
CAPS.push({...EXILIO, id:'ez-08', title:'Ezequiel 19–21: a espada do Senhor', ref:'Ez 19–21',
 scenes:[
  {place:'A leoa e os seus filhotes', ref:'Ez 19', bg:'deserto', cue:'luto', flags:{gente:[{...EZE, x:200}]},
   hot:[{n:'leoa',x:300,y:240,label:'Um lamento pelos príncipes'}], beats:[
    {nar:'E tu levanta uma lamentação sobre os príncipes de Israel. Quem foi tua mãe? Uma leoa; entre os leões se deitava, no meio dos leõezinhos criou os seus cachorros.', ref:'Ez 19:1-2'},
    {game:'lacuna', w:'leoa', ops:['águia','ovelha']},
    {game:'texto', q:'Que tipo de texto é Ezequiel 19?', ops:['Um lamento pelos últimos reis de Judá','Um hino de vitória','Uma lei'], ref:'Ez 19:1,14', tip:'Os leõezinhos capturados.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Por amor do meu nome', ref:'Ez 20', bg:'deserto', cue:'alianca', flags:{gente:[{...EZE, x:170},{id:'anciao',nm:'Ancião',k:'old',r:'laD',x:240}]},
   hot:[{n:'nome',x:300,y:240,label:'A história da rebeldia'}], beats:[
    {nar:'Mas o fiz por amor do meu nome, para que não fosse profanado aos olhos das nações. Também lhes dei os meus sábados, para que servissem de sinal entre mim e eles, para que soubessem que eu sou o Senhor que os santifica.', ref:'Ez 20:9,12'},
    {game:'lacuna', w:'nome', ops:['templo','povo']},
    {game:'texto', q:'Por que Deus não destruiu Israel apesar de tanta rebeldia?', ops:['Por amor do seu nome','Porque o povo mereceu','Porque se esqueceu'], ref:'Ez 20:9,14,22', tip:'A honra de Deus diante das nações.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Até que venha aquele a quem pertence', ref:'Ez 21', bg:'palacio', cue:'luto', flags:{gente:[{id:'zedequias',nm:'Zedequias',r:'laB',x:200}]},
   hot:[{n:'coroa2',x:300,y:240,label:'Tira a coroa'}], beats:[
    {nar:'Uma espada, uma espada está afiada e também polida. E tu, ó profano e ímpio príncipe de Israel: Tira o diadema e levanta a coroa.', ref:'Ez 21:9,25-26'},
    {game:'lacuna', w:'espada', ops:['harpa','vara']},
    {nar:'Ao revés, ao revés, ao revés porei aquela coroa, e ela não mais será, até que venha aquele a quem pertence de direito, e lho darei.', ref:'Ez 21:27'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Lamentação sobre os príncipes de Israel','A leoa e os seus filhotes','Por amor do meu nome','Os sábados por sinal','A espada afiada e polida','Até que venha aquele a quem pertence'], ref:'Ez 19–21', done:'Ezequiel lamentou os últimos reis, recontou a rebeldia de Israel desde o Egito e anunciou a espada da Babilônia. A coroa seria tirada de Zedequias até que viesse aquele a quem ela pertence de direito.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Até que venha aquele a quem pertence de direito, e lho darei', ref:'Ez 21:27'}
  ]}
 ],
 notes:{
  leoa:{tipo:'hist', t:'Um lamento pelos príncipes', p:['Ezequiel 19 é um lamento poético: a mãe leoa é a casa real de Judá, e os leõezinhos são reis. Um foi levado ao Egito com ganchos (Jeoacaz, 2Rs 23:33-34) e outro à Babilônia (Joaquim, 2Rs 24:15).','A segunda imagem é uma videira arrancada e queimada, que não tem mais vara forte para cetro (Ez 19:10-14). O fim da monarquia era um motivo de luto.'], src:'Gn 49:9; 2Rs 23:31-34; 24:8-15; Ez 19.'},
  nome:{tipo:'teo', t:'A história da rebeldia', p:['Os anciãos vieram consultar Ezequiel, e Deus respondeu recontando a história: Israel se rebelou no Egito, no deserto e na terra prometida (Ez 20:1-29). Várias vezes Deus pensou em destruí-los, mas agiu "por amor do meu nome", para não ser desonrado diante das nações (Ez 20:9,14,22).','Os sábados eram sinal de que Deus santifica o seu povo (Ez 20:12; Êx 31:13). No fim, Deus promete reunir o povo e ser santificado no meio dele (Ez 20:41-44).'], src:'Êx 31:13; Sl 106:8; Is 48:9-11; Ez 20.'},
  coroa2:{tipo:'teo', t:'Tira a coroa', p:['A espada da Babilônia estava afiada (Ez 21:9-17). Nabucodonosor, numa encruzilhada, consultou adivinhações e escolheu ir contra Jerusalém (Ez 21:21-22).','Deus manda tirar a coroa de Zedequias: ruína, ruína, ruína, e ela não existirá mais até que venha aquele a quem ela pertence de direito (Ez 21:25-27). É um eco de Gênesis 49:10: até que venha Siló, e a ele obedecerão os povos.'], src:'Gn 49:10; 2Rs 25:6-7; Ez 21; Lc 1:32-33.'}
 },
 endTitle:'A coroa reservada', endText:'Deus mandou Ezequiel cantar um lamento pelos príncipes de Israel: a sua mãe era uma leoa, e os seus filhotes foram capturados e levados ao Egito e à Babilônia. Quando os anciãos vieram consultar o Senhor, Deus contou a história de Israel: eles se rebelaram no Egito, no deserto e na terra; mas eu agi por amor do meu nome, para que não fosse desonrado diante das nações, e lhes dei os meus sábados como sinal. Depois veio a palavra da espada: uma espada afiada e polida vem contra Jerusalém. E Deus disse ao príncipe ímpio de Israel: tire a coroa! Ruína, ruína, ruína farei dela, e ela não existirá até que venha aquele a quem ela pertence de direito; a ele eu a darei.',
 events:[['A leoa e os leõezinhos','Ez 19:2'],['A videira arrancada','Ez 19:12'],['Por amor do meu nome','Ez 20:9'],['Os sábados por sinal','Ez 20:12'],['A espada afiada','Ez 21:9'],['Aquele a quem pertence','Ez 21:27']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Deus, o Senhor, lhe dará o trono de Davi, seu pai.','Lc 1:32'],['Eis aqui o Leão da tribo de Judá.','Ap 5:5'],['Santificado seja o teu nome.','Mt 6:9']]},
 promessa:{t:'A coroa será dada àquele a quem pertence', ref:'Ez 21:27'},
 versiculo:{v:'Até que venha aquele a quem pertence de direito, e lho darei', ref:'Ez 21:27'},
 conversa:['Quem eram a leoa e os seus filhotes? (Ez 19:2)','Por que Deus poupou Israel? (Ez 20:9)','A quem pertence a coroa? (Ez 21:27)'],
 read:'Leiam Ezequiel 21:25-27 e Gênesis 49:10. Perguntem: quem é aquele a quem a coroa pertence de direito?',
 estudo:{
  leitura:'Gênesis 49:8-10; 2 Reis 23:31 – 24:17; Ezequiel 19–21; Lucas 1:30-33; Apocalipse 5:5',
  interpretar:[
   {q:'O que a leoa e os filhotes representam em Ez 19?',
    ops:['A casa real de Judá e os seus últimos reis','A Babilônia e os reis que ela tinha vencido na guerra','A tribo de Efraim e as cidades que ela perdeu'],
    com:'Levanta uma lamentação sobre os príncipes de Israel (Ez 19:1).', refs:'Ez 19:1-9'},
   {q:'Por que Deus repete "por amor do meu nome"?',
    com:'Porque, apesar da rebeldia constante, ele poupou Israel para que o seu nome não fosse desonrado diante das nações (Ez 20:9,14,22).', refs:'Ez 20:5-26'},
   {q:'O que Ez 21:27 promete?',
    ops:['Que a coroa ficaria guardada até o seu dono legítimo','Que a coroa seria dada ao rei da Babilônia para sempre','Que Zedequias voltaria a reinar em Jerusalém'],
    com:'Até que venha aquele a quem pertence de direito, e lho darei (Ez 21:27).', refs:'Ez 21:25-27; Gn 49:10'}
  ],
  comparar:{t:'o rei legítimo', passagens:[
    {ref:'Gn 49:10', t:'O cetro não se arredará de Judá... até que venha Siló.'},
    {ref:'Ez 21:27', t:'Até que venha aquele a quem pertence de direito.'},
    {ref:'Ap 5:5', t:'Eis aqui o Leão da tribo de Judá.'}],
   q:'O que essas passagens mostram?',
   com:'A coroa de Davi ficou guardada para o seu verdadeiro Rei, Jesus.'},
  cristo:'A coroa foi tirada do último rei de Judá e guardada até que viesse "aquele a quem pertence de direito". Jesus é esse Rei, da tribo de Judá e da casa de Davi (Lc 1:32-33; Ap 5:5). Ele recebeu uma coroa de espinhos antes da coroa de glória, e todo poder lhe foi dado (Mt 28:18).',
  aplicar:['Reconheça hoje Jesus como o Rei a quem pertence a coroa da sua vida.','Ore com Mateus 6:9: santificado seja o teu nome.']
 }});

/* ===================== Ez 22–24 ===================== */
CAPS.push({...EXILIO, id:'ez-09', title:'Ezequiel 22–24: a morte da esposa de Ezequiel', ref:'Ez 22–24',
 scenes:[
  {place:'Busquei um homem', ref:'Ez 22', bg:'portas', cue:'luto', flags:{gente:EXIL.slice(0,3)},
   hot:[{n:'brecha',x:300,y:240,label:'Ninguém na brecha'}], beats:[
    {nar:'E busquei dentre eles um homem que estivesse tapando o muro e estivesse na brecha perante mim por esta terra, para que eu não a destruísse; porém a ninguém achei.', ref:'Ez 22:30'},
    {game:'lacuna', w:'brecha', ops:['torre','festa']},
    {game:'texto', q:'O que Deus procurou e não achou?', ops:['Um homem que se pusesse na brecha pela terra','Um rei rico','Um exército'], ref:'Ez 22:30', tip:'Um intercessor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A panela no fogo', ref:'Ez 23–24:14', bg:'tendas', cue:'luto', flags:{gente:[{...EZE, x:200}]},
   hot:[{n:'panela',x:300,y:240,label:'Oolá e Oolibá'}], beats:[
    {nar:'No ano nono, no mês décimo, aos dez do mês: Filho do homem, escreve o nome deste dia; o rei de Babilônia se aproximou de Jerusalém neste mesmo dia. Põe ao lume uma panela.', ref:'Ez 24:1-3'},
    {game:'lacuna', w:'panela', ops:['lâmpada','harpa']},
    {game:'texto', q:'O que aconteceu no dia que Ezequiel mandou escrever?', ops:['A Babilônia começou o cerco de Jerusalém','Jerusalém venceu','O templo foi reconstruído'], ref:'Ez 24:2', tip:'Ele soube de longe, por Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O desejo dos teus olhos', ref:'Ez 24:15-27', bg:'luto', cue:'luto', flags:{gente:[{...EZE, x:200}]},
   hot:[{n:'esposa',x:300,y:240,label:'Não chorarás'}], beats:[
    {nar:'Filho do homem, eis que eu tiro de ti o desejo dos teus olhos de um golpe, mas não lamentarás, nem chorarás. E falei ao povo pela manhã, e à tarde morreu minha mulher.', ref:'Ez 24:16,18'},
    {game:'lacuna', w:'mulher', ops:['casa','cidade']},
    {nar:'Assim vos servirá Ezequiel de sinal; conforme tudo quanto ele fez, fareis; e sabereis que eu sou o Senhor Jeová.', ref:'Ez 24:24'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Busquei um homem para a brecha','A ninguém achei','Escreve o nome deste dia','A panela posta ao lume','Tiro de ti o desejo dos teus olhos','Ezequiel vos servirá de sinal'], ref:'Ez 22–24', done:'Não houve quem ficasse na brecha. No dia em que o cerco começou, Ezequiel soube por Deus; e a morte da sua esposa, sem luto público, foi sinal da perda do templo, "o desejo dos olhos" do povo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Busquei dentre eles um homem que estivesse na brecha perante mim por esta terra', ref:'Ez 22:30'}
  ]}
 ],
 notes:{
  brecha:{tipo:'teo', t:'Ninguém na brecha', p:['Ezequiel 22 lista os pecados de Jerusalém, "a cidade sanguinária": violência, desprezo aos pais, opressão do estrangeiro, do órfão e da viúva, profanação dos sábados (Ez 22:1-12). Príncipes, sacerdotes, profetas e povo, todos tinham se corrompido (Ez 22:25-29).','Deus procurou alguém que reparasse o muro e se pusesse na brecha diante dele pela terra, como Moisés fez (Sl 106:23), e não achou ninguém (Ez 22:30).'], src:'Êx 32:11-14; Sl 106:23; Ez 22; Is 59:16.'},
  panela:{tipo:'hist', t:'Oolá e Oolibá', p:['Ezequiel 23 conta a história de duas irmãs infiéis, Oolá (Samaria) e Oolibá (Jerusalém), que se entregaram às nações e aos seus ídolos (Ez 23:1-4).','No dia 10 do décimo mês do nono ano (janeiro de 588 a.C.), Deus mandou Ezequiel escrever a data: naquele dia o rei da Babilônia cercou Jerusalém (Ez 24:1-2; 2Rs 25:1). Ele estava a mais de mil quilômetros. A cidade seria como uma panela enferrujada no fogo (Ez 24:3-14).'], src:'2Rs 25:1; Jr 52:4; Ez 23; 24:1-14.'},
  esposa:{tipo:'hist', t:'Não chorarás', p:['Deus avisou Ezequiel de que tiraria "o desejo dos seus olhos", a sua esposa, e que ele não faria luto público (Ez 24:15-17). Ele falou ao povo de manhã, e à tarde ela morreu (Ez 24:18).','Quando perguntaram o que aquilo significava, ele explicou: Deus profanaria o templo, "o desejo dos vossos olhos", e eles também ficariam sem poder fazer luto (Ez 24:20-24). O profeta pagou um preço pessoal altíssimo.'], src:'Ez 24:15-27; Jr 16:1-9; Os 1:2.'}
 },
 endTitle:'Ninguém na brecha', endText:'Deus mostrou a Ezequiel os pecados de Jerusalém: violência, opressão do estrangeiro, do órfão e da viúva, sacerdotes e profetas corruptos. Ele disse: procurei entre eles alguém que reparasse o muro e se pusesse na brecha diante de mim em favor da terra, para que eu não a destruísse, mas não encontrei ninguém. No nono ano, Deus disse a Ezequiel: escreva a data de hoje, porque hoje o rei da Babilônia cercou Jerusalém. Depois disse: vou tirar de você o desejo dos seus olhos de uma só vez, mas você não fará luto. Ezequiel falou ao povo pela manhã, e à tarde a sua esposa morreu. Ele explicou: assim Deus vai profanar o templo, que é o desejo dos olhos de vocês; Ezequiel é um sinal para vocês.',
 events:[['A cidade sanguinária','Ez 22:2'],['Um homem na brecha','Ez 22:30'],['Oolá e Oolibá','Ez 23:4'],['Escreve o nome deste dia','Ez 24:2'],['A panela no fogo','Ez 24:3'],['Morreu minha mulher','Ez 24:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Há um só mediador entre Deus e os homens, Jesus Cristo, homem.','1Tm 2:5'],['Vive sempre para interceder por eles.','Hb 7:25'],['Jesus chorou.','Jo 11:35']]},
 promessa:{t:'Deus procura quem interceda', ref:'Ez 22:30'},
 versiculo:{v:'Busquei dentre eles um homem que estivesse na brecha perante mim por esta terra', ref:'Ez 22:30'},
 conversa:['O que Deus procurou e não achou? (Ez 22:30)','Que data Ezequiel escreveu? (Ez 24:2)','O que a morte da esposa de Ezequiel significava? (Ez 24:21)'],
 read:'Leiam Ezequiel 22:30 e Hebreus 7:24-25. Perguntem: por quem eu posso me pôr "na brecha" em oração?',
 estudo:{
  leitura:'Êxodo 32:7-14; Salmo 106:23; Ezequiel 22–24; 1 Timóteo 2:1-6; Hebreus 7:23-27',
  interpretar:[
   {q:'O que significa estar "na brecha"?',
    ops:['Interceder diante de Deus pelo povo, como quem tapa um buraco no muro','Fugir por uma abertura do muro quando o exército inimigo já entrou na cidade','Trabalhar como pedreiro na reconstrução dos muros de Jerusalém'],
    com:'Um homem que estivesse tapando o muro e estivesse na brecha perante mim (Ez 22:30).', refs:'Ez 22:30; Sl 106:23'},
   {q:'Como Ezequiel soube do início do cerco?',
    com:'Deus lhe revelou no mesmo dia, mesmo estando longe, na Babilônia (Ez 24:1-2).', refs:'Ez 24:1-2; 2Rs 25:1'},
   {q:'O que a morte da esposa de Ezequiel ensinava ao povo?',
    ops:['Que perderiam o templo, o desejo dos seus olhos','Que os casamentos no exílio não agradavam a Deus','Que o profeta tinha pecado em segredo contra o Senhor'],
    com:'Eis que eu profanarei o meu santuário... o desejo dos vossos olhos (Ez 24:21).', refs:'Ez 24:15-24'}
  ],
  comparar:{t:'o intercessor', passagens:[
    {ref:'Ez 22:30', t:'Busquei dentre eles um homem... porém a ninguém achei.'},
    {ref:'Is 59:16', t:'Viu que ninguém havia e maravilhou-se de que não houvesse um intercessor.'},
    {ref:'Hb 7:25', t:'Vive sempre para interceder por eles.'}],
   q:'O que essas passagens mostram?',
   com:'Onde nenhum homem ficou na brecha, Deus enviou Jesus, o intercessor perfeito.'},
  cristo:'Deus procurou alguém para ficar na brecha e não achou. Então ele mesmo enviou o seu Filho: Jesus se pôs entre Deus e o povo, levando o juízo na cruz, e agora vive para interceder por nós (Hb 7:25). Ezequiel perdeu o que amava como sinal; Jesus entregou a própria vida para nos salvar.',
  aplicar:['Escolha uma pessoa ou situação e "fique na brecha" por ela em oração esta semana.','Agradeça a Jesus por interceder por você.']
 }});

/* ===================== Ez 25–32 ===================== */
CAPS.push({...EXILIO, id:'ez-10', title:'Ezequiel 25–32: contra as nações e o rei de Tiro', ref:'Ez 25–32',
 scenes:[
  {place:'As nações vizinhas', ref:'Ez 25', bg:'deserto', cue:'luto', flags:{gente:[{id:'amonita',nm:'Amonita',r:'laD',x:200}]},
   hot:[{n:'vizinhos',x:300,y:240,label:'Quem riu da queda'}], beats:[
    {nar:'Porquanto disseste: Ah! Ah! sobre o meu santuário, quando foi profanado, e sobre a terra de Israel, quando foi assolada, saberás que eu sou o Senhor.', ref:'Ez 25:3,5'},
    {game:'lacuna', w:'santuário', ops:['palácio','rio']},
    {game:'texto', q:'Por que Amom seria julgado?', ops:['Porque zombou da queda do santuário de Deus','Porque ajudou Israel','Porque adorava o Senhor'], ref:'Ez 25:3', tip:'Ah! Ah!'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O rei de Tiro', ref:'Ez 26–28', bg:'mar', cue:'luto', flags:{gente:[{id:'reitiro',nm:'Rei de Tiro',r:'laB',x:200}]},
   hot:[{n:'tiro',x:300,y:240,label:'Eu sou um deus'}], beats:[
    {nar:'Porquanto o teu coração se elevou e disseste: Eu sou Deus, sobre a cadeira de Deus me assento no meio dos mares; e não passas de homem e não és Deus.', ref:'Ez 28:2'},
    {game:'lacuna', w:'homem', ops:['rei','mar']},
    {nar:'Tu estavas no Éden, jardim de Deus; perfeito eras nos teus caminhos, desde o dia em que foste criado, até que se achou iniquidade em ti.', ref:'Ez 28:13,15'},
    {game:'texto', q:'Qual foi o pecado do rei de Tiro?', ops:['O orgulho de se dizer um deus','A pobreza','A covardia'], ref:'Ez 28:2', tip:'Não passas de homem.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Egito, um grande crocodilo', ref:'Ez 29–32', bg:'nilo', cue:'luto', flags:{gente:[{id:'farao',nm:'Faraó',r:'laB',x:200}]},
   hot:[{n:'crocodilo',x:300,y:240,label:'O meu rio é meu'}], beats:[
    {nar:'Eis que eu sou contra ti, ó Faraó, rei do Egito, grande dragão que te deitas no meio dos teus rios, que disseste: O meu rio é meu, e eu o fiz para mim.', ref:'Ez 29:3'},
    {game:'lacuna', w:'rio', ops:['trono','povo']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Amom disse: Ah! Ah! sobre o santuário','Saberás que eu sou o Senhor','O rei de Tiro disse: Eu sou Deus','Não passas de homem','Faraó disse: O meu rio é meu','Eu sou contra ti, ó Faraó'], ref:'Ez 25–32', done:'Deus julgou as nações que zombaram de Israel e os reis que se achavam deuses: Tiro, no mar, e o Egito, no Nilo. Só o Senhor é Deus, e todos saberiam disso.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não passas de homem e não és Deus', ref:'Ez 28:2'}
  ]}
 ],
 notes:{
  vizinhos:{tipo:'hist', t:'Quem riu da queda', p:['Ezequiel 25 anuncia juízo sobre Amom, Moabe, Edom e Filístia, vizinhos que comemoraram a queda de Jerusalém, bateram palmas e se vingaram (Ez 25:3,6,8,12,15).','Em cada caso o objetivo é o mesmo: saberão que eu sou o Senhor (Ez 25:5,7,11,17). Alegrar-se com a desgraça do povo de Deus é se colocar contra o próprio Deus (Pv 24:17-18; Ob 1:12).'], src:'Pv 24:17-18; Ez 25; Ob 1:10-15.'},
  tiro:{tipo:'teo', t:'Eu sou um deus', p:['Tiro era uma cidade-ilha rica, centro do comércio marítimo (Ez 27). O seu rei se encheu de orgulho: eu sou um deus, sento no trono de Deus no coração dos mares; mas era só homem (Ez 28:2-10). Nabucodonosor cercou Tiro por 13 anos, e Alexandre, o Grande, a destruiu em 332 a.C. (Ez 26:7-14).','Em Ez 28:11-19, o lamento descreve o rei com imagens do Éden e de um querubim que caiu pelo orgulho. Muitos intérpretes viram aqui também um retrato da queda de Satanás, por trás do orgulho do rei.'], src:'Is 14:12-15; Ez 26–28; Lc 10:18; At 12:21-23.'},
  crocodilo:{tipo:'hist', t:'O meu rio é meu', p:['O Faraó é comparado a um grande monstro do Nilo, que dizia: o rio é meu, eu o fiz (Ez 29:3). O Egito sempre foi uma tentação de falsa segurança para Israel, um bordão de cana que quebra (Ez 29:6-7; Is 36:6).','Nabucodonosor invadiria o Egito como pagamento pelo trabalho contra Tiro (Ez 29:18-20). Os capítulos 30–32 são lamentos sobre o Egito, que desceria à cova com as outras nações orgulhosas.'], src:'Is 30:1-7; 36:6; Ez 29–32.'}
 },
 endTitle:'Não passas de homem', endText:'Deus falou contra as nações vizinhas de Israel: contra Amom, que disse "ah, ah!" quando o santuário foi profanado; contra Moabe, Edom e a Filístia, que se alegraram e se vingaram; e todas saberiam que ele é o Senhor. Depois, falou contra Tiro, a cidade rica do comércio no mar. O seu rei disse no coração: eu sou um deus, sento no trono de Deus no meio dos mares. Mas você é apenas um homem, e não Deus. Você era perfeito desde o dia em que foi criado, até que se encontrou maldade em você. Por fim, Deus falou contra o Faraó do Egito, o grande monstro deitado no meio dos seus rios, que dizia: o Nilo é meu, eu o fiz para mim. Eu sou contra você, Faraó.',
 events:[['Ah! Ah! sobre o santuário','Ez 25:3'],['Contra Moabe e Edom','Ez 25:8'],['Tiro no meio dos mares','Ez 27:3'],['Eu sou Deus, dizia o rei','Ez 28:2'],['Perfeito até achar iniquidade','Ez 28:15'],['O meu rio é meu','Ez 29:3']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Deus resiste aos soberbos, mas dá graça aos humildes.','Tg 4:6'],['O povo clamava: Voz de Deus, e não de homem! No mesmo instante, feriu-o o anjo do Senhor.','At 12:22-23'],['Eu via Satanás, como raio, cair do céu.','Lc 10:18']]},
 promessa:{t:'Só o Senhor é Deus, e todos saberão', ref:'Ez 25:5'},
 versiculo:{v:'Não passas de homem e não és Deus', ref:'Ez 28:2'},
 conversa:['Por que Amom foi julgado? (Ez 25:3)','O que o rei de Tiro dizia? (Ez 28:2)','O que o Faraó dizia do Nilo? (Ez 29:3)'],
 read:'Leiam Ezequiel 28:1-10 e Atos 12:20-23. Perguntem: onde o orgulho tenta me fazer agir como se eu fosse Deus?',
 estudo:{
  leitura:'Gênesis 3:1-5; Isaías 14:12-15; Ezequiel 25–29; Atos 12:20-23; Tiago 4:6-10',
  interpretar:[
   {q:'Por que as nações vizinhas seriam julgadas?',
    ops:['Porque zombaram e se alegraram com a queda de Jerusalém','Porque se recusaram a pagar tributo ao rei de Judá','Porque ajudaram os judeus a fugir dos babilônios'],
    com:'Porquanto disseste: Ah! Ah! sobre o meu santuário (Ez 25:3).', refs:'Ez 25'},
   {q:'Qual foi o pecado principal do rei de Tiro?',
    com:'O orgulho de se considerar um deus por causa da sua riqueza e sabedoria (Ez 28:2-6).', refs:'Ez 28:1-10'},
   {q:'O que o Faraó dizia que mostrava o seu orgulho?',
    ops:['O meu rio é meu, e eu o fiz para mim','O meu trono é teu, e eu te servirei para sempre','O meu ouro é pouco, e eu preciso de aliados'],
    com:'Que disseste: O meu rio é meu, e eu o fiz para mim (Ez 29:3).', refs:'Ez 29:1-9'}
  ],
  comparar:{t:'o orgulho que cai', passagens:[
    {ref:'Is 14:13-14', t:'Subirei ao céu... serei semelhante ao Altíssimo.'},
    {ref:'Ez 28:2', t:'Eu sou Deus... e não passas de homem.'},
    {ref:'Tg 4:6', t:'Deus resiste aos soberbos.'}],
   q:'O que essas passagens mostram?',
   com:'Querer ser como Deus é o orgulho que derruba reis e impérios.'},
  cristo:'O rei de Tiro, sendo homem, disse: eu sou Deus, e caiu. Jesus, sendo Deus, não se apegou a isso, mas se fez homem e servo, e foi exaltado (Fp 2:6-9). Ele venceu a serpente que enganou o primeiro casal com a promessa de "ser como Deus" (Gn 3:5). Diante dele, todo orgulho humano se curva.',
  aplicar:['Agradeça a Deus por algo que você tem, reconhecendo que veio dele, e não de você.','Peça a Deus que o livre de se alegrar com a queda dos outros.']
 }});

/* ===================== Ez 33 ===================== */
CAPS.push({...EXILIO, id:'ez-11', title:'Ezequiel 33: o atalaia e a notícia da queda', ref:'Ez 33',
 scenes:[
  {place:'O atalaia de novo', ref:'Ez 33:1-11', bg:'portas', cue:'alianca', flags:{gente:[{...EZE, x:200}]},
   hot:[{n:'atalaia3',x:300,y:240,label:'Por que morrereis?'}], beats:[
    {who:'Ezequiel', t:'Vivo eu, diz o Senhor Jeová, que não tenho prazer na morte do ímpio, mas em que o ímpio se converta do seu caminho e viva. Convertei-vos, convertei-vos dos vossos maus caminhos; pois por que razão morrereis, ó casa de Israel?', ref:'Ez 33:11'},
    {game:'lacuna', w:'Convertei-vos', ops:['Escondei-vos','Fugi']},
    {nar:'Mas, se o atalaia vir que vem a espada e não tocar a trombeta, e não for avisado o povo, o seu sangue demandarei da mão do atalaia.', ref:'Ez 33:6'},
    {game:'texto', q:'O que Deus diz que tem prazer?', ops:['Em que o ímpio se converta e viva','Na morte do ímpio','Na guerra'], ref:'Ez 33:11', tip:'Vivo eu, diz o Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A cidade foi ferida', ref:'Ez 33:21-22', bg:'tendas', cue:'luto', flags:{gente:[{id:'fugitivo',nm:'Fugitivo de Jerusalém',r:'laD',x:170},{...EZE, x:240}]},
   hot:[{n:'noticia',x:300,y:240,label:'A boca aberta'}], beats:[
    {nar:'No ano duodécimo do nosso cativeiro, veio a mim um que tinha escapado de Jerusalém, dizendo: Já foi ferida a cidade. E abriu-se a minha boca, e não fiquei mais mudo.', ref:'Ez 33:21-22'},
    {game:'lacuna', w:'mudo', ops:['cego','surdo']},
    {game:'texto', q:'O que aconteceu com Ezequiel quando chegou a notícia?', ops:['A sua boca se abriu e ele deixou de ser mudo','Ficou cego','Fugiu'], ref:'Ez 33:22', tip:'Começava a fase da esperança.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como uma canção de amores', ref:'Ez 33:30-33', bg:'portas', cue:'luto', flags:{aberto:true, gente:EXIL},
   hot:[{n:'cancao',x:300,y:240,label:'Ouvem, mas não praticam'}], beats:[
    {nar:'E eis que tu és para eles como uma canção de amores, de quem tem voz suave e que bem tange; porque ouvem as tuas palavras, mas não as põem por obra. Mas, quando vier isto, então, saberão que houve no meio deles um profeta.', ref:'Ez 33:32-33'},
    {game:'lacuna', w:'canção', ops:['espada','muralha']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Te pus por atalaia','Não tenho prazer na morte do ímpio','Convertei-vos; por que morrereis?','Chega o fugitivo: a cidade foi ferida','A boca de Ezequiel se abre','Ouvem, mas não praticam'], ref:'Ez 33', done:'Deus renovou o chamado de Ezequiel como atalaia e repetiu o apelo: convertei-vos e vivei. Chegou a notícia da queda, e a boca do profeta se abriu. Mas muitos o ouviam como quem ouve uma música bonita, sem praticar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Convertei-vos, convertei-vos dos vossos maus caminhos; pois por que razão morrereis?', ref:'Ez 33:11'}
  ]}
 ],
 notes:{
  atalaia3:{tipo:'teo', t:'Por que morrereis?', p:['Ezequiel 33 marca a virada do livro. Deus repete o chamado do atalaia (Ez 33:1-9; 3:16-21): avisar fielmente, porque o sangue de quem não foi avisado seria cobrado dele.','O povo desanimado dizia: as nossas transgressões estão sobre nós; como viveremos? (Ez 33:10). Deus responde com juramento: vivo eu, não tenho prazer na morte do ímpio; convertam-se e vivam (Ez 33:11).'], src:'Ez 3:16-21; 18:23,32; 33:1-20; 2Pe 3:9.'},
  noticia:{tipo:'hist', t:'A boca aberta', p:['Na tarde anterior, a mão de Deus veio sobre Ezequiel. De manhã chegou um fugitivo de Jerusalém com a notícia: a cidade caiu (Ez 33:21-22). Era o cumprimento de tudo o que ele tinha anunciado.','Desde o chamado, Ezequiel falava só quando Deus mandava (Ez 3:26-27; 24:27). Agora a sua boca se abriu de vez. Os capítulos seguintes, 34–48, são quase todos de esperança e restauração.'], src:'Ez 3:26-27; 24:25-27; 33:21-22; Jr 52:12-14.'},
  cancao:{tipo:'teo', t:'Ouvem, mas não praticam', p:['O povo comentava Ezequiel nas portas e dizia: venham ouvir o que o Senhor falou (Ez 33:30). Ia ouvi-lo como quem vai a um show: gostava da voz, mas não obedecia (Ez 33:31-32).','A boca falava de amor, mas o coração ia atrás do lucro (Ez 33:31). Tiago diz: sede praticantes da palavra e não somente ouvintes (Tg 1:22). Jesus terminou o Sermão do Monte com a casa na rocha e na areia (Mt 7:24-27).'], src:'Ez 33:30-33; Mt 7:24-27; Tg 1:22-25.'}
 },
 endTitle:'A notícia chegou', endText:'Deus disse a Ezequiel: eu coloquei você como sentinela da casa de Israel; avise-os da minha parte. O povo dizia: os nossos pecados nos esmagam; como poderemos viver? E Deus respondeu: juro pela minha vida que não tenho prazer na morte do ímpio, mas em que ele mude de caminho e viva. Convertam-se, convertam-se dos seus maus caminhos! Por que vocês haveriam de morrer? No décimo segundo ano do exílio, um homem que tinha escapado de Jerusalém chegou e disse: a cidade caiu. Então a boca de Ezequiel se abriu, e ele não ficou mais mudo. Deus disse ainda: para eles você é como um cantor de canções de amor, com voz bonita; eles ouvem as suas palavras, mas não as praticam. Quando tudo acontecer, saberão que houve um profeta entre eles.',
 events:[['Te pus por atalaia','Ez 33:7'],['Como viveremos?','Ez 33:10'],['Não tenho prazer na morte','Ez 33:11'],['A cidade foi ferida','Ez 33:21'],['A boca se abriu','Ez 33:22'],['Como uma canção de amores','Ez 33:32']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Sede cumpridores da palavra e não somente ouvintes.','Tg 1:22'],['Todo aquele que ouve estas minhas palavras e as pratica será comparado a um homem prudente.','Mt 7:24'],['Arrependei-vos, pois, e convertei-vos.','At 3:19']]},
 promessa:{t:'Deus tem prazer em que o ímpio se converta e viva', ref:'Ez 33:11'},
 versiculo:{v:'Convertei-vos, convertei-vos dos vossos maus caminhos; pois por que razão morrereis?', ref:'Ez 33:11'},
 conversa:['O que Deus jura em Ez 33:11?','Que notícia o fugitivo trouxe? (Ez 33:21)','Como o povo ouvia Ezequiel? (Ez 33:32)'],
 read:'Leiam Ezequiel 33:30-33 e Tiago 1:22-25. Perguntem: eu ouço a Palavra como uma música bonita ou como algo a praticar?',
 estudo:{
  leitura:'Ezequiel 3:16-21; 33; Mateus 7:24-27; Atos 3:19; Tiago 1:22-25; 2 Pedro 3:9',
  interpretar:[
   {q:'Como Deus responde ao povo que diz "como viveremos?"',
    ops:['Jura que não quer a morte do ímpio e chama à conversão','Diz que não há mais nada a fazer e que todos morrerão no exílio','Manda que esperem calados até que uma nova geração cresça'],
    com:'Vivo eu... não tenho prazer na morte do ímpio... Convertei-vos (Ez 33:11).', refs:'Ez 33:10-11'},
   {q:'O que muda no livro a partir da notícia da queda?',
    com:'A boca de Ezequiel se abre, e a mensagem passa a ser principalmente de esperança e restauração (Ez 33:21-22; 34–48).', refs:'Ez 33:21-22'},
   {q:'Qual era o problema dos ouvintes de Ezequiel?',
    ops:['Gostavam de ouvir, mas não praticavam','Não entendiam a língua em que ele falava','Dormiam enquanto ele falava ao povo'],
    com:'Ouvem as tuas palavras, mas não as põem por obra (Ez 33:32).', refs:'Ez 33:30-33'}
  ],
  comparar:{t:'ouvir e praticar', passagens:[
    {ref:'Ez 33:32', t:'Ouvem as tuas palavras, mas não as põem por obra.'},
    {ref:'Mt 7:26', t:'Todo aquele que ouve estas minhas palavras e as não cumpre será comparado a um homem insensato.'},
    {ref:'Tg 1:22', t:'Sede cumpridores da palavra e não somente ouvintes.'}],
   q:'O que essas passagens mostram?',
   com:'Ouvir a Palavra sem praticá-la é construir sobre a areia.'},
  cristo:'Ezequiel suplicou: por que morrereis? Jesus chorou sobre Jerusalém com o mesmo coração (Lc 19:41-42). E, como o povo que ouvia Ezequiel como uma canção, muitos ouviram Jesus com admiração sem obedecer. Ele terminou o Sermão do Monte chamando a construir sobre a rocha: ouvir e praticar as suas palavras (Mt 7:24-27).',
  aplicar:['Escolha uma coisa que você ouviu na igreja e pratique esta semana.','Responda hoje ao apelo de Deus: converta-se de um caminho errado.']
 }});

/* ===================== Ez 34 ===================== */
CAPS.push({...EXILIO, id:'ez-12', title:'Ezequiel 34: os pastores e o Bom Pastor', ref:'Ez 34',
 scenes:[
  {place:'Ai dos pastores de Israel', ref:'Ez 34:1-10', bg:'campina', cue:'luto', flags:{gente:[{id:'pastormau',nm:'Pastor mau',r:'laD',x:200}]},
   hot:[{n:'pastoresmaus',x:300,y:240,label:'Apascentam a si mesmos'}], beats:[
    {nar:'Ai dos pastores de Israel, que se apascentam a si mesmos! Não apascentarão os pastores as ovelhas? A fraca não fortalecestes, e a doente não curastes, e a quebrada não ligastes, e a desgarrada não tornastes a trazer, e a perdida não buscastes.', ref:'Ez 34:2,4'},
    {game:'lacuna', w:'ovelhas', ops:['cabras','pedras']},
    {game:'texto', q:'Qual era o pecado dos pastores?', ops:['Cuidavam de si mesmos e não das ovelhas','Cuidavam demais das ovelhas','Não tinham ovelhas'], ref:'Ez 34:2-4', tip:'Comiam a gordura e vestiam a lã.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Eu mesmo buscarei as minhas ovelhas', ref:'Ez 34:11-16', bg:'campina', cue:'alianca', flags:{gloria:true, gente:EXIL.slice(0,3)},
   hot:[{n:'eumesmo',x:300,y:240,label:'A perdida buscarei'}], beats:[
    {who:'Ezequiel', t:'Porque assim diz o Senhor Jeová: Eis que eu, eu mesmo, procurarei pelas minhas ovelhas e as buscarei. A perdida buscarei, e a desgarrada tornarei a trazer, e a quebrada ligarei, e a enferma fortalecerei.', ref:'Ez 34:11,16'},
    {game:'lacuna', w:'perdida', ops:['gorda','rica']},
    {nar:'Eu mesmo apascentarei as minhas ovelhas e eu as farei repousar, diz o Senhor Jeová.', ref:'Ez 34:15'},
    {game:'texto', q:'O que Deus promete fazer pelas ovelhas?', ops:['Buscar a perdida, trazer a desgarrada e curar a doente','Vendê-las','Deixá-las sozinhas'], ref:'Ez 34:16', tip:'Eu mesmo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um só pastor, o meu servo Davi', ref:'Ez 34:23-31', bg:'campina', cue:'sonho', flags:{gloria:true, gente:[{id:'pastorbom',nm:'O Pastor',r:'laA',x:200}]},
   hot:[{n:'davi2',x:300,y:240,label:'Chuvas de bênção'}], beats:[
    {nar:'E suscitarei sobre elas um só pastor, e ele as apascentará: o meu servo Davi. Ele as apascentará, e ele lhes servirá de pastor. E farei descer a chuva a seu tempo; chuvas de bênção serão.', ref:'Ez 34:23,26'},
    {game:'lacuna', w:'pastor', ops:['juiz','soldado']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Ai dos pastores que se apascentam a si mesmos','A fraca não fortalecestes','Eu mesmo buscarei as minhas ovelhas','A perdida buscarei','Suscitarei um só pastor, o meu servo Davi','Chuvas de bênção'], ref:'Ez 34', done:'Os líderes de Israel exploraram o rebanho. Por isso Deus mesmo viria pastorear as ovelhas e levantaria um só Pastor da casa de Davi. Jesus disse: eu sou o bom Pastor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'A perdida buscarei, e a desgarrada tornarei a trazer, e a quebrada ligarei', ref:'Ez 34:16'}
  ]}
 ],
 notes:{
  pastoresmaus:{tipo:'teo', t:'Apascentam a si mesmos', p:['No antigo Oriente, reis e líderes eram chamados de pastores. Os pastores de Israel comiam a gordura, vestiam-se com a lã e matavam as ovelhas gordas, mas não cuidavam das fracas, doentes, feridas e perdidas (Ez 34:2-4).','Por isso as ovelhas se espalharam e viraram comida das feras (Ez 34:5-6). Deus diz: eu sou contra os pastores e tirarei deles o rebanho (Ez 34:10).'], src:'Jr 23:1-4; Ez 34:1-10; Zc 11:4-17; At 20:28-29.'},
  eumesmo:{tipo:'teo', t:'A perdida buscarei', p:['"Eu, eu mesmo" (Ez 34:11): onde os líderes falharam, o próprio Deus assume o rebanho. Ele vai buscar, reunir de todos os lugares, levar a bons pastos, fazer deitar e descansar (Ez 34:11-15).','O versículo 16 é o oposto do 4: o que os pastores não fizeram, Deus faz. Jesus contou a parábola da ovelha perdida (Lc 15:4-7) e disse: o Filho do Homem veio buscar e salvar o que se havia perdido (Lc 19:10).'], src:'Sl 23; Ez 34:11-22; Lc 15:3-7; 19:10.'},
  davi2:{tipo:'teo', t:'Chuvas de bênção', p:['Deus promete levantar um só pastor, "o meu servo Davi" (Ez 34:23-24). Davi já tinha morrido havia 400 anos; é o Messias da família de Davi.','Com ele viria uma aliança de paz: segurança, terra fértil e "chuvas de bênção" (Ez 34:25-26). Jesus disse: eu sou o bom Pastor; o bom Pastor dá a vida pelas ovelhas; e haverá um rebanho e um Pastor (Jo 10:11,16).'], src:'Ez 34:23-31; 37:24; Jo 10:11-16; Hb 13:20; 1Pe 5:4.'}
 },
 endTitle:'O Bom Pastor', endText:'Deus disse: ai dos pastores de Israel, que cuidam só de si mesmos! Vocês comem a gordura, vestem-se com a lã e matam as ovelhas gordas, mas não cuidam do rebanho. Não fortaleceram a fraca, não curaram a doente, não enfaixaram a ferida, não trouxeram de volta a desviada, nem procuraram a perdida. Por isso as minhas ovelhas se espalharam. Eu sou contra esses pastores. Eu mesmo vou procurar as minhas ovelhas e cuidar delas. Vou buscar a perdida, trazer de volta a desviada, enfaixar a ferida e fortalecer a doente. Vou levantar sobre elas um só pastor, o meu servo Davi; ele as pastoreará. Farei com elas uma aliança de paz, e mandarei chuva no tempo certo: chuvas de bênção.',
 events:[['Ai dos pastores','Ez 34:2'],['A fraca não fortalecestes','Ez 34:4'],['As ovelhas espalhadas','Ez 34:5'],['Eu mesmo buscarei','Ez 34:11'],['A perdida buscarei','Ez 34:16'],['Um só pastor, Davi','Ez 34:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu sou o bom Pastor; o bom Pastor dá a sua vida pelas ovelhas.','Jo 10:11'],['O Filho do Homem veio buscar e salvar o que se havia perdido.','Lc 19:10'],['Haverá um rebanho e um Pastor.','Jo 10:16']]},
 promessa:{t:'Deus mesmo busca a ovelha perdida', ref:'Ez 34:16'},
 versiculo:{v:'A perdida buscarei, e a desgarrada tornarei a trazer, e a quebrada ligarei', ref:'Ez 34:16'},
 conversa:['O que os maus pastores faziam? (Ez 34:2-4)','O que Deus mesmo faria? (Ez 34:16)','Quem seria o único pastor? (Ez 34:23)'],
 read:'Leiam Ezequiel 34:11-16 e João 10:11-16. Perguntem: em que área da vida eu sou uma ovelha que precisa ser buscada ou curada?',
 estudo:{
  leitura:'Salmo 23; Jeremias 23:1-6; Ezequiel 34; Lucas 15:1-7; João 10:1-18; 1 Pedro 5:1-4',
  interpretar:[
   {q:'Quem eram os "pastores de Israel"?',
    ops:['Os reis e líderes do povo','Os pastores de ovelhas das montanhas','Os babilônios'],
    com:'Ai dos pastores de Israel, que se apascentam a si mesmos! (Ez 34:2).', refs:'Ez 34:1-10'},
   {q:'Como o versículo 16 responde ao versículo 4?',
    com:'Tudo o que os pastores deixaram de fazer, Deus mesmo faz: buscar, trazer, curar e fortalecer (Ez 34:4,16).', refs:'Ez 34:4,16'},
   {q:'Quem é o "servo Davi" de Ez 34:23?',
    ops:['O Messias da família de Davi, Jesus','O próprio rei Davi que voltaria a viver','Um sacerdote'],
    com:'Suscitarei sobre elas um só pastor... o meu servo Davi (Ez 34:23).', refs:'Ez 34:23-24; Jo 10:11'}
  ],
  comparar:{t:'o Pastor', passagens:[
    {ref:'Sl 23:1', t:'O Senhor é o meu pastor; nada me faltará.'},
    {ref:'Ez 34:11', t:'Eu, eu mesmo, procurarei pelas minhas ovelhas.'},
    {ref:'Jo 10:11', t:'Eu sou o bom Pastor.'}],
   q:'O que essas passagens mostram?',
   com:'O Senhor que é pastor no Salmo 23 e em Ezequiel 34 veio pessoalmente em Jesus.'},
  cristo:'Deus prometeu: eu mesmo buscarei as minhas ovelhas, e levantarei um só pastor, o meu servo Davi. Jesus cumpriu as duas coisas: ele é Deus que veio buscar o perdido (Lc 19:10) e é o Filho de Davi. Ele disse: eu sou o bom Pastor; dou a minha vida pelas ovelhas (Jo 10:11).',
  aplicar:['Agradeça a Jesus por ter buscado você quando estava perdido.','Se você lidera alguém, pergunte-se: estou cuidando das ovelhas ou de mim mesmo?']
 }});

/* ===================== Ez 35–36 ===================== */
CAPS.push({...EXILIO, id:'ez-13', title:'Ezequiel 35–36: um coração novo e um espírito novo', ref:'Ez 35–36',
 scenes:[
  {place:'Os montes de Israel', ref:'Ez 35 – 36:15', bg:'campina', cue:'alianca', flags:{gente:[{...EZE, x:200}]},
   hot:[{n:'montes',x:300,y:240,label:'Edom e os montes'}], beats:[
    {nar:'Mas vós, ó montes de Israel, vós produzireis os vossos ramos e dareis o vosso fruto para o meu povo de Israel, porque estão prestes a vir.', ref:'Ez 36:8'},
    {game:'lacuna', w:'montes', ops:['mares','desertos']},
    {game:'texto', q:'O que Deus promete aos montes de Israel?', ops:['Que voltariam a dar fruto para o povo que estava chegando','Que seriam desertos para sempre','Que seriam de Edom'], ref:'Ez 36:8', tip:'O povo ia voltar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Por amor do meu santo nome', ref:'Ez 36:16-23', bg:'ceu', cue:'luto', flags:{gloria:true, gente:EXIL.slice(0,2)},
   hot:[{n:'nome2',x:300,y:240,label:'Profanado entre as nações'}], beats:[
    {nar:'Não é por amor de vós que eu faço isto, ó casa de Israel, mas pelo meu santo nome, que profanastes entre as nações para onde fostes. E eu santificarei o meu grande nome.', ref:'Ez 36:22-23'},
    {game:'lacuna', w:'santo', ops:['pequeno','antigo']},
    {game:'texto', q:'Por que Deus restauraria Israel?', ops:['Por amor do seu santo nome','Porque Israel mereceu','Por medo das nações'], ref:'Ez 36:22', tip:'Graça, não mérito.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Água pura e coração novo', ref:'Ez 36:24-38', bg:'jordao', cue:'sonho', flags:{gloria:true, gente:EXIL},
   hot:[{n:'coracao4',x:300,y:240,label:'O meu Espírito dentro de vós'}], beats:[
    {nar:'Então, espalharei água pura sobre vós, e ficareis purificados. E vos darei um coração novo e porei dentro de vós um espírito novo; e tirarei o coração de pedra da vossa carne e vos darei um coração de carne.', ref:'Ez 36:25-26'},
    {game:'lacuna', w:'pedra', ops:['ouro','vidro']},
    {nar:'E porei dentro de vós o meu espírito e farei que andeis nos meus estatutos.', ref:'Ez 36:27'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Ó montes de Israel, dareis o vosso fruto','O meu povo está prestes a vir','Não por amor de vós, mas do meu nome','Espalharei água pura sobre vós','Vos darei um coração novo','Porei dentro de vós o meu Espírito'], ref:'Ez 35–36', done:'Deus prometeu trazer o povo de volta à terra, por amor do seu nome, e fazer algo mais profundo: lavá-los, dar um coração novo e pôr o seu próprio Espírito dentro deles.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Vos darei um coração novo e porei dentro de vós um espírito novo', ref:'Ez 36:26'}
  ]}
 ],
 notes:{
  montes:{tipo:'hist', t:'Edom e os montes', p:['Ezequiel 35 é contra o monte Seir (Edom), que tinha ódio antigo de Israel e quis tomar a terra depois da queda: estas duas nações serão minhas (Ez 35:5,10).','Ezequiel 36 fala aos montes de Israel, desolados e zombados: vocês voltarão a dar ramos e frutos para o meu povo, que está para chegar; serão lavrados e semeados, e as cidades reconstruídas (Ez 36:1-15).'], src:'Gn 27:41; Ob 1:10-14; Ez 35; 36:1-15.'},
  nome2:{tipo:'teo', t:'Profanado entre as nações', p:['O povo exilado fazia o nome de Deus ser desonrado: as nações diziam "este é o povo do Senhor, e saiu da terra dele" (Ez 36:20). Parecia que Deus não podia proteger o seu povo.','Por isso Deus diz: não é por vocês que eu vou agir, mas pelo meu santo nome; eu santificarei o meu grande nome diante das nações (Ez 36:22-23). A salvação é por graça, para a glória de Deus.'], src:'Is 48:9-11; Ez 20:9; 36:16-23; Ef 1:6; 2:8-9.'},
  coracao4:{tipo:'teo', t:'O meu Espírito dentro de vós', p:['Deus promete três coisas: lavar com água pura (perdão), dar um coração novo e um espírito novo (nova vida), e pôr o seu próprio Espírito dentro do povo para que viva nos seus caminhos (Ez 36:25-27).','É a mesma promessa da nova aliança de Jeremias 31:33. Jesus falou a Nicodemos de nascer da água e do Espírito (Jo 3:5), e Paulo diz que fomos lavados e renovados pelo Espírito Santo (Tt 3:5).'], src:'Jr 31:31-34; Ez 11:19-20; 36:24-38; Jo 3:3-8; 2Co 3:3; Tt 3:5-6.'}
 },
 endTitle:'Um coração novo', endText:'Deus falou contra Edom, que queria tomar a terra de Israel depois da queda. E falou aos montes de Israel, desolados e zombados: vocês voltarão a ter ramos e frutos para o meu povo, porque eles estão voltando. Mas Deus explicou: não é por causa de vocês que vou fazer isso, casa de Israel, mas por causa do meu santo nome, que vocês desonraram entre as nações. Eu vou mostrar a santidade do meu grande nome. Vou tirá-los das nações e trazê-los para a sua terra. Vou espalhar água pura sobre vocês, e vocês ficarão limpos. Vou dar a vocês um coração novo e colocar dentro de vocês um espírito novo; vou tirar o coração de pedra e dar um coração de carne. Porei o meu Espírito dentro de vocês e farei com que andem nos meus caminhos.',
 events:[['Contra o monte Seir','Ez 35:2'],['Ó montes de Israel','Ez 36:1'],['Dareis o vosso fruto','Ez 36:8'],['Pelo meu santo nome','Ez 36:22'],['Água pura','Ez 36:25'],['Um coração novo','Ez 36:26']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Aquele que não nascer da água e do Espírito não pode entrar no Reino de Deus.','Jo 3:5'],['Pela lavagem da regeneração e da renovação do Espírito Santo.','Tt 3:5'],['Se alguém está em Cristo, nova criatura é.','2Co 5:17']]},
 promessa:{t:'Deus dá um coração novo e põe o seu Espírito', ref:'Ez 36:26-27'},
 versiculo:{v:'Vos darei um coração novo e porei dentro de vós um espírito novo', ref:'Ez 36:26'},
 conversa:['O que os montes de Israel voltariam a fazer? (Ez 36:8)','Por amor de quê Deus agiria? (Ez 36:22)','O que Deus poria dentro do povo? (Ez 36:26-27)'],
 read:'Leiam Ezequiel 36:25-27 e João 3:3-8. Perguntem: eu já recebi o coração novo que Deus promete?',
 estudo:{
  leitura:'Jeremias 31:31-34; Ezequiel 35–36; João 3:1-8; 2 Coríntios 5:17; Tito 3:3-7',
  interpretar:[
   {q:'Por que Deus restauraria Israel, segundo Ez 36:22?',
    ops:['Por amor do seu santo nome','Porque Israel se arrependeu sozinho','Porque as nações pediram'],
    com:'Não é por amor de vós que eu faço isto... mas pelo meu santo nome (Ez 36:22).', refs:'Ez 36:20-23'},
   {q:'Quais são as três promessas de Ez 36:25-27?',
    com:'Lavar com água pura, dar um coração novo e um espírito novo, e pôr o próprio Espírito de Deus dentro do povo (Ez 36:25-27).', refs:'Ez 36:25-27'},
   {q:'Como Jesus usou essa promessa com Nicodemos?',
    ops:['Falou de nascer da água e do Espírito','Falou de subir ao templo sete vezes','Falou de guardar melhor o sábado'],
    com:'Aquele que não nascer da água e do Espírito não pode entrar no Reino de Deus (Jo 3:5).', refs:'Jo 3:3-8'}
  ],
  comparar:{t:'o coração novo', passagens:[
    {ref:'Jr 31:33', t:'Porei a minha lei no seu interior e a escreverei no seu coração.'},
    {ref:'Ez 36:26', t:'Vos darei um coração novo e porei dentro de vós um espírito novo.'},
    {ref:'2Co 5:17', t:'Se alguém está em Cristo, nova criatura é.'}],
   q:'O que essas passagens mostram?',
   com:'O coração novo prometido pelos profetas é dado em Cristo pelo Espírito.'},
  cristo:'Ezequiel prometeu água pura, coração novo e o Espírito de Deus dentro do povo. Jesus disse a Nicodemos que é preciso nascer da água e do Espírito (Jo 3:5), e depois de ressuscitar enviou o Espírito prometido (At 2:33). Em Cristo, Deus nos lava e nos faz nova criatura (2Co 5:17; Tt 3:5).',
  aplicar:['Peça a Deus que continue a trocar o que ainda é "pedra" no seu coração.','Agradeça pelo Espírito Santo que habita em quem crê.']
 }});

/* ===================== Ez 37 ===================== */
CAPS.push({...EXILIO, id:'ez-14', title:'Ezequiel 37: o vale de ossos secos', ref:'Ez 37',
 scenes:[
  {place:'O vale cheio de ossos', ref:'Ez 37:1-6', bg:'deserto', cue:'luto', flags:{gente:[{...EZE, x:200}]},
   hot:[{n:'ossos',x:300,y:240,label:'Viverão estes ossos?'}], beats:[
    {nar:'Veio sobre mim a mão do Senhor, e o Senhor me levou em espírito, e me pôs no meio de um vale que estava cheio de ossos, e eis que estavam sequíssimos. E me disse: Filho do homem, poderão viver estes ossos?', ref:'Ez 37:1-3'},
    {who:'Ezequiel', t:'Senhor Jeová, tu o sabes.', ref:'Ez 37:3'},
    {game:'lacuna', w:'sabes', ops:['esqueces','duvidas']},
    {game:'texto', q:'Como estavam os ossos do vale?', ops:['Muito secos','Cobertos de carne','Enterrados'], ref:'Ez 37:2', tip:'Sem nenhuma esperança humana.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Profetiza ao espírito', ref:'Ez 37:7-14', bg:'redemoinho', cue:'sonho', flags:{gloria:true, gente:EXIL},
   hot:[{n:'sopro',x:300,y:240,label:'Um exército grande'}], beats:[
    {nar:'E profetizei como se me deu ordem; e houve um ruído, e os ossos se ajuntaram, cada osso ao seu osso. E o espírito entrou neles, e viveram, e se puseram em pé, um exército grande em extremo.', ref:'Ez 37:7,10'},
    {game:'lacuna', w:'espírito', ops:['vento','fogo']},
    {who:'Ezequiel', t:'E porei em vós o meu Espírito, e vivereis, e vos porei na vossa terra, e sabereis que eu, o Senhor, disse isso e o fiz.', ref:'Ez 37:14'},
    {game:'texto', q:'O que fez os ossos viverem?', ops:['O espírito de Deus entrou neles','O esforço deles','A chuva'], ref:'Ez 37:10', tip:'Como em Gênesis 2:7.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Duas varas numa só', ref:'Ez 37:15-28', bg:'tendas', cue:'alianca', flags:{gente:[{...EZE, x:200}]},
   hot:[{n:'varas',x:300,y:240,label:'Um só povo, um só rei'}], beats:[
    {nar:'Toma uma vara e escreve nela: Por Judá. Toma outra vara e escreve nela: Por José. E ajunta-as uma à outra, para que se unam e se tornem uma só na tua mão.', ref:'Ez 37:16-17'},
    {game:'lacuna', w:'vara', ops:['pedra','lâmpada']},
    {nar:'E o meu servo Davi será rei sobre eles, e todos eles terão um pastor só. E o meu tabernáculo estará com eles, e eu serei o seu Deus, e eles serão o meu povo.', ref:'Ez 37:24,27'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Um vale cheio de ossos secos','Poderão viver estes ossos?','Senhor, tu o sabes','Os ossos se ajuntaram','O espírito entrou neles, e viveram','Duas varas numa só'], ref:'Ez 37', done:'Os exilados se sentiam ossos secos, sem esperança. Deus mostrou que a sua palavra e o seu Espírito dão vida aos mortos, e prometeu um só povo, sob um só rei, com Deus habitando no meio deles.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E porei em vós o meu Espírito, e vivereis', ref:'Ez 37:14'}
  ]}
 ],
 notes:{
  ossos:{tipo:'teo', t:'Viverão estes ossos?', p:['Ezequiel foi levado em visão a um vale cheio de ossos espalhados e muito secos, restos de um exército morto havia muito tempo (Ez 37:1-2). Para um sacerdote, tocar em mortos tornava impuro; o vale era o lugar da morte completa.','Deus perguntou: viverão estes ossos? Ezequiel respondeu com sabedoria: Senhor, tu o sabes (Ez 37:3). Humanamente era impossível; só Deus podia responder.'], src:'Nm 19:11-16; Ez 37:1-3; Rm 4:17.'},
  sopro:{tipo:'teo', t:'Um exército grande', p:['Ezequiel profetizou, e os ossos se juntaram, vieram nervos, carne e pele, mas não havia fôlego. Então ele profetizou ao vento, e o espírito entrou neles, e se levantaram como um enorme exército (Ez 37:7-10). Em hebraico, "ruah" significa vento, fôlego e espírito.','Deus explicou: os ossos são o povo de Israel, que diz "os nossos ossos secaram, a esperança morreu" (Ez 37:11). Ele abriria as sepulturas, poria o seu Espírito neles e os traria de volta à terra (Ez 37:12-14). É como na criação do homem, quando Deus soprou o fôlego de vida (Gn 2:7).'], src:'Gn 2:7; Ez 37:7-14; Jo 3:8; 20:22; Rm 8:11.'},
  varas:{tipo:'teo', t:'Um só povo, um só rei', p:['Ezequiel pegou duas varas, uma para Judá e outra para José (o reino do norte), e as juntou na mão, como se fossem uma só (Ez 37:15-17). O reino dividido desde Roboão seria unido (Ez 37:22).','Haveria um só rei, "o meu servo Davi", um só pastor, uma aliança de paz eterna e o tabernáculo de Deus no meio deles (Ez 37:24-28). João diz que o Verbo se fez carne e "tabernaculou" entre nós (Jo 1:14), e no fim: eis o tabernáculo de Deus com os homens (Ap 21:3).'], src:'1Rs 12:16-20; Ez 37:15-28; Jo 1:14; 10:16; Ef 2:14-16; Ap 21:3.'}
 },
 endTitle:'Ossos que vivem', endText:'A mão do Senhor veio sobre Ezequiel, e o Espírito o levou a um vale cheio de ossos, todos muito secos. Deus perguntou: filho do homem, estes ossos poderão viver? Ezequiel respondeu: Senhor Deus, só tu sabes. Deus disse: profetize a estes ossos: ossos secos, ouçam a palavra do Senhor. Ezequiel profetizou, e houve um barulho: os ossos se juntaram, cada um ao seu lugar; vieram nervos, carne e pele, mas não tinham fôlego. Então Deus disse: profetize ao espírito. Ezequiel profetizou, e o espírito entrou neles; eles viveram e ficaram de pé, um exército enorme. Deus explicou: estes ossos são o povo de Israel, que diz que a sua esperança morreu. Mas eu porei em vocês o meu Espírito, e vocês viverão. E Deus mandou juntar duas varas numa só: haverá um só povo, um só rei, e eu habitarei no meio deles.',
 events:[['O vale de ossos secos','Ez 37:1'],['Poderão viver estes ossos?','Ez 37:3'],['Os ossos se ajuntaram','Ez 37:7'],['O espírito entrou neles','Ez 37:10'],['Porei em vós o meu Espírito','Ez 37:14'],['Duas varas numa só','Ez 37:17']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Aquele que dos mortos ressuscitou a Cristo também vivificará o vosso corpo mortal, pelo seu Espírito.','Rm 8:11'],['Assoprou sobre eles e disse-lhes: Recebei o Espírito Santo.','Jo 20:22'],['Eis aqui o tabernáculo de Deus com os homens.','Ap 21:3']]},
 promessa:{t:'O Espírito de Deus dá vida aos mortos', ref:'Ez 37:14'},
 versiculo:{v:'E porei em vós o meu Espírito, e vivereis', ref:'Ez 37:14'},
 conversa:['O que Ezequiel viu no vale? (Ez 37:1-2)','O que fez os ossos viverem? (Ez 37:10)','O que as duas varas representavam? (Ez 37:16-22)'],
 read:'Leiam Ezequiel 37:1-14 e Romanos 8:11. Perguntem: que "ossos secos" na minha vida precisam do sopro de Deus?',
 estudo:{
  leitura:'Gênesis 2:7; Ezequiel 37; João 20:19-23; Romanos 8:9-11; Efésios 2:1-6; Apocalipse 21:3',
  interpretar:[
   {q:'O que os ossos secos representavam?',
    ops:['O povo de Israel no exílio, sem esperança','Os soldados babilônios mortos na batalha contra Judá','Os reis de Judá enterrados no vale de Hinom'],
    com:'Estes ossos são toda a casa de Israel. Eis que dizem: Os nossos ossos se secaram, e pereceu a nossa esperança (Ez 37:11).', refs:'Ez 37:11-14'},
   {q:'Quais foram as duas etapas da ressurreição dos ossos?',
    com:'Primeiro a palavra juntou os ossos e deu corpo; depois o Espírito soprou e deu vida (Ez 37:7-10).', refs:'Ez 37:7-10'},
   {q:'O que significam as duas varas unidas?',
    ops:['Que Judá e Israel seriam um só povo sob um só rei','Que Judá venceria Israel e tomaria todas as suas terras','Que haveria sempre dois reinos, com dois reis e dois templos'],
    com:'E farei deles uma só nação... e um mesmo rei será rei de todos eles (Ez 37:22).', refs:'Ez 37:15-24'}
  ],
  comparar:{t:'o sopro de vida', passagens:[
    {ref:'Gn 2:7', t:'Soprou em seus narizes o fôlego da vida.'},
    {ref:'Ez 37:10', t:'O espírito entrou neles, e viveram.'},
    {ref:'Jo 20:22', t:'Assoprou sobre eles e disse-lhes: Recebei o Espírito Santo.'}],
   q:'O que essas passagens mostram?',
   com:'O mesmo Deus que soprou vida na criação sopra o Espírito na nova criação, por meio de Jesus.'},
  cristo:'No vale de ossos secos, a palavra e o Espírito de Deus deram vida aos mortos. Jesus ressuscitou dos mortos, e depois soprou sobre os discípulos: recebei o Espírito Santo (Jo 20:22). O mesmo Espírito que o ressuscitou dará vida aos nossos corpos mortais (Rm 8:11). E ele é o único Rei e Pastor que une o povo de Deus num só rebanho (Jo 10:16).',
  aplicar:['Ore por alguém que parece "osso seco" espiritualmente, crendo que Deus pode dar vida.','Leia Romanos 8:11 e agradeça pela esperança da ressurreição.']
 }});

})();
