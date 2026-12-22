/* Josué capítulo por capítulo, lote 2: Js 6 – 10. */
window.CAPS = window.CAPS || [];
(function(){
const JOS = {id:'josue', nm:'Josué', r:'laB'}, SAC = {id:'sacerdote', nm:'Sacerdote', r:'laE'};
const RAABE = {id:'raabe', nm:'Raabe', k:'woman', r:'laC'}, ACA = {id:'aca', nm:'Acã', r:'laD'};
const GIB = [{id:'gibeonita',nm:'Gibeonita',k:'old',r:'laD'},{id:'gibeonita2',nm:'Gibeonita',r:'laC'}];
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200},{id:'hebreus',nm:'Hebreia',k:'woman',r:'laE',x:260}];
const ERA = {era:'terra', eraName:'A terra e os juízes'};

/* ===================== Js 6 ===================== */
CAPS.push({...ERA, id:'js-07', title:'Josué 6: os muros de Jericó', ref:'Js 6',
 scenes:[
  {place:'Rodeareis a cidade', ref:'Js 6:1-11', bg:'jerico', cue:'alianca', flags:{arca:true, gente:[{...SAC, x:150},{id:'sacerdote2',nm:'Sacerdote',r:'laD',x:210},{...JOS, x:280}]},
   hot:[{n:'sete',x:300,y:240,label:'Sete sacerdotes, sete trombetas'}], beats:[
    {who:'O Senhor', t:'Olha, tenho dado na tua mão a Jericó, ao seu rei e aos seus homens valorosos. Vós, pois, todos os homens de guerra, rodeareis a cidade, cercando-a uma vez; assim fareis por seis dias.', ref:'Js 6:2-3'},
    {game:'lacuna', w:'seis', ops:['dois','quarenta']},
    {who:'Josué', t:'Não gritareis, nem fareis ouvir a vossa voz, nem sairá palavra alguma da vossa boca, até ao dia que eu vos diga: Gritai! Então, gritareis.', ref:'Js 6:10'},
    {game:'texto', q:'O que o povo fazia nos seis primeiros dias?', ops:['Rodeava a cidade uma vez, em silêncio','Atacava os portões','Cavava túneis'], ref:'Js 6:3,10-14', tip:'Só as trombetas soavam.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O sétimo dia', ref:'Js 6:15-21', bg:'jerico', cue:'luto', flags:{caidos:true, gente:[{...JOS, x:140},...HEB.slice(0,2).map((h,i) => ({...h, x:220 + i*60}))]},
   hot:[{n:'gritai',x:300,y:240,label:'Gritai!'}], beats:[
    {nar:'No sétimo dia, rodearam a cidade sete vezes. Gritou, pois, o povo, tocando os sacerdotes as buzinas; e sucedeu que o muro caiu abaixo, e o povo subiu à cidade, cada qual em frente de si, e tomaram a cidade.', ref:'Js 6:15,20'},
    {game:'lacuna', w:'muro', ops:['templo','rei']},
    {game:'texto', q:'Quantas voltas deram no sétimo dia?', ops:['Sete','Uma','Doze'], ref:'Js 6:15', tip:'Sete dias, sete sacerdotes, sete voltas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Raabe é salva', ref:'Js 6:22-27', bg:'jerico', cue:'alianca', flags:{cordao:true, gente:[{...RAABE, x:200},{id:'espia',nm:'Espia',r:'laD',x:120},{id:'espia2',nm:'Espia',r:'laA',x:280}]},
   hot:[{n:'raabe',x:200,y:200,label:'Ela e toda a sua casa'}], beats:[
    {who:'Josué', t:'Entrai na casa da mulher prostituta e tirai de lá a mulher com tudo quanto tiver, como lhe tendes jurado.', ref:'Js 6:22'},
    {game:'lacuna', w:'jurado', ops:['vendido','esquecido']},
    {nar:'Assim, deu Josué vida à prostituta Raabe, e à família de seu pai, e a tudo quanto tinha; e habitou no meio de Israel até ao dia de hoje.', ref:'Js 6:25'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Deus: tenho dado Jericó na tua mão','Uma volta por dia, seis dias','No sétimo dia, sete voltas','O povo grita, as trombetas soam','O muro cai','Raabe e a sua casa são salvas'], ref:'Js 6', done:'Jericó caiu pela fé e pela obediência, não por máquinas de guerra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Gritou, pois, o povo... e sucedeu que o muro caiu abaixo', ref:'Js 6:20'}
  ]}
 ],
 notes:{
  sete:{tipo:'teo', t:'Sete sacerdotes, sete trombetas', p:['O plano de Deus não tinha lógica militar: marchar em silêncio, uma volta por dia, com a arca no centro e sete sacerdotes tocando trombetas de chifre de carneiro (Js 6:3-11).','A arca estava no centro da marcha: a vitória era da presença de Deus. O número sete (dias, sacerdotes, voltas) lembrava a criação e a aliança.'], src:'Js 6:1-14; Hb 11:30.'},
  gritai:{tipo:'hist', t:'Gritai!', p:['No sétimo dia deram sete voltas, e ao sinal o povo gritou; o muro caiu "no seu lugar", e cada um subiu em frente (Js 6:15-20). Henry resume: por fim o povo devia gritar; gritou, e os muros caíram.','Jericó era "anátema", consagrada ao Senhor: nada podia ser tomado como despojo; o ouro e a prata iriam para o tesouro de Deus (Js 6:17-19). A data e a interpretação das ruínas de Jericó são discutidas pelos arqueólogos.'], src:'Js 6:15-21; Hb 11:30; Matthew Henry, Comentário sobre Josué 6.'},
  raabe:{tipo:'teo', t:'Ela e toda a sua casa', p:['No meio da destruição, a casa com o cordão vermelho foi poupada (Js 6:22-23). Henry observa que toda a sua parentela foi salva com ela.','Raabe passou a viver no meio de Israel (Js 6:25), e Josué amaldiçoou quem reconstruísse Jericó; cumpriu-se nos dias de Acabe (Js 6:26; 1Rs 16:34).'], src:'Js 2:18-19; 6:22-27; 1Rs 16:34; Mt 1:5; Matthew Henry, Comentário sobre Josué 6.'}
 },
 endTitle:'Os muros caíram', endText:'Deus disse a Josué: tenho dado Jericó na tua mão. O povo rodeou a cidade uma vez por dia, durante seis dias, em silêncio, com a arca e sete sacerdotes tocando trombetas. No sétimo dia, deram sete voltas; o povo gritou, e o muro caiu. A cidade foi consagrada ao Senhor, e Raabe, com toda a sua família, foi salva e passou a viver em Israel.',
 events:[['Tenho dado Jericó na tua mão','Js 6:2'],['Seis dias, uma volta','Js 6:3'],['Em silêncio','Js 6:10'],['No sétimo dia, sete voltas','Js 6:15'],['O muro caiu','Js 6:20'],['Raabe é salva','Js 6:25']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Pela fé caíram os muros de Jericó, sendo rodeados durante sete dias.','Hb 11:30'],['Porque as armas da nossa milícia não são carnais, mas, sim, poderosas em Deus para destruição das fortalezas.','2Co 10:4'],['Pela fé, Raabe, a meretriz, não pereceu com os incrédulos.','Hb 11:31']]},
 promessa:{t:'Deus derruba as fortalezas diante de quem confia e obedece', ref:'Js 6:2; 2Co 10:4'},
 versiculo:{v:'Gritou, pois, o povo... e sucedeu que o muro caiu abaixo', ref:'Js 6:20'},
 conversa:['O que o povo fazia nos seis dias? (Js 6:3,10)','O que aconteceu no sétimo dia? (Js 6:15-20)','Quem foi salvo em Jericó? (Js 6:25)'],
 read:'Leiam Josué 6:1-20 e 2 Coríntios 10:3-5. Perguntem: que "muralha" só Deus pode derrubar na minha vida?',
 estudo:{
  leitura:'Josué 6; Hebreus 11:30-31; 2 Coríntios 10:3-5; Mateus 1:5',
  interpretar:[
   {q:'Por que Deus deu um plano tão estranho?',
    ops:['Para que a vitória fosse claramente dele, pela fé e obediência','Para que Jericó tivesse tempo de se render sem precisar de luta','Para que os soldados descansassem durante sete dias seguidos'],
    com:'Pela fé caíram os muros (Hb 11:30). Ninguém poderia dizer que foi força ou estratégia de Israel.', refs:'Js 6:2-5; Hb 11:30'},
   {q:'O que significava Jericó ser "anátema"?',
    com:'A cidade, primeiro fruto da conquista, foi inteiramente consagrada ao Senhor: o povo não podia ficar com nada para si (Js 6:17-19). Era como as primícias da terra.', refs:'Js 6:17-19; 7:1'},
   {q:'Como a salvação de Raabe mostra a graça?',
    ops:['Uma estrangeira pecadora foi salva pela fé no meio do juízo','Uma mulher rica foi salva porque pagou aos espias pela sua proteção','Uma israelita perdida foi achada pela família no meio dos cananeus'],
    com:'A casa com o cordão foi poupada (Js 6:22-25), e Raabe entrou no povo de Deus (Mt 1:5).', refs:'Js 6:22-25; Hb 11:31'}
  ],
  comparar:{t:'muralhas', passagens:[
    {ref:'Js 6:20', t:'E sucedeu que o muro caiu abaixo.'},
    {ref:'2Co 10:4', t:'Poderosas em Deus para destruição das fortalezas.'},
    {ref:'Ef 2:14', t:'Porque ele é a nossa paz, o qual de ambos os povos fez um; e, derrubando a parede de separação.'}],
   q:'O que essas passagens mostram?',
   com:'Deus derrubou os muros de Jericó; Cristo derruba as fortalezas do pecado e a parede que separava os povos.'},
  cristo:'Jericó caiu quando o povo obedeceu e gritou, com a arca no centro. Cristo é a presença de Deus no meio do seu povo, e em seu nome as fortalezas caem (2Co 10:4). E, como Raabe foi tirada do juízo, Jesus salva pecadores e os põe na sua família.',
  aplicar:['Que ordem de Deus você tem achado "estranha" demais para obedecer?','Ore por uma "fortaleza" que só Deus pode derrubar.']
 }});

/* ===================== Js 7 ===================== */
CAPS.push({...ERA, id:'js-08', title:'Josué 7: o pecado de Acã', ref:'Js 7',
 scenes:[
  {place:'Fugiram diante dos de Ai', ref:'Js 7:1-9', bg:'arraial', cue:'luto', flags:{gente:[{...JOS, x:160},{id:'anciao',nm:'Ancião',k:'old',r:'laD',x:240}]},
   hot:[{n:'derrota',x:300,y:240,label:'Três mil fugiram'}], beats:[
    {nar:'E prevaricaram os filhos de Israel no anátema; porque Acã tomou do anátema, e a ira do Senhor se acendeu contra os filhos de Israel.', ref:'Js 7:1'},
    {game:'lacuna', w:'Acã', ops:['Calebe','Fineias']},
    {nar:'Subiram uns três mil homens contra Ai, mas fugiram diante dos homens de Ai, e o coração do povo se derreteu e se tornou como água.', ref:'Js 7:4-5'},
    {game:'texto', q:'Por que Israel foi derrotado em Ai?', ops:['Por causa do pecado escondido de Acã','Porque Ai era maior que Jericó','Porque Josué não foi'], ref:'Js 7:1,11', tip:'O pecado de um afetou todos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Levanta-te', ref:'Js 7:10-15', bg:'tabernaculo', cue:'luto', flags:{gente:[{...JOS, x:180}]},
   hot:[{n:'levanta',x:300,y:240,label:'Há anátema no meio de ti'}], beats:[
    {who:'O Senhor', t:'Levanta-te! Por que estás prostrado assim sobre o teu rosto? Israel pecou, e até transgrediram o meu concerto. Anátema há no meio de ti, ó Israel.', ref:'Js 7:10-11,13'},
    {game:'lacuna', w:'Anátema', ops:['Fartura','Festa']},
    {game:'texto', q:'O que Deus disse a Josué, que estava prostrado?', ops:['Levanta-te: Israel pecou e há anátema no meio do povo','Continue orando','Fuja para o Jordão'], ref:'Js 7:10-11', tip:'Era hora de tratar o pecado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O vale de Acor', ref:'Js 7:16-26', bg:'campina', cue:'luto', flags:{gente:[{...JOS, x:140},{...ACA, x:230}]},
   hot:[{n:'acor',x:300,y:260,label:'Vi, cobicei, tomei, escondi'}], beats:[
    {who:'Josué', t:'Filho meu, dá, peço-te, glória ao Senhor, Deus de Israel, e faze confissão perante ele; e declara-me agora o que fizeste; não mo encubras.', ref:'Js 7:19'},
    {who:'Acã', t:'Vi entre os despojos uma boa capa babilônica, e duzentos siclos de prata, e uma cunha de ouro; cobicei-os e tomei-os; e eis que estão escondidos na terra, no meio da minha tenda.', ref:'Js 7:21'},
    {game:'lacuna', w:'cobicei-os', ops:['comprei-os','achei-os']},
    {game:'ordem', prompt:'Ponha os passos do pecado de Acã em ordem.', items:['Vi','Cobicei','Tomei','Escondi'], ref:'Js 7:21', done:'O pecado começou nos olhos e terminou escondido na terra.'},
    {game:'quem', ops:['O Senhor','Josué','Acã'], ref:'Js 7', done:'Deus revelou, Josué chamou à confissão, Acã confessou tarde demais.', items:[
      {t:'Levanta-te! Israel pecou.', who:'O Senhor', ref:'Js 7:10-11'},
      {t:'Dá glória ao Senhor e faze confissão.', who:'Josué', ref:'Js 7:19'},
      {t:'Cobicei-os e tomei-os.', who:'Acã', ref:'Js 7:21'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Anátema há no meio de ti, ó Israel', ref:'Js 7:13'}
  ]}
 ],
 notes:{
  derrota:{tipo:'hist', t:'Três mil fugiram', p:['Depois de Jericó, os espias acharam Ai pequena: bastariam dois ou três mil homens (Js 7:2-3). Mas Israel fugiu, e trinta e seis morreram (Js 7:4-5).','Ninguém sabia, mas o capítulo começa revelando a causa: Acã tinha tomado do anátema (Js 7:1). O pecado escondido de um homem trouxe derrota ao povo inteiro.'], src:'Js 7:1-9; 1Co 5:6.'},
  levanta:{tipo:'teo', t:'Há anátema no meio de ti', p:['Josué rasgou as vestes e se prostrou diante da arca até a tarde (Js 7:6-9). Deus respondeu: levanta-te, não é hora de orar assim, Israel pecou (Js 7:10-11). Há momentos em que a oração precisa virar ação de arrependimento.','Deus revelou o culpado por sorte: tribo, família, casa e homem (Js 7:14-18). Ninguém se esconde dele.'], src:'Js 7:6-18; Nm 32:23; Pv 28:13.'},
  acor:{tipo:'teo', t:'Vi, cobicei, tomei, escondi', p:['Acã confessou em quatro verbos: vi, cobicei, tomei, escondi (Js 7:21). Henry diz que o pecado de Acã começou nos olhos, e que, depois de cometê-lo, ele tentou escondê-lo.','Acã e a sua casa foram apedrejados no vale de Acor, que quer dizer "perturbação" (Js 7:24-26). Mais tarde, Oseias promete: o vale de Acor será porta de esperança (Os 2:15). Davi também caiu pelo olhar (2Sm 11:2), e Tiago descreve o mesmo caminho: a cobiça concebe e dá à luz o pecado (Tg 1:14-15).'], src:'Gn 3:6; Js 7:19-26; 2Sm 11:2; Os 2:15; Tg 1:14-15; Matthew Henry, Comentário sobre Josué 7.'}
 },
 endTitle:'O vale de Acor', endText:'Acã tomou escondido o que era consagrado a Deus em Jericó. Israel subiu contra a pequena Ai e fugiu, e o coração do povo derreteu. Josué se prostrou, mas Deus disse: levanta-te, Israel pecou, há anátema no meio de ti. Pela sorte, Acã foi descoberto e confessou: vi, cobicei, tomei e escondi. Ele foi julgado no vale de Acor.',
 events:[['Acã tomou do anátema','Js 7:1'],['Derrota em Ai','Js 7:4'],['Josué prostrado','Js 7:6'],['Levanta-te! Israel pecou','Js 7:10-11'],['Vi, cobicei, tomei, escondi','Js 7:21'],['O vale de Acor','Js 7:26']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Cada um é tentado, quando atraído e engodado pela sua própria concupiscência.','Tg 1:14'],['Não sabeis que um pouco de fermento faz levedar toda a massa?','1Co 5:6'],['Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar.','1Jo 1:9']]},
 promessa:{t:'O vale da perturbação pode virar porta de esperança', ref:'Os 2:15; 1Jo 1:9'},
 versiculo:{v:'Anátema há no meio de ti, ó Israel', ref:'Js 7:13'},
 conversa:['Por que Israel perdeu em Ai? (Js 7:1,11)','O que Deus disse a Josué prostrado? (Js 7:10-11)','Quais foram os quatro passos do pecado de Acã? (Js 7:21)'],
 read:'Leiam Josué 7:19-21 e Tiago 1:13-15. Perguntem: onde preciso confessar antes que o pecado cresça?',
 estudo:{
  leitura:'Josué 7; Salmo 32:1-5; Provérbios 28:13; Tiago 1:13-15; 1 João 1:8-9',
  interpretar:[
   {q:'Por que o pecado de um homem afetou todo o povo?',
    ops:['Porque Israel era um só povo em aliança com Deus','Porque todos tinham roubado alguma coisa em Jericó','Porque Josué se recusou a orar pelos culpados'],
    com:'Israel pecou (Js 7:11). A comunidade era um corpo; o pecado escondido enfraquecia todos (1Co 5:6).', refs:'Js 7:1,11-12; 1Co 5:6-7'},
   {q:'Como o pecado de Acã se desenvolveu?',
    com:'Vi, cobicei, tomei, escondi (Js 7:21): o mesmo caminho de Eva (Gn 3:6) e de Davi (2Sm 11:2). O olhar alimentou o desejo, e o desejo virou ação e mentira.', refs:'Gn 3:6; Js 7:21; Tg 1:14-15'},
   {q:'Que esperança o vale de Acor ganha depois?',
    ops:['Oseias diz que vai virar porta de esperança','Isaías diz que ali será construído o novo templo','Jeremias diz que ali nascerá o Rei de Israel'],
    com:'Darei o vale de Acor por porta de esperança (Os 2:15). Deus transforma o lugar do juízo em lugar de recomeço.', refs:'Os 2:15; Is 65:10'}
  ],
  comparar:{t:'esconder ou confessar', passagens:[
    {ref:'Js 7:21', t:'Estão escondidos na terra, no meio da minha tenda.'},
    {ref:'Pv 28:13', t:'O que encobre as suas transgressões nunca prosperará; mas o que as confessa e deixa alcançará misericórdia.'},
    {ref:'1Jo 1:9', t:'Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar.'}],
   q:'O que essas passagens mostram?',
   com:'Esconder o pecado traz ruína; confessar traz perdão. Em Cristo, a confissão encontra misericórdia.'},
  cristo:'Acã escondeu o pecado e trouxe perturbação a todo Israel. Jesus, que não tinha pecado, levou sobre si a culpa do seu povo (2Co 5:21). Nele, quem confessa é perdoado (1Jo 1:9), e o vale de Acor vira porta de esperança (Os 2:15).',
  aplicar:['Há algum "despojo escondido na tenda"? Confesse a Deus hoje.','Guarde os olhos: o pecado de Acã começou pelo olhar.']
 }});

/* ===================== Js 8:1-29 ===================== */
CAPS.push({...ERA, id:'js-09', title:'Josué 8: a conquista de Ai', ref:'Js 8:1-29',
 scenes:[
  {place:'Não temas', ref:'Js 8:1-2', bg:'arraial', cue:'alianca', flags:{gente:[{...JOS, x:200}]},
   hot:[{n:'recomeco',x:300,y:240,label:'De novo'}], beats:[
    {who:'O Senhor', t:'Não temas e não te espantes; toma contigo toda a gente de guerra, e levanta-te, e sobe a Ai; olha que tenho dado na tua mão o rei de Ai.', ref:'Js 8:1'},
    {game:'lacuna', w:'temas', ops:['vendas','durmas']},
    {game:'texto', q:'O que mudou depois do pecado de Acã ser tratado?', ops:['Deus disse: não temas, e deu Ai na mão de Josué','Nada','Israel voltou ao Egito'], ref:'Js 8:1', tip:'Pecado tratado, presença restaurada.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A emboscada', ref:'Js 8:3-17', bg:'gibeom', cue:'abraao', flags:{ai:true, gente:[{...JOS, x:140},...HEB.slice(0,2).map((h,i) => ({...h, x:220 + i*60}))]},
   hot:[{n:'emboscada',x:300,y:240,label:'Atrás da cidade'}], beats:[
    {nar:'Josué pôs uma emboscada atrás da cidade, entre Betel e Ai. Ele e o povo fingiram fugir, e os homens de Ai saíram todos atrás deles, e deixaram a cidade aberta.', ref:'Js 8:12-17'},
    {game:'lacuna', w:'emboscada', ops:['tenda','festa']},
    {game:'texto', q:'Qual foi a estratégia para tomar Ai?', ops:['Uma emboscada enquanto o povo fingia fugir','Um cerco de sete dias','Uma trombeta mágica'], ref:'Js 8:12-17', tip:'Usaram a derrota anterior a seu favor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Estende a lança', ref:'Js 8:18-29', bg:'gibeom', cue:'alianca', flags:{ai:true, fumaca:true, gente:[{...JOS, x:180}]},
   hot:[{n:'lanca',x:300,y:240,label:'Não retirou a mão'}], beats:[
    {who:'O Senhor', t:'Estende a lança que tens na tua mão para Ai, porque a darei na tua mão.', ref:'Js 8:18'},
    {game:'lacuna', w:'lança', ops:['vara','tocha']},
    {nar:'Porque Josué não retirou a sua mão, que estendera com a lança, até destruir totalmente a todos os moradores de Ai.', ref:'Js 8:26'},
    {game:'ordem', prompt:'Ponha a conquista de Ai em ordem.', items:['Deus: não temas, sobe a Ai','A emboscada atrás da cidade','O povo finge fugir','Os de Ai saem e deixam a cidade','Josué estende a lança','A emboscada entra e incendeia a cidade'], ref:'Js 8:1-29', done:'A mesma Ai que derrotou Israel no pecado foi vencida na obediência.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não temas e não te espantes... tenho dado na tua mão o rei de Ai', ref:'Js 8:1'}
  ]}
 ],
 notes:{
  recomeco:{tipo:'teo', t:'De novo', p:['Depois que o pecado foi tratado, Deus voltou a dizer o que disse antes: não temas (Js 8:1; 1:9). A presença de Deus foi restaurada.','Desta vez, Israel podia ficar com o gado e o despojo de Ai (Js 8:2,27). Se Acã tivesse esperado, teria recebido legalmente o que roubou.'], src:'Js 1:9; 7:11-13; 8:1-2,27.'},
  emboscada:{tipo:'hist', t:'Atrás da cidade', p:['Josué escondeu uma emboscada entre Betel e Ai, a oeste (Js 8:9,12). Com o resto do exército, fingiu fugir como da primeira vez. Os de Ai, confiantes, saíram todos, deixando a cidade sem defesa (Js 8:14-17).','A localização de Ai é discutida: et-Tell é a mais citada, mas estava desabitada na época provável; outra proposta é Khirbet el-Maqatir.'], src:'Js 7:2; 8:3-17.'},
  lanca:{tipo:'teo', t:'Não retirou a mão', p:['Ao sinal da lança estendida, a emboscada entrou e incendiou a cidade (Js 8:18-19). Henry observa que Josué nunca recuou até a obra estar feita.','A mão estendida lembra Moisés com as mãos erguidas em Refidim, quando Josué lutava (Êx 17:11-12). Agora era Josué quem estendia a mão até o fim.'], src:'Êx 17:8-13; Js 8:18-29; Matthew Henry, Comentário sobre Josué 8.'}
 },
 endTitle:'Ai vencida', endText:'Depois que o pecado de Acã foi tratado, Deus disse a Josué: não temas, sobe a Ai, eu a dei na tua mão. Josué escondeu uma emboscada atrás da cidade e fingiu fugir; os homens de Ai saíram todos atrás de Israel e deixaram a cidade aberta. Quando Josué estendeu a lança, a emboscada entrou e incendiou Ai, e Josué não abaixou a mão até a vitória completa.',
 events:[['Não temas','Js 8:1'],['Desta vez, o despojo é vosso','Js 8:2'],['A emboscada','Js 8:12'],['A fuga fingida','Js 8:15'],['Estende a lança','Js 8:18'],['Não retirou a mão','Js 8:26']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Mas graças a Deus, que nos dá a vitória por nosso Senhor Jesus Cristo.','1Co 15:57'],['Aquele que em vós começou a boa obra a aperfeiçoará.','Fp 1:6'],['Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar.','1Jo 1:9']]},
 promessa:{t:'Depois do arrependimento, Deus restaura e dá vitória', ref:'Js 8:1'},
 versiculo:{v:'Não temas e não te espantes... tenho dado na tua mão o rei de Ai', ref:'Js 8:1'},
 conversa:['O que Deus disse a Josué depois de Acã? (Js 8:1)','Qual foi a estratégia em Ai? (Js 8:12-17)','O que Josué fez com a lança? (Js 8:18,26)'],
 read:'Leiam Josué 8:1-2,18-26. Perguntem: que vitória Deus quer dar depois de uma queda?',
 estudo:{
  leitura:'Êxodo 17:8-13; Josué 8:1-29; Salmo 51:10-13; 1 João 1:9',
  interpretar:[
   {q:'O que a segunda batalha de Ai ensina sobre restauração?',
    ops:['Deus volta a dar vitória quando o pecado é tratado','Deus só dá uma chance, e a vitória dependeu das armas','Deus esquece o pecado sem que ninguém precise tratá-lo'],
    com:'A mesma cidade que venceu Israel no pecado foi vencida depois do arrependimento (Js 7:5; 8:1).', refs:'Js 7:11-13; 8:1'},
   {q:'Por que desta vez o povo podia ficar com o despojo?',
    com:'Porque Deus permitiu (Js 8:2,27). Acã quis antes o que Deus daria depois; a impaciência e a cobiça roubam o que Deus planejava dar.', refs:'Js 7:21; 8:2,27'},
   {q:'O que a mão estendida de Josué lembra?',
    ops:['As mãos erguidas de Moisés em Refidim','A mão de Abraão erguida sobre Isaque','As mãos de Jacó cruzadas sobre os netos'],
    com:'Como Moisés com as mãos erguidas (Êx 17:11), Josué não abaixou a mão até o fim (Js 8:26).', refs:'Êx 17:11-12; Js 8:26'}
  ],
  comparar:{t:'recomeço', passagens:[
    {ref:'Js 7:5', t:'O coração do povo se derreteu e se tornou como água.'},
    {ref:'Js 8:1', t:'Não temas e não te espantes.'},
    {ref:'Sl 51:12', t:'Torna a dar-me a alegria da tua salvação.'}],
   q:'O que essas passagens mostram?',
   com:'Da derrota ao recomeço: Deus restaura quem se arrepende.'},
  cristo:'Depois da queda e do juízo, Deus deu a Israel uma nova chance em Ai. Em Cristo, a restauração é completa: Pedro, que caiu, foi chamado de novo (Jo 21:15-17). Ele nos dá a vitória (1Co 15:57) e completa a obra que começou (Fp 1:6).',
  aplicar:['Depois de uma queda, levante-se: Deus diz "não temas" a quem se arrepende.','Persista como Josué: não abaixe a mão antes de terminar o que Deus mandou.']
 }});

/* ===================== Js 8:30-35 ===================== */
CAPS.push({...ERA, id:'js-10', title:'Josué 8: o altar no monte Ebal', ref:'Js 8:30-35',
 scenes:[
  {place:'Um altar de pedras inteiras', ref:'Js 8:30-31', bg:'siquem', cue:'alianca', flags:{altar:true, gente:[{...JOS, x:150},{...SAC, x:240}]},
   hot:[{n:'altar',x:300,y:240,label:'Sem ferro'}], beats:[
    {nar:'Então, Josué edificou um altar ao Senhor, Deus de Israel, no monte Ebal, um altar de pedras inteiras, sobre as quais se não movera ferro; e ofereceram sobre ele holocaustos ao Senhor.', ref:'Js 8:30-31'},
    {game:'lacuna', w:'Ebal', ops:['Sinai','Hor']},
    {game:'texto', q:'Como era o altar?', ops:['De pedras inteiras, sem ferro','De bronze','De ouro'], ref:'Js 8:31', tip:'Como Moisés mandou (Êx 20:25).'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A lei nas pedras', ref:'Js 8:32-33', bg:'siquem', cue:'sonho', flags:{gente:[{...JOS, x:200},...HEB.map((h,i) => ({...h, x:90 + i*110}))]},
   hot:[{n:'montes',x:300,y:240,label:'Gerizim e Ebal'}], beats:[
    {nar:'Também escreveu ali, em pedras, uma cópia da lei de Moisés. Metade do povo estava defronte do monte Gerizim, e metade defronte do monte Ebal, e a arca no meio.', ref:'Js 8:32-33'},
    {game:'lacuna', w:'Gerizim', ops:['Carmelo','Tabor']},
    {nar:'Todo o Israel, com os seus anciãos, oficiais e juízes, estava de um e de outro lado da arca, perante os sacerdotes levitas que levavam a arca do concerto do Senhor.', ref:'Js 8:33'},
    {game:'texto', q:'Onde estava a arca durante a cerimônia?', ops:['No meio, entre os dois montes','No alto do Ebal','Em Jericó'], ref:'Js 8:33', tip:'O povo ficou dividido, a arca no centro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Palavra nenhuma houve que não lesse', ref:'Js 8:34-35', bg:'siquem', cue:'alianca', flags:{gente:[{...JOS, x:140},{id:'mulher',nm:'Mãe',k:'woman',r:'laE',x:220},{id:'crianca',nm:'Criança',s:.7,b:false,r:'laC',x:270}]},
   hot:[{n:'leitura',x:300,y:250,label:'Mulheres, crianças e estrangeiros'}], beats:[
    {nar:'Palavra nenhuma houve de tudo o que Moisés ordenara que Josué não lesse perante toda a congregação de Israel, e das mulheres, e dos meninos, e dos estrangeiros que andavam no meio deles.', ref:'Js 8:35'},
    {game:'lacuna', w:'meninos', ops:['reis','soldados']},
    {game:'ordem', prompt:'Ponha a cerimônia em ordem.', items:['Josué edifica o altar no Ebal','Holocaustos e ofertas pacíficas','A lei é escrita nas pedras','O povo fica entre Gerizim e Ebal','Josué lê bênçãos e maldições','Ninguém fica de fora da leitura'], ref:'Js 8:30-35', done:'Josué fez exatamente o que Moisés ordenou em Deuteronômio 27.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Palavra nenhuma houve de tudo o que Moisés ordenara que Josué não lesse', ref:'Js 8:35'}
  ]}
 ],
 notes:{
  altar:{tipo:'teo', t:'Sem ferro', p:['No meio da conquista, Josué parou para adorar: edificou um altar no monte Ebal, de pedras inteiras, como Moisés mandou (Js 8:30-31; Êx 20:25; Dt 27:5-6). Henry diz que edificaram o altar e ofereceram sacrifício em sinal de se consagrarem a Deus.','Os holocaustos falavam de consagração total, e as ofertas pacíficas, de comunhão (Js 8:31).'], src:'Êx 20:24-25; Dt 27:4-7; Js 8:30-31; Matthew Henry, Comentário sobre Josué 8.'},
  montes:{tipo:'hist', t:'Gerizim e Ebal', p:['Josué escreveu a lei em pedras e pôs o povo diante dos dois montes, perto de Siquém, com a arca e os levitas no vale entre eles (Js 8:32-33), cumprindo Deuteronômio 27:11-13.','No alto do Ebal há uma estrutura de pedra da Idade do Ferro I, escavada por Adam Zertal nos anos 1980, que alguns identificam com o altar de Josué. A identificação é discutida.'], src:'Dt 11:29; 27:11-26; Js 8:32-33.'},
  leitura:{tipo:'teo', t:'Mulheres, crianças e estrangeiros', p:['Josué leu toda a lei, bênçãos e maldições, sem deixar uma palavra, diante de todos: homens, mulheres, crianças e estrangeiros (Js 8:34-35).','A palavra de Deus era para toda a comunidade, não só para os líderes. Esdras fez o mesmo depois do exílio (Ne 8:2-3).'], src:'Dt 31:11-12; Js 8:34-35; Ne 8:1-3.'}
 },
 endTitle:'O altar no Ebal', endText:'No meio da conquista, Josué parou para adorar: edificou no monte Ebal um altar de pedras inteiras, sem ferro, e ofereceu holocaustos. Escreveu nas pedras uma cópia da lei de Moisés. Metade do povo ficou diante do Gerizim e metade diante do Ebal, com a arca no meio. E Josué leu todas as palavras da lei, bênçãos e maldições, a todo o povo, inclusive mulheres, crianças e estrangeiros.',
 events:[['O altar no monte Ebal','Js 8:30'],['Pedras inteiras, sem ferro','Js 8:31'],['A lei escrita nas pedras','Js 8:32'],['Gerizim e Ebal','Js 8:33'],['Bênçãos e maldições','Js 8:34'],['Mulheres, meninos e estrangeiros','Js 8:35']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Persiste em ler, exortar e ensinar.','1Tm 4:13'],['Rogo-vos... que apresenteis o vosso corpo em sacrifício vivo.','Rm 12:1'],['A palavra de Cristo habite em vós abundantemente.','Cl 3:16']]},
 promessa:{t:'A palavra de Deus é para toda a comunidade', ref:'Js 8:35'},
 versiculo:{v:'Palavra nenhuma houve de tudo o que Moisés ordenara que Josué não lesse', ref:'Js 8:35'},
 conversa:['Onde Josué edificou o altar? (Js 8:30)','O que escreveu nas pedras? (Js 8:32)','Quem ouviu a leitura? (Js 8:35)'],
 read:'Leiam Josué 8:30-35 e Deuteronômio 27:1-8. Perguntem: separo tempo para adorar no meio das lutas?',
 estudo:{
  leitura:'Deuteronômio 27:1-13; Josué 8:30-35; Neemias 8:1-8; Colossenses 3:16',
  interpretar:[
   {q:'Por que parar a conquista para adorar?',
    ops:['Porque a aliança com Deus era a base de toda vitória','Porque os soldados estavam cansados e pediram uma pausa','Porque Josué queria pedir perdão aos moradores da terra'],
    com:'Josué fez exatamente o que Moisés mandou (Dt 27:2-8). A adoração e a palavra vinham antes de continuar a guerra.', refs:'Dt 27:2-8; Js 8:30-31'},
   {q:'Por que pedras sem ferro?',
    com:'Para que nada da arte humana "melhorasse" o altar (Êx 20:25). A aproximação de Deus é do jeito dele.', refs:'Êx 20:24-25; Dt 27:5-6'},
   {q:'Quem ouviu a lei?',
    ops:['Todo o povo, até as crianças e os estrangeiros','Só os anciãos, os juízes e os oficiais de Israel','Só os homens que tinham lutado contra a cidade de Ai'],
    com:'Palavra nenhuma houve que Josué não lesse perante toda a congregação, mulheres, meninos e estrangeiros (Js 8:35).', refs:'Js 8:35; Dt 31:12'}
  ],
  comparar:{t:'a leitura pública', passagens:[
    {ref:'Js 8:35', t:'Palavra nenhuma houve... que Josué não lesse perante toda a congregação.'},
    {ref:'Ne 8:3', t:'E leu nele... e os ouvidos de todo o povo estavam atentos ao livro da lei.'},
    {ref:'1Tm 4:13', t:'Persiste em ler, exortar e ensinar.'}],
   q:'O que essas passagens mostram?',
   com:'Do Ebal a Neemias e à igreja, o povo de Deus se reúne em torno da palavra lida em público.'},
  cristo:'No Ebal, o monte da maldição, Josué ergueu um altar de sacrifício. Cristo levou a maldição da lei sobre si (Gl 3:13): onde estava a maldição, ele pôs o seu sacrifício. E a palavra que Josué leu a todos, Jesus a cumpriu e a abriu aos discípulos (Lc 24:27).',
  aplicar:['Separe um tempo de adoração no meio de uma semana cheia.','Leia a Bíblia em voz alta com a família, incluindo as crianças.']
 }});

/* ===================== Js 9 ===================== */
CAPS.push({...ERA, id:'js-11', title:'Josué 9: o engano dos gibeonitas', ref:'Js 9',
 scenes:[
  {place:'Pães secos e odres rotos', ref:'Js 9:3-13', bg:'arraial', cue:'sonho', flags:{gente:[...GIB.map((g,i) => ({...g, x:130 + i*70})),{...JOS, x:290}]},
   hot:[{n:'engano',x:300,y:240,label:'De terra mui distante'}], beats:[
    {nar:'Os moradores de Gibeom usaram de astúcia: tomaram sacos velhos sobre os seus jumentos, odres de vinho velhos, rotos e remendados, sapatos velhos e vestes velhas; e todo o pão que traziam era seco e bolorento.', ref:'Js 9:3-5'},
    {game:'lacuna', w:'astúcia', ops:['coragem','oração']},
    {who:'Os gibeonitas', t:'De terra mui distante vieram teus servos, por causa do nome do Senhor, teu Deus. Fazei, pois, agora concerto conosco.', ref:'Js 9:9,11'},
    {game:'texto', q:'Como os gibeonitas enganaram Israel?', ops:['Fingiram vir de longe, com roupas e pão velhos','Mandaram ouro','Atacaram de noite'], ref:'Js 9:4-6', tip:'Disfarce de viajantes cansados.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não pediram conselho ao Senhor', ref:'Js 9:14-21', bg:'arraial', cue:'luto', flags:{gente:[{...JOS, x:150},{id:'principe',nm:'Príncipe',k:'old',r:'laD',x:240}]},
   hot:[{n:'conselho',x:300,y:240,label:'Pela boca do Senhor'}], beats:[
    {nar:'Então, aqueles homens tomaram da provisão deles e não pediram conselho à boca do Senhor. E Josué fez paz com eles, e os príncipes da congregação lhes prestaram juramento.', ref:'Js 9:14-15'},
    {game:'lacuna', w:'conselho', ops:['pão','ouro']},
    {nar:'Ao fim de três dias, ouviram que eram seus vizinhos e que moravam no meio deles. Mas os príncipes disseram: juramos pelo Senhor; por isso não lhes podemos tocar.', ref:'Js 9:16,19'},
    {game:'texto', q:'Qual foi o erro de Josué e dos príncipes?', ops:['Não consultaram o Senhor','Comeram o pão','Fizeram guerra'], ref:'Js 9:14', tip:'Olharam as provas e não perguntaram a Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Rachadores de lenha', ref:'Js 9:22-27', bg:'tabernaculo', cue:'alianca', flags:{fogo:true, gente:[...GIB.map((g,i) => ({...g, x:150 + i*80}))]},
   hot:[{n:'servos',x:300,y:240,label:'Para a casa do meu Deus'}], beats:[
    {who:'Josué', t:'Agora, pois, sois malditos; e dentre vós não deixará de haver servos, nem rachadores de lenha, nem tiradores de água para a casa do meu Deus.', ref:'Js 9:23'},
    {game:'lacuna', w:'lenha', ops:['ouro','vinho']},
    {who:'Os gibeonitas', t:'E eis que, agora, estamos na tua mão; faze aquilo que te pareça bom e reto que se nos faça.', ref:'Js 9:25'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Os reis de Canaã se unem contra Israel','Gibeom envia homens disfarçados','Israel examina o pão, mas não consulta a Deus','Josué faz aliança e jura','Três dias depois, descobrem a verdade','Os gibeonitas viram servos da casa de Deus'], ref:'Js 9', done:'O juramento foi mantido; a mentira teve consequência; e os gibeonitas acabaram servindo a Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E não pediram conselho à boca do Senhor', ref:'Js 9:14'}
  ]}
 ],
 notes:{
  engano:{tipo:'hist', t:'De terra mui distante', p:['Enquanto os reis de Canaã se uniam para guerrear (Js 9:1-2), Gibeom escolheu outro caminho: fingir que vinha de longe para fazer aliança, porque a lei só permitia paz com cidades distantes (Dt 20:10-18).','Henry diz que a falsidade dos gibeonitas não pode ser justificada, e que uma mentira puxa outra, e outra. Mesmo assim, eles reconheceram o poder do Senhor (Js 9:9-10, 24). Gibeom (el-Jib) fica a uns 10 km ao norte de Jerusalém.'], src:'Dt 20:10-18; Js 9:1-13,24; Matthew Henry, Comentário sobre Josué 9.'},
  conselho:{tipo:'teo', t:'Pela boca do Senhor', p:['Os israelitas examinaram as provas, o pão seco, os odres rotos, mas "não pediram conselho à boca do Senhor" (Js 9:14). Decidiram pelo que viram, sem orar.','O juramento feito em nome do Senhor foi mantido (Js 9:19-20). Séculos depois, Saul quebrou essa aliança, e Deus mandou fome sobre Israel até haver reparação (2Sm 21:1-6). Palavra dada diante de Deus não se desfaz.'], src:'Js 9:14-21; 2Sm 21:1-6; Sl 15:4; Pv 3:5-6.'},
  servos:{tipo:'teo', t:'Para a casa do meu Deus', p:['Josué os poupou, mas os fez rachadores de lenha e tiradores de água para a casa de Deus (Js 9:23,27). Ficaram perto do altar.','Gibeom virou cidade levítica (Js 21:17), e ali ficou o tabernáculo nos dias de Davi e Salomão (1Cr 16:39; 1Rs 3:4). Os netineus, servos do templo depois do exílio, talvez descendam deles (Ed 2:43). Até o engano Deus transformou em serviço.'], src:'Js 9:22-27; 21:17; 1Rs 3:4-5; 1Cr 16:39; Ed 2:43.'}
 },
 endTitle:'Sem consultar o Senhor', endText:'Os moradores de Gibeom, com medo, fingiram ter vindo de longe, com pão seco, odres rotos e roupas gastas, e pediram aliança. Israel examinou as provas, mas não consultou o Senhor, e Josué fez aliança com juramento. Três dias depois, descobriram que eram vizinhos. O juramento foi mantido, mas os gibeonitas se tornaram rachadores de lenha e tiradores de água para a casa de Deus.',
 events:[['Os reis se unem','Js 9:1-2'],['A astúcia de Gibeom','Js 9:4'],['De terra mui distante','Js 9:9'],['Não pediram conselho ao Senhor','Js 9:14'],['O juramento mantido','Js 9:19'],['Rachadores de lenha','Js 9:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E, se algum de vós tem falta de sabedoria, peça-a a Deus.','Tg 1:5'],['Seja, porém, o vosso falar: Sim, sim; não, não.','Mt 5:37'],['O que vem a mim de maneira nenhuma o lançarei fora.','Jo 6:37']]},
 promessa:{t:'Deus dá sabedoria a quem pede', ref:'Tg 1:5; Pv 3:5-6'},
 versiculo:{v:'E não pediram conselho à boca do Senhor', ref:'Js 9:14'},
 conversa:['Como os gibeonitas enganaram Israel? (Js 9:4-6)','Qual foi o erro de Israel? (Js 9:14)','O que aconteceu com os gibeonitas? (Js 9:23,27)'],
 read:'Leiam Josué 9:14 e Tiago 1:5. Perguntem: que decisão eu preciso levar a Deus antes de tomar?',
 estudo:{
  leitura:'Deuteronômio 20:10-18; Josué 9; 2 Samuel 21:1-6; Provérbios 3:5-6; Tiago 1:5',
  interpretar:[
   {q:'Por que os gibeonitas fingiram vir de longe?',
    ops:['Porque a lei permitia aliança com cidades distantes','Porque queriam vender pão e vinho aos israelitas','Porque tinham saído de Canaã muitos anos antes'],
    com:'Eles sabiam que Deus mandara destruir os povos de Canaã (Js 9:24) e que a paz só era permitida com os de longe (Dt 20:15).', refs:'Dt 20:10-18; Js 9:24'},
   {q:'Qual a lição de Js 9:14?',
    com:'Decisões que parecem óbvias também precisam de oração. Israel confiou nos olhos e nas provas, e foi enganado.', refs:'Js 9:14; Pv 3:5-6; Tg 1:5'},
   {q:'Por que Israel manteve o juramento?',
    ops:['Porque juraram pelo Senhor, e a palavra dada a Deus não se quebra','Porque precisavam de lenhadores e não queriam perder aquela ajuda','Porque os gibeonitas eram mais fortes e ameaçaram começar uma guerra'],
    com:'Juramos pelo Senhor; por isso não lhes podemos tocar (Js 9:19). Quando Saul quebrou o juramento, houve juízo (2Sm 21:1).', refs:'Js 9:19-20; 2Sm 21:1; Sl 15:4'}
  ],
  comparar:{t:'consultar a Deus', passagens:[
    {ref:'Js 9:14', t:'E não pediram conselho à boca do Senhor.'},
    {ref:'Pv 3:6', t:'Reconhece-o em todos os teus caminhos, e ele endireitará as tuas veredas.'},
    {ref:'Tg 1:5', t:'Se algum de vós tem falta de sabedoria, peça-a a Deus.'}],
   q:'O que essas passagens mostram?',
   com:'Toda decisão, grande ou pequena, deve passar por Deus; ele dá sabedoria a quem pede.'},
  cristo:'Os gibeonitas buscaram aliança por medo e mentira, e mesmo assim acabaram servindo junto ao altar de Deus. Em Cristo, não precisamos de disfarce: ele recebe quem vem como é (Jo 6:37), e nos faz servos da casa de Deus por graça. E Jesus, ao contrário de Josué, sempre buscou a vontade do Pai antes de agir (Jo 5:19).',
  aplicar:['Antes da próxima decisão importante, ore e peça conselho a Deus.','Há alguma promessa feita que você precisa cumprir?']
 }});

/* ===================== Js 10 ===================== */
CAPS.push({...ERA, id:'js-12', title:'Josué 10: o dia em que o sol parou', ref:'Js 10',
 scenes:[
  {place:'Cinco reis contra Gibeom', ref:'Js 10:1-8', bg:'gibeom', cue:'luto', flags:{gente:[{...JOS, x:140},{id:'mensageiro',nm:'Mensageiro de Gibeom',r:'laD',x:240}]},
   hot:[{n:'reis',x:300,y:240,label:'Sobe apressadamente'}], beats:[
    {nar:'Cinco reis dos amorreus, o de Jerusalém, o de Hebrom, o de Jarmute, o de Laquis e o de Eglom, se ajuntaram e sitiaram Gibeom. E os homens de Gibeom mandaram dizer a Josué: não retires as tuas mãos de teus servos; sobe apressadamente.', ref:'Js 10:5-6'},
    {game:'lacuna', w:'Gibeom', ops:['Jericó','Siló']},
    {who:'O Senhor', t:'Não os temas, porque os tenho dado na tua mão; nenhum deles parará diante de ti.', ref:'Js 10:8'},
    {game:'texto', q:'Por que Israel defendeu Gibeom?', ops:['Por causa da aliança jurada','Porque Gibeom pagou','Porque Jerusalém atacou Israel'], ref:'Js 9:15; 10:6', tip:'A palavra dada foi honrada.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pedras do céu', ref:'Js 10:9-11', bg:'gibeom', cue:'abraao', flags:{granizo:true, gente:[{...JOS, x:180}]},
   hot:[{n:'granizo',x:300,y:240,label:'Mais pelas pedras'}], beats:[
    {nar:'Josué subiu de Gilgal toda a noite. E o Senhor lançou sobre eles, do céu, grandes pedras; e foram muitos mais os que morreram das pedras da saraiva do que os que os filhos de Israel mataram à espada.', ref:'Js 10:9,11'},
    {game:'lacuna', w:'saraiva', ops:['chuva','neve']},
    {game:'texto', q:'O que matou mais inimigos?', ops:['As pedras de saraiva enviadas por Deus','As espadas de Israel','As flechas'], ref:'Js 10:11', tip:'A batalha era do Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Sol, detém-te', ref:'Js 10:12-15', bg:'gibeom', cue:'alianca', flags:{sol:true, gente:[{...JOS, x:200}]},
   hot:[{n:'sol',x:200,y:200,label:'Nunca houve dia semelhante'}], beats:[
    {who:'Josué', t:'Sol, detém-te em Gibeom, e tu, lua, no vale de Aijalom.', ref:'Js 10:12'},
    {game:'lacuna', w:'Sol', ops:['Mar','Vento']},
    {nar:'E não houve dia semelhante a este, nem antes nem depois dele, ouvindo o Senhor assim a voz de um homem; porque o Senhor pelejava por Israel.', ref:'Js 10:14'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Cinco reis cercam Gibeom','Gibeom pede socorro','Deus: não os temas','Josué marcha a noite toda','Pedras de saraiva caem do céu','Josué ora: sol, detém-te','Os cinco reis são presos na caverna de Maquedá'], ref:'Js 10', done:'Um dia sem igual: o Senhor pelejava por Israel.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não houve dia semelhante a este... porque o Senhor pelejava por Israel', ref:'Js 10:14'}
  ]}
 ],
 notes:{
  reis:{tipo:'hist', t:'Sobe apressadamente', p:['Cinco reis do sul, liderados por Adoni-Zedeque de Jerusalém, atacaram Gibeom por ter feito paz com Israel (Js 10:1-5). Gibeom pediu socorro, e Josué honrou a aliança (Js 10:6-7).','Laquis, uma das cidades, foi depois tomada por Josué (Js 10:31-32); escavações mostram ali uma grande cidade cananeia. Jerusalém ainda resistiria até Davi (Js 15:63; 2Sm 5:6-7).'], src:'Js 10:1-8,31-32; 15:63; 2Sm 5:6-7.'},
  granizo:{tipo:'teo', t:'Mais pelas pedras', p:['Josué marchou a noite toda de Gilgal até Gibeom, cerca de 30 km subindo a serra, e atacou de surpresa (Js 10:9). O Senhor confundiu os inimigos e lançou pedras de saraiva enquanto fugiam pela descida de Bete-Horom (Js 10:10-11).','Morreram mais pelas pedras de Deus do que pelas espadas de Israel (Js 10:11). A vitória era dele.'], src:'Js 10:9-11; Jó 38:22-23; Sl 18:12-14.'},
  sol:{tipo:'teo', t:'Nunca houve dia semelhante', p:['Josué orou diante de Israel: sol, detém-te em Gibeom; lua, no vale de Aijalom; e o sol parou quase um dia inteiro (Js 10:12-13). O texto cita o livro do Reto, uma coleção antiga de cânticos (Js 10:13; 2Sm 1:18).','Henry diz que Josué agiu por impulso do Espírito de Deus, e que não era preciso que ele falasse nos termos da astronomia moderna. A Bíblia descreve o que se viu da terra. Como Deus fez, o texto não explica; o ponto é: nunca houve dia assim, em que o Senhor ouviu a voz de um homem (Js 10:14).'], src:'Js 10:12-14; 2Sm 1:18; Is 28:21; Hc 3:11; Matthew Henry, Comentário sobre Josué 10.'}
 },
 endTitle:'O dia em que o sol parou', endText:'Cinco reis amorreus cercaram Gibeom por ter feito paz com Israel. Josué honrou a aliança, marchou a noite toda e atacou de surpresa. O Senhor confundiu os inimigos e lançou pedras de saraiva do céu, que mataram mais do que as espadas. Josué orou: sol, detém-te em Gibeom, e o sol parou quase um dia inteiro. Nunca houve dia como aquele, porque o Senhor pelejava por Israel. Depois Josué conquistou as cidades do sul.',
 events:[['Cinco reis contra Gibeom','Js 10:5'],['Sobe apressadamente','Js 10:6'],['Toda a noite de Gilgal','Js 10:9'],['Pedras do céu','Js 10:11'],['Sol, detém-te','Js 10:12'],['O Senhor pelejava por Israel','Js 10:14']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A oração feita por um justo pode muito em seus efeitos.','Tg 5:16'],['Se Deus é por nós, quem será contra nós?','Rm 8:31'],['E sustentando todas as coisas pela palavra do seu poder.','Hb 1:3']]},
 promessa:{t:'O Senhor peleja pelo seu povo', ref:'Js 10:14,42'},
 versiculo:{v:'Não houve dia semelhante a este... porque o Senhor pelejava por Israel', ref:'Js 10:14'},
 conversa:['Por que Israel defendeu Gibeom? (Js 10:6)','O que caiu do céu? (Js 10:11)','O que Josué pediu ao sol? (Js 10:12)'],
 read:'Leiam Josué 10:6-14 e Tiago 5:16-18. Perguntem: que pedido "grande demais" eu tenho medo de fazer a Deus?',
 estudo:{
  leitura:'Josué 10; 2 Samuel 1:17-18; Habacuque 3:10-11; Tiago 5:16-18; Hebreus 1:3',
  interpretar:[
   {q:'O que a defesa de Gibeom mostra?',
    ops:['Que Israel cumpriu a aliança, mesmo feita por engano','Que Israel se arrependeu da aliança e quis voltar atrás','Que os gibeonitas eram parentes distantes de Israel'],
    com:'Os gibeonitas pediram socorro e Josué subiu (Js 10:6-7). Deus abençoou a fidelidade à palavra dada (Js 10:8).', refs:'Js 9:19; 10:6-8'},
   {q:'Como entender o sol parado?',
    com:'O texto descreve o que se viu da terra, como nós dizemos "o sol nasce" (Js 10:13). O ponto é que o Senhor, Criador do céu, ouviu a oração de um homem e estendeu o dia da vitória (Js 10:14).', refs:'Js 10:12-14; Sl 74:16-17; Hb 1:3'},
   {q:'Qual a conclusão do capítulo?',
    ops:['O Senhor pelejava por Israel','O sol obedecia a Josué','Israel lutava com armas melhores'],
    com:'Tomou Josué todos estes reis... porquanto o Senhor, Deus de Israel, pelejava por Israel (Js 10:42).', refs:'Js 10:14,42'}
  ],
  comparar:{t:'o Senhor peleja', passagens:[
    {ref:'Êx 14:14', t:'O Senhor pelejará por vós, e vos calareis.'},
    {ref:'Js 10:14', t:'Porque o Senhor pelejava por Israel.'},
    {ref:'Rm 8:31', t:'Se Deus é por nós, quem será contra nós?'}],
   q:'O que essas passagens mostram?',
   com:'Do mar Vermelho a Gibeom e à igreja, a vitória do povo de Deus vem de Deus lutando por ele.'},
  cristo:'Em Gibeom, Deus ouviu a voz de um homem, e o céu obedeceu. Jesus, o verdadeiro Josué, é aquele por quem todas as coisas foram feitas e que sustenta tudo pela palavra do seu poder (Hb 1:3). Na cruz, o sol escureceu (Lc 23:44-45): ali ele venceu a batalha decisiva por nós.',
  aplicar:['Faça a Deus um pedido ousado, confiando que ele ouve.','Cumpra uma palavra dada, mesmo que custe, como Josué com Gibeom.']
 }});

})();
