/* 1 Samuel capítulo por capítulo, lote 2: 1Sm 9 – 16. */
window.CAPS = window.CAPS || [];
(function(){
const SAMV = {id:'samuel', nm:'Samuel', k:'old', r:'laA'}, SAUL = {id:'saul', nm:'Saul', s:1.12, r:'laB'};
const JON = {id:'jonatas', nm:'Jônatas', r:'laC'}, DAVI = {id:'davi', nm:'Davi', s:.85, b:false, r:'laE'}, JESSE = {id:'jesse', nm:'Jessé', k:'old', r:'laD'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:120},{id:'povo',nm:'Israelita',r:'laA',x:200},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:270}];
const ERA = {era:'reino', eraName:'O reino: Samuel, Saul e Davi'};

/* ===================== 1Sm 9–10 ===================== */
CAPS.push({...ERA, id:'sm-07', title:'1 Samuel 9–10: Saul ungido rei', ref:'1Sm 9–10',
 scenes:[
  {place:'As jumentas perdidas', ref:'1Sm 9:1-21', bg:'estrada', cue:'sonho', flags:{gente:[{...SAUL, x:160},{id:'moco',nm:'O moço',r:'laA',x:240}]},
   hot:[{n:'jumentas',x:300,y:240,label:'Mais alto do que todo o povo'}], beats:[
    {nar:'Havia um homem de Benjamim, chamado Quis, que tinha um filho, Saul, moço e tão belo que entre os filhos de Israel não havia outro mais belo; desde os ombros para cima, sobressaía a todo o povo. Perderam-se as jumentas de Quis, e Saul saiu a buscá-las.', ref:'1Sm 9:1-3'},
    {game:'lacuna', w:'jumentas', ops:['ovelhas','camelos']},
    {who:'O Senhor', t:'Amanhã, a estas horas, te enviarei um homem da terra de Benjamim, o qual ungirás por chefe sobre o meu povo de Israel, e ele livrará o meu povo da mão dos filisteus.', ref:'1Sm 9:16'},
    {who:'Saul', t:'Porventura, não sou eu filho de Benjamim, da menor das tribos de Israel? E a minha família, a mais pequena de todas as famílias da tribo de Benjamim?', ref:'1Sm 9:21'},
    {game:'texto', q:'Como Saul chegou até Samuel?', ops:['Procurando as jumentas perdidas do pai','Pedindo para ser rei','Fugindo dos filisteus'], ref:'1Sm 9:3-6', tip:'Deus usou um problema comum.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O vaso de azeite', ref:'1Sm 10:1-16', bg:'estrada', cue:'alianca', flags:{gente:[{...SAMV, x:150},{...SAUL, x:230}]},
   hot:[{n:'outro',x:300,y:240,label:'Outro coração'}], beats:[
    {nar:'Então, tomou Samuel um vaso de azeite, e lho derramou sobre a cabeça, e o beijou, e disse: porventura, te não tem ungido o Senhor por capitão sobre a sua herdade?', ref:'1Sm 10:1'},
    {who:'Samuel', t:'O Espírito do Senhor se apoderará de ti, e profetizarás com eles e te mudarás em outro homem.', ref:'1Sm 10:6'},
    {game:'lacuna', w:'Espírito', ops:['povo','exército']},
    {nar:'Sucedeu, pois, que, virando ele as costas para partir de Samuel, Deus lhe mudou o coração em outro.', ref:'1Sm 10:9'},
    {game:'texto', q:'O que Deus deu a Saul depois da unção?', ops:['Outro coração e o seu Espírito','Uma coroa de ouro','Um exército'], ref:'1Sm 10:6,9', tip:'Deus equipou quem chamou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Escondido entre a bagagem', ref:'1Sm 10:17-27', bg:'mispe', cue:'abraao', flags:{gente:[{...SAMV, x:120},{...SAUL, x:200},...POVO.slice(0,1).map(h => ({...h, x:280}))]},
   hot:[{n:'bagagem',x:300,y:240,label:'Viva o rei!'}], beats:[
    {nar:'Samuel convocou o povo em Mispa e lançou sortes; foi tomado Saul, filho de Quis. Buscaram-no, porém não se achou. Perguntaram ao Senhor, e o Senhor disse: eis que se escondeu entre a bagagem.', ref:'1Sm 10:17-22'},
    {game:'lacuna', w:'bagagem', ops:['tenda','caverna']},
    {who:'O povo', t:'Viva o rei!', ref:'1Sm 10:24'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['As jumentas de Quis se perdem','Saul procura o vidente','Samuel unge Saul em segredo','Deus lhe muda o coração','Sorteio em Mispa','Saul escondido entre a bagagem'], ref:'1Sm 9–10', done:'Deus escolheu, ungiu e equipou Saul. Começou bem, humilde e escondido.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Deus lhe mudou o coração em outro', ref:'1Sm 10:9'}
  ]}
 ],
 notes:{
  jumentas:{tipo:'hist', t:'Mais alto do que todo o povo', p:['Saul era de Gibeá, em Benjamim, a tribo que quase desapareceu em Juízes 20. Alto e bonito, tinha a aparência de rei que o povo queria (1Sm 9:2; 8:20).','Deus usou as jumentas perdidas para levá-lo a Samuel (1Sm 9:3-20). Ao saber, Saul se diminuiu: sou da menor tribo, da menor família (1Sm 9:21). No começo, havia humildade.'], src:'Jz 20–21; 1Sm 9:1-21; Pv 16:9.'},
  outro:{tipo:'teo', t:'Outro coração', p:['Samuel ungiu Saul com azeite, sinal de separação para Deus (1Sm 10:1; Êx 30:30). Henry nota que a unção foi mantida em segredo. Três sinais confirmaram a palavra, e o Espírito veio sobre Saul em Gibeá (1Sm 10:2-10).','Henry observa que Saul percebeu que Deus lhe dera outro coração. Não era necessariamente a conversão, mas o preparo para governar: coragem, sabedoria e zelo. Deus equipa quem ele chama; a pergunta é se a pessoa vai obedecer.'], src:'Êx 30:30; 1Sm 10:1-16; 2Co 3:5-6; Matthew Henry, Comentário sobre 1 Samuel 10.'},
  bagagem:{tipo:'hist', t:'Viva o rei!', p:['Em Mispa, o sorteio confirmou em público o que Deus já tinha mostrado em particular (1Sm 10:20-21; Pv 16:33). Saul se escondeu entre a bagagem (1Sm 10:22); Henry também registra que ele se escondeu.','O povo gritou "viva o rei", mas alguns filhos de Belial o desprezaram; ele se calou (1Sm 10:27). Samuel escreveu num livro o direito do reino e o pôs perante o Senhor (1Sm 10:25), seguindo a lei de Dt 17:18-20.'], src:'Dt 17:14-20; 1Sm 10:17-27; Pv 16:33; Matthew Henry, Comentário sobre 1 Samuel 10.'}
 },
 endTitle:'Outro coração', endText:'Saul, filho de Quis, de Benjamim, era alto e bonito. Procurando as jumentas perdidas do pai, foi até Samuel, a quem Deus já tinha avisado. Saul se achou pequeno demais, mas Samuel o ungiu com azeite. Deus lhe mudou o coração, e o Espírito veio sobre ele. Em Mispa, o sorteio caiu sobre Saul, que estava escondido entre a bagagem. O povo gritou: viva o rei!',
 events:[['As jumentas perdidas','1Sm 9:3'],['O Senhor avisa Samuel','1Sm 9:16'],['A menor das tribos','1Sm 9:21'],['O vaso de azeite','1Sm 10:1'],['Outro coração','1Sm 10:9'],['Viva o rei!','1Sm 10:24']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não que sejamos capazes, por nós, de pensar alguma coisa, como de nós mesmos; mas a nossa capacidade vem de Deus.','2Co 3:5'],['Pediram um rei, e Deus lhes deu Saul, filho de Quis, varão da tribo de Benjamim.','At 13:21'],['Deus resiste aos soberbos, dá, porém, graça aos humildes.','Tg 4:6']]},
 promessa:{t:'Deus prepara e equipa quem ele chama', ref:'1Sm 10:6-9'},
 versiculo:{v:'Deus lhe mudou o coração em outro', ref:'1Sm 10:9'},
 conversa:['O que Saul procurava? (1Sm 9:3)','O que Deus fez no coração de Saul? (1Sm 10:9)','Onde Saul se escondeu? (1Sm 10:22)'],
 read:'Leiam 1 Samuel 9:15-21 e 10:6-9. Perguntem: Deus já usou algo comum (uma "jumenta perdida") para me levar até ele?',
 estudo:{
  leitura:'Deuteronômio 17:14-20; 1 Samuel 9–10; Provérbios 16:9,33; Atos 13:21; 2 Coríntios 3:4-6',
  interpretar:[
   {q:'Como Deus guiou Saul até Samuel?',
    ops:['Pelas jumentas perdidas e pelo conselho do moço','Por uma estrela que apareceu sobre a cidade de Ramá','Pelo som de uma trombeta que soava ao longe'],
    com:'O coração do homem planeja o seu caminho, mas o Senhor lhe dirige os passos (Pv 16:9). Deus já tinha avisado Samuel no dia anterior (1Sm 9:15-16).', refs:'1Sm 9:3-17; Pv 16:9'},
   {q:'O que significa "Deus lhe mudou o coração em outro"?',
    com:'Deus o capacitou com coragem e o seu Espírito para a tarefa (1Sm 10:6,9). O começo de Saul foi de graça; a queda viria depois pela desobediência.', refs:'1Sm 10:6-10; 11:6'},
   {q:'O que mostra Saul escondido entre a bagagem?',
    ops:['Que no começo ele era humilde ou inseguro','Que ele tinha feito algo errado e temia ser achado','Que ele queria voltar logo para procurar as jumentas'],
    com:'O Senhor revelou onde ele estava (1Sm 10:22). O homem mais alto do povo se escondeu.', refs:'1Sm 9:21; 10:21-22; 15:17'}
  ],
  comparar:{t:'pequeno aos próprios olhos', passagens:[
    {ref:'1Sm 9:21', t:'Não sou eu filho de Benjamim, da menor das tribos de Israel?'},
    {ref:'Jz 6:15', t:'O meu milhar é o mais pobre em Manassés, e eu, o menor na casa de meu pai.'},
    {ref:'1Sm 15:17', t:'Porventura, sendo tu pequeno aos teus olhos, não foste feito cabeça das tribos de Israel?'}],
   q:'O que essas passagens mostram?',
   com:'Deus gosta de usar os pequenos; o perigo é deixar de ser pequeno aos próprios olhos.'},
  cristo:'Saul foi ungido com azeite, recebeu outro coração e o Espírito, mas não perseverou. Jesus, o Ungido (Cristo quer dizer Ungido), recebeu o Espírito sem medida (Jo 3:34) e foi fiel até o fim. E em Cristo Deus não só capacita, mas dá um coração novo de verdade (Ez 36:26; 2Co 5:17).',
  aplicar:['Peça a Deus capacidade para a tarefa que ele lhe deu, em vez de se esconder "na bagagem".','Lembre de uma "jumenta perdida" que Deus usou na sua vida e agradeça.']
 }});

/* ===================== 1Sm 11–12 ===================== */
CAPS.push({...ERA, id:'sm-08', title:'1 Samuel 11–12: Saul vence Amom; Samuel se despede', ref:'1Sm 11–12',
 scenes:[
  {place:'Jabes-Gileade', ref:'1Sm 11:1-15', bg:'campina', cue:'abraao', flags:{gente:[{...SAUL, x:160},...POVO.slice(0,2).map((h,i) => ({...h, x:240 + i*50}))]},
   hot:[{n:'jabes',x:300,y:240,label:'Hoje ninguém morrerá'}], beats:[
    {nar:'Naás, amonita, cercou Jabes-Gileade e quis vazar o olho direito de todos os seus homens. Saul vinha do campo atrás dos bois quando ouviu. Então, o Espírito de Deus se apoderou de Saul, e acendeu-se em grande maneira a sua ira.', ref:'1Sm 11:1-6'},
    {game:'lacuna', w:'bois', ops:['camelos','carros']},
    {who:'Saul', t:'Hoje, ninguém morrerá, porque, hoje, o Senhor fez um livramento em Israel.', ref:'1Sm 11:13'},
    {game:'texto', q:'A quem Saul deu o crédito pela vitória?', ops:['Ao Senhor','A si mesmo','Ao povo de Jabes'], ref:'1Sm 11:13', tip:'Um bom começo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'De quem tomei o boi?', ref:'1Sm 12:1-15', bg:'jordao', cue:'sonho', flags:{gente:[{...SAMV, x:160},...POVO.slice(0,2).map((h,i) => ({...h, x:240 + i*50}))]},
   hot:[{n:'integro',x:300,y:240,label:'Testemunhai contra mim'}], beats:[
    {who:'Samuel', t:'Eis-me aqui, testemunhai contra mim perante o Senhor e perante o seu ungido: de quem tomei o boi? ou de quem tomei o jumento? ou a quem defraudei?', ref:'1Sm 12:3'},
    {who:'O povo', t:'Em nada nos defraudaste, nem nos oprimiste, nem tomaste coisa alguma da mão de ninguém.', ref:'1Sm 12:4'},
    {game:'lacuna', w:'defraudaste', ops:['ajudaste','julgaste']},
    {game:'texto', q:'O que Samuel mostrou ao povo antes de se despedir?', ops:['Que tinha sido íntegro, sem tomar nada de ninguém','Que estava rico','Que o rei o pagaria'], ref:'1Sm 12:3-5', tip:'Compare com o "direito do rei": tomará.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Trovões na sega do trigo', ref:'1Sm 12:16-25', bg:'tabor', cue:'alianca', flags:{chuva:true, gente:[{...SAMV, x:160},...POVO.slice(0,2).map((h,i) => ({...h, x:240 + i*50}))]},
   hot:[{n:'orar',x:300,y:240,label:'Longe de mim deixar de orar'}], beats:[
    {nar:'Samuel clamou ao Senhor, e o Senhor deu trovões e chuva naquele dia, na sega do trigo; e todo o povo temeu em grande maneira ao Senhor e a Samuel.', ref:'1Sm 12:17-18'},
    {who:'Samuel', t:'Não temais; não vos desvieis de seguir ao Senhor, mas servi ao Senhor com todo o vosso coração. E, quanto a mim, longe de mim que eu peque contra o Senhor, deixando de orar por vós.', ref:'1Sm 12:20,23'},
    {game:'lacuna', w:'orar', ops:['julgar','lutar']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Naás cerca Jabes-Gileade','O Espírito vem sobre Saul','Vitória: hoje ninguém morrerá','O reino renovado em Gilgal','Samuel presta contas','Trovões na colheita do trigo'], ref:'1Sm 11–12', done:'Samuel entregou a liderança, mas não deixou de orar e ensinar o caminho bom e direito.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Longe de mim que eu peque contra o Senhor, deixando de orar por vós', ref:'1Sm 12:23'}
  ]}
 ],
 notes:{
  jabes:{tipo:'hist', t:'Hoje ninguém morrerá', p:['Jabes-Gileade, além do Jordão, tinha laços com Benjamim desde Juízes 21. Naás exigia vazar o olho direito dos homens, o que os impediria de lutar e seria uma humilhação para Israel (1Sm 11:2).','O Espírito de Deus veio sobre Saul, que reuniu o povo cortando uma junta de bois, e venceu (1Sm 11:6-11). Quando quiseram matar os que o desprezaram, ele disse: hoje ninguém morrerá, o Senhor fez o livramento (1Sm 11:12-13). Jabes nunca esqueceria (1Sm 31:11-13).'], src:'Jz 21:8-14; 1Sm 11; 31:11-13.'},
  integro:{tipo:'teo', t:'Testemunhai contra mim', p:['Em Gilgal, Samuel pediu que alguém o acusasse: de quem tomei o boi, o jumento, quem defraudei? (1Sm 12:3). O rei "tomaria" (1Sm 8:11-17); Samuel nunca tomou. Henry diz que Samuel não só limpou o próprio nome, mas deu um exemplo para Saul.','Depois recontou a história: Deus livrou sempre, e mesmo assim pediram rei (1Sm 12:6-12). A promessa ficou de pé: se temerdes ao Senhor, vós e o vosso rei, ireis bem (1Sm 12:14).'], src:'Nm 16:15; 1Sm 12:1-15; At 20:33-35; Matthew Henry, Comentário sobre 1 Samuel 12.'},
  orar:{tipo:'teo', t:'Longe de mim deixar de orar', p:['Trovões e chuva na colheita do trigo, entre maio e junho, quando quase nunca chove em Israel, foram um sinal claro (1Sm 12:17-18; Pv 26:1). O povo reconheceu o pecado de pedir rei (1Sm 12:19).','Samuel consolou: não temais; o Senhor não desamparará o seu povo, por causa do seu grande nome (1Sm 12:20-22). Henry diz que pecamos se deixamos de orar, sobretudo se deixamos de orar pela igreja.'], src:'1Sm 12:16-25; Pv 26:1; Cl 1:9; 1Ts 5:17; Matthew Henry, Comentário sobre 1 Samuel 12.'}
 },
 endTitle:'Deixar de orar seria pecado', endText:'Naás, amonita, cercou Jabes-Gileade e quis vazar o olho direito dos homens. O Espírito de Deus veio sobre Saul, que reuniu Israel e venceu. Saul poupou os que o desprezaram: hoje o Senhor fez o livramento. Em Gilgal, Samuel se despediu: perguntou se tinha tomado algo de alguém, e o povo disse que não. Deus mandou trovões na colheita do trigo como sinal, e Samuel prometeu: longe de mim deixar de orar por vós.',
 events:[['Naás cerca Jabes','1Sm 11:1'],['O Espírito sobre Saul','1Sm 11:6'],['Hoje ninguém morrerá','1Sm 11:13'],['De quem tomei o boi?','1Sm 12:3'],['Trovões na sega do trigo','1Sm 12:18'],['Longe de mim deixar de orar','1Sm 12:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['De ninguém cobicei a prata, nem o ouro, nem a veste.','At 20:33'],['Não cessamos de orar por vós.','Cl 1:9'],['Orai sem cessar.','1Ts 5:17']]},
 promessa:{t:'O Senhor não desampara o seu povo, por causa do seu grande nome', ref:'1Sm 12:22'},
 versiculo:{v:'Longe de mim que eu peque contra o Senhor, deixando de orar por vós', ref:'1Sm 12:23'},
 conversa:['Que cidade Saul livrou? (1Sm 11:1-11)','O que Samuel perguntou ao povo? (1Sm 12:3)','O que Samuel prometeu continuar fazendo? (1Sm 12:23)'],
 read:'Leiam 1 Samuel 12:19-25 e Colossenses 1:9. Perguntem: por quem eu tenho deixado de orar?',
 estudo:{
  leitura:'Juízes 21:8-14; 1 Samuel 11–12; Atos 20:17-35; Colossenses 1:9-12; 1 Tessalonicenses 5:17',
  interpretar:[
   {q:'O que a vitória em Jabes mostrou sobre Saul?',
    ops:['Que o Espírito o capacitava e que ele, no começo, dava glória a Deus','Que ele era um bom soldado e já não precisava da ajuda de Deus nem de Samuel','Que o povo preferia Samuel e queria tirar a coroa das mãos de Saul'],
    com:'O Espírito de Deus se apoderou de Saul (1Sm 11:6); hoje o Senhor fez um livramento (1Sm 11:13).', refs:'1Sm 11:6-13'},
   {q:'Por que Samuel pediu que testemunhassem contra ele?',
    com:'Para mostrar que a liderança de Deus por meio dele tinha sido íntegra, e para pôr um modelo diante do novo rei (1Sm 12:3-5).', refs:'1Sm 8:11-17; 12:1-5'},
   {q:'O que Samuel considerava pecado?',
    ops:['Deixar de orar pelo povo','Aceitar presentes do rei','Deixar de cobrar o dízimo'],
    com:'Longe de mim que eu peque contra o Senhor, deixando de orar por vós (1Sm 12:23).', refs:'1Sm 7:8; 12:19-23'}
  ],
  comparar:{t:'líderes íntegros', passagens:[
    {ref:'Nm 16:15', t:'Nem um só jumento tomei deles.'},
    {ref:'1Sm 12:3', t:'De quem tomei o boi? ou de quem tomei o jumento?'},
    {ref:'At 20:33', t:'De ninguém cobicei a prata, nem o ouro, nem a veste.'}],
   q:'O que essas passagens mostram?',
   com:'Moisés, Samuel e Paulo terminaram de mãos limpas: o líder de Deus serve, não toma.'},
  cristo:'Samuel se despediu de mãos limpas e prometeu nunca deixar de orar pelo povo. Jesus é o Mediador perfeito: não tomou nada de ninguém, deu tudo, e vive sempre para interceder por nós (Hb 7:25). Por causa do seu grande nome, Deus não desampara o seu povo (1Sm 12:22; Jo 10:28).',
  aplicar:['Escolha três pessoas e ore por elas todos os dias desta semana.','Há algo que você "tomou" e precisa devolver para ter a consciência limpa?']
 }});

/* ===================== 1Sm 13 ===================== */
CAPS.push({...ERA, id:'sm-09', title:'1 Samuel 13: o sacrifício precipitado de Saul', ref:'1Sm 13',
 scenes:[
  {place:'Em cavernas e rochas', ref:'1Sm 13:1-7', bg:'deserto', cue:'luto', flags:{gente:POVO},
   hot:[{n:'filisteus',x:300,y:240,label:'Como a areia do mar'}], beats:[
    {nar:'Jônatas feriu a guarnição dos filisteus em Geba. Os filisteus se ajuntaram com trinta mil carros e povo em multidão como a areia do mar. Vendo os homens de Israel que estavam em aperto, se esconderam pelas cavernas, e pelos espinhais, e pelos penhascos.', ref:'1Sm 13:3-6'},
    {game:'lacuna', w:'cavernas', ops:['cidades','tendas']},
    {nar:'Saul ficou em Gilgal; e todo o povo o seguia tremendo.', ref:'1Sm 13:7'},
    {game:'texto', q:'Como estava o povo com Saul em Gilgal?', ops:['Tremendo de medo','Confiante e animado','Já em batalha'], ref:'1Sm 13:7', tip:'E os dias passavam.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O sétimo dia', ref:'1Sm 13:8-12', bg:'siquem', cue:'luto', flags:{altar:true, gente:[{...SAUL, x:180}]},
   hot:[{n:'gilgal',x:300,y:240,label:'Forcei-me'}], beats:[
    {nar:'Esperou sete dias, até ao tempo que Samuel determinara; não vindo, porém, Samuel a Gilgal, o povo se espalhava. Então, disse Saul: trazei-me aqui um holocausto. E ofereceu o holocausto.', ref:'1Sm 13:8-9'},
    {game:'lacuna', w:'holocausto', ops:['tributo','banquete']},
    {who:'Saul', t:'Vendo que o povo se ia espalhando de mim, e que tu não vinhas nos dias aprazados, forcei-me e ofereci holocausto.', ref:'1Sm 13:11-12'},
    {game:'texto', q:'Quando Samuel chegou?', ops:['Logo que Saul acabou de oferecer','Uma semana depois','Nunca chegou'], ref:'1Sm 13:10', tip:'Faltou muito pouco.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um homem segundo o seu coração', ref:'1Sm 13:13-23', bg:'campina', cue:'sonho', flags:{gente:[{...SAMV, x:150},{...SAUL, x:230}]},
   hot:[{n:'ferreiro',x:300,y:240,label:'Nem um ferreiro'}], beats:[
    {who:'Samuel', t:'Procedeste nesciamente e não guardaste o mandamento do Senhor; já tem buscado o Senhor para si um homem segundo o seu coração e já lhe tem ordenado que seja chefe sobre o seu povo.', ref:'1Sm 13:13-14'},
    {game:'lacuna', w:'coração', ops:['exército','reino']},
    {nar:'E em toda a terra de Israel não se achava um ferreiro, porque os filisteus tinham dito: para que os hebreus não façam espada nem lança. No dia da peleja, só Saul e Jônatas tinham espada.', ref:'1Sm 13:19,22'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Jônatas fere a guarnição em Geba','Os filisteus se ajuntam como a areia','O povo se esconde em cavernas','Saul espera sete dias','Saul oferece o holocausto','Samuel: procedeste nesciamente'], ref:'1Sm 13', done:'Saul não esperou o tempo de Deus e tomou para si o que não era seu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor tem buscado para si um homem segundo o seu coração', ref:'1Sm 13:14'}
  ]}
 ],
 notes:{
  filisteus:{tipo:'hist', t:'Como a areia do mar', p:['Os filisteus tinham postos militares no coração de Israel (1Sm 10:5; 13:3). Quando Jônatas atacou Geba, eles vieram com carros e cavalaria e acamparam em Micmás (1Sm 13:5).','O povo se escondeu em cavernas e cisternas, e alguns fugiram para além do Jordão (1Sm 13:6-7). Saul, em Gilgal, devia esperar Samuel sete dias, como fora combinado (1Sm 10:8).'], src:'1Sm 10:5-8; 13:1-7.'},
  gilgal:{tipo:'teo', t:'Forcei-me', p:['Henry diz que Saul ofereceu sacrifício sem Samuel e o fez ele mesmo, embora não fosse sacerdote nem profeta. Mal acabou, Samuel chegou (1Sm 13:10).','Saul deu três desculpas: o povo se espalhava, tu não vinhas, os filisteus se ajuntavam; e terminou: "forcei-me" (1Sm 13:11-12). Henry observa que Samuel acusa Saul de ser inimigo de si mesmo. O problema não era o rito, mas não confiar e não obedecer à palavra dada.'], src:'1Sm 10:8; 13:8-12; Is 28:16; Matthew Henry, Comentário sobre 1 Samuel 13.'},
  ferreiro:{tipo:'hist', t:'Nem um ferreiro', p:['Deus já buscara outro rei, "um homem segundo o seu coração" (1Sm 13:14), que Paulo identifica como Davi (At 13:22). A dinastia de Saul não continuaria.','Os filisteus controlavam o ferro: Israel tinha de descer a eles até para afiar enxadas (1Sm 13:19-21). A arqueologia mostra que o ferro se espalhou na região nessa época. Só Saul e Jônatas tinham espada: a vitória teria de vir de Deus (1Sm 13:22).'], src:'1Sm 13:13-23; At 13:22.'}
 },
 endTitle:'Não esperou', endText:'Jônatas atacou um posto filisteu, e os filisteus vieram como a areia do mar. O povo se escondeu em cavernas, e os que ficaram com Saul em Gilgal tremiam. Saul devia esperar Samuel sete dias. No sétimo dia, vendo o povo se espalhar, ofereceu ele mesmo o holocausto. Mal terminou, Samuel chegou: procedeste nesciamente; o Senhor já buscou um homem segundo o seu coração. E em todo Israel não havia nem um ferreiro.',
 events:[['Jônatas ataca Geba','1Sm 13:3'],['Filisteus como a areia','1Sm 13:5'],['O povo nas cavernas','1Sm 13:6'],['Saul oferece o holocausto','1Sm 13:9'],['Procedeste nesciamente','1Sm 13:13'],['Nem um ferreiro em Israel','1Sm 13:19']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Achei a Davi, filho de Jessé, varão conforme o meu coração.','At 13:22'],['Porque necessitais de paciência, para que, depois de haverdes feito a vontade de Deus, possais alcançar a promessa.','Hb 10:36'],['E ninguém toma para si esta honra, senão o que é chamado por Deus.','Hb 5:4']]},
 promessa:{t:'Deus busca para si corações que o seguem', ref:'1Sm 13:14'},
 versiculo:{v:'O Senhor tem buscado para si um homem segundo o seu coração', ref:'1Sm 13:14'},
 conversa:['Onde o povo se escondeu? (1Sm 13:6)','O que Saul fez no sétimo dia? (1Sm 13:9)','Quem Deus buscou para ser rei? (1Sm 13:14)'],
 read:'Leiam 1 Samuel 13:8-14 e Hebreus 10:36. Perguntem: onde a pressa tem me feito desobedecer?',
 estudo:{
  leitura:'1 Samuel 10:8; 13; Salmo 27:14; Isaías 28:16; Atos 13:21-22; Hebreus 5:4; 10:36',
  interpretar:[
   {q:'Qual foi o pecado de Saul em Gilgal?',
    ops:['Não esperar a palavra de Deus e tomar para si o papel de sacerdote','Fugir da batalha e esconder-se dos filisteus nas cavernas com o povo','Oferecer um animal com defeito, guardando para si os melhores do rebanho'],
    com:'Não guardaste o mandamento do Senhor (1Sm 13:13). Ele devia esperar Samuel (1Sm 10:8).', refs:'1Sm 10:8; 13:8-13; Hb 5:4'},
   {q:'Por que a desculpa "forcei-me" não serve?',
    com:'Porque a pressão das circunstâncias não justifica desobedecer. Quem crê não se apressa (Is 28:16).', refs:'1Sm 13:11-12; Is 28:16'},
   {q:'Quem é o "homem segundo o seu coração"?',
    ops:['Davi','Jônatas','Samuel'],
    com:'Achei a Davi, filho de Jessé, varão conforme o meu coração (At 13:22).', refs:'1Sm 13:14; 16:1-13; At 13:22'}
  ],
  comparar:{t:'esperar no Senhor', passagens:[
    {ref:'1Sm 13:12', t:'Forcei-me e ofereci holocausto.'},
    {ref:'Sl 27:14', t:'Espera no Senhor, anima-te, e ele fortalecerá o teu coração.'},
    {ref:'Is 40:31', t:'Os que esperam no Senhor renovarão as suas forças.'}],
   q:'O que essas passagens mostram?',
   com:'Saul se forçou a agir; os que esperam no Senhor recebem força.'},
  cristo:'Saul não esperou e tomou para si o papel de sacerdote. Jesus, o verdadeiro Rei, não tomou para si a honra de sacerdote: foi chamado pelo Pai (Hb 5:4-6). E esperou o tempo do Pai em tudo (Jo 2:4; 7:6), sendo o Rei segundo o coração de Deus que Saul não foi.',
  aplicar:['Qual decisão você tem tomado "forçado" pela pressão, sem esperar em Deus?','Ore pedindo paciência para esperar o tempo de Deus numa situação concreta.']
 }});

/* ===================== 1Sm 14 ===================== */
CAPS.push({...ERA, id:'sm-10', title:'1 Samuel 14: Jônatas e o seu escudeiro em Micmás', ref:'1Sm 14',
 scenes:[
  {place:'Entre dois penhascos', ref:'1Sm 14:1-14', bg:'deserto', cue:'abraao', flags:{gente:[{...JON, x:160},{id:'escudeiro',nm:'O escudeiro',r:'laA',x:230}]},
   hot:[{n:'poucos',x:300,y:240,label:'Com muitos ou com poucos'}], beats:[
    {who:'Jônatas', t:'Vem, passemos à guarnição destes incircuncisos; porventura, operará o Senhor por nós, porque para o Senhor nenhum impedimento há de livrar com muitos ou com poucos.', ref:'1Sm 14:6'},
    {game:'lacuna', w:'poucos', ops:['espadas','carros']},
    {who:'O escudeiro', t:'Faze tudo o que tens no coração; volta-te, eis-me aqui contigo, conforme o teu coração.', ref:'1Sm 14:7'},
    {game:'texto', q:'Em que Jônatas confiava?', ops:['Que o Senhor livra com muitos ou com poucos','Na sua espada','No exército do pai'], ref:'1Sm 14:6', tip:'A mesma fé de Gideão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A terra tremeu', ref:'1Sm 14:15-23', bg:'deserto', cue:'alianca', flags:{gente:[{...JON, x:200}]},
   hot:[{n:'tremor',x:300,y:240,label:'Um grande tremor'}], beats:[
    {nar:'E houve tremor no arraial, no campo e em todo o povo; até a terra tremeu, e houve grande espanto da parte de Deus. A espada de um era contra o outro, e houve mui grande confusão.', ref:'1Sm 14:15,20'},
    {game:'lacuna', w:'tremor', ops:['festa','silêncio']},
    {nar:'Assim, livrou o Senhor a Israel naquele dia.', ref:'1Sm 14:23'},
    {game:'texto', q:'Quem livrou Israel em Micmás?', ops:['O Senhor','Saul com seiscentos homens','Os filisteus entre si'], ref:'1Sm 14:23', tip:'Dois homens começaram; Deus terminou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O mel no bosque', ref:'1Sm 14:24-46', bg:'campina', cue:'luto', flags:{gente:[{...SAUL, x:140},{...JON, x:210},...POVO.slice(0,1).map(h => ({...h, x:280}))]},
   hot:[{n:'juramento',x:300,y:240,label:'Meu pai turbou a terra'}], beats:[
    {who:'Saul', t:'Maldito o homem que comer pão até à tarde, para que me vingue de meus inimigos.', ref:'1Sm 14:24'},
    {nar:'Jônatas, que não ouvira o juramento, estendeu a ponta da vara, molhou-a num favo de mel e levou a mão à boca; e os seus olhos se iluminaram.', ref:'1Sm 14:27'},
    {game:'lacuna', w:'mel', ops:['vinho','pão']},
    {who:'O povo', t:'Morrerá Jônatas, que obrou esta grande salvação em Israel? Nem um cabelo da sua cabeça cairá em terra, pois com Deus obrou hoje.', ref:'1Sm 14:45'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Jônatas e o escudeiro sobem o penhasco','Matam vinte homens','A terra treme no arraial','Saul jura: ninguém coma','Jônatas prova o mel','O povo livra Jônatas da morte'], ref:'1Sm 14', done:'A fé de um filho deu a vitória; o juramento precipitado do pai quase a estragou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Para o Senhor nenhum impedimento há de livrar com muitos ou com poucos', ref:'1Sm 14:6'}
  ]}
 ],
 notes:{
  poucos:{tipo:'teo', t:'Com muitos ou com poucos', p:['Saul estava parado debaixo de uma romeira com seiscentos homens (1Sm 14:2). Jônatas subiu com o escudeiro pelo desfiladeiro entre dois penhascos, Bozez e Sené (1Sm 14:4-5). Henry diz que Jônatas sentiu um impulso divino que o levou a essa ousadia.','A fé dele está numa frase: para o Senhor nenhum impedimento há de livrar com muitos ou com poucos (1Sm 14:6). Pediu um sinal humilde, e quando os filisteus disseram "subi a nós", entendeu que Deus os entregara (1Sm 14:9-12).'], src:'Jz 7:2-7; 1Sm 14:1-14; 2Cr 14:11; Matthew Henry, Comentário sobre 1 Samuel 14.'},
  tremor:{tipo:'hist', t:'Um grande tremor', p:['Dois homens mataram uns vinte numa pequena área (1Sm 14:14). Então veio um tremor de terra e um pânico vindo de Deus (1Sm 14:15). Os filisteus se feriram entre si, como em Gideão (Jz 7:22).','Hebreus que estavam com os filisteus mudaram de lado, e os escondidos saíram das cavernas (1Sm 14:21-22). O desfiladeiro de Micmás ainda existe (Wadi Suweinit); o general britânico Allenby teria usado este relato para planejar uma passagem na Primeira Guerra.'], src:'Jz 7:22; 1Sm 14:15-23.'},
  juramento:{tipo:'teo', t:'Meu pai turbou a terra', p:['Saul jurou que ninguém comeria até a tarde (1Sm 14:24). Henry diz que a ordem dura de Saul foi muito imprudente: se ganhou tempo, perdeu a força para a perseguição. O povo, exausto, acabou comendo carne com sangue (1Sm 14:32).','Jônatas provou mel sem saber do juramento (1Sm 14:27). Saul estava pronto a matar o próprio filho para não voltar atrás (1Sm 14:44), mas o povo o salvou: com Deus obrou hoje (1Sm 14:45). Como Jefté, Saul preferiu a própria palavra à misericórdia.'], src:'Lv 17:10-14; Jz 11:30-35; 1Sm 14:24-46; Matthew Henry, Comentário sobre 1 Samuel 14.'}
 },
 endTitle:'Com muitos ou com poucos', endText:'Enquanto Saul esperava parado, Jônatas e o seu escudeiro subiram o penhasco contra o posto filisteu, confiando que o Senhor livra com muitos ou com poucos. Mataram vinte homens, a terra tremeu, e os filisteus se feriram entre si. Saul jurou que ninguém comeria até a tarde. Jônatas, sem saber, provou mel e os seus olhos se iluminaram. Saul quis matá-lo, mas o povo disse: com Deus ele obrou hoje.',
 events:[['Saul debaixo da romeira','1Sm 14:2'],['Com muitos ou com poucos','1Sm 14:6'],['Eis-me aqui contigo','1Sm 14:7'],['A terra tremeu','1Sm 14:15'],['O juramento de Saul','1Sm 14:24'],['O povo livra Jônatas','1Sm 14:45']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Se Deus é por nós, quem será contra nós?','Rm 8:31'],['Posso todas as coisas naquele que me fortalece.','Fp 4:13'],['Todo o reino dividido contra si mesmo é devastado.','Mt 12:25']]},
 promessa:{t:'Para o Senhor nenhum impedimento há de livrar com muitos ou com poucos', ref:'1Sm 14:6'},
 versiculo:{v:'Para o Senhor nenhum impedimento há de livrar com muitos ou com poucos', ref:'1Sm 14:6'},
 conversa:['Quem subiu com Jônatas? (1Sm 14:1)','O que Saul jurou? (1Sm 14:24)','O que o povo disse para salvar Jônatas? (1Sm 14:45)'],
 read:'Leiam 1 Samuel 14:1-15 e Romanos 8:31. Perguntem: estou "debaixo da romeira" esperando, ou subindo com fé?',
 estudo:{
  leitura:'Juízes 7:2-7; 1 Samuel 14; 2 Crônicas 14:11; Romanos 8:31-37',
  interpretar:[
   {q:'Qual era a base da coragem de Jônatas?',
    ops:['O caráter de Deus, que salva com muitos ou com poucos','A sua experiência na guerra e a boa espada que tinha na mão','O sinal que recebeu num sonho na noite anterior'],
    com:'Porventura, operará o Senhor por nós (1Sm 14:6). Não presunção, mas confiança humilde.', refs:'1Sm 14:6-12'},
   {q:'O que o juramento de Saul revela?',
    com:'Pressa, orgulho ("para que me vingue") e falta de sabedoria. Cansou o povo, levou ao pecado de comer com sangue e quase custou a vida do filho (1Sm 14:24-44).', refs:'1Sm 14:24-44'},
   {q:'Por que o povo salvou Jônatas?',
    ops:['Porque ele agiu com Deus e trouxe a salvação','Porque Saul mudou de ideia e retirou o juramento','Porque ele era o filho mais novo do rei'],
    com:'Pois com Deus obrou hoje (1Sm 14:45).', refs:'1Sm 14:45'}
  ],
  comparar:{t:'poucos com Deus', passagens:[
    {ref:'Jz 7:7', t:'Com estes trezentos homens... vos livrarei.'},
    {ref:'1Sm 14:6', t:'Para o Senhor nenhum impedimento há de livrar com muitos ou com poucos.'},
    {ref:'2Cr 14:11', t:'Senhor, nada para ti é ajudar, quer o poderoso, quer o de nenhuma força.'}],
   q:'O que essas passagens mostram?',
   com:'Gideão, Jônatas e Asa aprenderam que o número não decide; Deus decide.'},
  cristo:'Jônatas subiu quase sozinho contra o inimigo e trouxe livramento para todo Israel, e quase foi condenado pelo próprio pai. Jesus subiu sozinho ao Calvário e trouxe a grande salvação; ele foi de fato condenado e morto, para que nós não fôssemos (Is 53:5). Com ele, um só basta.',
  aplicar:['Que passo de fé você tem adiado esperando "mais gente" ou "mais recursos"?','Antes de fazer uma promessa precipitada esta semana, pare e ore.']
 }});

/* ===================== 1Sm 15 ===================== */
CAPS.push({...ERA, id:'sm-11', title:'1 Samuel 15: obedecer é melhor do que sacrificar', ref:'1Sm 15',
 scenes:[
  {place:'Amaleque', ref:'1Sm 15:1-9', bg:'deserto', cue:'luto', flags:{gente:[{...SAUL, x:160},...POVO.slice(0,2).map((h,i) => ({...h, x:240 + i*50}))]},
   hot:[{n:'amaleque',x:300,y:240,label:'O melhor foi poupado'}], beats:[
    {who:'Samuel', t:'Assim diz o Senhor dos Exércitos: Eu me recordei do que fez Amaleque a Israel, quando se lhe opôs no caminho, subindo ele do Egito. Vai, pois, agora e fere a Amaleque.', ref:'1Sm 15:2-3'},
    {nar:'E Saul e o povo pouparam a Agague, e o melhor das ovelhas e das vacas, e os animais gordos, e tudo o que era bom; e não os quiseram destruir.', ref:'1Sm 15:9'},
    {game:'lacuna', w:'ovelhas', ops:['espadas','tendas']},
    {game:'texto', q:'O que Saul fez com a ordem?', ops:['Obedeceu em parte e guardou o melhor','Obedeceu em tudo','Recusou ir à guerra'], ref:'1Sm 15:9', tip:'Obediência pela metade.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Que balido é este?', ref:'1Sm 15:10-23', bg:'tendas', cue:'luto', flags:{ovelhas:true, gente:[{...SAMV, x:150},{...SAUL, x:230}]},
   hot:[{n:'obedecer',x:300,y:240,label:'O obedecer é melhor'}], beats:[
    {who:'Saul', t:'Bendito sejas tu do Senhor; executei a palavra do Senhor.', ref:'1Sm 15:13'},
    {who:'Samuel', t:'Que balido, pois, de ovelhas é este nos meus ouvidos, e o mugido de vacas que ouço?', ref:'1Sm 15:14'},
    {who:'Samuel', t:'Tem, porventura, o Senhor tanto prazer em holocaustos e sacrifícios como em que se obedeça à palavra do Senhor? Eis que o obedecer é melhor do que o sacrificar.', ref:'1Sm 15:22'},
    {game:'lacuna', w:'obedecer', ops:['jejuar','cantar']},
    {game:'texto', q:'Qual foi a desculpa de Saul para as ovelhas?', ops:['Que eram para sacrificar ao Senhor','Que o povo estava com fome','Que eram de Samuel'], ref:'1Sm 15:15,21', tip:'Ele pôs a culpa no povo e usou o culto como desculpa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A orla rasgada', ref:'1Sm 15:24-35', bg:'tendas', cue:'luto', flags:{gente:[{...SAMV, x:150},{...SAUL, x:230}]},
   hot:[{n:'rasgado',x:300,y:240,label:'O reino rasgado'}], beats:[
    {who:'Samuel', t:'Porquanto tu rejeitaste a palavra do Senhor, ele também te rejeitou a ti, para que não sejas rei.', ref:'1Sm 15:23'},
    {nar:'Virando-se Samuel para se ir, Saul pegou na orla da sua capa, e se rasgou. Então, Samuel lhe disse: o Senhor tem rasgado de ti hoje o reino de Israel e o tem dado ao teu próximo, melhor do que tu.', ref:'1Sm 15:27-28'},
    {game:'lacuna', w:'rasgado', ops:['guardado','dobrado']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Deus manda ferir Amaleque','Saul poupa Agague e o melhor do gado','Saul: executei a palavra do Senhor','Que balido é este?','O obedecer é melhor do que o sacrificar','A capa rasgada, o reino rasgado'], ref:'1Sm 15', done:'Saul quis agradar o povo e a Deus ao mesmo tempo, e perdeu o reino.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eis que o obedecer é melhor do que o sacrificar', ref:'1Sm 15:22'}
  ]}
 ],
 notes:{
  amaleque:{tipo:'hist', t:'O melhor foi poupado', p:['Amaleque atacou Israel pelas costas na saída do Egito, matando os fracos e cansados (Êx 17:8-16; Dt 25:17-19). Deus prometera julgá-lo, e agora mandava Saul executar esse juízo (1Sm 15:2-3).','Saul venceu, mas poupou o rei Agague e o melhor do gado (1Sm 15:9). Até ergueu um monumento a si mesmo no Carmelo (1Sm 15:12). Era o juízo de Deus contra um povo, não uma guerra de saque, e Saul o tratou como lucro.'], src:'Êx 17:8-16; Dt 25:17-19; 1Sm 15:1-12.'},
  obedecer:{tipo:'teo', t:'O obedecer é melhor', p:['Saul cumprimentou Samuel com palavras religiosas: executei a palavra do Senhor (1Sm 15:13). Mas o balido das ovelhas desmentia o discurso (1Sm 15:14). Depois culpou o povo e disse que eram para sacrifício (1Sm 15:15,21).','Henry resume: Deus é mais glorificado, e o eu mais negado, pela obediência do que pelo sacrifício. A rebelião é como o pecado de feitiçaria, e a obstinação como a idolatria (1Sm 15:23).'], src:'Sl 51:16-17; Pv 21:3; Os 6:6; 1Sm 15:13-23; Mt 9:13; Matthew Henry, Comentário sobre 1 Samuel 15.'},
  rasgado:{tipo:'teo', t:'O reino rasgado', p:['Saul confessou "pequei", mas pediu: honra-me agora diante dos anciãos (1Sm 15:24,30). A preocupação era a imagem, não Deus. A capa rasgada virou sinal: o reino seria dado a outro, melhor do que ele (1Sm 15:27-28).','Samuel executou Agague e nunca mais foi ver Saul até a morte, mas tinha dó dele (1Sm 15:33-35). Henry diz que Samuel o lamentou dia e noite. E o Senhor se arrependeu de ter posto Saul como rei, isto é, mudou a sua relação com ele, sem mudar de caráter (1Sm 15:11,29,35).'], src:'Nm 23:19; 1Sm 15:24-35; 1Rs 11:29-31; Matthew Henry, Comentário sobre 1 Samuel 15.'}
 },
 endTitle:'Obedecer é melhor', endText:'Deus mandou Saul executar o juízo contra Amaleque, que atacara Israel na saída do Egito. Saul venceu, mas poupou o rei Agague e o melhor do gado. Quando Samuel chegou, Saul disse: cumpri a palavra do Senhor. Samuel perguntou: que balido de ovelhas é este? Saul culpou o povo e disse que eram para sacrifício. Samuel respondeu: obedecer é melhor do que sacrificar. Ao se virar, Samuel teve a capa rasgada por Saul: assim o reino seria rasgado dele.',
 events:[['Fere a Amaleque','1Sm 15:3'],['Saul poupa o melhor','1Sm 15:9'],['Executei a palavra do Senhor','1Sm 15:13'],['Que balido é este?','1Sm 15:14'],['Obedecer é melhor','1Sm 15:22'],['O reino rasgado','1Sm 15:28']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Misericórdia quero e não sacrifício.','Mt 9:13'],['Nem todo o que me diz: Senhor, Senhor! entrará no Reino dos céus, mas aquele que faz a vontade de meu Pai.','Mt 7:21'],['E, sendo obediente até à morte e morte de cruz.','Fp 2:8']]},
 promessa:{t:'Deus se agrada de quem ouve e obedece', ref:'1Sm 15:22'},
 versiculo:{v:'Eis que o obedecer é melhor do que o sacrificar', ref:'1Sm 15:22'},
 conversa:['O que Saul poupou? (1Sm 15:9)','O que Samuel ouviu? (1Sm 15:14)','O que é melhor do que sacrificar? (1Sm 15:22)'],
 read:'Leiam 1 Samuel 15:13-23 e Mateus 7:21. Perguntem: há algum "balido de ovelhas" na minha vida que desmente o que eu digo?',
 estudo:{
  leitura:'Êxodo 17:8-16; Deuteronômio 25:17-19; 1 Samuel 15; Salmo 51:16-17; Oseias 6:6; Mateus 7:21-23',
  interpretar:[
   {q:'Qual foi o pecado de Saul?',
    ops:['Obedecer pela metade e guardar o melhor para si','Recusar-se a ir à guerra contra Amaleque','Perder a batalha por falta de coragem'],
    com:'Pouparam o melhor... e não os quiseram destruir (1Sm 15:9). Rejeitaste a palavra do Senhor (1Sm 15:23).', refs:'1Sm 15:9,19,23'},
   {q:'Por que "obedecer é melhor do que sacrificar"?',
    com:'Porque o sacrifício sem obediência é só rito; Deus quer o coração que ouve. Henry diz que Deus é mais glorificado, e o eu mais negado, pela obediência.', refs:'1Sm 15:22; Sl 51:16-17; Os 6:6'},
   {q:'O que a confissão de Saul revela?',
    ops:['Que ele se preocupava mais com a honra diante do povo do que com Deus','Que ele estava disposto a perder o trono para ter de volta a amizade com Deus','Que ele não sabia que tinha feito algo contra a ordem do Senhor'],
    com:'Pequei; honra-me, porém, agora diante dos anciãos (1Sm 15:30).', refs:'1Sm 15:24-30; 2Co 7:10'}
  ],
  comparar:{t:'obediência e sacrifício', passagens:[
    {ref:'1Sm 15:22', t:'O obedecer é melhor do que o sacrificar.'},
    {ref:'Sl 40:6-8', t:'Sacrifício e oferta não quiseste... Deleito-me em fazer a tua vontade, ó Deus meu.'},
    {ref:'Hb 10:9', t:'Eis aqui venho, para fazer, ó Deus, a tua vontade.'}],
   q:'O que essas passagens mostram?',
   com:'O que faltou em Saul, Cristo trouxe: obediência total, que fez do seu sacrifício algo aceito.'},
  cristo:'Saul ofereceu sacrifícios para encobrir a desobediência e perdeu o reino. Jesus foi obediente até a morte de cruz (Fp 2:8): o seu sacrifício foi a própria obediência perfeita (Hb 10:9-10). Por isso recebeu o nome sobre todo nome e um reino que nunca será rasgado.',
  aplicar:['Em que área você tem obedecido "pela metade"?','Troque uma desculpa por uma obediência concreta esta semana.']
 }});

/* ===================== 1Sm 16 ===================== */
CAPS.push({...ERA, id:'sm-12', title:'1 Samuel 16: Davi ungido em Belém, o Senhor olha o coração', ref:'1Sm 16',
 scenes:[
  {place:'Enche o teu vaso de azeite', ref:'1Sm 16:1-5', bg:'cevada', cue:'sonho', flags:{belem:true, gente:[{...SAMV, x:200}]},
   hot:[{n:'belem',x:300,y:240,label:'Até quando terás dó?'}], beats:[
    {who:'O Senhor', t:'Até quando terás dó de Saul, havendo-o eu rejeitado? Enche o teu vaso de azeite e vem; enviar-te-ei a Jessé, o belemita, porque, dentre os seus filhos, me tenho provido de um rei.', ref:'1Sm 16:1'},
    {game:'lacuna', w:'azeite', ops:['vinho','mel']},
    {game:'texto', q:'Para onde Deus mandou Samuel?', ops:['Belém, à casa de Jessé','Gibeá, à casa de Saul','Siló'], ref:'1Sm 16:1', tip:'A cidade de Rute e Boaz.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor olha o coração', ref:'1Sm 16:6-13', bg:'cevada', cue:'alianca', flags:{belem:true, gente:[{...SAMV, x:120},{...JESSE, x:190},{...DAVI, x:260}]},
   hot:[{n:'coracao',x:300,y:240,label:'Ainda falta o menor'}], beats:[
    {who:'O Senhor', t:'Não atentes para a sua aparência, nem para a grandeza da sua altura, porque o Senhor não vê como vê o homem, pois o homem vê o que está diante dos olhos, porém o Senhor olha para o coração.', ref:'1Sm 16:7'},
    {game:'lacuna', w:'coração', ops:['rosto','braço']},
    {who:'Jessé', t:'Ainda falta o menor, e eis que apascenta as ovelhas.', ref:'1Sm 16:11'},
    {nar:'E disse o Senhor: levanta-te e unge-o, porque este mesmo é. Então, Samuel tomou o vaso do azeite e ungiu-o no meio de seus irmãos; e, desde aquele dia em diante, o Espírito do Senhor se apoderou de Davi.', ref:'1Sm 16:12-13'},
    {game:'texto', q:'Onde estava Davi quando Samuel chegou?', ops:['Apascentando as ovelhas','No exército de Saul','Em Siló'], ref:'1Sm 16:11', tip:'Nem foi chamado para a festa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A harpa de Davi', ref:'1Sm 16:14-23', bg:'tendas', cue:'sonho', flags:{gente:[{...SAUL, x:150},{...DAVI, x:230}]},
   hot:[{n:'harpa',x:300,y:240,label:'Saul sentia alívio'}], beats:[
    {nar:'E o Espírito do Senhor se retirou de Saul, e o assombrava um espírito mau, da parte do Senhor. Os servos buscaram um homem que soubesse tocar harpa, e trouxeram Davi.', ref:'1Sm 16:14-21'},
    {game:'lacuna', w:'harpa', ops:['trombeta','flauta']},
    {nar:'E sucedia que, quando o espírito mau, da parte de Deus, vinha sobre Saul, Davi tomava a harpa e a tocava com a sua mão; então, Saul sentia alívio e se achava melhor.', ref:'1Sm 16:23'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Samuel chora por Saul','Deus manda Samuel a Belém','Eliabe passa: o Senhor olha o coração','Sete filhos passam','Davi, o menor, é ungido','Davi toca harpa para Saul'], ref:'1Sm 16', done:'O rei escolhido por Deus começou escondido no pasto, e entrou no palácio servindo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O homem vê o que está diante dos olhos, porém o Senhor olha para o coração', ref:'1Sm 16:7'}
  ]}
 ],
 notes:{
  belem:{tipo:'hist', t:'Até quando terás dó?', p:['Samuel chorava por Saul (1Sm 15:35). Deus o tirou do luto com uma missão: encher o vaso de azeite e ir a Belém, à casa de Jessé, neto de Rute e Boaz (Rt 4:17-22).','Samuel temeu Saul, e Deus mandou que levasse uma novilha para sacrificar (1Sm 16:2-5). Belém, a pequena, seria a cidade de Davi e, séculos depois, do Filho de Davi (Mq 5:2; Lc 2:4).'], src:'Rt 4:17-22; 1Sm 15:35 – 16:5; Mq 5:2; Lc 2:4-11.'},
  coracao:{tipo:'teo', t:'Ainda falta o menor', p:['Eliabe, o primogênito, era alto e bonito como Saul, e Samuel pensou: certamente este é (1Sm 16:6). Deus corrigiu: o homem vê a aparência, o Senhor olha para o coração (1Sm 16:7). Henry resume: ele julga os homens pelo coração.','Sete filhos passaram. O menor nem fora chamado: estava com as ovelhas (1Sm 16:11). Samuel o ungiu no meio dos irmãos, e Henry nota que o Espírito do Senhor veio sobre Davi daquele dia em diante. Deus escolheu um pastor para pastorear o seu povo (Sl 78:70-72).'], src:'1Sm 16:6-13; Sl 78:70-72; 1Co 1:26-29; Matthew Henry, Comentário sobre 1 Samuel 16.'},
  harpa:{tipo:'teo', t:'Saul sentia alívio', p:['O Espírito do Senhor saiu de Saul, e um espírito mau, permitido por Deus, o atormentava (1Sm 16:14). A Escritura mostra Deus soberano até sobre o mal que permite como juízo (1Rs 22:19-23), sem ser autor do pecado.','Henry observa que música, distrações, companhia ou trabalho muitas vezes foram usados para acalmar a consciência ferida, por um tempo. A harpa de Davi trazia alívio, mas não cura: Saul precisava de arrependimento. Davi, o ungido, entrou no palácio como servo.'], src:'Jz 9:23; 1Sm 16:14-23; 18:10; 1Rs 22:19-23; Matthew Henry, Comentário sobre 1 Samuel 16.'}
 },
 endTitle:'O Senhor olha o coração', endText:'Deus tirou Samuel do luto por Saul e o mandou com azeite a Belém, à casa de Jessé. O filho mais velho era alto e bonito, mas Deus disse: o homem vê a aparência, eu olho o coração. Sete filhos passaram, e nenhum era o escolhido. Faltava o menor, que cuidava das ovelhas. Samuel ungiu Davi no meio dos irmãos, e o Espírito do Senhor veio sobre ele. Enquanto isso, o Espírito saiu de Saul, e Davi foi chamado para tocar harpa e aliviá-lo.',
 events:[['Até quando terás dó?','1Sm 16:1'],['Samuel em Belém','1Sm 16:4'],['O Senhor olha o coração','1Sm 16:7'],['Ainda falta o menor','1Sm 16:11'],['Davi ungido','1Sm 16:13'],['A harpa diante de Saul','1Sm 16:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Achei a Davi, filho de Jessé, varão conforme o meu coração.','At 13:22'],['Deus escolheu as coisas loucas deste mundo para confundir as sábias.','1Co 1:27'],['Não julgueis segundo a aparência, mas julgai segundo a reta justiça.','Jo 7:24']]},
 promessa:{t:'O Senhor vê o coração e escolhe quem o mundo não vê', ref:'1Sm 16:7,11'},
 versiculo:{v:'O homem vê o que está diante dos olhos, porém o Senhor olha para o coração', ref:'1Sm 16:7'},
 conversa:['Para onde Deus mandou Samuel? (1Sm 16:1)','Para que o Senhor olha? (1Sm 16:7)','Onde estava Davi quando foi chamado? (1Sm 16:11)'],
 read:'Leiam 1 Samuel 16:1-13 e João 7:24. Perguntem: eu tenho julgado as pessoas (e a mim mesmo) pela aparência?',
 estudo:{
  leitura:'Rute 4:13-22; 1 Samuel 16; Salmo 78:70-72; Miqueias 5:2; 1 Coríntios 1:26-31',
  interpretar:[
   {q:'Por que Samuel errou com Eliabe?',
    ops:['Olhou a aparência, como o povo fizera com Saul','Perguntou aos irmãos, em vez de perguntar a Jessé','Chegou tarde, e Eliabe já tinha sido ungido por outro'],
    com:'Não atentes para a sua aparência, nem para a grandeza da sua altura (1Sm 16:7). O critério de Saul (1Sm 9:2) não era o de Deus.', refs:'1Sm 9:2; 16:6-7'},
   {q:'O que a escolha de Davi ensina?',
    com:'Que Deus escolhe quem os homens esquecem: o menor, que nem foi chamado, estava cuidando das ovelhas com fidelidade (1Sm 16:11; Sl 78:70-72).', refs:'1Sm 16:11-13; Sl 78:70-72; 1Co 1:27'},
   {q:'Como entender "um espírito mau da parte do Senhor"?',
    ops:['Deus permitiu, como juízo sobre Saul, um tormento que ele não impediu','Deus é bom e mau ao mesmo tempo, e naquele dia mostrou a Saul o seu lado mau','Saul fingia estar doente para que Davi viesse morar no palácio com ele'],
    com:'Deus é soberano até sobre o que permite como juízo (1Rs 22:19-23), sem ser autor do pecado (Tg 1:13).', refs:'1Sm 16:14; 1Rs 22:19-23; Tg 1:13'}
  ],
  comparar:{t:'o pastor escolhido', passagens:[
    {ref:'1Sm 16:11', t:'Ainda falta o menor, e eis que apascenta as ovelhas.'},
    {ref:'Sl 78:70', t:'Também escolheu a Davi, seu servo, e o tirou dos apriscos das ovelhas.'},
    {ref:'Jo 10:11', t:'Eu sou o bom Pastor.'}],
   q:'O que essas passagens mostram?',
   com:'Deus escolheu um pastor para rei; o Filho de Davi é o Bom Pastor e o Rei.'},
  cristo:'Davi, o menor, o pastor de Belém, foi ungido e recebeu o Espírito. Mil anos depois, em Belém, nasceu o Filho de Davi; no Jordão o Espírito desceu sobre ele, o Ungido (Cristo) (Lc 2:4-11; 3:22). Ele também não tinha aparência que atraísse os olhos (Is 53:2), mas é o Rei segundo o coração de Deus e o Bom Pastor.',
  aplicar:['Peça a Deus olhos para ver o coração das pessoas, não só a aparência.','Seja fiel no "pasto" (as tarefas pequenas) de hoje: é ali que Deus forma reis.']
 }});

})();
