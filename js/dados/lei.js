/* Era 2 — Do Egito ao Jordão. Aprofundamento de Levítico, Números e Deuteronômio:
   as ofertas, a santidade, as festas, o acampamento, Corá, Meribá, Balaão e o caminho do deserto.
   Base: o texto (ARC de perto) e as Notas sobre o Pentateuco de C. H. Mackintosh (domínio público).
   A ordem dos estudos da era fica em ORDEM_ESTUDOS, no fim deste arquivo. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, ARAO = {id:'arao', nm:'Arão', r:'laC'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:120},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:280}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== As ofertas (Lv 1–7) ===================== */
CAPS.push({...ERA, id:'ofertas', title:'As cinco ofertas', ref:'Lv 1–7',
 scenes:[
  {place:'O Senhor chamou Moisés da tenda', ref:'Lv 1:1-9', bg:'tabernaculo', cue:'alianca', flags:{gente:[{...MOI, x:110},{id:'ofertante',nm:'Ofertante',r:'laD',x:160}]},
   hot:[{n:'cinco-ofertas',x:270,y:280,label:'As cinco ofertas'}], beats:[
    {nar:'E chamou o Senhor a Moisés e falou com ele da tenda da congregação. A glória que encheu o tabernáculo agora fala de dentro dele.', ref:'Lv 1:1; Êx 40:34'},
    {nar:'Quem oferecesse holocausto traria um macho sem mancha, à porta da tenda, e poria a sua mão sobre a cabeça do holocausto, para que fosse aceito a favor dele, para a sua expiação.', ref:'Lv 1:3-4'},
    {game:'lacuna', w:'mão', ops:['coroa','vara']},
    {nar:'O sacerdote queimaria tudo sobre o altar: holocausto é, oferta queimada, de cheiro suave ao Senhor.', ref:'Lv 1:9'},
    {game:'texto', q:'O que o ofertante fazia antes de o animal ser oferecido?', ops:['Punha a mão sobre a cabeça dele','Lavava o animal no rio','Pagava ao sacerdote'], ref:'Lv 1:4', tip:'Um gesto de identificação: aquele animal o representava.'},
    {explore:'Toque no ponto e depois em cada oferta da figura.', minHot:1}
  ]},
  {place:'Manjares e paz', ref:'Lv 2–3', bg:'tabernaculo', cue:'sonho', flags:{gente:[{...ARAO, x:160}]},
   hot:[{n:'sem-fermento',x:280,y:270,label:'Sem fermento, com sal'}], beats:[
    {nar:'A oferta de manjares era de flor de farinha, com azeite e incenso. Nenhuma oferta de manjares seria feita com fermento, nem com mel; e em toda oferta se poria sal.', ref:'Lv 2:1,11,13'},
    {game:'lacuna', w:'sal', ops:['açúcar','vinho']},
    {nar:'Na oferta pacífica, a gordura era queimada para o Senhor, o peito e a coxa eram do sacerdote, e o ofertante comia a carne diante do Senhor.', ref:'Lv 3:3-5; 7:15,31-34'},
    {game:'texto', q:'O que tinha de especial a oferta pacífica?', ops:['Deus, o sacerdote e o ofertante participavam da mesma oferta','Era toda queimada, sem sobrar nada','Só podia ser oferecida por reis'], ref:'Lv 3; 7:15', tip:'Era uma refeição de comunhão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pelo pecado e pela culpa', ref:'Lv 4:1 – 6:7', bg:'tabernaculo', cue:'luto', flags:{gente:[{...ARAO, x:160},{id:'ofertante',nm:'Ofertante',r:'laD',x:110}]},
   hot:[{n:'fora-arraial',x:280,y:280,label:'Fora do arraial'}], beats:[
    {nar:'Quando alguém pecasse por erro contra algum dos mandamentos do Senhor, traria oferta pelo pecado. O sangue era aspergido, e o resto do novilho levado para fora do arraial e queimado.', ref:'Lv 4:2,6-7,11-12'},
    {game:'lacuna', w:'arraial', ops:['templo','rio']},
    {nar:'Quem lesasse o seu próximo devia restituir o que tirou, acrescentar a quinta parte e trazer ao Senhor um carneiro sem mancha pela culpa.', ref:'Lv 6:2-6'},
    {game:'texto', q:'Na oferta pela culpa, o que o culpado devia fazer além do sacrifício?', ops:['Restituir e acrescentar a quinta parte','Fugir para uma cidade de refúgio','Nada mais'], ref:'Lv 6:4-5', tip:'O próximo lesado também era lembrado.'},
    {game:'classificar', prompt:'De que oferta se fala?', cats:['Holocausto','Manjares','Pacífica','Pelo pecado','Pela culpa'], ref:'Lv 1–6', done:'Cinco ofertas, cinco faces da mesma obra de Cristo.', items:[
      {t:'Tudo era queimado no altar, em cheiro suave', c:'Holocausto', ref:'Lv 1:9'},
      {t:'Flor de farinha com azeite, sem fermento', c:'Manjares', ref:'Lv 2:1,11'},
      {t:'O ofertante comia diante do Senhor', c:'Pacífica', ref:'Lv 7:15'},
      {t:'O corpo era queimado fora do arraial', c:'Pelo pecado', ref:'Lv 4:12'},
      {t:'Restituía e acrescentava a quinta parte', c:'Pela culpa', ref:'Lv 6:5'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E porá a sua mão sobre a cabeça do holocausto, para que seja aceito por ele', ref:'Lv 1:4'}
  ]}
 ],
 notes:{
  'cinco-ofertas':{tipo:'teo', t:'As cinco ofertas', p:['Toque em cada oferta da figura: holocausto, manjares, pacífica, pelo pecado e pela culpa.','Mackintosh nota a ordem: o Senhor começa pelo holocausto e termina com a oferta pela culpa; ele termina onde nós começamos. Nós chegamos a Cristo primeiro pela culpa e pelo pecado; Deus começa pelo que Cristo é para ele, a oferta inteira em cheiro suave (Ef 5:2).'], src:'Lv 1–7; Ef 5:2; Hb 10:5-14.'},
  'sem-fermento':{tipo:'teo', t:'Sem fermento, com sal', p:['O fermento e o mel, que estragam e azedam, eram proibidos; o sal, que preserva, era obrigatório: o sal do concerto do teu Deus (Lv 2:11-13). A oferta de manjares falava de uma vida sem corrupção.','Mackintosh vê nela o tipo da humanidade perfeita de Cristo: a flor de farinha sem nenhum grão grosso, o azeite do Espírito, o incenso da sua devoção ao Pai. Jesus foi tentado em tudo, mas sem pecado (Hb 4:15).'], src:'Lv 2:1-16; Mc 9:49-50; Hb 4:15; 7:26.'},
  'fora-arraial':{tipo:'teo', t:'Fora do arraial', p:['O corpo da oferta pelo pecado era queimado fora do arraial, longe da presença de Deus (Lv 4:11-12). O pecado leva para fora.','Hebreus aplica a Cristo: por isso também Jesus, para santificar o povo pelo seu próprio sangue, padeceu fora da porta. Saiamos, pois, a ele fora do arraial, levando o seu vitupério (Hb 13:12-13). Aquele que não conheceu pecado, Deus o fez pecado por nós (2Co 5:21).'], src:'Lv 4:11-12,21; 16:27; Hb 13:10-14; 2Co 5:21.'}
 },
 endTitle:'Cheiro suave ao Senhor', endText:'Da tenda, o Senhor ensinou cinco ofertas: o holocausto, todo para Deus; os manjares, sem fermento; a pacífica, refeição de comunhão; e as ofertas pelo pecado e pela culpa, com sangue e restituição.',
 events:[['O Senhor fala da tenda','Lv 1:1'],['A mão sobre a cabeça do holocausto','Lv 1:4'],['Manjares sem fermento, com sal','Lv 2:11,13'],['A refeição da oferta pacífica','Lv 7:15'],['O novilho queimado fora do arraial','Lv 4:12'],['Restituir com a quinta parte','Lv 6:5']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Cristo nos amou e se entregou a si mesmo por nós, em oferta e sacrifício a Deus, em cheiro suave.','Ef 5:2'],['Jesus, para santificar o povo pelo seu próprio sangue, padeceu fora da porta.','Hb 13:12'],['Com uma só oblação aperfeiçoou para sempre os que são santificados.','Hb 10:14']]},
 promessa:{t:'Deus provê o sacrifício pelo qual o pecador é aceito', ref:'Lv 1:4; Ef 1:6'},
 versiculo:{v:'E porá a sua mão sobre a cabeça do holocausto, para que seja aceito por ele', ref:'Lv 1:4'},
 conversa:['O que significava pôr a mão sobre a cabeça do animal? (Lv 1:4)','Qual oferta era uma refeição de comunhão? (Lv 3; 7:15)','Por que o corpo da oferta pelo pecado era queimado fora do arraial? (Lv 4:12; Hb 13:12)'],
 read:'Leiam Levítico 1:1-9 e Hebreus 10:1-14. Perguntem: por que eram precisos tantos sacrifícios, e por que Cristo precisou de um só?',
 estudo:{
  leitura:'Levítico 1–7; Efésios 5:2; Hebreus 10:1-18; 13:10-16',
  interpretar:[
   {q:'O que o gesto de pôr a mão sobre a cabeça do animal mostrava (Lv 1:4)?',
    ops:['Que o animal tomava o lugar do ofertante','Que o animal passava a ser do sacerdote','Que o ofertante escolheu o melhor animal'],
    com:'O ofertante se identificava com o animal: ele seria aceito a favor dele, para a sua expiação (Lv 1:4). É a substituição. Pela fé o pecador põe a mão sobre Cristo e é aceito nele: para louvor da glória da sua graça, pela qual nos fez agradáveis a si no Amado (Ef 1:6).', refs:'Lv 1:3-4; 16:21; Ef 1:6'},
   {q:'Por que Deus deu cinco ofertas diferentes, e não uma só?',
    com:'Porque nenhuma figura sozinha mostra tudo o que Cristo fez. O holocausto mostra a sua entrega total ao Pai; os manjares, a sua vida perfeita; a pacífica, a comunhão que ele nos dá; a oferta pelo pecado, que ele foi feito pecado por nós; a pela culpa, que pagou a dívida e mais. Mackintosh diz que Deus começa pelo que Cristo é para ele, e nós começamos pela nossa culpa.', refs:'Lv 1–6; 2Co 5:21; Ef 2:14; 5:2'},
   {q:'Segundo Hebreus 10:11-14, qual é a diferença entre os sacrifícios de Levítico e o de Cristo?',
    ops:['Os de Levítico se repetiam e não tiravam pecados; o de Cristo foi um só e aperfeiçoou para sempre','Os de Levítico foram inventados por Moisés; o de Cristo foi ordenado por Deus aos sacerdotes do templo','Os de Levítico valiam só para reis e sacerdotes; o de Cristo se repete todos os anos em favor do povo'],
    com:'Todo sacerdote aparece cada dia, oferecendo muitas vezes os mesmos sacrifícios, que nunca podem tirar pecados; mas este, havendo oferecido um único sacrifício pelos pecados, está assentado para sempre à destra de Deus (Hb 10:11-12). Com uma só oblação aperfeiçoou para sempre (Hb 10:14).', refs:'Hb 10:1-18'}
  ],
  comparar:{t:'a oferta aceita', passagens:[
    {ref:'Lv 1:9', t:'Holocausto, oferta queimada, de cheiro suave ao Senhor.'},
    {ref:'Is 53:10', t:'Quando a sua alma se puser por expiação do pecado, verá a sua posteridade.'},
    {ref:'Ef 5:2', t:'Cristo se entregou por nós em oferta e sacrifício a Deus, em cheiro suave.'}],
   q:'O que essas passagens mostram?',
   com:'O "cheiro suave" de Levítico é a linguagem que Paulo usa para a cruz. Isaías chama o Servo de oferta pela culpa (asham, Is 53:10). O que as ofertas mostravam em partes, Cristo cumpriu inteiro.'},
  cristo:'Cada oferta de Levítico é um retrato de Cristo. No holocausto ele se dá inteiro ao Pai, em cheiro suave (Ef 5:2). A flor de farinha mostra a sua vida sem pecado, e a oferta pacífica a nossa paz e comunhão com Deus (Ef 2:14). Pelo pecado, padeceu fora da porta (Hb 13:12); pela culpa, pagou toda a nossa dívida (Is 53:10). Com uma só oblação aperfeiçoou para sempre os que são santificados (Hb 10:14).',
  aplicar:['Qual das cinco ofertas mais fala com você hoje sobre o que Cristo fez? Por quê?','A oferta pela culpa exigia restituir o próximo. Existe alguém com quem você precisa acertar algo?']
 }});

/* ===================== Sede santos (Lv 8–11; 19) ===================== */
CAPS.push({...ERA, id:'santos', title:'Sede santos: sacerdotes e povo', ref:'Lv 8–11; 19',
 scenes:[
  {place:'A consagração dos sacerdotes', ref:'Lv 8:1-36', bg:'tabernaculo', cue:'alianca', flags:{gente:[{...MOI, x:110},{...ARAO, x:160},{id:'filhos-arao',nm:'Filho de Arão',r:'laE',x:210}]},
   hot:[{n:'orelha-polegar',x:280,y:270,label:'Orelha, mão e pé'}], beats:[
    {nar:'Moisés lavou Arão e seus filhos com água, vestiu Arão com as vestes santas e derramou do azeite da unção sobre a sua cabeça, para santificá-lo.', ref:'Lv 8:6-12'},
    {nar:'Depois tomou do sangue do carneiro da consagração e o pôs sobre a ponta da orelha direita, sobre o dedo polegar da mão direita e sobre o dedo polegar do pé direito de Arão e de seus filhos.', ref:'Lv 8:23-24'},
    {game:'lacuna', w:'orelha', ops:['testa','boca']},
    {game:'ordem', prompt:'Ponha a consagração em ordem.', items:['Lavados com água','Vestidos com as vestes santas','Ungidos com azeite','O sangue na orelha, na mão e no pé','Sete dias à porta da tenda'], ref:'Lv 8:6-35', done:'Lavados, vestidos, ungidos e marcados pelo sangue: só assim serviam diante de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A glória e o fogo estranho', ref:'Lv 9:22 – 10:3', bg:'tabernaculo', cue:'sonho', flags:{gloria:true, gente:[{...MOI, x:110},{...ARAO, x:160}]},
   hot:[{n:'gloria-povo',x:270,y:230,label:'Jubilaram'}], beats:[
    {nar:'A glória do Senhor apareceu a todo o povo, e saiu fogo de diante do Senhor e consumiu o holocausto sobre o altar. Vendo isso, todo o povo jubilou e caiu sobre o seu rosto.', ref:'Lv 9:23-24'},
    {game:'texto', q:'Como o povo reagiu quando o fogo saiu de diante do Senhor?', ops:['Jubilou e caiu sobre o rosto','Fugiu do arraial','Ficou indiferente'], ref:'Lv 9:24', tip:'Alegria e reverência juntas.'},
    {nar:'Mas Nadabe e Abiú trouxeram fogo estranho, que o Senhor não lhes ordenara; e saiu fogo de diante do Senhor e os consumiu.', ref:'Lv 10:1-2'},
    {who:'Moisés', t:'Isto é o que o Senhor falou, dizendo: Serei santificado naqueles que se cheguem a mim e serei glorificado diante de todo o povo.', ref:'Lv 10:3'},
    {game:'lacuna', w:'santificado', ops:['esquecido','servido']},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Santos sereis', ref:'Lv 11:44-45; 19:1-18', bg:'arraial', cue:'abraao', flags:{gente:[{...MOI, x:200}, ...POVO]},
   hot:[{n:'santidade-proximo',x:200,y:250,label:'Santo e próximo'}], beats:[
    {who:'O Senhor', t:'Santos sereis, porque eu, o Senhor, vosso Deus, sou santo.', ref:'Lv 19:2'},
    {game:'lacuna', w:'santo', ops:['forte','rico']},
    {nar:'Não segarás totalmente os cantos do teu campo, mas os deixarás ao pobre e ao estrangeiro. Não furtareis, nem mentireis. Não reterás o salário do jornaleiro até a manhã.', ref:'Lv 19:9-13'},
    {who:'O Senhor', t:'Não te vingarás, nem guardarás ira contra os filhos do teu povo; mas amarás o teu próximo como a ti mesmo. Eu sou o Senhor.', ref:'Lv 19:18'},
    {game:'texto', q:'Segundo Levítico 19, o que fazia parte de ser santo?', ops:['Amar o próximo, cuidar do pobre e não mentir','Só oferecer sacrifícios','Afastar-se de todos'], ref:'Lv 19:9-18', tip:'A santidade aparece no campo, no salário e na língua.'},
    {game:'quem', ops:['O Senhor','Moisés'], ref:'Lv 10; 19', done:'Moisés repete o que o Senhor disse: Deus é santo, e o seu povo também deve ser.', items:[
      {t:'Serei santificado naqueles que se cheguem a mim.', who:'Moisés', ref:'Lv 10:3'},
      {t:'Santos sereis, porque eu sou santo.', who:'O Senhor', ref:'Lv 19:2'},
      {t:'Amarás o teu próximo como a ti mesmo.', who:'O Senhor', ref:'Lv 19:18'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Santos sereis, porque eu, o Senhor, vosso Deus, sou santo', ref:'Lv 19:2'}
  ]}
 ],
 notes:{
  'orelha-polegar':{tipo:'teo', t:'Orelha, mão e pé', p:['O sangue na orelha, na mão e no pé direitos (Lv 8:23-24) dizia que tudo no sacerdote pertencia a Deus: o que ele ouvia, o que fazia e por onde andava. E tudo era tocado primeiro pelo sangue.','Mackintosh observa que todos estavam diante de Deus no valor do mesmo sacrifício. Pedro diz que os crentes são sacerdócio santo, para oferecer sacrifícios espirituais agradáveis a Deus por Jesus Cristo (1Pe 2:5,9). Fomos lavados, santificados e justificados em nome do Senhor Jesus (1Co 6:11).'], src:'Lv 8; Êx 29:20; 1Pe 2:5,9; Ap 1:5-6.'},
  'gloria-povo':{tipo:'teo', t:'Jubilaram e caíram', p:['Quando o primeiro culto foi oferecido do jeito que Deus mandou, a glória apareceu e o fogo do Senhor consumiu o sacrifício (Lv 9:23-24). O povo jubilou e caiu com o rosto em terra: alegria e reverência juntas.','Logo depois, o fogo estranho de Nadabe e Abiú mostra o contrário: chegar a Deus do próprio jeito. Hebreus resume: sirvamos a Deus agradavelmente, com reverência e piedade, porque o nosso Deus é um fogo consumidor (Hb 12:28-29).'], src:'Lv 9:22 – 10:3; Hb 12:28-29.'},
  'santidade-proximo':{tipo:'teo', t:'Santo e próximo', p:['Santo quer dizer separado para Deus. Em Levítico 19, a santidade não fica no tabernáculo: vai para o campo (deixar espigas para o pobre), para o salário, para a língua e para o coração (não guardar ira).','Jesus chamou Levítico 19:18 de o segundo grande mandamento, semelhante ao primeiro (Mt 22:39). E Pedro cita Levítico: sede santos, porque eu sou santo (1Pe 1:15-16). Mackintosh diz que é, de todos os modos, digno de Deus que o seu povo seja santo.'], src:'Lv 11:44-45; 19:1-18; Mt 22:37-40; 1Pe 1:15-16.'}
 },
 endTitle:'Santos sereis', endText:'Arão e seus filhos foram lavados, vestidos, ungidos e marcados pelo sangue. A glória apareceu, mas o fogo estranho foi julgado. E Deus disse ao povo: santos sereis, porque eu sou santo; amarás o teu próximo como a ti mesmo.',
 events:[['Arão é ungido','Lv 8:12'],['O sangue na orelha, na mão e no pé','Lv 8:23'],['A glória aparece ao povo','Lv 9:23'],['O fogo estranho de Nadabe e Abiú','Lv 10:1'],['Santos sereis','Lv 19:2'],['Amarás o teu próximo como a ti mesmo','Lv 19:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Sede santos, porque eu sou santo.','1Pe 1:16'],['Vós sois a geração eleita, o sacerdócio real, a nação santa.','1Pe 2:9'],['O segundo, semelhante a este, é: Amarás o teu próximo como a ti mesmo.','Mt 22:39']]},
 promessa:{t:'Deus mesmo santifica o seu povo', ref:'Lv 20:8; 1Ts 5:23-24'},
 versiculo:{v:'Santos sereis, porque eu, o Senhor, vosso Deus, sou santo', ref:'Lv 19:2'},
 conversa:['Onde Moisés pôs o sangue na consagração dos sacerdotes, e por quê? (Lv 8:23-24)','Qual foi o pecado de Nadabe e Abiú? (Lv 10:1-3)','Como Levítico 19 mostra a santidade no dia a dia? (Lv 19:9-18)'],
 read:'Leiam Levítico 19:1-18 e 1 Pedro 1:13-19. Perguntem: o que significa ser santo hoje?',
 estudo:{
  leitura:'Levítico 8–11; 19; 1 Pedro 1:13-19; 2:4-10; Mateus 22:34-40',
  interpretar:[
   {q:'Segundo 1 Pedro 2:9, quem são hoje o "sacerdócio real"?',
    ops:['Todos os que creem em Cristo','Somente os descendentes de Levi','Somente os líderes da igreja'],
    com:'Vós sois a geração eleita, o sacerdócio real, a nação santa (1Pe 2:9). Todo crente, lavado pelo sangue de Cristo, tem acesso a Deus para oferecer sacrifícios espirituais: louvor, oração, boas obras (Hb 13:15-16). O sacerdócio de Arão apontava para isso.', refs:'Êx 19:6; 1Pe 2:5,9; Ap 1:5-6'},
   {q:'O que o fogo estranho de Nadabe e Abiú ensina sobre o culto?',
    com:'Que Deus não é cultuado do jeito que achamos bom, mas do jeito que ele mandou. Serei santificado naqueles que se cheguem a mim (Lv 10:3). Hoje, chegamos a Deus pelo único caminho que ele abriu: Cristo (Jo 14:6). O culto agradável é com reverência e piedade (Hb 12:28).', refs:'Lv 10:1-3; Jo 4:23-24; 14:6; Hb 12:28-29'},
   {q:'Jesus disse que Levítico 19:18 é o segundo grande mandamento. Quem é o "próximo" na parábola do bom samaritano?',
    ops:['Quem precisa de ajuda no caminho, seja quem for','Quem mora na mesma rua e professa a mesma fé','Quem já nos fez algum bem e merece ser ajudado'],
    com:'Um intérprete da lei perguntou: quem é o meu próximo? Jesus contou a parábola do samaritano e terminou: vai e faze da mesma maneira (Lc 10:29-37). A santidade de Levítico 19 incluía até o estrangeiro (Lv 19:33-34).', refs:'Lv 19:18,33-34; Lc 10:25-37'}
  ],
  comparar:{t:'santidade', passagens:[
    {ref:'Lv 19:2', t:'Santos sereis, porque eu, o Senhor, vosso Deus, sou santo.'},
    {ref:'Hb 10:10', t:'Temos sido santificados pela oblação do corpo de Jesus Cristo, feita uma vez.'},
    {ref:'1Pe 1:15-16', t:'Sede vós também santos em toda a vossa maneira de viver.'}],
   q:'O que essas passagens mostram sobre ser santo?',
   com:'Deus é santo e chama o seu povo à santidade. Em Cristo, o crente já foi santificado, separado para Deus pelo sacrifício dele. E por isso é chamado a viver de modo santo no dia a dia. A santidade é dom e também caminho.'},
  cristo:'Arão foi lavado, vestido, ungido e marcado pelo sangue para servir. Cristo é o Sumo Sacerdote santo, inocente e imaculado (Hb 7:26). Ele nos lava com o seu sangue e nos faz sacerdotes para Deus (Ap 1:5-6). Ele nos santificou pela oblação do seu corpo (Hb 10:10) e cumpriu a lei do amor: amou o Pai de todo o coração e o próximo como a si mesmo, até a cruz.',
  aplicar:['Orelha, mão e pé: o que você ouve, faz e por onde anda pertence a Deus? Escolha uma dessas áreas para consagrar esta semana.','Levítico 19:9-10 mandava deixar espigas para o pobre. Que "canto do seu campo" você pode deixar para alguém necessitado?']
 }});

/* ===================== As festas do Senhor (Lv 23; 25) ===================== */
CAPS.push({...ERA, id:'festas', title:'As festas do Senhor', ref:'Lv 23; 25',
 scenes:[
  {place:'As solenidades do Senhor', ref:'Lv 23:1-14', bg:'tabernaculo', cue:'alianca', flags:{gente:[{...MOI, x:110}, {id:'povo',nm:'Israelita',r:'laC',x:60}]},
   hot:[{n:'festas-cal',x:270,y:270,label:'O calendário das festas'}], beats:[
    {who:'O Senhor', t:'As solenidades do Senhor, que convocareis, serão santas convocações; estas são as minhas solenidades.', ref:'Lv 23:2'},
    {game:'lacuna', w:'solenidades', ops:['batalhas','colheitas']},
    {nar:'Primeiro o sábado; depois, no primeiro mês, a Páscoa, os sete dias dos pães asmos e as primícias, quando o primeiro molho da colheita era movido diante do Senhor.', ref:'Lv 23:3-11'},
    {game:'texto', q:'O que era oferecido na festa das primícias?', ops:['O primeiro molho da colheita','O último cordeiro do rebanho','O ouro do templo'], ref:'Lv 23:10-11', tip:'O começo da colheita era de Deus.'},
    {explore:'Toque no ponto e depois em cada festa do calendário.', minHot:1}
  ]},
  {place:'Pentecostes, trombetas e expiação', ref:'Lv 23:15-32', bg:'cevada', cue:'sonho', flags:{feixes:true, gente:[{id:'ceifeiro',nm:'Ceifeiro',r:'laD',x:150},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:240}]},
   hot:[{n:'primicias-cristo',x:300,y:270,label:'Primícias e Pentecostes'}], beats:[
    {nar:'Contariam sete semanas completas desde as primícias, cinquenta dias, e ofereceriam dois pães, primícias ao Senhor.', ref:'Lv 23:15-17'},
    {game:'lacuna', w:'cinquenta', ops:['quarenta','sete']},
    {nar:'Quando segassem a sega, não acabariam de segar os cantos do campo: seriam para o pobre e para o estrangeiro.', ref:'Lv 23:22'},
    {nar:'No sétimo mês: o dia das trombetas, e aos dez do mês o Dia da Expiação, em que afligiriam a sua alma.', ref:'Lv 23:24-27'},
    {game:'texto', q:'Quantos dias depois das primícias vinha a festa das semanas?', ops:['Cinquenta dias','Sete dias','Quarenta dias'], ref:'Lv 23:16', tip:'Em grego, Pentecostes quer dizer "quinquagésimo".'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Tendas e jubileu', ref:'Lv 23:33-43; 25:8-23', bg:'tendas', cue:'abraao', flags:{gente:POVO},
   hot:[{n:'jubileu',x:200,y:250,label:'Ano de jubileu'}], beats:[
    {nar:'Sete dias habitariam em tendas, alegrando-se perante o Senhor, para que as gerações soubessem que Deus fez o povo habitar em tendas quando o tirou do Egito.', ref:'Lv 23:40-43'},
    {nar:'A cada cinquenta anos, no Dia da Expiação, se tocaria a trombeta do jubileu, e se apregoaria liberdade na terra a todos os seus moradores: cada um voltaria à sua possessão.', ref:'Lv 25:9-10'},
    {game:'lacuna', w:'liberdade', ops:['guerra','fome']},
    {who:'O Senhor', t:'A terra não se venderá em perpetuidade, porque a terra é minha; pois vós sois estrangeiros e peregrinos comigo.', ref:'Lv 25:23'},
    {game:'ordem', prompt:'Ponha as festas na ordem do ano.', items:['A Páscoa','Os pães asmos','As primícias','Pentecostes','As trombetas','O Dia da Expiação','As tendas'], ref:'Lv 23', done:'Da Páscoa às tendas: da cruz à alegria final.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Apregoareis liberdade na terra a todos os seus moradores', ref:'Lv 25:10'}
  ]}
 ],
 notes:{
  'festas-cal':{tipo:'teo', t:'O calendário das festas', p:['Toque em cada festa da figura. Levítico 23 começa pelo sábado e segue a ordem do ano: Páscoa, pães asmos, primícias e Pentecostes na primavera; trombetas, expiação e tendas no sétimo mês.','Paulo diz que as festas eram sombra das coisas futuras, mas o corpo é de Cristo (Cl 2:16-17). Mackintosh vê nelas o plano de Deus: a cruz (Páscoa), a ressurreição (primícias), o Espírito (Pentecostes) e o futuro (trombetas, expiação e tendas).'], src:'Lv 23; Cl 2:16-17.'},
  'primicias-cristo':{tipo:'teo', t:'Primícias e Pentecostes', p:['As primícias eram oferecidas no dia seguinte ao sábado (Lv 23:11): Cristo ressuscitou no primeiro dia da semana e foi feito as primícias dos que dormem (1Co 15:20).','Cinquenta dias depois, no Pentecostes, o Espírito desceu e três mil pessoas creram (At 2:1,41). Os dois pães, feitos com fermento, mostram um povo ainda imperfeito, mas aceito, judeus e gentios num só corpo (Ef 2:14-16).'], src:'Lv 23:9-21; 1Co 15:20-23; At 2; Ef 2:14-16.'},
  jubileu:{tipo:'teo', t:'Ano de jubileu', p:['A cada cinquenta anos, as dívidas de terra eram desfeitas, e os escravos hebreus voltavam livres às suas famílias (Lv 25:10,39-41). A trombeta do jubileu soava no Dia da Expiação: a liberdade começava pela expiação.','Na sinagoga de Nazaré, Jesus leu Isaías 61: o Espírito do Senhor me ungiu para apregoar liberdade aos cativos... e o ano aceitável do Senhor. E disse: hoje se cumpriu esta Escritura (Lc 4:18-21).'], src:'Lv 25:8-55; Is 61:1-2; Lc 4:16-21.'}
 },
 endTitle:'As solenidades do Senhor', endText:'Deus deu ao seu povo um calendário de festas: o sábado, a Páscoa, os pães asmos, as primícias, Pentecostes, as trombetas, a expiação e as tendas, e a cada cinquenta anos o jubileu da liberdade.',
 events:[['O sábado','Lv 23:3'],['A Páscoa e os pães asmos','Lv 23:5-6'],['As primícias','Lv 23:10'],['Pentecostes','Lv 23:16'],['Trombetas, expiação e tendas','Lv 23:24-34'],['O jubileu da liberdade','Lv 25:10']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ninguém vos julgue pelo comer, ou pelo beber, ou por causa dos dias de festa... que são sombras das coisas futuras, mas o corpo é de Cristo.','Cl 2:16-17'],['Agora Cristo ressuscitou dos mortos e foi feito as primícias dos que dormem.','1Co 15:20'],['O Espírito do Senhor... me enviou a apregoar liberdade aos cativos.','Lc 4:18']]},
 promessa:{t:'O ano aceitável do Senhor: liberdade para os cativos', ref:'Lv 25:10; Lc 4:18-19'},
 versiculo:{v:'Apregoareis liberdade na terra a todos os seus moradores', ref:'Lv 25:10'},
 conversa:['Quais são as festas de Levítico 23, na ordem? (Lv 23)','O que aconteceu no dia de Pentecostes depois da ressurreição? (At 2:1-4)','O que acontecia no ano do jubileu? (Lv 25:10)'],
 read:'Leiam Levítico 23:4-22 e 1 Coríntios 15:20-23. Perguntem: como as festas da primavera se cumpriram em Cristo?',
 estudo:{
  leitura:'Levítico 23; 25:8-55; Colossenses 2:16-17; 1 Coríntios 5:7-8; 15:20-23; Atos 2:1-41; Lucas 4:16-21',
  interpretar:[
   {q:'Segundo Colossenses 2:16-17, o que eram as festas?',
    ops:['Sombras das coisas futuras; o corpo é de Cristo','Regras que o cristão precisa guardar para ser salvo','Costumes sem sentido'],
    com:'Ninguém vos julgue... por causa dos dias de festa... que são sombras das coisas futuras, mas o corpo é de Cristo (Cl 2:16-17). As festas apontavam para Cristo. Paulo aplica a Páscoa e os pães asmos à vida cristã: Cristo, nossa páscoa, foi sacrificado; celebremos com os asmos da sinceridade e da verdade (1Co 5:7-8).', refs:'Cl 2:16-17; 1Co 5:7-8'},
   {q:'Como as festas da primavera (Páscoa, primícias, Pentecostes) se cumpriram?',
    com:'Jesus morreu na Páscoa, o Cordeiro de Deus. Ressuscitou no dia seguinte ao sábado, as primícias dos que dormem (1Co 15:20). Cinquenta dias depois, no Pentecostes, o Espírito desceu (At 2). A ordem do calendário de Levítico 23 se cumpriu ao pé da letra. Muitos intérpretes veem nas festas do outono o que ainda está por vir.', refs:'Lv 23:5-21; Jo 19:14; 1Co 15:20; At 2:1-4'},
   {q:'Em Lucas 4:18-21, que texto Jesus leu e disse que se cumpria nele?',
    ops:['Isaías 61, que fala de apregoar liberdade aos cativos','Êxodo 20, que traz os dez mandamentos dados a Moisés','Salmo 23, que fala do Senhor como pastor das ovelhas'],
    com:'O Espírito do Senhor é sobre mim... para apregoar liberdade aos cativos... e anunciar o ano aceitável do Senhor (Lc 4:18-19). Isaías usa a linguagem do jubileu (Lv 25:10). Jesus diz: hoje se cumpriu esta Escritura. Ele é o jubileu de Deus: a liberdade dos que estavam presos ao pecado.', refs:'Lv 25:10; Is 61:1-2; Lc 4:16-21'}
  ],
  comparar:{t:'primícias', passagens:[
    {ref:'Lv 23:10-11', t:'O primeiro molho da colheita é movido perante o Senhor, no dia seguinte ao sábado.'},
    {ref:'1Co 15:20', t:'Cristo ressuscitou dos mortos e foi feito as primícias dos que dormem.'},
    {ref:'Tg 1:18', t:'Ele nos gerou pela palavra da verdade, para que fôssemos como primícias das suas criaturas.'}],
   q:'O que essas passagens mostram?',
   com:'O primeiro molho garantia a colheita inteira. A ressurreição de Cristo é as primícias: garante a ressurreição de todos os que são dele. E os crentes também são primícias, o começo da nova criação.'},
  cristo:'As festas de Levítico 23 eram sombras, e o corpo é de Cristo (Cl 2:17). Ele é a nossa Páscoa (1Co 5:7) e ressuscitou como as primícias dos que dormem (1Co 15:20). Enviou o Espírito no Pentecostes. Ele é também o jubileu de Deus, que apregoa liberdade aos cativos (Lc 4:18). E a festa das tendas aponta para o dia em que Deus habitará com o seu povo para sempre (Ap 21:3).',
  aplicar:['Que "festa" de Levítico 23 mais fala com você sobre Jesus? Escreva por quê.','O jubileu era liberdade e recomeço. De que você precisa ser liberto, e o que Cristo diz sobre isso em Lucas 4:18?']
 }});

/* ===================== O acampamento e a bênção (Nm 1–10) ===================== */
CAPS.push({...ERA, id:'acampamento', title:'O acampamento e a bênção', ref:'Nm 1–10',
 scenes:[
  {place:'Cada um junto à sua bandeira', ref:'Nm 1:1-3; 2:1-34', bg:'arraial', cue:'abraao', flags:{gente:[{...MOI, x:160},{...ARAO, x:230}]},
   hot:[{n:'acampamento',x:280,y:280,label:'As tribos ao redor'}], beats:[
    {nar:'No deserto do Sinai, Moisés e Arão contaram todos os que podiam sair à guerra em Israel, segundo as casas de seus pais.', ref:'Nm 1:1-3'},
    {who:'O Senhor', t:'Os filhos de Israel assentarão as suas tendas, cada um junto à sua bandeira; ao redor, defronte da tenda da congregação.', ref:'Nm 2:2'},
    {game:'lacuna', w:'bandeira', ops:['fogueira','árvore']},
    {nar:'Judá acampava ao oriente, Rúben ao sul, Efraim ao ocidente e Dã ao norte; os levitas, ao redor do tabernáculo, no meio do arraial.', ref:'Nm 2:3-31; 1:50-53'},
    {game:'texto', q:'O que ficava no centro do acampamento?', ops:['O tabernáculo, cercado pelos levitas','A tenda de Moisés','O gado'], ref:'Nm 2:2,17', tip:'Tudo girava em torno da presença de Deus.'},
    {explore:'Toque no ponto e depois em cada campo da figura.', minHot:1}
  ]},
  {place:'A bênção sacerdotal', ref:'Nm 6:22-27', bg:'tabernaculo', cue:'alianca', flags:{gente:[{...ARAO, x:160}, {id:'povo',nm:'Israelita',r:'laC',x:60}]},
   hot:[{n:'bencao-arao',x:270,y:260,label:'Porão o meu nome'}], beats:[
    {who:'O Senhor', t:'O Senhor te abençoe e te guarde; o Senhor faça resplandecer o seu rosto sobre ti e tenha misericórdia de ti; o Senhor sobre ti levante o seu rosto e te dê a paz.', ref:'Nm 6:24-26'},
    {game:'lacuna', w:'paz', ops:['força','terra']},
    {nar:'Assim porão o meu nome sobre os filhos de Israel, e eu os abençoarei.', ref:'Nm 6:27'},
    {game:'texto', q:'Quantas vezes o nome do Senhor aparece na bênção de Arão?', ops:['Três vezes','Uma vez','Sete vezes'], ref:'Nm 6:24-26', tip:'Conte "o Senhor" em cada linha.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Segundo o dito do Senhor', ref:'Nm 9:15 – 10:36', bg:'tabernaculo', cue:'sonho', flags:{gloria:true, noite:true, gente:[{...MOI, x:110}]},
   hot:[{n:'nuvem-guia',x:270,y:220,label:'A nuvem guiava'}], beats:[
    {nar:'De dia a nuvem cobria o tabernáculo, e de noite havia sobre ele como uma aparência de fogo. Quando a nuvem se alçava, o povo partia; e onde a nuvem parava, ali acampavam.', ref:'Nm 9:15-17'},
    {nar:'Segundo o dito do Senhor se alojavam, e segundo o dito do Senhor partiam.', ref:'Nm 9:23'},
    {game:'lacuna', w:'dito', ops:['gosto','medo']},
    {who:'Moisés', t:'Levanta-te, Senhor, e dissipados sejam os teus inimigos, e fujam diante de ti os que te odeiam.', ref:'Nm 10:35'},
    {game:'quem', ops:['O Senhor','Moisés'], ref:'Nm 2–10', done:'O Senhor organiza, abençoa e guia; Moisés ora para que ele vá à frente.', items:[
      {t:'Cada um junto à sua bandeira.', who:'O Senhor', ref:'Nm 2:2'},
      {t:'O Senhor te abençoe e te guarde.', who:'O Senhor', ref:'Nm 6:24'},
      {t:'Levanta-te, Senhor, e dissipados sejam os teus inimigos.', who:'Moisés', ref:'Nm 10:35'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor te abençoe e te guarde', ref:'Nm 6:24'}
  ]}
 ],
 notes:{
  acampamento:{tipo:'teo', t:'As tribos ao redor', p:['Toque em cada campo da figura. As doze tribos acampavam em quatro grupos de três, cada uma junto à sua bandeira, e todas voltadas para o tabernáculo no centro (Nm 2:2).','Mackintosh diz que Cristo é o estandarte para tudo: Deus deu a genealogia e deu a bandeira. O povo de Deus é organizado ao redor da presença de Deus. Jesus prometeu: onde estiverem dois ou três reunidos em meu nome, aí estou eu no meio deles (Mt 18:20).'], src:'Nm 1–2; Mt 18:20; Ap 21:3,12-13.'},
  'bencao-arao':{tipo:'teo', t:'Porão o meu nome', p:['A bênção sacerdotal tem três linhas, cada uma com o nome do Senhor: guardar, fazer resplandecer o rosto e dar a paz (Nm 6:24-26). Deus mesmo diz: eu os abençoarei (Nm 6:27).','O rosto de Deus resplandece sobre o seu povo em Cristo: Deus resplandeceu em nosso coração, para iluminação do conhecimento da glória de Deus, na face de Jesus Cristo (2Co 4:6). E Jesus, ao subir aos céus, levantou as mãos e abençoou os discípulos (Lc 24:50-51).'], src:'Nm 6:22-27; Sl 67:1; 2Co 4:6; Lc 24:50-51.'},
  'nuvem-guia':{tipo:'teo', t:'A nuvem guiava', p:['Às vezes a nuvem ficava dois dias, um mês ou um ano; o povo não decidia: segundo o dito do Senhor partiam (Nm 9:22-23). Era uma escola de dependência diária.','Mackintosh lembra que o crente também anda guiado pelo Senhor, não pelo próprio relógio. Todos os que são guiados pelo Espírito de Deus, esses são filhos de Deus (Rm 8:14). Moisés orava ao partir: levanta-te, Senhor (Nm 10:35), palavras que o Salmo 68:1 repete.'], src:'Nm 9:15-23; 10:33-36; Sl 68:1; Rm 8:14.'}
 },
 endTitle:'O Senhor te abençoe', endText:'No Sinai, o povo foi contado e organizado ao redor do tabernáculo, cada tribo junto à sua bandeira. Arão recebeu a bênção para pôr o nome do Senhor sobre o povo, e a nuvem os guiava: segundo o dito do Senhor partiam.',
 events:[['O povo é contado no Sinai','Nm 1:1-3'],['As tribos ao redor do tabernáculo','Nm 2:2'],['A bênção de Arão','Nm 6:24-26'],['A nuvem sobre o tabernáculo','Nm 9:15'],['Segundo o dito do Senhor partiam','Nm 9:23'],['Levanta-te, Senhor','Nm 10:35']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Onde estiverem dois ou três reunidos em meu nome, aí estou eu no meio deles.','Mt 18:20'],['Todos os que são guiados pelo Espírito de Deus, esses são filhos de Deus.','Rm 8:14'],['Levantando as suas mãos, os abençoou.','Lc 24:50']]},
 promessa:{t:'O Senhor abençoa, guarda e dá a paz ao seu povo', ref:'Nm 6:24-26'},
 versiculo:{v:'O Senhor te abençoe e te guarde', ref:'Nm 6:24'},
 conversa:['O que ficava no centro do acampamento de Israel? (Nm 2:2)','O que a bênção de Arão pede ao Senhor? (Nm 6:24-26)','Como o povo sabia quando partir? (Nm 9:17-23)'],
 read:'Leiam Números 6:22-27 e 9:15-23. Perguntem: o que significa ser guiado por Deus "segundo o seu dito"?',
 estudo:{
  leitura:'Números 1–2; 6:22-27; 9:15 – 10:36; Salmo 67; Romanos 8:14; 2 Coríntios 4:6',
  interpretar:[
   {q:'Por que o tabernáculo ficava no centro do acampamento?',
    ops:['Porque a presença de Deus era o centro da vida do povo','Porque ali o terreno era mais plano e mais fácil de vigiar','Porque Moisés queria morar perto de todas as tribos'],
    com:'Cada tribo acampava defronte da tenda da congregação (Nm 2:2). Tudo girava em torno da presença de Deus. A igreja também é edificada ao redor de Cristo, a pedra angular, para morada de Deus no Espírito (Ef 2:20-22).', refs:'Nm 2:2,17; Ef 2:20-22'},
   {q:'O que significa o Senhor "fazer resplandecer o seu rosto" sobre alguém (Nm 6:25)?',
    com:'É o favor e a atenção amorosa de Deus, como um pai que olha com alegria para o filho. O contrário é Deus esconder o rosto (Sl 13:1). Em Cristo, o rosto de Deus brilha sobre nós: vemos a glória de Deus na face de Jesus Cristo (2Co 4:6), e não há mais condenação para os que estão nele (Rm 8:1).', refs:'Nm 6:24-26; Sl 67:1; 80:3; 2Co 4:6'},
   {q:'O que Números 9:23 ensina sobre a direção de Deus?',
    ops:['O povo partia e parava segundo o dito do Senhor','O povo votava, e a maioria decidia o caminho','Moisés olhava as estrelas e marcava a partida'],
    com:'Segundo o dito do Senhor se alojavam, e segundo o dito do Senhor partiam (Nm 9:23). O povo não tinha o mapa, tinha o Guia. Para o crente, a direção vem da Palavra e do Espírito: lâmpada para os meus pés é a tua palavra (Sl 119:105).', refs:'Nm 9:15-23; Sl 119:105; Rm 8:14'}
  ],
  comparar:{t:'o rosto de Deus', passagens:[
    {ref:'Nm 6:25', t:'O Senhor faça resplandecer o seu rosto sobre ti.'},
    {ref:'Sl 80:3', t:'Faze resplandecer o teu rosto, e seremos salvos.'},
    {ref:'2Co 4:6', t:'A glória de Deus na face de Jesus Cristo.'}],
   q:'O que essas passagens mostram?',
   com:'A bênção de Arão vira oração nos Salmos e se cumpre em Cristo. O rosto de Deus que o povo pedia para ver brilhar se mostrou na face de Jesus. Nele somos abençoados com toda a bênção espiritual (Ef 1:3).'},
  cristo:'O acampamento girava em torno da presença de Deus, e Cristo é o centro do seu povo (Mt 18:20). Arão punha o nome do Senhor sobre o povo; Jesus subiu aos céus abençoando os seus (Lc 24:50-51) e intercede por eles. A nuvem guiava Israel, e o Espírito de Cristo guia os filhos de Deus (Rm 8:14). Em Jesus, o Senhor faz resplandecer o seu rosto sobre nós.',
  aplicar:['Ore Números 6:24-26 por alguém da sua família hoje, dizendo o nome da pessoa.','Em que decisão você precisa esperar a "nuvem se levantar", em vez de correr na frente de Deus?']
 }});

/* ===================== Corá e a vara de Arão (Nm 16–17) ===================== */
CAPS.push({...ERA, id:'core', title:'Corá e a vara que floresceu', ref:'Nm 16–17',
 scenes:[
  {place:'Basta-vos!', ref:'Nm 16:1-11', bg:'arraial', cue:'luto', flags:{gente:[{...MOI, x:120},{...ARAO, x:170},{id:'core',nm:'Corá',r:'laB',x:260}]},
   hot:[{n:'rebeliao',x:280,y:280,label:'A rebelião'}], beats:[
    {nar:'Corá, levita, com Datã, Abirão e duzentos e cinquenta príncipes da congregação, se levantou contra Moisés e Arão.', ref:'Nm 16:1-2'},
    {who:'Corá', t:'Basta-vos! Pois que toda a congregação é santa, e o Senhor está no meio deles; por que, pois, vos elevais sobre a congregação do Senhor?', ref:'Nm 16:3'},
    {game:'texto', q:'Do que Corá acusou Moisés e Arão?', ops:['De se elevarem sobre a congregação','De roubarem o ouro','De terem fugido do Egito'], ref:'Nm 16:3', tip:'Ele queria o sacerdócio para si (Nm 16:10).'},
    {who:'Moisés', t:'Amanhã pela manhã o Senhor fará saber quem é seu e quem é o santo, e o fará chegar a si.', ref:'Nm 16:5'},
    {game:'lacuna', w:'santo', ops:['rico','forte']},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Entre os mortos e os vivos', ref:'Nm 16:31-50', bg:'tabernaculo', cue:'sonho', flags:{gente:[{...ARAO, x:200}]},
   hot:[{n:'entre-vivos',x:270,y:250,label:'O incensário'}], beats:[
    {nar:'A terra abriu a sua boca e tragou Corá, Datã e Abirão; e saiu fogo do Senhor e consumiu os duzentos e cinquenta homens que ofereciam o incenso.', ref:'Nm 16:31-35'},
    {nar:'No dia seguinte o povo murmurou de novo, e começou uma praga. Arão tomou o incensário, correu ao meio da congregação e fez expiação pelo povo.', ref:'Nm 16:41-47'},
    {nar:'E estava em pé entre os mortos e os viventes; e cessou a praga.', ref:'Nm 16:48'},
    {game:'lacuna', w:'viventes', ops:['soldados','anjos']},
    {game:'texto', q:'O que fez a praga parar?', ops:['Arão, com o incensário, entre os mortos e os vivos','O povo fugiu do arraial','Moisés quebrou as tábuas'], ref:'Nm 16:47-48', tip:'O sacerdote se pôs no meio.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A vara que floresceu', ref:'Nm 17:1-13', bg:'tabernaculo', cue:'alianca', flags:{gente:[{...MOI, x:120},{...ARAO, x:170}]},
   hot:[{n:'vara-arao',x:270,y:270,label:'Flores, renovos e amêndoas'}], beats:[
    {nar:'Moisés pôs doze varas, uma de cada tribo, perante o Senhor, na tenda do Testemunho; e na vara de Levi estava escrito o nome de Arão.', ref:'Nm 17:2-7'},
    {nar:'No dia seguinte, eis que a vara de Arão florescia: produzira flores, brotara renovos e dera amêndoas.', ref:'Nm 17:8'},
    {game:'lacuna', w:'amêndoas', ops:['espinhos','tâmaras']},
    {game:'quem', ops:['Corá','Moisés','O Senhor'], ref:'Nm 16–17', done:'Corá quis o lugar que Deus não lhe deu; o Senhor mostrou quem ele escolheu.', items:[
      {t:'Por que vos elevais sobre a congregação do Senhor?', who:'Corá', ref:'Nm 16:3'},
      {t:'Amanhã o Senhor fará saber quem é seu.', who:'Moisés', ref:'Nm 16:5'},
      {t:'A vara do homem que eu escolher florescerá.', who:'O Senhor', ref:'Nm 17:5'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E estava em pé entre os mortos e os viventes; e cessou a praga', ref:'Nm 16:48'}
  ]}
 ],
 notes:{
  rebeliao:{tipo:'teo', t:'A rebelião', p:['Corá usou uma verdade, "toda a congregação é santa", para justificar um orgulho: queria o sacerdócio que Deus tinha dado a Arão (Nm 16:3,10). Moisés respondeu: o Senhor mostrará quem é seu (Nm 16:5).','Judas lembra a "contradição de Corá" entre os perigos para a igreja (Jd 11). O ministério é dom de Deus, não conquista. E ninguém toma para si esta honra, senão o que é chamado por Deus, como Arão (Hb 5:4).'], src:'Nm 16:1-11; Hb 5:4-5; Jd 11.'},
  'entre-vivos':{tipo:'teo', t:'Entre os mortos e os vivos', p:['Arão correu com o incensário para o meio do povo que murmurava contra ele, e se pôs entre os mortos e os viventes (Nm 16:47-48). O sacerdote que eles rejeitaram foi quem os salvou.','Mackintosh vê aqui o tipo de alguém maior que Arão, que fez expiação plena pelo seu povo. Cristo intercede pelos que o rejeitavam: Pai, perdoa-lhes (Lc 23:34). Ele vive sempre para interceder (Hb 7:25).'], src:'Nm 16:41-50; Lc 23:34; Hb 7:24-27.'},
  'vara-arao':{tipo:'teo', t:'Flores, renovos e amêndoas', p:['Uma vara seca deu, numa noite, flores, brotos e frutos (Nm 17:8): vida saindo do que estava morto. Deus confirmou assim o sacerdócio de Arão, e a vara ficou guardada diante do Testemunho (Nm 17:10; Hb 9:4).','Mackintosh diz que Arão foi chamado por Deus, e isso lhe bastava. O sacerdócio de Cristo também foi confirmado pela vida que sai da morte: ele foi declarado Filho de Deus em poder, pela ressurreição dos mortos (Rm 1:4), sacerdote segundo a virtude da vida incorruptível (Hb 7:16).'], src:'Nm 17:1-13; Hb 5:4-6; 7:16; 9:4; Rm 1:4.'}
 },
 endTitle:'Quem Deus escolheu', endText:'Corá e os seus se levantaram contra Moisés e Arão, e a terra os tragou. Quando o povo murmurou, Arão correu com o incensário e ficou entre os mortos e os vivos. E a vara de Arão floresceu e deu amêndoas.',
 events:[['Corá se levanta','Nm 16:1-2'],['Basta-vos!','Nm 16:3'],['A terra traga os rebeldes','Nm 16:32'],['Arão entre os mortos e os vivos','Nm 16:48'],['Doze varas diante do Senhor','Nm 17:7'],['A vara de Arão floresce','Nm 17:8']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ninguém toma para si esta honra, senão o que é chamado por Deus, como Arão.','Hb 5:4'],['Vive sempre para interceder por eles.','Hb 7:25'],['A arca... em que estava a vara de Arão, que tinha florescido.','Hb 9:4']]},
 promessa:{t:'Deus mesmo escolhe e confirma o seu Sacerdote', ref:'Nm 17:5; Hb 5:4-6'},
 versiculo:{v:'E estava em pé entre os mortos e os viventes; e cessou a praga', ref:'Nm 16:48'},
 conversa:['O que Corá queria, e como ele justificou isso? (Nm 16:3,10)','O que Arão fez quando a praga começou? (Nm 16:46-48)','O que aconteceu com a vara de Arão? (Nm 17:8)'],
 read:'Leiam Números 16:41-50 e Hebreus 7:23-27. Perguntem: em que Jesus é como Arão com o incensário, e em que é maior?',
 estudo:{
  leitura:'Números 16–17; Hebreus 5:1-10; 7:23-28; Judas 11',
  interpretar:[
   {q:'Qual era o verdadeiro problema de Corá?',
    ops:['Queria para si o sacerdócio que Deus deu a Arão','Queria voltar ao Egito para buscar a sua família','Achava que Moisés trabalhava pouco pelo povo'],
    com:'Moisés disse: ainda também procurais o sacerdócio? (Nm 16:10). Corá era levita e já servia no tabernáculo, mas não aceitou o lugar que Deus lhe deu. A rebelião contra o líder escolhido por Deus era rebelião contra o próprio Senhor (Nm 16:11).', refs:'Nm 16:8-11; Hb 5:4'},
   {q:'Por que Arão "entre os mortos e os vivos" é uma figura de Cristo?',
    com:'O povo murmurava contra Arão, e mesmo assim ele correu para salvá-lo, pondo-se entre o juízo e o povo (Nm 16:47-48). Cristo se pôs entre nós e o juízo de Deus, na cruz, intercedendo pelos que o crucificavam (Lc 23:34). E vive sempre para interceder pelos que por ele se chegam a Deus (Hb 7:25).', refs:'Nm 16:41-50; Lc 23:34; Hb 7:25'},
   {q:'O que a vara que floresceu mostrava?',
    ops:['Que Deus escolheu Arão, dando vida ao que estava morto','Que Arão era o único que sabia cuidar das plantas no deserto','Que todas as tribos podiam ter os seus próprios sacerdotes'],
    com:'Só a vara de Arão, seca como as outras, floresceu e deu fruto (Nm 17:8). Deus confirmou quem ele escolheu dando vida ao que estava morto. O sacerdócio de Cristo foi confirmado pela ressurreição: sacerdote segundo a virtude da vida incorruptível (Hb 7:16).', refs:'Nm 17:5-10; Hb 7:16; Rm 1:4'}
  ],
  comparar:{t:'o sacerdote escolhido', passagens:[
    {ref:'Nm 17:5', t:'A vara do homem que eu escolher florescerá.'},
    {ref:'Sl 110:4', t:'Tu és um sacerdote eterno, segundo a ordem de Melquisedeque.'},
    {ref:'Hb 5:5-6', t:'Cristo não se glorificou a si mesmo para se fazer sumo sacerdote.'}],
   q:'O que essas passagens mostram?',
   com:'Deus escolhe o sacerdote; ninguém toma essa honra para si. Arão foi confirmado pela vara florida; Cristo, pelo juramento de Deus e pela ressurreição. É um sacerdote eterno.'},
  cristo:'Arão, com o incensário, ficou entre os mortos e os vivos, e a praga cessou. Cristo é o Sumo Sacerdote maior: ficou entre nós e o juízo de Deus na cruz e intercedeu pelos que o rejeitavam (Lc 23:34). A vara seca que floresceu aponta para a sua ressurreição, que confirmou o seu sacerdócio para sempre (Hb 7:16, 25).',
  aplicar:['Em que você tem querido um lugar que Deus não lhe deu? Como seria aceitar com alegria o lugar onde ele o pôs?','Por quem você pode "ficar entre os mortos e os vivos" hoje, em oração?']
 }});

/* ===================== A novilha vermelha e Meribá (Nm 19–20) ===================== */
CAPS.push({...ERA, id:'meriba', title:'A novilha vermelha e Meribá', ref:'Nm 19–20',
 scenes:[
  {place:'A água da purificação', ref:'Nm 19:1-22', bg:'deserto', cue:'sonho', flags:{poco:false, agar:false, gente:[{id:'eleazar',nm:'Eleazar',r:'laE',x:150}]},
   hot:[{n:'novilha',x:250,y:270,label:'A novilha vermelha'}], beats:[
    {who:'O Senhor', t:'Dize aos filhos de Israel que te tragam uma novilha ruiva sem defeito, que não tenha mancha e sobre que não subiu jugo.', ref:'Nm 19:2'},
    {game:'lacuna', w:'jugo', ops:['sol','pó']},
    {nar:'A novilha era queimada fora do arraial, e a sua cinza guardada para a água da purificação. Quem tocasse um morto seria purificado com essa água ao terceiro e ao sétimo dia.', ref:'Nm 19:3-12'},
    {game:'texto', q:'Para que servia a cinza da novilha vermelha?', ops:['Para a água da purificação de quem tocasse um morto','Para pintar as tendas','Para fazer pão'], ref:'Nm 19:9-12', tip:'Era para o caminho no deserto, onde a morte estava por perto.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Falai à rocha', ref:'Nm 20:1-11', bg:'arraial', cue:'luto', flags:{rocha:true, gente:[{...MOI, x:200},{...ARAO, x:150}, {id:'povo',nm:'Israelita',r:'laC',x:90}]},
   hot:[{n:'rocha-duas',x:320,y:290,label:'Duas vezes'}], beats:[
    {nar:'Miriã morreu em Cades. Não havia água, e o povo contendeu de novo com Moisés.', ref:'Nm 20:1-3'},
    {who:'O Senhor', t:'Toma a vara e ajunta a congregação, tu e Arão, e falai à rocha perante os seus olhos, e dará a sua água.', ref:'Nm 20:8'},
    {game:'lacuna', w:'falai', ops:['feri','cavai']},
    {set:{rocha:true, agua:true}, nar:'Moisés disse: Ouvi agora, rebeldes, porventura tiraremos água desta rocha para vós? E feriu a rocha duas vezes com a sua vara, e saíram muitas águas.', ref:'Nm 20:10-11'},
    {game:'texto', q:'O que o Senhor tinha mandado Moisés fazer desta vez?', ops:['Falar à rocha','Ferir a rocha duas vezes','Cavar um poço'], ref:'Nm 20:8', tip:'Em Horebe, a ordem foi ferir; aqui foi outra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Porquanto não me crestes', ref:'Nm 20:12-29', bg:'deserto', cue:'luto', flags:{poco:false, agar:false, gente:[{...MOI, x:160},{...ARAO, x:230}]},
   hot:[{n:'meriba-lugar',x:270,y:260,label:'Águas de Meribá'}], beats:[
    {who:'O Senhor', t:'Porquanto não me crestes a mim, para me santificar diante dos filhos de Israel, por isso não metereis esta congregação na terra que lhes tenho dado.', ref:'Nm 20:12'},
    {game:'lacuna', w:'crestes', ops:['ouvistes','temestes']},
    {nar:'No monte Hor, Moisés despiu Arão das suas vestes e vestiu com elas a Eleazar, seu filho; e Arão morreu ali, e toda a casa de Israel o chorou trinta dias.', ref:'Nm 20:25-29'},
    {game:'quem', ops:['O Senhor','Moisés'], ref:'Nm 19–20', done:'O Senhor dá a purificação e a água; Moisés, cansado, fala com ira e fere a rocha.', items:[
      {t:'Falai à rocha perante os seus olhos.', who:'O Senhor', ref:'Nm 20:8'},
      {t:'Ouvi agora, rebeldes.', who:'Moisés', ref:'Nm 20:10'},
      {t:'Porquanto não me crestes a mim.', who:'O Senhor', ref:'Nm 20:12'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Falai à rocha perante os seus olhos, e dará a sua água', ref:'Nm 20:8'}
  ]}
 ],
 notes:{
  novilha:{tipo:'teo', t:'A novilha vermelha', p:['Mackintosh chama a novilha vermelha de um tipo próprio do deserto: no caminho, o povo tocava na morte, e Deus deu um meio de purificação sempre à mão, a água com a cinza do sacrifício já feito (Nm 19:9).','Hebreus faz a ligação: se a cinza de uma novilha santificava quanto à purificação da carne, quanto mais o sangue de Cristo purificará a vossa consciência das obras mortas (Hb 9:13-14). E João: se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar (1Jo 1:9).'], src:'Nm 19; Hb 9:13-14; 1Jo 1:7-9.'},
  'rocha-duas':{tipo:'teo', t:'Duas vezes', p:['Em Horebe, Deus mandou ferir a rocha (Êx 17:6); em Cades, mandou falar à rocha (Nm 20:8). Moisés, irado, falou de si mesmo ("tiraremos água") e feriu duas vezes. Deus deu a água assim mesmo, por graça (Nm 20:11). Mackintosh diz que Deus se deleita em ser usado e nunca se cansa de servir às necessidades do seu povo.','Se a pedra era Cristo (1Co 10:4), a figura fica clara: Cristo foi ferido uma vez, na cruz, e não precisa ser ferido de novo (Hb 9:28). Agora basta falar com ele em fé.'], src:'Êx 17:5-6; Nm 20:7-13; 1Co 10:4; Hb 9:28.'},
  'meriba-lugar':{tipo:'hist', t:'Águas de Meribá', p:['Meribá quer dizer "contenda". O nome aparece em Refidim (Êx 17:7) e de novo em Cades (Nm 20:13), por isso o texto chama este lugar de "águas de Meribá de Cades" (Nm 27:14).','Cades-Barneia costuma ser ligada a Ein el-Qudeirat, o oásis com mais água do norte do Sinai. O monte Hor, onde Arão morreu, ficava "nos termos da terra de Edom" (Nm 20:23); a localização é discutida.'], src:'Êx 17:7; Nm 20:1-13,22-29; 27:14; Sl 106:32-33.'}
 },
 endTitle:'Falai à rocha', endText:'Deus deu a água da purificação para o caminho do deserto. Em Cades, mandou Moisés falar à rocha, mas Moisés, irado, feriu-a duas vezes. A água veio por graça, mas Moisés e Arão não entrariam na terra. Arão morreu no monte Hor.',
 events:[['A novilha ruiva sem defeito','Nm 19:2'],['A água da purificação','Nm 19:9'],['Miriã morre em Cades','Nm 20:1'],['Falai à rocha','Nm 20:8'],['Moisés fere a rocha duas vezes','Nm 20:11'],['Arão morre no monte Hor','Nm 20:28']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Quanto mais o sangue de Cristo... purificará a vossa consciência das obras mortas.','Hb 9:14'],['A pedra era Cristo.','1Co 10:4'],['Cristo, oferecendo-se uma vez para tirar os pecados de muitos...','Hb 9:28']]},
 promessa:{t:'Deus purifica o seu povo no caminho e dá água por graça', ref:'Nm 19:9; 20:11; Hb 9:14'},
 versiculo:{v:'Falai à rocha perante os seus olhos, e dará a sua água', ref:'Nm 20:8'},
 conversa:['Para que servia a água com a cinza da novilha? (Nm 19:9-12)','O que Deus mandou Moisés fazer em Cades, e o que ele fez? (Nm 20:8-11)','Por que Moisés não entrou na terra? (Nm 20:12)'],
 read:'Leiam Números 20:2-13 e Hebreus 9:13-14. Perguntem: por que Cristo não precisa ser "ferido" de novo?',
 estudo:{
  leitura:'Números 19–20; Êxodo 17:1-7; Salmo 106:32-33; Hebreus 9:11-14,24-28; 1 Coríntios 10:1-4',
  interpretar:[
   {q:'Por que o pecado de Moisés em Meribá foi grave, se ele só bateu na rocha?',
    ops:['Porque desobedeceu e não santificou o Senhor diante do povo','Porque quebrou a vara de Deus e não pôde mais usá-la','Porque gastou a água que era só dos sacerdotes do Senhor'],
    com:'O Senhor disse: porquanto não me crestes a mim, para me santificar diante dos filhos de Israel (Nm 20:12). Moisés falou com ira, tomou para si a glória ("tiraremos água") e feriu a rocha em vez de falar. O Salmo 106:33 diz que falou imprudentemente com os seus lábios. Quanto maior a responsabilidade, mais sério o exemplo.', refs:'Nm 20:10-12; Sl 106:32-33'},
   {q:'Por que Hebreus 9:13-14 compara a cinza da novilha com o sangue de Cristo?',
    com:'A cinza purificava quem se contaminava com a morte no caminho. O sangue de Cristo purifica a consciência das obras mortas, para servir ao Deus vivo (Hb 9:14). A purificação já está provida: o sacrifício foi feito uma vez, e a sua eficácia está sempre à mão para o crente que confessa (1Jo 1:9).', refs:'Nm 19:9-12; Hb 9:13-14; 1Jo 1:7-9'},
   {q:'Se a rocha era Cristo (1Co 10:4), o que ensina a diferença entre "ferir" (Êx 17) e "falar" (Nm 20)?',
    ops:['Cristo foi ferido uma vez; agora basta falar com ele em fé','Cristo precisa ser ferido de novo a cada pecado; falar com ele não basta','Cristo foi ferido por engano; Moisés deveria ter falado também em Êxodo 17'],
    com:'A rocha foi ferida uma vez em Horebe. Na segunda vez, bastava falar. Cristo, oferecendo-se uma vez, tirou os pecados de muitos (Hb 9:28), e não precisa sofrer de novo. A água da vida flui para quem pede com fé (Jo 4:10).', refs:'Êx 17:6; Nm 20:8; Hb 9:24-28; Jo 4:10'}
  ],
  comparar:{t:'a rocha', passagens:[
    {ref:'Êx 17:6', t:'Ferirás a rocha, e dela sairão águas.'},
    {ref:'Nm 20:8', t:'Falai à rocha perante os seus olhos, e dará a sua água.'},
    {ref:'Jo 7:37-38', t:'Se alguém tem sede, venha a mim e beba.'}],
   q:'O que essas passagens mostram sobre Cristo?',
   com:'A rocha ferida dá água; depois, basta falar a ela. Cristo foi ferido na cruz uma vez por todas e agora convida: venha a mim e beba. A água viva é dada pela graça, a quem pede.'},
  cristo:'A novilha vermelha, queimada fora do arraial, dava a água que purificava os que tocavam na morte. O sangue de Cristo purifica a nossa consciência das obras mortas (Hb 9:14). A rocha era Cristo: ferido uma vez na cruz, agora dá água a quem lhe fala com fé (1Co 10:4; Hb 9:28). Moisés falhou e não entrou na terra; Cristo nunca falhou, e nos leva até o fim.',
  aplicar:['Que "morte" você tem tocado no caminho (pecado, culpa, desânimo)? Leia 1 João 1:9 e confesse a Cristo.','Moisés falou com ira, cansado do povo. Com quem você tem perdido a paciência, e como Cristo trataria essa pessoa?']
 }});

/* ===================== Balaão e a estrela de Jacó (Nm 22–24) ===================== */
CAPS.push({...ERA, id:'balaao', title:'Balaão e a estrela de Jacó', ref:'Nm 22–24',
 scenes:[
  {place:'A jumenta falou', ref:'Nm 22:1-35', bg:'mispe', cue:'venda', flags:{jumenta:true, gente:[{id:'balaao',nm:'Balaão',k:'old',r:'laB',x:240}]},
   hot:[{n:'balaao-preco',x:120,y:280,label:'O preço de Balaão'}], beats:[
    {nar:'Balaque, rei de Moabe, teve medo de Israel e mandou chamar Balaão, oferecendo grande honra e dinheiro para que amaldiçoasse o povo.', ref:'Nm 22:2-7,17'},
    {nar:'Deus disse a Balaão que não fosse, mas ele insistiu. No caminho, o Anjo do Senhor se pôs diante dele com a espada, e a jumenta o viu e se desviou três vezes.', ref:'Nm 22:12,20-27'},
    {who:'A jumenta', t:'Que te fiz eu, que me espancaste estas três vezes?', ref:'Nm 22:28'},
    {game:'texto', q:'Quem viu o Anjo do Senhor primeiro?', ops:['A jumenta','Balaão','Balaque'], ref:'Nm 22:23', tip:'O "vidente" foi o último a ver.'},
    {who:'Balaão', t:'A palavra que Deus puser na minha boca, esta falarei.', ref:'Nm 22:38'},
    {game:'lacuna', w:'boca', ops:['casa','mão']},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Deus não é homem', ref:'Nm 23:1-24', bg:'mispe', cue:'alianca', flags:{altares:true, gente:[{id:'balaao',nm:'Balaão',k:'old',r:'laB',x:200},{id:'balaque',nm:'Balaque',r:'laE',x:260}]},
   hot:[{n:'nao-viu-iniquidade',x:150,y:250,label:'Não viu iniquidade'}], beats:[
    {nar:'Do alto, Balaão viu o arraial de Israel; Balaque fez sete altares. Mas em vez de amaldiçoar, Balaão abençoou.', ref:'Nm 22:41 – 23:11'},
    {who:'Balaque', t:'Que me fizeste? Chamei-te para amaldiçoar os meus inimigos, mas eis que inteiramente os abençoaste.', ref:'Nm 23:11'},
    {who:'Balaão', t:'Deus não é homem, para que minta; nem filho de homem, para que se arrependa; porventura diria ele e não o faria?', ref:'Nm 23:19'},
    {game:'lacuna', w:'minta', ops:['durma','morra']},
    {who:'Balaão', t:'Não viu iniquidade em Israel, nem contemplou maldade em Jacó; o Senhor, seu Deus, é com ele.', ref:'Nm 23:21'},
    {game:'texto', q:'Por que Balaão não conseguiu amaldiçoar Israel?', ops:['Porque Deus é fiel ao que prometeu e estava com o seu povo','Porque Israel não tinha pecado nenhum','Porque Balaque desistiu'], ref:'Nm 23:19-21', tip:'Deus não mente nem volta atrás.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Uma estrela procederá de Jacó', ref:'Nm 24:1-25', bg:'mispe', cue:'jose', flags:{noite:true, estrela:true, gente:[{id:'balaao',nm:'Balaão',k:'old',r:'laB',x:200}]},
   hot:[{n:'estrela-jaco',x:280,y:210,label:'A estrela'}], beats:[
    {who:'Balaão', t:'Vê-lo-ei, mas não agora; contemplá-lo-ei, mas não de perto; uma estrela procederá de Jacó, e um cetro subirá de Israel.', ref:'Nm 24:17'},
    {game:'lacuna', w:'estrela', ops:['espada','nuvem']},
    {nar:'Balaão abençoou Israel três vezes, e Balaque, irado, o mandou embora. Mas depois Balaão aconselhou Moabe a fazer Israel cair em idolatria e imoralidade em Baal-Peor.', ref:'Nm 24:10-11; 25:1-3; 31:16'},
    {game:'quem', ops:['Balaque','Balaão','A jumenta'], ref:'Nm 22–24', done:'Até um profeta comprado e uma jumenta serviram à palavra de Deus, que abençoou o seu povo.', items:[
      {t:'Que te fiz eu, que me espancaste estas três vezes?', who:'A jumenta', ref:'Nm 22:28'},
      {t:'Chamei-te para amaldiçoar os meus inimigos.', who:'Balaque', ref:'Nm 23:11'},
      {t:'Deus não é homem, para que minta.', who:'Balaão', ref:'Nm 23:19'},
      {t:'Uma estrela procederá de Jacó.', who:'Balaão', ref:'Nm 24:17'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Uma estrela procederá de Jacó, e um cetro subirá de Israel', ref:'Nm 24:17'}
  ]}
 ],
 notes:{
  'balaao-preco':{tipo:'teo', t:'O preço de Balaão', p:['Balaão sabia que Deus tinha dito não (Nm 22:12), mas o ouro e a honra de Balaque o puxavam. Mackintosh diz que Satanás conhecia o seu homem e o preço pelo qual podia ser comprado.','O Novo Testamento usa Balaão como aviso: amou o prêmio da injustiça (2Pe 2:15); correram pelo prêmio no erro de Balaão (Jd 11). E Apocalipse 2:14 lembra que ele ensinou Balaque a pôr tropeço diante de Israel. O dom profético sem um coração fiel não salva.'], src:'Nm 22:7-20; 31:16; 2Pe 2:15-16; Jd 11; Ap 2:14.'},
  'nao-viu-iniquidade':{tipo:'teo', t:'Não viu iniquidade', p:['Israel tinha muitos pecados no deserto, mas Deus disse pela boca de Balaão: não viu iniquidade em Israel (Nm 23:21). Não porque o povo fosse perfeito, mas porque Deus o via segundo a sua aliança, com o Senhor no meio dele.','É a linguagem da justificação: bem-aventurado o homem a quem o Senhor não imputa maldade (Sl 32:2; Rm 4:7-8). Quem está em Cristo não está debaixo de condenação, e nenhuma maldição pode cair sobre quem Deus abençoou (Rm 8:31-34).'], src:'Nm 23:19-23; Sl 32:1-2; Rm 4:7-8; 8:31-34.'},
  'estrela-jaco':{tipo:'teo', t:'A estrela de Jacó', p:['Balaão viu, de longe, um rei de Israel: uma estrela e um cetro (Nm 24:17). Davi venceu Moabe (2Sm 8:2), mas a profecia aponta além: Jesus diz que ele é a resplandecente estrela da manhã (Ap 22:16).','Os magos do Oriente vieram a Jerusalém perguntando: onde está aquele que é nascido rei dos judeus? Porque vimos a sua estrela no Oriente (Mt 2:2). A estrela de Números leva até Belém.'], src:'Nm 24:15-19; Gn 49:10; 2Sm 8:2; Mt 2:1-11; Ap 22:16.'}
 },
 endTitle:'A estrela de Jacó', endText:'Balaque contratou Balaão para amaldiçoar Israel. Uma jumenta viu o Anjo antes do profeta, e Balaão só pôde abençoar: Deus não é homem, para que minta. Do alto, ele viu de longe uma estrela que procederia de Jacó.',
 events:[['Balaque chama Balaão','Nm 22:5'],['A jumenta fala','Nm 22:28'],['Sete altares no alto','Nm 23:1'],['Deus não é homem, para que minta','Nm 23:19'],['Não viu iniquidade em Israel','Nm 23:21'],['Uma estrela procederá de Jacó','Nm 24:17']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Onde está aquele que é nascido rei dos judeus? Porque vimos a sua estrela no Oriente.','Mt 2:2'],['Eu sou a raiz e a geração de Davi, a resplandecente estrela da manhã.','Ap 22:16'],['Se Deus é por nós, quem será contra nós?','Rm 8:31']]},
 promessa:{t:'Uma estrela procederá de Jacó, e um cetro subirá de Israel', ref:'Nm 24:17; Mt 2:2'},
 versiculo:{v:'Uma estrela procederá de Jacó, e um cetro subirá de Israel', ref:'Nm 24:17'},
 conversa:['Por que Balaque chamou Balaão? (Nm 22:5-6)','O que a jumenta viu que Balaão não viu? (Nm 22:23-31)','Quem é a estrela que procederia de Jacó? (Nm 24:17; Mt 2:2; Ap 22:16)'],
 read:'Leiam Números 23:19-21 e 24:17, e depois Mateus 2:1-2. Perguntem: como uma profecia de Moabe chegou até Belém?',
 estudo:{
  leitura:'Números 22–25; 31:16; Deuteronômio 23:5; Mateus 2:1-12; 2 Pedro 2:15-16; Apocalipse 22:16',
  interpretar:[
   {q:'Por que nenhuma maldição pôde cair sobre Israel?',
    ops:['Porque Deus tinha abençoado e não volta atrás','Porque Balaão não sabia as palavras certas da maldição','Porque Israel estava longe demais para ser atingido'],
    com:'Deus não é homem, para que minta... porventura diria ele e não o faria? (Nm 23:19). Eis que recebi mandado de abençoar; pois ele tem abençoado, e eu não o posso revogar (Nm 23:20). Deuteronômio 23:5 diz: o Senhor, teu Deus, te mudou a maldição em bênção, porquanto te amava.', refs:'Nm 23:19-20; Dt 23:5; Rm 8:31'},
   {q:'Balaão falou palavras verdadeiras de Deus, mas o Novo Testamento o condena. Por quê?',
    com:'Porque o coração dele estava no dinheiro: amou o prêmio da injustiça (2Pe 2:15). Ele não pôde amaldiçoar, mas ensinou Balaque a fazer Israel pecar (Nm 31:16; Ap 2:14). Dons e palavras certas não substituem um coração convertido. Jesus avisou que muitos dirão: Senhor, não profetizamos em teu nome? (Mt 7:22-23).', refs:'Nm 31:16; 2Pe 2:15-16; Ap 2:14; Mt 7:21-23'},
   {q:'Segundo Mateus 2:2 e Apocalipse 22:16, quem é a estrela de Jacó?',
    ops:['Jesus, o Rei nascido em Belém','Davi, o rei nascido em Belém','Balaão, o profeta que veio do oriente'],
    com:'Os magos vieram do Oriente perguntando pelo rei dos judeus: vimos a sua estrela (Mt 2:2). E Jesus diz: eu sou a raiz e a geração de Davi, a resplandecente estrela da manhã (Ap 22:16). Balaão viu de longe o que os magos encontraram numa casa em Belém.', refs:'Nm 24:17; Mt 2:1-11; Ap 22:16'}
  ],
  comparar:{t:'a estrela e o cetro', passagens:[
    {ref:'Gn 49:10', t:'O cetro não se arredará de Judá... até que venha Siló.'},
    {ref:'Nm 24:17', t:'Uma estrela procederá de Jacó, e um cetro subirá de Israel.'},
    {ref:'Mt 2:2', t:'Onde está aquele que é nascido rei dos judeus? Vimos a sua estrela.'}],
   q:'O que essas passagens mostram?',
   com:'Jacó, Balaão e os magos falam do mesmo Rei. O cetro de Judá, a estrela de Jacó e o menino de Belém são a mesma promessa a caminho, do Gênesis ao Evangelho.'},
  cristo:'Ninguém pôde amaldiçoar o povo que Deus abençoou, porque Deus não mente (Nm 23:19). Em Cristo, nenhuma condenação alcança quem está nele (Rm 8:1,31-34). Balaão, de longe, viu uma estrela procedendo de Jacó e um cetro subindo de Israel. Essa estrela levou os magos até Belém (Mt 2:2): Jesus é a resplandecente estrela da manhã (Ap 22:16).',
  aplicar:['Que "maldição" você tem temido? Leia Números 23:19-20 e Romanos 8:31 e escreva o que Deus diz de quem ele abençoou.','Balaão sabia a verdade, mas amou o dinheiro. Há algo competindo com Deus no seu coração?']
 }});

/* ===================== Lembra-te de todo o caminho (Dt 1–8) ===================== */
CAPS.push({...ERA, id:'deut-caminho', title:'Lembra-te de todo o caminho', ref:'Dt 1–4; 7–8',
 scenes:[
  {place:'Onze jornadas, quarenta anos', ref:'Dt 1:1-8; 2:1-7', bg:'arraial', cue:'luto', flags:{gente:[{...MOI, x:200}, ...POVO]},
   hot:[{n:'onze-jornadas',x:280,y:270,label:'Onze dias, quarenta anos'}], beats:[
    {nar:'Estas são as palavras que Moisés falou a todo o Israel, dalém do Jordão. Onze jornadas há desde Horebe até Cades-Barneia.', ref:'Dt 1:1-2'},
    {nar:'E foi que, no ano quadragésimo, Moisés falou aos filhos de Israel conforme a tudo o que o Senhor lhe mandara.', ref:'Dt 1:3'},
    {game:'texto', q:'Quanto tempo levava a viagem de Horebe a Cades, e quanto tempo o povo levou?', ops:['Onze dias; o povo levou quarenta anos','Quarenta dias; o povo levou onze anos','Um ano; o povo levou dois'], ref:'Dt 1:2-3', tip:'Compare os versículos 2 e 3.'},
    {who:'Moisés', t:'Pois o Senhor, teu Deus, te abençoou em toda a obra das tuas mãos; ele sabe que andas por este grande deserto; estes quarenta anos o Senhor, teu Deus, esteve contigo; coisa nenhuma te faltou.', ref:'Dt 2:7'},
    {game:'lacuna', w:'faltou', ops:['sobrou','mudou']},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Porque o Senhor vos amava', ref:'Dt 4:7; 7:6-9', bg:'tendas', cue:'alianca', flags:{gente:[{...MOI, x:200}, ...POVO]},
   hot:[{n:'eleicao-amor',x:200,y:250,label:'Escolhidos por amor'}], beats:[
    {who:'Moisés', t:'Que nação há tão grande, que tenha deuses tão chegados como o Senhor, nosso Deus, todas as vezes que o invocamos?', ref:'Dt 4:7'},
    {who:'Moisés', t:'O Senhor não tomou prazer em vós, nem vos escolheu, porque a vossa multidão era mais do que a de todos os outros povos; mas porque o Senhor vos amava.', ref:'Dt 7:7-8'},
    {game:'lacuna', w:'amava', ops:['temia','precisava']},
    {game:'texto', q:'Por que Deus escolheu Israel, segundo Deuteronômio 7?', ops:['Porque o amava e guardou o juramento aos pais','Porque era o maior povo da terra','Porque era o mais justo'], ref:'Dt 7:7-8', tip:'Não era por tamanho nem por mérito.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não só de pão', ref:'Dt 8:1-18', bg:'arraial', cue:'sonho', flags:{mana:true, gente:[{...MOI, x:200}]},
   hot:[{n:'escola-deserto',x:280,y:280,label:'Por que o deserto?'}], beats:[
    {who:'Moisés', t:'E te lembrarás de todo o caminho pelo qual o Senhor, teu Deus, te guiou no deserto estes quarenta anos, para te humilhar, para te tentar, para saber o que estava no teu coração.', ref:'Dt 8:2'},
    {nar:'Ele te deixou ter fome e te sustentou com o maná, para te dar a entender que o homem não viverá só de pão, mas de tudo o que sai da boca do Senhor viverá o homem.', ref:'Dt 8:3'},
    {game:'lacuna', w:'pão', ops:['água','ouro']},
    {nar:'Nunca se envelheceu a tua veste sobre ti, nem se inchou o teu pé estes quarenta anos. Como um homem castiga a seu filho, assim te castiga o Senhor, teu Deus.', ref:'Dt 8:4-5'},
    {game:'ordem', prompt:'Ponha o caminho em ordem.', items:['O Sinai (Horebe)','Cades-Barneia: o povo não crê','Quarenta anos no deserto','As campinas de Moabe, diante do Jordão'], ref:'Dt 1–3', done:'Onze dias viraram quarenta anos, mas Deus não deixou faltar nada.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O homem não viverá só de pão, mas de tudo o que sai da boca do Senhor viverá', ref:'Dt 8:3'}
  ]}
 ],
 notes:{
  'onze-jornadas':{tipo:'teo', t:'Onze dias, quarenta anos', p:['A viagem de Horebe a Cades levava onze dias (Dt 1:2); o povo levou quarenta anos para chegar ao Jordão (Dt 1:3). A incredulidade alonga o caminho.','Mesmo assim, coisa nenhuma faltou (Dt 2:7). Mackintosh escreve que Deus pode encontrar-nos na nossa incredulidade, embora seja entristecido por ela, e que nunca falha a um coração que confia.'], src:'Dt 1:1-8,19-46; 2:7; Hb 3:16-19.'},
  'eleicao-amor':{tipo:'teo', t:'Escolhidos por amor', p:['Deus não escolheu Israel porque era grande ou bom, mas porque o amava e guardou o juramento feito aos pais (Dt 7:7-8). A causa do amor de Deus está nele mesmo.','O Novo Testamento fala do mesmo jeito da igreja: nos elegeu nele antes da fundação do mundo... em amor (Ef 1:4-5). E Deus prova o seu amor para conosco em que Cristo morreu por nós, sendo nós ainda pecadores (Rm 5:8).'], src:'Dt 4:7,37; 7:6-9; 10:15; Ef 1:4-5; Rm 5:8.'},
  'escola-deserto':{tipo:'teo', t:'Por que o deserto?', p:['Moisés explica os quarenta anos: para te humilhar, para te tentar, para saber o que estava no teu coração (Dt 8:2). O deserto foi a escola de Deus para formar um povo dependente.','Mackintosh diz que Deus não só os alimentou, mas os vestiu e cuidou deles de todos os modos; por quarenta anos velou por eles com toda a ternura de um coração de pai (Dt 8:4-5). Jesus venceu o tentador no deserto citando Deuteronômio 8:3 (Mt 4:4).'], src:'Dt 8:1-18; Mt 4:1-4; Hb 12:5-11.'}
 },
 endTitle:'Coisa nenhuma te faltou', endText:'Nas campinas de Moabe, Moisés lembrou o caminho: onze dias que viraram quarenta anos. Deus não deixou faltar nada, escolheu o povo por amor e ensinou no deserto que o homem não vive só de pão.',
 events:[['Onze jornadas de Horebe a Cades','Dt 1:2'],['No ano quadragésimo, Moisés fala','Dt 1:3'],['Coisa nenhuma te faltou','Dt 2:7'],['Deuses tão chegados','Dt 4:7'],['Porque o Senhor vos amava','Dt 7:8'],['Não só de pão','Dt 8:3']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Nem só de pão viverá o homem, mas de toda a palavra que sai da boca de Deus.','Mt 4:4'],['Nos elegeu nele antes da fundação do mundo... em amor.','Ef 1:4'],['O Senhor corrige o que ama.','Hb 12:6']]},
 promessa:{t:'O Deus que guiou quarenta anos não deixa faltar nada aos seus', ref:'Dt 2:7; 8:4; Fp 4:19'},
 versiculo:{v:'O homem não viverá só de pão, mas de tudo o que sai da boca do Senhor viverá', ref:'Dt 8:3'},
 conversa:['Quanto tempo levava a viagem de Horebe a Cades, e quanto o povo levou? (Dt 1:2-3)','Por que Deus escolheu Israel? (Dt 7:7-8)','Para que serviu o tempo no deserto? (Dt 8:2-3)'],
 read:'Leiam Deuteronômio 8:1-10 e Mateus 4:1-4. Perguntem: por que Jesus respondeu ao diabo com Deuteronômio?',
 estudo:{
  leitura:'Deuteronômio 1–4; 7–8; Mateus 4:1-11; Hebreus 12:5-11; Efésios 1:3-6',
  interpretar:[
   {q:'Por que Deuteronômio repete tanto a palavra "lembra-te"?',
    ops:['Porque o povo esquecia o que Deus tinha feito, e lembrar sustenta a fé','Porque Moisés já estava velho e repetia as mesmas histórias sem perceber','Porque o povo não sabia ler e precisava decorar o nome de cada lugar'],
    com:'Lembrar-te-ás de todo o caminho (Dt 8:2); guarda-te, que te não esqueças do Senhor (Dt 8:11). O perigo de Israel na terra não seria a falta, mas a fartura que faz esquecer (Dt 8:12-14). Lembrar as obras de Deus guarda o coração. A Ceia do Senhor também é memória (1Co 11:24-25).', refs:'Dt 8:2,11-18; 1Co 11:24-25'},
   {q:'Por que Jesus respondeu às três tentações do deserto com versículos de Deuteronômio?',
    com:'Jesus foi levado ao deserto quarenta dias, como Israel quarenta anos. Onde Israel caiu, ele venceu, usando a palavra que Moisés pregou: Dt 8:3, Dt 6:16 e Dt 6:13 (Mt 4:4,7,10). Ele é o verdadeiro Israel, o Filho obediente, que vence por nós.', refs:'Dt 6:13,16; 8:3; Mt 4:1-11'},
   {q:'Segundo Deuteronômio 7:7-8, qual é a causa do amor de Deus pelo seu povo?',
    ops:['O próprio amor de Deus e o juramento aos pais','O tamanho de Israel, maior que as outras nações','A obediência perfeita que Israel tinha mostrado'],
    com:'Não porque a vossa multidão era mais... mas porque o Senhor vos amava (Dt 7:7-8). Deus ama porque ama. Em Cristo é igual: Deus prova o seu amor em que Cristo morreu por nós, sendo nós ainda pecadores (Rm 5:8).', refs:'Dt 7:6-9; Rm 5:8; 1Jo 4:10'}
  ],
  comparar:{t:'o deserto e o Filho', passagens:[
    {ref:'Dt 8:2-3', t:'Quarenta anos no deserto, para saber o que estava no teu coração.'},
    {ref:'Os 11:1', t:'Quando Israel era menino, eu o amei; e do Egito chamei o meu filho.'},
    {ref:'Mt 4:1-4', t:'Jesus, quarenta dias no deserto, responde: está escrito.'}],
   q:'O que essas passagens mostram?',
   com:'Israel era o filho que Deus tirou do Egito e provou no deserto, e caiu. Jesus é o Filho que veio do Egito (Mt 2:15) e foi provado no deserto, e venceu. Ele faz o que Israel não fez, e a sua vitória é nossa.'},
  cristo:'Deuteronômio lembra o caminho: Deus guiou, sustentou e amou o seu povo sem nenhum mérito dele. Jesus refez o caminho de Israel: foi quarenta dias ao deserto e venceu o tentador com Deuteronômio (Mt 4:4). Ele é o pão que sai da boca de Deus, a Palavra feita carne (Jo 1:14). Nele somos escolhidos por amor (Ef 1:4).',
  aplicar:['Escreva três momentos do "seu caminho" em que Deus cuidou de você. Lembrar é parte da fé.','De que "palavra que sai da boca de Deus" você precisa viver esta semana, mais do que de pão?']
 }});

/* ===================== Bênção, maldição e o cântico da Rocha (Dt 27–33) ===================== */
CAPS.push({...ERA, id:'deut-rocha', title:'A Rocha: bênçãos e o cântico de Moisés', ref:'Dt 27–33',
 scenes:[
  {place:'Ebal e Gerizim', ref:'Dt 27:11 – 28:14', bg:'siquem', cue:'alianca', flags:{gente:[{...MOI, x:200}, ...POVO]},
   hot:[{n:'maldicao-cruz',x:280,y:270,label:'Maldito o pendurado'}], beats:[
    {nar:'Seis tribos ficariam no monte Gerizim para abençoar, e seis no monte Ebal para amaldiçoar, e os levitas diriam a todo o povo as palavras da lei.', ref:'Dt 27:12-14'},
    {nar:'Maldito aquele que não confirmar as palavras desta lei, não as cumprindo. E todo o povo dirá: Amém.', ref:'Dt 27:26'},
    {game:'lacuna', w:'Amém', ops:['Aleluia','Não']},
    {who:'Moisés', t:'E todas estas bênçãos virão sobre ti e te alcançarão, quando ouvires a voz do Senhor, teu Deus.', ref:'Dt 28:2'},
    {game:'texto', q:'Onde ficavam as tribos que abençoavam e as que amaldiçoavam?', ops:['No Gerizim e no Ebal, os dois montes de Siquém','No Sinai e no Nebo','Em Jericó e em Ai'], ref:'Dt 27:12-13', tip:'Os mesmos montes onde Josué renovaria o concerto.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'As coisas encobertas e as reveladas', ref:'Dt 29:29; 30:11-14', bg:'tendas', cue:'sonho', flags:{gente:[{...MOI, x:200}]},
   hot:[{n:'reveladas',x:200,y:250,label:'Para nós e nossos filhos'}], beats:[
    {who:'Moisés', t:'As coisas encobertas são para o Senhor, nosso Deus; porém as reveladas são para nós e para nossos filhos, para sempre, para cumprirmos todas as palavras desta lei.', ref:'Dt 29:29'},
    {game:'lacuna', w:'reveladas', ops:['perdidas','vendidas']},
    {nar:'Este mandamento não está nos céus, nem além do mar: esta palavra está mui perto de ti, na tua boca e no teu coração.', ref:'Dt 30:11-14'},
    {game:'texto', q:'O que Deuteronômio 29:29 diz sobre o que Deus não revelou?', ops:['Pertence ao Senhor; o revelado é para nós e nossos filhos','Devemos descobrir a qualquer custo','Não existe'], ref:'Dt 29:29', tip:'Há coisas que são só de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ele é a Rocha', ref:'Dt 32:1-14; 33:26-29', bg:'nebo', cue:'abraao', flags:{gente:[{...MOI, x:200}]},
   hot:[{n:'aguia-ninho',x:120,y:240,label:'Como a águia'}], beats:[
    {who:'Moisés', t:'Ele é a Rocha cuja obra é perfeita, porque todos os seus caminhos juízo são; Deus é a verdade, e não há nele injustiça.', ref:'Dt 32:4'},
    {game:'lacuna', w:'Rocha', ops:['Torre','Espada']},
    {who:'Moisés', t:'Como a águia desperta o seu ninho, se move sobre os seus filhos, estende as suas asas, toma-os e os leva sobre as suas asas, assim só o Senhor o guiou.', ref:'Dt 32:11-12'},
    {who:'Moisés', t:'O Deus eterno te seja por habitação, e por baixo de ti estejam os braços eternos.', ref:'Dt 33:27'},
    {game:'quem', ops:['Moisés','Os levitas'], ref:'Dt 27–33', done:'Moisés termina a vida cantando a Rocha e abençoando as tribos.', items:[
      {t:'Maldito aquele que não confirmar as palavras desta lei.', who:'Os levitas', ref:'Dt 27:14,26'},
      {t:'As coisas encobertas são para o Senhor.', who:'Moisés', ref:'Dt 29:29'},
      {t:'Ele é a Rocha cuja obra é perfeita.', who:'Moisés', ref:'Dt 32:4'},
      {t:'Por baixo de ti estejam os braços eternos.', who:'Moisés', ref:'Dt 33:27'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Deus eterno te seja por habitação, e por baixo de ti estejam os braços eternos', ref:'Dt 33:27'}
  ]}
 ],
 notes:{
  'maldicao-cruz':{tipo:'teo', t:'Maldito o pendurado', p:['Deuteronômio 27:26 diz: maldito aquele que não confirmar as palavras desta lei. Ninguém cumpre a lei inteira; por isso, todos estão debaixo da maldição (Gl 3:10). E Deuteronômio 21:23 diz: o pendurado é maldito de Deus.','Paulo junta os dois: Cristo nos resgatou da maldição da lei, fazendo-se maldição por nós, porque está escrito: Maldito todo aquele que for pendurado no madeiro (Gl 3:13). As bênçãos de Gerizim chegam a nós porque Cristo levou as maldições de Ebal.'], src:'Dt 21:23; 27:26; 28:1-14; Gl 3:10-14.'},
  reveladas:{tipo:'teo', t:'Para nós e nossos filhos', p:['Deus não revelou tudo, e as coisas encobertas pertencem a ele (Dt 29:29). Mas o que ele revelou basta: é para nós e para nossos filhos, para obedecer.','Paulo cita Deuteronômio 30:12-14 e diz que essa palavra perto de nós é a palavra da fé: se confessares com a tua boca ao Senhor Jesus e creres no teu coração que Deus o ressuscitou dos mortos, serás salvo (Rm 10:6-9). Ninguém precisa subir ao céu para buscar Cristo: ele veio.'], src:'Dt 29:29; 30:11-14; Rm 10:6-10; 2Tm 3:16-17.'},
  'aguia-ninho':{tipo:'teo', t:'Como a águia', p:['A águia desmancha o ninho para os filhotes aprenderem a voar, e voa por baixo para apará-los nas asas (Dt 32:11). Assim o Senhor conduziu Israel no deserto: desconforto que ensina, e braços que sustentam.','O cântico chama Deus de Rocha várias vezes (Dt 32:4,15,18,30-31). Mackintosh repete: Deus é a Rocha, a sua obra é perfeita. E Moisés termina: por baixo de ti estejam os braços eternos (Dt 33:27). A pedra era Cristo (1Co 10:4).'], src:'Êx 19:4; Dt 32:1-43; 33:26-29; 1Co 10:4.'}
 },
 endTitle:'Os braços eternos', endText:'Em Ebal e Gerizim o povo ouviria as bênçãos e as maldições da lei e diria amém. Moisés lembrou que as coisas reveladas são para nós e nossos filhos, cantou a Rocha cuja obra é perfeita e abençoou o povo: por baixo de ti estão os braços eternos.',
 events:[['Gerizim e Ebal','Dt 27:12-13'],['Maldito quem não confirmar a lei','Dt 27:26'],['As bênçãos da obediência','Dt 28:2'],['As coisas encobertas e as reveladas','Dt 29:29'],['Ele é a Rocha','Dt 32:4'],['Os braços eternos','Dt 33:27']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Cristo nos resgatou da maldição da lei, fazendo-se maldição por nós.','Gl 3:13'],['A palavra está junto de ti... esta é a palavra da fé que pregamos.','Rm 10:8'],['E a pedra era Cristo.','1Co 10:4']]},
 promessa:{t:'Em Cristo, a maldição foi levada e a bênção de Abraão chega a todos', ref:'Dt 27:26; Gl 3:13-14'},
 versiculo:{v:'O Deus eterno te seja por habitação, e por baixo de ti estejam os braços eternos', ref:'Dt 33:27'},
 conversa:['O que acontecia nos montes Gerizim e Ebal? (Dt 27:12-13)','O que Deuteronômio 29:29 diz sobre o que Deus revelou? (Dt 29:29)','Como Moisés descreveu Deus no seu cântico? (Dt 32:4,11; 33:27)'],
 read:'Leiam Deuteronômio 27:26 e Gálatas 3:10-14. Perguntem: como as maldições de Ebal se transformam em bênção para nós?',
 estudo:{
  leitura:'Deuteronômio 27–33; Gálatas 3:10-14; Romanos 10:5-13; 1 Coríntios 10:1-4',
  interpretar:[
   {q:'Segundo Gálatas 3:10, quem está debaixo da maldição de Deuteronômio 27:26?',
    ops:['Todos os que dependem das obras da lei, porque ninguém a cumpre inteira','Somente os judeus que moravam fora de Jerusalém e não iam às festas','Somente os que adoravam imagens de escultura feitas em segredo'],
    com:'Todos aqueles, pois, que são das obras da lei estão debaixo da maldição; porque escrito está: Maldito todo aquele que não permanecer em todas as coisas que estão escritas no livro da lei (Gl 3:10). A lei mostra que ninguém pode ser justificado por ela, e leva a Cristo.', refs:'Dt 27:26; Gl 3:10-11; Rm 3:19-20'},
   {q:'Como Cristo tira a maldição da lei de sobre nós (Gl 3:13)?',
    com:'Fazendo-se maldição por nós. Deuteronômio 21:23 diz que o pendurado no madeiro é maldito; Jesus foi pendurado na cruz e levou a maldição que era nossa. Por isso a bênção de Abraão chega aos gentios em Cristo, e recebemos pela fé a promessa do Espírito (Gl 3:14).', refs:'Dt 21:23; Gl 3:13-14; 2Co 5:21'},
   {q:'Por que o cântico de Moisés chama Deus de "Rocha" (Dt 32:4)?',
    ops:['Porque ele é firme, fiel e refúgio seguro','Porque ele apareceu a Moisés dentro de uma caverna do monte','Porque ele é duro com todos os que o procuram'],
    com:'A Rocha é estável, protege e não muda: cuja obra é perfeita... Deus é a verdade (Dt 32:4). Os ídolos não são como a nossa Rocha (Dt 32:31). Jesus termina o sermão do monte falando de edificar a casa sobre a rocha (Mt 7:24-25), e Paulo diz que a pedra era Cristo (1Co 10:4).', refs:'Dt 32:4,15,18,31; Mt 7:24-25; 1Co 10:4'}
  ],
  comparar:{t:'a maldição levada', passagens:[
    {ref:'Dt 21:23', t:'O pendurado é maldito de Deus.'},
    {ref:'Dt 27:26', t:'Maldito aquele que não confirmar as palavras desta lei.'},
    {ref:'Gl 3:13', t:'Cristo nos resgatou da maldição da lei, fazendo-se maldição por nós.'}],
   q:'O que essas passagens mostram sobre a cruz?',
   com:'A lei amaldiçoa quem não a cumpre, e a cruz era o lugar do maldito. Cristo, que cumpriu a lei inteira, foi pendurado no madeiro em nosso lugar. A maldição foi para ele, a bênção é para nós.'},
  cristo:'Ebal anunciava maldições, e ninguém podia cumprir a lei inteira. Cristo nos resgatou da maldição da lei, fazendo-se maldição por nós no madeiro (Gl 3:13). Ele é a palavra perto de nós, na boca e no coração (Rm 10:8-9). É também a Rocha cuja obra é perfeita (1Co 10:4), e os braços eternos que sustentam o seu povo.',
  aplicar:['Leia Gálatas 3:13 devagar. Que culpa ou medo de condenação você pode entregar hoje, sabendo que Cristo levou a maldição?','Deuteronômio 32:11 mostra Deus desmanchando o ninho para ensinar a voar. Que "ninho desmanchado" na sua vida pode ser Deus ensinando você?']
 }});

/* ordem dos estudos da era do Egito ao Jordão (usada pelo motor antes de numerar) */
window.ORDEM_ESTUDOS = ['moises-nasce','ex-01','ex-02','ex-03','sarca','ex-04','ex-05','ex-06','pragas','ex-07','ex-08','ex-09','ex-10','ex-11','ex-12','ex-13','pascoa','ex-14','ex-15','ex-16','mar-vermelho','ex-17','ex-18','ex-19','mana','ex-20','ex-21','ex-22','ex-23','ex-24','sinai','ex-25','ex-26','ex-27','ex-28','ex-29','tabernaculo','ex-30','ex-31','ex-32','ex-33','ex-34','ex-35','ex-36','ex-37','bezerro','ex-38','ex-39','ex-40','ex-41','ex-42','ex-43','ex-44','ex-45','ofertas','lv-01','lv-02','lv-03','lv-04','lv-05','lv-06','santos','lv-07','lv-08','lv-09','lv-10','lv-11','lv-12','lv-13','lv-14','expiacao','lv-15','lv-16','lv-17','lv-18','festas','f-sabado','f-pascoa','f-asmos','f-primicias','f-pentecostes','f-trombetas','f-expiacao','f-tabernaculos','lv-19','lv-20','lv-21','lv-22','lv-23','acampamento','nm-01','nm-02','nm-03','nm-04','nm-05','nm-06','nm-07','nm-08','nm-09','nm-10','nm-11','espias','nm-12','nm-13','nm-14','core','nm-15','nm-16','nm-17','meriba','nm-18','nm-19','nm-20','nm-21','balaao','nm-22','nm-23','nm-24','nm-25','nm-26','nm-27','nm-28','nm-29','nm-30','nm-31','nm-32','nm-33','deut-caminho','dt-01','dt-02','dt-03','dt-04','dt-05','dt-06','dt-07','dt-08','dt-09','dt-10','dt-11','dt-12','dt-13','dt-14','dt-15','dt-16','dt-17','dt-18','dt-19','dt-20','dt-21','deut-rocha','dt-22','dt-23','dt-24','dt-25','dt-26','dt-27','moises-morte','dt-28','exodo-revisao'];
})();
