/* Era 0 — O princípio: Gênesis 1 a 11 e Jó 37 a 41 (antes de Ur).
   Regras: texto seguindo a ARC de perto, cada linha com o seu versículo; só fala quem o texto diz que falou;
   Deus nunca é desenhado. Antes de Gênesis 3:7 Adão e Eva não aparecem nas gravuras.
   Linha teológica: docs/linha-teologica.md (Cristo no centro: Jo 1:1-3; Cl 1:16; Gn 3:15). */
window.CAPS = window.CAPS || [];
(function(){
const ADAO = {id:'adao', nm:'Adão', r:'laD'}, EVA = {id:'eva', nm:'Eva', k:'woman', r:'laB'};
const NOE = {id:'noe', nm:'Noé', k:'old', r:'laA'}, JO = {id:'jo', nm:'Jó', k:'old', r:'laD'};
const ERA = {era:'origens', eraName:'O princípio'};
/* Adão e Eva depois de Gn 3:7: aventais de folhas, e depois túnicas de peles (Gn 3:21) */
const ADAO2 = {...ADAO, r:'laC'}, EVA2 = {...EVA, r:'laE'};

/* ===================== 1. No princípio ===================== */
CAPS.push({...ERA, id:'criacao', title:'No princípio', ref:'Gn 1:1 – 2:3',
 scenes:[
  {place:'Haja luz', ref:'Gn 1:1-5', bg:'criacao', cue:'sonho', flags:{dia:0, gente:[]},
   hot:[{n:'palavra-criadora',x:200,y:260,label:'Deus disse'}], beats:[
    {nar:'No princípio, criou Deus os céus e a terra.', ref:'Gn 1:1'},
    {nar:'A terra era sem forma e vazia; e havia trevas sobre a face do abismo; e o Espírito de Deus se movia sobre a face das águas.', ref:'Gn 1:2'},
    {set:{dia:1}, who:'Deus', t:'Haja luz.', ref:'Gn 1:3'},
    {nar:'E houve luz. E viu Deus que era boa a luz; e fez Deus separação entre a luz e as trevas.', ref:'Gn 1:3-4'},
    {game:'lacuna', w:'luz', ops:['água','terra']},
    {game:'texto', q:'Como Deus criou a luz?', ops:['Falando: "Haja luz"','Juntando o que já existia','Lutando contra as trevas'], ref:'Gn 1:3', tip:'Veja o que Deus fez antes de haver luz.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Seis dias', ref:'Gn 1:6-25', bg:'criacao', cue:'abraao', flags:{dia:5, gente:[]},
   hot:[{n:'sete-dias',x:200,y:240,label:'Os sete dias'}], beats:[
    {nar:'Deus fez a expansão e chamou-a céus; ajuntou as águas, e apareceu a porção seca, e a terra produziu erva e árvores que davam fruto segundo a sua espécie.', ref:'Gn 1:6-12'},
    {nar:'Fez os dois grandes luminares e as estrelas; e criou os peixes do mar, as aves dos céus e os animais da terra, cada um conforme a sua espécie.', ref:'Gn 1:14-25'},
    {game:'ordem', prompt:'Ponha os dias da criação em ordem.', items:['A luz','O firmamento, separando as águas','A terra seca e as plantas','O sol, a lua e as estrelas','As aves e os peixes','Os animais e o homem'], ref:'Gn 1:3-27', done:'Seis dias de obra, e no sétimo o descanso. Toque na figura para ver cada dia.'},
    {explore:'Toque no ponto e depois em cada dia da figura.', minHot:1}
  ]},
  {place:'À nossa imagem', ref:'Gn 1:26 – 2:3', bg:'criacao', cue:'alianca', flags:{dia:6, gente:[]},
   hot:[{n:'imagem',x:200,y:260,label:'A imagem de Deus'}], beats:[
    {who:'Deus', t:'Façamos o homem à nossa imagem, conforme a nossa semelhança; e domine sobre os peixes do mar, e sobre as aves dos céus, e sobre toda a terra.', ref:'Gn 1:26'},
    {nar:'E criou Deus o homem à sua imagem; à imagem de Deus o criou; macho e fêmea os criou.', ref:'Gn 1:27'},
    {game:'lacuna', w:'imagem', ops:['sombra','força']},
    {nar:'E viu Deus tudo quanto tinha feito, e eis que era muito bom. No sétimo dia Deus acabou a sua obra, descansou, abençoou o dia sétimo e o santificou.', ref:'Gn 1:31 – 2:3'},
    {game:'texto', q:'O que Deus disse de tudo o que tinha feito, no fim do sexto dia?', ops:['Era muito bom','Estava incompleto','Era perigoso'], ref:'Gn 1:31', tip:'Nas outras vezes era "bom"; agora é mais.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'No princípio, criou Deus os céus e a terra', ref:'Gn 1:1'}
  ]}
 ],
 notes:{
  'palavra-criadora':{tipo:'teo', t:'Deus disse, e foi feito', p:['Gênesis 1 repete: "E disse Deus... e assim foi." Pela palavra do Senhor foram feitos os céus (Sl 33:6). Pela fé entendemos que os mundos foram criados pela palavra de Deus (Hb 11:3).','João começa o evangelho do mesmo jeito: No princípio era o Verbo... todas as coisas foram feitas por ele (Jo 1:1-3). Cristo é a Palavra por quem tudo foi criado, e nele tudo subsiste (Cl 1:16-17).'], src:'Gn 1:1-3; Sl 33:6,9; Jo 1:1-3; Cl 1:16-17; Hb 11:3.'},
  'sete-dias':{tipo:'hist', t:'Os sete dias', p:['Toque em cada dia da figura para ver o que a Bíblia diz e o que se sabe dos povos vizinhos.','Os cristãos fiéis à Escritura discordam sobre a duração dos dias: dias de 24 horas, longos períodos ou uma moldura literária. Concordam no que o texto afirma: um só Deus criou tudo do nada, com ordem, e tudo era bom.'], src:'Gn 1:1 – 2:3; Êx 20:11; Sl 104.'},
  imagem:{tipo:'teo', t:'A imagem de Deus', p:['Só o ser humano é criado "à imagem de Deus" (Gn 1:27): para conhecer a Deus, representá-lo e governar a criação como mordomo. Por isso toda vida humana tem dignidade (Gn 9:6; Tg 3:9).','A imagem foi manchada pelo pecado, mas Cristo é a imagem perfeita do Deus invisível (Cl 1:15), e quem está nele é renovado conforme a imagem daquele que o criou (Cl 3:10).'], src:'Gn 1:26-28; 9:6; Sl 8; Cl 1:15; 3:10; Tg 3:9.'}
 },
 endTitle:'Muito bom', endText:'Deus falou, e houve luz. Em seis dias ele formou e encheu os céus e a terra, criou o homem e a mulher à sua imagem, viu que tudo era muito bom e descansou no sétimo dia.',
 events:[['Haja luz','Gn 1:3'],['O firmamento separa as águas','Gn 1:7'],['A terra produz plantas','Gn 1:12'],['Os luminares e as estrelas','Gn 1:16'],['O homem à imagem de Deus','Gn 1:27'],['Deus descansa no sétimo dia','Gn 2:2']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['No princípio era o Verbo... Todas as coisas foram feitas por ele.','Jo 1:1-3'],['Nele foram criadas todas as coisas que há nos céus e na terra.','Cl 1:16'],['Se alguém está em Cristo, nova criatura é.','2Co 5:17']]},
 promessa:{t:'O Deus que criou pela palavra é o mesmo que fará nova criação em Cristo', ref:'Gn 1:1; 2Co 5:17; Ap 21:5'},
 versiculo:{v:'No princípio, criou Deus os céus e a terra', ref:'Gn 1:1'},
 conversa:['O que Deus usou para criar o mundo? (Gn 1:3; Hb 11:3)','O que significa o homem ter sido criado à imagem de Deus? (Gn 1:26-27)','Por que Deus descansou no sétimo dia, se ele não se cansa? (Gn 2:2-3; Is 40:28)'],
 read:'Leiam Gênesis 1:1-5, 26-31 e João 1:1-5. Perguntem: quem é o Verbo por quem tudo foi feito?',
 estudo:{
  leitura:'Gênesis 1:1 – 2:3; Salmo 33:6-9; Salmo 104; João 1:1-5; Colossenses 1:15-17; Hebreus 11:3',
  interpretar:[
   {q:'Segundo João 1:1-3 e Colossenses 1:16, por meio de quem todas as coisas foram criadas?',
    ops:['Por meio do Verbo, o Filho de Deus','Por meio dos anjos, os mensageiros de Deus','Por meio da matéria que já existia antes'],
    com:'Todas as coisas foram feitas por ele, e sem ele nada do que foi feito se fez (Jo 1:3). Nele foram criadas todas as coisas (Cl 1:16). Gênesis 1 é a obra do Deus triúno: o Pai fala, o Espírito se move sobre as águas (Gn 1:2), e o Filho é a Palavra criadora.', refs:'Gn 1:1-3; Jo 1:1-3; Cl 1:15-17'},
   {q:'Os povos vizinhos adoravam o sol, a lua e os animais. O que Gênesis 1 ensina a esse respeito?',
    com:'Tudo o que os povos adoravam aparece em Gênesis 1 como criatura: o sol e a lua são "luminares" que servem, os grandes animais do mar são obra de Deus. Só o Criador é digno de adoração. Paulo descreve o pecado humano assim: honraram e serviram mais a criatura do que o Criador (Rm 1:25).', refs:'Gn 1:14-21; Dt 4:19; Rm 1:20-25'},
   {q:'O que Paulo diz que acontece com quem está em Cristo (2Co 5:17)?',
    ops:['É nova criatura','Volta a ser como Adão antes da queda por esforço próprio','Deixa de ser criatura'],
    com:'Se alguém está em Cristo, nova criatura é (2Co 5:17). O Deus que disse "haja luz" resplandeceu em nosso coração para iluminação do conhecimento da glória de Deus, na face de Jesus Cristo (2Co 4:6). A salvação é uma nova criação, tão obra de Deus quanto a primeira.', refs:'2Co 4:6; 5:17; Ap 21:5'}
  ],
  comparar:{t:'luz e criação', passagens:[
    {ref:'Gn 1:3', t:'Disse Deus: Haja luz. E houve luz.'},
    {ref:'Jo 1:4-5', t:'Nele estava a vida, e a vida era a luz dos homens; a luz resplandece nas trevas.'},
    {ref:'2Co 4:6', t:'Deus, que disse que das trevas resplandecesse a luz, resplandeceu em nosso coração.'}],
   q:'O que essas passagens mostram sobre a luz?',
   com:'A primeira palavra de Deus na Bíblia cria a luz. João mostra que Cristo é a luz que as trevas não venceram, e Paulo diz que Deus faz no coração do pecador o que fez no primeiro dia: manda a luz brilhar onde só havia trevas.'},
  cristo:'Toda a Bíblia começa com Deus criando pela sua palavra, e João mostra que essa Palavra é Cristo: todas as coisas foram feitas por ele (Jo 1:3). O Filho é a imagem do Deus invisível, por quem e para quem tudo foi criado (Cl 1:15-16). O mesmo Cristo que fez o mundo veio a ele, nascido em Belém, para fazer nova criação (2Co 5:17).',
  aplicar:['Leia o Salmo 8. O que muda na forma como você vê a si mesmo e os outros sabendo que todos são criados à imagem de Deus?','Em que área da sua vida você precisa que Deus diga de novo "haja luz"?']
 }});

/* ===================== 2. Onde estavas tu? ===================== */
CAPS.push({...ERA, id:'jo-criacao', title:'Onde estavas tu? Deus fala a Jó', ref:'Jó 37–42',
 scenes:[
  {place:'As maravilhas de Deus', ref:'Jó 37:1-24', bg:'redemoinho', cue:'luto', flags:{cinza:true, gente:[{...JO, x:120},{id:'eliu',nm:'Eliú',r:'laE',x:250}]},
   hot:[{n:'jo-livro',x:280,y:280,label:'Quem era Jó?'}], beats:[
    {nar:'Jó perdeu os filhos, os bens e a saúde, e se assentou na cinza. Os amigos o acusaram, e Jó pediu que Deus lhe respondesse.', ref:'Jó 2:8; 31:35'},
    {who:'Eliú', t:'Com a sua voz troveja Deus maravilhosamente; faz grandes coisas, que nós não compreendemos.', ref:'Jó 37:5'},
    {who:'Eliú', t:'Inclina, Jó, os teus ouvidos a isto; para e considera as maravilhas de Deus.', ref:'Jó 37:14'},
    {game:'lacuna', w:'maravilhas', ops:['riquezas','dores']},
    {game:'texto', q:'O que Eliú pediu que Jó fizesse?', ops:['Que parasse e considerasse as maravilhas de Deus','Que acusasse a Deus','Que fugisse para o deserto'], ref:'Jó 37:14', tip:'Ele pede atenção, não respostas.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Do meio do redemoinho', ref:'Jó 38:1-38', bg:'redemoinho', cue:'abraao', flags:{cinza:true, gente:[{...JO, x:120}]},
   hot:[{n:'perguntas-jo',x:250,y:250,label:'As perguntas de Deus'}], beats:[
    {nar:'Depois disso, o Senhor respondeu a Jó de um redemoinho.', ref:'Jó 38:1'},
    {who:'O Senhor', t:'Onde estavas tu quando eu fundava a terra? Faze-mo saber, se tens inteligência.', ref:'Jó 38:4'},
    {who:'O Senhor', t:'Quando as estrelas da alva juntas alegremente cantavam, e todos os filhos de Deus rejubilavam?', ref:'Jó 38:7'},
    {game:'texto', q:'O que o Senhor perguntou a Jó primeiro?', ops:['Onde estavas tu quando eu fundava a terra?','Por que reclamaste dos teus amigos?','Quantos filhos tiveste?'], ref:'Jó 38:4', tip:'É uma pergunta sobre a criação.'},
    {who:'O Senhor', t:'Até aqui virás, e não mais adiante, e aqui se quebrará o orgulho das tuas ondas.', ref:'Jó 38:11'},
    {game:'lacuna', w:'ondas', ops:['nuvens','estrelas']},
    {explore:'Toque no ponto e depois nas figuras do registro.', minHot:1}
  ]},
  {place:'O beemote e o leviatã', ref:'Jó 39 – 42:6', bg:'redemoinho', cue:'alianca', flags:{gente:[{...JO, x:200, bow:20}]},
   hot:[{n:'jo-resposta',x:280,y:260,label:'Agora te veem os meus olhos'}], beats:[
    {nar:'O Senhor perguntou a Jó pelo cavalo, pela avestruz, pela águia, pelo beemote e pelo leviatã: criaturas que só o Criador governa.', ref:'Jó 39:1 – 41:34'},
    {who:'Jó', t:'Eis que sou vil; que te responderia eu? A minha mão ponho à boca.', ref:'Jó 40:4'},
    {who:'Jó', t:'Bem sei eu que tudo podes, e nenhum dos teus pensamentos pode ser impedido.', ref:'Jó 42:2'},
    {game:'texto', q:'O que Jó reconheceu no fim?', ops:['Que Deus tudo pode, e nenhum dos seus planos pode ser impedido','Que os amigos tinham razão','Que nunca tinha sofrido de verdade'], ref:'Jó 42:2', tip:'Leia a segunda fala de Jó.'},
    {who:'Jó', t:'Com o ouvir dos meus ouvidos ouvi, mas agora te veem os meus olhos.', ref:'Jó 42:5'},
    {game:'quem', ops:['Eliú','O Senhor','Jó'], ref:'Jó 37–42', done:'Eliú prepara, o Senhor pergunta, e Jó se cala e adora.', items:[
      {t:'Para e considera as maravilhas de Deus.', who:'Eliú', ref:'Jó 37:14'},
      {t:'Onde estavas tu quando eu fundava a terra?', who:'O Senhor', ref:'Jó 38:4'},
      {t:'A minha mão ponho à boca.', who:'Jó', ref:'Jó 40:4'},
      {t:'Agora te veem os meus olhos.', who:'Jó', ref:'Jó 42:5'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Bem sei eu que tudo podes, e nenhum dos teus pensamentos pode ser impedido', ref:'Jó 42:2'}
  ]}
 ],
 notes:{
  'jo-livro':{tipo:'hist', t:'Quem era Jó?', p:['Jó vivia na terra de Uz, era sincero, reto e temente a Deus (Jó 1:1). O livro não diz quando viveu; muitos o situam no tempo dos patriarcas, porque Jó oferece sacrifícios como chefe de família e a sua riqueza se conta em rebanhos (Jó 1:3-5; 42:12).','Ezequiel o cita com Noé e Daniel (Ez 14:14), e Tiago lembra a sua paciência e o fim que o Senhor lhe deu (Tg 5:11).'], src:'Jó 1:1-5; 42:12-17; Ez 14:14; Tg 5:11.'},
  'perguntas-jo':{tipo:'teo', t:'As perguntas de Deus', p:['Deus não explica a Jó o porquê do sofrimento. Ele mostra quem é: o Criador que fundou a terra, governa as estrelas e alimenta os animais. Toque nas figuras para ver as criaturas das perguntas.','A resposta de Deus é ele mesmo. Quem conhece o Criador pode confiar nele mesmo sem entender tudo. Paulo termina assim a sua reflexão sobre os caminhos de Deus: Ó profundidade das riquezas... quão insondáveis são os seus juízos! (Rm 11:33-36).'], src:'Jó 38–41; Sl 104; Rm 11:33-36.'},
  'jo-resposta':{tipo:'teo', t:'Agora te veem os meus olhos', p:['Jó conhecia a Deus de ouvir falar; no redemoinho, encontrou-se com ele (Jó 42:5). Em vez de acusar, arrependeu-se no pó e na cinza (Jó 42:6). E o Senhor restaurou a Jó e o abençoou (Jó 42:10-12).','Jó tinha pedido um mediador entre ele e Deus (Jó 9:33) e dito: eu sei que o meu Redentor vive (Jó 19:25). Esse Redentor é Cristo, que sofreu sem culpa nenhuma e foi exaltado.'], src:'Jó 9:32-35; 19:25-27; 42:1-12; 1Tm 2:5.'}
 },
 endTitle:'O Criador responde', endText:'Jó pediu uma resposta, e o Senhor falou do meio do redemoinho: onde estavas tu quando eu fundava a terra? Diante do Criador, Jó se calou, se arrependeu e adorou.',
 events:[['Jó perde tudo e se assenta na cinza','Jó 2:8'],['Eliú: considera as maravilhas de Deus','Jó 37:14'],['O Senhor responde do redemoinho','Jó 38:1'],['Onde estavas tu?','Jó 38:4'],['A minha mão ponho à boca','Jó 40:4'],['Agora te veem os meus olhos','Jó 42:5']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Tendes ouvido da paciência de Jó e vistes o fim que o Senhor lhe deu.','Tg 5:11'],['Ó profundidade das riquezas, tanto da sabedoria como da ciência de Deus!','Rm 11:33'],['Todas as coisas foram criadas por ele e para ele.','Cl 1:16']]},
 promessa:{t:'Eu sei que o meu Redentor vive', ref:'Jó 19:25'},
 versiculo:{v:'Bem sei eu que tudo podes, e nenhum dos teus pensamentos pode ser impedido', ref:'Jó 42:2'},
 conversa:['O que Deus perguntou a Jó, e por que não explicou o sofrimento dele? (Jó 38:4)','Quais animais Deus mostrou a Jó? (Jó 39–41)','O que mudou para Jó entre "ouvir" e "ver" a Deus? (Jó 42:5-6)'],
 read:'Leiam Jó 38:1-11 e 42:1-6. Perguntem: por que conhecer o Criador acalma o coração no sofrimento?',
 estudo:{
  leitura:'Jó 1–2; 37–42; Salmo 104; Romanos 11:33-36',
  interpretar:[
   {q:'Por que Deus respondeu a Jó falando da criação, e não do sofrimento dele?',
    ops:['Para mostrar quem ele é, e que Jó podia confiar nele sem entender tudo','Para acusar Jó de um pecado que ele tinha escondido dos três amigos','Para explicar a Jó, ponto por ponto, a conversa que teve com Satanás'],
    com:'Deus mostrou a Jó a sua sabedoria e o seu poder sobre tudo o que existe. Se Jó não entendia nem o mar, nem as estrelas, nem o leviatã, como poderia julgar os caminhos de Deus? A resposta não foi uma explicação, mas o próprio Deus.', refs:'Jó 38:2-4; 40:2-8; 42:2-3'},
   {q:'Jó pediu um "árbitro" entre ele e Deus (Jó 9:33) e disse "eu sei que o meu Redentor vive" (Jó 19:25). Como isso aponta para Cristo?',
    com:'Jó sentia que precisava de alguém que pusesse a mão sobre os dois, Deus e o homem. Cristo é esse Mediador (1Tm 2:5): Deus e homem, que sofreu sem culpa e vive para sempre. A esperança de Jó, de ver a Deus na sua carne (Jó 19:26), se cumpre na ressurreição em Cristo.', refs:'Jó 9:32-35; 19:25-27; 1Tm 2:5'},
   {q:'Como Jó reagiu quando viu a Deus (Jó 42:5-6)?',
    ops:['Arrependeu-se no pó e na cinza','Pediu uma explicação dos seus males','Calou-se e se afastou dos seus amigos'],
    com:'Com o ouvir dos meus ouvidos ouvi, mas agora te veem os meus olhos. Por isso, me abomino e me arrependo no pó e na cinza (Jó 42:5-6). Ver a glória de Deus coloca o homem no seu lugar. E foi depois disso que Deus restaurou a Jó.', refs:'Jó 42:1-12'}
  ],
  comparar:{t:'o Criador que governa o mar', passagens:[
    {ref:'Jó 38:11', t:'Até aqui virás, e não mais adiante, diz o Senhor ao mar.'},
    {ref:'Sl 89:9', t:'Tu dominas o ímpeto do mar; quando as suas ondas se levantam, tu as fazes aquietar.'},
    {ref:'Mc 4:39-41', t:'Jesus repreende o vento e diz ao mar: Cala-te, aquieta-te. Quem é este?'}],
   q:'O que essas passagens mostram sobre Jesus?',
   com:'No livro de Jó e nos Salmos, só o Senhor manda no mar. Quando Jesus acalma a tempestade com uma palavra, os discípulos perguntam: quem é este? A resposta está em Jó: é o Criador, que veio em carne.'},
  cristo:'Jó sofreu e pediu um mediador; Cristo é o Mediador perfeito (1Tm 2:5). Jó confessou: eu sei que o meu Redentor vive (Jó 19:25); Cristo é esse Redentor, que morreu e ressuscitou. O Senhor que falou do redemoinho é o mesmo que, em Jesus, acalmou o mar com uma palavra (Mc 4:39). No sofrimento, não recebemos todas as explicações, mas recebemos Cristo.',
  aplicar:['Que pergunta você tem feito a Deus no sofrimento? Leia Jó 38:4-11 e escreva o que muda quando você olha para quem Deus é.','Jó disse "agora te veem os meus olhos". O que você conhece de Deus só "de ouvir", e gostaria de conhecer de perto?']
 }});

/* ===================== 3. O jardim do Éden ===================== */
CAPS.push({...ERA, id:'eden', title:'O jardim do Éden', ref:'Gn 2:4-25',
 scenes:[
  {place:'O fôlego da vida', ref:'Gn 2:4-9', bg:'eden', cue:'sonho', flags:{gente:[]},
   hot:[{n:'po-folego',x:200,y:260,label:'Do pó e do fôlego'}], beats:[
    {nar:'E formou o Senhor Deus o homem do pó da terra e soprou em seus narizes o fôlego da vida; e o homem foi feito alma vivente.', ref:'Gn 2:7'},
    {game:'lacuna', w:'pó', ops:['ouro','fogo']},
    {nar:'O Senhor Deus plantou um jardim no Éden, da banda do oriente, e pôs ali o homem. Fez brotar toda árvore agradável à vista e boa para comida, e a árvore da vida no meio do jardim, e a árvore da ciência do bem e do mal.', ref:'Gn 2:8-9'},
    {game:'texto', q:'De que o Senhor Deus formou o homem?', ops:['Do pó da terra, e soprou nele o fôlego da vida','De uma pedra preciosa','De uma árvore do jardim'], ref:'Gn 2:7', tip:'O homem é terra e fôlego de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um rio e um mandamento', ref:'Gn 2:10-17', bg:'eden', cue:'abraao', flags:{gente:[]},
   hot:[{n:'eden-lugar',x:110,y:300,label:'Onde ficava o Éden?'},{n:'arvores',x:240,y:250,label:'As duas árvores'}], beats:[
    {nar:'Saía um rio do Éden para regar o jardim, e dali se dividia em quatro braços: Pisom, Giom, Hidéquel e Eufrates.', ref:'Gn 2:10-14'},
    {game:'lacuna', w:'Eufrates', ops:['Nilo','Jordão']},
    {nar:'O Senhor Deus pôs o homem no jardim para o lavrar e o guardar.', ref:'Gn 2:15'},
    {who:'O Senhor Deus', t:'De toda árvore do jardim comerás livremente, mas da árvore da ciência do bem e do mal, dela não comerás; porque, no dia em que dela comeres, certamente morrerás.', ref:'Gn 2:16-17'},
    {game:'texto', q:'Quantas árvores o homem podia comer livremente?', ops:['Todas, menos a árvore da ciência do bem e do mal','Só a árvore da vida','Nenhuma'], ref:'Gn 2:16-17', tip:'A ordem começa com liberdade.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'Osso dos meus ossos', ref:'Gn 2:18-25', bg:'eden', cue:'alianca', flags:{gente:[]},
   hot:[{n:'casamento',x:200,y:260,label:'Uma só carne'}], beats:[
    {who:'O Senhor Deus', t:'Não é bom que o homem esteja só; far-lhe-ei uma adjutora que esteja como diante dele.', ref:'Gn 2:18'},
    {nar:'Adão pôs nomes a todos os animais, mas para o homem não se achava adjutora. Então o Senhor Deus fez cair um sono pesado sobre Adão, tomou uma das suas costelas e dela formou uma mulher, e trouxe-a a Adão.', ref:'Gn 2:19-22'},
    {who:'Adão', t:'Esta é agora osso dos meus ossos e carne da minha carne; esta será chamada varoa, porquanto do varão foi tomada.', ref:'Gn 2:23'},
    {game:'lacuna', w:'carne', ops:['pedra','terra']},
    {nar:'Portanto, deixará o varão o seu pai e a sua mãe e apegar-se-á à sua mulher, e serão ambos uma carne.', ref:'Gn 2:24'},
    {game:'texto', q:'O que Deus disse que não era bom?', ops:['Que o homem estivesse só','Que o homem trabalhasse no jardim','Que houvesse animais'], ref:'Gn 2:18', tip:'É a primeira coisa "não boa" da Bíblia.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Soprou em seus narizes o fôlego da vida; e o homem foi feito alma vivente', ref:'Gn 2:7'}
  ]}
 ],
 notes:{
  'po-folego':{tipo:'teo', t:'Do pó e do fôlego', p:['O homem é pó da terra: frágil, criatura, dependente. E é fôlego de Deus: feito para viver diante dele (Gn 2:7). As duas coisas juntas dizem quem somos.','Jesus, depois de ressuscitar, soprou sobre os discípulos e disse: Recebei o Espírito Santo (Jo 20:22). O último Adão é espírito vivificante (1Co 15:45): ele dá a vida nova.'], src:'Gn 2:7; Sl 103:14; Jo 20:22; 1Co 15:45-49.'},
  'eden-lugar':{tipo:'hist', t:'Onde ficava o Éden?', p:['O texto liga o Éden ao Hidéquel (o Tigre) e ao Eufrates (Gn 2:14), os rios da Mesopotâmia, a mesma região de onde Abraão sairia, em Ur. O Pisom e o Giom não são identificados com certeza.','"Éden" lembra uma palavra hebraica para "delícias". A localização exata é desconhecida; o texto mostra um jardim real, plantado por Deus, onde ele andava com o homem (Gn 3:8).'], src:'Gn 2:8-14; 3:8; Ez 28:13.'},
  arvores:{tipo:'teo', t:'As duas árvores', p:['A árvore da vida estava no meio do jardim; a árvore da ciência do bem e do mal era a única proibida (Gn 2:9,17). O homem vivia livre debaixo de uma só ordem: confiar na palavra de Deus sobre o que é bom.','A árvore da vida reaparece no fim da Bíblia, na nova Jerusalém, e as suas folhas são para a saúde das nações (Ap 22:2). Cristo abre de novo o acesso que o pecado fechou.'], src:'Gn 2:9,16-17; 3:22-24; Ap 2:7; 22:1-2.'},
  casamento:{tipo:'teo', t:'Uma só carne', p:['Deus mesmo trouxe a mulher a Adão (Gn 2:22). Jesus cita Gênesis 2:24 para mostrar o plano de Deus para o casamento: o que Deus ajuntou não separe o homem (Mt 19:4-6).','Paulo vai além: grande é este mistério; digo-o, porém, a respeito de Cristo e da igreja (Ef 5:31-32). Mackintosh vê em Adão e Eva uma figura de Cristo e da igreja: a esposa tirada do lado de Adão adormecido, como a igreja nasce do lado ferido de Cristo.'], src:'Gn 2:18-25; Mt 19:4-6; Ef 5:25-32.'}
 },
 endTitle:'Um jardim para o homem', endText:'Deus formou o homem do pó e soprou nele o fôlego da vida, plantou-lhe um jardim, deu-lhe trabalho, liberdade e um só mandamento, e formou a mulher para ele.',
 events:[['O homem formado do pó','Gn 2:7'],['O jardim no Éden','Gn 2:8'],['A árvore da vida e a da ciência','Gn 2:9'],['Um só mandamento','Gn 2:17'],['Adão dá nome aos animais','Gn 2:20'],['A mulher trazida a Adão','Gn 2:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não tendes lido que, no princípio, o Criador os fez macho e fêmea?','Mt 19:4'],['O primeiro homem, Adão, foi feito em alma vivente; o último Adão, em espírito vivificante.','1Co 15:45'],['Grande é este mistério; digo-o, porém, a respeito de Cristo e da igreja.','Ef 5:32']]},
 promessa:{t:'O Deus que andava com o homem no jardim prepara o dia em que habitará de novo com ele', ref:'Gn 3:8; Ap 21:3; 22:1-2'},
 versiculo:{v:'Soprou em seus narizes o fôlego da vida; e o homem foi feito alma vivente', ref:'Gn 2:7'},
 conversa:['De que o homem foi feito, e o que isso ensina sobre nós? (Gn 2:7)','Qual era a única árvore proibida, e por quê? (Gn 2:16-17)','Como Jesus usou Gênesis 2 ao falar do casamento? (Mt 19:4-6)'],
 read:'Leiam Gênesis 2:7-9, 15-24 e Apocalipse 22:1-2. Perguntem: o que se perdeu no Éden e o que Cristo restaura?',
 estudo:{
  leitura:'Gênesis 2:4-25; Mateus 19:3-6; 1 Coríntios 15:45-49; Efésios 5:25-32; Apocalipse 22:1-5',
  interpretar:[
   {q:'Antes de dar a única proibição, o que Deus deu ao homem (Gn 2:16)?',
    ops:['Liberdade para comer de toda árvore do jardim','O direito de escolher uma só árvore do jardim','A ordem de jejuar até conhecer bem o jardim'],
    com:'De toda árvore do jardim comerás livremente (Gn 2:16). A ordem de Deus começa com generosidade. O pecado depois vai inverter isso: a serpente faz parecer que Deus proibiu tudo (Gn 3:1).', refs:'Gn 2:16-17; 3:1'},
   {q:'Por que Paulo chama Cristo de "último Adão" (1Co 15:45)?',
    com:'Adão era a cabeça da humanidade: o que ele fez afetou todos. Cristo é a nova cabeça: por um homem entrou o pecado; por um homem vem a justiça e a vida (Rm 5:12-19). O primeiro Adão recebeu o fôlego da vida; o último Adão dá a vida, porque é espírito vivificante (1Co 15:45).', refs:'Rm 5:12-19; 1Co 15:21-22,45-49'},
   {q:'Segundo Efésios 5:31-32, de que o casamento de Gênesis 2 é figura?',
    ops:['De Cristo e da igreja','Da lei de Moisés','Da guerra entre o bem e o mal'],
    com:'Grande é este mistério; digo-o, porém, a respeito de Cristo e da igreja (Ef 5:32). Cristo amou a igreja e a si mesmo se entregou por ela (Ef 5:25). O casamento aponta para uma união maior: Cristo e o seu povo.', refs:'Gn 2:24; Ef 5:25-32; Ap 19:7'}
  ],
  comparar:{t:'o jardim e a cidade', passagens:[
    {ref:'Gn 2:9-10', t:'No meio do jardim, a árvore da vida; e um rio saía do Éden para regá-lo.'},
    {ref:'Ez 47:1,12', t:'Águas saem do templo, e junto ao rio crescem árvores cujas folhas servem de remédio.'},
    {ref:'Ap 22:1-2', t:'O rio da água da vida sai do trono de Deus e do Cordeiro, e de cada lado a árvore da vida.'}],
   q:'O que essas passagens mostram sobre o plano de Deus?',
   com:'A Bíblia começa num jardim com um rio e a árvore da vida e termina numa cidade com o rio da vida e a árvore da vida. O que se perdeu no Éden é restaurado e ampliado, e no centro está o trono de Deus e do Cordeiro.'},
  cristo:'Adão era a figura daquele que havia de vir (Rm 5:14). Cristo é o último Adão: obedeceu onde Adão desobedeceu e dá a vida que Adão perdeu (1Co 15:45). Como a mulher foi tirada do lado de Adão adormecido, a igreja nasce do lado ferido de Cristo. Ele a amou e se entregou por ela (Ef 5:25). E nele temos de novo acesso à árvore da vida (Ap 22:2).',
  aplicar:['O homem é pó e fôlego de Deus. Que área da sua vida você tem vivido como se não dependesse de Deus?','Gênesis 2 mostra trabalho, descanso e família como dons de Deus. Como você pode honrar a Deus nesses três esta semana?']
 }});

/* ===================== 4. A queda e a primeira promessa ===================== */
CAPS.push({...ERA, id:'queda', title:'A queda e a primeira promessa', ref:'Gn 3',
 scenes:[
  {place:'É assim que Deus disse?', ref:'Gn 3:1-7', bg:'eden', cue:'luto', flags:{serpente:true, gente:[]},
   hot:[{n:'serpente-eden',x:180,y:290,label:'A serpente'}], beats:[
    {nar:'A serpente era mais astuta que todas as alimárias do campo que o Senhor Deus tinha feito.', ref:'Gn 3:1'},
    {who:'A serpente', t:'É assim que Deus disse: Não comereis de toda árvore do jardim?', ref:'Gn 3:1'},
    {who:'A serpente', t:'Certamente não morrereis. Porque Deus sabe que, no dia em que dele comerdes, se abrirão os vossos olhos, e sereis como Deus.', ref:'Gn 3:4-5'},
    {game:'texto', q:'O que a serpente disse que contradizia a palavra de Deus?', ops:['Certamente não morrereis','De toda árvore comerás livremente','Não é bom que o homem esteja só'], ref:'Gn 3:4', tip:'Deus tinha dito: certamente morrerás.'},
    {set:{serpente:true, gente:[{...EVA2, x:150},{...ADAO2, x:240}]}, nar:'A mulher viu que a árvore era boa para comer, agradável aos olhos e desejável para dar entendimento; tomou do seu fruto, comeu e deu também a seu marido, e ele comeu.', ref:'Gn 3:6'},
    {nar:'Então foram abertos os olhos de ambos, e conheceram que estavam nus; e coseram folhas de figueira e fizeram para si aventais.', ref:'Gn 3:7'},
    {game:'lacuna', w:'figueira', ops:['oliveira','palmeira']},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Onde estás?', ref:'Gn 3:8-13', bg:'eden', cue:'sonho', flags:{gente:[{...ADAO2, x:150},{...EVA2, x:220}]},
   hot:[{n:'onde-estas',x:280,y:260,label:'Deus procura'}], beats:[
    {nar:'Ouviram a voz do Senhor Deus, que passeava no jardim pela viração do dia, e esconderam-se dele entre as árvores.', ref:'Gn 3:8'},
    {who:'O Senhor Deus', t:'Onde estás?', ref:'Gn 3:9'},
    {who:'Adão', t:'A mulher que me deste por companheira, ela me deu da árvore, e comi.', ref:'Gn 3:12'},
    {who:'Eva', t:'A serpente me enganou, e eu comi.', ref:'Gn 3:13'},
    {game:'quem', ops:['A serpente','O Senhor Deus','Adão','Eva'], ref:'Gn 3:1-13', done:'A serpente engana, o homem culpa a mulher, a mulher culpa a serpente; e Deus vem procurar.', items:[
      {t:'É assim que Deus disse?', who:'A serpente', ref:'Gn 3:1'},
      {t:'Onde estás?', who:'O Senhor Deus', ref:'Gn 3:9'},
      {t:'A mulher que me deste... ela me deu da árvore.', who:'Adão', ref:'Gn 3:12'},
      {t:'A serpente me enganou, e eu comi.', who:'Eva', ref:'Gn 3:13'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A semente da mulher', ref:'Gn 3:14-24', bg:'eden', cue:'alianca', flags:{querubins:true, gente:[{...ADAO, r:'laA', x:120},{...EVA, r:'laD', x:180}]},
   hot:[{n:'protoevangelho',x:250,y:240,label:'A primeira promessa'},{n:'peles',x:110,y:300,label:'Túnicas de peles'}], beats:[
    {who:'O Senhor Deus', t:'E porei inimizade entre ti e a mulher e entre a tua semente e a sua semente; esta te ferirá a cabeça, e tu lhe ferirás o calcanhar.', ref:'Gn 3:15'},
    {game:'lacuna', w:'cabeça', ops:['mão','casa']},
    {game:'texto', q:'O que a semente da mulher faria à serpente?', ops:['Feriria a cabeça da serpente','Fugiria dela para sempre','Faria um acordo com ela'], ref:'Gn 3:15', tip:'A serpente feriria o calcanhar; a semente, outra parte.'},
    {nar:'E fez o Senhor Deus a Adão e à sua mulher túnicas de peles e os vestiu.', ref:'Gn 3:21'},
    {nar:'O Senhor Deus lançou o homem fora do jardim e pôs querubins ao oriente do Éden, e uma espada inflamada, para guardar o caminho da árvore da vida.', ref:'Gn 3:23-24'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2},
    {game:'versiculo', v:'Esta te ferirá a cabeça, e tu lhe ferirás o calcanhar', ref:'Gn 3:15'}
  ]}
 ],
 notes:{
  'serpente-eden':{tipo:'teo', t:'A serpente', p:['A tentação começou com uma pergunta sobre a palavra de Deus ("É assim que Deus disse?") e terminou negando-a ("Certamente não morrereis"). O pecado começa quando se duvida do que Deus disse e da bondade dele.','O Novo Testamento identifica a serpente: a antiga serpente, chamada o diabo e Satanás (Ap 12:9). Jesus venceu o tentador no deserto respondendo com a palavra de Deus: está escrito (Mt 4:1-11).'], src:'Gn 3:1-6; Mt 4:1-11; 2Co 11:3; Ap 12:9.'},
  'onde-estas':{tipo:'teo', t:'Deus procura', p:['O homem se escondeu, mas Deus veio procurá-lo: Onde estás? (Gn 3:9). A primeira pergunta de Deus depois do pecado não é uma acusação; é um chamado.','A Bíblia toda é Deus procurando o pecador. Jesus disse: o Filho do Homem veio buscar e salvar o que se havia perdido (Lc 19:10).'], src:'Gn 3:8-13; Lc 15:4-7; 19:10.'},
  protoevangelho:{tipo:'teo', t:'A primeira promessa', p:['Gênesis 3:15 é chamado o "protoevangelho", o primeiro anúncio do evangelho. No meio do juízo, Deus promete um descendente da mulher que esmagaria a cabeça da serpente, sendo ferido no calcanhar.','Essa semente é Cristo, nascido de mulher (Gl 4:4). Na cruz ele foi ferido, mas venceu: aniquilou o que tinha o império da morte, isto é, o diabo (Hb 2:14). Toda a história deste app, do Éden a Belém, segue a linha dessa promessa.'], src:'Gn 3:15; Gl 4:4; Hb 2:14; 1Jo 3:8; Rm 16:20.'},
  peles:{tipo:'teo', t:'Túnicas de peles', p:['Os aventais de folhas eram a tentativa do homem de cobrir a própria vergonha (Gn 3:7). Deus os vestiu com túnicas de peles (Gn 3:21): para isso, um animal morreu.','Mackintosh vê aqui, em figura, a justiça que vem de Deus: o pecador não se cobre a si mesmo; é Deus quem o veste. Paulo fala de revestir-se de Cristo (Gl 3:27) e de ser achado nele, não tendo a minha justiça, mas a que vem de Deus pela fé (Fp 3:9).'], src:'Gn 3:7,21; Is 61:10; Gl 3:27; Fp 3:9.'}
 },
 endTitle:'A promessa no meio do juízo', endText:'A serpente enganou, o homem e a mulher comeram e se esconderam. Deus veio procurá-los, anunciou o juízo e, no meio dele, a primeira promessa: a semente da mulher feriria a cabeça da serpente.',
 events:[['É assim que Deus disse?','Gn 3:1'],['A mulher come e dá ao marido','Gn 3:6'],['Aventais de folhas de figueira','Gn 3:7'],['Onde estás?','Gn 3:9'],['A semente da mulher','Gn 3:15'],['Túnicas de peles','Gn 3:21']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Vindo a plenitude dos tempos, Deus enviou seu Filho, nascido de mulher.','Gl 4:4'],['Para isto o Filho de Deus se manifestou: para desfazer as obras do diabo.','1Jo 3:8'],['O Deus de paz esmagará em breve Satanás debaixo dos vossos pés.','Rm 16:20']]},
 promessa:{t:'A semente da mulher ferirá a cabeça da serpente', ref:'Gn 3:15; Gl 4:4'},
 versiculo:{v:'Esta te ferirá a cabeça, e tu lhe ferirás o calcanhar', ref:'Gn 3:15'},
 conversa:['Como a serpente começou a tentação? (Gn 3:1)','O que Adão e Eva fizeram quando ouviram a voz de Deus? (Gn 3:8-13)','Quem é a semente da mulher que fere a cabeça da serpente? (Gn 3:15; Gl 4:4)'],
 read:'Leiam Gênesis 3:1-15 e Gálatas 4:4-5. Perguntem: por que a primeira promessa aparece logo depois do primeiro pecado?',
 estudo:{
  leitura:'Gênesis 3; Romanos 5:12-21; Gálatas 4:4-5; Hebreus 2:14-15; Apocalipse 12:9; 22:1-5',
  interpretar:[
   {q:'Qual foi a primeira estratégia da serpente?',
    ops:['Pôr em dúvida a palavra de Deus','Ameaçar a mulher com a morte','Negar que Deus tinha criado tudo'],
    com:'É assim que Deus disse? (Gn 3:1). Depois veio a negação: certamente não morrereis (Gn 3:4). A tentação ataca a confiança na palavra e na bondade de Deus. Por isso Jesus respondeu ao tentador com a Escritura: está escrito (Mt 4:4).', refs:'Gn 3:1-5; Mt 4:1-11'},
   {q:'Por que Gênesis 3:15 é chamado de "primeiro evangelho"?',
    com:'Porque é o primeiro anúncio de que Deus venceria o mal por meio de um homem nascido de mulher. A serpente feriria o calcanhar dele (o sofrimento da cruz), mas ele feriria a cabeça dela (a vitória definitiva). Hebreus diz que pela morte Cristo aniquilou o que tinha o império da morte, o diabo (Hb 2:14).', refs:'Gn 3:15; Gl 4:4; Hb 2:14-15'},
   {q:'Segundo Romanos 5:19, o que a obediência de Cristo faz?',
    ops:['Muitos serão feitos justos','Ninguém mais precisa de fé','Apaga a história de Adão'],
    com:'Como, pela desobediência de um só homem, muitos foram feitos pecadores, assim, pela obediência de um, muitos serão feitos justos (Rm 5:19). O que Adão perdeu no jardim, Cristo conquistou na cruz.', refs:'Rm 5:12-21'}
  ],
  comparar:{t:'a serpente vencida', passagens:[
    {ref:'Gn 3:15', t:'A semente da mulher ferirá a cabeça da serpente.'},
    {ref:'Gl 4:4', t:'Deus enviou seu Filho, nascido de mulher.'},
    {ref:'Ap 12:9-11', t:'A antiga serpente é precipitada; eles a venceram pelo sangue do Cordeiro.'}],
   q:'O que essas passagens mostram sobre a promessa?',
   com:'A promessa do Éden atravessa a Bíblia. Cumpre-se no Filho nascido de mulher, em Belém, e na cruz, e termina com a antiga serpente vencida pelo sangue do Cordeiro.'},
  cristo:'Logo depois do primeiro pecado, Deus prometeu a semente da mulher que esmagaria a cabeça da serpente (Gn 3:15). Essa semente é Cristo, nascido de mulher (Gl 4:4). Na cruz a serpente lhe feriu o calcanhar, mas ele lhe esmagou a cabeça (Hb 2:14). E Deus nos veste com a justiça de Cristo, como vestiu Adão e Eva com túnicas de peles. Toda a história, do Éden a Belém, é essa promessa a caminho.',
  aplicar:['Em que você tem duvidado da bondade de Deus, como Eva diante da árvore? Que verdade da Bíblia responde a essa dúvida?','Adão culpou Eva, e Eva culpou a serpente. Que pecado você precisa confessar sem pôr a culpa em ninguém?']
 }});

/* ===================== 5. Caim e Abel ===================== */
CAPS.push({...ERA, id:'caim-abel', title:'Caim e Abel', ref:'Gn 4:1 – 5:24',
 scenes:[
  {place:'Duas ofertas', ref:'Gn 4:1-7', bg:'campoAberto', cue:'sonho', flags:{gente:[{id:'caim',nm:'Caim',r:'laB',x:140},{id:'abel',nm:'Abel',r:'laE',x:260}]},
   hot:[{n:'ofertas',x:200,y:260,label:'Por que a oferta de Abel?'}], beats:[
    {nar:'Abel foi pastor de ovelhas, e Caim foi lavrador da terra. Caim trouxe do fruto da terra uma oferta ao Senhor, e Abel trouxe dos primogênitos das suas ovelhas e da sua gordura.', ref:'Gn 4:2-4'},
    {game:'lacuna', w:'ovelhas', ops:['flores','pedras']},
    {nar:'E atentou o Senhor para Abel e para a sua oferta; mas para Caim e para a sua oferta não atentou. E irou-se Caim fortemente.', ref:'Gn 4:4-5'},
    {who:'O Senhor', t:'Se bem fizeres, não haverá aceitação para ti? E, se não fizeres bem, o pecado jaz à porta.', ref:'Gn 4:7'},
    {game:'texto', q:'O que o Senhor disse que estava "à porta" de Caim?', ops:['O pecado','Um anjo','Abel'], ref:'Gn 4:7', tip:'Deus avisou Caim antes do crime.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A voz do sangue', ref:'Gn 4:8-16', bg:'campoAberto', cue:'luto', flags:{gente:[{id:'caim',nm:'Caim',r:'laB',x:200}]},
   hot:[{n:'sangue-abel',x:280,y:260,label:'O sangue que fala'}], beats:[
    {nar:'Estando eles no campo, Caim se levantou contra o seu irmão Abel e o matou.', ref:'Gn 4:8'},
    {who:'O Senhor', t:'Onde está Abel, teu irmão?', ref:'Gn 4:9'},
    {who:'Caim', t:'Não sei; sou eu guardador do meu irmão?', ref:'Gn 4:9'},
    {who:'O Senhor', t:'Que fizeste? A voz do sangue do teu irmão clama a mim desde a terra.', ref:'Gn 4:10'},
    {game:'lacuna', w:'sangue', ops:['choro','nome']},
    {nar:'Caim saiu de diante da face do Senhor; mas o Senhor pôs um sinal em Caim, para que ninguém o matasse.', ref:'Gn 4:15-16'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Enoque andou com Deus', ref:'Gn 4:25 – 5:24', bg:'campoAberto', cue:'alianca', flags:{gente:[{id:'enoque',nm:'Enoque',k:'old',r:'laA',x:200}]},
   hot:[{n:'enoque',x:200,y:250,label:'Deus para si o tomou'}], beats:[
    {nar:'Adão e Eva tiveram outro filho, Sete, em lugar de Abel; e então se começou a invocar o nome do Senhor.', ref:'Gn 4:25-26'},
    {game:'texto', q:'O que começou no tempo de Sete e Enos?', ops:['Começou-se a invocar o nome do Senhor','Começou-se a construir a torre de Babel','Começou o dilúvio'], ref:'Gn 4:26', tip:'Uma linha de pessoas que buscavam a Deus.'},
    {nar:'E andou Enoque com Deus; e não se viu mais, porquanto Deus para si o tomou.', ref:'Gn 5:24'},
    {game:'lacuna', w:'Enoque', ops:['Caim','Lameque']},
    {game:'quem', ops:['O Senhor','Caim'], ref:'Gn 4:6-10', done:'Deus avisa, pergunta e chama; Caim se fecha e nega.', items:[
      {t:'O pecado jaz à porta.', who:'O Senhor', ref:'Gn 4:7'},
      {t:'Onde está Abel, teu irmão?', who:'O Senhor', ref:'Gn 4:9'},
      {t:'Sou eu guardador do meu irmão?', who:'Caim', ref:'Gn 4:9'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E andou Enoque com Deus; e não se viu mais, porquanto Deus para si o tomou', ref:'Gn 5:24'}
  ]}
 ],
 notes:{
  ofertas:{tipo:'teo', t:'Por que a oferta de Abel?', p:['Hebreus explica: pela fé Abel ofereceu a Deus maior sacrifício do que Caim (Hb 11:4). Abel trouxe dos primogênitos do rebanho, com sangue; Caim, o fruto do seu trabalho na terra amaldiçoada (Gn 3:17).','Mackintosh resume: a diferença não estava neles, mas nos sacrifícios. Abel chegou a Deus com um substituto que morria; Caim, com o que as suas mãos produziram. É a doutrina da cruz, a única em que a consciência do pecador acha descanso.'], src:'Gn 4:3-5; Hb 11:4; 1Jo 3:12.'},
  'sangue-abel':{tipo:'teo', t:'O sangue que fala', p:['O sangue de Abel clamava desde a terra pedindo justiça (Gn 4:10). Jesus lembrou esse sangue ao falar dos justos mortos ao longo da história (Mt 23:35).','Hebreus diz que chegamos a Jesus e ao sangue da aspersão, que fala melhor do que o de Abel (Hb 12:24). O sangue de Abel pedia juízo; o sangue de Cristo fala de perdão.'], src:'Gn 4:10; Mt 23:35; Hb 12:24.'},
  enoque:{tipo:'teo', t:'Deus para si o tomou', p:['No meio de uma genealogia em que se repete "e morreu", Enoque é diferente: andou com Deus e não se viu mais (Gn 5:24). Hebreus diz que, antes da sua trasladação, alcançou testemunho de que agradara a Deus (Hb 11:5).','Enoque lembra que a morte não é a última palavra para quem anda com Deus. Judas cita a profecia de Enoque sobre a vinda do Senhor com milhares de seus santos (Jd 14-15).'], src:'Gn 5:21-24; Hb 11:5-6; Jd 14-15.'}
 },
 endTitle:'O sangue que fala', endText:'Abel trouxe a Deus um cordeiro, Caim o fruto da terra. Caim matou o irmão, e o sangue de Abel clamou desde a terra. Mesmo assim, começou-se a invocar o nome do Senhor, e Enoque andou com Deus.',
 events:[['Abel traz os primogênitos do rebanho','Gn 4:4'],['O pecado jaz à porta','Gn 4:7'],['Caim mata Abel','Gn 4:8'],['A voz do sangue clama','Gn 4:10'],['Começa-se a invocar o nome do Senhor','Gn 4:26'],['Enoque andou com Deus','Gn 5:24']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Pela fé Abel ofereceu a Deus maior sacrifício do que Caim.','Hb 11:4'],['O sangue da aspersão fala melhor do que o de Abel.','Hb 12:24'],['Pela fé Enoque foi trasladado para não ver a morte.','Hb 11:5']]},
 promessa:{t:'Deus aceita o pecador que chega a ele pelo sacrifício que ele aponta', ref:'Gn 4:4; Hb 11:4'},
 versiculo:{v:'E andou Enoque com Deus; e não se viu mais, porquanto Deus para si o tomou', ref:'Gn 5:24'},
 conversa:['Qual foi a diferença entre as ofertas de Caim e de Abel? (Gn 4:3-5; Hb 11:4)','O que Deus disse a Caim antes do crime? (Gn 4:7)','O que significa "andar com Deus", como Enoque? (Gn 5:24)'],
 read:'Leiam Gênesis 4:1-10 e Hebreus 11:4-6; 12:24. Perguntem: por que o sangue de Jesus fala melhor do que o de Abel?',
 estudo:{
  leitura:'Gênesis 4:1 – 5:24; Hebreus 11:4-6; 12:24; 1 João 3:11-12',
  interpretar:[
   {q:'Segundo Hebreus 11:4, o que fez a oferta de Abel ser aceita?',
    ops:['Ele ofereceu pela fé','Ele era mais forte do que Caim','A oferta dele era mais cara'],
    com:'Pela fé Abel ofereceu a Deus maior sacrifício do que Caim (Hb 11:4). Abel chegou a Deus do jeito que Deus aceita: confiando num sacrifício que morre no lugar do pecador. Caim trouxe o fruto do seu trabalho, como se Deus devesse aceitá-lo pelo esforço.', refs:'Gn 4:3-5; Hb 11:4'},
   {q:'Deus falou com Caim antes do crime (Gn 4:6-7). O que isso mostra sobre Deus?',
    com:'Deus avisou Caim: o pecado jaz à porta, mas tu o dominarás. Mesmo diante de um coração irado, Deus chamou ao arrependimento e mostrou o caminho de ser aceito. Caim rejeitou o aviso. Deus é paciente e não quer que ninguém se perca (2Pe 3:9).', refs:'Gn 4:6-7; 2Pe 3:9'},
   {q:'Por que Hebreus diz que o sangue de Cristo fala melhor do que o de Abel?',
    ops:['O sangue de Abel pedia juízo; o de Cristo fala de perdão','O sangue de Abel foi esquecido; o de Cristo é lembrado','O sangue de Abel salvou Caim; o de Cristo salva Israel'],
    com:'O sangue de Abel clamava da terra contra o assassino (Gn 4:10). O sangue de Cristo, a quem os homens também mataram, clama pelo perdão dos que nele creem. Chegamos ao sangue da aspersão, que fala melhor do que o de Abel (Hb 12:24).', refs:'Gn 4:10; Hb 12:24'}
  ],
  comparar:{t:'sangue e aceitação', passagens:[
    {ref:'Gn 4:4', t:'O Senhor atentou para Abel e para a sua oferta.'},
    {ref:'Lv 17:11', t:'É o sangue que fará expiação pela alma.'},
    {ref:'Hb 12:24', t:'O sangue da aspersão fala melhor do que o de Abel.'}],
   q:'O que essas passagens mostram sobre como chegar a Deus?',
   com:'Desde Abel, o caminho para Deus passa pelo sacrifício que ele aceita. Levítico explica o sangue, e Hebreus mostra o sangue de Cristo como o sacrifício perfeito, que não pede juízo, mas fala de perdão.'},
  cristo:'Abel chegou a Deus com um cordeiro, e foi aceito; Cristo é o Cordeiro pelo qual somos aceitos. Abel foi morto pelo irmão, e o seu sangue pedia justiça. Cristo foi morto pelos seus, e o seu sangue fala melhor do que o de Abel (Hb 12:24): fala de perdão. E como Enoque, quem anda com Deus em Cristo não termina na morte.',
  aplicar:['Você tem tentado se aproximar de Deus com "o fruto do seu trabalho"? O que significa chegar a ele confiando só no sacrifício de Cristo?','Caim perguntou: sou eu guardador do meu irmão? A quem você precisa cuidar esta semana?']
 }});

/* ===================== 6. Noé e o dilúvio ===================== */
CAPS.push({...ERA, id:'diluvio', title:'Noé e o dilúvio', ref:'Gn 6–9',
 scenes:[
  {place:'Noé achou graça', ref:'Gn 6:5-22', bg:'arca', cue:'luto', flags:{agua:false, gente:[{...NOE, x:120},{id:'sem',nm:'Sem',r:'laE',x:80}]},
   hot:[{n:'graca-noe',x:280,y:250,label:'Achou graça'}], beats:[
    {nar:'Viu o Senhor que a maldade do homem se multiplicara sobre a terra e que toda imaginação dos pensamentos de seu coração era só má continuamente.', ref:'Gn 6:5'},
    {nar:'Noé, porém, achou graça aos olhos do Senhor.', ref:'Gn 6:8'},
    {game:'lacuna', w:'graça', ops:['ouro','força']},
    {who:'Deus', t:'Faze para ti uma arca de madeira de gofer; farás compartimentos na arca e a betumarás por dentro e por fora com betume.', ref:'Gn 6:14'},
    {nar:'Assim fez Noé; conforme a tudo o que Deus lhe mandou, assim o fez.', ref:'Gn 6:22'},
    {game:'texto', q:'Por que Noé foi salvo, segundo Gênesis 6:8?', ops:['Achou graça aos olhos do Senhor','Era o homem mais forte da terra','Construiu a arca sozinho por ideia sua'], ref:'Gn 6:8', tip:'A palavra-chave é graça.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor fechou a porta', ref:'Gn 7:1 – 8:19', bg:'arca', cue:'sonho', flags:{chuva:true, gente:[]},
   hot:[{n:'arca-cristo',x:200,y:250,label:'Dentro da arca'}], beats:[
    {who:'O Senhor', t:'Entra tu e toda a tua casa na arca, porque te hei visto justo diante de mim nesta geração.', ref:'Gn 7:1'},
    {nar:'Entraram Noé, sua mulher, seus filhos e as mulheres de seus filhos, e os animais, dois a dois; e o Senhor o fechou por fora.', ref:'Gn 7:7-16'},
    {game:'texto', q:'Quem fechou a porta da arca?', ops:['O Senhor','Noé','Sem, o filho de Noé'], ref:'Gn 7:16', tip:'A segurança não dependia de Noé.'},
    {nar:'Choveu sobre a terra quarenta dias e quarenta noites, e as águas prevaleceram sobre a terra cento e cinquenta dias.', ref:'Gn 7:12,24'},
    {set:{chuva:false, pomba:true}, nar:'Deus lembrou-se de Noé, e as águas baixaram. Noé soltou uma pomba, e ela voltou à tarde com uma folha de oliveira no bico.', ref:'Gn 8:1,11'},
    {game:'lacuna', w:'oliveira', ops:['figueira','videira']},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O arco na nuvem', ref:'Gn 8:20 – 9:17', bg:'arca', cue:'alianca', flags:{agua:false, arco:true, altar:true, gente:[{...NOE, x:150},{id:'sem',nm:'Sem',r:'laE',x:200},{id:'cam',nm:'Cam',r:'laB',x:240},{id:'jafe',nm:'Jafé',r:'laC',x:280}]},
   hot:[{n:'arco-alianca',x:200,y:220,label:'O arco'}], beats:[
    {nar:'Noé edificou um altar ao Senhor e ofereceu holocaustos.', ref:'Gn 8:20'},
    {who:'O Senhor', t:'Enquanto a terra durar, sementeira e sega, e frio e calor, e verão e inverno, e dia e noite não cessarão.', ref:'Gn 8:22'},
    {who:'Deus', t:'O meu arco tenho posto na nuvem; este será por sinal do concerto entre mim e a terra.', ref:'Gn 9:13'},
    {game:'lacuna', w:'arco', ops:['raio','sol']},
    {game:'texto', q:'Qual era o sinal do concerto de Deus com Noé?', ops:['O arco na nuvem','Um altar de pedras','A pomba com a folha'], ref:'Gn 9:13', tip:'Aparece depois da chuva.'},
    {game:'ordem', prompt:'Ponha a história de Noé em ordem.', items:['Noé acha graça aos olhos do Senhor','Noé faz a arca conforme Deus mandou','O Senhor fecha a porta da arca','A pomba volta com a folha de oliveira','Noé edifica um altar','Deus põe o arco na nuvem'], ref:'Gn 6:8 – 9:13', done:'Graça, obediência, juízo, livramento, adoração e aliança.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Noé, porém, achou graça aos olhos do Senhor', ref:'Gn 6:8'}
  ]}
 ],
 notes:{
  'graca-noe':{tipo:'teo', t:'Achou graça', p:['A primeira vez que a palavra "graça" aparece na Bíblia é aqui: Noé achou graça aos olhos do Senhor (Gn 6:8). Antes de qualquer obra de Noé, há a graça de Deus.','Depois vem a obediência: conforme a tudo o que Deus lhe mandou, assim o fez (Gn 6:22). Hebreus diz que pela fé Noé preparou a arca e foi feito herdeiro da justiça que é segundo a fé (Hb 11:7).'], src:'Gn 6:5-22; Hb 11:7.'},
  'arca-cristo':{tipo:'teo', t:'Dentro da arca', p:['Só uma porta, e o próprio Senhor a fechou (Gn 7:16). Quem estava dentro estava seguro, não pela força de Noé, mas pela mão de Deus. Mackintosh diz que nada expressa melhor a segurança do crente em Cristo do que essas palavras: o Senhor o fechou por fora.','Pedro liga o dilúvio ao batismo e à ressurreição de Cristo (1Pe 3:20-21), e Jesus usa os dias de Noé para falar da sua vinda (Mt 24:37-39). Como a arca passou pelo juízo, quem está em Cristo passa pela morte e sai para a vida.'], src:'Gn 7:1-16; Mt 24:37-39; 1Pe 3:18-21; 2Pe 2:5.'},
  'arco-alianca':{tipo:'teo', t:'O arco na nuvem', p:['A primeira aliança com nome na Bíblia é com Noé e com toda a terra: nunca mais haveria dilúvio para destruir a terra (Gn 9:11). O arco é o sinal, e Deus diz que ele mesmo olhará para o arco e se lembrará (Gn 9:16).','A paciência de Deus com o mundo depois do dilúvio tem um propósito: dar tempo para que a promessa da semente se cumpra. Pedro diz que o Senhor é longânimo, não querendo que alguns se percam (2Pe 3:9).'], src:'Gn 8:20 – 9:17; Is 54:9-10; 2Pe 3:5-9; Ap 4:3.'}
 },
 endTitle:'Graça no meio do juízo', endText:'A maldade encheu a terra, mas Noé achou graça. Ele fez a arca, o Senhor fechou a porta, e as águas cobriram tudo. Depois Deus se lembrou de Noé e pôs o seu arco na nuvem.',
 events:[['Noé acha graça','Gn 6:8'],['A arca de madeira de gofer','Gn 6:14'],['O Senhor fecha a porta','Gn 7:16'],['Quarenta dias de chuva','Gn 7:12'],['A pomba e a folha de oliveira','Gn 8:11'],['O arco na nuvem','Gn 9:13']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Como foi nos dias de Noé, assim será também a vinda do Filho do Homem.','Mt 24:37'],['Pela fé Noé preparou a arca para a salvação da sua família.','Hb 11:7'],['Na arca poucas almas se salvaram pela água; figura do batismo, pela ressurreição de Jesus Cristo.','1Pe 3:20-21']]},
 promessa:{t:'Deus guarda o seu povo no meio do juízo e mantém a terra até cumprir a promessa', ref:'Gn 8:22; 9:11; 2Pe 3:9'},
 versiculo:{v:'Noé, porém, achou graça aos olhos do Senhor', ref:'Gn 6:8'},
 conversa:['Por que Noé foi salvo do dilúvio? (Gn 6:8; Hb 11:7)','Quem fechou a porta da arca, e o que isso ensina? (Gn 7:16)','O que o arco na nuvem significa? (Gn 9:12-16)'],
 read:'Leiam Gênesis 6:5-8; 7:1,16 e 1 Pedro 3:18-21. Perguntem: em que Cristo é como a arca?',
 estudo:{
  leitura:'Gênesis 6–9; Hebreus 11:7; 1 Pedro 3:18-22; 2 Pedro 3:3-13; Mateus 24:36-39',
  interpretar:[
   {q:'O que vem primeiro na história de Noé: a graça de Deus ou a obediência de Noé?',
    ops:['A graça: Noé achou graça, e depois obedeceu','A obediência: Noé obedeceu, e por isso ganhou graça','Nenhuma das duas'],
    com:'Noé, porém, achou graça aos olhos do Senhor (Gn 6:8) vem antes de "assim fez Noé" (Gn 6:22). A ordem é a mesma de toda a Bíblia: a graça primeiro, a obediência como fruto da fé (Hb 11:7; Ef 2:8-10).', refs:'Gn 6:8,22; Hb 11:7; Ef 2:8-10'},
   {q:'Por que Jesus compara a sua vinda aos dias de Noé (Mt 24:37-39)?',
    com:'Nos dias de Noé, as pessoas comiam, bebiam e casavam, e não perceberam até que veio o dilúvio. A vida seguia normal enquanto o juízo se aproximava. Jesus avisa: vigiai. A arca estava aberta e a pregação de Noé era convite (2Pe 2:5); hoje a porta da graça está aberta em Cristo.', refs:'Mt 24:37-44; 2Pe 2:5; 3:9'},
   {q:'Segundo 1 Pedro 3:20-21, de que a arca e as águas são figura?',
    ops:['Do batismo, ligado à ressurreição de Jesus Cristo','Da travessia do Jordão no tempo de Josué, filho de Num','Da pesca maravilhosa no mar da Galileia'],
    com:'Pedro diz que na arca poucas almas se salvaram pela água, e que isso é figura do batismo, não como purificação da carne, mas como indagação de uma boa consciência para com Deus, pela ressurreição de Jesus Cristo. O que salva é estar unido a Cristo, que passou pela morte e ressuscitou.', refs:'1Pe 3:18-22'}
  ],
  comparar:{t:'graça no meio do juízo', passagens:[
    {ref:'Gn 6:8', t:'Noé achou graça aos olhos do Senhor.'},
    {ref:'Êx 12:13', t:'Vendo o sangue, passarei por cima de vós.'},
    {ref:'Rm 8:1', t:'Nenhuma condenação há para os que estão em Cristo Jesus.'}],
   q:'O que essas passagens mostram?',
   com:'O dilúvio e a Páscoa foram juízos reais, mas houve um lugar seguro: a arca e a casa marcada com o sangue. Em Cristo não há condenação. A Bíblia mostra sempre que Deus julga o pecado e salva o pecador num refúgio que ele mesmo provê.'},
  cristo:'A arca é uma das figuras mais claras de Cristo. Havia uma só porta, e o Senhor fechou por fora quem estava dentro. Quem estava dentro passou pelo juízo em segurança. Cristo é o refúgio de quem está nele: não há condenação (Rm 8:1). Ele passou pelas águas do juízo de Deus na cruz e ressuscitou (1Pe 3:18-21).',
  aplicar:['Você está "dentro da arca", confiando em Cristo, ou ainda do lado de fora? Converse com Deus sobre isso hoje.','Noé obedeceu num tempo em que todos zombavam. Em que área Deus está pedindo a você uma obediência que vai contra a corrente?']
 }});

/* ===================== 7. A torre de Babel ===================== */
CAPS.push({...ERA, id:'babel', title:'A torre de Babel', ref:'Gn 10–11:26',
 scenes:[
  {place:'Façamo-nos um nome', ref:'Gn 11:1-4', bg:'babel', cue:'venda', flags:{gente:[{id:'construtor',nm:'Construtor',r:'laB',x:90},{id:'construtor',nm:'Construtor',r:'laC',x:140}]},
   hot:[{n:'babel-zigurate',x:250,y:260,label:'Uma torre de tijolos'}], beats:[
    {nar:'Toda a terra era de uma mesma língua. Acharam um vale na terra de Sinar e habitaram ali.', ref:'Gn 11:1-2'},
    {nar:'Disseram uns aos outros: Eia, façamos tijolos e queimemo-los bem. E foi-lhes o tijolo por pedra, e o betume por cal.', ref:'Gn 11:3'},
    {game:'lacuna', w:'tijolos', ops:['espadas','barcos']},
    {who:'Os homens', t:'Eia, edifiquemos nós uma cidade e uma torre cujo cume toque nos céus, e façamo-nos um nome.', ref:'Gn 11:4'},
    {game:'texto', q:'O que os homens de Babel queriam fazer para si?', ops:['Um nome','Um altar ao Senhor','Uma arca'], ref:'Gn 11:4', tip:'Compare com o que Deus promete a Abrão em Gn 12:2.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A língua confundida', ref:'Gn 11:5-9', bg:'babel', cue:'luto', flags:{parada:true, gente:[]},
   hot:[{n:'pentecostes',x:200,y:240,label:'Babel e Pentecostes'}], beats:[
    {nar:'Então desceu o Senhor para ver a cidade e a torre que os filhos dos homens edificavam.', ref:'Gn 11:5'},
    {who:'O Senhor', t:'Eia, desçamos e confundamos ali a sua língua, para que não entenda um a língua do outro.', ref:'Gn 11:7'},
    {nar:'Assim o Senhor os espalhou dali sobre a face de toda a terra, e cessaram de edificar a cidade. Por isso se chamou o seu nome Babel, porquanto ali confundiu o Senhor a língua de toda a terra.', ref:'Gn 11:8-9'},
    {game:'lacuna', w:'Babel', ops:['Betel','Belém']},
    {game:'texto', q:'Por que pararam de construir a cidade?', ops:['O Senhor confundiu a língua deles e os espalhou','Acabaram os tijolos','Veio o dilúvio'], ref:'Gn 11:8-9', tip:'Eles não se entendiam mais.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'De Sem a Abrão', ref:'Gn 11:10-26', bg:'babel', cue:'abraao', flags:{parada:true, gente:[{id:'tera',nm:'Tera',k:'old',r:'laD',x:120}]},
   hot:[{n:'genealogia',x:250,y:250,label:'A linha de Sem'}], beats:[
    {nar:'Estas são as gerações de Sem: de pai para filho, até Tera. E viveu Tera e gerou a Abrão, a Naor e a Harã.', ref:'Gn 11:10,26'},
    {game:'texto', q:'Que família aparece no fim da lista de Sem?', ops:['A família de Tera, pai de Abrão','A família de Caim','A família de Faraó'], ref:'Gn 11:26', tip:'O próximo capítulo começa com Abrão.'},
    {game:'ordem', prompt:'Ponha a história de Gênesis 1 a 11 em ordem.', items:['A criação do céu e da terra','O jardim do Éden','A queda e a promessa da semente','Caim e Abel','O dilúvio e o arco','A torre de Babel'], ref:'Gn 1–11', done:'Depois de Babel, Deus vai chamar um homem de Ur, e por ele abençoar todas as famílias da terra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ali confundiu o Senhor a língua de toda a terra', ref:'Gn 11:9'}
  ]}
 ],
 notes:{
  'babel-zigurate':{tipo:'hist', t:'Uma torre de tijolos', p:['O texto conta que usaram tijolo em vez de pedra e betume em vez de cal (Gn 11:3): é exatamente como se construía na Mesopotâmia, onde não havia pedra. As cidades de lá tinham torres de templo em degraus, os zigurates, como o de Ur.','Sinar é a planície da Babilônia (Gn 10:10). O nome Babel soa como a palavra hebraica para "confundir" (balal). O grande zigurate de Babilônia se chamava Etemenanki, "casa do fundamento do céu e da terra".'], src:'Gn 10:10; 11:1-9.'},
  pentecostes:{tipo:'teo', t:'Babel e Pentecostes', p:['Em Babel, o homem quis subir aos céus e fazer um nome para si, e Deus confundiu as línguas e espalhou os povos. Logo depois, Deus mesmo promete a Abrão: engrandecerei o teu nome, e em ti serão benditas todas as famílias da terra (Gn 12:2-3).','No Pentecostes, o Espírito desce, e homens de todas as nações ouvem, cada um na sua própria língua, as grandezas de Deus (At 2:6-11). O que Babel espalhou, o evangelho de Cristo reúne (Ap 7:9).'], src:'Gn 11:4-9; 12:1-3; At 2:1-11; Ap 7:9-10.'},
  genealogia:{tipo:'teo', t:'A linha de Sem', p:['Depois de Babel, a Bíblia segue uma só linha: de Sem até Tera, pai de Abrão (Gn 11:10-26). Deus não abandonou a promessa da semente feita no Éden: ela passa por Sete, por Noé, por Sem e chega a Abrão.','Lucas faz a genealogia de Jesus voltar por esse mesmo caminho: filho de Abraão, filho de Tera... filho de Sem, filho de Noé... filho de Adão, filho de Deus (Lc 3:34-38).'], src:'Gn 5; 11:10-26; Lc 3:23-38.'}
 },
 endTitle:'Um nome para si', endText:'Os homens quiseram fazer uma torre até o céu e um nome para si. O Senhor confundiu a língua deles e os espalhou. Mas a linha da promessa continuou, de Sem até Tera e Abrão.',
 events:[['Uma só língua na terra','Gn 11:1'],['Tijolo por pedra, betume por cal','Gn 11:3'],['Façamo-nos um nome','Gn 11:4'],['O Senhor confunde a língua','Gn 11:7'],['Os povos espalhados','Gn 11:8'],['Tera gera a Abrão','Gn 11:26']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Cada um os ouvia falar na sua própria língua.','At 2:6'],['Uma multidão, a qual ninguém podia contar, de todas as nações, e tribos, e povos, e línguas.','Ap 7:9'],['Deus lhe deu um nome que é sobre todo o nome.','Fp 2:9']]},
 promessa:{t:'O nome que o homem não pôde fazer, Deus dá: em Abrão e na sua semente serão benditas todas as famílias', ref:'Gn 11:4; 12:2-3'},
 versiculo:{v:'Ali confundiu o Senhor a língua de toda a terra', ref:'Gn 11:9'},
 conversa:['O que os construtores de Babel queriam para si? (Gn 11:4)','O que Deus fez com a língua deles, e por quê? (Gn 11:6-9)','Como o Pentecostes mostra o contrário de Babel? (At 2:5-11)'],
 read:'Leiam Gênesis 11:1-9 e 12:1-3, e depois Atos 2:5-11. Perguntem: quem dá o "nome" que os homens de Babel procuravam?',
 estudo:{
  leitura:'Gênesis 10:1 – 11:26; 12:1-3; Atos 2:1-11; Filipenses 2:5-11; Apocalipse 7:9-10',
  interpretar:[
   {q:'Compare Gênesis 11:4 com 12:2. Qual é a diferença?',
    ops:['Em Babel, os homens querem fazer um nome para si; a Abrão, Deus promete engrandecer o nome dele','Em Babel, os homens obedecem à ordem de encher a terra; a Abrão, Deus manda parar e edificar uma cidade','Em Babel, Deus promete um nome aos homens; a Abrão, ele pede que construa a sua própria fama'],
    com:'Os construtores disseram: façamo-nos um nome (Gn 11:4). Logo depois Deus diz a Abrão: engrandecerei o teu nome (Gn 12:2). O que o orgulho tenta conquistar, a graça dá. E Cristo, que se humilhou até a cruz, recebeu o nome que é sobre todo o nome (Fp 2:9).', refs:'Gn 11:4; 12:2; Fp 2:5-11'},
   {q:'Por que Deus confundiu as línguas em Babel?',
    com:'Os homens tinham decidido ficar juntos e não se espalhar (Gn 11:4), contra a ordem de encher a terra (Gn 9:1), e unidos em orgulho contra Deus. A confusão foi juízo e também proteção: impediu que o mal crescesse sem limite (Gn 11:6). Deus espalha para depois reunir em Cristo.', refs:'Gn 9:1; 11:4-8'},
   {q:'Segundo Atos 2, o que aconteceu com as línguas no Pentecostes?',
    ops:['Cada um ouvia as grandezas de Deus na sua própria língua','Todos passaram a falar uma única língua, como antes de Babel','Só os apóstolos entendiam o que estava sendo falado ali'],
    com:'Em Babel, as línguas dividiram os povos. No Pentecostes, o Espírito fez cada povo ouvir as grandezas de Deus na sua própria língua (At 2:11). Deus não apagou as línguas: reuniu os povos em torno de Cristo. No fim, gente de todas as línguas louva o Cordeiro (Ap 7:9).', refs:'At 2:1-11; Ap 7:9-10'}
  ],
  comparar:{t:'subir ao céu ou o céu descer', passagens:[
    {ref:'Gn 11:4', t:'Uma torre cujo cume toque nos céus.'},
    {ref:'Gn 28:12', t:'Jacó vê uma escada posta na terra, cujo topo tocava nos céus.'},
    {ref:'Jo 1:51', t:'Vereis os anjos de Deus subirem e descerem sobre o Filho do Homem.'}],
   q:'O que essas passagens mostram sobre o caminho entre o céu e a terra?',
   com:'Em Babel, o homem tenta subir ao céu com tijolos. Em Betel, Deus mostra uma escada que ele mesmo põe. Jesus diz que ele é essa escada: o caminho entre Deus e o homem não se constrói, se recebe, e é Cristo.'},
  cristo:'Em Babel o homem quis subir ao céu e fazer um nome para si. Em Cristo, o céu desceu: o Filho se humilhou e Deus lhe deu o nome que é sobre todo o nome (Fp 2:9). Ele é a escada entre o céu e a terra (Jo 1:51). E o Espírito, no Pentecostes, começou a reunir o que Babel espalhou, até que todas as línguas louvem o Cordeiro (Ap 7:9).',
  aplicar:['Em que você tem tentado "fazer um nome para si"? O que muda ao saber que em Cristo Deus já lhe deu um nome?','Ore hoje por um povo de outra língua, para que ouça as grandezas de Deus na sua própria língua.']
 }});
})();
