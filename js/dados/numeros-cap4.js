/* Números capítulo por capítulo, lote 4: Nm 18 – 21. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, ARAO = {id:'arao', nm:'Arão', r:'laE'};
const ELEAZAR = {id:'eleazar', nm:'Eleazar', r:'laB'}, LEVI = {id:'levita', nm:'Levita', r:'laD'};
const SAC = {id:'sacerdote', nm:'Sacerdote', r:'laB'};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Nm 18 ===================== */
CAPS.push({...ERA, id:'nm-17', title:'Números 18: eu sou a tua parte', ref:'Nm 18',
 scenes:[
  {place:'Levareis a iniquidade do santuário', ref:'Nm 18:1-7', bg:'tabernaculo', cue:'alianca', flags:{gente:[{...ARAO, x:130},{...LEVI, x:210},{id:'levita2',nm:'Levita',r:'laC',x:280}]},
   hot:[{n:'guarda',x:300,y:240,label:'Para que não haja mais indignação'}], beats:[
    {who:'O Senhor', t:'Tu, e teus filhos, e a casa de teu pai contigo levareis sobre vós a iniquidade do santuário. Assim tereis cuidado da guarda do santuário, para que não haja outra vez furor sobre os filhos de Israel.', ref:'Nm 18:1,5'},
    {game:'lacuna', w:'guarda', ops:['venda','festa']},
    {nar:'O vosso sacerdócio vos dou em ofício de dádiva.', ref:'Nm 18:7'},
    {game:'texto', q:'Como Deus chamou o sacerdócio?', ops:['Um ofício de dádiva, um presente','Um castigo','Um prêmio comprado'], ref:'Nm 18:7', tip:'Ninguém o conquistava.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Eu sou a tua parte', ref:'Nm 18:8-20', bg:'tabernaculo', cue:'sonho', flags:{fogo:true, paes:true, gente:[{...ARAO, x:200}]},
   hot:[{n:'parte',x:300,y:240,label:'Herança sem terra'}], beats:[
    {nar:'Deus deu aos sacerdotes as porções das ofertas, o melhor do azeite, do mosto e do trigo, e as primícias.', ref:'Nm 18:8-19'},
    {who:'O Senhor', t:'Na sua terra herança nenhuma terás e no meio deles nenhuma parte terás; eu sou a tua parte e a tua herança no meio dos filhos de Israel.', ref:'Nm 18:20'},
    {game:'lacuna', w:'herança', ops:['espada','casa']},
    {game:'texto', q:'Qual era a herança de Arão?', ops:['O próprio Senhor','Uma cidade em Canaã','Uma parte do Egito'], ref:'Nm 18:20', tip:'Sem terra, mas com Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os dízimos e o dízimo dos dízimos', ref:'Nm 18:21-32', bg:'tendas', cue:'abraao', flags:{gente:[{...LEVI, x:120},{...SAC, x:200},{id:'israelita',nm:'Israelita',r:'laC',x:280}]},
   hot:[{n:'dizimos',x:300,y:240,label:'Também os levitas dão'}], beats:[
    {who:'O Senhor', t:'Aos filhos de Levi tenho dado todos os dízimos em Israel por herança, pelo ministério que executam.', ref:'Nm 18:21'},
    {nar:'Também os levitas, dos dízimos que recebessem, ofereceriam o dízimo do dízimo ao Senhor, do melhor deles.', ref:'Nm 18:26,29'},
    {game:'lacuna', w:'melhor', ops:['pior','resto']},
    {game:'ordem', prompt:'Ponha o caminho do dízimo em ordem.', items:['O israelita colhe','Dá o dízimo aos levitas','O levita separa o dízimo do dízimo','Do melhor, dá ao sacerdote','O resto é o sustento do levita'], ref:'Nm 18:21-31', done:'Todos davam: o povo aos levitas, os levitas ao Senhor. Ninguém ficava de fora da oferta.'},
    {game:'classificar', prompt:'Quem recebia o quê?', cats:['Sacerdotes','Levitas'], ref:'Nm 18', done:'Deus sustentava quem servia no santuário com o que o povo trazia.', items:[
      {t:'As porções santas das ofertas', c:'Sacerdotes', ref:'Nm 18:9'},
      {t:'As primícias do azeite e do trigo', c:'Sacerdotes', ref:'Nm 18:12'},
      {t:'Os dízimos de Israel', c:'Levitas', ref:'Nm 18:21'},
      {t:'O dízimo dos dízimos', c:'Sacerdotes', ref:'Nm 18:28'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eu sou a tua parte e a tua herança no meio dos filhos de Israel', ref:'Nm 18:20'}
  ]}
 ],
 notes:{
  guarda:{tipo:'teo', t:'Para que não haja mais indignação', p:['O povo tinha dito: eis que perecemos (Nm 17:12). Deus respondeu: os sacerdotes e levitas guardariam o santuário e levariam a culpa ligada a ele, para que não viesse mais ira sobre o povo (Nm 18:1-5).','"O vosso sacerdócio vos dou em ofício de dádiva" (Nm 18:7): servir era um presente, não um direito. Henry observa que, quanto maior a obra e o poder confiados a nós, maior o perigo de trair essa confiança.'], src:'Nm 17:12-13; 18:1-7; Hb 5:4; Matthew Henry, Comentário sobre Números 18.'},
  parte:{tipo:'teo', t:'Herança sem terra', p:['Arão e os levitas não receberiam território em Canaã (Nm 18:20,23). Viviam das ofertas do povo: as porções dos sacrifícios, as primícias, os primogênitos resgatados. Henry comenta que sustento escandaloso faz ministros escandalosos: Deus cuidou para que os seus servos fossem bem sustentados.','A frase "eu sou a tua parte" virou oração de todo o povo de Deus: o Senhor é a porção da minha herança (Sl 16:5); a minha porção é o Senhor (Lm 3:24). Pedro chama a igreja de sacerdócio real (1Pe 2:9).'], src:'Nm 18:8-20; Dt 10:9; 18:1-2; Sl 16:5; 73:26; Lm 3:24; 1Co 9:13-14; 1Pe 2:9; Matthew Henry, Comentário sobre Números 18.'},
  dizimos:{tipo:'hist', t:'Também os levitas dão', p:['O dízimo de Israel sustentava os levitas, que não tinham terra para plantar (Nm 18:21-24). Mas os levitas também davam: o dízimo de tudo o que recebiam, separado do melhor, ia para os sacerdotes (Nm 18:26-29).','Ninguém estava isento de dar a Deus, nem quem vivia de ofertas. Paulo usa esse princípio: os que servem ao altar participam do altar (1Co 9:13-14).'], src:'Lv 27:30-33; Nm 18:21-32; Ne 10:37-39; Ml 3:10; 1Co 9:13-14.'}
 },
 endTitle:'Eu sou a tua parte', endText:'Depois da revolta de Corá, Deus deu aos sacerdotes e levitas a guarda do santuário, para que não houvesse mais ira sobre o povo. O sacerdócio era um presente. Eles não teriam terra em Canaã: viveriam das ofertas e dos dízimos, e o próprio Senhor seria a herança deles. E os levitas também davam a Deus o dízimo do que recebiam, do melhor.',
 events:[['A guarda do santuário','Nm 18:5'],['Ofício de dádiva','Nm 18:7'],['As porções das ofertas','Nm 18:8'],['Eu sou a tua parte','Nm 18:20'],['Os dízimos aos levitas','Nm 18:21'],['O dízimo do dízimo','Nm 18:26']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Mas vós sois a geração eleita, o sacerdócio real.','1Pe 2:9'],['Os que servem ao altar participam do altar.','1Co 9:13'],['Bendito o Deus... que nos regenerou para uma herança incorruptível.','1Pe 1:3-4']]},
 promessa:{t:'O próprio Senhor é a herança do seu povo', ref:'Nm 18:20; Sl 16:5'},
 versiculo:{v:'Eu sou a tua parte e a tua herança no meio dos filhos de Israel', ref:'Nm 18:20'},
 conversa:['Por que os sacerdotes guardavam o santuário? (Nm 18:5)','Qual era a herança de Arão? (Nm 18:20)','O que os levitas faziam com os dízimos que recebiam? (Nm 18:26)'],
 read:'Leiam Números 18:20 e Salmo 16. Perguntem: Deus é a minha herança?',
 estudo:{
  leitura:'Números 18; Salmo 16; Salmo 73:25-26; 1 Coríntios 9:13-14; 1 Pedro 2:9',
  interpretar:[
   {q:'Como Números 18 responde ao medo de Números 17:12?',
    ops:['Deus põe guardas no santuário para proteger o povo','Deus manda o povo ficar para sempre longe do santuário','Deus tira Arão e entrega o santuário aos anciãos'],
    com:'O povo dizia: eis que perecemos. Deus respondeu dando sacerdotes e levitas para guardar o santuário, para que não houvesse mais furor (Nm 18:5).', refs:'Nm 17:12-13; 18:1-7'},
   {q:'O que significa "eu sou a tua parte"?',
    com:'Que a riqueza dos sacerdotes não era terra, mas o próprio Deus (Nm 18:20). Os salmistas fizeram disso a sua oração (Sl 16:5; 73:26).', refs:'Nm 18:20; Sl 16:5; 73:26'},
   {q:'Por que os levitas também davam o dízimo?',
    ops:['Porque todos devem dar a Deus, inclusive quem vive de ofertas','Porque os levitas eram mais ricos que as outras tribos do povo','Porque o dízimo deles sustentava a família de Moisés'],
    com:'Do melhor do que recebiam, separavam a parte do Senhor (Nm 18:26-29). Dar é adoração, não só obrigação de quem tem terra.', refs:'Nm 18:26-32; 2Co 9:7'}
  ],
  comparar:{t:'a porção', passagens:[
    {ref:'Nm 18:20', t:'Eu sou a tua parte e a tua herança.'},
    {ref:'Sl 16:5', t:'O Senhor é a porção da minha herança e o meu cálice.'},
    {ref:'Sl 73:26', t:'Deus é a fortaleza do meu coração e a minha porção para sempre.'}],
   q:'O que essas passagens mostram?',
   com:'O que era dito aos sacerdotes virou o desejo de todo o povo: ter Deus como a maior herança.'},
  cristo:'Arão e os levitas não tinham terra: o Senhor era a sua herança. Jesus não tinha onde reclinar a cabeça (Mt 8:20), mas tinha o Pai. Por ele, todo o seu povo se torna sacerdócio real (1Pe 2:9) e recebe uma herança que não se corrompe (1Pe 1:4): o próprio Deus.',
  aplicar:['Ore o Salmo 16:5 hoje: o Senhor é a minha porção.','Dê a Deus do "melhor", não do resto.']
 }});

/* ===================== Nm 19 ===================== */
CAPS.push({...ERA, id:'nm-18', title:'Números 19: a novilha vermelha e a água da purificação', ref:'Nm 19',
 scenes:[
  {place:'Uma novilha ruiva sem defeito', ref:'Nm 19:1-6', bg:'deserto', cue:'luto', flags:{gente:[{...ELEAZAR, x:150},{id:'sacerdote',nm:'Sacerdote',r:'laD',x:240}]},
   hot:[{n:'novilha',x:300,y:270,label:'Fora do arraial'}], beats:[
    {who:'O Senhor', t:'Dize aos filhos de Israel que te tragam uma novilha ruiva sem defeito, que não tenha mancha, e sobre que não subiu jugo.', ref:'Nm 19:2'},
    {game:'lacuna', w:'ruiva', ops:['branca','pequena']},
    {nar:'E a dareis a Eleazar, o sacerdote; e ele a tirará para fora do arraial, e degolar-se-á diante dele. E a novilha será queimada perante os seus olhos.', ref:'Nm 19:3,5'},
    {game:'texto', q:'Onde a novilha era morta e queimada?', ops:['Fora do arraial','No altar dentro da tenda','No rio'], ref:'Nm 19:3', tip:'Longe do acampamento.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A cinza guardada', ref:'Nm 19:9-13', bg:'arraial', cue:'sonho', flags:{gente:[{id:'puro',nm:'Homem limpo',r:'laC',x:160},...HEB.map((h,i) => ({...h, x:240 + i*60}))]},
   hot:[{n:'cinza',x:300,y:240,label:'Água da separação'}], beats:[
    {nar:'E um homem limpo ajuntará a cinza da novilha e a depositará fora do arraial, num lugar limpo, e ficará ela guardada para a congregação, para a água da separação; expiação é.', ref:'Nm 19:9'},
    {game:'lacuna', w:'cinza', ops:['lã','pedra']},
    {nar:'Aquele que tocar a algum morto, cadáver de algum homem, imundo será sete dias.', ref:'Nm 19:11'},
    {game:'texto', q:'O que contaminava por sete dias?', ops:['Tocar num morto','Comer maná','Dormir na tenda'], ref:'Nm 19:11', tip:'A morte é o contrário do Deus vivo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ao terceiro e ao sétimo dia', ref:'Nm 19:14-22', bg:'tendas', cue:'alianca', flags:{gente:[{id:'puro',nm:'Homem limpo',r:'laC',x:130},{id:'imundo',nm:'Israelita',r:'laD',x:220}]},
   hot:[{n:'hissopo',x:300,y:240,label:'Hissopo e água viva'}], beats:[
    {nar:'Para um imundo tomarão da cinza da queima da expiação e sobre ela deitarão água viva num vaso. E um homem limpo tomará hissopo, e o molhará naquela água, e a espargirá sobre a tenda e sobre as pessoas.', ref:'Nm 19:17-18'},
    {game:'lacuna', w:'hissopo', ops:['cedro','trigo']},
    {game:'ordem', prompt:'Ponha a purificação em ordem.', items:['A pessoa toca num morto','Cinza da novilha com água viva num vaso','Um homem limpo molha o hissopo','Espargir no terceiro dia','Espargir no sétimo dia','Lavar as vestes e banhar-se: limpo à tarde'], ref:'Nm 19:11-19', done:'A morte contamina, mas Deus deu um caminho de volta à comunhão.'},
    {game:'classificar', prompt:'Contaminava ou não?', cats:['Contaminava','Não contaminava'], ref:'Nm 19:11-16', done:'Tudo o que tocava a morte precisava da água da purificação.', items:[
      {t:'Tocar num cadáver', c:'Contaminava', ref:'Nm 19:11'},
      {t:'Entrar na tenda onde alguém morreu', c:'Contaminava', ref:'Nm 19:14'},
      {t:'Tocar numa sepultura no campo', c:'Contaminava', ref:'Nm 19:16'},
      {t:'Comer o maná do dia', c:'Não contaminava', ref:'Êx 16:15-16'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ficará ela guardada para a congregação, para a água da separação', ref:'Nm 19:9'}
  ]}
 ],
 notes:{
  novilha:{tipo:'teo', t:'Fora do arraial', p:['A novilha devia ser ruiva, sem defeito e nunca ter levado jugo (Nm 19:2). Era morta fora do acampamento e queimada inteira, com pau de cedro, hissopo e carmesim lançados no fogo (Nm 19:3-6). Henry nota que a novilha era queimada por completo.','Hebreus liga esse rito a Cristo: se a cinza da novilha santificava quanto à purificação da carne, quanto mais o sangue de Cristo purificará a vossa consciência das obras mortas (Hb 9:13-14). E Jesus também sofreu fora da porta (Hb 13:12).'], src:'Nm 19:1-10; Hb 9:13-14; 13:11-13; Matthew Henry, Comentário sobre Números 19.'},
  cinza:{tipo:'hist', t:'Água da separação', p:['A cinza era guardada num lugar limpo, pronta para quando alguém precisasse (Nm 19:9). Uma só novilha servia para muitas purificações: bastava misturar um pouco de cinza com água corrente.','Esta lei vem logo depois de tantas mortes no deserto (Nm 16:49). Quem tocava num morto ficava impuro sete dias (Nm 19:11). A morte, fruto do pecado, não podia se misturar com o santuário do Deus vivo (Nm 19:13,20).'], src:'Nm 16:49; 19:9-13,20; Rm 6:23.'},
  hissopo:{tipo:'teo', t:'Hissopo e água viva', p:['Um homem limpo molhava hissopo na água com cinza e espargia na tenda e nas pessoas, no terceiro e no sétimo dia (Nm 19:17-19). Henry observa que não podemos ser purificados pela cinza a não ser na água corrente: o sacrifício e o Espírito juntos.','Davi pediu: purifica-me com hissopo, e ficarei puro (Sl 51:7). Ezequiel prometeu: espalharei água pura sobre vós, e ficareis purificados (Ez 36:25).'], src:'Nm 19:14-22; Sl 51:7; Ez 36:25-27; Hb 10:22; Matthew Henry, Comentário sobre Números 19.'}
 },
 endTitle:'A água da purificação', endText:'Deus mandou trazer uma novilha ruiva sem defeito, que nunca levou jugo. Ela foi morta fora do acampamento e queimada inteira, e a cinza foi guardada para a água da purificação. Quem tocasse num morto ficava impuro sete dias. Um homem limpo molhava hissopo na água com a cinza e espargia sobre ele no terceiro e no sétimo dia, e assim ele voltava à comunhão.',
 events:[['Uma novilha ruiva sem defeito','Nm 19:2'],['Morta fora do arraial','Nm 19:3'],['Queimada inteira','Nm 19:5'],['A cinza guardada','Nm 19:9'],['Quem toca num morto','Nm 19:11'],['Hissopo e água viva','Nm 19:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque, se... a cinza de uma novilha esparzida sobre os imundos os santifica... quanto mais o sangue de Cristo... purificará a vossa consciência das obras mortas.','Hb 9:13-14'],['Também Jesus, para santificar o povo pelo seu próprio sangue, padeceu fora da porta.','Hb 13:12'],['Tendo o coração purificado da má consciência e o corpo lavado com água limpa.','Hb 10:22']]},
 promessa:{t:'Deus dá um caminho de volta da morte para a comunhão', ref:'Nm 19:9; Hb 9:14'},
 versiculo:{v:'Ficará ela guardada para a congregação, para a água da separação', ref:'Nm 19:9'},
 conversa:['Como devia ser a novilha? (Nm 19:2)','O que contaminava por sete dias? (Nm 19:11)','Como a pessoa era purificada? (Nm 19:17-19)'],
 read:'Leiam Números 19:1-10 e Hebreus 9:11-14. Perguntem: o que são as "obras mortas" de que Cristo nos purifica?',
 estudo:{
  leitura:'Números 19; Salmo 51:1-10; Ezequiel 36:25-27; Hebreus 9:11-14; Hebreus 13:11-13',
  interpretar:[
   {q:'Por que tocar num morto contaminava?',
    ops:['Porque a morte é fruto do pecado e o oposto do Deus vivo','Porque os mortos ficavam vagando em volta das tendas do povo','Porque o cheiro do morto afastava os animais do sacrifício'],
    com:'A morte entrou pelo pecado (Rm 5:12). No acampamento do Deus vivo, o contato com a morte precisava de purificação (Nm 19:13,20).', refs:'Nm 19:11-13; Rm 5:12; 6:23'},
   {q:'O que havia de especial na cinza?',
    com:'Uma só novilha, queimada inteira, gerava cinza para purificar muitos, por muito tempo (Nm 19:9). Era um sacrifício feito uma vez e aplicado sempre que preciso.', refs:'Nm 19:9-10,17; Hb 10:12-14'},
   {q:'Como Hebreus usa a novilha vermelha?',
    ops:['Mostra que o sangue de Cristo purifica a consciência das obras mortas','Mostra que os cristãos devem continuar guardando as cinzas da novilha','Mostra que nenhum sacrifício tem ligação com a obra de Cristo na cruz'],
    com:'Se a cinza purificava o corpo, quanto mais o sangue de Cristo purifica a consciência (Hb 9:13-14).', refs:'Hb 9:13-14'}
  ],
  comparar:{t:'purificados', passagens:[
    {ref:'Nm 19:9', t:'Ficará ela guardada para a congregação, para a água da separação.'},
    {ref:'Sl 51:7', t:'Purifica-me com hissopo, e ficarei puro.'},
    {ref:'Hb 9:14', t:'Quanto mais o sangue de Cristo... purificará a vossa consciência das obras mortas.'}],
   q:'O que essas passagens mostram?',
   com:'O rito tocava o corpo; Davi pediu um coração puro; Cristo purifica a consciência de uma vez.'},
  cristo:'A novilha sem defeito, que nunca levou jugo, foi morta fora do acampamento e a sua cinza purificava do contato com a morte. Jesus, sem pecado, sofreu fora da porta (Hb 13:12). O seu sangue purifica a nossa consciência das obras mortas para servirmos ao Deus vivo (Hb 9:14).',
  aplicar:['Que "obras mortas" (culpa, rotina vazia) você precisa entregar a Cristo hoje?','Ore o Salmo 51:7-10.']
 }});

/* ===================== Nm 20 ===================== */
CAPS.push({...ERA, id:'nm-19', title:'Números 20: a rocha ferida e a morte de Arão', ref:'Nm 20',
 scenes:[
  {place:'Cades e Meribá', ref:'Nm 20:1-13', bg:'arraial', cue:'luto', flags:{rocha:true, agua:true, gente:[{...MOI, x:150},{...ARAO, x:220},...HEB.map((h,i) => ({...h, x:280 + i*40}))]},
   hot:[{n:'rocha',x:300,y:240,label:'Falai à rocha'}], beats:[
    {nar:'Miriã morreu ali, em Cades, e ali foi sepultada. E não havia água para a congregação.', ref:'Nm 20:1-2'},
    {who:'O Senhor', t:'Toma a vara, e ajunta a congregação, tu e Arão, teu irmão, e falai à rocha perante os seus olhos, e dará a sua água.', ref:'Nm 20:8'},
    {who:'Moisés', t:'Ouvi agora, rebeldes: porventura, tiraremos água desta rocha para vós?', ref:'Nm 20:10'},
    {nar:'Então, Moisés levantou a sua mão e feriu a rocha duas vezes com a sua vara, e saíram muitas águas.', ref:'Nm 20:11'},
    {game:'lacuna', w:'duas', ops:['sete','três']},
    {game:'texto', q:'O que Deus mandou fazer com a rocha?', ops:['Falar à rocha','Ferir a rocha duas vezes','Quebrar a rocha'], ref:'Nm 20:8', tip:'Desta vez a ordem não era ferir.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Porquanto não me crestes', ref:'Nm 20:12-21', bg:'deserto', cue:'luto', flags:{gente:[{...MOI, x:150},{...ARAO, x:230}]},
   hot:[{n:'santificar',x:300,y:240,label:'Não me santificastes'}], beats:[
    {who:'O Senhor', t:'Porquanto não me crestes a mim, para me santificar diante dos filhos de Israel, por isso não metereis esta congregação na terra que lhes tenho dado.', ref:'Nm 20:12'},
    {game:'lacuna', w:'santificar', ops:['vencer','contar']},
    {nar:'Moisés pediu passagem pela terra de Edom, o irmão de Israel. Mas Edom saiu contra ele com muita gente e não deixou Israel passar.', ref:'Nm 20:14-21'},
    {game:'texto', q:'Qual foi o pecado de Moisés e Arão?', ops:['Não creram nem santificaram o Senhor diante do povo','Fugiram para Edom','Beberam toda a água'], ref:'Nm 20:12', tip:'Desobedeceram e tomaram a glória para si: "tiraremos".'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O monte Hor', ref:'Nm 20:22-29', bg:'deserto', cue:'luto', flags:{gente:[{...MOI, x:120},{...ARAO, k:'old', x:200},{...ELEAZAR, x:280}]},
   hot:[{n:'hor',x:200,y:250,label:'As vestes passam a Eleazar'}], beats:[
    {who:'O Senhor', t:'Toma a Arão e a Eleazar, seu filho, e faze-os subir ao monte Hor. E despe a Arão as suas vestes e veste-as a Eleazar, seu filho.', ref:'Nm 20:25-26'},
    {game:'lacuna', w:'Eleazar', ops:['Corá','Josué']},
    {nar:'E morreu Arão ali sobre o cume do monte. E, vendo toda a congregação que Arão era morto, choraram a Arão trinta dias, toda a casa de Israel.', ref:'Nm 20:28-29'},
    {game:'ordem', prompt:'Ponha o capítulo em ordem.', items:['Miriã morre em Cades','Não há água; o povo contende','Moisés fere a rocha duas vezes','Deus: não entrareis na terra','Edom não deixa passar','Arão morre no monte Hor'], ref:'Nm 20', done:'Um capítulo de perdas: a irmã, a entrada na terra, o irmão. Mas a água saiu e o sacerdócio continuou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Falai à rocha perante os seus olhos, e dará a sua água', ref:'Nm 20:8'}
  ]}
 ],
 notes:{
  rocha:{tipo:'teo', t:'Falai à rocha', p:['Quase quarenta anos depois de Refidim, a nova geração reclamou da falta de água como os pais (Nm 20:2-5; Êx 17:1-7). Em Refidim, Deus mandou ferir a rocha; agora mandou falar à rocha (Nm 20:8).','Henry resume: deviam falar à rocha, mas a feriram. Paulo diz que a rocha era Cristo (1Co 10:4). Cristo foi ferido uma vez; depois, basta falar com ele para que a água venha. Ferir de novo estragava a figura.'], src:'Êx 17:1-7; Nm 20:1-11; Sl 106:32-33; 1Co 10:4; Hb 9:28; Matthew Henry, Comentário sobre Números 20.'},
  santificar:{tipo:'teo', t:'Não me santificastes', p:['Moisés falou com raiva, chamou o povo de rebelde e disse "tiraremos água?" como se o poder fosse dele e de Arão (Nm 20:10). O Salmo diz que ele falou imprudentemente com os seus lábios (Sl 106:33).','Deus disse: não me crestes, para me santificar diante do povo (Nm 20:12). O líder mais manso da terra falhou num momento de ira, e a consequência foi séria: não entraria na terra. Quanto maior a responsabilidade, maior o cuidado (Tg 3:1).'], src:'Nm 20:10-13; 27:14; Dt 32:51; Sl 106:32-33; Tg 3:1.'},
  hor:{tipo:'hist', t:'As vestes passam a Eleazar', p:['Edom, descendente de Esaú, irmão de Jacó, recusou passagem a Israel (Nm 20:14-21). Henry nota que os mensageiros voltaram com uma negativa. Israel deu a volta, sem guerrear contra o irmão (Dt 2:4-6).','No monte Hor, Moisés tirou as vestes de sumo sacerdote de Arão e as vestiu em Eleazar; Arão morreu ali (Nm 20:25-28). Henry diz que Arão, embora morra por sua transgressão, morre em paz e com honra. O sacerdote morria, mas o sacerdócio continuava. Hebreus contrasta: os sacerdotes eram muitos porque a morte os impedia; Cristo vive para sempre (Hb 7:23-24).'], src:'Nm 20:14-29; 33:38-39; Dt 2:4-8; Hb 7:23-25; Matthew Henry, Comentário sobre Números 20.'}
 },
 endTitle:'A rocha e o monte Hor', endText:'Miriã morreu em Cades. Faltou água, e a nova geração reclamou como os pais. Deus mandou Moisés falar à rocha, mas ele, irado, disse "tiraremos água?" e feriu a rocha duas vezes. A água saiu, mas Deus disse que Moisés e Arão não levariam o povo à terra, porque não o santificaram. Edom negou passagem. No monte Hor, as vestes de Arão passaram a Eleazar, e Arão morreu; Israel chorou trinta dias.',
 events:[['Miriã morre em Cades','Nm 20:1'],['Falai à rocha','Nm 20:8'],['Moisés fere duas vezes','Nm 20:11'],['Não me santificastes','Nm 20:12'],['Edom nega passagem','Nm 20:21'],['Arão morre no monte Hor','Nm 20:28']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque bebiam da pedra espiritual que os seguia; e a pedra era Cristo.','1Co 10:4'],['Assim também Cristo, oferecendo-se uma vez.','Hb 9:28'],['Mas este, porque permanece eternamente, tem um sacerdócio perpétuo.','Hb 7:24']]},
 promessa:{t:'Cristo, a rocha ferida uma vez, dá água a quem pede', ref:'Nm 20:8; Jo 7:37-38'},
 versiculo:{v:'Falai à rocha perante os seus olhos, e dará a sua água', ref:'Nm 20:8'},
 conversa:['O que Deus mandou fazer com a rocha? (Nm 20:8)','Por que Moisés não entraria na terra? (Nm 20:12)','O que aconteceu no monte Hor? (Nm 20:25-28)'],
 read:'Leiam Números 20:7-13 e 1 Coríntios 10:1-4. Perguntem: por que ferir a rocha de novo estragava a figura de Cristo?',
 estudo:{
  leitura:'Êxodo 17:1-7; Números 20; Salmo 106:32-33; 1 Coríntios 10:1-4; Hebreus 7:23-28',
  interpretar:[
   {q:'Qual a diferença entre Refidim e Meribá de Cades?',
    ops:['Em Refidim Deus mandou ferir; em Cades, falar','Em Refidim o povo teve sede; em Cades, teve fome','Em Refidim a rocha era grande; em Cades, pequena'],
    com:'Ferirás a rocha (Êx 17:6); falai à rocha (Nm 20:8). A rocha já tinha sido ferida uma vez; agora bastava falar.', refs:'Êx 17:6; Nm 20:8; 1Co 10:4'},
   {q:'Por que o castigo de Moisés foi tão sério?',
    com:'Ele desobedeceu à ordem clara, falou com ira e tomou para si a glória ("tiraremos") diante de todo o povo (Nm 20:10-12). O líder mostra ao povo quem Deus é; naquele dia Moisés mostrou mal.', refs:'Nm 20:10-12; Sl 106:33; Tg 3:1'},
   {q:'O que a morte de Arão mostra sobre o sacerdócio?',
    ops:['Que os sacerdotes morriam e precisavam ser substituídos','Que os sacerdotes viviam mais que o resto do povo','Que o sacerdócio acabou no dia em que ele morreu'],
    com:'As vestes passaram de Arão a Eleazar (Nm 20:26-28). Hebreus diz que os sacerdotes eram muitos porque a morte os impedia de continuar; Cristo vive para sempre (Hb 7:23-25).', refs:'Nm 20:25-29; Hb 7:23-25'}
  ],
  comparar:{t:'a rocha', passagens:[
    {ref:'Nm 20:8', t:'Falai à rocha perante os seus olhos, e dará a sua água.'},
    {ref:'1Co 10:4', t:'Bebiam da pedra espiritual que os seguia; e a pedra era Cristo.'},
    {ref:'Jo 7:37', t:'Se alguém tem sede, que venha a mim e beba.'}],
   q:'O que essas passagens mostram?',
   com:'A rocha ferida uma vez dá água a quem fala com ela. Cristo foi ferido uma vez e convida quem tem sede.'},
  cristo:'A rocha já tinha sido ferida; agora bastava falar. Paulo diz que a rocha era Cristo (1Co 10:4): ele foi ferido uma vez por todas (Hb 9:28), e quem tem sede só precisa vir e pedir (Jo 7:37). E, diferente de Arão, que morreu no monte Hor, Jesus vive para sempre como nosso Sumo Sacerdote (Hb 7:24-25).',
  aplicar:['Em que situação você tem "ferido a rocha" em vez de falar com Deus?','Peça a Deus domínio próprio para não agir com ira diante dos outros.']
 }});

/* ===================== Nm 21:4-9 ===================== */
CAPS.push({...ERA, id:'nm-20', title:'Números 21: a serpente de bronze', ref:'Nm 21:4-9',
 scenes:[
  {place:'A alma do povo angustiou-se', ref:'Nm 21:4-5', bg:'deserto', cue:'luto', flags:{gente:[{...MOI, x:130},...HEB.map((h,i) => ({...h, x:220 + i*60}))]},
   hot:[{n:'pao-vil',x:300,y:240,label:'Este pão vil'}], beats:[
    {nar:'Então, partiram do monte Hor, pelo caminho do mar Vermelho, a rodear a terra de Edom; porém a alma do povo angustiou-se neste caminho.', ref:'Nm 21:4'},
    {who:'O povo', t:'Por que nos fizestes subir do Egito para que morrêssemos neste deserto? Pois aqui nem pão nem água há; e a nossa alma tem fastio deste pão tão vil.', ref:'Nm 21:5'},
    {game:'lacuna', w:'vil', ops:['doce','quente']},
    {game:'texto', q:'Do que o povo chamou o maná?', ops:['Pão tão vil','Pão do céu','Pão de festa'], ref:'Nm 21:5', tip:'Desprezaram o pão que Deus mandava.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Serpentes ardentes', ref:'Nm 21:6-7', bg:'deserto', cue:'luto', flags:{serpentes:true, gente:[{...MOI, x:150},...HEB.map((h,i) => ({...h, x:230 + i*60}))]},
   hot:[{n:'serpentes',x:300,y:290,label:'Pecamos'}], beats:[
    {nar:'Então, o Senhor mandou entre o povo serpentes ardentes, que morderam o povo; e morreu muito povo de Israel.', ref:'Nm 21:6'},
    {who:'O povo', t:'Havemos pecado, porquanto temos falado contra o Senhor e contra ti; ora ao Senhor que tire de nós estas serpentes.', ref:'Nm 21:7'},
    {game:'lacuna', w:'pecado', ops:['vencido','cantado']},
    {game:'texto', q:'O que o povo fez quando as serpentes morderam?', ops:['Confessou o pecado e pediu a Moisés que orasse','Fugiu para o Egito','Matou as serpentes sozinho'], ref:'Nm 21:7', tip:'"Havemos pecado."'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Olhar e viver', ref:'Nm 21:8-9', bg:'deserto', cue:'sonho', flags:{serpentes:true, gente:[{...MOI, x:120},{id:'mordido',nm:'Mordido',r:'laD',x:250}]},
   hot:[{n:'olhar',x:200,y:220,label:'Levantada numa haste'}], beats:[
    {who:'O Senhor', t:'Faze uma serpente ardente e põe-na sobre uma haste; e será que viverá todo mordido que olhar para ela.', ref:'Nm 21:8'},
    {nar:'E Moisés fez uma serpente de metal e pô-la sobre uma haste; e era que, mordendo alguma serpente a alguém, olhava para a serpente de metal e ficava vivo.', ref:'Nm 21:9'},
    {game:'lacuna', w:'olhava', ops:['tocava','comprava']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['O povo fala contra Deus e o maná','Serpentes ardentes mordem o povo','O povo confessa: pecamos','Moisés ora','Deus manda fazer a serpente','Quem olha vive'], ref:'Nm 21:4-9', done:'Deus não tirou as serpentes de uma vez: deu um remédio para quem olhasse com fé.'},
    {game:'classificar', prompt:'O que salvava o mordido?', cats:['Salvava','Não salvava'], ref:'Nm 21:8-9', done:'Bastava olhar. Nenhum remédio humano, nenhum esforço: olhar para o que Deus levantou.', items:[
      {t:'Olhar para a serpente na haste', c:'Salvava', ref:'Nm 21:8-9'},
      {t:'Tentar curar a ferida sozinho', c:'Não salvava', ref:'Nm 21:6'},
      {t:'Fugir das serpentes correndo', c:'Não salvava', ref:'Nm 21:6'},
      {t:'Confiar na palavra de Deus e olhar', c:'Salvava', ref:'Nm 21:8'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Viverá todo mordido que olhar para ela', ref:'Nm 21:8'}
  ]}
 ],
 notes:{
  'pao-vil':{tipo:'teo', t:'Este pão vil', p:['Rodeando Edom, o caminho ficou longo, e o povo perdeu a paciência (Nm 21:4). Falaram contra Deus e contra Moisés e chamaram o maná de pão vil (Nm 21:5).','Era o mesmo pecado do começo da jornada (Nm 11:6): desprezar o que Deus dava. Paulo lembra: não tentemos a Cristo, como alguns deles também tentaram e pereceram pelas serpentes (1Co 10:9).'], src:'Nm 11:4-6; 21:4-5; Sl 78:18-25; 1Co 10:9.'},
  serpentes:{tipo:'teo', t:'Pecamos', p:['As serpentes "ardentes" (hebraico saraf, "que queimam") mordiam, e o veneno queimava (Nm 21:6). Henry diz que o pecado morde como serpente e pica como víbora.','Desta vez o povo confessou: havemos pecado, e pediu a Moisés que orasse (Nm 21:7). E Moisés orou pelo povo que tinha falado contra ele.'], src:'Dt 8:15; Nm 21:6-7; Pv 23:32; Is 14:29; Matthew Henry, Comentário sobre Números 21.'},
  olhar:{tipo:'teo', t:'Levantada numa haste', p:['Deus não tirou as serpentes de uma vez. Mandou fazer uma serpente de bronze e levantá-la numa haste: quem olhasse, vivia (Nm 21:8-9). A cura vinha pela forma da própria maldição, levantada à vista de todos.','Jesus explicou o sentido a Nicodemos: como Moisés levantou a serpente no deserto, assim importa que o Filho do Homem seja levantado, para que todo aquele que nele crê não pereça (Jo 3:14-15). Séculos depois, Israel transformou a serpente num ídolo, e Ezequias a destruiu (2Rs 18:4).'], src:'Nm 21:8-9; 2Rs 18:4; Is 45:22; Jo 3:14-16; 12:32; 2Co 5:21; Gl 3:13.'}
 },
 endTitle:'Olhar e viver', endText:'Rodeando Edom, o povo perdeu a paciência, falou contra Deus e Moisés e chamou o maná de pão vil. Vieram serpentes ardentes, e muitos morreram. O povo confessou: pecamos. Moisés orou, e Deus mandou fazer uma serpente de bronze e levantá-la numa haste. Quem era mordido e olhava para ela, vivia.',
 events:[['A alma do povo se angustia','Nm 21:4'],['Este pão vil','Nm 21:5'],['Serpentes ardentes','Nm 21:6'],['Havemos pecado','Nm 21:7'],['A serpente na haste','Nm 21:8'],['Olhava e vivia','Nm 21:9']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E, como Moisés levantou a serpente no deserto, assim importa que o Filho do Homem seja levantado, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.','Jo 3:14-15'],['Cristo nos resgatou da maldição da lei, fazendo-se maldição por nós.','Gl 3:13'],['E eu, quando for levantado da terra, todos atrairei a mim.','Jo 12:32']]},
 promessa:{t:'Quem olha para Cristo com fé tem vida', ref:'Nm 21:8; Jo 3:14-15'},
 versiculo:{v:'Viverá todo mordido que olhar para ela', ref:'Nm 21:8'},
 conversa:['Do que o povo reclamou? (Nm 21:5)','O que o povo disse depois das serpentes? (Nm 21:7)','Como Jesus usou esta história? (Jo 3:14-15)'],
 read:'Leiam Números 21:4-9 e João 3:14-16. Perguntem: o que significa "olhar" para Jesus?',
 estudo:{
  leitura:'Números 21:4-9; 2 Reis 18:4; Isaías 45:22; João 3:14-16; Gálatas 3:13',
  interpretar:[
   {q:'Por que Deus não tirou as serpentes de uma vez?',
    ops:['Para dar um remédio que exigia fé: olhar','Para que Moisés aprendesse a caçar cobras','Para mostrar que o povo não seria perdoado'],
    com:'O povo pediu que as serpentes fossem tiradas (Nm 21:7). Deus deu outra coisa: um meio de vida para quem olhasse (Nm 21:8). A salvação veio pela fé na palavra dele.', refs:'Nm 21:7-9; Is 45:22'},
   {q:'Por que a cura tinha a forma de uma serpente?',
    com:'A forma da maldição levantada à vista de todos. Cristo, sem pecado, foi feito pecado por nós (2Co 5:21) e se fez maldição na cruz (Gl 3:13), para que olhando para ele tenhamos vida.', refs:'Nm 21:8-9; 2Co 5:21; Gl 3:13'},
   {q:'O que aconteceu com a serpente de bronze séculos depois?',
    ops:['Virou ídolo, e Ezequias a destruiu','Foi levada ao templo como relíquia aprovada','Sumiu no deserto'],
    com:'Israel queimava incenso a ela, e Ezequias a despedaçou (2Rs 18:4). O sinal nunca deve tomar o lugar de Deus.', refs:'2Rs 18:4'}
  ],
  comparar:{t:'levantado', passagens:[
    {ref:'Nm 21:8', t:'Viverá todo mordido que olhar para ela.'},
    {ref:'Is 45:22', t:'Olhai para mim e sereis salvos, vós, todos os termos da terra.'},
    {ref:'Jo 3:14-15', t:'Assim importa que o Filho do Homem seja levantado, para que todo aquele que nele crê não pereça.'}],
   q:'O que essas passagens mostram?',
   com:'Olhar com fé para o que Deus levantou é o caminho da vida, do deserto até a cruz.'},
  cristo:'O próprio Jesus explicou: como Moisés levantou a serpente no deserto, assim ele seria levantado na cruz, para que todo aquele que nele crê tenha a vida eterna (Jo 3:14-15). O pecado morde e mata; Cristo foi feito maldição por nós (Gl 3:13). Quem olha para ele com fé, vive.',
  aplicar:['Que "mordida" do pecado você precisa levar a Cristo hoje? Olhe para ele.','Leia João 3:14-16 e agradeça.']
 }});

/* ===================== Nm 21:10-35 ===================== */
CAPS.push({...ERA, id:'nm-21', title:'Números 21: o poço, Seom e Ogue', ref:'Nm 21:10-35',
 scenes:[
  {place:'Sobe, ó poço', ref:'Nm 21:16-18', bg:'deserto', cue:'sonho', flags:{poco:true, gente:[{...MOI, x:130},{id:'principe',nm:'Príncipe',k:'old',r:'laD',x:210},...HEB.map((h,i) => ({...h, x:270 + i*50}))]},
   hot:[{n:'poco',x:200,y:270,label:'Cantai-lhe'}], beats:[
    {who:'O Senhor', t:'Ajunta o povo, e lhe darei água.', ref:'Nm 21:16'},
    {who:'Os filhos de Israel', t:'Sobe, ó poço, e vós cantai dele.', ref:'Nm 21:17'},
    {game:'lacuna', w:'poço', ops:['monte','sol']},
    {game:'texto', q:'O que Israel fez quando Deus deu água no poço?', ops:['Cantou','Reclamou','Brigou pela água'], ref:'Nm 21:17', tip:'Pela primeira vez, água sem murmuração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Seom, rei dos amorreus', ref:'Nm 21:21-32', bg:'estrada', cue:'abraao', flags:{gente:[{id:'mensageiro',nm:'Mensageiro',r:'laC',x:150},{id:'seom',nm:'Seom',k:'old',r:'laE',x:270}]},
   hot:[{n:'seom',x:300,y:240,label:'Pelo caminho real'}], beats:[
    {nar:'Israel pediu a Seom, rei dos amorreus: deixa-me passar pela tua terra; iremos pelo caminho real. Porém Seom não deixou passar a Israel; antes, ajuntou todo o seu povo e saiu contra Israel ao deserto.', ref:'Nm 21:21-23'},
    {game:'lacuna', w:'Seom', ops:['Faraó','Balaque']},
    {nar:'Mas Israel o feriu ao fio da espada e tomou a sua terra em possessão, desde Arnom até Jaboque.', ref:'Nm 21:24'},
    {game:'texto', q:'Por que Israel lutou contra Seom?', ops:['Seom recusou a passagem e atacou Israel','Israel quis atacar primeiro','Seom era irmão de Israel'], ref:'Nm 21:21-23', tip:'Israel pediu passagem em paz.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não o temas', ref:'Nm 21:33-35', bg:'estrada', cue:'alianca', flags:{gente:[{...MOI, x:130},{id:'ogue',nm:'Ogue',r:'laD',x:290},...HEB.map((h,i) => ({...h, x:190 + i*40}))]},
   hot:[{n:'ogue',x:300,y:270,label:'O rei de Basã'}], beats:[
    {who:'O Senhor', t:'Não o temas, porque eu to tenho dado na tua mão, a ele, e a todo o seu povo, e a sua terra.', ref:'Nm 21:34'},
    {game:'lacuna', w:'temas', ops:['vejas','sigas']},
    {nar:'E de tal maneira o feriram, a ele, e a seus filhos, e a todo o seu povo, que nenhum deles escapou; e tomaram a sua terra em possessão.', ref:'Nm 21:35'},
    {game:'ordem', prompt:'Ponha a jornada em ordem.', items:['A serpente de bronze','Deus dá água no poço','Israel canta: sobe, ó poço','Seom recusa e ataca','Israel vence Seom','Deus: não temas Ogue','Israel vence Ogue de Basã'], ref:'Nm 21:9-35', done:'Depois de quarenta anos de derrotas por incredulidade, a nova geração começa a vencer confiando em Deus.'},
    {game:'classificar', prompt:'Rei ou lugar?', cats:['Rei','Lugar'], ref:'Nm 21:21-35', done:'Seom de Hesbom e Ogue de Basã foram os primeiros reis vencidos: Israel cantaria essas vitórias por séculos.', items:[
      {t:'Seom', c:'Rei', ref:'Nm 21:21'},
      {t:'Ogue', c:'Rei', ref:'Nm 21:33'},
      {t:'Hesbom', c:'Lugar', ref:'Nm 21:25-26'},
      {t:'Basã', c:'Lugar', ref:'Nm 21:33'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não o temas, porque eu to tenho dado na tua mão', ref:'Nm 21:34'}
  ]}
 ],
 notes:{
  poco:{tipo:'teo', t:'Cantai-lhe', p:['Em Beer ("poço"), Deus disse: ajunta o povo, e lhe darei água (Nm 21:16). Pela primeira vez no livro, Deus dá água sem que o povo murmure, e o povo responde cantando: sobe, ó poço (Nm 21:17-18). Henry observa que Deus abençoou o seu povo com uma provisão de água.','Os príncipes cavaram com os seus bordões, mas quem fez a água subir foi Deus. Jesus prometeu uma fonte de água que salta para a vida eterna (Jo 4:14).'], src:'Nm 21:16-18; Is 12:3; Jo 4:14; 7:37-39; Matthew Henry, Comentário sobre Números 21.'},
  seom:{tipo:'hist', t:'Pelo caminho real', p:['Israel pediu passagem em paz a Seom, rei dos amorreus de Hesbom, prometendo não tocar em campos nem poços (Nm 21:21-22). Seom saiu para a guerra e foi derrotado (Nm 21:23-24).','Com Edom, Moabe e Amom, parentes de Israel, Deus mandou não guerrear (Dt 2:4-19). Com os amorreus, cuja maldade "se completara" (Gn 15:16), a guerra foi juízo. Henry comenta que os inimigos da igreja muitas vezes perecem pelos conselhos que julgam mais sábios.'], src:'Gn 15:16; Nm 21:21-32; Dt 2:24-37; Jz 11:19-22; Matthew Henry, Comentário sobre Números 21.'},
  ogue:{tipo:'hist', t:'O rei de Basã', p:['Ogue, rei de Basã, era o último dos gigantes refains; sua cama de ferro media cerca de quatro metros (Dt 3:11). Os pais tinham medo de gigantes (Nm 13:33); Deus disse aos filhos: não o temas (Nm 21:34).','A vitória sobre Seom e Ogue virou canto de Israel: matou reis poderosos... Seom e Ogue, porque a sua benignidade é para sempre (Sl 136:17-22). E Raabe em Jericó já tinha ouvido falar disso (Js 2:10).'], src:'Nm 13:33; 21:33-35; Dt 3:1-11; Js 2:10; Sl 135:10-12; 136:17-22.'}
 },
 endTitle:'A primeira vitória', endText:'Em Beer, Deus disse: ajunta o povo, e lhe darei água. Desta vez o povo não reclamou: cantou "sobe, ó poço". Seom, rei dos amorreus, recusou passagem e atacou, mas Israel o venceu e tomou a terra de Arnom a Jaboque. Depois veio Ogue, rei de Basã, o gigante. Deus disse: não o temas. E Israel venceu também. A nova geração começava a vencer pela fé.',
 events:[['Ajunta o povo, e darei água','Nm 21:16'],['Sobe, ó poço','Nm 21:17'],['Seom recusa passagem','Nm 21:23'],['Israel vence Seom','Nm 21:24'],['Não o temas','Nm 21:34'],['Ogue de Basã vencido','Nm 21:35']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A água que eu lhe der se fará nele uma fonte de água a jorrar para a vida eterna.','Jo 4:14'],['Pela fé caíram os muros de Jericó.','Hb 11:30'],['Em todas estas coisas somos mais do que vencedores, por aquele que nos amou.','Rm 8:37']]},
 promessa:{t:'Deus entrega os inimigos aos que confiam nele', ref:'Nm 21:34; Rm 8:37'},
 versiculo:{v:'Não o temas, porque eu to tenho dado na tua mão', ref:'Nm 21:34'},
 conversa:['O que o povo cantou no poço? (Nm 21:17)','Por que Israel lutou contra Seom? (Nm 21:21-23)','O que Deus disse sobre Ogue? (Nm 21:34)'],
 read:'Leiam Números 21:16-18,33-35 e Salmo 136:16-22. Perguntem: que vitórias de Deus eu posso cantar?',
 estudo:{
  leitura:'Números 21:10-35; Deuteronômio 3:1-11; Salmo 136; Josué 2:8-11; Romanos 8:31-37',
  interpretar:[
   {q:'O que mudou no poço de Beer?',
    ops:['Deus deu água e o povo cantou, sem murmurar','O povo cavou sozinho, sem que Deus tivesse falado','Moisés feriu a rocha outra vez, com a mesma vara'],
    com:'Ajunta o povo, e lhe darei água (Nm 21:16); sobe, ó poço (Nm 21:17). Depois de tantas queixas, uma canção.', refs:'Nm 21:16-18'},
   {q:'Por que Israel tratou Seom diferente de Edom?',
    com:'Deus mandou não guerrear contra Edom, Moabe e Amom, parentes de Israel (Dt 2:4-19). Os amorreus estavam sob juízo pela maldade acumulada (Gn 15:16). E Seom mesmo atacou primeiro (Nm 21:23).', refs:'Gn 15:16; Nm 21:21-24; Dt 2:4-37'},
   {q:'O que "não o temas" diante de Ogue mostra?',
    ops:['Que a nova geração aprendia a confiar onde os pais tremeram','Que Ogue era pequeno e fraco, e os espias tinham mentido sobre ele','Que a nova geração era mais numerosa do que os seus pais tinham sido'],
    com:'Ogue era gigante (Dt 3:11). Os pais se viram como gafanhotos (Nm 13:33); os filhos ouviram "não temas" e venceram (Nm 21:34-35).', refs:'Nm 13:33; 21:34-35; Dt 3:11'}
  ],
  comparar:{t:'não temas', passagens:[
    {ref:'Nm 21:34', t:'Não o temas, porque eu to tenho dado na tua mão.'},
    {ref:'Sl 136:20', t:'E a Ogue, rei de Basã; porque a sua benignidade é para sempre.'},
    {ref:'Rm 8:37', t:'Somos mais do que vencedores, por aquele que nos amou.'}],
   q:'O que essas passagens mostram?',
   com:'A vitória sobre Ogue virou canto de louvor à misericórdia de Deus. Em Cristo, somos mais que vencedores.'},
  cristo:'Deus deu água no deserto e vitória sobre reis gigantes a quem confiou nele. Jesus dá a água viva que mata a sede para sempre (Jo 4:14) e venceu os inimigos maiores, o pecado, a morte e o diabo (Cl 2:15). Nele somos mais que vencedores (Rm 8:37).',
  aplicar:['Troque uma reclamação por um "cântico do poço" hoje: agradeça por algo que Deus deu.','Que "gigante" Deus está dizendo "não temas" a você?']
 }});

})();
