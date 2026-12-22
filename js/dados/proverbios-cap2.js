/* Provérbios por blocos, lote 2: Pv 16 – 31. */
window.CAPS = window.CAPS || [];
(function(){
const SALOMAO = {era:'salomao', eraName:'Salomão: sabedoria e templo'}, JUDA = {era:'juda', eraName:'Judá sozinho: de Ezequias à queda de Jerusalém'};
const PAI = {id:'pai', nm:'O pai', k:'old', r:'laB'}, FILHO = {id:'filho', nm:'O filho', r:'laC'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:110},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:170},{id:'povo',nm:'Israelita',r:'laA',x:230},{id:'povo',nm:'Israelita',k:'old',r:'laD',x:290}];

/* ===================== Pv 16–18 ===================== */
CAPS.push({...SALOMAO, id:'pv-09', title:'Provérbios 16–18: o coração do homem planeja o seu caminho', ref:'Pv 16–18',
 scenes:[
  {place:'O Senhor dirige os passos', ref:'Pv 16:1-9', bg:'estrada', cue:'alianca', flags:{gente:[{id:'viajante',nm:'Viajante',r:'laC',x:200}]},
   hot:[{n:'planos',x:300,y:240,label:'Planos e passos'}], beats:[
    {nar:'Confia ao Senhor as tuas obras, e teus pensamentos serão estabelecidos. O coração do homem considera o seu caminho, mas o Senhor lhe dirige os passos.', ref:'Pv 16:3,9'},
    {game:'lacuna', w:'passos', ops:['tesouros','inimigos']},
    {game:'texto', q:'Quem dirige os passos do homem, segundo Pv 16:9?', ops:['O Senhor','A sorte','O rei'], ref:'Pv 16:9', tip:'O homem planeja; Deus guia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A soberba precede a ruína', ref:'Pv 16:18-33', bg:'portas', cue:'luto', flags:{gente:[{id:'orgulhoso',nm:'Orgulhoso',r:'laB',x:170},{id:'manso',nm:'Manso',r:'laC',x:240}]},
   hot:[{n:'soberba',x:300,y:240,label:'Melhor que conquistar cidades'}], beats:[
    {nar:'A soberba precede a ruína, e a altivez do espírito precede a queda. Melhor é o longânimo do que o valente, e o que governa o seu espírito, do que o que toma uma cidade.', ref:'Pv 16:18,32'},
    {game:'lacuna', w:'soberba', ops:['alegria','pobreza']},
    {game:'texto', q:'Quem é melhor que o conquistador de cidades?', ops:['Quem domina o próprio espírito','Quem tem mais soldados','Quem grita mais'], ref:'Pv 16:32', tip:'A maior vitória é sobre si mesmo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Torre forte é o nome do Senhor', ref:'Pv 17–18', bg:'portas', cue:'alianca', flags:{aberto:true, gente:[{id:'amigo',nm:'Amigo',r:'laA',x:160},{...FILHO, x:230}]},
   hot:[{n:'torre',x:300,y:240,label:'Amigo mais chegado'}], beats:[
    {nar:'Em todo tempo ama o amigo, e na angústia nasce o irmão. Torre forte é o nome do Senhor; para ela correrá o justo e estará em alto refúgio.', ref:'Pv 17:17; 18:10'},
    {game:'lacuna', w:'Torre', ops:['Ponte','Casa']},
    {nar:'A morte e a vida estão no poder da língua. O homem que tem muitos amigos pode congratular-se, mas há amigo mais chegado do que um irmão.', ref:'Pv 18:21,24'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Confia ao Senhor as tuas obras','O Senhor lhe dirige os passos','A soberba precede a ruína','O que governa o seu espírito','Em todo tempo ama o amigo','Torre forte é o nome do Senhor'], ref:'Pv 16–18', done:'Nós planejamos e Deus dirige; o orgulho derruba, a humildade guarda; e o nome do Senhor é a torre forte do justo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O coração do homem considera o seu caminho, mas o Senhor lhe dirige os passos', ref:'Pv 16:9'}
  ]}
 ],
 notes:{
  planos:{tipo:'teo', t:'Planos e passos', p:['Provérbios 16 começa mostrando que o homem faz planos, mas a última palavra é de Deus (Pv 16:1,9). Isso não é desculpa para não planejar, e sim convite para entregar os planos a ele (Pv 16:3).','"Confia ao Senhor as tuas obras" é literalmente "rola sobre o Senhor": como quem tira um peso das costas e o põe sobre outro (Sl 37:5).'], src:'Pv 16:1-9; 19:21; Sl 37:5; Tg 4:13-15.'},
  soberba:{tipo:'teo', t:'Melhor que conquistar cidades', p:['O orgulho vem antes da queda (Pv 16:18). A Bíblia está cheia de exemplos: Faraó, Saul, Uzias, Nabucodonosor, Hamã.','A verdadeira força é o domínio próprio: quem governa o próprio espírito vale mais que quem conquista uma cidade (Pv 16:32). É fruto do Espírito (Gl 5:23).'], src:'Pv 16:18-19,32; 2Cr 26:16; Dn 4:30-37; Gl 5:22-23; 1Pe 5:5-6.'},
  torre:{tipo:'teo', t:'Amigo mais chegado', p:['O amigo verdadeiro ama em todo tempo, e o irmão nasce para a hora da angústia (Pv 17:17). Há amigo mais chegado que um irmão (Pv 18:24).','O nome do Senhor é torre forte: o justo corre para ela e fica seguro (Pv 18:10). As palavras têm poder de vida e de morte (Pv 18:21).'], src:'1Sm 18:1-3; Pv 17:17; 18:10,21,24; Jo 15:13-15.'}
 },
 endTitle:'Torre forte', endText:'Entregue ao Senhor o que você faz, e os seus planos darão certo. O coração do homem planeja o caminho, mas é o Senhor quem dirige os passos. O orgulho vem antes da destruição, e o espírito arrogante, antes da queda. É melhor ser paciente do que valente, e quem domina a si mesmo é melhor do que quem conquista uma cidade. O amigo ama em todo tempo, e o irmão nasce para a hora da dificuldade; há amigo mais chegado que um irmão. A língua tem poder sobre a vida e a morte. O nome do Senhor é uma torre forte: o justo corre para ela e fica seguro.',
 events:[['Confia ao Senhor as tuas obras','Pv 16:3'],['O Senhor dirige os passos','Pv 16:9'],['A soberba precede a ruína','Pv 16:18'],['O que governa o seu espírito','Pv 16:32'],['Em todo tempo ama o amigo','Pv 17:17'],['Torre forte é o nome do Senhor','Pv 18:10']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Deus resiste aos soberbos, mas dá graça aos humildes.','1Pe 5:5'],['Vós sereis meus amigos, se fizerdes o que eu vos mando.','Jo 15:14'],['Todo aquele que invocar o nome do Senhor será salvo.','Rm 10:13']]},
 promessa:{t:'O nome do Senhor é refúgio seguro para o justo', ref:'Pv 18:10'},
 versiculo:{v:'O coração do homem considera o seu caminho, mas o Senhor lhe dirige os passos', ref:'Pv 16:9'},
 conversa:['Quem dirige os passos do homem? (Pv 16:9)','O que vem antes da queda? (Pv 16:18)','O que é o nome do Senhor? (Pv 18:10)'],
 read:'Leiam Provérbios 16:1-9 e Tiago 4:13-15. Perguntem: eu entrego os meus planos a Deus?',
 estudo:{
  leitura:'Provérbios 16–18; Salmo 37:5; João 15:12-15; Gálatas 5:22-23; Tiago 4:13-16; 1 Pedro 5:5-7',
  interpretar:[
   {q:'Qual é a relação entre os nossos planos e Deus em Pv 16?',
    ops:['Nós planejamos, mas Deus dirige os passos','Nós não devemos planejar, porque Deus não gosta','Nós decidimos tudo, e Deus só observa de longe'],
    com:'O coração do homem considera o seu caminho, mas o Senhor lhe dirige os passos (Pv 16:9).', refs:'Pv 16:1-3,9'},
   {q:'Por que governar o próprio espírito é tão valioso?',
    com:'Porque o domínio próprio vence o orgulho e a ira, e é mais difícil que conquistar uma cidade (Pv 16:32).', refs:'Pv 16:18,32; Gl 5:23'},
   {q:'O que significa "torre forte é o nome do Senhor"?',
    ops:['Que o justo encontra segurança correndo para Deus','Que o nome de Deus deve ser gravado nas torres da cidade','Que só dentro do templo o justo estava seguro'],
    com:'Torre forte é o nome do Senhor; para ela correrá o justo (Pv 18:10).', refs:'Pv 18:10-11'}
  ],
  comparar:{t:'o amigo verdadeiro', passagens:[
    {ref:'Pv 17:17', t:'Em todo tempo ama o amigo.'},
    {ref:'Pv 18:24', t:'Há amigo mais chegado do que um irmão.'},
    {ref:'Jo 15:13', t:'Ninguém tem maior amor do que este: de dar alguém a sua vida pelos seus amigos.'}],
   q:'O que essas passagens mostram?',
   com:'Jesus é o amigo mais chegado que um irmão, que deu a vida pelos amigos.'},
  cristo:'Provérbios fala de um amigo mais chegado do que um irmão. Jesus disse: ninguém tem maior amor do que dar a vida pelos amigos, e vós sois meus amigos (Jo 15:13-14). Ele é o humilde que foi exaltado (Fp 2:8-9), o contrário do orgulho que cai. E o seu nome é a torre forte: todo aquele que invocar o nome do Senhor será salvo (Rm 10:13).',
  aplicar:['Escreva um plano seu e ore entregando-o a Deus (Pv 16:3).','Seja um amigo "em todo tempo" para alguém que está em dificuldade.']
 }});

/* ===================== Pv 19–21 ===================== */
CAPS.push({...SALOMAO, id:'pv-10', title:'Provérbios 19–21: o conselho do Senhor permanecerá', ref:'Pv 19–21',
 scenes:[
  {place:'Ao Senhor empresta', ref:'Pv 19', bg:'campo', cue:'alianca', flags:{gente:[{id:'generoso',nm:'O generoso',r:'laC',x:170},{id:'pobre',nm:'Pobre',k:'old',r:'laD',x:240}]},
   hot:[{n:'empresta',x:300,y:240,label:'Um empréstimo a Deus'}], beats:[
    {nar:'Ao Senhor empresta o que se compadece do pobre, e ele lhe pagará o seu benefício. Muitos propósitos há no coração do homem, mas o conselho do Senhor permanecerá.', ref:'Pv 19:17,21'},
    {game:'lacuna', w:'empresta', ops:['deve','rouba']},
    {game:'texto', q:'A quem empresta quem ajuda o pobre?', ops:['Ao Senhor','Ao rei','Ao banco'], ref:'Pv 19:17', tip:'E ele paga.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O vinho é escarnecedor', ref:'Pv 20', bg:'tendas', cue:'luto', flags:{gente:[{id:'bebado',nm:'Bêbado',r:'laD',x:200}]},
   hot:[{n:'vinho2',x:300,y:240,label:'Pesos e medidas'}], beats:[
    {nar:'O vinho é escarnecedor, e a bebida forte, alvoroçadora; e todo aquele que neles errar nunca será sábio.', ref:'Pv 20:1'},
    {game:'lacuna', w:'vinho', ops:['pão','leite']},
    {nar:'Dois pesos e duas medidas são abomináveis ao Senhor. Até a criança se dará a conhecer pelas suas ações, se a sua obra for pura e reta.', ref:'Pv 20:10-11'},
    {game:'texto', q:'O que Deus odeia em Pv 20:10?', ops:['Dois pesos e duas medidas, a desonestidade','O trabalho','A música'], ref:'Pv 20:10', tip:'Balanças falsas no comércio.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O coração do rei na mão do Senhor', ref:'Pv 21', bg:'palacio', cue:'alianca', flags:{gente:[{id:'rei',nm:'Rei',r:'laB',x:200}]},
   hot:[{n:'ribeiros',x:300,y:240,label:'Como ribeiros de águas'}], beats:[
    {nar:'Como ribeiros de águas, assim é o coração do rei na mão do Senhor; a tudo quanto quer o inclina. Fazer justiça e juízo é mais aceitável ao Senhor do que sacrifício.', ref:'Pv 21:1,3'},
    {game:'lacuna', w:'ribeiros', ops:['montes','muros']},
    {nar:'O cavalo prepara-se para o dia da batalha, mas do Senhor vem a vitória.', ref:'Pv 21:31'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Ao Senhor empresta quem ajuda o pobre','O conselho do Senhor permanecerá','O vinho é escarnecedor','Dois pesos e duas medidas','O coração do rei na mão do Senhor','Do Senhor vem a vitória'], ref:'Pv 19–21', done:'Os planos humanos passam, mas o conselho do Senhor fica. Até o coração do rei e a vitória da batalha estão nas mãos dele.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Muitos propósitos há no coração do homem, mas o conselho do Senhor permanecerá', ref:'Pv 19:21'}
  ]}
 ],
 notes:{
  empresta:{tipo:'teo', t:'Um empréstimo a Deus', p:['Ajudar o pobre é como emprestar ao próprio Senhor, e ele mesmo paga (Pv 19:17). Jesus disse: o que fizestes a um destes pequeninos, a mim o fizestes (Mt 25:40).','O capítulo lembra também que os planos humanos são muitos, mas o propósito de Deus é que permanece (Pv 19:21).'], src:'Pv 19:17,21; 14:31; Mt 25:34-40; Lc 14:12-14.'},
  vinho2:{tipo:'teo', t:'Pesos e medidas', p:['O vinho e a bebida forte zombam de quem se deixa dominar por eles (Pv 20:1). Paulo diz: não vos embriagueis com vinho, mas enchei-vos do Espírito (Ef 5:18).','Pesos e medidas falsos eram usados para enganar no comércio; Deus os odeia (Pv 20:10,23; Dt 25:13-16). A honestidade começa nas pequenas coisas, e até uma criança mostra pelo que faz quem ela é (Pv 20:11).'], src:'Dt 25:13-16; Pv 20:1,10-11,23; 23:29-35; Ef 5:18.'},
  ribeiros:{tipo:'teo', t:'Como ribeiros de águas', p:['O agricultor guiava a água em canais para onde queria. Assim Deus guia o coração do rei (Pv 21:1). Vimos isso com Ciro, Artaxerxes e Assuero.','Deus prefere justiça a sacrifícios (Pv 21:3; 1Sm 15:22). E, mesmo preparando o cavalo para a guerra, a vitória vem do Senhor (Pv 21:31).'], src:'1Sm 15:22; Ed 1:1; Ne 2:8; Pv 21:1-3,30-31; Mq 6:6-8.'}
 },
 endTitle:'O conselho do Senhor permanece', endText:'Quem ajuda o pobre empresta ao Senhor, e ele mesmo pagará. O coração do homem tem muitos planos, mas o propósito do Senhor é que permanece. O vinho zomba e a bebida forte provoca brigas; quem se deixa levar por eles não é sábio. O Senhor odeia pesos e medidas falsos, e até uma criança mostra pelas atitudes se é honesta. O coração do rei é como um canal de água nas mãos do Senhor, que o leva para onde quer. Praticar a justiça agrada mais a Deus do que sacrifícios. O cavalo é preparado para a batalha, mas a vitória vem do Senhor.',
 events:[['Ao Senhor empresta','Pv 19:17'],['O conselho do Senhor permanecerá','Pv 19:21'],['O vinho é escarnecedor','Pv 20:1'],['Dois pesos e duas medidas','Pv 20:10'],['O coração do rei','Pv 21:1'],['Do Senhor vem a vitória','Pv 21:31']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Quando o fizestes a um destes meus pequeninos irmãos, a mim o fizestes.','Mt 25:40'],['Não vos embriagueis com vinho... mas enchei-vos do Espírito.','Ef 5:18'],['Graças a Deus, que nos dá a vitória por nosso Senhor Jesus Cristo.','1Co 15:57']]},
 promessa:{t:'O conselho do Senhor permanece', ref:'Pv 19:21'},
 versiculo:{v:'Muitos propósitos há no coração do homem, mas o conselho do Senhor permanecerá', ref:'Pv 19:21'},
 conversa:['A quem empresta quem ajuda o pobre? (Pv 19:17)','O que o Senhor odeia em Pv 20:10?','Como é o coração do rei nas mãos do Senhor? (Pv 21:1)'],
 read:'Leiam Provérbios 19:17,21 e Mateus 25:34-40. Perguntem: a quem eu posso "emprestar ao Senhor" esta semana?',
 estudo:{
  leitura:'Deuteronômio 25:13-16; Provérbios 19–21; Miqueias 6:6-8; Mateus 25:31-46; Efésios 5:15-18; 1 Coríntios 15:57',
  interpretar:[
   {q:'Por que ajudar o pobre é "emprestar ao Senhor"?',
    ops:['Porque Deus considera feito a ele e retribui','Porque o pobre fica obrigado a devolver tudo com juros','Porque o dinheiro dos pobres era guardado no templo'],
    com:'Ao Senhor empresta o que se compadece do pobre, e ele lhe pagará (Pv 19:17).', refs:'Pv 19:17; Mt 25:40'},
   {q:'O que significam "dois pesos e duas medidas"?',
    com:'Desonestidade, usar uma medida para comprar e outra para vender; Deus abomina isso (Pv 20:10; Dt 25:13-16).', refs:'Pv 20:10,23'},
   {q:'O que Pv 21:1 ensina sobre o poder de Deus?',
    ops:['Que até o coração dos reis está nas mãos dele','Que o rei pode mudar a vontade de Deus','Que Deus só fala com reis e sacerdotes'],
    com:'Como ribeiros de águas, assim é o coração do rei na mão do Senhor (Pv 21:1).', refs:'Pv 21:1,30-31'}
  ],
  comparar:{t:'o propósito de Deus', passagens:[
    {ref:'Pv 19:21', t:'O conselho do Senhor permanecerá.'},
    {ref:'Is 46:10', t:'O meu conselho será firme, e farei toda a minha vontade.'},
    {ref:'Ef 1:11', t:'Segundo o propósito daquele que faz todas as coisas, segundo o conselho da sua vontade.'}],
   q:'O que essas passagens mostram?',
   com:'Em toda a Bíblia, o plano de Deus é firme e se cumpre.'},
  cristo:'Os homens fazem muitos planos, mas o conselho do Senhor permanece. O maior propósito de Deus se cumpriu em Jesus: Pilatos e Herodes fizeram o que a mão e o conselho de Deus tinham determinado (At 4:27-28). Jesus se fez pobre e serviu aos pobres; quem os ajuda faz a ele (Mt 25:40). E é por ele que temos a vitória (1Co 15:57).',
  aplicar:['Ajude concretamente alguém pobre esta semana.','Entregue a Deus um plano que você tem, aceitando o conselho dele.']
 }});

/* ===================== Pv 22–24 ===================== */
CAPS.push({...SALOMAO, id:'pv-11', title:'Provérbios 22–24: as palavras dos sábios', ref:'Pv 22–24',
 scenes:[
  {place:'Instrui o menino', ref:'Pv 22:1-16', bg:'tendas', cue:'alianca', flags:{gente:[{...PAI, x:150},{id:'menino',nm:'Menino',r:'laC',s:.7,b:false,x:220}]},
   hot:[{n:'menino',x:300,y:240,label:'O bom nome'}], beats:[
    {nar:'Mais digno de ser escolhido é o bom nome do que as muitas riquezas. Instrui o menino no caminho em que deve andar, e, até quando envelhecer, não se desviará dele.', ref:'Pv 22:1,6'},
    {game:'lacuna', w:'menino', ops:['soldado','rei']},
    {game:'texto', q:'O que vale mais que muitas riquezas, segundo Pv 22:1?', ops:['O bom nome','A força','A beleza'], ref:'Pv 22:1', tip:'A reputação de quem vive bem.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Dá-me o teu coração', ref:'Pv 22:17 – 23:35', bg:'portas', cue:'alianca', flags:{gente:[{...PAI, x:150},{...FILHO, x:220}]},
   hot:[{n:'sabios',x:300,y:240,label:'Trinta conselhos'}], beats:[
    {who:'O pai', t:'Inclina o teu ouvido e ouve as palavras dos sábios, e aplica o teu coração ao meu conhecimento.', ref:'Pv 22:17'},
    {who:'O pai', t:'Dá-me, filho meu, o teu coração, e os teus olhos observem os meus caminhos.', ref:'Pv 23:26'},
    {game:'lacuna', w:'coração', ops:['dinheiro','cavalo']},
    {game:'texto', q:'O que o pai pede ao filho em Pv 23:26?', ops:['O seu coração','O seu dinheiro','A sua casa'], ref:'Pv 23:26', tip:'Não só obediência por fora.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Sete vezes cairá e se levantará', ref:'Pv 24', bg:'campo', cue:'campo', flags:{gente:[{id:'preguicoso',nm:'O preguiçoso',r:'laD',x:200}]},
   hot:[{n:'campo2',x:300,y:240,label:'O campo cheio de espinhos'}], beats:[
    {nar:'Porque sete vezes cairá o justo e se levantará; mas os ímpios tropeçarão no mal.', ref:'Pv 24:16'},
    {game:'lacuna', w:'levantará', ops:['esconderá','perderá']},
    {nar:'Passei pelo campo do preguiçoso: eis que tudo estava cheio de cardos, e o seu muro de pedra estava derribado. Um pouco de sono, um pouco tosquenejando, e virá a tua pobreza.', ref:'Pv 24:30-31,33-34'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['O bom nome vale mais que riquezas','Instrui o menino no caminho','Ouve as palavras dos sábios','Dá-me, filho meu, o teu coração','Sete vezes cairá o justo e se levantará','O campo do preguiçoso cheio de cardos'], ref:'Pv 22–24', done:'Educar desde cedo, entregar o coração, levantar depois de cair e cuidar do próprio campo: sabedoria para toda a vida.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Instrui o menino no caminho em que deve andar, e, até quando envelhecer, não se desviará dele', ref:'Pv 22:6'}
  ]}
 ],
 notes:{
  menino:{tipo:'teo', t:'O bom nome', p:['O bom nome, a reputação de quem vive com integridade, vale mais que muitas riquezas (Pv 22:1). Rico e pobre têm o mesmo Criador (Pv 22:2).','"Instrui o menino no caminho em que deve andar" (Pv 22:6) é um princípio, não uma garantia mecânica. A educação no caminho de Deus marca a vida inteira, como em Timóteo, ensinado desde a infância (2Tm 3:15).'], src:'Dt 6:6-7; Pv 22:1-16; Ef 6:4; 2Tm 1:5; 3:14-15.'},
  sabios:{tipo:'hist', t:'Trinta conselhos', p:['A partir de Provérbios 22:17 começa uma nova seção, "as palavras dos sábios", com cerca de trinta conselhos (Pv 22:20). Alguns lembram um texto egípcio antigo de sabedoria; Israel conhecia a sabedoria dos povos vizinhos, mas a pôs sob o temor do Senhor (Pv 22:19).','O pai pede o coração do filho (Pv 23:26) e avisa contra a inveja dos pecadores e o abuso do vinho (Pv 23:17,29-35).'], src:'1Rs 4:30; Pv 22:17 – 23:35.'},
  campo2:{tipo:'teo', t:'O campo cheio de espinhos', p:['O justo cai sete vezes, ou seja, muitas, e se levanta (Pv 24:16). A diferença não é nunca cair, mas levantar-se com Deus. Miqueias diz: ainda que eu tenha caído, levantar-me-ei (Mq 7:8).','O campo do preguiçoso, cheio de espinhos e de muro caído, é uma lição observada de perto: a ruína vem aos poucos, por descuido (Pv 24:30-34).'], src:'Pv 24:16-34; 6:9-11; Mq 7:8; 2Co 4:8-9.'}
 },
 endTitle:'As palavras dos sábios', endText:'É melhor ter um bom nome do que muitas riquezas. Ensine a criança no caminho em que deve andar, e mesmo quando for velha não se desviará dele. Depois vêm as palavras dos sábios: incline o ouvido e ouça. O pai pede: meu filho, dê-me o seu coração, e que os seus olhos sigam os meus caminhos; não tenha inveja dos pecadores, e cuidado com o vinho. O justo pode cair sete vezes, mas se levanta. E o pai conta: passei pelo campo do preguiçoso e estava tudo cheio de espinhos, com o muro caído; um pouco de sono, um pouco de descanso, e a pobreza chega.',
 events:[['O bom nome','Pv 22:1'],['Instrui o menino','Pv 22:6'],['As palavras dos sábios','Pv 22:17'],['Dá-me o teu coração','Pv 23:26'],['Sete vezes cairá e se levantará','Pv 24:16'],['O campo do preguiçoso','Pv 24:30']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Desde a tua meninice sabes as sagradas letras.','2Tm 3:15'],['Vós, pais, não provoqueis a ira a vossos filhos, mas criai-os na doutrina e admoestação do Senhor.','Ef 6:4'],['Somos abatidos, mas não destruídos.','2Co 4:9']]},
 promessa:{t:'O justo cai, mas se levanta', ref:'Pv 24:16'},
 versiculo:{v:'Instrui o menino no caminho em que deve andar, e, até quando envelhecer, não se desviará dele', ref:'Pv 22:6'},
 conversa:['O que vale mais que riquezas? (Pv 22:1)','O que o pai pede ao filho? (Pv 23:26)','Quantas vezes o justo cai e se levanta? (Pv 24:16)'],
 read:'Leiam Provérbios 22:6 e 2 Timóteo 3:14-15. Perguntem: o que estamos ensinando às crianças da nossa casa?',
 estudo:{
  leitura:'Deuteronômio 6:6-9; Provérbios 22–24; Miqueias 7:7-8; 2 Coríntios 4:7-10; Efésios 6:1-4; 2 Timóteo 3:14-17',
  interpretar:[
   {q:'O que Pv 22:6 ensina aos pais?',
    ops:['A ensinar o caminho de Deus desde cedo','A deixar o filho escolher sozinho','A mandar os filhos cedo para longe de casa'],
    com:'Instrui o menino no caminho em que deve andar (Pv 22:6).', refs:'Pv 22:6; Dt 6:6-7'},
   {q:'Por que o pai pede o coração do filho?',
    com:'Porque a sabedoria não é só obediência por fora; nasce de um coração entregue (Pv 23:26; 4:23).', refs:'Pv 23:15-26'},
   {q:'O que diferencia o justo em Pv 24:16?',
    ops:['Ele se levanta depois de cair','Ele nunca cai em pecado','Ele não sofre como os outros'],
    com:'Sete vezes cairá o justo e se levantará (Pv 24:16).', refs:'Pv 24:16; Mq 7:8'}
  ],
  comparar:{t:'ensinar os filhos', passagens:[
    {ref:'Dt 6:7', t:'E as intimarás a teus filhos.'},
    {ref:'Pv 22:6', t:'Instrui o menino no caminho em que deve andar.'},
    {ref:'Ef 6:4', t:'Criai-os na doutrina e admoestação do Senhor.'}],
   q:'O que essas passagens mostram?',
   com:'A Bíblia inteira coloca nas mãos dos pais o ensino da fé.'},
  cristo:'O pai de Provérbios pede: dá-me o teu coração. Deus pede o mesmo, e em Jesus dá um coração novo. Jesus cresceu em sabedoria desde menino (Lc 2:52) e acolheu as crianças (Mc 10:14). E quando caímos, ele é quem nos levanta: a minha graça te basta (2Co 12:9).',
  aplicar:['Separe um tempo esta semana para ensinar algo da Bíblia a uma criança.','Se você caiu em algo, levante-se hoje com a ajuda de Deus.']
 }});

/* ===================== Pv 25–27 ===================== */
CAPS.push({...JUDA, id:'pv-12', title:'Provérbios 25–27: os provérbios copiados pelos homens de Ezequias', ref:'Pv 25–27',
 scenes:[
  {place:'Os homens de Ezequias', ref:'Pv 25:1-15', bg:'palacio', cue:'alianca', flags:{gente:[{id:'ezequias',nm:'Ezequias',r:'laB',x:150},{id:'escriba',nm:'Escriba',r:'laA',x:220}]},
   hot:[{n:'copistas',x:300,y:240,label:'Copiado dois séculos depois'}], beats:[
    {nar:'Também estes são provérbios de Salomão, os quais transcreveram os homens de Ezequias, rei de Judá.', ref:'Pv 25:1'},
    {game:'lacuna', w:'Ezequias', ops:['Josias','Acabe']},
    {nar:'Como maçãs de ouro em salvas de prata, assim é a palavra dita a seu tempo.', ref:'Pv 25:11'},
    {game:'texto', q:'Quem copiou estes provérbios?', ops:['Os homens do rei Ezequias','Os sacerdotes de Babilônia','Os filhos de Corá'], ref:'Pv 25:1', tip:'Uma reforma também na sabedoria.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Brasas sobre a cabeça', ref:'Pv 25:16 – 26:28', bg:'campo', cue:'alianca', flags:{gente:[{id:'inimigo',nm:'Inimigo com fome',r:'laD',x:170},{id:'justo',nm:'Justo',r:'laC',x:240}]},
   hot:[{n:'inimigo',x:300,y:240,label:'Vencer o mal com o bem'}], beats:[
    {nar:'Se o que te aborrece tiver fome, dá-lhe pão para comer; e, se tiver sede, dá-lhe água para beber, porque, assim, brasas lhe amontoarás sobre a cabeça, e o Senhor to retribuirá.', ref:'Pv 25:21-22'},
    {game:'lacuna', w:'pão', ops:['pedra','espada']},
    {nar:'Como o cão que torna ao seu vômito, assim é o tolo que reitera a sua estultícia.', ref:'Pv 26:11'},
    {game:'texto', q:'O que fazer com o inimigo com fome?', ops:['Dar-lhe pão e água','Deixá-lo com fome','Rir dele'], ref:'Pv 25:21', tip:'Paulo cita este verso.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ferro afia o ferro', ref:'Pv 27', bg:'tendas', cue:'alianca', flags:{gente:[{id:'amigo',nm:'Amigo',r:'laA',x:160},{id:'amigo2',nm:'Amigo',r:'laC',x:230}]},
   hot:[{n:'ferro',x:300,y:240,label:'Amigos que fazem crescer'}], beats:[
    {nar:'Não presumas do dia de amanhã, porque não sabes o que produzirá o dia. Fiéis são as feridas feitas pelo que ama.', ref:'Pv 27:1,6'},
    {nar:'Como o ferro com o ferro se aguça, assim o homem afia o rosto do seu amigo.', ref:'Pv 27:17'},
    {game:'lacuna', w:'ferro', ops:['ouro','barro']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Os homens de Ezequias transcreveram','A palavra dita a seu tempo','Se o inimigo tiver fome, dá-lhe pão','O tolo torna à sua tolice','Não presumas do dia de amanhã','O ferro afia o ferro'], ref:'Pv 25–27', done:'Ezequias guardou a sabedoria de Salomão para outra geração: falar na hora certa, amar o inimigo, ser humilde quanto ao amanhã e crescer com os amigos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Como maçãs de ouro em salvas de prata, assim é a palavra dita a seu tempo', ref:'Pv 25:11'}
  ]}
 ],
 notes:{
  copistas:{tipo:'hist', t:'Copiado dois séculos depois', p:['Mais de duzentos anos depois de Salomão, o rei Ezequias promoveu uma reforma espiritual (2Cr 29–31), e os seus homens copiaram e organizaram mais provérbios de Salomão (Pv 25:1). Por isso este estudo está na era de Judá.','A Bíblia mostra o cuidado de Deus em guardar a sua palavra através de escribas fiéis ao longo das gerações.'], src:'2Rs 18:1-7; 2Cr 29–31; Pv 25:1.'},
  inimigo:{tipo:'teo', t:'Vencer o mal com o bem', p:['Dar comida e água ao inimigo amontoa brasas na cabeça dele (Pv 25:21-22): a bondade inesperada pode causar vergonha que leva ao arrependimento. Paulo cita o verso e conclui: vence o mal com o bem (Rm 12:20-21).','O capítulo 26 descreve o tolo, o preguiçoso e o fofoqueiro com imagens fortes: o tolo volta à sua tolice como o cão ao vômito (Pv 26:11; 2Pe 2:22).'], src:'Pv 25:21-22; 26; Mt 5:44; Rm 12:17-21.'},
  ferro:{tipo:'teo', t:'Amigos que fazem crescer', p:['Não se gabe do amanhã, porque ninguém sabe o que o dia trará (Pv 27:1; Tg 4:13-15). O amigo que fere com a verdade é mais fiel que o inimigo que beija (Pv 27:6).','Como ferro afia ferro, um amigo afia o outro (Pv 27:17): bons amigos nos ajudam a crescer, às vezes com atrito.'], src:'Pv 27; Tg 4:13-15; Hb 3:13; 10:24-25.'}
 },
 endTitle:'A palavra a seu tempo', endText:'Mais de duzentos anos depois de Salomão, os homens do rei Ezequias copiaram estes provérbios. A palavra dita na hora certa é como maçãs de ouro numa bandeja de prata. Se o seu inimigo tiver fome, dê-lhe pão; se tiver sede, dê-lhe água; assim você o envergonha com o bem, e o Senhor o recompensará. Como o cão que volta ao próprio vômito, o tolo repete a sua tolice. Não se gabe do dia de amanhã, porque você não sabe o que ele trará. As feridas feitas por um amigo são fiéis. E, como o ferro afia o ferro, um amigo afia o outro.',
 events:[['Os homens de Ezequias','Pv 25:1'],['Maçãs de ouro','Pv 25:11'],['Pão para o inimigo','Pv 25:21'],['O tolo e a sua tolice','Pv 26:11'],['Não presumas do amanhã','Pv 27:1'],['Ferro afia ferro','Pv 27:17']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Se o teu inimigo tiver fome, dá-lhe de comer... Não te deixes vencer do mal, mas vence o mal com o bem.','Rm 12:20-21'],['Amai a vossos inimigos.','Mt 5:44'],['Consideremo-nos uns aos outros, para nos estimularmos ao amor e às boas obras.','Hb 10:24']]},
 promessa:{t:'O Senhor retribui quem faz o bem ao inimigo', ref:'Pv 25:22'},
 versiculo:{v:'Como maçãs de ouro em salvas de prata, assim é a palavra dita a seu tempo', ref:'Pv 25:11'},
 conversa:['Quem copiou estes provérbios? (Pv 25:1)','O que fazer com o inimigo faminto? (Pv 25:21)','O que o ferro faz com o ferro? (Pv 27:17)'],
 read:'Leiam Provérbios 25:21-22 e Romanos 12:17-21. Perguntem: quem é o "inimigo" a quem posso fazer o bem?',
 estudo:{
  leitura:'2 Crônicas 29:1-11; Provérbios 25–27; Mateus 5:43-48; Romanos 12:17-21; Hebreus 10:24-25; Tiago 4:13-15',
  interpretar:[
   {q:'Por que estes provérbios estão ligados a Ezequias?',
    ops:['Os homens dele os copiaram e organizaram durante a sua reforma','Ezequias os escreveu sozinho enquanto estava doente em Jerusalém','Os homens dele os traduziram do egípcio a pedido de Isaías'],
    com:'Também estes são provérbios de Salomão, os quais transcreveram os homens de Ezequias (Pv 25:1).', refs:'Pv 25:1'},
   {q:'O que significa amontoar brasas sobre a cabeça do inimigo?',
    com:'Que a bondade inesperada envergonha e pode levar o inimigo a mudar; é vencer o mal com o bem (Pv 25:21-22; Rm 12:20-21).', refs:'Pv 25:21-22; Rm 12:20-21'},
   {q:'O que Pv 27:17 ensina sobre amizade?',
    ops:['Que amigos verdadeiros ajudam um ao outro a crescer','Que amigos verdadeiros nunca discordam um do outro','Que é melhor ter poucos amigos para não brigar'],
    com:'Como o ferro com o ferro se aguça, assim o homem afia o rosto do seu amigo (Pv 27:17).', refs:'Pv 27:6,17'}
  ],
  comparar:{t:'amar o inimigo', passagens:[
    {ref:'Pv 25:21', t:'Se o que te aborrece tiver fome, dá-lhe pão.'},
    {ref:'Mt 5:44', t:'Amai a vossos inimigos, bendizei os que vos maldizem.'},
    {ref:'Rm 12:21', t:'Vence o mal com o bem.'}],
   q:'O que essas passagens mostram?',
   com:'O amor ao inimigo já estava em Provérbios e foi vivido por Jesus.'},
  cristo:'Provérbios manda dar pão ao inimigo faminto. Jesus fez muito mais: sendo nós inimigos, ele morreu por nós (Rm 5:10), e na cruz orou pelos que o crucificavam (Lc 23:34). Ele é a Palavra dita no tempo certo (Gl 4:4) e o amigo que fala a verdade com amor.',
  aplicar:['Faça um gesto de bondade a alguém que não gosta de você.','Peça a um amigo de confiança que fale com sinceridade sobre algo em que você precisa crescer.']
 }});

/* ===================== Pv 28–29 ===================== */
CAPS.push({...JUDA, id:'pv-13', title:'Provérbios 28–29: o justo é ousado como o leão', ref:'Pv 28–29',
 scenes:[
  {place:'Como o filho do leão', ref:'Pv 28:1-12', bg:'deserto', cue:'alianca', flags:{gente:[{id:'justo',nm:'Justo',r:'laC',x:200}]},
   hot:[{n:'leao',x:300,y:240,label:'Fugir sem perseguidor'}], beats:[
    {nar:'Fogem os ímpios, sem que ninguém os persiga; mas qualquer justo está confiado como o filho do leão.', ref:'Pv 28:1'},
    {game:'lacuna', w:'leão', ops:['rato','pássaro']},
    {nar:'Melhor é o pobre que anda na sua sinceridade do que o perverso nos seus caminhos, ainda que seja rico.', ref:'Pv 28:6'},
    {game:'texto', q:'Por que o ímpio foge sem que ninguém o persiga?', ops:['Porque a culpa o deixa com medo','Porque é rápido','Porque gosta de correr'], ref:'Pv 28:1', tip:'A consciência pesa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O que confessa e deixa', ref:'Pv 28:13-28', bg:'luto', cue:'alianca', flags:{gente:[{id:'arrependido',nm:'Arrependido',r:'laD',x:200,ex:'chora'}]},
   hot:[{n:'confessa',x:300,y:240,label:'Esconder ou confessar'}], beats:[
    {nar:'O que encobre as suas transgressões nunca prosperará; mas o que as confessa e deixa alcançará misericórdia.', ref:'Pv 28:13'},
    {game:'lacuna', w:'misericórdia', ops:['riqueza','vingança']},
    {game:'texto', q:'O que acontece com quem confessa e deixa o pecado?', ops:['Alcança misericórdia','Fica envergonhado para sempre','Perde tudo'], ref:'Pv 28:13', tip:'Confessar e abandonar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não havendo profecia', ref:'Pv 29', bg:'portas', cue:'alianca', flags:{aberto:true, gente:POVO},
   hot:[{n:'visao',x:300,y:240,label:'O laço do medo'}], beats:[
    {nar:'Não havendo profecia, o povo se corrompe; mas o que guarda a lei, esse é bem-aventurado. O receio do homem armará laços, mas o que confia no Senhor será posto em alto retiro.', ref:'Pv 29:18,25'},
    {game:'lacuna', w:'laços', ops:['pontes','muros']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Fogem os ímpios sem perseguidor','O justo é confiado como o leão','O que encobre não prosperará','O que confessa e deixa alcança misericórdia','Não havendo profecia, o povo se corrompe','O receio do homem armará laços'], ref:'Pv 28–29', done:'A coragem do justo vem de uma consciência limpa pela confissão e da confiança no Senhor, não do medo dos homens.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O que encobre as suas transgressões nunca prosperará; mas o que as confessa e deixa alcançará misericórdia', ref:'Pv 28:13'}
  ]}
 ],
 notes:{
  leao:{tipo:'teo', t:'Fugir sem perseguidor', p:['O ímpio vive com medo mesmo quando ninguém o persegue, porque a culpa pesa (Pv 28:1; Lv 26:36). O justo, com a consciência limpa diante de Deus, tem a coragem tranquila de um leão novo.','Estes capítulos fazem parte da coleção copiada pelos homens de Ezequias (Pv 25:1), num tempo em que Judá precisava de líderes justos (Pv 28:2,12,15-16).'], src:'Lv 26:36; Pv 28:1-12; 25:1; At 4:13,29.'},
  confessa:{tipo:'teo', t:'Esconder ou confessar', p:['Provérbios 28:13 resume o caminho do perdão: confessar e abandonar o pecado. Esconder não funciona; Davi descobriu isso (Sl 32:3-5).','O mesmo capítulo fala do avarento que se apressa a enriquecer e do generoso a quem nada falta (Pv 28:22,27).'], src:'Sl 32:3-5; Pv 28:13-28; 1Jo 1:8-9.'},
  visao:{tipo:'teo', t:'O laço do medo', p:['"Não havendo profecia" (ou visão, revelação) o povo fica sem freio; feliz quem guarda a lei (Pv 29:18). Quando a palavra de Deus some, a sociedade se corrompe, como nos dias dos juízes (Jz 21:25; 1Sm 3:1).','O medo das pessoas é uma armadilha; quem confia no Senhor fica em lugar seguro (Pv 29:25). Os apóstolos disseram: mais importa obedecer a Deus do que aos homens (At 5:29).'], src:'Jz 21:25; 1Sm 3:1; Pv 29:18,25; Mt 10:28; At 5:29.'}
 },
 endTitle:'Ousado como o leão', endText:'Estes provérbios também foram copiados pelos homens de Ezequias. Os maus fogem mesmo quando ninguém os persegue, mas o justo é corajoso como um leão novo. Quem esconde os seus pecados não prospera, mas quem os confessa e os abandona encontra misericórdia. Quem se apressa para enriquecer não fica sem castigo, mas quem dá ao pobre não passa necessidade. Onde não há revelação de Deus, o povo perde o freio, mas feliz é quem guarda a lei. O medo das pessoas é uma armadilha, mas quem confia no Senhor fica seguro.',
 events:[['Fogem os ímpios','Pv 28:1'],['Como o filho do leão','Pv 28:1'],['O que encobre não prospera','Pv 28:13'],['O que confessa alcança misericórdia','Pv 28:13'],['Não havendo profecia','Pv 29:18'],['O receio do homem','Pv 29:25']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar.','1Jo 1:9'],['Vendo a ousadia de Pedro e João... reconheciam que eles haviam estado com Jesus.','At 4:13'],['Não temais os que matam o corpo e não podem matar a alma.','Mt 10:28']]},
 promessa:{t:'Quem confessa e deixa o pecado alcança misericórdia', ref:'Pv 28:13'},
 versiculo:{v:'O que encobre as suas transgressões nunca prosperará; mas o que as confessa e deixa alcançará misericórdia', ref:'Pv 28:13'},
 conversa:['Como é o justo, segundo Pv 28:1?','O que acontece com quem confessa o pecado? (Pv 28:13)','O que o medo dos homens faz? (Pv 29:25)'],
 read:'Leiam Provérbios 28:13 e 1 João 1:8-9. Perguntem: há algo que eu preciso confessar e deixar?',
 estudo:{
  leitura:'Salmo 32; Provérbios 28–29; Mateus 10:26-33; Atos 4:13,29-31; 5:29; 1 João 1:5-10',
  interpretar:[
   {q:'Por que o justo é ousado como o leão?',
    ops:['Porque tem a consciência limpa e confia em Deus','Porque é mais forte que os seus inimigos na batalha','Porque não sente medo de nada nem de ninguém'],
    com:'Qualquer justo está confiado como o filho do leão (Pv 28:1).', refs:'Pv 28:1'},
   {q:'Quais são os dois passos de Pv 28:13?',
    com:'Confessar o pecado e deixá-lo; esconder nunca traz prosperidade (Pv 28:13; Sl 32:5).', refs:'Pv 28:13; Sl 32:3-5'},
   {q:'O que é o "laço" de Pv 29:25?',
    ops:['O medo das pessoas que prende e faz desobedecer a Deus','A corda que os caçadores usavam para pegar os pássaros da montanha','O amor às riquezas que faz a pessoa trabalhar sem descanso'],
    com:'O receio do homem armará laços, mas o que confia no Senhor será posto em alto retiro (Pv 29:25).', refs:'Pv 29:25; At 5:29'}
  ],
  comparar:{t:'confessar', passagens:[
    {ref:'Sl 32:5', t:'Confessei-te o meu pecado e a minha maldade não encobri.'},
    {ref:'Pv 28:13', t:'O que as confessa e deixa alcançará misericórdia.'},
    {ref:'1Jo 1:9', t:'Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar.'}],
   q:'O que essas passagens mostram?',
   com:'A confissão sincera sempre encontra a misericórdia de Deus, e em Cristo ela é garantida.'},
  cristo:'Provérbios diz que quem confessa e deixa o pecado alcança misericórdia. Em Jesus, essa misericórdia está garantida: ele é fiel e justo para nos perdoar, porque o seu sangue nos purifica (1Jo 1:7-9). Ele é também o Leão da tribo de Judá (Ap 5:5), e os apóstolos, que estiveram com ele, falaram com ousadia (At 4:13).',
  aplicar:['Confesse hoje a Deus um pecado específico e decida deixá-lo.','Pense numa situação em que o medo das pessoas tem impedido você de obedecer a Deus.']
 }});

/* ===================== Pv 30 ===================== */
CAPS.push({...SALOMAO, id:'pv-14', title:'Provérbios 30: as palavras de Agur', ref:'Pv 30',
 scenes:[
  {place:'Qual é o nome de seu filho?', ref:'Pv 30:1-6', bg:'ceu', cue:'sonho', flags:{gente:[{id:'agur',nm:'Agur',k:'old',r:'laA',x:200}]},
   hot:[{n:'agur',x:300,y:240,label:'Um sábio humilde'}], beats:[
    {who:'Agur', t:'Quem subiu ao céu e desceu? Quem encerrou os ventos nos seus punhos? Qual é o seu nome, e qual é o nome de seu filho, se é que o sabes?', ref:'Pv 30:4'},
    {game:'lacuna', w:'filho', ops:['pai','servo']},
    {nar:'Toda palavra de Deus é pura; escudo é para os que confiam nele. Nada acrescentes às suas palavras, para que não te repreenda.', ref:'Pv 30:5-6'},
    {game:'texto', q:'O que Agur diz sobre toda palavra de Deus?', ops:['É pura e é escudo para quem confia nele','É difícil demais','É só para sábios'], ref:'Pv 30:5', tip:'E não se deve acrescentar nada.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Nem pobreza nem riqueza', ref:'Pv 30:7-9', bg:'tendas', cue:'alianca', flags:{gente:[{id:'agur',nm:'Agur',k:'old',r:'laA',x:200}]},
   hot:[{n:'pao2',x:300,y:240,label:'O pão de cada dia'}], beats:[
    {who:'Agur', t:'Afasta de mim a vaidade e a palavra mentirosa; não me dês nem a pobreza nem a riqueza; mantém-me do pão da minha porção acostumada.', ref:'Pv 30:8'},
    {game:'lacuna', w:'pão', ops:['ouro','vinho']},
    {nar:'Para que, porventura, de farto te não negue e diga: quem é o Senhor? Ou que, empobrecendo, venha a furtar e lance mão do nome de Deus.', ref:'Pv 30:9'},
    {game:'texto', q:'Por que Agur não queria nem pobreza nem riqueza?', ops:['Para não esquecer de Deus nem roubar','Porque não gostava de dinheiro','Porque queria ser rei'], ref:'Pv 30:8-9', tip:'Os dois extremos têm perigos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Quatro coisas pequenas', ref:'Pv 30:24-28', bg:'campo', cue:'campo', flags:{},
   hot:[{n:'pequenos',x:300,y:240,label:'Sabedoria dos pequenos'}], beats:[
    {nar:'Estas quatro coisas são das mais pequenas da terra, mas são sábias: as formigas, que no verão preparam a sua comida; os coelhos, que fazem a sua casa nas rochas; os gafanhotos, que não têm rei e saem todos em bandos; e a aranha, que se pendura com as mãos e está nos palácios dos reis.', ref:'Pv 30:24-28'},
    {game:'lacuna', w:'formigas', ops:['águias','leões']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['As palavras de Agur','Quem subiu ao céu e desceu?','Qual é o nome de seu filho?','Toda palavra de Deus é pura','Nem pobreza nem riqueza','Quatro coisas pequenas e sábias'], ref:'Pv 30', done:'Agur se reconheceu pequeno, perguntou pelo Filho de Deus e pediu só o pão de cada dia. A verdadeira sabedoria é humilde.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Toda palavra de Deus é pura; escudo é para os que confiam nele', ref:'Pv 30:5'}
  ]}
 ],
 notes:{
  agur:{tipo:'teo', t:'Um sábio humilde', p:['Agur, filho de Jaque, é um sábio de quem só sabemos este capítulo. Ele começa confessando a sua ignorância: não aprendi a sabedoria (Pv 30:2-3).','Depois faz perguntas que só Deus responde: quem subiu ao céu e desceu? Quem segura o vento? Qual é o nome dele e o nome do seu filho? (Pv 30:4). Jesus disse: ninguém subiu ao céu, senão o que desceu do céu, o Filho do Homem (Jo 3:13).'], src:'Pv 30:1-6; Jo 3:13; Ef 4:9-10; Ap 22:18-19.'},
  pao2:{tipo:'teo', t:'O pão de cada dia', p:['A oração de Agur pede duas coisas: estar longe da mentira e ter o suficiente, sem pobreza nem riqueza (Pv 30:7-8).','A riqueza pode levar a esquecer Deus ("quem é o Senhor?"); a pobreza pode levar a roubar (Pv 30:9). Jesus ensinou a pedir: o pão nosso de cada dia nos dá hoje (Mt 6:11). Paulo aprendeu a se contentar (Fp 4:11-12).'], src:'Dt 8:11-14; Pv 30:7-9; Mt 6:11; Fp 4:11-13; 1Tm 6:6-10.'},
  pequenos:{tipo:'hist', t:'Sabedoria dos pequenos', p:['Agur observa a natureza e encontra lições: formigas previdentes, coelhos (hiraxes, os "coelhos das rochas") que se protegem nas pedras, gafanhotos que andam em ordem sem rei, e a lagartixa ou aranha que entra até nos palácios (Pv 30:24-28).','São pequenos, mas sábios. Deus usa coisas pequenas para ensinar, e a humildade de reconhecer a própria pequenez é o começo da sabedoria.'], src:'Pv 6:6-8; 30:18-31; 1Co 1:27-29.'}
 },
 endTitle:'Qual é o nome do seu Filho?', endText:'Agur, um sábio pouco conhecido, começa dizendo: não aprendi a sabedoria. E pergunta: quem subiu ao céu e desceu? Quem segurou o vento com as mãos? Qual é o nome dele, e qual é o nome do seu filho, se você sabe? Toda palavra de Deus é pura; ele é escudo para quem confia nele. Agur ora: afasta de mim a mentira; não me dês nem pobreza nem riqueza, dá-me o pão de cada dia; para que, satisfeito, eu não te negue, ou, pobre, eu não roube. E aprende com quatro pequenos sábios: as formigas, os coelhos das rochas, os gafanhotos e a aranha que entra nos palácios.',
 events:[['As palavras de Agur','Pv 30:1'],['Quem subiu ao céu?','Pv 30:4'],['O nome de seu filho','Pv 30:4'],['Toda palavra de Deus é pura','Pv 30:5'],['Nem pobreza nem riqueza','Pv 30:8'],['Quatro pequenos sábios','Pv 30:24']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ninguém subiu ao céu, senão o que desceu do céu, o Filho do Homem.','Jo 3:13'],['O pão nosso de cada dia nos dá hoje.','Mt 6:11'],['Aprendi a contentar-me com o que tenho.','Fp 4:11']]},
 promessa:{t:'A palavra de Deus é escudo para os que confiam nele', ref:'Pv 30:5'},
 versiculo:{v:'Toda palavra de Deus é pura; escudo é para os que confiam nele', ref:'Pv 30:5'},
 conversa:['Que pergunta Agur faz em Pv 30:4?','O que Agur pede a Deus em Pv 30:8?','Quais são os quatro pequenos sábios? (Pv 30:24-28)'],
 read:'Leiam Provérbios 30:4-9 e João 3:13-16. Perguntem: eu sei o nome do Filho de Deus?',
 estudo:{
  leitura:'Deuteronômio 8:11-18; Provérbios 30; Mateus 6:9-13; João 3:13-16; Filipenses 4:11-13; 1 Timóteo 6:6-10',
  interpretar:[
   {q:'Como Agur começa as suas palavras?',
    ops:['Confessando que não aprendeu a sabedoria','Dizendo que é o mais sábio de todos','Contando a história da sua família'],
    com:'Não aprendi a sabedoria, nem tenho o conhecimento do santo (Pv 30:3).', refs:'Pv 30:2-3'},
   {q:'Que perguntas Agur faz em Pv 30:4?',
    com:'Quem subiu ao céu e desceu, quem governa o vento e a água, e qual é o nome de Deus e do seu Filho: perguntas que apontam para o Criador e para o Filho (Pv 30:4; Jo 3:13).', refs:'Pv 30:4; Jo 3:13'},
   {q:'Por que Agur pede o "pão da minha porção acostumada"?',
    ops:['Para não esquecer Deus na riqueza nem roubar na pobreza','Para não ter de trabalhar no campo nem depender dos seus filhos','Para poder jejuar com mais facilidade durante as festas do ano'],
    com:'Para que... de farto te não negue... ou que, empobrecendo, venha a furtar (Pv 30:9).', refs:'Pv 30:7-9'}
  ],
  comparar:{t:'quem subiu e desceu', passagens:[
    {ref:'Pv 30:4', t:'Quem subiu ao céu e desceu?'},
    {ref:'Jo 3:13', t:'Ninguém subiu ao céu, senão o que desceu do céu, o Filho do Homem.'},
    {ref:'Ef 4:10', t:'Aquele que desceu é também o mesmo que subiu acima de todos os céus.'}],
   q:'O que essas passagens mostram?',
   com:'A pergunta de Agur tem resposta no Novo Testamento: Jesus desceu e subiu.'},
  cristo:'Agur perguntou: qual é o nome de Deus, e qual é o nome do seu Filho? O Novo Testamento responde: o Filho é Jesus, o único que desceu do céu e subiu de novo (Jo 3:13; Ef 4:9-10). Jesus também ensinou a orar pelo pão de cada dia (Mt 6:11) e é a Palavra pura que serve de escudo para quem confia nele.',
  aplicar:['Ore a oração de Agur (Pv 30:8) esta semana.','Observe um animal pequeno e pense no que Deus ensina por ele.']
 }});

/* ===================== Pv 31 ===================== */
CAPS.push({...SALOMAO, id:'pv-15', title:'Provérbios 31: a mulher virtuosa', ref:'Pv 31',
 scenes:[
  {place:'O que a mãe ensinou', ref:'Pv 31:1-9', bg:'palacio', cue:'alianca', flags:{gente:[{id:'maelemuel',nm:'A mãe de Lemuel',k:'woman',r:'laE',x:160},{id:'lemuel',nm:'Lemuel',r:'laB',x:230}]},
   hot:[{n:'lemuel',x:300,y:240,label:'Um rei ensinado pela mãe'}], beats:[
    {nar:'Palavras do rei Lemuel, a profecia que lhe ensinou sua mãe.', ref:'Pv 31:1'},
    {who:'A mãe de Lemuel', t:'Abre a tua boca a favor do mudo, pela causa de todos que são designados à destruição. Abre a tua boca; julga retamente e faze justiça aos pobres e aos necessitados.', ref:'Pv 31:8-9'},
    {game:'lacuna', w:'mudo', ops:['rico','forte']},
    {game:'texto', q:'O que a mãe pediu ao filho rei?', ops:['Que defendesse os que não podem se defender','Que ficasse rico','Que fizesse guerras'], ref:'Pv 31:8-9', tip:'Abrir a boca pelo mudo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Mais que rubins', ref:'Pv 31:10-24', bg:'tendas', cue:'alianca', flags:{gente:[{id:'mulher',nm:'Mulher virtuosa',k:'woman',r:'laE',x:200}]},
   hot:[{n:'virtuosa',x:300,y:240,label:'Um poema em ordem alfabética'}], beats:[
    {nar:'Mulher virtuosa, quem a achará? O seu valor muito excede o de rubins. O coração do seu marido está nela confiado.', ref:'Pv 31:10-11'},
    {game:'lacuna', w:'rubins', ops:['pedras','grãos']},
    {nar:'Ainda de noite, se levanta e dá mantimento à sua casa. Examina uma herdade e adquire-a; planta uma vinha. Abre a sua mão ao aflito; e ao necessitado estende as suas mãos.', ref:'Pv 31:15-16,20'},
    {game:'texto', q:'O que a mulher virtuosa faz com o necessitado?', ops:['Estende-lhe as mãos','Fecha a porta','Cobra juros'], ref:'Pv 31:20', tip:'Trabalha e é generosa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A mulher que teme ao Senhor', ref:'Pv 31:25-31', bg:'portas', cue:'alianca', flags:{aberto:true, gloria:true, gente:[{id:'mulher',nm:'Mulher virtuosa',k:'woman',r:'laE',x:180},{id:'filho',nm:'Filho',r:'laC',s:.75,b:false,x:240}]},
   hot:[{n:'teme',x:300,y:240,label:'Louvada nas portas'}], beats:[
    {nar:'Abre a sua boca com sabedoria, e a lei da beneficência está na sua língua. Levantam-se seus filhos, e lhe chamam bem-aventurada.', ref:'Pv 31:26,28'},
    {nar:'Enganosa é a graça, e vaidade, a formosura, mas a mulher que teme ao Senhor, essa será louvada.', ref:'Pv 31:30'},
    {game:'lacuna', w:'teme', ops:['enfeita','esconde']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Palavras do rei Lemuel','Abre a tua boca a favor do mudo','Mulher virtuosa, quem a achará?','Ainda de noite se levanta','Abre a sua mão ao aflito','A mulher que teme ao Senhor será louvada'], ref:'Pv 31', done:'Provérbios termina como começou: no temor do Senhor. A sabedoria aparece viva numa mulher trabalhadora, generosa e cheia de bondade.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'A mulher que teme ao Senhor, essa será louvada', ref:'Pv 31:30'}
  ]}
 ],
 notes:{
  lemuel:{tipo:'hist', t:'Um rei ensinado pela mãe', p:['Lemuel é um rei desconhecido, talvez de fora de Israel, que registrou o que a sua mãe lhe ensinou (Pv 31:1). Ela o aconselha a não gastar a força com mulheres nem com bebida (Pv 31:3-7).','E, acima de tudo, a usar o poder para defender os que não têm voz: os pobres e necessitados (Pv 31:8-9).'], src:'Pv 31:1-9; Sl 82:3-4; Is 1:17; Tg 1:27.'},
  virtuosa:{tipo:'teo', t:'Um poema em ordem alfabética', p:['Provérbios 31:10-31 é um acróstico: cada verso começa com uma letra do alfabeto hebraico, de A a Z. É o retrato da sabedoria vivida no dia a dia: trabalho, negócios, cuidado da casa, generosidade e bondade nas palavras.','A palavra "virtuosa" também descreve Rute (Rt 3:11). Não é uma lista de exigências impossíveis, mas a sabedoria de Provérbios em forma de pessoa.'], src:'Rt 3:11; Pv 12:4; 31:10-24.'},
  teme:{tipo:'teo', t:'Louvada nas portas', p:['O livro começou com "o temor do Senhor é o princípio da ciência" (Pv 1:7) e termina com "a mulher que teme ao Senhor, essa será louvada" (Pv 31:30). O temor do Senhor emoldura todo o livro.','A beleza passa e a graça engana, mas o temor de Deus permanece. Os filhos e o marido a louvam, e as suas obras falam por ela nas portas da cidade (Pv 31:28-31).'], src:'Pv 1:7; 31:25-31; 1Pe 3:3-4.'}
 },
 endTitle:'O temor do Senhor, do começo ao fim', endText:'O último capítulo traz as palavras que o rei Lemuel aprendeu da sua mãe: não gaste a sua força com mulheres nem com bebida; abra a boca para defender os que não podem falar, julgue com justiça e defenda os pobres e necessitados. Depois vem um poema sobre a mulher virtuosa: quem a encontrará? O seu valor é muito maior que o dos rubis. Ela trabalha com dedicação, levanta cedo, cuida da casa, compra um campo e planta uma vinha, ajuda os pobres e fala com sabedoria e bondade. Os filhos a chamam feliz. A graça engana e a beleza passa, mas a mulher que teme ao Senhor será louvada.',
 events:[['Palavras do rei Lemuel','Pv 31:1'],['A favor do mudo','Pv 31:8'],['Mulher virtuosa','Pv 31:10'],['Ainda de noite se levanta','Pv 31:15'],['Abre a mão ao aflito','Pv 31:20'],['A que teme ao Senhor','Pv 31:30']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O enfeite delas... seja o homem encoberto no coração, no incorruptível trajo de um espírito manso e quieto.','1Pe 3:3-4'],['Para a apresentar a si mesmo igreja gloriosa, sem mácula, nem ruga.','Ef 5:27'],['A religião pura... é esta: visitar os órfãos e as viúvas.','Tg 1:27']]},
 promessa:{t:'Quem teme ao Senhor será louvado', ref:'Pv 31:30'},
 versiculo:{v:'A mulher que teme ao Senhor, essa será louvada', ref:'Pv 31:30'},
 conversa:['O que a mãe de Lemuel pediu? (Pv 31:8-9)','Quanto vale a mulher virtuosa? (Pv 31:10)','Por que ela será louvada? (Pv 31:30)'],
 read:'Leiam Provérbios 31:10-31 e 1 Pedro 3:3-4. Perguntem: que mulher que teme a Deus eu posso honrar hoje?',
 estudo:{
  leitura:'Rute 3:11; Provérbios 1:7; 31; Efésios 5:25-27; Tiago 1:27; 1 Pedro 3:1-6',
  interpretar:[
   {q:'Qual foi o principal conselho da mãe de Lemuel?',
    ops:['Defender os que não têm voz e fazer justiça aos pobres','Juntar riquezas para o reino e fazer alianças com os vizinhos','Casar cedo e ter muitos filhos para herdar o trono'],
    com:'Abre a tua boca a favor do mudo... faze justiça aos pobres e aos necessitados (Pv 31:8-9).', refs:'Pv 31:1-9'},
   {q:'O que é especial no poema da mulher virtuosa?',
    com:'É um acróstico que mostra a sabedoria vivida no trabalho, na família, nos negócios e na generosidade (Pv 31:10-31).', refs:'Pv 31:10-31'},
   {q:'Como o livro de Provérbios começa e termina?',
    ops:['Com o temor do Senhor','Com a coroação de Salomão','Com elogios à riqueza e à fama'],
    com:'O temor do Senhor é o princípio da ciência (Pv 1:7)... a mulher que teme ao Senhor, essa será louvada (Pv 31:30).', refs:'Pv 1:7; 31:30'}
  ],
  comparar:{t:'a beleza que não passa', passagens:[
    {ref:'Pv 31:30', t:'Enganosa é a graça, e vaidade, a formosura, mas a mulher que teme ao Senhor, essa será louvada.'},
    {ref:'1Sm 16:7', t:'O homem vê o que está diante dos olhos, porém o Senhor olha para o coração.'},
    {ref:'1Pe 3:4', t:'O incorruptível trajo de um espírito manso e quieto.'}],
   q:'O que essas passagens mostram?',
   com:'Deus valoriza a beleza do coração que o teme, que não passa com o tempo.'},
  cristo:'Provérbios termina com a mulher virtuosa, de valor maior que rubis, que teme ao Senhor. A Bíblia termina com outra noiva: a igreja, que Cristo amou e purificou para apresentá-la gloriosa, sem mancha (Ef 5:25-27; Ap 19:7-8). O valor dela não vem de si mesma, mas do Noivo que deu a vida por ela.',
  aplicar:['Agradeça e honre uma mulher que teme a Deus na sua vida (mãe, avó, esposa, irmã).','Use a sua voz esta semana para defender alguém que não pode se defender.']
 }});

})();
