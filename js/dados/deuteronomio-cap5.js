/* Deuteronômio capítulo por capítulo, lote 5: Dt 29 – 34. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, JOS = {id:'josue', nm:'Josué', r:'laB'};
const LEVI = {id:'levita', nm:'Levita', r:'laD'};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200},{id:'hebreus',nm:'Hebreia',k:'woman',r:'laE',x:260}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Dt 29 ===================== */
CAPS.push({...ERA, id:'dt-23', title:'Deuteronômio 29: as coisas encobertas e as reveladas', ref:'Dt 29',
 scenes:[
  {place:'Hoje estais todos', ref:'Dt 29:1-15', bg:'arraial', cue:'alianca', flags:{gente:[{...MOI, x:200},...HEB.map((h,i) => ({...h, x:90 + i*80 + (i > 0 ? 80 : 0)}))]},
   hot:[{n:'todos',x:300,y:240,label:'Até o rachador de lenha'}], beats:[
    {who:'Moisés', t:'Vós todos estais hoje perante o Senhor, vosso Deus: os vossos cabeças, os vossos anciãos, os vossos meninos, as vossas mulheres e o estrangeiro que está no meio do teu arraial, desde o rachador da tua lenha até ao tirador da tua água.', ref:'Dt 29:10-11'},
    {game:'lacuna', w:'estrangeiro', ops:['rei','soldado']},
    {nar:'E não somente convosco faço este concerto, mas com aquele que hoje não está aqui conosco.', ref:'Dt 29:14-15'},
    {game:'texto', q:'Com quem a aliança era feita?', ops:['Com todos, até os que ainda não tinham nascido','Só com os anciãos','Só com os homens'], ref:'Dt 29:10-15', tip:'Do chefe ao rachador de lenha, e às gerações futuras.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Raiz que dê fel', ref:'Dt 29:16-28', bg:'campina', cue:'luto', flags:{gente:[{...MOI, x:180}]},
   hot:[{n:'raiz',x:300,y:240,label:'Paz terei'}], beats:[
    {who:'Moisés', t:'Ninguém haja entre vós cujo coração hoje se desvie do Senhor, nosso Deus; ninguém haja entre vós que seja raiz que dê fel e absinto; e aconteça que, ouvindo as palavras desta maldição, se abençoe no seu coração, dizendo: Terei paz.', ref:'Dt 29:18-19'},
    {game:'lacuna', w:'raiz', ops:['flor','pedra']},
    {game:'texto', q:'Qual era o engano do coração desviado?', ops:['Achar que teria paz mesmo desobedecendo','Achar que Deus não existia','Achar que era pobre'], ref:'Dt 29:19', tip:'Terei paz, ainda que ande na dureza do meu coração.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'As coisas encobertas', ref:'Dt 29:29', bg:'nebo', cue:'sonho', flags:{gente:[{...MOI, x:200}]},
   hot:[{n:'encobertas',x:300,y:240,label:'Para nós e nossos filhos'}], beats:[
    {who:'Moisés', t:'As coisas encobertas são para o Senhor, nosso Deus; porém as reveladas são para nós e para nossos filhos, para sempre, para cumprirmos todas as palavras desta lei.', ref:'Dt 29:29'},
    {game:'lacuna', w:'reveladas', ops:['perdidas','vendidas']},
    {game:'classificar', prompt:'Encoberto ou revelado?', cats:['Encoberto: pertence a Deus','Revelado: para nós cumprirmos'], ref:'Dt 29:29', done:'O que Deus não revelou fica com ele; o que revelou é para obedecermos, nós e os nossos filhos.', items:[
      {t:'Os mandamentos da lei', c:'Revelado: para nós cumprirmos', ref:'Dt 29:29'},
      {t:'Amar a Deus de todo o coração', c:'Revelado: para nós cumprirmos', ref:'Dt 6:5'},
      {t:'O dia e a hora do fim', c:'Encoberto: pertence a Deus', ref:'Mt 24:36'},
      {t:'Todos os porquês dos planos de Deus', c:'Encoberto: pertence a Deus', ref:'Rm 11:33'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'As coisas encobertas são para o Senhor, nosso Deus; porém as reveladas são para nós', ref:'Dt 29:29'}
  ]}
 ],
 notes:{
  todos:{tipo:'teo', t:'Até o rachador de lenha', p:['Nas campinas de Moabe, Moisés renovou a aliança com toda a nova geração: chefes, anciãos, crianças, mulheres e estrangeiros, do rachador de lenha ao tirador de água (Dt 29:10-11).','A aliança alcançava também "aquele que hoje não está aqui" (Dt 29:15): as gerações futuras. Pedro diz no Pentecostes: a promessa é para vós, para vossos filhos e para os que estão longe (At 2:39).'], src:'Dt 29:1-15; Js 9:21-27; At 2:39.'},
  raiz:{tipo:'teo', t:'Paz terei', p:['O perigo era uma pessoa, família ou tribo que, ouvindo as maldições, dissesse no coração: terei paz, mesmo andando na dureza do meu coração (Dt 29:18-19). Uma raiz amarga contamina os outros.','Hebreus usa a imagem: que nenhuma raiz de amargura, brotando, vos perturbe (Hb 12:15). As nações perguntariam por que a terra ficou como Sodoma, e a resposta seria: abandonaram a aliança (Dt 29:23-25).'], src:'Dt 29:16-28; Jr 6:14; Hb 12:15.'},
  encobertas:{tipo:'teo', t:'Para nós e nossos filhos', p:['Moisés encerra com uma regra de ouro: o que Deus não revelou pertence a ele; o que revelou é nosso, para obedecer (Dt 29:29). Henry diz que somos proibidos de investigar por curiosidade os conselhos secretos de Deus e decidir sobre eles.','Henry acrescenta que Deus não nos escondeu nada que nos seja útil, só aquilo que é bom ignorarmos. Paulo se maravilha: quão insondáveis são os seus juízos! (Rm 11:33).'], src:'Dt 29:29; Mt 24:36; At 1:7; Rm 11:33-36; Matthew Henry, Comentário sobre Deuteronômio 29.'}
 },
 endTitle:'O revelado é para nós', endText:'Nas campinas de Moabe, Moisés renovou a aliança com todos, dos chefes ao rachador de lenha, e também com os que ainda não tinham nascido. Advertiu contra a raiz amarga que ouve a maldição e diz: terei paz mesmo assim. E terminou: as coisas encobertas pertencem ao Senhor; as reveladas são para nós e nossos filhos, para cumprirmos.',
 events:[['Os vossos olhos viram','Dt 29:2-3'],['Ainda não vos deu coração para entender','Dt 29:4'],['Vós todos estais hoje','Dt 29:10'],['Com os que não estão aqui','Dt 29:15'],['Raiz que dê fel','Dt 29:18'],['As coisas encobertas','Dt 29:29']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque a promessa vos diz respeito a vós, a vossos filhos e a todos os que estão longe.','At 2:39'],['Que nenhuma raiz de amargura, brotando, vos perturbe.','Hb 12:15'],['Não vos pertence saber os tempos ou as estações que o Pai estabeleceu pelo seu próprio poder.','At 1:7']]},
 promessa:{t:'Deus revelou o que precisamos para obedecer', ref:'Dt 29:29'},
 versiculo:{v:'As coisas encobertas são para o Senhor, nosso Deus; porém as reveladas são para nós', ref:'Dt 29:29'},
 conversa:['Quem estava incluído na aliança? (Dt 29:10-15)','O que dizia a raiz amarga? (Dt 29:19)','O que fazer com as coisas reveladas? (Dt 29:29)'],
 read:'Leiam Deuteronômio 29:29 e Romanos 11:33-36. Perguntem: estou obedecendo ao que Deus já revelou?',
 estudo:{
  leitura:'Deuteronômio 29; Atos 1:6-8; Romanos 11:33-36; Hebreus 12:14-17',
  interpretar:[
   {q:'Por que Moisés diz que Deus "ainda não vos deu coração para entender" (Dt 29:4)?',
    ops:['Porque viram milagres e ainda não tinham o coração transformado','Porque eram jovens demais e só entenderiam a lei depois dos quarenta anos de idade','Porque Moisés tinha explicado mal os milagres que viram na terra do Egito'],
    com:'Os olhos viram sinais, mas o coração continuava duro (Dt 29:2-4). Só Deus dá coração novo (Dt 30:6).', refs:'Dt 29:2-4; 30:6; Rm 11:8'},
   {q:'O que é a "raiz que dá fel"?',
    com:'Alguém que, por dentro, abandona Deus e ainda se acha seguro, contaminando os outros (Dt 29:18-19). Hebreus a chama de raiz de amargura (Hb 12:15).', refs:'Dt 29:18-21; Hb 12:15'},
   {q:'Qual o princípio de Dt 29:29?',
    ops:['Confiar a Deus o que ele escondeu e obedecer ao que ele revelou','Estudar os segredos de Deus até descobrir o que ele não quis contar','Deixar de lado o que Deus revelou, porque ninguém pode entendê-lo'],
    com:'As encobertas são para o Senhor; as reveladas, para nós e nossos filhos, para cumprirmos (Dt 29:29).', refs:'Dt 29:29; At 1:7'}
  ],
  comparar:{t:'o encoberto', passagens:[
    {ref:'Dt 29:29', t:'As coisas encobertas são para o Senhor, nosso Deus.'},
    {ref:'At 1:7', t:'Não vos pertence saber os tempos ou as estações.'},
    {ref:'Rm 11:33', t:'Quão insondáveis são os seus juízos, e quão inescrutáveis os seus caminhos!'}],
   q:'O que essas passagens mostram?',
   com:'Deus guarda parte dos seus planos; a nossa parte é confiar e obedecer ao que ele revelou.'},
  cristo:'Moisés reconheceu que o povo ainda não tinha coração para entender. Em Jesus, Deus revelou o que estava oculto desde os séculos (Cl 1:26-27): o mistério é Cristo em nós. O que não sabemos, confiamos ao Pai; o que ele revelou em Cristo, guardamos e ensinamos aos filhos.',
  aplicar:['Há algo que você quer entender antes de obedecer? Obedeça ao que já sabe.','Que "raiz de amargura" precisa ser arrancada?']
 }});

/* ===================== Dt 30 ===================== */
CAPS.push({...ERA, id:'dt-24', title:'Deuteronômio 30: escolhe, pois, a vida', ref:'Dt 30',
 scenes:[
  {place:'Quando te converteres', ref:'Dt 30:1-10', bg:'campina', cue:'sonho', flags:{gente:HEB.map((h,i) => ({...h, x:130 + i*70}))},
   hot:[{n:'volta',x:300,y:240,label:'O coração circuncidado'}], beats:[
    {who:'Moisés', t:'O Senhor, teu Deus, te tornará a trazer do teu cativeiro, e se apiedará de ti, e te tornará a ajuntar dentre todas as nações. E o Senhor, teu Deus, circuncidará o teu coração e o coração de tua semente, para amares ao Senhor, teu Deus, com todo o coração.', ref:'Dt 30:3,6'},
    {game:'lacuna', w:'circuncidará', ops:['quebrará','venderá']},
    {nar:'Converter-te-ás, pois, e darás ouvidos à voz do Senhor; cumprirás todos os seus mandamentos que hoje te ordeno.', ref:'Dt 30:8'},
    {game:'texto', q:'Quem circuncidaria o coração do povo?', ops:['O próprio Senhor','O sacerdote','O povo sozinho'], ref:'Dt 30:6', tip:'Em Dt 10:16 Deus pediu; aqui ele promete fazer.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Mui perto de ti', ref:'Dt 30:11-14', bg:'tendas', cue:'alianca', flags:{gente:[{...MOI, x:180}]},
   hot:[{n:'perto',x:300,y:240,label:'Na tua boca e no teu coração'}], beats:[
    {who:'Moisés', t:'Porque este mandamento não te é encoberto, e tampouco está longe de ti. Não está nos céus, nem dalém do mar. Porque esta palavra está mui perto de ti, na tua boca e no teu coração, para a fazeres.', ref:'Dt 30:11-14'},
    {game:'lacuna', w:'perto', ops:['longe','escondida']},
    {game:'texto', q:'Onde estava a palavra?', ops:['Na boca e no coração','Nos céus','Além do mar'], ref:'Dt 30:14', tip:'Ninguém precisava buscá-la longe.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Escolhe a vida', ref:'Dt 30:15-20', bg:'nebo', cue:'abraao', flags:{gente:[{...MOI, x:200}]},
   hot:[{n:'vida',x:300,y:240,label:'Ele é a tua vida'}], beats:[
    {who:'Moisés', t:'Os céus e a terra tomo hoje por testemunhas contra vós, que te tenho proposto a vida e a morte, a bênção e a maldição; escolhe, pois, a vida, para que vivas, tu e a tua semente, amando ao Senhor, teu Deus, porquanto ele é a tua vida.', ref:'Dt 30:19-20'},
    {game:'lacuna', w:'vida', ops:['riqueza','vitória']},
    {game:'ordem', prompt:'Ponha a mensagem do capítulo em ordem.', items:['Depois do exílio, se te converteres','Deus te ajuntará das nações','Ele circuncidará o teu coração','A palavra está perto de ti','Proponho a vida e a morte','Escolhe a vida, amando ao Senhor'], ref:'Dt 30', done:'Mesmo prevendo a queda, Moisés termina com esperança: Deus mudará o coração, e a vida é amá-lo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Escolhe, pois, a vida, para que vivas, tu e a tua semente', ref:'Dt 30:19'}
  ]}
 ],
 notes:{
  volta:{tipo:'teo', t:'O coração circuncidado', p:['Moisés prevê o exílio e a volta: quando, entre as nações, o povo se convertesse, Deus o ajuntaria de novo (Dt 30:1-5). Foi o que Daniel e Neemias pediram, citando estas palavras (Ne 1:8-9).','Mais que isso: o Senhor circuncidaria o coração deles e dos filhos, para que o amassem (Dt 30:6). O que Deus pediu em Dt 10:16, aqui ele promete fazer. É a semente da nova aliança (Jr 31:33; Ez 36:26).'], src:'Dt 10:16; 30:1-10; Ne 1:8-9; Jr 31:31-34; Ez 36:24-27; Rm 2:29.'},
  perto:{tipo:'teo', t:'Na tua boca e no teu coração', p:['A palavra de Deus não estava longe, nos céus ou além do mar: estava na boca e no coração (Dt 30:11-14).','Paulo cita esse texto sobre o evangelho: a palavra está perto de ti, a palavra da fé que pregamos; se confessares com a tua boca e creres no teu coração, serás salvo (Rm 10:6-10). Henry diz: a palavra está perto de nós, e Cristo nessa palavra.'], src:'Dt 30:11-14; Rm 10:6-10; Matthew Henry, Comentário sobre Deuteronômio 30.'},
  vida:{tipo:'teo', t:'Ele é a tua vida', p:['Moisés põe diante do povo a vida e o bem, a morte e o mal, e chama céus e terra por testemunhas: escolhe a vida (Dt 30:15,19). Henry resume: se eles e os seus amassem a Deus e o servissem, viveriam e seriam felizes.','A vida não é só uma recompensa: o próprio Senhor é a tua vida (Dt 30:20). Jesus diz: eu sou o caminho, a verdade e a vida (Jo 14:6), e esta é a vida eterna: que te conheçam (Jo 17:3).'], src:'Dt 30:15-20; Js 24:15; Jo 14:6; 17:3; Matthew Henry, Comentário sobre Deuteronômio 30.'}
 },
 endTitle:'Escolhe a vida', endText:'Moisés anunciou que, mesmo depois do exílio, se o povo voltasse para Deus, ele o ajuntaria das nações e circuncidaria o seu coração para amá-lo. A palavra não estava longe, nos céus ou além do mar: estava na boca e no coração. E, chamando céus e terra por testemunhas, Moisés pôs diante deles a vida e a morte: escolhe a vida, amando ao Senhor, porque ele é a tua vida.',
 events:[['Quando te converteres','Dt 30:2'],['Te ajuntará das nações','Dt 30:3'],['Circuncidará o teu coração','Dt 30:6'],['A palavra está perto','Dt 30:14'],['A vida e a morte','Dt 30:15'],['Escolhe a vida','Dt 30:19']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A palavra está junto de ti, na tua boca e no teu coração; esta é a palavra da fé que pregamos.','Rm 10:8'],['Eu sou o caminho, e a verdade, e a vida.','Jo 14:6'],['Eu vim para que tenham vida e a tenham com abundância.','Jo 10:10']]},
 promessa:{t:'Deus circuncida o coração para que o amemos', ref:'Dt 30:6'},
 versiculo:{v:'Escolhe, pois, a vida, para que vivas, tu e a tua semente', ref:'Dt 30:19'},
 conversa:['O que Deus prometeu fazer com o coração? (Dt 30:6)','Onde estava a palavra? (Dt 30:14)','O que Moisés pediu que escolhessem? (Dt 30:19)'],
 read:'Leiam Deuteronômio 30:11-20 e Romanos 10:6-10. Perguntem: o que significa escolher a vida hoje?',
 estudo:{
  leitura:'Deuteronômio 30; Jeremias 31:31-34; Ezequiel 36:24-27; João 10:10; Romanos 10:5-13',
  interpretar:[
   {q:'Qual a diferença entre Dt 10:16 e Dt 30:6?',
    ops:['Em 10:16 Deus manda; em 30:6 Deus promete fazer','Em 10:16 Deus promete; em 30:6 Deus se arrepende','Em 10:16 fala ao rei; em 30:6 fala aos sacerdotes'],
    com:'Circuncidai o vosso coração (Dt 10:16); o Senhor circuncidará o teu coração (Dt 30:6). O que não conseguimos, Deus faz.', refs:'Dt 10:16; 30:6'},
   {q:'Como Paulo usa Dt 30:11-14?',
    com:'Para mostrar que a justiça da fé não exige subir ao céu nem descer ao abismo: Cristo já veio e ressuscitou. Basta confessar e crer (Rm 10:6-10).', refs:'Dt 30:11-14; Rm 10:6-10'},
   {q:'O que significa "ele é a tua vida"?',
    ops:['A vida verdadeira é o próprio relacionamento com Deus','A vida longa é o prêmio de quem nunca erra diante de Deus','A vida só começa depois que se entra na terra de Canaã'],
    com:'Amando ao Senhor... porquanto ele é a tua vida (Dt 30:20). Jesus disse: eu sou a vida (Jo 14:6).', refs:'Dt 30:20; Jo 14:6; 17:3'}
  ],
  comparar:{t:'perto', passagens:[
    {ref:'Dt 30:14', t:'Esta palavra está mui perto de ti, na tua boca e no teu coração.'},
    {ref:'Rm 10:9', t:'Se, com a tua boca, confessares ao Senhor Jesus e, em teu coração, creres... serás salvo.'},
    {ref:'Jo 1:14', t:'E o Verbo se fez carne e habitou entre nós.'}],
   q:'O que essas passagens mostram?',
   com:'A palavra perto de Israel se aproximou ao máximo em Cristo, e chega a nós pela fé.'},
  cristo:'Moisés pediu que escolhessem a vida e prometeu que Deus circuncidaria o coração. Jesus é a vida (Jo 14:6) e veio para darmos vida em abundância (Jo 10:10). Pelo seu Espírito, ele faz o que a lei pedia: circuncida o coração (Cl 2:11), e a palavra da fé está perto, na boca e no coração (Rm 10:8).',
  aplicar:['Que escolha concreta de "vida" você precisa fazer hoje?','Confesse com a boca o que crê no coração: Jesus é o Senhor.']
 }});

/* ===================== Dt 31 ===================== */
CAPS.push({...ERA, id:'dt-25', title:'Deuteronômio 31: esforça-te e tem bom ânimo', ref:'Dt 31',
 scenes:[
  {place:'Cento e vinte anos', ref:'Dt 31:1-8', bg:'arraial', cue:'alianca', flags:{gente:[{...MOI, x:130},{...JOS, x:220},...HEB.slice(0,1).map(h => ({...h, x:290}))]},
   hot:[{n:'animo',x:300,y:240,label:'Ele não te deixará'}], beats:[
    {who:'Moisés', t:'Da idade de cento e vinte anos sou eu hoje; já não poderei mais sair e entrar.', ref:'Dt 31:2'},
    {who:'Moisés', t:'Esforça-te e anima-te, porque com este povo entrarás na terra. O Senhor, pois, é aquele que vai adiante de ti; ele será contigo, não te deixará, nem te desamparará; não temas, nem te espantes.', ref:'Dt 31:7-8'},
    {game:'lacuna', w:'desamparará', ops:['ouvirá','cansará']},
    {game:'texto', q:'Que promessa Moisés deu a Josué?', ops:['Deus irá adiante e não o deixará nem desamparará','Josué nunca teria lutas','O povo sempre obedeceria'], ref:'Dt 31:8', tip:'Hebreus 13:5 repete.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ao fim de cada sete anos', ref:'Dt 31:9-13', bg:'tendas', cue:'sonho', flags:{gente:[{...LEVI, x:150},...HEB.map((h,i) => ({...h, x:220 + i*40}))]},
   hot:[{n:'leitura',x:300,y:250,label:'Homens, mulheres e meninos'}], beats:[
    {who:'Moisés', t:'Ao fim de cada sete anos, na festa dos tabernáculos, lerás esta lei diante de todo o Israel. Ajunta o povo, homens, e mulheres, e meninos, e os teus estrangeiros, para que ouçam, e aprendam, e temam ao Senhor.', ref:'Dt 31:10-12'},
    {game:'lacuna', w:'lei', ops:['canção','lista']},
    {game:'texto', q:'Quem devia ouvir a leitura da lei?', ops:['Homens, mulheres, crianças e estrangeiros','Só os sacerdotes','Só os anciãos'], ref:'Dt 31:12', tip:'Para que os filhos que não sabiam também ouvissem.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um cântico por testemunha', ref:'Dt 31:14-30', bg:'tabernaculo', cue:'luto', flags:{gloria:true, gente:[{...MOI, x:140},{...JOS, x:230}]},
   hot:[{n:'cantico',x:300,y:240,label:'Na boca dos filhos'}], beats:[
    {who:'O Senhor', t:'Escrevei-vos, pois, este cântico, e ensinai-o aos filhos de Israel; ponde-o na sua boca, para que este cântico me seja por testemunha contra os filhos de Israel.', ref:'Dt 31:19'},
    {game:'lacuna', w:'cântico', ops:['muro','altar']},
    {nar:'Moisés acabou de escrever as palavras desta lei num livro, e o deu aos levitas, para ser posto ao lado da arca do concerto.', ref:'Dt 31:24-26'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Moisés anuncia: tenho cento e vinte anos','Anima Josué diante do povo','Entrega a lei aos sacerdotes','Manda lê-la a cada sete anos','Deus aparece na nuvem e manda escrever um cântico','O livro da lei fica ao lado da arca'], ref:'Dt 31', done:'Moisés preparou tudo para depois dele: o líder, a lei escrita e um cântico para lembrar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ele será contigo, não te deixará, nem te desamparará; não temas', ref:'Dt 31:8'}
  ]}
 ],
 notes:{
  animo:{tipo:'teo', t:'Ele não te deixará', p:['Aos cento e vinte anos, Moisés anunciou que não passaria o Jordão (Dt 31:2). Diante de todo o povo, chamou Josué e disse: esforça-te e anima-te; o Senhor vai adiante de ti e não te deixará (Dt 31:7-8).','Henry observa que Josué recebe de bom grado a exortação de Moisés para ser forte e corajoso. Deus repetiria a Josué as mesmas palavras (Js 1:5-9), e Hebreus aplica a promessa a todo crente: não te deixarei, nem te desampararei (Hb 13:5).'], src:'Dt 31:1-8,23; Js 1:5-9; Hb 13:5-6; Matthew Henry, Comentário sobre Deuteronômio 31.'},
  leitura:{tipo:'hist', t:'Homens, mulheres e meninos', p:['Moisés escreveu a lei e a entregou aos sacerdotes e anciãos (Dt 31:9). A cada sete anos, no ano da remissão, na festa dos Tabernáculos, ela seria lida diante de todo o povo, incluindo mulheres, crianças e estrangeiros (Dt 31:10-12). Henry nota que essa leitura solene devia ser feita no ano da remissão.','Esdras fez uma leitura assim depois do exílio, e o povo chorou e depois se alegrou (Ne 8:1-18).'], src:'Dt 31:9-13; Js 8:34-35; 2Rs 23:1-3; Ne 8:1-18; Matthew Henry, Comentário sobre Deuteronômio 31.'},
  cantico:{tipo:'teo', t:'Na boca dos filhos', p:['Deus revelou a Moisés que o povo se corromperia depois da sua morte (Dt 31:16-18). Por isso mandou escrever um cântico, para ficar na boca das gerações e testemunhar contra elas (Dt 31:19-22).','O livro da lei foi posto ao lado da arca, como testemunha (Dt 31:24-26). O que se canta se guarda: o cântico de Moisés (Dt 32) faria Israel lembrar de quem é a Rocha.'], src:'Dt 31:14-30; 2Rs 22:8-13; Cl 3:16.'}
 },
 endTitle:'Esforça-te e tem bom ânimo', endText:'Aos cento e vinte anos, Moisés anunciou que não passaria o Jordão. Diante de todo o povo animou Josué: o Senhor vai adiante de ti e não te deixará. Escreveu a lei e mandou que fosse lida a cada sete anos a todos, homens, mulheres, crianças e estrangeiros. Deus apareceu na nuvem, avisou que o povo se desviaria e mandou escrever um cântico para testemunhar. O livro da lei ficou ao lado da arca.',
 events:[['Cento e vinte anos','Dt 31:2'],['Esforça-te e anima-te','Dt 31:7'],['Não te deixará','Dt 31:8'],['A lei lida a cada sete anos','Dt 31:10-11'],['Escrevei este cântico','Dt 31:19'],['O livro ao lado da arca','Dt 31:26']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não te deixarei, nem te desampararei.','Hb 13:5'],['E eis que eu estou convosco todos os dias, até à consumação dos séculos.','Mt 28:20'],['Ensinando-vos e admoestando-vos uns aos outros, com salmos, hinos e cânticos espirituais.','Cl 3:16']]},
 promessa:{t:'Deus não deixa nem desampara o seu povo', ref:'Dt 31:6,8; Hb 13:5'},
 versiculo:{v:'Ele será contigo, não te deixará, nem te desamparará; não temas', ref:'Dt 31:8'},
 conversa:['Que idade Moisés tinha? (Dt 31:2)','Quando a lei seria lida? (Dt 31:10-11)','Para que servia o cântico? (Dt 31:19)'],
 read:'Leiam Deuteronômio 31:6-8 e Hebreus 13:5-6. Perguntem: onde preciso ouvir "não temas"?',
 estudo:{
  leitura:'Deuteronômio 31; Josué 1:1-9; Neemias 8:1-12; Hebreus 13:5-6; Colossenses 3:16',
  interpretar:[
   {q:'Por que animar Josué diante de todo o povo?',
    ops:['Para que todos reconhecessem a liderança dele e a promessa de Deus','Para que Josué ficasse com vergonha se quisesse desistir da sua tarefa','Para que os inimigos ouvissem e fugissem antes da batalha de Jericó'],
    com:'Chamou Moisés a Josué e lhe disse aos olhos de todo o Israel (Dt 31:7). A transição foi pública e firmada na promessa.', refs:'Dt 31:7-8; Nm 27:18-23'},
   {q:'Por que incluir crianças e estrangeiros na leitura?',
    com:'Para que os filhos que não sabiam ouvissem e aprendessem a temer ao Senhor (Dt 31:13). A palavra é para toda a comunidade.', refs:'Dt 31:12-13; Ne 8:2-3'},
   {q:'Por que Deus mandou escrever um cântico?',
    ops:['Porque o que se canta se guarda e testemunharia nas gerações futuras','Porque Moisés gostava de música e queria deixar uma lembrança sua para o povo','Porque o povo não aceitava mais ouvir a leitura das leis em voz alta'],
    com:'Este cântico responderá contra ele como testemunha, pois não será esquecido da boca da sua semente (Dt 31:21).', refs:'Dt 31:19-22; Cl 3:16'}
  ],
  comparar:{t:'não te deixarei', passagens:[
    {ref:'Dt 31:8', t:'Ele será contigo, não te deixará, nem te desamparará.'},
    {ref:'Js 1:5', t:'Não te deixarei, nem te desampararei.'},
    {ref:'Hb 13:5', t:'Não te deixarei, nem te desampararei.'}],
   q:'O que essas passagens mostram?',
   com:'A promessa feita a Josué atravessa a Bíblia e chega a todo crente.'},
  cristo:'Moisés passou a liderança a Josué com a promessa: Deus não te deixará. Jesus, o maior Josué, deixou a mesma promessa aos discípulos: eis que estou convosco todos os dias (Mt 28:20). E pela palavra e pelos cânticos, Cristo habita ricamente em nós (Cl 3:16).',
  aplicar:['Anime alguém que está começando uma tarefa difícil.','Aprenda um cântico baseado na Escritura e cante com a família.']
 }});

/* ===================== Dt 32 ===================== */
CAPS.push({...ERA, id:'dt-26', title:'Deuteronômio 32: o cântico de Moisés, a Rocha', ref:'Dt 32',
 scenes:[
  {place:'Ele é a Rocha', ref:'Dt 32:1-6', bg:'nebo', cue:'alianca', flags:{gente:[{...MOI, x:200}]},
   hot:[{n:'rocha',x:300,y:240,label:'Perfeita é a sua obra'}], beats:[
    {who:'Moisés', t:'Inclinai os ouvidos, ó céus, e falarei; e ouça a terra as palavras da minha boca. Ele é a Rocha cuja obra é perfeita, porque todos os seus caminhos juízo são; Deus é a verdade, e não há nele injustiça.', ref:'Dt 32:1,4'},
    {game:'lacuna', w:'Rocha', ops:['Nuvem','Espada']},
    {game:'texto', q:'Como o cântico descreve Deus?', ops:['A Rocha, de obra perfeita e sem injustiça','Um rei distante','Um deus entre outros'], ref:'Dt 32:4', tip:'Firme e justo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como a águia', ref:'Dt 32:7-14', bg:'deserto', cue:'sonho', flags:{gente:HEB.map((h,i) => ({...h, x:130 + i*70}))},
   hot:[{n:'aguia',x:200,y:220,label:'As asas estendidas'}], beats:[
    {who:'Moisés', t:'Achou-o na terra do deserto e num ermo de solitários uivos; trouxe-o ao redor, instruiu-o, guardou-o como a menina do seu olho. Como a águia desperta o seu ninho, se move sobre os seus filhos, estende as suas asas, toma-os e os leva sobre as suas asas.', ref:'Dt 32:10-11'},
    {game:'lacuna', w:'águia', ops:['pomba','coruja']},
    {game:'texto', q:'Como Deus guardou Israel?', ops:['Como a menina do seu olho','Como um servo comum','Como um estranho'], ref:'Dt 32:10', tip:'A parte mais protegida do olho.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Engordando-se Jesurum', ref:'Dt 32:15-43', bg:'campina', cue:'luto', flags:{gente:[{...MOI, x:170}]},
   hot:[{n:'jesurum',x:300,y:240,label:'Desprezou a Rocha'}], beats:[
    {who:'Moisés', t:'E, engordando-se Jesurum, deu coices; então, deixou a Deus, que o fez, e desprezou a Rocha da sua salvação.', ref:'Dt 32:15'},
    {game:'lacuna', w:'Jesurum', ops:['Edom','Moabe']},
    {who:'Moisés', t:'Vede, agora, que eu, eu o sou, e mais nenhum deus comigo; eu mato e eu faço viver; eu firo e eu saro.', ref:'Dt 32:39'},
    {game:'ordem', prompt:'Ponha o cântico em ordem.', items:['Céus e terra, ouvi','Ele é a Rocha','Achou-o no deserto, como a águia','Jesurum engordou e deu coices','Deus provoca-os com o que não é povo','Eu mato e faço viver','Alegrai-vos, nações, com o seu povo'], ref:'Dt 32', done:'Do cuidado de Deus à rebeldia do povo, e da disciplina à misericórdia que alcança as nações.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ele é a Rocha cuja obra é perfeita, porque todos os seus caminhos juízo são', ref:'Dt 32:4'}
  ]}
 ],
 notes:{
  rocha:{tipo:'teo', t:'Perfeita é a sua obra', p:['O cântico chama céus e terra como testemunhas (Dt 32:1) e apresenta Deus como a Rocha: firme, fiel, sem injustiça (Dt 32:4). "Rocha" aparece cinco vezes no cântico (Dt 32:4,15,18,30,31).','Contra a Rocha fiel, o povo é perverso e tortuoso (Dt 32:5). Paulo diz que a pedra que seguia Israel no deserto era Cristo (1Co 10:4).'], src:'Dt 32:1-6,15,18,30-31; Sl 18:2; 1Co 10:4.'},
  aguia:{tipo:'teo', t:'As asas estendidas', p:['Deus achou Israel num deserto uivante e o guardou como a menina dos olhos (Dt 32:10). Como a águia mexe o ninho, voa sobre os filhotes e os carrega nas asas, Deus ensinou o povo a voar (Dt 32:11).','Na terra, Deus o alimentou com mel da rocha, azeite e o melhor do trigo (Dt 32:13-14). O cuidado de Deus é o pano de fundo da acusação que vem a seguir.'], src:'Êx 19:4; Dt 32:7-14; Sl 17:8; Zc 2:8.'},
  jesurum:{tipo:'teo', t:'Desprezou a Rocha', p:['Jesurum ("o reto") é um nome carinhoso para Israel. Mas, engordado, deu coices e desprezou a Rocha da sua salvação, servindo a demônios e a deuses novos (Dt 32:15-17).','Deus o provocaria com "o que não é povo" (Dt 32:21); Paulo diz que isso se cumpre na entrada dos gentios (Rm 10:19). O cântico termina com esperança: alegrai-vos, nações, com o seu povo (Dt 32:43; Rm 15:10). E o Apocalipse fala do cântico de Moisés e do Cordeiro (Ap 15:3).'], src:'Dt 32:15-43; Rm 10:19; 15:10; Hb 10:30; Ap 15:3-4.'}
 },
 endTitle:'A Rocha', endText:'Moisés cantou diante de todo o povo. Chamou céus e terra para ouvir: Deus é a Rocha, de obra perfeita, sem injustiça. Achou Israel no deserto e o guardou como a menina dos olhos, como a águia leva os filhotes nas asas. Mas Jesurum engordou, deu coices e desprezou a Rocha. Deus disciplinaria o seu povo, porque só ele mata e faz viver, fere e sara; e no fim as nações se alegrariam com o seu povo.',
 events:[['Ouvi, ó céus','Dt 32:1'],['Ele é a Rocha','Dt 32:4'],['Como a menina do seu olho','Dt 32:10'],['Como a águia','Dt 32:11'],['Jesurum deu coices','Dt 32:15'],['Eu mato e faço viver','Dt 32:39']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque bebiam da pedra espiritual que os seguia; e a pedra era Cristo.','1Co 10:4'],['Alegrai-vos, gentios, com o seu povo.','Rm 15:10'],['E cantavam o cântico de Moisés, servo de Deus, e o cântico do Cordeiro.','Ap 15:3']]},
 promessa:{t:'Deus guarda o seu povo como a menina dos olhos', ref:'Dt 32:10-11'},
 versiculo:{v:'Ele é a Rocha cuja obra é perfeita, porque todos os seus caminhos juízo são', ref:'Dt 32:4'},
 conversa:['Como Deus é chamado no cântico? (Dt 32:4)','Que imagem de ave Moisés usa? (Dt 32:11)','O que Jesurum fez? (Dt 32:15)'],
 read:'Leiam Deuteronômio 32:1-14 em voz alta, como um cântico. Perguntem: Deus tem sido a minha Rocha?',
 estudo:{
  leitura:'Deuteronômio 32; Êxodo 19:4; Salmo 18:1-3; 1 Coríntios 10:1-4; Apocalipse 15:3-4',
  interpretar:[
   {q:'Por que Deus é chamado de Rocha?',
    ops:['Porque é firme, fiel e refúgio seguro','Porque morava no monte Sinai','Porque é frio e não se comove'],
    com:'A sua obra é perfeita... Deus é a verdade (Dt 32:4). A Rocha não muda, ao contrário do povo inconstante.', refs:'Dt 32:4,15,18; Sl 18:2'},
   {q:'O que a imagem da águia ensina?',
    com:'Deus desfaz o ninho confortável para ensinar a voar, mas está por baixo, pronto a carregar nas asas (Dt 32:11). A provação vem com cuidado.', refs:'Dt 32:10-12; Êx 19:4'},
   {q:'Como o cântico termina?',
    ops:['Com as nações se alegrando com o povo de Deus','Com Israel sozinho, separado de todas as nações','Com a destruição final do povo de Deus'],
    com:'Alegrai-vos, nações, com o seu povo (Dt 32:43). Paulo cita isso sobre os gentios que louvam a Deus em Cristo (Rm 15:10).', refs:'Dt 32:43; Rm 15:9-10'}
  ],
  comparar:{t:'a Rocha', passagens:[
    {ref:'Dt 32:4', t:'Ele é a Rocha cuja obra é perfeita.'},
    {ref:'Sl 18:2', t:'O Senhor é o meu rochedo, e o meu lugar forte.'},
    {ref:'1Co 10:4', t:'A pedra era Cristo.'}],
   q:'O que essas passagens mostram?',
   com:'Deus, a Rocha de Moisés e de Davi, é Cristo, a pedra que acompanhou o povo no deserto.'},
  cristo:'O cântico de Moisés chama Deus de Rocha, e Paulo diz que a rocha era Cristo (1Co 10:4). Ele é a Rocha da salvação que Jesurum desprezou, a pedra rejeitada que virou a principal da esquina (Mt 21:42). No céu se canta o cântico de Moisés e do Cordeiro (Ap 15:3).',
  aplicar:['Em que você tem "engordado e dado coices", esquecendo a Rocha?','Escreva uma frase de louvor usando a imagem da águia.']
 }});

/* ===================== Dt 33 ===================== */
CAPS.push({...ERA, id:'dt-27', title:'Deuteronômio 33: a bênção das tribos', ref:'Dt 33',
 scenes:[
  {place:'Antes da sua morte', ref:'Dt 33:1-5', bg:'nebo', cue:'alianca', flags:{gente:[{...MOI, x:200}]},
   hot:[{n:'bencao',x:300,y:240,label:'O homem de Deus'}], beats:[
    {nar:'Esta, porém, é a bênção com que Moisés, homem de Deus, abençoou os filhos de Israel antes da sua morte.', ref:'Dt 33:1'},
    {game:'lacuna', w:'bênção', ops:['lei','guerra']},
    {who:'Moisés', t:'Na verdade, amas os povos; todos os teus santos estão na tua mão.', ref:'Dt 33:3'},
    {game:'texto', q:'Como Moisés é chamado neste capítulo?', ops:['Homem de Deus','Rei de Israel','Sumo sacerdote'], ref:'Dt 33:1', tip:'O primeiro a receber esse título na Bíblia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Tribo por tribo', ref:'Dt 33:6-25', bg:'arraial', cue:'abraao', flags:{gente:HEB.map((h,i) => ({...h, x:130 + i*70}))},
   hot:[{n:'tribos',x:300,y:250,label:'O amado do Senhor'}], beats:[
    {who:'Moisés', t:'De Benjamim disse: o amado do Senhor habitará seguro com ele; todo o dia o cobrirá, e morará entre os seus ombros.', ref:'Dt 33:12'},
    {game:'lacuna', w:'Benjamim', ops:['Simeão','Rúben']},
    {who:'Moisés', t:'De Aser disse: o ferro e o metal serão o teu calçado; e a tua força será como os teus dias.', ref:'Dt 33:24-25'},
    {game:'classificar', prompt:'Que tribo recebeu esta bênção?', cats:['Levi','Benjamim','José','Aser'], ref:'Dt 33', done:'Cada tribo recebeu uma palavra própria; Simeão não é citado, absorvido depois por Judá.', items:[
      {t:'Ensinarão os teus juízos a Jacó', c:'Levi', ref:'Dt 33:10'},
      {t:'O amado do Senhor habitará seguro', c:'Benjamim', ref:'Dt 33:12'},
      {t:'A benevolência daquele que habitava na sarça', c:'José', ref:'Dt 33:16'},
      {t:'A tua força será como os teus dias', c:'Aser', ref:'Dt 33:25'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os braços eternos', ref:'Dt 33:26-29', bg:'nebo', cue:'sonho', flags:{gente:[{...MOI, x:200}]},
   hot:[{n:'bracos',x:300,y:240,label:'Por baixo'}], beats:[
    {who:'Moisés', t:'O Deus eterno te seja por habitação, e por baixo sejam os braços eternos.', ref:'Dt 33:27'},
    {game:'lacuna', w:'braços', ops:['muros','montes']},
    {who:'Moisés', t:'Bem-aventurado tu, ó Israel! Quem é como tu? Um povo salvo pelo Senhor, o escudo do teu socorro.', ref:'Dt 33:29'},
    {game:'ordem', prompt:'Ponha a bênção em ordem.', items:['O Senhor veio do Sinai','Rúben viva e não morra','Judá: ouve a sua voz','Levi ensina os juízos','Benjamim, o amado','José, a bênção da sarça','Os braços eternos','Bem-aventurado, Israel'], ref:'Dt 33', done:'As últimas palavras de Moisés não foram de acusação, mas de bênção.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Deus eterno te seja por habitação, e por baixo sejam os braços eternos', ref:'Dt 33:27'}
  ]}
 ],
 notes:{
  bencao:{tipo:'teo', t:'O homem de Deus', p:['Como Jacó em Gênesis 49, Moisés abençoou as tribos antes de morrer (Dt 33:1). É a primeira vez que a Bíblia chama alguém de "homem de Deus"; depois o título vai para Samuel, Elias, Eliseu e outros profetas.','A bênção começa com Deus vindo do Sinai com os santos e dando a lei, "herança da congregação de Jacó" (Dt 33:2-4). E afirma: todos os teus santos estão na tua mão (Dt 33:3).'], src:'Gn 49; Dt 33:1-5; 1Sm 9:6; 1Rs 17:18; 1Tm 6:11.'},
  tribos:{tipo:'hist', t:'O amado do Senhor', p:['Levi, que em Gênesis 49 recebeu repreensão, aqui é abençoado por ter ficado do lado do Senhor no bezerro de ouro: ensinaria a lei e poria incenso no altar (Dt 33:8-11; Êx 32:26-29).','Benjamim habitaria entre os "ombros" de Deus: o templo ficaria na fronteira de Benjamim (Dt 33:12). José recebe a "benevolência daquele que habitava na sarça" (Dt 33:16). A Aser: a tua força será como os teus dias (Dt 33:25). Simeão não é citado.'], src:'Gn 49:5-7; Êx 32:26-29; Dt 33:6-25; Js 18:16; 19:1-9.'},
  bracos:{tipo:'teo', t:'Por baixo', p:['Moisés termina com o refúgio do povo: o Deus eterno é a tua habitação, e por baixo estão os braços eternos (Dt 33:27). Henry diz que, por mais baixo que o povo de Deus seja levado, os braços eternos estão por baixo dele.','Henry acrescenta que, em qualquer perigo ou necessidade, eles tinham um Deus eterno a quem recorrer. Bem-aventurado o povo salvo pelo Senhor (Dt 33:29).'], src:'Dt 33:26-29; Sl 90:1-2; Is 40:28-31; Matthew Henry, Comentário sobre Deuteronômio 33.'}
 },
 endTitle:'Os braços eternos', endText:'Antes de morrer, Moisés, o homem de Deus, abençoou as tribos uma por uma: Rúben viva, Judá seja ouvido, Levi ensine a lei, Benjamim, o amado, habite seguro, José receba a bênção daquele que habitava na sarça, e a força de Aser seja como os seus dias. E terminou: o Deus eterno é a tua habitação, e por baixo estão os braços eternos; bem-aventurado és tu, Israel, povo salvo pelo Senhor.',
 events:[['Moisés, homem de Deus','Dt 33:1'],['O Senhor veio do Sinai','Dt 33:2'],['Levi ensinará os juízos','Dt 33:10'],['Benjamim, o amado','Dt 33:12'],['Os braços eternos','Dt 33:27'],['Bem-aventurado, Israel','Dt 33:29']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E ninguém as arrebatará das minhas mãos.','Jo 10:28'],['Tu, porém, ó homem de Deus, foge destas coisas.','1Tm 6:11'],['Abençoou-nos com todas as bênçãos espirituais nos lugares celestiais em Cristo.','Ef 1:3']]},
 promessa:{t:'Os braços eternos estão por baixo do povo de Deus', ref:'Dt 33:27'},
 versiculo:{v:'O Deus eterno te seja por habitação, e por baixo sejam os braços eternos', ref:'Dt 33:27'},
 conversa:['Como Moisés é chamado? (Dt 33:1)','O que Moisés disse de Benjamim? (Dt 33:12)','O que está "por baixo" do povo de Deus? (Dt 33:27)'],
 read:'Leiam Deuteronômio 33:26-29 e João 10:27-30. Perguntem: estou descansando nos braços eternos?',
 estudo:{
  leitura:'Gênesis 49; Deuteronômio 33; Salmo 90:1-2; João 10:27-30; Efésios 1:3',
  interpretar:[
   {q:'Por que Levi é abençoado aqui, se foi repreendido em Gênesis 49?',
    ops:['Porque ficou do lado do Senhor no bezerro de ouro','Porque era a tribo mais numerosa e mais rica de Israel','Porque Moisés era levita e quis proteger os parentes'],
    com:'Os levitas ficaram com Moisés quando o povo fez o bezerro (Êx 32:26-29). A fidelidade transformou a história da tribo (Dt 33:8-11).', refs:'Gn 49:5-7; Êx 32:26-29; Dt 33:8-11'},
   {q:'O que significa "a tua força será como os teus dias"?',
    com:'Que Deus daria força na medida de cada dia (Dt 33:25), como o maná dado dia a dia. Paulo aprendeu: a minha graça te basta (2Co 12:9).', refs:'Dt 33:25; Mt 6:34; 2Co 12:9'},
   {q:'Qual é a última imagem de Moisés sobre Deus?',
    ops:['Uma casa e braços eternos por baixo','Um trono alto e uma espada na mão','Um mar aberto e um caminho no meio'],
    com:'O Deus eterno te seja por habitação, e por baixo sejam os braços eternos (Dt 33:27).', refs:'Dt 33:27; Sl 90:1'}
  ],
  comparar:{t:'nas mãos de Deus', passagens:[
    {ref:'Dt 33:3', t:'Todos os teus santos estão na tua mão.'},
    {ref:'Dt 33:27', t:'Por baixo sejam os braços eternos.'},
    {ref:'Jo 10:28', t:'Ninguém as arrebatará das minhas mãos.'}],
   q:'O que essas passagens mostram?',
   com:'O povo de Deus está seguro nas mãos e nos braços dele; Jesus garante o mesmo às suas ovelhas.'},
  cristo:'Moisés terminou abençoando, não acusando. Jesus, ao subir ao céu, também levantou as mãos e abençoou os seus (Lc 24:50-51). Ele é a habitação eterna do seu povo e diz das ovelhas: ninguém as arrebatará das minhas mãos (Jo 10:28). Nele somos abençoados com todas as bênçãos (Ef 1:3).',
  aplicar:['Abençoe hoje, com palavras, cada pessoa da sua casa.','Descanse num problema pensando nos "braços eternos por baixo".']
 }});

/* ===================== Dt 34 ===================== */
CAPS.push({...ERA, id:'dt-28', title:'Deuteronômio 34: a morte de Moisés no Nebo', ref:'Dt 34',
 scenes:[
  {place:'Ao cume de Pisga', ref:'Dt 34:1-4', bg:'nebo', cue:'luto', flags:{gente:[{...MOI, x:180}]},
   hot:[{n:'ve',x:300,y:240,label:'De Dã a Zoar'}], beats:[
    {nar:'Então, subiu Moisés das campinas de Moabe ao monte Nebo, ao cume de Pisga, que está defronte de Jericó; e o Senhor mostrou-lhe toda a terra, desde Gileade até Dã, e todo o Naftali, e toda a terra de Judá até ao mar último.', ref:'Dt 34:1-2'},
    {game:'lacuna', w:'Nebo', ops:['Sinai','Carmelo']},
    {who:'O Senhor', t:'Esta é a terra de que jurei a Abraão, a Isaque e a Jacó, dizendo: à tua semente a darei; mostro-ta para a veres com os teus olhos; porém lá não passarás.', ref:'Dt 34:4'},
    {game:'texto', q:'O que Deus mostrou a Moisés do monte?', ops:['Toda a terra prometida aos patriarcas','O Egito','O mar Vermelho'], ref:'Dt 34:1-4', tip:'De Gileade a Dã, até o mar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ninguém sabe a sua sepultura', ref:'Dt 34:5-8', bg:'nebo', cue:'luto', flags:{gente:HEB.map((h,i) => ({...h, x:130 + i*70}))},
   hot:[{n:'sepultura',x:300,y:240,label:'Conforme o dito do Senhor'}], beats:[
    {nar:'Assim, morreu ali Moisés, servo do Senhor, na terra de Moabe, conforme o dito do Senhor. E o sepultou num vale, na terra de Moabe; e ninguém tem sabido até hoje a sua sepultura.', ref:'Dt 34:5-6'},
    {game:'lacuna', w:'sepultura', ops:['casa','vara']},
    {nar:'Era Moisés da idade de cento e vinte anos quando morreu; os seus olhos nunca se escureceram, nem perdeu o seu vigor. E os filhos de Israel prantearam a Moisés trinta dias.', ref:'Dt 34:7-8'},
    {game:'texto', q:'Quem sepultou Moisés?', ops:['O próprio Senhor, num vale de Moabe','Josué, em Jericó','Os egípcios'], ref:'Dt 34:6', tip:'Ninguém sabe onde.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Nunca mais se levantou', ref:'Dt 34:9-12', bg:'arraial', cue:'alianca', flags:{gente:[{...JOS, x:200},...HEB.slice(0,2).map((h,i) => ({...h, x:120 + i*180}))]},
   hot:[{n:'face',x:300,y:240,label:'Face a face'}], beats:[
    {nar:'E Josué, filho de Num, foi cheio do espírito de sabedoria, porquanto Moisés tinha posto sobre ele as suas mãos.', ref:'Dt 34:9'},
    {nar:'E nunca mais se levantou em Israel profeta algum como Moisés, a quem o Senhor conhecera face a face.', ref:'Dt 34:10'},
    {game:'lacuna', w:'face', ops:['voz','vara']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Moisés sobe ao cume de Pisga','Deus lhe mostra toda a terra','Moisés morre, conforme o dito do Senhor','Deus o sepulta num vale de Moabe','Israel chora trinta dias','Josué, cheio do espírito de sabedoria, assume'], ref:'Dt 34', done:'Assim termina a Torá: Moisés vê a promessa, morre, e o povo fica pronto para atravessar com Josué.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Nunca mais se levantou em Israel profeta algum como Moisés', ref:'Dt 34:10'}
  ]}
 ],
 notes:{
  ve:{tipo:'hist', t:'De Dã a Zoar', p:['Do monte Nebo, no cume do Pisga, Deus mostrou a Moisés a terra inteira: Gileade, Dã, Naftali, Efraim, Manassés, Judá até o mar, o Neguebe e a planície de Jericó até Zoar (Dt 34:1-3).','Era a terra jurada a Abraão, Isaque e Jacó (Dt 34:4). Do alto do Nebo (Ras Siyagha, na Jordânia) se vê o vale do Jordão e, em dia claro, os montes de Jerusalém.'], src:'Gn 12:7; Dt 3:27; 34:1-4.'},
  sepultura:{tipo:'teo', t:'Conforme o dito do Senhor', p:['Moisés morreu "conforme o dito do Senhor", ou, literalmente, "pela boca do Senhor" (Dt 34:5). Henry diz que Moisés morreu muito serenamente, segundo a vontade de Deus.','O próprio Deus o sepultou, e ninguém sabe onde (Dt 34:6); Henry lembra que o lugar não ficou conhecido, talvez para que não virasse objeto de culto. Aos cento e vinte anos, ainda tinha olhos claros e vigor (Dt 34:7). Judas menciona a disputa pelo corpo de Moisés (Jd 9).'], src:'Dt 34:5-8; Jd 9; Matthew Henry, Comentário sobre Deuteronômio 34.'},
  face:{tipo:'teo', t:'Face a face', p:['Josué assumiu cheio do espírito de sabedoria, porque Moisés lhe impôs as mãos, e o povo lhe obedeceu (Dt 34:9).','O livro termina dizendo que nunca mais houve profeta como Moisés, que Deus conheceu face a face (Dt 34:10-12). Essa frase deixa Israel esperando o Profeta prometido em Dt 18:15. Hebreus diz que Moisés foi fiel como servo, mas Cristo, como Filho (Hb 3:5-6). E no monte da transfiguração, Moisés finalmente esteve na terra, falando com Jesus (Lc 9:30-31).'], src:'Dt 18:15-18; 34:9-12; Lc 9:28-31; Jo 1:17; Hb 3:1-6.'}
 },
 endTitle:'Moisés, servo do Senhor', endText:'Moisés subiu ao cume do Pisga, no monte Nebo, e Deus lhe mostrou toda a terra prometida aos patriarcas, mas disse que ele não entraria. Ali morreu Moisés, servo do Senhor, aos cento e vinte anos, ainda com a vista clara e o vigor; o próprio Deus o sepultou num vale de Moabe, e ninguém sabe onde. Israel chorou trinta dias, e Josué, cheio do espírito de sabedoria, assumiu. Nunca mais houve profeta como Moisés, que conheceu a Deus face a face.',
 events:[['Ao cume de Pisga','Dt 34:1'],['Esta é a terra que jurei','Dt 34:4'],['Morreu Moisés, servo do Senhor','Dt 34:5'],['Ninguém sabe a sua sepultura','Dt 34:6'],['Trinta dias de pranto','Dt 34:8'],['Face a face','Dt 34:10']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque a lei foi dada por Moisés; a graça e a verdade vieram por Jesus Cristo.','Jo 1:17'],['E eis que estavam falando com ele dois varões, que eram Moisés e Elias.','Lc 9:30'],['Moisés foi fiel em toda a sua casa, como servo... mas Cristo, como Filho.','Hb 3:5-6']]},
 promessa:{t:'Deus cumpre a promessa e continua a obra depois dos seus servos', ref:'Dt 34:4,9'},
 versiculo:{v:'Nunca mais se levantou em Israel profeta algum como Moisés', ref:'Dt 34:10'},
 conversa:['O que Deus mostrou a Moisés? (Dt 34:1-4)','Quem sepultou Moisés? (Dt 34:6)','Como Moisés conhecia a Deus? (Dt 34:10)'],
 read:'Leiam Deuteronômio 34 e Lucas 9:28-36. Perguntem: onde Moisés finalmente esteve na terra prometida?',
 estudo:{
  leitura:'Deuteronômio 34; Lucas 9:28-36; João 1:14-18; Hebreus 3:1-6; Judas 9',
  interpretar:[
   {q:'Por que Deus mostrou a terra se Moisés não entraria?',
    ops:['Para que visse a promessa cumprida para o povo','Para que sentisse mais tristeza por ter pecado','Para que escolhesse o lugar da sua sepultura'],
    com:'Mostro-ta para a veres com os teus olhos (Dt 34:4). Moisés morreu vendo que Deus foi fiel.', refs:'Dt 34:1-4; Hb 11:13'},
   {q:'Por que ninguém sabe onde Moisés foi sepultado?',
    com:'Porque Deus mesmo o sepultou (Dt 34:6). Assim nenhum túmulo virou lugar de culto: a glória ficava com Deus, não com o servo.', refs:'Dt 34:6; Jd 9'},
   {q:'O que "nunca mais se levantou profeta como Moisés" deixa no ar?',
    ops:['A espera pelo Profeta prometido em Dt 18','A certeza de que Josué seria maior que ele','A ideia de que Deus já não falaria ao povo'],
    com:'Deus tinha prometido um profeta como Moisés (Dt 18:15). O final do livro mostra que ele ainda não tinha vindo; os apóstolos o reconhecem em Jesus (At 3:22).', refs:'Dt 18:15; 34:10; At 3:22'}
  ],
  comparar:{t:'Moisés e Cristo', passagens:[
    {ref:'Dt 34:10', t:'Nunca mais se levantou em Israel profeta algum como Moisés.'},
    {ref:'Jo 1:17', t:'A lei foi dada por Moisés; a graça e a verdade vieram por Jesus Cristo.'},
    {ref:'Hb 3:5-6', t:'Moisés foi fiel... como servo... mas Cristo, como Filho.'}],
   q:'O que essas passagens mostram?',
   com:'Moisés foi o maior profeta da antiga aliança; Cristo é maior, o Filho que traz graça e verdade.'},
  cristo:'Moisés viu a terra do Nebo, morreu e foi sepultado por Deus. Ele conheceu a Deus face a face, mas a promessa de um profeta maior continuou de pé. Jesus é esse Profeta e mais: o Filho que vê o Pai e o revela (Jo 1:18). No monte da transfiguração, Moisés apareceu na terra, falando com Jesus sobre a sua partida em Jerusalém (Lc 9:30-31).',
  aplicar:['Agradeça por um "Moisés" que Deus usou na sua vida.','Viva hoje de modo que, depois de você, a obra de Deus continue.']
 }});

})();
