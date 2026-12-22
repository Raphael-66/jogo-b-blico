/* Era 2 — Do Egito ao Jordão. Lote C: Levítico, Números e Deuteronômio (estudos 32 a 34) e a revisão da era (35).
   Regras: texto seguindo a ARC de perto, cada linha com o seu versículo; só fala quem o texto diz que falou;
   Deus nunca é desenhado. Linha teológica: docs/linha-teologica.md (Cristo no centro, a cruz, o deserto como escola). */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, ARAO = {id:'arao', nm:'Arão', r:'laC'};
const JOSUE = {id:'josue', nm:'Josué', r:'laE'}, CALEBE = {id:'calebe', nm:'Calebe', r:'laB'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:140},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:260}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== 32. O Dia da Expiação ===================== */
CAPS.push({...ERA, id:'expiacao', num:32, title:'O Dia da Expiação', ref:'Lv 16',
 scenes:[
  {place:'Não entre em todo tempo', ref:'Lv 10:1-3; 16:1-4', bg:'tabernaculo', cue:'luto', flags:{gente:[{...MOI, x:120},{...ARAO, x:170}]},
   hot:[{n:'santidade',x:270,y:280,label:'Fogo estranho'}], beats:[
    {nar:'Os filhos de Arão, Nadabe e Abiú, trouxeram fogo estranho perante o Senhor, que ele não lhes ordenara; e saiu fogo de diante do Senhor e os consumiu.', ref:'Lv 10:1-2'},
    {who:'Moisés', t:'Isto é o que o Senhor falou, dizendo: Serei santificado naqueles que se cheguem a mim.', ref:'Lv 10:3'},
    {game:'texto', q:'O que Nadabe e Abiú trouxeram perante o Senhor?', ops:['Fogo estranho, que ele não ordenara','Um cordeiro sem defeito','As tábuas da lei'], ref:'Lv 10:1', tip:'Não era o que Deus tinha mandado.'},
    {who:'O Senhor', t:'Dize a Arão, teu irmão, que não entre no santuário em todo tempo, para dentro do véu, diante do propiciatório, para que não morra.', ref:'Lv 16:2'},
    {game:'lacuna', w:'véu', ops:['muro','monte']},
    {nar:'Nesse dia Arão vestiria a túnica santa de linho, depois de banhar a sua carne em água.', ref:'Lv 16:4'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os dois bodes', ref:'Lv 16:5-10', bg:'tabernaculo', cue:'sonho', flags:{bodes:true, gente:[{...ARAO, x:200}]},
   hot:[{n:'dois-bodes',x:120,y:300,label:'Toque nos bodes'}], beats:[
    {nar:'Da congregação dos filhos de Israel Arão tomaria dois bodes para expiação do pecado e um carneiro para holocausto.', ref:'Lv 16:5'},
    {nar:'Mas primeiro ofereceria o novilho da expiação, que seria para ele, e faria expiação por si e pela sua casa.', ref:'Lv 16:6'},
    {game:'texto', q:'Por quem Arão fazia expiação primeiro?', ops:['Por si mesmo e pela sua casa','Pelos levitas','Pelos estrangeiros'], ref:'Lv 16:6', tip:'Até o sumo sacerdote precisava de expiação.'},
    {nar:'Arão lançaria sortes sobre os dois bodes: uma sorte pelo Senhor, e a outra sorte pelo bode emissário.', ref:'Lv 16:8'},
    {game:'lacuna', w:'sortes', ops:['flores','água']},
    {explore:'Toque no ponto e depois em cada parte da figura.', minHot:1}
  ]},
  {place:'Para dentro do véu', ref:'Lv 16:11-19', bg:'tabernaculo', cue:'alianca', flags:{gente:[{...ARAO, x:200}]},
   hot:[{n:'sangue-vida',x:270,y:290,label:'Por que sangue?'}], beats:[
    {nar:'Arão tomaria um incensário cheio de brasas do altar e incenso aromático e o levaria para dentro do véu, para que a nuvem do incenso cobrisse o propiciatório, e não morresse.', ref:'Lv 16:12-13'},
    {nar:'Tomaria do sangue do novilho e o espargiria com o seu dedo sobre o propiciatório, e diante do propiciatório sete vezes.', ref:'Lv 16:14'},
    {game:'lacuna', w:'propiciatório', ops:['candelabro','altar de cobre']},
    {nar:'Depois degolaria o bode da expiação que seria para o povo e faria com o seu sangue o mesmo: assim faria expiação pelo santuário, por causa das imundícias dos filhos de Israel.', ref:'Lv 16:15-16'},
    {game:'ordem', prompt:'Ponha em ordem o que Arão fazia dentro do santuário.', items:['Oferece o novilho por si e pela sua casa','Leva o incenso para dentro do véu','Esparge o sangue do novilho sobre o propiciatório','Mata o bode da expiação pelo povo','Esparge o sangue do bode dentro do véu'], ref:'Lv 16:11-15', done:'Primeiro por si, depois pelo povo: sempre com incenso e sangue, nunca de mãos vazias.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O bode emissário', ref:'Lv 16:20-34', bg:'deserto', cue:'luto', flags:{poco:false, agar:false, bode:true, gente:[{id:'enviado',nm:'Homem designado',r:'laD',x:240}]},
   hot:[{n:'uma-vez',x:150,y:300,label:'Uma vez por ano'}], beats:[
    {nar:'Arão poria ambas as mãos sobre a cabeça do bode vivo e sobre ele confessaria todas as iniquidades dos filhos de Israel, e todas as suas transgressões.', ref:'Lv 16:21'},
    {nar:'Assim aquele bode levaria sobre si todas as iniquidades deles à terra solitária; e o homem o enviaria ao deserto.', ref:'Lv 16:21-22'},
    {game:'texto', q:'O que o bode vivo levava para o deserto?', ops:['Todas as iniquidades do povo','O ouro do santuário','As tábuas da lei'], ref:'Lv 16:22', tip:'Arão tinha confessado sobre ele.'},
    {nar:'Naquele dia se faria expiação pelo povo, para purificá-lo; e seriam purificados de todos os seus pecados perante o Senhor. Isto seria estatuto perpétuo, uma vez no ano.', ref:'Lv 16:30,34'},
    {game:'lacuna', w:'purificados', ops:['esquecidos','castigados']},
    {game:'classificar', prompt:'Isto diz respeito ao bode pelo Senhor ou ao bode emissário?', cats:['O bode pelo Senhor','O bode emissário'], ref:'Lv 16:8-22', done:'Um bode morre e o seu sangue entra no véu; o outro leva os pecados para longe. Em Cristo, as duas coisas se cumprem.', items:[
      {t:'Era morto como expiação pelo pecado do povo', c:'O bode pelo Senhor', ref:'Lv 16:15'},
      {t:'O seu sangue era levado para dentro do véu', c:'O bode pelo Senhor', ref:'Lv 16:15'},
      {t:'Arão confessava sobre ele as iniquidades do povo', c:'O bode emissário', ref:'Lv 16:21'},
      {t:'Era enviado vivo para a terra solitária', c:'O bode emissário', ref:'Lv 16:22'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E sereis purificados de todos os vossos pecados perante o Senhor', ref:'Lv 16:30'}
  ]}
 ],
 notes:{
  santidade:{tipo:'teo', t:'Fogo estranho', p:['Levítico 16 começa lembrando a morte de Nadabe e Abiú (Lv 16:1). Eles se chegaram a Deus do jeito que eles quiseram, não do jeito que Deus mandou (Lv 10:1). O Senhor é santo, e ninguém se aproxima dele pelo próprio caminho.','O Dia da Expiação é a resposta de Deus: ele mesmo abre um caminho, com sacerdote, sangue e incenso. Hebreus diz que o Espírito Santo mostrava assim que o caminho do santuário ainda não estava descoberto (Hb 9:8). Em Cristo, ele foi aberto.'], src:'Lv 10:1-3; 16:1-2; Hb 9:7-8.'},
  'dois-bodes':{tipo:'teo', t:'Os dois bodes', p:['Toque em cada parte da figura: o bode pelo Senhor, o bode emissário, o sumo sacerdote de linho e o sangue sobre o propiciatório.','Os dois bodes mostram duas faces da mesma obra: o pecado é pago pela morte do substituto, e é levado para longe, para não voltar. Cristo fez as duas coisas: deu a sua vida e levou os nossos pecados (Is 53:5-6; 1Pe 2:24).'], src:'Lv 16:5-10,15,20-22; Is 53:4-6; 1Pe 2:24.'},
  'sangue-vida':{tipo:'teo', t:'Por que sangue?', p:['Deus explica no capítulo seguinte: a alma da carne está no sangue, e eu vo-lo tenho dado sobre o altar, para fazer expiação pela vossa alma (Lv 17:11). O sangue é a vida dada no lugar de outra vida.','Hebreus resume: sem derramamento de sangue não há remissão (Hb 9:22). Mas o sangue de touros e bodes não podia tirar pecados (Hb 10:4); apontava para o sangue de Cristo, que nos purifica de todo pecado (1Jo 1:7).'], src:'Lv 17:11; Hb 9:22; 10:4; 1Jo 1:7.'},
  'uma-vez':{tipo:'teo', t:'Uma vez por ano, uma vez por todas', p:['O Dia da Expiação se repetia todo ano, porque nenhum sacrifício terminava a obra: era uma lembrança anual dos pecados (Hb 10:3).','Cristo, porém, entrou uma vez no santuário, pelo seu próprio sangue, havendo efetuado uma eterna redenção (Hb 9:12). Por isso o crente não traz nada para ser aceito: apresenta-se a Deus pelo sangue de Jesus, com ousadia (Hb 10:19).'], src:'Lv 16:34; Hb 9:11-14,25-28; 10:1-19.'}
 },
 endTitle:'Purificados perante o Senhor', endText:'Uma vez por ano o sumo sacerdote entrava, de linho, para dentro do véu, com incenso e sangue. Um bode morria pelo povo, e o outro levava os pecados para o deserto.',
 events:[['Nadabe e Abiú trazem fogo estranho','Lv 10:1-2'],['Não entre em todo tempo para dentro do véu','Lv 16:2'],['Sortes sobre os dois bodes','Lv 16:8'],['Sangue sobre o propiciatório','Lv 16:14-15'],['O bode emissário vai para o deserto','Lv 16:21-22'],['Purificados de todos os pecados','Lv 16:30']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Cristo entrou uma vez no santuário, pelo seu próprio sangue, havendo efetuado uma eterna redenção.','Hb 9:12'],['Eis o Cordeiro de Deus, que tira o pecado do mundo.','Jo 1:29'],['Ele é a propiciação pelos nossos pecados.','1Jo 2:2']]},
 promessa:{t:'Deus mesmo provê o caminho para o pecador chegar a ele', ref:'Lv 16:30; Hb 10:19-20'},
 versiculo:{v:'E sereis purificados de todos os vossos pecados perante o Senhor', ref:'Lv 16:30'},
 conversa:['Por que Arão não podia entrar no Santo dos Santos quando quisesse? (Lv 16:2)','O que acontecia com cada um dos dois bodes? (Lv 16:15,21-22)','Por que esse dia se repetia todo ano, e o sacrifício de Cristo não? (Hb 10:1-14)'],
 read:'Leiam Levítico 16:1-22 e Hebreus 9:11-14. Perguntem: o que Cristo fez que o sumo sacerdote não podia fazer?',
 estudo:{
  leitura:'Levítico 10:1-3; 16:1-34; 17:11; Hebreus 9:1 – 10:22; Isaías 53:4-6',
  interpretar:[
   {q:'Segundo Levítico 17:11, por que o sangue fazia expiação?',
    ops:['Porque a vida está no sangue: uma vida dada no lugar de outra','Porque o sangue é a parte mais cara de todo o sacrifício','Porque o sangue lembrava ao povo as guerras do Egito'],
    com:'A alma da carne está no sangue... é o sangue que fará expiação pela alma (Lv 17:11). A expiação é substituição: uma vida entregue no lugar da vida do pecador. Isso prepara o evangelho: Cristo deu a sua vida em resgate de muitos (Mc 10:45).', refs:'Lv 17:11; Mc 10:45; Hb 9:22'},
   {q:'O sumo sacerdote precisava oferecer primeiro por si mesmo (Lv 16:6). Por que isso é importante para entender Jesus?',
    com:'Arão era pecador como o povo, e por isso precisava de expiação antes de oferecer pelos outros. Jesus é o sumo sacerdote santo, inocente, imaculado, separado dos pecadores, que não necessita oferecer cada dia sacrifícios primeiramente por seus próprios pecados (Hb 7:26-27). Ele é ao mesmo tempo o sacerdote e o sacrifício.', refs:'Lv 16:6,11; Hb 7:26-28'},
   {q:'O bode emissário levava os pecados "à terra solitária" (Lv 16:22). O que isso ensina sobre o perdão?',
    ops:['Os pecados perdoados são levados para longe e não voltam','Os pecados perdoados ficam guardados para o dia do juízo','Os pecados perdoados passam para os animais do deserto'],
    com:'O pecado não é só pago: é removido. Quanto está longe o oriente do ocidente, assim afasta de nós as nossas transgressões (Sl 103:12). O Senhor fez cair sobre o seu Servo a iniquidade de nós todos (Is 53:6), e ele a levou para fora do arraial (Hb 13:12).', refs:'Lv 16:21-22; Sl 103:12; Is 53:6; Hb 13:11-12'}
  ],
  comparar:{t:'para dentro do véu', passagens:[
    {ref:'Lv 16:2', t:'Arão não pode entrar em todo tempo para dentro do véu, para que não morra.'},
    {ref:'Mt 27:51', t:'Na morte de Jesus, o véu do templo se rasga em dois, de alto a baixo.'},
    {ref:'Hb 10:19-20', t:'Temos ousadia para entrar no Santuário, pelo sangue de Jesus, pelo véu, isto é, pela sua carne.'}],
   q:'O que essas passagens mostram sobre o acesso a Deus?',
   com:'Em Levítico, um só homem entrava, um só dia por ano, com medo de morrer. Na cruz, Deus rasgou o véu de cima para baixo. Hoje todo aquele que está em Cristo entra com ousadia na presença de Deus, não por mérito próprio, mas pelo sangue de Jesus.'},
  cristo:'No Dia da Expiação tudo apontava para Cristo. Ele é o sumo sacerdote sem pecado (Hb 7:26). É o sacrifício cujo sangue fala da remissão (Hb 9:12-14), e o bode que levou os nossos pecados para longe (Is 53:6). Ele é a nossa propiciação (1Jo 2:2). O que Arão fazia todo ano, Cristo fez uma vez por todas, e o véu se rasgou. A libertação do crente começa por entender a morte do Senhor.',
  aplicar:['Que pecado você tem carregado, como se ainda fosse seu? Leia o Salmo 103:12 e entregue-o a Cristo, que já o levou.','Hebreus 10:19-22 convida a chegar perto de Deus com ousadia. Como seria a sua oração hoje se você cresse nisso de verdade?']
 }});

/* ===================== 33. Os espias e a serpente de bronze ===================== */
CAPS.push({...ERA, id:'espias', num:33, title:'Os espias e a serpente de metal', ref:'Nm 13–14; 21:4-9',
 scenes:[
  {place:'O vale de Escol', ref:'Nm 13:1-25', bg:'escol', cue:'abraao', flags:{cacho:true, gente:[{...JOSUE, x:130},{...CALEBE, x:270}]},
   hot:[{n:'escol-lugar',x:300,y:290,label:'O cacho de Escol'}], beats:[
    {nar:'Moisés enviou doze homens, um de cada tribo, do deserto de Parã, para espiarem a terra de Canaã.', ref:'Nm 13:2-3,17'},
    {who:'Moisés', t:'Vede que terra é, e o povo que nela habita; se é forte ou fraco, se pouco ou muito; e esforçai-vos e tomai do fruto da terra.', ref:'Nm 13:18,20'},
    {nar:'Chegaram ao vale de Escol e cortaram dali um ramo de vide com um cacho de uvas, o qual trouxeram dois homens sobre uma verga.', ref:'Nm 13:23'},
    {game:'lacuna', w:'cacho', ops:['saco','feixe']},
    {nar:'Ao fim de quarenta dias, voltaram de espiar a terra.', ref:'Nm 13:25'},
    {game:'texto', q:'Quanto tempo os espias ficaram na terra?', ops:['Quarenta dias','Sete dias','Um ano'], ref:'Nm 13:25', tip:'É o mesmo número de dias de Moisés no monte.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como gafanhotos', ref:'Nm 13:26 – 14:10', bg:'arraial', cue:'luto', flags:{gente:[{...MOI, x:200},{...JOSUE, x:120},{...CALEBE, x:280}]},
   hot:[{n:'incredulidade',x:200,y:250,label:'Por que não entraram?'}], beats:[
    {who:'Os espias', t:'Fomos à terra a que nos enviaste; e verdadeiramente mana leite e mel, e este é o fruto dela. O povo, porém, que habita nessa terra é poderoso.', ref:'Nm 13:27-28'},
    {who:'Calebe', t:'Subamos animosamente e possuamo-la em herança; porque certamente prevaleceremos contra ela.', ref:'Nm 13:30'},
    {who:'Os espias', t:'Éramos aos nossos olhos como gafanhotos, e assim também éramos aos seus olhos.', ref:'Nm 13:33'},
    {game:'texto', q:'Como os dez espias viam a si mesmos diante do povo da terra?', ops:['Como gafanhotos','Como gigantes','Como reis'], ref:'Nm 13:33', tip:'Um inseto pequeno.'},
    {nar:'Toda a congregação chorou aquela noite e murmurou contra Moisés e Arão, e disseram uns aos outros: Levantemos um capitão e voltemos ao Egito.', ref:'Nm 14:1-4'},
    {who:'Josué e Calebe', t:'Se o Senhor se agradar de nós, nos porá nesta terra. Tão somente não sejais rebeldes contra o Senhor; o Senhor é conosco; não os temais.', ref:'Nm 14:8-9'},
    {game:'lacuna', w:'conosco', ops:['longe','cansado']},
    {game:'quem', ops:['Os espias','Calebe','O povo','Josué e Calebe'], ref:'Nm 13–14', done:'Dez olharam para os gigantes; dois olharam para o Senhor.', items:[
      {t:'Éramos aos nossos olhos como gafanhotos.', who:'Os espias', ref:'Nm 13:33'},
      {t:'Subamos animosamente e possuamo-la em herança.', who:'Calebe', ref:'Nm 13:30'},
      {t:'Levantemos um capitão e voltemos ao Egito.', who:'O povo', ref:'Nm 14:4'},
      {t:'O Senhor é conosco; não os temais.', who:'Josué e Calebe', ref:'Nm 14:9'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Quarenta anos no deserto', ref:'Nm 14:26-38', bg:'deserto', cue:'luto', flags:{poco:false, agar:false, gente:[{...MOI, x:200},{...ARAO, x:150}]},
   hot:[{n:'deserto-escola',x:250,y:280,label:'A escola do deserto'}], beats:[
    {who:'O Senhor', t:'Segundo o número dos dias em que espiastes esta terra, quarenta dias, cada dia representando um ano, levareis sobre vós as vossas iniquidades quarenta anos.', ref:'Nm 14:34'},
    {game:'texto', q:'Por que o povo ficaria quarenta anos no deserto?', ops:['Um ano para cada dia em que espiaram a terra','Porque o caminho era muito longo','Porque Moisés se perdeu'], ref:'Nm 14:34', tip:'O Senhor ligou os dias aos anos.'},
    {nar:'Daquela geração, nenhum entraria na terra, exceto Calebe, filho de Jefoné, e Josué, filho de Num. Mas os seus filhos, que eles diziam que seriam por presa, esses entrariam.', ref:'Nm 14:30-31'},
    {game:'lacuna', w:'Calebe', ops:['Arão','Corá']},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A serpente sobre a haste', ref:'Nm 21:4-9', bg:'deserto', cue:'sonho', flags:{poco:false, agar:false, serpentes:true, gente:[{...MOI, x:200}, ...POVO]},
   hot:[{n:'serpente',x:300,y:280,label:'A serpente de metal'}], beats:[
    {who:'O povo', t:'Por que nos fizestes subir do Egito, para que morrêssemos neste deserto? A nossa alma tem fastio deste pão tão vil.', ref:'Nm 21:5'},
    {nar:'Então o Senhor mandou entre o povo serpentes ardentes, que morderam o povo; e morreu muito povo de Israel.', ref:'Nm 21:6'},
    {who:'O povo', t:'Havemos pecado, porquanto temos falado contra o Senhor e contra ti; ora ao Senhor que tire de nós estas serpentes.', ref:'Nm 21:7'},
    {who:'O Senhor', t:'Faze uma serpente ardente e põe-na sobre uma haste; e será que viverá todo mordido que olhar para ela.', ref:'Nm 21:8'},
    {set:{serpentes:true, haste:true}, nar:'Moisés fez uma serpente de metal e pô-la sobre uma haste; e era que, mordendo alguma serpente a alguém, olhava para a serpente de metal e vivia.', ref:'Nm 21:9'},
    {game:'lacuna', w:'olhava', ops:['corria','lutava']},
    {game:'texto', q:'O que o mordido precisava fazer para viver?', ops:['Olhar para a serpente sobre a haste','Matar uma serpente','Oferecer um sacrifício'], ref:'Nm 21:8-9', tip:'Era só um olhar.'},
    {explore:'Toque no ponto e depois na figura.', minHot:1},
    {game:'rota', map:'exodo', at:'sinai', stops:['cades','nebo'], prompt:'Trace a jornada: do Sinai até Cades, e, quarenta anos depois, até o monte Nebo.', ref:'Nm 10:11 – Dt 34:1',
     legs:['Depois de quarenta anos no deserto, o povo chegou às campinas de Moabe.'], refs:['Nm 13:26','Dt 34:1'],
     tips:['De Cades os espias foram enviados; fica ao norte do Sinai, perto de Canaã.','Do outro lado do Jordão, defronte de Jericó.'],
     done:'Do Sinai a Cades, onde o povo não creu; e, quarenta anos depois, ao monte Nebo, diante da terra.'},
    {game:'versiculo', v:'O Senhor é conosco; não os temais', ref:'Nm 14:9'}
  ]}
 ],
 notes:{
  'escol-lugar':{tipo:'hist', t:'O cacho de Escol', p:['Escol quer dizer "cacho". O vale ficava perto de Hebrom (Nm 13:22-23), uma região de vinhas até hoje.','O cacho trazido por dois homens numa vara mostrava que a terra era boa, como Deus tinha dito: terra que mana leite e mel (Êx 3:8; Nm 13:27). A prova da promessa estava diante dos olhos do povo.'], src:'Nm 13:22-27; Êx 3:8.'},
  incredulidade:{tipo:'teo', t:'Por que não entraram?', p:['A terra era boa, e Deus tinha prometido. O que faltou foi fé: os dez olharam para os gigantes, e Josué e Calebe olharam para o Senhor (Nm 14:8-9).','Hebreus aplica isso a nós: vemos que não puderam entrar por causa da sua incredulidade (Hb 3:19). E exorta: hoje, se ouvirdes a sua voz, não endureçais o vosso coração (Hb 3:7-8; 4:7).'], src:'Nm 14:1-11; Sl 95:7-11; Hb 3:7 – 4:11.'},
  'deserto-escola':{tipo:'teo', t:'A escola do deserto', p:['O deserto não foi um acidente: foi o lugar onde Deus provou o seu povo e o ensinou a depender dele. Moisés lembra depois: te guiou o Senhor, teu Deus, no deserto estes quarenta anos, para te humilhar, para te tentar, para saber o que estava no teu coração (Dt 8:2).','Mesmo no juízo, Deus foi fiel: as roupas não envelheceram, o maná não faltou (Dt 8:3-4), e os filhos entraram na terra. Jesus também foi levado ao deserto quarenta dias, e venceu onde Israel caiu (Mt 4:1-4).'], src:'Nm 14:26-35; Dt 8:2-5; Mt 4:1-11.'},
  serpente:{tipo:'teo', t:'Olhar e viver', p:['Toque na figura para ver o que a Bíblia e a arqueologia dizem da serpente de metal.','O remédio tinha a forma do mal que matava, e era só olhar. Jesus disse: como Moisés levantou a serpente no deserto, assim importa que o Filho do Homem seja levantado, para que todo aquele que nele crê não pereça, mas tenha a vida eterna (Jo 3:14-15). Na cruz, Cristo foi feito pecado por nós (2Co 5:21); a salvação é olhar para ele com fé.'], src:'Nm 21:4-9; Jo 3:14-16; 2Co 5:21.'}
 },
 endTitle:'Olhar e viver', endText:'Os espias viram uma terra boa, mas dez tiveram medo e o povo não creu. Quarenta anos no deserto depois, mordidos pelas serpentes, os que olhavam para a serpente sobre a haste viviam.',
 events:[['Doze espias são enviados','Nm 13:2'],['O cacho de Escol','Nm 13:23'],['Como gafanhotos','Nm 13:33'],['O Senhor é conosco','Nm 14:9'],['Quarenta anos no deserto','Nm 14:34'],['A serpente sobre a haste','Nm 21:9']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Como Moisés levantou a serpente no deserto, assim importa que o Filho do Homem seja levantado.','Jo 3:14'],['Vemos que não puderam entrar por causa da sua incredulidade.','Hb 3:19'],['Nem tentemos a Cristo, como alguns deles também tentaram e pereceram pelas serpentes.','1Co 10:9']]},
 promessa:{t:'O Senhor é conosco, e todo aquele que olha para o que ele levantou vive', ref:'Nm 14:9; 21:8; Jo 3:14-15'},
 versiculo:{v:'O Senhor é conosco; não os temais', ref:'Nm 14:9'},
 conversa:['O que os doze espias viram, e por que dez tiveram medo? (Nm 13:27-33)','O que Josué e Calebe disseram ao povo? (Nm 14:8-9)','Como Jesus usou a serpente de metal para explicar a cruz? (Jo 3:14-15)'],
 read:'Leiam Números 13:25 – 14:9 e 21:4-9, e depois João 3:14-16. Perguntem: o que é "olhar" para Jesus?',
 estudo:{
  leitura:'Números 13–14; 21:4-9; Deuteronômio 8:2-5; Hebreus 3:7 – 4:11; João 3:14-16',
  interpretar:[
   {q:'Os dez espias e Josué e Calebe viram a mesma terra. O que fez a diferença?',
    ops:['Josué e Calebe confiaram que o Senhor estava com eles','Os dez espias foram enganados pelos moradores e viram menos do que havia','Josué e Calebe eram mais fortes e tinham armas melhores que os outros'],
    com:'Todos viram o mesmo fruto e os mesmos gigantes. Os dez mediram a terra pelo tamanho dos inimigos; Josué e Calebe, pela promessa de Deus: o Senhor é conosco (Nm 14:9). Hebreus diz que o problema foi a incredulidade (Hb 3:19).', refs:'Nm 13:27-33; 14:6-9; Hb 3:19'},
   {q:'Por que Deus deixou o povo quarenta anos no deserto, se ele é fiel?',
    com:'Foi juízo e também escola. A geração incrédula não entrou (Nm 14:29-30), mas Deus não abandonou o povo: deu maná, água e roupas que não envelheceram (Dt 8:3-4), e preparou os filhos para entrar. No deserto Deus humilha, prova e ensina a viver de toda palavra que sai da sua boca (Dt 8:2-3).', refs:'Nm 14:26-35; Dt 8:2-5'},
   {q:'Segundo João 3:14-15, o que corresponde a "olhar para a serpente" hoje?',
    ops:['Crer em Cristo levantado na cruz','Imitar o exemplo de Moisés no deserto','Usar uma cruz de metal como proteção'],
    com:'Para que todo aquele que nele crê não pereça, mas tenha a vida eterna (Jo 3:15). O mordido não se curava com remédio próprio nem com esforço: olhava para o que Deus mandou levantar. A fé é esse olhar para Cristo crucificado. Ezequias depois despedaçou a serpente porque o povo a adorava (2Rs 18:4): o sinal aponta para Cristo; não se adora o sinal.', refs:'Nm 21:8-9; Jo 3:14-16; 2Rs 18:4'}
  ],
  comparar:{t:'olhar e viver', passagens:[
    {ref:'Nm 21:8', t:'Viverá todo mordido que olhar para a serpente sobre a haste.'},
    {ref:'Is 45:22', t:'Olhai para mim e sereis salvos, vós, todos os termos da terra.'},
    {ref:'Jo 3:14-15', t:'Assim importa que o Filho do Homem seja levantado, para que todo aquele que nele crê não pereça.'}],
   q:'O que essas passagens mostram sobre a salvação?',
   com:'A salvação vem de fora de nós: Deus levanta o remédio, e o pecador olha. Isaías amplia o convite a todos os povos, e Jesus mostra que ele mesmo é o que foi levantado. Não é preciso força; é preciso olhar com fé.'},
  cristo:'Josué, cujo nome em hebraico é o mesmo de Jesus, entrou na terra porque confiou no Senhor. Mas o maior cumprimento está na serpente: Cristo foi levantado na cruz, feito pecado por nós (2Co 5:21), para que todo o que olha para ele com fé tenha a vida eterna (Jo 3:14-15). E Jesus venceu, nos seus quarenta dias no deserto, onde Israel caiu nos quarenta anos (Mt 4:1-11).',
  aplicar:['Que "gigante" tem feito você se sentir como um gafanhoto? Escreva o que muda quando você diz: o Senhor é conosco.','Você tem tentado curar sozinho uma "mordida"? Como seria hoje simplesmente olhar para Cristo?']
 }});

/* ===================== 34. A aliança renovada e a morte de Moisés ===================== */
CAPS.push({...ERA, id:'moises-morte', num:34, title:'A aliança renovada e a morte de Moisés', ref:'Dt 6; 18; 30; 34',
 scenes:[
  {place:'Ouve, Israel', ref:'Dt 6:4-9', bg:'arraial', cue:'alianca', flags:{gente:[{...MOI, x:200}, ...POVO]},
   hot:[{n:'shema',x:200,y:250,label:'O Shemá'}], beats:[
    {nar:'Nas campinas de Moabe, do outro lado do Jordão, Moisés falou a todo o Israel tudo o que o Senhor lhe mandara.', ref:'Dt 1:1-5'},
    {who:'Moisés', t:'Ouve, Israel, o Senhor, nosso Deus, é o único Senhor. Amarás, pois, o Senhor, teu Deus, de todo o teu coração, e de toda a tua alma, e de todo o teu poder.', ref:'Dt 6:4-5'},
    {game:'lacuna', w:'coração', ops:['ouro','rebanho']},
    {who:'Moisés', t:'E estas palavras que hoje te ordeno estarão no teu coração; e as intimarás a teus filhos e delas falarás assentado em tua casa, e andando pelo caminho.', ref:'Dt 6:6-7'},
    {game:'texto', q:'Onde deviam estar as palavras de Deus, segundo Moisés?', ops:['No coração, e ensinadas aos filhos em casa e no caminho','Só no tabernáculo','Guardadas com os sacerdotes'], ref:'Dt 6:6-7', tip:'Leia a segunda fala de Moisés.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um profeta como eu', ref:'Dt 18:15-19', bg:'arraial', cue:'sonho', flags:{gente:[{...MOI, x:200}, ...POVO]},
   hot:[{n:'profeta',x:200,y:250,label:'Quem é o profeta?'}], beats:[
    {who:'Moisés', t:'O Senhor, teu Deus, te despertará um profeta do meio de ti, de teus irmãos, como eu; a ele ouvireis.', ref:'Dt 18:15'},
    {game:'lacuna', w:'profeta', ops:['rei','soldado']},
    {nar:'Moisés lembrou que, no Horebe, o povo tinha pedido não ouvir mais a voz de Deus nem ver aquele grande fogo, para não morrer.', ref:'Dt 18:16'},
    {who:'O Senhor', t:'Porei as minhas palavras na sua boca, e ele lhes falará tudo o que eu lhe ordenar.', ref:'Dt 18:18'},
    {game:'texto', q:'O que o Senhor diz que faria com o profeta prometido?', ops:['Poria as suas palavras na boca dele','Daria a ele um exército','Faria dele rei do Egito'], ref:'Dt 18:18', tip:'O profeta fala o que Deus lhe dá.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Escolhe, pois, a vida', ref:'Dt 30:1-20', bg:'arraial', cue:'abraao', flags:{gente:[{...MOI, x:200}, ...POVO]},
   hot:[{n:'coracao-novo',x:200,y:250,label:'Um coração circuncidado'}], beats:[
    {nar:'Moisés anunciou que, depois da desobediência e do exílio, o Senhor ajuntaria o povo de novo e circuncidaria o seu coração, para amar ao Senhor e viver.', ref:'Dt 30:1-6'},
    {game:'texto', q:'Segundo Deuteronômio 30:6, quem circuncidaria o coração do povo?', ops:['O Senhor, teu Deus','O próprio povo, com esforço','Os sacerdotes'], ref:'Dt 30:6', tip:'É uma promessa de Deus, não uma ordem.'},
    {who:'Moisés', t:'Esta palavra está mui perto de ti, na tua boca e no teu coração, para a fazeres.', ref:'Dt 30:14'},
    {who:'Moisés', t:'Os céus e a terra tomo hoje por testemunhas contra vós, que te tenho proposto a vida e a morte, a bênção e a maldição; escolhe, pois, a vida.', ref:'Dt 30:19'},
    {game:'lacuna', w:'vida', ops:['riqueza','guerra']},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'No monte Nebo', ref:'Dt 34:1-12', bg:'nebo', cue:'luto', flags:{gente:[{...MOI, x:200}]},
   hot:[{n:'nebo-lugar',x:120,y:250,label:'O que Moisés viu'}], beats:[
    {nar:'Moisés subiu das campinas de Moabe ao monte Nebo, ao cume de Pisga, que está defronte de Jericó; e o Senhor mostrou-lhe toda a terra.', ref:'Dt 34:1'},
    {who:'O Senhor', t:'Esta é a terra que jurei a Abraão, a Isaque e a Jacó, dizendo: À tua semente a darei; mostro-ta para a veres com os teus olhos; porém lá não passarás.', ref:'Dt 34:4'},
    {game:'texto', q:'A quem o Senhor tinha jurado dar aquela terra?', ops:['A Abraão, a Isaque e a Jacó','Aos egípcios','A Moisés e a Arão'], ref:'Dt 34:4', tip:'É a promessa do Gênesis.'},
    {nar:'Assim morreu ali Moisés, servo do Senhor, na terra de Moabe; e ninguém sabe até hoje a sua sepultura. Tinha cento e vinte anos; os seus olhos nunca se escureceram.', ref:'Dt 34:5-7'},
    {nar:'Josué, filho de Num, foi cheio do espírito de sabedoria, porquanto Moisés tinha posto sobre ele as suas mãos.', ref:'Dt 34:9'},
    {game:'lacuna', w:'Josué', ops:['Arão','Calebe']},
    {nar:'E nunca mais se levantou em Israel profeta algum como Moisés, a quem o Senhor conhecera face a face.', ref:'Dt 34:10'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'quem', ops:['Moisés','O Senhor','Josué e Calebe','O povo'], ref:'Nm – Dt', done:'Até o fim, Moisés apontou para o Senhor e para o profeta que viria.', items:[
      {t:'Ouve, Israel, o Senhor, nosso Deus, é o único Senhor.', who:'Moisés', ref:'Dt 6:4'},
      {t:'Porei as minhas palavras na sua boca.', who:'O Senhor', ref:'Dt 18:18'},
      {t:'Escolhe, pois, a vida.', who:'Moisés', ref:'Dt 30:19'},
      {t:'Mostro-ta para a veres com os teus olhos; porém lá não passarás.', who:'O Senhor', ref:'Dt 34:4'}]},
    {game:'map', map:'exodo', at:'cades', to:'nebo', route:['sinai','cades'], note:'nebo-lugar', prompt:'De que monte Moisés viu a terra prometida antes de morrer?', tip:'Fica a leste do Jordão, defronte de Jericó.', ok:'O monte Nebo, no cume de Pisga, defronte de Jericó (Dt 34:1).', wrong:'Não é ali: Moisés subiu a um monte do outro lado do Jordão, defronte de Jericó.', ref:'Dt 34:1'},
    {game:'versiculo', v:'Ouve, Israel, o Senhor, nosso Deus, é o único Senhor', ref:'Dt 6:4'}
  ]}
 ],
 notes:{
  shema:{tipo:'teo', t:'O Shemá', p:['"Ouve" em hebraico é shemá, e por isso Deuteronômio 6:4-9 é chamado o Shemá. Os judeus o recitam até hoje. Ele confessa que há um só Deus e pede um amor inteiro: coração, alma e força.','Jesus o chamou de o primeiro e grande mandamento (Mc 12:29-30). E o amor que ele pede não nasce de nós: amamos porque ele nos amou primeiro (1Jo 4:19). As palavras deviam estar no coração e ser ensinadas em casa: a fé passa de pais para filhos no dia a dia (Dt 6:7).'], src:'Dt 6:4-9; Mc 12:28-30; 1Jo 4:19.'},
  profeta:{tipo:'teo', t:'Quem é o profeta?', p:['Moisés prometeu um profeta como ele, que falaria tudo o que Deus mandasse (Dt 18:15-18). O livro termina dizendo que esse profeta ainda não tinha vindo: nunca mais se levantou em Israel profeta algum como Moisés (Dt 34:10).','O Novo Testamento aponta para Jesus. Pedro cita Deuteronômio 18 e diz que é Cristo (At 3:20-22). No monte da transfiguração, o Pai diz: este é o meu Filho amado; a ele ouvi (Mc 9:7). E Hebreus: Moisés foi fiel como servo; Cristo, como Filho sobre a sua casa (Hb 3:5-6).'], src:'Dt 18:15-19; 34:10-12; At 3:20-26; Mc 9:7; Hb 3:1-6.'},
  'coracao-novo':{tipo:'teo', t:'Um coração circuncidado', p:['Deuteronômio sabe que o povo vai falhar (Dt 30:1). Por isso promete algo que só Deus pode fazer: o Senhor, teu Deus, circuncidará o teu coração, para amares ao Senhor (Dt 30:6). É a mesma promessa da nova aliança (Jr 31:33; Ez 36:26).','Paulo cita Deuteronômio 30:12-14 e diz que essa palavra perto de nós é a palavra da fé que pregamos: se confessares com a tua boca ao Senhor Jesus e creres no teu coração, serás salvo (Rm 10:6-9).'], src:'Dt 30:1-14; Jr 31:31-34; Rm 2:29; 10:6-10.'},
  'nebo-lugar':{tipo:'hist', t:'O que Moisés viu', p:['O monte Nebo costuma ser identificado com o Jebel Siyagha, na Jordânia, a uns 800 m de altura. De lá se vê o vale do Jordão, o mar Morto, Jericó e, em dias limpos, os montes de Jerusalém.','Moisés não entrou na terra por causa de Meribá, onde não santificou o Senhor diante do povo (Nm 20:12; Dt 32:51). Mas, séculos depois, ele aparece na terra prometida, no monte da transfiguração, falando com Jesus sobre a sua morte em Jerusalém (Lc 9:30-31).'], src:'Nm 20:12; Dt 32:48-52; 34:1-6; Lc 9:28-31.'}
 },
 endTitle:'Diante da terra', endText:'Nas campinas de Moabe, Moisés lembrou a lei, chamou o povo a amar ao Senhor de todo o coração, prometeu um profeta como ele e, do monte Nebo, viu a terra jurada a Abraão.',
 events:[['Ouve, Israel','Dt 6:4'],['Um profeta como eu','Dt 18:15'],['Escolhe, pois, a vida','Dt 30:19'],['Moisés sobe ao monte Nebo','Dt 34:1'],['Morre Moisés, servo do Senhor','Dt 34:5'],['Josué cheio do espírito de sabedoria','Dt 34:9']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O primeiro de todos os mandamentos é: Ouve, Israel, o Senhor, nosso Deus, é o único Senhor.','Mc 12:29'],['Moisés disse: O Senhor, vosso Deus, levantará dentre vossos irmãos um profeta semelhante a mim.','At 3:22'],['Moisés foi fiel em toda a sua casa, como servo; mas Cristo, como Filho, sobre a sua própria casa.','Hb 3:5-6']]},
 promessa:{t:'O Senhor levantará o Profeta e circuncidará o coração do seu povo', ref:'Dt 18:15; 30:6'},
 versiculo:{v:'Ouve, Israel, o Senhor, nosso Deus, é o único Senhor', ref:'Dt 6:4'},
 conversa:['O que significa amar a Deus "de todo o coração, de toda a alma e de todo o poder"? (Dt 6:5)','Quem é o profeta como Moisés que o Senhor prometeu? (Dt 18:15; At 3:22)','O que Moisés viu do monte Nebo, e por que não entrou? (Dt 34:1-4; Nm 20:12)'],
 read:'Leiam Deuteronômio 6:4-9 e 34:1-12, e depois Hebreus 3:1-6. Perguntem: em que Jesus é maior do que Moisés?',
 estudo:{
  leitura:'Deuteronômio 6:1-25; 18:15-22; 30:1-20; 34:1-12; Atos 3:17-26; Romanos 10:5-13; Hebreus 3:1-6',
  interpretar:[
   {q:'Segundo Atos 3:22-23, quem é o profeta prometido em Deuteronômio 18:15?',
    ops:['Jesus Cristo','Josué, filho de Num','Elias, o tisbita'],
    com:'Pedro cita Deuteronômio 18 no templo e aplica a Jesus: a ele ouvireis em tudo quanto vos disser (At 3:22). Deuteronômio 34:10 já dizia que ninguém como Moisés tinha vindo; o Novo Testamento mostra que o Profeta maior veio. No monte da transfiguração, o Pai diz o mesmo: a ele ouvi (Mc 9:7).', refs:'Dt 18:15-19; 34:10; At 3:20-26; Mc 9:7'},
   {q:'Deuteronômio 30:6 promete que Deus circuncidaria o coração do povo. Por que isso é necessário, se a lei já tinha sido dada?',
    com:'A lei mostrava o caminho, mas o coração do povo era duro, como o deserto provou. Deus promete fazer por dentro o que a lei não podia fazer: dar um coração que ama. É a nova aliança (Jr 31:33; Ez 36:26-27), cumprida em Cristo, quando o Espírito escreve a lei no coração (2Co 3:3; Rm 2:29).', refs:'Dt 29:4; 30:6; Jr 31:31-34; Ez 36:26-27'},
   {q:'Moisés não entrou na terra (Dt 34:4). Onde o Novo Testamento o mostra depois na terra prometida?',
    ops:['No monte da transfiguração, falando com Jesus','Na estrada de Emaús, caminhando ao lado dos dois discípulos','No rio Jordão, ao lado de João, no batismo de Jesus'],
    com:'Em Lucas 9:30-31, Moisés e Elias aparecem em glória com Jesus e falam da sua morte, que havia de cumprir-se em Jerusalém. Moisés, que só viu a terra de longe, aparece nela conversando com Cristo sobre a cruz: tudo o que ele escreveu apontava para isso (Jo 5:46).', refs:'Dt 34:4; Lc 9:28-31; Jo 5:46'}
  ],
  comparar:{t:'Moisés e Cristo', passagens:[
    {ref:'Dt 34:10', t:'Nunca mais se levantou em Israel profeta como Moisés, a quem o Senhor conhecera face a face.'},
    {ref:'Jo 1:17-18', t:'A lei foi dada por Moisés; a graça e a verdade vieram por Jesus Cristo, que fez conhecer o Pai.'},
    {ref:'Hb 3:5-6', t:'Moisés foi fiel como servo; Cristo, como Filho sobre a sua casa.'}],
   q:'O que essas passagens mostram sobre Moisés e Jesus?',
   com:'Moisés foi o maior profeta da antiga aliança, e mesmo assim era servo e apontava para outro. Jesus não só fala de Deus: ele é o Filho que está no seio do Pai e o faz conhecer. A casa de Deus, que Moisés serviu, é a casa sobre a qual Cristo é o Filho.'},
  cristo:'Deuteronômio termina esperando. Moisés morreu à porta da terra, e nunca mais houve profeta como ele. Jesus é o Profeta prometido (At 3:22), o Filho maior do que Moisés (Hb 3:6). Ele amou o Pai de todo o coração e fez o que nós não fizemos. Também nos dá o coração novo que Deuteronômio prometia (Dt 30:6). E nos leva ao descanso, à terra que Moisés só viu de longe (Hb 4:8-10).',
  aplicar:['Deuteronômio 6:7 fala de ensinar a fé "assentado em tua casa, e andando pelo caminho". Que conversa sobre Deus você pode ter esta semana com alguém da sua casa?','Leia Romanos 10:8-9. A palavra está perto: o que você confessa com a boca e crê no coração sobre Jesus?']
 }});

/* ===================== 35. Revisão: do Egito ao Jordão ===================== */
CAPS.push({...ERA, id:'exodo-revisao', num:35, title:'Revisão: do Egito ao Jordão', ref:'Êx – Dt',
 scenes:[
  {place:'Liberto e sustentado', ref:'Êx 12 – 17', bg:'mar', cue:'abraao', flags:{aberto:true, gente:[{...MOI, x:200}]},
   hot:[{n:'redencao',x:200,y:250,label:'Primeiro a redenção'}], beats:[
    {nar:'Vocês andaram com Moisés, do Nilo até o monte Nebo. Agora vamos lembrar o caminho do povo que Deus tirou do Egito.', ref:'Êx 20:2'},
    {game:'rota', map:'exodo', at:'gosen', stops:['sucote','mar','sinai'], prompt:'Trace a saída do Egito: de Gósen até o monte Sinai.', ref:'Êx 12:37 – 19:2',
     legs:['Junto ao mar, encurralados, o Senhor abriu o caminho.','Pelo deserto, com maná e água da rocha, até o monte da lei.'], refs:['Êx 12:37','Êx 14:22','Êx 19:1-2'],
     tips:['A primeira parada depois de Ramessés.','O povo acampou junto ao mar.','O monte fica no sul da península.'],
     done:'De Gósen a Sucote, ao mar e ao Sinai: o Senhor tirou o povo do Egito e o trouxe a si (Êx 19:4).'},
    {nar:'O Senhor feriu o Egito, passou por cima das casas marcadas com o sangue do cordeiro e abriu o mar. Depois sustentou o povo no deserto com maná e água da rocha.', ref:'Êx 12:13; 14:22; 16:15; 17:6'},
    {game:'classificar', prompt:'Isto foi parte da libertação do Egito ou do sustento no deserto?', cats:['Libertação','Sustento no deserto'], ref:'Êx 12 – 17', done:'O mesmo Deus que liberta é o que sustenta, um dia de cada vez.', items:[
      {t:'O sangue do cordeiro nas portas', c:'Libertação', ref:'Êx 12:13'},
      {t:'O mar se abre e o povo passa em seco', c:'Libertação', ref:'Êx 14:22'},
      {t:'O maná cai todas as manhãs', c:'Sustento no deserto', ref:'Êx 16:14-15'},
      {t:'Água sai da rocha em Horebe', c:'Sustento no deserto', ref:'Êx 17:6'},
      {t:'As águas amargas se tornam doces', c:'Sustento no deserto', ref:'Êx 15:25'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A aliança e a casa de Deus', ref:'Êx 19 – Nm 14', bg:'tabernaculo', cue:'alianca', flags:{gloria:true, gente:[{...MOI, x:110},{...ARAO, x:160}]},
   hot:[{n:'casa-deus',x:270,y:250,label:'Deus no meio do povo'}], beats:[
    {nar:'No Sinai, Deus deu a sua lei e mandou fazer o tabernáculo, para habitar no meio do povo. Mas o povo quebrou o concerto e, depois, não creu para entrar na terra.', ref:'Êx 25:8; 32:1; Nm 14:11'},
    {game:'ordem', prompt:'Ponha a história do Êxodo ao Jordão em ordem.', ref:'Êx 3 – Dt 34', items:['Deus fala a Moisés na sarça','A Páscoa e a saída do Egito','A travessia do mar Vermelho','A lei no monte Sinai','Os espias voltam de Canaã','Moisés vê a terra do monte Nebo'], done:'Quarenta anos de caminho, e a promessa a Abraão de pé.'},
    {nar:'Mesmo assim, Deus não desistiu: deu tábuas novas, encheu o tabernáculo com a sua glória e guiou o povo quarenta anos, até as campinas de Moabe.', ref:'Êx 34:1; 40:34; Dt 8:2'},
    {game:'quem', ops:['O Senhor','Moisés','O povo','Arão'], ref:'Êx – Dt', done:'O povo falha, Arão cede, Moisés intercede, e o Senhor é fiel.', items:[
      {t:'EU SOU O QUE SOU.', who:'O Senhor', ref:'Êx 3:14'},
      {t:'O Senhor pelejará por vós, e vos calareis.', who:'Moisés', ref:'Êx 14:14'},
      {t:'Faze-nos deuses que vão adiante de nós.', who:'O povo', ref:'Êx 32:1'},
      {t:'Amanhã será festa ao Senhor.', who:'Arão', ref:'Êx 32:5'},
      {t:'Deus misericordioso e piedoso, tardio em iras.', who:'O Senhor', ref:'Êx 34:6'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Até Belém', ref:'Dt 18:15', bg:'nebo', cue:'jose', flags:{gente:[{...MOI, x:200}]},
   hot:[{n:'moises-cristo',x:200,y:250,label:'Maior que Moisés'}], beats:[
    {nar:'Moisés morreu diante da terra e prometeu um profeta como ele. Séculos depois, em Belém, nasceria o Profeta, o Sacerdote e o Cordeiro para quem tudo isso apontava.', ref:'Dt 18:15; Jo 1:29'},
    {who:'Moisés', t:'O Senhor, teu Deus, te despertará um profeta do meio de ti, de teus irmãos, como eu; a ele ouvireis.', ref:'Dt 18:15'},
    {game:'classificar', prompt:'Esta figura do Êxodo aponta para Cristo como o quê?', cats:['O Cordeiro','O pão do céu','O que foi levantado'], ref:'Êx – Nm', done:'Cordeiro, pão e serpente levantada: cada figura mostra uma parte da obra de Cristo.', items:[
      {t:'O cordeiro da Páscoa, cujo sangue livrava da morte', c:'O Cordeiro', ref:'Êx 12:13; 1Co 5:7'},
      {t:'O maná que caía todas as manhãs', c:'O pão do céu', ref:'Êx 16:15; Jo 6:35'},
      {t:'A serpente de metal sobre a haste', c:'O que foi levantado', ref:'Nm 21:9; Jo 3:14'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Te despertará um profeta do meio de ti, de teus irmãos, como eu; a ele ouvireis', ref:'Dt 18:15'}
  ]}
 ],
 notes:{
  redencao:{tipo:'teo', t:'Primeiro a redenção', p:['O Êxodo segue uma ordem que se repete em toda a Bíblia: Deus primeiro liberta (o sangue do cordeiro, o mar aberto) e depois dá a sua lei e a sua presença. Eu sou o Senhor, teu Deus, que te tirei da terra do Egito (Êx 20:2).','No deserto, o mesmo Deus sustentou o povo com maná e água da rocha. A redenção não termina na saída do Egito: Deus leva o seu povo até o fim (Fp 1:6).'], src:'Êx 12–17; 20:2; Dt 8:2-4; Fp 1:6.'},
  'casa-deus':{tipo:'teo', t:'Deus no meio do povo', p:['O alvo do Êxodo é a presença de Deus: habitarei no meio deles (Êx 25:8). Mesmo depois do bezerro de ouro, Deus renovou o concerto e encheu o tabernáculo com a sua glória (Êx 34; 40:34).','O povo falhou no Sinai e em Cades, mas Deus permaneceu fiel ao que jurou a Abraão. A casa de Deus no deserto aponta para Cristo e para a igreja, edificada para morada de Deus no Espírito (Ef 2:21-22).'], src:'Êx 25:8; 34:6-10; 40:34; Nm 14:11-20; Ef 2:19-22.'},
  'moises-cristo':{tipo:'teo', t:'Maior que Moisés', p:['Moisés foi profeta, mediador e libertador, mas tudo nele apontava para alguém maior. Cristo é o Cordeiro (1Co 5:7), o pão do céu (Jo 6:35), a rocha (1Co 10:4), o sumo sacerdote (Hb 9:12) e o que foi levantado (Jo 3:14).','A lei foi dada por Moisés; a graça e a verdade vieram por Jesus Cristo (Jo 1:17). Moisés viu a terra de longe; em Cristo, o povo de Deus entra no descanso (Hb 4:8-10).'], src:'Jo 1:17; 3:14; 6:35; 1Co 5:7; 10:4; Hb 3:1-6; 4:8-10; 9:12.'}
 },
 endTitle:'A promessa a caminho', endText:'Do Nilo ao monte Nebo: o Senhor libertou o seu povo pelo sangue, sustentou-o no deserto, deu-lhe a lei e habitou no seu meio. Moisés morreu diante da terra, apontando para o Profeta que viria.',
 events:[['A sarça ardente','Êx 3:2'],['A Páscoa','Êx 12:13'],['O mar Vermelho','Êx 14:22'],['A lei no Sinai','Êx 20:1-17'],['A glória enche o tabernáculo','Êx 40:34'],['Moisés no monte Nebo','Dt 34:1']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Cristo, nossa páscoa, foi sacrificado por nós.','1Co 5:7'],['A lei foi dada por Moisés; a graça e a verdade vieram por Jesus Cristo.','Jo 1:17'],['Estas coisas lhes sobrevieram como figuras e estão escritas para aviso nosso.','1Co 10:11']]},
 promessa:{t:'Deus liberta, sustenta e habita com o seu povo, e levanta o Profeta maior que Moisés', ref:'Êx 20:2; 25:8; Dt 18:15'},
 versiculo:{v:'Te despertará um profeta do meio de ti, de teus irmãos, como eu; a ele ouvireis', ref:'Dt 18:15'},
 conversa:['Qual parte do caminho do Êxodo mais marcou você, e por quê?','Que figuras do Êxodo apontam para Jesus? (1Co 5:7; Jo 6:35; Jo 3:14)','Por que Paulo diz que essas coisas foram escritas "para aviso nosso"? (1Co 10:11)'],
 read:'Leiam 1 Coríntios 10:1-13 e Hebreus 3:1-6. Perguntem: o que a história do deserto nos ensina hoje?',
 estudo:{
  leitura:'1 Coríntios 10:1-13; Hebreus 3:1 – 4:11; João 1:14-18',
  interpretar:[
   {q:'Segundo 1 Coríntios 10:1-4, o que todos no deserto receberam?',
    ops:['Passaram pelo mar, comeram o maná e beberam da pedra, que era Cristo','Entraram em Canaã, comeram do fruto da terra e nunca mais tiveram sede nem fome','Guardaram a lei inteira, e por isso Deus se agradou de todos eles'],
    com:'Todos passaram pelo mar, todos comeram de um mesmo manjar espiritual e beberam da pedra espiritual, que era Cristo (1Co 10:1-4). Mas a maior parte deles não agradou a Deus (1Co 10:5). Os sinais da graça precisam ser recebidos com fé.', refs:'1Co 10:1-6'},
   {q:'Por que Paulo diz que a história do deserto foi escrita "para aviso nosso" (1Co 10:11)?',
    com:'As mesmas tentações continuam: cobiçar, fazer ídolos, murmurar, tentar o Senhor (1Co 10:6-10). Mas Paulo termina com graça: Deus é fiel, e não vos deixará tentar acima do que podeis (1Co 10:13). O deserto ensina a desconfiar de si e a confiar no Deus fiel.', refs:'1Co 10:6-13'},
   {q:'Em Hebreus 3:5-6, qual é a diferença entre Moisés e Cristo?',
    ops:['Moisés foi fiel como servo; Cristo, como Filho sobre a casa','Moisés foi infiel na casa; Cristo consertou o que ele destruiu','Moisés foi filho da casa; Cristo foi chamado para ser servo'],
    com:'Moisés serviu fielmente na casa de Deus, mas Cristo é o Filho, o dono da casa. E essa casa somos nós, se tão somente conservarmos firme a confiança (Hb 3:6). O povo de Deus hoje é a casa onde ele habita.', refs:'Hb 3:1-6'}
  ],
  comparar:{t:'o caminho do povo de Deus', passagens:[
    {ref:'Êx 12:13', t:'Vendo o sangue, passarei por cima de vós.'},
    {ref:'Êx 40:34', t:'A glória do Senhor encheu o tabernáculo.'},
    {ref:'Hb 4:9-10', t:'Resta ainda um repouso para o povo de Deus.'}],
   q:'O que essas passagens mostram sobre o caminho do Êxodo?',
   com:'O caminho começa pelo sangue, segue com Deus habitando no meio do povo e termina no descanso. É o caminho do crente em Cristo: redimido pelo sangue do Cordeiro, habitado pelo Espírito e a caminho do descanso de Deus.'},
  cristo:'Toda a história, do Egito ao Jordão, aponta para Cristo. Ele é o Cordeiro da Páscoa (1Co 5:7), o caminho aberto no mar (Hb 10:20) e o pão do céu (Jo 6:35). É a rocha ferida (1Co 10:4), o tabernáculo de Deus entre nós (Jo 1:14), o sumo sacerdote (Hb 9:12) e a serpente levantada (Jo 3:14). É também o Profeta maior que Moisés (At 3:22). Nele, o povo de Deus sai da escravidão e chega ao descanso.',
  aplicar:['Escreva uma frase para cada figura (cordeiro, maná, rocha, tabernáculo, serpente) dizendo o que ela mostra de Jesus para você.','Em que parte do "deserto" você está agora? Que promessa do Êxodo você vai levar para esta semana?']
 }});
})();
