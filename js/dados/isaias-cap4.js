/* Isaías por blocos, lote 4: Is 40 – 48. */
window.CAPS = window.CAPS || [];
(function(){
const EXILIO = {era:'exilio', eraName:'O exílio na Babilônia'};
const ISA = {id:'isaias', nm:'Isaías', k:'old', r:'laA'};
const EXIL = [{id:'exilado',nm:'Exilado',r:'laC',x:110},{id:'exilado',nm:'Exilada',k:'woman',r:'laE',x:170},{id:'exilado',nm:'Exilado',r:'laA',x:230},{id:'exilado',nm:'Exilado',k:'old',r:'laD',x:290}];

/* ===================== Is 40 ===================== */
CAPS.push({...EXILIO, id:'is-20', title:'Isaías 40: consolai, consolai o meu povo', ref:'Is 40',
 scenes:[
  {place:'Falai benignamente a Jerusalém', ref:'Is 40:1-8', bg:'deserto', cue:'alianca', flags:{gente:EXIL.slice(0,3)},
   hot:[{n:'consolo',x:300,y:240,label:'A voz que clama no deserto'}], beats:[
    {nar:'Consolai, consolai o meu povo, diz o vosso Deus. Falai benignamente a Jerusalém e bradai-lhe que já é acabada a sua milícia, que a sua iniquidade está expiada.', ref:'Is 40:1-2'},
    {game:'lacuna', w:'Consolai', ops:['Julgai','Esquecei']},
    {nar:'Voz do que clama no deserto: Preparai o caminho do Senhor. Seca-se a erva, e caem as flores, mas a palavra de nosso Deus subsiste eternamente.', ref:'Is 40:3,8'},
    {game:'texto', q:'O que subsiste para sempre, segundo Is 40:8?', ops:['A palavra de nosso Deus','A erva','Os impérios'], ref:'Is 40:8', tip:'A erva seca, a flor cai.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Eis aqui está o vosso Deus', ref:'Is 40:9-26', bg:'ceu', cue:'sonho', flags:{gloria:true},
   hot:[{n:'pastor3',x:300,y:240,label:'Pastor e Criador'}], beats:[
    {who:'Isaías', t:'Dize às cidades de Judá: Eis aqui está o vosso Deus. Como pastor, apascentará o seu rebanho; entre os seus braços recolherá os cordeirinhos.', ref:'Is 40:9,11'},
    {game:'lacuna', w:'pastor', ops:['juiz','soldado']},
    {nar:'Levantai ao alto os vossos olhos e vede quem criou estas coisas; ele chama a todas pelos seus nomes.', ref:'Is 40:26'},
    {game:'texto', q:'Como Deus cuida dos cordeirinhos?', ops:['Recolhe-os nos braços como pastor','Deixa-os sozinhos','Vende-os'], ref:'Is 40:11', tip:'O Criador das estrelas é pastor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Asas como águias', ref:'Is 40:27-31', bg:'campina', cue:'alianca', flags:{gente:EXIL},
   hot:[{n:'aguias',x:300,y:240,label:'Os que esperam no Senhor'}], beats:[
    {nar:'Por que dizes, ó Jacó: O meu caminho está encoberto ao Senhor? Ele dá esforço ao cansado e multiplica as forças ao que não tem nenhum vigor.', ref:'Is 40:27,29'},
    {who:'Isaías', t:'Mas os que esperam no Senhor renovarão as suas forças e subirão com asas como águias; correrão e não se cansarão; caminharão e não se fatigarão.', ref:'Is 40:31'},
    {game:'lacuna', w:'águias', ops:['pardais','pombas']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Consolai, consolai o meu povo','Voz do que clama no deserto','A palavra de Deus subsiste eternamente','Eis aqui está o vosso Deus','Como pastor apascentará o rebanho','Subirão com asas como águias'], ref:'Is 40', done:'Isaías 40 abre a segunda parte do livro com consolo para os exilados: a culpa foi paga, Deus vem como Pastor, e quem espera nele recebe forças novas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Os que esperam no Senhor renovarão as suas forças e subirão com asas como águias', ref:'Is 40:31'}
  ]}
 ],
 notes:{
  consolo:{tipo:'teo', t:'A voz que clama no deserto', p:['Isaías 39 terminou anunciando o exílio na Babilônia. Isaías 40 fala aos exilados mais de um século depois: consolai o meu povo; a sua culpa foi paga (Is 40:1-2).','Uma voz manda preparar no deserto um caminho para o Senhor, como um novo êxodo (Is 40:3-5). Os quatro evangelhos dizem que essa voz foi João Batista, preparando a vinda de Jesus (Mt 3:3; Jo 1:23). A erva seca, mas a palavra de Deus permanece (Is 40:8; 1Pe 1:24-25).'], src:'Is 39:6-7; 40:1-8; Mt 3:1-3; Lc 3:4-6; Jo 1:23; 1Pe 1:24-25.'},
  pastor3:{tipo:'teo', t:'Pastor e Criador', p:['O Deus que vem é forte como um braço que domina e terno como um pastor que leva os cordeirinhos no colo (Is 40:10-11).','Ninguém se compara a ele: mediu as águas com a mão, as nações são como gota num balde, e ele chama cada estrela pelo nome (Is 40:12-26). Os ídolos, ao contrário, precisam ser pregados para não cair (Is 40:19-20).'], src:'Sl 23; 147:4; Is 40:9-26; Jo 10:11.'},
  aguias:{tipo:'teo', t:'Os que esperam no Senhor', p:['Os exilados achavam que Deus tinha esquecido o caminho deles (Is 40:27). Isaías responde: o Deus eterno não se cansa e dá forças ao cansado (Is 40:28-29).','"Esperar no Senhor" é confiar nele com paciência. Quem espera recebe forças renovadas, como a águia que sobe nas correntes de ar sem bater as asas (Is 40:31).'], src:'Sl 27:14; 103:5; Is 40:27-31; 2Co 4:16.'}
 },
 endTitle:'Consolai o meu povo', endText:'Deus diz: consolem, consolem o meu povo; falem com carinho a Jerusalém e digam que o seu tempo de sofrimento acabou e que a sua culpa foi paga. Uma voz clama: preparem no deserto o caminho do Senhor; todo vale será levantado e todo monte, abaixado. A erva seca e a flor cai, mas a palavra do nosso Deus permanece para sempre. Digam às cidades de Judá: aqui está o seu Deus! Ele vem com poder e, como pastor, cuida do seu rebanho, leva os cordeirinhos no colo. Quem mediu as águas com a mão? Ele chama cada estrela pelo nome. Ele dá forças ao cansado. Os que esperam no Senhor renovam as forças e sobem com asas como águias.',
 events:[['Consolai o meu povo','Is 40:1'],['A voz no deserto','Is 40:3'],['A palavra subsiste','Is 40:8'],['Eis aqui o vosso Deus','Is 40:9'],['Como pastor','Is 40:11'],['Asas como águias','Is 40:31']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Voz do que clama no deserto: Preparai o caminho do Senhor.','Mt 3:3'],['A palavra do Senhor permanece para sempre.','1Pe 1:25'],['Eu sou o bom Pastor.','Jo 10:11']]},
 promessa:{t:'Os que esperam no Senhor renovarão as forças', ref:'Is 40:31'},
 versiculo:{v:'Os que esperam no Senhor renovarão as suas forças e subirão com asas como águias', ref:'Is 40:31'},
 conversa:['O que a voz no deserto pede? (Is 40:3)','Como Deus cuida dos cordeirinhos? (Is 40:11)','O que acontece com quem espera no Senhor? (Is 40:31)'],
 read:'Leiam Isaías 40:1-11 e Marcos 1:1-8. Perguntem: quem preparou o caminho de Jesus, e como posso preparar o caminho para ele hoje?',
 estudo:{
  leitura:'Isaías 39:5-8; 40; Salmo 23; Marcos 1:1-8; João 10:11-16; 1 Pedro 1:22-25',
  interpretar:[
   {q:'A quem Isaías 40 fala primeiro?',
    ops:['Ao povo de Deus que sofreria o exílio','Aos reis da Pérsia que dominariam o mundo','Aos anjos que cuidavam de Jerusalém'],
    com:'Consolai, consolai o meu povo... falai benignamente a Jerusalém (Is 40:1-2).', refs:'Is 39:6-7; 40:1-2'},
   {q:'Quem foi a "voz do que clama no deserto"?',
    com:'João Batista, que preparou o caminho para Jesus (Is 40:3; Mt 3:3).', refs:'Is 40:3; Mt 3:1-3'},
   {q:'O que significa "esperar no Senhor"?',
    ops:['Confiar nele com paciência, recebendo forças dele','Ficar parado até que todos os problemas desapareçam','Contar os dias que faltam para o fim do mundo'],
    com:'Os que esperam no Senhor renovarão as suas forças (Is 40:31).', refs:'Is 40:27-31'}
  ],
  comparar:{t:'a palavra que permanece', passagens:[
    {ref:'Is 40:8', t:'A palavra de nosso Deus subsiste eternamente.'},
    {ref:'Mt 24:35', t:'O céu e a terra passarão, mas as minhas palavras não hão de passar.'},
    {ref:'1Pe 1:25', t:'A palavra do Senhor permanece para sempre.'}],
   q:'O que essas passagens mostram?',
   com:'A palavra de Deus em Isaías e as palavras de Jesus têm a mesma firmeza eterna.'},
  cristo:'Isaías 40 anuncia uma voz no deserto preparando o caminho do Senhor, e o próprio Deus vindo como pastor. João Batista foi essa voz, e o Senhor que veio depois dele foi Jesus (Mc 1:1-3). Jesus disse: eu sou o bom Pastor (Jo 10:11). Nele, a culpa do povo foi paga de verdade, e o consolo de Deus chegou.',
  aplicar:['Decore Isaías 40:31 e ore com ele quando estiver cansado.','Console alguém esta semana com uma palavra de Deus.']
 }});

/* ===================== Is 41 ===================== */
CAPS.push({...EXILIO, id:'is-21', title:'Isaías 41: não temas, porque eu sou contigo', ref:'Is 41',
 scenes:[
  {place:'As ilhas perante mim', ref:'Is 41:1-7', bg:'mar', cue:'luto', flags:{gente:[{id:'artifice',nm:'Artífice',r:'laD',x:200}]},
   hot:[{n:'ilhas',x:300,y:240,label:'Um vencedor vindo do oriente'}], beats:[
    {nar:'Quem suscitou do oriente aquele cuja justiça o chama para o seu serviço? Eu, o Senhor, o primeiro, e com os últimos eu mesmo.', ref:'Is 41:2,4'},
    {game:'lacuna', w:'primeiro', ops:['menor','último']},
    {nar:'Um ao outro ajudou e ao seu companheiro disse: Esforça-te. O artífice anima o ourives, e o prega com pregos, para que não se mova.', ref:'Is 41:6-7'},
    {game:'texto', q:'Como as nações reagiram ao conquistador vindo do oriente?', ops:['Fabricando ídolos e pregando-os para não cair','Voltando-se para Deus','Fugindo para o mar'], ref:'Is 41:5-7', tip:'Ídolos que precisam de pregos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Israel, servo meu', ref:'Is 41:8-16', bg:'tendas', cue:'alianca', flags:{gente:EXIL.slice(0,3)},
   hot:[{n:'naotemas',x:300,y:240,label:'Bichinho de Jacó'}], beats:[
    {nar:'Mas tu, ó Israel, servo meu, tu, Jacó, a quem elegi, descendência de Abraão, meu amigo.', ref:'Is 41:8'},
    {who:'Isaías', t:'Não temas, porque eu sou contigo; não te assombres, porque eu sou o teu Deus; eu te esforço, e te ajudo, e te sustento com a destra da minha justiça.', ref:'Is 41:10'},
    {game:'lacuna', w:'destra', ops:['espada','voz']},
    {game:'texto', q:'O que Deus promete em Is 41:10?', ops:['Estar com o seu povo, ajudar e sustentar','Deixar o povo sozinho','Enviar outro deus'], ref:'Is 41:10', tip:'Não temas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Rios nos altos desnudos', ref:'Is 41:17-29', bg:'deserto', cue:'alianca', flags:{gente:EXIL.slice(1,4)},
   hot:[{n:'rios',x:300,y:240,label:'O desafio aos ídolos'}], beats:[
    {nar:'Os aflitos e necessitados buscam águas, e não as há; eu, o Senhor, os ouvirei. Abrirei rios em lugares altos e fontes no meio dos vales.', ref:'Is 41:17-18'},
    {game:'lacuna', w:'rios', ops:['muros','montes']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Quem suscitou do oriente o vencedor?','Eu, o Senhor, o primeiro','O artífice prega o ídolo','Israel, servo meu, descendência de Abraão','Não temas, porque eu sou contigo','Abrirei rios nos lugares altos'], ref:'Is 41', done:'Diante de um mundo em guerra, as nações correram aos ídolos, mas Deus disse ao seu povo pequeno: não temas, eu sou contigo. Os ídolos não sabem nada; o Senhor é o primeiro e o último.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não temas, porque eu sou contigo; não te assombres, porque eu sou o teu Deus', ref:'Is 41:10'}
  ]}
 ],
 notes:{
  ilhas:{tipo:'hist', t:'Um vencedor vindo do oriente', p:['Isaías 41 descreve um conquistador que vem do oriente e derruba reis (Is 41:2-3). Em Is 44:28 – 45:1 ele é chamado pelo nome: Ciro, rei da Pérsia, que conquistou a Babilônia em 539 a.C.','Deus é quem chama esse vencedor: eu, o Senhor, o primeiro e o último (Is 41:4). Enquanto isso, as nações, com medo, se animam umas às outras a fabricar ídolos (Is 41:5-7).'], src:'Ed 1:1-4; Is 41:1-7; 44:28 – 45:7; Ap 1:17.'},
  naotemas:{tipo:'teo', t:'Bichinho de Jacó', p:['Deus chama Israel de servo, escolhido e descendência de Abraão, "meu amigo" (Is 41:8; Tg 2:23). Por isso, não precisa temer (Is 41:10).','Ele chama o povo de "bichinho de Jacó", um verme pequeno, e promete torná-lo uma debulhadora que tritura montes (Is 41:14-15). A força vem de Deus, não do tamanho do povo.'], src:'2Cr 20:7; Is 41:8-16; Tg 2:23; Hb 13:5-6.'},
  rios:{tipo:'teo', t:'O desafio aos ídolos', p:['Deus promete água e árvores no deserto para os aflitos (Is 41:17-20). Depois desafia os ídolos num tribunal: anunciem o futuro, ou expliquem o passado, ou façam o bem ou o mal (Is 41:21-24).','Os ídolos não respondem: são nada, vento e confusão (Is 41:29). Só o Deus de Israel anunciou de antemão o que faria (Is 41:26-27).'], src:'Is 41:17-29; 44:6-20; Jo 7:37-39; 1Co 8:4.'}
 },
 endTitle:'Não temas', endText:'Deus chama as nações a um tribunal: quem levantou do oriente o conquistador que derruba reis? Eu, o Senhor, o primeiro, e com os últimos eu também estou. As nações tremeram e fizeram ídolos, pregando-os bem para não caírem. Mas Deus diz ao seu povo: você, Israel, meu servo, Jacó, a quem escolhi, descendência de Abraão, meu amigo, não tenha medo, porque eu estou com você; não se assuste, porque eu sou o seu Deus; eu o fortaleço, o ajudo e o sustento com a minha mão direita. Não tema, bichinho de Jacó, eu o ajudo. Quando os pobres procurarem água, eu os ouvirei e abrirei rios nos montes. Os ídolos não sabem nada e não fazem nada.',
 events:[['O vencedor do oriente','Is 41:2'],['O primeiro e o último','Is 41:4'],['O ídolo pregado','Is 41:7'],['Abraão, meu amigo','Is 41:8'],['Não temas, eu sou contigo','Is 41:10'],['Rios nos altos','Is 41:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu sou o Primeiro e o Último.','Ap 1:17'],['Abraão creu em Deus... e foi chamado o amigo de Deus.','Tg 2:23'],['Não te deixarei, nem te desampararei.','Hb 13:5']]},
 promessa:{t:'Não temas, porque eu sou contigo', ref:'Is 41:10'},
 versiculo:{v:'Não temas, porque eu sou contigo; não te assombres, porque eu sou o teu Deus', ref:'Is 41:10'},
 conversa:['Como as nações reagiram com medo? (Is 41:6-7)','De quem Israel era descendente? (Is 41:8)','O que Deus promete em Is 41:10?'],
 read:'Leiam Isaías 41:8-14 e Hebreus 13:5-6. Perguntem: de que eu tenho medo, e o que Deus me promete?',
 estudo:{
  leitura:'2 Crônicas 20:5-12; Isaías 41; Hebreus 13:5-6; Tiago 2:21-23; Apocalipse 1:17-18',
  interpretar:[
   {q:'Quem é o vencedor vindo do oriente?',
    ops:['Ciro, rei da Pérsia, levantado por Deus','Nabucodonosor, rei da Babilônia, que venceu Judá','Alexandre, rei da Grécia, que venceu os persas'],
    com:'Quem suscitou do oriente aquele... ? Eu, o Senhor (Is 41:2-4; compare Is 45:1).', refs:'Is 41:2-4; 45:1'},
   {q:'Por que Israel não precisava temer?',
    com:'Porque era o servo escolhido de Deus, e Deus prometeu estar com ele, fortalecer, ajudar e sustentar (Is 41:8-10).', refs:'Is 41:8-14'},
   {q:'Qual é a diferença entre o Senhor e os ídolos em Is 41?',
    ops:['O Senhor anuncia e faz; os ídolos não sabem nem fazem nada','O Senhor fala só com Israel; os ídolos falam com as outras nações','O Senhor é mais antigo; os ídolos são deuses mais novos e fracos'],
    com:'Eis que todos são vaidade; as suas obras não são coisa alguma (Is 41:29).', refs:'Is 41:21-29'}
  ],
  comparar:{t:'não temas', passagens:[
    {ref:'Is 41:10', t:'Não temas, porque eu sou contigo.'},
    {ref:'Mt 28:20', t:'Eis que eu estou convosco todos os dias.'},
    {ref:'Ap 1:17', t:'Não temas; eu sou o Primeiro e o Último.'}],
   q:'O que essas passagens mostram?',
   com:'As promessas de Deus em Isaías são repetidas por Jesus aos seus.'},
  cristo:'Em Isaías, o Senhor diz: eu sou o primeiro e o último; não temas, eu sou contigo. No Apocalipse, Jesus diz a João: não temas; eu sou o Primeiro e o Último (Ap 1:17). Jesus usa as palavras do Deus de Isaías para si mesmo, e promete: eu estou convosco todos os dias (Mt 28:20).',
  aplicar:['Escreva Isaías 41:10 num papel e leve com você esta semana.','Identifique um "ídolo" em que você busca segurança e entregue-o a Deus.']
 }});

/* ===================== Is 42 ===================== */
CAPS.push({...EXILIO, id:'is-22', title:'Isaías 42: eis aqui o meu servo', ref:'Is 42',
 scenes:[
  {place:'O meu escolhido', ref:'Is 42:1-4', bg:'campina', cue:'sonho', flags:{gloria:true},
   hot:[{n:'servo',x:300,y:240,label:'O primeiro cântico do Servo'}], beats:[
    {nar:'Eis aqui o meu servo, a quem sustenho, o meu eleito, em quem se compraz a minha alma; pus o meu espírito sobre ele; juízo produzirá entre os gentios.', ref:'Is 42:1'},
    {game:'lacuna', w:'servo', ops:['rei','profeta']},
    {nar:'A cana trilhada não quebrará, nem apagará o pavio que fumega.', ref:'Is 42:3'},
    {game:'texto', q:'Como o Servo trata os fracos?', ops:['Não quebra a cana trilhada nem apaga o pavio que fumega','Esmaga os fracos','Ignora os fracos'], ref:'Is 42:3', tip:'Manso com os quebrados.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Luz dos gentios', ref:'Is 42:5-9', bg:'ceu', cue:'alianca', flags:{gloria:true, gente:EXIL.slice(0,2)},
   hot:[{n:'luzgentios',x:300,y:240,label:'Abrir os olhos dos cegos'}], beats:[
    {who:'Isaías', t:'Eu, o Senhor, te chamei em justiça, e te darei por concerto do povo e para luz dos gentios; para abrir os olhos dos cegos, para tirar da prisão os presos.', ref:'Is 42:6-7'},
    {game:'lacuna', w:'gentios', ops:['anjos','reis']},
    {nar:'Eu sou o Senhor; este é o meu nome; a minha glória, pois, a outrem não darei.', ref:'Is 42:8'},
    {game:'texto', q:'Para que o Servo seria dado?', ops:['Para concerto do povo e luz dos gentios','Para governar o Egito','Para construir um palácio'], ref:'Is 42:6', tip:'Abrir olhos, libertar presos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Cantai ao Senhor um cântico novo', ref:'Is 42:10-25', bg:'mar', cue:'alianca', flags:{gente:EXIL},
   hot:[{n:'canticonovo',x:300,y:240,label:'O servo cego'}], beats:[
    {nar:'Cantai ao Senhor um cântico novo e o seu louvor desde a extremidade da terra. E guiarei os cegos por um caminho que nunca conheceram.', ref:'Is 42:10,16'},
    {game:'lacuna', w:'novo', ops:['velho','triste']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Eis aqui o meu servo','Pus o meu espírito sobre ele','Não quebrará a cana trilhada','Luz dos gentios','Cantai ao Senhor um cântico novo','Guiarei os cegos por um caminho novo'], ref:'Is 42', done:'Israel, o servo de Deus, estava cego e surdo. Por isso Deus apresenta outro Servo, cheio do Espírito, manso com os fracos, luz para as nações: o Messias.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'A cana trilhada não quebrará, nem apagará o pavio que fumega', ref:'Is 42:3'}
  ]}
 ],
 notes:{
  servo:{tipo:'teo', t:'O primeiro cântico do Servo', p:['Isaías 42:1-4 é o primeiro dos quatro "cânticos do Servo" (os outros: Is 49:1-6; 50:4-9; 52:13 – 53:12). O Servo é escolhido, amado e cheio do Espírito, e trará justiça às nações.','Ele não grita nas ruas e não quebra a cana rachada nem apaga o pavio quase apagado (Is 42:2-3). Mateus aplica este texto diretamente a Jesus, que curava em silêncio (Mt 12:15-21). Na voz do batismo ecoa Is 42:1: em quem me comprazo (Mt 3:17).'], src:'Is 42:1-4; 49:1-6; 50:4-9; 52:13 – 53:12; Mt 3:17; 12:15-21.'},
  luzgentios:{tipo:'teo', t:'Abrir os olhos dos cegos', p:['O Criador dos céus chama o Servo para ser aliança do povo e luz das nações (Is 42:5-6). A missão é abrir olhos cegos e libertar presos (Is 42:7).','Jesus leu algo parecido em Nazaré (Is 61:1; Lc 4:18), e Simeão chamou o menino Jesus de luz para revelação aos gentios (Lc 2:32).'], src:'Is 42:5-9; 49:6; 61:1; Lc 2:30-32; 4:18; At 26:18.'},
  canticonovo:{tipo:'teo', t:'O servo cego', p:['A salvação traz um cântico novo que vai até os confins da terra (Is 42:10-12). Deus guiaria cegos por caminhos novos (Is 42:16).','Mas Israel, chamado a ser servo, estava ele mesmo cego e surdo (Is 42:18-20); por isso foi entregue aos saqueadores (Is 42:24). O povo precisava de um Servo melhor, que fizesse o que Israel não fez.'], src:'Sl 96:1; 98:1; Is 42:10-25; Ap 5:9.'}
 },
 endTitle:'O meu Servo', endText:'Deus diz: aqui está o meu servo, a quem eu sustento, o meu escolhido, em quem tenho prazer; pus sobre ele o meu Espírito, e ele trará justiça às nações. Ele não gritará nem levantará a voz nas ruas; não quebrará a cana rachada nem apagará o pavio que ainda fumega; e não desanimará até estabelecer a justiça na terra. Eu, o Senhor, chamei você em justiça e o farei aliança do povo e luz para as nações, para abrir os olhos dos cegos e libertar os presos. Eu sou o Senhor; a minha glória não darei a outro. Cantem ao Senhor um cântico novo até os confins da terra. Mas o meu servo Israel estava cego e surdo, e por isso foi saqueado.',
 events:[['Eis aqui o meu servo','Is 42:1'],['O Espírito sobre ele','Is 42:1'],['A cana trilhada','Is 42:3'],['Luz dos gentios','Is 42:6'],['A minha glória não darei a outro','Is 42:8'],['Um cântico novo','Is 42:10']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eis aqui o meu servo, que escolhi... não esmagará a cana quebrada.','Mt 12:18,20'],['Este é o meu Filho amado, em quem me comprazo.','Mt 3:17'],['Luz para alumiar as nações.','Lc 2:32']]},
 promessa:{t:'O Servo não quebrará a cana trilhada', ref:'Is 42:3'},
 versiculo:{v:'A cana trilhada não quebrará, nem apagará o pavio que fumega', ref:'Is 42:3'},
 conversa:['O que Deus pôs sobre o seu Servo? (Is 42:1)','Como o Servo trata os fracos? (Is 42:3)','Para que o Servo seria luz? (Is 42:6)'],
 read:'Leiam Isaías 42:1-4 e Mateus 12:15-21. Perguntem: estou me sentindo como uma cana quebrada? Como Jesus me trata?',
 estudo:{
  leitura:'Isaías 42; Mateus 3:13-17; 12:15-21; Lucas 2:25-32; 4:16-21; Apocalipse 5:9-10',
  interpretar:[
   {q:'Quem é o Servo de Is 42:1-4, segundo Mateus?',
    ops:['Jesus','Ciro','Isaías'],
    com:'Para que se cumprisse o que fora dito pelo profeta Isaías: Eis aqui o meu servo (Mt 12:17-18).', refs:'Mt 12:15-21'},
   {q:'O que significa não quebrar a cana trilhada?',
    com:'Que o Servo é manso e cuidadoso com os fracos e feridos, sem esmagá-los (Is 42:3).', refs:'Is 42:2-4'},
   {q:'Por que o povo precisava de outro Servo?',
    ops:['Porque Israel, o servo, estava cego e surdo','Porque Israel, o servo, já tinha terminado a obra','Porque Israel tinha fugido para o Egito'],
    com:'Quem é cego, como o meu servo? (Is 42:19).', refs:'Is 42:18-25'}
  ],
  comparar:{t:'o Servo amado', passagens:[
    {ref:'Is 42:1', t:'O meu eleito, em quem se compraz a minha alma.'},
    {ref:'Mt 3:17', t:'Este é o meu Filho amado, em quem me comprazo.'},
    {ref:'Mt 12:18', t:'Eis aqui o meu servo, que escolhi, o meu amado.'}],
   q:'O que essas passagens mostram?',
   com:'A voz do Pai no batismo apresenta Jesus como o Servo de Isaías.'},
  cristo:'Isaías apresenta o Servo escolhido, cheio do Espírito, manso com os quebrados e luz das nações. No batismo de Jesus, o Espírito desceu e o Pai disse: em quem me comprazo, ecoando Is 42:1 (Mt 3:16-17). Mateus diz que Jesus curava sem alarde para cumprir Isaías 42 (Mt 12:17-21). Ele não quebra a cana rachada.',
  aplicar:['Se você se sente fraco, leve isso a Jesus com Is 42:3.','Trate alguém fraco esta semana com a mansidão do Servo.']
 }});

/* ===================== Is 43 ===================== */
CAPS.push({...EXILIO, id:'is-23', title:'Isaías 43: quando passares pelas águas', ref:'Is 43',
 scenes:[
  {place:'Chamei-te pelo teu nome', ref:'Is 43:1-7', bg:'jordao', cue:'alianca', flags:{gente:EXIL.slice(0,3)},
   hot:[{n:'aguas2',x:300,y:240,label:'Águas e fogo'}], beats:[
    {who:'Isaías', t:'Não temas, porque eu te remi; chamei-te pelo teu nome; tu és meu. Quando passares pelas águas, estarei contigo, e, quando pelos rios, eles não te submergirão.', ref:'Is 43:1-2'},
    {game:'lacuna', w:'nome', ops:['pai','povo']},
    {nar:'Visto que foste precioso aos meus olhos, também foste honrado, e eu te amei.', ref:'Is 43:4'},
    {game:'texto', q:'O que Deus diz ao povo em Is 43:1?', ops:['Chamei-te pelo teu nome; tu és meu','Esqueci o teu nome','Não te conheço'], ref:'Is 43:1', tip:'Redimido e amado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Vós sois as minhas testemunhas', ref:'Is 43:8-13', bg:'portas', cue:'alianca', flags:{aberto:true, gente:EXIL},
   hot:[{n:'testemunhas',x:300,y:240,label:'Não há outro Salvador'}], beats:[
    {nar:'Vós sois as minhas testemunhas, diz o Senhor, e o meu servo, a quem escolhi. Eu, eu sou o Senhor, e fora de mim não há Salvador.', ref:'Is 43:10-11'},
    {game:'lacuna', w:'Salvador', ops:['rei','templo']},
    {game:'texto', q:'Quantos salvadores existem, segundo Is 43:11?', ops:['Só o Senhor; fora dele não há salvador','Muitos','Cada nação tem o seu'], ref:'Is 43:11', tip:'Eu, eu sou o Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Eis que faço uma coisa nova', ref:'Is 43:14-28', bg:'deserto', cue:'sonho', flags:{gente:EXIL.slice(1,3)},
   hot:[{n:'coisanova',x:300,y:240,label:'Um novo êxodo'}], beats:[
    {nar:'Não vos lembreis das coisas passadas. Eis que farei uma coisa nova; agora sairá à luz; porventura, não a sabereis? Porei um caminho no deserto e rios no ermo.', ref:'Is 43:18-19'},
    {game:'lacuna', w:'nova', ops:['antiga','pequena']},
    {who:'Isaías', t:'Eu, eu mesmo, sou o que apago as tuas transgressões por amor de mim e dos teus pecados me não lembro.', ref:'Is 43:25'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Não temas, porque eu te remi','Chamei-te pelo teu nome; tu és meu','Quando passares pelas águas, estarei contigo','Vós sois as minhas testemunhas','Eis que farei uma coisa nova','Eu apago as tuas transgressões'], ref:'Is 43', done:'Deus lembra ao povo exilado que ele os criou, remiu e chama pelo nome. Ele faria um novo êxodo e, por amor de si mesmo, apagaria os seus pecados.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não temas, porque eu te remi; chamei-te pelo teu nome; tu és meu', ref:'Is 43:1'}
  ]}
 ],
 notes:{
  aguas2:{tipo:'teo', t:'Águas e fogo', p:['O mesmo Deus que criou Jacó o redimiu e o chama pelo nome (Is 43:1). Redimir era pagar o preço para libertar um parente escravo (Lv 25:48-49).','Águas e fogo lembram o mar Vermelho e o Jordão, e também a fornalha (Dn 3:25). Deus não promete ausência de águas, mas a sua presença nelas (Is 43:2). Ele daria nações em resgate pelo seu povo, porque o povo era precioso aos seus olhos (Is 43:3-4).'], src:'Êx 14; Js 3; Dn 3:24-27; Is 43:1-7; 1Pe 1:18-19.'},
  testemunhas:{tipo:'teo', t:'Não há outro Salvador', p:['Num tribunal contra os ídolos, Deus chama o seu povo como testemunha: antes de mim nenhum deus se formou, e depois de mim nenhum haverá (Is 43:9-10).','"Eu, eu sou o Senhor, e fora de mim não há Salvador" (Is 43:11). Pedro diz que em nenhum outro há salvação senão em Jesus (At 4:12), e Jesus chama os discípulos de suas testemunhas (At 1:8).'], src:'Is 43:8-13; 44:8; Jo 8:58; At 1:8; 4:12.'},
  coisanova:{tipo:'teo', t:'Um novo êxodo', p:['Deus lembra que abriu caminho no mar (Is 43:16-17), mas diz: não fiquem presos ao passado; vou fazer uma coisa nova, um caminho no deserto e rios no ermo (Is 43:18-19). A volta da Babilônia seria um novo êxodo.','O povo não o tinha honrado, mas Deus apaga as transgressões por amor de si mesmo e não se lembra dos pecados (Is 43:22-25). A graça vem antes do mérito.'], src:'Is 43:14-28; Jr 31:34; 2Co 5:17; Ap 21:5.'}
 },
 endTitle:'Tu és meu', endText:'Assim diz o Senhor, que criou e formou Jacó: não tenha medo, porque eu o resgatei; eu o chamei pelo nome; você é meu. Quando você passar pelas águas, eu estarei com você; quando passar pelos rios, eles não o afogarão; quando passar pelo fogo, não se queimará. Você é precioso aos meus olhos, é honrado, e eu o amo. Vocês são as minhas testemunhas: eu, só eu, sou o Senhor, e fora de mim não há salvador. Não fiquem lembrando as coisas antigas; vejam, estou fazendo uma coisa nova: vou abrir um caminho no deserto e rios na terra seca. Eu, eu mesmo, apago as suas transgressões por amor de mim e não me lembro mais dos seus pecados.',
 events:[['Eu te remi','Is 43:1'],['Chamei-te pelo teu nome','Is 43:1'],['Quando passares pelas águas','Is 43:2'],['Vós sois as minhas testemunhas','Is 43:10'],['Uma coisa nova','Is 43:19'],['Eu apago as tuas transgressões','Is 43:25']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Fostes resgatados... com o precioso sangue de Cristo.','1Pe 1:18-19'],['Ser-me-eis testemunhas.','At 1:8'],['Se alguém está em Cristo, nova criatura é.','2Co 5:17']]},
 promessa:{t:'Nas águas e no fogo, Deus estará contigo', ref:'Is 43:2'},
 versiculo:{v:'Não temas, porque eu te remi; chamei-te pelo teu nome; tu és meu', ref:'Is 43:1'},
 conversa:['O que Deus diz ao povo em Is 43:1?','Quem é o único Salvador? (Is 43:11)','O que Deus faz com as transgressões? (Is 43:25)'],
 read:'Leiam Isaías 43:1-7 e 1 Pedro 1:18-19. Perguntem: por qual preço Deus me resgatou?',
 estudo:{
  leitura:'Êxodo 14:21-31; Isaías 43; Daniel 3:19-27; Atos 1:8; 4:12; 1 Pedro 1:17-21; 2 Coríntios 5:17',
  interpretar:[
   {q:'O que Deus promete em Is 43:2?',
    ops:['Estar com o povo nas águas e no fogo','Tirar do povo todos os rios e todos os perigos','Fazer o povo passar longe do sofrimento'],
    com:'Quando passares pelas águas, estarei contigo (Is 43:2).', refs:'Is 43:1-3'},
   {q:'Por que Deus chama o povo de suas testemunhas?',
    com:'Porque eles viram que só o Senhor anuncia e salva; fora dele não há outro deus nem salvador (Is 43:10-12).', refs:'Is 43:8-13'},
   {q:'Por que Deus apaga as transgressões, segundo Is 43:25?',
    ops:['Por amor de si mesmo','Porque o povo mereceu','Porque esqueceu'],
    com:'Eu, eu mesmo, sou o que apago as tuas transgressões por amor de mim (Is 43:25).', refs:'Is 43:22-25'}
  ],
  comparar:{t:'resgatados', passagens:[
    {ref:'Is 43:1', t:'Não temas, porque eu te remi.'},
    {ref:'Mc 10:45', t:'O Filho do Homem... veio... para dar a sua vida em resgate de muitos.'},
    {ref:'1Pe 1:18-19', t:'Fostes resgatados... com o precioso sangue de Cristo.'}],
   q:'O que essas passagens mostram?',
   com:'O Deus que resgatou Israel pagou o preço maior pela vida do seu Filho.'},
  cristo:'Deus diz em Isaías: eu te remi, fora de mim não há salvador, e apago as tuas transgressões. Jesus veio para dar a sua vida em resgate de muitos (Mc 10:45), e Pedro diz que em nenhum outro há salvação (At 4:12). Em Cristo, Deus faz a coisa nova: quem está nele é nova criatura (2Co 5:17).',
  aplicar:['Leia Isaías 43:1 em voz alta colocando o seu nome.','Conte a alguém, como testemunha, algo que Deus fez por você.']
 }});

/* ===================== Is 44–45 ===================== */
CAPS.push({...EXILIO, id:'is-24', title:'Isaías 44–45: Ciro, o ungido do Senhor', ref:'Is 44–45',
 scenes:[
  {place:'Metade no fogo, metade um deus', ref:'Is 44:9-20', bg:'tendas', cue:'luto', flags:{gente:[{id:'artifice',nm:'Artífice',r:'laD',x:200}]},
   hot:[{n:'idolo3',x:300,y:240,label:'A sátira dos ídolos'}], beats:[
    {nar:'Metade dele queima no fogo, com a outra metade come carne; e do resto faz um deus, uma imagem de escultura; ajoelha-se diante dela e diz: Livra-me, porquanto tu és o meu deus.', ref:'Is 44:16-17'},
    {game:'lacuna', w:'fogo', ops:['rio','céu']},
    {game:'texto', q:'O que o homem faz com a mesma madeira?', ops:['Queima uma parte e adora a outra','Constrói um templo para Deus','Planta de novo'], ref:'Is 44:15-17', tip:'A tolice da idolatria.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Digo de Ciro: é meu pastor', ref:'Is 44:24 – 45:7', bg:'palacio', cue:'alianca', flags:{gente:[{id:'ciro',nm:'Ciro',r:'laB',x:200}]},
   hot:[{n:'ciro',x:300,y:240,label:'Chamado pelo nome antes de nascer'}], beats:[
    {nar:'Que digo de Ciro: É meu pastor e cumprirá tudo o que me apraz, dizendo também a Jerusalém: Tu serás edificada; e ao templo: Tu serás fundado.', ref:'Is 44:28'},
    {game:'lacuna', w:'Ciro', ops:['Dario','Faraó']},
    {nar:'Assim diz o Senhor ao seu ungido, a Ciro: Eu te cingi, ainda que tu me não conhecias. Eu sou o Senhor, e não há outro.', ref:'Is 45:1,5'},
    {game:'texto', q:'O que Ciro faria, segundo Is 44:28?', ops:['Mandaria reconstruir Jerusalém e o templo','Destruiria Jerusalém','Levaria Israel ao Egito'], ref:'Is 44:28', tip:'Chamado pelo nome mais de cem anos antes.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Olhai para mim e sede salvos', ref:'Is 45:18-25', bg:'ceu', cue:'alianca', flags:{gloria:true, gente:EXIL},
   hot:[{n:'olhai',x:300,y:240,label:'Todo joelho se dobrará'}], beats:[
    {who:'Isaías', t:'Olhai para mim e sereis salvos, vós, todos os termos da terra; porque eu sou Deus, e não há outro.', ref:'Is 45:22'},
    {game:'lacuna', w:'salvos', ops:['ricos','fortes']},
    {nar:'Diante de mim se dobrará todo joelho, e jurará toda língua.', ref:'Is 45:23'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Metade no fogo, metade um deus','Livra-me, porque tu és o meu deus','Digo de Ciro: é meu pastor','Jerusalém será edificada','Olhai para mim e sereis salvos','Diante de mim se dobrará todo joelho'], ref:'Is 44–45', done:'Os ídolos são madeira de fogueira, mas o Senhor anuncia o futuro e chama Ciro pelo nome. E convida todos os confins da terra: olhai para mim e sereis salvos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Olhai para mim e sereis salvos, vós, todos os termos da terra', ref:'Is 45:22'}
  ]}
 ],
 notes:{
  idolo3:{tipo:'teo', t:'A sátira dos ídolos', p:['Isaías descreve com ironia o fabricante de ídolos: ele corta uma árvore, usa metade para se aquecer e assar pão, e com a outra metade faz um deus e ora a ele (Is 44:14-17). Não percebe a mentira na própria mão (Is 44:20).','O contraste está ao redor: o Senhor formou Israel desde o ventre, derrama o Espírito sobre os seus filhos e apaga as suas transgressões como uma nuvem (Is 44:1-3,22).'], src:'Sl 115:4-8; Is 44:1-23; Jr 10:3-5; 1Co 8:4-6.'},
  ciro:{tipo:'hist', t:'Chamado pelo nome antes de nascer', p:['Isaías chama Ciro pelo nome mais de um século antes de ele conquistar a Babilônia (539 a.C.). Deus o chama de "meu pastor" e "seu ungido", um rei estrangeiro usado para libertar o povo (Is 44:28; 45:1).','Em 538 a.C., Ciro decretou a volta dos judeus e a reconstrução do templo (Ed 1:1-4). O historiador Josefo conta que Ciro leu essa profecia sobre si. Deus diz: eu formo a luz e crio as trevas; não há outro (Is 45:5-7).'], src:'2Cr 36:22-23; Ed 1:1-4; Is 44:24 – 45:13.'},
  olhai:{tipo:'teo', t:'Todo joelho se dobrará', p:['O convite é universal: olhai para mim, todos os confins da terra, e sereis salvos (Is 45:22). O pregador Charles Spurgeon se converteu ouvindo este verso numa capela pequena.','Deus jura que todo joelho se dobrará diante dele (Is 45:23). Paulo aplica este verso a Jesus: ao nome de Jesus se dobrará todo joelho (Fp 2:10-11; Rm 14:11).'], src:'Nm 21:8-9; Is 45:18-25; Jo 3:14-15; Rm 14:11; Fp 2:9-11.'}
 },
 endTitle:'Olhai para mim', endText:'O homem corta uma árvore, queima metade dela para se aquecer e assar pão, e da outra metade faz um deus, se ajoelha diante dele e ora: livra-me, porque tu és o meu deus. Ele não percebe que segura uma mentira na mão. Mas o Senhor, que formou Israel, diz: eu sou o primeiro e o último, e apaguei as suas transgressões como uma nuvem. Eu digo de Ciro: ele é o meu pastor e cumprirá a minha vontade; ele dirá de Jerusalém: seja reconstruída; e do templo: seja fundado. Eu o chamei pelo nome, mesmo sem que ele me conhecesse. Eu sou o Senhor, e não há outro. Olhem para mim e sejam salvos, todos os confins da terra; diante de mim todo joelho se dobrará.',
 events:[['O Espírito sobre os filhos','Is 44:3'],['Metade no fogo','Is 44:16'],['Ciro, meu pastor','Is 44:28'],['Ao seu ungido, a Ciro','Is 45:1'],['Olhai para mim','Is 45:22'],['Todo joelho se dobrará','Is 45:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ao nome de Jesus se dobre todo joelho.','Fp 2:10'],['Como Moisés levantou a serpente no deserto... para que todo aquele que nele crê não pereça.','Jo 3:14-15'],['Para nós há um só Deus, o Pai... e um só Senhor, Jesus Cristo.','1Co 8:6']]},
 promessa:{t:'Quem olha para o Senhor é salvo', ref:'Is 45:22'},
 versiculo:{v:'Olhai para mim e sereis salvos, vós, todos os termos da terra', ref:'Is 45:22'},
 conversa:['O que o idólatra faz com a madeira? (Is 44:16-17)','Quem Deus chama pelo nome em Is 44:28?','O que Deus convida todos a fazer? (Is 45:22)'],
 read:'Leiam Isaías 45:22-23 e Filipenses 2:9-11. Perguntem: para quem eu olho quando preciso de salvação?',
 estudo:{
  leitura:'Esdras 1:1-4; Isaías 44–45; João 3:14-16; Romanos 14:10-12; Filipenses 2:5-11',
  interpretar:[
   {q:'Qual é a ironia na fabricação do ídolo?',
    ops:['A mesma madeira serve para fogueira e para "deus"','O ídolo custa caro, mas o povo o joga no fogo','A madeira era do templo, mas virou lenha'],
    com:'Metade dele queima no fogo... e do resto faz um deus (Is 44:16-17).', refs:'Is 44:9-20'},
   {q:'Por que a profecia sobre Ciro é tão impressionante?',
    com:'Porque Deus o chamou pelo nome e anunciou que ele mandaria reconstruir Jerusalém mais de um século antes, e isso se cumpriu (Is 44:28; Ed 1:1-4).', refs:'Is 44:28 – 45:1; Ed 1:1-4'},
   {q:'Como Paulo usa Is 45:23?',
    ops:['Diz que todo joelho se dobrará diante de Jesus','Diz que só os judeus se dobrarão diante do Senhor','Diz que não devemos nos ajoelhar para orar'],
    com:'Ao nome de Jesus se dobre todo joelho (Fp 2:10).', refs:'Is 45:23; Fp 2:10-11'}
  ],
  comparar:{t:'olhar e viver', passagens:[
    {ref:'Nm 21:8', t:'Será que viverá todo mordido que olhar para ela.'},
    {ref:'Is 45:22', t:'Olhai para mim e sereis salvos.'},
    {ref:'Jo 3:14-15', t:'Importa que o Filho do Homem seja levantado, para que todo aquele que nele crê não pereça.'}],
   q:'O que essas passagens mostram?',
   com:'A salvação vem por olhar com fé para quem Deus levantou: Jesus na cruz.'},
  cristo:'Ciro foi chamado "ungido" para libertar Israel da Babilônia, mas a libertação maior veio pelo Ungido verdadeiro, o Cristo. Isaías convida: olhai para mim e sereis salvos; Jesus disse que seria levantado como a serpente no deserto, para que quem olhar com fé viva (Jo 3:14-15). E Paulo diz que diante de Jesus todo joelho se dobrará (Fp 2:10).',
  aplicar:['Identifique algo que você "fabrica" para lhe dar segurança e volte o olhar para Cristo.','Ore pelas nações com Is 45:22.']
 }});

/* ===================== Is 46–48 ===================== */
CAPS.push({...EXILIO, id:'is-25', title:'Isaías 46–48: os ídolos da Babilônia', ref:'Is 46–48',
 scenes:[
  {place:'Bel se encurva, Nebo se abaixa', ref:'Is 46', bg:'estrada', cue:'luto', flags:{gente:EXIL.slice(0,2)},
   hot:[{n:'bel',x:300,y:240,label:'Deuses carregados e o Deus que carrega'}], beats:[
    {nar:'Bel se encurva, Nebo se abaixa; os seus ídolos são postos sobre os animais. Até à velhice, eu serei o mesmo e, ainda até às cãs, eu vos trarei; eu o fiz, e eu vos levarei.', ref:'Is 46:1,4'},
    {game:'lacuna', w:'velhice', ops:['manhã','guerra']},
    {nar:'Que anuncio o fim desde o princípio; o meu conselho será firme, e farei toda a minha vontade.', ref:'Is 46:10'},
    {game:'texto', q:'Qual é a diferença entre os ídolos da Babilônia e o Senhor?', ops:['Os ídolos são carregados; o Senhor carrega o seu povo','Os ídolos carregam o povo','Não há diferença'], ref:'Is 46:1-4', tip:'Até à velhice.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Assenta-te calada', ref:'Is 47', bg:'palacio', cue:'luto', flags:{gente:[{id:'babilonia',nm:'A Babilônia',k:'woman',r:'laD',x:200}]},
   hot:[{n:'rainha',x:300,y:240,label:'A senhora dos reinos'}], beats:[
    {nar:'Desce e assenta-te no pó, ó virgem filha de Babilônia. Tu dizias: Eu serei senhora para sempre. Eu sou, e além de mim não há outra.', ref:'Is 47:1,7-8'},
    {game:'lacuna', w:'senhora', ops:['serva','criança']},
    {game:'texto', q:'Qual era o orgulho da Babilônia?', ops:['Dizer: eu sou, e não há outra','Ser humilde','Adorar o Senhor'], ref:'Is 47:8', tip:'Ela falava como se fosse Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Saí de Babilônia', ref:'Is 48', bg:'caravana', cue:'alianca', flags:{gente:EXIL},
   hot:[{n:'sai',x:300,y:240,label:'A paz como um rio'}], beats:[
    {nar:'Eu sou o Senhor, teu Deus, que te ensina o que é útil e te guia pelo caminho em que deves andar. Ah! Se tivesses dado ouvidos aos meus mandamentos! Então, seria a tua paz como um rio.', ref:'Is 48:17-18'},
    {game:'lacuna', w:'rio', ops:['muro','monte']},
    {nar:'Saí de Babilônia, fugi dos caldeus; anunciai com voz de júbilo: O Senhor remiu a seu servo Jacó.', ref:'Is 48:20'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Bel se encurva, Nebo se abaixa','Até à velhice eu vos levarei','Anuncio o fim desde o princípio','Babilônia, assenta-te no pó','A tua paz seria como um rio','Saí de Babilônia com júbilo'], ref:'Is 46–48', done:'Os deuses da Babilônia teriam de ser carregados para fugir, enquanto o Senhor carrega o seu povo a vida toda. A orgulhosa Babilônia cairia, e Deus chama: saí de Babilônia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Até à velhice, eu serei o mesmo e, ainda até às cãs, eu vos trarei', ref:'Is 46:4'}
  ]}
 ],
 notes:{
  bel:{tipo:'hist', t:'Deuses carregados e o Deus que carrega', p:['Bel (Marduque) e Nebo eram os principais deuses da Babilônia; o nome de Nabucodonosor homenageia Nebo. Nas festas, as suas estátuas eram carregadas em procissão. Isaías as vê carregadas em animais cansados, fugindo da conquista (Is 46:1-2).','O contraste: o Senhor carregou Israel desde o ventre e o carregará até a velhice (Is 46:3-4). Ele anuncia o fim desde o princípio, e o seu conselho permanece (Is 46:10).'], src:'Dt 1:31; Is 46; Dn 1:7; 4:8.'},
  rainha:{tipo:'teo', t:'A senhora dos reinos', p:['A Babilônia é retratada como uma rainha mimada que terá de descer ao pó, moer farinha e tirar o véu como escrava (Is 47:1-3).','O seu pecado: crueldade com o povo de Deus e orgulho de dizer "eu sou, e não há outra", palavras que só Deus pode dizer (Is 47:6-8; 45:5). Feitiçarias e astrólogos não a salvariam (Is 47:12-15). Apocalipse 18 repete esse retrato.'], src:'Is 45:5; 47; Ap 18:7-8.'},
  sai:{tipo:'teo', t:'A paz como um rio', p:['Deus lamenta: se tivessem obedecido, a paz seria como um rio e a justiça, como as ondas do mar (Is 48:18). Ele refinou o povo na fornalha da aflição, por amor do seu nome (Is 48:10-11).','Mesmo assim, chama: saí de Babilônia! A volta seria anunciada com alegria até os confins da terra (Is 48:20). O Apocalipse repete: sai dela, povo meu (Ap 18:4).'], src:'Is 48; Jr 51:6; 2Co 6:17; Ap 18:4.'}
 },
 endTitle:'Saí de Babilônia', endText:'Bel e Nebo, os deuses da Babilônia, se curvam; as suas imagens são carregadas por animais cansados, que não conseguem salvá-las. Mas Deus diz: eu carreguei vocês desde o ventre; até a velhice eu serei o mesmo, até os cabelos brancos eu os carregarei. Eu anuncio o fim desde o começo, e o meu plano permanecerá. Babilônia, a orgulhosa, que dizia: eu sou, e não há outra; serei rainha para sempre, teria de descer ao pó como escrava. Deus diz ao seu povo: eu sou o Senhor, que te ensina o que é bom e te guia pelo caminho; se você tivesse obedecido, a sua paz seria como um rio. Saiam da Babilônia! Anunciem com alegria: o Senhor resgatou o seu servo Jacó.',
 events:[['Bel se encurva','Is 46:1'],['Até à velhice','Is 46:4'],['O fim desde o princípio','Is 46:10'],['Babilônia no pó','Is 47:1'],['A paz como um rio','Is 48:18'],['Saí de Babilônia','Is 48:20']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Sai dela, povo meu.','Ap 18:4'],['Jesus Cristo é o mesmo ontem, e hoje, e eternamente.','Hb 13:8'],['Lançando sobre ele toda a vossa ansiedade, porque ele tem cuidado de vós.','1Pe 5:7']]},
 promessa:{t:'Até à velhice, Deus carrega o seu povo', ref:'Is 46:4'},
 versiculo:{v:'Até à velhice, eu serei o mesmo e, ainda até às cãs, eu vos trarei', ref:'Is 46:4'},
 conversa:['O que acontece com os ídolos Bel e Nebo? (Is 46:1)','Até quando Deus carrega o seu povo? (Is 46:4)','Como seria a paz do povo obediente? (Is 48:18)'],
 read:'Leiam Isaías 46:3-4 e 1 Pedro 5:7. Perguntem: o que eu tenho carregado sozinho que Deus quer carregar?',
 estudo:{
  leitura:'Deuteronômio 1:29-31; Isaías 46–48; Daniel 5; Hebreus 13:8; 1 Pedro 5:6-7; Apocalipse 18:1-8',
  interpretar:[
   {q:'Por que os ídolos são carregados em Is 46?',
    ops:['Porque não podem se mover nem salvar; precisam ser levados na fuga','Porque eram de ouro e o povo queria vendê-los para comprar comida','Porque fazia parte da festa levar os deuses para passear pela cidade'],
    com:'Os seus ídolos são postos sobre os animais... não puderam livrar a carga (Is 46:1-2).', refs:'Is 46:1-2'},
   {q:'Qual foi o pecado da Babilônia em Is 47?',
    com:'Crueldade com o povo de Deus e o orgulho de dizer "eu sou, e não há outra", como se fosse Deus (Is 47:6-8).', refs:'Is 47:6-10'},
   {q:'O que Deus lamenta em Is 48:18?',
    ops:['Que o povo não obedeceu, e por isso perdeu a paz como um rio','Que o povo não plantou nada, e por isso o rio secou durante aquele verão','Que o povo pediu paz aos inimigos em vez de lutar com coragem'],
    com:'Ah! Se tivesses dado ouvidos aos meus mandamentos! Então, seria a tua paz como um rio (Is 48:18).', refs:'Is 48:17-19'}
  ],
  comparar:{t:'sair da Babilônia', passagens:[
    {ref:'Is 48:20', t:'Saí de Babilônia, fugi dos caldeus.'},
    {ref:'2Co 6:17', t:'Saí do meio deles, e apartai-vos, diz o Senhor.'},
    {ref:'Ap 18:4', t:'Sai dela, povo meu, para que não sejas participante dos seus pecados.'}],
   q:'O que essas passagens mostram?',
   com:'Deus sempre chama o seu povo a sair do sistema do mundo que se opõe a ele.'},
  cristo:'Isaías contrasta os ídolos que precisam ser carregados com o Deus que carrega o seu povo até a velhice. Jesus é o mesmo ontem, hoje e para sempre (Hb 13:8), e chama: vinde a mim, todos os cansados e sobrecarregados (Mt 11:28). Ele nos libertou da verdadeira Babilônia, o pecado, e chama o seu povo a sair dela (Ap 18:4).',
  aplicar:['Entregue a Deus uma "carga" que você tem levado sozinho.','Pense num "ídolo" da cultura que você precisa deixar.']
 }});

})();
