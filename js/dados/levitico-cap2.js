/* Levítico capítulo por capítulo, lote 2: Lv 6:8 – 11. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, ARAO = {id:'arao', nm:'Arão', r:'laE'};
const SAC = {id:'sacerdote', nm:'Sacerdote', r:'laB'};
const FILHOS = [{id:'nadabe',nm:'Nadabe',r:'laB',x:250},{id:'abiu',nm:'Abiú',r:'laD',x:310}];
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Lv 6:8 – 7:38 ===================== */
CAPS.push({...ERA, id:'lv-06', title:'Levítico 6–7: a lei das ofertas, o fogo que não se apaga', ref:'Lv 6:8 – 7:38',
 scenes:[
  {place:'O fogo arderá continuamente', ref:'Lv 6:8-13', bg:'tabernaculo', cue:'alianca', flags:{fogo:true, noite:true, gente:[{...SAC, x:200}]},
   hot:[{n:'fogo-continuo',x:300,y:250,label:'Não se apagará'}], beats:[
    {who:'O Senhor', t:'Esta é a lei do holocausto: o holocausto será queimado sobre o altar toda a noite até pela manhã, e o fogo do altar arderá nele.', ref:'Lv 6:9'},
    {nar:'O sacerdote acenderá lenha nele cada manhã. O fogo arderá continuamente sobre o altar; não se apagará.', ref:'Lv 6:12-13'},
    {game:'lacuna', w:'apagará', ops:['acenderá','mudará']},
    {game:'texto', q:'Por quanto tempo o fogo do altar devia arder?', ops:['Continuamente, sem se apagar','Só durante o dia','Só nos sábados'], ref:'Lv 6:13', tip:'Dia e noite.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Coisa santíssima', ref:'Lv 6:14 – 7:10', bg:'tabernaculo', cue:'sonho', flags:{fogo:true, gente:[{...ARAO, x:150},...FILHOS]},
   hot:[{n:'porcao-sacerdotes',x:200,y:240,label:'A porção dos sacerdotes'}], beats:[
    {nar:'O que sobrava da oferta de manjares, Arão e seus filhos o comeriam sem fermento, no lugar santo. A oferta pelo pecado e a oferta pela culpa também eram coisa santíssima.', ref:'Lv 6:16-17,25; 7:1'},
    {game:'lacuna', w:'santíssima', ops:['comum','vendida']},
    {nar:'Mas nenhuma oferta pelo pecado cujo sangue fosse levado à tenda da congregação, para expiar no santuário, se comeria; no fogo seria queimada.', ref:'Lv 6:30'},
    {game:'texto', q:'Onde os sacerdotes comiam a sua porção das ofertas?', ops:['No lugar santo, no pátio da tenda','Em casa, com a família','Fora do arraial'], ref:'Lv 6:16,26', tip:'Era alimento consagrado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Esta é a lei', ref:'Lv 7:11-38', bg:'tendas', cue:'abraao', flags:{gente:[{...MOI, x:150},...HEB.map((h,i) => ({...h, x:230 + i*55}))]},
   hot:[{n:'limpo-comer',x:300,y:240,label:'Comer estando imundo'}], beats:[
    {nar:'A pessoa que comer a carne do sacrifício pacífico, tendo sobre si a sua imundícia, será extirpada do seu povo. Gordura e sangue nunca se comeriam.', ref:'Lv 7:20,23-27'},
    {nar:'Esta é a lei do holocausto, da oferta de manjares, e da expiação do pecado, e da expiação da culpa, e da oferta das consagrações, e do sacrifício pacífico.', ref:'Lv 7:37'},
    {game:'lacuna', w:'consagrações', ops:['colheitas','guerras']},
    {game:'classificar', prompt:'Quem comia de cada oferta?', cats:['Ninguém','Os sacerdotes','O ofertante também'], ref:'Lv 6–7', done:'O holocausto era todo de Deus; as ofertas pelo pecado e pela culpa e os manjares alimentavam os sacerdotes; a pacífica era a refeição do povo.', items:[
      {t:'O holocausto', c:'Ninguém', ref:'Lv 6:9'},
      {t:'A oferta de manjares', c:'Os sacerdotes', ref:'Lv 6:16'},
      {t:'A oferta pela culpa', c:'Os sacerdotes', ref:'Lv 7:6'},
      {t:'O sacrifício pacífico', c:'O ofertante também', ref:'Lv 7:15'}]},
    {game:'ordem', prompt:'Ponha as leis na ordem do resumo final.', items:['Holocausto','Oferta de manjares','Expiação do pecado','Expiação da culpa','Consagrações','Sacrifício pacífico'], ref:'Lv 7:37', done:'Seis leis, um só altar. Tudo dado por Deus a Moisés no Sinai.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O fogo arderá continuamente sobre o altar; não se apagará', ref:'Lv 6:13'}
  ]}
 ],
 notes:{
  'fogo-continuo':{tipo:'teo', t:'Não se apagará', p:['O fogo do altar tinha vindo de Deus (Lv 9:24), e os sacerdotes deviam mantê-lo aceso para sempre, pondo lenha cada manhã (Lv 6:12-13). O holocausto da tarde queimava a noite toda até o da manhã: nunca havia um momento sem sacrifício diante de Deus.','Matthew Henry aplica: assim deve ser o fogo dos nossos santos afetos, o exercício da nossa fé e amor, da oração e do louvor, sem cessar. Paulo diz: não extingais o Espírito (1Ts 5:19), e orai sem cessar (1Ts 5:17).'], src:'Lv 6:8-13; 9:24; Rm 12:11; 1Ts 5:17-19; 2Tm 1:6; Matthew Henry, Comentário sobre Levítico 6.'},
  'porcao-sacerdotes':{tipo:'hist', t:'A porção dos sacerdotes', p:['Os sacerdotes não tinham terra própria; viviam das ofertas. Comiam o resto da oferta de manjares, a carne das ofertas pelo pecado e pela culpa, e recebiam o peito e a coxa das pacíficas (Lv 6:16-18,26; 7:6-10,31-34). Tudo era coisa santíssima, comida no lugar santo.','Quando o sangue era levado para dentro do santuário, a carne não podia ser comida: era queimada (Lv 6:30). Paulo usa esse sustento como exemplo: os que servem ao altar participam do altar (1Co 9:13-14).'], src:'Lv 6:14 – 7:10; Nm 18:8-20; 1Co 9:13-14; Hb 13:10.'},
  'limpo-comer':{tipo:'teo', t:'Comer estando imundo', p:['Quem comesse da oferta pacífica estando imundo seria extirpado do povo (Lv 7:20-21). A comunhão com Deus não podia ser tratada com descuido. Matthew Henry lembra que a razão principal de o sangue ser proibido era que Deus o tinha separado para a expiação.','Paulo aplica à Ceia do Senhor: examine-se o homem a si mesmo, e assim coma deste pão (1Co 11:27-29). Henry conclui que a obediência às leis de Cristo não pode ser menos necessária que às leis de Moisés.'], src:'Lv 7:19-27; 17:11; 1Co 11:27-32; Matthew Henry, Comentário sobre Levítico 7.'}
 },
 endTitle:'O fogo que não se apaga', endText:'Deus deu aos sacerdotes as leis de cada oferta. O fogo do altar devia arder continuamente e nunca se apagar. Os sacerdotes comiam no lugar santo a sua porção dos manjares e das ofertas pelo pecado e pela culpa, coisa santíssima. Quem comesse da oferta pacífica estando imundo seria extirpado. E o capítulo fecha com a lista: holocausto, manjares, pecado, culpa, consagrações e sacrifício pacífico.',
 events:[['A lei do holocausto','Lv 6:9'],['Lenha cada manhã','Lv 6:12'],['O fogo não se apagará','Lv 6:13'],['Coisa santíssima','Lv 6:17'],['Comer estando imundo','Lv 7:20'],['Esta é a lei','Lv 7:37']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não extingais o Espírito.','1Ts 5:19'],['Os que servem ao altar participam do altar.','1Co 9:13'],['Examine-se, pois, o homem a si mesmo, e assim coma deste pão.','1Co 11:28']]},
 promessa:{t:'O fogo de Deus não se apaga', ref:'Lv 6:13; Rm 12:11'},
 versiculo:{v:'O fogo arderá continuamente sobre o altar; não se apagará', ref:'Lv 6:13'},
 conversa:['O que o sacerdote fazia cada manhã no altar? (Lv 6:12)','Onde os sacerdotes comiam a sua porção? (Lv 6:16)','O que acontecia com quem comesse da oferta estando imundo? (Lv 7:20)'],
 read:'Leiam Levítico 6:8-13 e 2 Timóteo 1:6. Perguntem: como manter aceso o fogo da fé?',
 estudo:{
  leitura:'Levítico 6:8 – 7:38; Números 18:8-20; Romanos 12:11; 1 Coríntios 11:23-32; 1 Tessalonicenses 5:16-19',
  interpretar:[
   {q:'Por que o fogo do altar nunca podia se apagar?',
    ops:['Porque o sacrifício diante de Deus devia ser contínuo','Porque era difícil acender um fogo novo no deserto','Porque o povo se aquecia ali nas noites frias'],
    com:'O fogo arderá continuamente (Lv 6:13). O povo vivia sempre debaixo de um sacrifício aceito. Para nós, a obra de Cristo vale continuamente, e somos chamados a manter vivo o fervor (Rm 12:11).', refs:'Lv 6:12-13; Rm 12:11; Hb 7:25'},
   {q:'Por que os sacerdotes comiam parte das ofertas?',
    com:'Porque não tinham herança de terra: o Senhor era a sua herança, e eles viviam do altar (Nm 18:20). Comer a oferta pelo pecado também mostrava que o pecado fora tratado e aceito.', refs:'Lv 6:16,26; Nm 18:8-20; 1Co 9:13'},
   {q:'O que Levítico 7:20 ensina sobre a comunhão com Deus?',
    ops:['Que não se pode participar dela com descuido e impureza','Que a comunhão com Deus é só para quem nasceu em Israel','Que quem está limpo não precisa mais de sacrifício'],
    com:'Quem comesse estando imundo seria extirpado (Lv 7:20). Paulo aplica à Ceia: cada um se examine antes de participar (1Co 11:28).', refs:'Lv 7:20-21; 1Co 11:27-29'}
  ],
  comparar:{t:'o fogo', passagens:[
    {ref:'Lv 6:13', t:'O fogo arderá continuamente sobre o altar; não se apagará.'},
    {ref:'Rm 12:11', t:'Sede fervorosos no espírito, servindo ao Senhor.'},
    {ref:'2Tm 1:6', t:'Despertes o dom de Deus, que existe em ti.'}],
   q:'O que essas passagens mostram?',
   com:'O fogo do altar precisava de lenha toda manhã. A vida com Deus também precisa ser alimentada todos os dias.'},
  cristo:'O fogo do altar nunca se apagava, e sempre havia um sacrifício diante de Deus. Cristo ofereceu um único sacrifício que vale para sempre (Hb 10:14), e vive sempre para interceder por nós (Hb 7:25). Ele batiza com o Espírito Santo e com fogo (Mt 3:11), para que o nosso coração arda por ele.',
  aplicar:['Que "lenha" você precisa pôr toda manhã para manter acesa a vida com Deus: oração, Palavra, comunhão?','Antes da próxima Ceia do Senhor, examine o seu coração com calma.']
 }});

/* ===================== Lv 8 ===================== */
CAPS.push({...ERA, id:'lv-07', title:'Levítico 8: a consagração de Arão e seus filhos', ref:'Lv 8',
 scenes:[
  {place:'Toda a congregação à porta', ref:'Lv 8:1-9', bg:'tabernaculo', cue:'alianca', flags:{gente:[{...MOI, x:120},{...ARAO, x:190},...FILHOS]},
   hot:[{n:'lavou',x:200,y:240,label:'Lavados com água'}], beats:[
    {who:'O Senhor', t:'Toma a Arão e a seus filhos com ele, e as vestes, e o azeite da unção; e ajunta toda a congregação à porta da tenda da congregação.', ref:'Lv 8:2-3'},
    {nar:'Então, Moisés fez chegar Arão e seus filhos e os lavou com água. E vestiu Arão com a túnica, o manto, o éfode e o peitoral, e pôs a mitra com a lâmina de ouro, a coroa da santidade.', ref:'Lv 8:6-9'},
    {game:'lacuna', w:'água', ops:['vinho','óleo']},
    {game:'texto', q:'O que Moisés fez primeiro com Arão e seus filhos?', ops:['Lavou-os com água','Deu-lhes espadas','Mandou-os ao monte'], ref:'Lv 8:6', tip:'A purificação vinha antes das vestes.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O azeite sobre a cabeça', ref:'Lv 8:10-29', bg:'tabernaculo', cue:'sonho', flags:{fogo:true, gente:[{...MOI, x:150},{...ARAO, x:220}]},
   hot:[{n:'ungido',x:220,y:220,label:'Para santificá-lo'}], beats:[
    {nar:'Moisés ungiu o tabernáculo e tudo o que nele havia. E derramou do azeite da unção sobre a cabeça de Arão e ungiu-o, para santificá-lo.', ref:'Lv 8:10,12'},
    {game:'lacuna', w:'unção', ops:['guerra','colheita']},
    {nar:'Depois, ofereceu o novilho pelo pecado, o carneiro do holocausto e o carneiro da consagração; e pôs do sangue na orelha direita, no polegar da mão direita e no polegar do pé direito de Arão e de seus filhos.', ref:'Lv 8:14-24'},
    {game:'texto', q:'Onde Moisés pôs o sangue do carneiro da consagração?', ops:['Na orelha, no polegar da mão e no polegar do pé direitos','Na testa e no peito','Nas mãos e nos joelhos'], ref:'Lv 8:23-24', tip:'Ouvir, fazer, andar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Sete dias à porta da tenda', ref:'Lv 8:30-36', bg:'tabernaculo', cue:'abraao', flags:{gente:[{...ARAO, x:150},...FILHOS]},
   hot:[{n:'sete-dias',x:200,y:240,label:'Guardai a guarda do Senhor'}], beats:[
    {who:'Moisés', t:'Também da porta da tenda da congregação não saireis em sete dias, até ao dia em que se cumprirem os dias da vossa consagração.', ref:'Lv 8:33'},
    {game:'lacuna', w:'sete', ops:['três','quarenta']},
    {nar:'E Arão e seus filhos fizeram todas as coisas que o Senhor ordenara pela mão de Moisés.', ref:'Lv 8:36'},
    {game:'ordem', prompt:'Ponha a consagração em ordem.', items:['A congregação reunida à porta','Arão e os filhos lavados','Arão vestido','Arão ungido com azeite','Os sacrifícios oferecidos','O sangue na orelha, mão e pé','Sete dias à porta da tenda'], ref:'Lv 8', done:'Tudo o que Deus mandou em Êxodo 29 foi feito em Levítico 8, diante de todo o povo.'},
    {game:'quem', ops:['O Senhor','Moisés'], ref:'Lv 8', done:'O Senhor deu a ordem, e Moisés a cumpriu diante da congregação.', items:[
      {t:'Toma a Arão e a seus filhos com ele.', who:'O Senhor', ref:'Lv 8:2'},
      {t:'Da porta da tenda não saireis em sete dias.', who:'Moisés', ref:'Lv 8:33'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Derramou do azeite da unção sobre a cabeça de Arão e ungiu-o, para santificá-lo', ref:'Lv 8:12'}
  ]}
 ],
 notes:{
  lavou:{tipo:'hist', t:'Lavados com água', p:['Levítico 8 cumpre, passo a passo, o que Deus ordenou em Êxodo 29. A cerimônia foi pública: toda a congregação se ajuntou à porta da tenda (Lv 8:3-4). Primeiro, a água; depois, as vestes santas, peça por peça, até a coroa da santidade (Lv 8:6-9).','Sete vezes o capítulo repete que tudo foi feito "como o Senhor ordenara a Moisés" (Lv 8:4,9,13,17,21,29,36). O sacerdócio não era invenção humana: Deus chamou e Deus estabeleceu (Hb 5:4).'], src:'Êx 29:1-9; Lv 8:1-9; Hb 5:1-5.'},
  ungido:{tipo:'teo', t:'Para santificá-lo', p:['Moisés ungiu o tabernáculo e os utensílios, e derramou o azeite sobre a cabeça de Arão (Lv 8:10-12). O Salmo 133 lembra esse azeite descendo pela barba de Arão até a orla das suas vestes.','Matthew Henry diz que a unção de Arão era figura da unção de Cristo com o Espírito, que não lhe foi dado por medida (Jo 3:34). E acrescenta: todos os verdadeiros cristãos são consagrados para ser sacerdotes espirituais (1Pe 2:5).'], src:'Lv 8:10-12,30; Sl 133:2; Jo 3:34; At 10:38; 1Pe 2:5,9; Matthew Henry, Comentário sobre Levítico 8.'},
  'sete-dias':{tipo:'teo', t:'Guardai a guarda do Senhor', p:['A consagração durou sete dias, e os sacerdotes não podiam sair da porta da tenda (Lv 8:33-35). Era um tempo inteiro separado para Deus, antes de começarem a servir.','O próprio Arão, sumo sacerdote, precisou de sacrifício pelo pecado antes de servir (Lv 8:14). Hebreus mostra a diferença: Cristo não precisa oferecer sacrifício primeiro pelos seus próprios pecados, porque é santo, inocente e imaculado (Hb 7:26-27).'], src:'Lv 8:14,31-36; Hb 7:26-28.'}
 },
 endTitle:'Ungido para santificá-lo', endText:'Diante de toda a congregação, Moisés lavou Arão e seus filhos com água, vestiu Arão com as vestes santas e derramou o azeite da unção sobre a sua cabeça. Ofereceu o novilho pelo pecado, o holocausto e o carneiro da consagração, e pôs o sangue na orelha, no polegar da mão e no polegar do pé direitos dos sacerdotes. Por sete dias eles ficaram à porta da tenda, e fizeram tudo como o Senhor ordenara.',
 events:[['A congregação reunida','Lv 8:3'],['Lavados com água','Lv 8:6'],['As vestes santas','Lv 8:7-9'],['O azeite da unção','Lv 8:12'],['O sangue na orelha, mão e pé','Lv 8:23-24'],['Sete dias à porta','Lv 8:33']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Nenhum toma para si esta honra, senão o que é chamado por Deus, como Arão.','Hb 5:4'],['Porque nos convinha tal sumo sacerdote, santo, inocente, imaculado.','Hb 7:26'],['Vós também, como pedras vivas, sois edificados casa espiritual e sacerdócio santo.','1Pe 2:5']]},
 promessa:{t:'Deus chama, purifica e unge os que o servem', ref:'Lv 8:12; 1Pe 2:5'},
 versiculo:{v:'Derramou do azeite da unção sobre a cabeça de Arão e ungiu-o, para santificá-lo', ref:'Lv 8:12'},
 conversa:['O que Moisés fez primeiro com Arão e seus filhos? (Lv 8:6)','O que foi derramado sobre a cabeça de Arão? (Lv 8:12)','Quantos dias durou a consagração? (Lv 8:33)'],
 read:'Leiam Levítico 8:1-13 e Hebreus 7:23-28. Perguntem: em que Jesus é um sacerdote melhor que Arão?',
 estudo:{
  leitura:'Êxodo 29:1-37; Levítico 8; Salmo 133; Hebreus 5:1-10; Hebreus 7:23-28',
  interpretar:[
   {q:'Por que a consagração foi feita diante de toda a congregação?',
    ops:['Para que todos soubessem que Deus mesmo tinha escolhido os sacerdotes','Para que o povo pudesse votar e escolher quem seria o sumo sacerdote','Para que as outras tribos aprendessem a fazer a mesma cerimônia'],
    com:'Ajunta toda a congregação à porta da tenda (Lv 8:3). O povo viu que Arão não se fez sacerdote sozinho; foi chamado por Deus (Hb 5:4).', refs:'Lv 8:3-5; Nm 16:5; Hb 5:4'},
   {q:'Por que Arão precisou de um sacrifício pelo pecado antes de servir?',
    com:'Porque também era pecador (Lv 8:14; Hb 5:3). O sacerdote humano precisava ser perdoado antes de interceder pelos outros. Cristo não precisou disso, porque não tinha pecado (Hb 7:27).', refs:'Lv 8:14-17; Hb 5:3; 7:26-27'},
   {q:'O que o azeite derramado sobre Arão aponta?',
    ops:['A unção do Espírito Santo, plena em Cristo','A riqueza que os sacerdotes teriam em Canaã','A força física de que Arão ia precisar'],
    com:'Henry diz que era figura de Cristo ungido com o Espírito, sem medida (Jo 3:34). E os crentes recebem a unção do Santo (1Jo 2:20).', refs:'Lv 8:12; Jo 3:34; At 10:38; 1Jo 2:20'}
  ],
  comparar:{t:'o sacerdote', passagens:[
    {ref:'Lv 8:12', t:'Derramou do azeite da unção sobre a cabeça de Arão.'},
    {ref:'Hb 7:26', t:'Tal sumo sacerdote, santo, inocente, imaculado, separado dos pecadores.'},
    {ref:'Ap 1:6', t:'E nos fez reis e sacerdotes para Deus e seu Pai.'}],
   q:'O que essas passagens mostram?',
   com:'Arão foi ungido sumo sacerdote, mas precisava de perdão. Cristo é o sacerdote perfeito, e nos fez sacerdotes para Deus.'},
  cristo:'Arão foi lavado, vestido, ungido e marcado com sangue para servir, mas precisou de um sacrifício pelos seus próprios pecados. Jesus é o Sumo Sacerdote santo, inocente e imaculado (Hb 7:26), ungido com o Espírito sem medida (Jo 3:34). Ele não precisou de sacrifício por si, mas ofereceu a si mesmo por nós, e fez de nós sacerdócio santo (1Pe 2:5).',
  aplicar:['Ouvir, fazer, andar: o sangue tocou a orelha, a mão e o pé. Qual dessas áreas você precisa consagrar hoje?','Como você pode exercer o seu "sacerdócio" esta semana, orando pelos outros?']
 }});

/* ===================== Lv 9 ===================== */
CAPS.push({...ERA, id:'lv-08', title:'Levítico 9: o primeiro culto, a glória aparece', ref:'Lv 9',
 scenes:[
  {place:'No oitavo dia', ref:'Lv 9:1-7', bg:'tabernaculo', cue:'alianca', flags:{fogo:true, gente:[{...MOI, x:120},{...ARAO, x:190},...HEB.map((h,i) => ({...h, x:250 + i*55}))]},
   hot:[{n:'oitavo-dia',x:300,y:240,label:'A glória vos aparecerá'}], beats:[
    {nar:'E aconteceu, ao dia oitavo, que Moisés chamou Arão, e seus filhos, e os anciãos de Israel.', ref:'Lv 9:1'},
    {who:'Moisés', t:'Esta coisa que o Senhor ordenou fareis; e a glória do Senhor vos aparecerá.', ref:'Lv 9:6'},
    {game:'lacuna', w:'glória', ops:['chuva','festa']},
    {who:'Moisés', t:'Chega-te ao altar, e faze a tua expiação pelo pecado e o teu holocausto, e faze expiação por ti e pelo povo.', ref:'Lv 9:7'},
    {game:'texto', q:'O que Moisés prometeu se fizessem o que o Senhor ordenou?', ops:['Que a glória do Senhor lhes apareceria','Que ficariam ricos','Que voltariam ao Egito'], ref:'Lv 9:6', tip:'Obediência e presença.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Por ti e pelo povo', ref:'Lv 9:8-21', bg:'tabernaculo', cue:'sonho', flags:{fogo:true, gente:[{...ARAO, x:200},...FILHOS]},
   hot:[{n:'ordem-ofertas',x:200,y:250,label:'Primeiro o pecado, depois a paz'}], beats:[
    {nar:'Arão chegou-se ao altar e degolou o bezerro da expiação, que era por si mesmo. Depois ofereceu a oferta do povo: o bode da expiação, o holocausto, a oferta de manjares e o sacrifício pacífico.', ref:'Lv 9:8,15-18'},
    {game:'lacuna', w:'bezerro', ops:['leão','camelo']},
    {game:'classificar', prompt:'Por quem cada oferta foi feita?', cats:['Por Arão','Pelo povo'], ref:'Lv 9', done:'O sacerdote primeiro tratou do próprio pecado, depois do pecado do povo.', items:[
      {t:'O bezerro da expiação', c:'Por Arão', ref:'Lv 9:8'},
      {t:'O carneiro do holocausto de Arão', c:'Por Arão', ref:'Lv 9:12'},
      {t:'O bode da expiação', c:'Pelo povo', ref:'Lv 9:15'},
      {t:'O boi e o carneiro pacíficos', c:'Pelo povo', ref:'Lv 9:18'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O fogo saiu de diante do Senhor', ref:'Lv 9:22-24', bg:'tabernaculo', cue:'alianca', flags:{fogo:true, gloria:true, gente:[{...MOI, x:130},{...ARAO, x:190},...HEB.map((h,i) => ({...h, x:250 + i*55}))]},
   hot:[{n:'fogo-do-ceu',x:200,y:210,label:'O povo jubilou e caiu'}], beats:[
    {nar:'Depois, Arão levantou as suas mãos ao povo e os abençoou. Moisés e Arão entraram na tenda; e, saindo, abençoaram o povo; e a glória do Senhor apareceu a todo o povo.', ref:'Lv 9:22-23'},
    {set:{gloria:true}, nar:'Porque o fogo saiu de diante do Senhor e consumiu o holocausto e a gordura sobre o altar; o que vendo todo o povo, jubilou e caiu sobre as suas faces.', ref:'Lv 9:24'},
    {game:'lacuna', w:'jubilou', ops:['fugiu','dormiu']},
    {game:'ordem', prompt:'Ponha o primeiro culto em ordem.', items:['Moisés chama Arão no oitavo dia','Arão oferece por si mesmo','Arão oferece pelo povo','Arão levanta as mãos e abençoa','A glória aparece','O fogo consome o holocausto','O povo cai sobre o rosto'], ref:'Lv 9', done:'Do sacrifício à bênção, e da bênção à glória: o primeiro culto terminou em adoração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E a glória do Senhor apareceu a todo o povo', ref:'Lv 9:23'}
  ]}
 ],
 notes:{
  'oitavo-dia':{tipo:'teo', t:'A glória vos aparecerá', p:['Depois dos sete dias de consagração, no oitavo dia, os sacerdotes começaram a servir (Lv 9:1). Moisés deu a promessa: fazei o que o Senhor ordenou, e a glória do Senhor vos aparecerá (Lv 9:6).','O oitavo dia é o dia do recomeço, depois de uma semana completa: a circuncisão era no oitavo dia (Gn 17:12), e Jesus ressuscitou no primeiro dia da semana, o "oitavo" depois do sábado.'], src:'Gn 17:12; Lv 9:1-7; 14:10; Jo 20:1,26.'},
  'ordem-ofertas':{tipo:'teo', t:'Primeiro o pecado, depois a paz', p:['A ordem do primeiro culto é a ordem do evangelho: primeiro a oferta pelo pecado, depois o holocausto (a entrega), depois os manjares e, por fim, o sacrifício pacífico (a comunhão) (Lv 9:8-18).','E Arão ofereceu primeiro por si mesmo (Lv 9:8). Matthew Henry observa que nada sobe a Deus senão o que vem dele. Hebreus contrasta: Cristo não precisa, como os sumos sacerdotes, oferecer primeiro pelos seus pecados (Hb 7:27).'], src:'Lv 9:8-21; Hb 7:27; 9:7; Matthew Henry, Comentário sobre Levítico 9.'},
  'fogo-do-ceu':{tipo:'teo', t:'O povo jubilou e caiu', p:['Arão levantou as mãos e abençoou o povo (Lv 9:22), talvez com a bênção que Números registra: o Senhor te abençoe e te guarde (Nm 6:24-26). Henry diz que Arão só podia pedir a bênção; só Deus pode ordená-la.','Então saiu fogo de diante do Senhor e consumiu o holocausto (Lv 9:24). Deus aceitou o sacrifício. O povo jubilou e caiu sobre o rosto: alegria e reverência juntas. O mesmo aconteceu com Elias no Carmelo (1Rs 18:38-39) e com Salomão no templo (2Cr 7:1-3).'], src:'Lv 9:22-24; Nm 6:22-27; 1Rs 18:38-39; 2Cr 7:1-3; Lc 24:50-51; Matthew Henry, Comentário sobre Levítico 9.'}
 },
 endTitle:'A glória apareceu', endText:'No oitavo dia, Arão começou o seu serviço. Ofereceu primeiro por si mesmo e depois pelo povo: a expiação, o holocausto, os manjares e o sacrifício pacífico. Levantou as mãos e abençoou o povo. A glória do Senhor apareceu a todos, e um fogo saiu de diante do Senhor e consumiu o holocausto. O povo jubilou e caiu sobre o rosto.',
 events:[['No oitavo dia','Lv 9:1'],['A glória vos aparecerá','Lv 9:6'],['Arão oferece por si','Lv 9:8'],['A oferta do povo','Lv 9:15'],['Arão abençoa o povo','Lv 9:22'],['O fogo consome o holocausto','Lv 9:24']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E, levantando as suas mãos, os abençoou. E aconteceu que, abençoando-os ele, se apartou deles e foi elevado ao céu.','Lc 24:50-51'],['Que não necessitasse, como os sumos sacerdotes, de oferecer cada dia sacrifícios, primeiramente, por seus próprios pecados.','Hb 7:27'],['Sirvamos a Deus agradavelmente, com reverência e piedade; porque o nosso Deus é um fogo consumidor.','Hb 12:28-29']]},
 promessa:{t:'Deus aceita o sacrifício e mostra a sua glória', ref:'Lv 9:6,23-24'},
 versiculo:{v:'E a glória do Senhor apareceu a todo o povo', ref:'Lv 9:23'},
 conversa:['O que Moisés prometeu em Levítico 9:6?','Por quem Arão ofereceu primeiro? (Lv 9:8)','O que o povo fez quando o fogo consumiu o holocausto? (Lv 9:24)'],
 read:'Leiam Levítico 9:22-24 e Lucas 24:50-53. Perguntem: o que Jesus fez de parecido com Arão?',
 estudo:{
  leitura:'Levítico 9; Números 6:22-27; 1 Reis 18:36-39; Lucas 24:50-53; Hebreus 7:26-28',
  interpretar:[
   {q:'Qual foi a ordem das ofertas no primeiro culto?',
    ops:['Pelo pecado, holocausto, manjares e pacífica','Pacífica, manjares, holocausto e pelo pecado','Holocausto, pacífica, pelo pecado e manjares'],
    com:'Primeiro tratar do pecado, depois a entrega, depois a comunhão (Lv 9:8-18). Não há comunhão com Deus sem antes tratar o pecado.', refs:'Lv 9:8-21; 1Jo 1:7'},
   {q:'O que o fogo que saiu de diante do Senhor significou?',
    com:'Que Deus aceitou o sacrifício e o sacerdócio (Lv 9:24). Era um fogo de aprovação. E foi desse fogo que o altar devia arder continuamente (Lv 6:13).', refs:'Lv 6:13; 9:24; 1Rs 18:38; 2Cr 7:1'},
   {q:'Por que o povo "jubilou e caiu sobre as suas faces"?',
    ops:['Porque viu a glória de Deus com alegria e temor','Porque teve medo de morrer como os egípcios','Porque Moisés mandou todos se ajoelharem'],
    com:'Alegria e reverência juntas: é a resposta certa à presença de Deus. Hebreus diz: sirvamos a Deus agradavelmente, com reverência e piedade (Hb 12:28).', refs:'Lv 9:24; Sl 2:11; Hb 12:28-29'}
  ],
  comparar:{t:'mãos levantadas para abençoar', passagens:[
    {ref:'Lv 9:22', t:'Arão levantou as suas mãos ao povo e os abençoou.'},
    {ref:'Nm 6:24', t:'O Senhor te abençoe e te guarde.'},
    {ref:'Lc 24:50', t:'E, levantando as suas mãos, os abençoou.'}],
   q:'O que essas passagens mostram?',
   com:'Arão abençoou o povo depois do sacrifício. Jesus, depois da cruz e da ressurreição, levantou as mãos e abençoou os discípulos ao subir ao céu.'},
  cristo:'Arão ofereceu primeiro por si, depois pelo povo, e então levantou as mãos e abençoou. Jesus não precisou oferecer por si mesmo (Hb 7:27): ofereceu a si mesmo por nós, uma vez por todas. E, ao subir ao céu, levantou as mãos e abençoou os seus (Lc 24:50-51). Por ele, a glória de Deus nos aparece (2Co 4:6).',
  aplicar:['A sua adoração tem alegria e reverência juntas? Peça a Deus as duas.','Quem você pode abençoar hoje com uma palavra ou oração, como Arão abençoou o povo?']
 }});

/* ===================== Lv 10 ===================== */
CAPS.push({...ERA, id:'lv-09', title:'Levítico 10: Nadabe e Abiú, o fogo estranho', ref:'Lv 10',
 scenes:[
  {place:'Fogo estranho', ref:'Lv 10:1-2', bg:'santuario', cue:'luto', flags:{incenso:true, incX:200, gente:[{id:'nadabe',nm:'Nadabe',r:'laB',x:110},{id:'abiu',nm:'Abiú',r:'laD',x:300}]},
   hot:[{n:'fogo-estranho',x:200,y:300,label:'O que lhes não ordenara'}], beats:[
    {nar:'E os filhos de Arão, Nadabe e Abiú, tomaram cada um o seu incensário, e puseram neles fogo, e puseram incenso sobre ele, e trouxeram fogo estranho perante a face do Senhor, o que lhes não ordenara.', ref:'Lv 10:1'},
    {game:'lacuna', w:'estranho', ops:['santo','pequeno']},
    {nar:'Então, saiu fogo de diante do Senhor e os consumiu; e morreram perante o Senhor.', ref:'Lv 10:2'},
    {game:'texto', q:'Qual foi o pecado de Nadabe e Abiú?', ops:['Trouxeram fogo estranho, que o Senhor não ordenara','Fugiram do tabernáculo','Roubaram o ouro da arca'], ref:'Lv 10:1', tip:'Adoraram do jeito deles, não do jeito de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Arão calou-se', ref:'Lv 10:3-7', bg:'tabernaculo', cue:'luto', flags:{gente:[{...MOI, x:150},{...ARAO, x:230}]},
   hot:[{n:'calou',x:230,y:240,label:'Serei santificado'}], beats:[
    {who:'Moisés', t:'Isto é o que o Senhor falou, dizendo: Serei santificado naqueles que se cheguem a mim e serei glorificado diante de todo o povo.', ref:'Lv 10:3'},
    {nar:'Porém Arão calou-se.', ref:'Lv 10:3'},
    {game:'lacuna', w:'calou-se', ops:['gritou','fugiu']},
    {game:'texto', q:'Como Arão reagiu à morte dos filhos?', ops:['Calou-se','Revoltou-se contra Moisés','Saiu do sacerdócio'], ref:'Lv 10:3', tip:'Submissão silenciosa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Fazer diferença', ref:'Lv 10:8-20', bg:'tabernaculo', cue:'sonho', flags:{gente:[{...MOI, x:130},{...ARAO, x:200},{id:'eleazar',nm:'Eleazar',r:'laB',x:260},{id:'itamar',nm:'Itamar',r:'laD',x:310}]},
   hot:[{n:'diferenca',x:200,y:230,label:'O santo e o profano'}], beats:[
    {who:'O Senhor', t:'Vinho nem bebida forte tu e teus filhos contigo não bebereis, quando entrardes na tenda da congregação, para que não morrais; para fazer diferença entre o santo e o profano e entre o imundo e o limpo.', ref:'Lv 10:9-10'},
    {game:'lacuna', w:'diferença', ops:['festa','guerra']},
    {nar:'Moisés se irou porque o bode da expiação não fora comido. Arão respondeu que, depois do que lhe acontecera naquele dia, não teria sido aceito comê-lo. E, ouvindo isso Moisés, foi aceito aos seus olhos.', ref:'Lv 10:16-20'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Nadabe e Abiú trazem fogo estranho','Fogo sai de diante do Senhor','Serei santificado nos que se chegam a mim','Arão cala-se','Ordem: nada de vinho na tenda','Arão explica, e Moisés aceita'], ref:'Lv 10', done:'O dia mais alegre virou o dia mais triste, e Deus mostrou que a sua santidade é séria.'},
    {game:'quem', ops:['O Senhor','Moisés','Arão'], ref:'Lv 10', done:'Moisés lembrou a palavra de Deus, Arão se calou e depois falou com humildade, e o Senhor ensinou a fazer diferença entre o santo e o profano.', items:[
      {t:'Serei santificado naqueles que se cheguem a mim.', who:'Moisés', ref:'Lv 10:3'},
      {t:'Para fazer diferença entre o santo e o profano.', who:'O Senhor', ref:'Lv 10:10'},
      {t:'Seria aceito aos olhos do Senhor?', who:'Arão', ref:'Lv 10:19'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Serei santificado naqueles que se cheguem a mim', ref:'Lv 10:3'}
  ]}
 ],
 notes:{
  'fogo-estranho':{tipo:'teo', t:'O que lhes não ordenara', p:['No mesmo dia em que a glória apareceu, Nadabe e Abiú, filhos de Arão, trouxeram "fogo estranho", que o Senhor não ordenara (Lv 10:1). Talvez fogo de fora do altar, talvez na hora errada, talvez embriagados (Lv 10:9). O texto destaca só uma coisa: não foi o que Deus mandou.','O fogo que tinha saído de diante do Senhor para aceitar o sacrifício (Lv 9:24) agora saiu para julgar (Lv 10:2). Henry observa que morreram no próprio ato do pecado. Deus não aceita culto inventado pelo homem, por mais sincero que pareça.'], src:'Êx 30:9; Lv 9:24; 10:1-2; 16:1-2; Nm 3:4; Jo 4:23-24; Matthew Henry, Comentário sobre Levítico 10.'},
  calou:{tipo:'teo', t:'Serei santificado', p:['Moisés lembrou: serei santificado naqueles que se cheguem a mim (Lv 10:3). Quanto mais perto de Deus, maior a responsabilidade. E Arão calou-se. Henry diz que, com submissão silenciosa, ele reverenciou a justiça do golpe.','Os primos levaram os corpos para fora do arraial, e Arão e os filhos que restaram não podiam fazer o luto público, porque o azeite da unção estava sobre eles (Lv 10:4-7). O serviço a Deus vinha antes até da dor pessoal. O Salmo diz: emudeci; não abri a minha boca, porquanto tu o fizeste (Sl 39:9).'], src:'Lv 10:3-7; Jó 1:20-22; Sl 39:9; Hb 12:28-29; Matthew Henry, Comentário sobre Levítico 10.'},
  diferenca:{tipo:'teo', t:'O santo e o profano', p:['Logo depois, Deus proibiu os sacerdotes de beber vinho ao entrar na tenda, para que soubessem fazer diferença entre o santo e o profano, o imundo e o limpo, e para ensinar o povo (Lv 10:9-11). O sacerdote precisava estar lúcido para distinguir e ensinar.','O capítulo termina com uma conversa humana: Arão não comeu a oferta pelo pecado naquele dia de luto, e Moisés aceitou a explicação (Lv 10:16-20). Deus olha para o coração, não só para a forma.'], src:'Lv 10:8-20; Ez 22:26; 44:23; Ml 2:7; Ef 5:18.'}
 },
 endTitle:'Serei santificado', endText:'No dia da inauguração, Nadabe e Abiú trouxeram fogo estranho, que o Senhor não ordenara, e um fogo saiu de diante do Senhor e os consumiu. Moisés lembrou: serei santificado naqueles que se cheguem a mim. E Arão calou-se. Deus proibiu os sacerdotes de beber vinho ao entrar na tenda, para saberem fazer diferença entre o santo e o profano. Arão, no luto, não comeu a oferta, e Moisés aceitou a sua explicação.',
 events:[['Fogo estranho','Lv 10:1'],['Morreram perante o Senhor','Lv 10:2'],['Serei santificado','Lv 10:3'],['Arão calou-se','Lv 10:3'],['Nada de vinho na tenda','Lv 10:9'],['Fazer diferença','Lv 10:10']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Os verdadeiros adoradores adorarão o Pai em espírito e em verdade.','Jo 4:23'],['Sirvamos a Deus agradavelmente, com reverência e piedade; porque o nosso Deus é um fogo consumidor.','Hb 12:28-29'],['Não vos embriagueis com vinho... mas enchei-vos do Espírito.','Ef 5:18']]},
 promessa:{t:'Deus se mostra santo nos que se chegam a ele', ref:'Lv 10:3; Hb 12:28-29'},
 versiculo:{v:'Serei santificado naqueles que se cheguem a mim', ref:'Lv 10:3'},
 conversa:['O que Nadabe e Abiú trouxeram perante o Senhor? (Lv 10:1)','O que Arão fez depois? (Lv 10:3)','Por que os sacerdotes não podiam beber vinho na tenda? (Lv 10:9-10)'],
 read:'Leiam Levítico 10:1-11 e João 4:21-24. Perguntem: o que é adorar a Deus do jeito dele?',
 estudo:{
  leitura:'Levítico 10; Números 3:1-4; 2 Samuel 6:1-11; João 4:21-24; Hebreus 12:25-29',
  interpretar:[
   {q:'Por que um pecado aparentemente pequeno foi punido tão duramente?',
    ops:['Porque era desprezar a santidade de Deus logo no começo do culto','Porque os filhos de Arão eram jovens demais para o serviço sagrado','Porque Moisés já os tinha avisado três vezes sobre aquele mesmo erro'],
    com:'Trouxeram o que o Senhor "não ordenara" (Lv 10:1), justo no dia em que a glória apareceu. Deus estava ensinando, desde o início, que ele é santo e que o culto é do jeito dele. Algo parecido aconteceu com Uzá (2Sm 6:6-7) e com Ananias e Safira no começo da igreja (At 5:1-11).', refs:'Lv 10:1-3; 2Sm 6:6-7; At 5:1-11'},
   {q:'O que o silêncio de Arão ensina?',
    com:'Que diante da santidade de Deus, mesmo na dor mais profunda, a resposta certa é a humildade, e não a revolta. Arão não acusou Deus de injustiça (Lv 10:3). Jó também disse: o Senhor o deu e o Senhor o tomou (Jó 1:21).', refs:'Lv 10:3; Jó 1:20-22; Sl 39:9'},
   {q:'Por que era importante "fazer diferença entre o santo e o profano"?',
    ops:['Porque o sacerdote devia ensinar o povo a reconhecer o que é de Deus','Porque os sacerdotes não podiam morar perto das pessoas comuns do povo','Porque as coisas comuns eram más e deviam ser todas destruídas'],
    com:'Os sacerdotes deviam distinguir e ensinar (Lv 10:10-11). Ezequiel acusa os sacerdotes do seu tempo de não fazerem essa diferença (Ez 22:26).', refs:'Lv 10:10-11; Ez 22:26; 44:23'}
  ],
  comparar:{t:'o culto do jeito de Deus', passagens:[
    {ref:'Lv 10:1', t:'Trouxeram fogo estranho perante a face do Senhor, o que lhes não ordenara.'},
    {ref:'Jo 4:24', t:'Deus é Espírito, e importa que os que o adoram o adorem em espírito e em verdade.'},
    {ref:'Hb 12:28', t:'Sirvamos a Deus agradavelmente, com reverência e piedade.'}],
   q:'O que essas passagens mostram?',
   com:'Deus busca adoradores, mas do jeito dele: em espírito e em verdade, com reverência. Sinceridade sem obediência não basta.'},
  cristo:'Nadabe e Abiú se chegaram a Deus com fogo estranho e morreram. Nós só podemos nos aproximar de Deus pelo caminho que ele mesmo abriu: Jesus, o sacerdote e o sacrifício que Deus aceitou (Hb 10:19-22). Nele, o fogo consumidor não nos destrói, porque o juízo caiu sobre ele na cruz. Por isso o adoramos com gratidão e reverência (Hb 12:28-29).',
  aplicar:['Há algo na sua forma de adorar que é mais "do seu jeito" do que do jeito de Deus?','Em alguma dor, você consegue, como Arão, confiar na justiça de Deus em silêncio?']
 }});

/* ===================== Lv 11 ===================== */
CAPS.push({...ERA, id:'lv-10', title:'Levítico 11: limpo e imundo, os animais', ref:'Lv 11',
 scenes:[
  {place:'Unha fendida e que remói', ref:'Lv 11:1-8', bg:'tendas', cue:'sonho', flags:{ovelhas:true, gente:[{...MOI, x:130},{...ARAO, x:200},{id:'hebreus',nm:'Hebreu',x:270}]},
   hot:[{n:'unha-remoi',x:300,y:300,label:'Os dois sinais'}], beats:[
    {who:'O Senhor', t:'Estes são os animais que comereis de todos os animais que há sobre a terra: tudo o que tem unhas fendidas, e a fenda das unhas se divide em duas, e remói, entre os animais, aquilo comereis.', ref:'Lv 11:2-3'},
    {game:'lacuna', w:'remói', ops:['corre','voa']},
    {nar:'O camelo, o coelho e a lebre remoem, mas não têm a unha fendida; o porco tem a unha fendida, mas não remói. Esses vos serão imundos.', ref:'Lv 11:4-7'},
    {game:'texto', q:'Por que o porco era imundo?', ops:['Porque tem a unha fendida, mas não remói','Porque é pequeno','Porque vivia no Egito'], ref:'Lv 11:7', tip:'Faltava um dos dois sinais.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Nas águas, no ar e no chão', ref:'Lv 11:9-43', bg:'jordao', cue:'sonho', flags:{gente:[{...MOI, x:150},{id:'hebreus',nm:'Hebreu',x:230}]},
   hot:[{n:'aguas-aves',x:300,y:250,label:'Barbatanas e escamas'}], beats:[
    {nar:'De tudo o que há nas águas, tudo o que tem barbatanas e escamas comereis. Entre as aves, a águia, o corvo e a coruja seriam abominação. Dos insetos, só os gafanhotos.', ref:'Lv 11:9,13-22'},
    {game:'lacuna', w:'escamas', ops:['penas','chifres']},
    {game:'classificar', prompt:'Limpo ou imundo?', cats:['Limpo','Imundo'], ref:'Lv 11', done:'A lei separava o que Israel comia do que os outros povos comiam: cada refeição lembrava que eram povo separado.', items:[
      {t:'O boi e a ovelha', c:'Limpo', ref:'Lv 11:3; Dt 14:4'},
      {t:'O porco', c:'Imundo', ref:'Lv 11:7'},
      {t:'O peixe com barbatanas e escamas', c:'Limpo', ref:'Lv 11:9'},
      {t:'A águia e o corvo', c:'Imundo', ref:'Lv 11:13-15'},
      {t:'O gafanhoto', c:'Limpo', ref:'Lv 11:22'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Sede santos, porque eu sou santo', ref:'Lv 11:44-47', bg:'tendas', cue:'alianca', flags:{gente:[{...MOI, x:130},...HEB.map((h,i) => ({...h, x:210 + i*60}))]},
   hot:[{n:'sede-santos',x:300,y:240,label:'Porque eu sou santo'}], beats:[
    {who:'O Senhor', t:'Porque eu sou o Senhor, vosso Deus; portanto, vós vos santificareis e sereis santos, porque eu sou santo.', ref:'Lv 11:44'},
    {game:'lacuna', w:'santo', ops:['forte','rico']},
    {who:'O Senhor', t:'Porque eu sou o Senhor, que vos faço subir da terra do Egito, para que eu seja vosso Deus, e para que sejais santos.', ref:'Lv 11:45'},
    {game:'ordem', prompt:'Ponha os grupos do capítulo em ordem.', items:['Os animais da terra','Os das águas','As aves','Os insetos','Os que se arrastam','Sede santos, porque eu sou santo'], ref:'Lv 11', done:'Da terra ao ar, tudo termina num mesmo motivo: o Deus que tirou o povo do Egito é santo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Sereis santos, porque eu sou santo', ref:'Lv 11:44'}
  ]}
 ],
 notes:{
  'unha-remoi':{tipo:'hist', t:'Os dois sinais', p:['Para os animais da terra, a regra tinha dois sinais: unha fendida e ruminar (Lv 11:3). Faltando um, o animal era imundo: o camelo e a lebre remoem mas não têm unha fendida; o porco tem unha fendida mas não remói (Lv 11:4-7).','Muitas explicações foram dadas: higiene, ligação com cultos pagãos, ordem da criação. O texto não diz qual; diz só que vinha do Senhor. Para Israel, comer era também obedecer e lembrar a quem pertenciam.'], src:'Lv 11:1-8; Dt 14:3-8; Is 65:4; 66:17.'},
  'aguas-aves':{tipo:'teo', t:'Barbatanas e escamas', p:['Nas águas, só o que tinha barbatanas e escamas; das aves, eram imundas as de rapina e as que comem carniça; dos insetos alados, só os gafanhotos e semelhantes (Lv 11:9-23). João Batista comia gafanhotos e mel silvestre (Mt 3:4).','Matthew Henry escreve que quem quer ser guardado de um pecado deve evitar as tentações e a aproximação dele. As leis do limpo e do imundo treinavam o povo a pensar em santidade em cada refeição.'], src:'Lv 11:9-43; Dt 14:9-20; Mt 3:4; Matthew Henry, Comentário sobre Levítico 11.'},
  'sede-santos':{tipo:'teo', t:'Porque eu sou santo', p:['O motivo de todas essas leis é dito no fim: sereis santos, porque eu sou santo (Lv 11:44-45). E Deus liga isso ao êxodo: eu vos fiz subir do Egito para ser o vosso Deus. Henry diz que o Senhor redimiu e chamou o seu povo para que seja santo, como ele é santo.','Jesus declarou puros todos os alimentos, dizendo que o que contamina o homem é o que sai do coração (Mc 7:18-23). Pedro viu um lençol com animais imundos e ouviu: não faças tu comum ao que Deus purificou, lição sobre os gentios (At 10:9-16,28). Mas o chamado permanece: Pedro cita Levítico 11:44 para a igreja: sede santos, porque eu sou santo (1Pe 1:15-16).'], src:'Lv 11:44-47; Mc 7:18-23; At 10:9-16,28; 1Pe 1:15-16; Matthew Henry, Comentário sobre Levítico 11.'}
 },
 endTitle:'Sede santos', endText:'Deus ensinou quais animais Israel podia comer. Da terra, os que têm unha fendida e remoem; das águas, os que têm barbatanas e escamas; das aves, não as de rapina; dos insetos, os gafanhotos. O porco, o camelo e a águia eram imundos. E o motivo de tudo: eu sou o Senhor que vos tirei do Egito; sereis santos, porque eu sou santo.',
 events:[['Unha fendida e que remói','Lv 11:3'],['O porco é imundo','Lv 11:7'],['Barbatanas e escamas','Lv 11:9'],['As aves imundas','Lv 11:13'],['Os gafanhotos','Lv 11:22'],['Sede santos','Lv 11:44']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Como é santo aquele que vos chamou, sede vós também santos em toda a vossa maneira de viver.','1Pe 1:15'],['Assim, declarava puros todos os alimentos.','Mc 7:19'],['Não faças tu comum ao que Deus purificou.','At 10:15']]},
 promessa:{t:'O Deus santo faz do seu povo um povo santo', ref:'Lv 11:44-45; 1Pe 1:15-16'},
 versiculo:{v:'Sereis santos, porque eu sou santo', ref:'Lv 11:44'},
 conversa:['Quais eram os dois sinais dos animais limpos da terra? (Lv 11:3)','Que peixes podiam ser comidos? (Lv 11:9)','Qual é o motivo dado em Levítico 11:44?'],
 read:'Leiam Levítico 11:44-47 e 1 Pedro 1:13-19. Perguntem: o que significa ser santo hoje?',
 estudo:{
  leitura:'Levítico 11; Marcos 7:14-23; Atos 10:9-16,28; 1 Pedro 1:13-19',
  interpretar:[
   {q:'Qual é o motivo principal das leis do limpo e do imundo?',
    ops:['Que Israel fosse santo, porque Deus é santo','Que Israel não adoecesse com carne estragada','Que Israel vendesse os animais aos vizinhos'],
    com:'Sereis santos, porque eu sou santo (Lv 11:44). As leis separavam Israel das nações e ensinavam, em cada refeição, que eles pertenciam a um Deus santo.', refs:'Lv 11:44-45; 20:24-26'},
   {q:'Por que os cristãos não seguem essas leis de comida?',
    com:'Jesus declarou puros todos os alimentos e mostrou que a impureza vem do coração (Mc 7:18-23). Em Atos 10, Deus usou os animais imundos para ensinar que os gentios também são purificados em Cristo (At 10:28).', refs:'Mc 7:18-23; At 10:9-16,28; Rm 14:14'},
   {q:'Se as leis de comida passaram, o que continua?',
    ops:['O chamado a ser santo em toda a maneira de viver','A obrigação de separar os pratos da casa','A proibição de sentar à mesa com gentios'],
    com:'Pedro cita Levítico 11:44 para a igreja: sede vós também santos em toda a vossa maneira de viver (1Pe 1:15-16). A santidade passou da mesa para o coração e a vida inteira.', refs:'1Pe 1:15-16; 2Co 7:1'}
  ],
  comparar:{t:'sede santos', passagens:[
    {ref:'Lv 11:44', t:'Sereis santos, porque eu sou santo.'},
    {ref:'Mc 7:20', t:'O que sai do homem, isso contamina o homem.'},
    {ref:'1Pe 1:16', t:'Sede santos, porque eu sou santo.'}],
   q:'O que essas passagens mostram?',
   com:'O chamado à santidade não mudou. O que mudou foi o lugar: não mais na comida, mas no coração, purificado por Cristo.'},
  cristo:'As leis do limpo e do imundo separavam Israel das nações. Jesus declarou puros todos os alimentos (Mc 7:19) e derrubou a parede de separação entre judeus e gentios (Ef 2:14). Ele nos purifica de dentro para fora e nos chama, como Levítico chamava Israel: sede santos, porque eu sou santo (1Pe 1:16).',
  aplicar:['O que "sai do seu coração" e contamina a sua vida? Leve isso a Cristo.','Em que área da sua "maneira de viver" Deus está chamando você à santidade?']
 }});

})();
