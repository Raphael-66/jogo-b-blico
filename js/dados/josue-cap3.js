/* Josué capítulo por capítulo, lote 3: Js 11 – 19. */
window.CAPS = window.CAPS || [];
(function(){
const JOS = {id:'josue', nm:'Josué', k:'old', r:'laB'}, CAL = {id:'calebe', nm:'Calebe', k:'old', r:'laD'};
const ELEAZAR = {id:'eleazar', nm:'Eleazar', r:'laE'}, ACSA = {id:'acsa', nm:'Acsa', k:'woman', r:'laC'};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200},{id:'hebreus',nm:'Hebreia',k:'woman',r:'laE',x:260}];
const ERA = {era:'terra', eraName:'A terra e os juízes'};

/* ===================== Js 11–12 ===================== */
CAPS.push({...ERA, id:'js-13', title:'Josué 11–12: as vitórias no norte e Hazor', ref:'Js 11–12',
 scenes:[
  {place:'Junto às águas de Merom', ref:'Js 11:1-9', bg:'campina', cue:'luto', flags:{gente:[{...JOS, x:150},...HEB.slice(0,2).map((h,i) => ({...h, x:240 + i*60}))]},
   hot:[{n:'merom',x:300,y:240,label:'Como a areia do mar'}], beats:[
    {nar:'Jabim, rei de Hazor, ajuntou os reis do norte, um povo numeroso como a areia que está na praia do mar, com muitíssimos cavalos e carros; e vieram e acamparam junto às águas de Merom.', ref:'Js 11:1-5'},
    {game:'lacuna', w:'carros', ops:['barcos','camelos']},
    {who:'O Senhor', t:'Não temas diante deles, porque amanhã, a esta mesma hora, eu os darei todos feridos diante dos filhos de Israel; os seus cavalos jarretarás e os seus carros queimarás a fogo.', ref:'Js 11:6'},
    {game:'texto', q:'O que Deus mandou fazer com os cavalos e carros?', ops:['Jarretar os cavalos e queimar os carros','Usá-los no exército de Israel','Vendê-los ao Egito'], ref:'Js 11:6,9', tip:'Israel não devia confiar em cavalos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Hazor queimada', ref:'Js 11:10-15', bg:'gibeom', cue:'abraao', flags:{fumaca:true, gente:[{...JOS, x:180}]},
   hot:[{n:'hazor',x:300,y:240,label:'A cabeça de todos os reinos'}], beats:[
    {nar:'E, naquele mesmo tempo, Josué tomou a Hazor, porque Hazor, dantes, era a cabeça de todos estes reinos, e a queimou a fogo.', ref:'Js 11:10-11'},
    {game:'lacuna', w:'Hazor', ops:['Gaza','Hebrom']},
    {nar:'Como ordenara o Senhor a Moisés, seu servo, assim Moisés ordenou a Josué; e assim Josué o fez; nem uma só palavra tirou de tudo o que o Senhor ordenara a Moisés.', ref:'Js 11:15'},
    {game:'texto', q:'Por que Hazor foi queimada e as outras cidades não?', ops:['Era a cabeça dos reinos do norte','Era a menor','Por acaso'], ref:'Js 11:10-13', tip:'A capital da coalizão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Trinta e um reis', ref:'Js 11:16 – 12:24', bg:'campina', cue:'alianca', flags:{gente:HEB.map((h,i) => ({...h, x:130 + i*70}))},
   hot:[{n:'reis',x:300,y:240,label:'E a terra repousou'}], beats:[
    {nar:'Muitos dias Josué fez guerra contra todos estes reis. Assim, Josué tomou toda esta terra, conforme tudo o que o Senhor tinha dito a Moisés; e a terra repousou da guerra.', ref:'Js 11:18,23'},
    {game:'lacuna', w:'repousou', ops:['secou','tremeu']},
    {game:'ordem', prompt:'Ponha as campanhas em ordem.', items:['Jericó e Ai','O sul: os cinco reis de Gibeom','O norte: Jabim de Hazor','A terra repousa da guerra','A lista dos trinta e um reis vencidos'], ref:'Js 6–12', done:'Centro, sul e norte: a terra foi tomada em campanhas, e Deus deu repouso.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Josué tomou toda esta terra... e a terra repousou da guerra', ref:'Js 11:23'}
  ]}
 ],
 notes:{
  merom:{tipo:'hist', t:'Como a areia do mar', p:['Jabim, rei de Hazor, reuniu os reis do norte com um exército enorme e carros de guerra, junto às águas de Merom, perto da Galileia (Js 11:1-5). Israel lutava a pé.','Deus mandou jarretar os cavalos e queimar os carros (Js 11:6,9): Israel não devia confiar em cavalos, mas no Senhor (Dt 17:16; Sl 20:7). Henry diz que Deus proporciona as nossas provas à nossa força, e a nossa força às nossas provas.'], src:'Dt 17:16; Js 11:1-9; Sl 20:7; Matthew Henry, Comentário sobre Josué 11.'},
  hazor:{tipo:'hist', t:'A cabeça de todos os reinos', p:['Hazor era a maior cidade cananeia, com cerca de 80 hectares, "a cabeça de todos estes reinos" (Js 11:10). Josué a queimou; as outras cidades nos montes ficaram de pé (Js 11:13).','As escavações acharam em Hazor uma grande camada de incêndio na Idade do Bronze Final, com estátuas de deuses mutiladas. A data exata é discutida, mas o retrato de uma cidade poderosa destruída pelo fogo bate com o texto.'], src:'Js 11:10-15; Jz 4:2; 1Rs 9:15.'},
  reis:{tipo:'teo', t:'E a terra repousou', p:['A conquista levou "muitos dias" (Js 11:18), talvez sete anos (compare Js 14:7,10). Josué fez tudo o que Deus mandara a Moisés, sem tirar uma palavra (Js 11:15).','O capítulo 12 lista trinta e um reis vencidos. Henry observa que a guerra não terminou numa paz com os cananeus, que era proibida, mas numa paz livre deles. Ainda restava terra a possuir (Js 13:1), mas o descanso de Deus tinha começado.'], src:'Js 11:16 – 12:24; 13:1; 21:44; Hb 4:8-10; Matthew Henry, Comentário sobre Josué 11.'}
 },
 endTitle:'A terra repousou', endText:'Jabim, rei de Hazor, reuniu os reis do norte com um exército como a areia do mar e muitos carros, junto às águas de Merom. Deus disse: não temas. Israel venceu, jarretou os cavalos e queimou os carros. Josué queimou Hazor, a cabeça daqueles reinos, e fez tudo o que Deus mandara a Moisés. Depois de muitos dias de guerra, trinta e um reis foram vencidos, e a terra repousou.',
 events:[['Jabim reúne os reis do norte','Js 11:1'],['Águas de Merom','Js 11:5'],['Não temas','Js 11:6'],['Hazor queimada','Js 11:11'],['Nem uma palavra tirou','Js 11:15'],['A terra repousou','Js 11:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque, se Josué lhes houvesse dado repouso, não falaria depois disso de outro dia.','Hb 4:8'],['Resta ainda um repouso para o povo de Deus.','Hb 4:9'],['Em todas estas coisas somos mais do que vencedores.','Rm 8:37']]},
 promessa:{t:'Deus dá repouso depois da luta', ref:'Js 11:23; Hb 4:9'},
 versiculo:{v:'Josué tomou toda esta terra... e a terra repousou da guerra', ref:'Js 11:23'},
 conversa:['Quem liderava os reis do norte? (Js 11:1)','O que fazer com os carros? (Js 11:6)','Quantos reis foram vencidos? (Js 12:24)'],
 read:'Leiam Josué 11:6-15,23 e Hebreus 4:8-11. Perguntem: em que confio, nos meus "carros" ou no Senhor?',
 estudo:{
  leitura:'Deuteronômio 17:16; Josué 11–12; Salmo 20:7; Hebreus 4:1-11',
  interpretar:[
   {q:'Por que destruir cavalos e carros em vez de usá-los?',
    ops:['Para Israel não confiar em força militar, mas em Deus','Para que os cananeus não os tomassem de volta depois da batalha','Para mostrar que os animais eram impuros segundo a lei'],
    com:'Os seus cavalos jarretarás e os seus carros queimarás (Js 11:6). Uns confiam em carros, nós no nome do Senhor (Sl 20:7).', refs:'Js 11:6,9; Dt 17:16; Sl 20:7'},
   {q:'O que se destaca sobre a obediência de Josué?',
    com:'Nem uma só palavra tirou do que o Senhor ordenara (Js 11:15). A conquista foi obra de Deus feita por um servo obediente.', refs:'Js 1:7-8; 11:15'},
   {q:'O repouso de Josué foi o final?',
    ops:['Não: Hebreus fala de um repouso maior em Cristo','Sim: depois dele Israel nunca mais teve inimigos','Não: o repouso final veio com o rei Saul'],
    com:'Se Josué lhes houvesse dado repouso, não se falaria depois de outro dia (Hb 4:8). Resta um descanso para o povo de Deus (Hb 4:9).', refs:'Js 11:23; Hb 4:8-10'}
  ],
  comparar:{t:'repouso', passagens:[
    {ref:'Js 11:23', t:'E a terra repousou da guerra.'},
    {ref:'Mt 11:28', t:'Vinde a mim... e eu vos aliviarei.'},
    {ref:'Hb 4:9', t:'Portanto, resta ainda um repouso para o povo de Deus.'}],
   q:'O que essas passagens mostram?',
   com:'O descanso da terra apontava para o descanso que só Cristo dá.'},
  cristo:'Josué venceu reis e deu repouso à terra, mas os inimigos voltariam. Jesus, o verdadeiro Josué, venceu os inimigos maiores e dá um descanso que não acaba (Mt 11:28; Hb 4:9-10). Nele, confiamos não em carros, mas no nome do Senhor.',
  aplicar:['Que "carro" ou "cavalo" (dinheiro, habilidade) tem tomado o lugar da confiança em Deus?','Descanse hoje em algo que Cristo já venceu.']
 }});

/* ===================== Js 13 ===================== */
CAPS.push({...ERA, id:'js-14', title:'Josué 13: a terra que ainda resta', ref:'Js 13',
 scenes:[
  {place:'Já estás velho', ref:'Js 13:1-7', bg:'arraial', cue:'sonho', flags:{gente:[{...JOS, x:200}]},
   hot:[{n:'resta',x:300,y:240,label:'Muitíssima terra'}], beats:[
    {who:'O Senhor', t:'Já estás velho, entrado em dias; e ainda muitíssima terra ficou para possuir.', ref:'Js 13:1'},
    {game:'lacuna', w:'velho', ops:['cansado','rico']},
    {who:'O Senhor', t:'Eu os lançarei de diante dos filhos de Israel; tão somente reparte-a a Israel em herança, como te tenho mandado.', ref:'Js 13:6'},
    {game:'texto', q:'O que Deus disse a Josué velho?', ops:['Ainda resta muita terra; reparte-a como herança','A obra está terminada','Volte ao Egito'], ref:'Js 13:1,6', tip:'A obra continuava.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Além do Jordão', ref:'Js 13:8-14', bg:'jordao', cue:'abraao', flags:{gente:HEB.slice(0,2).map((h,i) => ({...h, x:170 + i*80}))},
   hot:[{n:'leste',x:300,y:240,label:'Rúben, Gade e Manassés'}], beats:[
    {nar:'Rúben, Gade e a meia tribo de Manassés já tinham recebido a sua herança dalém do Jordão, ao oriente, como lha deu Moisés.', ref:'Js 13:8'},
    {game:'lacuna', w:'oriente', ops:['ocidente','mar']},
    {nar:'Porém os filhos de Israel não expeliram os gesuritas, nem os maacatitas.', ref:'Js 13:13'},
    {game:'texto', q:'Quem não foi expulso?', ops:['Os gesuritas e os maacatitas','Os amorreus de Seom','Ninguém'], ref:'Js 13:13', tip:'O primeiro sinal de uma conquista incompleta.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor é a sua herança', ref:'Js 13:14,33', bg:'tabernaculo', cue:'alianca', flags:{fogo:true, gente:[{id:'levita',nm:'Levita',r:'laD',x:200}]},
   hot:[{n:'levi',x:300,y:240,label:'Sem herança de terra'}], beats:[
    {nar:'Porém à tribo de Levi Moisés não deu herança; o Senhor, Deus de Israel, é a sua herança, como já lhe tinha dito.', ref:'Js 13:33'},
    {game:'lacuna', w:'Levi', ops:['Judá','Dã']},
    {game:'classificar', prompt:'De que lado do Jordão ficava a herança?', cats:['Leste do Jordão','Oeste do Jordão'], ref:'Js 13–19', done:'Duas tribos e meia a leste; nove e meia a oeste; Levi espalhada, com o Senhor por herança.', items:[
      {t:'Rúben', c:'Leste do Jordão', ref:'Js 13:15'},
      {t:'Gade', c:'Leste do Jordão', ref:'Js 13:24'},
      {t:'Judá', c:'Oeste do Jordão', ref:'Js 15:1'},
      {t:'Efraim', c:'Oeste do Jordão', ref:'Js 16:5'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor, Deus de Israel, é a sua herança', ref:'Js 13:33'}
  ]}
 ],
 notes:{
  resta:{tipo:'teo', t:'Muitíssima terra', p:['Josué estava velho, e ainda restava muita terra: o litoral filisteu, a região dos gesuritas, o Líbano (Js 13:1-6). Henry observa que Deus prometeu fazer os israelitas senhores de todas as regiões ainda não conquistadas.','A ordem era repartir a terra mesmo antes de conquistada por completo (Js 13:6-7): a herança era garantida pela promessa. A parte de Israel era possuir na prática.'], src:'Js 13:1-7; 23:4-5; Matthew Henry, Comentário sobre Josué 13.'},
  leste:{tipo:'hist', t:'Rúben, Gade e Manassés', p:['As terras de Seom e Ogue, a leste do Jordão, já tinham sido dadas por Moisés a Rúben, Gade e meia tribo de Manassés (Js 13:8-32; Nm 32). O texto lembra Balaão, morto à espada (Js 13:22).','Mas aparece o primeiro sinal de conquista incompleta: os gesuritas e os maacatitas não foram expulsos (Js 13:13). Absalão seria neto de um rei de Gesur (2Sm 3:3).'], src:'Nm 32; Js 13:8-32; 2Sm 3:3.'},
  levi:{tipo:'teo', t:'Sem herança de terra', p:['Duas vezes o capítulo diz: Levi não recebeu terra; o Senhor e as suas ofertas são a sua herança (Js 13:14,33; Dt 18:1-2).','Os levitas receberiam cidades no meio das tribos (Js 21). A maior herança não era território, mas o próprio Deus (Sl 16:5).'], src:'Nm 18:20; Dt 18:1-2; Js 13:14,33; 21; Sl 16:5.'}
 },
 endTitle:'A terra que resta', endText:'Josué estava velho, e Deus lhe disse: ainda resta muita terra para possuir; eu a darei, e tu a reparte em herança. O capítulo lembra que Rúben, Gade e meia tribo de Manassés já tinham a sua herança a leste do Jordão, dada por Moisés, mas que os gesuritas e maacatitas não foram expulsos. E Levi não recebeu terra: o Senhor era a sua herança.',
 events:[['Já estás velho','Js 13:1'],['Muita terra para possuir','Js 13:1'],['Eu os lançarei fora','Js 13:6'],['A herança a leste do Jordão','Js 13:8'],['Gesur e Maacá ficam','Js 13:13'],['O Senhor é a herança de Levi','Js 13:33']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não que já a tenha alcançado... mas prossigo.','Fp 3:12'],['Para uma herança incorruptível... guardada nos céus para vós.','1Pe 1:4'],['Combati o bom combate, acabei a carreira, guardei a fé.','2Tm 4:7']]},
 promessa:{t:'Deus garante a herança antes de ela ser conquistada', ref:'Js 13:6'},
 versiculo:{v:'O Senhor, Deus de Israel, é a sua herança', ref:'Js 13:33'},
 conversa:['O que Deus disse a Josué velho? (Js 13:1)','Quais tribos ficaram a leste? (Js 13:8)','Qual era a herança de Levi? (Js 13:33)'],
 read:'Leiam Josué 13:1-7 e Filipenses 3:12-14. Perguntem: que "terra ainda resta" na minha vida com Deus?',
 estudo:{
  leitura:'Números 32; Josué 13; Salmo 16:5-6; Filipenses 3:12-14; 1 Pedro 1:3-5',
  interpretar:[
   {q:'Por que repartir uma terra ainda não conquistada?',
    ops:['Porque a promessa de Deus garantia a herança','Porque Josué já estava velho e tinha pressa','Porque as tribos ameaçavam começar uma guerra'],
    com:'Eu os lançarei... tão somente reparte-a (Js 13:6). A posse futura era certa pela palavra de Deus.', refs:'Js 13:6-7; Hb 11:1'},
   {q:'O que significa Js 13:13?',
    com:'É o primeiro aviso de que Israel não expulsou todos os povos. Esses restos seriam espinhos depois (Nm 33:55; Jz 1–2).', refs:'Nm 33:55; Js 13:13; Jz 2:1-3'},
   {q:'Por que Levi não recebeu território?',
    ops:['Porque o Senhor e as ofertas eram a sua herança','Porque Levi era a menor tribo e não sabia plantar','Porque os levitas recusaram a parte que lhes caiu'],
    com:'O Senhor, Deus de Israel, é a sua herança (Js 13:33).', refs:'Js 13:14,33; Nm 18:20'}
  ],
  comparar:{t:'ainda resta', passagens:[
    {ref:'Js 13:1', t:'E ainda muitíssima terra ficou para possuir.'},
    {ref:'Fp 3:12', t:'Não que já a tenha alcançado... mas prossigo.'},
    {ref:'Hb 4:1', t:'Temamos, pois, que, porventura, deixada a promessa de entrar no seu repouso, pareça que algum de vós fique para trás.'}],
   q:'O que essas passagens mostram?',
   com:'O povo de Deus sempre tem "terra a possuir": seguir adiante no que Deus já prometeu.'},
  cristo:'Muita terra restava, mas a herança estava garantida pela promessa. Em Cristo, a nossa herança é certa e guardada nos céus (1Pe 1:4), e mesmo assim prosseguimos para alcançar aquilo para o qual fomos alcançados (Fp 3:12). E, como Levi, temos o próprio Senhor por herança.',
  aplicar:['Que área da sua vida cristã ainda é "terra a possuir"?','Agradeça porque a sua herança em Cristo já está garantida.']
 }});

/* ===================== Js 14 ===================== */
CAPS.push({...ERA, id:'js-15', title:'Josué 14: Calebe, dá-me este monte', ref:'Js 14',
 scenes:[
  {place:'Eleazar e Josué repartem', ref:'Js 14:1-5', bg:'arraial', cue:'alianca', flags:{gente:[{...ELEAZAR, x:140},{...JOS, x:220}]},
   hot:[{n:'sorte',x:300,y:240,label:'Por sorte'}], beats:[
    {nar:'Isto, pois, é o que os filhos de Israel tiveram em herança na terra de Canaã, o que Eleazar, o sacerdote, e Josué, e os cabeças dos pais das tribos lhes repartiram por sorte.', ref:'Js 14:1-2'},
    {game:'lacuna', w:'sorte', ops:['força','idade']},
    {game:'texto', q:'Como a terra foi repartida?', ops:['Por sorte, diante de Eleazar e Josué','Pela força de cada tribo','Pelo dinheiro'], ref:'Js 14:2', tip:'Deus decidia pela sorte.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Perseverei em seguir', ref:'Js 14:6-11', bg:'arraial', cue:'abraao', flags:{gente:[{...CAL, x:150},{...JOS, x:240}]},
   hot:[{n:'calebe',x:300,y:240,label:'Oitenta e cinco anos'}], beats:[
    {who:'Calebe', t:'Quarenta anos tinha eu quando Moisés me enviou a espiar a terra; e eu lhe trouxe resposta, como sentia no meu coração. Eu perseverei em seguir o Senhor, meu Deus.', ref:'Js 14:7-8'},
    {game:'lacuna', w:'perseverei', ops:['desisti','fugi']},
    {who:'Calebe', t:'E, agora, eis que já hoje sou da idade de oitenta e cinco anos. E ainda hoje estou tão forte como no dia em que Moisés me enviou.', ref:'Js 14:10-11'},
    {game:'texto', q:'Que idade tinha Calebe ao pedir a herança?', ops:['Oitenta e cinco anos','Quarenta anos','Cem anos'], ref:'Js 14:10', tip:'Quarenta e cinco anos depois de Cades.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Dá-me este monte', ref:'Js 14:12-15', bg:'campina', cue:'alianca', flags:{gente:[{...CAL, x:180},{...JOS, x:260}]},
   hot:[{n:'monte',x:300,y:240,label:'Onde estão os anaquins'}], beats:[
    {who:'Calebe', t:'Agora, pois, dá-me este monte de que o Senhor falou aquele dia; pois naquele dia tu ouviste que estavam ali os anaquins, e grandes e fortes cidades. Porventura, o Senhor será comigo, para os expelir.', ref:'Js 14:12'},
    {game:'lacuna', w:'monte', ops:['vale','rio']},
    {nar:'E Josué o abençoou e deu a Calebe Hebrom em herança, porquanto perseverara em seguir o Senhor, Deus de Israel.', ref:'Js 14:13-14'},
    {game:'quem', ops:['Calebe','Josué'], ref:'Js 14', done:'Calebe pediu o lugar mais difícil, onde estavam os gigantes que assustaram a geração antiga.', items:[
      {t:'Eu perseverei em seguir o Senhor, meu Deus.', who:'Calebe', ref:'Js 14:8'},
      {t:'Dá-me este monte.', who:'Calebe', ref:'Js 14:12'},
      {t:'Deu a Calebe Hebrom em herança.', who:'Josué', ref:'Js 14:13'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Dá-me este monte de que o Senhor falou aquele dia', ref:'Js 14:12'}
  ]}
 ],
 notes:{
  sorte:{tipo:'hist', t:'Por sorte', p:['A divisão da terra foi feita por sorte, diante de Eleazar, o sumo sacerdote, Josué e os chefes das tribos, como Moisés mandou (Js 14:1-2; Nm 34:16-29).','A sorte não era acaso: a sorte se lança no regaço, mas do Senhor procede toda a determinação (Pv 16:33). Cada tribo recebia a herança das mãos de Deus.'], src:'Nm 26:55-56; 34:16-29; Js 14:1-5; Pv 16:33.'},
  calebe:{tipo:'teo', t:'Oitenta e cinco anos', p:['Calebe lembrou Cades: quarenta e cinco anos antes, ele e Josué foram os únicos espias fiéis (Js 14:6-8; Nm 14:6-9,24). Deus prometera que ele entraria (Nm 14:24).','Henry nota que Calebe fez jus ao seu nome, que quer dizer "todo coração". Aos oitenta e cinco, estava forte como aos quarenta (Js 14:11). A fidelidade de Deus o sustentou.'], src:'Nm 14:6-9,24; Js 14:6-11; Matthew Henry, Comentário sobre Josué 14.'},
  monte:{tipo:'teo', t:'Onde estão os anaquins', p:['Calebe não pediu um lugar fácil: pediu Hebrom, a serra onde estavam os anaquins, os gigantes que fizeram Israel se sentir como gafanhotos (Js 14:12; Nm 13:33).','"Porventura o Senhor será comigo": a coragem dele vinha de Deus. Henry diz que Hebrom ficou com Calebe e seus herdeiros, porque ele seguiu inteiramente o Senhor. Hebrom seria depois cidade de refúgio e primeira capital de Davi (Js 20:7; 2Sm 2:1-4).'], src:'Nm 13:22,33; Js 14:12-15; 15:13-14; 2Sm 2:1-4; Matthew Henry, Comentário sobre Josué 14.'}
 },
 endTitle:'Dá-me este monte', endText:'Eleazar e Josué repartiram a terra por sorte. Calebe chegou e lembrou: aos quarenta anos fui espia e perseverei em seguir o Senhor; hoje tenho oitenta e cinco e estou tão forte quanto antes. E pediu: dá-me este monte, onde estão os gigantes e as cidades fortes; o Senhor será comigo para expulsá-los. Josué o abençoou e lhe deu Hebrom, porque ele seguiu inteiramente o Senhor.',
 events:[['Repartida por sorte','Js 14:2'],['Calebe se aproxima','Js 14:6'],['Quarenta anos em Cades','Js 14:7'],['Perseverei em seguir o Senhor','Js 14:8'],['Oitenta e cinco anos, ainda forte','Js 14:10-11'],['Dá-me este monte','Js 14:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ainda que o nosso homem exterior se corrompa, o interior, contudo, se renova de dia em dia.','2Co 4:16'],['Combati o bom combate, acabei a carreira, guardei a fé.','2Tm 4:7'],['Posso todas as coisas naquele que me fortalece.','Fp 4:13']]},
 promessa:{t:'Deus honra quem o segue de todo o coração', ref:'Js 14:9,14'},
 versiculo:{v:'Dá-me este monte de que o Senhor falou aquele dia', ref:'Js 14:12'},
 conversa:['Como a terra foi repartida? (Js 14:2)','Que idade Calebe tinha? (Js 14:10)','Que monte Calebe pediu? (Js 14:12)'],
 read:'Leiam Josué 14:6-14 e Números 14:24. Perguntem: que "monte difícil" Deus quer que eu enfrente com fé?',
 estudo:{
  leitura:'Números 13:30 – 14:24; Josué 14; 15:13-14; 2 Coríntios 4:16-18; Filipenses 4:13',
  interpretar:[
   {q:'O que significa "perseverei em seguir o Senhor"?',
    ops:['Seguir a Deus por inteiro, sem voltar atrás, por toda a vida','Seguir a Deus nos dias de festa e cuidar da própria vida nos outros dias','Seguir a Moisés enquanto ele viveu, e depois escolher outro caminho'],
    com:'Calebe repete isso três vezes (Js 14:8,9,14). Por quarenta e cinco anos, no deserto e na conquista, ele não mudou.', refs:'Nm 14:24; Js 14:8-14'},
   {q:'Por que Calebe pediu o lugar dos gigantes?',
    com:'Porque era o monte que Deus prometera (Js 14:12) e porque confiava que Deus estaria com ele. Os gigantes que assustaram a geração antiga não o assustavam.', refs:'Nm 13:33; Js 14:12'},
   {q:'O que aconteceu com Hebrom depois?',
    ops:['Calebe expulsou os anaquins, e a cidade foi importante na história de Israel','Calebe a vendeu aos filisteus, e a cidade desapareceu da história de Israel','Josué a tomou de volta de Calebe e a entregou à tribo de Benjamim'],
    com:'Calebe expeliu os três filhos de Enaque (Js 15:14). Hebrom seria cidade de refúgio (Js 20:7) e capital de Davi (2Sm 5:5).', refs:'Js 15:13-14; 20:7; 2Sm 5:5'}
  ],
  comparar:{t:'de todo o coração', passagens:[
    {ref:'Nm 14:24', t:'O meu servo Calebe, porquanto nele houve outro espírito, e perseverou em seguir-me.'},
    {ref:'Js 14:14', t:'Porquanto perseverara em seguir o Senhor.'},
    {ref:'2Tm 4:7', t:'Combati o bom combate, acabei a carreira, guardei a fé.'}],
   q:'O que essas passagens mostram?',
   com:'Calebe e Paulo terminaram como começaram: fiéis. A promessa de Deus os sustentou até o fim.'},
  cristo:'Calebe seguiu o Senhor por inteiro e recebeu a herança prometida. Jesus é o fiel por excelência, que fez sempre a vontade do Pai até a cruz (Jo 4:34; Fp 2:8). Nele, mesmo envelhecendo, o nosso interior se renova (2Co 4:16), e podemos pedir "este monte" confiando que ele está conosco.',
  aplicar:['Que "monte" difícil você tem evitado? Leve-o a Deus com fé.','Ore pelos irmãos mais velhos da igreja, para que terminem fortes como Calebe.']
 }});

/* ===================== Js 15 ===================== */
CAPS.push({...ERA, id:'js-16', title:'Josué 15: a herança de Judá, Acsa e as fontes', ref:'Js 15',
 scenes:[
  {place:'As fronteiras de Judá', ref:'Js 15:1-12', bg:'campina', cue:'abraao', flags:{gente:HEB.slice(0,2).map((h,i) => ({...h, x:170 + i*80}))},
   hot:[{n:'fronteiras',x:300,y:240,label:'Do mar Salgado ao mar Grande'}], beats:[
    {nar:'Esta foi a sorte da tribo dos filhos de Judá: até ao termo de Edom, o deserto de Zim para o sul. O termo do oriente era o mar Salgado, e o termo do ocidente, o mar Grande.', ref:'Js 15:1-12'},
    {game:'lacuna', w:'Judá', ops:['Dã','Aser']},
    {game:'texto', q:'Quais eram os limites leste e oeste de Judá?', ops:['O mar Salgado e o mar Grande','O Jordão e o Nilo','Hebrom e Jericó'], ref:'Js 15:5,12', tip:'De mar a mar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Dá-me também fontes de águas', ref:'Js 15:13-19', bg:'campina', cue:'sonho', flags:{gente:[{...CAL, x:130},{...ACSA, x:210},{id:'otniel',nm:'Otniel',r:'laA',x:280}]},
   hot:[{n:'acsa',x:300,y:240,label:'As fontes de cima e de baixo'}], beats:[
    {nar:'Calebe disse: quem ferir a Quiriate-Sefer e a tomar, lhe darei a minha filha Acsa por mulher. Otniel a tomou, e Calebe lhe deu a sua filha Acsa.', ref:'Js 15:16-17'},
    {who:'Acsa', t:'Dá-me uma bênção; pois me deste terra seca, dá-me também fontes de águas.', ref:'Js 15:19'},
    {game:'lacuna', w:'fontes', ops:['ovelhas','joias']},
    {nar:'Então, lhe deu as fontes superiores e as fontes inferiores.', ref:'Js 15:19'},
    {game:'texto', q:'O que Acsa pediu ao pai?', ops:['Fontes de águas para a terra seca','Ouro','Uma cidade'], ref:'Js 15:19', tip:'O Neguebe era terra seca.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os jebuseus em Jerusalém', ref:'Js 15:20-63', bg:'campina', cue:'luto', flags:{gente:[{id:'judeu',nm:'Homem de Judá',r:'laD',x:180}]},
   hot:[{n:'jebuseus',x:300,y:240,label:'Não os puderam expulsar'}], beats:[
    {nar:'Não puderam, porém, os filhos de Judá expelir os jebuseus que habitavam em Jerusalém; assim, habitaram os jebuseus com os filhos de Judá em Jerusalém até ao dia de hoje.', ref:'Js 15:63'},
    {game:'lacuna', w:'jebuseus', ops:['egípcios','filisteus']},
    {game:'ordem', prompt:'Ponha o capítulo em ordem.', items:['As fronteiras de Judá','Calebe recebe Hebrom e expulsa os anaquins','Otniel toma Quiriate-Sefer','Acsa pede as fontes','A lista das cidades de Judá','Jerusalém continua com os jebuseus'], ref:'Js 15', done:'Judá recebeu a maior herança, mas Jerusalém ficaria para Davi conquistar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Dá-me uma bênção; pois me deste terra seca, dá-me também fontes de águas', ref:'Js 15:19'}
  ]}
 ],
 notes:{
  fronteiras:{tipo:'hist', t:'Do mar Salgado ao mar Grande', p:['Judá recebeu a primeira e maior herança no sul: do deserto de Zim e Cades ao sul até perto de Jerusalém ao norte, do mar Salgado ao mar Grande (Js 15:1-12).','A lista de mais de cem cidades (Js 15:20-62) divide Judá em regiões: o Neguebe, a Sefelá (colinas), a serra e o deserto junto ao mar Salgado. Era a tribo de onde viria Davi e, depois, o Cristo (Gn 49:10).'], src:'Gn 49:8-10; Js 15:1-62.'},
  acsa:{tipo:'teo', t:'As fontes de cima e de baixo', p:['Otniel, sobrinho de Calebe, tomou Quiriate-Sefer (Debir) e ganhou Acsa por esposa (Js 15:16-17). Otniel seria o primeiro juiz de Israel (Jz 3:9-11).','Acsa recebeu terra no Neguebe, seca. Henry nota que era terra, sim, mas terra do sul, seca e sujeita a ressecar. Ela pediu ao pai uma bênção a mais, e Henry diz que ela obteve mais ao pedir: as fontes de cima e as de baixo (Js 15:18-19). Jesus disse: se vós, sendo maus, sabeis dar boas coisas aos filhos, quanto mais o Pai (Lc 11:13).'], src:'Js 15:13-19; Jz 1:11-15; 3:9-11; Lc 11:9-13; Matthew Henry, Comentário sobre Josué 15.'},
  jebuseus:{tipo:'hist', t:'Não os puderam expulsar', p:['Judá não conseguiu expulsar os jebuseus de Jerusalém (Js 15:63). A cidade ficou na fronteira entre Judá e Benjamim (Js 18:16,28).','Só Davi a tomaria, cerca de quatro séculos depois, e a faria a cidade de Davi (2Sm 5:6-9). Outra marca de uma conquista que ficou incompleta.'], src:'Js 15:63; 18:28; Jz 1:21; 2Sm 5:6-9.'}
 },
 endTitle:'Fontes de águas', endText:'Judá recebeu a maior herança, do mar Salgado ao mar Grande. Calebe tomou Hebrom e expulsou os anaquins, e prometeu a filha Acsa a quem tomasse Quiriate-Sefer; Otniel a tomou. Acsa recebeu terra seca e pediu ao pai: dá-me uma bênção, dá-me também fontes de águas. Calebe lhe deu as fontes de cima e as de baixo. Mas Judá não conseguiu expulsar os jebuseus de Jerusalém.',
 events:[['As fronteiras de Judá','Js 15:1'],['Calebe expulsa os anaquins','Js 15:14'],['Otniel toma Quiriate-Sefer','Js 15:17'],['Dá-me uma bênção','Js 15:19'],['As fontes de cima e de baixo','Js 15:19'],['Os jebuseus ficam em Jerusalém','Js 15:63']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Pedi, e dar-se-vos-á; buscai e encontrareis.','Lc 11:9'],['Quanto mais dará o Pai celestial o Espírito Santo àqueles que lho pedirem?','Lc 11:13'],['Quem crê em mim... rios de água viva correrão do seu ventre.','Jo 7:38']]},
 promessa:{t:'O Pai dá boas coisas aos filhos que pedem', ref:'Js 15:19; Lc 11:13'},
 versiculo:{v:'Dá-me uma bênção; pois me deste terra seca, dá-me também fontes de águas', ref:'Js 15:19'},
 conversa:['Quais eram os limites de Judá? (Js 15:1-12)','O que Acsa pediu? (Js 15:19)','Quem ficou em Jerusalém? (Js 15:63)'],
 read:'Leiam Josué 15:16-19 e Lucas 11:9-13. Perguntem: que "fontes" eu preciso pedir ao Pai?',
 estudo:{
  leitura:'Josué 15; Juízes 1:11-15; 3:9-11; Lucas 11:9-13; João 7:37-39',
  interpretar:[
   {q:'Por que Judá recebeu a maior e primeira herança?',
    ops:['Pela bênção de Jacó, que deu a Judá a liderança','Pela força, porque tomou a parte das outras tribos','Pela idade, porque Judá era o filho mais velho de Jacó'],
    com:'O cetro não se arredará de Judá (Gn 49:10). Dessa tribo viriam Davi e Jesus.', refs:'Gn 49:8-10; Js 15:1'},
   {q:'O que a atitude de Acsa ensina?',
    com:'Ela reconheceu a falta (terra seca) e pediu com ousadia a quem podia dar (Js 15:19). O pai respondeu com mais do que o mínimo: as fontes de cima e de baixo.', refs:'Js 15:18-19; Lc 11:9-13'},
   {q:'O que Js 15:63 revela?',
    ops:['A conquista ficou incompleta, e Jerusalém só seria tomada por Davi','A conquista terminou ali, e Jerusalém passou a ser a capital de Josué','A cidade foi dada aos jebuseus por uma ordem do Senhor'],
    com:'Não puderam expelir os jebuseus (Js 15:63) até Davi (2Sm 5:6-7).', refs:'Js 15:63; 2Sm 5:6-9'}
  ],
  comparar:{t:'pedir', passagens:[
    {ref:'Js 15:19', t:'Dá-me também fontes de águas.'},
    {ref:'Lc 11:13', t:'Quanto mais dará o Pai celestial o Espírito Santo àqueles que lho pedirem?'},
    {ref:'Jo 7:38', t:'Rios de água viva correrão do seu ventre.'}],
   q:'O que essas passagens mostram?',
   com:'Acsa pediu fontes ao pai; Jesus promete o Espírito, água viva, a quem pede ao Pai.'},
  cristo:'Acsa pediu fontes de água para a terra seca e recebeu do pai mais do que pediu. Jesus convida: se alguém tem sede, venha a mim e beba (Jo 7:37), e promete que o Pai dará o Espírito a quem pedir (Lc 11:13). Ele é o Leão da tribo de Judá (Ap 5:5), a tribo que recebeu a primeira herança.',
  aplicar:['Que área da sua vida está "terra seca"? Peça ao Pai fontes de água.','Peça hoje, com ousadia, o Espírito Santo para algo concreto.']
 }});

/* ===================== Js 16–17 ===================== */
CAPS.push({...ERA, id:'js-17', title:'Josué 16–17: José, Efraim, Manassés e as filhas de Zelofeade', ref:'Js 16–17',
 scenes:[
  {place:'A sorte dos filhos de José', ref:'Js 16:1-10', bg:'campina', cue:'abraao', flags:{gente:[{id:'efraimita',nm:'Efraimita',r:'laD',x:160},{id:'manassita',nm:'Manassita',r:'laC',x:240}]},
   hot:[{n:'jose',x:300,y:240,label:'Efraim e Manassés'}], beats:[
    {nar:'Saiu depois a sorte dos filhos de José, desde o Jordão, na altura de Jericó, subindo pela montanha até Betel. Assim, receberam a sua herança os filhos de José, Manassés e Efraim.', ref:'Js 16:1-4'},
    {game:'lacuna', w:'Efraim', ops:['Gade','Aser']},
    {nar:'E não expeliram os cananeus que habitavam em Gezer; e os cananeus habitaram no meio dos efraimitas, mas serviram a eles, pagando tributo.', ref:'Js 16:10'},
    {game:'texto', q:'O que Efraim fez com os cananeus de Gezer?', ops:['Não os expulsou e os fez pagar tributo','Expulsou todos','Fez aliança de casamento'], ref:'Js 16:10', tip:'Lucro em vez de obediência.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'As filhas de Zelofeade', ref:'Js 17:3-6', bg:'tabernaculo', cue:'alianca', flags:{gente:[{id:'macla',nm:'Macla',k:'woman',r:'laC',x:120},{id:'noa',nm:'Noa',k:'woman',r:'laE',x:180},{...ELEAZAR, x:250},{...JOS, x:310}]},
   hot:[{n:'filhas',x:300,y:270,label:'Como Moisés mandou'}], beats:[
    {nar:'As filhas de Zelofeade chegaram diante de Eleazar, o sacerdote, e diante de Josué, e disseram: o Senhor ordenou a Moisés que se nos desse herança no meio de nossos irmãos. E deu-lhes herança no meio dos irmãos de seu pai.', ref:'Js 17:3-4'},
    {game:'lacuna', w:'herança', ops:['casa','ovelha']},
    {game:'texto', q:'Por que as filhas de Zelofeade receberam terra?', ops:['Porque Deus tinha mandado por meio de Moisés','Porque lutaram na guerra','Porque compraram'], ref:'Js 17:4; Nm 27:7', tip:'A promessa foi cumprida.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Sobe ao bosque', ref:'Js 17:14-18', bg:'campina', cue:'sonho', flags:{gente:[{...JOS, x:140},{id:'efraimita',nm:'Filho de José',r:'laD',x:240}]},
   hot:[{n:'bosque',x:300,y:240,label:'Corta para ti'}], beats:[
    {nar:'Os filhos de José reclamaram a Josué: por que nos deste uma só sorte, sendo nós um grande povo?', ref:'Js 17:14'},
    {who:'Josué', t:'Se tão grande povo és, sobe ao bosque e corta para ti ali lugar. A montanha será tua; ainda que é bosque, cortá-lo-ás; expelirás os cananeus, ainda que tenham carros de ferro.', ref:'Js 17:15,18'},
    {game:'lacuna', w:'bosque', ops:['rio','deserto']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Efraim recebe a sua herança','Gezer fica com os cananeus','Manassés recebe a sua parte','As filhas de Zelofeade recebem terra','Os filhos de José reclamam','Josué: subi ao bosque e cortai'], ref:'Js 16–17', done:'Quem reclama de pouco recebe um desafio: trabalhar e confiar em Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'A montanha será tua; ainda que é bosque, cortá-lo-ás', ref:'Js 17:18'}
  ]}
 ],
 notes:{
  jose:{tipo:'hist', t:'Efraim e Manassés', p:['José recebeu porção dobrada, porque os seus dois filhos, Efraim e Manassés, viraram tribos (Gn 48:5,22). Efraim ficou com a serra central, de Betel a Siquém; Manassés, ao norte e a leste do Jordão (Js 16–17).','Efraim não expulsou os cananeus de Gezer, preferindo cobrar tributo (Js 16:10). Gezer só passaria a Israel quando o faraó a deu como dote a Salomão (1Rs 9:16).'], src:'Gn 48:5,17-22; Js 16:1-10; 17:1-13; 1Rs 9:16.'},
  filhas:{tipo:'teo', t:'Como Moisés mandou', p:['As cinco filhas de Zelofeade lembraram a ordem de Deus por meio de Moisés (Nm 27:1-11), e Eleazar e Josué cumpriram: deram-lhes herança entre os irmãos (Js 17:3-6).','Quarenta anos de promessa, cumprida na terra. Deus não esqueceu quem confiou na sua palavra.'], src:'Nm 27:1-11; 36:1-12; Js 17:3-6.'},
  bosque:{tipo:'teo', t:'Corta para ti', p:['Os filhos de José reclamaram de ter pouca terra (Js 17:14). Josué respondeu: se sois tão grandes, subi à serra coberta de mata e cortai; expulsai os cananeus, mesmo com carros de ferro (Js 17:15-18).','Henry resume a resposta: a porção deles seria suficiente se eles trabalhassem e lutassem; a regra é que não come quem não trabalha. A promessa de Deus pede esforço de quem a recebe.'], src:'Js 17:14-18; Pv 12:24; 2Ts 3:10; Matthew Henry, Comentário sobre Josué 17.'}
 },
 endTitle:'Sobe ao bosque', endText:'Os filhos de José, Efraim e Manassés, receberam a herança na serra central e ao norte, mas Efraim deixou os cananeus em Gezer, cobrando tributo. As filhas de Zelofeade lembraram a ordem dada a Moisés e receberam a sua parte. Quando os filhos de José reclamaram de ter pouca terra, Josué respondeu: se sois um grande povo, subi ao bosque, cortai e expulsai os cananeus, mesmo com os seus carros de ferro.',
 events:[['A sorte dos filhos de José','Js 16:1'],['Gezer paga tributo','Js 16:10'],['A parte de Manassés','Js 17:1'],['As filhas de Zelofeade','Js 17:3'],['Por que uma só sorte?','Js 17:14'],['Sobe ao bosque e corta','Js 17:15']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Se alguém não quiser trabalhar, não coma também.','2Ts 3:10'],['Trabalhai não pela comida que perece, mas pela comida que permanece.','Jo 6:27'],['Não sejais vagarosos no cuidado; sede fervorosos no espírito.','Rm 12:11']]},
 promessa:{t:'Deus cumpre as suas promessas e abençoa o trabalho fiel', ref:'Js 17:4,18'},
 versiculo:{v:'A montanha será tua; ainda que é bosque, cortá-lo-ás', ref:'Js 17:18'},
 conversa:['Por que José recebeu duas porções? (Gn 48:5)','O que as filhas de Zelofeade receberam? (Js 17:4)','O que Josué respondeu à reclamação? (Js 17:15)'],
 read:'Leiam Josué 17:14-18 e 2 Tessalonicenses 3:10-13. Perguntem: estou reclamando ou "cortando o bosque"?',
 estudo:{
  leitura:'Gênesis 48:5-22; Números 27:1-11; Josué 16–17; 2 Tessalonicenses 3:10-13',
  interpretar:[
   {q:'Por que Efraim deixou os cananeus em Gezer?',
    ops:['Preferiu o lucro do tributo à obediência','Tinha feito com eles uma aliança de sangue','Teve medo dos carros de ferro deles'],
    com:'Serviram a eles, pagando tributo (Js 16:10). Deus mandara expulsar (Dt 7:2), mas o lucro falou mais alto.', refs:'Dt 7:2; Js 16:10; 17:13'},
   {q:'O que as filhas de Zelofeade mostram sobre a palavra de Deus?',
    com:'Uma promessa dada a Moisés foi cumprida anos depois, na terra (Js 17:4). A palavra de Deus não caduca.', refs:'Nm 27:7; Js 17:3-6; 21:45'},
   {q:'Qual a resposta de Josué à reclamação?',
    ops:['Trabalhem e lutem pelo que Deus já deu','Peçam terra às outras tribos do sul','Esperem até a morte dos cananeus'],
    com:'Subi ao bosque e cortai... expelirás os cananeus (Js 17:15,18). A bênção pede esforço.', refs:'Js 17:14-18'}
  ],
  comparar:{t:'esforço e promessa', passagens:[
    {ref:'Js 17:18', t:'A montanha será tua; ainda que é bosque, cortá-lo-ás.'},
    {ref:'Fp 2:12-13', t:'Operai a vossa salvação... porque Deus é o que opera em vós tanto o querer como o efetuar.'},
    {ref:'2Ts 3:10', t:'Se alguém não quiser trabalhar, não coma também.'}],
   q:'O que essas passagens mostram?',
   com:'Deus dá a promessa e opera em nós; nós trabalhamos com o que ele dá.'},
  cristo:'José, o filho rejeitado que salvou os irmãos, recebeu porção dobrada. Cristo, o Filho rejeitado que salva, recebeu o nome sobre todo nome (Fp 2:9). Ele cumpre cada promessa, como a das filhas de Zelofeade (2Co 1:20), e opera em nós o querer e o fazer para trabalharmos no que ele nos deu (Fp 2:13).',
  aplicar:['Troque uma reclamação por uma ação: que "bosque" você pode começar a cortar?','Há algum "tributo" (vantagem) que tem impedido você de obedecer?']
 }});

/* ===================== Js 18–19 ===================== */
CAPS.push({...ERA, id:'js-18', title:'Josué 18–19: Siló, até quando sereis negligentes?', ref:'Js 18–19',
 scenes:[
  {place:'A tenda em Siló', ref:'Js 18:1', bg:'tabernaculo', cue:'alianca', flags:{gloria:true, gente:HEB.map((h,i) => ({...h, x:130 + i*70}))},
   hot:[{n:'silo',x:300,y:240,label:'No centro da terra'}], beats:[
    {nar:'E toda a congregação dos filhos de Israel se ajuntou em Siló, e ali armaram a tenda da congregação; e a terra estava sujeita diante deles.', ref:'Js 18:1'},
    {game:'lacuna', w:'Siló', ops:['Gaza','Dã']},
    {game:'texto', q:'Onde foi armada a tenda da congregação?', ops:['Em Siló','Em Jericó','No Sinai'], ref:'Js 18:1', tip:'No centro da terra, em Efraim.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Até quando?', ref:'Js 18:2-10', bg:'arraial', cue:'luto', flags:{gente:[{...JOS, x:140},...HEB.slice(0,2).map((h,i) => ({...h, x:230 + i*60}))]},
   hot:[{n:'negligentes',x:300,y:240,label:'Sete tribos paradas'}], beats:[
    {nar:'E ficaram, dentre os filhos de Israel, sete tribos que ainda não tinham repartido a sua herança.', ref:'Js 18:2'},
    {who:'Josué', t:'Até quando sereis negligentes em passardes para possuir a terra que o Senhor, Deus de vossos pais, vos deu?', ref:'Js 18:3'},
    {game:'lacuna', w:'negligentes', ops:['corajosos','felizes']},
    {nar:'Josué mandou três homens de cada tribo percorrerem a terra e descrevê-la num livro, em sete partes; e lançou-lhes sortes em Siló, perante o Senhor.', ref:'Js 18:4-10'},
    {game:'texto', q:'O que Josué fez com as sete tribos paradas?', ops:['Mandou mapear a terra e lançou sortes','Desistiu delas','Deu a terra a Judá'], ref:'Js 18:4-10', tip:'Um mapa num livro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A herança de Josué', ref:'Js 19:1-51', bg:'campina', cue:'abraao', flags:{gente:[{...JOS, x:200}]},
   hot:[{n:'josue',x:300,y:240,label:'Por último'}], beats:[
    {nar:'Acabando, pois, de repartir a terra em herança, deram os filhos de Israel a Josué herança no meio deles. Segundo o dito do Senhor, lhe deram a cidade que pediu, Timnate-Sera, na montanha de Efraim.', ref:'Js 19:49-50'},
    {game:'lacuna', w:'Josué', ops:['Calebe','Moisés']},
    {game:'classificar', prompt:'Tribo do norte ou do sul?', cats:['Sul','Norte'], ref:'Js 18–19', done:'Benjamim e Simeão ao sul; Zebulom, Issacar, Aser, Naftali e Dã (que migrou) ao norte.', items:[
      {t:'Benjamim, entre Judá e José', c:'Sul', ref:'Js 18:11'},
      {t:'Simeão, dentro de Judá', c:'Sul', ref:'Js 19:1,9'},
      {t:'Zebulom', c:'Norte', ref:'Js 19:10'},
      {t:'Naftali', c:'Norte', ref:'Js 19:32'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Até quando sereis negligentes em passardes para possuir a terra?', ref:'Js 18:3'}
  ]}
 ],
 notes:{
  silo:{tipo:'hist', t:'No centro da terra', p:['O povo armou a tenda da congregação em Siló, no território de Efraim, no centro da terra (Js 18:1). Ali o tabernáculo ficou durante os juízes; ali Ana orou e Samuel cresceu (1Sm 1–3).','Siló (Khirbet Seilun) foi destruída por volta de 1050 a.C., provavelmente pelos filisteus. Jeremias usou Siló como aviso: ide ao meu lugar em Siló e vede o que lhe fiz (Jr 7:12).'], src:'Js 18:1; 1Sm 1–4; Sl 78:60; Jr 7:12-14.'},
  negligentes:{tipo:'teo', t:'Sete tribos paradas', p:['Sete tribos ainda não tinham tomado posse; talvez acomodadas depois das grandes vitórias. Josué perguntou: até quando sereis negligentes? (Js 18:3). Henry lembra a pergunta "até quando será assim conosco?" e diz que Deus está pronto a fazer a sua parte, se eles fizerem a deles.','Josué organizou: três homens por tribo percorreram a terra e a descreveram num livro em sete partes; depois lançou sortes em Siló (Js 18:4-10).'], src:'Js 18:2-10; Pv 6:6-11; Hb 6:11-12; Matthew Henry, Comentário sobre Josué 18.'},
  josue:{tipo:'teo', t:'Por último', p:['Benjamim recebeu a terra entre Judá e José, com Jerusalém na fronteira (Js 18:11-28). Simeão ficou dentro de Judá (Js 19:1-9), como Jacó predissera (Gn 49:7). Dã, sem conseguir o seu território, migrou para o norte (Js 19:47).','Josué recebeu a sua herança por último, depois de todos (Js 19:49-50). O líder serviu primeiro ao povo e só então pensou em si. Pediu uma cidade nos montes de Efraim, Timnate-Sera, e a reconstruiu.'], src:'Gn 49:7; Js 18:11 – 19:51; Mc 10:43-45.'}
 },
 endTitle:'Até quando?', endText:'Todo Israel se reuniu em Siló e armou ali a tenda da congregação. Sete tribos ainda não tinham tomado a sua herança, e Josué perguntou: até quando sereis negligentes? Mandou três homens de cada tribo percorrerem a terra e escrevê-la num livro, e lançou sortes em Siló. Benjamim, Simeão, Zebulom, Issacar, Aser, Naftali e Dã receberam as suas partes. Por último, Josué recebeu a cidade que pediu, Timnate-Sera.',
 events:[['A tenda em Siló','Js 18:1'],['Sete tribos sem herança','Js 18:2'],['Até quando sereis negligentes?','Js 18:3'],['A terra descrita num livro','Js 18:9'],['Sortes perante o Senhor','Js 18:10'],['Josué recebe por último','Js 19:49']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não vos façais negligentes, mas sede imitadores dos que, pela fé e paciência, herdam as promessas.','Hb 6:12'],['Qualquer que entre vós quiser ser grande, será vosso serviçal.','Mc 10:43'],['Remindo o tempo, porquanto os dias são maus.','Ef 5:16']]},
 promessa:{t:'Deus já deu a herança; ele espera que a possuamos', ref:'Js 18:3'},
 versiculo:{v:'Até quando sereis negligentes em passardes para possuir a terra?', ref:'Js 18:3'},
 conversa:['Onde foi armada a tenda? (Js 18:1)','O que Josué perguntou às sete tribos? (Js 18:3)','Quando Josué recebeu a sua herança? (Js 19:49)'],
 read:'Leiam Josué 18:1-10 e Hebreus 6:11-12. Perguntem: em que tenho sido negligente com o que Deus já me deu?',
 estudo:{
  leitura:'Josué 18–19; 1 Samuel 1:1-3; Jeremias 7:12; Hebreus 6:11-12; Marcos 10:42-45',
  interpretar:[
   {q:'Por que Siló era um bom lugar para a tenda?',
    ops:['Ficava no centro da terra, perto de todas as tribos','Ficava perto do mar, com porto para os navios de Israel','Ficava no alto do Sinai, onde Moisés recebeu a lei'],
    com:'Ali armaram a tenda da congregação (Js 18:1). No coração da terra, a presença de Deus no centro do povo.', refs:'Js 18:1; Jr 7:12'},
   {q:'Qual era o pecado das sete tribos?',
    com:'Negligência: Deus já tinha dado a terra, mas elas não iam possuí-la (Js 18:3). A acomodação depois da vitória.', refs:'Js 18:2-3; Pv 6:9-11'},
   {q:'O que a herança de Josué por último ensina?',
    ops:['Que o líder serve primeiro ao povo','Que o líder deve ficar com a parte que sobra','Que Josué foi esquecido por todo o povo'],
    com:'Acabando de repartir, deram a Josué herança no meio deles (Js 19:49). Primeiro o povo, depois ele.', refs:'Js 19:49-50; Mc 10:43-45'}
  ],
  comparar:{t:'negligência', passagens:[
    {ref:'Js 18:3', t:'Até quando sereis negligentes?'},
    {ref:'Pv 6:9', t:'Ó preguiçoso, até quando ficarás deitado?'},
    {ref:'Hb 6:12', t:'Não vos façais negligentes, mas sede imitadores dos que... herdam as promessas.'}],
   q:'O que essas passagens mostram?',
   com:'A promessa de Deus não dispensa o esforço: quem herda segue com fé e paciência.'},
  cristo:'A tenda de Deus ficou em Siló, no centro da terra, e Josué recebeu a sua parte por último. Jesus armou a sua tenda entre nós (Jo 1:14) e veio não para ser servido, mas para servir (Mc 10:45). Ele nos deu tudo em herança e nos chama a não sermos negligentes em possuir o que é nosso nele (Ef 1:3; Hb 6:12).',
  aplicar:['Que promessa de Deus você tem deixado "sem possuir" por acomodação?','Sirva alguém hoje antes de pensar no seu próprio interesse.']
 }});

})();
