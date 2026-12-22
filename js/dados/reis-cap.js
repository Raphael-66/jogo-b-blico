/* 1 Reis capítulo por capítulo, lote 1: Salomão (1Rs 1 – 11). */
window.CAPS = window.CAPS || [];
(function(){
const SAL = {id:'salomao', nm:'Salomão', r:'laB'}, SALJ = {id:'salomao', nm:'Salomão', r:'laB', s:.92, b:false};
const SALV = {id:'salomao', nm:'Salomão', k:'old', r:'laB'}, DAVIV = {id:'davi', nm:'Davi', k:'old', r:'laE'};
const NATA = {id:'nata', nm:'Natã', k:'old', r:'laA'}, BATE = {id:'bateseba', nm:'Bate-Seba', k:'woman', r:'laE'};
const ERA = {era:'salomao', eraName:'Salomão: sabedoria e templo'};

/* ===================== 1Rs 1–2 ===================== */
CAPS.push({...ERA, id:'rs-01', title:'1 Reis 1–2: Salomão no trono', ref:'1Rs 1–2',
 scenes:[
  {place:'Eu reinarei', ref:'1Rs 1:1-10', bg:'campina', cue:'sonho', flags:{gente:[{id:'adonias',nm:'Adonias',r:'laD',x:170},{id:'joabe',nm:'Joabe',r:'laD',x:240}]},
   hot:[{n:'adonias',x:300,y:240,label:'Nunca o tinha contrariado'}], beats:[
    {nar:'O rei Davi era já velho, entrado em dias. Então, Adonias, filho de Hagite, se levantou, dizendo: Eu reinarei. E nunca seu pai o tinha contrariado, dizendo: Por que fizeste assim?', ref:'1Rs 1:1,5-6'},
    {game:'lacuna', w:'reinarei', ops:['lutarei','fugirei']},
    {nar:'Joabe e o sacerdote Abiatar seguiram Adonias. Mas Zadoque, Benaia e o profeta Natã não estavam com ele, e Salomão não foi convidado para a festa.', ref:'1Rs 1:7-10'},
    {game:'texto', q:'Por que Adonias se achou no direito de reinar?', ops:['Era o filho mais velho vivo e o pai nunca o corrigira','Deus o escolhera','Natã o ungira'], ref:'1Rs 1:5-6; 1Cr 22:9-10', tip:'Deus já tinha dito quem reinaria.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Viva o rei Salomão!', ref:'1Rs 1:11-53', bg:'palacio', cue:'alianca', flags:{trono:false, gente:[{...BATE, x:130},{...DAVIV, x:200},{...NATA, x:270}]},
   hot:[{n:'ungido',x:300,y:240,label:'Ungido em Giom'}], beats:[
    {nar:'Natã e Bate-Seba lembraram ao rei o que ele jurara. E Davi respondeu:', ref:'1Rs 1:11-29'},
    {who:'Davi', t:'Salomão, teu filho, reinará depois de mim, e ele se assentará no meu trono, em meu lugar.', ref:'1Rs 1:30'},
    {game:'lacuna', w:'trono', ops:['campo','templo']},
    {nar:'Montaram Salomão na mula do rei e o levaram a Giom. Zadoque, o sacerdote, tomou o vaso do azeite e ungiu a Salomão; tocaram a buzina, e todo o povo disse: Viva o rei Salomão!', ref:'1Rs 1:38-39'},
    {game:'texto', q:'Quem ungiu Salomão?', ops:['Zadoque, o sacerdote, com Natã','Joabe','Adonias'], ref:'1Rs 1:34,39', tip:'O azeite veio do tabernáculo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Esforça-te e sê homem', ref:'1Rs 2', bg:'palacio', cue:'luto', flags:{gente:[{...DAVIV, x:160},{...SALJ, x:240}]},
   hot:[{n:'conselho',x:300,y:240,label:'O caminho de toda a terra'}], beats:[
    {who:'Davi', t:'Eu vou pelo caminho de toda a terra; esforça-te, pois, e sê homem. E guarda a observância do Senhor, teu Deus, para andares nos seus caminhos.', ref:'1Rs 2:2-3'},
    {game:'lacuna', w:'caminhos', ops:['palácios','tesouros']},
    {nar:'E Davi dormiu com seus pais e foi sepultado na Cidade de Davi. E Salomão se assentou no trono de Davi, seu pai; e o seu reino se fortificou sobremaneira.', ref:'1Rs 2:10-12'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Davi envelhece','Adonias diz: eu reinarei','Natã e Bate-Seba falam ao rei','Davi jura: Salomão reinará','Salomão ungido em Giom','Davi dorme com seus pais'], ref:'1Rs 1–2', done:'Os homens tentaram tomar o trono, mas a palavra de Deus a Davi se cumpriu: o filho escolhido se assentou no trono.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Esforça-te, pois, e sê homem. E guarda a observância do Senhor, teu Deus', ref:'1Rs 2:2-3'}
  ]}
 ],
 notes:{
  adonias:{tipo:'hist', t:'Nunca o tinha contrariado', p:['Adonias era o quarto filho de Davi e, com a morte de Amnom e de Absalão, o mais velho vivo (2Sm 3:4). Era bonito como Absalão e fez o mesmo: carros, cavaleiros e cinquenta homens correndo à frente (1Rs 1:5-6).','O texto culpa também o pai: Davi nunca o corrigira (1Rs 1:6). Henry observa que pais indulgentes muitas vezes colhem filhos desobedientes, ansiosos pela herança. E Deus já tinha dito que Salomão seria o rei (1Cr 22:9-10).'], src:'2Sm 3:4; 1Rs 1:5-10; 1Cr 22:9-10; Pv 29:15; Matthew Henry, Comentário sobre 1 Reis 1.'},
  ungido:{tipo:'teo', t:'Ungido em Giom', p:['Natã, o profeta, agiu com sabedoria: avisou Bate-Seba e entrou depois dela para confirmar (1Rs 1:11-27). Davi cumpriu o juramento e mandou ungir Salomão em Giom, a fonte junto a Jerusalém (1Rs 1:28-35).','O povo tocou flautas com tanta alegria que a terra parecia fender-se (1Rs 1:40). Henry diz que todo verdadeiro israelita se alegra com a exaltação do Filho de Davi. Adonias, que desprezara Salomão, passou a temê-lo e agarrou as pontas do altar (1Rs 1:50-53).'], src:'1Rs 1:11-53; Sl 2:6; Matthew Henry, Comentário sobre 1 Reis 1.'},
  conselho:{tipo:'teo', t:'O caminho de toda a terra', p:['As últimas ordens de Davi começam pelo principal: guardar a lei do Senhor, para que o reino prospere e a promessa se cumpra (1Rs 2:2-4; 2Sm 7:12-16). Depois Davi pediu contas de Joabe e de Simei e bondade para os filhos de Barzilai (1Rs 2:5-9).','Salomão firmou o reino: Adonias, que tentou de novo pelo pedido de Abisague, morreu; Abiatar foi afastado do sacerdócio, cumprindo a palavra contra a casa de Eli (1Rs 2:13-27; 1Sm 2:31-35); Joabe e Simei também caíram (1Rs 2:28-46).'], src:'1Sm 2:31-35; 2Sm 7:12-16; 1Rs 2; At 13:36.'}
 },
 endTitle:'Viva o rei Salomão!', endText:'Quando Davi estava velho, Adonias se levantou dizendo: eu reinarei. Mas Deus tinha escolhido Salomão. O profeta Natã e Bate-Seba lembraram o rei do seu juramento, e Davi mandou ungir Salomão em Giom. Tocaram a buzina e o povo gritou: viva o rei Salomão! Antes de morrer, Davi disse ao filho: esforça-te, sê homem e guarda os caminhos do Senhor. Davi dormiu com seus pais, e o reino se firmou nas mãos de Salomão.',
 events:[['Davi envelhece','1Rs 1:1'],['Adonias: eu reinarei','1Rs 1:5'],['Natã e Bate-Seba','1Rs 1:11'],['Salomão ungido em Giom','1Rs 1:39'],['Esforça-te e sê homem','1Rs 2:2'],['O reino se firma','1Rs 2:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Este será grande e será chamado Filho do Altíssimo; e o Senhor Deus lhe dará o trono de Davi, seu pai.','Lc 1:32'],['Davi, no seu tempo, servido conforme a vontade de Deus, dormiu.','At 13:36'],['Pais, não provoqueis a ira a vossos filhos, mas criai-os na doutrina e admoestação do Senhor.','Ef 6:4']]},
 promessa:{t:'Deus cumpre a palavra sobre o trono de Davi', ref:'2Sm 7:12; 1Rs 2:12'},
 versiculo:{v:'Esforça-te, pois, e sê homem. E guarda a observância do Senhor, teu Deus', ref:'1Rs 2:2-3'},
 conversa:['O que Adonias disse? (1Rs 1:5)','O que o povo gritou em Giom? (1Rs 1:39)','Que conselho Davi deu a Salomão? (1Rs 2:2-3)'],
 read:'Leiam 1 Reis 1:28-40 e 2:1-4. Perguntem: que conselho de fé eu gostaria de deixar para a próxima geração?',
 estudo:{
  leitura:'2 Samuel 7:12-16; 1 Reis 1–2; 1 Crônicas 22:6-13; 28:1-10; Lucas 1:30-33',
  interpretar:[
   {q:'Por que Adonias tentou tomar o trono?',
    ops:['Era o mais velho e o pai nunca o corrigira','Era o filho mais novo e tinha sido ungido pelo profeta Natã','Recebeu do pai a promessa de reinar no lugar de Salomão'],
    com:'Nunca seu pai o tinha contrariado (1Rs 1:6). Mas o Senhor já escolhera Salomão (1Cr 22:9-10).', refs:'1Rs 1:5-6; 1Cr 22:9-10'},
   {q:'Quem garantiu que a palavra de Deus fosse cumprida?',
    com:'O profeta Natã agiu com sabedoria, e Davi cumpriu o juramento (1Rs 1:11-30). Deus usa pessoas fiéis para fazer a sua vontade acontecer.', refs:'1Rs 1:11-35'},
   {q:'O que Davi colocou em primeiro lugar nas últimas ordens?',
    ops:['Guardar os caminhos e a lei do Senhor','Aumentar o exército e os muros de Jerusalém','Guardar o ouro do reino para o seu neto'],
    com:'Guarda a observância do Senhor... para que prosperes em tudo quanto fizeres (1Rs 2:3).', refs:'1Rs 2:2-4; Js 1:7-8'}
  ],
  comparar:{t:'o Filho de Davi no trono', passagens:[
    {ref:'1Rs 1:30', t:'Salomão, teu filho, reinará depois de mim.'},
    {ref:'Sl 2:6', t:'Eu, porém, ungi o meu Rei sobre o meu santo monte Sião.'},
    {ref:'Lc 1:32-33', t:'O Senhor Deus lhe dará o trono de Davi... e o seu Reino não terá fim.'}],
   q:'O que essas passagens mostram?',
   com:'O trono de Salomão passou; o trono do Filho de Davi prometido a Maria não terá fim.'},
  cristo:'Muitos quiseram o trono de Davi, mas Deus escolheu o filho da promessa e o ungiu com alegria. Salomão aponta para Jesus, o Filho de Davi que Deus ungiu e a quem deu o trono eterno (Lc 1:32-33). Os inimigos se levantam, mas o Rei escolhido por Deus reina, e quem o recebe se alegra com ele.',
  aplicar:['Que conselho de Davi (1Rs 2:2-3) você quer viver esta semana?','Se você cuida de alguém mais novo, pense numa correção amorosa que tem evitado.']
 }});

/* ===================== 1Rs 3:1-15 ===================== */
CAPS.push({...ERA, id:'rs-02', title:'1 Reis 3: Salomão pede sabedoria', ref:'1Rs 3:1-15',
 scenes:[
  {place:'Gibeom', ref:'1Rs 3:1-4', bg:'gibeom', cue:'alianca', flags:{fumaca:true, gente:[{...SALJ, x:200}]},
   hot:[{n:'gibeom',x:300,y:240,label:'O grande alto'}], beats:[
    {nar:'E Salomão amava ao Senhor, andando nos estatutos de Davi, seu pai. Foi o rei a Gibeom para sacrificar ali, porque aquele era o grande alto; mil holocaustos sacrificou Salomão naquele altar.', ref:'1Rs 3:3-4'},
    {game:'lacuna', w:'amava', ops:['temia','esquecia']},
    {game:'texto', q:'Por que Salomão foi a Gibeom?', ops:['Para adorar: ali estava o tabernáculo e o altar de bronze','Para lutar contra os gibeonitas','Para buscar uma esposa'], ref:'1Rs 3:4; 2Cr 1:3-6', tip:'Crônicas explica o que havia em Gibeom.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pede o que quiseres', ref:'1Rs 3:5-9', bg:'ceu', cue:'sonho', flags:{gente:[{...SALJ, x:200}]},
   hot:[{n:'pedido',x:300,y:240,label:'Um coração entendido'}], beats:[
    {who:'O Senhor', t:'Pede o que quiseres que te dê.', ref:'1Rs 3:5'},
    {who:'Salomão', t:'Sou ainda menino pequeno; nem sei como sair, nem como entrar. A teu servo, pois, dá um coração entendido para julgar a teu povo, para que prudentemente discirna entre o bem e o mal.', ref:'1Rs 3:7,9'},
    {game:'lacuna', w:'entendido', ops:['rico','valente']},
    {game:'texto', q:'O que Salomão pediu?', ops:['Um coração entendido para julgar o povo','Riquezas e vida longa','A morte dos inimigos'], ref:'1Rs 3:9', tip:'Ele pensou no povo que ia governar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Até o que não pediste', ref:'1Rs 3:10-15', bg:'santuario', cue:'alianca', flags:{arca:true, gloria:true, gente:[{...SALJ, x:110}]},
   hot:[{n:'resposta',x:300,y:240,label:'Pareceu boa aos olhos do Senhor'}], beats:[
    {nar:'E esta palavra pareceu boa aos olhos do Senhor, que Salomão pedisse esta coisa.', ref:'1Rs 3:10'},
    {who:'O Senhor', t:'Eis que te dei um coração tão sábio e entendido, que antes de ti teu igual não houve. E também até o que não pediste te dei: assim riquezas como glória.', ref:'1Rs 3:12-13'},
    {game:'lacuna', w:'pediste', ops:['guardaste','ganhaste']},
    {nar:'E acordou Salomão, e eis que era sonho. E foi a Jerusalém, e pôs-se perante a arca do concerto do Senhor, e ofereceu holocaustos, e fez um banquete a todos os seus servos.', ref:'1Rs 3:15'},
    {game:'classificar', prompt:'Salomão pediu ou Deus deu sem ele pedir?', cats:['Pediu','Deus deu além'], ref:'1Rs 3:9-13', done:'Salomão pediu sabedoria para servir; Deus deu isso e muito mais.', items:[
      {t:'Coração entendido', c:'Pediu', ref:'1Rs 3:9'},
      {t:'Discernir entre o bem e o mal', c:'Pediu', ref:'1Rs 3:9'},
      {t:'Riquezas', c:'Deus deu além', ref:'1Rs 3:13'},
      {t:'Glória entre os reis', c:'Deus deu além', ref:'1Rs 3:13'},
      {t:'Vida longa, se andasse nos caminhos de Deus', c:'Deus deu além', ref:'1Rs 3:14'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'A teu servo, pois, dá um coração entendido para julgar a teu povo', ref:'1Rs 3:9'}
  ]}
 ],
 notes:{
  gibeom:{tipo:'hist', t:'O grande alto', p:['Ainda não havia templo, e o povo sacrificava nos altos (1Rs 3:2). Em Gibeom estavam o tabernáculo de Moisés e o altar de bronze; a arca estava em Jerusalém, na tenda que Davi armara (2Cr 1:3-5).','Salomão começou bem: amava o Senhor e andava nos estatutos de Davi (1Rs 3:3). O texto já deixa uma sombra: o casamento com a filha de Faraó e os altos (1Rs 3:1-3), pontos que pesarão no fim da sua vida (1Rs 11).'], src:'1Rs 3:1-4; 2Cr 1:2-6; Dt 12:13-14.'},
  pedido:{tipo:'teo', t:'Um coração entendido', p:['Deus abriu a porta: pede o que quiseres (1Rs 3:5). Salomão começou lembrando a fidelidade de Deus a Davi e reconheceu a própria pequenez: sou menino pequeno (1Rs 3:6-7).','O pedido foi literalmente "um coração que ouve" para julgar o povo de Deus (1Rs 3:9). Henry observa que fazer tal escolha dormindo, quando a razão está menos ativa, mostra que ela veio da graça de Deus.'], src:'1Rs 3:5-9; Pv 2:6; Tg 1:5; Matthew Henry, Comentário sobre 1 Reis 3.'},
  resposta:{tipo:'teo', t:'Pareceu boa aos olhos do Senhor', p:['Deus se agradou porque Salomão não pediu vida longa, riquezas nem a morte dos inimigos (1Rs 3:10-11). Henry resume: Salomão recebeu sabedoria porque a pediu, e riquezas porque não as pediu.','A promessa de vida longa veio com condição: se andares nos meus caminhos (1Rs 3:14). Jesus ensinou o mesmo princípio: buscai primeiro o Reino de Deus, e todas essas coisas vos serão acrescentadas (Mt 6:33).'], src:'1Rs 3:10-15; Mt 6:33; Ef 3:20; Matthew Henry, Comentário sobre 1 Reis 3.'}
 },
 endTitle:'Um coração entendido', endText:'Salomão amava o Senhor e foi adorar em Gibeom, onde estava o altar. Ali, de noite, o Senhor lhe apareceu em sonho e disse: pede o que quiseres. Salomão reconheceu que era como um menino pequeno e pediu um coração entendido para julgar o povo e discernir entre o bem e o mal. Deus se agradou e deu sabedoria como ninguém tivera, e ainda o que ele não pediu: riquezas e glória. Salomão acordou e foi adorar diante da arca em Jerusalém.',
 events:[['Salomão amava ao Senhor','1Rs 3:3'],['Mil holocaustos em Gibeom','1Rs 3:4'],['Pede o que quiseres','1Rs 3:5'],['Sou menino pequeno','1Rs 3:7'],['Um coração entendido','1Rs 3:9'],['Até o que não pediste','1Rs 3:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E, se algum de vós tem falta de sabedoria, peça-a a Deus, que a todos dá liberalmente.','Tg 1:5'],['Buscai primeiro o Reino de Deus, e a sua justiça, e todas essas coisas vos serão acrescentadas.','Mt 6:33'],['Cristo, o qual para nós foi feito por Deus sabedoria.','1Co 1:30']]},
 promessa:{t:'Deus dá sabedoria a quem pede', ref:'1Rs 3:12; Tg 1:5'},
 versiculo:{v:'A teu servo, pois, dá um coração entendido para julgar a teu povo', ref:'1Rs 3:9'},
 conversa:['O que Deus disse a Salomão em sonho? (1Rs 3:5)','O que Salomão pediu? (1Rs 3:9)','O que Deus deu além do que ele pediu? (1Rs 3:13)'],
 read:'Leiam 1 Reis 3:5-14 e Tiago 1:5. Perguntem: se Deus me dissesse "pede o que quiseres", o que eu pediria?',
 estudo:{
  leitura:'1 Reis 3:1-15; 2 Crônicas 1:1-12; Provérbios 2:1-6; Mateus 6:33; 1 Coríntios 1:24,30; Tiago 1:5-8',
  interpretar:[
   {q:'Por que Salomão pediu sabedoria?',
    ops:['Reconheceu que era pequeno diante de uma tarefa grande','Queria ser mais famoso do que os reis das outras nações vizinhas','Já tinha riqueza e vida longa e só lhe faltava ser sábio'],
    com:'Sou ainda menino pequeno... quem poderia julgar a este teu tão grande povo? (1Rs 3:7-9).', refs:'1Rs 3:7-9'},
   {q:'Por que o pedido agradou a Deus?',
    com:'Porque Salomão não pediu para si vida longa, riquezas ou vingança, mas entendimento para servir o povo de Deus (1Rs 3:10-11).', refs:'1Rs 3:10-12'},
   {q:'Que condição veio junto com a promessa?',
    ops:['Andar nos caminhos de Deus como Davi','Vencer todos os inimigos em sete anos','Construir um templo em cada tribo'],
    com:'Se andares nos meus caminhos... prolongarei os teus dias (1Rs 3:14).', refs:'1Rs 3:14; 9:4'}
  ],
  comparar:{t:'pedir sabedoria', passagens:[
    {ref:'1Rs 3:9', t:'Dá um coração entendido para julgar a teu povo.'},
    {ref:'Pv 2:6', t:'O Senhor dá a sabedoria, e da sua boca vem o conhecimento e o entendimento.'},
    {ref:'Tg 1:5', t:'Se algum de vós tem falta de sabedoria, peça-a a Deus.'}],
   q:'O que essas passagens mostram?',
   com:'A sabedoria vem de Deus, e ele a dá a quem pede com humildade.'},
  cristo:'Salomão recebeu sabedoria como presente, mas no fim da vida se desviou. Jesus é a própria sabedoria de Deus (1Co 1:24): nele estão escondidos todos os tesouros da sabedoria (Cl 2:3). Quem está em Cristo tem acesso a essa sabedoria, porque ele "para nós foi feito por Deus sabedoria" (1Co 1:30).',
  aplicar:['Peça hoje a Deus sabedoria para uma decisão concreta que você precisa tomar.','Pense: o que eu peço a Deus mostra o que está no meu coração?']
 }});

/* ===================== 1Rs 3:16 – 4:34 ===================== */
CAPS.push({...ERA, id:'rs-03', title:'1 Reis 3–4: o juízo de Salomão e a glória do reino', ref:'1Rs 3:16 – 4:34',
 scenes:[
  {place:'Duas mulheres', ref:'1Rs 3:16-22', bg:'palacio', cue:'sonho', flags:{gente:[{id:'mae',nm:'A mãe',k:'woman',r:'laC',x:130},{...SAL, x:200},{id:'outra',nm:'A outra',k:'woman',r:'laD',x:270}]},
   hot:[{n:'mulheres',x:300,y:240,label:'Sem testemunhas'}], beats:[
    {nar:'Vieram duas mulheres ao rei. Moravam na mesma casa, e cada uma tivera um filho. O filho de uma morreu de noite, e ela trocou os meninos enquanto a outra dormia.', kid:'Vieram duas mulheres ao rei. Moravam na mesma casa e cada uma tinha um bebê. Um dos bebês morreu de noite, e as duas diziam que o bebê vivo era o seu.', ref:'1Rs 3:16-21'},
    {who:'A outra mulher', t:'Não, mas o vivo é meu filho, e teu filho, o morto.', ref:'1Rs 3:22'},
    {game:'lacuna', w:'vivo', ops:['rei','pai']},
    {game:'texto', q:'Por que o caso era difícil?', ops:['Não havia testemunhas, só a palavra de uma contra a outra','O rei não conhecia a lei','As mulheres eram estrangeiras'], ref:'1Rs 3:18', tip:'Ninguém mais estava na casa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Trazei-me uma espada', ref:'1Rs 3:23-28', bg:'palacio', cue:'alianca', flags:{gente:[{id:'mae',nm:'A mãe',k:'woman',r:'laC',x:130},{...SAL, x:200},{id:'outra',nm:'A outra',k:'woman',r:'laD',x:270}]},
   hot:[{n:'juizo',x:300,y:240,label:'Esta é sua mãe'}], beats:[
    {who:'Salomão', t:'Trazei-me uma espada. Dividi em duas partes o menino vivo e dai metade a uma e metade a outra.', ref:'1Rs 3:24-25'},
    {who:'A mãe do menino', t:'Ah! senhor meu, dai-lhe o menino vivo e por modo nenhum o mateis.', ref:'1Rs 3:26'},
    {game:'lacuna', w:'mateis', ops:['guardeis','leveis']},
    {nar:'Porém a outra dizia: nem teu nem meu seja; dividi-o. O rei disse: dai a esta o menino vivo, porque esta é sua mãe. E todo o Israel temeu o rei, porque viram que havia nele a sabedoria de Deus, para fazer justiça.', ref:'1Rs 3:26-28'},
    {game:'quem', ops:['Salomão','A mãe do menino','A outra mulher'], ref:'1Rs 3:22-27', done:'O amor verdadeiro preferiu perder o filho a vê-lo morrer, e a sabedoria de Deus revelou a verdade.', items:[
      {t:'Trazei-me uma espada.', who:'Salomão', ref:'1Rs 3:24'},
      {t:'Dai-lhe o menino vivo e por modo nenhum o mateis.', who:'A mãe do menino', ref:'1Rs 3:26'},
      {t:'Nem teu nem meu seja; dividi-o.', who:'A outra mulher', ref:'1Rs 3:26'},
      {t:'Esta é sua mãe.', who:'Salomão', ref:'1Rs 3:27'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Debaixo da sua videira', ref:'1Rs 4', bg:'escol', cue:'campo', flags:{cacho:true, gente:[{id:'povo',nm:'Israelita',r:'laC',x:150},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:250}]},
   hot:[{n:'gloria-reino',x:300,y:240,label:'Como a areia do mar'}], beats:[
    {nar:'E habitavam Judá e Israel seguros, cada um debaixo da sua videira e debaixo da sua figueira, desde Dã até Berseba, todos os dias de Salomão.', ref:'1Rs 4:25'},
    {game:'lacuna', w:'figueira', ops:['tenda','muralha']},
    {nar:'E deu Deus a Salomão sabedoria, e muitíssimo entendimento, e largueza de coração, como a areia que está na praia do mar. E disse três mil provérbios, e foram os seus cânticos mil e cinco.', ref:'1Rs 4:29,32'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Duas mulheres vêm ao rei','O vivo é meu filho!','Trazei-me uma espada','Dai-lhe o menino vivo!','Esta é sua mãe','Israel teme o rei'], ref:'1Rs 3:16-28', done:'A sabedoria que Deus deu em Gibeom apareceu num caso real, para fazer justiça a uma mãe.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Viram que havia nele a sabedoria de Deus, para fazer justiça', ref:'1Rs 3:28'}
  ]}
 ],
 notes:{
  mulheres:{tipo:'hist', t:'Sem testemunhas', p:['As duas mulheres eram prostitutas, gente sem posição, e mesmo assim tiveram acesso ao rei (1Rs 3:16). O caso não tinha testemunhas: estavam sozinhas na casa (1Rs 3:18).','Era exatamente o tipo de causa para a qual Salomão pedira "um coração entendido para julgar" (1Rs 3:9). O texto coloca o caso logo depois do sonho, como prova de que Deus cumpriu o que prometeu.'], src:'Dt 1:17; 1Rs 3:9,16-22; Sl 72:1-4.'},
  juizo:{tipo:'teo', t:'Esta é sua mãe', p:['A ordem da espada não era crueldade, mas um teste: Henry observa que a sinceridade da mãe seria provada quando o filho estivesse em perigo. O amor verdadeiro preferiu perder o filho a vê-lo morrer (1Rs 3:26).','Todo Israel percebeu que havia nele a sabedoria de Deus para fazer justiça (1Rs 3:28). A sabedoria bíblica não é só saber muito; é enxergar o coração e fazer o que é justo.'], src:'1Rs 3:23-28; Pv 20:5; Hb 4:12; Matthew Henry, Comentário sobre 1 Reis 3.'},
  'gloria-reino':{tipo:'hist', t:'Como a areia do mar', p:['O capítulo 4 lista os oficiais, os doze intendentes e as provisões do palácio (1Rs 4:1-28). Judá e Israel eram numerosos como a areia do mar, comiam, bebiam e se alegravam (1Rs 4:20), como Deus prometera a Abraão (Gn 22:17).','A sabedoria de Salomão incluía provérbios, cânticos e o estudo das plantas e dos animais (1Rs 4:32-33). Muitos dos seus provérbios estão no livro de Provérbios, e o Cântico dos Cânticos leva o seu nome (Pv 1:1; Ct 1:1).'], src:'Gn 22:17; 1Rs 4; Pv 1:1; 10:1; Ct 1:1; Mq 4:4.'}
 },
 endTitle:'A sabedoria de Deus para fazer justiça', endText:'Duas mulheres vieram ao rei Salomão, e cada uma dizia que o bebê vivo era seu. Não havia testemunhas. Salomão mandou trazer uma espada e dividir o menino. A mãe verdadeira gritou: não o mateis, dai-o a ela! A outra disse: dividi-o. Salomão disse: esta é a mãe. Todo Israel viu que havia nele a sabedoria de Deus para fazer justiça. No reino de Salomão havia paz: cada um vivia debaixo da sua videira e da sua figueira, e Salomão disse três mil provérbios.',
 events:[['Duas mulheres diante do rei','1Rs 3:16'],['O vivo é meu filho','1Rs 3:22'],['Trazei-me uma espada','1Rs 3:24'],['Esta é sua mãe','1Rs 3:27'],['Debaixo da videira e da figueira','1Rs 4:25'],['Três mil provérbios','1Rs 4:32']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ele não julgará segundo a vista dos seus olhos.','Is 11:3'],['Eis que está aqui quem é mais do que Salomão.','Mt 12:42'],['Ninguém tem maior amor do que este: de dar alguém a sua vida pelos seus amigos.','Jo 15:13']]},
 promessa:{t:'A sabedoria de Deus faz justiça', ref:'1Rs 3:28'},
 versiculo:{v:'Viram que havia nele a sabedoria de Deus, para fazer justiça', ref:'1Rs 3:28'},
 conversa:['Por que as duas mulheres vieram ao rei? (1Rs 3:16-22)','Como Salomão descobriu a mãe verdadeira? (1Rs 3:24-27)','Como o povo vivia no reino de Salomão? (1Rs 4:25)'],
 read:'Leiam 1 Reis 3:16-28. Perguntem: como o amor verdadeiro aparece quando alguém está em perigo?',
 estudo:{
  leitura:'1 Reis 3:16 – 4:34; Salmo 72:1-4; Provérbios 1:1-7; Isaías 11:1-5; Mateus 12:42',
  interpretar:[
   {q:'Como Salomão descobriu a verdade?',
    ops:['Revelou o coração da mãe com um teste','Perguntou aos vizinhos quem tinha visto o parto','Pediu a Urim que apontasse a mãe verdadeira'],
    com:'O amor da mãe se moveu pelo filho (1Rs 3:26). Henry: a sinceridade da mãe seria provada quando o filho estivesse em perigo.', refs:'1Rs 3:23-27'},
   {q:'O que o povo entendeu com esse julgamento?',
    com:'Que havia nele a sabedoria de Deus, para fazer justiça (1Rs 3:28): o sonho de Gibeom tinha se cumprido.', refs:'1Rs 3:9-12,28'},
   {q:'O que a paz do reino lembra?',
    ops:['As promessas a Abraão e a paz do Reino messiânico','O tempo do deserto e a paz que veio depois da morte de Moisés','A vida no Egito e a paz de José com todos os seus irmãos'],
    com:'Numerosos como a areia do mar (1Rs 4:20; Gn 22:17); cada um debaixo da sua videira (1Rs 4:25; Mq 4:4).', refs:'Gn 22:17; 1Rs 4:20-25; Mq 4:4'}
  ],
  comparar:{t:'o rei que julga com justiça', passagens:[
    {ref:'1Rs 3:28', t:'Havia nele a sabedoria de Deus, para fazer justiça.'},
    {ref:'Sl 72:4', t:'Julgará os aflitos do povo, salvará os filhos do necessitado.'},
    {ref:'Is 11:3-4', t:'Não julgará segundo a vista dos seus olhos... mas julgará com justiça os pobres.'}],
   q:'O que essas passagens mostram?',
   com:'O rei sábio defende os fracos; o Rei messiânico fará isso perfeitamente.'},
  cristo:'Salomão viu o coração de uma mãe e fez justiça. Jesus é "mais do que Salomão" (Mt 12:42): ele conhece todos os corações (Jo 2:25) e julga com justiça perfeita (Is 11:3-4). E, como a mãe que preferiu perder para salvar o filho, ele foi além: deu a própria vida para que nós vivêssemos.',
  aplicar:['Quando houver uma disputa em casa, peça a Deus sabedoria antes de decidir.','Pense em alguém fraco ou sem voz que você pode defender esta semana.']
 }});

/* ===================== 1Rs 5–7 ===================== */
CAPS.push({...ERA, id:'rs-04', title:'1 Reis 5–7: a construção do templo', ref:'1Rs 5–7',
 scenes:[
  {place:'Cedros do Líbano', ref:'1Rs 5', bg:'mar', cue:'campo', flags:{gente:[{...SAL, x:160},{id:'hirao',nm:'Hirão',r:'laA',x:240}]},
   hot:[{n:'hirao',x:300,y:240,label:'Hirão, rei de Tiro'}], beats:[
    {who:'Salomão', t:'Eis que intento edificar uma casa ao nome do Senhor, meu Deus, como falou o Senhor a Davi, meu pai.', ref:'1Rs 5:5'},
    {game:'lacuna', w:'casa', ops:['cidade','torre']},
    {nar:'Hirão, rei de Tiro, que sempre amara a Davi, mandou madeira de cedro e de faia do Líbano; seus servos a levaram ao mar em jangadas. E Salomão lhe dava trigo e azeite, ano após ano.', ref:'1Rs 5:1,8-11'},
    {game:'texto', q:'De onde veio a madeira do templo?', ops:['Dos cedros do Líbano, enviada por Hirão','Do deserto do Sinai','Do Egito'], ref:'1Rs 5:6-10', tip:'Um rei estrangeiro ajudou a edificar a casa de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Nem martelo nem machado', ref:'1Rs 6:1-10', bg:'templo', cue:'alianca', flags:{construcao:true, gente:[{...SAL, x:200}]},
   hot:[{n:'silencio',x:300,y:240,label:'Pedras preparadas'}], beats:[
    {nar:'No ano de quatrocentos e oitenta, depois de saírem os filhos de Israel do Egito, no quarto ano do reinado de Salomão, começou ele a edificar a casa do Senhor.', ref:'1Rs 6:1'},
    {game:'lacuna', w:'Egito', ops:['Ur','Babel']},
    {nar:'E edificava-se a casa com pedras preparadas; de maneira que nem martelo, nem machado, nem nenhum outro instrumento de ferro se ouviu na casa quando a edificavam.', ref:'1Rs 6:7'},
    {game:'texto', q:'Por que não se ouvia martelo no templo?', ops:['As pedras vinham preparadas da pedreira','Era proibido trabalhar','Usavam só madeira'], ref:'1Rs 6:7', tip:'O trabalho barulhento ficava longe.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Habitarei no meio deles', ref:'1Rs 6:11 – 7:51', bg:'templo', cue:'alianca', flags:{gente:[{...SAL, x:200}]},
   hot:[{n:'colunas',x:300,y:240,label:'Jaquim e Boaz'}], beats:[
    {who:'O Senhor', t:'Quanto a esta casa que tu edificas, se andares nos meus estatutos, confirmarei para contigo a minha palavra. E habitarei no meio dos filhos de Israel e não desampararei o meu povo de Israel.', ref:'1Rs 6:12-13'},
    {game:'lacuna', w:'desampararei', ops:['esquecerei','julgarei']},
    {nar:'Levantou a coluna direita e chamou o seu nome Jaquim; e levantou a coluna esquerda e chamou o seu nome Boaz. Em sete anos, a casa foi acabada.', ref:'1Rs 6:38; 7:21'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Salomão decide edificar a casa','Hirão envia os cedros','Começa a obra no quarto ano','Pedras preparadas, sem martelo','Deus promete habitar no meio do povo','As colunas Jaquim e Boaz'], ref:'1Rs 5–7', done:'O templo era a casa onde Deus prometera habitar no meio do seu povo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E habitarei no meio dos filhos de Israel e não desampararei o meu povo de Israel', ref:'1Rs 6:13'}
  ]}
 ],
 notes:{
  hirao:{tipo:'hist', t:'Hirão, rei de Tiro', p:['Tiro, na costa do Líbano, era o grande porto fenício, famoso pelos cedros e pelos artesãos. Hirão já ajudara Davi a construir o palácio (2Sm 5:11) e fez aliança com Salomão (1Rs 5:12).','Os cedros desciam ao mar em jangadas até um porto de Israel (1Rs 5:9; 2Cr 2:16). Davi tinha preparado muito material, mas Deus dissera que o filho, homem de paz, edificaria a casa (1Cr 22:7-10).'], src:'2Sm 5:11; 7:12-13; 1Rs 5; 1Cr 22:7-10; 2Cr 2.'},
  silencio:{tipo:'teo', t:'Pedras preparadas', p:['A data liga o templo ao Êxodo: 480 anos depois da saída do Egito (1Rs 6:1). O Deus que tirou o povo do Egito para habitar com ele agora teria uma casa fixa (Êx 15:17; 25:8).','As pedras eram lavradas na pedreira, e no lugar santo não se ouvia ferro (1Rs 6:7). Henry tira a lição: a obra de Deus deve ser feita com muito cuidado e pouco barulho; assim o Reino de Deus cresce em silêncio no coração.'], src:'Êx 15:17; 25:8; 1Rs 6:1-10; 1Pe 2:5; Matthew Henry, Comentário sobre 1 Reis 6.'},
  colunas:{tipo:'teo', t:'Jaquim e Boaz', p:['No meio da obra, Deus lembrou o essencial: o templo não garantia nada por si; a bênção dependia de andar nos seus caminhos (1Rs 6:11-13). O interior era todo coberto de ouro, com querubins, palmas e flores, como um jardim (1Rs 6:29-35).','Hirão, o artífice de bronze, fez as duas colunas da entrada: Jaquim ("ele estabelece") e Boaz ("nele há força") (1Rs 7:13-22), e o mar de fundição sobre doze bois (1Rs 7:23-26). O templo levou sete anos; o palácio de Salomão, treze (1Rs 6:38; 7:1).'], src:'1Rs 6:11-38; 7; 2Cr 3–4.'}
 },
 endTitle:'A casa do Senhor', endText:'Salomão decidiu edificar uma casa ao nome do Senhor, como Deus prometera a Davi. Hirão, rei de Tiro, mandou cedros do Líbano pelo mar. No ano 480 depois da saída do Egito, começou a obra. As pedras vinham preparadas, e não se ouvia martelo nem machado no templo. Deus disse a Salomão: se andares nos meus caminhos, habitarei no meio do meu povo e não o desampararei. Na entrada ficaram as colunas Jaquim e Boaz, e em sete anos a casa ficou pronta.',
 events:[['Edificarei uma casa ao Senhor','1Rs 5:5'],['Os cedros de Hirão','1Rs 5:10'],['480 anos depois do Egito','1Rs 6:1'],['Nem martelo nem machado','1Rs 6:7'],['Habitarei no meio deles','1Rs 6:13'],['Jaquim e Boaz','1Rs 7:21']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Vós também, como pedras vivas, sois edificados casa espiritual.','1Pe 2:5'],['Não sabeis vós que sois o templo de Deus e que o Espírito de Deus habita em vós?','1Co 3:16'],['Derribai este templo, e em três dias o levantarei. Mas ele falava do templo do seu corpo.','Jo 2:19,21']]},
 promessa:{t:'Deus habita no meio do seu povo', ref:'1Rs 6:13'},
 versiculo:{v:'E habitarei no meio dos filhos de Israel e não desampararei o meu povo de Israel', ref:'1Rs 6:13'},
 conversa:['O que Salomão decidiu fazer? (1Rs 5:5)','Por que não se ouvia martelo no templo? (1Rs 6:7)','O que Deus prometeu sobre a casa? (1Rs 6:13)'],
 read:'Leiam 1 Reis 6:7-14 e 1 Pedro 2:4-5. Perguntem: como Deus está "preparando" a minha vida como uma pedra viva?',
 estudo:{
  leitura:'Êxodo 25:8-9; 1 Reis 5–7; 1 Crônicas 22:6-10; 2 Crônicas 2–4; João 2:18-22; 1 Pedro 2:4-6',
  interpretar:[
   {q:'Por que Salomão, e não Davi, edificou o templo?',
    ops:['Deus disse que o filho, homem de paz, o edificaria','Davi se recusou a edificar, porque achava a obra cara demais','Salomão era mais velho e já tinha experiência com templos'],
    com:'Tu és homem de guerra... teu filho... edificará casa ao meu nome (1Cr 22:8-10; 1Rs 5:3-5).', refs:'1Rs 5:3-5; 1Cr 22:8-10'},
   {q:'O que a ausência de barulho no templo ensina?',
    com:'As pedras eram preparadas longe e encaixadas no lugar (1Rs 6:7). Henry: a obra de Deus se faz com muito cuidado e pouco barulho.', refs:'1Rs 6:7; 1Pe 2:5'},
   {q:'O que Deus disse no meio da construção?',
    ops:['Que a sua presença dependia de andar nos seus caminhos','Que ele moraria ali para sempre, mesmo se o rei o abandonasse','Que a obra devia parar até chegar mais ouro da terra de Ofir'],
    com:'Se andares nos meus estatutos... habitarei no meio dos filhos de Israel (1Rs 6:12-13).', refs:'1Rs 6:11-13'}
  ],
  comparar:{t:'a casa de Deus', passagens:[
    {ref:'1Rs 6:13', t:'Habitarei no meio dos filhos de Israel.'},
    {ref:'Jo 2:21', t:'Ele falava do templo do seu corpo.'},
    {ref:'1Pe 2:5', t:'Vós também, como pedras vivas, sois edificados casa espiritual.'}],
   q:'O que essas passagens mostram?',
   com:'O templo apontava para Jesus, o verdadeiro lugar onde Deus habita com os homens, e para a igreja, edificada nele com pedras vivas.'},
  cristo:'O templo de Salomão era o lugar onde Deus prometeu habitar no meio do povo. Jesus disse que o seu corpo era o templo (Jo 2:19-21): nele, Deus veio habitar entre nós (Jo 1:14). E, unidos a Cristo, os crentes são pedras vivas, preparadas por Deus, edificadas numa casa onde o Espírito habita (1Pe 2:5; Ef 2:20-22).',
  aplicar:['Que "pedra" da sua vida Deus está lapidando agora, longe dos olhos dos outros?','Sirva na igreja esta semana com cuidado e sem barulho, como as pedras do templo.']
 }});

/* ===================== 1Rs 8 ===================== */
CAPS.push({...ERA, id:'rs-05', title:'1 Reis 8: a glória enche a casa', ref:'1Rs 8',
 scenes:[
  {place:'A arca no seu lugar', ref:'1Rs 8:1-9', bg:'santuario', cue:'alianca', flags:{arca:true, veu:false, gente:[{id:'sacerdote',nm:'Sacerdote',r:'laA',x:110},{id:'sacerdote',nm:'Sacerdote',r:'laA',x:290}]},
   hot:[{n:'arca',x:300,y:240,label:'Só as duas tábuas'}], beats:[
    {nar:'Os sacerdotes levaram a arca do concerto do Senhor ao seu lugar, ao oráculo da casa, à santidade das santidades, até debaixo das asas dos querubins. Na arca nada havia, senão só as duas tábuas de pedra que Moisés ali pusera junto a Horebe.', ref:'1Rs 8:6,9'},
    {game:'lacuna', w:'tábuas', ops:['coroas','espadas']},
    {game:'texto', q:'O que havia dentro da arca?', ops:['As duas tábuas de pedra da lei','O ouro de Salomão','A espada de Golias'], ref:'1Rs 8:9', tip:'O que Moisés pôs ali no Horebe.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A nuvem', ref:'1Rs 8:10-21', bg:'templo', cue:'alianca', flags:{gloria:true, gente:[{id:'sacerdote',nm:'Sacerdote',r:'laA',x:150,ex:'teme'},{...SAL, x:250}]},
   hot:[{n:'nuvem',x:300,y:240,label:'A glória do Senhor'}], beats:[
    {nar:'E sucedeu que, saindo os sacerdotes do santuário, uma nuvem encheu a Casa do Senhor. E não podiam ter-se em pé os sacerdotes para ministrar, por causa da nuvem, porque a glória do Senhor enchera a Casa do Senhor.', ref:'1Rs 8:10-11'},
    {game:'lacuna', w:'nuvem', ops:['fumaça','multidão']},
    {game:'texto', q:'Por que os sacerdotes não podiam ficar de pé?', ops:['A glória do Senhor enchera a casa','O templo estava escuro','Estavam cansados'], ref:'1Rs 8:11', tip:'Como no tabernáculo, no deserto.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ouve e perdoa', ref:'1Rs 8:22-66', bg:'templo', cue:'alianca', flags:{sacrificio:true, gente:[{...SAL, x:200}]},
   hot:[{n:'oracao',x:300,y:240,label:'O céu dos céus'}], beats:[
    {who:'Salomão', t:'Mas, na verdade, habitaria Deus na terra? Eis que os céus e até o céu dos céus te não poderiam conter, quanto menos esta casa que eu tenho edificado.', ref:'1Rs 8:27'},
    {who:'Salomão', t:'Ouve, pois, a súplica do teu servo e do teu povo de Israel, quando orarem neste lugar; também ouve tu no lugar da tua habitação, nos céus; ouve também e perdoa.', ref:'1Rs 8:30'},
    {game:'lacuna', w:'perdoa', ops:['julga','esquece']},
    {nar:'Bendito seja o Senhor, que deu repouso ao seu povo de Israel; nem uma só palavra caiu de todas as suas boas palavras.', ref:'1Rs 8:56'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['A arca é levada ao Santo dos Santos','A nuvem enche a casa','Os sacerdotes não podem ministrar','Salomão ora com as mãos estendidas','Ouve e perdoa','Nem uma palavra caiu'], ref:'1Rs 8', done:'Deus encheu a casa com a sua glória, e Salomão pediu que ali fosse lugar de oração e perdão para Israel e para os estrangeiros.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Nem uma só palavra caiu de todas as suas boas palavras', ref:'1Rs 8:56'}
  ]}
 ],
 notes:{
  arca:{tipo:'hist', t:'Só as duas tábuas', p:['A dedicação foi na festa do sétimo mês, a festa dos Tabernáculos (1Rs 8:2). A arca subiu da Cidade de Davi ao templo, e se sacrificaram ovelhas e bois sem conta (1Rs 8:1-5).','No centro de tudo estava a lei de Deus: dentro da arca, só as tábuas do concerto (1Rs 8:9; Dt 10:5). Sobre ela, as asas dos querubins cobriam o propiciatório, o lugar do sangue da expiação (Êx 25:17-22).'], src:'Êx 25:17-22; Lv 23:34; Dt 10:1-5; 1Rs 8:1-9; Hb 9:4-5.'},
  nuvem:{tipo:'teo', t:'A glória do Senhor', p:['A mesma nuvem que encheu o tabernáculo no deserto encheu o templo (Êx 40:34-35; 1Rs 8:10-11). Deus mostrava que aceitava a casa como sua. Henry nota que Salomão encorajou os sacerdotes, espantados com a nuvem escura: o Senhor dissera que habitaria na escuridão (1Rs 8:12).','A glória aparece como nuvem e luz; Deus mesmo não se deixa ver (Êx 33:20). A presença de Deus era o que fazia do templo algo santo, não o ouro.'], src:'Êx 33:20; 40:34-35; 1Rs 8:10-13; 2Cr 5:13-14; 7:1-3; Matthew Henry, Comentário sobre 1 Reis 8.'},
  oracao:{tipo:'teo', t:'O céu dos céus', p:['Salomão orou de joelhos e de mãos estendidas para o céu (1Rs 8:22,54). Reconheceu que Deus não cabe numa casa (1Rs 8:27) e pediu que ele ouvisse quem orasse voltado para aquele lugar: no pecado, na guerra, na seca, na fome e no exílio (1Rs 8:31-50).','Henry observa que, numa só palavra, "perdoa", Salomão pediu tudo o que podia pedir pelo povo. Ele orou até pelo estrangeiro que viesse de longe, para que todos os povos conhecessem o nome do Senhor (1Rs 8:41-43,60).'], src:'1Rs 8:22-61; Is 56:7; Jo 4:21-24; Matthew Henry, Comentário sobre 1 Reis 8.'}
 },
 endTitle:'A glória encheu a casa', endText:'Na festa do sétimo mês, os sacerdotes levaram a arca do concerto ao Santo dos Santos, debaixo das asas dos querubins. Dentro dela havia só as duas tábuas da lei. Quando os sacerdotes saíram, uma nuvem encheu a casa, e eles não podiam ficar de pé por causa da glória do Senhor. Salomão orou: nem o céu dos céus te pode conter, quanto menos esta casa! Ouve quando o teu povo orar aqui, e perdoa. E louvou a Deus: nem uma só das suas boas palavras falhou.',
 events:[['A festa do sétimo mês','1Rs 8:2'],['A arca no Santo dos Santos','1Rs 8:6'],['A nuvem enche a casa','1Rs 8:10'],['O céu dos céus não te contém','1Rs 8:27'],['Ouve e perdoa','1Rs 8:30'],['Nem uma palavra caiu','1Rs 8:56']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E o Verbo se fez carne e habitou entre nós, e vimos a sua glória.','Jo 1:14'],['O Altíssimo não habita em templos feitos por mãos de homens.','At 7:48'],['Porque todas quantas promessas há de Deus são nele sim.','2Co 1:20']]},
 promessa:{t:'Deus ouve e perdoa quem ora', ref:'1Rs 8:30; 1Jo 1:9'},
 versiculo:{v:'Nem uma só palavra caiu de todas as suas boas palavras', ref:'1Rs 8:56'},
 conversa:['O que havia dentro da arca? (1Rs 8:9)','O que encheu a casa do Senhor? (1Rs 8:10)','O que Salomão pediu que Deus fizesse ao ouvir o povo? (1Rs 8:30)'],
 read:'Leiam 1 Reis 8:10-11,27-30 e João 1:14. Perguntem: onde a glória de Deus habita hoje?',
 estudo:{
  leitura:'Êxodo 40:34-38; 1 Reis 8; 2 Crônicas 5–7; Salmo 132; João 1:14; 4:21-24; Atos 7:47-50',
  interpretar:[
   {q:'O que significava a nuvem que encheu o templo?',
    ops:['Que Deus aceitava a casa e estava presente nela','Que ia chover muito e a festa precisava terminar mais cedo','Que Deus estava irado e não queria que ninguém entrasse'],
    com:'A glória do Senhor enchera a Casa do Senhor (1Rs 8:11), como no tabernáculo (Êx 40:34).', refs:'Êx 40:34-35; 1Rs 8:10-11'},
   {q:'O que Salomão entendeu sobre Deus e a casa?',
    com:'Que Deus é grande demais para caber numa casa (1Rs 8:27); o templo era o lugar onde ele punha o seu nome e ouvia as orações (1Rs 8:29-30).', refs:'1Rs 8:27-30'},
   {q:'Por quem Salomão também orou?',
    ops:['Pelo estrangeiro que viesse orar ali','Pelos reis inimigos que cercavam Israel','Pelos anjos que cuidavam do templo'],
    com:'Também ao estrangeiro... ouve tu, para que todos os povos da terra conheçam o teu nome (1Rs 8:41-43).', refs:'1Rs 8:41-43,60'}
  ],
  comparar:{t:'a glória que habita', passagens:[
    {ref:'Êx 40:34', t:'A nuvem cobriu a tenda da congregação, e a glória do Senhor encheu o tabernáculo.'},
    {ref:'1Rs 8:11', t:'A glória do Senhor enchera a Casa do Senhor.'},
    {ref:'Jo 1:14', t:'O Verbo se fez carne e habitou entre nós, e vimos a sua glória.'}],
   q:'O que essas passagens mostram?',
   com:'A glória que encheu o tabernáculo e o templo veio morar entre nós em Jesus.'},
  cristo:'A glória de Deus encheu o templo, mas Salomão sabia que nem o céu dos céus podia contê-lo. Em Jesus, o próprio Deus veio habitar entre nós, e vimos a sua glória (Jo 1:14). Salomão pediu "ouve e perdoa"; a cruz é a resposta: em Cristo, Deus ouve e perdoa todo aquele que se volta para ele, venha de onde vier (Jo 4:21-24; 1Jo 1:9).',
  aplicar:['Ore hoje com a palavra de Salomão: "ouve e perdoa", por você e pelo seu país.','Lembre uma promessa de Deus que ele já cumpriu na sua vida e agradeça.']
 }});

/* ===================== 1Rs 9 ===================== */
CAPS.push({...ERA, id:'rs-06', title:'1 Reis 9: o Senhor aparece de novo a Salomão', ref:'1Rs 9',
 scenes:[
  {place:'Ouvi a tua oração', ref:'1Rs 9:1-3', bg:'ceu', cue:'sonho', flags:{gente:[{...SAL, x:200}]},
   hot:[{n:'resposta2',x:300,y:240,label:'A segunda aparição'}], beats:[
    {nar:'O Senhor tornou a aparecer a Salomão, como lhe tinha aparecido em Gibeom.', ref:'1Rs 9:2'},
    {who:'O Senhor', t:'Ouvi a tua oração e a tua súplica que fizeste perante mim; santifiquei a casa que edificaste, a fim de pôr ali o meu nome para sempre; e os meus olhos e o meu coração estarão ali todos os dias.', ref:'1Rs 9:3'},
    {game:'lacuna', w:'coração', ops:['exército','tesouro']},
    {game:'texto', q:'Onde Deus apareceu a Salomão pela primeira vez?', ops:['Em Gibeom','No Egito','Em Tiro'], ref:'1Rs 9:2; 3:5', tip:'Lembra o sonho do capítulo 3.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Se andares... se vos desviardes', ref:'1Rs 9:4-9', bg:'templo', cue:'sonho', flags:{gente:[{...SAL, x:200}]},
   hot:[{n:'condicao',x:300,y:240,label:'Duas estradas'}], beats:[
    {who:'O Senhor', t:'E, se tu andares perante mim como andou Davi, teu pai, com inteireza de coração e com sinceridade, confirmarei o trono do teu reino sobre Israel para sempre.', ref:'1Rs 9:4-5'},
    {game:'lacuna', w:'inteireza', ops:['riqueza','pressa']},
    {nar:'Mas, se vos desviardes de mim e servirdes a outros deuses, desarraigarei a Israel da terra, e esta casa será um montão de ruínas; e os que passarem dirão: por que fez o Senhor assim a esta terra e a esta casa?', ref:'1Rs 9:6-8'},
    {game:'classificar', prompt:'Bênção ou aviso?', cats:['Se andares','Se te desviares'], ref:'1Rs 9:4-9', done:'Deus pôs diante de Salomão dois caminhos, como Moisés fizera diante do povo.', items:[
      {t:'O trono confirmado para sempre', c:'Se andares', ref:'1Rs 9:5'},
      {t:'Não faltará sucessor no trono', c:'Se andares', ref:'1Rs 9:5'},
      {t:'Israel arrancado da terra', c:'Se te desviares', ref:'1Rs 9:7'},
      {t:'A casa vira ruínas', c:'Se te desviares', ref:'1Rs 9:8'},
      {t:'Israel vira provérbio entre os povos', c:'Se te desviares', ref:'1Rs 9:7'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Navios para Ofir', ref:'1Rs 9:10-28', bg:'mar', cue:'campo', flags:{gente:[{...SAL, x:170},{id:'hirao',nm:'Hirão',r:'laA',x:240}]},
   hot:[{n:'obras',x:300,y:240,label:'Cidades, trabalho e ouro'}], beats:[
    {nar:'Salomão deu a Hirão vinte cidades na Galileia, mas elas não lhe agradaram. Edificou Hazor, Megido e Gezer, e fez navios em Eziom-Geber, junto ao mar Vermelho; e foram a Ofir e trouxeram de lá ouro.', ref:'1Rs 9:11-12,15,26-28'},
    {game:'lacuna', w:'ouro', ops:['trigo','cedro']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['O templo e o palácio são acabados','O Senhor aparece de novo','Ouvi a tua oração','Se andares como Davi...','Se vos desviardes...','Os navios vão a Ofir'], ref:'1Rs 9', done:'No auge da glória, Deus lembrou a Salomão: a bênção estava no caminho da obediência, não no ouro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Os meus olhos e o meu coração estarão ali todos os dias', ref:'1Rs 9:3'}
  ]}
 ],
 notes:{
  resposta2:{tipo:'teo', t:'A segunda aparição', p:['Treze anos depois do começo do templo, com o templo e o palácio prontos (1Rs 9:1,10), Deus respondeu à oração da dedicação: ouvi, santifiquei, os meus olhos e o meu coração estarão ali (1Rs 9:3).','Deus apareceu duas vezes a Salomão, e o texto lembrará isso quando ele se desviar (1Rs 11:9). Muita revelação traz muita responsabilidade (Lc 12:48).'], src:'1Rs 3:5; 9:1-3; 11:9; 2Cr 7:12-16; Lc 12:48.'},
  condicao:{tipo:'teo', t:'Duas estradas', p:['A promessa a Davi era firme (2Sm 7:16), mas cada rei precisava andar com inteireza de coração para desfrutá-la (1Rs 9:4-5). O aviso repete o de Moisés: bênção na obediência, exílio na idolatria (Dt 28–30).','Henry observa que, depois de todo o serviço que possamos prestar, continuamos nos mesmos termos diante do Senhor: nada pode comprar licença para pecar. O templo em ruínas seria pregação para os que passassem (1Rs 9:8-9), e foi o que aconteceu em 586 a.C. (2Rs 25:9).'], src:'Dt 28:15,37; 29:24-26; 2Sm 7:14-16; 1Rs 9:4-9; 2Rs 25:9; Matthew Henry, Comentário sobre 1 Reis 9.'},
  obras:{tipo:'hist', t:'Cidades, trabalho e ouro', p:['Salomão fortificou Hazor, Megido e Gezer, cidades-chave das estradas do país (1Rs 9:15); arqueólogos encontraram portões semelhantes de seis câmaras nas três. Para isso usou trabalho forçado dos povos cananeus que restaram (1Rs 9:20-21).','A frota em Eziom-Geber, no golfo de Ácaba, com marinheiros de Hirão, trazia ouro de Ofir (1Rs 9:26-28). O reino brilhava, mas Deuteronômio já avisara o rei a não multiplicar prata e ouro (Dt 17:17).'], src:'Dt 17:16-17; 1Rs 9:10-28; 2Cr 8.'}
 },
 endTitle:'Duas estradas', endText:'Quando o templo e o palácio ficaram prontos, o Senhor apareceu de novo a Salomão, como em Gibeom, e disse: ouvi a tua oração; os meus olhos e o meu coração estarão nesta casa. Se andares como Davi, com inteireza de coração, firmarei o teu trono para sempre. Mas, se vos desviardes e servirdes outros deuses, Israel será arrancado da terra e esta casa virará ruínas. Enquanto isso, Salomão construía cidades e mandava navios buscar ouro em Ofir.',
 events:[['Templo e palácio acabados','1Rs 9:1'],['O Senhor aparece de novo','1Rs 9:2'],['Ouvi a tua oração','1Rs 9:3'],['Se andares como Davi','1Rs 9:4'],['Se vos desviardes','1Rs 9:6'],['Navios para Ofir','1Rs 9:28']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A qualquer que muito for dado, muito se lhe pedirá.','Lc 12:48'],['Se me amardes, guardareis os meus mandamentos.','Jo 14:15'],['Não erreis: Deus não se deixa escarnecer.','Gl 6:7']]},
 promessa:{t:'Os olhos e o coração de Deus estão com quem ora', ref:'1Rs 9:3'},
 versiculo:{v:'Os meus olhos e o meu coração estarão ali todos os dias', ref:'1Rs 9:3'},
 conversa:['Quantas vezes Deus apareceu a Salomão? (1Rs 9:2)','O que Deus disse sobre os seus olhos e o seu coração? (1Rs 9:3)','O que aconteceria se o povo se desviasse? (1Rs 9:6-8)'],
 read:'Leiam 1 Reis 9:1-9. Perguntem: em que área da minha vida preciso de "inteireza de coração"?',
 estudo:{
  leitura:'Deuteronômio 17:14-20; 28:1-14,36-37; 1 Reis 9; 2 Crônicas 7:11-22; Lucas 12:48; João 14:15',
  interpretar:[
   {q:'Como Deus respondeu à oração da dedicação?',
    ops:['Santificou a casa e prometeu ter ali olhos e coração','Disse que a casa era pequena e mandou construir uma outra maior','Aceitou os sacrifícios, mas não respondeu nada à oração de Salomão'],
    com:'Ouvi a tua oração... os meus olhos e o meu coração estarão ali todos os dias (1Rs 9:3).', refs:'1Rs 9:3; 2Cr 7:12-16'},
   {q:'Por que Deus repetiu a condição?',
    com:'Porque o templo e a riqueza não garantiam a bênção; só andar com inteireza de coração (1Rs 9:4-7). Henry: nada compra licença para pecar.', refs:'1Rs 9:4-9'},
   {q:'Que sinal de perigo aparece no fim do capítulo?',
    ops:['O acúmulo de ouro, que a lei proibia ao rei','A revolta do povo, que se recusava a pagar os tributos do rei','A falta de madeira, que fez parar as obras do palácio'],
    com:'Nem multiplicará muito para si prata ou ouro (Dt 17:17); os navios trouxeram 420 talentos de ouro (1Rs 9:28).', refs:'Dt 17:17; 1Rs 9:28'}
  ],
  comparar:{t:'os dois caminhos', passagens:[
    {ref:'Dt 30:19', t:'Te tenho proposto a vida e a morte... escolhe, pois, a vida.'},
    {ref:'1Rs 9:4-6', t:'Se tu andares perante mim... mas, se vos desviardes de mim...'},
    {ref:'Mt 7:13-14', t:'Larga é a porta... e estreita é a porta, e apertado, o caminho que leva à vida.'}],
   q:'O que essas passagens mostram?',
   com:'Deus sempre põe diante do seu povo dois caminhos e chama para o da vida.'},
  cristo:'Deus prometeu a Salomão um trono eterno se ele andasse com inteireza de coração, e Salomão falhou. Jesus é o Filho de Davi que andou perante o Pai com inteireza perfeita (Jo 8:29). Por isso o trono dele é firme para sempre, e quem está nele recebe a bênção que nenhum rei de Israel conseguiu guardar (Hb 1:8-9).',
  aplicar:['Que sinal de alerta (como o ouro de Salomão) você enxerga no seu coração hoje?','Agradeça porque os olhos e o coração de Deus estão atentos à sua oração.']
 }});

/* ===================== 1Rs 10 ===================== */
CAPS.push({...ERA, id:'rs-07', title:'1 Reis 10: a rainha de Sabá', ref:'1Rs 10',
 scenes:[
  {place:'Veio prová-lo por enigmas', ref:'1Rs 10:1-3', bg:'caravana', cue:'campo', flags:{gente:[{id:'saba',nm:'Rainha de Sabá',k:'woman',r:'laC',x:200}]},
   hot:[{n:'saba',x:300,y:240,label:'De Sabá'}], beats:[
    {nar:'E, ouvindo a rainha de Sabá a fama de Salomão, acerca do nome do Senhor, veio prová-lo por enigmas. E veio a Jerusalém com um mui grande exército, com camelos carregados de especiarias, e muitíssimo ouro, e pedras preciosas.', ref:'1Rs 10:1-2'},
    {game:'lacuna', w:'enigmas', ops:['armas','soldados']},
    {game:'texto', q:'O que a rainha de Sabá ouviu?', ops:['A fama de Salomão acerca do nome do Senhor','Que Salomão queria guerra','Que Israel tinha fome'], ref:'1Rs 10:1', tip:'A fama estava ligada ao nome de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não me disseram metade', ref:'1Rs 10:4-13', bg:'palacio', cue:'alianca', flags:{tesouro:true, gente:[{...SAL, x:160},{id:'saba',nm:'Rainha de Sabá',k:'woman',r:'laC',x:250}]},
   hot:[{n:'metade',x:300,y:240,label:'Bem-aventurados os teus servos'}], beats:[
    {who:'A rainha de Sabá', t:'Era verdade a palavra que ouvi na minha terra, dos teus feitos e da tua sabedoria. E eu não cria naquelas palavras, até que vim e os meus olhos o viram; eis que me não disseram metade.', ref:'1Rs 10:6-7'},
    {game:'lacuna', w:'metade', ops:['tudo','nada']},
    {who:'A rainha de Sabá', t:'Bendito seja o Senhor, teu Deus, que teve agrado em ti, para te pôr no trono de Israel.', ref:'1Rs 10:9'},
    {game:'texto', q:'A quem a rainha deu a glória no fim?', ops:['Ao Senhor, Deus de Salomão','Ao ouro de Salomão','Aos deuses de Sabá'], ref:'1Rs 10:9', tip:'Ela abençoou o nome de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O trono de marfim', ref:'1Rs 10:14-29', bg:'palacio', cue:'sonho', flags:{tesouro:true, gente:[{...SAL, x:200}]},
   hot:[{n:'riqueza',x:300,y:240,label:'Seiscentos e sessenta e seis talentos'}], beats:[
    {nar:'Fez o rei um grande trono de marfim e o cobriu de ouro puro. Tinha seis degraus, e doze leões sobre eles; nenhum semelhante se fizera em reino algum. E o rei Salomão excedeu a todos os reis da terra, tanto em riquezas como em sabedoria.', ref:'1Rs 10:18-20,23'},
    {game:'lacuna', w:'marfim', ops:['cedro','bronze']},
    {nar:'E tiravam cavalos do Egito para Salomão, e carros.', ref:'1Rs 10:28-29'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['A rainha ouve a fama de Salomão','Vem com camelos e ouro','Faz perguntas difíceis','Não me disseram metade','Bendito seja o Senhor, teu Deus','Volta para a sua terra'], ref:'1Rs 10:1-13', done:'Uma rainha estrangeira veio de longe ouvir a sabedoria que vinha de Deus, e saiu bendizendo o Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Bendito seja o Senhor, teu Deus, que teve agrado em ti', ref:'1Rs 10:9'}
  ]}
 ],
 notes:{
  saba:{tipo:'hist', t:'De Sabá', p:['Sabá ficava provavelmente no sul da Arábia (atual Iêmen), região rica em incenso e especiarias, ligada às rotas de caravanas. A viagem até Jerusalém tinha cerca de 2.000 km.','Ela veio por causa da fama de Salomão "acerca do nome do Senhor" (1Rs 10:1). Henry diz que ela veio ouvir a sabedoria dele para aumentar a sua própria. Trouxe perguntas difíceis e abriu o coração: falou com ele de tudo o que tinha no coração (1Rs 10:2-3).'], src:'Gn 10:7,28; 1Rs 10:1-3; 2Cr 9:1-2; Sl 72:10,15; Matthew Henry, Comentário sobre 1 Reis 10.'},
  metade:{tipo:'teo', t:'Bem-aventurados os teus servos', p:['Ao ver a sabedoria, a casa, a mesa, os servos e a subida para a casa do Senhor, "ficou fora de si" (1Rs 10:4-5). O que viu superou o que ouvira: não me disseram metade (1Rs 10:7).','Henry nota que ela chamou felizes os que serviam sempre diante de Salomão (1Rs 10:8), e que ela bendisse o Senhor (1Rs 10:9). Jesus a usou como exemplo: ela veio dos confins da terra para ouvir Salomão, e eis aqui quem é mais do que Salomão (Mt 12:42).'], src:'1Rs 10:4-13; Mt 12:42; Matthew Henry, Comentário sobre 1 Reis 10.'},
  riqueza:{tipo:'hist', t:'Seiscentos e sessenta e seis talentos', p:['O ouro que chegava a cada ano pesava 666 talentos, cerca de 22 toneladas (1Rs 10:14). Escudos de ouro, taças de ouro, prata tão comum como pedras em Jerusalém (1Rs 10:16-27).','O texto mostra a glória, mas deixa sinais de alerta: a lei mandava o rei não multiplicar cavalos, nem fazer o povo voltar ao Egito por eles, nem multiplicar ouro e mulheres (Dt 17:16-17). Salomão fez as três coisas (1Rs 10:26-29; 11:1-3).'], src:'Dt 17:16-17; 1Rs 10:14-29; 11:1-3.'}
 },
 endTitle:'Mais do que Salomão', endText:'A rainha de Sabá ouviu a fama de Salomão por causa do nome do Senhor e veio de longe, com camelos carregados de especiarias, ouro e pedras preciosas, para prová-lo com perguntas difíceis. Salomão respondeu a todas. Ela viu a sua sabedoria e a sua casa e disse: era verdade o que ouvi, e não me contaram nem a metade! Bendito seja o Senhor, teu Deus. Salomão fez um trono de marfim e ouro e ficou mais rico que todos os reis, mas começou a juntar cavalos do Egito e muito ouro, como a lei proibia.',
 events:[['A fama acerca do nome do Senhor','1Rs 10:1'],['Camelos, especiarias e ouro','1Rs 10:2'],['Perguntas difíceis','1Rs 10:3'],['Não me disseram metade','1Rs 10:7'],['Bendito seja o Senhor','1Rs 10:9'],['O trono de marfim','1Rs 10:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A Rainha do Sul... veio dos confins da terra para ouvir a sabedoria de Salomão. E eis que está aqui quem é mais do que Salomão.','Mt 12:42'],['As coisas que o olho não viu, e o ouvido não ouviu... são as que Deus preparou para os que o amam.','1Co 2:9'],['Em quem estão escondidos todos os tesouros da sabedoria e da ciência.','Cl 2:3']]},
 promessa:{t:'Quem busca a sabedoria de Deus encontra mais do que esperava', ref:'1Rs 10:7; Mt 12:42'},
 versiculo:{v:'Bendito seja o Senhor, teu Deus, que teve agrado em ti', ref:'1Rs 10:9'},
 conversa:['Por que a rainha de Sabá veio a Jerusalém? (1Rs 10:1)','O que ela disse ao ver tudo? (1Rs 10:7)','Quem Jesus disse que é mais do que Salomão? (Mt 12:42)'],
 read:'Leiam 1 Reis 10:1-9 e Mateus 12:42. Perguntem: eu busco Jesus com o empenho da rainha de Sabá?',
 estudo:{
  leitura:'Deuteronômio 17:14-20; 1 Reis 10; 2 Crônicas 9; Salmo 72:8-15; Isaías 60:3-6; Mateus 12:42',
  interpretar:[
   {q:'O que atraiu a rainha de Sabá?',
    ops:['A fama de Salomão ligada ao nome do Senhor','O desejo de se casar com o rei mais rico do mundo','A notícia de que havia fome na sua terra'],
    com:'Ouvindo a fama de Salomão, acerca do nome do Senhor, veio prová-lo (1Rs 10:1).', refs:'1Rs 10:1'},
   {q:'O que ela fez depois de ver tudo?',
    com:'Reconheceu que a realidade superava a fama e bendisse o Senhor (1Rs 10:6-9). A sabedoria de Salomão a levou a Deus.', refs:'1Rs 10:6-9'},
   {q:'Que perigos o capítulo já mostra?',
    ops:['Multiplicar ouro e cavalos do Egito, contra a lei','Dar todo o seu ouro à rainha de Sabá, contra o conselho dos anciãos','Deixar de receber as visitas dos reis de outras nações da terra'],
    com:'Não multiplicará para si cavalos... nem prata ou ouro (Dt 17:16-17; 1Rs 10:14,26-29).', refs:'Dt 17:16-17; 1Rs 10:14-29'}
  ],
  comparar:{t:'as nações que vêm ao rei', passagens:[
    {ref:'1Rs 10:1', t:'Veio prová-lo por enigmas.'},
    {ref:'Is 60:6', t:'Virão todos os de Sabá; trarão ouro e incenso e publicarão os louvores do Senhor.'},
    {ref:'Mt 2:11', t:'Abrindo os seus tesouros, ofertaram-lhe dádivas: ouro, incenso e mirra.'}],
   q:'O que essas passagens mostram?',
   com:'A rainha de Sabá antecipa as nações que viriam com presentes adorar o Rei nascido em Belém.'},
  cristo:'A rainha de Sabá viajou dos confins da terra para ouvir Salomão e disse: não me contaram a metade. Jesus disse: eis aqui quem é mais do que Salomão (Mt 12:42). Nele estão todos os tesouros da sabedoria (Cl 2:3), e quem vem a ele descobre que a realidade é maior que tudo o que ouviu (1Co 2:9). Os magos do Oriente fizeram o caminho da rainha e trouxeram ouro e incenso ao Menino de Belém (Mt 2:11).',
  aplicar:['Leve a Jesus uma pergunta difícil que está no seu coração, como a rainha levou a Salomão.','Que "metade" de Jesus você ainda não conheceu? Separe um tempo para ler um Evangelho.']
 }});

/* ===================== 1Rs 11 ===================== */
CAPS.push({...ERA, id:'rs-08', title:'1 Reis 11: o coração de Salomão se desvia', ref:'1Rs 11',
 scenes:[
  {place:'Muitas mulheres estranhas', ref:'1Rs 11:1-8', bg:'mispe', cue:'luto', flags:{altares:true, gente:[{...SALV, x:200}]},
   hot:[{n:'desvio',x:300,y:240,label:'Não era perfeito'}], beats:[
    {nar:'E o rei Salomão amou muitas mulheres estranhas, das nações de que o Senhor dissera: não entrareis a elas. Teve setecentas mulheres princesas e trezentas concubinas.', kid:'O rei Salomão se casou com muitas mulheres de povos que adoravam ídolos, embora Deus tivesse dito ao povo que não fizesse isso.', ref:'1Rs 11:1-3'},
    {nar:'No tempo da velhice de Salomão, suas mulheres lhe perverteram o coração para seguir outros deuses; e o seu coração não era perfeito para com o Senhor, seu Deus, como o coração de Davi, seu pai.', ref:'1Rs 11:4'},
    {game:'lacuna', w:'velhice', ops:['juventude','guerra']},
    {game:'texto', q:'Quando o coração de Salomão se desviou?', ops:['Na velhice, aos poucos','No dia em que foi ungido','Logo depois do sonho de Gibeom'], ref:'1Rs 11:4', tip:'Não foi de uma vez.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor se indignou', ref:'1Rs 11:9-25', bg:'luto', cue:'luto', flags:{gente:[{...SALV, x:200}]},
   hot:[{n:'juizo-sal',x:300,y:240,label:'Por amor de Davi'}], beats:[
    {nar:'Pelo que o Senhor se indignou contra Salomão, porquanto desviara o seu coração do Senhor, Deus de Israel, o qual duas vezes lhe aparecera.', ref:'1Rs 11:9'},
    {who:'O Senhor', t:'Certamente rasgarei de ti este reino. Todavia, não rasgarei o reino todo; uma tribo darei a teu filho, por amor de Davi, meu servo, e por amor de Jerusalém.', ref:'1Rs 11:11,13'},
    {game:'lacuna', w:'tribo', ops:['cidade','coroa']},
    {game:'texto', q:'Por que Deus deixou uma tribo para a casa de Salomão?', ops:['Por amor de Davi e de Jerusalém','Porque Salomão pediu perdão','Porque Judá era forte'], ref:'1Rs 11:13', tip:'A promessa feita a outro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A capa rasgada em doze', ref:'1Rs 11:26-43', bg:'estrada', cue:'sonho', flags:{gente:[{id:'aias',nm:'Aías',k:'old',r:'laA',x:160},{id:'jeroboao',nm:'Jeroboão',r:'laD',x:240}]},
   hot:[{n:'capa',x:300,y:240,label:'Dez pedaços'}], beats:[
    {nar:'O profeta Aías, o silonita, encontrou Jeroboão no caminho. Aías pegou na capa nova que sobre si tinha e a rasgou em doze pedaços.', ref:'1Rs 11:29-30'},
    {who:'Aías', t:'Toma para ti os dez pedaços, porque assim diz o Senhor, Deus de Israel: eis que rasgarei o reino da mão de Salomão, e a ti darei as dez tribos.', ref:'1Rs 11:31'},
    {game:'lacuna', w:'pedaços', ops:['pães','reinos']},
    {nar:'E Salomão dormiu com seus pais e foi sepultado na cidade de Davi, seu pai; e Roboão, seu filho, reinou em seu lugar.', ref:'1Rs 11:43'},
    {game:'ordem', prompt:'Ponha a vida de Salomão em ordem.', items:['Ungido em Giom','Pede sabedoria em Gibeom','Edifica o templo','A glória enche a casa','Recebe a rainha de Sabá','O coração se desvia na velhice'], ref:'1Rs 1–11', done:'Salomão começou amando o Senhor e terminou com o coração dividido. A sabedoria não guardou o coração que deixou de obedecer.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O seu coração não era perfeito para com o Senhor, seu Deus, como o coração de Davi', ref:'1Rs 11:4'}
  ]}
 ],
 notes:{
  desvio:{tipo:'teo', t:'Não era perfeito', p:['A lei proibia o rei de multiplicar mulheres, "para que o seu coração se não desvie" (Dt 17:17), e Israel de casar com os povos idólatras (Êx 34:16; Dt 7:3-4). Salomão fez exatamente isso, e o resultado foi o que a lei avisara (1Rs 11:1-4).','O desvio foi gradual. Henry supõe que ele cedeu pouco a pouco ao orgulho e ao luxo e assim perdeu o gosto pela verdadeira sabedoria. Construiu altos a Quemos e a Moloque no monte diante de Jerusalém, à vista do templo (1Rs 11:7).'], src:'Êx 34:16; Dt 7:3-4; 17:17; 1Rs 11:1-8; Ne 13:26; Matthew Henry, Comentário sobre 1 Reis 11.'},
  'juizo-sal':{tipo:'teo', t:'Por amor de Davi', p:['O pecado foi mais grave porque Deus lhe aparecera duas vezes (1Rs 11:9). O reino seria rasgado, mas não nos dias de Salomão e não todo: uma tribo ficaria por amor de Davi e de Jerusalém (1Rs 11:11-13).','Deus levantou adversários: Hadade, o edomita, e Rezom, em Damasco (1Rs 11:14-25). Mesmo no juízo, a promessa a Davi continuou de pé, porque dela viria o Messias (2Sm 7:15-16).'], src:'2Sm 7:14-16; 1Rs 11:9-25; Sl 89:30-37.'},
  capa:{tipo:'hist', t:'Dez pedaços', p:['Jeroboão, efraimita, era capaz e dirigia o trabalho forçado da casa de José (1Rs 11:26-28). O profeta Aías, de Siló, rasgou a capa nova em doze pedaços e lhe deu dez: as dez tribos do norte (1Rs 11:29-31).','Salomão tentou matar Jeroboão, que fugiu para o Egito (1Rs 11:40). Depois de reinar quarenta anos, Salomão morreu (1Rs 11:42-43). O livro de Eclesiastes, que leva o nome do "Pregador, filho de Davi", termina com a lição que ele aprendeu tarde: teme a Deus e guarda os seus mandamentos (Ec 12:13).'], src:'1Rs 11:26-43; 12:15; Ec 1:1; 12:13.'}
 },
 endTitle:'O coração dividido', endText:'O rei Salomão se casou com muitas mulheres de povos idólatras, como a lei proibia. Na velhice, elas desviaram o seu coração para outros deuses, e ele construiu altares a ídolos perto de Jerusalém. O Senhor, que lhe aparecera duas vezes, se indignou: rasgarei o reino de ti, mas deixarei uma tribo por amor de Davi. O profeta Aías rasgou a sua capa nova em doze pedaços e deu dez a Jeroboão. Salomão morreu depois de reinar quarenta anos, e Roboão reinou em seu lugar.',
 events:[['Muitas mulheres estranhas','1Rs 11:1'],['O coração se desvia na velhice','1Rs 11:4'],['Altares a Quemos e Moloque','1Rs 11:7'],['O Senhor se indigna','1Rs 11:9'],['A capa rasgada em doze','1Rs 11:30'],['Salomão dorme com seus pais','1Rs 11:43']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Aquele, pois, que cuida estar em pé, olhe não caia.','1Co 10:12'],['Não vos prendais a um jugo desigual com os infiéis.','2Co 6:14'],['Filhinhos, guardai-vos dos ídolos.','1Jo 5:21']]},
 promessa:{t:'Deus guarda a promessa mesmo quando o homem falha', ref:'1Rs 11:13; 2Tm 2:13'},
 versiculo:{v:'O seu coração não era perfeito para com o Senhor, seu Deus, como o coração de Davi', ref:'1Rs 11:4'},
 conversa:['O que aconteceu com o coração de Salomão na velhice? (1Rs 11:4)','Por que Deus deixou uma tribo para o filho de Salomão? (1Rs 11:13)','O que o profeta Aías fez com a capa? (1Rs 11:30)'],
 read:'Leiam 1 Reis 11:1-13 e Provérbios 4:23. Perguntem: o que está, aos poucos, puxando o meu coração para longe de Deus?',
 estudo:{
  leitura:'Deuteronômio 7:1-6; 17:14-20; 1 Reis 11; Neemias 13:26; Provérbios 4:23; Eclesiastes 12:13-14; 1 Coríntios 10:12; 2 Timóteo 2:13',
  interpretar:[
   {q:'Como Salomão se desviou?',
    ops:['Aos poucos, por alianças e casamentos que a lei proibia','De uma vez, por medo de perder uma guerra contra o Egito e a Síria','Sem perceber, porque a lei de Moisés tinha sido perdida no templo'],
    com:'Suas mulheres lhe perverteram o coração... no tempo da velhice (1Rs 11:4). A lei avisara: para que o seu coração se não desvie (Dt 17:17).', refs:'Dt 17:17; 1Rs 11:1-4'},
   {q:'Por que a sabedoria não protegeu Salomão?',
    com:'Saber não é o mesmo que obedecer. Ele sabia o que era certo, mas deixou de guardar o coração (Pv 4:23; Ne 13:26).', refs:'1Rs 11:4-10; Pv 4:23; Ne 13:26'},
   {q:'Como a graça aparece no juízo?',
    ops:['Deus deixou uma tribo por amor de Davi','Deus esqueceu o pecado por amor do templo','Deus deu ao filho dele as doze tribos'],
    com:'Não rasgarei o reino todo; uma tribo darei a teu filho, por amor de Davi (1Rs 11:13).', refs:'1Rs 11:11-13,34-36'}
  ],
  comparar:{t:'o coração', passagens:[
    {ref:'1Rs 3:3', t:'E Salomão amava ao Senhor.'},
    {ref:'1Rs 11:4', t:'O seu coração não era perfeito para com o Senhor.'},
    {ref:'Pv 4:23', t:'Sobre tudo o que se deve guardar, guarda o teu coração.'}],
   q:'O que essas passagens mostram?',
   com:'Salomão começou amando ao Senhor e terminou com o coração dividido; ele mesmo escreveu que o coração precisa ser guardado acima de tudo.'},
  cristo:'O homem mais sábio da terra terminou com o coração dividido, e o reino foi rasgado. Precisávamos de um Rei maior que Salomão, cujo coração nunca se desviasse. Jesus foi tentado em tudo, mas sem pecado (Hb 4:15), e o reino dele não será dividido nem terá fim (Is 9:7). Mesmo quando somos infiéis, ele permanece fiel (2Tm 2:13).',
  aplicar:['Que relação, hábito ou "aliança" está puxando o seu coração para longe de Deus? Leve a ele hoje.','Ore: Senhor, guarda o meu coração inteiro para ti até a velhice.']
 }});

})();
