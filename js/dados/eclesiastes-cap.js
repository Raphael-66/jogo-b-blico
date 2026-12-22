/* Eclesiastes por blocos: Ec 1 – 12. */
window.CAPS = window.CAPS || [];
(function(){
const SALOMAO = {era:'salomao', eraName:'Salomão: sabedoria e templo'};
const PREG = {id:'pregador', nm:'O Pregador', k:'old', r:'laB'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:110},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:170},{id:'povo',nm:'Israelita',r:'laA',x:230},{id:'povo',nm:'Israelita',k:'old',r:'laD',x:290}];

/* ===================== Ec 1–2 ===================== */
CAPS.push({...SALOMAO, id:'ec-01', title:'Eclesiastes 1–2: vaidade de vaidades', ref:'Ec 1–2',
 scenes:[
  {place:'Debaixo do sol', ref:'Ec 1:1-11', bg:'campina', cue:'luto', flags:{gente:[{...PREG, x:200}]},
   hot:[{n:'vaidade',x:300,y:240,label:'Um sopro'}], beats:[
    {nar:'Palavras do Pregador, filho de Davi, rei em Jerusalém.', ref:'Ec 1:1'},
    {who:'O Pregador', t:'Vaidade de vaidades! Tudo é vaidade. Que vantagem tem o homem de todo o seu trabalho, que ele faz debaixo do sol?', ref:'Ec 1:2-3'},
    {game:'lacuna', w:'sol', ops:['mar','teto']},
    {nar:'Uma geração vai, e outra geração vem. Todos os ribeiros vão para o mar, e contudo o mar não se enche. Nada há novo debaixo do sol.', ref:'Ec 1:4,7,9'},
    {game:'texto', q:'O que o Pregador diz de tudo "debaixo do sol"?', ops:['Que é vaidade, um sopro que passa','Que é eterno','Que é perfeito'], ref:'Ec 1:2', tip:'A vida vista sem Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Fiz para mim', ref:'Ec 2:1-11', bg:'palacio', cue:'alianca', flags:{gente:[{...PREG, x:160},{id:'servo',nm:'Servo',r:'laC',x:230}]},
   hot:[{n:'experiencia',x:300,y:240,label:'O grande experimento'}], beats:[
    {who:'O Pregador', t:'Fiz para mim obras magníficas; edifiquei para mim casas; plantei para mim vinhas. Fiz para mim hortas e jardins.', ref:'Ec 2:4-5'},
    {game:'lacuna', w:'vinhas', ops:['muralhas','navios']},
    {nar:'E olhei eu para todas as obras que fizeram as minhas mãos, e eis que tudo era vaidade e aflição de espírito.', ref:'Ec 2:11'},
    {game:'texto', q:'O que o Pregador achou depois de ter tudo?', ops:['Que tudo era vaidade e aflição de espírito','Que estava completo','Que precisava de mais'], ref:'Ec 2:11', tip:'Riqueza, prazer e obras não bastaram.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Da mão de Deus', ref:'Ec 2:12-26', bg:'tendas', cue:'alianca', flags:{gente:[{...PREG, x:200}]},
   hot:[{n:'presente',x:300,y:240,label:'Comer e beber como presente'}], beats:[
    {nar:'Não há nada melhor para o homem do que comer, beber e fazer que a sua alma goze o bem do seu trabalho. Também vi que isto vem da mão de Deus.', ref:'Ec 2:24'},
    {game:'lacuna', w:'mão', ops:['sorte','força']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Palavras do Pregador','Vaidade de vaidades','Uma geração vai, outra vem','Fiz para mim obras magníficas','Tudo era vaidade e aflição','Isto vem da mão de Deus'], ref:'Ec 1–2', done:'Debaixo do sol, sem Deus, tudo é um sopro. Mas, recebido da mão de Deus, até o pão de cada dia ganha sentido.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Vaidade de vaidades! Tudo é vaidade', ref:'Ec 1:2'}
  ]}
 ],
 notes:{
  vaidade:{tipo:'teo', t:'Um sopro', p:['"Vaidade" traduz a palavra hebraica hével: vapor, sopro, fumaça. Algo que existe, mas escapa da mão. É o mesmo nome de Abel (Gn 4:2), cuja vida passou depressa.','"Debaixo do sol" é a expressão-chave do livro (cerca de 29 vezes): a vida olhada só a partir da terra. O Pregador mostra que, sem Deus no centro, nada satisfaz de verdade.'], src:'Gn 4:2; Sl 39:5-6; Ec 1:1-11; Rm 8:20.'},
  experiencia:{tipo:'hist', t:'O grande experimento', p:['O Pregador se apresenta como filho de Davi e rei em Jerusalém, e a tradição liga o livro a Salomão. Ele testou tudo: sabedoria, prazer, riso, vinho, grandes obras, jardins, servos, gado, ouro, música (Ec 1:12 – 2:10).','Salomão teve tudo isso de fato (1Rs 4:20-34; 10:14-29). E conclui: nada disso preenche (Ec 2:11). Um coração feito para Deus não se enche com coisas.'], src:'1Rs 4:20-34; 10:14-29; Ec 1:12 – 2:11.'},
  presente:{tipo:'teo', t:'Comer e beber como presente', p:['O fim do capítulo 2 traz a primeira luz do livro: comer, beber e alegrar-se no trabalho é bom quando se recebe da mão de Deus (Ec 2:24-25). O problema não são as coisas, mas querer que elas ocupem o lugar de Deus.','Este refrão volta várias vezes (Ec 3:12-13; 5:18; 8:15; 9:7). Paulo diz que Deus nos dá todas as coisas para delas gozarmos (1Tm 6:17).'], src:'Ec 2:24-26; 3:12-13; 5:18-20; 1Tm 6:17.'}
 },
 endTitle:'Um sopro debaixo do sol', endText:'O Pregador, filho de Davi e rei em Jerusalém, diz: vaidade de vaidades, tudo é vaidade. Que proveito o homem tira de todo o seu trabalho debaixo do sol? Uma geração vai e outra vem; os rios correm para o mar e ele nunca enche; nada é novo debaixo do sol. Ele experimentou tudo: sabedoria, alegria, vinho, construiu casas, plantou vinhas e jardins, juntou prata e ouro, teve servos e cantores. Depois olhou para tudo o que fez e viu que era vaidade, como correr atrás do vento. E concluiu: não há nada melhor do que comer, beber e se alegrar no trabalho, e isso vem da mão de Deus.',
 events:[['Palavras do Pregador','Ec 1:1'],['Vaidade de vaidades','Ec 1:2'],['Nada há novo debaixo do sol','Ec 1:9'],['Fiz para mim obras magníficas','Ec 2:4'],['Aflição de espírito','Ec 2:11'],['Da mão de Deus','Ec 2:24']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque a criação ficou sujeita à vaidade.','Rm 8:20'],['Que aproveita ao homem ganhar o mundo inteiro, se perder a sua alma?','Mc 8:36'],['Deus, que abundantemente nos dá todas as coisas para delas gozarmos.','1Tm 6:17']]},
 promessa:{t:'O bem do trabalho vem da mão de Deus', ref:'Ec 2:24'},
 versiculo:{v:'Vaidade de vaidades! Tudo é vaidade', ref:'Ec 1:2'},
 conversa:['O que quer dizer "vaidade"? (Ec 1:2)','O que o Pregador experimentou? (Ec 2:4-8)','De onde vem o bem de comer e beber? (Ec 2:24)'],
 read:'Leiam Eclesiastes 2:1-11,24-26 e Marcos 8:34-37. Perguntem: em que coisas eu tenho buscado o que só Deus pode dar?',
 estudo:{
  leitura:'1 Reis 10:14-29; Eclesiastes 1–2; Salmo 39:4-7; Marcos 8:34-37; Romanos 8:18-25; 1 Timóteo 6:6-17',
  interpretar:[
   {q:'O que significa "vaidade" em Eclesiastes?',
    ops:['Um sopro, algo passageiro que não se segura','Uma mentira contada para enganar os mais simples','O orgulho de quem se acha mais belo que os outros'],
    com:'Vaidade de vaidades! Tudo é vaidade (Ec 1:2): hével, vapor, sopro.', refs:'Ec 1:2; Sl 39:5'},
   {q:'Por que o grande experimento do Pregador falhou?',
    com:'Porque buscou satisfação em sabedoria, prazer e obras "debaixo do sol", e nada disso enche o coração feito para Deus (Ec 2:11).', refs:'Ec 2:1-11'},
   {q:'Qual é a primeira luz do livro em Ec 2:24?',
    ops:['Receber as coisas simples como presente da mão de Deus','Descobrir que o trabalho traz sozinho a felicidade completa','Desistir de comer e beber para agradar mais a Deus'],
    com:'Também vi que isto vem da mão de Deus (Ec 2:24).', refs:'Ec 2:24-26'}
  ],
  comparar:{t:'o vazio sem Deus', passagens:[
    {ref:'Ec 2:11', t:'Tudo era vaidade e aflição de espírito.'},
    {ref:'Mc 8:36', t:'Que aproveita ao homem ganhar o mundo inteiro, se perder a sua alma?'},
    {ref:'Jo 4:13-14', t:'Aquele que beber da água que eu lhe der nunca terá sede.'}],
   q:'O que essas passagens mostram?',
   com:'O mundo inteiro não sacia a alma; só Cristo dá a água que mata a sede.'},
  cristo:'O Pregador provou tudo debaixo do sol e encontrou um sopro. A mulher samaritana também tinha buscado e continuava com sede, até encontrar Jesus, que dá a água viva (Jo 4:13-14). Cristo veio de cima do sol, e nele a criação, sujeita à vaidade, tem esperança de libertação (Rm 8:20-21).',
  aplicar:['Liste três coisas em que você busca satisfação e entregue-as a Deus.','Agradeça hoje por uma coisa simples (comida, descanso, trabalho) como presente de Deus.']
 }});

/* ===================== Ec 3 ===================== */
CAPS.push({...SALOMAO, id:'ec-02', title:'Eclesiastes 3: tudo tem o seu tempo', ref:'Ec 3',
 scenes:[
  {place:'Tempo de nascer, tempo de morrer', ref:'Ec 3:1-8', bg:'campo', cue:'campo', flags:{gente:POVO},
   hot:[{n:'tempos',x:300,y:240,label:'Quatorze pares'}], beats:[
    {who:'O Pregador', t:'Tudo tem o seu tempo determinado, e há tempo para todo propósito debaixo do céu: há tempo de nascer e tempo de morrer.', ref:'Ec 3:1-2'},
    {game:'lacuna', w:'tempo', ops:['preço','lugar']},
    {nar:'Tempo de chorar e tempo de rir; tempo de prantear e tempo de saltar. Tempo de estar calado e tempo de falar.', ref:'Ec 3:4,7'},
    {game:'texto', q:'O que Eclesiastes 3:1 afirma?', ops:['Que tudo tem o seu tempo determinado','Que o tempo não existe','Que tudo acontece por acaso'], ref:'Ec 3:1', tip:'Nascer, morrer, chorar, rir...'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A eternidade no coração', ref:'Ec 3:9-15', bg:'ceu', cue:'sonho', flags:{gloria:true},
   hot:[{n:'eternidade2',x:300,y:240,label:'Formoso no seu tempo'}], beats:[
    {who:'O Pregador', t:'Tudo fez formoso em seu tempo; também pôs o mundo no coração do homem, sem que este possa descobrir a obra que Deus fez desde o princípio até ao fim.', ref:'Ec 3:11'},
    {game:'lacuna', w:'formoso', ops:['difícil','pequeno']},
    {nar:'Tudo quanto Deus faz durará eternamente; nada se lhe deve acrescentar e nada se lhe deve tirar; e isto faz Deus para que haja temor diante dele.', ref:'Ec 3:14'},
    {game:'texto', q:'O que Deus fez com tudo, segundo Ec 3:11?', ops:['Fez tudo formoso no seu tempo','Deixou tudo ao acaso','Fez tudo igual'], ref:'Ec 3:11', tip:'E pôs a eternidade no coração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Todos vão para um lugar', ref:'Ec 3:16-22', bg:'luto', cue:'luto', flags:{gente:[{...PREG, x:200}]},
   hot:[{n:'juizo2',x:300,y:240,label:'Deus julgará'}], beats:[
    {nar:'Vi ainda debaixo do sol que no lugar do juízo havia impiedade. Eu disse no meu coração: Deus julgará o justo e o ímpio; porque há um tempo para todo propósito.', ref:'Ec 3:16-17'},
    {game:'lacuna', w:'julgará', ops:['esquecerá','ignorará']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Tudo tem o seu tempo determinado','Tempo de nascer e tempo de morrer','Tempo de chorar e tempo de rir','Tudo fez formoso em seu tempo','Pôs a eternidade no coração','Deus julgará o justo e o ímpio'], ref:'Ec 3', done:'Os tempos da vida estão nas mãos de Deus. Ele faz tudo belo na hora certa e pôs no nosso coração um desejo de eternidade.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Tudo tem o seu tempo determinado, e há tempo para todo propósito debaixo do céu', ref:'Ec 3:1'}
  ]}
 ],
 notes:{
  tempos:{tipo:'teo', t:'Quatorze pares', p:['O poema dos tempos tem catorze pares de opostos: nascer e morrer, plantar e arrancar, chorar e rir, calar e falar, amar e aborrecer, guerra e paz (Ec 3:2-8). Sete vezes dois: um retrato completo da vida.','O ponto não é que o homem controla os tempos, mas que eles estão nas mãos de Deus (Sl 31:15). Sabedoria é reconhecer em que tempo se está.'], src:'Sl 31:15; Ec 3:1-8; Rm 12:15.'},
  eternidade2:{tipo:'teo', t:'Formoso no seu tempo', p:['Deus faz tudo belo na hora certa (Ec 3:11). A palavra traduzida como "mundo" (olam) também significa eternidade: Deus pôs no coração humano um anseio pelo eterno.','Por isso nada debaixo do sol nos satisfaz por completo. Agostinho escreveu que o nosso coração vive inquieto até descansar em Deus.'], src:'Ec 3:9-15; Sl 90:2; 2Co 4:17-18.'},
  juizo2:{tipo:'teo', t:'Deus julgará', p:['O Pregador vê injustiça até nos tribunais (Ec 3:16). A resposta: Deus tem um tempo também para o juízo (Ec 3:17).','Vista só debaixo do sol, a morte iguala homens e animais (Ec 3:19-20). O livro faz pensar e deixa a pergunta aberta; o resto da Escritura responde com a ressurreição (Dn 12:2; Jo 5:28-29).'], src:'Ec 3:16-22; 12:14; Dn 12:2; Jo 5:28-29; At 17:31.'}
 },
 endTitle:'Tudo tem o seu tempo', endText:'Para tudo há um tempo certo, e há tempo para cada propósito debaixo do céu: tempo de nascer e tempo de morrer, de plantar e de arrancar, de chorar e de rir, de lamentar e de dançar, de calar e de falar, de amar e de odiar, de guerra e de paz. Deus fez tudo bonito no seu tempo e pôs a eternidade no coração do homem, mesmo que ele não consiga entender tudo o que Deus faz do começo ao fim. Tudo o que Deus faz dura para sempre. O Pregador viu injustiça até nos tribunais e pensou: Deus julgará o justo e o ímpio, porque há tempo para todas as coisas.',
 events:[['Tudo tem o seu tempo','Ec 3:1'],['Tempo de nascer e de morrer','Ec 3:2'],['Tempo de chorar e de rir','Ec 3:4'],['Tudo formoso em seu tempo','Ec 3:11'],['O que Deus faz dura para sempre','Ec 3:14'],['Deus julgará','Ec 3:17']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Vindo, porém, a plenitude dos tempos, Deus enviou seu Filho.','Gl 4:4'],['Alegrai-vos com os que se alegram e chorai com os que choram.','Rm 12:15'],['As que se não veem são eternas.','2Co 4:18']]},
 promessa:{t:'Deus faz tudo formoso no seu tempo', ref:'Ec 3:11'},
 versiculo:{v:'Tudo tem o seu tempo determinado, e há tempo para todo propósito debaixo do céu', ref:'Ec 3:1'},
 conversa:['Cite três "tempos" de Ec 3:2-8.','O que Deus pôs no coração do homem? (Ec 3:11)','Quem julgará o justo e o ímpio? (Ec 3:17)'],
 read:'Leiam Eclesiastes 3:1-15 e Gálatas 4:4. Perguntem: em que "tempo" eu estou agora, e como posso confiar Deus nele?',
 estudo:{
  leitura:'Salmo 31:14-15; 90; Eclesiastes 3; Romanos 12:15; 2 Coríntios 4:16-18; Gálatas 4:4-5',
  interpretar:[
   {q:'O que o poema dos tempos (Ec 3:1-8) ensina?',
    ops:['Que os tempos da vida estão nas mãos de Deus','Que cada um escolhe sozinho o dia da sua morte','Que todo tempo é ruim e nada tem propósito'],
    com:'Tudo tem o seu tempo determinado (Ec 3:1).', refs:'Ec 3:1-8; Sl 31:15'},
   {q:'O que significa Deus ter posto a eternidade no coração?',
    com:'Que fomos feitos com um anseio pelo eterno, e por isso nada temporário nos satisfaz por completo (Ec 3:11).', refs:'Ec 3:11'},
   {q:'Qual é a resposta do Pregador à injustiça?',
    ops:['Deus julgará o justo e o ímpio no tempo certo','Os homens devem fazer justiça com as próprias mãos','Deus não vê o que acontece nos tribunais da terra'],
    com:'Deus julgará o justo e o ímpio; porque há um tempo para todo propósito (Ec 3:17).', refs:'Ec 3:16-17; 12:14'}
  ],
  comparar:{t:'o tempo de Deus', passagens:[
    {ref:'Ec 3:11', t:'Tudo fez formoso em seu tempo.'},
    {ref:'Gl 4:4', t:'Vindo, porém, a plenitude dos tempos, Deus enviou seu Filho.'},
    {ref:'2Pe 3:8-9', t:'O Senhor não retarda a sua promessa.'}],
   q:'O que essas passagens mostram?',
   com:'Deus age no tempo certo, e o maior desses tempos foi a vinda de Jesus.'},
  cristo:'Eclesiastes diz que tudo tem o seu tempo e que Deus faz tudo belo na hora certa. Na plenitude dos tempos, Deus enviou o seu Filho (Gl 4:4). Jesus viveu os tempos do poema: chorou e se alegrou, falou e se calou diante dos acusadores. E respondeu o anseio de eternidade do nosso coração: quem crê nele tem a vida eterna (Jo 3:16).',
  aplicar:['Pense no "tempo" que você está vivendo e ore entregando-o a Deus.','Chore com alguém que chora ou alegre-se com alguém que se alegra esta semana.']
 }});

/* ===================== Ec 4–6 ===================== */
CAPS.push({...SALOMAO, id:'ec-03', title:'Eclesiastes 4–6: melhor é serem dois do que um', ref:'Ec 4–6',
 scenes:[
  {place:'O cordão de três dobras', ref:'Ec 4:9-12', bg:'estrada', cue:'alianca', flags:{gente:[{id:'amigo',nm:'Amigo',r:'laA',x:160},{id:'amigo2',nm:'Amigo',r:'laC',x:230}]},
   hot:[{n:'dois',x:300,y:240,label:'Ai do que estiver só'}], beats:[
    {who:'O Pregador', t:'Melhor é serem dois do que um, porque têm melhor paga do seu trabalho. Porque, se um cair, o outro levanta o seu companheiro.', ref:'Ec 4:9-10'},
    {game:'lacuna', w:'dois', ops:['mil','nenhum']},
    {nar:'E, se alguém prevalecer contra um, os dois lhe resistirão; e o cordão de três dobras não se quebra tão depressa.', ref:'Ec 4:12'},
    {game:'texto', q:'Por que dois são melhores do que um?', ops:['Se um cair, o outro o levanta','Porque gastam menos','Porque falam mais'], ref:'Ec 4:10', tip:'Ninguém foi feito para andar só.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Guarda o teu pé', ref:'Ec 5:1-7', bg:'templo', cue:'alianca', flags:{gente:[{...PREG, x:200}]},
   hot:[{n:'templo2',x:300,y:240,label:'Ouvir antes de falar'}], beats:[
    {who:'O Pregador', t:'Guarda o teu pé, quando entrares na Casa de Deus; e inclina-te mais a ouvir do que a oferecer sacrifícios de tolos.', ref:'Ec 5:1'},
    {game:'lacuna', w:'ouvir', ops:['falar','correr']},
    {nar:'Deus está nos céus, e tu estás sobre a terra; pelo que sejam poucas as tuas palavras. Quando a Deus fizeres algum voto, não tardes em cumpri-lo.', ref:'Ec 5:2,4'},
    {game:'texto', q:'Como entrar na Casa de Deus, segundo Ec 5:1?', ops:['Mais pronto a ouvir do que a falar','Com muitas palavras','Com pressa'], ref:'Ec 5:1-2', tip:'Deus está nos céus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Nu saiu do ventre', ref:'Ec 5:10 – 6:12', bg:'palacio', cue:'luto', flags:{gente:[{id:'rico',nm:'Rico',r:'laB',x:200}]},
   hot:[{n:'dinheiro',x:300,y:240,label:'Quem ama o dinheiro'}], beats:[
    {nar:'O que amar o dinheiro nunca se fartará de dinheiro; e quem amar a abundância nunca se fartará da renda. Como saiu do ventre de sua mãe, assim nu voltará.', ref:'Ec 5:10,15'},
    {game:'lacuna', w:'dinheiro', ops:['trabalho','pão']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Melhor é serem dois do que um','Se um cair, o outro o levanta','O cordão de três dobras','Guarda o teu pé na Casa de Deus','Quem ama o dinheiro nunca se farta','Nu saiu do ventre, nu voltará'], ref:'Ec 4–6', done:'O Pregador valoriza a companhia, a reverência e o contentamento. O dinheiro não vai conosco; Deus e os laços de amor valem mais.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Melhor é serem dois do que um', ref:'Ec 4:9'}
  ]}
 ],
 notes:{
  dois:{tipo:'teo', t:'Ai do que estiver só', p:['O capítulo 4 começa com opressão, inveja e solidão (Ec 4:1-8). Um homem trabalha sem parar, sem filho nem irmão, e nunca se pergunta para quem trabalha.','Em contraste: dois são melhores que um. Levantam-se, aquecem-se e defendem-se juntos, e o cordão de três dobras não se rompe fácil (Ec 4:9-12). Deus nos fez para a comunhão (Gn 2:18).'], src:'Gn 2:18; Ec 4:1-12; Hb 10:24-25.'},
  templo2:{tipo:'teo', t:'Ouvir antes de falar', p:['"Guarda o teu pé" é um chamado à reverência ao entrar na Casa de Deus (Ec 5:1). Ouvir vale mais que sacrifícios feitos sem coração (1Sm 15:22).','Deus está nos céus; por isso, poucas palavras e votos cumpridos (Ec 5:2-5). Jesus ensinou a não usar vãs repetições na oração (Mt 6:7).'], src:'1Sm 15:22; Ec 5:1-7; Mt 6:7; Tg 1:19.'},
  dinheiro:{tipo:'teo', t:'Quem ama o dinheiro', p:['O amor ao dinheiro nunca se satisfaz (Ec 5:10). O rico perde o sono, e o trabalhador dorme em paz (Ec 5:12). Nus viemos e nus voltaremos (Ec 5:15; Jó 1:21).','Mesmo quem tem tudo pode não conseguir desfrutar (Ec 6:1-2). A alegria de usar os bens é dom de Deus (Ec 5:19).'], src:'Jó 1:21; Ec 5:10 – 6:12; Lc 12:15-21; 1Tm 6:6-10.'}
 },
 endTitle:'Melhor são dois', endText:'O Pregador viu a opressão e a inveja, e um homem sozinho que trabalhava sem parar sem saber para quem. Melhor são dois do que um: se um cair, o outro o levanta; e o cordão de três dobras não se rompe com facilidade. Quando você entrar na Casa de Deus, vá mais para ouvir do que para falar; Deus está no céu, e você na terra, por isso fale pouco, e cumpra os votos que fizer. Quem ama o dinheiro nunca terá o bastante; como saiu nu do ventre da mãe, assim voltará. Poder desfrutar o que se tem é um presente de Deus.',
 events:[['A opressão debaixo do sol','Ec 4:1'],['Melhor são dois','Ec 4:9'],['O cordão de três dobras','Ec 4:12'],['Guarda o teu pé','Ec 5:1'],['Quem ama o dinheiro','Ec 5:10'],['Nu voltará','Ec 5:15']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não deixando a nossa congregação.','Hb 10:25'],['O amor do dinheiro é a raiz de toda espécie de males.','1Tm 6:10'],['Todo homem seja pronto para ouvir, tardio para falar.','Tg 1:19']]},
 promessa:{t:'Se um cair, o outro o levanta', ref:'Ec 4:10'},
 versiculo:{v:'Melhor é serem dois do que um', ref:'Ec 4:9'},
 conversa:['Por que dois são melhores que um? (Ec 4:9-10)','Como entrar na Casa de Deus? (Ec 5:1)','O que acontece com quem ama o dinheiro? (Ec 5:10)'],
 read:'Leiam Eclesiastes 4:9-12 e Hebreus 10:24-25. Perguntem: quem anda comigo, e com quem eu ando?',
 estudo:{
  leitura:'Gênesis 2:18; Eclesiastes 4–6; Lucas 12:13-21; 1 Timóteo 6:6-10; Hebreus 10:24-25; Tiago 1:19',
  interpretar:[
   {q:'O que o "cordão de três dobras" representa?',
    ops:['A força da união, que não se rompe com facilidade','A corda usada para amarrar os barcos no porto de Jope','O castigo que prende para sempre quem faz o mal'],
    com:'O cordão de três dobras não se quebra tão depressa (Ec 4:12).', refs:'Ec 4:9-12'},
   {q:'Por que o Pregador manda guardar o pé na Casa de Deus?',
    com:'Porque Deus está nos céus; devemos chegar com reverência, mais para ouvir do que para falar (Ec 5:1-2).', refs:'Ec 5:1-7'},
   {q:'O que acontece com quem ama o dinheiro?',
    ops:['Nunca se farta','Sempre fica rico','Dorme melhor à noite'],
    com:'O que amar o dinheiro nunca se fartará de dinheiro (Ec 5:10).', refs:'Ec 5:10-15'}
  ],
  comparar:{t:'contentamento', passagens:[
    {ref:'Ec 5:10', t:'O que amar o dinheiro nunca se fartará de dinheiro.'},
    {ref:'Lc 12:15', t:'A vida de qualquer não consiste na abundância do que possui.'},
    {ref:'Hb 13:5', t:'Contentai-vos com o que tendes.'}],
   q:'O que essas passagens mostram?',
   com:'A Bíblia toda ensina que a vida não está nas posses, mas em Deus.'},
  cristo:'Eclesiastes diz: ai do que cai e está só. Jesus não nos deixou sós: onde estiverem dois ou três reunidos em seu nome, ali está ele (Mt 18:20). Ele contou a parábola do rico louco, que juntou tudo e perdeu a alma (Lc 12:16-21), e prometeu: não te deixarei, nem te desampararei (Hb 13:5).',
  aplicar:['Ligue ou visite alguém que está só esta semana.','Na próxima ida à igreja, vá com o coração pronto para ouvir.']
 }});

/* ===================== Ec 7–8 ===================== */
CAPS.push({...SALOMAO, id:'ec-04', title:'Eclesiastes 7–8: o fim das coisas e o temor de Deus', ref:'Ec 7–8',
 scenes:[
  {place:'A casa do luto', ref:'Ec 7:1-14', bg:'luto', cue:'luto', flags:{gente:POVO.slice(0,3)},
   hot:[{n:'luto2',x:300,y:240,label:'Melhor que a festa'}], beats:[
    {who:'O Pregador', t:'Melhor é a boa fama do que o melhor unguento, e o dia da morte do que o dia do nascimento. Melhor é ir à casa onde há luto do que ir à casa onde há banquete.', ref:'Ec 7:1-2'},
    {game:'lacuna', w:'luto', ops:['ouro','festa']},
    {nar:'Melhor é o fim das coisas do que o princípio delas; melhor é o paciente de espírito do que o altivo de espírito.', ref:'Ec 7:8'},
    {game:'texto', q:'Por que é melhor ir à casa do luto?', ops:['Porque ali o coração aprende sobre o fim da vida','Porque há comida','Porque é mais alegre'], ref:'Ec 7:2', tip:'Os vivos o aplicam ao coração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não há justo sobre a terra', ref:'Ec 7:15-29', bg:'tendas', cue:'luto', flags:{gente:[{...PREG, x:200}]},
   hot:[{n:'justo2',x:300,y:240,label:'Deus fez o homem reto'}], beats:[
    {nar:'Na verdade, não há homem justo sobre a terra, que faça o bem e nunca peque.', ref:'Ec 7:20'},
    {game:'lacuna', w:'justo', ops:['rico','forte']},
    {who:'O Pregador', t:'Eis aqui o que tão somente achei: que Deus fez ao homem reto, mas ele buscou muitas astúcias.', ref:'Ec 7:29'},
    {game:'texto', q:'O que o Pregador descobriu sobre o homem em Ec 7:29?', ops:['Deus o fez reto, mas ele buscou muitas astúcias','Ele nasceu mau desde a criação','Ele nunca peca'], ref:'Ec 7:29', tip:'A queda, em uma frase.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Bem irá aos que temem a Deus', ref:'Ec 8', bg:'palacio', cue:'alianca', flags:{gente:[{id:'rei',nm:'Rei',r:'laB',x:170},{...PREG, x:240}]},
   hot:[{n:'temor3',x:300,y:240,label:'Quando a sentença demora'}], beats:[
    {nar:'Ainda que o pecador faça mal cem vezes, e os dias se lhe prolonguem, eu sei com certeza que bem sucede aos que temem a Deus.', ref:'Ec 8:12'},
    {game:'lacuna', w:'temem', ops:['esquecem','enganam']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Melhor é a boa fama','Melhor ir à casa do luto','Melhor é o fim do que o princípio','Não há homem justo sobre a terra','Deus fez o homem reto','Bem sucede aos que temem a Deus'], ref:'Ec 7–8', done:'O Pregador aprende no luto, reconhece que todos pecam e confia que, no fim, o bem será dos que temem a Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não há homem justo sobre a terra, que faça o bem e nunca peque', ref:'Ec 7:20'}
  ]}
 ],
 notes:{
  luto2:{tipo:'teo', t:'Melhor que a festa', p:['O capítulo 7 traz uma série de "melhor é...", que vira o senso comum ao contrário: o luto ensina mais que a festa, porque lembra que a vida acaba e faz o coração pensar (Ec 7:2-4).','O fim é melhor que o começo, e a paciência, melhor que o orgulho (Ec 7:8). Moisés orou: ensina-nos a contar os nossos dias (Sl 90:12).'], src:'Sl 90:12; Ec 7:1-14; Hb 9:27.'},
  justo2:{tipo:'teo', t:'Deus fez o homem reto', p:['"Não há homem justo sobre a terra que faça o bem e nunca peque" (Ec 7:20). Paulo diz o mesmo: não há justo, nem um sequer (Rm 3:10,23).','A origem do problema está resumida em Ec 7:29: Deus criou o homem reto (Gn 1:31), mas ele buscou os próprios caminhos (Gn 3). O mal não vem de Deus, e sim do coração que se desvia.'], src:'Gn 1:31; 3; 1Rs 8:46; Ec 7:20,29; Rm 3:10-23.'},
  temor3:{tipo:'teo', t:'Quando a sentença demora', p:['Quando o castigo demora, o coração humano se anima a fazer o mal (Ec 8:11). Mas o Pregador tem certeza: no fim, o bem é dos que temem a Deus (Ec 8:12-13).','Ele também aconselha obediência ao rei e reconhece que ninguém consegue entender toda a obra de Deus (Ec 8:2-5,17).'], src:'Ec 8; Sl 37; 73; 2Pe 3:9.'}
 },
 endTitle:'O fim das coisas', endText:'O Pregador diz coisas que parecem estranhas: o bom nome vale mais que o melhor perfume; é melhor ir a um velório do que a uma festa, porque ali os vivos pensam no fim da vida. O fim de uma coisa é melhor que o começo, e a paciência é melhor que o orgulho. Não há ninguém justo na terra que faça o bem e nunca peque. Deus fez o homem reto, mas ele inventou muitos caminhos tortos. Mesmo quando o pecador faz o mal cem vezes e vive muito tempo, o Pregador tem certeza: no fim, o bem será para os que temem a Deus.',
 events:[['A boa fama','Ec 7:1'],['A casa do luto','Ec 7:2'],['Melhor é o fim','Ec 7:8'],['Não há homem justo','Ec 7:20'],['Deus fez o homem reto','Ec 7:29'],['Bem aos que temem a Deus','Ec 8:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não há um justo, nem um sequer.','Rm 3:10'],['Aos homens está ordenado morrerem uma vez, vindo, depois disso, o juízo.','Hb 9:27'],['O Senhor não retarda a sua promessa... mas é longânimo para convosco.','2Pe 3:9']]},
 promessa:{t:'Bem sucederá aos que temem a Deus', ref:'Ec 8:12'},
 versiculo:{v:'Não há homem justo sobre a terra, que faça o bem e nunca peque', ref:'Ec 7:20'},
 conversa:['Por que é melhor ir à casa do luto? (Ec 7:2)','Há alguém que nunca peca? (Ec 7:20)','A quem irá bem no fim? (Ec 8:12)'],
 read:'Leiam Eclesiastes 7:20,29 e Romanos 3:21-24. Perguntem: se ninguém é justo, como podemos ser aceitos por Deus?',
 estudo:{
  leitura:'Gênesis 1:31; 3:1-7; Salmo 90:12; Eclesiastes 7–8; Romanos 3:9-26; 2 Pedro 3:8-9',
  interpretar:[
   {q:'O que a casa do luto ensina?',
    ops:['A pensar no fim da vida e viver com sabedoria','A evitar os tristes para não sofrer com eles','A chorar todos os dias pelos que morreram'],
    com:'Ali se vê o fim de todos os homens, e os vivos o aplicam ao seu coração (Ec 7:2).', refs:'Ec 7:1-4; Sl 90:12'},
   {q:'O que Ec 7:20,29 diz sobre o pecado?',
    com:'Que todos pecam, e que o pecado não veio de Deus, que fez o homem reto, mas do homem que buscou os próprios caminhos (Ec 7:20,29).', refs:'Ec 7:20,29; Rm 3:10,23'},
   {q:'O que fazer quando o mal parece não ser castigado?',
    ops:['Confiar que o bem será dos que temem a Deus','Fazer o mal também, já que não há diferença','Castigar os maus sem esperar por ninguém'],
    com:'Eu sei com certeza que bem sucede aos que temem a Deus (Ec 8:12).', refs:'Ec 8:11-13'}
  ],
  comparar:{t:'ninguém é justo', passagens:[
    {ref:'1Rs 8:46', t:'Não há homem que não peque.'},
    {ref:'Ec 7:20', t:'Não há homem justo sobre a terra, que faça o bem e nunca peque.'},
    {ref:'Rm 3:23-24', t:'Todos pecaram... sendo justificados gratuitamente pela sua graça.'}],
   q:'O que essas passagens mostram?',
   com:'O diagnóstico é o mesmo em toda a Bíblia; o remédio é a graça de Deus em Cristo.'},
  cristo:'Eclesiastes diz que não há justo sobre a terra que nunca peque. Só houve um: Jesus, que não conheceu pecado (2Co 5:21). Ele entrou na casa do luto, chorou com Marta e Maria e ressuscitou Lázaro (Jo 11). E fez o justo morrer pelos injustos, para nos levar a Deus (1Pe 3:18).',
  aplicar:['Reconheça diante de Deus que você precisa da graça dele.','Visite ou console alguém que está de luto.']
 }});

/* ===================== Ec 9–10 ===================== */
CAPS.push({...SALOMAO, id:'ec-05', title:'Eclesiastes 9–10: goza a vida; tudo quanto te vier à mão', ref:'Ec 9–10',
 scenes:[
  {place:'Come com alegria o teu pão', ref:'Ec 9:1-10', bg:'tendas', cue:'alianca', flags:{gente:[{id:'esposo',nm:'Esposo',r:'laC',x:170},{id:'esposa',nm:'Esposa',k:'woman',r:'laE',x:230}]},
   hot:[{n:'alegria2',x:300,y:240,label:'Enquanto há vida'}], beats:[
    {who:'O Pregador', t:'Vai, pois, come com alegria o teu pão e bebe gostosamente o teu vinho, pois já Deus se agrada das tuas obras.', ref:'Ec 9:7'},
    {game:'lacuna', w:'alegria', ops:['pressa','medo']},
    {nar:'Tudo quanto te vier à mão para fazer, faze-o conforme as tuas forças, porque na sepultura, para onde tu vais, não há obra, nem indústria.', ref:'Ec 9:10'},
    {game:'texto', q:'Como devemos fazer o trabalho que nos vem à mão?', ops:['Com todas as nossas forças','De qualquer jeito','Só se for fácil'], ref:'Ec 9:10', tip:'A vida é agora.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A pequena cidade', ref:'Ec 9:11-18', bg:'portas', cue:'luto', flags:{aberto:true, gente:[{id:'pobre',nm:'Sábio pobre',k:'old',r:'laD',x:200}]},
   hot:[{n:'cidade2',x:300,y:240,label:'O sábio esquecido'}], beats:[
    {nar:'Havia uma pequena cidade, e veio contra ela um grande rei. Achou-se nela um homem pobre e sábio, que livrou aquela cidade pela sua sabedoria; e ninguém se lembrava daquele pobre homem.', ref:'Ec 9:14-15'},
    {game:'lacuna', w:'sábio', ops:['soldado','rico']},
    {nar:'Melhor é a sabedoria do que as armas de guerra.', ref:'Ec 9:18'},
    {game:'texto', q:'O que aconteceu com o sábio pobre que salvou a cidade?', ops:['Ninguém se lembrou dele','Virou rei','Ganhou ouro'], ref:'Ec 9:15', tip:'A sabedoria nem sempre é reconhecida.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A mosca morta', ref:'Ec 10', bg:'palacio', cue:'luto', flags:{gente:[{id:'tolo',nm:'Tolo',r:'laD',x:200}]},
   hot:[{n:'mosca',x:300,y:240,label:'Um pouco de loucura'}], beats:[
    {nar:'As moscas mortas fazem exalar mau cheiro e inutilizar o unguento do perfumador; assim é, para o famoso em sabedoria e em honra, um pouco de estultícia.', ref:'Ec 10:1'},
    {game:'lacuna', w:'moscas', ops:['flores','pedras']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Come com alegria o teu pão','Faze conforme as tuas forças','A pequena cidade e o grande rei','O sábio pobre livrou a cidade','Ninguém se lembrou dele','As moscas mortas estragam o perfume'], ref:'Ec 9–10', done:'A vida é curta: viva com alegria diante de Deus, trabalhe de todo coração e cuide até das pequenas tolices, que estragam muito.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Tudo quanto te vier à mão para fazer, faze-o conforme as tuas forças', ref:'Ec 9:10'}
  ]}
 ],
 notes:{
  alegria2:{tipo:'teo', t:'Enquanto há vida', p:['Diante da morte, que vem para todos (Ec 9:2-6), o Pregador não manda desanimar, mas viver: comer com alegria, vestir roupas brancas, amar a esposa, trabalhar com todas as forças (Ec 9:7-10).','A alegria é possível porque Deus já se agradou das obras do seu povo (Ec 9:7). Paulo diz: tudo o que fizerdes, fazei-o de todo o coração, como ao Senhor (Cl 3:23).'], src:'Ec 9:1-10; Cl 3:23-24; 1Co 10:31.'},
  cidade2:{tipo:'teo', t:'O sábio esquecido', p:['Uma parábola: um sábio pobre salvou uma cidade cercada por um grande rei, e depois ninguém se lembrou dele (Ec 9:13-16). A corrida nem sempre é dos ligeiros (Ec 9:11).','Mesmo esquecida, a sabedoria vale mais que armas (Ec 9:18). Muitos cristãos leem aqui uma sombra de Cristo, que salvou e foi desprezado (Is 53:3).'], src:'Ec 9:11-18; Is 53:3; 2Co 8:9.'},
  mosca:{tipo:'hist', t:'Um pouco de loucura', p:['Os perfumistas preparavam unguentos caros; uma mosca morta bastava para estragar tudo com o mau cheiro (Ec 10:1). Assim, uma pequena tolice estraga a reputação de um sábio.','O capítulo 10 reúne provérbios sobre o tolo, os governantes e a língua: quem cava uma cova cairá nela (Ec 10:8); as palavras do sábio são graciosas (Ec 10:12).'], src:'Ec 10; Pv 26:27; Gl 5:9.'}
 },
 endTitle:'Faze com todas as forças', endText:'A morte vem para todos, justos e injustos. Por isso, diz o Pregador: vá, coma o seu pão com alegria e beba o seu vinho de bom coração, porque Deus já se agrada do que você faz. Aproveite a vida com a mulher que você ama. Tudo o que vier à sua mão para fazer, faça com todas as suas forças, porque na sepultura não há trabalho. Ele conta de uma cidade pequena cercada por um grande rei: um homem pobre e sábio a salvou, mas ninguém se lembrou dele. A sabedoria vale mais que as armas. Mas, como moscas mortas estragam o perfume, um pouco de tolice estraga muita sabedoria.',
 events:[['O mesmo fim para todos','Ec 9:2'],['Come com alegria','Ec 9:7'],['Conforme as tuas forças','Ec 9:10'],['A pequena cidade','Ec 9:14'],['O sábio esquecido','Ec 9:15'],['As moscas mortas','Ec 10:1']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Tudo quanto fizerdes, fazei-o de todo o coração, como ao Senhor.','Cl 3:23'],['Era desprezado, e o mais indigno entre os homens.','Is 53:3'],['Um pouco de fermento leveda toda a massa.','Gl 5:9']]},
 promessa:{t:'Deus se agrada das obras do seu povo', ref:'Ec 9:7'},
 versiculo:{v:'Tudo quanto te vier à mão para fazer, faze-o conforme as tuas forças', ref:'Ec 9:10'},
 conversa:['Como devemos comer o nosso pão? (Ec 9:7)','O que aconteceu com o sábio pobre? (Ec 9:15)','O que as moscas mortas fazem? (Ec 10:1)'],
 read:'Leiam Eclesiastes 9:7-10 e Colossenses 3:23-24. Perguntem: estou fazendo o meu trabalho com todo o coração?',
 estudo:{
  leitura:'Eclesiastes 9–10; Isaías 53:1-3; 1 Coríntios 10:31; Gálatas 5:7-9; Colossenses 3:17,23-24',
  interpretar:[
   {q:'Qual é a resposta do Pregador à certeza da morte?',
    ops:['Viver com alegria e trabalhar com todas as forças','Viver com medo e deixar de fazer planos para o futuro','Juntar bens para levar consigo quando a morte chegar'],
    com:'Come com alegria o teu pão... tudo quanto te vier à mão para fazer, faze-o conforme as tuas forças (Ec 9:7,10).', refs:'Ec 9:7-10'},
   {q:'O que a parábola do sábio pobre ensina?',
    com:'Que a sabedoria vale mais que a força, mesmo quando não é reconhecida pelos homens (Ec 9:15-18).', refs:'Ec 9:13-18'},
   {q:'O que significa a imagem das moscas mortas?',
    ops:['Que uma pequena tolice estraga muita sabedoria','Que os perfumes caros devem ficar sempre fechados','Que os insetos eram impuros segundo a lei'],
    com:'Assim é, para o famoso em sabedoria e em honra, um pouco de estultícia (Ec 10:1).', refs:'Ec 10:1'}
  ],
  comparar:{t:'trabalhar de todo coração', passagens:[
    {ref:'Ec 9:10', t:'Faze-o conforme as tuas forças.'},
    {ref:'Cl 3:23', t:'Fazei-o de todo o coração, como ao Senhor.'},
    {ref:'1Co 10:31', t:'Fazei tudo para glória de Deus.'}],
   q:'O que essas passagens mostram?',
   com:'Todo trabalho, feito para Deus, ganha sentido e dignidade.'},
  cristo:'O Pregador conta de um sábio pobre que salvou a cidade e foi esquecido. Jesus, sendo rico, se fez pobre por nós (2Co 8:9); salvou o seu povo e foi desprezado e rejeitado (Is 53:3). Mas Deus não o esqueceu: o exaltou soberanamente (Fp 2:9). Nele, o nosso trabalho no Senhor não é vão (1Co 15:58).',
  aplicar:['Escolha uma tarefa e faça-a hoje "com todas as forças", para Deus.','Identifique uma "mosca morta" (pequeno hábito tolo) e livre-se dela.']
 }});

/* ===================== Ec 11–12 ===================== */
CAPS.push({...SALOMAO, id:'ec-06', title:'Eclesiastes 11–12: lembra-te do teu Criador nos dias da tua mocidade', ref:'Ec 11–12',
 scenes:[
  {place:'Lança o teu pão sobre as águas', ref:'Ec 11:1-6', bg:'jordao', cue:'campo', flags:{gente:[{id:'semeador',nm:'Semeador',r:'laC',x:200}]},
   hot:[{n:'pao3',x:300,y:240,label:'Semear sem saber'}], beats:[
    {who:'O Pregador', t:'Lança o teu pão sobre as águas, porque, depois de muitos dias, o acharás.', ref:'Ec 11:1'},
    {game:'lacuna', w:'águas', ops:['pedras','nuvens']},
    {nar:'Pela manhã, semeia a tua semente e, à tarde, não retires a tua mão, porque tu não sabes qual prosperará.', ref:'Ec 11:6'},
    {game:'texto', q:'O que Ec 11:1 aconselha?', ops:['Ser generoso e confiar o resultado a Deus','Guardar tudo para si','Jogar comida fora'], ref:'Ec 11:1-2', tip:'Depois de muitos dias, o acharás.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Antes que venham os maus dias', ref:'Ec 11:9 – 12:7', bg:'campina', cue:'luto', flags:{gente:[{id:'jovem',nm:'Jovem',r:'laC',x:160},{id:'velho',nm:'Velho',k:'old',r:'laA',x:240}]},
   hot:[{n:'velhice',x:300,y:240,label:'O poema da velhice'}], beats:[
    {who:'O Pregador', t:'Lembra-te do teu Criador nos dias da tua mocidade, antes que venham os maus dias, e cheguem os anos dos quais venhas a dizer: não tenho neles contentamento.', ref:'Ec 12:1'},
    {game:'lacuna', w:'Criador', ops:['trabalho','tesouro']},
    {nar:'E o pó volte à terra, como o era, e o espírito volte a Deus, que o deu.', ref:'Ec 12:7'},
    {game:'texto', q:'Quando o jovem deve se lembrar do Criador?', ops:['Nos dias da mocidade, antes dos maus dias','Só na velhice','Quando estiver doente'], ref:'Ec 12:1', tip:'Não deixe para depois.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O fim do discurso', ref:'Ec 12:9-14', bg:'templo', cue:'alianca', flags:{gloria:true, gente:[{...PREG, x:200}]},
   hot:[{n:'pastor2',x:300,y:240,label:'Dadas por um só Pastor'}], beats:[
    {nar:'As palavras dos sábios são como aguilhões e como pregos bem fixados, dadas por um só Pastor.', ref:'Ec 12:11'},
    {who:'O Pregador', t:'De tudo o que se tem ouvido, o fim é: teme a Deus e guarda os seus mandamentos; porque este é o dever de todo homem.', ref:'Ec 12:13'},
    {game:'lacuna', w:'mandamentos', ops:['tesouros','segredos']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Lança o teu pão sobre as águas','Pela manhã, semeia a tua semente','Lembra-te do teu Criador na mocidade','O pó volta à terra, o espírito a Deus','Dadas por um só Pastor','Teme a Deus e guarda os seus mandamentos'], ref:'Ec 11–12', done:'Depois de procurar sentido em tudo debaixo do sol, o Pregador termina olhando para cima: lembra-te do Criador, teme a Deus e guarda os seus mandamentos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Lembra-te do teu Criador nos dias da tua mocidade', ref:'Ec 12:1'}
  ]}
 ],
 notes:{
  pao3:{tipo:'teo', t:'Semear sem saber', p:['"Lança o teu pão sobre as águas" é um chamado à generosidade e à coragem: dar e investir sem garantia, confiando o resultado a Deus (Ec 11:1-2).','Quem espera o tempo perfeito nunca semeia (Ec 11:4). Ninguém sabe qual semente vai brotar, então semeie de manhã e de tarde (Ec 11:6). Paulo: Deus é quem dá o crescimento (1Co 3:6-7).'], src:'Ec 11:1-6; Lc 6:38; 1Co 3:6-7; 2Co 9:6; Gl 6:9.'},
  velhice:{tipo:'teo', t:'O poema da velhice', p:['Ec 12:2-7 descreve a velhice com imagens: os guardas da casa tremem (as mãos), as moedoras param (os dentes), as janelas escurecem (os olhos), o cordão de prata se rompe e o copo de ouro se quebra.','Por isso: lembra-te do Criador enquanto és jovem (Ec 12:1). No fim, o corpo volta ao pó e o espírito volta a Deus, que o deu (Ec 12:7; Gn 2:7; 3:19).'], src:'Gn 2:7; 3:19; Ec 11:9 – 12:7; 2Co 4:16.'},
  pastor2:{tipo:'teo', t:'Dadas por um só Pastor', p:['As palavras dos sábios são como aguilhões que empurram o boi e como pregos firmes; vêm de "um só Pastor" (Ec 12:11), o próprio Deus que guia o seu povo (Sl 23:1; 80:1).','O livro termina olhando acima do sol: teme a Deus e guarda os seus mandamentos, porque Deus trará a juízo toda obra, até as encobertas (Ec 12:13-14).'], src:'Sl 23:1; 80:1; Ec 12:9-14; Jo 10:11; 2Co 5:10.'}
 },
 endTitle:'O fim do discurso', endText:'Lance o seu pão sobre as águas, porque depois de muitos dias você o encontrará. Semeie de manhã e não pare à tarde, porque você não sabe qual semente vai prosperar. Jovem, alegre-se na sua juventude, mas saiba que Deus vai julgar todas as coisas. Lembre-se do seu Criador nos dias da sua juventude, antes que venham os dias difíceis da velhice, quando as mãos tremem, os olhos escurecem e o corpo volta ao pó, e o espírito volta a Deus que o deu. As palavras dos sábios vêm de um só Pastor. Esta é a conclusão de tudo: tema a Deus e guarde os seus mandamentos, porque isso é o dever de todo homem.',
 events:[['Lança o teu pão','Ec 11:1'],['Semeia de manhã','Ec 11:6'],['Lembra-te do teu Criador','Ec 12:1'],['O espírito volta a Deus','Ec 12:7'],['Um só Pastor','Ec 12:11'],['Teme a Deus','Ec 12:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Eu sou o bom Pastor.','Jo 10:11'],['Não nos cansemos de fazer o bem, porque a seu tempo ceifaremos.','Gl 6:9'],['Todos devemos comparecer ante o tribunal de Cristo.','2Co 5:10']]},
 promessa:{t:'O pão lançado sobre as águas será achado', ref:'Ec 11:1'},
 versiculo:{v:'Lembra-te do teu Criador nos dias da tua mocidade', ref:'Ec 12:1'},
 conversa:['O que quer dizer lançar o pão sobre as águas? (Ec 11:1)','Quando devemos lembrar do Criador? (Ec 12:1)','Qual é a conclusão de Eclesiastes? (Ec 12:13)'],
 read:'Leiam Eclesiastes 12:1,13-14 e João 10:11-14. Perguntem: estou me lembrando do meu Criador hoje, e não "depois"?',
 estudo:{
  leitura:'Gênesis 2:7; 3:19; Eclesiastes 11–12; João 10:11-16; 2 Coríntios 4:16-18; 5:10; Gálatas 6:7-10',
  interpretar:[
   {q:'O que significa "lança o teu pão sobre as águas"?',
    ops:['Ser generoso e diligente, confiando o fruto a Deus','Jogar fora o que sobra, para que os peixes não passem fome','Guardar tudo para si, porque o futuro é incerto e perigoso'],
    com:'Lança o teu pão sobre as águas, porque, depois de muitos dias, o acharás (Ec 11:1).', refs:'Ec 11:1-6'},
   {q:'Por que lembrar do Criador na mocidade?',
    com:'Porque os anos difíceis da velhice chegam, e o corpo volta ao pó; a vida com Deus deve começar cedo (Ec 12:1-7).', refs:'Ec 12:1-7'},
   {q:'Qual é a conclusão de todo o livro?',
    ops:['Temer a Deus e guardar os seus mandamentos','Aproveitar tudo hoje, porque amanhã morreremos','Estudar muitos livros até entender a vida'],
    com:'Teme a Deus e guarda os seus mandamentos; porque este é o dever de todo homem (Ec 12:13).', refs:'Ec 12:13-14'}
  ],
  comparar:{t:'o Pastor', passagens:[
    {ref:'Sl 23:1', t:'O Senhor é o meu pastor; nada me faltará.'},
    {ref:'Ec 12:11', t:'Dadas por um só Pastor.'},
    {ref:'Jo 10:11', t:'Eu sou o bom Pastor; o bom Pastor dá a sua vida pelas ovelhas.'}],
   q:'O que essas passagens mostram?',
   com:'O único Pastor que dá a sabedoria de Eclesiastes se revela em Jesus, o bom Pastor.'},
  cristo:'Eclesiastes termina dizendo que as palavras sábias vêm de um só Pastor. Jesus disse: eu sou o bom Pastor (Jo 10:11). Debaixo do sol, tudo parecia um sopro; mas Cristo morreu e ressuscitou, e por isso o nosso trabalho no Senhor não é vão (1Co 15:58). Ele dá sentido eterno à vida que passa, e diante dele estaremos no juízo (2Co 5:10).',
  aplicar:['Faça um ato de generosidade sem esperar retorno (Ec 11:1).','Se você é jovem, separe um tempo diário com Deus agora; se não, ajude um jovem a fazer isso.']
 }});

})();
