/* Deuteronômio capítulo por capítulo, lote 1: Dt 1 – 5. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, JOS = {id:'josue', nm:'Josué', r:'laB'};
const CAL = {id:'calebe', nm:'Calebe', k:'old', r:'laD'};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200},{id:'hebreus',nm:'Hebreia',k:'woman',r:'laE',x:260}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Dt 1 ===================== */
CAPS.push({...ERA, id:'dt-01', title:'Deuteronômio 1: onze dias, quarenta anos', ref:'Dt 1',
 scenes:[
  {place:'Além do Jordão', ref:'Dt 1:1-8', bg:'arraial', cue:'alianca', flags:{gente:[{...MOI, x:200},...HEB.map((h,i) => ({...h, x:90 + i*70 + (i > 0 ? 90 : 0)}))]},
   hot:[{n:'onze',x:300,y:240,label:'Onze jornadas'}], beats:[
    {nar:'Estas são as palavras que Moisés falou a todo o Israel, dalém do Jordão, no deserto. Onze jornadas há desde Horebe, caminho da montanha de Seir, até Cades-Barneia.', ref:'Dt 1:1-2'},
    {game:'lacuna', w:'Onze', ops:['Setenta','Doze']},
    {nar:'E sucedeu que, no ano quadragésimo, no mês undécimo, no primeiro dia do mês, Moisés falou aos filhos de Israel, conforme tudo o que o Senhor lhe mandara acerca deles.', ref:'Dt 1:3'},
    {game:'texto', q:'Quanto tempo levou a viagem de Horebe a Cades, que virou quarenta anos?', ops:['Onze dias','Onze anos','Um mês'], ref:'Dt 1:2-3', tip:'O caminho era curto; a incredulidade o alongou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Juízes para o povo', ref:'Dt 1:9-18', bg:'tendas', cue:'sonho', flags:{gente:[{...MOI, x:130},{id:'anciao',nm:'Ancião',k:'old',r:'laD',x:220},{id:'anciao2',nm:'Ancião',k:'old',r:'laC',x:290}]},
   hot:[{n:'juizes',x:300,y:250,label:'O juízo é de Deus'}], beats:[
    {who:'Moisés', t:'Não discriminareis pessoas em juízo; ouvireis assim o pequeno como o grande; não temereis a face de ninguém, porque o juízo é de Deus.', ref:'Dt 1:17'},
    {game:'lacuna', w:'juízo', ops:['ouro','rei']},
    {game:'texto', q:'Por que o juiz não devia temer ninguém?', ops:['Porque o juízo é de Deus','Porque era mais forte','Porque o rei o protegia'], ref:'Dt 1:17', tip:'O juiz julgava em nome de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não quisestes subir', ref:'Dt 1:19-46', bg:'deserto', cue:'luto', flags:{gente:[{...MOI, x:120},{...CAL, x:200},{...JOS, x:270}]},
   hot:[{n:'pai',x:300,y:250,label:'Como um homem leva o seu filho'}], beats:[
    {who:'Moisés', t:'O Senhor, vosso Deus, que vai adiante de vós, ele pelejará por vós; no deserto vistes que o Senhor, vosso Deus, nele vos levou, como um homem leva o seu filho, por todo o caminho.', ref:'Dt 1:30-31'},
    {game:'lacuna', w:'filho', ops:['servo','boi']},
    {nar:'Mas nem por isso crestes no Senhor, vosso Deus, que foi adiante de vós por todo o caminho, para vos achar o lugar onde vós havíeis de assentar.', ref:'Dt 1:32-33'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Horebe: Deus manda partir','Moisés reparte o peso com juízes','Os espias trazem o fruto','O povo não quer subir','Deus jura: esta geração não verá a terra','O povo sobe sem Deus e é derrotado'], ref:'Dt 1', done:'Moisés começa o sermão lembrando a história, para que a nova geração não repita o erro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor, vosso Deus, que vai adiante de vós, ele pelejará por vós', ref:'Dt 1:30'}
  ]}
 ],
 notes:{
  onze:{tipo:'hist', t:'Onze jornadas', p:['Deuteronômio quer dizer "segunda lei": são os sermões de Moisés nas campinas de Moabe, no último mês da sua vida, à nova geração que ia entrar na terra (Dt 1:1-5).','A viagem do Horebe a Cades levava onze dias (Dt 1:2), mas durou quarenta anos por causa da incredulidade. Henry pergunta: se o poder e a bondade de Deus não têm limite, por que limitar a nossa fé e a nossa esperança?'], src:'Dt 1:1-5; Nm 14:33-34; Hb 3:16-19; Matthew Henry, Comentário sobre Deuteronômio 1.'},
  juizes:{tipo:'teo', t:'O juízo é de Deus', p:['Moisés lembra que dividiu o peso do povo com chefes de mil, de cem, de cinquenta e de dez (Dt 1:9-15; Êx 18).','A regra dos juízes: ouvir o pequeno como o grande, não fazer acepção de pessoas, não temer ninguém, porque o juízo é de Deus (Dt 1:17). Tiago repete: se fazeis acepção de pessoas, cometeis pecado (Tg 2:9).'], src:'Êx 18:13-26; Dt 1:9-18; 16:18-20; Tg 2:1-9.'},
  pai:{tipo:'teo', t:'Como um homem leva o seu filho', p:['Moisés descreve o cuidado de Deus no deserto: ele vos levou como um homem leva o seu filho (Dt 1:31), e ia adiante buscando lugar de pouso, com fogo de noite e nuvem de dia (Dt 1:33).','Mesmo assim, o povo não creu. Henry nota que ninguém olhou para a terra santa sem reconhecer que era uma boa terra; os espias confessaram isso, e mesmo assim recuaram (Dt 1:25-26).'], src:'Dt 1:19-46; Nm 13–14; Is 46:3-4; Matthew Henry, Comentário sobre Deuteronômio 1.'}
 },
 endTitle:'Onze dias, quarenta anos', endText:'No último ano, nas campinas de Moabe, Moisés começou a falar à nova geração. Lembrou que de Horebe a Cades eram onze dias de caminho, mas a incredulidade fez a viagem durar quarenta anos. Lembrou os juízes que julgavam sem acepção de pessoas, porque o juízo é de Deus. E lembrou que, embora Deus os levasse como um pai leva o filho, eles não quiseram subir.',
 events:[['Além do Jordão, no 40º ano','Dt 1:3'],['Onze jornadas','Dt 1:2'],['Juízes sem acepção de pessoas','Dt 1:17'],['Os espias e o fruto','Dt 1:25'],['Como um homem leva o seu filho','Dt 1:31'],['Não quisestes subir','Dt 1:26']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E vemos que não puderam entrar por causa da sua incredulidade.','Hb 3:19'],['Se fazeis acepção de pessoas, cometeis pecado.','Tg 2:9'],['Se Deus é por nós, quem será contra nós?','Rm 8:31']]},
 promessa:{t:'Deus vai adiante e peleja pelo seu povo', ref:'Dt 1:30; Rm 8:31'},
 versiculo:{v:'O Senhor, vosso Deus, que vai adiante de vós, ele pelejará por vós', ref:'Dt 1:30'},
 conversa:['Quantos dias levava a viagem de Horebe a Cades? (Dt 1:2)','Por que o juiz não devia temer ninguém? (Dt 1:17)','Como Deus levou o povo no deserto? (Dt 1:31)'],
 read:'Leiam Deuteronômio 1:26-33 e Hebreus 3:12-19. Perguntem: onde a incredulidade tem "alongado" o meu caminho?',
 estudo:{
  leitura:'Deuteronômio 1; Números 13–14; Isaías 46:3-4; Hebreus 3:12-19',
  interpretar:[
   {q:'Por que Moisés começa contando a história de novo?',
    ops:['Para que a nova geração aprenda com o erro dos pais','Para que a nova geração sinta saudade da vida no Egito','Para que o povo saiba quem deve pagar pelos erros'],
    com:'A geração que ouvia tinha sido criança em Cades. Moisés repete a história para que eles creiam onde os pais duvidaram (Dt 1:35-39).', refs:'Dt 1:35-39; 1Co 10:11'},
   {q:'O que "onze jornadas" e "quarenta anos" ensinam juntos?',
    com:'Que o problema não era a distância, mas o coração. Deus tinha aberto o caminho; a incredulidade o transformou em décadas de espera (Dt 1:2-3,32).', refs:'Dt 1:2-3,32; Hb 3:19'},
   {q:'Qual imagem Moisés usa para o cuidado de Deus?',
    ops:['Um pai que leva o filho no colo','Um rei que manda servos à frente','Um pastor que vende as ovelhas'],
    com:'Como um homem leva o seu filho, por todo o caminho (Dt 1:31). Deus carregou o povo, mesmo quando o povo não confiava nele.', refs:'Dt 1:31; Is 46:3-4; Os 11:3'}
  ],
  comparar:{t:'adiante de vós', passagens:[
    {ref:'Dt 1:30', t:'O Senhor, vosso Deus, que vai adiante de vós, ele pelejará por vós.'},
    {ref:'Êx 14:14', t:'O Senhor pelejará por vós, e vos calareis.'},
    {ref:'Jo 10:4', t:'Vai adiante delas, e as ovelhas o seguem.'}],
   q:'O que essas passagens mostram?',
   com:'Deus pelejou por Israel no mar e prometeu pelejar na terra. Jesus, o Bom Pastor, vai adiante das suas ovelhas.'},
  cristo:'Israel tinha um Deus que ia adiante e o levava como um pai leva o filho, mas não creu. Jesus é o Filho que confiou plenamente no Pai e entrou onde nós não entraríamos; ele vai adiante de nós como Pastor (Jo 10:4) e autor da nossa fé (Hb 12:2).',
  aplicar:['Em que área você tem "dado voltas" por não confiar em Deus?','Ore lembrando um momento em que Deus carregou você como um pai.']
 }});

/* ===================== Dt 2:1 – 3:22 ===================== */
CAPS.push({...ERA, id:'dt-02', title:'Deuteronômio 2–3: Seom e Ogue, as vitórias além do Jordão', ref:'Dt 2:1 – 3:22',
 scenes:[
  {place:'Não os provoqueis', ref:'Dt 2:1-23', bg:'deserto', cue:'abraao', flags:{gente:[{...MOI, x:150},...HEB.slice(0,2).map((h,i) => ({...h, x:240 + i*60}))]},
   hot:[{n:'irmaos',x:300,y:240,label:'Edom, Moabe e Amom'}], beats:[
    {who:'O Senhor', t:'Passareis pelos termos de vossos irmãos, os filhos de Esaú; guardai-vos bem; não vos entremetais com eles, porque não vos darei da sua terra nem ainda a pisada da planta de um pé.', ref:'Dt 2:4-5'},
    {game:'lacuna', w:'irmãos', ops:['inimigos','servos']},
    {nar:'O Senhor, teu Deus, te abençoou em toda a obra das tuas mãos; estes quarenta anos o Senhor, teu Deus, esteve contigo; coisa nenhuma te faltou.', ref:'Dt 2:7'},
    {game:'texto', q:'Por que Israel não podia tomar a terra de Edom, Moabe e Amom?', ops:['Deus tinha dado essas terras a eles','Eram povos fortes demais','Moisés tinha medo'], ref:'Dt 2:5,9,19', tip:'Eram parentes de Israel: Esaú e Ló.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Comecei a dar-te', ref:'Dt 2:24-37', bg:'estrada', cue:'alianca', flags:{gente:[{...MOI, x:130},{id:'seom',nm:'Seom',k:'old',r:'laE',x:280}]},
   hot:[{n:'seom',x:300,y:240,label:'Palavras de paz'}], beats:[
    {nar:'Israel mandou mensageiros a Seom, rei de Hesbom, com palavras de paz: deixa-me passar pela tua terra; somente pelo caminho irei. Mas Seom não quis.', ref:'Dt 2:26-30'},
    {who:'O Senhor', t:'Eis aqui, comecei a dar-te Seom e a sua terra diante de ti; começa, pois, a possuí-la.', ref:'Dt 2:31'},
    {game:'lacuna', w:'possuí-la', ops:['vendê-la','deixá-la']},
    {game:'texto', q:'Como Israel se aproximou de Seom primeiro?', ops:['Com palavras de paz','Com um ataque surpresa','Com um tributo de ouro'], ref:'Dt 2:26', tip:'A guerra veio porque Seom recusou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A cama de ferro', ref:'Dt 3:1-22', bg:'estrada', cue:'abraao', flags:{gente:[{...MOI, x:120},{...JOS, x:200},{id:'ogue',nm:'Ogue',r:'laD',x:290}]},
   hot:[{n:'ogue',x:300,y:260,label:'O último dos gigantes'}], beats:[
    {who:'O Senhor', t:'Não o temas, porque a ele, e a todo o seu povo, e a sua terra tenho dado na tua mão.', ref:'Dt 3:2'},
    {nar:'Porque só Ogue, rei de Basã, ficou do resto dos gigantes; eis que o seu leito, um leito de ferro, não está porventura em Rabá dos filhos de Amom?', ref:'Dt 3:11'},
    {game:'lacuna', w:'ferro', ops:['ouro','cedro']},
    {who:'Moisés', t:'Não os temais, porque o Senhor, vosso Deus, é o que peleja por vós.', ref:'Dt 3:22'},
    {game:'classificar', prompt:'Israel podia tomar a terra?', cats:['Não: era herança de outro povo','Sim: Deus a entregou'], ref:'Dt 2–3', done:'Deus é o Senhor de todas as terras: deu umas aos parentes de Israel e entregou outras como juízo.', items:[
      {t:'Edom, dos filhos de Esaú', c:'Não: era herança de outro povo', ref:'Dt 2:5'},
      {t:'Moabe, dos filhos de Ló', c:'Não: era herança de outro povo', ref:'Dt 2:9'},
      {t:'Hesbom, de Seom', c:'Sim: Deus a entregou', ref:'Dt 2:31'},
      {t:'Basã, de Ogue', c:'Sim: Deus a entregou', ref:'Dt 3:2'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não os temais, porque o Senhor, vosso Deus, é o que peleja por vós', ref:'Dt 3:22'}
  ]}
 ],
 notes:{
  irmaos:{tipo:'teo', t:'Edom, Moabe e Amom', p:['Deus proibiu Israel de tomar a terra de Edom (descendentes de Esaú), Moabe e Amom (descendentes de Ló): eu dei essas terras a eles (Dt 2:5,9,19). Israel devia comprar comida e água com dinheiro (Dt 2:6).','Henry comenta que o domínio não se funda na graça, e que a religião nunca deve ser capa para a injustiça. Ser povo escolhido não dava a Israel direito de tomar o que Deus deu a outros. E nada lhes faltou em quarenta anos (Dt 2:7).'], src:'Gn 19:36-38; 36:8; Dt 2:1-23; Matthew Henry, Comentário sobre Deuteronômio 2.'},
  seom:{tipo:'hist', t:'Palavras de paz', p:['Israel pediu passagem a Seom com palavras de paz, prometendo pagar pela comida (Dt 2:26-29). Seom endureceu o coração e saiu à guerra em Jaza (Dt 2:30-32).','Deus disse: comecei a dar-te. A vitória era presente de Deus, mas Israel precisava "começar a possuir" (Dt 2:31). Seom e Ogue foram as primeiras conquistas, e a sua terra ficou para Rúben, Gade e meia tribo de Manassés (Dt 3:12-17).'], src:'Nm 21:21-35; Dt 2:24 – 3:17; Sl 136:17-22.'},
  ogue:{tipo:'hist', t:'O último dos gigantes', p:['Ogue, rei de Basã, era o último dos refains, os gigantes; seu leito de ferro media nove côvados por quatro, cerca de 4 por 2 metros (Dt 3:11). Basã tinha sessenta cidades muradas com portas e ferrolhos (Dt 3:4-5).','Os pais tinham fugido dos gigantes (Dt 1:28). Agora os filhos venciam o maior deles. Moisés tira a lição para Josué: assim fará o Senhor a todos os reinos; não os temais (Dt 3:21-22).'], src:'Nm 13:33; Dt 1:28; 3:1-11,21-22; Js 12:4.'}
 },
 endTitle:'Comecei a dar-te', endText:'Moisés lembrou que Deus mandou não tocar nas terras de Edom, Moabe e Amom, parentes de Israel, porque eram herança deles; em quarenta anos nada faltou ao povo. Mas Seom, que recusou a passagem pacífica, e Ogue, o último dos gigantes, com seu leito de ferro, foram entregues por Deus. E Moisés disse a Josué: não temais, o Senhor peleja por vós.',
 events:[['Não provoqueis os filhos de Esaú','Dt 2:4-5'],['Nada te faltou','Dt 2:7'],['Palavras de paz a Seom','Dt 2:26'],['Comecei a dar-te','Dt 2:31'],['O leito de ferro de Ogue','Dt 3:11'],['O Senhor peleja por vós','Dt 3:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Se for possível, quanto estiver em vós, tende paz com todos os homens.','Rm 12:18'],['O meu Deus, segundo as suas riquezas, suprirá todas as vossas necessidades.','Fp 4:19'],['Somos mais do que vencedores, por aquele que nos amou.','Rm 8:37']]},
 promessa:{t:'Deus supre o caminho e peleja pelo seu povo', ref:'Dt 2:7; 3:22'},
 versiculo:{v:'Não os temais, porque o Senhor, vosso Deus, é o que peleja por vós', ref:'Dt 3:22'},
 conversa:['Por que Israel não podia tomar a terra de Edom? (Dt 2:5)','Como Israel tratou Seom primeiro? (Dt 2:26)','O que tinha de especial o leito de Ogue? (Dt 3:11)'],
 read:'Leiam Deuteronômio 2:7 e 3:21-22. Perguntem: que vitórias de Deus eu preciso lembrar?',
 estudo:{
  leitura:'Deuteronômio 2:1 – 3:22; Números 21:21-35; Salmo 136:16-22; Romanos 12:17-21',
  interpretar:[
   {q:'O que a proibição sobre Edom, Moabe e Amom ensina?',
    ops:['Que Deus é Senhor de todas as nações e dá terras a quem quer','Que Deus amava mais aqueles povos do que amava o próprio Israel','Que Israel era fraco demais para lutar com qualquer nação vizinha'],
    com:'Eu dei a Esaú o monte Seir por herança (Dt 2:5). Deus também cuidou dos parentes de Israel.', refs:'Dt 2:5,9,19; At 17:26'},
   {q:'Por que Seom foi derrotado se Israel pediu paz?',
    com:'Porque Seom recusou e saiu à guerra (Dt 2:30-32). Deus usou a dureza dele como juízo, e a vitória foi entregue a Israel.', refs:'Dt 2:26-36'},
   {q:'Qual lição Moisés tira das vitórias para Josué?',
    ops:['Assim Deus fará a todos os reinos; não temais','Assim vencereis enquanto eu, Moisés, estiver convosco','Assim conhecereis a força do vosso próprio braço'],
    com:'Os teus olhos viram tudo o que o Senhor fez a estes dois reis; assim fará a todos os reinos (Dt 3:21-22).', refs:'Dt 3:21-22; Js 1:9'}
  ],
  comparar:{t:'não temais', passagens:[
    {ref:'Dt 1:28', t:'Os filhos dos gigantes também vimos ali.'},
    {ref:'Dt 3:22', t:'Não os temais, porque o Senhor, vosso Deus, é o que peleja por vós.'},
    {ref:'Rm 8:37', t:'Somos mais do que vencedores, por aquele que nos amou.'}],
   q:'O que essas passagens mostram?',
   com:'Os gigantes que assustaram os pais foram vencidos pelos filhos que confiaram. Em Cristo somos mais que vencedores.'},
  cristo:'Deus deu vitórias a Israel e cuidou até dos seus parentes. Jesus venceu os inimigos maiores, o pecado e a morte (Cl 2:15), e nos manda viver em paz com todos (Rm 12:18). Nele, nada nos falta no caminho (Fp 4:19).',
  aplicar:['Escreva "nada me faltou" e liste o que Deus supriu neste ano.','Com quem você precisa buscar paz antes de qualquer briga?']
 }});

/* ===================== Dt 3:23-29 ===================== */
CAPS.push({...ERA, id:'dt-03', title:'Deuteronômio 3: Moisés vê a terra, mas não entra', ref:'Dt 3:23-29',
 scenes:[
  {place:'Rogo-te que me deixes passar', ref:'Dt 3:23-25', bg:'nebo', cue:'luto', flags:{gente:[{...MOI, x:200}]},
   hot:[{n:'pedido',x:300,y:250,label:'A oração de Moisés'}], beats:[
    {who:'Moisés', t:'Senhor Jeová, já começaste a mostrar ao teu servo a tua grandeza e a tua forte mão. Rogo-te que me deixes passar, para que veja esta boa terra que está dalém do Jordão.', ref:'Dt 3:24-25'},
    {game:'lacuna', w:'passar', ops:['dormir','voltar']},
    {game:'texto', q:'O que Moisés pediu a Deus?', ops:['Passar o Jordão e ver a boa terra','Viver mais cem anos','Voltar ao Egito'], ref:'Dt 3:25', tip:'Ele desejava a terra prometida.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Basta', ref:'Dt 3:26-27', bg:'nebo', cue:'luto', flags:{gente:[{...MOI, x:180}]},
   hot:[{n:'basta',x:300,y:240,label:'Não me fales mais'}], beats:[
    {who:'O Senhor', t:'Basta; não me fales mais nisto. Sobe ao cume de Pisga, e levanta os teus olhos ao ocidente, e ao norte, e ao sul, e ao oriente, e vê com os teus olhos, porque não passarás este Jordão.', ref:'Dt 3:26-27'},
    {game:'lacuna', w:'Pisga', ops:['Sinai','Hor']},
    {game:'texto', q:'O que Deus concedeu a Moisés?', ops:['Ver a terra do cume do Pisga','Entrar por um dia','Mudar de ideia'], ref:'Dt 3:27', tip:'Ver, mas não entrar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Anima-o e esforça-o', ref:'Dt 3:28-29', bg:'arraial', cue:'alianca', flags:{gente:[{...MOI, x:140},{...JOS, x:230}]},
   hot:[{n:'josue',x:300,y:240,label:'Ele passará'}], beats:[
    {who:'O Senhor', t:'Manda, pois, a Josué, e anima-o, e esforça-o; porque ele passará adiante deste povo e o fará possuir a terra que verás.', ref:'Dt 3:28'},
    {game:'lacuna', w:'Josué', ops:['Calebe','Arão']},
    {nar:'Assim, ficamos neste vale, defronte de Bete-Peor.', ref:'Dt 3:29'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Moisés ora para passar o Jordão','Deus diz: basta','Sobe ao cume de Pisga','Vê a terra nas quatro direções','Anima e esforça a Josué'], ref:'Dt 3:23-29', done:'Um não de Deus, com um presente (ver a terra) e uma tarefa (preparar Josué).'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Rogo-te que me deixes passar, para que veja esta boa terra', ref:'Dt 3:25'}
  ]}
 ],
 notes:{
  pedido:{tipo:'teo', t:'A oração de Moisés', p:['Moisés orou com humildade: tu já começaste a mostrar a tua grandeza; deixa-me ver a boa terra (Dt 3:24-25). Henry resume: Moisés pediu, se fosse da vontade de Deus, para ir adiante de Israel, para além do Jordão, até Canaã.','A proibição vinha de Meribá, onde Moisés não santificou o Senhor diante do povo (Nm 20:12). Moisés aceitou o não, mas não deixou de orar.'], src:'Nm 20:12; Dt 3:23-25; 32:48-52; Matthew Henry, Comentário sobre Deuteronômio 3.'},
  basta:{tipo:'teo', t:'Não me fales mais', p:['"Basta; não me fales mais nisto" (Dt 3:26). Deus disse não, e encerrou o assunto. Henry observa que Deus acha bom negar muitas coisas que desejamos.','Mas o não veio acompanhado de graça: Moisés veria a terra inteira do cume do Pisga (Dt 3:27; 34:1-4). Paulo também pediu três vezes, e ouviu: a minha graça te basta (2Co 12:8-9). Séculos depois, Moisés esteve na terra, no monte da transfiguração, falando com Jesus (Mt 17:3).'], src:'Dt 3:26-27; 34:1-4; Mt 17:1-3; 2Co 12:7-9; Matthew Henry, Comentário sobre Deuteronômio 3.'},
  josue:{tipo:'teo', t:'Ele passará', p:['A última tarefa de Moisés era preparar o sucessor: anima-o e esforça-o (Dt 3:28). Josué faria o povo possuir a terra que Moisés só veria.','Moisés, representante da lei, não levou o povo para dentro. Josué, cujo nome é o mesmo de Jesus, levou. Hebreus fala de um descanso maior, que só Cristo dá (Hb 4:8-10).'], src:'Dt 1:38; 3:28; 31:7-8; Js 1:1-9; Hb 4:8-10.'}
 },
 endTitle:'Ver, mas não entrar', endText:'Moisés orou: deixa-me passar e ver a boa terra além do Jordão. Deus respondeu: basta, não me fales mais nisso. Mas deu a ele ver a terra inteira do cume do Pisga, e uma última tarefa: animar e fortalecer Josué, que levaria o povo a possuir a terra.',
 events:[['Já começaste a mostrar a tua grandeza','Dt 3:24'],['Deixa-me passar','Dt 3:25'],['Basta','Dt 3:26'],['Sobe ao cume de Pisga','Dt 3:27'],['Anima a Josué','Dt 3:28'],['No vale defronte de Bete-Peor','Dt 3:29']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A minha graça te basta, porque o meu poder se aperfeiçoa na fraqueza.','2Co 12:9'],['E eis que lhes apareceram Moisés e Elias, falando com ele.','Mt 17:3'],['Porque, se Josué lhes houvesse dado repouso, não falaria depois disso de outro dia.','Hb 4:8']]},
 promessa:{t:'O não de Deus vem com graça suficiente', ref:'Dt 3:27; 2Co 12:9'},
 versiculo:{v:'Rogo-te que me deixes passar, para que veja esta boa terra', ref:'Dt 3:25'},
 conversa:['O que Moisés pediu? (Dt 3:25)','O que Deus respondeu? (Dt 3:26-27)','Que tarefa Moisés recebeu? (Dt 3:28)'],
 read:'Leiam Deuteronômio 3:23-28 e 2 Coríntios 12:7-10. Perguntem: como reajo quando Deus diz não?',
 estudo:{
  leitura:'Números 20:7-13; Deuteronômio 3:23-29; 34:1-5; Mateus 17:1-3; 2 Coríntios 12:7-10',
  interpretar:[
   {q:'Por que Deus disse não a Moisés?',
    ops:['Por causa de Meribá, quando não santificou o Senhor','Por causa do egípcio que ele matou quando era jovem','Por causa do bezerro de ouro, que ele não impediu'],
    com:'Porquanto não me crestes, para me santificar (Nm 20:12). O líder recebeu uma disciplina séria diante do povo.', refs:'Nm 20:12; Dt 32:51'},
   {q:'Como Deus mostrou graça junto com o não?',
    com:'Deixou Moisés ver a terra inteira (Dt 3:27) e lhe deu a honra de preparar Josué (Dt 3:28). Séculos depois, Moisés apareceu na terra, no monte, com Jesus (Mt 17:3).', refs:'Dt 3:27-28; Mt 17:1-3'},
   {q:'O que Moisés fez depois do não?',
    ops:['Obedeceu e preparou o sucessor','Fugiu do povo','Continuou insistindo com raiva'],
    com:'Moisés aceitou, ficou no vale defronte de Bete-Peor (Dt 3:29) e passou os últimos dias ensinando e preparando Josué.', refs:'Dt 3:28-29; 31:7-8'}
  ],
  comparar:{t:'pedidos negados', passagens:[
    {ref:'Dt 3:26', t:'Basta; não me fales mais nisto.'},
    {ref:'2Co 12:9', t:'A minha graça te basta.'},
    {ref:'Mt 26:39', t:'Todavia, não seja como eu quero, mas como tu queres.'}],
   q:'O que essas passagens mostram?',
   com:'Moisés e Paulo ouviram não e encontraram graça. Jesus mesmo orou e se entregou à vontade do Pai.'},
  cristo:'Moisés viu a terra mas não entrou; Josué levou o povo para dentro. A lei mostra a promessa, mas não pode nos fazer entrar; Cristo, o verdadeiro Josué, nos leva ao descanso (Hb 4:8-10). E foi ao lado de Jesus que Moisés finalmente apareceu na terra prometida (Mt 17:3).',
  aplicar:['Que pedido Deus tem respondido com "não" ou "espere"? Entregue-o.','Quem você pode "animar e fortalecer" para continuar a obra?']
 }});

/* ===================== Dt 4 ===================== */
CAPS.push({...ERA, id:'dt-04', title:'Deuteronômio 4: guarda-te, não esqueças', ref:'Dt 4',
 scenes:[
  {place:'Ouve os estatutos', ref:'Dt 4:1-14', bg:'arraial', cue:'alianca', flags:{gente:[{...MOI, x:150},...HEB.slice(0,2).map((h,i) => ({...h, x:240 + i*60}))]},
   hot:[{n:'perto',x:300,y:240,label:'Tão perto'}], beats:[
    {who:'Moisés', t:'Porque, que gente há tão grande, que tenha deuses tão chegados como o Senhor, nosso Deus, todas as vezes que o invocamos?', ref:'Dt 4:7'},
    {game:'lacuna', w:'chegados', ops:['distantes','calados']},
    {who:'Moisés', t:'Guarda-te e guarda bem a tua alma, que te não esqueças daquelas coisas que os teus olhos têm visto, e se não apartem do teu coração; e as farás saber a teus filhos e aos filhos de teus filhos.', ref:'Dt 4:9'},
    {game:'texto', q:'O que Israel devia fazer com o que viu?', ops:['Não esquecer e ensinar aos filhos e netos','Guardar segredo','Escrever só para os sacerdotes'], ref:'Dt 4:9', tip:'A fé passa de geração em geração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Nenhuma figura vistes', ref:'Dt 4:15-31', bg:'sinai', cue:'sonho', flags:{nuvem:true, gente:HEB.slice(0,2).map((h,i) => ({...h, x:160 + i*80}))},
   hot:[{n:'figura',x:200,y:230,label:'Só a voz'}], beats:[
    {who:'Moisés', t:'Guardai, pois, com diligência a vossa alma, pois semelhança nenhuma vistes no dia em que o Senhor, vosso Deus, em Horebe, falou convosco do meio do fogo.', ref:'Dt 4:15'},
    {game:'lacuna', w:'semelhança', ops:['nuvem','voz']},
    {nar:'Mas, se lá buscares ao Senhor, teu Deus, o acharás, quando o buscares de todo o teu coração e de toda a tua alma. Porquanto o Senhor, teu Deus, é Deus misericordioso.', ref:'Dt 4:29,31'},
    {game:'texto', q:'Por que Israel não devia fazer imagens de Deus?', ops:['Porque no Horebe não viram forma, só ouviram a voz','Porque não tinham artesãos','Porque as imagens eram caras'], ref:'Dt 4:12,15-16', tip:'Deus se revelou pela palavra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não há outro', ref:'Dt 4:32-49', bg:'nebo', cue:'abraao', flags:{gente:[{...MOI, x:200}]},
   hot:[{n:'outro',x:300,y:240,label:'Pergunta aos tempos'}], beats:[
    {who:'Moisés', t:'Pelo que hoje saberás e refletirás no teu coração que só o Senhor é Deus em cima no céu e em baixo na terra; nenhum outro há.', ref:'Dt 4:39'},
    {game:'lacuna', w:'Deus', ops:['rei','profeta']},
    {nar:'Então, Moisés separou três cidades dalém do Jordão, para que ali se acolhesse o homicida que sem querer matasse o seu próximo: Bezer, Ramote e Golã.', ref:'Dt 4:41-43'},
    {game:'ordem', prompt:'Ponha o argumento de Moisés em ordem.', items:['Ouvi os estatutos para viver','Não acrescenteis nem diminuais','Não esqueças o que viste','No Horebe não vistes forma','Se te desviares, Deus te espalhará','Se o buscares, o acharás','Só o Senhor é Deus'], ref:'Dt 4', done:'Lembrar, obedecer, não fazer imagens, voltar: tudo porque só o Senhor é Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Só o Senhor é Deus em cima no céu e em baixo na terra; nenhum outro há', ref:'Dt 4:39'}
  ]}
 ],
 notes:{
  perto:{tipo:'teo', t:'Tão perto', p:['Moisés diz que nenhuma nação tem um deus tão perto quanto o Senhor, todas as vezes que o invocamos (Dt 4:7), e nenhuma tem leis tão justas (Dt 4:8). Henry diz que quem invoca a Deus o achará ao alcance, pronto a responder com paz a toda oração feita com fé.','Por isso: não acrescentareis nem diminuireis à palavra (Dt 4:2), e guarda a tua alma para não esquecer, ensinando aos filhos e aos netos (Dt 4:9-10).'], src:'Dt 4:1-14; Sl 145:18; Ap 22:18-19; Matthew Henry, Comentário sobre Deuteronômio 4.'},
  figura:{tipo:'teo', t:'Só a voz', p:['No Horebe, o povo ouviu a voz das palavras, mas não viu forma nenhuma (Dt 4:12,15). Por isso nenhuma imagem de homem, animal ou astro podia representar a Deus (Dt 4:16-19). Henry observa que só abandona o governo de Deus quem antes abandona o entendimento.','Moisés já prevê o exílio: se vos corromperdes, sereis espalhados; mas, se de lá buscardes ao Senhor de todo o coração, o achareis (Dt 4:25-31). Jeremias repete a promessa aos exilados (Jr 29:13).'], src:'Dt 4:12-31; Jr 29:13; Jo 4:24; Rm 1:22-23; Matthew Henry, Comentário sobre Deuteronômio 4.'},
  outro:{tipo:'teo', t:'Pergunta aos tempos', p:['Moisés desafia: pergunta aos tempos passados, desde que Deus criou o homem, se já aconteceu coisa assim, um povo ouvir a voz de Deus do meio do fogo e viver, ou um deus tirar um povo do meio de outro povo (Dt 4:32-34).','Conclusão: só o Senhor é Deus, em cima no céu e em baixo na terra; nenhum outro há (Dt 4:35,39). O capítulo termina com três cidades de refúgio além do Jordão (Dt 4:41-43).'], src:'Dt 4:32-49; Is 45:5-6; 1Co 8:4-6.'}
 },
 endTitle:'Só o Senhor é Deus', endText:'Moisés chamou o povo a ouvir e guardar a palavra, sem acrescentar nem tirar nada. Nenhum povo tem um Deus tão perto. No Horebe, ouviram a voz mas não viram forma, por isso não deviam fazer imagens. Se se desviassem, seriam espalhados; mas, buscando a Deus de todo o coração, o achariam. Porque só o Senhor é Deus, e não há outro.',
 events:[['Não acrescentareis nem diminuireis','Dt 4:2'],['Um Deus tão perto','Dt 4:7'],['Não esqueças','Dt 4:9'],['Nenhuma semelhança vistes','Dt 4:15'],['Se o buscares, o acharás','Dt 4:29'],['Nenhum outro há','Dt 4:39']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Deus é Espírito, e importa que os que o adoram o adorem em espírito e em verdade.','Jo 4:24'],['Ele é a imagem do Deus invisível.','Cl 1:15'],['Chegai-vos a Deus, e ele se chegará a vós.','Tg 4:8']]},
 promessa:{t:'Quem busca a Deus de todo o coração o acha', ref:'Dt 4:29; Jr 29:13'},
 versiculo:{v:'Só o Senhor é Deus em cima no céu e em baixo na terra; nenhum outro há', ref:'Dt 4:39'},
 conversa:['Que nação tem um Deus tão perto? (Dt 4:7)','Por que não fazer imagens de Deus? (Dt 4:15)','O que acontece com quem busca a Deus de todo o coração? (Dt 4:29)'],
 read:'Leiam Deuteronômio 4:7-9,29-31 e João 4:23-24. Perguntem: o que estou ensinando aos meus filhos sobre Deus?',
 estudo:{
  leitura:'Deuteronômio 4; Jeremias 29:11-14; João 4:21-24; Colossenses 1:15-20',
  interpretar:[
   {q:'Por que não acrescentar nem tirar da palavra?',
    ops:['Porque a palavra de Deus é completa e suficiente','Porque o povo tinha pouca memória para muitas leis','Porque Moisés já não tinha onde escrever mais nada'],
    com:'Não acrescentareis à palavra que vos mando, nem diminuireis dela (Dt 4:2). A obediência começa respeitando o que Deus disse, sem ajustes.', refs:'Dt 4:2; Pv 30:5-6; Ap 22:18-19'},
   {q:'Como o Horebe ensina a adorar sem imagens?',
    com:'Deus se revelou pela voz e pela palavra, não por uma forma (Dt 4:12). Qualquer imagem diminuiria a Deus e o igualaria às criaturas (Dt 4:16-19).', refs:'Dt 4:12-19; Rm 1:22-23'},
   {q:'Que esperança Moisés dá mesmo prevendo o exílio?',
    ops:['Se buscarem a Deus de todo o coração, o acharão','Se lutarem com bravura contra os inimigos, voltarão','Se esperarem setenta anos em silêncio, serão ricos'],
    com:'De lá buscarás ao Senhor, e o acharás (Dt 4:29), porque o Senhor é misericordioso (Dt 4:31).', refs:'Dt 4:25-31; Jr 29:13-14'}
  ],
  comparar:{t:'a imagem de Deus', passagens:[
    {ref:'Dt 4:15', t:'Semelhança nenhuma vistes no dia em que o Senhor... falou convosco.'},
    {ref:'Jo 1:18', t:'Deus nunca foi visto por alguém. O Filho unigênito... esse o fez conhecer.'},
    {ref:'Cl 1:15', t:'O qual é imagem do Deus invisível.'}],
   q:'O que essas passagens mostram?',
   com:'Israel não podia fazer imagem de Deus. Deus mesmo deu a sua imagem verdadeira: o Filho feito carne.'},
  cristo:'No Horebe, Israel não viu forma, só ouviu a voz, e não podia fazer imagem de Deus. Em Jesus, a Palavra se fez carne (Jo 1:14): quem vê a ele vê o Pai (Jo 14:9). Ele é a imagem do Deus invisível (Cl 1:15), e por ele temos um Deus tão perto como nenhum povo teve.',
  aplicar:['Conte a alguém mais novo uma coisa que Deus fez na sua vida (Dt 4:9).','Há algo que tem ocupado o lugar de Deus no seu coração? Tire-o.']
 }});

/* ===================== Dt 5 ===================== */
CAPS.push({...ERA, id:'dt-05', title:'Deuteronômio 5: os Dez Mandamentos repetidos', ref:'Dt 5',
 scenes:[
  {place:'Não com nossos pais', ref:'Dt 5:1-5', bg:'arraial', cue:'alianca', flags:{gente:[{...MOI, x:140},...HEB.map((h,i) => ({...h, x:220 + i*50}))]},
   hot:[{n:'conosco',x:300,y:240,label:'Conosco, hoje'}], beats:[
    {who:'Moisés', t:'O Senhor, nosso Deus, fez conosco concerto em Horebe. Não com nossos pais fez o Senhor este concerto, senão conosco, todos os que hoje aqui estamos vivos.', ref:'Dt 5:2-3'},
    {game:'lacuna', w:'vivos', ops:['mortos','longe']},
    {game:'texto', q:'Com quem Moisés diz que a aliança foi feita?', ops:['Conosco, os que hoje estamos vivos','Só com os pais que morreram','Só com os sacerdotes'], ref:'Dt 5:3', tip:'A aliança é presente, não só história.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'As dez palavras', ref:'Dt 5:6-21', bg:'sinai', cue:'sonho', flags:{nuvem:true, tabuas:true, gente:[{...MOI, x:200}]},
   hot:[{n:'sabado',x:200,y:240,label:'Lembra-te que foste servo'}], beats:[
    {who:'O Senhor', t:'Eu sou o Senhor, teu Deus, que te tirei da terra do Egito, da casa da servidão. Não terás outros deuses diante de mim.', ref:'Dt 5:6-7'},
    {game:'lacuna', w:'servidão', ops:['festa','riqueza']},
    {who:'O Senhor', t:'Porque te lembrarás que foste servo na terra do Egito e que o Senhor, teu Deus, te tirou dali com mão forte e braço estendido; pelo que o Senhor, teu Deus, te ordenou que guardasses o dia de sábado.', ref:'Dt 5:15'},
    {game:'classificar', prompt:'Primeira ou segunda tábua?', cats:['Amor a Deus','Amor ao próximo'], ref:'Dt 5:6-21', done:'Os mandamentos tratam primeiro de Deus, depois do próximo; Jesus os resumiu em dois.', items:[
      {t:'Não terás outros deuses', c:'Amor a Deus', ref:'Dt 5:7'},
      {t:'Não tomarás o nome do Senhor em vão', c:'Amor a Deus', ref:'Dt 5:11'},
      {t:'Honra a teu pai e a tua mãe', c:'Amor ao próximo', ref:'Dt 5:16'},
      {t:'Não cobiçarás a mulher do teu próximo', c:'Amor ao próximo', ref:'Dt 5:21'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Quem dera que eles tivessem tal coração', ref:'Dt 5:22-33', bg:'sinai', cue:'alianca', flags:{nuvem:true, limites:true, gente:HEB.map((h,i) => ({...h, x:130 + i*60}))},
   hot:[{n:'coracao',x:300,y:250,label:'Tal coração'}], beats:[
    {who:'Os filhos de Israel', t:'Chega-te tu e ouve tudo o que disser o Senhor, nosso Deus; e tu nos dirás tudo o que te disser o Senhor, nosso Deus, e o ouviremos e o faremos.', ref:'Dt 5:27'},
    {who:'O Senhor', t:'Quem dera que eles tivessem tal coração que me temessem e guardassem todos os meus mandamentos todos os dias, para que bem lhes fosse a eles e a seus filhos para sempre!', ref:'Dt 5:29'},
    {game:'lacuna', w:'coração', ops:['exército','templo']},
    {game:'quem', ops:['O Senhor','Os filhos de Israel','Moisés'], ref:'Dt 5', done:'O povo prometeu; Deus desejou que tivessem coração para cumprir; Moisés lembrou a aliança.', items:[
      {t:'Não com nossos pais fez o Senhor este concerto, senão conosco.', who:'Moisés', ref:'Dt 5:3'},
      {t:'O ouviremos e o faremos.', who:'Os filhos de Israel', ref:'Dt 5:27'},
      {t:'Quem dera que eles tivessem tal coração!', who:'O Senhor', ref:'Dt 5:29'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Quem dera que eles tivessem tal coração que me temessem', ref:'Dt 5:29'}
  ]}
 ],
 notes:{
  conosco:{tipo:'teo', t:'Conosco, hoje', p:['A maioria dos que ouviam era criança no Horebe ou nem tinha nascido. Mesmo assim Moisés diz: não com nossos pais, mas conosco, todos os que hoje estamos vivos (Dt 5:3).','Cada geração precisa receber a aliança como sua. A fé não é herança automática: é palavra de Deus dirigida a "nós, hoje" (Hb 3:7,13).'], src:'Dt 5:1-5; 29:14-15; Hb 3:7-15.'},
  sabado:{tipo:'teo', t:'Lembra-te que foste servo', p:['Os mandamentos começam pela graça: eu te tirei da casa da servidão (Dt 5:6). A obediência é resposta à libertação, não meio de comprá-la.','Em Êxodo 20:11, o motivo do sábado é a criação; aqui, é a saída do Egito: o servo e o estrangeiro também descansam, porque tu foste servo (Dt 5:14-15). Henry diz que o único caminho para ser feliz é ser santo.'], src:'Êx 20:1-17; Dt 5:6-21; Mc 2:27; Matthew Henry, Comentário sobre Deuteronômio 5.'},
  coracao:{tipo:'teo', t:'Tal coração', p:['O povo teve medo do fogo e pediu que Moisés fosse o mediador: ouviremos e faremos (Dt 5:24-27). Deus aprovou o pedido, mas lamentou: quem dera que eles tivessem tal coração! (Dt 5:28-29).','O problema de Israel não era a lei, mas o coração. Deus prometeria fazer o que eles não podiam: circuncidar o coração (Dt 30:6) e escrever a lei nele (Jr 31:33). Henry exorta os crentes a fazerem cada vez mais o seu estudo e alegria em agir como Deus mandou.'], src:'Dt 5:22-33; 30:6; Jr 31:33; Ez 36:26-27; Matthew Henry, Comentário sobre Deuteronômio 5.'}
 },
 endTitle:'Quem dera tal coração', endText:'Moisés repetiu os Dez Mandamentos à nova geração: a aliança do Horebe era com eles, os que estavam vivos naquele dia. Os mandamentos começam com a libertação: eu te tirei da casa da servidão. O sábado lembrava que eles tinham sido servos. O povo prometeu ouvir e fazer, e Deus disse: quem dera que tivessem tal coração para me temer sempre!',
 events:[['Conosco, que hoje estamos vivos','Dt 5:3'],['Eu te tirei da casa da servidão','Dt 5:6'],['Não terás outros deuses','Dt 5:7'],['Lembra-te que foste servo','Dt 5:15'],['Ouviremos e faremos','Dt 5:27'],['Quem dera tal coração','Dt 5:29']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Amarás o Senhor, teu Deus, de todo o teu coração... Amarás o teu próximo como a ti mesmo.','Mt 22:37-39'],['O sábado foi feito por causa do homem, e não o homem por causa do sábado.','Mc 2:27'],['Porei as minhas leis no seu entendimento e em seu coração as escreverei.','Hb 8:10']]},
 promessa:{t:'Deus deseja dar ao seu povo um coração obediente', ref:'Dt 5:29; Hb 8:10'},
 versiculo:{v:'Quem dera que eles tivessem tal coração que me temessem', ref:'Dt 5:29'},
 conversa:['Com quem foi feita a aliança? (Dt 5:3)','Qual o motivo do sábado em Deuteronômio? (Dt 5:15)','O que Deus desejou para o povo? (Dt 5:29)'],
 read:'Leiam Deuteronômio 5:6-21,29 e Hebreus 8:8-10. Perguntem: Deus tem escrito a lei no meu coração?',
 estudo:{
  leitura:'Êxodo 20:1-17; Deuteronômio 5; Jeremias 31:31-34; Mateus 22:34-40; Hebreus 8:8-12',
  interpretar:[
   {q:'Por que os mandamentos começam com "te tirei do Egito"?',
    ops:['Porque a obediência responde à graça de Deus','Porque o povo ainda devia pagar pela sua saída','Porque só os que nasceram no Egito deviam obedecer'],
    com:'Primeiro Deus salvou, depois deu a lei (Dt 5:6). Obedecemos porque fomos libertados, não para ser libertados.', refs:'Dt 5:6; Ef 2:8-10'},
   {q:'Qual a diferença no motivo do sábado entre Êxodo e Deuteronômio?',
    com:'Em Êxodo, a criação (Êx 20:11); em Deuteronômio, a libertação do Egito, com descanso também para servos e estrangeiros (Dt 5:14-15). O sábado é presente de Deus para todos da casa.', refs:'Êx 20:8-11; Dt 5:12-15'},
   {q:'O que faltava ao povo, segundo Deus?',
    ops:['Um coração que o temesse sempre','Uma terra que fosse só dele','Um exército forte e bem armado'],
    com:'Quem dera que eles tivessem tal coração (Dt 5:29). Deus prometeria um coração novo na nova aliança.', refs:'Dt 5:29; 30:6; Jr 31:33'}
  ],
  comparar:{t:'a lei no coração', passagens:[
    {ref:'Dt 5:29', t:'Quem dera que eles tivessem tal coração que me temessem.'},
    {ref:'Jr 31:33', t:'Porei a minha lei no seu interior e a escreverei no seu coração.'},
    {ref:'Hb 8:10', t:'Porei as minhas leis no seu entendimento e em seu coração as escreverei.'}],
   q:'O que essas passagens mostram?',
   com:'O desejo de Deus em Deuteronômio vira promessa em Jeremias e cumprimento em Cristo.'},
  cristo:'O povo pediu um mediador e prometeu obedecer, mas lhe faltava o coração. Jesus é o Mediador da nova aliança (Hb 8:6): cumpriu a lei por nós (Mt 5:17) e, pelo Espírito, escreve a lei no nosso coração (Hb 8:10). Ele resumiu os mandamentos em amar a Deus e ao próximo (Mt 22:37-40).',
  aplicar:['Leia os Dez Mandamentos e escolha um para pedir a Deus um coração novo nele.','Como o seu descanso semanal pode lembrar que Deus libertou você?']
 }});

})();
