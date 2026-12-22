/* Números capítulo por capítulo, lote 6: Nm 28 – 36. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, JOS = {id:'josue', nm:'Josué', r:'laB'};
const ELEAZAR = {id:'eleazar', nm:'Eleazar', r:'laE'}, FINEIAS = {id:'fineias', nm:'Fineias', r:'laD'};
const SAC = {id:'sacerdote', nm:'Sacerdote', r:'laB'};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Nm 28–29 ===================== */
CAPS.push({...ERA, id:'nm-27', title:'Números 28–29: as ofertas de cada dia e de cada festa', ref:'Nm 28–29',
 scenes:[
  {place:'O holocausto contínuo', ref:'Nm 28:1-8', bg:'tabernaculo', cue:'alianca', flags:{fogo:true, gente:[{...SAC, x:200}]},
   hot:[{n:'continuo',x:300,y:240,label:'Pela manhã e à tarde'}], beats:[
    {who:'O Senhor', t:'Dá ordem aos filhos de Israel e dize-lhes: Da minha oferta, do meu manjar para as minhas ofertas queimadas, do meu cheiro suave, tereis cuidado, para mas oferecer ao seu tempo determinado.', ref:'Nm 28:2'},
    {nar:'Dois cordeiros de um ano, sem mancha, cada dia, em contínuo holocausto: um pela manhã e outro de tarde.', ref:'Nm 28:3-4'},
    {game:'lacuna', w:'contínuo', ops:['raro','secreto']},
    {game:'texto', q:'Quantas vezes por dia se oferecia o cordeiro?', ops:['Duas: de manhã e à tarde','Uma vez por ano','Só no sábado'], ref:'Nm 28:4', tip:'Todo dia, sem falhar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O sábado e as luas novas', ref:'Nm 28:9-15', bg:'tabernaculo', cue:'sonho', flags:{fogo:true, shofar:true, gente:[{...SAC, x:150},{id:'sacerdote2',nm:'Sacerdote',r:'laE',x:250}]},
   hot:[{n:'sabado',x:300,y:240,label:'O dobro no sábado'}], beats:[
    {nar:'Porém, no dia de sábado, dois cordeiros de um ano, sem mancha: holocausto é do sábado em cada sábado, além do holocausto contínuo.', ref:'Nm 28:9-10'},
    {game:'lacuna', w:'sábado', ops:['mercado','inverno']},
    {game:'ordem', prompt:'Ponha as ofertas da maior frequência para a menor.', items:['Cada dia: o holocausto contínuo','Cada sábado: mais dois cordeiros','Cada lua nova: novilhos, carneiro e cordeiros','Cada festa: as ofertas da festa'], ref:'Nm 28:1-15', done:'Uma camada sobre a outra: a oferta de cada dia nunca era substituída, só somada.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'As festas do ano', ref:'Nm 28:16 – 29:40', bg:'tabernaculo', cue:'alianca', flags:{fogo:true, gloria:true, gente:[{...MOI, x:120},...HEB.map((h,i) => ({...h, x:210 + i*60}))]},
   hot:[{n:'setenta',x:200,y:230,label:'Treze, doze, onze... sete'}], beats:[
    {nar:'Na festa dos Tabernáculos, ofereciam treze novilhos no primeiro dia, doze no segundo, onze no terceiro, até sete no sétimo dia.', ref:'Nm 29:12-32'},
    {game:'lacuna', w:'novilhos', ops:['pombas','peixes']},
    {nar:'Estas coisas oferecereis ao Senhor nas vossas solenidades, além dos vossos votos e das vossas ofertas voluntárias.', ref:'Nm 29:39'},
    {game:'classificar', prompt:'Em que mês era cada festa?', cats:['Primeiro mês','Sétimo mês'], ref:'Nm 28–29', done:'A primavera lembrava a saída do Egito; o outono, a expiação e as tendas no deserto.', items:[
      {t:'A Páscoa', c:'Primeiro mês', ref:'Nm 28:16'},
      {t:'Os pães asmos', c:'Primeiro mês', ref:'Nm 28:17'},
      {t:'O Dia da Expiação', c:'Sétimo mês', ref:'Nm 29:7'},
      {t:'A festa dos Tabernáculos', c:'Sétimo mês', ref:'Nm 29:12'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Dois cordeiros de um ano, sem mancha, cada dia, em contínuo holocausto', ref:'Nm 28:3'}
  ]}
 ],
 notes:{
  continuo:{tipo:'teo', t:'Pela manhã e à tarde', p:['Antes de entrar na terra, a nova geração recebe o calendário das ofertas. Começa pelo mais simples: um cordeiro pela manhã e outro à tarde, todos os dias (Nm 28:3-8; Êx 29:38-42). Deus chama as ofertas de "meu manjar", "meu cheiro suave" (Nm 28:2).','Henry diz que Cristo pode suprir as necessidades de cada dia, cada semana, cada mês, cada ano, cada ocasião. Jesus foi crucificado pela manhã e morreu à hora nona, a hora do sacrifício da tarde (Mc 15:25,34).'], src:'Êx 29:38-42; Nm 28:1-8; Sl 141:2; Mc 15:25,34; Hb 10:11-14; Matthew Henry, Comentário sobre Números 28.'},
  sabado:{tipo:'teo', t:'O dobro no sábado', p:['No sábado, oferecia-se o dobro: mais dois cordeiros além do contínuo (Nm 28:9-10). Henry comenta que isso nos ensina a dobrar as devoções nos dias do Senhor, como o dever do dia exige.','Em cada lua nova, no começo do mês, havia ofertas maiores, e um bode como expiação (Nm 28:11-15). O tempo inteiro de Israel, dia, semana, mês, ano, era marcado por sacrifícios.'], src:'Nm 28:9-15; Is 1:13-14; Cl 2:16-17; Matthew Henry, Comentário sobre Números 28.'},
  setenta:{tipo:'hist', t:'Treze, doze, onze... sete', p:['Números 28–29 repassa as festas de Levítico 23 com as ofertas de cada uma: Páscoa e pães asmos, Pentecostes, Trombetas, Expiação e Tabernáculos (Nm 28:16 – 29:38).','Na festa dos Tabernáculos, os novilhos iam de treze a sete, dia após dia: setenta ao todo (Nm 29:12-32). A tradição judaica via neles as setenta nações de Gênesis 10. Na última festa, Jesus se levantou e clamou: se alguém tem sede, venha a mim e beba (Jo 7:37).'], src:'Gn 10; Lv 23; Nm 28:16 – 29:40; Jo 7:37-39.'}
 },
 endTitle:'As ofertas de todo tempo', endText:'Antes de entrar na terra, Deus deu à nova geração o calendário das ofertas: um cordeiro pela manhã e outro à tarde, todos os dias; o dobro no sábado; ofertas maiores em cada lua nova; e as ofertas de cada festa, da Páscoa aos Tabernáculos, quando se ofereciam setenta novilhos em sete dias. Tudo isso além dos votos e das ofertas voluntárias.',
 events:[['O holocausto contínuo','Nm 28:3'],['O sábado','Nm 28:9'],['As luas novas','Nm 28:11'],['A Páscoa','Nm 28:16'],['O Dia da Expiação','Nm 29:7'],['Os Tabernáculos','Nm 29:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque com uma só oblação aperfeiçoou para sempre os que são santificados.','Hb 10:14'],['Que são sombras das coisas futuras, mas o corpo é de Cristo.','Cl 2:17'],['Se alguém tem sede, que venha a mim e beba.','Jo 7:37']]},
 promessa:{t:'Deus sustenta a comunhão de cada dia', ref:'Nm 28:3; Lm 3:22-23'},
 versiculo:{v:'Dois cordeiros de um ano, sem mancha, cada dia, em contínuo holocausto', ref:'Nm 28:3'},
 conversa:['Quantos cordeiros se ofereciam por dia? (Nm 28:3-4)','O que mudava no sábado? (Nm 28:9)','Quantos novilhos se ofereciam no primeiro dia dos Tabernáculos? (Nm 29:13)'],
 read:'Leiam Números 28:1-10 e Hebreus 10:11-14. Perguntem: como seria a minha devoção "contínua"?',
 estudo:{
  leitura:'Êxodo 29:38-42; Números 28–29; Salmo 141:2; Colossenses 2:16-17; Hebreus 10:11-14',
  interpretar:[
   {q:'Por que Deus repete as leis das festas antes de entrar na terra?',
    ops:['Para ensinar a nova geração a adorar na terra','Para corrigir os erros das leis dadas no Sinai','Para diminuir o número de festas da nova geração'],
    com:'A geração que ouviu Levítico tinha morrido. Os filhos precisavam saber como adorar quando entrassem (Nm 28:2).', refs:'Nm 26:64-65; 28:2'},
   {q:'O que o holocausto contínuo ensinava?',
    com:'Que a comunhão com Deus era de todos os dias, não só das festas (Nm 28:3-6). Davi orou: suba a minha oração como incenso, e as minhas mãos como o sacrifício da tarde (Sl 141:2).', refs:'Nm 28:3-8; Sl 141:2; 1Ts 5:17'},
   {q:'Como Hebreus vê esses sacrifícios repetidos?',
    ops:['Sombras que Cristo cumpriu com uma só oferta','Regras que o cristão ainda deve cumprir todo ano','Costumes que Israel aprendeu dos povos vizinhos'],
    com:'O sacerdote oferecia todos os dias os mesmos sacrifícios; Cristo ofereceu um só e se assentou (Hb 10:11-14).', refs:'Cl 2:17; Hb 10:11-14'}
  ],
  comparar:{t:'cada dia', passagens:[
    {ref:'Nm 28:4', t:'Um cordeiro oferecerás pela manhã, e o outro cordeiro oferecerás de tarde.'},
    {ref:'Lm 3:22-23', t:'As suas misericórdias não têm fim; novas são cada manhã.'},
    {ref:'Hb 10:14', t:'Com uma só oblação aperfeiçoou para sempre os que são santificados.'}],
   q:'O que essas passagens mostram?',
   com:'Israel oferecia o cordeiro todo dia; a misericórdia de Deus é nova cada manhã; Cristo, o Cordeiro, ofereceu-se uma vez para sempre.'},
  cristo:'Dois cordeiros todos os dias, mais no sábado, mais nas luas novas, mais nas festas: o sangue nunca parava. Jesus é o Cordeiro de Deus (Jo 1:29) que, com uma só oferta, aperfeiçoou para sempre os santificados (Hb 10:14). Por ele, a nossa comunhão com Deus é contínua.',
  aplicar:['Crie um momento fixo de manhã e à tarde para falar com Deus.','Agradeça porque a oferta de Cristo não precisa ser repetida.']
 }});

/* ===================== Nm 30 ===================== */
CAPS.push({...ERA, id:'nm-28', title:'Números 30: os votos', ref:'Nm 30',
 scenes:[
  {place:'Não violará a sua palavra', ref:'Nm 30:1-2', bg:'tendas', cue:'alianca', flags:{gente:[{...MOI, x:150},{id:'israelita',nm:'Israelita',r:'laD',x:240}]},
   hot:[{n:'palavra',x:300,y:240,label:'Segundo tudo o que saiu da sua boca'}], beats:[
    {who:'Moisés', t:'Quando um homem fizer voto ao Senhor ou fizer juramento, ligando a sua alma com obrigação, não violará a sua palavra; segundo tudo o que saiu da sua boca, fará.', ref:'Nm 30:2'},
    {game:'lacuna', w:'palavra', ops:['casa','roupa']},
    {game:'texto', q:'O que Deus esperava de quem fazia um voto?', ops:['Que cumprisse tudo o que prometeu','Que esquecesse depois','Que pagasse a outro para cumprir'], ref:'Nm 30:2', tip:'Segundo tudo o que saiu da sua boca.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Na casa de seu pai', ref:'Nm 30:3-8', bg:'tendas', cue:'sonho', flags:{gente:[{id:'pai',nm:'Pai',k:'old',r:'laC',x:140},{id:'filha',nm:'Filha',k:'woman',r:'laE',x:230}]},
   hot:[{n:'pai',x:300,y:240,label:'No dia em que o ouvir'}], beats:[
    {nar:'Se uma moça, ainda na casa de seu pai, fizer voto, e o pai o ouvir e se calar, o voto ficará firme. Mas, se o pai lho tolher no dia em que o ouvir, o voto não valerá, e o Senhor lho perdoará.', ref:'Nm 30:3-5'},
    {game:'lacuna', w:'perdoará', ops:['cobrará','esquecerá']},
    {game:'classificar', prompt:'O voto fica firme ou não?', cats:['Fica firme','Não vale'], ref:'Nm 30', done:'Quem tinha responsabilidade sobre a casa podia anular o voto no mesmo dia; depois disso, a palavra ficava.', items:[
      {t:'O pai ouve e se cala', c:'Fica firme', ref:'Nm 30:4'},
      {t:'O pai anula no dia em que ouve', c:'Não vale', ref:'Nm 30:5'},
      {t:'O voto de uma viúva', c:'Fica firme', ref:'Nm 30:9'},
      {t:'O marido anula no dia em que ouve', c:'Não vale', ref:'Nm 30:8,12'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A viúva e a casada', ref:'Nm 30:9-16', bg:'tendas', cue:'alianca', flags:{gente:[{id:'viuva',nm:'Viúva',k:'woman',r:'laC',x:150},{id:'marido',nm:'Marido',r:'laD',x:240},{id:'esposa',nm:'Esposa',k:'woman',r:'laE',x:300}]},
   hot:[{n:'casada',x:200,y:250,label:'Ele levará a iniquidade'}], beats:[
    {nar:'Porém o voto da viúva ou da repudiada, tudo com que ligar a sua alma, ficará firme contra ela.', ref:'Nm 30:9'},
    {game:'lacuna', w:'viúva', ops:['rainha','serva']},
    {nar:'Mas, se o marido os anular depois de os ter ouvido, ele levará sobre si a iniquidade dela.', ref:'Nm 30:15'},
    {game:'ordem', prompt:'Ponha em ordem o caso do voto de uma moça.', items:['A moça faz um voto','O pai ouve','Se cala no mesmo dia','O voto fica firme','Ela deve cumprir tudo o que prometeu'], ref:'Nm 30:3-4', done:'O silêncio também era uma resposta: quem cala no dia, confirma.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não violará a sua palavra; segundo tudo o que saiu da sua boca, fará', ref:'Nm 30:2'}
  ]}
 ],
 notes:{
  palavra:{tipo:'teo', t:'Segundo tudo o que saiu da sua boca', p:['Um voto era uma promessa feita a Deus: uma oferta, um tempo de jejum, uma consagração como a do nazireu (Nm 6). Ninguém era obrigado a votar, mas quem votava devia cumprir (Nm 30:2; Dt 23:21-23).','Eclesiastes diz: melhor é que não votes do que votes e não cumpras (Ec 5:4-5). Jesus foi além: seja o vosso falar sim, sim; não, não (Mt 5:37). A palavra de quem pertence a Deus deve valer sempre.'], src:'Nm 6:2; 30:1-2; Dt 23:21-23; Ec 5:4-5; Mt 5:33-37; Tg 5:12.'},
  pai:{tipo:'hist', t:'No dia em que o ouvir', p:['Uma moça que ainda morava na casa do pai podia fazer voto, mas o pai, responsável pela família, podia anulá-lo no mesmo dia em que soubesse (Nm 30:3-5). Se ficasse calado, o voto valia.','A lei protegia a família de promessas apressadas que podiam pesar sobre todos. E Deus perdoava a moça cujo voto foi anulado: ela não ficava em culpa (Nm 30:5).'], src:'Nm 30:3-8; Jz 11:30-40; 1Sm 1:11,22-28.'},
  casada:{tipo:'teo', t:'Ele levará a iniquidade', p:['A viúva e a divorciada respondiam sozinhas pelos seus votos (Nm 30:9). Para a casada, o marido podia anular o voto no dia em que soubesse; se anulasse depois, ele carregava a culpa (Nm 30:15).','A responsabilidade vinha junto com a autoridade. Ana, mãe de Samuel, fez um voto e Elcana o confirmou: faze o que bem te parecer (1Sm 1:11,23).'], src:'Nm 30:9-16; 1Sm 1:11,21-23; Ef 5:25.'}
 },
 endTitle:'Cumprir a palavra', endText:'Moisés ensinou aos chefes das tribos: quem faz voto ao Senhor não pode quebrar a palavra, deve cumprir tudo o que saiu da sua boca. Se uma moça na casa do pai fizesse voto, o pai podia anulá-lo no dia em que ouvisse; se ficasse calado, o voto valia. O mesmo valia para o marido. A viúva respondia sozinha pelos seus votos.',
 events:[['Voto ao Senhor','Nm 30:2'],['Não violará a sua palavra','Nm 30:2'],['A moça na casa do pai','Nm 30:3'],['O pai se cala','Nm 30:4'],['O voto da viúva','Nm 30:9'],['O marido leva a culpa','Nm 30:15']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Seja, porém, o vosso falar: Sim, sim; não, não.','Mt 5:37'],['Porque todas quantas promessas há de Deus são nele sim.','2Co 1:20'],['Que a vossa palavra seja sim, sim e não, não, para que não caiais em condenação.','Tg 5:12']]},
 promessa:{t:'Deus cumpre tudo o que promete', ref:'Nm 23:19; 2Co 1:20'},
 versiculo:{v:'Não violará a sua palavra; segundo tudo o que saiu da sua boca, fará', ref:'Nm 30:2'},
 conversa:['O que devia fazer quem fazia voto? (Nm 30:2)','Quando o pai podia anular o voto da filha? (Nm 30:5)','Quem respondia pelo voto da viúva? (Nm 30:9)'],
 read:'Leiam Números 30:1-2 e Mateus 5:33-37. Perguntem: as minhas palavras são confiáveis?',
 estudo:{
  leitura:'Números 30; Deuteronômio 23:21-23; Eclesiastes 5:4-5; Mateus 5:33-37; 2 Coríntios 1:18-20',
  interpretar:[
   {q:'Era obrigatório fazer votos?',
    ops:['Não, mas quem fazia devia cumprir','Sim, e quem não fazia era castigado','Não, e quem fazia podia desistir dele'],
    com:'Se deixares de votar, não haverá pecado em ti (Dt 23:22). O pecado era prometer e não cumprir (Nm 30:2; Ec 5:5).', refs:'Nm 30:2; Dt 23:21-23; Ec 5:4-5'},
   {q:'Por que o pai ou o marido podia anular o voto?',
    com:'Porque eles respondiam pela casa (Nm 30:3-8). A lei protegia a família de uma promessa apressada, e Deus perdoava quem teve o voto anulado (Nm 30:5,8).', refs:'Nm 30:3-16'},
   {q:'O que Jesus ensinou sobre juramentos?',
    ops:['Que a nossa palavra simples deve ser fiel: sim, sim; não, não','Que devemos jurar pelo céu, e nunca pelo templo, para dar força à palavra','Que o juramento vale mais do que a verdade, quando a causa é boa'],
    com:'Seja o vosso falar: sim, sim; não, não (Mt 5:37). Quem pertence a Deus não precisa de juramentos para ser confiável.', refs:'Mt 5:33-37; Tg 5:12'}
  ],
  comparar:{t:'a palavra', passagens:[
    {ref:'Nm 30:2', t:'Não violará a sua palavra; segundo tudo o que saiu da sua boca, fará.'},
    {ref:'Ec 5:5', t:'Melhor é que não votes do que votes e não pagues.'},
    {ref:'Mt 5:37', t:'Seja, porém, o vosso falar: Sim, sim; não, não.'}],
   q:'O que essas passagens mostram?',
   com:'Deus leva a sério o que dizemos. A fidelidade nas palavras é parte da santidade.'},
  cristo:'Deus pede que cumpramos o que prometemos, porque ele mesmo cumpre tudo. Em Cristo, todas as promessas de Deus são "sim" e "amém" (2Co 1:20). Jesus foi fiel até o fim à palavra dada ao Pai: não se faça a minha vontade, mas a tua (Lc 22:42).',
  aplicar:['Há alguma promessa que você fez e não cumpriu? Cumpra ou peça perdão.','Pense antes de prometer, a Deus ou a alguém.']
 }});

/* ===================== Nm 31 ===================== */
CAPS.push({...ERA, id:'nm-29', title:'Números 31: a guerra contra Midiã', ref:'Nm 31',
 scenes:[
  {place:'A vingança dos filhos de Israel', ref:'Nm 31:1-12', bg:'estrada', cue:'luto', flags:{gente:[{...FINEIAS, x:150},...HEB.map((h,i) => ({...h, x:230 + i*60}))]},
   hot:[{n:'midia',x:300,y:240,label:'Mil de cada tribo'}], beats:[
    {who:'O Senhor', t:'Vinga os filhos de Israel dos midianitas; depois, recolhido serás ao teu povo.', ref:'Nm 31:2'},
    {nar:'Mil de cada tribo foram à guerra, e Fineias, filho de Eleazar, o sacerdote, foi com eles, com os utensílios santos e as trombetas. Mataram também a Balaão, filho de Beor, à espada.', ref:'Nm 31:5-8'},
    {game:'lacuna', w:'Balaão', ops:['Balaque','Corá']},
    {game:'texto', q:'Como terminou Balaão?', ops:['Morto à espada entre os midianitas','Rei de Moabe','Profeta em Israel'], ref:'Nm 31:8', tip:'Ele desejou a morte dos justos, mas morreu entre os inimigos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Purificai-vos', ref:'Nm 31:13-24', bg:'deserto', cue:'luto', flags:{gente:[{...MOI, x:130},{...ELEAZAR, x:210},{id:'soldado',nm:'Soldado',r:'laC',x:280}]},
   hot:[{n:'purificar',x:300,y:250,label:'Pelo fogo e pela água'}], beats:[
    {nar:'Moisés lembrou que as mulheres midianitas, por conselho de Balaão, deram ocasião aos filhos de Israel de prevaricar contra o Senhor no negócio de Peor.', ref:'Nm 31:16'},
    {nar:'E os soldados ficaram sete dias fora do arraial e se purificaram, e tudo o que suporta o fogo passou pelo fogo, e o resto pela água da purificação.', ref:'Nm 31:19-23'},
    {game:'lacuna', w:'fogo', ops:['vento','sal']},
    {game:'texto', q:'Por que os soldados se purificavam?', ops:['Porque tocaram em mortos','Porque estavam cansados','Porque perderam a guerra'], ref:'Nm 31:19', tip:'A lei de Números 19.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Nem um só falta', ref:'Nm 31:25-54', bg:'tabernaculo', cue:'alianca', flags:{prata:true, gente:[{...MOI, x:120},{...ELEAZAR, x:200},{id:'capitao',nm:'Capitão',r:'laD',x:280}]},
   hot:[{n:'nenhum',x:200,y:250,label:'Memória perante o Senhor'}], beats:[
    {nar:'Os capitães vieram a Moisés e disseram: teus servos tomaram a soma dos homens de guerra, e não falta nenhum de nós. Pelo que trazemos uma oferta ao Senhor, para fazer expiação pela nossa alma.', ref:'Nm 31:48-50'},
    {game:'lacuna', w:'falta', ops:['sobra','dorme']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Deus manda vingar Israel de Midiã','Mil de cada tribo vão com Fineias','Balaão morre à espada','Os soldados se purificam sete dias','O despojo é repartido','Os capitães trazem ouro: nenhum morreu'], ref:'Nm 31', done:'A última guerra de Moisés: o juízo sobre quem fez Israel pecar, e gratidão porque Deus guardou cada soldado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Teus servos tomaram a soma dos homens de guerra, e não falta nenhum de nós', ref:'Nm 31:49'}
  ]}
 ],
 notes:{
  midia:{tipo:'hist', t:'Mil de cada tribo', p:['A última missão de Moisés foi o juízo sobre Midiã, que tinha seduzido Israel em Peor (Nm 25:16-18; 31:2). Doze mil homens foram, mil por tribo, e Fineias levou os utensílios santos e as trombetas (Nm 31:4-6).','Balaão estava com os midianitas e morreu à espada (Nm 31:8). Desejou morrer a morte dos justos (Nm 23:10), mas morreu entre os inimigos de Deus. Pedro e Judas o apresentam como aviso (2Pe 2:15; Jd 11).'], src:'Nm 23:10; 25:16-18; 31:1-12; Js 13:22; 2Pe 2:15; Jd 11.'},
  purificar:{tipo:'teo', t:'Pelo fogo e pela água', p:['Moisés lembrou a causa: foi o conselho de Balaão que levou Israel ao pecado de Peor (Nm 31:16). Henry comenta que o homem faz pouco caso do mal do pecado, mas Deus o abomina.','Até a guerra justa deixava impureza: os soldados que tocaram em mortos ficavam sete dias fora do acampamento e usavam a água da purificação (Nm 31:19-24; 19:11-12). Os objetos de metal passavam pelo fogo; o resto, pela água.'], src:'Nm 19:11-19; 31:13-24; Ap 2:14; Matthew Henry, Comentário sobre Números 31.'},
  nenhum:{tipo:'teo', t:'Memória perante o Senhor', p:['O despojo foi dividido ao meio entre os soldados e o resto do povo, e de cada parte se separou uma porção para o Senhor (Nm 31:25-47). Henry diz que, de tudo o que temos, Deus justamente reclama uma parte.','Os capitães contaram os soldados: não faltava nenhum (Nm 31:49). Agradecidos, trouxeram ouro como oferta, e Moisés e Eleazar o levaram à tenda como memória perante o Senhor (Nm 31:50-54). Jesus disse do seu rebanho: nenhum deles se perdeu (Jo 17:12).'], src:'Nm 31:25-54; 1Sm 30:24-25; Jo 17:12; 18:9; Matthew Henry, Comentário sobre Números 31.'}
 },
 endTitle:'Nem um só falta', endText:'Deus mandou Israel executar o juízo sobre Midiã, que levara o povo ao pecado em Peor. Mil homens de cada tribo foram com Fineias, e Balaão morreu à espada entre os midianitas. Os soldados se purificaram sete dias por terem tocado em mortos, e o despojo foi repartido, com uma parte para o Senhor. Os capitães contaram os homens: não faltava nenhum. Gratos, trouxeram ouro como memória perante o Senhor.',
 events:[['Vinga os filhos de Israel','Nm 31:2'],['Mil de cada tribo','Nm 31:5'],['Balaão morre à espada','Nm 31:8'],['O conselho de Balaão','Nm 31:16'],['Sete dias de purificação','Nm 31:19'],['Não falta nenhum','Nm 31:49']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Tenho guardado aqueles que tu me deste, e nenhum deles se perdeu.','Jo 17:12'],['Os quais, deixando o caminho direito, erraram seguindo o caminho de Balaão.','2Pe 2:15'],['Minha é a vingança; eu recompensarei, diz o Senhor.','Rm 12:19']]},
 promessa:{t:'Deus guarda cada um dos seus', ref:'Nm 31:49; Jo 17:12'},
 versiculo:{v:'Teus servos tomaram a soma dos homens de guerra, e não falta nenhum de nós', ref:'Nm 31:49'},
 conversa:['Por que Deus mandou guerrear contra Midiã? (Nm 31:16)','Como Balaão morreu? (Nm 31:8)','O que os capitães descobriram ao contar os soldados? (Nm 31:49)'],
 read:'Leiam Números 31:48-54 e João 17:12. Perguntem: como Deus nos guarda?',
 estudo:{
  leitura:'Números 25:16-18; 31; João 17:6-12; Romanos 12:17-21; 2 Pedro 2:15-16',
  interpretar:[
   {q:'Por que Midiã foi julgado?',
    ops:['Porque levou Israel à idolatria em Peor, pelo conselho de Balaão','Porque negou água e pão a Israel na saída do Egito','Porque roubou o gado das tribos de Rúben e de Gade'],
    com:'Moisés disse que as midianitas, por conselho de Balaão, levaram Israel a pecar (Nm 31:16; 25:17-18). Era um juízo específico de Deus, não uma licença para guerras pessoais.', refs:'Nm 25:16-18; 31:16'},
   {q:'Por que os soldados precisavam se purificar depois da guerra?',
    com:'Porque tocaram em mortos (Nm 31:19). Mesmo um juízo ordenado por Deus deixava a marca da morte, e a santidade do acampamento exigia purificação (Nm 19).', refs:'Nm 19:11-19; 31:19-24'},
   {q:'O que os capitães fizeram ao ver que ninguém faltava?',
    ops:['Trouxeram ouro como oferta de gratidão','Voltaram a Midiã para buscar mais despojos','Ergueram uma estátua para lembrar a vitória'],
    com:'Trazemos uma oferta ao Senhor (Nm 31:50). Eles reconheceram que a vida de cada soldado foi guardada por Deus.', refs:'Nm 31:48-54; Sl 116:12-14'}
  ],
  comparar:{t:'nenhum perdido', passagens:[
    {ref:'Nm 31:49', t:'Não falta nenhum de nós.'},
    {ref:'Jo 17:12', t:'Tenho guardado aqueles que tu me deste, e nenhum deles se perdeu.'},
    {ref:'Jo 10:28', t:'E ninguém as arrebatará das minhas mãos.'}],
   q:'O que essas passagens mostram?',
   com:'Deus guardou cada soldado; Cristo guarda cada ovelha que o Pai lhe deu.'},
  cristo:'Os capitães contaram os soldados e não faltava nenhum. Jesus, o Capitão da nossa salvação (Hb 2:10), disse ao Pai: dos que me deste, nenhum se perdeu (Jo 17:12; 18:9). E ele venceu a guerra maior sem que nenhum dos seus precisasse lutar por si: triunfou sobre os principados na cruz (Cl 2:15).',
  aplicar:['Agradeça a Deus por alguma proteção que você recebeu.','Separe "uma parte para o Senhor" do que você recebeu este mês.']
 }});

/* ===================== Nm 32 ===================== */
CAPS.push({...ERA, id:'nm-30', title:'Números 32: Rúben e Gade, o vosso pecado vos há de achar', ref:'Nm 32',
 scenes:[
  {place:'Terra de gado', ref:'Nm 32:1-5', bg:'tendas', cue:'campo', flags:{ovelhas:true, gente:[{id:'rubenita',nm:'Rubenita',r:'laC',x:130},{id:'gadita',nm:'Gadita',r:'laD',x:200},{...MOI, x:290}]},
   hot:[{n:'gado',x:300,y:270,label:'Não nos faças passar o Jordão'}], beats:[
    {nar:'Os filhos de Rúben e de Gade tinham muito gado e viram que a terra de Jazer e de Gileade era lugar de gado. E disseram a Moisés: se achamos graça aos teus olhos, dê-se esta terra aos teus servos em possessão; e não nos faças passar o Jordão.', ref:'Nm 32:1-5'},
    {game:'lacuna', w:'gado', ops:['ouro','trigo']},
    {game:'texto', q:'O que Rúben e Gade pediram?', ops:['Ficar do lado leste do Jordão','Voltar ao Egito','Ser os primeiros a entrar em Canaã'], ref:'Nm 32:5', tip:'A terra era boa para o gado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Iriam vossos irmãos à peleja?', ref:'Nm 32:6-15', bg:'arraial', cue:'luto', flags:{gente:[{...MOI, x:150},{id:'rubenita',nm:'Rubenita',r:'laC',x:240}]},
   hot:[{n:'irmaos',x:300,y:240,label:'Como vossos pais'}], beats:[
    {who:'Moisés', t:'Iriam vossos irmãos à peleja, e ficaríeis vós aqui? Por que, pois, desanimais o coração dos filhos de Israel?', ref:'Nm 32:6-7'},
    {game:'lacuna', w:'desanimais', ops:['alegrais','ajudais']},
    {game:'texto', q:'Que erro do passado Moisés temia que se repetisse?', ops:['O desânimo dos espias em Cades','A falta de água em Meribá','O bezerro de ouro'], ref:'Nm 32:8-13', tip:'"Assim fizeram vossos pais."'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Armados diante do Senhor', ref:'Nm 32:16-42', bg:'jordao', cue:'alianca', flags:{gente:[{id:'rubenita',nm:'Rubenita',r:'laC',x:120},{...MOI, x:200},{...JOS, x:280}]},
   hot:[{n:'achar',x:300,y:240,label:'Sabei que o vosso pecado vos há de achar'}], beats:[
    {nar:'Eles responderam: nós nos armaremos e iremos adiante dos filhos de Israel, até que os levemos ao seu lugar; não voltaremos às nossas casas até que cada um possua a sua herança.', ref:'Nm 32:16-18'},
    {who:'Moisés', t:'Se assim fizerdes, sereis inculpáveis perante o Senhor. Porém, se assim não fizerdes, eis que pecastes contra o Senhor; porém sabei que o vosso pecado vos há de achar.', ref:'Nm 32:20-23'},
    {game:'lacuna', w:'achar', ops:['esquecer','salvar']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Rúben e Gade veem a terra de gado','Pedem para ficar do lado leste','Moisés lembra Cades','Prometem lutar com os irmãos','Moisés: o vosso pecado vos há de achar','Recebem Gileade com a meia tribo de Manassés'], ref:'Nm 32', done:'Eles cumpriram: lutaram com os irmãos e só voltaram quando Josué os despediu (Js 22:1-6).'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Sabei que o vosso pecado vos há de achar', ref:'Nm 32:23'}
  ]}
 ],
 notes:{
  gado:{tipo:'hist', t:'Não nos faças passar o Jordão', p:['As terras tomadas de Seom e Ogue, a leste do Jordão (Gileade e Basã), eram ótimas para o gado (Nm 32:1). Henry descreve a proposta: os rubenitas e gaditas pediram que a terra recém-conquistada lhes fosse dada.','O pedido parecia prático, mas o "não nos faças passar o Jordão" soava como abandonar a promessa e os irmãos (Nm 32:5).'], src:'Nm 21:21-35; 32:1-5; Dt 3:12-17; Matthew Henry, Comentário sobre Números 32.'},
  irmaos:{tipo:'teo', t:'Como vossos pais', p:['Moisés ouviu ali o eco de Cades: quarenta anos antes, dez espias desanimaram o povo e uma geração morreu no deserto (Nm 32:8-13). Se Rúben e Gade ficassem, o resto do povo poderia desanimar de novo.','Moisés os chamou de "raça de homens pecadores" que aumentava o furor do Senhor (Nm 32:14). O pecado pode ser só deixar os irmãos lutarem sozinhos (Gl 6:2).'], src:'Nm 13–14; 32:6-15; Gl 6:2; Fp 2:4.'},
  achar:{tipo:'teo', t:'Sabei que o vosso pecado vos há de achar', p:['Rúben e Gade se comprometeram a atravessar armados e lutar à frente dos irmãos até o fim da conquista (Nm 32:16-19). Moisés aceitou, com uma advertência: se não cumprirem, o vosso pecado vos há de achar (Nm 32:23), frase que Henry também destaca.','Eles cumpriram (Js 4:12; 22:1-6). Mas o lado leste ficou mais exposto: foram as primeiras tribos levadas ao cativeiro pela Assíria (1Cr 5:25-26).'], src:'Nm 32:16-42; Js 4:12-13; 22:1-9; 1Cr 5:25-26; Matthew Henry, Comentário sobre Números 32.'}
 },
 endTitle:'O vosso pecado vos há de achar', endText:'Rúben e Gade tinham muito gado e pediram para ficar nas terras de Gileade, a leste do Jordão, sem atravessar. Moisés lembrou o desânimo de Cades e perguntou: vossos irmãos vão à guerra e vós ficareis aqui? Eles prometeram atravessar armados e lutar à frente dos irmãos até o fim. Moisés aceitou e avisou: se não cumprirdes, sabei que o vosso pecado vos há de achar.',
 events:[['Muito gado','Nm 32:1'],['Não nos faças passar o Jordão','Nm 32:5'],['Iriam vossos irmãos à peleja?','Nm 32:6'],['Como em Cades','Nm 32:8'],['Iremos armados','Nm 32:17'],['O vosso pecado vos há de achar','Nm 32:23']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Levai as cargas uns dos outros e assim cumprireis a lei de Cristo.','Gl 6:2'],['Não atente cada um para o que é propriamente seu, mas cada qual também para o que é dos outros.','Fp 2:4'],['Porque nada há encoberto que não haja de revelar-se.','Lc 12:2']]},
 promessa:{t:'Quem cumpre a palavra fica inculpável diante do Senhor', ref:'Nm 32:22; Gl 6:9'},
 versiculo:{v:'Sabei que o vosso pecado vos há de achar', ref:'Nm 32:23'},
 conversa:['O que Rúben e Gade pediram? (Nm 32:5)','Por que Moisés lembrou de Cades? (Nm 32:8)','O que eles prometeram? (Nm 32:17-18)'],
 read:'Leiam Números 32:6-7,16-23 e Gálatas 6:2. Perguntem: em que luta eu deixo meus irmãos sozinhos?',
 estudo:{
  leitura:'Números 32; Josué 22:1-9; 1 Crônicas 5:25-26; Gálatas 6:1-10; Filipenses 2:1-4',
  interpretar:[
   {q:'Por que o pedido de Rúben e Gade preocupou Moisés?',
    ops:['Parecia deixar os irmãos lutarem sozinhos e desanimar o povo','Parecia uma tentativa de tomar para si a melhor parte de toda a terra','Parecia que eles queriam voltar com o gado para a terra do Egito'],
    com:'Iriam vossos irmãos à peleja, e ficaríeis vós aqui? (Nm 32:6). Moisés temia repetir o desânimo de Cades (Nm 32:8-9).', refs:'Nm 32:6-15'},
   {q:'O que significa "o vosso pecado vos há de achar"?',
    com:'O pecado escondido não fica escondido: as consequências o alcançam (Nm 32:23). Ninguém engana a Deus (Gl 6:7).', refs:'Nm 32:23; Lc 12:2; Gl 6:7'},
   {q:'Rúben e Gade cumpriram a promessa?',
    ops:['Sim: lutaram com os irmãos até Josué os despedir','Não: ficaram com o gado e mandaram só os seus servos','Sim, mas voltaram para casa logo depois de Jericó'],
    com:'Atravessaram armados (Js 4:12) e só voltaram quando Josué os despediu com bênção (Js 22:1-6).', refs:'Js 4:12-13; 22:1-6'}
  ],
  comparar:{t:'pelos irmãos', passagens:[
    {ref:'Nm 32:6', t:'Iriam vossos irmãos à peleja, e ficaríeis vós aqui?'},
    {ref:'Gl 6:2', t:'Levai as cargas uns dos outros e assim cumprireis a lei de Cristo.'},
    {ref:'Fp 2:4', t:'Cada qual também para o que é dos outros.'}],
   q:'O que essas passagens mostram?',
   com:'O povo de Deus luta junto. Ninguém deve descansar enquanto o irmão ainda está na batalha.'},
  cristo:'Rúben e Gade quase deixaram os irmãos lutarem sozinhos. Jesus fez o contrário: deixou o conforto do céu e veio lutar a nossa batalha (Fp 2:5-8). Ele não descansou até levar os seus irmãos à herança (Hb 2:10-11). E o pecado que nos acharia, ele levou sobre si (1Pe 2:24).',
  aplicar:['Quem está "lutando sozinho" perto de você? Ofereça ajuda.','Há algum pecado escondido? Confesse antes que ele "ache" você.']
 }});

/* ===================== Nm 33 ===================== */
CAPS.push({...ERA, id:'nm-31', title:'Números 33: as jornadas no deserto', ref:'Nm 33',
 scenes:[
  {place:'Moisés escreveu as saídas', ref:'Nm 33:1-4', bg:'deserto', cue:'abraao', flags:{coluna:true, gente:[{...MOI, x:200}]},
   hot:[{n:'escreveu',x:300,y:240,label:'Pelo mandado do Senhor'}], beats:[
    {nar:'Estas são as jornadas dos filhos de Israel, que saíram da terra do Egito, segundo os seus exércitos, sob a mão de Moisés e Arão. E escreveu Moisés as suas saídas, segundo as suas jornadas, conforme ao mandado do Senhor.', ref:'Nm 33:1-2'},
    {game:'lacuna', w:'jornadas', ops:['batalhas','festas']},
    {nar:'Partiram de Ramessés no primeiro mês, ao dia quinze; no dia seguinte da Páscoa, saíram os filhos de Israel por alta mão aos olhos de todos os egípcios.', ref:'Nm 33:3'},
    {game:'texto', q:'Quem escreveu a lista das jornadas?', ops:['Moisés, por ordem do Senhor','Arão','Os egípcios'], ref:'Nm 33:2', tip:'Um registro mandado por Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Do Egito às campinas de Moabe', ref:'Nm 33:5-49', bg:'deserto', cue:'abraao', flags:{gente:[{...MOI, x:150},...HEB.map((h,i) => ({...h, x:230 + i*60}))]},
   hot:[{n:'paradas',x:300,y:270,label:'Quarenta e duas paradas'}], beats:[
    {nar:'De Ramessés a Sucote, pelo mar, a Mara e Elim, ao deserto de Sim, a Refidim, ao Sinai, a Cades, ao monte Hor, e por fim às campinas de Moabe, junto ao Jordão, na altura de Jericó.', ref:'Nm 33:5-49'},
    {game:'rota', map:'exodo', at:'gosen', stops:['sucote','mar','sinai','cades','nebo'], prompt:'Trace as jornadas de Israel: de Ramessés, em Gósen, até defronte de Jericó.', ref:'Nm 33:5-49',
     legs:['A primeira parada, logo depois da Páscoa.','O povo passou pelo meio do mar.','Quase um ano ao pé do monte, onde Deus deu a lei.','Daqui os espias foram enviados, e aqui o povo não creu.'], refs:['Nm 33:5','Nm 33:8','Nm 33:15','Nm 33:36','Nm 33:47-48'],
     tips:['A primeira parada depois de Ramessés.','Foram pelo meio do mar.','O monte onde Deus deu a lei.','O oásis ao sul de Canaã, de onde saíram os espias.','Do outro lado do Jordão, defronte de Jericó.'],
     done:'De Gósen às campinas de Moabe: quarenta anos e mais de quarenta paradas, e Deus guiou cada uma.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Lançareis fora os moradores', ref:'Nm 33:50-56', bg:'jordao', cue:'alianca', flags:{gente:[{...MOI, x:150},{...JOS, x:230}]},
   hot:[{n:'expulsar',x:300,y:240,label:'Espinhos nos vossos olhos'}], beats:[
    {who:'O Senhor', t:'Lançareis fora todos os moradores da terra de diante de vós, e destruireis todas as suas pinturas, e todas as suas imagens de fundição, e desfareis todos os seus altos.', ref:'Nm 33:52'},
    {nar:'Se não lançardes fora os moradores da terra, os que deixardes ficar vos serão por espinhos nos vossos olhos e por aguilhões nas vossas ilhargas.', ref:'Nm 33:55'},
    {game:'lacuna', w:'espinhos', ops:['flores','amigos']},
    {game:'ordem', prompt:'Ponha estas paradas em ordem.', items:['Ramessés','Sucote','O mar','O deserto do Sinai','Cades','O monte Hor','As campinas de Moabe'], ref:'Nm 33', done:'Cada nome guarda uma história: livramento, lei, incredulidade, morte de Arão e, por fim, a margem do Jordão.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E escreveu Moisés as suas saídas, segundo as suas jornadas, conforme ao mandado do Senhor', ref:'Nm 33:2'}
  ]}
 ],
 notes:{
  escreveu:{tipo:'teo', t:'Pelo mandado do Senhor', p:['Deus mandou Moisés escrever cada parada da viagem (Nm 33:2). A lista começa com a saída "por alta mão", aos olhos dos egípcios que enterravam os seus primogênitos (Nm 33:3-4).','Lembrar a jornada era parte da fé. Deuteronômio diz: lembrarás de todo o caminho pelo qual o Senhor, teu Deus, te guiou no deserto estes quarenta anos (Dt 8:2).'], src:'Nm 33:1-4; Dt 8:2-4; Sl 105:37-45; 136:16.'},
  paradas:{tipo:'hist', t:'Quarenta e duas paradas', p:['A lista tem cerca de quarenta paradas, de Ramessés às campinas de Moabe (Nm 33:5-49). Muitas são só nomes para nós; outras guardam histórias conhecidas: o mar, Mara, Elim, Refidim, o Sinai, Quibrote-Hataavá, Cades, o monte Hor, onde Arão morreu aos 123 anos (Nm 33:38-39).','A maior parte dos quarenta anos de vaguear não tem nenhuma história registrada: só nomes de lugares. A geração incrédula andou em círculos até morrer.'], src:'Nm 33:5-49; Dt 1:46; 2:14.'},
  expulsar:{tipo:'teo', t:'Espinhos nos vossos olhos', p:['A última ordem antes de atravessar: expulsar os moradores e destruir as imagens e os altos (Nm 33:51-52). Se não fizessem, os que ficassem seriam espinhos nos olhos e aguilhões nos flancos (Nm 33:55).','Henry aplica: se não expulsarmos o pecado, o pecado nos expulsará; se não formos a morte das nossas paixões, elas serão a morte da nossa alma. Juízes mostra que foi exatamente o que aconteceu (Jz 2:1-3).'], src:'Nm 33:50-56; Js 23:12-13; Jz 2:1-3; Rm 8:13; Matthew Henry, Comentário sobre Números 33.'}
 },
 endTitle:'Todo o caminho', endText:'Por ordem do Senhor, Moisés escreveu todas as jornadas de Israel: de Ramessés, no dia seguinte à Páscoa, a Sucote, pelo mar, a Mara, Elim, Refidim, o Sinai, Cades, o monte Hor, onde Arão morreu, até as campinas de Moabe, defronte de Jericó. Então Deus deu a última ordem antes de atravessar: expulsar os moradores e destruir os ídolos, ou eles seriam espinhos nos olhos de Israel.',
 events:[['Moisés escreve as jornadas','Nm 33:2'],['Saída de Ramessés','Nm 33:3'],['Pelo mar','Nm 33:8'],['O Sinai','Nm 33:15'],['Arão morre no Hor','Nm 33:38'],['Espinhos nos vossos olhos','Nm 33:55']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ora, tudo isto lhes sobreveio como figuras, e estão escritas para aviso nosso.','1Co 10:11'],['Porque, se viverdes segundo a carne, morrereis; mas, se pelo Espírito mortificardes as obras do corpo, vivereis.','Rm 8:13'],['Pela fé, peregrinou na terra da promessa.','Hb 11:9']]},
 promessa:{t:'Deus guia o seu povo em cada etapa do caminho', ref:'Nm 33:2; Dt 8:2'},
 versiculo:{v:'E escreveu Moisés as suas saídas, segundo as suas jornadas, conforme ao mandado do Senhor', ref:'Nm 33:2'},
 conversa:['Quem escreveu as jornadas? (Nm 33:2)','Onde Arão morreu? (Nm 33:38)','O que aconteceria se não expulsassem os moradores? (Nm 33:55)'],
 read:'Leiam Números 33:1-4 e Deuteronômio 8:2-4. Perguntem: que "paradas" Deus guiou na minha vida?',
 estudo:{
  leitura:'Números 33; Deuteronômio 8:2-4; Salmo 136:10-22; Juízes 2:1-3; 1 Coríntios 10:1-11',
  interpretar:[
   {q:'Por que Deus mandou registrar cada parada?',
    ops:['Para que Israel lembrasse como Deus o guiou','Para que Moisés cobrasse o gasto de cada viagem','Para que ninguém voltasse aos mesmos lugares'],
    com:'Lembrarás de todo o caminho pelo qual o Senhor te guiou (Dt 8:2). A lista é um memorial da fidelidade de Deus.', refs:'Nm 33:2; Dt 8:2-4'},
   {q:'O que a lista mostra sobre os quarenta anos?',
    com:'Que muitos anos se passaram em lugares sem história, apenas nomes (Nm 33:19-36). A incredulidade em Cades transformou a viagem em espera (Dt 2:14).', refs:'Nm 33:19-36; Dt 1:46; 2:14'},
   {q:'Por que era perigoso deixar os moradores na terra?',
    ops:['Eles levariam Israel à idolatria e seriam espinhos nos olhos','Eles tomariam de Israel as melhores casas, vinhas e poços da terra','Eles contariam ao Egito onde estavam as cidades e os rebanhos'],
    com:'Os que deixardes ficar vos serão por espinhos (Nm 33:55). Foi o que aconteceu em Juízes (Jz 2:1-3).', refs:'Nm 33:55-56; Jz 2:1-3'}
  ],
  comparar:{t:'o caminho', passagens:[
    {ref:'Nm 33:2', t:'Escreveu Moisés as suas saídas, segundo as suas jornadas, conforme ao mandado do Senhor.'},
    {ref:'Dt 8:2', t:'Te lembrarás de todo o caminho pelo qual o Senhor, teu Deus, te guiou no deserto estes quarenta anos.'},
    {ref:'1Co 10:11', t:'Estão escritas para aviso nosso.'}],
   q:'O que essas passagens mostram?',
   com:'O caminho foi escrito para Israel lembrar e para a igreja aprender.'},
  cristo:'Moisés registrou cada parada de Israel do Egito ao Jordão. Jesus refez esse caminho: saiu do Egito (Mt 2:15), passou pelas águas no batismo, foi provado quarenta dias no deserto e venceu onde Israel caiu (Mt 4:1-11). Ele é o caminho que leva o seu povo à verdadeira terra prometida (Jo 14:6).',
  aplicar:['Escreva três "paradas" da sua vida em que Deus foi fiel.','Que "morador" (pecado tolerado) você precisa expulsar antes que vire espinho?']
 }});

/* ===================== Nm 34–35 ===================== */
CAPS.push({...ERA, id:'nm-32', title:'Números 34–35: as fronteiras e as cidades de refúgio', ref:'Nm 34–35',
 scenes:[
  {place:'Esta será a vossa terra', ref:'Nm 34', bg:'jordao', cue:'abraao', flags:{gente:[{...ELEAZAR, x:130},{...JOS, x:210},{id:'principe',nm:'Príncipe',k:'old',r:'laD',x:290}]},
   hot:[{n:'fronteiras',x:300,y:240,label:'Do mar ao Jordão'}], beats:[
    {who:'O Senhor', t:'Quando entrardes na terra de Canaã, esta há de ser a terra que vos cairá em herança: a terra de Canaã, segundo os seus termos.', ref:'Nm 34:2'},
    {game:'lacuna', w:'herança', ops:['guerra','prisão']},
    {nar:'Eleazar, o sacerdote, e Josué, filho de Num, repartiriam a terra, com um príncipe de cada tribo.', ref:'Nm 34:17-18'},
    {game:'texto', q:'Quem repartiria a terra?', ops:['Eleazar, Josué e um príncipe de cada tribo','Só Moisés','Os moradores de Canaã'], ref:'Nm 34:17-18', tip:'Moisés não entraria.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Cidades para os levitas', ref:'Nm 35:1-8', bg:'tendas', cue:'alianca', flags:{gente:[{id:'levita',nm:'Levita',r:'laD',x:150},{id:'levita2',nm:'Levita',r:'laC',x:240}]},
   hot:[{n:'levitas',x:300,y:240,label:'Quarenta e oito cidades'}], beats:[
    {who:'O Senhor', t:'Dá ordem aos filhos de Israel que, da herança da sua possessão, deem cidades aos levitas, em que habitem.', ref:'Nm 35:2'},
    {game:'lacuna', w:'cidades', ops:['espadas','ovelhas']},
    {game:'texto', q:'Quantas cidades os levitas receberiam?', ops:['Quarenta e oito','Doze','Uma só'], ref:'Nm 35:7', tip:'Espalhadas por todas as tribos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Cidades de refúgio', ref:'Nm 35:9-34', bg:'estrada', cue:'sonho', flags:{gente:[{id:'fugitivo',nm:'Fugitivo',r:'laC',x:150},{id:'vingador',nm:'Vingador',r:'laD',x:290}]},
   hot:[{n:'refugio',x:200,y:240,label:'Até a morte do sumo sacerdote'}], beats:[
    {who:'O Senhor', t:'Escolhereis para vós cidades que vos sirvam de cidades de refúgio, para que ali se acolha o homicida que ferir a alguma alma por erro.', ref:'Nm 35:11'},
    {game:'lacuna', w:'refúgio', ops:['mercado','guerra']},
    {nar:'O homicida ficará na cidade do seu refúgio até à morte do sumo sacerdote; mas, depois da morte do sumo sacerdote, voltará à terra da sua possessão.', ref:'Nm 35:28'},
    {game:'classificar', prompt:'A cidade de refúgio protegia?', cats:['Protegia','Não protegia'], ref:'Nm 35:9-34', done:'O refúgio era para quem matou sem querer. O assassino de propósito não tinha proteção.', items:[
      {t:'Quem matou sem querer, sem ódio', c:'Protegia', ref:'Nm 35:11,22-25'},
      {t:'O estrangeiro que matou sem querer', c:'Protegia', ref:'Nm 35:15'},
      {t:'Quem matou por ódio, de propósito', c:'Não protegia', ref:'Nm 35:16-21'},
      {t:'Quem saiu da cidade antes da hora', c:'Não protegia', ref:'Nm 35:26-27'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Escolhereis para vós cidades que vos sirvam de cidades de refúgio', ref:'Nm 35:11'}
  ]}
 ],
 notes:{
  fronteiras:{tipo:'hist', t:'Do mar ao Jordão', p:['Deus traçou as fronteiras de Canaã: ao sul, o deserto de Zim e Cades; a oeste, o mar Grande (Mediterrâneo); ao norte, a entrada de Hamate; a leste, o Jordão e o mar Salgado (Nm 34:1-12).','Deus nomeou os responsáveis por repartir a terra antes mesmo de ela ser conquistada: Eleazar, Josué e um príncipe por tribo, entre eles Calebe (Nm 34:16-29). Era a promessa a Abraão chegando ao mapa.'], src:'Gn 15:18-21; Nm 34; Js 14:1; 15:1-12.'},
  levitas:{tipo:'teo', t:'Quarenta e oito cidades', p:['Os levitas não teriam território próprio, mas receberiam 48 cidades com pastos ao redor, espalhadas pelas tribos (Nm 35:1-8). Assim os mestres da lei viveriam no meio de todo o povo (Dt 33:10).','Jacó tinha dito que Levi seria espalhado em Israel como castigo (Gn 49:7). Deus transformou a dispersão em bênção: a tribo espalhada levava a palavra a todos.'], src:'Gn 49:5-7; Nm 35:1-8; Dt 33:8-10; Js 21.'},
  refugio:{tipo:'teo', t:'Até a morte do sumo sacerdote', p:['Seis das cidades levíticas seriam de refúgio, três de cada lado do Jordão (Nm 35:6,13-14). Henry observa que de qualquer ponto da terra se chegava a uma delas em menos de um dia, e que a porta da cidade ficava aberta dia e noite.','O homicida sem intenção ficava protegido do vingador do sangue até a morte do sumo sacerdote; então estava livre (Nm 35:25,28). Hebreus fala de nós, que pomos o nosso refúgio em reter a esperança proposta (Hb 6:18). A morte do nosso Sumo Sacerdote nos libertou.'], src:'Nm 35:9-34; Dt 19:1-13; Js 20; Sl 46:1; Hb 6:18-20; Matthew Henry, Comentário sobre Números 35.'}
 },
 endTitle:'Um refúgio aberto', endText:'Deus traçou as fronteiras de Canaã, do deserto de Zim ao norte, do mar ao Jordão, e nomeou Eleazar, Josué e um príncipe de cada tribo para repartir a terra. Os levitas receberiam 48 cidades no meio das tribos. Seis delas seriam cidades de refúgio, onde quem matasse alguém sem querer ficaria protegido do vingador até a morte do sumo sacerdote.',
 events:[['As fronteiras de Canaã','Nm 34:2'],['Eleazar e Josué repartem','Nm 34:17'],['48 cidades para os levitas','Nm 35:7'],['Seis cidades de refúgio','Nm 35:6'],['O homicida por erro','Nm 35:11'],['Até a morte do sumo sacerdote','Nm 35:28']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Nós, os que pomos o nosso refúgio em reter a esperança proposta.','Hb 6:18'],['Portanto, agora, nenhuma condenação há para os que estão em Cristo Jesus.','Rm 8:1'],['E o que vem a mim de maneira nenhuma o lançarei fora.','Jo 6:37']]},
 promessa:{t:'Deus abre um refúgio para quem foge para ele', ref:'Nm 35:11; Hb 6:18'},
 versiculo:{v:'Escolhereis para vós cidades que vos sirvam de cidades de refúgio', ref:'Nm 35:11'},
 conversa:['Quem repartiria a terra? (Nm 34:17)','Quantas cidades os levitas receberiam? (Nm 35:7)','Até quando o homicida ficava na cidade de refúgio? (Nm 35:28)'],
 read:'Leiam Números 35:9-15,25-28 e Hebreus 6:17-20. Perguntem: para onde eu corro quando a culpa me persegue?',
 estudo:{
  leitura:'Números 34–35; Josué 20; Salmo 46:1; Hebreus 6:17-20; Romanos 8:1',
  interpretar:[
   {q:'Por que os levitas foram espalhados pelas tribos?',
    ops:['Para ensinar a lei no meio de todo o povo','Para que ficassem longe do poder dos sacerdotes','Para que cada tribo pagasse menos dízimo a eles'],
    com:'Ensinarão os teus juízos a Jacó e a tua lei a Israel (Dt 33:10). As 48 cidades levavam a palavra a todo Israel.', refs:'Nm 35:1-8; Dt 33:10'},
   {q:'Para quem era a cidade de refúgio?',
    com:'Para quem matou alguém sem querer, sem ódio (Nm 35:11,22-24). O assassino de propósito não tinha refúgio (Nm 35:16-21,31). A lei distinguia intenção e acidente, protegendo o inocente da vingança.', refs:'Nm 35:9-34; Dt 19:4-13'},
   {q:'Por que o homicida ficava livre com a morte do sumo sacerdote?',
    ops:['Porque a morte do sumo sacerdote encerrava a questão','Porque o novo sumo sacerdote não conhecia o caso','Porque ninguém trabalhava nos dias de luto do povo'],
    com:'Depois da morte do sumo sacerdote, voltará à terra da sua possessão (Nm 35:28). A morte do sacerdote trazia liberdade, figura da morte de Cristo.', refs:'Nm 35:25-28; Hb 9:15'}
  ],
  comparar:{t:'refúgio', passagens:[
    {ref:'Nm 35:11', t:'Cidades de refúgio, para que ali se acolha o homicida.'},
    {ref:'Sl 46:1', t:'Deus é o nosso refúgio e fortaleza, socorro bem presente na angústia.'},
    {ref:'Hb 6:18', t:'Nós, os que pomos o nosso refúgio em reter a esperança proposta.'}],
   q:'O que essas passagens mostram?',
   com:'Israel tinha cidades de refúgio; o salmista achou refúgio em Deus; nós corremos para Cristo, a nossa esperança.'},
  cristo:'O culpado corria para a cidade de refúgio, cuja porta ficava aberta dia e noite, e era livre com a morte do sumo sacerdote. Cristo é o nosso refúgio (Hb 6:18): quem vem a ele não é lançado fora (Jo 6:37). E a morte do nosso Sumo Sacerdote nos libertou de toda condenação (Rm 8:1; Hb 9:15).',
  aplicar:['Corra para Cristo com a culpa que você carrega hoje.','Seja "porta aberta" para quem precisa de abrigo.']
 }});

/* ===================== Nm 36 ===================== */
CAPS.push({...ERA, id:'nm-33', title:'Números 36: a herança das filhas', ref:'Nm 36',
 scenes:[
  {place:'Os cabeças de Gileade', ref:'Nm 36:1-4', bg:'tabernaculo', cue:'alianca', flags:{gente:[{id:'chefe',nm:'Chefe de Gileade',k:'old',r:'laD',x:140},{...MOI, x:240}]},
   hot:[{n:'gileade',x:300,y:240,label:'A herança passaria a outra tribo'}], beats:[
    {nar:'Os cabeças das famílias de Gileade, da tribo de Manassés, vieram a Moisés: se as filhas de Zelofeade casarem com homens de outra tribo, a herança delas passará àquela tribo e será tirada da nossa.', ref:'Nm 36:1-3'},
    {game:'lacuna', w:'herança', ops:['casa','festa']},
    {game:'texto', q:'Qual era a preocupação dos chefes de Gileade?', ops:['Que a terra da tribo passasse a outra tribo','Que as filhas não casassem','Que Moisés morresse'], ref:'Nm 36:3', tip:'A herança ia com a mulher para a família do marido.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A tribo fala o que é justo', ref:'Nm 36:5-9', bg:'tabernaculo', cue:'sonho', flags:{gente:[{...MOI, x:200}]},
   hot:[{n:'cada-tribo',x:300,y:240,label:'Cada um à sua herança'}], beats:[
    {who:'Moisés', t:'A tribo dos filhos de José fala o que é justo. Casem com quem bem parecer aos seus olhos, contanto que casem na família da tribo de seu pai.', ref:'Nm 36:5-6'},
    {game:'lacuna', w:'justo', ops:['errado','tarde']},
    {game:'texto', q:'Com quem as filhas podiam casar?', ops:['Com quem quisessem, dentro da tribo do pai','Só com estrangeiros','Com ninguém'], ref:'Nm 36:6', tip:'Liberdade dentro de um limite.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Fizeram as filhas de Zelofeade', ref:'Nm 36:10-13', bg:'tendas', cue:'abraao', flags:{gente:[{id:'macla',nm:'Macla',k:'woman',r:'laC',x:110},{id:'tirza',nm:'Tirza',k:'woman',r:'laE',x:180},{id:'noa',nm:'Noa',k:'woman',r:'laB',x:250}]},
   hot:[{n:'fim',x:300,y:270,label:'Nas campinas de Moabe'}], beats:[
    {nar:'Como o Senhor ordenara a Moisés, assim fizeram as filhas de Zelofeade. Casaram com filhos de seus tios, e a herança delas ficou na tribo da família de seu pai.', ref:'Nm 36:10-12'},
    {nar:'Estes são os mandamentos e os juízos que mandou o Senhor nas campinas de Moabe, junto ao Jordão, na altura de Jericó.', ref:'Nm 36:13'},
    {game:'lacuna', w:'Jericó', ops:['Hebrom','Egito']},
    {game:'ordem', prompt:'Ponha a história das filhas de Zelofeade em ordem.', items:['O pai morre no deserto sem filhos','As cinco filhas pedem a herança','Deus: elas falam o que é justo','Os chefes da tribo levantam uma dúvida','Deus manda casar dentro da tribo','As filhas obedecem','Recebem a herança em Canaã'], ref:'Nm 27; 36; Js 17', done:'Números termina como começou: com um povo contado e organizado, esperando a terra, e cinco mulheres que confiaram na promessa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Como o Senhor ordenara a Moisés, assim fizeram as filhas de Zelofeade', ref:'Nm 36:10'}
  ]}
 ],
 notes:{
  gileade:{tipo:'hist', t:'A herança passaria a outra tribo', p:['As filhas de Zelofeade tinham recebido o direito à herança do pai (Nm 27:7). Os chefes da família, de Manassés, viram um problema: se elas casassem com homens de outra tribo, a terra iria junto, e no Jubileu ficaria de vez com a outra tribo (Nm 36:3-4).','Era uma dúvida honesta, levada a Moisés da forma certa. A lei de Deus foi sendo aplicada aos casos reais, com cuidado por cada família.'], src:'Lv 25:10-13; Nm 27:1-11; 36:1-4.'},
  'cada-tribo':{tipo:'teo', t:'Cada um à sua herança', p:['Deus respondeu por Moisés: os chefes falam o que é justo (Nm 36:5). As filhas podiam casar com quem quisessem, desde que dentro da tribo do pai (Nm 36:6). Henry observa que Deus não queria uma tribo enriquecida à custa de outra, e que cada tribo devia ficar com a sua herança.','Assim a terra prometida a cada tribo continuaria com ela (Nm 36:7-9). A promessa de Deus chegava até os detalhes de cada família.'], src:'Nm 36:5-9; 1Rs 21:3; Matthew Henry, Comentário sobre Números 36.'},
  fim:{tipo:'teo', t:'Nas campinas de Moabe', p:['As filhas obedeceram e casaram com primos da mesma tribo (Nm 36:10-12). Em Josué, elas recebem a terra, exatamente como Deus prometera (Js 17:3-6).','Números termina nas campinas de Moabe, defronte de Jericó (Nm 36:13). O livro começou com um censo no Sinai e termina com uma nova geração na margem do Jordão: a promessa feita a Abraão estava a um rio de distância. O próximo passo era ouvir os sermões de Deuteronômio e atravessar.'], src:'Nm 1:1; 36:10-13; Js 17:3-6; Dt 1:1-5.'}
 },
 endTitle:'A um rio da promessa', endText:'Os chefes de Gileade perguntaram: se as filhas de Zelofeade casarem fora da tribo, a herança sairá de Manassés. Deus respondeu por Moisés: eles falam o que é justo; que elas casem com quem quiserem, dentro da tribo do pai. As filhas obedeceram e casaram com primos. Assim termina Números: nas campinas de Moabe, junto ao Jordão, defronte de Jericó, com a terra à vista.',
 events:[['Os chefes de Gileade','Nm 36:1'],['A herança passaria a outra tribo','Nm 36:3'],['Falam o que é justo','Nm 36:5'],['Casem dentro da tribo','Nm 36:6'],['As filhas obedecem','Nm 36:10'],['Nas campinas de Moabe','Nm 36:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Para uma herança incorruptível, incontaminável e que se não pode murchar, guardada nos céus para vós.','1Pe 1:4'],['Em quem também fomos feitos herança.','Ef 1:11'],['Porque fiel é o que prometeu.','Hb 10:23']]},
 promessa:{t:'Deus guarda a herança de cada família do seu povo', ref:'Nm 36:7-9; 1Pe 1:4'},
 versiculo:{v:'Como o Senhor ordenara a Moisés, assim fizeram as filhas de Zelofeade', ref:'Nm 36:10'},
 conversa:['O que preocupava os chefes de Gileade? (Nm 36:3)','Com quem as filhas podiam casar? (Nm 36:6)','Onde Israel estava no fim de Números? (Nm 36:13)'],
 read:'Leiam Números 36:5-13 e 1 Pedro 1:3-5. Perguntem: que herança Deus guarda para nós?',
 estudo:{
  leitura:'Números 27:1-11; 36; Josué 17:3-6; Efésios 1:11-14; 1 Pedro 1:3-5',
  interpretar:[
   {q:'Por que os chefes de Gileade levantaram a questão?',
    ops:['Para que a terra da tribo não passasse a outra tribo','Para que as mulheres ficassem sem direito a herdar terra','Para que a sua tribo recebesse uma parte maior de Canaã'],
    com:'Será tirada a herança delas da herança de nossos pais (Nm 36:3). Era um cuidado legítimo com a promessa feita a cada tribo.', refs:'Nm 36:1-4'},
   {q:'Como a resposta de Deus equilibrou os interesses?',
    com:'As filhas mantiveram a herança e a liberdade de escolher o marido, e a tribo manteve a sua terra (Nm 36:6-9). Deus cuidou dos dois lados.', refs:'Nm 36:5-9'},
   {q:'Como termina o livro de Números?',
    ops:['Com Israel nas campinas de Moabe, defronte de Jericó','Com Israel já dentro de Canaã, cercando a cidade de Ai','Com Israel de volta ao Sinai, renovando a aliança'],
    com:'Nas campinas de Moabe, junto ao Jordão, na altura de Jericó (Nm 36:13). A nova geração estava pronta, a um rio da promessa.', refs:'Nm 36:13; Dt 1:1-5'}
  ],
  comparar:{t:'a herança', passagens:[
    {ref:'Nm 36:7', t:'Os filhos de Israel se chegarão cada um à herança da tribo de seus pais.'},
    {ref:'Ef 1:11', t:'Em quem também fomos feitos herança.'},
    {ref:'1Pe 1:4', t:'Para uma herança incorruptível... guardada nos céus para vós.'}],
   q:'O que essas passagens mostram?',
   com:'Deus guardou a herança de cada tribo em Canaã; em Cristo, guarda uma herança que não se perde.'},
  cristo:'Números termina com cada tribo garantindo a sua herança e o povo à margem do Jordão. Em Cristo, recebemos uma herança melhor, incorruptível, guardada nos céus (1Pe 1:4), e somos nós mesmos a herança de Deus (Ef 1:11). Fiel é o que prometeu (Hb 10:23).',
  aplicar:['Agradeça por uma "herança" que Deus guardou para você.','Leve as dúvidas difíceis a Deus e à sua Palavra, como os chefes de Gileade.']
 }});

})();
