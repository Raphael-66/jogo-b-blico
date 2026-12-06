/* Era dos patriarcas — Abraão, Gênesis 14 e 15.
   Texto seguindo a ARC de perto, com citação exata só em trechos curtos e marcados. */
window.CAPS = window.CAPS || [];

/* ============ 5. Melquisedeque ============ */
CAPS.push({era:'patriarcas', eraName:'Os patriarcas', id:'melquisedeque', num:5, title:'A guerra dos reis e Melquisedeque', ref:'Gn 14',
 scenes:[
  {place:'O vale de Sidim', ref:'Gn 14:1-12', bg:'campina', cue:'dota', flags:{pastores:false, lo:false, abrao:false}, hot:[{n:'reis', x:120, y:240, label:'Os quatro reis'}, {n:'betume', x:290, y:300, label:'Poços de betume'}], beats:[
    {nar:'Nos dias de Anrafel, rei de Sinar, Arioque, rei de Elasar, Quedorlaomer, rei de Elão, e Tidal, rei de Goim, eles fizeram guerra contra os reis de Sodoma, de Gomorra, de Admá, de Zeboim e de Bela, que é Zoar.', kid:'Quatro reis do oriente fizeram guerra contra cinco reis da região de Sodoma.', ref:'Gn 14:1-2'},
    {nar:'Doze anos os reis da campina serviram a Quedorlaomer, e no décimo terceiro ano se rebelaram.', ref:'Gn 14:4'},
    {nar:'O vale de Sidim estava cheio de poços de betume. Os reis de Sodoma e de Gomorra fugiram e caíram ali, e os que restaram fugiram para o monte.', kid:'Os reis de Sodoma e de Gomorra perderam a guerra e fugiram.', ref:'Gn 14:10'},
    {nar:'Os vencedores tomaram todos os bens e mantimentos de Sodoma e de Gomorra e se foram. Levaram também Ló, filho do irmão de Abrão, que morava em Sodoma, com os seus bens.', kid:'Os inimigos levaram tudo de Sodoma, e levaram Ló preso também.', ref:'Gn 14:11-12'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'Os carvalhais de Manre', ref:'Gn 14:13-16', bg:'manre', cue:'dota', flags:{altar:true, lo:false, sarai:false}, hot:[{n:'hebreu', x:200, y:250, label:'Abrão, o hebreu'}, {n:'servos', x:300, y:300, label:'Os 318'}], beats:[
    {nar:'Um que escapou veio e contou tudo a Abrão, o hebreu, que habitava nos carvalhais de Manre, o amorreu, irmão de Escol e de Aner; estes eram aliados de Abrão.', kid:'Um homem que escapou correu e contou tudo a Abrão.', ref:'Gn 14:13'},
    {nar:'Ouvindo Abrão que seu irmão estava preso, armou os seus criados, nascidos em sua casa, trezentos e dezoito, e os perseguiu até Dã.', kid:'Abrão ouviu que Ló estava preso. Ele armou os homens da sua casa e foi atrás dos reis.', ref:'Gn 14:14'},
    {game:'texto', q:'Quantos criados, nascidos em sua casa, Abrão armou?', ops:['Trezentos e dezoito','Doze','Quatro mil','Setenta e cinco'], ref:'Gn 14:14', tip:'É um número com centenas.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'De noite, até Hobá', ref:'Gn 14:15-16', bg:'ceu', cue:'dota', hot:[], beats:[
    {nar:'De noite, Abrão dividiu-se contra eles, ele e os seus servos, e os feriu e perseguiu até Hobá, que fica à esquerda de Damasco.', kid:'De noite, Abrão e seus servos atacaram os inimigos e os venceram.', ref:'Gn 14:15'},
    {nar:'E trouxe de volta todos os bens, e também Ló, seu irmão, e os seus bens, e as mulheres e o povo.', ref:'Gn 14:16'}
  ]},
  {place:'O vale de Savé, o vale do rei', ref:'Gn 14:17-24', bg:'estrada', cue:'abraao', flags:{familia:false, melq:true}, hot:[{n:'salem', x:110, y:250, label:'Salém'}, {n:'dizimo', x:300, y:250, label:'O dízimo'}, {n:'melquisedeque', x:200, y:300, label:'Sacerdote e rei', tipo:'teo'}, {n:'nada-de-sodoma', x:290, y:200, label:'Nem um fio', tipo:'teo'}], beats:[
    {nar:'Quando Abrão voltava, o rei de Sodoma saiu ao seu encontro no vale de Savé, que é o vale do rei.', ref:'Gn 14:17'},
    {nar:'E Melquisedeque, rei de Salém, trouxe pão e vinho. Ele era sacerdote do Deus Altíssimo.', ref:'Gn 14:18'},
    {game:'objetos', prompt:'O que Melquisedeque trouxe a Abrão? Marque só o que o texto cita.', ref:'Gn 14:18', done:'Pão e vinho: é tudo o que o texto cita.', items:[{t:'Pão', ok:true},{t:'Vinho', ok:true},{t:'Ouro', ok:false},{t:'Um cordeiro', ok:false},{t:'Incenso', ok:false}]},
    {who:'Melquisedeque', t:'Bendito seja Abrão do Deus Altíssimo, o Possuidor dos céus e da terra; e bendito seja o Deus Altíssimo, que entregou os teus inimigos nas tuas mãos.', kid:'Bendito seja Abrão pelo Deus Altíssimo! E bendito seja o Deus Altíssimo, que lhe deu a vitória.', ref:'Gn 14:19-20'},
    {nar:'E Abrão deu-lhe o dízimo de tudo.', ref:'Gn 14:20'},
    {who:'O rei de Sodoma', t:'Dá-me as pessoas, e os bens toma para ti.', ref:'Gn 14:21'},
    {who:'Abrão', t:'Levantei a minha mão ao Senhor, o Deus Altíssimo, o Possuidor dos céus e da terra: não tomarei nada do que é teu, nem um fio, nem uma correia de sapato, para que não digas: Eu enriqueci a Abrão.', kid:'Prometi ao Senhor que não vou ficar com nada seu, nem um fio, para ninguém dizer que você me deixou rico.', ref:'Gn 14:22-23'},
    {nar:'Abrão pediu só o que os moços tinham comido e a parte dos homens que foram com ele: Aner, Escol e Manre.', ref:'Gn 14:24'},
    {explore:'Toque nos pontos para ler os registros e as notas de teologia.', minHot:4},
    {game:'map', map:'canaa', at:'hebrom', to:'jerusalem', route:['hebrom'], note:'salem', prompt:'Melquisedeque era rei de Salém. Que cidade, mais tarde, tem esse nome?', tip:'Fica ao norte de Hebrom, nos montes de Judá.', ok:'Salém é Jerusalém: o Salmo 76:2 chama o lugar do tabernáculo de Deus de Salém, em Sião.', wrong:'Não é ali: Salém é a cidade que depois se chama Jerusalém.', ref:'Gn 14:18'},
    {game:'quem', ref:'Gn 14:19-23', ops:['Melquisedeque','O rei de Sodoma','Abrão','Ló'], done:'Melquisedeque abençoa, o rei de Sodoma oferece bens, e Abrão recusa.', items:[
      {t:'Bendito seja Abrão do Deus Altíssimo.', who:'Melquisedeque', ref:'Gn 14:19'},
      {t:'Dá-me as pessoas, e os bens toma para ti.', who:'O rei de Sodoma', ref:'Gn 14:21'},
      {t:'Não tomarei nada do que é teu, nem um fio.', who:'Abrão', ref:'Gn 14:23'}]},
    {game:'versiculo', v:'Tu és um sacerdote eterno, segundo a ordem de Melquisedeque', ref:'Sl 110:4'}
  ]},
  {place:'', ref:'', bg:'estrada', cue:'tapete', flags:{familia:false, melq:true}, hot:[], beats:[{end:true}]}
 ],
 notes:{
  reis:{tipo:'hist', t:'Os quatro reis', p:['Sinar é a terra de Babel, na Mesopotâmia (Gn 10:10; 11:2), e Elão ficava a leste dela. São reis do mesmo oriente de onde Abrão saiu.','Quedorlaomer, rei de Elão, aparece como o chefe: os reis da campina o tinham servido doze anos (Gn 14:4-5).'], kid:'Os quatro reis vieram de longe, das terras do oriente.', src:'Gn 10:10; 11:2; 14:1-5.'},
  betume:{tipo:'hist', t:'Os poços de betume', p:['O vale de Sidim é o lugar que o texto chama de Mar Salgado (Gn 14:3), o mar Morto. O betume é piche, o mesmo material que a Escritura cita na torre de Babel (Gn 11:3) e na arca de Moisés (Êx 2:3).'], kid:'O vale tinha buracos cheios de piche, perto do mar Morto.', src:'Gn 11:3; 14:3,10; Êx 2:3.'},
  hebreu:{tipo:'hist', t:'Abrão, o hebreu', p:['Aqui aparece pela primeira vez na Bíblia a palavra hebreu (Gn 14:13). Depois ela vira o nome do povo: José é o moço hebreu (Gn 39:14), e Jonas diz: Eu sou hebreu (Jn 1:9).','Paulo ainda se apresenta como hebreu de hebreus (Fp 3:5).'], kid:'Aqui a Bíblia chama Abrão de hebreu pela primeira vez. Depois esse vira o nome do povo.', src:'Gn 14:13; 39:14; Jn 1:9; Fp 3:5.'},
  servos:{tipo:'hist', t:'Os 318 criados', p:['Os criados eram nascidos na casa de Abrão (Gn 14:14). A casa dele era grande: servos e servas vieram com ele de Harã e do Egito (Gn 12:5,16).','Em Gn 17:12-13, os nascidos em casa também recebem o sinal da aliança.'], kid:'Abrão tinha uma casa grande, com muitos servos que nasceram ali.', src:'Gn 12:5,16; 14:14; 17:12-13.'},
  salem:{tipo:'hist', t:'Salém', p:['O Salmo 76:2 diz que em Salém está o tabernáculo de Deus, e a sua morada em Sião. Por isso Salém é identificada com Jerusalém.','O vale de Savé é chamado de vale do rei, e em 2 Samuel 18:18 Absalão levanta ali uma coluna.'], kid:'Salém é o nome antigo de Jerusalém.', src:'Gn 14:17-18; Sl 76:2; 2Sm 18:18.'},
  dizimo:{tipo:'hist', t:'O dízimo de tudo', p:['Abrão deu a Melquisedeque o dízimo de tudo (Gn 14:20), muito antes da Lei de Moisés. Mais tarde Jacó promete o dízimo em Betel (Gn 28:22).','Hebreus 7:4-10 usa este dízimo para mostrar que Melquisedeque era maior que Abraão, e por isso maior que Levi, que ainda estava nos lombos de Abraão.'], kid:'Abrão deu a décima parte de tudo a Melquisedeque.', src:'Gn 14:20; 28:22; Hb 7:4-10.'},
  melquisedeque:{tipo:'teo', t:'Sacerdote segundo a ordem de Melquisedeque', p:['O Salmo 110:4 promete um sacerdote eterno, segundo a ordem de Melquisedeque. Hebreus 7 aplica esse salmo a Cristo.','Hebreus 7:2-3 explica o nome: rei de justiça, e rei de Salém, isto é, rei de paz. O texto de Gênesis não registra pai, mãe nem genealogia dele, e por isso ele é feito semelhante ao Filho de Deus, que permanece sacerdote para sempre.','A leitura de Melquisedeque como figura de Cristo não é invenção: é o próprio NT que a faz.'], kid:'Melquisedeque era rei e sacerdote. A Bíblia diz que Jesus é o rei e sacerdote para sempre (Hb 7).', src:'Gn 14:18-20; Sl 110:4; Hb 5:6,10; 7:1-28.'},
  'nada-de-sodoma':{tipo:'teo', t:'Nem um fio do rei de Sodoma', p:['Abrão recusa ficar rico pelas mãos do rei de Sodoma: quer que fique claro que quem o enriquece é o Deus Altíssimo, Possuidor dos céus e da terra (Gn 14:22-23).','Logo no capítulo seguinte, o Senhor lhe diz: Eu sou o teu escudo, o teu grandíssimo galardão (Gn 15:1). Abrão recusou o galardão de Sodoma, e Deus mesmo se dá como galardão.'], kid:'Abrão não quis nada do rei mau. Ele queria que todos soubessem: quem o abençoa é Deus.', src:'Gn 14:22-23; 15:1.'}
 },
 endTitle:'Abençoado pelo sacerdote do Deus Altíssimo',
 endText:'Abrão resgatou Ló com os 318 da sua casa, recebeu a bênção de Melquisedeque, rei de Salém e sacerdote do Deus Altíssimo, e recusou as riquezas de Sodoma. O NT vê em Melquisedeque uma figura do sacerdócio eterno de Cristo.',
 events:[['Quatro reis vencem os reis da campina','Gn 14:1-10'],['Ló é levado preso de Sodoma','Gn 14:12'],['Abrão arma 318 criados e persegue os reis','Gn 14:14'],['Abrão traz de volta Ló e os bens','Gn 14:16'],['Melquisedeque traz pão e vinho e abençoa Abrão','Gn 14:18-19'],['Abrão recusa os bens do rei de Sodoma','Gn 14:22-23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Melquisedeque, feito semelhante ao Filho de Deus, permanece sacerdote para sempre.','Hb 7:3'],['Jesus foi feito sumo sacerdote para sempre, segundo a ordem de Melquisedeque.','Hb 6:20']]},
 promessa:{t:'Um sacerdote eterno, segundo a ordem de Melquisedeque', ref:'Gn 14:18; Sl 110:4'},
 versiculo:{v:'Tu és um sacerdote eterno, segundo a ordem de Melquisedeque', ref:'Sl 110:4'},
 conversa:['Por que Abrão foi à guerra? (Gn 14:12-14)','O que Melquisedeque era, ao mesmo tempo? (Gn 14:18)','Por que Abrão não quis nada do rei de Sodoma? (Gn 14:23)'],
 read:'Leiam Gênesis 14 e Hebreus 7:1-3. Perguntem: por que Hebreus diz que Melquisedeque é semelhante ao Filho de Deus?'});

/* ============ 6. A aliança ============ */
CAPS.push({era:'patriarcas', eraName:'Os patriarcas', id:'alianca', num:6, title:'A aliança entre as metades', ref:'Gn 15',
 scenes:[
  {place:'Uma visão, de noite', ref:'Gn 15:1-6', bg:'ceu', cue:'alianca', hot:[{n:'escudo', x:120, y:300, label:'Escudo e galardão', tipo:'teo'}, {n:'eliezer', x:290, y:300, label:'Eliézer'}, {n:'justica', x:200, y:220, label:'Imputado por justiça', tipo:'teo'}], beats:[
    {nar:'Depois destas coisas, veio a palavra do Senhor a Abrão em visão, dizendo:', ref:'Gn 15:1'},
    {who:'O Senhor', t:'“Não temas, Abrão, eu sou o teu escudo, o teu grandíssimo galardão.” (ARC)', ref:'Gn 15:1'},
    {who:'Abrão', t:'Senhor Deus, que me hás de dar, se ando sem filhos, e o herdeiro da minha casa é Eliézer de Damasco? Não me deste descendência, e um nascido na minha casa será o meu herdeiro.', kid:'Senhor, eu não tenho filhos. Quem vai ficar com tudo o que é meu será o meu servo Eliézer.', ref:'Gn 15:2-3'},
    {who:'O Senhor', t:'Este não será o teu herdeiro; mas aquele que sair das tuas entranhas, esse será o teu herdeiro.', ref:'Gn 15:4'},
    {nar:'Então o levou para fora e disse:', ref:'Gn 15:5'},
    {who:'O Senhor', t:'Olha agora para os céus e conta as estrelas, se as podes contar. Assim será a tua descendência.', ref:'Gn 15:5'},
    {game:'estrelas', prompt:'Toque nas estrelas para contá-las, como o Senhor disse.', done:'Ninguém consegue contar. Assim será a descendência de Abrão.', ref:'Gn 15:5'},
    {nar:'E Abrão creu no Senhor, e isso lhe foi imputado como justiça.', ref:'Gn 15:6'},
    {game:'texto', q:'Diante da promessa, o que o texto diz que Abrão fez?', ops:['Creu no Senhor','Contou todas as estrelas','Ofereceu um sacrifício para merecer a promessa','Pediu que Eliézer fosse o herdeiro'], ref:'Gn 15:6', tip:'O versículo tem só duas partes: o que Abrão fez e o que Deus considerou.'},
    {explore:'Toque nos pontos para ler as notas.', minHot:3}
  ]},
  {place:'Os animais partidos', ref:'Gn 15:7-11', bg:'manre', cue:'alianca', flags:{altar:false, lo:false, sarai:false}, hot:[{n:'metades', x:200, y:270, label:'Entre as metades', tipo:'teo'}], beats:[
    {who:'O Senhor', t:'Eu sou o Senhor, que te tirei de Ur dos caldeus, para te dar esta terra por herança.', ref:'Gn 15:7'},
    {who:'Abrão', t:'Senhor Deus, como saberei que hei de herdá-la?', ref:'Gn 15:8'},
    {who:'O Senhor', t:'Toma-me uma bezerra de três anos, uma cabra de três anos, um carneiro de três anos, uma rola e um pombinho.', ref:'Gn 15:9'},
    {game:'objetos', prompt:'O que o Senhor mandou Abrão tomar? Marque só o que o texto cita.', ref:'Gn 15:9', done:'Uma bezerra, uma cabra e um carneiro de três anos, uma rola e um pombinho.', items:[{t:'Bezerra de três anos', ok:true},{t:'Cabra de três anos', ok:true},{t:'Carneiro de três anos', ok:true},{t:'Rola', ok:true},{t:'Pombinho', ok:true},{t:'Cordeiro de um ano', ok:false},{t:'Boi gordo', ok:false}]},
    {nar:'Abrão trouxe todos eles, partiu-os pelo meio e pôs cada metade em frente da outra; mas as aves não partiu.', ref:'Gn 15:10'},
    {nar:'As aves de rapina desciam sobre os cadáveres, e Abrão as enxotava.', ref:'Gn 15:11'},
    {explore:'Toque no ponto: por que partir os animais ao meio?', minHot:1}
  ]},
  {place:'O pôr do sol', ref:'Gn 15:12-21', bg:'ceu', cue:'alianca', hot:[{n:'quatrocentos', x:120, y:300, label:'Quatrocentos anos'}, {n:'amorreus', x:290, y:300, label:'Os amorreus'}, {n:'fronteiras', x:200, y:220, label:'Do Egito ao Eufrates'}], beats:[
    {nar:'Ao pôr do sol, um profundo sono caiu sobre Abrão; e eis que grande espanto e grande escuridão caíram sobre ele.', kid:'Quando o sol se pôs, Abrão caiu num sono profundo, e veio uma grande escuridão.', ref:'Gn 15:12'},
    {who:'O Senhor', t:'Sabe com certeza que a tua descendência será peregrina em terra que não é sua; ali será posta em servidão e afligida por quatrocentos anos. Mas também eu julgarei a nação a quem servirem, e depois sairão com grandes riquezas.', kid:'Seus descendentes serão escravos numa terra que não é deles, por 400 anos. Mas eu vou julgar aquela nação, e eles sairão com muitas riquezas.', ref:'Gn 15:13-14'},
    {who:'O Senhor', t:'Tu irás a teus pais em paz e serás sepultado em boa velhice. Na quarta geração tornarão para cá, porque a medida da injustiça dos amorreus ainda não está cheia.', kid:'Você vai morrer em paz, bem velhinho. Seus descendentes voltarão para esta terra.', ref:'Gn 15:15-16'},
    {nar:'Quando o sol se pôs e houve escuridão, eis que um forno fumegante e uma tocha de fogo passaram por entre aquelas metades.', kid:'Então um fogo passou sozinho entre as metades dos animais.', ref:'Gn 15:17'},
    {game:'texto', q:'O que passou por entre as metades dos animais?', ops:['Um forno fumegante e uma tocha de fogo','Abrão e o Senhor, lado a lado','Abrão sozinho','As aves de rapina'], ref:'Gn 15:17', tip:'Abrão estava em profundo sono (Gn 15:12).'},
    {nar:'Naquele mesmo dia o Senhor fez uma aliança com Abrão, dizendo: À tua descendência dei esta terra, desde o rio do Egito até o grande rio, o rio Eufrates.', kid:'Naquele dia, o Senhor fez uma aliança com Abrão: eu dei esta terra aos seus descendentes.', ref:'Gn 15:18'},
    {explore:'Toque nos pontos para ler os registros.', minHot:3},
    {game:'quem', ref:'Gn 15:2-16', ops:['O Senhor','Abrão','Eliézer','Sarai'], done:'Abrão pergunta e o Senhor promete. Eliézer e Sarai não falam neste capítulo.', items:[
      {t:'Que me hás de dar, se ando sem filhos?', who:'Abrão', ref:'Gn 15:2'},
      {t:'Aquele que sair das tuas entranhas, esse será o teu herdeiro.', who:'O Senhor', ref:'Gn 15:4'},
      {t:'Como saberei que hei de herdá-la?', who:'Abrão', ref:'Gn 15:8'},
      {t:'Na quarta geração tornarão para cá.', who:'O Senhor', ref:'Gn 15:16'}]},
    {game:'versiculo', v:'Sabei, pois, que os que são da fé são filhos de Abraão', ref:'Gl 3:7'}
  ]},
  {place:'', ref:'', bg:'ceu', cue:'tapete', hot:[], beats:[{end:true}]}
 ],
 notes:{
  escudo:{tipo:'teo', t:'Escudo e galardão', p:['Depois de recusar as riquezas de Sodoma (Gn 14:23), Abrão ouve: Eu sou o teu escudo, o teu grandíssimo galardão (Gn 15:1). A recompensa não é uma coisa que Deus dá; é o próprio Deus.','A mesma linguagem aparece nos Salmos: o Senhor é escudo para os que nele confiam (Sl 3:3; 84:11).'], kid:'Deus disse a Abrão: eu sou o seu escudo e o seu maior presente.', src:'Gn 14:23; 15:1; Sl 3:3; 84:11.'},
  eliezer:{tipo:'hist', t:'Eliézer de Damasco', p:['Abrão ainda não tinha filhos, e o herdeiro da sua casa seria Eliézer de Damasco, um nascido em sua casa (Gn 15:2-3). O Senhor diz que não: o herdeiro sairá do próprio Abrão (Gn 15:4).'], kid:'Abrão não tinha filhos, e quem ia herdar tudo era um servo, Eliézer.', src:'Gn 15:2-4.'},
  justica:{tipo:'teo', t:'Imputado como justiça', p:['Gênesis 15:6 é um dos versículos mais citados do AT no NT. Paulo o usa para mostrar que Abraão foi justificado pela fé, e não pelas obras (Rm 4:1-5), e antes da circuncisão, que só vem em Gn 17 (Rm 4:9-12).','Por isso os que creem, judeus ou gentios, são filhos de Abraão e abençoados com ele (Gl 3:6-9). Tiago cita o mesmo versículo para mostrar que essa fé se viu em obras, em Gn 22 (Tg 2:21-23).'], kid:'Abrão creu em Deus, e Deus o considerou justo. É assim também conosco: pela fé em Jesus (Rm 4:23-24).', src:'Gn 15:6; Rm 4:1-12,20-25; Gl 3:6-9; Tg 2:21-23.'},
  metades:{tipo:'teo', t:'Por entre as metades', p:['Jeremias 34:18-19 explica este costume: quem fazia aliança passava entre as metades de um animal partido, como quem diz que lhe aconteça o mesmo se quebrar a palavra.','Em Gênesis 15, Abrão está em profundo sono, e só o fogo que representa a presença de Deus passa entre as metades (Gn 15:12,17). Deus se compromete sozinho com a promessa.','Hebreus 6:13-18 diz que Deus, não tendo outro maior por quem jurar, jurou por si mesmo a Abraão.'], kid:'Só Deus passou entre os animais. Ele mesmo garantiu a promessa.', src:'Gn 15:12,17; Jr 34:18-19; Hb 6:13-18.'},
  quatrocentos:{tipo:'hist', t:'Quatrocentos anos', p:['O Senhor anuncia a servidão no Egito antes de ela acontecer (Gn 15:13). Êxodo 12:40-41 registra 430 anos de permanência dos filhos de Israel, e Estêvão repete os 400 anos (At 7:6).','A saída com grandes riquezas se cumpre em Êxodo 12:35-36.'], kid:'Deus avisou que os filhos de Abrão seriam escravos no Egito, e que depois sairiam de lá.', src:'Gn 15:13-14; Êx 12:35-41; At 7:6-7.'},
  amorreus:{tipo:'hist', t:'A medida dos amorreus', p:['Deus espera: a terra não seria dada antes de a injustiça dos amorreus estar cheia (Gn 15:16). Quando Israel entra, o texto diz que é por causa da maldade daquelas nações, e não pela justiça de Israel (Dt 9:4-5).'], kid:'Deus esperou com paciência antes de dar a terra a Israel.', src:'Gn 15:16; Lv 18:24-25; Dt 9:4-5.'},
  fronteiras:{tipo:'hist', t:'Do rio do Egito ao Eufrates', p:['A terra prometida vai do rio do Egito ao grande rio Eufrates (Gn 15:18). No tempo de Salomão, o texto diz que ele dominava desde o rio até a terra dos filisteus e o termo do Egito (1Rs 4:21).','O texto lista dez povos que habitavam a terra (Gn 15:19-21).'], kid:'Deus prometeu uma terra grande, do rio do Egito até o rio Eufrates.', src:'Gn 15:18-21; 1Rs 4:21.'}
 },
 endTitle:'Deus jura por si mesmo',
 endText:'Abrão não tinha filhos e não podia contar as estrelas. Ele creu, e isso lhe foi imputado como justiça. Depois, só o fogo de Deus passou entre as metades: a aliança depende de Deus sozinho.',
 events:[['O Senhor diz: Eu sou o teu escudo','Gn 15:1'],['Abrão diz que Eliézer seria o herdeiro','Gn 15:2-3'],['O Senhor manda contar as estrelas','Gn 15:5'],['Abrão creu, e lhe foi imputado como justiça','Gn 15:6'],['Abrão parte os animais ao meio','Gn 15:9-10'],['Um forno e uma tocha de fogo passam entre as metades','Gn 15:17']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Abraão creu em Deus, e isso lhe foi imputado como justiça.','Rm 4:3'],['Os que são da fé são filhos de Abraão.','Gl 3:7'],['Deus, não tendo outro maior, jurou por si mesmo.','Hb 6:13']]},
 promessa:{t:'Assim será a tua descendência: como as estrelas do céu', ref:'Gn 15:5'},
 versiculo:{v:'Sabei, pois, que os que são da fé são filhos de Abraão', ref:'Gl 3:7'},
 conversa:['O que Abrão tinha medo de que acontecesse com a herança? (Gn 15:2-3)','O que Abrão fez para ser considerado justo? (Gn 15:6)','Por que só o fogo de Deus passou entre as metades? (Gn 15:12,17)'],
 read:'Leiam Gênesis 15 e Romanos 4:18-25. Perguntem: como alguém se torna justo diante de Deus?'});
