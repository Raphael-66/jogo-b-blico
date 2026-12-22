/* Êxodo capítulo por capítulo, lote 6: Êx 20 – 25:22. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, ARAO = {id:'arao', nm:'Arão', r:'laC'}, JOSUE = {id:'josue', nm:'Josué', r:'laD'};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Êx 20:1-11 ===================== */
CAPS.push({...ERA, id:'ex-26', title:'Êxodo 20: os Dez Mandamentos, a primeira tábua', ref:'Êx 20:1-11',
 scenes:[
  {place:'Eu sou o Senhor, teu Deus', ref:'Êx 20:1-2', bg:'sinai', cue:'alianca', flags:{nuvem:true, gente:[...HEB.map((h,i) => ({...h, x:130 + i*60})),{...MOI, x:280}]},
   hot:[{n:'prefacio',x:200,y:210,label:'Que te tirei do Egito'}], beats:[
    {nar:'Então, falou Deus todas estas palavras, dizendo:', ref:'Êx 20:1'},
    {who:'Deus', t:'Eu sou o Senhor, teu Deus, que te tirei da terra do Egito, da casa da servidão.', ref:'Êx 20:2'},
    {game:'lacuna', w:'servidão', ops:['abundância','festa']},
    {game:'texto', q:'Com que palavras Deus começou os mandamentos?', ops:['Lembrando que ele os tinha tirado do Egito','Com uma lista de castigos','Pedindo um sacrifício'], ref:'Êx 20:2', tip:'Primeiro a salvação, depois os mandamentos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não terás outros deuses', ref:'Êx 20:3-7', bg:'sinai', cue:'sonho', flags:{nuvem:true, tabuas:true, gente:[{...MOI, x:200}]},
   hot:[{n:'outros-deuses',x:110,y:250,label:'Diante de mim'},{n:'nome-vao',x:300,y:300,label:'O nome em vão'}], beats:[
    {who:'Deus', t:'Não terás outros deuses diante de mim. Não farás para ti imagem de escultura; não te encurvarás a elas nem as servirás.', ref:'Êx 20:3-5'},
    {game:'lacuna', w:'deuses', ops:['amigos','servos']},
    {who:'Deus', t:'Porque eu, o Senhor, teu Deus, sou Deus zeloso, e faço misericórdia em milhares aos que me amam e guardam os meus mandamentos.', ref:'Êx 20:5-6'},
    {who:'Deus', t:'Não tomarás o nome do Senhor, teu Deus, em vão; porque o Senhor não terá por inocente o que tomar o seu nome em vão.', ref:'Êx 20:7'},
    {game:'texto', q:'A quem Deus faz misericórdia em milhares?', ops:['Aos que o amam e guardam os seus mandamentos','A quem faz imagens dele','Só aos sacerdotes'], ref:'Êx 20:6', tip:'Amor e obediência andam juntos.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'Lembra-te do dia do sábado', ref:'Êx 20:8-11', bg:'sinai', cue:'abraao', flags:{tabuas:true, gente:[...HEB.map((h,i) => ({...h, x:130 + i*60})),{...MOI, x:280}]},
   hot:[{n:'sabado-mand',x:200,y:240,label:'Em seis dias fez o Senhor'}], beats:[
    {who:'Deus', t:'Lembra-te do dia do sábado, para o santificar. Seis dias trabalharás e farás toda a tua obra, mas o sétimo dia é o sábado do Senhor, teu Deus.', ref:'Êx 20:8-10'},
    {game:'lacuna', w:'sábado', ops:['mercado','primeiro']},
    {nar:'Porque em seis dias fez o Senhor os céus e a terra, o mar e tudo que neles há e ao sétimo dia descansou; portanto, abençoou o Senhor o dia do sábado e o santificou.', ref:'Êx 20:11'},
    {game:'ordem', prompt:'Ponha os quatro primeiros mandamentos em ordem.', items:['Não terás outros deuses diante de mim','Não farás imagem de escultura','Não tomarás o nome do Senhor em vão','Lembra-te do dia do sábado'], ref:'Êx 20:3-8', done:'A primeira tábua fala do nosso amor a Deus: só ele, do jeito dele, com o nome dele honrado e o tempo dele guardado.'},
    {game:'classificar', prompt:'O que cada mandamento protege?', cats:['Quem adoramos','Como adoramos','O nome de Deus','O tempo de Deus'], ref:'Êx 20:3-11', done:'Os quatro primeiros mandamentos guardam a nossa relação com Deus.', items:[
      {t:'Não terás outros deuses', c:'Quem adoramos', ref:'Êx 20:3'},
      {t:'Não farás imagem de escultura', c:'Como adoramos', ref:'Êx 20:4'},
      {t:'Não tomarás o nome em vão', c:'O nome de Deus', ref:'Êx 20:7'},
      {t:'Lembra-te do dia do sábado', c:'O tempo de Deus', ref:'Êx 20:8'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não terás outros deuses diante de mim', ref:'Êx 20:3'}
  ]}
 ],
 notes:{
  prefacio:{tipo:'teo', t:'Que te tirei do Egito', p:['Os Dez Mandamentos não começam com uma ordem, mas com uma lembrança: eu sou o Senhor, teu Deus, que te tirei da casa da servidão (Êx 20:2). A lei foi dada a um povo já resgatado. Obedecer era a resposta de quem foi salvo, não o preço da salvação.','Matthew Henry diz que Deus fala de muitos modos aos homens, mas nunca falou como falou os Dez Mandamentos. E observa que a lei já estava escrita no coração do homem, mas o pecado borrou tanto essa escrita que foi preciso escrevê-la de novo.'], src:'Êx 19:4; 20:1-2; Dt 5:6; Rm 2:14-15; Matthew Henry, Comentário sobre Êxodo 20.'},
  'outros-deuses':{tipo:'teo', t:'Diante de mim', p:['O primeiro mandamento diz quem adorar: só o Senhor. O segundo diz como: não por imagens feitas por mãos humanas (Êx 20:3-5). Deus é "zeloso": não divide o seu povo com ídolos, como um marido não divide a esposa.','Henry nota que era justo a primeira tábua vir antes, porque o homem tinha um Criador para amar antes de ter um próximo para amar. Jesus resumiu: amarás o Senhor, teu Deus, de todo o teu coração; este é o primeiro e grande mandamento (Mt 22:37-38).'], src:'Êx 20:3-6; 34:14; Dt 6:4-5; Mt 22:37-38; 1Jo 5:21; Matthew Henry, Comentário sobre Êxodo 20.'},
  'nome-vao':{tipo:'teo', t:'O nome em vão', p:['O nome de Deus é o próprio Deus revelado: o Senhor, EU SOU (Êx 3:14-15). Tomá-lo "em vão" é usá-lo de modo vazio: em juramentos falsos, em palavrões, em promessas que não se cumprem, ou dizer "Senhor, Senhor" sem obedecer (Lc 6:46).','Jesus ensinou a orar começando por aqui: santificado seja o teu nome (Mt 6:9).'], src:'Êx 3:14-15; 20:7; Lv 19:12; Mt 5:33-37; 6:9; Lc 6:46.'},
  'sabado-mand':{tipo:'teo', t:'Em seis dias fez o Senhor', p:['O quarto mandamento liga o sábado à criação: em seis dias fez o Senhor os céus e a terra, e ao sétimo dia descansou (Êx 20:11; Gn 2:2-3). Em Deuteronômio, o motivo acrescentado é a libertação do Egito (Dt 5:15). O descanso valia também para servos, estrangeiros e animais (Êx 20:10).','Jesus disse que o sábado foi feito por causa do homem (Mc 2:27), e que ele é Senhor do sábado (Mc 2:28). Hebreus fala de um repouso que resta para o povo de Deus (Hb 4:9-10).'], src:'Gn 2:2-3; Êx 16:23-30; 20:8-11; Dt 5:12-15; Mc 2:27-28; Hb 4:9-10.'}
 },
 endTitle:'Eu sou o Senhor, teu Deus', endText:'No Sinai, Deus falou todas estas palavras. Começou lembrando: eu sou o Senhor, teu Deus, que te tirei do Egito. Depois deu os quatro primeiros mandamentos: não ter outros deuses, não fazer imagens para adorar, não tomar o seu nome em vão e lembrar o sábado, porque em seis dias o Senhor fez tudo e ao sétimo descansou.',
 events:[['Deus fala todas estas palavras','Êx 20:1'],['Que te tirei do Egito','Êx 20:2'],['Não terás outros deuses','Êx 20:3'],['Não farás imagem','Êx 20:4'],['O nome em vão','Êx 20:7'],['Lembra-te do sábado','Êx 20:8']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Amarás o Senhor, teu Deus, de todo o teu coração, e de toda a tua alma, e de todo o teu pensamento. Este é o primeiro e grande mandamento.','Mt 22:37-38'],['Filhinhos, guardai-vos dos ídolos.','1Jo 5:21'],['O sábado foi feito por causa do homem, e não o homem por causa do sábado.','Mc 2:27']]},
 promessa:{t:'Deus faz misericórdia em milhares aos que o amam', ref:'Êx 20:6; Dt 7:9'},
 versiculo:{v:'Não terás outros deuses diante de mim', ref:'Êx 20:3'},
 conversa:['Como Deus começou os Dez Mandamentos? (Êx 20:2)','Quais são os quatro primeiros mandamentos? (Êx 20:3-8)','Por que guardar o sábado? (Êx 20:11)'],
 read:'Leiam Êxodo 20:1-11 e Mateus 22:34-40. Perguntem: o que significa amar a Deus de todo o coração?',
 estudo:{
  leitura:'Êxodo 20:1-11; Deuteronômio 6:4-9; Mateus 22:34-40; Marcos 2:23-28; 1 João 5:21',
  interpretar:[
   {q:'Por que os mandamentos começam com "que te tirei do Egito"?',
    ops:['Porque a lei é a resposta de um povo já salvo','Porque a lei valia só para quem nasceu no Egito','Porque o povo ainda devia pagar pela saída'],
    com:'Eu sou o Senhor, teu Deus, que te tirei da casa da servidão (Êx 20:2). A graça vem primeiro. Ninguém guarda os mandamentos para conquistar a Deus; guarda porque Deus já o resgatou.', refs:'Êx 19:4; 20:2; Ef 2:8-10'},
   {q:'Qual a diferença entre o primeiro e o segundo mandamento?',
    com:'O primeiro diz quem adorar: só o Senhor. O segundo diz como adorar: não por imagens feitas pelo homem. Israel logo quebraria o segundo, adorando um bezerro e chamando-o de "teu Deus" (Êx 32:4).', refs:'Êx 20:3-6; 32:4-5; Jo 4:24'},
   {q:'Por que o sábado está ligado à criação?',
    ops:['Porque Deus trabalhou seis dias e descansou no sétimo, dando o exemplo','Porque a criação só ficou pronta quando o homem guardou o sábado','Porque no sétimo dia Deus criou o homem e o pôs para trabalhar'],
    com:'Em seis dias fez o Senhor os céus e a terra, e ao sétimo dia descansou (Êx 20:11). Guardar o sábado era imitar o Criador e confiar nele. Jesus é o Senhor do sábado (Mc 2:28) e dá descanso aos cansados (Mt 11:28).', refs:'Gn 2:2-3; Êx 20:11; Mc 2:27-28; Mt 11:28'}
  ],
  comparar:{t:'o grande mandamento', passagens:[
    {ref:'Êx 20:3', t:'Não terás outros deuses diante de mim.'},
    {ref:'Dt 6:5', t:'Amarás, pois, o Senhor, teu Deus, de todo o teu coração.'},
    {ref:'Mt 22:37-38', t:'Este é o primeiro e grande mandamento.'}],
   q:'O que essas passagens mostram?',
   com:'A primeira tábua se resume em amar a Deus de todo o coração. Jesus confirmou que esse é o primeiro e grande mandamento.'},
  cristo:'Deus deu a lei a um povo que ele mesmo tirou da escravidão. Ninguém conseguiu amá-lo de todo o coração, como a lei exige. Jesus foi o único que guardou a primeira tábua por inteiro: só adorou ao Pai (Mt 4:10), santificou o seu nome (Jo 17:6) e é o Senhor do sábado. Ele cumpriu a lei por nós (Mt 5:17) e nos dá o Espírito para amar a Deus de verdade (Rm 8:3-4).',
  aplicar:['Que "outro deus" disputa o primeiro lugar no seu coração? Dê esse lugar de volta ao Senhor.','Como você pode separar um tempo de descanso e adoração esta semana?']
 }});

/* ===================== Êx 20:12-21 ===================== */
CAPS.push({...ERA, id:'ex-27', title:'Êxodo 20: os Dez Mandamentos, a segunda tábua', ref:'Êx 20:12-21',
 scenes:[
  {place:'Honra a teu pai e a tua mãe', ref:'Êx 20:12', bg:'tendas', cue:'abraao', flags:{gente:[{id:'pai',nm:'Pai',k:'old',x:140},{id:'mae',nm:'Mãe',k:'woman',r:'laE',x:200},{id:'menino',nm:'Filho',k:'man',s:.75,b:false,x:260}]},
   hot:[{n:'honra',x:310,y:240,label:'O primeiro com promessa'}], beats:[
    {who:'Deus', t:'Honra a teu pai e a tua mãe, para que se prolonguem os teus dias na terra que o Senhor, teu Deus, te dá.', ref:'Êx 20:12'},
    {game:'lacuna', w:'Honra', ops:['Esquece','Teme']},
    {game:'texto', q:'Que promessa acompanha o mandamento de honrar pai e mãe?', ops:['Que se prolonguem os teus dias na terra','Que ficarás rico','Que nunca ficarás doente'], ref:'Êx 20:12; Ef 6:2-3', tip:'Paulo diz que é o primeiro mandamento com promessa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Não matarás, não furtarás', ref:'Êx 20:13-17', bg:'sinai', cue:'sonho', flags:{tabuas:true, gente:[{...MOI, x:200}]},
   hot:[{n:'segunda-tabua',x:110,y:250,label:'Amarás o teu próximo'},{n:'cobicar',x:300,y:300,label:'Não cobiçarás'}], beats:[
    {who:'Deus', t:'Não matarás. Não adulterarás. Não furtarás. Não dirás falso testemunho contra o teu próximo.', ref:'Êx 20:13-16'},
    {game:'lacuna', w:'testemunho', ops:['segredo','trabalho']},
    {who:'Deus', t:'Não cobiçarás a casa do teu próximo, não cobiçarás a mulher do teu próximo, nem o seu servo, nem o seu boi, nem coisa alguma do teu próximo.', ref:'Êx 20:17'},
    {game:'classificar', prompt:'O que cada mandamento protege no próximo?', cats:['A vida','A família','Os bens','O nome'], ref:'Êx 20:13-17', done:'A segunda tábua guarda tudo o que é do próximo: a vida, o casamento, os bens, a reputação, e até o desejo do coração.', items:[
      {t:'Não matarás', c:'A vida', ref:'Êx 20:13'},
      {t:'Honra a teu pai e a tua mãe', c:'A família', ref:'Êx 20:12'},
      {t:'Não adulterarás', c:'A família', ref:'Êx 20:14'},
      {t:'Não furtarás', c:'Os bens', ref:'Êx 20:15'},
      {t:'Não dirás falso testemunho', c:'O nome', ref:'Êx 20:16'}]},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'O povo pôs-se de longe', ref:'Êx 20:18-21', bg:'sinai', cue:'luto', flags:{nuvem:true, limites:true, gente:[...HEB.map((h,i) => ({...h, x:110 + i*55})),{...MOI, x:290}]},
   hot:[{n:'de-longe',x:220,y:200,label:'Fala tu conosco'}], beats:[
    {nar:'E todo o povo viu os trovões e os relâmpagos, e o sonido da buzina, e o monte fumegando; e o povo, vendo isso, retirou-se e pôs-se de longe.', ref:'Êx 20:18'},
    {who:'O povo', t:'Fala tu conosco, e ouviremos; e não fale Deus conosco, para que não morramos.', ref:'Êx 20:19'},
    {who:'Moisés', t:'Não temais, que Deus veio para provar-vos e para que o seu temor esteja diante de vós, para que não pequeis.', ref:'Êx 20:20'},
    {game:'lacuna', w:'temor', ops:['ouro','cântico']},
    {nar:'E o povo estava em pé de longe. Moisés, porém, se chegou à escuridade, onde Deus estava.', ref:'Êx 20:21'},
    {game:'ordem', prompt:'Ponha os seis últimos mandamentos em ordem.', items:['Honra a teu pai e a tua mãe','Não matarás','Não adulterarás','Não furtarás','Não dirás falso testemunho','Não cobiçarás'], ref:'Êx 20:12-17', done:'A segunda tábua: amar o próximo nas ações, nas palavras e no coração.'},
    {game:'quem', ops:['Deus','O povo','Moisés'], ref:'Êx 20', done:'Deus falou, o povo pediu um mediador, e Moisés se aproximou da escuridão onde Deus estava.', items:[
      {t:'Não cobiçarás.', who:'Deus', ref:'Êx 20:17'},
      {t:'Fala tu conosco, e ouviremos.', who:'O povo', ref:'Êx 20:19'},
      {t:'Não temais, que Deus veio para provar-vos.', who:'Moisés', ref:'Êx 20:20'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Honra a teu pai e a tua mãe', ref:'Êx 20:12'}
  ]}
 ],
 notes:{
  honra:{tipo:'teo', t:'O primeiro com promessa', p:['O quinto mandamento abre a segunda tábua: honrar pai e mãe (Êx 20:12). A família é o primeiro lugar onde se aprende a respeitar a autoridade e a amar o próximo.','Paulo diz que este é o primeiro mandamento com promessa (Ef 6:2-3). Jesus repreendeu quem usava desculpas religiosas para não cuidar dos pais (Mc 7:9-13), e na cruz entregou a mãe aos cuidados de João (Jo 19:26-27).'], src:'Êx 20:12; Dt 5:16; Mc 7:9-13; Jo 19:26-27; Ef 6:1-3.'},
  'segunda-tabua':{tipo:'teo', t:'Amarás o teu próximo', p:['Os seis últimos mandamentos protegem o próximo: a vida (não matarás), o casamento (não adulterarás), os bens (não furtarás) e o nome (não dirás falso testemunho). Paulo diz que todos se resumem em amarás o teu próximo como a ti mesmo (Rm 13:9).','Jesus mostrou que eles alcançam o coração: quem se ira contra o irmão já quebra o "não matarás", e quem olha com cobiça já adulterou no coração (Mt 5:21-28).'], src:'Êx 20:13-16; Lv 19:18; Mt 5:21-28; 22:39; Rm 13:8-10.'},
  cobicar:{tipo:'teo', t:'Não cobiçarás', p:['O décimo mandamento vai além das ações: proíbe o desejo errado. Matthew Henry diz que ele vai à raiz. Ninguém consegue se achar inocente diante dele.','Foi esse mandamento que mostrou a Paulo o seu pecado: eu não conheceria a concupiscência, se a lei não dissesse: Não cobiçarás (Rm 7:7). A lei mostra a doença; só Cristo cura.'], src:'Êx 20:17; Rm 7:7-12; Cl 3:5; Hb 13:5; Matthew Henry, Comentário sobre Êxodo 20.'},
  'de-longe':{tipo:'teo', t:'Fala tu conosco', p:['Diante dos trovões, do fogo e da buzina, o povo recuou e pediu um mediador: fala tu conosco, e não fale Deus conosco, para que não morramos (Êx 20:19). Deus aprovou o pedido e prometeu um profeta como Moisés (Dt 18:15-18).','O povo ficou de longe; Moisés se aproximou da escuridão onde Deus estava (Êx 20:21). Hebreus diz que em Cristo, o Mediador da nova aliança, não ficamos de longe: chegamos perto (Hb 12:18-24).'], src:'Êx 20:18-21; Dt 5:23-31; 18:15-18; 1Tm 2:5; Hb 12:18-24.'}
 },
 endTitle:'Amarás o teu próximo', endText:'Deus deu os seis últimos mandamentos: honra a teu pai e a tua mãe; não matarás; não adulterarás; não furtarás; não dirás falso testemunho; não cobiçarás. Diante dos trovões e da buzina, o povo ficou de longe e pediu: fala tu conosco. Moisés disse: não temais. E se chegou à escuridão onde Deus estava.',
 events:[['Honra pai e mãe','Êx 20:12'],['Não matarás','Êx 20:13'],['Não furtarás','Êx 20:15'],['Não cobiçarás','Êx 20:17'],['O povo de longe','Êx 20:18'],['Moisés se chega à escuridão','Êx 20:21']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Amarás o teu próximo como a ti mesmo. O amor não faz mal ao próximo; de sorte que o cumprimento da lei é o amor.','Rm 13:9-10'],['Filhos, obedecei a vossos pais no Senhor... que é o primeiro mandamento com promessa.','Ef 6:1-2'],['Há um só Deus e um só Mediador entre Deus e os homens, Jesus Cristo, homem.','1Tm 2:5']]},
 promessa:{t:'Deus dá um Mediador ao povo que treme', ref:'Êx 20:19-21; 1Tm 2:5'},
 versiculo:{v:'Honra a teu pai e a tua mãe', ref:'Êx 20:12'},
 conversa:['Que promessa vem com o quinto mandamento? (Êx 20:12)','Quais são os seis últimos mandamentos? (Êx 20:12-17)','O que o povo pediu a Moisés? (Êx 20:19)'],
 read:'Leiam Êxodo 20:12-21 e Romanos 13:8-10. Perguntem: por que o amor cumpre a lei?',
 estudo:{
  leitura:'Êxodo 20:12-21; Mateus 5:17-28; Romanos 7:7-12; Romanos 13:8-10; Hebreus 12:18-24',
  interpretar:[
   {q:'Por que o décimo mandamento é diferente dos outros?',
    ops:['Porque proíbe um desejo do coração, não só uma ação','Porque só valia para os homens casados de Israel','Porque foi acrescentado mais tarde pelos sacerdotes'],
    com:'Não cobiçarás (Êx 20:17) alcança o interior. Paulo diz que foi esse mandamento que lhe mostrou o pecado (Rm 7:7). A lei de Deus olha para o coração.', refs:'Êx 20:17; Rm 7:7; Mt 5:28'},
   {q:'Como Jesus aprofundou "não matarás" e "não adulterarás"?',
    com:'Disse que a ira contra o irmão e o olhar cobiçoso já quebram esses mandamentos (Mt 5:21-28). A lei não é só "não fazer"; é amar o próximo de coração.', refs:'Mt 5:21-28; Rm 13:9-10'},
   {q:'O que o pedido do povo "fala tu conosco" mostra?',
    ops:['Que pecadores precisam de um mediador para se aproximar de Deus','Que o povo achava Moisés mais importante do que o próprio Deus','Que Deus falava numa língua que só Moisés podia entender'],
    com:'O povo tremeu diante da santidade de Deus e pediu um mediador. Deus prometeu um profeta como Moisés (Dt 18:15-18). Jesus é o único Mediador entre Deus e os homens (1Tm 2:5).', refs:'Êx 20:18-21; Dt 18:15-18; 1Tm 2:5'}
  ],
  comparar:{t:'a lei e o amor', passagens:[
    {ref:'Êx 20:13-15', t:'Não matarás. Não adulterarás. Não furtarás.'},
    {ref:'Lv 19:18', t:'Amarás o teu próximo como a ti mesmo.'},
    {ref:'Rm 13:10', t:'O cumprimento da lei é o amor.'}],
   q:'O que essas passagens mostram?',
   com:'Os mandamentos da segunda tábua são o amor ao próximo em forma de regras. Quem ama de verdade não mata, não rouba, não mente, não cobiça.'},
  cristo:'A segunda tábua pede amor perfeito ao próximo, e o décimo mandamento mostra que ninguém o tem no coração (Rm 7:7). Jesus amou o próximo sem falha, até dar a vida pelos inimigos (Rm 5:8). O povo pediu um mediador; Cristo é o Mediador da nova aliança, que nos aproxima de Deus e escreve a lei no nosso coração (Hb 8:10; 12:24).',
  aplicar:['Qual dos seis últimos mandamentos você mais precisa praticar com amor esta semana?','Existe alguma cobiça escondida no seu coração? Confesse-a a Deus e peça contentamento (Hb 13:5).']
 }});

/* ===================== Êx 21–23 ===================== */
CAPS.push({...ERA, id:'ex-28', title:'Êxodo 21–23: o livro da aliança', ref:'Êx 21–23',
 scenes:[
  {place:'O servo que ama o seu senhor', ref:'Êx 21:1-11', bg:'tendas', cue:'sonho', flags:{gente:[{...MOI, x:130},{id:'servo',nm:'Servo',r:'laB',x:220},{id:'senhor',nm:'Senhor da casa',k:'old',r:'laD',x:290}]},
   hot:[{n:'orelha',x:200,y:250,label:'A orelha furada'}], beats:[
    {who:'Deus', t:'Estes são os estatutos que lhes proporás: Se comprares um servo hebreu, seis anos servirá; mas, ao sétimo, sairá forro, de graça.', ref:'Êx 21:1-2'},
    {game:'lacuna', w:'forro', ops:['preso','vendido']},
    {nar:'Mas, se o servo disser: Eu amo a meu senhor, a minha mulher e a meus filhos, não quero sair forro, o seu senhor lhe furará a orelha com uma sovela; e ele o servirá para sempre.', ref:'Êx 21:5-6'},
    {game:'texto', q:'Por que um servo escolheria ficar para sempre?', ops:['Porque amava o seu senhor e a sua família','Porque era obrigado','Porque não tinha para onde ir'], ref:'Êx 21:5', tip:'"Eu amo a meu senhor."'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Olho por olho', ref:'Êx 21:12 – 22:15', bg:'tendas', cue:'luto', flags:{ovelhas:true, gente:[{id:'juiz',nm:'Juiz',k:'old',r:'laC',x:140},...HEB.map((h,i) => ({...h, x:220 + i*60}))]},
   hot:[{n:'olho-por-olho',x:300,y:240,label:'A pena justa'}], beats:[
    {nar:'O livro da aliança trata de casos da vida: agressão, morte acidental, boi que chifra, fogo no campo de outro, coisa emprestada que se perde.', ref:'Êx 21:12-36'},
    {who:'Deus', t:'Mas, se houver morte, então, darás vida por vida, olho por olho, dente por dente, mão por mão, pé por pé.', ref:'Êx 21:23-24'},
    {game:'lacuna', w:'olho', ops:['ouro','pão']},
    {nar:'Se alguém furtar boi ou ovelha e o degolar ou vender, por um boi pagará cinco bois, e pela ovelha, quatro ovelhas.', ref:'Êx 22:1'},
    {game:'texto', q:'Para que servia a regra "olho por olho" nos tribunais?', ops:['Para que a pena fosse justa, nem maior nem menor que o dano','Para mandar cada um se vingar','Para cegar os culpados'], ref:'Êx 21:23-25', tip:'Era uma regra para juízes, contra a vingança sem limite.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Estrangeiros fostes', ref:'Êx 22:21 – 23:33', bg:'tendas', cue:'alianca', flags:{gente:[{id:'viuva',nm:'Viúva',k:'woman',r:'laB',x:120},{id:'orfao',nm:'Órfão',k:'man',s:.7,b:false,x:170},{id:'estrangeiro',nm:'Estrangeiro',k:'egy',x:230},{...MOI, x:300}]},
   hot:[{n:'fracos',x:200,y:240,label:'A viúva, o órfão e o estrangeiro'},{n:'boi-inimigo',x:320,y:300,label:'O boi do teu inimigo'}], beats:[
    {who:'Deus', t:'O estrangeiro não afligirás, nem o oprimirás; pois estrangeiros fostes na terra do Egito. A nenhuma viúva nem órfão afligireis.', ref:'Êx 22:21-22'},
    {game:'lacuna', w:'estrangeiros', ops:['reis','ricos']},
    {who:'Deus', t:'Não seguirás a multidão para fazeres o mal. Se encontrares o boi do teu inimigo ou o seu jumento desgarrado, sem falta lho reconduzirás.', ref:'Êx 23:2,4'},
    {nar:'Três vezes no ano Israel celebraria festa ao Senhor. E Deus prometeu: Eis que eu envio um Anjo diante de ti, para que te guarde pelo caminho e te leve ao lugar que te tenho aparelhado.', ref:'Êx 23:14,20'},
    {game:'classificar', prompt:'A quem cada lei protege?', cats:['O fraco','O inimigo','O servo'], ref:'Êx 21–23', done:'A lei de Deus protege os que não têm defesa e manda fazer o bem até ao inimigo.', items:[
      {t:'Não afligirás a viúva nem o órfão', c:'O fraco', ref:'Êx 22:22'},
      {t:'Não oprimirás o estrangeiro', c:'O fraco', ref:'Êx 23:9'},
      {t:'Devolve o boi desgarrado do teu inimigo', c:'O inimigo', ref:'Êx 23:4'},
      {t:'Ao sétimo ano, sairá forro de graça', c:'O servo', ref:'Êx 21:2'}]},
    {game:'ordem', prompt:'Ponha os temas do livro da aliança em ordem.', items:['O servo hebreu','Olho por olho','O ladrão restitui','A viúva, o órfão e o estrangeiro','Não seguir a multidão','Três festas por ano','O Anjo adiante de ti'], ref:'Êx 21–23', done:'Leis para a casa, o tribunal, o campo e o culto, e uma promessa de guia.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2},
    {game:'versiculo', v:'Não seguirás a multidão para fazeres o mal', ref:'Êx 23:2'}
  ]}
 ],
 notes:{
  orelha:{tipo:'teo', t:'A orelha furada', p:['A lei limitava a servidão de um hebreu a seis anos; no sétimo, saía livre e de graça (Êx 21:2). Deuteronômio manda ainda dar-lhe provisões ao sair (Dt 15:12-15). Era muito diferente da escravidão do Egito.','Se o servo dissesse "eu amo a meu senhor", podia ficar para sempre, e a orelha furada à porta era o sinal (Êx 21:5-6). O Salmo 40 usa a imagem: as minhas orelhas furaste... Eis aqui venho... deleito-me em fazer a tua vontade (Sl 40:6-8), e Hebreus aplica a Cristo, o servo que veio fazer a vontade do Pai (Hb 10:5-9).'], src:'Êx 21:1-11; Dt 15:12-18; Sl 40:6-8; Hb 10:5-9.'},
  'olho-por-olho':{tipo:'hist', t:'A pena justa', p:['A regra "olho por olho, dente por dente" (Êx 21:23-25) era para os juízes, não para a vingança pessoal. Limitava a pena ao tamanho do dano: nem mais, nem menos. Outros códigos antigos, como o de Hamurabi, puniam conforme a classe social; aqui a mesma lei valia para todos.','Jesus não negou a justiça dos tribunais, mas ensinou aos discípulos a não se vingar: não resistais ao mal; se qualquer te bater na face direita, oferece-lhe também a outra (Mt 5:38-39).'], src:'Êx 21:12-36; 22:1-15; Lv 24:19-22; Dt 19:18-21; Mt 5:38-42; Rm 12:17-21.'},
  fracos:{tipo:'teo', t:'A viúva, o órfão e o estrangeiro', p:['Deus se coloca ao lado dos que não têm quem os defenda: a viúva, o órfão, o estrangeiro e o pobre (Êx 22:21-27). Se clamarem, ele ouvirá (Êx 22:23). A veste dada em penhor devia ser devolvida antes do pôr do sol, porque era o cobertor do pobre (Êx 22:26-27).','O motivo é a memória: vós conheceis o coração do estrangeiro, pois fostes estrangeiros na terra do Egito (Êx 23:9). Tiago diz que a religião pura é visitar os órfãos e as viúvas nas suas tribulações (Tg 1:27).'], src:'Êx 22:21-27; 23:6-9; Dt 10:18-19; Sl 146:9; Tg 1:27.'},
  'boi-inimigo':{tipo:'teo', t:'O boi do teu inimigo', p:['Se o boi do teu inimigo se perder, leva de volta; se o jumento de quem te odeia cair debaixo da carga, ajuda a levantá-lo (Êx 23:4-5). A lei já ensinava a fazer o bem ao inimigo.','Matthew Henry raciocina: se é errado não evitar o prejuízo do inimigo, quanto pior é causar-lhe dano. E sobre não seguir a multidão para o mal (Êx 23:2), diz que o maior perigo vem dos que querem nos levar a pecar contra Deus. Jesus completou: amai a vossos inimigos (Mt 5:44).'], src:'Êx 23:1-9; Pv 25:21-22; Mt 5:43-48; Rm 12:20; Matthew Henry, Comentário sobre Êxodo 23.'}
 },
 endTitle:'Leis de justiça e misericórdia', endText:'Depois dos Dez Mandamentos, Deus deu o livro da aliança. O servo hebreu sairia livre no sétimo ano, a não ser que amasse o seu senhor e quisesse ficar. Nos tribunais, a pena seria justa: olho por olho. O ladrão devia restituir. A viúva, o órfão e o estrangeiro seriam protegidos, e até o boi do inimigo devia ser devolvido. E Deus prometeu um Anjo para guardar o povo no caminho.',
 events:[['O servo sai livre no sétimo ano','Êx 21:2'],['Eu amo a meu senhor','Êx 21:5'],['Olho por olho','Êx 21:24'],['Estrangeiros fostes','Êx 22:21'],['Não seguir a multidão','Êx 23:2'],['O Anjo adiante de ti','Êx 23:20']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ouvistes que foi dito: Olho por olho e dente por dente. Eu, porém, vos digo que não resistais ao mal.','Mt 5:38-39'],['A religião pura e imaculada para com Deus é esta: visitar os órfãos e as viúvas nas suas tribulações.','Tg 1:27'],['Se o teu inimigo tiver fome, dá-lhe de comer.','Rm 12:20']]},
 promessa:{t:'Deus envia o seu Anjo para guardar o povo no caminho', ref:'Êx 23:20; Sl 91:11'},
 versiculo:{v:'Não seguirás a multidão para fazeres o mal', ref:'Êx 23:2'},
 conversa:['O que acontecia com o servo hebreu no sétimo ano? (Êx 21:2)','Por que Israel não devia oprimir o estrangeiro? (Êx 22:21; 23:9)','O que fazer com o boi perdido do inimigo? (Êx 23:4)'],
 read:'Leiam Êxodo 22:21-27; 23:1-9 e Tiago 1:27. Perguntem: quem são a viúva, o órfão e o estrangeiro perto de nós?',
 estudo:{
  leitura:'Êxodo 21–23; Salmo 40:6-8; Mateus 5:38-48; Romanos 12:17-21; Tiago 1:27',
  interpretar:[
   {q:'O que a regra "olho por olho" queria garantir?',
    ops:['Que a pena fosse proporcional ao dano, sem vingança exagerada','Que a vítima pudesse se vingar com as suas próprias mãos','Que o culpado sofresse sempre mais do que a sua vítima'],
    com:'Vida por vida, olho por olho (Êx 21:23-24) era um limite para os tribunais: justiça igual, nem mais nem menos. Jesus ensinou os discípulos a não buscar vingança pessoal (Mt 5:38-39).', refs:'Êx 21:23-25; Dt 19:21; Mt 5:38-39'},
   {q:'Por que Deus lembrou Israel de que foram estrangeiros no Egito?',
    com:'Para que tratassem o estrangeiro como gostariam de ter sido tratados. Vós conheceis o coração do estrangeiro (Êx 23:9). Quem foi resgatado da opressão não pode oprimir. A memória da graça gera misericórdia.', refs:'Êx 22:21; 23:9; Dt 10:19; Mt 18:32-33'},
   {q:'O que a lei sobre o boi do inimigo ensina?',
    ops:['Que devemos fazer o bem até a quem nos odeia','Que o boi perdido passa a ser de quem o encontrar','Que só devemos ajudar quem já nos ajudou antes'],
    com:'Se encontrares o boi do teu inimigo... sem falta lho reconduzirás (Êx 23:4). Antes de Jesus dizer "amai a vossos inimigos", a lei já mandava ajudá-los na prática.', refs:'Êx 23:4-5; Pv 25:21; Mt 5:44'}
  ],
  comparar:{t:'o servo que ama', passagens:[
    {ref:'Êx 21:5-6', t:'Eu amo a meu senhor... o seu senhor lhe furará a orelha... e ele o servirá para sempre.'},
    {ref:'Sl 40:6-8', t:'As minhas orelhas furaste... Deleito-me em fazer a tua vontade, ó Deus meu.'},
    {ref:'Fp 2:7', t:'Aniquilou-se a si mesmo, tomando a forma de servo.'}],
   q:'O que essas passagens mostram?',
   com:'O servo que ficava por amor aponta para Cristo, que tomou a forma de servo e se deleitou em fazer a vontade do Pai até a cruz.'},
  cristo:'O servo que dizia "eu amo a meu senhor" e escolhia servir para sempre aponta para Jesus, que tomou a forma de servo por amor (Fp 2:7) e disse: deleito-me em fazer a tua vontade (Sl 40:8; Hb 10:7). Ele cumpriu a justiça da lei, cuidou do fraco e amou os inimigos. E é o Anjo que vai adiante do seu povo e o leva ao lugar preparado (Jo 14:2-3).',
  aplicar:['Há alguma "multidão" pressionando você a fazer o mal? Como resistir com a ajuda de Deus?','Quem é o "estrangeiro", a viúva ou o órfão perto de você? Que ajuda prática você pode dar esta semana?']
 }});

/* ===================== Êx 24 ===================== */
CAPS.push({...ERA, id:'ex-29', title:'Êxodo 24: o sangue da aliança e a refeição no monte', ref:'Êx 24',
 scenes:[
  {place:'Tudo faremos e obedeceremos', ref:'Êx 24:1-7', bg:'sinai', cue:'alianca', flags:{tabuas:true, gente:[{...MOI, x:150},...HEB.map((h,i) => ({...h, x:220 + i*55}))]},
   hot:[{n:'doze-colunas',x:300,y:260,label:'Um altar e doze colunas'}], beats:[
    {nar:'Moisés contou ao povo todas as palavras do Senhor, e todo o povo respondeu a uma voz: Todas as palavras que o Senhor tem falado faremos.', ref:'Êx 24:3'},
    {nar:'Moisés escreveu todas as palavras do Senhor, e edificou um altar ao pé do monte, e doze monumentos, segundo as doze tribos de Israel.', ref:'Êx 24:4'},
    {game:'lacuna', w:'doze', ops:['sete','três']},
    {who:'O povo', t:'Tudo o que o Senhor tem falado faremos e obedeceremos.', ref:'Êx 24:7'},
    {game:'texto', q:'O que Moisés leu aos ouvidos do povo?', ops:['O livro do concerto','Uma carta de Faraó','A história de José'], ref:'Êx 24:7', tip:'O que ele tinha escrito.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Eis aqui o sangue do concerto', ref:'Êx 24:5-11', bg:'sinai', cue:'luto', flags:{gente:[{...MOI, x:150},...HEB.map((h,i) => ({...h, x:220 + i*55}))]},
   hot:[{n:'sangue-concerto',x:200,y:240,label:'O sangue aspergido'},{n:'comeram',x:320,y:300,label:'Viram a Deus, e comeram'}], beats:[
    {nar:'Mancebos ofereceram holocaustos e sacrifícios pacíficos. Moisés tomou metade do sangue e o espargiu sobre o altar; e tomou o resto do sangue e o espargiu sobre o povo.', ref:'Êx 24:5-6,8'},
    {who:'Moisés', t:'Eis aqui o sangue do concerto que o Senhor tem feito convosco sobre todas estas palavras.', ref:'Êx 24:8'},
    {game:'lacuna', w:'concerto', ops:['deserto','Egito']},
    {nar:'Subiram Moisés e Arão, Nadabe e Abiú, e setenta dos anciãos de Israel. E viram o Deus de Israel, e debaixo de seus pés havia como uma obra de pedra de safira; e não estendeu a sua mão sobre eles; e viram a Deus, e comeram, e beberam.', ref:'Êx 24:9-11'},
    {game:'texto', q:'O que os anciãos fizeram no monte, diante de Deus?', ops:['Comeram e beberam','Fugiram com medo','Construíram um bezerro'], ref:'Êx 24:11', tip:'Uma refeição de aliança.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'Quarenta dias e quarenta noites', ref:'Êx 24:12-18', bg:'sinai', cue:'sonho', flags:{nuvem:true, gente:[{...JOSUE, x:160},{...MOI, x:230}]},
   hot:[{n:'fogo-consumidor',x:200,y:200,label:'Como um fogo consumidor'}], beats:[
    {who:'O Senhor', t:'Sobe a mim ao monte, e fica lá; e dar-te-ei as tábuas de pedra, e a lei, e os mandamentos que tenho escrito, para os ensinar.', ref:'Êx 24:12'},
    {set:{nuvem:true}, nar:'A nuvem cobriu o monte, e a glória do Senhor repousou sobre o monte Sinai. E o parecer da glória do Senhor era como um fogo consumidor no cume do monte, aos olhos dos filhos de Israel.', ref:'Êx 24:15-17'},
    {game:'lacuna', w:'consumidor', ops:['pequeno','apagado']},
    {nar:'E Moisés entrou no meio da nuvem, depois que subiu ao monte; e Moisés esteve no monte quarenta dias e quarenta noites.', ref:'Êx 24:18'},
    {game:'ordem', prompt:'Ponha a aliança em ordem.', items:['Moisés conta as palavras do Senhor','Escreve e edifica um altar com doze colunas','Lê o livro do concerto','Esparge o sangue sobre o povo','Os anciãos comem diante de Deus','Moisés entra na nuvem por quarenta dias'], ref:'Êx 24', done:'Palavra, sangue e refeição: assim Deus selou a aliança com o seu povo.'},
    {game:'quem', ops:['O Senhor','Moisés','O povo'], ref:'Êx 24', done:'O povo prometeu, Moisés selou com sangue, e o Senhor chamou Moisés para subir.', items:[
      {t:'Tudo o que o Senhor tem falado faremos e obedeceremos.', who:'O povo', ref:'Êx 24:7'},
      {t:'Eis aqui o sangue do concerto.', who:'Moisés', ref:'Êx 24:8'},
      {t:'Sobe a mim ao monte, e fica lá.', who:'O Senhor', ref:'Êx 24:12'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eis aqui o sangue do concerto que o Senhor tem feito convosco', ref:'Êx 24:8'}
  ]}
 ],
 notes:{
  'doze-colunas':{tipo:'hist', t:'Um altar e doze colunas', p:['Ao pé do monte, Moisés levantou um altar, que representava Deus, e doze colunas de pedra, uma para cada tribo (Êx 24:4). As duas partes da aliança estavam ali: o Senhor e todo o Israel.','Antes do sangue veio a Palavra: Moisés escreveu todas as palavras do Senhor e leu o livro do concerto ao povo (Êx 24:4,7). A aliança se baseava no que Deus disse, por escrito.'], src:'Gn 31:45-52; Êx 24:3-7; Js 4:1-9; 24:26-27.'},
  'sangue-concerto':{tipo:'teo', t:'O sangue aspergido', p:['Metade do sangue foi lançado sobre o altar e metade sobre o povo (Êx 24:6,8). O sangue unia as duas partes: a aliança era selada com uma morte. Hebreus explica: sem derramamento de sangue não há remissão (Hb 9:18-22).','Na última ceia, Jesus tomou o cálice e disse quase as mesmas palavras de Moisés: isto é o meu sangue, o sangue do Novo Testamento (Mt 26:28). Matthew Henry diz que esta aliança tão solene era figura da aliança da graça entre Deus e os crentes, por meio de Cristo.'], src:'Êx 24:5-8; Mt 26:28; Hb 9:18-22; 12:24; 1Pe 1:2; Matthew Henry, Comentário sobre Êxodo 24.'},
  comeram:{tipo:'teo', t:'Viram a Deus, e comeram', p:['Setenta e quatro homens subiram, viram o Deus de Israel e não morreram: Deus não estendeu a mão contra eles (Êx 24:10-11). O texto descreve só o que havia sob os seus pés, como uma obra de safira, clara como o céu. Do próprio Deus não diz a forma.','E comeram e beberam: uma refeição de comunhão, depois do sangue. Henry escreve que o crente vê na face de Jesus Cristo a justiça e a santidade de Deus mais claramente do que nunca, e pelo Salvador tem comunhão com um Deus santo.'], src:'Êx 24:9-11; 33:20; Is 25:6-8; Jo 1:18; Ap 19:9; Matthew Henry, Comentário sobre Êxodo 24.'},
  'fogo-consumidor':{tipo:'teo', t:'Como um fogo consumidor', p:['A glória do Senhor sobre o Sinai parecia, aos olhos do povo, um fogo consumidor (Êx 24:17). Moisés entrou na nuvem e ficou quarenta dias e quarenta noites (Êx 24:18), recebendo as instruções do tabernáculo.','Josué subiu com ele parte do caminho (Êx 24:13). Hebreus lembra: o nosso Deus é um fogo consumidor (Hb 12:29). Jesus também passou quarenta dias no deserto antes de começar o seu ministério (Mt 4:2).'], src:'Êx 24:12-18; 34:28; Dt 4:24; Mt 4:2; Hb 12:28-29.'}
 },
 endTitle:'O sangue do concerto', endText:'Moisés contou ao povo as palavras do Senhor, escreveu-as e leu o livro do concerto. O povo disse: tudo faremos e obedeceremos. Moisés esparziu o sangue sobre o altar e sobre o povo: eis aqui o sangue do concerto. Os anciãos subiram, viram o Deus de Israel e comeram e beberam. Depois, Moisés entrou na nuvem e ficou quarenta dias no monte.',
 events:[['Tudo faremos','Êx 24:3'],['Altar e doze colunas','Êx 24:4'],['O livro do concerto','Êx 24:7'],['O sangue do concerto','Êx 24:8'],['Comeram e beberam diante de Deus','Êx 24:11'],['Quarenta dias na nuvem','Êx 24:18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Isto é o meu sangue, o sangue do Novo Testamento, que é derramado por muitos, para remissão dos pecados.','Mt 26:28'],['Sem derramamento de sangue não há remissão.','Hb 9:22'],['A Jesus, o Mediador de uma nova aliança, e ao sangue da aspersão.','Hb 12:24']]},
 promessa:{t:'Deus sela a aliança com sangue e convida à sua mesa', ref:'Êx 24:8,11; Mt 26:28'},
 versiculo:{v:'Eis aqui o sangue do concerto que o Senhor tem feito convosco', ref:'Êx 24:8'},
 conversa:['O que o povo respondeu quando ouviu o livro do concerto? (Êx 24:7)','O que Moisés fez com o sangue? (Êx 24:6-8)','Quanto tempo Moisés ficou no monte? (Êx 24:18)'],
 read:'Leiam Êxodo 24:1-11 e Mateus 26:26-29. Perguntem: o que a Ceia do Senhor tem a ver com o Sinai?',
 estudo:{
  leitura:'Êxodo 24; Isaías 25:6-8; Mateus 26:26-29; Hebreus 9:15-22; Hebreus 12:22-29',
  interpretar:[
   {q:'Por que a aliança foi selada com sangue?',
    ops:['Porque a comunhão com o Deus santo exige morte pelo pecado','Porque os povos vizinhos faziam assim os seus contratos','Porque Moisés não tinha onde escrever as palavras'],
    com:'Sem derramamento de sangue não há remissão (Hb 9:22). O sangue sobre o altar e sobre o povo mostrava que a relação com Deus só existe por meio de um sacrifício.', refs:'Êx 24:6-8; Lv 17:11; Hb 9:18-22'},
   {q:'O que significa que os anciãos "viram a Deus, e comeram, e beberam"?',
    com:'Depois do sangue veio a comunhão. Deus não os destruiu; recebeu-os à mesa. É um retrato do que Cristo faz: pelo seu sangue, somos convidados à mesa de Deus, e um dia à grande ceia do Cordeiro (Ap 19:9).', refs:'Êx 24:9-11; Is 25:6; Ap 19:9'},
   {q:'O povo prometeu "tudo faremos". Eles cumpriram?',
    ops:['Não: logo depois fizeram o bezerro de ouro','Sim: guardaram toda a lei até a morte de Josué','Não: voltaram para o Egito na mesma semana'],
    com:'Quarenta dias depois, enquanto Moisés estava no monte, o povo fez o bezerro de ouro (Êx 32). A antiga aliança dependia da obediência do povo, e eles falharam. Por isso Deus prometeu uma nova aliança, com a lei escrita no coração (Jr 31:31-33).', refs:'Êx 24:7; 32:1-8; Jr 31:31-33; Hb 8:7-13'}
  ],
  comparar:{t:'o sangue da aliança', passagens:[
    {ref:'Êx 24:8', t:'Eis aqui o sangue do concerto que o Senhor tem feito convosco.'},
    {ref:'Mt 26:28', t:'Isto é o meu sangue, o sangue do Novo Testamento.'},
    {ref:'Hb 12:24', t:'A Jesus, o Mediador de uma nova aliança, e ao sangue da aspersão.'}],
   q:'O que essas passagens mostram?',
   com:'Moisés selou a antiga aliança com sangue de animais. Jesus selou a nova aliança com o seu próprio sangue, que de fato remove o pecado.'},
  cristo:'No Sinai, Moisés esparziu sangue e disse: eis aqui o sangue do concerto. Na última ceia, Jesus tomou o cálice e disse: isto é o meu sangue, o sangue do Novo Testamento (Mt 26:28). Os anciãos comeram e beberam diante de Deus; por Cristo, somos convidados à sua mesa agora e à ceia das bodas do Cordeiro no fim (Ap 19:9).',
  aplicar:['Na próxima Ceia do Senhor, lembre-se do Sinai: você está à mesa porque Cristo derramou o sangue da aliança.','O povo prometeu obedecer e falhou. Em que você precisa depender da graça de Cristo, e não só das suas promessas?']
 }});

/* ===================== Êx 25:10-22 ===================== */
CAPS.push({...ERA, id:'ex-30', title:'Êxodo 25: a arca e o propiciatório', ref:'Êx 25:10-22',
 scenes:[
  {place:'Habitarei no meio deles', ref:'Êx 25:1-9', bg:'tendas', cue:'alianca', flags:{gente:[{...MOI, x:130},...HEB.map((h,i) => ({...h, x:210 + i*60}))]},
   hot:[{n:'santuario',x:300,y:240,label:'Um santuário para habitar'}], beats:[
    {who:'O Senhor', t:'Fala aos filhos de Israel que me tragam uma oferta alçada; de todo homem cujo coração se mover voluntariamente, dele tomareis a minha oferta alçada.', ref:'Êx 25:2'},
    {who:'O Senhor', t:'E me farão um santuário, e habitarei no meio deles. Conforme a tudo o que eu te mostrar para modelo do tabernáculo, assim mesmo o fareis.', ref:'Êx 25:8-9'},
    {game:'lacuna', w:'habitarei', ops:['passarei','esconderei']},
    {game:'texto', q:'Para que Deus mandou fazer o santuário?', ops:['Para habitar no meio do seu povo','Para guardar o ouro do Egito','Para Moisés morar nele'], ref:'Êx 25:8', tip:'O propósito de tudo, desde o Éden.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A arca do Testemunho', ref:'Êx 25:10-16', bg:'santuario', cue:'sonho', flags:{arca:true, gente:[{...MOI, x:90}]},
   hot:[{n:'arca',x:300,y:300,label:'Madeira coberta de ouro'}], beats:[
    {nar:'Também farão uma arca de madeira de cetim; o seu comprimento será de dois côvados e meio, e a sua largura de um côvado e meio, e de um côvado e meio a sua altura. E a cobrirás de ouro puro, por dentro e por fora.', ref:'Êx 25:10-11'},
    {nar:'Farás varas de madeira de cetim e as cobrirás de ouro, e meterás as varas nas argolas, aos lados da arca, para se levar com elas a arca.', ref:'Êx 25:13-14'},
    {who:'O Senhor', t:'Depois, porás na arca o Testemunho, que eu te darei.', ref:'Êx 25:16'},
    {game:'lacuna', w:'Testemunho', ops:['tesouro','maná']},
    {game:'texto', q:'O que seria guardado dentro da arca?', ops:['O Testemunho, as tábuas da lei','O ouro dos egípcios','As armas de Josué'], ref:'Êx 25:16,21', tip:'As palavras que Deus escreveria.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Ali virei a ti', ref:'Êx 25:17-22', bg:'santuario', cue:'alianca', flags:{arca:true, gloria:true, gente:[{...MOI, x:90}]},
   hot:[{n:'propiciatorio',x:200,y:250,label:'O propiciatório'},{n:'querubins',x:320,y:320,label:'Os querubins'}], beats:[
    {nar:'Também farás um propiciatório de ouro puro. Farás dois querubins de ouro nas duas extremidades do propiciatório.', ref:'Êx 25:17-18'},
    {nar:'Os querubins estenderão as suas asas por cima, cobrindo com as suas asas o propiciatório; e as faces deles, uma defronte da outra, olharão para o propiciatório.', ref:'Êx 25:20'},
    {game:'lacuna', w:'querubins', ops:['leões','reis']},
    {who:'O Senhor', t:'E ali virei a ti e falarei contigo de cima do propiciatório, do meio dos dois querubins que estão sobre a arca do Testemunho.', ref:'Êx 25:22'},
    {game:'classificar', prompt:'Onde ficava cada coisa?', cats:['Dentro da arca','Sobre a arca'], ref:'Êx 25:16-22', done:'Dentro, a lei que o povo quebraria; por cima, o propiciatório, onde o sangue cobriria o pecado. A misericórdia cobre a lei.', items:[
      {t:'O Testemunho, as tábuas da lei', c:'Dentro da arca', ref:'Êx 25:16'},
      {t:'O propiciatório de ouro puro', c:'Sobre a arca', ref:'Êx 25:17,21'},
      {t:'Os dois querubins', c:'Sobre a arca', ref:'Êx 25:18-20'}]},
    {game:'ordem', prompt:'Ponha as instruções em ordem.', items:['Ofertas voluntárias','Me farão um santuário','A arca de madeira coberta de ouro','As varas para levar a arca','O Testemunho dentro da arca','O propiciatório com dois querubins'], ref:'Êx 25:1-22', done:'Do coração voluntário ao lugar onde Deus fala com o seu povo.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2},
    {game:'versiculo', v:'E me farão um santuário, e habitarei no meio deles', ref:'Êx 25:8'}
  ]}
 ],
 notes:{
  santuario:{tipo:'teo', t:'Um santuário para habitar', p:['Depois da aliança, Deus revelou o propósito: me farão um santuário, e habitarei no meio deles (Êx 25:8). O Deus que andava com Adão no jardim queria morar no meio de um povo pecador. Os capítulos 25 a 40 tratam quase só disso.','A oferta seria voluntária, de quem tivesse o coração movido (Êx 25:2). E tudo seria feito conforme o modelo mostrado no monte (Êx 25:9,40): Hebreus diz que o tabernáculo era sombra das coisas celestiais (Hb 8:5).'], src:'Gn 3:8; Êx 25:1-9,40; 29:45-46; 2Co 9:7; Hb 8:5; Ap 21:3.'},
  arca:{tipo:'hist', t:'Madeira coberta de ouro', p:['A arca era um baú de madeira de acácia (cetim) com cerca de 1,10 m de comprimento e 70 cm de largura e altura, coberto de ouro por dentro e por fora (Êx 25:10-11). As varas nunca deviam ser tiradas das argolas (Êx 25:15): a arca era feita para viajar com o povo.','Dentro ficariam as tábuas da lei (Êx 25:16); depois, também o vaso do maná e a vara de Arão que floresceu (Hb 9:4). Henry diz que guardar as tábuas na arca nos ensina a dar valor à palavra de Deus e escondê-la no coração; e as varas, que aonde formos devemos levar a nossa religião conosco.'], src:'Êx 25:10-16; 37:1-5; Nm 10:33-36; Hb 9:4; Matthew Henry, Comentário sobre Êxodo 25.'},
  propiciatorio:{tipo:'teo', t:'O propiciatório', p:['A tampa de ouro da arca se chamava propiciatório, o lugar da expiação (Êx 25:17). Uma vez por ano, no Dia da Expiação, o sumo sacerdote aspergia sangue ali (Lv 16:14-15). O sangue ficava entre o Deus santo e a lei quebrada.','Ali Deus encontraria Moisés e falaria com ele (Êx 25:22). Paulo usa a mesma palavra para Cristo: Deus o propôs para propiciação pela fé no seu sangue (Rm 3:25). Jesus é o lugar onde a misericórdia de Deus nos encontra.'], src:'Êx 25:17-22; Lv 16:14-15; Nm 7:89; Rm 3:25; Hb 9:5; 1Jo 2:2.'},
  querubins:{tipo:'teo', t:'Os querubins', p:['Querubins guardaram o caminho da árvore da vida no Éden (Gn 3:24). Sobre a arca, eles olham para o propiciatório e o cobrem com as asas (Êx 25:20). Deus é chamado "o que habita entre os querubins" (1Sm 4:4; Sl 80:1).','Os querubins não eram ídolos, nem imagens de Deus: eram servos da sua presença. Pedro diz que os anjos desejam bem atentar para as coisas da salvação (1Pe 1:12), como os querubins olhando para o propiciatório.'], src:'Gn 3:24; Êx 25:18-20; 1Sm 4:4; Sl 80:1; Hb 9:5; 1Pe 1:12.'}
 },
 endTitle:'Habitarei no meio deles', endText:'Deus pediu ofertas voluntárias e disse: me farão um santuário, e habitarei no meio deles. A primeira peça foi a arca: um baú de madeira coberto de ouro, com varas para ser levado, onde ficaria o Testemunho. Por cima, o propiciatório de ouro, com dois querubins olhando para ele. Ali Deus falaria com Moisés.',
 events:[['Ofertas voluntárias','Êx 25:2'],['Habitarei no meio deles','Êx 25:8'],['Conforme o modelo','Êx 25:9'],['A arca coberta de ouro','Êx 25:10-11'],['O Testemunho dentro','Êx 25:16'],['Ali virei a ti','Êx 25:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E o Verbo se fez carne e habitou entre nós, e vimos a sua glória.','Jo 1:14'],['Ao qual Deus propôs para propiciação pela fé no seu sangue.','Rm 3:25'],['E sobre a arca os querubins da glória, que faziam sombra no propiciatório.','Hb 9:5']]},
 promessa:{t:'Deus habita no meio do seu povo', ref:'Êx 25:8; Jo 1:14; Ap 21:3'},
 versiculo:{v:'E me farão um santuário, e habitarei no meio deles', ref:'Êx 25:8'},
 conversa:['Para que Deus mandou fazer o santuário? (Êx 25:8)','O que seria guardado dentro da arca? (Êx 25:16)','O que Deus prometeu fazer sobre o propiciatório? (Êx 25:22)'],
 read:'Leiam Êxodo 25:8-22 e Romanos 3:23-25. Perguntem: por que Jesus é chamado de "propiciação"?',
 estudo:{
  leitura:'Êxodo 25:1-22; Levítico 16:11-16; João 1:14; Romanos 3:21-26; Hebreus 9:1-12',
  interpretar:[
   {q:'Qual era o grande propósito do santuário?',
    ops:['Que Deus habitasse no meio do seu povo','Que o povo mostrasse a sua riqueza às nações','Que Moisés tivesse onde guardar as leis'],
    com:'Me farão um santuário, e habitarei no meio deles (Êx 25:8). Desde o Éden, Deus quer morar com o seu povo. João diz que o Verbo "habitou" (literalmente, armou tenda) entre nós (Jo 1:14).', refs:'Êx 25:8; 29:45; Jo 1:14; Ap 21:3'},
   {q:'Por que o propiciatório ficava por cima da lei?',
    com:'Dentro da arca estava a lei que Israel quebraria. Por cima, o propiciatório, onde o sangue seria aspergido no Dia da Expiação. A misericórdia, pelo sangue, cobria a lei quebrada. Deus podia habitar com o povo porque o pecado era coberto.', refs:'Êx 25:16-22; Lv 16:14-15; Rm 3:25'},
   {q:'O que as varas sempre presas à arca mostravam?',
    ops:['Que Deus iria com o povo por todo o caminho','Que só os homens mais fortes serviam a Deus','Que a arca era um troféu para levar à guerra'],
    com:'As varas estarão nas argolas da arca; não se tirarão dela (Êx 25:15). A presença de Deus não ficava presa num lugar: acompanhava o povo pelo deserto. Henry diz que, aonde formos, devemos levar a nossa religião conosco.', refs:'Êx 25:13-15; Nm 10:33-36; Mt 28:20'}
  ],
  comparar:{t:'habitar', passagens:[
    {ref:'Êx 25:8', t:'Me farão um santuário, e habitarei no meio deles.'},
    {ref:'Jo 1:14', t:'O Verbo se fez carne e habitou entre nós.'},
    {ref:'Ap 21:3', t:'Eis aqui o tabernáculo de Deus com os homens, pois com eles habitará.'}],
   q:'O que essas passagens mostram?',
   com:'Deus habitou no tabernáculo, depois em Jesus, que se fez carne, e no fim habitará para sempre com o seu povo. É a mesma promessa, cada vez mais perto.'},
  cristo:'A arca guardava a lei, e o propiciatório a cobria. Ali Deus encontrava o seu povo, por meio do sangue. Jesus é o nosso propiciatório: Deus o propôs para propiciação pela fé no seu sangue (Rm 3:25). Nele, a lei que quebramos é coberta pela misericórdia, e Deus vem habitar conosco: o Verbo se fez carne e habitou entre nós (Jo 1:14).',
  aplicar:['Deus pediu ofertas de quem tivesse o coração movido. O que você pode dar a Deus de boa vontade esta semana?','Por causa de Cristo, a misericórdia cobre a lei que você quebrou. Agradeça a Deus por isso hoje.']
 }});

})();
