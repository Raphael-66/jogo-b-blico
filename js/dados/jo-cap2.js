/* Jó capítulo por capítulo, lote 2: o Redentor, a sabedoria e Eliú (Jó 18 – 36). */
window.CAPS = window.CAPS || [];
(function(){
const PAT = {era:'patriarcas', eraName:'Os patriarcas'};
const JO = {id:'jo', nm:'Jó', k:'old', r:'laD'};
const ELI = {id:'elifaz', nm:'Elifaz', k:'old', r:'laA'}, BIL = {id:'bildade', nm:'Bildade', r:'laB'}, ZOF = {id:'zofar', nm:'Zofar', r:'laC'}, ELIU = {id:'eliu', nm:'Eliú', r:'laE'};

/* ===================== Jó 18–19 ===================== */
CAPS.push({...PAT, id:'jo-08', title:'Jó 18–19: eu sei que o meu Redentor vive', ref:'Jó 18–19',
 scenes:[
  {place:'A luz do ímpio se apagará', ref:'Jó 18', bg:'campo', cue:'luto', flags:{gente:[{...JO, x:140},{...BIL, x:240}]},
   hot:[{n:'impio',x:300,y:240,label:'O retrato que Bildade pintou'}], beats:[
    {who:'Bildade', t:'Na verdade, a luz do ímpio se apagará, e a chama do seu fogo não resplandecerá. A luz se escurecerá nas suas tendas.', ref:'Jó 18:5-6'},
    {game:'lacuna', w:'luz', ops:['casa','voz']},
    {game:'texto', q:'De quem Bildade estava falando de verdade?', ops:['De Jó, como se fosse o ímpio','De Satanás','Dele mesmo'], ref:'Jó 18:5-21', tip:'Tendas vazias, sem descendência...'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Compadecei-vos de mim', ref:'Jó 19:1-22', bg:'luto', cue:'luto', flags:{gente:[{...JO, x:200, ex:'chora'}]},
   hot:[{n:'abandonado',x:300,y:240,label:'Até as crianças me desprezam'}], beats:[
    {who:'Jó', t:'Até quando afligireis a minha alma e me quebrantareis com palavras?', ref:'Jó 19:2'},
    {who:'Jó', t:'Compadecei-vos de mim, amigos meus, compadecei-vos de mim, porque a mão de Deus me tocou.', ref:'Jó 19:21'},
    {game:'lacuna', w:'Compadecei-vos', ops:['Afastai-vos','Calai-vos']},
    {game:'texto', q:'O que Jó pediu aos amigos em Jó 19:21?', ops:['Compaixão','Dinheiro','Que fossem embora'], ref:'Jó 19:21', tip:'Parentes, servos e até a esposa tinham se afastado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O meu Redentor vive', ref:'Jó 19:23-29', bg:'ceu', cue:'alianca', flags:{gente:[{...JO, x:200}]},
   hot:[{n:'redentor',x:300,y:240,label:'Goel: o parente que resgata'}], beats:[
    {who:'Jó', t:'Quem me dera, agora, que as minhas palavras se escrevessem! Quem me dera que se gravassem num livro!', ref:'Jó 19:23'},
    {who:'Jó', t:'Porque eu sei que o meu Redentor vive, e que por fim se levantará sobre a terra. E depois de consumida a minha pele, ainda em minha carne verei a Deus.', ref:'Jó 19:25-26'},
    {game:'lacuna', w:'Redentor', ops:['Rei','Juiz']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Bildade: a luz do ímpio se apagará','Jó: até quando me afligireis?','Os parentes me desampararam','Compadecei-vos de mim','Quem me dera que se escrevessem','Eu sei que o meu Redentor vive'], ref:'Jó 18–19', done:'No ponto mais baixo, abandonado por todos, Jó deu o grito de fé mais alto do livro: o meu Redentor vive, e eu o verei.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Porque eu sei que o meu Redentor vive, e que por fim se levantará sobre a terra', ref:'Jó 19:25'}
  ]}
 ],
 notes:{
  impio:{tipo:'teo', t:'O retrato que Bildade pintou', p:['Na segunda fala, Bildade descreve o fim do ímpio: luz apagada, armadilhas, doença, tenda queimada, sem descendência (Jó 18:5-21). Tudo parecia apontar para Jó, que perdera filhos, bens e saúde.','É o mesmo erro de sempre: olhar o sofrimento e concluir culpa. O retrato serve para o ímpio, mas Jó não era ímpio (Jó 1:8).'], src:'Jó 18; 1:8; Sl 1:4-6.'},
  abandonado:{tipo:'hist', t:'Até as crianças me desprezam', p:['Jó descreve a solidão completa: irmãos afastados, conhecidos estranhos, servos que não respondem, a esposa enjoada do seu hálito, até crianças zombando (Jó 19:13-19).','Ele sente que Deus mesmo o cercou e apagou o caminho (Jó 19:6-12). Pede aos amigos ao menos compaixão, porque a mão de Deus o tocou (Jó 19:21).'], src:'Jó 19:1-22; Sl 31:11-12; 88:8,18.'},
  redentor:{tipo:'teo', t:'Goel: o parente que resgata', p:['"Redentor" traduz goel: o parente próximo que resgatava a terra, libertava o escravo e defendia a causa do familiar, como Boaz com Rute (Lv 25:25; Rt 4:4-6). Jó crê que tem um goel vivo, que se levantará por último sobre a terra (Jó 19:25).','E vai além: depois de a sua pele ser destruída, verá a Deus com os próprios olhos (Jó 19:26-27). É uma das mais claras esperanças de ressurreição do Antigo Testamento. As palavras que Jó queria gravadas na rocha foram gravadas na Bíblia.'], src:'Lv 25:25; Rt 4:1-10; Jó 19:23-27; Is 59:20; 1Co 15:51-54; 1Jo 3:2.'}
 },
 endTitle:'O meu Redentor vive', endText:'Bildade falou de novo: a luz do ímpio se apaga, a casa dele fica vazia, ninguém se lembra dele. Era um retrato de Jó. Jó respondeu: até quando vocês vão me esmagar com palavras? Contou que os irmãos, os amigos, os servos e até a esposa tinham se afastado. Pediu: tenham compaixão de mim, porque a mão de Deus me tocou. Desejou que as suas palavras fossem gravadas na rocha para sempre. E então declarou: eu sei que o meu Redentor vive, e no fim se levantará sobre a terra; mesmo depois de a minha pele ser destruída, na minha carne verei a Deus.',
 events:[['Bildade fala de novo','Jó 18:1'],['A luz do ímpio se apaga','Jó 18:5'],['Até quando me afligireis?','Jó 19:2'],['Compadecei-vos de mim','Jó 19:21'],['Quem me dera que se escrevessem','Jó 19:23'],['O meu Redentor vive','Jó 19:25']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ele vive sempre para interceder por eles.','Hb 7:25'],['Quando ele se manifestar, seremos semelhantes a ele; porque assim como é o veremos.','1Jo 3:2'],['Fui morto, mas eis aqui estou vivo para todo o sempre.','Ap 1:18']]},
 promessa:{t:'O Redentor vive, e os seus o verão', ref:'Jó 19:25-27'},
 versiculo:{v:'Porque eu sei que o meu Redentor vive, e que por fim se levantará sobre a terra', ref:'Jó 19:25'},
 conversa:['O que Bildade disse da luz do ímpio? (Jó 18:5)','O que Jó pediu aos amigos? (Jó 19:21)','O que Jó sabia sobre o seu Redentor? (Jó 19:25)'],
 read:'Leiam Jó 19:25-27 e Apocalipse 1:17-18. Perguntem: o que muda saber que o meu Redentor vive?',
 estudo:{
  leitura:'Levítico 25:25; Rute 4:1-10; Jó 18–19; Isaías 59:20; 1 Coríntios 15:51-57; 1 João 3:2; Apocalipse 1:17-18',
  interpretar:[
   {q:'Por que as palavras de Bildade feriam Jó?',
    ops:['Descreviam o fim do ímpio com as perdas que Jó tinha sofrido','Contavam aos vizinhos os segredos que Jó lhe tinha confiado antes','Diziam que Jó não era o verdadeiro pai dos filhos que morreram'],
    com:'A luz do ímpio se apagará... não terá filho nem neto (Jó 18:5,19).', refs:'Jó 18:5-21'},
   {q:'O que significa "Redentor" (goel)?',
    com:'O parente próximo que resgata e defende o familiar, como Boaz fez com Rute (Rt 4:4-6). Jó crê que tem um defensor vivo (Jó 19:25).', refs:'Lv 25:25; Rt 4:4-6; Jó 19:25'},
   {q:'Que esperança Jó expressou em Jó 19:26-27?',
    ops:['Ver a Deus com os próprios olhos, mesmo depois da morte','Ver os seus inimigos castigados antes do fim daquele ano','Ver os seus filhos de volta, vivos, na sua antiga casa'],
    com:'Depois de consumida a minha pele, ainda em minha carne verei a Deus (Jó 19:26).', refs:'Jó 19:26-27'}
  ],
  comparar:{t:'o Redentor vivo', passagens:[
    {ref:'Jó 19:25', t:'Eu sei que o meu Redentor vive.'},
    {ref:'Is 59:20', t:'E virá um Redentor a Sião.'},
    {ref:'Ap 1:18', t:'Fui morto, mas eis aqui estou vivo para todo o sempre.'}],
   q:'O que essas passagens mostram?',
   com:'O Redentor que Jó esperou e Isaías prometeu é Jesus, que morreu e vive para sempre.'},
  cristo:'Jó, sozinho e abandonado, confessou: eu sei que o meu Redentor vive. Jesus é esse Redentor: o parente que se fez nosso irmão (Hb 2:11-14), pagou o resgate com o próprio sangue (1Pe 1:18-19) e ressuscitou: fui morto, mas eis aqui estou vivo para todo o sempre (Ap 1:18). Um dia o veremos como ele é (1Jo 3:2).',
  aplicar:['Decore Jó 19:25 e repita-o quando se sentir sozinho.','Faça companhia a alguém que está abandonado ou esquecido.']
 }});

/* ===================== Jó 20–21 ===================== */
CAPS.push({...PAT, id:'jo-09', title:'Jó 20–21: a prosperidade do ímpio', ref:'Jó 20–21',
 scenes:[
  {place:'O júbilo dos ímpios é breve', ref:'Jó 20', bg:'campo', cue:'luto', flags:{gente:[{...JO, x:140},{...ZOF, x:240}]},
   hot:[{n:'breve',x:300,y:240,label:'A última fala de Zofar'}], beats:[
    {who:'Zofar', t:'O júbilo dos ímpios é breve, e a alegria dos hipócritas, momentânea.', ref:'Jó 20:5'},
    {game:'lacuna', w:'breve', ops:['eterno','doce']},
    {nar:'Zofar disse que o ímpio vomita as riquezas que engoliu, e que a herança dele é dada por Deus como castigo.', ref:'Jó 20:15,29'},
    {game:'texto', q:'O que Zofar afirmou?', ops:['Que a alegria do ímpio dura pouco e logo vem o castigo','Que o ímpio sempre prospera','Que Jó era justo'], ref:'Jó 20:5', tip:'É a última fala de Zofar no livro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Por que vivem os ímpios?', ref:'Jó 21:1-26', bg:'tendas', cue:'sonho', flags:{gente:[{...JO, x:200}]},
   hot:[{n:'prosperam',x:300,y:240,label:'A realidade que Jó via'}], beats:[
    {who:'Jó', t:'Por que razão vivem os ímpios, envelhecem e ainda se robustecem em poder? A sua semente se estabelece com eles perante a sua face.', ref:'Jó 21:7-8'},
    {game:'lacuna', w:'ímpios', ops:['justos','pobres']},
    {who:'Jó', t:'E, todavia, dizem a Deus: retira-te de nós, porque não desejamos ter conhecimento dos teus caminhos.', ref:'Jó 21:14'},
    {game:'texto', q:'O que Jó observou sobre os ímpios?', ops:['Muitos vivem muito, prosperam e morrem em paz','Todos morrem cedo','Todos ficam pobres'], ref:'Jó 21:7-13', tip:'A regra dos amigos não batia com a vida real.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Consolos de vaidade', ref:'Jó 21:27-34', bg:'luto', cue:'luto', flags:{gente:[{...JO, x:140},{...ELI, x:220},{...BIL, x:270},{...ZOF, x:320}]},
   hot:[{n:'vaidade',x:300,y:240,label:'Respostas que não fecham'}], beats:[
    {who:'Jó', t:'Como, pois, me consolais com vaidade? Pois nas vossas respostas só fica a prevaricação.', ref:'Jó 21:34'},
    {game:'lacuna', w:'vaidade', ops:['verdade','silêncio']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Zofar: o júbilo dos ímpios é breve','O ímpio vomita as riquezas','Jó: por que vivem os ímpios?','Eles dizem a Deus: retira-te de nós','Um morre na abundância, outro na amargura','Como me consolais com vaidade?'], ref:'Jó 20–21', done:'Os amigos diziam que o ímpio sempre se dá mal; Jó mostrou que a vida não é tão simples. A justiça de Deus é certa, mas não segue a fórmula deles.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O júbilo dos ímpios é breve, e a alegria dos hipócritas, momentânea', ref:'Jó 20:5'}
  ]}
 ],
 notes:{
  breve:{tipo:'teo', t:'A última fala de Zofar', p:['Zofar repete com imagens fortes que o ímpio prospera por pouco tempo: engole riquezas e as vomita, foge de uma arma e é atingido por outra (Jó 20:5-29).','Há verdade nisso a longo prazo (Sl 73:17-19). Mas Zofar usou para condenar Jó. Esta é a última vez que ele fala; na terceira rodada, ele nem aparece.'], src:'Jó 20; Sl 37:1-2; 73:17-19.'},
  prosperam:{tipo:'teo', t:'A realidade que Jó via', p:['Jó responde com o que todos veem: muitos ímpios vivem muito, têm filhos felizes, gado que se multiplica, festas com música, e morrem em paz (Jó 21:7-13). E ainda dizem a Deus: afasta-te (Jó 21:14).','Outros salmistas sentiram o mesmo (Sl 73:3-12; Jr 12:1). A Bíblia é honesta: neste mundo a justiça nem sempre aparece logo. O acerto final é com Deus.'], src:'Jó 21:7-26; Sl 73; Jr 12:1-2; Ec 8:14.'},
  vaidade:{tipo:'teo', t:'Respostas que não fecham', p:['Jó diz que as explicações dos amigos são "vaidade", vazias, e que só sobra falsidade nelas (Jó 21:34). Um morre em plena força, outro na amargura, e os dois vão para o mesmo pó (Jó 21:23-26).','A sabedoria verdadeira não é ter uma fórmula para tudo. Jesus também negou que os mortos pela torre de Siloé fossem mais culpados que os outros (Lc 13:4-5).'], src:'Jó 21:23-34; Lc 13:1-5; 2Co 5:10.'}
 },
 endTitle:'A vida não é uma fórmula', endText:'Zofar falou pela última vez: a alegria dos ímpios dura pouco; eles engolem riquezas e depois as vomitam; Deus os castiga. Jó respondeu com o que todos podiam ver: por que tantos ímpios vivem muito, ficam fortes, têm filhos felizes e morrem em paz? Eles ainda dizem a Deus: afasta-te de nós. Um morre cheio de vida, outro morre amargurado, e os dois vão para o pó. Então como vocês me consolam com palavras vazias? A justiça de Deus é certa, mas não segue a fórmula simples dos amigos.',
 events:[['Zofar fala pela última vez','Jó 20:1'],['O júbilo dos ímpios é breve','Jó 20:5'],['Por que vivem os ímpios?','Jó 21:7'],['Retira-te de nós','Jó 21:14'],['Os dois vão ao pó','Jó 21:26'],['Consolos de vaidade','Jó 21:34']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Cuidais que eram mais culpados do que todos os outros homens? Não, vos digo.','Lc 13:4-5'],['Todos devemos comparecer ante o tribunal de Cristo.','2Co 5:10'],['Não se enganem: de Deus não se zomba.','Gl 6:7']]},
 promessa:{t:'O Juiz de toda a terra fará justiça no tempo dele', ref:'Sl 73:17; 2Co 5:10'},
 versiculo:{v:'O júbilo dos ímpios é breve, e a alegria dos hipócritas, momentânea', ref:'Jó 20:5'},
 conversa:['O que Zofar disse sobre a alegria dos ímpios? (Jó 20:5)','Que pergunta Jó fez sobre os ímpios? (Jó 21:7)','Como Jó chamou o consolo dos amigos? (Jó 21:34)'],
 read:'Leiam Jó 21:7-14 e Salmo 73:16-17. Perguntem: o que faço quando vejo injustiças que não entendo?',
 estudo:{
  leitura:'Jó 20–21; Salmo 37; 73; Jeremias 12:1-2; Eclesiastes 8:12-14; Lucas 13:1-5; 2 Coríntios 5:10',
  interpretar:[
   {q:'Qual era a ideia de Zofar?',
    ops:['O ímpio prospera pouco tempo e logo é castigado nesta vida','O ímpio prospera a vida toda e só o justo sofre neste mundo','Deus não vê a diferença entre o ímpio e o justo nesta vida'],
    com:'O júbilo dos ímpios é breve, e a alegria dos hipócritas, momentânea (Jó 20:5).', refs:'Jó 20:4-29'},
   {q:'Como Jó desmontou essa ideia?',
    com:'Mostrou que muitos ímpios vivem bem até o fim e morrem em paz; a regra simples não explica a vida (Jó 21:7-26).', refs:'Jó 21:7-26'},
   {q:'Onde a Bíblia coloca a resposta final para a injustiça?',
    ops:['No juízo de Deus, que vê tudo e julgará no tempo certo','Na força dos reis justos, que castigam todo o mal ainda nesta vida','Na sorte de cada um, que muda sem motivo de um dia para o outro'],
    com:'Até que entrei no santuário de Deus; então, entendi eu o fim deles (Sl 73:17).', refs:'Sl 73:16-20; 2Co 5:10'}
  ],
  comparar:{t:'a prosperidade dos ímpios', passagens:[
    {ref:'Jó 21:7', t:'Por que razão vivem os ímpios, envelhecem e ainda se robustecem em poder?'},
    {ref:'Sl 73:3', t:'Pois eu tinha inveja dos soberbos, ao ver a prosperidade deles.'},
    {ref:'Sl 73:17', t:'Até que entrei no santuário de Deus; então, entendi eu o fim deles.'}],
   q:'O que essas passagens mostram?',
   com:'Jó e Asafe viram a mesma coisa; a resposta veio na presença de Deus, não numa fórmula.'},
  cristo:'Jó viu ímpios prosperando e justos sofrendo, e não aceitou respostas fáceis. Na cruz, o justo sofreu e os ímpios pareciam vencer. Mas foi ali que Deus fez a maior justiça e a maior misericórdia: Cristo morreu, o justo pelos injustos, para nos levar a Deus (1Pe 3:18). E ele voltará para julgar com justiça (At 17:31).',
  aplicar:['Quando a injustiça incomodar, leve a pergunta a Deus em oração, como Jó e Asafe.','Evite consolar alguém com frases prontas; ouça primeiro.']
 }});

/* ===================== Jó 22–24 ===================== */
CAPS.push({...PAT, id:'jo-10', title:'Jó 22–24: ah! se eu soubesse que o poderia achar', ref:'Jó 22–24',
 scenes:[
  {place:'Apega-te a ele e tem paz', ref:'Jó 22', bg:'campo', cue:'sonho', flags:{gente:[{...JO, x:140},{...ELI, x:240}]},
   hot:[{n:'acusacoes',x:300,y:240,label:'Pecados inventados'}], beats:[
    {nar:'Na terceira fala, Elifaz acusou Jó de pecados que ele não cometeu: tomar penhores dos irmãos, despir os nus, negar água ao cansado e pão ao faminto.', ref:'Jó 22:5-9'},
    {who:'Elifaz', t:'Apega-te, pois, a ele, e tem paz, e assim te sobrevirá o bem.', ref:'Jó 22:21'},
    {game:'lacuna', w:'paz', ops:['ouro','medo']},
    {game:'texto', q:'O que Elifaz fez na terceira fala?', ops:['Inventou pecados para explicar o sofrimento de Jó','Pediu perdão a Jó','Defendeu Jó'], ref:'Jó 22:5-9', tip:'A teoria precisava de um culpado.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ah! Se eu soubesse', ref:'Jó 23:1-9', bg:'deserto', cue:'luto', flags:{gente:[{...JO, x:200}]},
   hot:[{n:'achar',x:300,y:240,label:'Para frente, para trás'}], beats:[
    {who:'Jó', t:'Ah! Se eu soubesse que o poderia achar! Então, me chegaria ao seu tribunal.', ref:'Jó 23:3'},
    {game:'lacuna', w:'achar', ops:['vencer','esquecer']},
    {who:'Jó', t:'Eis que, se me adianto, ali não está; se torno para trás, não o percebo.', ref:'Jó 23:8'},
    {game:'texto', q:'O que Jó mais queria em Jó 23?', ops:['Encontrar Deus e apresentar a sua causa diante dele','Fugir de Deus','Ficar rico de novo'], ref:'Jó 23:3-5', tip:'Ele não queria se afastar, queria chegar perto.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Sairei como o ouro', ref:'Jó 23:10 – 24:25', bg:'deserto', cue:'alianca', flags:{gente:[{...JO, x:200}]},
   hot:[{n:'ouro',x:300,y:240,label:'Mais que o meu alimento'}], beats:[
    {who:'Jó', t:'Mas ele sabe o meu caminho; prove-me, e sairei como o ouro.', ref:'Jó 23:10'},
    {game:'lacuna', w:'ouro', ops:['fumaça','pó']},
    {who:'Jó', t:'Do preceito de seus lábios nunca me apartei e as palavras da sua boca prezei mais do que o meu alimento.', ref:'Jó 23:12'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Elifaz inventa pecados','Apega-te a ele e tem paz','Ah! Se eu soubesse que o poderia achar','Para frente e para trás, não o vejo','Mas ele sabe o meu caminho','Sairei como o ouro'], ref:'Jó 22–23', done:'Jó não via Deus em lugar nenhum, mas sabia que Deus via o seu caminho. A prova o purificaria como fogo purifica o ouro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Mas ele sabe o meu caminho; prove-me, e sairei como o ouro', ref:'Jó 23:10'}
  ]}
 ],
 notes:{
  acusacoes:{tipo:'teo', t:'Pecados inventados', p:['Elifaz, sem provas, acusou Jó de crueldade com os pobres, viúvas e órfãos (Jó 22:5-9). Como a teoria dele dizia que só o pecador sofre, ele precisava achar um pecado.','Ele disse coisas bonitas: apega-te a Deus e tem paz; se voltares ao Todo-Poderoso, serás edificado (Jó 22:21-23). Mas palavras verdadeiras aplicadas com injustiça ferem. Jó mostraria no capítulo 29 como de fato vivia.'], src:'Jó 22; 29:11-17; Pv 17:15.'},
  achar:{tipo:'teo', t:'Para frente, para trás', p:['Jó não queria fugir de Deus; queria encontrá-lo e apresentar a sua causa (Jó 23:3-7). Mas olhava para todos os lados e não o via (Jó 23:8-9).','A experiência de "não sentir Deus" aparece em vários salmos (Sl 10:1; 13:1; 22:2). A fé continua procurando, mesmo no escuro.'], src:'Jó 23:1-9; Sl 10:1; 13:1-2; 42:1-3; Is 45:15.'},
  ouro:{tipo:'teo', t:'Mais que o meu alimento', p:['"Ele sabe o meu caminho; prove-me, e sairei como o ouro" (Jó 23:10). O fogo não destrói o ouro: tira as impurezas. Pedro usa a mesma imagem para a fé provada (1Pe 1:7).','Jó amava a palavra de Deus mais que a comida (Jó 23:12). No capítulo 24, ele descreve a injustiça no mundo, os pobres explorados e os maus sem castigo imediato, mas confia que Deus os vê (Jó 24:1-25).'], src:'Jó 23:10-17; 24; Sl 66:10; Pv 17:3; 1Pe 1:6-7; Mt 4:4.'}
 },
 endTitle:'Sairei como o ouro', endText:'Na terceira fala, Elifaz acusou Jó de pecados que ele não cometeu: explorar os irmãos, negar pão ao faminto e água ao cansado. E aconselhou: apega-te a Deus e terás paz. Jó respondeu: ah, se eu soubesse onde encontrá-lo! Eu iria até o seu tribunal e apresentaria a minha causa. Olho para frente e não o vejo, olho para trás e não o percebo. Mas ele conhece o meu caminho; quando me provar, sairei como o ouro. Nunca me afastei das suas palavras; valorizei-as mais que o meu alimento.',
 events:[['A terceira fala de Elifaz','Jó 22:1'],['Pecados inventados','Jó 22:6'],['Apega-te a ele','Jó 22:21'],['Ah! Se eu soubesse','Jó 23:3'],['Ele sabe o meu caminho','Jó 23:10'],['Mais que o meu alimento','Jó 23:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A prova da vossa fé, muito mais preciosa do que o ouro que perece e é provado pelo fogo.','1Pe 1:7'],['Nem só de pão viverá o homem, mas de toda palavra que sai da boca de Deus.','Mt 4:4'],['Buscai e encontrareis.','Mt 7:7']]},
 promessa:{t:'A prova purifica a fé como o fogo purifica o ouro', ref:'Jó 23:10; 1Pe 1:7'},
 versiculo:{v:'Mas ele sabe o meu caminho; prove-me, e sairei como o ouro', ref:'Jó 23:10'},
 conversa:['O que Elifaz aconselhou? (Jó 22:21)','O que Jó desejava em Jó 23:3?','Como Jó disse que sairia da prova? (Jó 23:10)'],
 read:'Leiam Jó 23:8-12 e 1 Pedro 1:6-7. Perguntem: como Deus usa as provas para purificar a minha fé?',
 estudo:{
  leitura:'Jó 22–24; Salmo 66:10-12; Provérbios 17:3; Mateus 4:4; 1 Pedro 1:3-9',
  interpretar:[
   {q:'Por que Elifaz inventou pecados para Jó?',
    ops:['Porque a sua teoria exigia que quem sofre tivesse pecado','Porque alguns servos de Jó contaram a ele o que tinham visto','Porque Deus lhe mostrou num sonho a vida secreta de Jó'],
    com:'Penhoraste a teus irmãos sem causa... ao faminto retiveste o pão (Jó 22:6-7).', refs:'Jó 22:5-9'},
   {q:'O que mostra que Jó, mesmo reclamando, buscava a Deus?',
    com:'Ele queria achar Deus e se aproximar do seu tribunal, não fugir dele (Jó 23:3-5).', refs:'Jó 23:3-9'},
   {q:'O que Jó entendeu sobre a prova em Jó 23:10?',
    ops:['Que Deus conhecia o seu caminho e a prova o purificaria','Que Deus tinha perdido o seu caminho de vista durante a prova','Que a prova só terminaria quando ele confessasse os pecados'],
    com:'Ele sabe o meu caminho; prove-me, e sairei como o ouro (Jó 23:10).', refs:'Jó 23:10-12'}
  ],
  comparar:{t:'como o ouro', passagens:[
    {ref:'Jó 23:10', t:'Prove-me, e sairei como o ouro.'},
    {ref:'Pv 17:3', t:'O crisol é para a prata, e o forno, para o ouro; mas o Senhor prova os corações.'},
    {ref:'1Pe 1:7', t:'A prova da vossa fé, muito mais preciosa do que o ouro que perece.'}],
   q:'O que essas passagens mostram?',
   com:'O fogo da prova não destrói a fé verdadeira, revela e purifica.'},
  cristo:'Jó procurou Deus e não o achava, mas confiava que Deus via o seu caminho. Em Jesus, Deus veio nos procurar: o Filho do Homem veio buscar e salvar o perdido (Lc 19:10). Jesus também passou pelo fogo da prova e saiu perfeito (Hb 5:8-9), e ele mesmo é a Palavra mais preciosa que o alimento (Jo 6:35).',
  aplicar:['Ore com Jó 23:10 sobre uma prova que você está vivendo.','Leia a Bíblia antes de comer uma das refeições de hoje, lembrando de Jó 23:12.']
 }});

/* ===================== Jó 25–28 ===================== */
CAPS.push({...PAT, id:'jo-11', title:'Jó 25–28: onde se achará a sabedoria?', ref:'Jó 25–28',
 scenes:[
  {place:'A terra suspensa sobre o nada', ref:'Jó 25–26', bg:'ceu', cue:'sonho', flags:{gente:[{...JO, x:200}]},
   hot:[{n:'orlas',x:300,y:240,label:'Só as orlas dos seus caminhos'}], beats:[
    {nar:'Bildade falou pela última vez, bem curto: como pode o homem ser justo para com Deus? Então Jó respondeu, falando do poder de Deus.', ref:'Jó 25:4; 26:1'},
    {who:'Jó', t:'Ele estende o norte sobre o vazio; suspende a terra sobre o nada.', ref:'Jó 26:7'},
    {game:'lacuna', w:'nada', ops:['mar','monte']},
    {who:'Jó', t:'Eis que isto são apenas as orlas dos seus caminhos; e quão pouco é o que temos ouvido dele!', ref:'Jó 26:14'},
    {game:'texto', q:'O que Jó disse sobre o que sabemos de Deus?', ops:['Que é só a beirada dos seus caminhos','Que já sabemos tudo','Que não dá para saber nada'], ref:'Jó 26:14', tip:'O poder de Deus vai muito além.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Minas de prata, lugar do ouro', ref:'Jó 28:1-19', bg:'caverna', cue:'sonho', flags:{gente:[{id:'mineiro',nm:'Mineiro',r:'laC',x:200}]},
   hot:[{n:'minas',x:300,y:240,label:'O homem desce ao fundo da terra'}], beats:[
    {nar:'Na verdade, há minas de prata e lugar onde se refina o ouro. O homem abre poços longe de onde habitam, rompe canais nas rochas e o seu olho vê tudo o que há de precioso.', ref:'Jó 28:1-10'},
    {who:'Jó', t:'Mas onde se achará a sabedoria? E onde está o lugar da inteligência?', ref:'Jó 28:12'},
    {game:'lacuna', w:'sabedoria', ops:['prata','safira']},
    {game:'texto', q:'O que o homem não consegue achar cavando a terra?', ops:['A sabedoria','A prata','O ouro'], ref:'Jó 28:12-14', tip:'Nem o abismo nem o mar a têm.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O temor do Senhor é a sabedoria', ref:'Jó 27; 28:20-28', bg:'santuario', cue:'alianca', flags:{gloria:true, gente:[{...JO, x:200}]},
   hot:[{n:'temor',x:300,y:240,label:'Deus entende o caminho dela'}], beats:[
    {who:'Jó', t:'Deus entende o seu caminho, e ele sabe o seu lugar. E disse ao homem: eis que o temor do Senhor é a sabedoria, e apartar-se do mal é a inteligência.', ref:'Jó 28:23,28'},
    {game:'lacuna', w:'temor', ops:['ouro','medo']},
    {nar:'Antes disso, Jó jurou que, até morrer, não desviaria de si a sua integridade nem diria falsidade.', ref:'Jó 27:2-6'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Bildade fala pela última vez','A terra suspensa sobre o nada','Só as orlas dos seus caminhos','Jó guarda a sua integridade','Onde se achará a sabedoria?','O temor do Senhor é a sabedoria'], ref:'Jó 25–28', done:'O homem acha ouro no fundo da terra, mas a sabedoria só se acha em Deus: temê-lo e afastar-se do mal.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eis que o temor do Senhor é a sabedoria, e apartar-se do mal é a inteligência', ref:'Jó 28:28'}
  ]}
 ],
 notes:{
  orlas:{tipo:'teo', t:'Só as orlas dos seus caminhos', p:['A fala de Bildade tem só seis versículos (Jó 25), e Zofar já nem fala: os amigos ficaram sem argumentos. Jó responde com um hino ao poder de Deus (Jó 26:5-14).','"Suspende a terra sobre o nada" (Jó 26:7) é uma imagem impressionante para um livro tão antigo. Mas Jó conclui: tudo isso é só a borda dos caminhos de Deus; o trovão do seu poder ninguém entende (Jó 26:14).'], src:'Jó 25–26; Sl 104; Rm 11:33-36.'},
  minas:{tipo:'hist', t:'O homem desce ao fundo da terra', p:['Jó 28 descreve a mineração antiga: poços cavados longe das cidades, homens pendurados em cordas, rochas rompidas, rios desviados para achar ouro, prata, cobre e safiras (Jó 28:1-11). Havia minas assim no Sinai e na Arabá.','O homem consegue chegar onde nenhuma ave de rapina viu (Jó 28:7-8), mas não acha a sabedoria cavando. Ela não se compra nem com ouro de Ofir (Jó 28:15-19).'], src:'Dt 8:9; Jó 28:1-19; Pv 3:13-15; 8:10-11.'},
  temor:{tipo:'teo', t:'Deus entende o caminho dela', p:['Só Deus sabe onde está a sabedoria, porque ele a usou ao criar o vento, as águas, a chuva e o trovão (Jó 28:23-27). E ele a revela ao homem: o temor do Senhor é a sabedoria (Jó 28:28).','A mesma ideia abre o livro de Provérbios (Pv 1:7; 9:10) e descreve o próprio Jó no início: temente a Deus e desviando-se do mal (Jó 1:1). No capítulo 27, Jó jura manter a sua integridade até a morte (Jó 27:5-6).'], src:'Jó 1:1; 27:1-6; 28:20-28; Pv 1:7; 9:10; 1Co 1:24,30.'}
 },
 endTitle:'Onde se acha a sabedoria', endText:'Bildade falou pela última vez, bem pouco, e Zofar nem falou mais. Jó louvou o poder de Deus: ele estende o céu sobre o vazio e suspende a terra sobre o nada; e isso é só a beirada dos seus caminhos. Jó jurou que manteria a sua integridade até morrer. Depois perguntou: o homem cava minas no fundo da terra e acha prata, ouro e pedras preciosas, mas onde se acha a sabedoria? Não está no abismo nem no mar, e não se compra com ouro. Só Deus conhece o caminho dela, e ele disse: o temor do Senhor é a sabedoria, e afastar-se do mal é o entendimento.',
 events:[['Bildade fala pela última vez','Jó 25:1'],['A terra sobre o nada','Jó 26:7'],['As orlas dos seus caminhos','Jó 26:14'],['Jó guarda a integridade','Jó 27:5'],['Onde se achará a sabedoria?','Jó 28:12'],['O temor do Senhor é a sabedoria','Jó 28:28']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Cristo, poder de Deus e sabedoria de Deus.','1Co 1:24'],['Em quem estão escondidos todos os tesouros da sabedoria e da ciência.','Cl 2:3'],['Se algum de vós tem falta de sabedoria, peça-a a Deus.','Tg 1:5']]},
 promessa:{t:'Deus revela a sabedoria aos que o temem', ref:'Jó 28:28'},
 versiculo:{v:'Eis que o temor do Senhor é a sabedoria, e apartar-se do mal é a inteligência', ref:'Jó 28:28'},
 conversa:['Sobre o que Deus suspende a terra? (Jó 26:7)','Que pergunta Jó fez em Jó 28:12?','O que é a sabedoria, segundo Jó 28:28?'],
 read:'Leiam Jó 28:12-28 e Colossenses 2:2-3. Perguntem: onde eu tenho procurado sabedoria?',
 estudo:{
  leitura:'Jó 25–28; Provérbios 1:7; 3:13-20; 8:22-31; 1 Coríntios 1:18-31; Colossenses 2:2-3; Tiago 1:5',
  interpretar:[
   {q:'O que mostra que os amigos ficaram sem argumentos?',
    ops:['Bildade fala só seis versículos e Zofar nem fala mais','Elifaz pede perdão a Jó e os outros dois voltam para casa','Bildade repete palavra por palavra o discurso de Zofar'],
    com:'A terceira rodada encolhe: Bildade (Jó 25) e Zofar ausente.', refs:'Jó 25'},
   {q:'Qual é o contraste de Jó 28?',
    com:'O homem consegue achar tesouros no fundo da terra, mas não consegue achar a sabedoria sozinho; ela vem de Deus (Jó 28:1-12,23).', refs:'Jó 28'},
   {q:'Onde está a sabedoria, segundo Jó 28:28?',
    ops:['No temor do Senhor e em se afastar do mal','No fundo da terra, junto com o ouro e as pedras preciosas','Na experiência dos mais velhos e nos livros dos sábios'],
    com:'Eis que o temor do Senhor é a sabedoria, e apartar-se do mal é a inteligência (Jó 28:28).', refs:'Jó 28:28; Pv 1:7'}
  ],
  comparar:{t:'o tesouro da sabedoria', passagens:[
    {ref:'Jó 28:28', t:'O temor do Senhor é a sabedoria.'},
    {ref:'Pv 3:15', t:'Mais preciosa é do que os rubins.'},
    {ref:'Cl 2:3', t:'Em quem estão escondidos todos os tesouros da sabedoria e da ciência.'}],
   q:'O que essas passagens mostram?',
   com:'O tesouro que nenhuma mina tem está escondido em Cristo.'},
  cristo:'Jó perguntou onde se acha a sabedoria, que nenhuma mina tem e nenhum ouro compra. O Novo Testamento responde: Cristo é a sabedoria de Deus (1Co 1:24), e nele estão escondidos todos os tesouros da sabedoria (Cl 2:3). Quem o encontra encontrou o tesouro escondido no campo (Mt 13:44).',
  aplicar:['Peça sabedoria a Deus para uma decisão desta semana (Tg 1:5).','Pense: o que eu valorizo mais, "minas de prata" ou o temor do Senhor?']
 }});

/* ===================== Jó 29–31 ===================== */
CAPS.push({...PAT, id:'jo-12', title:'Jó 29–31: Jó defende a sua integridade', ref:'Jó 29–31',
 scenes:[
  {place:'Olhos para o cego', ref:'Jó 29', bg:'portas', cue:'alianca', flags:{aberto:true, gente:[{...JO, x:180},{id:'cego',nm:'Cego',k:'old',r:'laA',x:250}]},
   hot:[{n:'antes',x:300,y:240,label:'Quando eu me sentava à porta'}], beats:[
    {who:'Jó', t:'Ah! Quem me dera ser como eu fui nos meses passados, como nos dias em que Deus me guardava!', ref:'Jó 29:2'},
    {who:'Jó', t:'Eu me fazia de olhos para o cego e de pés para o coxo; dos necessitados era pai.', ref:'Jó 29:15-16'},
    {game:'lacuna', w:'olhos', ops:['mãos','ouro']},
    {game:'texto', q:'Como Jó vivia antes da prova?', ops:['Ajudando cegos, coxos, órfãos e viúvas','Explorando os pobres','Longe da cidade'], ref:'Jó 29:12-16', tip:'O contrário do que Elifaz disse.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Clamo a ti, e não me respondes', ref:'Jó 30', bg:'luto', cue:'luto', flags:{gente:[{...JO, x:200, ex:'chora'}]},
   hot:[{n:'agora',x:300,y:240,label:'Mas agora...'}], beats:[
    {who:'Jó', t:'Mas agora se riem de mim os de menos idade do que eu.', ref:'Jó 30:1'},
    {who:'Jó', t:'Clamo a ti, porém tu não me respondes; estou em pé, porém, para mim não atentas.', ref:'Jó 30:20'},
    {game:'lacuna', w:'respondes', ops:['ouves','vês']},
    {game:'texto', q:'O que mais doía em Jó em Jó 30?', ops:['O silêncio de Deus','Perder a casa','O calor'], ref:'Jó 30:20', tip:'Ele clamava e não tinha resposta.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Fiz concerto com os meus olhos', ref:'Jó 31', bg:'campo', cue:'alianca', flags:{gente:[{...JO, x:200}]},
   hot:[{n:'juramento',x:300,y:240,label:'A defesa final de Jó'}], beats:[
    {who:'Jó', t:'Fiz concerto com os meus olhos; como, pois, os fixaria numa virgem?', ref:'Jó 31:1'},
    {game:'lacuna', w:'concerto', ops:['guerra','festa']},
    {who:'Jó', t:'Ah! Quem me dera um que me ouvisse! Eis o meu desejo: que o Todo-Poderoso me responda.', ref:'Jó 31:35'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Quem me dera ser como fui','Olhos para o cego, pés para o coxo','Mas agora se riem de mim','Clamo a ti, e não me respondes','Fiz concerto com os meus olhos','Que o Todo-Poderoso me responda'], ref:'Jó 29–31', done:'Jó lembrou a vida justa que levava, chorou a dor de agora e fez a sua defesa final. Agora só esperava uma coisa: que Deus respondesse.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eu me fazia de olhos para o cego e de pés para o coxo', ref:'Jó 29:15'}
  ]}
 ],
 notes:{
  antes:{tipo:'hist', t:'Quando eu me sentava à porta', p:['A porta da cidade era o lugar dos anciãos e dos julgamentos (Rt 4:1; Pv 31:23). Jó se sentava ali com honra: jovens se afastavam, velhos se levantavam, príncipes se calavam (Jó 29:7-10).','Mas a honra vinha de como ele vivia: livrava o pobre e o órfão, fazia cantar o coração da viúva, era olhos do cego e pés do coxo, e investigava a causa do desconhecido (Jó 29:12-17). Tudo o contrário das acusações de Elifaz (Jó 22:6-9).'], src:'Rt 4:1-2; Jó 22:6-9; 29; Pv 31:23; Tg 1:27.'},
  agora:{tipo:'teo', t:'Mas agora...', p:['O capítulo 30 contrasta com o 29: "mas agora" (Jó 30:1,9,16). Os mais desprezados zombam dele, cospem no seu rosto, a doença o consome de noite (Jó 30:1-19).','O pior é o silêncio de Deus: clamo a ti, e tu não me respondes (Jó 30:20). A harpa dele virou lamento (Jó 30:31).'], src:'Jó 30; Sl 22:2,6-8; Mt 26:67.'},
  juramento:{tipo:'teo', t:'A defesa final de Jó', p:['Jó 31 é um juramento solene: "se eu fiz isto, que me aconteça aquilo". Ele cobre pureza de olhos, honestidade nos negócios, fidelidade no casamento, justiça com os servos, cuidado dos pobres, nenhuma confiança no ouro, nenhuma idolatria, nenhuma alegria com a desgraça do inimigo, hospitalidade (Jó 31:1-34).','Ele assina a sua defesa e pede que Deus responda (Jó 31:35). "Acabaram-se as palavras de Jó" (Jó 31:40). Agora a palavra é de Deus. Jesus ensinou a mesma pureza de coração (Mt 5:28).'], src:'Jó 31; Mt 5:27-30; 25:35-40.'}
 },
 endTitle:'Que o Todo-Poderoso me responda', endText:'Jó lembrou como era a sua vida antes: quando Deus o guardava, ele se sentava à porta da cidade com honra. Ajudava o pobre e o órfão, fazia a viúva cantar de alegria, era olhos para o cego e pés para o coxo. Mas agora até os mais jovens zombavam dele, e a dor não o deixava dormir. Pior: ele clamava a Deus e Deus não respondia. No fim, fez uma defesa solene: tinha feito aliança com os olhos, nunca enganou ninguém nem confiou no ouro. E disse: quem me dera alguém me ouvir! Que o Todo-Poderoso me responda.',
 events:[['Quem me dera ser como fui','Jó 29:2'],['Olhos para o cego','Jó 29:15'],['Mas agora se riem de mim','Jó 30:1'],['Clamo, e não me respondes','Jó 30:20'],['Concerto com os meus olhos','Jó 31:1'],['Que o Todo-Poderoso me responda','Jó 31:35']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Qualquer que atentar numa mulher para a cobiçar já em seu coração cometeu adultério com ela.','Mt 5:28'],['Quando o fizestes a um destes meus pequeninos irmãos, a mim o fizestes.','Mt 25:40'],['Os cegos veem, e os coxos andam.','Mt 11:5']]},
 promessa:{t:'Deus vê a vida justa, mesmo quando os homens acusam', ref:'Jó 31:6'},
 versiculo:{v:'Eu me fazia de olhos para o cego e de pés para o coxo', ref:'Jó 29:15'},
 conversa:['Como Jó ajudava os outros? (Jó 29:15-16)','O que mais doía em Jó 30:20?','Que aliança Jó fez? (Jó 31:1)'],
 read:'Leiam Jó 29:12-17 e Mateus 25:35-40. Perguntem: para quem eu posso ser "olhos" ou "pés" esta semana?',
 estudo:{
  leitura:'Jó 29–31; Rute 4:1-2; Salmo 15; Mateus 5:27-30; 11:2-6; 25:31-46; Tiago 1:27',
  interpretar:[
   {q:'O que Jó 29 mostra sobre as acusações de Elifaz?',
    ops:['Eram falsas: Jó cuidava dos pobres, órfãos e viúvas','Eram certas: Jó tinha ficado rico tirando a terra dos pobres','Eram exageradas: Jó ajudava só os seus parentes e amigos'],
    com:'Eu livrava o miserável que clamava, e o órfão... eu me fazia de olhos para o cego (Jó 29:12-15).', refs:'Jó 22:6-9; 29:12-17'},
   {q:'Qual era a maior dor de Jó no capítulo 30?',
    com:'O silêncio de Deus: clamava e não tinha resposta (Jó 30:20).', refs:'Jó 30:20-23'},
   {q:'O que mostra a pureza de Jó em Jó 31:1?',
    ops:['Fez aliança com os olhos para não cobiçar','Fez voto de nunca mais sair de sua casa','Fechou os olhos para não ver a pobreza'],
    com:'Fiz concerto com os meus olhos; como, pois, os fixaria numa virgem? (Jó 31:1).', refs:'Jó 31:1; Mt 5:28'}
  ],
  comparar:{t:'olhos para o cego', passagens:[
    {ref:'Jó 29:15', t:'Eu me fazia de olhos para o cego e de pés para o coxo.'},
    {ref:'Is 35:5-6', t:'Então, os olhos dos cegos serão abertos... os coxos saltarão.'},
    {ref:'Mt 11:5', t:'Os cegos veem, e os coxos andam.'}],
   q:'O que essas passagens mostram?',
   com:'Jó ajudou cegos e coxos; Isaías prometeu a cura; Jesus a trouxe.'},
  cristo:'Jó foi olhos para o cego e pés para o coxo; Jesus fez os cegos verem e os coxos andarem (Mt 11:5). Jó clamou e Deus parecia calado; Jesus também foi zombado, cuspido e, na cruz, clamou ao Pai (Mt 26:67; 27:46). Ele é o único totalmente justo, cuja integridade nunca falhou, e a sua justiça é dada a nós (2Co 5:21).',
  aplicar:['Escolha alguém que precisa de ajuda prática e seja "olhos" ou "pés" para essa pessoa.','Faça hoje uma "aliança com os olhos": decida o que não vai olhar.']
 }});

/* ===================== Jó 32–34 ===================== */
CAPS.push({...PAT, id:'jo-13', title:'Jó 32–34: Eliú, Deus é maior do que o homem', ref:'Jó 32–34',
 scenes:[
  {place:'Há um espírito no homem', ref:'Jó 32', bg:'campo', cue:'sonho', flags:{gente:[{...JO, x:130},{...ELIU, x:200},{...ELI, x:270},{...BIL, x:320}]},
   hot:[{n:'eliu',x:300,y:240,label:'O jovem que esperou'}], beats:[
    {nar:'Eliú, filho de Baraquel, acendeu-se em ira contra Jó, porque justificava a si mesmo mais do que a Deus; e contra os três amigos, porque, não achando que responder, condenavam a Jó.', ref:'Jó 32:2-3'},
    {who:'Eliú', t:'Na verdade, há um espírito no homem, e a inspiração do Todo-Poderoso o faz entendido.', ref:'Jó 32:8'},
    {game:'lacuna', w:'espírito', ops:['tesouro','exército']},
    {game:'texto', q:'Por que Eliú se irou com os amigos?', ops:['Condenavam Jó sem ter resposta','Porque defendiam Jó','Porque eram jovens'], ref:'Jó 32:3', tip:'E com Jó, por se justificar mais do que a Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Já achei resgate', ref:'Jó 33', bg:'ceu', cue:'alianca', flags:{gente:[{...ELIU, x:200}]},
   hot:[{n:'resgate',x:300,y:240,label:'Um mensageiro, um intérprete'}], beats:[
    {who:'Eliú', t:'Antes, Deus fala uma e duas vezes; porém ninguém atenta para isso. Em sonho ou em visão de noite.', ref:'Jó 33:14-15'},
    {who:'Eliú', t:'Se com ele houver um mensageiro, um intérprete, um dentre milhares... então terá misericórdia dele e dirá: livra-o, que não desça à cova; já achei resgate.', ref:'Jó 33:23-24'},
    {game:'lacuna', w:'resgate', ops:['ouro','castigo']},
    {game:'texto', q:'O que Eliú disse sobre como Deus fala?', ops:['Deus fala de várias formas, até pela dor, para livrar o homem da cova','Deus nunca fala','Deus só fala aos reis'], ref:'Jó 33:14-30', tip:'O sofrimento pode ser escola, não só castigo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Longe de Deus a impiedade', ref:'Jó 34', bg:'campo', cue:'sonho', flags:{gente:[{...JO, x:140},{...ELIU, x:230}]},
   hot:[{n:'justo',x:300,y:240,label:'Deus não perverte o juízo'}], beats:[
    {who:'Eliú', t:'Também, na verdade, Deus não procede impiamente, nem o Todo-Poderoso perverte o juízo.', ref:'Jó 34:12'},
    {game:'lacuna', w:'juízo', ops:['caminho','céu']},
    {nar:'Eliú lembrou que os olhos de Deus estão sobre os caminhos de cada um e veem todos os seus passos; não há trevas onde os que praticam o mal se escondam.', ref:'Jó 34:21-22'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Os três amigos se calam','Eliú se acende em ira','Há um espírito no homem','Deus fala uma e duas vezes','Já achei resgate','Deus não perverte o juízo'], ref:'Jó 32–34', done:'Eliú corrigiu os amigos e Jó: Deus é justo, e às vezes usa a dor para falar e livrar. E falou de um mediador que diz: já achei resgate.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Livra-o, que não desça à cova; já achei resgate', ref:'Jó 33:24'}
  ]}
 ],
 notes:{
  eliu:{tipo:'hist', t:'O jovem que esperou', p:['Eliú, um jovem, esperou os mais velhos falarem por respeito (Jó 32:4-7). Quando viu que não tinham resposta, falou: não são os anos que dão sabedoria, mas o espírito que Deus dá (Jó 32:8-9).','Ele aparece de repente e some de repente; Deus não o repreende no fim, como faz com os três (Jó 42:7). As suas falas preparam o caminho para a voz de Deus nos capítulos 38–41.'], src:'Jó 32; 42:7-9; 1Tm 4:12.'},
  resgate:{tipo:'teo', t:'Um mensageiro, um intérprete', p:['Eliú traz uma ideia nova: Deus fala de muitas formas, por sonhos e também pela dor na cama, para tirar o homem do orgulho e livrá-lo da cova (Jó 33:14-22). O sofrimento pode ser disciplina amorosa, não só castigo.','Ele fala de um mensageiro, "um dentre milhares", que intercede, e de Deus dizendo: livra-o, já achei resgate (Jó 33:23-24). É mais uma vez o anseio por um mediador, como o árbitro (9:33), a testemunha (16:19) e o Redentor (19:25).'], src:'Jó 9:33; 16:19; 19:25; 33:14-30; Mc 10:45; 1Tm 2:5-6.'},
  justo:{tipo:'teo', t:'Deus não perverte o juízo', p:['Eliú defende a justiça de Deus com força: longe de Deus a impiedade (Jó 34:10-12). Ele governa a terra, sustenta a vida com o seu fôlego e vê todos os caminhos (Jó 34:13-22).','Eliú critica Jó por ter dito que não adiantava agradar a Deus (Jó 34:9). Embora também duro, ele não acusa Jó de pecados inventados como Elifaz; questiona as palavras de Jó.'], src:'Jó 34; Gn 18:25; Rm 3:4-6; Hb 4:13.'}
 },
 endTitle:'Já achei resgate', endText:'Os três amigos se calaram. Então falou Eliú, um jovem que tinha esperado os mais velhos. Estava irado com Jó, porque Jó se justificava mais do que a Deus, e com os amigos, porque condenavam Jó sem ter resposta. Disse: não é a idade que dá sabedoria, mas o espírito que Deus põe no homem. Explicou que Deus fala de várias maneiras, até pela dor, para livrar o homem da cova; e que, se houver um mensageiro que interceda, Deus terá misericórdia e dirá: livra-o, já achei resgate. E afirmou: Deus nunca faz o mal nem torce a justiça.',
 events:[['Os amigos se calam','Jó 32:1'],['Eliú se acende em ira','Jó 32:2'],['Há um espírito no homem','Jó 32:8'],['Deus fala uma e duas vezes','Jó 33:14'],['Já achei resgate','Jó 33:24'],['Deus não perverte o juízo','Jó 34:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['O Filho do Homem veio... para dar a sua vida em resgate de muitos.','Mc 10:45'],['O Senhor corrige o que ama.','Hb 12:6'],['Ninguém despreze a tua mocidade.','1Tm 4:12']]},
 promessa:{t:'Deus providencia resgate para livrar da cova', ref:'Jó 33:24'},
 versiculo:{v:'Livra-o, que não desça à cova; já achei resgate', ref:'Jó 33:24'},
 conversa:['Por que Eliú se irou com Jó e com os amigos? (Jó 32:2-3)','Como Deus fala, segundo Eliú? (Jó 33:14)','O que Deus diz em Jó 33:24?'],
 read:'Leiam Jó 33:23-28 e Marcos 10:45. Perguntem: qual é o resgate que Deus achou para mim?',
 estudo:{
  leitura:'Jó 32–34; Salmo 49:7-15; Marcos 10:45; 1 Timóteo 2:5-6; Hebreus 12:5-11; 1 Pedro 1:18-19',
  interpretar:[
   {q:'Por que Eliú esperou para falar?',
    ops:['Por respeito aos mais velhos, até ver que não tinham resposta','Por medo de ser castigado, já que era servo na casa de Elifaz','Por não ter ouvido a conversa, já que chegou só no último dia'],
    com:'Eu sou de menos idade, e vós sois idosos; arreceei-me e temi de vos declarar a minha opinião (Jó 32:6).', refs:'Jó 32:4-10'},
   {q:'Que ideia nova Eliú traz sobre o sofrimento?',
    com:'Que Deus pode usar a dor para falar, tirar o orgulho e livrar da cova; nem sempre é castigo, pode ser disciplina amorosa (Jó 33:14-30).', refs:'Jó 33:14-30; Hb 12:5-11'},
   {q:'O que é o "resgate" de Jó 33:24?',
    ops:['Um preço que livra da morte, providenciado por Deus','Um preço que Jó devia pagar aos seus três amigos','Uma oferta que o anjo pediu a Eliú para levar'],
    com:'Livra-o, que não desça à cova; já achei resgate (Jó 33:24).', refs:'Jó 33:23-28; Mc 10:45'}
  ],
  comparar:{t:'o resgate', passagens:[
    {ref:'Jó 33:24', t:'Livra-o, que não desça à cova; já achei resgate.'},
    {ref:'Sl 49:15', t:'Mas Deus remirá a minha alma do poder da sepultura.'},
    {ref:'Mc 10:45', t:'Para dar a sua vida em resgate de muitos.'}],
   q:'O que essas passagens mostram?',
   com:'O resgate que livra da cova não é ouro: é a vida que Jesus deu por nós.'},
  cristo:'Eliú falou de um mensageiro que intercede e de Deus dizendo: livra-o, já achei resgate. Jesus é o mediador "um dentre milhares" e o próprio resgate: veio para dar a sua vida em resgate de muitos (Mc 10:45). Fomos resgatados não com prata ou ouro, mas com o precioso sangue de Cristo (1Pe 1:18-19).',
  aplicar:['Agradeça a Jesus por ter sido o seu resgate.','Se você é jovem, não tenha medo de falar a verdade com respeito, como Eliú.']
 }});

/* ===================== Jó 35–36 ===================== */
CAPS.push({...PAT, id:'jo-14', title:'Jó 35–36: Eliú, Deus é grande, e nós não o compreendemos', ref:'Jó 35–36',
 scenes:[
  {place:'Salmos durante a noite', ref:'Jó 35', bg:'ceu', cue:'sonho', flags:{gente:[{...ELIU, x:200}]},
   hot:[{n:'noite',x:300,y:240,label:'Olha para os céus'}], beats:[
    {who:'Eliú', t:'Mas ninguém diz: onde está Deus, que me fez, que dá salmos durante a noite?', ref:'Jó 35:10'},
    {game:'lacuna', w:'salmos', ops:['moedas','armas']},
    {nar:'Eliú mandou Jó olhar para os céus e ver as nuvens, mais altas do que ele, e lembrou que Deus não depende do homem para ser quem é.', ref:'Jó 35:5-8'},
    {game:'texto', q:'O que Deus dá durante a noite, segundo Eliú?', ops:['Salmos, cânticos de esperança','Pesadelos','Riquezas'], ref:'Jó 35:10', tip:'Mesmo na noite escura.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Na opressão, abre os ouvidos', ref:'Jó 36:1-21', bg:'campo', cue:'alianca', flags:{gente:[{...JO, x:140},{...ELIU, x:230}]},
   hot:[{n:'aflito',x:300,y:240,label:'A dor que ensina'}], beats:[
    {who:'Eliú', t:'Ao aflito livra da sua aflição e, na opressão, se revela aos seus ouvidos.', ref:'Jó 36:15'},
    {game:'lacuna', w:'aflito', ops:['rico','forte']},
    {who:'Eliú', t:'Eis que Deus é excelso em seu poder; quem é ensinador como ele?', ref:'Jó 36:22'},
    {game:'texto', q:'O que Deus faz com o aflito, segundo Eliú?', ops:['Livra-o e fala com ele através da aflição','Abandona-o','Castiga-o mais'], ref:'Jó 36:15', tip:'A dor pode abrir os ouvidos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A tempestade se aproxima', ref:'Jó 36:22-33', bg:'redemoinho', cue:'alianca', flags:{gente:[{...JO, x:120},{...ELIU, x:250}]},
   hot:[{n:'grande',x:300,y:240,label:'Nuvens, chuva e trovão'}], beats:[
    {who:'Eliú', t:'Eis que Deus é grande, e nós o não compreendemos, e o número dos seus anos não se pode esquadrinhar.', ref:'Jó 36:26'},
    {game:'lacuna', w:'grande', ops:['velho','longe']},
    {nar:'Eliú descreveu como Deus atrai as gotas de água, derrama a chuva das nuvens e cobre as mãos com o relâmpago. O trovão anunciava que algo estava chegando.', ref:'Jó 36:27-33'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Eliú: Deus dá salmos de noite','Olha para os céus e vê as nuvens','Deus livra o aflito na aflição','Quem é ensinador como ele?','Deus é grande e não o compreendemos','A tempestade se aproxima'], ref:'Jó 35–36', done:'Eliú terminou apontando para a grandeza de Deus enquanto uma tempestade se aproximava. Do meio dela, o próprio Deus ia falar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eis que Deus é grande, e nós o não compreendemos', ref:'Jó 36:26'}
  ]}
 ],
 notes:{
  noite:{tipo:'teo', t:'Olha para os céus', p:['Eliú diz que muitos clamam na opressão, mas não buscam o próprio Deus, "que dá salmos durante a noite" (Jó 35:9-10). Deus dá cânticos até no escuro, como Paulo e Silas cantando na prisão à meia-noite (At 16:25).','Ele manda Jó olhar para as nuvens: se elas estão tão acima dele, quanto mais Deus (Jó 35:5). Deus não fica maior nem menor pelo que o homem faz (Jó 35:6-8).'], src:'Jó 35; Sl 42:8; 77:6; At 16:25.'},
  aflito:{tipo:'teo', t:'A dor que ensina', p:['Para Eliú, Deus é professor: abre os ouvidos do homem pela disciplina e o chama a voltar (Jó 36:8-12). Ele livra o aflito justamente por meio da aflição (Jó 36:15).','"Quem é ensinador como ele?" (Jó 36:22). A ideia volta em Hebreus: Deus nos corrige para o nosso proveito, para sermos participantes da sua santidade (Hb 12:10). Para Bornelli, o deserto é a escola de Deus.'], src:'Jó 36:1-22; Sl 119:67,71; Hb 12:5-11.'},
  grande:{tipo:'teo', t:'Nuvens, chuva e trovão', p:['Eliú encerra com um hino à grandeza de Deus na natureza: a evaporação das gotas, a chuva, as nuvens, o relâmpago e o trovão (Jó 36:26-33; 37:1-13).','A descrição de uma tempestade chegando prepara o que vem a seguir: o Senhor responde a Jó do meio de um redemoinho (Jó 38:1). Essa parte final, Jó 37–42, está no estudo "Onde estavas tu? Deus fala a Jó".'], src:'Jó 36:24-33; 37; 38:1; Sl 29.'}
 },
 endTitle:'Deus é grande', endText:'Eliú continuou: muitos gritam quando sofrem, mas ninguém pergunta: onde está Deus, que me fez, que dá cânticos durante a noite? Olha para o céu e vê as nuvens, tão acima de ti! Disse que Deus livra o aflito por meio da própria aflição e fala com ele na dificuldade, como um professor. Quem ensina como Deus? E terminou: Deus é grande, e nós não o compreendemos. Ele atrai as gotas de água, derrama a chuva e lança o relâmpago. Enquanto Eliú falava, uma tempestade se aproximava, e do meio dela o próprio Deus ia falar a Jó.',
 events:[['Eliú continua','Jó 35:1'],['Salmos durante a noite','Jó 35:10'],['Livra o aflito na aflição','Jó 36:15'],['Quem é ensinador como ele?','Jó 36:22'],['Deus é grande','Jó 36:26'],['Chuva e relâmpago','Jó 36:27']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Perto da meia-noite, Paulo e Silas oravam e cantavam hinos a Deus.','At 16:25'],['O Senhor corrige o que ama... para sermos participantes da sua santidade.','Hb 12:6,10'],['Ó profundidade das riquezas, tanto da sabedoria como da ciência de Deus!','Rm 11:33']]},
 promessa:{t:'Deus dá cânticos durante a noite', ref:'Jó 35:10'},
 versiculo:{v:'Eis que Deus é grande, e nós o não compreendemos', ref:'Jó 36:26'},
 conversa:['O que Deus dá durante a noite? (Jó 35:10)','Como Deus fala com o aflito? (Jó 36:15)','O que Eliú disse sobre a grandeza de Deus? (Jó 36:26)'],
 read:'Leiam Jó 35:10 e 36:15 e Atos 16:25. Perguntem: que "cântico na noite" Deus já me deu?',
 estudo:{
  leitura:'Jó 35–37; Salmo 29; 42:8; 119:67-71; Atos 16:22-26; Romanos 11:33-36; Hebreus 12:5-11',
  interpretar:[
   {q:'O que Eliú quis dizer com "salmos durante a noite"?',
    ops:['Que Deus dá esperança e cânticos mesmo no tempo escuro','Que é pecado dormir sem cantar pelo menos um salmo','Que só de noite Deus ouve as orações de quem sofre'],
    com:'Onde está Deus, que me fez, que dá salmos durante a noite? (Jó 35:10).', refs:'Jó 35:9-11'},
   {q:'Como Eliú vê o sofrimento em Jó 36?',
    com:'Como uma forma de Deus ensinar e livrar o aflito, abrindo os seus ouvidos (Jó 36:8-15,22).', refs:'Jó 36:8-22'},
   {q:'O que a tempestade no fim da fala de Eliú prepara?',
    ops:['A voz de Deus falando do meio do redemoinho','A fuga de Jó e dos amigos para longe da tempestade','A chegada de uma nova prova enviada por Satanás'],
    com:'Então, o Senhor respondeu a Jó de um redemoinho (Jó 38:1).', refs:'Jó 36:27 – 38:1'}
  ],
  comparar:{t:'Deus que ensina na dor', passagens:[
    {ref:'Jó 36:15', t:'Na opressão, se revela aos seus ouvidos.'},
    {ref:'Sl 119:71', t:'Foi-me bom ter sido afligido, para que aprendesse os teus estatutos.'},
    {ref:'Hb 12:11', t:'Depois produz um fruto pacífico de justiça.'}],
   q:'O que essas passagens mostram?',
   com:'A aflição, nas mãos de Deus, é escola que produz fruto.'},
  cristo:'Eliú disse que Deus é grande e não o compreendemos, e que ele ensina na aflição. Em Jesus, o Deus incompreensível se fez conhecido: quem me vê a mim vê o Pai (Jo 14:9). E Jesus mesmo aprendeu a obediência pelas coisas que padeceu (Hb 5:8). Por isso, na noite, ele nos dá cânticos: ele está conosco.',
  aplicar:['Cante um hino ou louvor hoje à noite, mesmo se o dia foi difícil.','Pergunte: o que Deus está me ensinando na dificuldade que vivo?']
 }});

})();
