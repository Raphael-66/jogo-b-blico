/* Era dos patriarcas — revisão de Gênesis 12 a 50.
   Junta o que a família aprendeu nos 21 capítulos: o caminho, a promessa em três partes,
   quem disse cada palavra e a ordem da história. Tudo preso a um versículo. */
window.CAPS = window.CAPS || [];
CAPS.push({era:'patriarcas', eraName:'Os patriarcas', id:'genesis-revisao', num:22, title:'Revisão: a promessa a caminho', ref:'Gn 12–50',
 scenes:[
  {place:'O caminho de Abraão', ref:'Gn 11:31 – 12:10', bg:'ceu', cue:'abraao', hot:[{n:'caminho', x:110, y:280, label:'O caminho'},{n:'promessa-tripla', x:290, y:280, label:'A promessa'}], beats:[
    {nar:'Vocês andaram com Abraão, Isaque, Jacó e José, de Ur até o Egito. Agora vamos lembrar o caminho da promessa.', kid:'Vocês andaram com Abraão, Isaque, Jacó e José. Vamos lembrar o caminho!', ref:'Gn 12:1'},
    {explore:'Toque nos pontos para ler os registros.', minHot:1},
    {game:'rota', map:'crescente', at:'ur', stops:['hara','siquem','egito'], prompt:'Trace a viagem de Abrão: toque nas paradas, na ordem, saindo de Ur.', ref:'Gn 11:31 – 12:10',
     legs:['Ali a família parou, e ali Tera morreu.','Ali o Senhor apareceu a Abrão e disse: À tua semente darei esta terra.'],
     refs:['Gn 11:31-32','Gn 12:6-7','Gn 12:10'],
     tips:['A primeira parada fica ao norte, subindo o rio.','Agora entre na terra de Canaã, onde Abrão fez o primeiro altar.','Houve fome na terra, e Abrão desceu para o sul.'],
     done:'Ur, Harã, Siquém e, na fome, o Egito. Abrão andou por fé, sem saber para onde ia (Hb 11:8).'},
    {nar:'Em todo esse caminho, o Senhor repetiu a mesma promessa: uma descendência, uma terra e uma bênção para todas as famílias da terra.', kid:'Deus prometeu três coisas: muitos filhos, uma terra e bênção para todos.', ref:'Gn 12:2-3'},
    {game:'classificar', prompt:'Que parte da promessa é esta?', cats:['Descendência','Terra','Bênção'], ref:'Gn 12:1-3', done:'Descendência, terra e bênção: a mesma promessa, dita a Abraão, a Isaque e a Jacó.', items:[
      {t:'Far-te-ei uma grande nação.', c:'Descendência', ref:'Gn 12:2', tip:'Uma nação é um povo inteiro de filhos e netos.'},
      {t:'À tua semente darei esta terra.', c:'Terra', ref:'Gn 12:7', tip:'Fala de um lugar.'},
      {t:'Em ti serão benditas todas as famílias da terra.', c:'Bênção', ref:'Gn 12:3', tip:'Fala de todas as famílias, não de um lugar.'},
      {t:'Olha para os céus e conta as estrelas: assim será a tua semente.', c:'Descendência', ref:'Gn 15:5', tip:'As estrelas são os filhos.'},
      {t:'Toda a terra de Canaã em perpétua possessão.', c:'Terra', ref:'Gn 17:8', tip:'Canaã é um lugar.'},
      {t:'Em tua semente serão benditas todas as nações da terra.', c:'Bênção', ref:'Gn 22:18', tip:'Fala de todas as nações recebendo algo.'}]}
  ]},
  {place:'Os herdeiros da promessa', ref:'Gn 26:3-4; 28:13-14', bg:'tendas', cue:'isaque', beats:[
    {nar:'A promessa não ficou só com Abraão. O Senhor a repetiu a Isaque e depois a Jacó.', ref:'Gn 26:3-4'},
    {game:'quem', ops:['Abraão','Sara','Isaque','Jacó','José'], ref:'Gn 21 – 45', done:'Cada um teve a sua parte na história, mas quem cumpriu a promessa foi Deus.', items:[
      {t:'Deus proverá para si o cordeiro para o holocausto, meu filho.', who:'Abraão', ref:'Gn 22:8'},
      {t:'Deita fora esta serva e o seu filho.', who:'Sara', ref:'Gn 21:10'},
      {t:'A voz é a voz de Jacó, porém as mãos são as mãos de Esaú.', who:'Isaque', ref:'Gn 27:22'},
      {t:'Não te deixarei ir, se me não abençoares.', who:'Jacó', ref:'Gn 32:26'},
      {t:'Assim, não fostes vós que me enviastes para cá, senão Deus.', who:'José', ref:'Gn 45:8'}]},
    {nar:'De pai para filho, a família cresceu: de um homem sem filhos a setenta almas que desceram ao Egito.', ref:'Gn 46:27'},
    {game:'ordem', prompt:'Ponha a história de Gênesis em ordem.', ref:'Gn 12 – 46', items:['Deus chama Abrão para sair da sua terra','Nasce Isaque, o filho da promessa','Jacó vê a escada em Betel','Jacó recebe o nome de Israel em Peniel','José é vendido para o Egito','Israel desce ao Egito com a família'], done:'Gênesis termina no Egito, mas a promessa continua de pé.'}
  ]},
  {place:'Até Belém', ref:'Gn 49:10', bg:'ceu', cue:'jose', hot:[{n:'semente-cristo', x:200, y:290, label:'A semente'}], beats:[
    {nar:'Jacó disse que o cetro não se arredaria de Judá. De Judá viria o Rei, e em Belém nasceria o Cristo.', kid:'Jacó disse que de Judá viria um Rei. Esse Rei é Jesus, que nasceu em Belém.', ref:'Gn 49:10'},
    {game:'lacuna', w:'Judá', ops:['Rúben','José']},
    {explore:'Toque no ponto para ler o registro.'},
    {game:'versiculo', v:'E em tua semente serão benditas todas as nações da terra', ref:'Gn 22:18'}
  ]}
 ],
 notes:{
  caminho:{tipo:'hist', t:'De Ur ao Egito', p:['A família saiu de Ur dos caldeus, parou em Harã e depois entrou em Canaã (Gn 11:31; 12:5). Gênesis termina com a casa de Jacó no Egito: setenta pessoas ao todo (Gn 46:27).','O caminho de Ur a Canaã seguia as terras férteis ao longo dos rios, contornando o deserto da Arábia.'], kid:'A família de Abraão andou muito: de Ur até Canaã. No fim de Gênesis, estava no Egito.', src:'Gn 11:31; 12:5; 46:27.'},
  'promessa-tripla':{tipo:'teo', t:'Uma promessa em três partes', p:['Em Gênesis 12:1-3 o Senhor promete a Abrão uma descendência (uma grande nação), uma terra (a terra que eu te mostrarei) e uma bênção que alcança todas as famílias da terra.','A mesma promessa é repetida a Abraão (Gn 15; 17; 22), a Isaque (Gn 26:3-4) e a Jacó (Gn 28:13-14; 35:11-12). O resto da Bíblia mostra Deus cumprindo o que prometeu.'], kid:'Deus prometeu a Abraão três coisas: muitos filhos, uma terra e bênção para o mundo inteiro.', src:'Gn 12:1-3; 26:3-4; 28:13-14; 35:11-12.'},
  'semente-cristo':{tipo:'teo', t:'A semente é Cristo', p:['Paulo lê a promessa assim: ela foi feita a Abraão e à sua semente; não diz às sementes, como falando de muitas, mas de uma só, que é Cristo (Gl 3:16).','O cetro foi prometido a Judá (Gn 49:10). Mateus começa o Novo Testamento com Jesus Cristo, filho de Davi, filho de Abraão (Mt 1:1), e lembra que de Belém, terra de Judá, sairia o Guia do povo de Deus (Mq 5:2; Mt 2:6).'], kid:'A bênção prometida a Abraão chega a todos por Jesus, que nasceu em Belém, da família de Judá.', src:'Gn 22:18; 49:10; Gl 3:16,29; Mq 5:2; Mt 1:1; 2:6.'}
 },
 endTitle:'A promessa a caminho',
 endText:'De Ur ao Egito, a família de Abraão cresceu, errou, foi provada e foi guardada. Em cada geração, o Senhor repetiu a mesma promessa e a cumpriu passo a passo. A história continua no Êxodo, e a semente prometida é Cristo.',
 events:[['Deus chama Abrão','Gn 12:1'],['A aliança e a promessa do filho','Gn 15:4-6'],['Nasce Isaque','Gn 21:2'],['Jacó vê a escada em Betel','Gn 28:12'],['José é vendido','Gn 37:28'],['Israel desce ao Egito','Gn 46:6']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['As promessas foram feitas a Abraão e à sua semente, que é Cristo.','Gl 3:16'],['Se sois de Cristo, sois descendência de Abraão e herdeiros conforme a promessa.','Gl 3:29']]},
 promessa:{t:'A promessa a Abraão chega ao mundo pela semente que é Cristo', ref:'Gn 22:18; Gl 3:16'},
 versiculo:{v:'E em tua semente serão benditas todas as nações da terra', ref:'Gn 22:18'},
 conversa:['Quais são as três partes da promessa de Deus a Abraão? (Gn 12:1-3)','Em qual personagem de Gênesis vocês viram Deus transformar o mal em bem? (Gn 50:20)','Como a promessa a Abraão chega até nós hoje? (Gl 3:16,29)'],
 read:'Leiam Gênesis 12:1-3 e Gálatas 3:16 e conversem: o que Deus prometeu, e como ele cumpriu em Jesus?'});
