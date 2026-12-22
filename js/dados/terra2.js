/* Era 3 — A terra e os juízes (aprofundamento): Acã e Ai, Gibeom e o sol parado, Débora e Baraque,
   e "cada um fazia o que parecia reto aos seus olhos" (Jz 17–21).
   Base: o texto (ARC de perto); Matthew Henry (domínio público) nas citações; Woudstra (Josué, NICOT),
   Block (Juízes, Rute, NAC) e Hubbard (Rute, NICOT) como leitura de apoio, sempre em paráfrase e com crédito. */
window.CAPS = window.CAPS || [];
(function(){
const JOSUE = {id:'josue', nm:'Josué', r:'laE'};
const DEBORA = {id:'debora', nm:'Débora', k:'woman', r:'laB'}, BARAQUE = {id:'baraque', nm:'Baraque', r:'laC'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:120},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:280}];
const ERA = {era:'terra', eraName:'A terra e os juízes'};

/* ===================== Acã e o vale de Acor (Js 7–8) ===================== */
CAPS.push({...ERA, id:'aca', title:'Acã e o vale de Acor', ref:'Js 7–8',
 scenes:[
  {place:'Israel pecou', ref:'Js 7:1-12', bg:'gibeom', cue:'luto', flags:{ai:true, gente:[{...JOSUE, x:150},{id:'anciao',nm:'Ancião',k:'old',r:'laD',x:220}]},
   hot:[{n:'anatema',x:300,y:300,label:'O anátema'}], beats:[
    {nar:'E prevaricaram os filhos de Israel no anátema; porque Acã, filho de Carmi, tomou do anátema, e a ira do Senhor se acendeu contra os filhos de Israel.', ref:'Js 7:1'},
    {nar:'Três mil homens subiram contra Ai, mas fugiram diante dos homens de Ai, e o coração do povo se derreteu e se tornou como água.', ref:'Js 7:4-5'},
    {game:'lacuna', w:'água', ops:['pedra','fogo']},
    {nar:'Josué rasgou as suas vestes e se prostrou em terra sobre o seu rosto perante a arca do Senhor até à tarde, ele e os anciãos de Israel.', ref:'Js 7:6'},
    {who:'O Senhor', t:'Levanta-te! Por que estás prostrado assim sobre o teu rosto? Israel pecou.', ref:'Js 7:10-11'},
    {game:'texto', q:'Por que Israel foi derrotado em Ai?', ops:['Porque Acã tomou do anátema, e Israel pecou','Porque Ai era mais forte que Jericó','Porque Josué não orou'], ref:'Js 7:1,11', tip:'O problema não estava no inimigo de fora.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Vi, cobicei e tomei', ref:'Js 7:13-26', bg:'gibeom', cue:'luto', flags:{pedras:true, gente:[{...JOSUE, x:150},{id:'aca',nm:'Acã',r:'laA',x:250}]},
   hot:[{n:'acor',x:110,y:300,label:'Vale de Acor'}], beats:[
    {who:'Josué', t:'Filho meu, dá, peço-te, glória ao Senhor, Deus de Israel, e faze confissão perante ele; e declara-me agora o que fizeste; não mo encubras.', ref:'Js 7:19'},
    {who:'Acã', t:'Vi entre os despojos uma boa capa babilônica, e duzentos siclos de prata, e uma cunha de ouro; e cobicei-os, e tomei-os; e eis que estão escondidos na terra, no meio da minha tenda.', ref:'Js 7:21'},
    {game:'ordem', prompt:'Ponha os passos do pecado de Acã em ordem.', items:['Vi','Cobicei','Tomei','Escondi'], ref:'Js 7:21', done:'O pecado começou no olho, passou ao coração, chegou à mão e terminou escondido. Como no Éden (Gn 3:6).'},
    {nar:'Todo o Israel o apedrejou, e levantaram sobre ele um grande montão de pedras; por isso o nome daquele lugar se chamou o vale de Acor.', ref:'Js 7:25-26'},
    {game:'lacuna', w:'Acor', ops:['Escol','Siló']},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ai e o altar no Ebal', ref:'Js 8:1-35', bg:'gibeom', cue:'alianca', flags:{ai:true, fumaca:true, gente:[{...JOSUE, x:160}, ...POVO]},
   hot:[{n:'ebal-altar',x:200,y:250,label:'A lei lida no Ebal'}], beats:[
    {who:'O Senhor', t:'Não temas e não te espantes; toma contigo toda a gente de guerra, e levanta-te, sobe a Ai; olha que te tenho dado na tua mão o rei de Ai.', ref:'Js 8:1'},
    {nar:'Josué pôs uma emboscada atrás da cidade; os homens de Ai saíram, e a emboscada entrou e pôs fogo na cidade, e a fumaça subia ao céu.', ref:'Js 8:12-20'},
    {nar:'Então, Josué edificou um altar ao Senhor no monte Ebal e leu todas as palavras da lei, a bênção e a maldição, perante toda a congregação, com as mulheres, os meninos e os estrangeiros.', ref:'Js 8:30-35'},
    {game:'lacuna', w:'altar', ops:['muro','palácio']},
    {game:'quem', ops:['O Senhor','Josué','Acã'], ref:'Js 7–8', done:'O Senhor revela o pecado, Josué chama à confissão, e Acã confessa tarde demais.', items:[
      {t:'Israel pecou.', who:'O Senhor', ref:'Js 7:11'},
      {t:'Dá glória ao Senhor e faze confissão perante ele.', who:'Josué', ref:'Js 7:19'},
      {t:'Vi... e cobicei-os, e tomei-os.', who:'Acã', ref:'Js 7:21'},
      {t:'Não temas e não te espantes.', who:'O Senhor', ref:'Js 8:1'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Vi, e cobicei-os, e tomei-os; e eis que estão escondidos', ref:'Js 7:21'}
  ]}
 ],
 notes:{
  anatema:{tipo:'teo', t:'O anátema', p:['Jericó era "anátema": tudo nela era consagrado ao Senhor, para destruição ou para o tesouro da casa do Senhor (Js 6:17-19). Acã tomou para si o que pertencia a Deus.','O pecado de um homem trouxe derrota a todo o povo: "Israel pecou" (Js 7:11). Matthew Henry comenta que o amor do mundo é a raiz de amargura mais difícil de arrancar. Paulo usa a mesma ideia ao falar da igreja: um pouco de fermento faz levedar toda a massa (1Co 5:6).'], src:'Js 6:17-19; 7:1-12; 1Co 5:6-8; Matthew Henry, Comentário sobre Josué 7.'},
  acor:{tipo:'teo', t:'Vale de Acor', p:['Acor quer dizer "perturbação". Josué disse a Acã: por que nos turbaste? O Senhor te turbará neste dia (Js 7:25). O montão de pedras ficou como lembrança.','Mas Deus promete transformar esse lugar: dar-lhe-ei o vale de Acor por porta de esperança (Os 2:15); e o vale de Acor será lugar de repouso de vacas (Is 65:10). Na cruz, o castigo que traz a paz caiu sobre Cristo (Is 53:5), e a perturbação vira porta de esperança.'], src:'Js 7:24-26; Os 2:14-15; Is 65:10; Is 53:5.'},
  'ebal-altar':{tipo:'teo', t:'A lei lida no Ebal', p:['Depois da vitória, Josué não continuou a guerra: levou o povo até os montes Ebal e Gerizim, edificou um altar e leu toda a lei, como Moisés tinha mandado (Dt 27:2-8; Js 8:30-35).','Woudstra, no seu comentário sobre Josué (NICOT), mostra que o livro inteiro gira em torno da promessa da terra feita aos patriarcas. A terra é dom de Deus, recebida dentro da aliança e da obediência à lei, não pela força do povo.'], src:'Dt 27:1-26; Js 8:30-35; M. H. Woudstra, The Book of Joshua (NICOT, 1981).'}
 },
 endTitle:'Porta de esperança', endText:'Acã viu, cobiçou, tomou e escondeu, e Israel foi derrotado em Ai. O pecado foi confessado e julgado no vale de Acor. Depois o Senhor deu Ai a Josué, e o povo ouviu toda a lei no monte Ebal.',
 events:[['Acã toma do anátema','Js 7:1'],['Derrota em Ai','Js 7:4-5'],['Josué prostrado diante da arca','Js 7:6'],['Vi, cobicei e tomei','Js 7:21'],['O vale de Acor','Js 7:26'],['A lei lida no monte Ebal','Js 8:30-35']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Cada um é tentado, quando atraído e engodado pela sua própria concupiscência.','Tg 1:14'],['Um pouco de fermento faz levedar toda a massa.','1Co 5:6'],['Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar.','1Jo 1:9']]},
 promessa:{t:'Deus faz do vale de Acor uma porta de esperança', ref:'Js 7:26; Os 2:15'},
 versiculo:{v:'Vi, e cobicei-os, e tomei-os; e eis que estão escondidos', ref:'Js 7:21'},
 conversa:['Por que Israel perdeu em Ai depois de vencer Jericó? (Js 7:1,11)','Quais foram os passos do pecado de Acã? (Js 7:21)','O que Deus promete fazer com o vale de Acor? (Os 2:15)'],
 read:'Leiam Josué 7:19-26 e Tiago 1:13-15. Perguntem: como o pecado cresce, e como sair dele?',
 estudo:{
  leitura:'Josué 7–8; Deuteronômio 27; Oséias 2:14-15; Tiago 1:13-15; 1 João 1:7-9',
  interpretar:[
   {q:'Os passos de Acã foram: vi, cobicei, tomei e escondi (Js 7:21). Que outra história da Bíblia segue o mesmo caminho?',
    ops:['Eva diante da árvore no Éden','Davi diante do gigante Golias','Jonas diante da cidade de Nínive'],
    com:'Vendo a mulher que aquela árvore era boa... e desejável... tomou do seu fruto (Gn 3:6). Matthew Henry nota que o pecado de Acã começou no olho, como o de Eva. Tiago descreve o mesmo caminho: a concupiscência, havendo concebido, dá à luz o pecado (Tg 1:14-15).', refs:'Gn 3:6; Js 7:21; Tg 1:14-15'},
   {q:'Por que o pecado de um só homem trouxe derrota para todo o Israel?',
    com:'Porque Israel era um só povo diante de Deus, em aliança. Deus disse: Israel pecou (Js 7:11). No corpo de Cristo também, o pecado escondido de um afeta todos (1Co 5:6; 12:26). Mas o mesmo princípio vale para o bem: pela obediência de um, muitos serão feitos justos (Rm 5:19).', refs:'Js 7:1,11; 1Co 5:6; 12:26; Rm 5:12-19'},
   {q:'O que Josué pediu a Acã antes do juízo?',
    ops:['Que desse glória ao Senhor e confessasse','Que fugisse da cidade antes do amanhecer','Que pagasse em dobro o que tinha roubado'],
    com:'Filho meu, dá glória ao Senhor... e faze confissão perante ele (Js 7:19). Confessar é dar razão a Deus. Acã confessou, mas só depois de ser descoberto. Para nós, a promessa é: se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar (1Jo 1:9).', refs:'Js 7:19-21; Sl 32:3-5; 1Jo 1:9'}
  ],
  comparar:{t:'o vale de Acor', passagens:[
    {ref:'Js 7:26', t:'Por isso o nome daquele lugar se chamou o vale de Acor.'},
    {ref:'Os 2:15', t:'Dar-lhe-ei o vale de Acor por porta de esperança.'},
    {ref:'Is 53:5', t:'O castigo que nos traz a paz estava sobre ele.'}],
   q:'O que essas passagens mostram?',
   com:'O lugar do juízo vira porta de esperança. Deus não apaga o pecado fingindo que ele não existe: o juízo cai. Em Cristo, o juízo caiu sobre ele, e por isso há esperança para quem confessa.'},
  cristo:'Acã escondeu o pecado, e a perturbação caiu sobre ele no vale de Acor. Cristo não tinha pecado escondido, mas levou o nosso: o castigo que nos traz a paz estava sobre ele (Is 53:5). Por isso o vale de Acor vira porta de esperança (Os 2:15). Quem confessa a ele encontra perdão (1Jo 1:9).',
  aplicar:['Vi, cobicei, tomei, escondi. Em qual desses passos você costuma ser tentado? O que pode fazer para parar no primeiro?','Há algo "escondido na tenda" que você precisa confessar a Deus hoje?']
 }});

/* ===================== Gibeom e o sol parado (Js 9–10) ===================== */
CAPS.push({...ERA, id:'gibeom', title:'Gibeom e o dia em que o sol parou', ref:'Js 9–10',
 scenes:[
  {place:'Pão seco e sapatos velhos', ref:'Js 9:1-27', bg:'tendas', cue:'sonho', flags:{gente:[{...JOSUE, x:120},{id:'gibeonita',nm:'Gibeonita',k:'old',r:'laD',x:240},{id:'gibeonita',nm:'Gibeonita',r:'laB',x:290}]},
   hot:[{n:'conselho',x:200,y:250,label:'Sem pedir conselho'}], beats:[
    {nar:'Os moradores de Gibeom vieram com sacos velhos, odres rotos, sapatos remendados e pão seco e bolorento, como quem vinha de terra muito distante.', ref:'Js 9:3-5'},
    {who:'Os gibeonitas', t:'Teus servos vieram de uma terra mui distante, por causa do nome do Senhor, teu Deus.', ref:'Js 9:9'},
    {nar:'Os homens de Israel tomaram da sua provisão e não pediram conselho à boca do Senhor. Josué fez paz com eles e um concerto de lhes deixar a vida.', ref:'Js 9:14-15'},
    {game:'lacuna', w:'conselho', ops:['pão','dinheiro']},
    {game:'texto', q:'Qual foi o erro de Israel com os gibeonitas?', ops:['Não pediram conselho à boca do Senhor','Não deram pão a eles','Atacaram Gibeom à noite'], ref:'Js 9:14', tip:'Julgaram pelo que viram.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Sol, detém-te', ref:'Js 10:1-14', bg:'gibeom', cue:'abraao', flags:{sol:true, granizo:true, gente:[{...JOSUE, x:200}]},
   hot:[{n:'sol-parado',x:300,y:240,label:'O sol e a lua'}], beats:[
    {nar:'Cinco reis dos amorreus subiram contra Gibeom, e os gibeonitas mandaram pedir socorro a Josué. Josué subiu de Gilgal e andou toda a noite.', ref:'Js 10:5-9'},
    {nar:'O Senhor os conturbou diante de Israel e lançou sobre eles do céu grandes pedras; e foram mais os que morreram das pedras da saraiva do que os que os filhos de Israel mataram à espada.', ref:'Js 10:10-11'},
    {who:'Josué', t:'Sol, detém-te em Gibeom, e tu, lua, no vale de Aijalom.', ref:'Js 10:12'},
    {game:'lacuna', w:'Sol', ops:['Mar','Vento']},
    {nar:'E o sol se deteve, e a lua parou. E não houve dia semelhante a este, nem antes nem depois dele, ouvindo o Senhor assim a voz de um homem; porque o Senhor pelejava por Israel.', ref:'Js 10:13-14'},
    {game:'texto', q:'Segundo Josué 10:14, quem pelejava por Israel?', ops:['O Senhor','Os gibeonitas','Os cinco reis'], ref:'Js 10:14', tip:'A vitória não era da espada de Israel.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Toda a terra tomou', ref:'Js 10:40-42; 11:23', bg:'hebrom', cue:'alianca', flags:{gente:[{...JOSUE, x:200}, ...POVO]},
   hot:[{n:'gibeom-lugar',x:270,y:270,label:'Gibeom'}], beats:[
    {nar:'Josué tomou de uma vez todos estes reis e as suas terras, porquanto o Senhor, Deus de Israel, pelejava por Israel.', ref:'Js 10:42'},
    {nar:'Assim Josué tomou toda esta terra, conforme tudo o que o Senhor tinha dito a Moisés, e a deu em herança aos filhos de Israel. E a terra repousou da guerra.', ref:'Js 11:23'},
    {game:'lacuna', w:'repousou', ops:['tremeu','secou']},
    {game:'quem', ops:['Os gibeonitas','Josué','O Senhor'], ref:'Js 9–10', done:'Os gibeonitas enganam, Josué cumpre a palavra dada, e o Senhor peleja.', items:[
      {t:'Teus servos vieram de uma terra mui distante.', who:'Os gibeonitas', ref:'Js 9:9'},
      {t:'Sol, detém-te em Gibeom.', who:'Josué', ref:'Js 10:12'},
      {t:'Não os temas, porque os tenho dado na tua mão.', who:'O Senhor', ref:'Js 10:8'}]},
    {game:'ordem', prompt:'Ponha a história de Gibeom em ordem.', items:['Os gibeonitas chegam com pão seco','Israel faz concerto sem consultar o Senhor','Cinco reis atacam Gibeom','Josué anda a noite toda','Saraiva e o sol parado'], ref:'Js 9–10', done:'Mesmo depois de um erro, Josué cumpriu a palavra dada, e o Senhor pelejou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Porque o Senhor pelejava por Israel', ref:'Js 10:14'}
  ]}
 ],
 notes:{
  conselho:{tipo:'teo', t:'Sem pedir conselho', p:['Os líderes examinaram o pão seco e os odres rotos, mas não pediram conselho à boca do Senhor (Js 9:14). Julgaram pelo que os olhos viam.','Mesmo assim, o juramento foi mantido, porque foi feito em nome do Senhor (Js 9:19-20). Séculos depois, Deus castigou Saul por quebrar esse concerto (2Sm 21:1-2). E os gibeonitas, rachadores de lenha para a casa do Senhor (Js 9:27), acabaram perto do altar. Estavam entre os que voltaram do exílio (Ne 3:7).'], src:'Js 9:14-27; 2Sm 21:1-2; Pv 3:5-6; Ne 3:7.'},
  'sol-parado':{tipo:'hist', t:'O sol e a lua', p:['O texto cita o Livro do Reto (Js 10:13), uma coleção antiga de cantos de guerra também citada em 2Sm 1:18. Os intérpretes discutem como o milagre aconteceu: o dia prolongado, a luz mantida, ou a parada do sol e da lua na visão de quem estava em Gibeom.','O texto destaca outra coisa: não houve dia como aquele, em que o Senhor ouviu assim a voz de um homem (Js 10:14). Matthew Henry nota que os mais fracos, que acabaram de confiar no Senhor, têm tanto direito à proteção dele quanto os que o servem há muito tempo. Josué marchou a noite toda para defender justamente os gibeonitas.'], src:'Js 10:12-14; 2Sm 1:18; Hc 3:11; Matthew Henry, Comentário sobre Josué 10.'},
  'gibeom-lugar':{tipo:'hist', t:'Gibeom', p:['Gibeom é identificada com el-Jib, cerca de 9 km a noroeste de Jerusalém. Escavações (J. B. Pritchard, anos 1950) encontraram um grande poço escavado na rocha e alças de jarros com o nome "Gibeom".','Ali Salomão ofereceu mil holocaustos e pediu sabedoria (1Rs 3:4-9). A cidade que entrou em Israel por engano virou lugar de culto e de oração.'], src:'Js 9:3; 2Sm 2:13; 1Rs 3:4-9.'}
 },
 endTitle:'O Senhor pelejava', endText:'Os gibeonitas enganaram Israel com pão seco, porque o povo não consultou o Senhor. Mas Josué cumpriu a palavra dada: quando cinco reis atacaram Gibeom, marchou a noite toda, e o Senhor mandou saraiva e deteve o sol.',
 events:[['Os gibeonitas com pão seco','Js 9:5'],['Não pediram conselho ao Senhor','Js 9:14'],['Cinco reis contra Gibeom','Js 10:5'],['A saraiva do céu','Js 10:11'],['Sol, detém-te em Gibeom','Js 10:12'],['A terra repousou da guerra','Js 11:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Se algum de vós tem falta de sabedoria, peça-a a Deus.','Tg 1:5'],['Se Deus é por nós, quem será contra nós?','Rm 8:31'],['Seja, porém, o vosso falar: Sim, sim; não, não.','Mt 5:37']]},
 promessa:{t:'O Senhor peleja pelo seu povo', ref:'Js 10:14,42; Êx 14:14'},
 versiculo:{v:'Porque o Senhor pelejava por Israel', ref:'Js 10:14'},
 conversa:['Como os gibeonitas enganaram Israel? (Js 9:3-14)','Por que Josué foi defender Gibeom? (Js 9:19; 10:6-9)','O que fez aquele dia ser único? (Js 10:14)'],
 read:'Leiam Josué 9:14 e 10:12-14, e depois Provérbios 3:5-6. Perguntem: em que decisões eu preciso consultar o Senhor?',
 estudo:{
  leitura:'Josué 9–11; Provérbios 3:5-6; 2 Samuel 21:1-2; Tiago 1:5; Romanos 8:31-39',
  interpretar:[
   {q:'O que Josué 9:14 ensina sobre tomar decisões?',
    ops:['Que é preciso consultar o Senhor, não só os próprios olhos','Que nunca se deve fazer aliança com quem vem de longe','Que é preciso decidir depressa, antes que os outros mudem'],
    com:'Tomaram da sua provisão e não pediram conselho à boca do Senhor (Js 9:14). As provas pareciam boas. Provérbios diz: confia no Senhor de todo o teu coração e não te estribes no teu próprio entendimento (Pv 3:5). Tiago: se algum de vós tem falta de sabedoria, peça-a a Deus (Tg 1:5).', refs:'Js 9:14; Pv 3:5-6; Tg 1:5'},
   {q:'Josué foi enganado. Por que mesmo assim ele defendeu Gibeom?',
    com:'Porque o juramento tinha sido feito em nome do Senhor (Js 9:19). Quebrar a palavra seria desonrar esse nome. Deus honrou a fidelidade de Josué com uma das maiores vitórias da conquista. Séculos depois, quando Saul quebrou esse concerto, houve juízo (2Sm 21:1). O Salmo 15:4 louva quem jura com dano seu e não muda.', refs:'Js 9:19-20; 10:6-14; 2Sm 21:1-2; Sl 15:4'},
   {q:'Segundo Josué 10:14, o que tornou aquele dia único?',
    ops:['O Senhor ouviu assim a voz de um homem e pelejou por Israel','O Senhor fez o dia ficar mais curto para dar descanso aos soldados','O Senhor mandou o povo parar de lutar e voltar para o Egito'],
    com:'Não houve dia semelhante a este... ouvindo o Senhor assim a voz de um homem; porque o Senhor pelejava por Israel (Js 10:14). O milagre não glorifica Josué, mas o Deus que ouve oração e luta pelo seu povo.', refs:'Js 10:12-14; Êx 14:14; Rm 8:31'}
  ],
  comparar:{t:'o Senhor peleja', passagens:[
    {ref:'Êx 14:14', t:'O Senhor pelejará por vós, e vos calareis.'},
    {ref:'Js 10:14', t:'O Senhor pelejava por Israel.'},
    {ref:'Cl 2:15', t:'Despojando os principados e potestades, os expôs publicamente e deles triunfou em si mesmo.'}],
   q:'O que essas passagens mostram?',
   com:'Do mar Vermelho a Gibeom, a vitória é do Senhor. Na cruz, Cristo venceu os poderes que nos escravizavam. O povo de Deus luta, mas confia em quem peleja por ele.'},
  cristo:'Os gibeonitas eram de fora, merecedores de juízo, e entraram por um concerto. Quando foram atacados, Josué marchou a noite toda para salvá-los. Em Cristo, os que estavam longe são aproximados (Ef 2:13), e ele é fiel ao seu concerto mesmo quando nós falhamos (2Tm 2:13). Na cruz, ele pelejou e triunfou por nós (Cl 2:15).',
  aplicar:['Que decisão você está para tomar olhando só para "o pão seco"? Separe um tempo para pedir conselho ao Senhor.','Josué cumpriu a palavra mesmo com prejuízo. Há uma promessa que você fez e precisa cumprir?']
 }});

/* ===================== Débora e Baraque (Jz 4–5) ===================== */
CAPS.push({...ERA, id:'debora', title:'Débora, Baraque e Jael', ref:'Jz 4–5',
 scenes:[
  {place:'Debaixo da palmeira', ref:'Jz 4:1-10', bg:'tabor', cue:'sonho', flags:{palmeira:true, gente:[{...DEBORA, x:250},{...BARAQUE, x:160}]},
   hot:[{n:'carros-ferro',x:120,y:300,label:'Novecentos carros'}], beats:[
    {nar:'Os filhos de Israel tornaram a fazer o que parecia mal aos olhos do Senhor, e o Senhor os vendeu em mão de Jabim, rei de Canaã, que tinha novecentos carros de ferro e os oprimiu vinte anos.', ref:'Jz 4:1-3'},
    {nar:'Débora, mulher profetisa, julgava a Israel naquele tempo. Ela habitava debaixo das palmeiras de Débora, entre Ramá e Betel.', ref:'Jz 4:4-5'},
    {game:'lacuna', w:'palmeiras', ops:['muralhas','tendas']},
    {who:'Débora', t:'Porventura o Senhor, Deus de Israel, não deu ordem, dizendo: Vai, e atrai gente ao monte Tabor?', ref:'Jz 4:6'},
    {who:'Baraque', t:'Se fores comigo, irei; porém, se não fores comigo, não irei.', ref:'Jz 4:8'},
    {game:'texto', q:'Quem Deus mandou chamar para levar o povo ao monte Tabor?', ops:['Baraque','Sísera','Jabim'], ref:'Jz 4:6', tip:'Débora transmitiu a ordem a ele.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O ribeiro de Quisom', ref:'Jz 4:14-22; 5:20-21', bg:'tabor', cue:'abraao', flags:{carros:true, chuva:true, gente:[{...BARAQUE, x:120}]},
   hot:[{n:'tabor-lugar',x:90,y:290,label:'Monte Tabor'}], beats:[
    {who:'Débora', t:'Levanta-te, porque este é o dia em que o Senhor tem dado a Sísera na tua mão; porventura o Senhor não saiu diante de ti?', ref:'Jz 4:14'},
    {nar:'Baraque desceu do monte Tabor, e o Senhor derrotou Sísera, todos os seus carros e todo o seu exército a fio de espada diante de Baraque.', ref:'Jz 4:15'},
    {nar:'Desde os céus pelejaram; até as estrelas, desde os lugares dos seus cursos, pelejaram contra Sísera. O ribeiro de Quisom os arrastou.', ref:'Jz 5:20-21'},
    {game:'lacuna', w:'Quisom', ops:['Jordão','Nilo']},
    {game:'map', map:'canaa', at:'betel', to:'tabor', route:['betel'], note:'tabor-lugar', prompt:'Débora julgava entre Ramá e Betel. Para que monte Baraque levou os dez mil homens?', tip:'Um monte redondo no norte, na beira do vale de Jezreel.', ok:'O monte Tabor: dali Baraque desceu contra os carros de Sísera (Jz 4:6,14).', wrong:'Não é ali: procure mais ao norte, perto do vale de Jezreel.', ref:'Jz 4:6'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A tenda de Jael e o cântico', ref:'Jz 4:17-24; 5:1-31', bg:'tabor', cue:'alianca', flags:{tenda:true, palmeira:true, gente:[{...DEBORA, x:150},{...BARAQUE, x:220}]},
   hot:[{n:'cantico-debora',x:200,y:250,label:'O cântico de Débora'}], beats:[
    {nar:'Sísera fugiu a pé para a tenda de Jael, mulher de Héber, o queneu. Ela o cobriu, e, quando ele dormia, cravou-lhe uma estaca da tenda na fonte.', ref:'Jz 4:17-21'},
    {nar:'Assim, Deus, naquele dia, sujeitou a Jabim, rei de Canaã, diante dos filhos de Israel.', ref:'Jz 4:23'},
    {who:'Débora', t:'Louvai ao Senhor pela vingança de Israel, quando o povo se ofereceu voluntariamente.', ref:'Jz 5:2'},
    {game:'lacuna', w:'voluntariamente', ops:['à força','por dinheiro']},
    {game:'quem', ops:['Débora','Baraque'], ref:'Jz 4–5', done:'Débora traz a palavra de Deus; Baraque obedece, mesmo hesitante, e entra na lista da fé (Hb 11:32).', items:[
      {t:'Vai, e atrai gente ao monte Tabor.', who:'Débora', ref:'Jz 4:6'},
      {t:'Se fores comigo, irei.', who:'Baraque', ref:'Jz 4:8'},
      {t:'Porventura o Senhor não saiu diante de ti?', who:'Débora', ref:'Jz 4:14'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Porventura o Senhor não saiu diante de ti?', ref:'Jz 4:14'}
  ]}
 ],
 notes:{
  'carros-ferro':{tipo:'hist', t:'Novecentos carros', p:['Carros de guerra eram a arma mais temida da época, fortes no vale plano de Jezreel. Israel, nos montes, não tinha nada parecido (Jz 1:19; 4:3).','Mas o cântico de Débora conta que o céu pelejou: a chuva encheu o ribeiro de Quisom, a planície virou lama, e os carros ficaram presos (Jz 5:4,20-21). Matthew Henry diz que os carros eram o orgulho e a confiança de Sísera. Uns confiam em carros, e outros em cavalos, mas nós faremos menção do nome do Senhor (Sl 20:7).'], src:'Jz 1:19; 4:3,13-15; 5:4,20-21; Sl 20:7; Matthew Henry, Comentário sobre Juízes 4.'},
  'tabor-lugar':{tipo:'hist', t:'Monte Tabor', p:['Um monte arredondado e isolado, de cerca de 575 m, na beira norte do vale de Jezreel. Do alto, Baraque via a planície onde estavam os carros.','Débora julgava mais ao sul, debaixo da sua palmeira, entre Ramá e Betel (Jz 4:5). O Tabor também aparece no Salmo 89:12: o Tabor e o Hermom jubilam em teu nome.'], src:'Jz 4:5-6,12-14; Sl 89:12.'},
  'cantico-debora':{tipo:'teo', t:'O cântico de Débora', p:['Juízes 5 é um dos poemas mais antigos da Bíblia. Débora louva o Senhor, que marcha desde Seir, e louva também o povo que se ofereceu voluntariamente (Jz 5:2,9). Algumas tribos não vieram, e o cântico lembra isso (Jz 5:16-17).','Daniel Block, no seu comentário a Juízes e Rute (NAC), mostra que o livro vai mostrando um Israel cada vez mais parecido com os cananeus. Neste ciclo ainda há uma profetisa fiel e um povo que se oferece. O cântico termina: os que o amam sejam como o sol quando sai na sua força (Jz 5:31).'], src:'Jz 5:1-31; Hb 11:32; D. I. Block, Judges, Ruth (NAC, 1999).'}
 },
 endTitle:'O Senhor saiu diante de ti', endText:'Jabim oprimia Israel com novecentos carros de ferro. Débora, profetisa e juíza, chamou Baraque ao monte Tabor. O Senhor desbaratou Sísera junto ao ribeiro de Quisom, Jael o matou na sua tenda, e Débora cantou ao Senhor.',
 events:[['Jabim e os carros de ferro','Jz 4:3'],['Débora julga debaixo da palmeira','Jz 4:4-5'],['Baraque no monte Tabor','Jz 4:6'],['O Senhor desbarata Sísera','Jz 4:15'],['Jael e a estaca da tenda','Jz 4:21'],['O cântico de Débora','Jz 5:1']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E que mais direi? Faltar-me-ia o tempo contando de Gideão, e de Baraque, e de Sansão, e de Jefté.','Hb 11:32'],['Se Deus é por nós, quem será contra nós?','Rm 8:31'],['Deus escolheu as coisas fracas deste mundo para confundir as fortes.','1Co 1:27']]},
 promessa:{t:'O Senhor sai à frente do seu povo e derruba os carros do inimigo', ref:'Jz 4:14-15; Sl 20:7'},
 versiculo:{v:'Porventura o Senhor não saiu diante de ti?', ref:'Jz 4:14'},
 conversa:['Por que Israel tinha medo de Jabim? (Jz 4:3)','O que Baraque disse a Débora, e o que isso mostra? (Jz 4:8)','Como o céu e o ribeiro pelejaram contra Sísera? (Jz 5:20-21)'],
 read:'Leiam Juízes 4:4-16 e o Salmo 20:7. Perguntem: em que "carros de ferro" as pessoas confiam hoje?',
 estudo:{
  leitura:'Juízes 4–5; Salmo 20; Hebreus 11:32-34; 1 Coríntios 1:26-31',
  interpretar:[
   {q:'Débora era profetisa e juíza. De onde vinha a autoridade dela?',
    ops:['Da palavra do Senhor que ela transmitia','Do seu casamento com um juiz famoso','Da vitória que teve numa guerra anterior'],
    com:'Débora não disse "eu ordeno", mas: porventura o Senhor, Deus de Israel, não deu ordem? (Jz 4:6). O povo subia a ela para juízo (Jz 4:5) porque ela trazia a palavra de Deus. Matthew Henry a descreve como instruída pelo Espírito de Deus, e diz que ela julgava como a boca de Deus para o povo.', refs:'Jz 4:4-6,14; 2Tm 3:16-17'},
   {q:'Baraque disse: se não fores comigo, não irei (Jz 4:8). Mesmo assim, Hebreus 11:32 o coloca entre os heróis da fé. Por quê?',
    com:'Porque, apesar da hesitação, ele creu na palavra e desceu do monte contra novecentos carros com gente a pé (Jz 4:14). A fé verdadeira pode começar fraca. Deus não escolheu o mais forte, mas o que obedeceu. Pela fé... da fraqueza tiraram forças (Hb 11:34).', refs:'Jz 4:8-16; Hb 11:32-34'},
   {q:'Segundo o cântico de Débora (Jz 5:20-21), quem venceu os carros de Sísera?',
    ops:['O Senhor, que fez o céu e o ribeiro pelejarem','Os soldados de Baraque, que tinham carros melhores','A tribo de Rúben, que chegou no fim da batalha'],
    com:'Desde os céus pelejaram... o ribeiro de Quisom os arrastou (Jz 5:20-21). A chuva fez a planície virar lama, e a força de Sísera, os carros, virou a sua fraqueza. Deus escolheu as coisas fracas deste mundo para confundir as fortes (1Co 1:27).', refs:'Jz 4:15; 5:4,20-21; 1Co 1:26-29'}
  ],
  comparar:{t:'em que confiar', passagens:[
    {ref:'Jz 4:3', t:'Novecentos carros de ferro, e oprimia os filhos de Israel.'},
    {ref:'Sl 20:7', t:'Uns confiam em carros, e outros em cavalos, mas nós faremos menção do nome do Senhor.'},
    {ref:'2Co 12:9', t:'O meu poder se aperfeiçoa na fraqueza.'}],
   q:'O que essas passagens mostram?',
   com:'Os carros de ferro pareciam invencíveis. O salmo ensina a confiar no nome do Senhor, e Paulo descobre que o poder de Cristo se aperfeiçoa na fraqueza.'},
  cristo:'Débora trouxe a palavra de Deus, e Baraque desceu do monte com fé. O Senhor saiu diante deles e venceu os carros de ferro. Cristo é a Palavra que veio até nós (Jo 1:14) e o Capitão da nossa salvação (Hb 2:10). Ele vai à frente do seu povo e esmagou a cabeça do inimigo (Gn 3:15). Jael, que feriu a cabeça de Sísera, é um pequeno eco dessa promessa.',
  aplicar:['Qual é o seu "carro de ferro", aquilo que parece impossível de vencer? Leia Juízes 4:14 e ore com essa pergunta: o Senhor não saiu diante de mim?','Débora louvou quem se ofereceu voluntariamente (Jz 5:2). Em que serviço na igreja ou na família você pode se oferecer?']
 }});

/* ===================== Cada um fazia o que parecia reto (Jz 17–21) ===================== */
CAPS.push({...ERA, id:'sem-rei', title:'Não havia rei: cada um fazia o que parecia reto', ref:'Jz 17–21',
 scenes:[
  {place:'A casa de deuses de Mica', ref:'Jz 17:1-13', bg:'tendas', cue:'luto', flags:{gente:[{id:'mica',nm:'Mica',r:'laA',x:140},{id:'levita',nm:'O levita',r:'laE',x:260}]},
   hot:[{n:'aos-olhos',x:200,y:250,label:'Aos seus olhos'}], beats:[
    {nar:'Havia um homem da montanha de Efraim cujo nome era Mica. Ele roubou mil e cem siclos de prata da sua mãe e depois os devolveu; e a mãe mandou fazer deles uma imagem de escultura.', ref:'Jz 17:1-4'},
    {nar:'Mica tinha uma casa de deuses, fez um éfode e terafins e consagrou um de seus filhos para que lhe fosse por sacerdote.', ref:'Jz 17:5'},
    {nar:'Naqueles dias, não havia rei em Israel; cada qual fazia o que parecia reto aos seus olhos.', ref:'Jz 17:6'},
    {game:'lacuna', w:'olhos', ops:['pais','reis']},
    {who:'Mica', t:'Agora sei que o Senhor me fará bem, porquanto tenho um levita por sacerdote.', ref:'Jz 17:13'},
    {game:'texto', q:'O que estava errado na religião de Mica?', ops:['Ele adorava o Senhor do seu próprio jeito, com imagens e um sacerdote contratado','Ele não acreditava em nenhum deus','Ele morava longe de Siló'], ref:'Jz 17:3-13', tip:'Ele até usava o nome do Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Dã e o crime de Gibeá', ref:'Jz 18:1; 19:1-30', bg:'luto', cue:'luto', flags:{gente:[{id:'povo',nm:'Israelita',r:'laC',x:200}]},
   hot:[{n:'cananizacao',x:200,y:260,label:'Como os cananeus'}], beats:[
    {nar:'A tribo de Dã buscou herança para si, levou as imagens de Mica e o levita, e pôs a imagem de escultura em Dã por todos os dias que a casa de Deus esteve em Siló.', ref:'Jz 18:1,30-31'},
    {nar:'Em Gibeá de Benjamim, homens da cidade cometeram contra a concubina de um levita um crime tão terrível como o de Sodoma, e ela morreu.', ref:'Jz 19:22-28'},
    {nar:'Todo o que via isso dizia: Nunca tal se fez, nem se viu desde o dia em que os filhos de Israel subiram da terra do Egito até ao dia de hoje.', ref:'Jz 19:30'},
    {game:'lacuna', w:'Egito', ops:['Sinai','Moabe']},
    {game:'texto', q:'O crime de Gibeá lembrava o pecado de que cidade antiga?', ops:['Sodoma','Jericó','Babel'], ref:'Jz 19:22; Gn 19:4-5', tip:'Compare os homens que cercaram a casa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Israel chora em Betel', ref:'Jz 20:1 – 21:25', bg:'betel', cue:'luto', flags:{gente:POVO},
   hot:[{n:'rei-falta',x:280,y:270,label:'Precisavam de um rei'}], beats:[
    {nar:'As tribos subiram contra Benjamim, e a tribo quase foi destruída. Então o povo veio a Betel, ficou ali até à tarde perante Deus e levantou a sua voz com grande choro.', ref:'Jz 20:46-48; 21:2'},
    {nar:'Naqueles dias, não havia rei em Israel; porém cada um fazia o que parecia reto aos seus olhos.', ref:'Jz 21:25'},
    {game:'lacuna', w:'rei', ops:['pão','templo']},
    {game:'ordem', prompt:'Ponha o fim de Juízes em ordem.', items:['Mica faz uma imagem','O levita vira sacerdote de Mica','Dã leva as imagens para o norte','O crime de Gibeá','A guerra contra Benjamim','O povo chora em Betel'], ref:'Jz 17–21', done:'Do ídolo em casa à guerra entre irmãos: quando cada um faz o que quer, tudo desmorona.'},
    {game:'classificar', prompt:'Isto foi obra de Deus ou do povo?', cats:['Deus','O povo'], ref:'Jz 2; 17–21', done:'O povo caía sempre de novo; Deus seguia levantando libertadores e preparava um rei.', items:[
      {t:'Levantou juízes que os livraram', c:'Deus', ref:'Jz 2:16'},
      {t:'Fez uma casa de deuses', c:'O povo', ref:'Jz 17:5'},
      {t:'Fazia o que parecia reto aos seus olhos', c:'O povo', ref:'Jz 21:25'},
      {t:'Se compadecia do gemido deles', c:'Deus', ref:'Jz 2:18'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não havia rei em Israel; cada um fazia o que parecia reto aos seus olhos', ref:'Jz 21:25'}
  ]}
 ],
 notes:{
  'aos-olhos':{tipo:'teo', t:'Aos seus olhos', p:['A frase aparece quatro vezes no fim de Juízes (Jz 17:6; 18:1; 19:1; 21:25). Mica usava o nome do Senhor, mas adorava do seu jeito: imagem de prata, éfode, terafins e um sacerdote pago (Jz 17:3-13).','Matthew Henry comenta que, quando cada um fazia o que era reto aos seus olhos, logo fazia o que era mau aos olhos do Senhor. Moisés tinha avisado: não fareis... cada qual tudo o que bem parece aos seus olhos (Dt 12:8). Provérbios: há caminho que ao homem parece direito, mas o fim dele são os caminhos da morte (Pv 14:12).'], src:'Dt 12:8; Jz 17:6; 21:25; Pv 14:12; Matthew Henry, Comentário sobre Juízes 17.'},
  cananizacao:{tipo:'teo', t:'Como os cananeus', p:['Daniel Block, no seu comentário a Juízes e Rute (NAC, 1999), lê o livro como a história da "cananização" de Israel. Primeiro o povo falha em expulsar os cananeus (Jz 1:1 – 3:6). Depois vêm os ciclos de apostasia e livramento (Jz 3:7 – 16:31). O clímax mostra até onde chegou: Israel ficou igual a Canaã (Jz 17–21).','O crime de Gibeá repete, quase palavra por palavra, o de Sodoma (Gn 19). O povo que devia ser luz se tornou igual às nações. Block resume a mensagem do livro assim: quanto mais escuro o coração humano, mais brilhante a luz da graça de Deus.'], src:'Gn 19:1-11; Jz 1:1 – 3:6; 19:22-30; D. I. Block, Judges, Ruth (NAC, 1999).'},
  'rei-falta':{tipo:'teo', t:'Precisavam de um rei', p:['Juízes termina com uma ferida aberta: não havia rei. O livro não pede qualquer rei, mas um rei que levasse o povo a fazer o que é reto aos olhos do Senhor (Dt 17:14-20).','Logo depois, Rute, que se passa nos mesmos dias (Rt 1:1), termina com o nome de Davi (Rt 4:22). E de Davi viria o Rei que reina no coração: o seu reino não terá fim (Lc 1:32-33).'], src:'Dt 17:14-20; Jz 21:25; Rt 1:1; 4:22; 1Sm 16:7; Lc 1:32-33.'}
 },
 endTitle:'Não havia rei', endText:'No fim de Juízes, Mica fez uma imagem e contratou um sacerdote, Dã levou os ídolos para o norte, e em Gibeá aconteceu um crime como o de Sodoma. Israel chorou em Betel. Não havia rei, e cada um fazia o que parecia reto aos seus olhos.',
 events:[['A imagem de Mica','Jz 17:4'],['Cada um fazia o que parecia reto','Jz 17:6'],['Dã leva as imagens','Jz 18:30'],['O crime de Gibeá','Jz 19:22'],['Israel chora em Betel','Jz 21:2'],['Não havia rei em Israel','Jz 21:25']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não há um justo, nem um sequer.','Rm 3:10'],['Onde o pecado abundou, superabundou a graça.','Rm 5:20'],['Reinará eternamente na casa de Jacó, e o seu Reino não terá fim.','Lc 1:33']]},
 promessa:{t:'Deus prepara um rei segundo o seu coração', ref:'Jz 21:25; Rt 4:22; 1Sm 13:14'},
 versiculo:{v:'Não havia rei em Israel; cada um fazia o que parecia reto aos seus olhos', ref:'Jz 21:25'},
 conversa:['Que frase se repete no fim de Juízes? (Jz 17:6; 21:25)','O que estava errado na religião de Mica? (Jz 17:3-13)','O que o povo precisava, segundo o fim do livro? (Jz 21:25)'],
 read:'Leiam Juízes 17:6 e 21:25, e depois Provérbios 14:12. Perguntem: onde eu tenho feito o que parece reto aos meus olhos?',
 estudo:{
  leitura:'Deuteronômio 12:8; 17:14-20; Juízes 17–21; Provérbios 14:12; Romanos 3:10-24; 5:20',
  interpretar:[
   {q:'Mica disse: agora sei que o Senhor me fará bem (Jz 17:13). Por que ele estava enganado?',
    ops:['Porque achava que Deus aprovaria um culto inventado por ele','Porque o levita tinha mentido sobre a sua família e era de outra tribo','Porque a sua mãe tinha pegado de volta a prata que lhe dera'],
    com:'Mica usava o nome do Senhor, mas fez imagem, éfode e terafins e contratou um sacerdote, tudo contra a lei (Êx 20:4; Dt 12:8). Achou que a presença de um levita garantia a bênção. Matthew Henry nota que quem se agrada das próprias ilusões, quando algo favorece o seu caminho, logo pensa que Deus está contente com ele.', refs:'Êx 20:4; Dt 12:8; Jz 17:3-13; Jo 4:23-24'},
   {q:'Por que o crime de Gibeá é tão chocante no livro?',
    com:'Porque o povo de Deus repetiu o pecado de Sodoma (Gn 19; Jz 19:22). Daniel Block mostra que esse é o ponto mais baixo da "cananização" de Israel: o povo ficou igual às nações que devia expulsar. Sem Deus como rei do coração, até o povo da aliança cai no fundo do poço.', refs:'Gn 19:4-11; Jz 19:22-30; Rm 3:10-18'},
   {q:'O que Juízes 21:25 mostra que o povo precisava?',
    ops:['Um rei que os levasse a fazer o que é reto aos olhos do Senhor','Um juiz mais forte que Sansão, para vencer os filisteus em todas as guerras','Uma lei nova, já que a de Moisés não servia mais para aquele tempo'],
    com:'Não havia rei em Israel; cada um fazia o que parecia reto aos seus olhos (Jz 21:25). Deuteronômio 17 já previa um rei que lesse a lei todos os dias. Davi seria um rei segundo o coração de Deus (1Sm 13:14), e de Davi viria Cristo, que muda o coração.', refs:'Dt 17:14-20; Jz 21:25; 1Sm 13:14; Lc 1:32-33'}
  ],
  comparar:{t:'aos olhos de quem', passagens:[
    {ref:'Jz 21:25', t:'Cada um fazia o que parecia reto aos seus olhos.'},
    {ref:'Dt 12:28', t:'Fazendo o que é bom e reto aos olhos do Senhor, teu Deus.'},
    {ref:'Pv 3:7', t:'Não sejas sábio a teus próprios olhos; teme ao Senhor e aparta-te do mal.'}],
   q:'O que essas passagens mostram?',
   com:'A pergunta é sempre aos olhos de quem. Juízes mostra o que acontece quando cada um decide por si. Deuteronômio e Provérbios chamam o povo a viver diante dos olhos do Senhor.'},
  cristo:'Juízes termina na escuridão: cada um fazia o que queria, e o povo ficou igual a Canaã. Mas onde o pecado abundou, superabundou a graça (Rm 5:20). Deus preparava um rei em Belém, nos mesmos dias (Rt 1:1; 4:22). Cristo, o Filho de Davi, é o Rei que reina no coração, e o seu Reino não terá fim (Lc 1:33).',
  aplicar:['Em que área da sua vida você tem feito "o que parece reto aos seus olhos" em vez de perguntar o que Deus diz?','Mica achou que um sacerdote garantia a bênção. Há algo religioso em que você confia mais do que no próprio Senhor?']
 }});

/* ===================== Jefté (Jz 10:6 – 12:7) ===================== */
const JEFTE = {id:'jefte', nm:'Jefté', r:'laA'};
CAPS.push({...ERA, id:'jefte', title:'Jefté e o voto', ref:'Jz 10:6 – 12:7',
 scenes:[
  {place:'O filho rejeitado', ref:'Jz 10:6-16; 11:1-11', bg:'tendas', cue:'luto', flags:{gente:[{...JEFTE, x:140},{id:'anciao',nm:'Ancião de Gileade',k:'old',r:'laD',x:250}]},
   hot:[{n:'angustia-deus',x:200,y:250,label:'A alma do Senhor'}], beats:[
    {nar:'Os filhos de Israel tornaram a fazer o que parecia mal aos olhos do Senhor e serviram aos baalins e a Astarote, e deixaram o Senhor. Os amonitas os oprimiram dezoito anos.', ref:'Jz 10:6-8'},
    {who:'O Senhor', t:'Andai e clamai aos deuses que escolhestes; que eles vos livrem no tempo do vosso aperto.', ref:'Jz 10:14'},
    {nar:'E tiraram os deuses alheios do meio de si e serviram ao Senhor; então, se angustiou a sua alma por causa da desgraça de Israel.', ref:'Jz 10:16'},
    {game:'lacuna', w:'angustiou', ops:['alegrou','esqueceu']},
    {nar:'Jefté, o gileadita, era homem valente, filho de uma prostituta. Os seus irmãos o expulsaram de casa, e ele habitou na terra de Tobe. Quando os amonitas atacaram, os anciãos de Gileade foram buscá-lo.', ref:'Jz 11:1-5'},
    {who:'Jefté', t:'Porventura, não me aborrecestes a mim e não me expulsastes da casa de meu pai? Por que, pois, agora viestes a mim, quando estais em aperto?', ref:'Jz 11:7'},
    {game:'texto', q:'Por que os irmãos expulsaram Jefté?', ops:['Porque era filho de outra mulher, uma prostituta','Porque ele roubou a herança','Porque ele serviu a Baal'], ref:'Jz 11:1-2', tip:'Ele não escolheu a sua origem.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor, que é juiz, julgue', ref:'Jz 11:12-33', bg:'mispe', cue:'abraao', flags:{gente:[{...JEFTE, x:200}]},
   hot:[{n:'voto-jefte',x:280,y:260,label:'O voto'}], beats:[
    {nar:'Jefté mandou mensageiros ao rei dos amonitas e contou a história: Israel não tomou a terra de Amom; foi o Senhor quem deu a terra dos amorreus a Israel, havia trezentos anos.', ref:'Jz 11:12-26'},
    {who:'Jefté', t:'O Senhor, que é juiz, julgue hoje entre os filhos de Israel e entre os filhos de Amom.', ref:'Jz 11:27'},
    {game:'lacuna', w:'juiz', ops:['rei','pai']},
    {nar:'Então, o Espírito do Senhor veio sobre Jefté. E Jefté fez um voto ao Senhor: se o Senhor lhe desse os amonitas, aquilo que primeiro saísse da porta da sua casa ao seu encontro seria do Senhor e ele o ofereceria em holocausto.', ref:'Jz 11:29-31'},
    {nar:'Jefté passou aos filhos de Amom, e o Senhor os deu na sua mão; e foram subjugados diante dos filhos de Israel.', ref:'Jz 11:32-33'},
    {game:'texto', q:'Antes do voto, o que já tinha acontecido com Jefté?', ops:['O Espírito do Senhor tinha vindo sobre ele','Ele tinha perdido uma batalha','Os amonitas tinham fugido'], ref:'Jz 11:29', tip:'Deus já estava com ele antes da promessa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ah! Filha minha', ref:'Jz 11:34-40; 12:7', bg:'tendas', cue:'luto', flags:{gente:[{...JEFTE, x:150},{id:'filha-jefte',nm:'A filha de Jefté',k:'woman',r:'laB',x:250}]},
   hot:[{n:'filha-jefte',x:200,y:250,label:'Quatro dias por ano'}], beats:[
    {nar:'Vindo Jefté a Mispa, à sua casa, eis que a sua filha lhe saiu ao encontro com adufes e com danças; e era ela só a única; não tinha outro filho nem filha.', ref:'Jz 11:34'},
    {who:'Jefté', t:'Ah! Filha minha, muito me abateste! Porque eu abri a minha boca ao Senhor e não tornarei atrás.', ref:'Jz 11:35'},
    {who:'A filha de Jefté', t:'Pai meu, abriste a tua boca ao Senhor; faze de mim como saiu da tua boca.', ref:'Jz 11:36'},
    {game:'lacuna', w:'boca', ops:['casa','mão']},
    {nar:'Ela chorou dois meses pelos montes com as suas companheiras, e o pai fez com ela conforme o voto. E ficou costume em Israel que as filhas de Israel iam, de ano em ano, lamentar a filha de Jefté quatro dias no ano.', ref:'Jz 11:37-40'},
    {game:'quem', ops:['O Senhor','Jefté','A filha de Jefté'], ref:'Jz 10–11', done:'O Senhor se angustia pelo seu povo; Jefté vence, mas o voto sem pensar lhe custa caro; a filha aceita com coragem.', items:[
      {t:'Clamai aos deuses que escolhestes.', who:'O Senhor', ref:'Jz 10:14'},
      {t:'Não me expulsastes da casa de meu pai?', who:'Jefté', ref:'Jz 11:7'},
      {t:'O Senhor, que é juiz, julgue hoje.', who:'Jefté', ref:'Jz 11:27'},
      {t:'Faze de mim como saiu da tua boca.', who:'A filha de Jefté', ref:'Jz 11:36'}]},
    {game:'ordem', prompt:'Ponha a história de Jefté em ordem.', items:['Israel serve aos baalins','O povo tira os deuses alheios','Os anciãos buscam Jefté em Tobe','O Espírito vem sobre Jefté','O voto e a vitória','A filha sai com adufes'], ref:'Jz 10–11', done:'Deus livrou o povo por meio de um homem rejeitado, mas a vitória veio junto com uma dor que Israel lembrava todo ano.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Se angustiou a sua alma por causa da desgraça de Israel', ref:'Jz 10:16'}
  ]}
 ],
 notes:{
  'angustia-deus':{tipo:'teo', t:'A alma do Senhor', p:['Primeiro Deus respondeu com dureza: clamai aos deuses que escolhestes (Jz 10:14). Mas, quando o povo tirou os ídolos, o texto diz algo surpreendente: a alma do Senhor se angustiou por causa da desgraça de Israel (Jz 10:16).','Deus não é indiferente ao sofrimento do seu povo, nem quando o sofrimento é consequência do pecado. Isaías diz: em toda a angústia deles ele foi angustiado (Is 63:9). Jesus chorou sobre Jerusalém (Lc 19:41).'], src:'Jz 10:10-16; Is 63:9; Os 11:8; Lc 19:41-44.'},
  'voto-jefte':{tipo:'teo', t:'O voto', p:['O Espírito do Senhor já tinha vindo sobre Jefté (Jz 11:29) quando ele fez o voto. A vitória não dependia da promessa, mas ele tentou garantir o resultado com uma oferta. Matthew Henry tira daí uma lição: mesmo no coração de crentes verdadeiros e grandes pode sobrar desconfiança e dúvida.','A lei dizia que não se faria com o Senhor como as nações faziam com os seus deuses, que queimavam os filhos no fogo (Dt 12:31). Daniel Block (Judges, Ruth, NAC) lê o voto de Jefté como uma tentativa de negociar com Deus à maneira pagã, mais um sinal da "cananização" de Israel. Eclesiastes aconselha: não te precipites com a tua boca (Ec 5:2).'], src:'Lv 27:1-8; Dt 12:31; 23:21-23; Jz 11:29-31; Ec 5:2-5; Matthew Henry, Comentário sobre Juízes 11; D. I. Block, Judges, Ruth (NAC, 1999).'},
  'filha-jefte':{tipo:'hist', t:'Quatro dias por ano', p:['O texto diz que o pai "fez com ela conforme o voto" e acrescenta: ela não conheceu varão (Jz 11:39). Os intérpretes se dividem. Uns, como Block e muitos antigos, entendem que Jefté a sacrificou, numa terrível desobediência à lei de Deus. Outros, como Matthew Henry, pensam que ela não foi oferecida em holocausto, mas consagrada ao Senhor, ficando solteira por toda a vida, servindo no tabernáculo.','O que o texto deixa claro: Deus nunca pediu sacrifício humano (Dt 12:31; Jr 7:31), a palavra de Jefté foi precipitada, e a coragem da filha foi lembrada todo ano pelas filhas de Israel (Jz 11:40).'], src:'Jz 11:34-40; Dt 12:31; Jr 7:31; 1Sm 14:24-45; Matthew Henry, Comentário sobre Juízes 11; D. I. Block, Judges, Ruth (NAC, 1999).'}
 },
 endTitle:'O Senhor, que é juiz', endText:'Israel serviu aos baalins, mas, quando tirou os ídolos, o Senhor se angustiou pela sua desgraça. Jefté, o filho rejeitado, foi buscado para livrar o povo. O Espírito veio sobre ele e Amom foi vencido, mas o voto precipitado trouxe dor à sua casa.',
 events:[['Israel serve aos baalins','Jz 10:6'],['A alma do Senhor se angustia','Jz 10:16'],['Jefté é buscado em Tobe','Jz 11:5'],['O Senhor, que é juiz, julgue','Jz 11:27'],['O voto e a vitória','Jz 11:30-33'],['A filha sai com adufes','Jz 11:34']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Faltar-me-ia o tempo contando de Gideão, e de Baraque, e de Sansão, e de Jefté.','Hb 11:32'],['A pedra que os edificadores rejeitaram, essa foi posta por cabeça de esquina.','Mt 21:42'],['Seja, porém, o vosso falar: Sim, sim; não, não.','Mt 5:37']]},
 promessa:{t:'O Senhor, que é juiz, se compadece do seu povo e o livra', ref:'Jz 10:16; 11:27'},
 versiculo:{v:'Se angustiou a sua alma por causa da desgraça de Israel', ref:'Jz 10:16'},
 conversa:['O que aconteceu quando o povo tirou os deuses alheios? (Jz 10:16)','Por que Jefté tinha sido expulso de casa? (Jz 11:1-2)','O que o voto de Jefté ensina sobre falar com Deus? (Jz 11:30-35; Ec 5:2)'],
 read:'Leiam Juízes 10:10-16 e 11:29-35, e depois Eclesiastes 5:1-5. Perguntem: Deus precisa ser comprado com promessas?',
 estudo:{
  leitura:'Juízes 10:6 – 12:7; Deuteronômio 12:31; Eclesiastes 5:1-5; Hebreus 11:32-34',
  interpretar:[
   {q:'O que Juízes 10:16 revela sobre o coração de Deus?',
    ops:['Que ele se angustia com o sofrimento do seu povo','Que ele tinha rejeitado Israel de uma vez por todas','Que ele só ouvia o povo depois de receber sacrifícios'],
    com:'Então, se angustiou a sua alma por causa da desgraça de Israel (Jz 10:16). O mesmo Deus que tinha dito "clamai aos deuses que escolhestes" se comoveu quando o povo deixou os ídolos. Em toda a angústia deles ele foi angustiado (Is 63:9).', refs:'Jz 10:14-16; Is 63:9; Os 11:8'},
   {q:'O Espírito já estava sobre Jefté (Jz 11:29). Por que, então, o voto foi um erro?',
    com:'Porque Deus já tinha dado o que era preciso para a vitória, e Jefté tentou garantir o resultado com uma promessa feita sem pensar. Deus não precisa ser comprado. A lei proibia tratar o Senhor como as nações tratavam os seus deuses (Dt 12:31). Block vê aqui um homem de Deus pensando como pagão. Henry vê os restos de desconfiança que ficam até em grandes crentes.', refs:'Jz 11:29-31; Dt 12:31; Ec 5:2-5'},
   {q:'Jefté foi rejeitado pelos irmãos e depois buscado por eles para salvá-los. Que outros personagens da Bíblia passaram por algo parecido?',
    ops:['José e, acima de todos, Jesus','Saul e, antes dele, o seu parente Abner','Caim e, depois dele, os filhos de Coré'],
    com:'José foi vendido pelos irmãos e depois os salvou da fome (Gn 45:5). Matthew Henry nota que Jefté, como José e Davi, foi rejeitado pelos homens antes de ser chamado por Deus. Jesus é a pedra que os edificadores rejeitaram e que foi posta por cabeça de esquina (Mt 21:42).', refs:'Gn 37; 45:5; Jz 11:1-11; Mt 21:42; Jo 1:11'}
  ],
  comparar:{t:'votos e palavras', passagens:[
    {ref:'Jz 11:35', t:'Abri a minha boca ao Senhor e não tornarei atrás.'},
    {ref:'Ec 5:2', t:'Não te precipites com a tua boca, nem o teu coração se apresse a pronunciar palavra alguma diante de Deus.'},
    {ref:'Mt 5:37', t:'Seja, porém, o vosso falar: Sim, sim; não, não.'}],
   q:'O que essas passagens mostram?',
   com:'Palavras ditas a Deus são sérias. Jefté prometeu sem pensar e pagou caro. Eclesiastes aconselha cuidado antes de falar, e Jesus ensina uma fala simples e verdadeira, sem promessas para "garantir" Deus.'},
  cristo:'Jefté foi rejeitado pelos irmãos e depois buscado para salvá-los. Cristo veio para o que era seu, e os seus não o receberam (Jo 1:11), mas ele é a pedra rejeitada que virou cabeça de esquina (Mt 21:42). Jefté tentou comprar a vitória com um voto, e a sua filha pagou o preço. Em Cristo é o contrário: Deus não pede o nosso filho, ele dá o seu próprio Filho por nós (Rm 8:32).',
  aplicar:['Você já tentou "negociar" com Deus, prometendo algo em troca de uma resposta? Leia Romanos 8:32 e pense no que Deus já deu.','Jefté foi rejeitado pela família, e Deus o usou. Há alguém excluído perto de você que você pode acolher?']
 }});

/* a era da terra na ordem do texto: Josué, Juízes (com o apêndice de 17–21), Rute */
window.ORDEM_ESTUDOS = (window.ORDEM_ESTUDOS || []).concat(['jerico','js-01','js-02','js-03','js-04','js-05','js-06','js-07','aca','js-08','js-09','js-10','gibeom','js-11','js-12','js-13','terra-repartida','js-14','js-15','js-16','js-17','js-18','js-19','js-20','js-21','js-22','js-23','jz-01','jz-02','jz-03','otniel','eude','debora','jz-04','jz-05','juizes','jz-06','jz-07','jz-08','jz-09','jz-10','abimeleque','jz-11','jefte','jz-12','jz-13','jz-14','juizes-menores','sansao','jz-15','jz-16','jz-17','jz-18','sem-rei','jz-19','jz-20','jz-21','jz-22','jz-23','rute','rute-campo','rute-eira','rute-porta','terra-revisao','sm-01','sm-02','sm-03','sm-04','sm-05','sm-06','sm-07','sm-08','sm-09','sm-10','sm-11','sm-12','sm-13','sm-14','sm-15','sm-16','sm-17','sm-18','sm-19','sm-20','sm-21','sm-revisao','s2-01','s2-02','s2-03','s2-04','s2-05','s2-06','s2-07','s2-08','s2-09','s2-10','s2-11','s2-12','s2-13','s2-14','s2-revisao','rs-01','rs-02','rs-03','rs-04','rs-05','rs-06','rs-07','rs-08','rs-09','rs-10','rs-11','rs-12','rs-13','rs-14','rs-15','rs-16','rs-17','rs-revisao','r2-01','r2-02','r2-03','r2-04','r2-05','r2-06','r2-07','r2-08','r2-09','r2-10','r2-11','r2-12','r2-13','r2-14','r2-15','r2-16','r2-17','r2-18','r2-revisao','c1-01','c1-02','c1-03','c1-04','c1-05','c1-06','c1-07','c1-08','c2-01','c2-02','c2-03','c2-04','c2-05','c2-06','c2-07','c2-08','c2-09','c2-10','c2-11','c2-12','c2-13','c2-14','ed-01','ed-02','ed-03','ed-04','ed-05','ne-01','ne-02','ne-03','ne-04','ne-05','ne-06','ne-07','ne-08','ne-09','ne-10','et-01','et-02','et-03','et-04','et-05','et-06','et-07','et-08','et-09','jo-01','jo-02','jo-03','jo-04','jo-05','jo-06','jo-07','jo-08','jo-09','jo-10','jo-11','jo-12','jo-13','jo-14','sl-01','sl-02','sl-03','sl-04','sl-05','sl-06','sl-07','sl-08','sl-09','sl-10','sl-11','sl-12','sl-13','sl-14','sl-15','sl-16','sl-17','sl-18','sl-19','sl-20','sl-21','sl-22','sl-23','sl-24','sl-25','sl-26','sl-27','sl-28','sl-29','sl-30','sl-31','sl-32','sl-33','sl-34','sl-35','sl-36','sl-37','sl-38','sl-39','sl-40','sl-41','sl-42','sl-43','sl-44','sl-45','sl-46','pv-01','pv-02','pv-03','pv-04','pv-05','pv-06','pv-07','pv-08','pv-09','pv-10','pv-11','pv-12','pv-13','pv-14','pv-15','ec-01','ec-02','ec-03','ec-04','ec-05','ec-06','ct-01','ct-02','ct-03','ct-04','is-01','is-02','is-03','is-04','is-05','is-06','is-07','is-08','is-09','is-10','is-11','is-12','is-13','is-14','is-15','is-16','is-17','is-18','is-19','is-20','is-21','is-22','is-23','is-24','is-25','is-26','is-27','is-28','is-29','is-30','is-31','is-32','is-33','is-34','is-35','is-36','is-37','is-38','jr-01','jr-02','jr-03','jr-04','jr-05','jr-06','jr-07','jr-08','jr-09','jr-10','jr-11','jr-12','jr-13','jr-14','jr-15','jr-16','jr-17','jr-18','jr-19','jr-20','jr-21','jr-22','jr-23','jr-24','jr-25','jr-26','jr-27','jr-28','jr-29','jr-30','lm-01','lm-02','lm-03','lm-04','lm-05','ez-01','ez-02','ez-03','ez-04','ez-05','ez-06','ez-07','ez-08','ez-09','ez-10','ez-11','ez-12','ez-13','ez-14','ez-15','ez-16','ez-17','ez-18','ez-19','ez-20','dn-01','dn-02','dn-03','dn-04','dn-05','dn-06','dn-07','dn-08','dn-09','dn-10','os-01','os-02','os-03','os-04','os-05','os-06','os-07','os-08','jl-01','jl-02','jl-03','jl-04','am-01','am-02','am-03','am-04','am-05','am-06','am-07','ob-01','jn-01','jn-02','jn-03','jn-04','mq-01','mq-02','mq-03','mq-04','mq-05','mq-06','na-01','na-02','hc-01','hc-02','hc-03','sf-01','sf-02','sf-03','ag-01','ag-02','zc-01','zc-02','zc-03','zc-04','zc-05','zc-06','zc-07','zc-08','zc-09','ml-01','ml-02','ml-03','ml-04','lc-01','lc-02','mt-01','lc-03']);
})();
