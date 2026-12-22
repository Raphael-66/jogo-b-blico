/* Deuteronômio capítulo por capítulo, lote 4: Dt 19 – 28. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, LEVI = {id:'levita', nm:'Levita', r:'laD'};
const SAC = {id:'sacerdote', nm:'Sacerdote', r:'laB'};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200},{id:'hebreus',nm:'Hebreia',k:'woman',r:'laE',x:260}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Dt 19–20 ===================== */
CAPS.push({...ERA, id:'dt-18', title:'Deuteronômio 19–20: as cidades de refúgio e as leis da guerra', ref:'Dt 19–20',
 scenes:[
  {place:'Preparar-te-ás o caminho', ref:'Dt 19:1-13', bg:'estrada', cue:'sonho', flags:{gente:[{id:'fugitivo',nm:'Fugitivo',r:'laC',x:150},{id:'vingador',nm:'Vingador',r:'laD',x:290}]},
   hot:[{n:'refugio',x:300,y:240,label:'O caminho preparado'}], beats:[
    {who:'Moisés', t:'Três cidades separarás no meio da tua terra. Preparar-te-ás o caminho e os termos da tua terra dividirás em três; e isto será para que todo homicida se acolha ali.', ref:'Dt 19:2-3'},
    {game:'lacuna', w:'caminho', ops:['muro','fosso']},
    {nar:'Como aquele que entrar com o seu próximo no bosque para cortar lenha, e, pondo força na sua mão com o machado, saltar o ferro do cabo e ferir o seu próximo, e morrer: aquele se acolherá a uma destas cidades e viverá.', ref:'Dt 19:5'},
    {game:'texto', q:'Quem podia se acolher na cidade de refúgio?', ops:['Quem matou sem querer, sem ódio','Quem matou por vingança','Qualquer ladrão'], ref:'Dt 19:4-6,11-12', tip:'O exemplo é o do machado que escapa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não mudarás o limite', ref:'Dt 19:14-21', bg:'campina', cue:'alianca', flags:{gente:[{id:'juiz',nm:'Juiz',k:'old',r:'laD',x:160},{id:'testemunha',nm:'Testemunha',r:'laC',x:240}]},
   hot:[{n:'limite',x:300,y:240,label:'O marco dos antigos'}], beats:[
    {who:'Moisés', t:'Não mudes o limite do teu próximo, que os antigos fixaram na tua herança.', ref:'Dt 19:14'},
    {game:'lacuna', w:'limite', ops:['nome','poço']},
    {nar:'Se a testemunha for falsa e testificou falsidade contra seu irmão, far-lhe-eis como cuidou fazer a seu irmão; e, assim, tirarás o mal do meio de ti.', ref:'Dt 19:18-19'},
    {game:'texto', q:'O que acontecia com a testemunha falsa?', ops:['Recebia o castigo que queria para o outro','Nada','Ganhava recompensa'], ref:'Dt 19:19', tip:'Olho por olho, como limite justo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não temais', ref:'Dt 20', bg:'arraial', cue:'abraao', flags:{gente:[{...SAC, x:130},...HEB.slice(0,2).map((h,i) => ({...h, x:220 + i*60}))]},
   hot:[{n:'guerra',x:300,y:240,label:'Quem tem medo, volte'}], beats:[
    {who:'Moisés', t:'Quando saíres à peleja contra os teus inimigos e vires cavalos, e carros, e povo maior em número do que tu, deles não terás temor, pois o Senhor, teu Deus, que te tirou da terra do Egito, está contigo.', ref:'Dt 20:1'},
    {game:'lacuna', w:'temor', ops:['pressa','fome']},
    {nar:'Qual é o homem medroso e de coração tímido? Vá e torne-se à sua casa, para que o coração de seus irmãos se não derreta como o seu coração.', ref:'Dt 20:8'},
    {game:'classificar', prompt:'Quem voltava para casa antes da batalha?', cats:['Voltava','Ficava'], ref:'Dt 20:5-8', done:'O exército de Deus não dependia de números: até os recém-casados e os medrosos voltavam.', items:[
      {t:'Quem edificou casa e não a consagrou', c:'Voltava', ref:'Dt 20:5'},
      {t:'Quem plantou vinha e não a desfrutou', c:'Voltava', ref:'Dt 20:6'},
      {t:'Quem estava noivo', c:'Voltava', ref:'Dt 20:7'},
      {t:'Quem confiava no Senhor', c:'Ficava', ref:'Dt 20:1-4'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Deles não terás temor, pois o Senhor, teu Deus... está contigo', ref:'Dt 20:1'}
  ]}
 ],
 notes:{
  refugio:{tipo:'teo', t:'O caminho preparado', p:['Além das três cidades da Transjordânia, haveria três em Canaã, com estradas preparadas, para que ninguém morresse por estar longe (Dt 19:2-3,7). Depois, se a terra se alargasse, mais três (Dt 19:8-9).','A lei distinguia o acidente do assassinato: o homem do machado vivia; o assassino que agiu com ódio era entregue ao vingador (Dt 19:4-13). O sangue inocente não podia ser derramado por descuido da cidade (Dt 19:10).'], src:'Nm 35:9-34; Dt 4:41-43; 19:1-13; Js 20; Hb 6:18.'},
  limite:{tipo:'hist', t:'O marco dos antigos', p:['As divisas das terras eram marcadas por pedras. Mudar o marco era roubar a herança do vizinho (Dt 19:14). Henry diz que se dão instruções para fixar marcos em Canaã, e que cada um deve se contentar com a sua porção e ser justo com o vizinho.','A testemunha falsa recebia o castigo que queria para o outro: olho por olho, dente por dente (Dt 19:19-21). A regra limitava a pena à medida do dano; Jesus foi além e ensinou a não revidar (Mt 5:38-39).'], src:'Dt 19:14-21; 27:17; Pv 22:28; Mt 5:38-42; Matthew Henry, Comentário sobre Deuteronômio 19.'},
  guerra:{tipo:'teo', t:'Quem tem medo, volte', p:['Antes da batalha, o sacerdote falava ao povo: não temais, o Senhor vai convosco para pelejar (Dt 20:2-4). Os oficiais dispensavam quem tinha casa nova, vinha não colhida, noivado, e até o medroso (Dt 20:5-8). Gideão fez isso (Jz 7:3).','Para cidades distantes, primeiro se oferecia paz (Dt 20:10). E não se cortavam as árvores frutíferas no cerco: é a árvore do campo algum homem? (Dt 20:19).'], src:'Dt 20; Jz 7:2-3; Sl 20:7; Rm 12:18.'}
 },
 endTitle:'Refúgio, justiça e coragem', endText:'Moisés mandou separar cidades de refúgio em Canaã, com estradas preparadas, para quem matasse alguém sem querer; o assassino com ódio não teria proteção. Ninguém devia mudar os marcos do vizinho, e a testemunha falsa receberia o mal que planejou. Na guerra, não deviam temer exércitos maiores, porque Deus estava com eles; quem tinha casa nova, vinha, noiva ou medo voltava para casa, e às cidades distantes se oferecia paz primeiro.',
 events:[['Três cidades de refúgio','Dt 19:2'],['O machado que escapou','Dt 19:5'],['Não mudarás o limite','Dt 19:14'],['A testemunha falsa','Dt 19:18'],['Não temas cavalos e carros','Dt 20:1'],['O medroso volte para casa','Dt 20:8']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Nós, os que pomos o nosso refúgio em reter a esperança proposta.','Hb 6:18'],['Não resistais ao mal; mas, se qualquer te bater na face direita, oferece-lhe também a outra.','Mt 5:39'],['Uns confiam em carros, e outros, em cavalos, mas nós faremos menção do nome do Senhor.','Sl 20:7']]},
 promessa:{t:'O Senhor vai com o seu povo para pelejar por ele', ref:'Dt 20:1,4'},
 versiculo:{v:'Deles não terás temor, pois o Senhor, teu Deus... está contigo', ref:'Dt 20:1'},
 conversa:['Quem podia fugir para a cidade de refúgio? (Dt 19:4-5)','O que acontecia com a testemunha falsa? (Dt 19:19)','Quem voltava para casa antes da guerra? (Dt 20:5-8)'],
 read:'Leiam Deuteronômio 19:1-10 e Hebreus 6:17-20. Perguntem: Cristo é o meu refúgio?',
 estudo:{
  leitura:'Números 35:9-28; Deuteronômio 19–20; Juízes 7:1-8; Hebreus 6:17-20',
  interpretar:[
   {q:'Por que preparar o caminho até as cidades de refúgio?',
    ops:['Para que ninguém morresse por estar longe','Para que os comerciantes chegassem mais depressa','Para que os levitas pudessem viajar em paz'],
    com:'Preparar-te-ás o caminho... para que todo homicida se acolha ali (Dt 19:3). A misericórdia de Deus abre caminho.', refs:'Dt 19:3-6'},
   {q:'O que "olho por olho" queria dizer na lei?',
    com:'Era um limite para o juiz: a pena devia ser proporcional ao dano, nem mais nem menos (Dt 19:21). Não era licença para vingança pessoal; Jesus ensina a não revidar (Mt 5:38-39).', refs:'Dt 19:15-21; Mt 5:38-42'},
   {q:'Por que mandar os medrosos para casa?',
    ops:['Para que o medo não contagiasse os irmãos e a vitória fosse de Deus','Para que cuidassem das lavouras enquanto os outros lutavam sozinhos','Para que passassem vergonha e fossem castigados pelos seus anciãos'],
    com:'Para que o coração de seus irmãos se não derreta (Dt 20:8). Deus vence com poucos (Jz 7:2).', refs:'Dt 20:1-8; Jz 7:2-3'}
  ],
  comparar:{t:'refúgio', passagens:[
    {ref:'Dt 19:3', t:'Preparar-te-ás o caminho... para que todo homicida se acolha ali.'},
    {ref:'Sl 46:1', t:'Deus é o nosso refúgio e fortaleza.'},
    {ref:'Hb 6:18', t:'Nós, os que pomos o nosso refúgio em reter a esperança proposta.'}],
   q:'O que essas passagens mostram?',
   com:'Deus sempre abriu um lugar seguro para o culpado; em Cristo, o refúgio é uma pessoa.'},
  cristo:'As cidades de refúgio tinham caminhos preparados para o culpado fugir. Jesus é o nosso refúgio: ele mesmo é o caminho (Jo 14:6). Quem foge para ele encontra segurança diante do vingador, e ele nos manda não temer, porque está conosco (Mt 28:20).',
  aplicar:['Corra para Cristo com aquilo que acusa você.','Em que área você precisa ouvir "não temas, o Senhor está contigo"?']
 }});

/* ===================== Dt 21 ===================== */
CAPS.push({...ERA, id:'dt-19', title:'Deuteronômio 21: o pendurado no madeiro', ref:'Dt 21',
 scenes:[
  {place:'Sangue inocente', ref:'Dt 21:1-9', bg:'campina', cue:'luto', flags:{gente:[{id:'anciao',nm:'Ancião',k:'old',r:'laD',x:140},{...SAC, x:220}]},
   hot:[{n:'inocente',x:300,y:250,label:'As mãos lavadas'}], beats:[
    {nar:'Se se achar alguém morto no campo, e não se souber quem o matou, os anciãos da cidade mais próxima tomarão uma novilha, lavarão as mãos sobre ela e dirão: as nossas mãos não derramaram este sangue.', ref:'Dt 21:1-7'},
    {game:'lacuna', w:'sangue', ops:['vinho','azeite']},
    {nar:'Sê propício ao teu povo de Israel, que tu, ó Senhor, resgataste, e não ponhas o sangue inocente no meio do teu povo.', ref:'Dt 21:8'},
    {game:'texto', q:'Por que fazer um rito por um homicídio sem culpado conhecido?', ops:['Porque o sangue inocente pesava sobre toda a terra','Para punir a cidade','Por superstição'], ref:'Dt 21:8-9', tip:'A vida humana importa para Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O direito do primogênito', ref:'Dt 21:15-21', bg:'tendas', cue:'sonho', flags:{gente:[{id:'pai',nm:'Pai',k:'old',r:'laD',x:150},{id:'filho',nm:'Filho',r:'laC',x:240}]},
   hot:[{n:'familia',x:300,y:240,label:'Justiça em casa'}], beats:[
    {who:'Moisés', t:'Ao filho da aborrecida reconhecerá por primogênito, dando-lhe dobrada porção de tudo quanto tiver, porquanto aquele é o princípio da sua força; o direito da primogenitura é dele.', ref:'Dt 21:17'},
    {game:'lacuna', w:'primogênito', ops:['servo','caçula']},
    {game:'texto', q:'O pai podia passar a herança do primogênito para o filho da esposa preferida?', ops:['Não: o direito era do primogênito','Sim, sempre','Só com permissão do rei'], ref:'Dt 21:15-17', tip:'A preferência não podia virar injustiça.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Maldito de Deus é o pendurado', ref:'Dt 21:22-23', bg:'campina', cue:'luto', flags:{gente:[{...MOI, x:170}]},
   hot:[{n:'madeiro',x:300,y:240,label:'Não ficará no madeiro'}], beats:[
    {who:'Moisés', t:'O seu cadáver não permanecerá no madeiro, mas certamente o enterrarás no mesmo dia; porquanto o pendurado é maldito de Deus; assim, não contaminarás a tua terra.', ref:'Dt 21:23'},
    {game:'lacuna', w:'madeiro', ops:['monte','rio']},
    {game:'ordem', prompt:'Ponha os temas do capítulo em ordem.', items:['O morto achado no campo','A mulher cativa','O direito do primogênito','O filho rebelde','O pendurado no madeiro'], ref:'Dt 21', done:'Leis sobre vida, família e justiça, terminando com uma frase que Paulo aplicaria à cruz.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O pendurado é maldito de Deus', ref:'Dt 21:23'}
  ]}
 ],
 notes:{
  inocente:{tipo:'teo', t:'As mãos lavadas', p:['Um homicídio sem autor conhecido não podia ser ignorado: a cidade mais próxima fazia um rito com uma novilha num vale, e os anciãos lavavam as mãos, declarando inocência e pedindo perdão (Dt 21:1-9).','O sangue inocente contaminava a terra (Nm 35:33). Pilatos lavou as mãos diante do povo, dizendo-se inocente do sangue de Jesus (Mt 27:24), mas não era inocente.'], src:'Nm 35:33-34; Dt 21:1-9; Mt 27:24-25.'},
  familia:{tipo:'hist', t:'Justiça em casa', p:['A lei protegia a mulher cativa: não podia ser vendida nem tratada como escrava (Dt 21:10-14). Protegia também o primogênito da esposa menos amada, que recebia porção dobrada (Dt 21:15-17). A história de Jacó, Lia e Raquel mostra o perigo das preferências (Gn 29–30; 37:3).','O filho rebelde e contumaz era levado aos anciãos, não julgado só pelos pais (Dt 21:18-21). Ninguém fazia justiça sozinho, nem em casa.'], src:'Gn 29:30-31; 37:3; Dt 21:10-21.'},
  madeiro:{tipo:'teo', t:'Não ficará no madeiro', p:['O corpo de um executado podia ser pendurado num madeiro como sinal de vergonha, mas devia ser enterrado no mesmo dia, porque o pendurado é maldito de Deus (Dt 21:22-23). Josué fez isso com os reis vencidos (Js 10:26-27).','Paulo cita este versículo: Cristo nos resgatou da maldição da lei, fazendo-se maldição por nós, porque está escrito: maldito todo aquele que for pendurado no madeiro (Gl 3:13). Por isso os judeus pediram que os corpos fossem tirados da cruz antes do sábado (Jo 19:31).'], src:'Dt 21:22-23; Js 10:26-27; Jo 19:31; At 5:30; Gl 3:13; 1Pe 2:24.'}
 },
 endTitle:'O pendurado no madeiro', endText:'Moisés deu leis para proteger a vida e a família: um homicídio sem culpado conhecido exigia um rito de perdão pela cidade mais próxima; a mulher cativa não podia ser tratada como escrava; o primogênito da esposa menos amada mantinha o seu direito; o filho rebelde era levado aos anciãos. E o corpo de quem era pendurado num madeiro devia ser enterrado no mesmo dia, porque o pendurado é maldito de Deus.',
 events:[['O morto achado no campo','Dt 21:1'],['As mãos lavadas','Dt 21:6'],['A mulher cativa','Dt 21:10'],['O direito do primogênito','Dt 21:17'],['O filho rebelde','Dt 21:18'],['O pendurado é maldito','Dt 21:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Cristo nos resgatou da maldição da lei, fazendo-se maldição por nós.','Gl 3:13'],['Levando ele mesmo em seu corpo os nossos pecados sobre o madeiro.','1Pe 2:24'],['Estou inocente do sangue deste justo.','Mt 27:24']]},
 promessa:{t:'Deus perdoa o seu povo e o livra da maldição', ref:'Dt 21:8; Gl 3:13'},
 versiculo:{v:'O pendurado é maldito de Deus', ref:'Dt 21:23'},
 conversa:['O que se fazia quando não se achava o assassino? (Dt 21:1-8)','O que o primogênito recebia? (Dt 21:17)','Como Paulo usa Dt 21:23? (Gl 3:13)'],
 read:'Leiam Deuteronômio 21:22-23 e Gálatas 3:10-14. Perguntem: de que maldição Cristo me livrou?',
 estudo:{
  leitura:'Deuteronômio 21; Mateus 27:24-25; João 19:31; Gálatas 3:10-14; 1 Pedro 2:24',
  interpretar:[
   {q:'O que o rito da novilha ensinava?',
    ops:['Que o sangue inocente pesa sobre todos e exige perdão','Que o povo podia esquecer o crime se ninguém confessasse','Que a novilha tinha mais valor do que a vida humana'],
    com:'Não ponhas o sangue inocente no meio do teu povo (Dt 21:8). A comunidade inteira era responsável diante de Deus.', refs:'Dt 21:1-9; Nm 35:33'},
   {q:'Por que proteger o primogênito da mulher menos amada?',
    com:'Para que a preferência do pai não virasse injustiça (Dt 21:15-17). Deus defende quem tem menos força na família.', refs:'Dt 21:15-17; Gn 29:31'},
   {q:'Como Dt 21:23 aponta para a cruz?',
    ops:['Cristo foi pendurado no madeiro e se fez maldição por nós','Cristo foi enterrado no mesmo dia para que ninguém visse o seu corpo','Cristo desceu do madeiro para mostrar que a lei tinha terminado'],
    com:'Paulo diz que Cristo levou a maldição da lei sobre si no madeiro (Gl 3:13), para que a bênção de Abraão chegasse a nós (Gl 3:14).', refs:'Gl 3:13-14; At 5:30; 1Pe 2:24'}
  ],
  comparar:{t:'o madeiro', passagens:[
    {ref:'Dt 21:23', t:'O pendurado é maldito de Deus.'},
    {ref:'Gl 3:13', t:'Cristo nos resgatou da maldição da lei, fazendo-se maldição por nós.'},
    {ref:'1Pe 2:24', t:'Levando ele mesmo em seu corpo os nossos pecados sobre o madeiro.'}],
   q:'O que essas passagens mostram?',
   com:'O sinal de maldição de Deuteronômio vira, na cruz, o lugar onde Cristo leva a nossa maldição.'},
  cristo:'A lei dizia que o pendurado no madeiro é maldito de Deus. Jesus, inocente, foi pendurado no madeiro e se fez maldição por nós (Gl 3:13), e foi sepultado no mesmo dia (Jo 19:31-42). Ele levou sobre si o que era nosso para que recebêssemos a bênção.',
  aplicar:['Agradeça a Jesus por ter levado a maldição que era sua.','Há alguma injustiça na sua família que você pode ajudar a corrigir?']
 }});

/* ===================== Dt 22–25 ===================== */
CAPS.push({...ERA, id:'dt-20', title:'Deuteronômio 22–25: leis de misericórdia', ref:'Dt 22–25',
 scenes:[
  {place:'O boi do teu irmão', ref:'Dt 22:1-8', bg:'campina', cue:'abraao', flags:{gente:[{id:'israelita',nm:'Israelita',r:'laC',x:160},{id:'vizinho',nm:'Vizinho',r:'laD',x:250}]},
   hot:[{n:'cuidado',x:300,y:240,label:'Não te esconderás'}], beats:[
    {who:'Moisés', t:'Vendo o boi ou a ovelha de teu irmão desgarrados, não te esconderás deles; restituí-los-ás sem falta a teu irmão.', ref:'Dt 22:1'},
    {game:'lacuna', w:'irmão', ops:['rei','inimigo']},
    {nar:'Quando edificares uma casa nova, farás no telhado um parapeito, para que não ponhas culpa de sangue na tua casa, se de alguma maneira alguém dela cair.', ref:'Dt 22:8'},
    {game:'texto', q:'Para que servia o parapeito no telhado?', ops:['Evitar que alguém caísse e morresse','Enfeitar a casa','Guardar água'], ref:'Dt 22:8', tip:'Os telhados eram planos e usados.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O salário no mesmo dia', ref:'Dt 24:10-22', bg:'cevada', cue:'sonho', flags:{gente:[{id:'jornaleiro',nm:'Jornaleiro',r:'laC',x:140},{id:'viuva',nm:'Viúva',k:'woman',r:'laE',x:220},{id:'orfao',nm:'Órfão',s:.7,b:false,r:'laD',x:280}]},
   hot:[{n:'pobre',x:300,y:250,label:'O feixe esquecido'}], beats:[
    {who:'Moisés', t:'No seu dia, lhe pagarás a sua paga, e o sol não se porá sobre isso; porquanto pobre é, e sua vida depende disso.', ref:'Dt 24:15'},
    {game:'lacuna', w:'paga', ops:['terra','casa']},
    {nar:'Quando no teu campo segares a tua sega e esqueceres um molho no campo, não tornarás a tomá-lo; para o estrangeiro, para o órfão e para a viúva será.', ref:'Dt 24:19'},
    {game:'classificar', prompt:'Lei de misericórdia ou não?', cats:['Está na lei','Não está'], ref:'Dt 22–24', done:'Leis pequenas, cuidado grande: o fraco tinha lugar até nos detalhes do trabalho.', items:[
      {t:'Pagar o jornaleiro antes do pôr do sol', c:'Está na lei', ref:'Dt 24:15'},
      {t:'Deixar o feixe esquecido para a viúva', c:'Está na lei', ref:'Dt 24:19'},
      {t:'Devolver a capa empenhada antes da noite', c:'Está na lei', ref:'Dt 24:12-13'},
      {t:'Tomar a mó do pobre como penhor', c:'Não está', ref:'Dt 24:6'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não atarás a boca ao boi', ref:'Dt 25:1-4', bg:'eira', cue:'alianca', flags:{gente:[{id:'lavrador',nm:'Lavrador',r:'laD',x:170}]},
   hot:[{n:'boi',x:300,y:240,label:'Quando trilhar'}], beats:[
    {who:'Moisés', t:'Não atarás a boca ao boi quando trilhar.', ref:'Dt 25:4'},
    {game:'lacuna', w:'boi', ops:['cão','burro']},
    {nar:'Quarenta açoites lhe fará dar, não mais; para que, porventura, se lhe fizer dar mais açoites do que estes, teu irmão não fique envilecido aos teus olhos.', ref:'Dt 25:3'},
    {game:'ordem', prompt:'Ponha os temas em ordem como aparecem.', items:['O boi desgarrado do irmão','O ninho de passarinho','O parapeito no telhado','A capa do pobre devolvida','O salário no mesmo dia','O feixe esquecido','A boca do boi solta'], ref:'Dt 22–25', done:'Até o boi e o passarinho tinham lugar no cuidado de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não atarás a boca ao boi quando trilhar', ref:'Dt 25:4'}
  ]}
 ],
 notes:{
  cuidado:{tipo:'teo', t:'Não te esconderás', p:['Quem via o boi ou a ovelha do vizinho perdidos não podia fingir que não viu: devia devolver (Dt 22:1-3). Se a mãe passarinho estivesse no ninho, devia ser deixada ir (Dt 22:6-7).','A casa nova precisava de parapeito no telhado, onde se vivia e dormia (Dt 22:8): segurança do próximo também é amor. Jesus contou a parábola do bom samaritano, que não passou de largo (Lc 10:30-37).'], src:'Êx 23:4-5; Dt 22:1-8; Lc 10:30-37.'},
  pobre:{tipo:'teo', t:'O feixe esquecido', p:['O jornaleiro pobre devia receber no mesmo dia (Dt 24:14-15). A capa tomada como penhor devia voltar antes da noite, porque era o cobertor do pobre (Dt 24:12-13). Henry diz: deixa o pobre devedor dormir na própria roupa e louvar a Deus pela tua bondade.','O feixe esquecido, as azeitonas e as uvas que sobravam eram do estrangeiro, do órfão e da viúva (Dt 24:19-21). Foi assim que Rute colheu no campo de Boaz (Rt 2). Henry observa que a dificuldade é praticar isso no dia a dia.'], src:'Dt 24:10-22; Rt 2:2-17; Tg 5:4; Matthew Henry, Comentário sobre Deuteronômio 24.'},
  boi:{tipo:'teo', t:'Quando trilhar', p:['O boi que pisava o trigo na eira devia poder comer enquanto trabalhava (Dt 25:4). Até a pena de açoites tinha limite, quarenta, para não humilhar o irmão (Dt 25:3); os judeus davam trinta e nove (2Co 11:24).','Paulo cita Dt 25:4 duas vezes: é por nós que está escrito, o trabalhador é digno do seu salário (1Co 9:9-10; 1Tm 5:17-18).'], src:'Dt 25:1-4; 1Co 9:9-10; 2Co 11:24; 1Tm 5:17-18.'}
 },
 endTitle:'Misericórdia nos detalhes', endText:'Moisés deu leis de misericórdia para o dia a dia: devolver o animal perdido do vizinho, deixar a mãe passarinho ir, fazer parapeito no telhado, devolver a capa do pobre antes da noite, pagar o trabalhador no mesmo dia, deixar o feixe esquecido para o estrangeiro, o órfão e a viúva, não passar de quarenta açoites e não amarrar a boca do boi que trilha.',
 events:[['O boi do teu irmão','Dt 22:1'],['O ninho de passarinho','Dt 22:6'],['O parapeito','Dt 22:8'],['A capa do pobre','Dt 24:13'],['O salário no mesmo dia','Dt 24:15'],['O feixe esquecido','Dt 24:19']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não atarás a boca ao boi que debulha. Porventura, tem Deus cuidado dos bois? Ou não o diz certamente por nós?','1Co 9:9-10'],['Eis que o salário dos trabalhadores que ceifaram as vossas terras... clama.','Tg 5:4'],['Nem um deles está esquecido diante de Deus.','Lc 12:6']]},
 promessa:{t:'Deus abençoa quem cuida do fraco', ref:'Dt 24:19; 22:7'},
 versiculo:{v:'Não atarás a boca ao boi quando trilhar', ref:'Dt 25:4'},
 conversa:['O que fazer com o boi perdido do vizinho? (Dt 22:1)','Quando pagar o trabalhador? (Dt 24:15)','Para quem era o feixe esquecido? (Dt 24:19)'],
 read:'Leiam Deuteronômio 24:14-22 e Rute 2:1-12. Perguntem: onde posso "deixar um feixe" para alguém?',
 estudo:{
  leitura:'Deuteronômio 22:1-8; 24:10-22; 25:1-4; Rute 2; 1 Coríntios 9:7-14; Tiago 5:1-6',
  interpretar:[
   {q:'O que "não te esconderás" ensina?',
    ops:['Que não podemos ignorar a necessidade do próximo','Que não devemos ter segredos com os nossos vizinhos','Que é errado guardar dinheiro ou comida em casa'],
    com:'Vendo o boi... não te esconderás deles (Dt 22:1). Omissão também é pecado.', refs:'Dt 22:1-4; Lc 10:31-32; Tg 4:17'},
   {q:'Por que pagar o jornaleiro no mesmo dia?',
    com:'Porque ele é pobre e a vida dele depende disso; se clamar a Deus, haverá pecado em ti (Dt 24:15). Tiago repete a advertência aos ricos (Tg 5:4).', refs:'Dt 24:14-15; Tg 5:4'},
   {q:'Como Paulo usa a lei do boi?',
    ops:['Para dizer que quem trabalha no evangelho deve ser sustentado','Para dizer que os animais devem comer melhor do que o povo','Para dizer que quem prega o evangelho não deve receber nada'],
    com:'Não o diz certamente por nós? (1Co 9:10). O princípio: o trabalhador é digno do seu salário (1Tm 5:18).', refs:'1Co 9:9-14; 1Tm 5:17-18'}
  ],
  comparar:{t:'o fraco', passagens:[
    {ref:'Dt 24:19', t:'Para o estrangeiro, para o órfão e para a viúva será.'},
    {ref:'Rt 2:16', t:'Deixai cair alguns punhados... para que os colha.'},
    {ref:'Tg 1:27', t:'Visitar os órfãos e as viúvas nas suas tribulações.'}],
   q:'O que essas passagens mostram?',
   com:'A lei do feixe esquecido sustentou Rute, e a igreja é chamada ao mesmo cuidado.'},
  cristo:'As leis de misericórdia mostram um Deus que cuida até do passarinho e do boi. Jesus disse que nenhum pardal está esquecido diante de Deus (Lc 12:6), e se fez pobre para que fôssemos enriquecidos (2Co 8:9). Boaz, que deixou cair espigas para Rute, foi antepassado do Redentor.',
  aplicar:['Pague o que deve a alguém sem atrasar.','Escolha uma "lei de misericórdia" para praticar esta semana.']
 }});

/* ===================== Dt 26 ===================== */
CAPS.push({...ERA, id:'dt-21', title:'Deuteronômio 26: as primícias e a confissão', ref:'Dt 26',
 scenes:[
  {place:'O cesto das primícias', ref:'Dt 26:1-4', bg:'tabernaculo', cue:'alianca', flags:{fogo:true, gente:[{id:'israelita',nm:'Israelita',r:'laC',x:150},{...SAC, x:240}]},
   hot:[{n:'primicias',x:300,y:250,label:'O primeiro de tudo'}], beats:[
    {who:'Moisés', t:'Tomarás das primícias de todos os frutos da terra, e as porás num cesto, e irás ao lugar que escolher o Senhor, teu Deus, para ali fazer habitar o seu nome.', ref:'Dt 26:2'},
    {game:'lacuna', w:'cesto', ops:['saco','barco']},
    {nar:'E virás ao sacerdote que houver naqueles dias e lhe dirás: Hoje declaro perante o Senhor, teu Deus, que entrei na terra que o Senhor jurou a nossos pais dar-nos.', ref:'Dt 26:3'},
    {game:'texto', q:'O que o israelita levava no cesto?', ops:['As primícias dos frutos da terra','Ouro para o rei','Pedras do Jordão'], ref:'Dt 26:2', tip:'O primeiro da colheita.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Meu pai era arameu', ref:'Dt 26:5-11', bg:'tabernaculo', cue:'sonho', flags:{gente:[{id:'israelita',nm:'Israelita',r:'laC',x:200}]},
   hot:[{n:'arameu',x:300,y:240,label:'Prestes a perecer'}], beats:[
    {who:'Os filhos de Israel', t:'Arameu, prestes a perecer, foi meu pai, e desceu ao Egito, e ali peregrinou com pouca gente. O Senhor nos tirou do Egito com mão forte e nos trouxe a este lugar, terra que mana leite e mel.', ref:'Dt 26:5,8-9'},
    {game:'lacuna', w:'Arameu', ops:['Egípcio','Gigante']},
    {game:'ordem', prompt:'Ponha a confissão em ordem.', items:['Meu pai era um arameu prestes a perecer','Desceu ao Egito com pouca gente','Os egípcios nos afligiram','Clamamos ao Senhor','Ele nos tirou com mão forte','Trouxe-nos a esta terra','Agora trago as primícias'], ref:'Dt 26:5-10', done:'A oferta vinha com uma história: tudo o que tenho começa na graça de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Hoje declaraste', ref:'Dt 26:12-19', bg:'arraial', cue:'abraao', flags:{gente:[{...MOI, x:150},...HEB.slice(0,2).map((h,i) => ({...h, x:240 + i*60}))]},
   hot:[{n:'povo',x:300,y:240,label:'Povo seu próprio'}], beats:[
    {who:'Moisés', t:'Hoje fizeste dizer ao Senhor que te será por Deus; e o Senhor, hoje, te fez dizer que lhe serás por povo seu próprio, como te tem dito.', ref:'Dt 26:17-18'},
    {game:'lacuna', w:'povo', ops:['servo','rei']},
    {game:'quem', ops:['Os filhos de Israel','Moisés'], ref:'Dt 26', done:'O israelita confessava a história; Moisés anunciava a aliança.', items:[
      {t:'Arameu, prestes a perecer, foi meu pai.', who:'Os filhos de Israel', ref:'Dt 26:5'},
      {t:'Tomarás das primícias de todos os frutos da terra.', who:'Moisés', ref:'Dt 26:2'},
      {t:'Lhe serás por povo seu próprio.', who:'Moisés', ref:'Dt 26:18'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Arameu, prestes a perecer, foi meu pai, e desceu ao Egito', ref:'Dt 26:5'}
  ]}
 ],
 notes:{
  primicias:{tipo:'teo', t:'O primeiro de tudo', p:['Na terra, o israelita levaria as primícias da colheita num cesto ao lugar escolhido, e diria ao sacerdote: hoje declaro que entrei na terra que o Senhor jurou dar (Dt 26:1-4).','O primeiro fruto reconhecia que toda a colheita vinha de Deus. Paulo chama Cristo de "as primícias dos que dormem": a sua ressurreição garante a nossa (1Co 15:20-23).'], src:'Êx 23:19; Dt 26:1-4; Pv 3:9-10; 1Co 15:20-23.'},
  arameu:{tipo:'teo', t:'Prestes a perecer', p:['A oferta vinha com uma confissão: meu pai era um arameu errante (Jacó, que viveu em Harã), desceu ao Egito com pouca gente, foi oprimido, clamou, e Deus o libertou e deu a terra (Dt 26:5-9). É um dos credos mais antigos de Israel.','Depois, a festa: alegrar-se com o levita e o estrangeiro por todo o bem recebido (Dt 26:11). No terceiro ano, o dízimo ia para os pobres, e o ofertante orava pedindo bênção sobre o povo e a terra (Dt 26:12-15).'], src:'Gn 28:5; 31:40-42; Dt 26:5-15; Os 12:12.'},
  povo:{tipo:'teo', t:'Povo seu próprio', p:['A aliança é mútua: Israel declarou que o Senhor seria o seu Deus, e o Senhor declarou que Israel seria o seu povo próprio, um tesouro (Dt 26:17-18).','O objetivo era que Israel fosse exaltado em louvor, fama e honra, e santo ao Senhor (Dt 26:19). Pedro aplica à igreja: povo adquirido, para anunciar as virtudes de quem nos chamou das trevas para a sua luz (1Pe 2:9).'], src:'Êx 19:5-6; Dt 26:16-19; Tt 2:14; 1Pe 2:9-10.'}
 },
 endTitle:'Meu pai era arameu', endText:'Na terra, cada israelita levaria as primícias da colheita num cesto ao lugar escolhido. Diante do altar, contaria a história: meu pai era um arameu prestes a perecer, desceu ao Egito com pouca gente, fomos oprimidos, clamamos, e o Senhor nos tirou com mão forte e nos deu esta terra. Depois se alegraria com o levita e o estrangeiro. E Moisés selou a aliança: o Senhor é o vosso Deus, e vós sois o seu povo.',
 events:[['As primícias num cesto','Dt 26:2'],['Entrei na terra prometida','Dt 26:3'],['Meu pai era arameu','Dt 26:5'],['Clamamos ao Senhor','Dt 26:7'],['Alegra-te com o levita e o estrangeiro','Dt 26:11'],['Povo seu próprio','Dt 26:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Mas, agora, Cristo ressuscitou dos mortos e foi feito as primícias dos que dormem.','1Co 15:20'],['Vós sois... povo adquirido, para que anuncieis as virtudes daquele que vos chamou.','1Pe 2:9'],['Que tens tu que não tenhas recebido?','1Co 4:7']]},
 promessa:{t:'Deus faz do seu povo um tesouro próprio', ref:'Dt 26:18; 1Pe 2:9'},
 versiculo:{v:'Arameu, prestes a perecer, foi meu pai, e desceu ao Egito', ref:'Dt 26:5'},
 conversa:['O que se levava no cesto? (Dt 26:2)','Quem era o "arameu" da confissão? (Dt 26:5)','O que Deus declarou sobre Israel? (Dt 26:18)'],
 read:'Leiam Deuteronômio 26:5-11. Depois, cada um conte em três frases a "confissão" da sua própria história com Deus.',
 estudo:{
  leitura:'Deuteronômio 26; Gênesis 28:1-5; Salmo 136; 1 Coríntios 15:20-23; 1 Pedro 2:9-10',
  interpretar:[
   {q:'Por que levar o primeiro fruto, e não o último?',
    ops:['Para reconhecer que tudo vem de Deus, antes de usar o resto','Porque o primeiro fruto era o mais doce e agradava mais ao sacerdote','Para pagar a Deus uma dívida pela compra da terra de Canaã'],
    com:'As primícias honravam a Deus como dono da colheita (Dt 26:2,10; Pv 3:9).', refs:'Dt 26:2,10; Pv 3:9-10'},
   {q:'Por que a oferta vinha com uma história?',
    com:'Para que o ofertante lembrasse que não era dono de nada por mérito: era descendente de um arameu errante, salvo pela graça (Dt 26:5-9). Gratidão nasce da memória.', refs:'Dt 26:5-10; Sl 136'},
   {q:'Como a aliança aparece em Dt 26:17-18?',
    ops:['Deus e o povo declaram um ao outro: tu és meu Deus, vós sois meu povo','Deus promete tudo e o povo não responde nada, porque não havia entendido as palavras','O povo escolhe Deus como rei, e Deus aceita com a condição de receber um templo'],
    com:'Hoje fizeste dizer ao Senhor que te será por Deus; e o Senhor te fez dizer que lhe serás por povo (Dt 26:17-18).', refs:'Dt 26:16-19; Jr 31:33'}
  ],
  comparar:{t:'as primícias', passagens:[
    {ref:'Dt 26:2', t:'Tomarás das primícias de todos os frutos da terra.'},
    {ref:'1Co 15:20', t:'Cristo ressuscitou dos mortos e foi feito as primícias dos que dormem.'},
    {ref:'Tg 1:18', t:'Para que fôssemos como primícias das suas criaturas.'}],
   q:'O que essas passagens mostram?',
   com:'O primeiro fruto oferecido a Deus aponta para Cristo ressuscitado, o primeiro de uma grande colheita.'},
  cristo:'O israelita oferecia as primícias e contava como Deus o tirou da morte. Cristo ressuscitou no dia das primícias, como primeiro fruto da colheita da ressurreição (1Co 15:20). Nele, a nossa confissão começa: estávamos perdidos, clamamos, e Deus nos tirou com mão forte.',
  aplicar:['Escreva a sua "confissão" em três frases: de onde Deus tirou você.','Separe o primeiro, não o último, para Deus nesta semana.']
 }});

/* ===================== Dt 27–28 ===================== */
CAPS.push({...ERA, id:'dt-22', title:'Deuteronômio 27–28: Ebal e Gerizim, a bênção e a maldição', ref:'Dt 27–28',
 scenes:[
  {place:'Pedras caiadas', ref:'Dt 27:1-8', bg:'siquem', cue:'alianca', flags:{altar:true, gente:[{...MOI, x:150},{id:'anciao',nm:'Ancião',k:'old',r:'laD',x:240}]},
   hot:[{n:'pedras',x:300,y:240,label:'A lei escrita'}], beats:[
    {who:'Moisés', t:'No dia em que passardes o Jordão, levantar-te-ás umas pedras grandes e as caiarás com cal. E nelas escreverás todas as palavras desta lei, exprimindo-as bem.', ref:'Dt 27:2-3,8'},
    {game:'lacuna', w:'cal', ops:['ouro','sangue']},
    {game:'texto', q:'Onde a lei seria escrita?', ops:['Em pedras grandes caiadas, no monte Ebal','Num rolo de ouro','Na areia do Jordão'], ref:'Dt 27:2-4', tip:'Para todo o povo ver.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'E todo o povo dirá: Amém', ref:'Dt 27:11-26', bg:'siquem', cue:'luto', flags:{gente:[{...LEVI, x:200},...HEB.map((h,i) => ({...h, x:90 + i*100}))]},
   hot:[{n:'amem',x:300,y:240,label:'Doze maldições'}], beats:[
    {nar:'Seis tribos ficariam sobre o monte Gerizim para abençoar o povo, e seis sobre o monte Ebal para amaldiçoar. Os levitas diriam em alta voz, e todo o povo responderia: Amém.', ref:'Dt 27:12-15'},
    {game:'lacuna', w:'Amém', ops:['Aleluia','Hosana']},
    {who:'Os levitas', t:'Maldito aquele que não confirmar as palavras desta lei, não as cumprindo!', ref:'Dt 27:26'},
    {game:'texto', q:'Qual é a última maldição de Dt 27?', ops:['Quem não cumprir as palavras da lei','Quem não tiver filhos','Quem morar longe'], ref:'Dt 27:26', tip:'Paulo cita este versículo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Bênçãos e maldições', ref:'Dt 28', bg:'campina', cue:'sonho', flags:{gente:[{...MOI, x:200}]},
   hot:[{n:'bencaos',x:300,y:240,label:'Cabeça e não cauda'}], beats:[
    {who:'Moisés', t:'E todas estas bênçãos virão sobre ti e te alcançarão, quando ouvires a voz do Senhor, teu Deus. Bendito serás tu na cidade e bendito serás no campo.', ref:'Dt 28:2-3'},
    {game:'lacuna', w:'bênçãos', ops:['pragas','batalhas']},
    {nar:'O Senhor te porá por cabeça e não por cauda. Mas, se não deres ouvidos, o Senhor te espalhará entre todos os povos, desde uma extremidade da terra até à outra.', ref:'Dt 28:13,15,64'},
    {game:'classificar', prompt:'Bênção ou maldição?', cats:['Bênção (Dt 28:1-14)','Maldição (Dt 28:15-68)'], ref:'Dt 28', done:'As maldições são mais longas que as bênçãos: a desobediência levaria até ao exílio entre as nações.', items:[
      {t:'Bendito na cidade e no campo', c:'Bênção (Dt 28:1-14)', ref:'Dt 28:3'},
      {t:'Abrirá o seu bom tesouro, o céu', c:'Bênção (Dt 28:1-14)', ref:'Dt 28:12'},
      {t:'Espalhado entre todos os povos', c:'Maldição (Dt 28:15-68)', ref:'Dt 28:64'},
      {t:'Os céus serão de bronze', c:'Maldição (Dt 28:15-68)', ref:'Dt 28:23'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E todas estas bênçãos virão sobre ti e te alcançarão, quando ouvires a voz do Senhor', ref:'Dt 28:2'}
  ]}
 ],
 notes:{
  pedras:{tipo:'hist', t:'A lei escrita', p:['Depois do Jordão, a lei seria escrita em pedras grandes caiadas no monte Ebal, junto a um altar de pedras não lavradas (Dt 27:2-8). Josué cumpriu isso (Js 8:30-35).','Os montes Ebal e Gerizim ficam frente a frente, com Siquém no vale entre eles, como um anfiteatro natural, onde a voz se ouve de um lado ao outro.'], src:'Dt 11:29; 27:1-8; Js 8:30-35.'},
  amem:{tipo:'teo', t:'Doze maldições', p:['Os levitas proclamavam doze maldições, sobre pecados muitas vezes ocultos: idolatria em segredo, desprezo aos pais, mudar o marco do vizinho, enganar o cego, perverter o direito do pobre, suborno (Dt 27:15-25). A cada uma, o povo dizia amém.','A última resume tudo: maldito quem não cumprir as palavras desta lei (Dt 27:26). Paulo cita esse versículo para mostrar que ninguém se justifica pela lei, e que Cristo nos resgatou da maldição (Gl 3:10,13).'], src:'Dt 27:11-26; Gl 3:10-14.'},
  bencaos:{tipo:'teo', t:'Cabeça e não cauda', p:['As bênçãos alcançariam a cidade, o campo, os filhos, a colheita, o rebanho, a chuva: Israel seria cabeça e não cauda (Dt 28:1-14). Henry lembra que Deus é tardio em irar-se, mas rápido em mostrar misericórdia.','As maldições, muito mais longas, descrevem fome, doença, derrota, cerco e por fim o exílio entre as nações (Dt 28:15-68). A história de Israel cumpriu essas palavras com a Assíria e a Babilônia (2Rs 17:6-23; 25). Henry diz que, aonde o pecador vai, a maldição de Deus o segue.'], src:'Lv 26; Dt 28; 2Rs 17:6-23; 25:1-21; Dn 9:11; Matthew Henry, Comentário sobre Deuteronômio 28.'}
 },
 endTitle:'Bênção e maldição', endText:'Moisés mandou que, depois do Jordão, a lei fosse escrita em pedras caiadas no monte Ebal. Seis tribos ficariam no Gerizim para abençoar e seis no Ebal para amaldiçoar; os levitas proclamariam doze maldições, e o povo responderia amém. Depois Moisés descreveu as bênçãos da obediência, na cidade e no campo, e as maldições da desobediência, que chegariam até o exílio entre as nações.',
 events:[['Pedras caiadas com a lei','Dt 27:2'],['O altar no Ebal','Dt 27:5'],['Gerizim e Ebal','Dt 27:12-13'],['E todo o povo dirá amém','Dt 27:15'],['Bendito na cidade e no campo','Dt 28:3'],['Espalhado entre os povos','Dt 28:64']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Todos aqueles, pois, que são das obras da lei estão debaixo da maldição.','Gl 3:10'],['Cristo nos resgatou da maldição da lei, fazendo-se maldição por nós.','Gl 3:13'],['Que nos abençoou com todas as bênçãos espirituais nos lugares celestiais em Cristo.','Ef 1:3']]},
 promessa:{t:'As bênçãos de Deus alcançam quem ouve a sua voz', ref:'Dt 28:2; Ef 1:3'},
 versiculo:{v:'E todas estas bênçãos virão sobre ti e te alcançarão, quando ouvires a voz do Senhor', ref:'Dt 28:2'},
 conversa:['Onde a lei seria escrita? (Dt 27:2-4)','O que o povo respondia às maldições? (Dt 27:15)','Qual a pior maldição de Dt 28? (Dt 28:64)'],
 read:'Leiam Deuteronômio 27:26 e Gálatas 3:10-14. Perguntem: como Cristo transforma a maldição em bênção?',
 estudo:{
  leitura:'Deuteronômio 27–28; Josué 8:30-35; Daniel 9:4-14; Gálatas 3:10-14; Efésios 1:3',
  interpretar:[
   {q:'Por que o povo dizia amém às maldições?',
    ops:['Para concordar publicamente com a justiça de Deus','Para mostrar que tinham medo dos levitas armados','Para terminar mais depressa aquela longa cerimônia'],
    com:'Dizer amém era assumir a aliança diante de todos (Dt 27:15-26). Ninguém podia alegar que não sabia.', refs:'Dt 27:14-26; Ne 8:6'},
   {q:'As maldições de Dt 28 se cumpriram?',
    com:'Sim. A Assíria e a Babilônia levaram o povo ao exílio, como Moisés advertiu (Dt 28:36,64; 2Rs 17:6-23; 25). Daniel reconheceu isso na sua oração (Dn 9:11-13).', refs:'Dt 28:36,64; 2Rs 17:23; Dn 9:11-13'},
   {q:'Como Paulo resolve Dt 27:26?',
    ops:['Cristo se fez maldição por nós para nos dar a bênção de Abraão','Cristo anulou a lei, e por isso ela nunca amaldiçoou ninguém de fato','Cristo cumpriu metade da lei, e nós devemos cumprir a outra metade'],
    com:'Ninguém cumpre a lei perfeitamente (Gl 3:10). Cristo levou a maldição no madeiro (Gl 3:13) para que a bênção chegasse aos gentios (Gl 3:14).', refs:'Gl 3:10-14'}
  ],
  comparar:{t:'maldição e bênção', passagens:[
    {ref:'Dt 27:26', t:'Maldito aquele que não confirmar as palavras desta lei.'},
    {ref:'Gl 3:13', t:'Cristo nos resgatou da maldição da lei, fazendo-se maldição por nós.'},
    {ref:'Ef 1:3', t:'Que nos abençoou com todas as bênçãos espirituais... em Cristo.'}],
   q:'O que essas passagens mostram?',
   com:'A lei pronuncia maldição sobre o desobediente; Cristo a carrega e nos dá todas as bênçãos.'},
  cristo:'No Ebal e no Gerizim, Israel ouviu bênçãos e maldições, e disse amém. Ninguém cumpriu a lei por inteiro, e as maldições chegaram até o exílio. Jesus cumpriu a lei e levou a maldição sobre si no madeiro (Gl 3:13); nele somos abençoados com todas as bênçãos (Ef 1:3).',
  aplicar:['Agradeça por estar "no Gerizim" por causa de Cristo, e não por mérito.','Que área precisa voltar a "ouvir a voz do Senhor"?']
 }});

})();
