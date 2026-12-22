/* Isaías por blocos, lote 2: Is 9 – 23. */
window.CAPS = window.CAPS || [];
(function(){
const REIS = {era:'reis', eraName:'O reino dividido: Israel e Judá'}, JUDA = {era:'juda', eraName:'Judá sozinho: de Ezequias à queda de Jerusalém'};
const ISA = {id:'isaias', nm:'Isaías', k:'old', r:'laA'};
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judia',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',r:'laA',x:230},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:290}];

/* ===================== Is 9:1-7 ===================== */
CAPS.push({...REIS, id:'is-07', title:'Isaías 9:1-7: um menino nos nasceu', ref:'Is 9:1-7',
 scenes:[
  {place:'A Galileia dos gentios', ref:'Is 9:1-2', bg:'jordao', cue:'sonho', flags:{noite:true, gente:POVO.slice(0,3)},
   hot:[{n:'galileia',x:300,y:240,label:'A primeira terra a cair'}], beats:[
    {nar:'Mas a terra que foi angustiada não será entenebrecida. Nos primeiros tempos, tornou desprezível a terra de Zebulom e a terra de Naftali; mas, nos últimos, a enobreceu: a Galileia dos gentios.', ref:'Is 9:1'},
    {who:'Isaías', t:'O povo que andava em trevas viu uma grande luz, e sobre os que habitavam na região da sombra de morte resplandeceu a luz.', ref:'Is 9:2'},
    {game:'lacuna', w:'luz', ops:['nuvem','muralha']},
    {game:'texto', q:'O que o povo que andava em trevas viu?', ops:['Uma grande luz','Um exército','Uma tempestade'], ref:'Is 9:2', tip:'Na Galileia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O jugo quebrado', ref:'Is 9:3-5', bg:'campina', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'midia',x:300,y:240,label:'Como no dia dos midianitas'}], beats:[
    {nar:'Tu multiplicaste esta nação, a alegria lhe aumentaste. Porque tu quebraste o jugo que pesava sobre ele, e a vara que lhe feria os ombros, como no dia dos midianitas.', ref:'Is 9:3-4'},
    {game:'lacuna', w:'jugo', ops:['pão','cântico']},
    {game:'texto', q:'A que vitória antiga Isaías compara a libertação?', ops:['Ao dia dos midianitas, com Gideão','À travessia do Jordão','À queda de Jericó'], ref:'Is 9:4; Jz 7', tip:'Uma vitória dada por Deus, com poucos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um menino nos nasceu', ref:'Is 9:6-7', bg:'ceu', cue:'sonho', flags:{gloria:true},
   hot:[{n:'nomes',x:300,y:240,label:'Quatro nomes'}], beats:[
    {nar:'Porque um menino nos nasceu, um filho se nos deu; e o principado está sobre os seus ombros; e o seu nome será Maravilhoso, Conselheiro, Deus Forte, Pai da Eternidade, Príncipe da Paz.', ref:'Is 9:6'},
    {game:'lacuna', w:'Paz', ops:['Guerra','Terra']},
    {nar:'Do incremento deste principado e da paz não haverá fim, sobre o trono de Davi e no seu reino. O zelo do Senhor dos Exércitos fará isto.', ref:'Is 9:7'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['A terra angustiada não ficará em trevas','A Galileia dos gentios','O povo em trevas viu uma grande luz','Quebraste o jugo como no dia dos midianitas','Um menino nos nasceu','Do seu reino e da paz não haverá fim'], ref:'Is 9:1-7', done:'Na terra mais escura, a Galileia, nasceria a luz: um menino com nomes de Deus, que reinaria no trono de Davi para sempre. É Jesus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Porque um menino nos nasceu, um filho se nos deu', ref:'Is 9:6'}
  ]}
 ],
 notes:{
  galileia:{tipo:'hist', t:'A primeira terra a cair', p:['Zebulom e Naftali, no norte, foram as primeiras terras de Israel tomadas pela Assíria, em 732 a.C. (2Rs 15:29). A região se encheu de estrangeiros e ganhou o apelido de "Galileia dos gentios".','Justamente ali, a terra mais humilhada, Isaías promete que brilharia uma grande luz (Is 9:1-2). Mateus mostra o cumprimento quando Jesus foi morar em Cafarnaum e começou a pregar (Mt 4:12-17).'], src:'2Rs 15:29; Is 9:1-2; Mt 4:12-17; Jo 8:12.'},
  midia:{tipo:'hist', t:'Como no dia dos midianitas', p:['Isaías lembra a vitória de Gideão sobre os midianitas, quando Deus libertou Israel com apenas 300 homens, tochas e trombetas (Jz 7).','Assim seria a nova libertação: obra de Deus, não da força humana. As botas e as roupas de guerra seriam queimadas, porque a guerra acabaria (Is 9:5).'], src:'Jz 7; Is 9:3-5; 10:26.'},
  nomes:{tipo:'teo', t:'Quatro nomes', p:['O menino tem quatro nomes duplos: Maravilhoso Conselheiro (sabedoria acima da humana), Deus Forte (o mesmo título de Deus em Is 10:21), Pai da Eternidade (cuida do seu povo para sempre) e Príncipe da Paz (Is 9:6).','Ele reinaria no trono de Davi, sem fim (Is 9:7). O anjo disse a Maria quase as mesmas palavras: o Senhor lhe dará o trono de Davi, e o seu reino não terá fim (Lc 1:32-33).'], src:'2Sm 7:12-16; Is 9:6-7; 10:21; Lc 1:31-33; 2:11.'}
 },
 endTitle:'Um menino nos nasceu', endText:'A terra que sofreu não ficará para sempre nas trevas. Zebulom e Naftali, a Galileia dos gentios, foram as primeiras terras humilhadas; mas no futuro Deus as honrará. O povo que andava nas trevas viu uma grande luz; sobre os que moravam na terra da sombra da morte, a luz brilhou. Tu quebraste o jugo pesado do teu povo, como no dia em que Gideão venceu os midianitas. Porque um menino nos nasceu, um filho nos foi dado, e o governo está sobre os seus ombros; o seu nome será Maravilhoso Conselheiro, Deus Forte, Pai Eterno, Príncipe da Paz. O seu governo e a sua paz não terão fim, no trono de Davi, para sempre.',
 events:[['A terra angustiada','Is 9:1'],['A Galileia dos gentios','Is 9:1'],['Uma grande luz','Is 9:2'],['O jugo quebrado','Is 9:4'],['Um menino nos nasceu','Is 9:6'],['O trono de Davi para sempre','Is 9:7']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O povo que estava assentado em trevas viu uma grande luz.','Mt 4:16'],['Na cidade de Davi, vos nasceu hoje o Salvador, que é Cristo, o Senhor.','Lc 2:11'],['O seu Reino não terá fim.','Lc 1:33']]},
 promessa:{t:'Do seu reino e da paz não haverá fim', ref:'Is 9:7'},
 versiculo:{v:'Porque um menino nos nasceu, um filho se nos deu', ref:'Is 9:6'},
 conversa:['Onde brilharia a grande luz? (Is 9:1-2)','Quais são os nomes do menino? (Is 9:6)','Quanto tempo durará o seu reino? (Is 9:7)'],
 read:'Leiam Isaías 9:1-7 e Mateus 4:12-17. Perguntem: qual dos nomes do menino eu mais preciso hoje?',
 estudo:{
  leitura:'Juízes 7:15-25; 2 Samuel 7:12-16; Isaías 9:1-7; Mateus 4:12-17; Lucas 1:26-33; 2:8-14',
  interpretar:[
   {q:'Por que a Galileia é importante nessa profecia?',
    ops:['Porque foi a terra mais humilhada e ali brilharia a luz','Porque era a terra mais rica e ali ficaria o palácio do Messias','Porque foi ali que Davi nasceu e venceu o gigante Golias'],
    com:'A Galileia dos gentios. O povo que andava em trevas viu uma grande luz (Is 9:1-2).', refs:'Is 9:1-2; Mt 4:13-16'},
   {q:'O que os nomes do menino mostram sobre ele?',
    com:'Que ele é mais que humano: sábio como ninguém, Deus Forte, cuidador eterno e trazedor de paz (Is 9:6).', refs:'Is 9:6; 10:21'},
   {q:'Onde e por quanto tempo ele reinaria?',
    ops:['No trono de Davi, para sempre','No Egito, por cem anos','Em Babilônia, por setenta anos'],
    com:'Sobre o trono de Davi e no seu reino... desde agora e para sempre (Is 9:7).', refs:'Is 9:7; Lc 1:32-33'}
  ],
  comparar:{t:'o filho de Davi', passagens:[
    {ref:'2Sm 7:16', t:'O teu trono será firme para sempre.'},
    {ref:'Is 9:7', t:'Sobre o trono de Davi e no seu reino.'},
    {ref:'Lc 1:32-33', t:'Deus, o Senhor, lhe dará o trono de Davi, seu pai... e o seu Reino não terá fim.'}],
   q:'O que essas passagens mostram?',
   com:'A promessa a Davi passa por Isaías e se cumpre em Jesus.'},
  cristo:'Isaías anunciou uma luz na Galileia e um menino com nomes de Deus no trono de Davi. Jesus cresceu em Nazaré, na Galileia, e começou a pregar em Cafarnaum, e Mateus escreve: o povo em trevas viu uma grande luz (Mt 4:16). Os anjos anunciaram o Salvador nascido na cidade de Davi (Lc 2:11), e o seu reino não terá fim.',
  aplicar:['Escolha um dos nomes de Is 9:6 e ore a Jesus por ele esta semana.','Leve a luz de Cristo a alguém que esteja em "trevas" (tristeza, medo, solidão).']
 }});

/* ===================== Is 9:8 – 10:34 ===================== */
CAPS.push({...REIS, id:'is-08', title:'Isaías 9:8 – 10:34: a Assíria, vara da ira de Deus', ref:'Is 9:8 – 10:34',
 scenes:[
  {place:'A sua mão ainda está estendida', ref:'Is 9:8 – 10:4', bg:'portas', cue:'luto', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'refrao',x:300,y:240,label:'Um refrão quatro vezes'}], beats:[
    {nar:'Os tijolos caíram, mas com pedras lavradas tornaremos a edificar, dizia Efraim com soberba. Contudo, o povo não se voltou para quem o feria.', ref:'Is 9:10,13'},
    {who:'Isaías', t:'Com tudo isto não se apartou a sua ira, mas ainda está estendida a sua mão.', ref:'Is 9:12'},
    {game:'lacuna', w:'estendida', ops:['fechada','cansada']},
    {game:'texto', q:'Como Israel reagiu às disciplinas de Deus?', ops:['Com orgulho, sem se voltar para Deus','Com arrependimento','Com louvor'], ref:'Is 9:10,13', tip:'Os tijolos caíram... edificaremos de novo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ai da Assíria', ref:'Is 10:5-19', bg:'palacio', cue:'luto', flags:{gente:[{id:'reiassirio',nm:'Rei da Assíria',r:'laB',x:200}]},
   hot:[{n:'vara',x:300,y:240,label:'O machado se gaba?'}], beats:[
    {nar:'Ai da Assíria, a vara da minha ira! Ela não o entende assim; antes, no seu coração, intenta destruir.', ref:'Is 10:5,7'},
    {game:'lacuna', w:'vara', ops:['coroa','fonte']},
    {who:'Isaías', t:'Porventura, gloriar-se-á o machado contra o que corta com ele?', ref:'Is 10:15'},
    {game:'texto', q:'O que a imagem do machado ensina?', ops:['Que a Assíria era instrumento nas mãos de Deus','Que a Assíria era mais forte que Deus','Que Israel cortava árvores'], ref:'Is 10:15', tip:'A ferramenta não se gaba contra quem a usa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um resto voltará', ref:'Is 10:20-34', bg:'estrada', cue:'alianca', flags:{gente:POVO.slice(1,4)},
   hot:[{n:'resto',x:300,y:240,label:'O nome do filho de Isaías'}], beats:[
    {nar:'Os restantes se voltarão, os restantes de Jacó, para o Deus forte. Não temas, povo meu, que habitas em Sião, a Assíria.', ref:'Is 10:21,24'},
    {game:'lacuna', w:'restantes', ops:['soldados','reis']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Os tijolos caíram, edificaremos de novo','Ainda está estendida a sua mão','Ai da Assíria, vara da minha ira','O machado se gloria contra quem corta?','Os restantes se voltarão ao Deus forte','Não temas a Assíria, povo meu'], ref:'Is 9:8 – 10:34', done:'Deus usou a Assíria para disciplinar o seu povo, mas a Assíria se orgulhou e também seria julgada. No fim, um resto voltaria ao Deus forte.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Os restantes se voltarão, os restantes de Jacó, para o Deus forte', ref:'Is 10:21'}
  ]}
 ],
 notes:{
  refrao:{tipo:'teo', t:'Um refrão quatro vezes', p:['Is 9:8 – 10:4 é um poema com quatro estrofes, cada uma terminando com o mesmo refrão: com tudo isto não se apartou a sua ira, mas ainda está estendida a sua mão (Is 9:12,17,21; 10:4).','Israel do norte (Efraim) recebia disciplinas e respondia com orgulho: os tijolos caíram, construiremos com pedras melhores (Is 9:10). Sem arrependimento, os golpes continuavam.'], src:'Am 4:6-11; Is 9:8 – 10:4; Hb 12:5-11.'},
  vara:{tipo:'teo', t:'O machado se gaba?', p:['Deus chama a Assíria de "vara da minha ira": um instrumento para disciplinar o povo infiel (Is 10:5-6). Mas a Assíria não sabia disso; queria apenas conquistar e se gabava da própria força (Is 10:7-14).','Por isso Deus pergunta: o machado se gaba contra quem o usa? (Is 10:15). Deus é soberano até sobre impérios que não o conhecem, e julga o orgulho deles também.'], src:'Is 10:5-19; 37:21-38; Pv 21:1; At 4:27-28.'},
  resto:{tipo:'teo', t:'O nome do filho de Isaías', p:['"Um resto voltará" é o nome do primeiro filho de Isaías, Sear-Jasube (Is 7:3). Em Is 10:20-22, a promessa se explica: de um povo numeroso como a areia, só um resto voltaria, mas voltaria de verdade ao Deus forte.','"Deus forte" é o mesmo título do menino de Is 9:6. Paulo cita este texto: o remanescente será salvo (Rm 9:27).'], src:'Is 7:3; 9:6; 10:20-34; Rm 9:27-29; 11:5.'}
 },
 endTitle:'A vara e o resto', endText:'O povo de Israel do norte dizia com orgulho: os tijolos caíram, mas construiremos com pedras lavradas. Deus mandava disciplinas, mas eles não voltavam para ele; e a cada vez o refrão se repete: com tudo isso, a sua ira não passou, a sua mão continua estendida. Então Deus diz: ai da Assíria, a vara da minha ira! Eu a uso para disciplinar um povo ímpio, mas ela pensa só em destruir e se gaba: fiz tudo com a força da minha mão. Será que o machado se gaba contra quem corta com ele? A Assíria também seria julgada. E um resto de Jacó voltaria para o Deus forte. Não tenha medo da Assíria, meu povo.',
 events:[['Os tijolos caíram','Is 9:10'],['A mão ainda estendida','Is 9:12'],['Ai da Assíria','Is 10:5'],['O machado se gloria?','Is 10:15'],['Os restantes se voltarão','Is 10:21'],['Não temas a Assíria','Is 10:24']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O remanescente é que será salvo.','Rm 9:27'],['Ficou um resto, segundo a eleição da graça.','Rm 11:5'],['Deus resiste aos soberbos.','Tg 4:6']]},
 promessa:{t:'Um resto voltará ao Deus forte', ref:'Is 10:21'},
 versiculo:{v:'Os restantes se voltarão, os restantes de Jacó, para o Deus forte', ref:'Is 10:21'},
 conversa:['O que Efraim dizia com orgulho? (Is 9:10)','Do que Deus chama a Assíria? (Is 10:5)','Quem voltará ao Deus forte? (Is 10:21)'],
 read:'Leiam Isaías 10:5-15 e Provérbios 21:1. Perguntem: o que significa que Deus governa até sobre os poderosos?',
 estudo:{
  leitura:'2 Reis 17:1-23; Isaías 9:8 – 10:34; Amós 4:6-12; Romanos 9:27-29; 11:1-6',
  interpretar:[
   {q:'O que o refrão "ainda está estendida a sua mão" mostra?',
    ops:['Que a disciplina continuava porque o povo não se arrependia','Que Deus queria ajudar o povo, mas já não tinha forças para fazer isso','Que Deus tinha terminado o juízo e oferecia agora a paz'],
    com:'Com tudo isto não se apartou a sua ira, mas ainda está estendida a sua mão (Is 9:12).', refs:'Is 9:12-13'},
   {q:'Por que a Assíria também seria julgada?',
    com:'Porque, sendo só um instrumento de Deus, ela se encheu de orgulho e quis destruir por conta própria (Is 10:7-15).', refs:'Is 10:5-19'},
   {q:'Quem voltaria ao Deus forte?',
    ops:['Um resto de Jacó','O exército da Assíria','Todos, sem exceção alguma'],
    com:'Os restantes se voltarão, os restantes de Jacó, para o Deus forte (Is 10:21).', refs:'Is 10:20-22'}
  ],
  comparar:{t:'o resto', passagens:[
    {ref:'Is 10:22', t:'Só um resto dele se converterá.'},
    {ref:'Rm 9:27', t:'O remanescente é que será salvo.'},
    {ref:'Rm 11:5', t:'Ficou um resto, segundo a eleição da graça.'}],
   q:'O que essas passagens mostram?',
   com:'Deus sempre guarda um povo fiel pela sua graça.'},
  cristo:'Isaías diz que um resto voltaria ao "Deus forte", o mesmo nome do menino de Is 9:6. Jesus é esse Deus forte para quem o resto volta. Paulo explica que, em Cristo, Deus guarda um remanescente segundo a eleição da graça (Rm 11:5). E a Assíria orgulhosa, como todo poder humano, se curva diante dele (Fp 2:10).',
  aplicar:['Pense numa disciplina de Deus na sua vida e responda com arrependimento, não com orgulho.','Agradeça porque Deus governa até sobre os poderosos.']
 }});

/* ===================== Is 11–12 ===================== */
CAPS.push({...REIS, id:'is-09', title:'Isaías 11–12: o rebento do tronco de Jessé', ref:'Is 11–12',
 scenes:[
  {place:'Um rebento do tronco', ref:'Is 11:1-5', bg:'campo', cue:'sonho', flags:{gloria:true},
   hot:[{n:'rebento',x:300,y:240,label:'Do toco cortado'}], beats:[
    {nar:'Porque brotará um rebento do tronco de Jessé, e das suas raízes um renovo frutificará. E repousará sobre ele o Espírito do Senhor, o espírito de sabedoria e de inteligência.', ref:'Is 11:1-2'},
    {game:'lacuna', w:'Jessé', ops:['Saul','Acaz']},
    {nar:'Mas julgará com justiça os pobres e decidirá com equidade a favor dos mansos da terra.', ref:'Is 11:4'},
    {game:'texto', q:'O que repousaria sobre o rebento de Jessé?', ops:['O Espírito do Senhor','Uma coroa de ouro','Um exército'], ref:'Is 11:2', tip:'Sabedoria, conselho, fortaleza...'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O lobo e o cordeiro', ref:'Is 11:6-16', bg:'campina', cue:'campo', flags:{gente:[{id:'menino',nm:'Menino',r:'laC',s:.7,b:false,x:200}]},
   hot:[{n:'paz2',x:300,y:240,label:'A terra cheia do conhecimento'}], beats:[
    {nar:'E morará o lobo com o cordeiro, e o leopardo com o cabrito se deitará; e um menino pequeno os guiará.', ref:'Is 11:6'},
    {game:'lacuna', w:'cordeiro', ops:['leão','urso']},
    {nar:'Porque a terra se encherá do conhecimento do Senhor, como as águas cobrem o mar.', ref:'Is 11:9'},
    {game:'texto', q:'Com o que a terra se encherá?', ops:['Com o conhecimento do Senhor','Com exércitos','Com ouro'], ref:'Is 11:9', tip:'Como as águas cobrem o mar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'As fontes da salvação', ref:'Is 12', bg:'jordao', cue:'alianca', flags:{gente:POVO},
   hot:[{n:'fontes',x:300,y:240,label:'Um novo cântico de Moisés'}], beats:[
    {who:'Isaías', t:'Eis que Deus é a minha salvação; eu confiarei e não temerei, porque o Senhor Jeová é a minha força e o meu cântico.', ref:'Is 12:2'},
    {game:'lacuna', w:'salvação', ops:['ruína','dúvida']},
    {nar:'E vós, com alegria, tirareis águas das fontes da salvação.', ref:'Is 12:3'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Brotará um rebento do tronco de Jessé','O Espírito do Senhor repousará sobre ele','Julgará com justiça os pobres','O lobo morará com o cordeiro','A terra cheia do conhecimento do Senhor','Tirareis águas das fontes da salvação'], ref:'Is 11–12', done:'Do toco cortado da casa de Davi, brotaria o Rei cheio do Espírito, que traria justiça, paz e o conhecimento de Deus a toda a terra. O povo cantaria: Deus é a minha salvação.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eis que Deus é a minha salvação; eu confiarei e não temerei', ref:'Is 12:2'}
  ]}
 ],
 notes:{
  rebento:{tipo:'teo', t:'Do toco cortado', p:['O capítulo 10 terminou com a floresta da Assíria cortada (Is 10:33-34). O capítulo 11 começa com outro toco: a casa de Davi, reduzida a um tronco cortado. Dele brotaria um rebento (Is 11:1).','Sobre esse Rei repousaria o Espírito com sete qualidades: sabedoria, inteligência, conselho, fortaleza, conhecimento e temor do Senhor (Is 11:2). Ele julgaria os pobres com justiça (Is 11:3-5). Jesus foi ungido pelo Espírito no batismo (Mt 3:16).'], src:'Is 10:33 – 11:5; Mt 3:16; Lc 4:18; Rm 15:12; Ap 5:5.'},
  paz2:{tipo:'teo', t:'A terra cheia do conhecimento', p:['O reino do rebento traz uma paz que alcança até a criação: lobo e cordeiro, leão e boi, uma criança brincando junto à cobra (Is 11:6-8). É a criação restaurada, sem violência.','O motivo: a terra estará cheia do conhecimento do Senhor como as águas cobrem o mar (Is 11:9). A raiz de Jessé será uma bandeira para as nações (Is 11:10), texto que Paulo cita sobre os gentios (Rm 15:12).'], src:'Is 11:6-16; 65:25; Hc 2:14; Rm 8:19-22; 15:12.'},
  fontes:{tipo:'teo', t:'Um novo cântico de Moisés', p:['Isaías 12 é um hino para "aquele dia" da salvação. "O Senhor é a minha força e o meu cântico" repete o cântico de Moisés depois do mar Vermelho (Êx 15:2).','"Tirareis águas das fontes da salvação" (Is 12:3) lembra a água da rocha no deserto. Na Festa dos Tabernáculos, Jesus clamou: se alguém tem sede, venha a mim e beba (Jo 7:37).'], src:'Êx 15:2; 17:6; Is 12; Jo 4:14; 7:37-38.'}
 },
 endTitle:'O rebento de Jessé', endText:'Do tronco cortado de Jessé, pai de Davi, brotará um ramo, e o Espírito do Senhor repousará sobre ele: espírito de sabedoria e entendimento, de conselho e de poder, de conhecimento e de temor do Senhor. Ele julgará os pobres com justiça e defenderá os humildes. No seu reino, o lobo morará com o cordeiro, o leopardo se deitará com o cabrito, e uma criança pequena os guiará; ninguém fará mal no santo monte, porque a terra estará cheia do conhecimento do Senhor como as águas cobrem o mar. Naquele dia, o povo cantará: Deus é a minha salvação; confiarei e não terei medo. Com alegria vocês tirarão água das fontes da salvação.',
 events:[['O rebento do tronco de Jessé','Is 11:1'],['O Espírito repousará sobre ele','Is 11:2'],['Justiça aos pobres','Is 11:4'],['O lobo com o cordeiro','Is 11:6'],['A terra cheia do conhecimento','Is 11:9'],['As fontes da salvação','Is 12:3']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Virá a raiz de Jessé, aquele que se levanta para reger os gentios.','Rm 15:12'],['O Espírito do Senhor é sobre mim.','Lc 4:18'],['Se alguém tem sede, que venha a mim e beba.','Jo 7:37']]},
 promessa:{t:'A terra se encherá do conhecimento do Senhor', ref:'Is 11:9'},
 versiculo:{v:'Eis que Deus é a minha salvação; eu confiarei e não temerei', ref:'Is 12:2'},
 conversa:['De onde brotaria o rebento? (Is 11:1)','Quem morará com o cordeiro? (Is 11:6)','De onde tiraremos água com alegria? (Is 12:3)'],
 read:'Leiam Isaías 11:1-10 e Lucas 4:16-21. Perguntem: como Jesus mostrou que o Espírito estava sobre ele?',
 estudo:{
  leitura:'Êxodo 15:1-2; Isaías 11–12; Habacuque 2:14; Lucas 4:16-21; João 7:37-39; Romanos 15:8-13',
  interpretar:[
   {q:'O que é o "tronco de Jessé"?',
    ops:['A família de Davi, reduzida a um toco cortado','A cruz de madeira em que o Messias seria morto pelos romanos','A árvore que ficava na entrada da cidade de Belém'],
    com:'Brotará um rebento do tronco de Jessé (Is 11:1); Jessé era o pai de Davi.', refs:'Is 11:1; 1Sm 16:1'},
   {q:'Como será o reino do rebento?',
    com:'De justiça para os pobres e de paz tão completa que até os animais viverão juntos, porque a terra conhecerá o Senhor (Is 11:3-9).', refs:'Is 11:3-9'},
   {q:'O que o cântico de Is 12 lembra?',
    ops:['O cântico de Moisés depois do mar Vermelho','O lamento de Davi pela morte de Saul e Jônatas','O cântico dos anjos no nascimento de Jesus'],
    com:'O Senhor Jeová é a minha força e o meu cântico (Is 12:2; Êx 15:2).', refs:'Is 12:2; Êx 15:2'}
  ],
  comparar:{t:'o rebento', passagens:[
    {ref:'Is 11:1', t:'Brotará um rebento do tronco de Jessé.'},
    {ref:'Jr 23:5', t:'Levantarei a Davi um Renovo justo.'},
    {ref:'Ap 22:16', t:'Eu sou a Raiz e a Geração de Davi.'}],
   q:'O que essas passagens mostram?',
   com:'O rebento prometido aos profetas é Jesus, raiz e descendente de Davi.'},
  cristo:'Do tronco cortado de Davi brotou um rebento: Jesus, nascido da família de Davi quando ela já não tinha trono. Sobre ele desceu o Espírito (Mt 3:16), e ele leu em Nazaré: o Espírito do Senhor é sobre mim (Lc 4:18). Ele é a raiz de Jessé que reúne as nações (Rm 15:12) e a fonte da salvação: quem tem sede, venha a mim e beba (Jo 7:37).',
  aplicar:['Decore Isaías 12:2 e repita-o quando tiver medo.','Ore para que a terra se encha do conhecimento do Senhor, começando pela sua casa.']
 }});

/* ===================== Is 13–14 ===================== */
CAPS.push({...JUDA, id:'is-10', title:'Isaías 13–14: a Babilônia e o rei que caiu do céu', ref:'Is 13–14',
 scenes:[
  {place:'Peso da Babilônia', ref:'Is 13', bg:'palacio', cue:'luto', flags:{gente:[{id:'babilonio',nm:'Babilônio',r:'laB',x:200}]},
   hot:[{n:'peso',x:300,y:240,label:'Os oráculos contra as nações'}], beats:[
    {nar:'Peso da Babilônia, que viu Isaías, filho de Amoz. E Babilônia, o ornamento dos reinos, será como Sodoma e Gomorra, quando Deus as transtornou.', ref:'Is 13:1,19'},
    {game:'lacuna', w:'Babilônia', ops:['Moabe','Tiro']},
    {nar:'Eis que eu despertarei contra eles os medos.', ref:'Is 13:17'},
    {game:'texto', q:'Que povo Deus despertaria contra a Babilônia?', ops:['Os medos','Os egípcios','Os filisteus'], ref:'Is 13:17', tip:'Com os persas, em 539 a.C.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como caíste do céu', ref:'Is 14:3-23', bg:'ceu', cue:'luto', flags:{noite:true},
   hot:[{n:'estrela',x:300,y:240,label:'A estrela da manhã'}], beats:[
    {who:'Isaías', t:'Como caíste do céu, ó estrela da manhã, filha da alva! Tu dizias no teu coração: Eu subirei ao céu, acima das estrelas de Deus exaltarei o meu trono.', ref:'Is 14:12-13'},
    {game:'lacuna', w:'trono', ops:['campo','barco']},
    {nar:'E, contudo, levado serás ao inferno, ao mais profundo do abismo.', ref:'Is 14:15'},
    {game:'texto', q:'Qual era o desejo do rei orgulhoso?', ops:['Subir ao céu e ser semelhante ao Altíssimo','Servir aos pobres','Voltar para casa'], ref:'Is 14:13-14', tip:'O orgulho que derruba.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O que o Senhor determinou', ref:'Is 14:24-32', bg:'portas', cue:'alianca', flags:{gente:[{...ISA, x:200}]},
   hot:[{n:'proposito2',x:300,y:240,label:'Quem o invalidará?'}], beats:[
    {nar:'O Senhor dos Exércitos jurou, dizendo: Como pensei, assim sucederá, e, como determinei, assim se efetuará. Porque o Senhor dos Exércitos o determinou; quem o invalidará?', ref:'Is 14:24,27'},
    {game:'lacuna', w:'determinou', ops:['esqueceu','perdeu']},
    {nar:'O Senhor fundou a Sião, e nela os aflitos do seu povo acharão refúgio.', ref:'Is 14:32'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Peso da Babilônia','Despertarei contra eles os medos','Como caíste do céu, estrela da manhã!','Eu subirei ao céu, exaltarei o meu trono','Levado serás ao abismo','O Senhor determinou; quem o invalidará?'], ref:'Is 13–14', done:'O império mais orgulhoso, que quis subir ao céu, cairia ao abismo. Os planos de Deus ninguém invalida, e em Sião os aflitos acham refúgio.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor dos Exércitos o determinou; quem o invalidará?', ref:'Is 14:27'}
  ]}
 ],
 notes:{
  peso:{tipo:'hist', t:'Os oráculos contra as nações', p:['Os capítulos 13 a 23 são "pesos" (oráculos, cargas) contra as nações vizinhas: Babilônia, Assíria, Filístia, Moabe, Damasco, Etiópia, Egito, Edom, Arábia e Tiro. Deus governa todas elas, não só Israel.','No tempo de Isaías, a Babilônia ainda era menor que a Assíria. Mais de um século depois, ela destruiu Jerusalém (586 a.C.), e em 539 a.C. caiu diante dos medos e persas de Ciro (Is 13:17; Dn 5:28-31).'], src:'Is 13:1-22; 21:9; Jr 51:11; Dn 5:28-31.'},
  estrela:{tipo:'teo', t:'A estrela da manhã', p:['Isaías 14 é uma zombaria contra o rei da Babilônia: ele quis subir acima das estrelas de Deus e ser semelhante ao Altíssimo, e foi derrubado ao abismo (Is 14:12-15). A palavra latina para "estrela da manhã" deu o nome "Lúcifer".','O texto fala diretamente do rei humano. Muitos intérpretes viram nele também um retrato da queda de Satanás, por trás do orgulho dos impérios (Lc 10:18). O orgulho de querer ser como Deus vem desde o Éden (Gn 3:5).'], src:'Gn 3:5; Is 14:3-23; Ez 28:12-17; Lc 10:18; Ap 18.'},
  proposito2:{tipo:'teo', t:'Quem o invalidará?', p:['Deus jura que o seu plano contra a Assíria se cumprirá: o exército seria quebrado na terra de Judá (Is 14:24-25). Isso aconteceu com Senaqueribe em 701 a.C. (Is 37:36).','O plano de Deus alcança toda a terra; ninguém pode desfazê-lo (Is 14:26-27). E Sião, fundada pelo Senhor, é refúgio dos aflitos (Is 14:32).'], src:'Is 14:24-32; 37:36; 46:10; Ef 1:11.'}
 },
 endTitle:'Como caíste do céu', endText:'Isaías recebeu uma mensagem contra a Babilônia: o dia do Senhor viria, e Deus levantaria os medos contra ela; a Babilônia, a joia dos reinos, ficaria como Sodoma e Gomorra. Quando o povo de Deus descansasse, cantaria contra o rei da Babilônia: como você caiu do céu, estrela da manhã, filha da alva! Você dizia no seu coração: subirei ao céu, colocarei o meu trono acima das estrelas de Deus, serei como o Altíssimo. Mas você foi lançado ao mais fundo do abismo. O Senhor dos Exércitos jurou: o que eu planejei vai acontecer. Ele decidiu, e quem poderá desfazer? E os aflitos do seu povo encontrarão refúgio em Sião.',
 events:[['Peso da Babilônia','Is 13:1'],['Os medos despertados','Is 13:17'],['Como Sodoma e Gomorra','Is 13:19'],['Como caíste do céu','Is 14:12'],['Eu subirei ao céu','Is 14:13'],['Quem o invalidará?','Is 14:27']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu via Satanás, como raio, cair do céu.','Lc 10:18'],['Caiu, caiu a grande Babilônia.','Ap 18:2'],['Aquele que faz todas as coisas segundo o conselho da sua vontade.','Ef 1:11']]},
 promessa:{t:'Em Sião os aflitos acharão refúgio', ref:'Is 14:32'},
 versiculo:{v:'O Senhor dos Exércitos o determinou; quem o invalidará?', ref:'Is 14:27'},
 conversa:['Contra quem é o "peso" de Is 13?','O que o rei orgulhoso queria? (Is 14:13-14)','Quem pode invalidar o plano de Deus? (Is 14:27)'],
 read:'Leiam Isaías 14:12-15,24-27 e Filipenses 2:5-11. Perguntem: qual é a diferença entre o rei da Babilônia e Jesus?',
 estudo:{
  leitura:'Gênesis 3:1-6; Isaías 13–14; Daniel 5:22-31; Lucas 10:17-20; Filipenses 2:5-11; Apocalipse 18:1-10',
  interpretar:[
   {q:'Por que Isaías fala contra as nações em Is 13–23?',
    ops:['Porque Deus governa e julga todas as nações','Porque Isaías tinha viajado e conhecido todas elas','Porque Deus queria que Israel dominasse todas elas'],
    com:'Peso da Babilônia, que viu Isaías (Is 13:1).', refs:'Is 13:1; 14:26'},
   {q:'Qual foi o pecado do rei da Babilônia?',
    com:'O orgulho de querer subir ao céu e ser semelhante ao Altíssimo (Is 14:13-14).', refs:'Is 14:12-15'},
   {q:'O que Is 14:27 diz sobre os planos de Deus?',
    ops:['Ninguém pode invalidá-los','Mudam conforme os atos dos reis','São segredos que ninguém conhece'],
    com:'O Senhor dos Exércitos o determinou; quem o invalidará? (Is 14:27).', refs:'Is 14:24-27'}
  ],
  comparar:{t:'subir e descer', passagens:[
    {ref:'Is 14:13-15', t:'Eu subirei ao céu... e, contudo, levado serás ao inferno.'},
    {ref:'Fp 2:7-9', t:'Aniquilou-se a si mesmo... pelo que também Deus o exaltou soberanamente.'},
    {ref:'Lc 14:11', t:'Qualquer que a si mesmo se exaltar será humilhado.'}],
   q:'O que essas passagens mostram?',
   com:'O orgulhoso quis subir e caiu; Cristo desceu e foi exaltado.'},
  cristo:'O rei da Babilônia disse: subirei ao céu e serei como o Altíssimo, e caiu ao abismo. Jesus fez o caminho contrário: sendo Deus, desceu, fez-se servo e obediente até a morte de cruz, e por isso Deus o exaltou acima de todo nome (Fp 2:6-9). Ele viu Satanás cair do céu como raio (Lc 10:18) e um dia a grande Babilônia cairá para sempre (Ap 18:2).',
  aplicar:['Peça a Deus um coração humilde como o de Cristo.','Quando algo parecer fora de controle, lembre: o que Deus determinou ninguém invalida.']
 }});

/* ===================== Is 15–18 ===================== */
CAPS.push({...JUDA, id:'is-11', title:'Isaías 15–18: Moabe, Damasco e a Etiópia', ref:'Is 15–18',
 scenes:[
  {place:'O meu coração clama por Moabe', ref:'Is 15–16', bg:'deserto', cue:'luto', flags:{gente:[{id:'moabita',nm:'Moabita',r:'laD',x:200}]},
   hot:[{n:'moabe',x:300,y:240,label:'Um juízo que dói'}], beats:[
    {who:'Isaías', t:'O meu coração clama por causa de Moabe.', ref:'Is 15:5'},
    {game:'lacuna', w:'Moabe', ops:['Edom','Assíria']},
    {nar:'Porque o trono se firmará em benignidade, e sobre ele, no tabernáculo de Davi, em verdade, se assentará um que julgue, e busque o juízo, e se apresse a fazer justiça.', ref:'Is 16:5'},
    {game:'texto', q:'Como Isaías se sente diante do juízo de Moabe?', ops:['O seu coração clama por Moabe','Fica alegre','Não se importa'], ref:'Is 15:5', tip:'O profeta chora até pelo inimigo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Te esqueceste do Deus da tua salvação', ref:'Is 17', bg:'campo', cue:'luto', flags:{gente:[{id:'sirio',nm:'Sírio',r:'laB',x:200}]},
   hot:[{n:'damasco',x:300,y:240,label:'Damasco e Efraim'}], beats:[
    {nar:'Eis que Damasco será tirada e já não será cidade, antes será um montão de ruínas.', ref:'Is 17:1'},
    {who:'Isaías', t:'Naquele dia, olhará o homem para o seu Criador, e os seus olhos atentarão para o Santo de Israel. Porque te esqueceste do Deus da tua salvação.', ref:'Is 17:7,10'},
    {game:'lacuna', w:'Criador', ops:['vizinho','ídolo']},
    {game:'texto', q:'Por que Efraim e Damasco caíram?', ops:['Porque esqueceram o Deus da sua salvação','Porque eram pequenos','Porque não tinham chuva'], ref:'Is 17:10', tip:'Confiaram em alianças e ídolos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Além dos rios da Etiópia', ref:'Is 18', bg:'jordao', cue:'alianca', flags:{gente:[{id:'etiope',nm:'Etíope',r:'laD',x:200}]},
   hot:[{n:'etiopia',x:300,y:240,label:'Um presente para Sião'}], beats:[
    {nar:'Ai da terra que ensombra com as suas asas, que está além dos rios da Etiópia. Naquele tempo, será levado um presente ao Senhor dos Exércitos, ao lugar do nome do Senhor, ao monte Sião.', ref:'Is 18:1,7'},
    {game:'lacuna', w:'presente', ops:['exército','tributo']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['O meu coração clama por Moabe','O trono firmado em benignidade','Damasco será um montão de ruínas','O homem olhará para o seu Criador','Te esqueceste do Deus da tua salvação','Um presente levado ao monte Sião'], ref:'Is 15–18', done:'Deus julga Moabe, Damasco e as nações, mas o profeta chora por elas, e o fim aponta para povos distantes levando presentes ao Senhor em Sião.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Naquele dia, olhará o homem para o seu Criador', ref:'Is 17:7'}
  ]}
 ],
 notes:{
  moabe:{tipo:'hist', t:'Um juízo que dói', p:['Moabe, a leste do mar Morto, descendia de Ló (Gn 19:37) e foi inimigo de Israel por séculos. Mesmo assim, Isaías chora pela sua destruição (Is 15:5; 16:9-11). Deus não tem prazer na morte do ímpio (Ez 33:11).','No meio do oráculo aparece um convite: que os fugitivos de Moabe encontrem abrigo em Judá, onde se firmaria um trono de benignidade no tabernáculo de Davi (Is 16:4-5). Rute, a moabita, já tinha achado abrigo no Deus de Israel.'], src:'Gn 19:37; Rt 1:16; Is 15–16; Ez 33:11.'},
  damasco:{tipo:'hist', t:'Damasco e Efraim', p:['Damasco (Síria) e Efraim (Israel do norte) eram os aliados que atacaram Jerusalém no tempo de Acaz (Is 7). A Assíria destruiu Damasco em 732 a.C. e Samaria em 722 a.C.','A causa: esqueceram o Deus da salvação e a Rocha da sua fortaleza (Is 17:10). O juízo leva alguns a olhar de novo para o Criador (Is 17:7).'], src:'2Rs 16:9; 17:6; Is 7:1-9; 17.'},
  etiopia:{tipo:'hist', t:'Um presente para Sião', p:['A "terra além dos rios da Etiópia" (Cuxe) era o reino núbio que governava o Egito no tempo de Isaías e mandava embaixadores em barcos de junco pelo Nilo (Is 18:1-2).','O oráculo termina com esse povo distante levando presentes ao Senhor em Sião (Is 18:7). Séculos depois, um oficial etíope voltava de Jerusalém lendo Isaías e foi batizado (At 8:27-38).'], src:'Sl 68:31; Is 18; At 8:26-39.'}
 },
 endTitle:'Olhará para o seu Criador', endText:'Isaías recebeu mensagens contra os vizinhos de Judá. Moabe seria destruída numa noite, e o profeta disse: o meu coração chora por Moabe. Ele chamou os fugitivos moabitas a buscar abrigo em Judá, onde se firmaria um trono de bondade na casa de Davi. Damasco viraria um monte de ruínas, e a glória de Efraim enfraqueceria, porque eles esqueceram o Deus da sua salvação e não se lembraram da Rocha. Naquele dia, o homem olhará para o seu Criador e para o Santo de Israel. E até o povo distante, além dos rios da Etiópia, levaria um presente ao Senhor dos Exércitos no monte Sião.',
 events:[['Peso de Moabe','Is 15:1'],['O coração clama por Moabe','Is 15:5'],['O trono de benignidade','Is 16:5'],['Damasco em ruínas','Is 17:1'],['Olhará para o seu Criador','Is 17:7'],['Um presente para Sião','Is 18:7']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eis um homem etíope, eunuco... que viera a Jerusalém para adoração.','At 8:27'],['Deus... quer que todos os homens se salvem.','1Tm 2:3-4'],['Jesus chorou.','Jo 11:35']]},
 promessa:{t:'Povos distantes trarão presentes ao Senhor', ref:'Is 18:7'},
 versiculo:{v:'Naquele dia, olhará o homem para o seu Criador', ref:'Is 17:7'},
 conversa:['Como Isaías se sentiu por Moabe? (Is 15:5)','Por que Damasco e Efraim caíram? (Is 17:10)','O que a Etiópia levaria a Sião? (Is 18:7)'],
 read:'Leiam Isaías 18:7 e Atos 8:26-39. Perguntem: como Deus alcança povos distantes com a sua Palavra?',
 estudo:{
  leitura:'Rute 1:16-17; Isaías 15–18; Ezequiel 33:11; Atos 8:26-39; 1 Timóteo 2:1-6',
  interpretar:[
   {q:'O que a reação de Isaías ao juízo de Moabe ensina?',
    ops:['Que o povo de Deus não deve se alegrar com a ruína dos outros','Que os profetas não deviam falar sobre os povos que eram inimigos','Que Isaías tinha parentes em Moabe e queria proteger a todos eles'],
    com:'O meu coração clama por causa de Moabe (Is 15:5).', refs:'Is 15:5; 16:9-11'},
   {q:'Qual foi a causa da queda de Damasco e Efraim?',
    com:'Esqueceram o Deus da sua salvação e confiaram em alianças e ídolos (Is 17:10).', refs:'Is 17:7-11'},
   {q:'Como termina o oráculo sobre a Etiópia?',
    ops:['Com um presente levado ao Senhor em Sião','Com a destruição completa daquele povo e da sua terra','Com um exército etíope cercando Jerusalém por mar'],
    com:'Será levado um presente ao Senhor dos Exércitos... ao monte Sião (Is 18:7).', refs:'Is 18:7'}
  ],
  comparar:{t:'os povos que vêm', passagens:[
    {ref:'Sl 68:31', t:'A Etiópia cedo estenderá para Deus as suas mãos.'},
    {ref:'Is 18:7', t:'Será levado um presente ao Senhor dos Exércitos.'},
    {ref:'At 8:27', t:'Um homem etíope... viera a Jerusalém para adoração.'}],
   q:'O que essas passagens mostram?',
   com:'Desde os salmos e profetas, Deus planejava alcançar até os povos mais distantes.'},
  cristo:'Isaías anunciou um trono de benignidade na casa de Davi e povos distantes trazendo presentes ao Senhor. Jesus é esse Rei bondoso e justo. Por meio dele, o evangelho chegou à Etiópia: Filipe explicou ao eunuco que o cordeiro de Isaías 53 é Jesus, e ele foi batizado (At 8:35-38). Jesus também chorou pelas cidades que o rejeitavam (Lc 19:41).',
  aplicar:['Ore por um povo distante que ainda não conhece Jesus.','Em vez de se alegrar com a queda de alguém, ore por ele.']
 }});

/* ===================== Is 19–23 ===================== */
CAPS.push({...JUDA, id:'is-12', title:'Isaías 19–23: o Egito, a Babilônia e Tiro', ref:'Is 19–23',
 scenes:[
  {place:'Bendito seja o Egito, meu povo', ref:'Is 19', bg:'nilo', cue:'alianca', flags:{gente:[{id:'egipcio',nm:'Egípcio',r:'laB',x:170},{id:'assirio',nm:'Assírio',r:'laD',x:230}]},
   hot:[{n:'egito3',x:300,y:240,label:'Um altar no meio do Egito'}], beats:[
    {nar:'Naquele dia, o Senhor terá um altar no meio da terra do Egito. Naquele dia, Israel será o terceiro com os egípcios e os assírios, uma bênção no meio da terra.', ref:'Is 19:19,24'},
    {nar:'O Senhor dos Exércitos os abençoará, dizendo: Bendito seja o Egito, meu povo, e a Assíria, obra de minhas mãos, e Israel, minha herança.', ref:'Is 19:25'},
    {game:'lacuna', w:'Egito', ops:['Edom','Moabe']},
    {game:'texto', q:'O que Deus diz do Egito em Is 19:25?', ops:['Bendito seja o Egito, meu povo','Maldito para sempre','Esquecido'], ref:'Is 19:25', tip:'Inimigos que viram povo de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Guarda, que horas são da noite?', ref:'Is 20–21', bg:'portas', cue:'luto', flags:{noite:true, gente:[{id:'atalaia',nm:'Atalaia',r:'laC',x:200}]},
   hot:[{n:'atalaia',x:300,y:240,label:'Caiu Babilônia'}], beats:[
    {nar:'E clamou como um leão: Caída é Babilônia, caída é! E todas as imagens de escultura dos seus deuses se quebraram contra a terra.', ref:'Is 21:8-9'},
    {game:'lacuna', w:'Caída', ops:['Firme','Bela']},
    {nar:'Guarda, que horas são da noite? Disse o guarda: Vem a manhã, e também a noite.', ref:'Is 21:11-12'},
    {game:'texto', q:'O que o atalaia anunciou em Is 21:9?', ops:['Caída é Babilônia','Vem o Egito','Paz em Jerusalém'], ref:'Is 21:9', tip:'O Apocalipse repete o grito.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A chave da casa de Davi', ref:'Is 22–23', bg:'palacio', cue:'alianca', flags:{gente:[{id:'eliaquim',nm:'Eliaquim',r:'laA',x:170},{id:'sebna',nm:'Sebna',r:'laB',x:240}]},
   hot:[{n:'chave',x:300,y:240,label:'Sebna e Eliaquim'}], beats:[
    {nar:'Porei a chave da casa de Davi sobre o seu ombro; ele abrirá, e ninguém fechará; fechará, e ninguém abrirá.', ref:'Is 22:22'},
    {game:'lacuna', w:'chave', ops:['espada','lâmpada']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Um altar ao Senhor no Egito','Bendito seja o Egito, meu povo','Caída é Babilônia, caída é!','Guarda, que horas são da noite?','A chave da casa de Davi no ombro de Eliaquim','Ele abrirá, e ninguém fechará'], ref:'Is 19–23', done:'Nos oráculos contra as nações brilham promessas: até Egito e Assíria seriam povo de Deus, Babilônia cairia, e a chave da casa de Davi passaria a um servo fiel.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Bendito seja o Egito, meu povo, e a Assíria, obra de minhas mãos, e Israel, minha herança', ref:'Is 19:25'}
  ]}
 ],
 notes:{
  egito3:{tipo:'teo', t:'Um altar no meio do Egito', p:['O Egito, que escravizou Israel, seria abalado: o Nilo secaria e os sábios ficariam confusos (Is 19:1-15). Mas a surpresa vem depois: o Egito clamaria ao Senhor, ele mandaria um salvador, e haveria um altar ao Senhor no Egito (Is 19:19-22).','No fim, os dois grandes inimigos, Egito e Assíria, seriam chamados "meu povo" e "obra de minhas mãos", junto com Israel (Is 19:23-25). É o evangelho para as nações, anunciado com 700 anos de antecedência.'], src:'Is 19; Mt 2:13-15; At 2:10; Ef 2:11-19.'},
  atalaia:{tipo:'hist', t:'Caiu Babilônia', p:['Em Is 20, Isaías andou descalço e com pouca roupa por três anos, como sinal de que os egípcios e etíopes, em quem Judá confiava, seriam levados cativos pela Assíria (Is 20:2-6).','Em Is 21, um atalaia vê cavaleiros chegando e grita: caída é Babilônia (Is 21:9). Apocalipse repete o mesmo grito sobre a Babilônia final (Ap 14:8; 18:2). A pergunta "guarda, que horas são da noite?" (Is 21:11) mostra a espera pela manhã.'], src:'Is 20–21; Dn 5:30-31; Ap 14:8; 18:2.'},
  chave:{tipo:'hist', t:'Sebna e Eliaquim', p:['Sebna, mordomo do palácio, construía para si um túmulo luxuoso enquanto Jerusalém estava em perigo (Is 22:15-16). Deus o tiraria do cargo e daria a chave da casa de Davi a Eliaquim, um servo fiel (Is 22:20-22; 36:3).','A chave era o símbolo de autoridade: abrir e fechar as portas do palácio. Jesus aplica esse texto a si mesmo: o que tem a chave de Davi, o que abre, e ninguém fecha (Ap 3:7). O capítulo 23 anuncia a queda de Tiro, o grande porto comercial.'], src:'2Rs 18:18; Is 22:15-25; 23; Ap 3:7-8.'}
 },
 endTitle:'A chave de Davi', endText:'Isaías profetizou contra o Egito: o Senhor viria numa nuvem, o Nilo secaria e os sábios ficariam confusos. Mas depois o Egito clamaria ao Senhor, haveria um altar a ele no meio do Egito, e Deus diria: bendito seja o Egito, meu povo, a Assíria, obra das minhas mãos, e Israel, minha herança. Um atalaia viu cavaleiros chegando e gritou como um leão: caiu, caiu a Babilônia, e os seus ídolos estão quebrados no chão. Em Jerusalém, o mordomo Sebna construía um túmulo de luxo para si; Deus o tiraria e colocaria a chave da casa de Davi no ombro do servo Eliaquim: o que ele abrir ninguém fechará, e o que fechar ninguém abrirá. Por fim, Tiro, o grande porto, também cairia.',
 events:[['Peso do Egito','Is 19:1'],['Um altar no Egito','Is 19:19'],['Bendito seja o Egito, meu povo','Is 19:25'],['Caída é Babilônia','Is 21:9'],['Que horas são da noite?','Is 21:11'],['A chave da casa de Davi','Is 22:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Isto diz o que é santo, o que é verdadeiro, o que tem a chave de Davi.','Ap 3:7'],['Caiu, caiu a grande Babilônia.','Ap 18:2'],['Já não sois estrangeiros, nem forasteiros, mas concidadãos dos santos.','Ef 2:19']]},
 promessa:{t:'Inimigos serão chamados povo de Deus', ref:'Is 19:25'},
 versiculo:{v:'Bendito seja o Egito, meu povo, e a Assíria, obra de minhas mãos, e Israel, minha herança', ref:'Is 19:25'},
 conversa:['O que Deus diz do Egito e da Assíria? (Is 19:25)','O que o atalaia gritou? (Is 21:9)','A quem foi dada a chave de Davi? (Is 22:20-22)'],
 read:'Leiam Isaías 22:20-22 e Apocalipse 3:7-8. Perguntem: que portas Jesus abriu na minha vida?',
 estudo:{
  leitura:'Isaías 19–23; Atos 2:5-11; Efésios 2:11-22; Apocalipse 3:7-8; 18:1-10',
  interpretar:[
   {q:'O que é surpreendente em Is 19:23-25?',
    ops:['Que Egito e Assíria, inimigos de Israel, seriam chamados povo de Deus','Que Egito e Assíria destruiriam Israel e ocupariam a terra toda para sempre','Que Israel deixaria de existir e o Egito ficaria com as promessas'],
    com:'Bendito seja o Egito, meu povo, e a Assíria, obra de minhas mãos (Is 19:25).', refs:'Is 19:19-25'},
   {q:'Por que Sebna perdeu o cargo?',
    com:'Porque cuidava da própria glória, construindo um túmulo de luxo, enquanto a cidade corria perigo (Is 22:15-19).', refs:'Is 22:15-19'},
   {q:'O que significa a chave posta no ombro de Eliaquim?',
    ops:['Autoridade para abrir e fechar na casa de Davi','O peso do castigo que Eliaquim ia sofrer no exílio','A tarefa de construir as novas portas do templo'],
    com:'Ele abrirá, e ninguém fechará; fechará, e ninguém abrirá (Is 22:22).', refs:'Is 22:20-22'}
  ],
  comparar:{t:'a chave de Davi', passagens:[
    {ref:'Is 22:22', t:'Porei a chave da casa de Davi sobre o seu ombro.'},
    {ref:'Ap 3:7', t:'O que tem a chave de Davi; o que abre, e ninguém fecha.'},
    {ref:'Ap 1:18', t:'Tenho as chaves da morte e do inferno.'}],
   q:'O que essas passagens mostram?',
   com:'Eliaquim era uma sombra; Jesus tem a chave de Davi e até as chaves da morte.'},
  cristo:'Isaías anuncia que Egito e Assíria seriam povo de Deus, e que a chave da casa de Davi seria dada a um servo fiel. Jesus diz de si mesmo: eu tenho a chave de Davi; abro, e ninguém fecha (Ap 3:7). Por ele, a porta foi aberta às nações, e os que eram estrangeiros se tornaram concidadãos dos santos (Ef 2:19).',
  aplicar:['Ore por um povo que historicamente foi inimigo do evangelho.','Entregue a Jesus uma "porta" que você precisa ver aberta ou fechada.']
 }});

})();
