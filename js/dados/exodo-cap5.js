/* Êxodo capítulo por capítulo, lote 5: Êx 16 – 19. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, ARAO = {id:'arao', nm:'Arão', r:'laC'}, JOSUE = {id:'josue', nm:'Josué', r:'laD'}, JETRO = {id:'jetro', nm:'Jetro', k:'old', r:'laB'};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Êx 16 ===================== */
CAPS.push({...ERA, id:'ex-21', title:'Êxodo 16: maná e codornizes, o pão do céu', ref:'Êx 16',
 scenes:[
  {place:'As panelas de carne', ref:'Êx 16:1-12', bg:'arraial', cue:'luto', flags:{gente:[{...MOI, x:120},{...ARAO, x:180},...HEB.map((h,i) => ({...h, x:250 + i*55}))]},
   hot:[{n:'murmuracao',x:300,y:230,label:'Contra o Senhor'}], beats:[
    {nar:'No deserto de Sim, toda a congregação dos filhos de Israel murmurou contra Moisés e contra Arão.', ref:'Êx 16:1-2'},
    {who:'Os filhos de Israel', t:'Quem dera que nós morrêssemos por mão do Senhor na terra do Egito, quando estávamos sentados junto às panelas de carne, quando comíamos pão até fartar!', ref:'Êx 16:3'},
    {game:'lacuna', w:'panelas', ops:['tendas','fontes']},
    {who:'O Senhor', t:'Eis que vos farei chover pão dos céus, e o povo sairá e colherá diariamente a porção para cada dia, para que eu o prove se anda em minha lei ou não.', ref:'Êx 16:4'},
    {who:'Moisés', t:'As vossas murmurações não são contra nós, mas sim contra o Senhor.', ref:'Êx 16:8'},
    {game:'texto', q:'Contra quem, segundo Moisés, o povo murmurava de verdade?', ops:['Contra o Senhor','Contra Arão','Contra os egípcios'], ref:'Êx 16:8', tip:'Moisés e Arão eram só mensageiros.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Que é isto?', ref:'Êx 16:13-21', bg:'arraial', cue:'alianca', flags:{manha:true, mana:true, codornizes:true, gente:[{...MOI, x:120},...HEB.map((h,i) => ({...h, x:200 + i*60}))]},
   hot:[{n:'mana',x:200,y:300,label:'Como semente de coentro'},{n:'cada-dia',x:320,y:240,label:'A porção de cada dia'}], beats:[
    {set:{codornizes:true}, nar:'À tarde subiram codornizes e cobriram o arraial; e, pela manhã, jazia o orvalho ao redor do arraial.', ref:'Êx 16:13'},
    {set:{manha:true, mana:true}, nar:'Quando o orvalho se levantou, eis que sobre a face do deserto estava uma coisa miúda, redonda, miúda como a geada sobre a terra.', ref:'Êx 16:14'},
    {nar:'Vendo-a os filhos de Israel, disseram uns aos outros: Que é isto? Porque não sabiam o que era. Disse-lhes Moisés: Este é o pão que o Senhor vos deu para comer.', ref:'Êx 16:15'},
    {game:'lacuna', w:'pão', ops:['ouro','mel']},
    {nar:'O que colhera muito não tinha demais, e o que colhera pouco não tinha de menos. Moisés disse: Ninguém deixe dele para amanhã. Mas alguns deixaram, e criou bichos, e cheirava mal.', ref:'Êx 16:18-20'},
    {game:'texto', q:'O que aconteceu com o maná guardado para o dia seguinte?', ops:['Criou bichos e cheirou mal','Virou pedra','Ficou mais doce'], ref:'Êx 16:20', tip:'Deus queria dependência diária.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'O santo sábado', ref:'Êx 16:22-36', bg:'arraial', cue:'abraao', flags:{gente:[{...MOI, x:130},{...ARAO, x:200},...HEB.map((h,i) => ({...h, x:260 + i*55}))]},
   hot:[{n:'sabado',x:200,y:240,label:'Pão para dois dias'},{n:'gomer',x:320,y:290,label:'Um gômer diante do Senhor'}], beats:[
    {nar:'No sexto dia colheram pão em dobro. E Moisés disse: Amanhã é repouso, o santo sábado do Senhor.', ref:'Êx 16:22-23'},
    {game:'lacuna', w:'sábado', ops:['mercado','jejum']},
    {nar:'Alguns saíram no sétimo dia para colher, mas não o acharam. Vede, porquanto o Senhor vos deu o sábado, ele no sexto dia vos dá pão para dois dias.', ref:'Êx 16:27-29'},
    {nar:'A casa de Israel chamou-o maná; era como semente de coentro branco, e o seu sabor como bolos de mel. Um gômer dele foi guardado diante do Senhor, e comeram os filhos de Israel maná quarenta anos.', ref:'Êx 16:31-35'},
    {game:'classificar', prompt:'Quando se colhia o maná?', cats:['Colher','Não colher'], ref:'Êx 16:16-30', done:'Seis dias de colheita, com porção dobrada no sexto; no sétimo, descanso. Deus ensinou o sábado antes do Sinai.', items:[
      {t:'Cada manhã, um gômer por pessoa', c:'Colher', ref:'Êx 16:16,21'},
      {t:'No sexto dia, porção dobrada', c:'Colher', ref:'Êx 16:22'},
      {t:'No sétimo dia, o sábado', c:'Não colher', ref:'Êx 16:26'},
      {t:'Para guardar até amanhã num dia comum', c:'Não colher', ref:'Êx 16:19'}]},
    {game:'quem', ops:['O Senhor','Moisés','Os filhos de Israel'], ref:'Êx 16', done:'O povo queixou-se, Deus prometeu pão do céu, e Moisés explicou: é o pão que o Senhor vos deu.', items:[
      {t:'Quando comíamos pão até fartar!', who:'Os filhos de Israel', ref:'Êx 16:3'},
      {t:'Eis que vos farei chover pão dos céus.', who:'O Senhor', ref:'Êx 16:4'},
      {t:'Este é o pão que o Senhor vos deu para comer.', who:'Moisés', ref:'Êx 16:15'}]},
    {explore:'Toque nos pontos para ler os registros.', minHot:2},
    {game:'versiculo', v:'Este é o pão que o Senhor vos deu para comer', ref:'Êx 16:15'}
  ]}
 ],
 notes:{
  murmuracao:{tipo:'teo', t:'Contra o Senhor', p:['Um mês depois da saída, a comida do Egito acabou, e o povo lembrou das panelas de carne, esquecendo os chicotes (Êx 16:1-3). A memória da escravidão ficou bonita na saudade.','Moisés mostrou o que estava por trás: as vossas murmurações não são contra nós, mas sim contra o Senhor (Êx 16:8). Paulo usa o deserto como aviso: não murmureis, como também alguns deles murmuraram (1Co 10:10).'], src:'Êx 16:1-12; Nm 11:4-6; Sl 78:18-25; 1Co 10:10; Fp 2:14.'},
  mana:{tipo:'hist', t:'Como semente de coentro', p:['Ninguém sabia o que era. O nome maná vem da pergunta "man hu?", que é isto? (Êx 16:15). Era miúdo e branco, como semente de coentro, com gosto de bolos de mel (Êx 16:31), e derretia ao sol (Êx 16:21).','Já se tentou explicar o maná como resina de arbusto do deserto, mas ele caía todos os dias menos no sábado, em porção dobrada na sexta, alimentou um povo inteiro e parou quando entraram em Canaã (Js 5:12). O Salmo o chama de trigo do céu e pão dos anjos (Sl 78:24-25).'], src:'Êx 16:14-15,21,31,35; Nm 11:7-9; Js 5:12; Sl 78:24-25.'},
  'cada-dia':{tipo:'teo', t:'A porção de cada dia', p:['Cada um colhia o seu gômer, e não sobrava nem faltava (Êx 16:18). Paulo usa esse versículo para falar de generosidade entre irmãos (2Co 8:15). O maná guardado para amanhã apodrecia: era um teste de confiança diária (Êx 16:4).','Matthew Henry escreve que a bondade de Deus deixa espaço para o dever do homem: mesmo quando choveu maná, era preciso colher antes de comer. E que deviam dormir em paz, sem pão na tenda, confiando que Deus traria com o novo dia o pão de cada dia. Jesus ensinou: o pão nosso de cada dia dá-nos hoje (Mt 6:11).'], src:'Êx 16:4,16-21; Dt 8:3; Mt 6:11,34; 2Co 8:13-15; Matthew Henry, Comentário sobre Êxodo 16.'},
  sabado:{tipo:'teo', t:'Pão para dois dias', p:['O sábado aparece aqui antes dos Dez Mandamentos (Êx 16:23). Henry observa que ele era conhecido desde o princípio (Gn 2:3). Deus mesmo deu pão em dobro na sexta para que o povo pudesse descansar.','O descanso era um presente, não um peso: o Senhor vos deu o sábado (Êx 16:29). Alguns saíram para colher e não acharam nada (Êx 16:27). O mesmo Deus que manda descansar é quem provê.'], src:'Gn 2:2-3; Êx 16:22-30; 20:8-11; Mc 2:27; Matthew Henry, Comentário sobre Êxodo 16.'},
  gomer:{tipo:'hist', t:'Um gômer diante do Senhor', p:['Um gômer era a décima parte de um efa (Êx 16:36), pouco mais de dois litros: a porção diária de uma pessoa. Arão guardou um vaso com um gômer de maná diante do Testemunho, para as gerações futuras (Êx 16:33-34).','Hebreus diz que dentro da arca havia o vaso de ouro com o maná (Hb 9:4). Israel comeu maná quarenta anos, até a borda de Canaã (Êx 16:35).'], src:'Êx 16:32-36; Js 5:12; Hb 9:4.'}
 },
 endTitle:'O pão do céu', endText:'No deserto de Sim, o povo murmurou lembrando as panelas de carne do Egito. Deus mandou codornizes à tarde e, pela manhã, o maná: que é isto? É o pão que o Senhor vos deu. Cada um colhia a porção do dia; o que sobrava apodrecia. No sexto dia, porção dobrada; no sétimo, o santo sábado. Israel comeu maná quarenta anos.',
 events:[['As panelas de carne','Êx 16:3'],['Pão dos céus','Êx 16:4'],['Codornizes à tarde','Êx 16:13'],['Que é isto?','Êx 16:15'],['Amanhã é o santo sábado','Êx 16:23'],['Quarenta anos de maná','Êx 16:35']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu sou o pão da vida; aquele que vem a mim não terá fome.','Jo 6:35'],['Não foi Moisés que vos deu o pão do céu; mas meu Pai vos dá o verdadeiro pão do céu.','Jo 6:32'],['O pão nosso de cada dia dá-nos hoje.','Mt 6:11']]},
 promessa:{t:'Deus dá o pão de cada dia', ref:'Êx 16:4; Mt 6:11'},
 versiculo:{v:'Este é o pão que o Senhor vos deu para comer', ref:'Êx 16:15'},
 conversa:['Do que o povo sentia saudade no Egito? (Êx 16:3)','O que acontecia com o maná guardado para o dia seguinte? (Êx 16:19-20)','Por que no sexto dia havia pão em dobro? (Êx 16:22-29)'],
 read:'Leiam Êxodo 16 e João 6:31-35. Perguntem: de que forma Jesus é o pão do céu?',
 estudo:{
  leitura:'Êxodo 16; Deuteronômio 8:2-3; Salmo 78:17-25; João 6:30-51; 2 Coríntios 8:13-15',
  interpretar:[
   {q:'Por que Deus mandou colher o maná só para um dia de cada vez?',
    ops:['Para ensinar o povo a depender dele todos os dias','Para que o povo andasse mais leve pelo deserto','Para que Moisés pudesse contar quantos eram'],
    com:'Para que eu o prove se anda em minha lei ou não (Êx 16:4). O maná de amanhã apodrecia, menos no sábado. Deuteronômio explica: para te dar a entender que o homem não viverá só de pão, mas de tudo o que sai da boca do Senhor (Dt 8:3).', refs:'Êx 16:4,19-20; Dt 8:2-3; Mt 6:11,34'},
   {q:'O que o sábado do maná mostra sobre o descanso?',
    com:'Que o descanso é presente de Deus: ele mesmo deu pão em dobro na sexta para que o povo descansasse (Êx 16:29). Descansar é confiar que Deus provê, mesmo quando não estamos trabalhando.', refs:'Gn 2:2-3; Êx 16:22-30; Mc 2:27'},
   {q:'Como Jesus usou a história do maná?',
    ops:['Disse que ele é o verdadeiro pão do céu, que dá vida eterna','Disse que o maná era melhor do que o pão que ele mesmo dava','Disse que os pais comeram o maná e por isso vivem para sempre'],
    com:'Vossos pais comeram o maná no deserto e morreram. Eu sou o pão vivo que desceu do céu; se alguém comer deste pão, viverá para sempre (Jo 6:49-51). O maná sustentava o corpo por um dia; Cristo dá vida eterna.', refs:'Jo 6:30-51'}
  ],
  comparar:{t:'o pão do céu', passagens:[
    {ref:'Êx 16:4', t:'Eis que vos farei chover pão dos céus.'},
    {ref:'Dt 8:3', t:'O homem não viverá só de pão, mas de tudo o que sai da boca do Senhor.'},
    {ref:'Jo 6:35', t:'Eu sou o pão da vida; aquele que vem a mim não terá fome.'}],
   q:'O que essas passagens mostram?',
   com:'O maná ensinou Israel a depender de Deus todos os dias. Jesus é o verdadeiro pão do céu: quem vem a ele recebe vida que o maná não podia dar.'},
  cristo:'Deus fez chover pão do céu sobre um povo que murmurava. Jesus disse: meu Pai vos dá o verdadeiro pão do céu... eu sou o pão da vida (Jo 6:32-35). O maná sustentava por um dia e quem o comia morria; quem come do pão vivo viverá para sempre (Jo 6:51). E Jesus nos ensinou a pedir cada dia: o pão nosso de cada dia dá-nos hoje.',
  aplicar:['Você tem tentado "guardar maná para amanhã" por ansiedade? Entregue a Deus as preocupações de amanhã (Mt 6:34).','Como você pode buscar o "pão da vida" todos os dias, lendo a Palavra de Deus?']
 }});

/* ===================== Êx 17:1-7 ===================== */
CAPS.push({...ERA, id:'ex-22', title:'Êxodo 17: a rocha ferida em Refidim', ref:'Êx 17:1-7',
 scenes:[
  {place:'Dai-nos água', ref:'Êx 17:1-4', bg:'arraial', cue:'luto', flags:{gente:[{...MOI, x:120},...HEB.map((h,i) => ({...h, x:200 + i*60}))]},
   hot:[{n:'contenda',x:300,y:240,label:'Por que tentais ao Senhor?'}], beats:[
    {nar:'Toda a congregação partiu do deserto de Sim e acampou em Refidim; e não havia ali água para o povo beber.', ref:'Êx 17:1'},
    {who:'Os filhos de Israel', t:'Dai-nos água para beber.', ref:'Êx 17:2'},
    {who:'Moisés', t:'Por que contendeis comigo? Por que tentais ao Senhor?', ref:'Êx 17:2'},
    {game:'lacuna', w:'tentais', ops:['amais','ouvis']},
    {who:'Moisés', t:'Que farei a este povo? Daqui a pouco me apedrejarão.', ref:'Êx 17:4'},
    {game:'texto', q:'O que Moisés fez quando o povo se revoltou?', ops:['Clamou ao Senhor','Fugiu para o Egito','Brigou com o povo'], ref:'Êx 17:4', tip:'Como em Mara.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Eu estarei ali diante de ti', ref:'Êx 17:5-6', bg:'arraial', cue:'alianca', flags:{rocha:true, gente:[{...MOI, x:200}]},
   hot:[{n:'rocha',x:300,y:250,label:'A rocha era Cristo'}], beats:[
    {who:'O Senhor', t:'Eis que eu estarei ali diante de ti sobre a rocha, em Horebe, e tu ferirás a rocha, e dela sairão águas, e o povo beberá.', ref:'Êx 17:6'},
    {game:'lacuna', w:'rocha', ops:['árvore','tenda']},
    {set:{agua:true}, nar:'E Moisés assim o fez, diante dos olhos dos anciãos de Israel.', ref:'Êx 17:6'},
    {game:'texto', q:'Onde Deus disse que estaria quando Moisés ferisse a rocha?', ops:['Ali, diante dele, sobre a rocha','No Egito','No céu, longe do povo'], ref:'Êx 17:6', tip:'Deus estaria no lugar do golpe.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Massá e Meribá', ref:'Êx 17:7', bg:'arraial', cue:'sonho', flags:{rocha:true, agua:true, gente:[...HEB,{...MOI, x:290}]},
   hot:[{n:'massa',x:150,y:240,label:'Está o Senhor no meio de nós?'}], beats:[
    {nar:'E chamou o nome daquele lugar Massá e Meribá, por causa da contenda dos filhos de Israel, e porque tentaram ao Senhor, dizendo: Está o Senhor no meio de nós, ou não?', ref:'Êx 17:7'},
    {game:'lacuna', w:'Meribá', ops:['Betel','Elim']},
    {game:'map', map:'exodo', at:'elim', to:'refidim', route:['gosen','sucote','mar','mara','elim'], note:'massa', prompt:'Depois de Elim e do deserto de Sim, onde o povo acampou sem água?', tip:'Fica a sudeste, já perto do Sinai.', ok:'Em Refidim não havia água, e Moisés feriu a rocha.', wrong:'Ainda não: o lugar fica mais perto do Sinai.', ref:'Êx 17:1'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Acampam em Refidim sem água','O povo contende com Moisés','Moisés clama ao Senhor','Moisés fere a rocha','O lugar se chama Massá e Meribá'], ref:'Êx 17:1-7', done:'O povo duvidou, Moisés orou, Deus deu água da rocha.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Tu ferirás a rocha, e dela sairão águas, e o povo beberá', ref:'Êx 17:6'}
  ]}
 ],
 notes:{
  contenda:{tipo:'teo', t:'Por que tentais ao Senhor?', p:['De novo sem água, o povo não pediu: exigiu e contendeu (Êx 17:2-3). Moisés chamou isso de "tentar ao Senhor": pôr Deus à prova, como se ele devesse provar que estava com eles.','Moisés, com medo de ser apedrejado, fez o que tinha aprendido em Mara: clamou ao Senhor (Êx 17:4). Jesus, tentado no deserto, respondeu com Deuteronômio: não tentarás o Senhor, teu Deus (Dt 6:16; Mt 4:7).'], src:'Êx 17:1-4; Dt 6:16; Sl 95:8-9; Mt 4:7; Hb 3:7-11.'},
  rocha:{tipo:'teo', t:'A rocha era Cristo', p:['Deus disse: eu estarei ali diante de ti sobre a rocha, e tu ferirás a rocha (Êx 17:6). A vara que feriu o Nilo agora feriu a rocha, e no lugar do golpe estava a presença de Deus. Dali saiu água para todo o povo.','Paulo diz: bebiam da pedra espiritual que os seguia; e a pedra era Cristo (1Co 10:4). Matthew Henry escreve: enquanto a maldição de Deus poderia ter caído justamente sobre nós, eis que o Filho de Deus é ferido por nós. As águas do Espírito fluem de Cristo, a rocha ferida (Jo 7:37-39).'], src:'Êx 17:5-6; Nm 20:7-11; Sl 78:15-16; Is 53:4-5; Jo 7:37-39; 19:34; 1Co 10:4; Matthew Henry, Comentário sobre Êxodo 17.'},
  massa:{tipo:'hist', t:'Está o Senhor no meio de nós?', p:['Massá quer dizer "prova" e Meribá, "contenda" (Êx 17:7). O nome do lugar ficou como lembrança da dúvida do povo: está o Senhor no meio de nós, ou não? A pergunta era absurda: a nuvem estava sobre eles e o maná caía todo dia.','O Salmo 95 lembra este lugar como aviso: não endureçais os vossos corações, como em Meribá, como no dia de Massá no deserto (Sl 95:8). Hebreus repete o aviso aos cristãos (Hb 3:7-15).'], src:'Êx 17:7; Dt 6:16; 33:8; Sl 95:7-11; Hb 3:7-15.'}
 },
 endTitle:'A água da rocha', endText:'Em Refidim não havia água, e o povo contendeu com Moisés e tentou ao Senhor. Moisés clamou. Deus disse: eu estarei ali diante de ti sobre a rocha; tu ferirás a rocha, e dela sairão águas. Moisés feriu a rocha, e o povo bebeu. O lugar se chamou Massá e Meribá: está o Senhor no meio de nós, ou não?',
 events:[['Refidim sem água','Êx 17:1'],['Dai-nos água','Êx 17:2'],['Por que tentais ao Senhor?','Êx 17:2'],['Moisés clama','Êx 17:4'],['A rocha ferida','Êx 17:6'],['Massá e Meribá','Êx 17:7']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Bebiam da pedra espiritual que os seguia; e a pedra era Cristo.','1Co 10:4'],['Se alguém tem sede, venha a mim e beba.','Jo 7:37'],['Um dos soldados lhe furou o lado com uma lança, e logo saiu sangue e água.','Jo 19:34']]},
 promessa:{t:'Deus está no meio do seu povo e dá água viva', ref:'Êx 17:6-7; Jo 7:37-38'},
 versiculo:{v:'Tu ferirás a rocha, e dela sairão águas, e o povo beberá', ref:'Êx 17:6'},
 conversa:['O que faltava em Refidim? (Êx 17:1)','Onde Deus disse que estaria quando Moisés ferisse a rocha? (Êx 17:6)','O que querem dizer Massá e Meribá? (Êx 17:7)'],
 read:'Leiam Êxodo 17:1-7 e 1 Coríntios 10:1-4. Perguntem: como a rocha ferida aponta para Jesus?',
 estudo:{
  leitura:'Êxodo 17:1-7; Salmo 95; Isaías 53:4-5; João 7:37-39; 1 Coríntios 10:1-4',
  interpretar:[
   {q:'O que significa "tentar ao Senhor" (Êx 17:2,7)?',
    ops:['Exigir que Deus prove que está presente, duvidando dele','Pedir a Deus água e pão com fé e humildade','Fazer a Deus perguntas sobre o futuro do povo'],
    com:'Tentaram ao Senhor, dizendo: Está o Senhor no meio de nós, ou não? (Êx 17:7). Pedir com fé é bom; exigir provas depois de tantas provas é desconfiança. Jesus recusou tentar a Deus (Mt 4:7).', refs:'Êx 17:2,7; Dt 6:16; Mt 4:7'},
   {q:'Por que Deus estava "diante" de Moisés sobre a rocha que seria ferida?',
    com:'Para mostrar que a água viria da sua própria presença. O golpe que deveria cair sobre o povo rebelde caiu sobre a rocha onde Deus estava. Paulo diz: a pedra era Cristo (1Co 10:4). Ele foi ferido em nosso lugar, e dele vem a vida.', refs:'Êx 17:6; Is 53:5; 1Co 10:4'},
   {q:'Como Jesus se apresenta como a água que sai da rocha?',
    ops:['Disse: se alguém tem sede, venha a mim e beba','Disse: tirai água da rocha, como fez Moisés','Disse: quem tiver sede jejue até o fim do dia'],
    com:'No último dia da festa, Jesus clamou: se alguém tem sede, venha a mim e beba; rios de água viva correrão do seu ventre (Jo 7:37-38). E na cruz, ferido, do seu lado saiu sangue e água (Jo 19:34).', refs:'Jo 4:14; 7:37-39; 19:34'}
  ],
  comparar:{t:'a rocha', passagens:[
    {ref:'Êx 17:6', t:'Tu ferirás a rocha, e dela sairão águas.'},
    {ref:'Is 53:5', t:'Ele foi ferido pelas nossas transgressões.'},
    {ref:'1Co 10:4', t:'A pedra era Cristo.'}],
   q:'O que essas passagens mostram?',
   com:'A rocha ferida deu água ao povo sedento. Cristo foi ferido por nós, e da sua morte flui a vida do Espírito.'},
  cristo:'Em Refidim, o povo merecia o castigo, mas a vara caiu sobre a rocha onde Deus estava, e dela saiu água para todos. A pedra era Cristo (1Co 10:4). Ele foi ferido pelas nossas transgressões (Is 53:5), e da sua cruz flui a água viva. Hoje ele ainda chama: se alguém tem sede, venha a mim e beba (Jo 7:37).',
  aplicar:['Há uma dúvida em você: "está o Senhor no meio de nós?" Lembre-se das provas que ele já deu.','De que "água" você tem sede hoje? Leve essa sede a Cristo.']
 }});

/* ===================== Êx 17:8-16 ===================== */
CAPS.push({...ERA, id:'ex-23', title:'Êxodo 17: Amaleque e as mãos de Moisés', ref:'Êx 17:8-16',
 scenes:[
  {place:'Escolhe-nos homens', ref:'Êx 17:8-10', bg:'arraial', cue:'luto', flags:{colina:true, gente:[{...MOI, x:120},{...JOSUE, x:220}]},
   hot:[{n:'amaleque',x:300,y:240,label:'Amaleque atacou os fracos'}], beats:[
    {nar:'Então, veio Amaleque e pelejou contra Israel em Refidim.', ref:'Êx 17:8'},
    {who:'Moisés', t:'Escolhe-nos homens, e sai, peleja contra Amaleque; amanhã eu estarei sobre o cume do outeiro, e a vara de Deus estará na minha mão.', ref:'Êx 17:9'},
    {game:'lacuna', w:'outeiro', ops:['vale','rio']},
    {nar:'E fez Josué como Moisés lhe dissera, pelejando contra Amaleque; mas Moisés, Arão e Hur subiram ao cume do outeiro.', ref:'Êx 17:10'},
    {game:'texto', q:'Quem comandou os homens na batalha?', ops:['Josué','Arão','Hur'], ref:'Êx 17:9-10', tip:'É a primeira vez que ele aparece na Bíblia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'As mãos pesadas', ref:'Êx 17:11-13', bg:'arraial', cue:'alianca', flags:{colina:true, gente:[{...ARAO, x:150},{...MOI, x:200},{id:'hur',nm:'Hur',r:'laB',x:250}]},
   hot:[{n:'maos',x:200,y:220,label:'Arão e Hur sustentaram as mãos'}], beats:[
    {nar:'E acontecia que, quando Moisés levantava a sua mão, Israel prevalecia; mas, quando ele abaixava a sua mão, Amaleque prevalecia.', ref:'Êx 17:11'},
    {nar:'Porém as mãos de Moisés eram pesadas; por isso, tomaram uma pedra e a puseram debaixo dele, para assentar-se sobre ela; e Arão e Hur sustentaram as suas mãos, um de um lado e o outro do outro.', ref:'Êx 17:12'},
    {game:'lacuna', w:'pesadas', ops:['vazias','sujas']},
    {nar:'Assim ficaram as suas mãos firmes até que o sol se pôs. E assim Josué desfez a Amaleque e a seu povo, ao fio da espada.', ref:'Êx 17:12-13'},
    {game:'classificar', prompt:'Quem fazia o quê na batalha?', cats:['No vale','No outeiro'], ref:'Êx 17:9-13', done:'A vitória veio da espada de Josué e das mãos levantadas de Moisés. Uns lutavam, outros oravam, outros sustentavam.', items:[
      {t:'Josué pelejava', c:'No vale', ref:'Êx 17:10'},
      {t:'Os homens escolhidos', c:'No vale', ref:'Êx 17:9'},
      {t:'Moisés levantava a mão', c:'No outeiro', ref:'Êx 17:11'},
      {t:'Arão e Hur sustentavam as mãos', c:'No outeiro', ref:'Êx 17:12'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor é minha bandeira', ref:'Êx 17:14-16', bg:'arraial', cue:'abraao', flags:{colina:true, gente:[{...MOI, x:160},{...JOSUE, x:240}]},
   hot:[{n:'bandeira',x:300,y:240,label:'Jeová-Nissi'}], beats:[
    {who:'O Senhor', t:'Escreve isto para memória num livro e relata-o aos ouvidos de Josué.', ref:'Êx 17:14'},
    {nar:'E Moisés edificou um altar e chamou o seu nome: O Senhor é minha bandeira.', ref:'Êx 17:15'},
    {game:'lacuna', w:'bandeira', ops:['espada','muralha']},
    {game:'ordem', prompt:'Ponha a batalha em ordem.', items:['Amaleque ataca em Refidim','Josué escolhe homens','Moisés sobe ao outeiro com a vara','Arão e Hur sustentam as mãos','Josué vence ao pôr do sol','O altar: o Senhor é minha bandeira'], ref:'Êx 17:8-15', done:'A batalha foi vencida no vale e no monte, e a glória ficou com o Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor é minha bandeira', ref:'Êx 17:15'}
  ]}
 ],
 notes:{
  amaleque:{tipo:'hist', t:'Amaleque atacou os fracos', p:['Os amalequitas eram um povo nômade do sul de Canaã e do Sinai, descendentes de Esaú (Gn 36:12). Foram os primeiros a atacar Israel depois da saída do Egito.','Deuteronômio conta como: te saiu ao encontro no caminho e te derribou na retaguarda todos os fracos, estando tu cansado e afadigado; e não temeu a Deus (Dt 25:17-18). Atacaram os mais fracos, no fim da fila. Por isso Deus prometeu guerra contra Amaleque de geração em geração (Êx 17:16).'], src:'Gn 36:12; Êx 17:8,14-16; Nm 24:20; Dt 25:17-19; 1Sm 15:2-3.'},
  maos:{tipo:'teo', t:'Arão e Hur sustentaram as mãos', p:['Quando Moisés levantava a mão com a vara de Deus, Israel prevalecia; quando abaixava, Amaleque prevalecia (Êx 17:11). A vitória não vinha da força de Israel, mas de Deus, buscado em oração.','Matthew Henry observa que não lemos que as mãos de Josué ficaram pesadas lutando, mas as de Moisés ficaram pesadas orando: quanto mais espiritual o serviço, mais fácil é fraquejar nele. E escreve que o braço mais forte cansa se ficar estendido muito tempo; só a mão de Deus fica estendida sempre. Arão e Hur sustentaram as mãos de Moisés até o pôr do sol.'], src:'Êx 17:11-13; Gl 6:2; 1Tm 2:8; Tg 5:16; Matthew Henry, Comentário sobre Êxodo 17.'},
  bandeira:{tipo:'teo', t:'Jeová-Nissi', p:['Moisés não chamou o altar de "Moisés venceu" nem de "Josué venceu", mas de "o Senhor é minha bandeira" (Êx 17:15). A bandeira era o estandarte erguido na batalha, em volta do qual as tropas se reuniam.','Deus mandou escrever a vitória num livro (Êx 17:14): é a primeira menção de Moisés escrevendo. Isaías profetiza que a raiz de Jessé será posta por estandarte dos povos (Is 11:10). Cristo, levantado na cruz, atrai todos a si (Jo 12:32).'], src:'Êx 17:14-16; Sl 20:5; 60:4; Is 11:10; Jo 12:32.'}
 },
 endTitle:'O Senhor é minha bandeira', endText:'Amaleque atacou Israel em Refidim. Josué escolheu homens e lutou no vale, enquanto Moisés, Arão e Hur subiram ao outeiro. Quando Moisés levantava a mão, Israel prevalecia; quando cansava, Amaleque prevalecia. Arão e Hur sustentaram as mãos dele até o pôr do sol, e Josué venceu. Moisés edificou um altar: o Senhor é minha bandeira.',
 events:[['Amaleque ataca','Êx 17:8'],['Josué escolhe homens','Êx 17:9'],['A vara de Deus no outeiro','Êx 17:10'],['As mãos sustentadas','Êx 17:12'],['Josué vence','Êx 17:13'],['O Senhor é minha bandeira','Êx 17:15']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Quero, pois, que os homens orem em todo lugar, levantando mãos santas.','1Tm 2:8'],['Levai as cargas uns dos outros e assim cumprireis a lei de Cristo.','Gl 6:2'],['Vive sempre para interceder por eles.','Hb 7:25']]},
 promessa:{t:'O Senhor dá a vitória ao seu povo', ref:'Êx 17:15; 1Co 15:57'},
 versiculo:{v:'O Senhor é minha bandeira', ref:'Êx 17:15'},
 conversa:['Quem lutou no vale e quem subiu ao outeiro? (Êx 17:9-10)','O que acontecia quando Moisés abaixava a mão? (Êx 17:11)','Que nome Moisés deu ao altar? (Êx 17:15)'],
 read:'Leiam Êxodo 17:8-16 e Hebreus 7:24-25. Perguntem: quem intercede por nós sem cansar?',
 estudo:{
  leitura:'Êxodo 17:8-16; Deuteronômio 25:17-19; Gálatas 6:2; Efésios 6:10-18; Hebreus 7:24-25',
  interpretar:[
   {q:'Por que a batalha mudava quando Moisés levantava ou abaixava a mão?',
    ops:['Para mostrar que a vitória vinha de Deus, buscado em oração','Para mostrar que Moisés comandava os soldados com sinais','Para mostrar que a vara tinha um poder mágico próprio'],
    com:'Quando Moisés levantava a sua mão, Israel prevalecia (Êx 17:11). A vara de Deus erguida mostrava dependência de Deus. A espada de Josué era necessária, mas a vitória vinha do alto.', refs:'Êx 17:9-11; Sl 121:1-2; Ef 6:10-18'},
   {q:'O que Arão e Hur ensinam sobre a vida em comunidade?',
    com:'Moisés cansou. Arão e Hur não substituíram Moisés; sustentaram as mãos dele (Êx 17:12). Ninguém aguenta sozinho. Levai as cargas uns dos outros (Gl 6:2). Orar uns pelos outros e sustentar quem ora também é lutar.', refs:'Êx 17:12; Gl 6:2; Tg 5:16'},
   {q:'Por que Moisés chamou o altar de "o Senhor é minha bandeira"?',
    ops:['Para dar a glória da vitória a Deus','Para marcar o lugar onde Josué foi ferido','Para que Amaleque soubesse o nome do rei'],
    com:'Não foi a espada de Josué nem as mãos de Moisés: o Senhor venceu. A bandeira é o sinal em volta do qual o povo se reúne. Quem vence com Deus dá a glória a Deus (Sl 115:1).', refs:'Êx 17:15; Sl 20:5; 115:1'}
  ],
  comparar:{t:'mãos levantadas', passagens:[
    {ref:'Êx 17:12', t:'Arão e Hur sustentaram as suas mãos... até que o sol se pôs.'},
    {ref:'1Tm 2:8', t:'Que os homens orem em todo lugar, levantando mãos santas.'},
    {ref:'Hb 7:25', t:'Vive sempre para interceder por eles.'}],
   q:'O que essas passagens mostram?',
   com:'As mãos de Moisés cansaram e precisaram de ajuda. Cristo intercede por nós sem nunca cansar. E nós somos chamados a orar e a sustentar uns aos outros.'},
  cristo:'As mãos de Moisés cansaram, e Arão e Hur precisaram sustentá-las. Cristo é o intercessor cujas mãos nunca cansam: vive sempre para interceder por nós (Hb 7:25). Na cruz, de braços abertos, ele venceu a batalha decisiva (Cl 2:15). E como a raiz de Jessé, ele é a bandeira levantada para os povos (Is 11:10).',
  aplicar:['Quem é um "Moisés" cansado perto de você? Como você pode sustentar as mãos dele esta semana?','Em que batalha sua você precisa erguer as mãos em oração em vez de só lutar?']
 }});

/* ===================== Êx 18 ===================== */
CAPS.push({...ERA, id:'ex-24', title:'Êxodo 18: Jetro e os juízes do povo', ref:'Êx 18',
 scenes:[
  {place:'Agora sei', ref:'Êx 18:1-12', bg:'tendas', cue:'alianca', flags:{gente:[{...JETRO, x:130},{...MOI, x:200},{id:'zipora',nm:'Zípora',k:'woman',r:'laE',x:270}]},
   hot:[{n:'agora-sei',x:300,y:240,label:'Maior que todos os deuses'}], beats:[
    {nar:'Jetro, sacerdote de Midiã, sogro de Moisés, ouviu tudo o que Deus tinha feito por Israel e veio a Moisés no deserto, trazendo Zípora e os dois filhos, Gérson e Eliézer.', ref:'Êx 18:1-5'},
    {nar:'Moisés saiu ao encontro de seu sogro, e inclinou-se, e beijou-o. E contou-lhe todas as coisas que o Senhor tinha feito a Faraó, e todo o trabalho que passaram no caminho, e como o Senhor os livrara.', ref:'Êx 18:7-8'},
    {who:'Jetro', t:'Bendito seja o Senhor, que vos livrou das mãos dos egípcios. Agora sei que o Senhor é maior que todos os deuses.', ref:'Êx 18:10-11'},
    {game:'lacuna', w:'maior', ops:['menor','igual']},
    {nar:'Jetro ofereceu holocausto e sacrifícios a Deus; e veio Arão e todos os anciãos de Israel comer pão com o sogro de Moisés diante de Deus.', ref:'Êx 18:12'},
    {game:'texto', q:'O que Jetro confessou depois de ouvir Moisés?', ops:['Agora sei que o Senhor é maior que todos os deuses','Que preferia os deuses de Midiã','Que Moisés exagerava'], ref:'Êx 18:11', tip:'Um estrangeiro reconhece o Deus de Israel.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Tu só não o podes fazer', ref:'Êx 18:13-18', bg:'tendas', cue:'sonho', flags:{gente:[{...MOI, x:150},...HEB.map((h,i) => ({...h, x:220 + i*50})),{...JETRO, x:330}]},
   hot:[{n:'sozinho',x:200,y:240,label:'Desde a manhã até à tarde'}], beats:[
    {nar:'No dia seguinte, Moisés assentou-se para julgar o povo; e o povo estava em pé diante de Moisés desde a manhã até à tarde.', ref:'Êx 18:13'},
    {who:'Jetro', t:'Que é isto que tu fazes ao povo? Por que te assentas só, e todo o povo está em pé diante de ti, desde a manhã até à tarde?', ref:'Êx 18:14'},
    {who:'Jetro', t:'Não é bom o que fazes. Totalmente desfalecerás, assim tu como este povo; porque este negócio é mui difícil para ti; tu só não o podes fazer.', ref:'Êx 18:17-18'},
    {game:'lacuna', w:'desfalecerás', ops:['enriquecerás','dormirás']},
    {game:'texto', q:'Qual era o problema que Jetro viu?', ops:['Moisés fazia sozinho um trabalho grande demais','Moisés não gostava de julgar','O povo não tinha problemas'], ref:'Êx 18:17-18', tip:'Os dois iam se esgotar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Varões capazes, tementes a Deus', ref:'Êx 18:19-27', bg:'tendas', cue:'abraao', flags:{gente:[{...MOI, x:120},{id:'juiz',nm:'Juiz',k:'old',r:'laC',x:200},{id:'juiz',nm:'Juiz',r:'laD',x:260},{...JETRO, x:320}]},
   hot:[{n:'juizes',x:230,y:240,label:'Maiorais de mil, de cem, de cinquenta, de dez'}], beats:[
    {who:'Jetro', t:'Procura dentre todo o povo varões capazes, tementes a Deus, varões de verdade, que aborreçam a avareza; e põe-nos sobre eles por maiorais de mil, de cem, de cinquenta e de dez.', ref:'Êx 18:21'},
    {game:'lacuna', w:'tementes', ops:['ricos','fortes']},
    {nar:'Todo negócio grave trariam a Moisés, e todo negócio pequeno eles o julgariam. E Moisés deu ouvidos à voz de seu sogro e fez tudo quanto tinha dito.', ref:'Êx 18:22,24'},
    {game:'classificar', prompt:'Quem cuidava de cada coisa?', cats:['Moisés','Os juízes'], ref:'Êx 18:19-26', done:'Moisés ficou com o que só ele podia fazer: levar as causas a Deus e ensinar a lei. O resto foi repartido.', items:[
      {t:'Levar as causas a Deus', c:'Moisés', ref:'Êx 18:19'},
      {t:'Ensinar os estatutos e as leis', c:'Moisés', ref:'Êx 18:20'},
      {t:'Todo negócio grave', c:'Moisés', ref:'Êx 18:22'},
      {t:'Todo negócio pequeno', c:'Os juízes', ref:'Êx 18:22,26'}]},
    {game:'quem', ops:['Jetro','Moisés'], ref:'Êx 18', done:'Jetro confessou o Senhor e deu um bom conselho; Moisés contou as obras de Deus e teve humildade para ouvir.', items:[
      {t:'Agora sei que o Senhor é maior que todos os deuses.', who:'Jetro', ref:'Êx 18:11'},
      {t:'O povo vem a mim para consultar a Deus.', who:'Moisés', ref:'Êx 18:15'},
      {t:'Tu só não o podes fazer.', who:'Jetro', ref:'Êx 18:18'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Agora sei que o Senhor é maior que todos os deuses', ref:'Êx 18:11'}
  ]}
 ],
 notes:{
  'agora-sei':{tipo:'teo', t:'Maior que todos os deuses', p:['Jetro era sacerdote de Midiã, um estrangeiro. Ao ouvir o testemunho de Moisés, bendisse ao Senhor e confessou: agora sei que o Senhor é maior que todos os deuses (Êx 18:10-11). Depois ofereceu sacrifícios e comeu com os anciãos diante de Deus (Êx 18:12).','O testemunho de Moisés foi simples: contou o que Deus fez e como os livrou no caminho (Êx 18:8). Henry diz que a conversa sobre as obras maravilhosas de Deus é boa e edifica, e que o gentio Jetro foi bem-vindo à mesa, como os gentios são bem-vindos a Cristo, o pão da vida.'], src:'Êx 2:16-22; 18:1-12; Sl 96:3-4; Matthew Henry, Comentário sobre Êxodo 18.'},
  sozinho:{tipo:'hist', t:'Desde a manhã até à tarde', p:['Moisés passava o dia todo julgando, e o povo esperava em pé (Êx 18:13). Ele fazia isso por zelo: o povo vinha consultar a Deus (Êx 18:15). Mas não era sustentável.','Jetro foi direto: não é bom o que fazes (Êx 18:17). Henry comenta que não são sábios os que se acham sábios demais para receber conselho. Moisés, o grande profeta, ouviu o sogro estrangeiro e mudou.'], src:'Êx 18:13-18; Nm 11:14-17; Pv 12:15; 15:22; Matthew Henry, Comentário sobre Êxodo 18.'},
  juizes:{tipo:'teo', t:'Maiorais de mil, de cem, de cinquenta, de dez', p:['Jetro sugeriu juízes em níveis, e disse como escolhê-los: capazes, tementes a Deus, homens de verdade, que odiassem a avareza (Êx 18:21). O caráter vinha antes da habilidade.','Henry observa que Jetro submeteu o conselho a Deus: se isto fizeres, e Deus to mandar (Êx 18:23). Conselho deve ser dado com humilde submissão à palavra de Deus. Na igreja, os apóstolos fizeram algo parecido ao escolher os sete para servir às mesas (At 6:1-6).'], src:'Êx 18:19-26; Dt 1:9-18; At 6:1-6; 1Tm 3:1-13; Matthew Henry, Comentário sobre Êxodo 18.'}
 },
 endTitle:'Varões tementes a Deus', endText:'Jetro trouxe a Moisés a mulher e os filhos. Ouvindo o que Deus fez, bendisse ao Senhor: agora sei que ele é maior que todos os deuses. No dia seguinte, viu Moisés julgando sozinho do amanhecer à noite e disse: tu só não o podes fazer. Aconselhou escolher homens capazes e tementes a Deus como juízes. Moisés ouviu e fez assim.',
 events:[['Jetro traz Zípora e os filhos','Êx 18:5'],['Moisés conta as obras de Deus','Êx 18:8'],['Agora sei','Êx 18:11'],['Moisés julga sozinho','Êx 18:13'],['Tu só não o podes fazer','Êx 18:18'],['Juízes tementes a Deus','Êx 18:21-25']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Escolhei, pois, irmãos, dentre vós, sete varões de boa reputação, cheios do Espírito Santo e de sabedoria.','At 6:3'],['Porque também o corpo não é um só membro, mas muitos.','1Co 12:14'],['Cada um administre aos outros o dom como o recebeu.','1Pe 4:10']]},
 promessa:{t:'Deus reparte o trabalho no seu povo', ref:'Êx 18:21-23; 1Co 12:4-7'},
 versiculo:{v:'Agora sei que o Senhor é maior que todos os deuses', ref:'Êx 18:11'},
 conversa:['O que Jetro disse depois de ouvir Moisés? (Êx 18:11)','Qual era o problema de Moisés? (Êx 18:13-18)','Como deviam ser os juízes escolhidos? (Êx 18:21)'],
 read:'Leiam Êxodo 18 e Atos 6:1-7. Perguntem: por que ninguém deve servir sozinho?',
 estudo:{
  leitura:'Êxodo 18; Números 11:14-17; Atos 6:1-7; 1 Coríntios 12:12-27; 1 Pedro 4:10-11',
  interpretar:[
   {q:'O que levou Jetro a confessar que o Senhor é maior que todos os deuses?',
    ops:['O testemunho de Moisés sobre o que Deus fez','O medo de que Israel atacasse a terra de Midiã','A promessa de receber uma parte de Canaã'],
    com:'Moisés contou a seu sogro todas as coisas que o Senhor tinha feito (Êx 18:8). O testemunho simples das obras de Deus levou um estrangeiro a adorar. Contar o que Deus fez é uma forma de evangelizar.', refs:'Êx 18:8-12; Sl 96:3; Mc 5:19'},
   {q:'Por que era ruim Moisés fazer tudo sozinho?',
    com:'Porque ele e o povo iam se esgotar (Êx 18:18). Zelo sem sabedoria cansa o líder e deixa o povo esperando. Deus não deu a ninguém todos os dons; deu dons diferentes a muitos (1Co 12:4-7).', refs:'Êx 18:17-18; Nm 11:14; 1Co 12:12-27'},
   {q:'Qual a principal qualidade dos juízes escolhidos?',
    ops:['Temer a Deus, ser de verdade e odiar a avareza','Ser ricos, conhecidos e filhos de chefes','Ser velhos, fortes e bons na guerra'],
    com:'Varões capazes, tementes a Deus, varões de verdade, que aborreçam a avareza (Êx 18:21). O caráter vem antes do cargo. Os apóstolos também procuraram homens de boa reputação, cheios do Espírito e de sabedoria (At 6:3).', refs:'Êx 18:21; At 6:3; 1Tm 3:1-7'}
  ],
  comparar:{t:'repartir o trabalho', passagens:[
    {ref:'Êx 18:18', t:'Tu só não o podes fazer.'},
    {ref:'Nm 11:17', t:'Contigo levarão a carga do povo, para que tu não a leves só.'},
    {ref:'At 6:3-4', t:'Escolhei sete varões... mas nós perseveraremos na oração e no ministério da palavra.'}],
   q:'O que essas passagens mostram?',
   com:'Moisés e os apóstolos aprenderam a repartir o trabalho. Assim o líder fica com o essencial (oração e Palavra) e o povo inteiro é bem servido.'},
  cristo:'Jetro, um estrangeiro, ouviu o que Deus fez e confessou: o Senhor é maior que todos os deuses. Em Cristo, os gentios são trazidos à mesa de Deus (Ef 2:19). E Moisés, que não podia levar o povo sozinho, aponta para Jesus, o único que levou sozinho o nosso pecado (Is 53:6). Ele agora distribui dons ao seu corpo, para que ninguém sirva sozinho (Ef 4:7-12).',
  aplicar:['Você está tentando fazer sozinho algo que Deus quer repartir? Com quem você pode dividir a carga?','Conte a alguém esta semana uma obra que Deus fez na sua vida, como Moisés fez a Jetro.']
 }});

/* ===================== Êx 19 ===================== */
CAPS.push({...ERA, id:'ex-25', title:'Êxodo 19: o Sinai, um reino de sacerdotes', ref:'Êx 19',
 scenes:[
  {place:'Sobre asas de águias', ref:'Êx 19:1-8', bg:'sinai', cue:'alianca', flags:{gente:[{...MOI, x:150},...HEB.map((h,i) => ({...h, x:230 + i*55}))]},
   hot:[{n:'aguias',x:200,y:200,label:'Asas de águias'},{n:'reino-sacerdotal',x:320,y:280,label:'Reino sacerdotal e povo santo'}], beats:[
    {nar:'Ao terceiro mês da saída do Egito, os filhos de Israel vieram ao deserto do Sinai e acamparam defronte do monte.', ref:'Êx 19:1-2'},
    {who:'O Senhor', t:'Vós tendes visto o que fiz aos egípcios, como vos levei sobre asas de águias e vos trouxe a mim.', ref:'Êx 19:4'},
    {game:'lacuna', w:'águias', ops:['cavalos','camelos']},
    {who:'O Senhor', t:'Se diligentemente ouvirdes a minha voz e guardardes o meu concerto, sereis a minha propriedade peculiar dentre todos os povos; e vós me sereis reino sacerdotal e povo santo.', ref:'Êx 19:5-6'},
    {who:'O povo', t:'Tudo o que o Senhor tem falado faremos.', ref:'Êx 19:8'},
    {game:'texto', q:'O que Deus fez antes de dar a lei?', ops:['Lembrou que já os tinha salvado e trazido a si','Exigiu que cumprissem a lei para serem salvos','Mandou voltar ao Egito'], ref:'Êx 19:4', tip:'A graça vem antes da lei.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'Marcarás limites', ref:'Êx 19:9-15', bg:'sinai', cue:'sonho', flags:{limites:true, gente:[{...MOI, x:150},...HEB.map((h,i) => ({...h, x:230 + i*55}))]},
   hot:[{n:'limites',x:200,y:300,label:'Santificai-vos'}], beats:[
    {who:'O Senhor', t:'Vai ao povo e santifica-os hoje e amanhã, e lavem eles os seus vestidos, e estejam prontos para o terceiro dia; porquanto, no terceiro dia, o Senhor descerá diante dos olhos de todo o povo sobre o monte Sinai.', ref:'Êx 19:10-11'},
    {set:{limites:true}, nar:'Marcarás limites ao povo em redor, dizendo: Guardai-vos que não subais ao monte, nem toqueis o seu termo.', ref:'Êx 19:12'},
    {game:'lacuna', w:'limites', ops:['tendas','altares']},
    {game:'texto', q:'Como o povo devia se preparar para o terceiro dia?', ops:['Santificar-se e lavar as vestes','Fazer uma festa','Subir ao monte'], ref:'Êx 19:10-11,14', tip:'Deus é santo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O monte fumegava', ref:'Êx 19:16-25', bg:'sinai', cue:'luto', flags:{nuvem:true, limites:true, gente:[...HEB.map((h,i) => ({...h, x:120 + i*60})),{...MOI, x:290}]},
   hot:[{n:'terceiro-dia',x:200,y:200,label:'Trovões, fogo e buzina'}], beats:[
    {set:{nuvem:true}, nar:'Ao terceiro dia, ao amanhecer, houve trovões e relâmpagos sobre o monte, e uma espessa nuvem, e um sonido de buzina mui forte, de maneira que estremeceu todo o povo que estava no arraial.', ref:'Êx 19:16'},
    {nar:'Todo o monte Sinai fumegava, porque o Senhor descera sobre ele em fogo; e todo o monte tremia grandemente. E o sonido da buzina ia crescendo em grande maneira; Moisés falava, e Deus lhe respondia em voz alta.', ref:'Êx 19:18-19'},
    {game:'lacuna', w:'fumegava', ops:['florescia','dormia']},
    {game:'ordem', prompt:'Ponha os fatos do Sinai em ordem.', items:['Chegam ao deserto do Sinai','Sobre asas de águias','Tudo o que o Senhor falou faremos','Santificai-vos e lavai as vestes','Limites ao redor do monte','Trovões, fogo e buzina no terceiro dia'], ref:'Êx 19', done:'Primeiro a graça, depois a resposta, a preparação e a presença santa de Deus.'},
    {game:'map', map:'exodo', at:'refidim', to:'sinai', route:['gosen','sucote','mar','mara','elim','refidim'], note:'terceiro-dia', prompt:'De Refidim, para onde o povo foi no terceiro mês?', tip:'O monte onde Moisés viu a sarça.', ok:'Vieram ao deserto do Sinai e acamparam defronte do monte.', wrong:'Ainda não: é o monte de Deus, um pouco adiante.', ref:'Êx 19:1-2'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Vós me sereis reino sacerdotal e povo santo', ref:'Êx 19:6'}
  ]}
 ],
 notes:{
  aguias:{tipo:'teo', t:'Asas de águias', p:['Antes de dar uma única lei, Deus lembrou o que já tinha feito: vos levei sobre asas de águias e vos trouxe a mim (Êx 19:4). A lei não era o caminho para ser salvo; foi dada a um povo já salvo.','Matthew Henry chama a imagem de uma alta expressão da maravilhosa ternura de Deus, explicada em Deuteronômio: como a águia desperta o seu ninho e leva os filhotes sobre as asas (Dt 32:11-12). E o alvo era "vos trouxe a mim": não só a um lugar, mas a Deus.'], src:'Êx 19:3-4; Dt 32:10-12; Is 40:31; 1Pe 3:18; Matthew Henry, Comentário sobre Êxodo 19.'},
  'reino-sacerdotal':{tipo:'teo', t:'Reino sacerdotal e povo santo', p:['Israel seria a propriedade peculiar de Deus, um tesouro escolhido, e um reino de sacerdotes: um povo que estaria entre Deus e as nações, mostrando quem ele é (Êx 19:5-6). "Toda a terra é minha" (Êx 19:5): a escolha de Israel era para o bem do mundo.','Pedro aplica as mesmas palavras à igreja: vós sois a geração eleita, o sacerdócio real, a nação santa, o povo adquirido, para que anuncieis as virtudes daquele que vos chamou (1Pe 2:9).'], src:'Gn 12:3; Êx 19:5-6; Dt 7:6; 1Pe 2:9-10; Ap 1:6; 5:10.'},
  limites:{tipo:'hist', t:'Santificai-vos', p:['O povo teve dois dias para se preparar: santificar-se, lavar as roupas e se abster (Êx 19:10-15). Limites foram marcados em volta do monte: quem tocasse morreria (Êx 19:12-13). Deus é santo, e não se chega a ele de qualquer jeito.','Só ao sonido longo da buzina poderiam se aproximar do monte (Êx 19:13). A distância mostrava a santidade de Deus e a necessidade de um mediador: Moisés subia, e o povo ficava ao pé do monte.'], src:'Êx 19:10-15,21-24; Lv 11:44; Hb 12:18-21.'},
  'terceiro-dia':{tipo:'teo', t:'Trovões, fogo e buzina', p:['No terceiro dia, o Senhor desceu sobre o Sinai em fogo: trovões, relâmpagos, nuvem espessa, fumaça, o monte tremendo e a buzina cada vez mais forte (Êx 19:16-19). Todo o povo estremeceu. O próprio Moisés disse: estou todo assombrado e tremendo (Hb 12:21).','Hebreus compara: não chegastes ao monte palpável, aceso em fogo... mas chegastes ao monte Sião, à cidade do Deus vivo... e a Jesus, o Mediador de uma nova aliança (Hb 12:18-24). Em Cristo, podemos nos aproximar com confiança.'], src:'Êx 19:16-25; Dt 4:10-13; Hb 12:18-29.'}
 },
 endTitle:'Reino sacerdotal e povo santo', endText:'No terceiro mês, Israel chegou ao Sinai. Deus lembrou: vos levei sobre asas de águias e vos trouxe a mim. Prometeu que seriam a sua propriedade peculiar, reino sacerdotal e povo santo, e o povo respondeu: tudo faremos. Santificaram-se, e limites foram marcados em volta do monte. No terceiro dia, o Senhor desceu em fogo, com trovões, nuvem e buzina, e o monte tremia.',
 events:[['Chegam ao Sinai','Êx 19:1-2'],['Sobre asas de águias','Êx 19:4'],['Reino sacerdotal e povo santo','Êx 19:6'],['Tudo faremos','Êx 19:8'],['Limites em volta do monte','Êx 19:12'],['O monte fumegava','Êx 19:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Vós sois a geração eleita, o sacerdócio real, a nação santa, o povo adquirido.','1Pe 2:9'],['Não chegastes ao monte palpável, aceso em fogo... mas chegastes ao monte Sião... e a Jesus, o Mediador de uma nova aliança.','Hb 12:18,22,24'],['E para Deus, seu Pai, nos fez reis e sacerdotes.','Ap 1:6']]},
 promessa:{t:'Deus faz do seu povo um reino de sacerdotes', ref:'Êx 19:5-6; 1Pe 2:9'},
 versiculo:{v:'Vós me sereis reino sacerdotal e povo santo', ref:'Êx 19:6'},
 conversa:['Como Deus disse que levou o povo até ele? (Êx 19:4)','O que Israel seria para Deus? (Êx 19:5-6)','O que aconteceu no monte no terceiro dia? (Êx 19:16-19)'],
 read:'Leiam Êxodo 19 e 1 Pedro 2:9-10. Perguntem: o que significa ser "sacerdócio real" hoje?',
 estudo:{
  leitura:'Êxodo 19; Deuteronômio 32:10-12; 1 Pedro 2:4-10; Hebreus 12:18-29; Apocalipse 1:5-6',
  interpretar:[
   {q:'Por que Deus lembrou o que fez no Egito antes de dar a lei?',
    ops:['Para mostrar que a lei é a resposta a uma salvação que já aconteceu','Para mostrar que o povo tinha uma dívida e devia pagá-la com boas obras','Para provar que Israel era melhor do que os egípcios desde o começo'],
    com:'Vós tendes visto o que fiz... e vos trouxe a mim (Êx 19:4). Primeiro a graça, depois a lei. Israel não guardaria a lei para ser salvo, mas porque já tinha sido salvo. Os Dez Mandamentos começam do mesmo jeito: eu sou o Senhor, que te tirei do Egito (Êx 20:2).', refs:'Êx 19:4-6; 20:2; Ef 2:8-10'},
   {q:'O que significa ser "reino sacerdotal"?',
    com:'Um sacerdote fica entre Deus e as pessoas. Israel devia mostrar às nações quem é Deus e aproximá-las dele. Pedro diz que a igreja recebeu esse chamado: anunciar as virtudes daquele que nos chamou das trevas para a sua luz (1Pe 2:9).', refs:'Êx 19:5-6; Is 49:6; 1Pe 2:9'},
   {q:'Por que havia limites em volta do monte?',
    ops:['Porque Deus é santo e o povo pecador não podia se aproximar de qualquer jeito','Porque o monte tinha pedras soltas e Deus queria evitar acidentes com as crianças','Porque Moisés não queria que o povo ouvisse os segredos que ia receber'],
    com:'Quem tocasse o monte morreria (Êx 19:12). A santidade de Deus é perigosa para pecadores. Por isso era preciso um mediador. Em Cristo, o caminho foi aberto: chegamos a Jesus, o Mediador da nova aliança (Hb 12:24).', refs:'Êx 19:12-13,21-24; Hb 10:19-22; 12:18-24'}
  ],
  comparar:{t:'dois montes', passagens:[
    {ref:'Êx 19:18', t:'Todo o monte Sinai fumegava, porque o Senhor descera sobre ele em fogo.'},
    {ref:'Hb 12:22', t:'Mas chegastes ao monte Sião, e à cidade do Deus vivo, a Jerusalém celestial.'},
    {ref:'Hb 12:24', t:'E a Jesus, o Mediador de uma nova aliança.'}],
   q:'O que essas passagens mostram?',
   com:'No Sinai, o povo ficou de longe, tremendo. Em Cristo, chegamos perto, à cidade de Deus, porque temos um Mediador. A santidade de Deus é a mesma; o que mudou é que Jesus abriu o caminho.'},
  cristo:'No Sinai, Deus chamou Israel para ser reino sacerdotal e povo santo, mas o povo ficou de longe, atrás dos limites. Jesus é o Mediador que subiu por nós e abriu o caminho (Hb 12:24). Nele, a igreja é o sacerdócio real e a nação santa (1Pe 2:9): ele nos fez reis e sacerdotes para Deus (Ap 1:6).',
  aplicar:['Deus salvou primeiro e deu a lei depois. A sua obediência nasce da gratidão ou do medo?','Como sacerdote de Deus, por quem você pode orar e a quem pode anunciar as virtudes dele esta semana?']
 }});

})();
